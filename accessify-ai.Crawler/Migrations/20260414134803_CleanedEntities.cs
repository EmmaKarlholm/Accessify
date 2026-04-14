using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace accessifyai.Crawler.Migrations
{
    /// <inheritdoc />
    public partial class CleanedEntities : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "DiscoveredAtDepth",
                table: "SubPages");

            migrationBuilder.DropColumn(
                name: "IsCrawled",
                table: "SubPages");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "DiscoveredAtDepth",
                table: "SubPages",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<bool>(
                name: "IsCrawled",
                table: "SubPages",
                type: "boolean",
                nullable: false,
                defaultValue: false);
        }
    }
}
