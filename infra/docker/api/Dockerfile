# Backend

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY accessify-ai.Server/accessify-ai.Server.csproj accessify-ai.Server/
RUN dotnet restore accessify-ai.Server/accessify-ai.Server.csproj

COPY accessify-ai.Server/ accessify-ai.Server/
RUN dotnet publish accessify-ai.Server/accessify-ai.Server.csproj \
    -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
RUN groupadd -r appuser && useradd -r -g appuser appuser
COPY --from=build /app/publish .

EXPOSE 5000
ENV ASPNETCORE_URLS=http://+:5000
ENV ASPNETCORE_ENVIRONMENT=Production

USER appuser
ENTRYPOINT ["dotnet", "accessify-ai.Server.dll"]
