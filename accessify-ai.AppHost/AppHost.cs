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

var accessibilityMigrator = builder.AddProject<Projects.accessify_ai_AccessibilityEngineMigrationService>("accessibility-migrator")
    .WithReference(accessibilityEngineDb)
    .WaitFor(accessibilityEngineDb);

var crawlerMigrator = builder.AddProject<Projects.accessify_ai_CrawlerMigrationService>("crawler-migrator")
    .WithReference(crawlerDb)
    .WaitFor(crawlerDb);

var serverMigrator = builder.AddProject<Projects.accessify_ai_ServerMigrationService>("server-migrator")
    .WithReference(serverDb)
    .WaitFor(serverDb);

var mailpit = builder.AddMailPit("mailpit");

var server = builder.AddProject<Projects.accessify_ai_Server>("server")
    .WithReference(cache)
    .WithReference(mailpit)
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
    .WithReference(cache)
    .WaitFor(crawlerMigrator)
    .WaitFor(rabbitmq)
    .WaitFor(cache);

var playwright = builder
    .AddContainer("browserless", "ghcr.io/browserless/chromium")
    .WithHttpEndpoint(port: 3000, targetPort: 3000, name: "ws")
    .WithEnvironment("CONCURRENT", "10")
    .WithEnvironment("MAX_QUEUE_LENGTH", "10")
    .WithEnvironment("TOKEN", "accessify-token");

var accessibilityEngine = builder.AddProject<Projects.accessify_ai_AccessibilityEngine>("accessibility-engine")
    .WithReference(accessibilityEngineDb)
    .WithReference(rabbitmq)
    .WithEnvironment("Browserless__Endpoint", playwright.GetEndpoint("ws"))
    .WithEnvironment("Browserless__Token", "accessify-token")
    .WaitFor(accessibilityMigrator)
    .WaitFor(rabbitmq)
    .WaitFor(playwright);

var webfrontend = builder.AddJavaScriptApp("frontend", "../accessify-ai.frontend")
    .WithHttpEndpoint(env: "PORT");

var proxy = builder.AddProject<Projects.accessify_ai_Proxy>("proxy")
    .WithExternalHttpEndpoints()
    .WithReference(webfrontend)
    .WithReference(server)
    .WithReference(realTime)
    .WithEnvironment("AllowedOrigins__0", webfrontend.GetEndpoint("http"))
    .WaitFor(webfrontend)
    .WaitFor(server);

webfrontend.WithReference(proxy);
server.WithReference(proxy);

builder.Build().Run();