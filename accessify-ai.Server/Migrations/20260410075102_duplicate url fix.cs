using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace accessifyai.Server.Migrations
{
    /// <inheritdoc />
    public partial class duplicateurlfix : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Websites_UserId",
                table: "Websites");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateIndex(
                name: "IX_Websites_UserId",
                table: "Websites",
                column: "UserId");
        }
    }
}
