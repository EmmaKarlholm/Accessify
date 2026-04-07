-- Accessify AI schema (PostgreSQL)


CREATE TABLE IF NOT EXISTS "AspNetRoles" (
    "Id"               TEXT NOT NULL PRIMARY KEY,
    "Name"             VARCHAR(256),
    "NormalizedName"   VARCHAR(256),
    "ConcurrencyStamp" TEXT
);

CREATE UNIQUE INDEX IF NOT EXISTS "RoleNameIndex"
    ON "AspNetRoles" ("NormalizedName")
    WHERE "NormalizedName" IS NOT NULL;

CREATE TABLE IF NOT EXISTS "AspNetUsers" (
    "Id"                   TEXT NOT NULL PRIMARY KEY,
    "UserName"             VARCHAR(256),
    "NormalizedUserName"   VARCHAR(256),
    "Email"                VARCHAR(256),
    "NormalizedEmail"      VARCHAR(256),
    "EmailConfirmed"       BOOLEAN NOT NULL DEFAULT FALSE,
    "PasswordHash"         TEXT,
    "SecurityStamp"        TEXT,
    "ConcurrencyStamp"     TEXT,
    "PhoneNumber"          TEXT,
    "PhoneNumberConfirmed" BOOLEAN NOT NULL DEFAULT FALSE,
    "TwoFactorEnabled"     BOOLEAN NOT NULL DEFAULT FALSE,
    "LockoutEnd"           TIMESTAMPTZ,
    "LockoutEnabled"       BOOLEAN NOT NULL DEFAULT FALSE,
    "AccessFailedCount"    INTEGER NOT NULL DEFAULT 0
);

CREATE UNIQUE INDEX IF NOT EXISTS "UserNameIndex"
    ON "AspNetUsers" ("NormalizedUserName")
    WHERE "NormalizedUserName" IS NOT NULL;

CREATE INDEX IF NOT EXISTS "EmailIndex"
    ON "AspNetUsers" ("NormalizedEmail")
    WHERE "NormalizedEmail" IS NOT NULL;

CREATE TABLE IF NOT EXISTS "AspNetUserRoles" (
    "UserId" TEXT NOT NULL REFERENCES "AspNetUsers"("Id") ON DELETE CASCADE,
    "RoleId" TEXT NOT NULL REFERENCES "AspNetRoles"("Id") ON DELETE CASCADE,
    PRIMARY KEY ("UserId", "RoleId")
);

CREATE TABLE IF NOT EXISTS "AspNetUserClaims" (
    "Id"         SERIAL PRIMARY KEY,
    "UserId"     TEXT NOT NULL REFERENCES "AspNetUsers"("Id") ON DELETE CASCADE,
    "ClaimType"  TEXT,
    "ClaimValue" TEXT
);

CREATE TABLE IF NOT EXISTS "AspNetUserLogins" (
    "LoginProvider"       TEXT NOT NULL,
    "ProviderKey"         TEXT NOT NULL,
    "ProviderDisplayName" TEXT,
    "UserId"              TEXT NOT NULL REFERENCES "AspNetUsers"("Id") ON DELETE CASCADE,
    PRIMARY KEY ("LoginProvider", "ProviderKey")
);

CREATE TABLE IF NOT EXISTS "AspNetUserTokens" (
    "UserId"        TEXT NOT NULL REFERENCES "AspNetUsers"("Id") ON DELETE CASCADE,
    "LoginProvider" TEXT NOT NULL,
    "Name"          TEXT NOT NULL,
    "Value"         TEXT,
    PRIMARY KEY ("UserId", "LoginProvider", "Name")
);

CREATE TABLE IF NOT EXISTS "AspNetRoleClaims" (
    "Id"         SERIAL PRIMARY KEY,
    "RoleId"     TEXT NOT NULL REFERENCES "AspNetRoles"("Id") ON DELETE CASCADE,
    "ClaimType"  TEXT,
    "ClaimValue" TEXT
);

-- ── Applikationstabeller ───────────────────────────────────

CREATE TABLE IF NOT EXISTS "Websites" (
    "Id"      SERIAL PRIMARY KEY,
    "BaseUrl" TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS "SubPages" (
    "Id"        SERIAL PRIMARY KEY,
    "Url"       TEXT NOT NULL DEFAULT '',
    "WebsiteId" INTEGER NOT NULL REFERENCES "Websites"("Id") ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS "IX_SubPages_WebsiteId" ON "SubPages" ("WebsiteId");

CREATE TABLE IF NOT EXISTS "Scans" (
    "Id"        SERIAL PRIMARY KEY,
    "Passes"    INTEGER NOT NULL DEFAULT 0,
    "ScanDate"  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "WebsiteId" INTEGER NOT NULL REFERENCES "Websites"("Id") ON DELETE CASCADE,
    "UserId"    TEXT    NOT NULL REFERENCES "AspNetUsers"("Id") ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS "IX_Scans_WebsiteId" ON "Scans" ("WebsiteId");
CREATE INDEX IF NOT EXISTS "IX_Scans_UserId"    ON "Scans" ("UserId");

CREATE TABLE IF NOT EXISTS "Violations" (
    "Id"          SERIAL PRIMARY KEY,
    "Impact"      TEXT NOT NULL DEFAULT '',
    "Tags"        TEXT NOT NULL DEFAULT '',
    "Description" TEXT NOT NULL DEFAULT '',
    "Help"        TEXT NOT NULL DEFAULT '',
    "HelpUrl"     TEXT NOT NULL DEFAULT '',
    "Nodes"       TEXT NOT NULL DEFAULT '',
    "ScanId"      INTEGER NOT NULL REFERENCES "Scans"("Id") ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS "IX_Violations_ScanId" ON "Violations" ("ScanId");

-- ── EF Core migration history ──────────────────────────────
CREATE TABLE IF NOT EXISTS "__EFMigrationsHistory" (
    "MigrationId"    VARCHAR(150) NOT NULL PRIMARY KEY,
    "ProductVersion" VARCHAR(32)  NOT NULL
);
