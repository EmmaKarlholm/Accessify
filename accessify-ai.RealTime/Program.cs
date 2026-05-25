using System.Text.Json;
using accessify_ai.RealTime.Hubs;
using Microsoft.AspNetCore.SignalR;
using Wolverine;
using Wolverine.RabbitMQ;

var builder = WebApplication.CreateBuilder(args);

builder.AddServiceDefaults();

builder.Services.AddOpenApi();

builder.Services.AddSingleton<IUserIdProvider, QueryStringUserIdProvider>();

builder.Services
    .AddSignalR()
    .AddJsonProtocol(options =>
    {
        options.PayloadSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
    });

builder.UseWolverine(opts =>
{
    opts.Policies.UseDurableInboxOnAllListeners();

    opts.UseRabbitMqUsingNamedConnection("messageBroker")
        .AutoProvision()
        .UseConventionalRouting(c =>
        {
            c.QueueNameForListener(type => $"accessify_realtime_{type.Name}");
            c.ConfigureListeners((listener, context) =>
            {
                listener.MaximumParallelMessages(5);
            });
        });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.MapGet("/realtime", () => Results.Ok(new { status = "ok" }));

// Note: Proxy routes /realtime/* to this service without stripping the prefix,
// so the hub should be mounted under /realtime.
app.MapHub<RealtimeHub>("/realtime/hub");

app.Run();
