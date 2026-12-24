/*
  Warnings:

  - You are about to drop the column `stuImage` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `stuTeacher` on the `Student` table. All the data in the column will be lost.

*/
-- CreateTable
CREATE TABLE "UserImage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT,
    CONSTRAINT "UserImage_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Student" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "stuFullName" TEXT NOT NULL,
    "stuEmail" TEXT NOT NULL,
    "stuPhNumber" TEXT NOT NULL,
    "stuStream" TEXT NOT NULL
);
INSERT INTO "new_Student" ("id", "stuEmail", "stuFullName", "stuPhNumber", "stuStream") SELECT "id", "stuEmail", "stuFullName", "stuPhNumber", "stuStream" FROM "Student";
DROP TABLE "Student";
ALTER TABLE "new_Student" RENAME TO "Student";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
