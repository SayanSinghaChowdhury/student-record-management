/*
  Warnings:

  - Added the required column `stream` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `teacher` to the `Student` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Student" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phNumber" TEXT NOT NULL,
    "stream" TEXT NOT NULL,
    "teacher" TEXT NOT NULL
);
INSERT INTO "new_Student" ("email", "fullName", "id", "phNumber") SELECT "email", "fullName", "id", "phNumber" FROM "Student";
DROP TABLE "Student";
ALTER TABLE "new_Student" RENAME TO "Student";
CREATE TABLE "new_Teacher" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phNumber" TEXT NOT NULL,
    "studentId" TEXT
);
INSERT INTO "new_Teacher" ("email", "fullName", "id", "phNumber", "studentId") SELECT "email", "fullName", "id", "phNumber", "studentId" FROM "Teacher";
DROP TABLE "Teacher";
ALTER TABLE "new_Teacher" RENAME TO "Teacher";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
