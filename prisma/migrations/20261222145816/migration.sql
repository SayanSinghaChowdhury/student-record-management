/*
  Warnings:

  - You are about to drop the column `phNumber` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `stream` on the `Student` table. All the data in the column will be lost.
  - Added the required column `stuPhNumber` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `stuStream` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `stuTeacher` to the `Student` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Student" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "stuPhNumber" TEXT NOT NULL,
    "stuStream" TEXT NOT NULL,
    "stuTeacher" TEXT NOT NULL
);
INSERT INTO "new_Student" ("email", "fullName", "id") SELECT "email", "fullName", "id" FROM "Student";
DROP TABLE "Student";
ALTER TABLE "new_Student" RENAME TO "Student";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
