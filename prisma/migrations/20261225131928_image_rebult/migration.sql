/*
  Warnings:

  - You are about to drop the `UserImage` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `stuImage` to the `Student` table without a default value. This is not possible if the table is not empty.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "UserImage";
PRAGMA foreign_keys=on;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Student" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "stuFullName" TEXT NOT NULL,
    "stuEmail" TEXT NOT NULL,
    "stuPhNumber" TEXT NOT NULL,
    "stuStream" TEXT NOT NULL,
    "stuTeacher" TEXT NOT NULL,
    "stuImage" TEXT NOT NULL
);
INSERT INTO "new_Student" ("id", "stuEmail", "stuFullName", "stuPhNumber", "stuStream", "stuTeacher") SELECT "id", "stuEmail", "stuFullName", "stuPhNumber", "stuStream", "stuTeacher" FROM "Student";
DROP TABLE "Student";
ALTER TABLE "new_Student" RENAME TO "Student";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
