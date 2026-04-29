using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace accessifyai.Server.Migrations
{
    /// <inheritdoc />
    public partial class AddedCrawlSaga : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "CrawlSagas",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    RootUrl = table.Column<string>(type: "text", nullable: false),
                    PendingTasks = table.Column<int>(type: "integer", nullable: false),
                    PagesFinished = table.Column<int>(type: "integer", nullable: false),
                    LinksDiscovered = table.Column<int>(type: "integer", nullable: false),
                    Version = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CrawlSagas", x => x.Id);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "CrawlSagas");
        }
    }
}
