/*
  Warnings:

  - You are about to drop the column `harvested_date` on the `plantations` table. All the data in the column will be lost.
  - You are about to drop the column `harvested_quantity_in_kg` on the `plantations` table. All the data in the column will be lost.
  - You are about to drop the column `planted_quantity_in_kg` on the `plantations` table. All the data in the column will be lost.
  - Added the required column `planted_quantity` to the `plantations` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."plantations" DROP COLUMN "harvested_date",
DROP COLUMN "harvested_quantity_in_kg",
DROP COLUMN "planted_quantity_in_kg",
ADD COLUMN     "planted_quantity" INTEGER NOT NULL;
