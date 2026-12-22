/*
  Warnings:

  - You are about to drop the column `teacher` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `studentId` on the `Teacher` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Student" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phNumber" TEXT NOT NULL,
    "stream" TEXT NOT NULL
);
INSERT INTO "new_Student" ("email", "fullName", "id", "phNumber", "stream") SELECT "email", "fullName", "id", "phNumber", "stream" FROM "Student";
DROP TABLE "Student";
ALTER TABLE "new_Student" RENAME TO "Student";
CREATE TABLE "new_Teacher" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phNumber" TEXT NOT NULL
);
INSERT INTO "new_Teacher" ("email", "fullName", "id", "phNumber") SELECT "email", "fullName", "id", "phNumber" FROM "Teacher";
DROP TABLE "Teacher";
ALTER TABLE "new_Teacher" RENAME TO "Teacher";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
