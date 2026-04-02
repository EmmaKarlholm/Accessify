
# accessify-ai.Proxy

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY accessify-ai.Server/accessify-ai.Server.csproj  accessify-ai.Server/
COPY accessify-ai.Proxy/accessify-ai.Proxy.csproj    accessify-ai.Proxy/
RUN dotnet restore accessify-ai.Proxy/accessify-ai.Proxy.csproj
COPY accessify-ai.Server/ accessify-ai.Server/
COPY accessify-ai.Proxy/  accessify-ai.Proxy/
RUN dotnet publish accessify-ai.Proxy/accessify-ai.Proxy.csproj \
    -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
RUN groupadd -r appuser && useradd -r -g appuser appuser
COPY --from=build /app/publish .
EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080
USER appuser
ENTRYPOINT ["dotnet", "accessify-ai.Proxy.dll"]