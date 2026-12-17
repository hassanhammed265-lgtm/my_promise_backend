/*
  Warnings:

  - You are about to drop the column `author` on the `promises` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "promises" DROP COLUMN "author",
ADD COLUMN     "promiser" TEXT;
