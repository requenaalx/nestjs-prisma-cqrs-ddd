-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_users" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "apiId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "phone" TEXT,
    "website" TEXT,
    "company" TEXT,
    "address" TEXT
);
INSERT INTO "new_users" ("address", "apiId", "company", "email", "id", "name", "phone", "username", "website") SELECT "address", "apiId", "company", "email", "id", "name", "phone", "username", "website" FROM "users";
DROP TABLE "users";
ALTER TABLE "new_users" RENAME TO "users";
CREATE UNIQUE INDEX "users_apiId_key" ON "users"("apiId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
