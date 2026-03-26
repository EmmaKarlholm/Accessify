using Aspire.Hosting;

var builder = DistributedApplication.CreateBuilder(args);

var pgUser = builder.AddParameter("pg-user", "postgres");
var pgPassword = builder.AddParameter("pg-password", "postgres");

var postgresServer = builder
    .AddPostgres("postgres-server")
    .WithContainerName("postgresAccessifyContainer")
    .WithLifetime(ContainerLifetime.Persistent)
    .WithHostPort(5432)
    .WithUserName(pgUser)
    .WithPassword(pgPassword)
    .WithDataVolume()
    .WithPgAdmin();

var serverDb = postgresServer.AddDatabase("server-db");
var crawlerDb = postgresServer.AddDatabase("crawler-db");
var accessibilityEngineDb = postgresServer.AddDatabase("accessibility-engine-db");

var rabbitmq = builder
    .AddRabbitMQ("messageBroker")
    .WithContainerName("messageBrokerContainer")
    .WithLifetime(ContainerLifetime.Persistent)
    .WithManagementPlugin();

var cache = builder.AddRedis("cache");

//TODO: add the actual databases once we have them instead of using the one from infrastructure as a placeholder
var accessibilityMigrator = builder.AddProject<Projects.accessify_ai_AccessibilityEngineMigrationService>("accessibility-migrator")
.WithReference(postgres);

var crawlerMigrator = builder.AddProject<Projects.accessify_ai_CrawlerMigrationService>("crawler-migrator")
    .WithReference(postgres);

var serverMigrator = builder.AddProject<Projects.accessify_ai_ServerMigrationService>("server-migrator")
    .WithReference(postgres);

var server = builder.AddProject<Projects.accessify_ai_Server>("server")
    .WithReference(cache)
    .WithHttpHealthCheck("/health")
    .WithExternalHttpEndpoints()
    .WithReference(serverDb)
    .WithReference(rabbitmq)
    .WaitFor(cache)
    .WaitFor(serverMigrator)
    .WaitFor(rabbitmq);

var realTime = builder.AddProject<Projects.accessify_ai_RealTime>("real-time")
    .WithReference(rabbitmq)
    .WaitFor(rabbitmq);

var crawler = builder.AddProject<Projects.accessify_ai_Crawler>("crawler")
    .WithReference(crawlerDb)
    .WithReference(rabbitmq)
    .WaitFor(crawlerMigrator)
    .WaitFor(rabbitmq);

var accessibilityEngine = builder.AddProject<Projects.accessify_ai_AccessibilityEngine>("accessibility-engine")
    .WithReference(accessibilityEngineDb)
    .WithReference(rabbitmq)
    .WaitFor(accessibilityMigrator)
    .WaitFor(rabbitmq);

//TODO: remove this since we are using one for each microservice.
var migrationService = builder.AddProject<Projects.accessify_ai_MigrationService>("migration-service")
    .WithReference(serverDb)
    .WaitFor(serverDb);

var webfrontend = builder.AddJavaScriptApp("frontend", "../accessify-ai.frontend")
    .WithHttpEndpoint(env: "PORT");

var proxy = builder.AddProject<Projects.accessify_ai_Proxy>("proxy")
    .WithExternalHttpEndpoints()
    .WithReference(webfrontend)
    .WithReference(server)
    .WithReference(realTime)
    .WithEnvironment("AllowedOrigins__0", webfrontend.GetEndpoint("http"))
    .WithEnvironment("AllowedOrigins__1", webfrontend.GetEndpoint("https"))
    .WaitFor(webfrontend)
    .WaitFor(server);

builder.Build().Run();