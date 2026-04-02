# accessify-ai.RealTime

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY accessify-ai.Server/accessify-ai.Server.csproj    accessify-ai.Server/
COPY accessify-ai.RealTime/accessify-ai.RealTime.csproj accessify-ai.RealTime/
RUN dotnet restore accessify-ai.RealTime/accessify-ai.RealTime.csproj
COPY accessify-ai.Server/  accessify-ai.Server/
COPY accessify-ai.RealTime/ accessify-ai.RealTime/
RUN dotnet publish accessify-ai.RealTime/accessify-ai.RealTime.csproj \
    -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
RUN groupadd -r appuser && useradd -r -g appuser appuser
COPY --from=build /app/publish .
EXPOSE 5001
ENV ASPNETCORE_URLS=http://+:5001
USER appuser
ENTRYPOINT ["dotnet", "accessify-ai.RealTime.dll"]
