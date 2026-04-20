var builder = WebApplication.CreateBuilder(args);

var allowedOrigins = builder.Configuration.GetSection("AllowedOrigins").Get<string[]>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("CorsPolicy", policy =>
    {
        if (allowedOrigins != null && allowedOrigins.Length > 0)
        {
            var trimmedOrigins = allowedOrigins.Select(o => o.TrimEnd('/')).ToArray();
            // TODO: Consider if we should allow all headers
            //       and methods.
            //       Credentials are required for SignalR.
            policy
                .WithOrigins(trimmedOrigins)
                .SetIsOriginAllowed(origin => true) //FOR DEV ONLY, REMOVE IN PRODUCTION
                .AllowAnyHeader()
                .AllowAnyMethod()
                .AllowCredentials();
        }
        else
        {
            throw new InvalidOperationException("Proxy failed to read AllowedOrigins. Array is null");
        }
    });
});

builder.Services
    .AddServiceDiscovery()
    .AddReverseProxy()
    .LoadFromConfig(builder.Configuration.GetSection("ReverseProxy"))
    .AddServiceDiscoveryDestinationResolver();

builder.Services.AddOpenApi();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors("CorsPolicy");

// Required for proxying SignalR/WebSocket connections.
app.UseWebSockets();

app.MapReverseProxy();

app.Run();