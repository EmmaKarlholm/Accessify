using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace accessifyai.Server.Migrations
{
    /// <inheritdoc />
    public partial class SaveAxeResultAsJsonb : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "PolishedScanResultId",
                table: "Websites",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PolishedScanResultId",
                table: "Scans",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateTable(
                name: "PolishedScanResults",
                columns: table => new
                {
                    Id = table.Column<string>(type: "text", nullable: false),
                    BaseUrl = table.Column<string>(type: "text", nullable: false),
                    ScanResultDateTime = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    WebsiteId = table.Column<Guid>(type: "uuid", nullable: false),
                    AxeResults = table.Column<string>(type: "jsonb", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PolishedScanResults", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PolishedScanResults_Websites_WebsiteId",
                        column: x => x.WebsiteId,
                        principalTable: "Websites",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Scans_PolishedScanResultId",
                table: "Scans",
                column: "PolishedScanResultId");

            migrationBuilder.CreateIndex(
                name: "IX_PolishedScanResults_WebsiteId",
                table: "PolishedScanResults",
                column: "WebsiteId");

            migrationBuilder.AddForeignKey(
                name: "FK_Scans_PolishedScanResults_PolishedScanResultId",
                table: "Scans",
                column: "PolishedScanResultId",
                principalTable: "PolishedScanResults",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Scans_PolishedScanResults_PolishedScanResultId",
                table: "Scans");

            migrationBuilder.DropTable(
                name: "PolishedScanResults");

            migrationBuilder.DropIndex(
                name: "IX_Scans_PolishedScanResultId",
                table: "Scans");

            migrationBuilder.DropColumn(
                name: "PolishedScanResultId",
                table: "Websites");

            migrationBuilder.DropColumn(
                name: "PolishedScanResultId",
                table: "Scans");
        }
    }
}
