using Aspire.Hosting;

var builder = DistributedApplication.CreateBuilder(args);

var pgUser = builder
    .AddParameter("pg-user", "postgres");

var pgPassword = builder
    .AddParameter("pg-password", "postgres");

var postgres = builder
    .AddPostgres("database")
    .WithContainerName("postgresAccessifyContainer")
    .WithLifetime(ContainerLifetime.Persistent)
    .WithHostPort(5432)
    .WithUserName(pgUser)
    .WithPassword(pgPassword)
    .WithDataVolume()
    .WithPgAdmin()
    .AddDatabase("accessify-db");

var rabbitmq = builder
    .AddRabbitMQ("messageBroker")
    .WithContainerName("messageBrokerContainer")
    .WithLifetime(ContainerLifetime.Persistent)
    .WithManagementPlugin();

var cache = builder.AddRedis("cache");

var server = builder.AddProject<Projects.accessify_ai_Server>("server")
    .WithReference(cache)
    .WithHttpHealthCheck("/health")
    .WithExternalHttpEndpoints()
    .WithReference(postgres)
    .WithReference(rabbitmq)
    .WaitFor(cache)
    .WaitFor(postgres)
    .WaitFor(rabbitmq);

var realTime = builder.AddProject<Projects.RealTime>("real-time")
    .WithReference(rabbitmq)
    .WaitFor(rabbitmq);


var crawler = builder.AddProject<Projects.Crawler>("crawler")
    .WithReference(postgres)
    .WithReference(rabbitmq)
    .WaitFor(postgres)
    .WaitFor(rabbitmq);

var accessibilityEngine = builder.AddProject<Projects.AccessibilityEngine>("accessibility-engine")
    .WithReference(postgres)
    .WithReference(rabbitmq)
    .WaitFor(postgres)
    .WaitFor(rabbitmq);

var migrationService = builder.AddProject<Projects.MigrationService>("migration-service")
    .WithReference(postgres)
    .WaitFor(postgres);

var webfrontend = builder.AddJavaScriptApp("frontend", "../frontend")
    .WithHttpEndpoint(env: "PORT");

var proxy = builder.AddProject<Projects.Proxy>("proxy")
    .WithExternalHttpEndpoints()
    .WithReference(webfrontend)
    .WithReference(server)
    .WithReference(realTime)
    .WaitFor(webfrontend)
    .WaitFor(server);

builder.Build().Run();
