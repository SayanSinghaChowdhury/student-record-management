/*
  Warnings:

  - Added the required column `stuTeacher` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `imgUrl` to the `UserImage` table without a default value. This is not possible if the table is not empty.
  - Made the column `studentId` on table `UserImage` required. This step will fail if there are existing NULL values in that column.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Student" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "stuFullName" TEXT NOT NULL,
    "stuEmail" TEXT NOT NULL,
    "stuPhNumber" TEXT NOT NULL,
    "stuStream" TEXT NOT NULL,
    "stuTeacher" TEXT NOT NULL
);
INSERT INTO "new_Student" ("id", "stuEmail", "stuFullName", "stuPhNumber", "stuStream") SELECT "id", "stuEmail", "stuFullName", "stuPhNumber", "stuStream" FROM "Student";
DROP TABLE "Student";
ALTER TABLE "new_Student" RENAME TO "Student";
CREATE TABLE "new_UserImage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "imgUrl" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    CONSTRAINT "UserImage_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_UserImage" ("id", "studentId") SELECT "id", "studentId" FROM "UserImage";
DROP TABLE "UserImage";
ALTER TABLE "new_UserImage" RENAME TO "UserImage";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
