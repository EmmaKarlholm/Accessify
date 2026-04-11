using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace accessifyai.Server.Migrations
{
    /// <inheritdoc />
    public partial class DuplicateUrlFix : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("DROP INDEX IF EXISTS \"IX_Websites_UserId\";");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("CREATE INDEX IF NOT EXISTS \"IX_Websites_UserId\" ON \"Websites\" (\"UserId\");");
        }
    }
}
