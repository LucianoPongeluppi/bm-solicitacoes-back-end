/*
  Warnings:

  - You are about to drop the column `area` on the `plantations` table. All the data in the column will be lost.
  - You are about to drop the column `harvested_quantity` on the `plantations` table. All the data in the column will be lost.
  - You are about to drop the column `planted_quantity` on the `plantations` table. All the data in the column will be lost.
  - You are about to drop the column `area` on the `sites` table. All the data in the column will be lost.
  - Added the required column `area_in_km` to the `plantations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `planted_quantity_in_kg` to the `plantations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `area_in_km` to the `sites` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."plantations" DROP COLUMN "area",
DROP COLUMN "harvested_quantity",
DROP COLUMN "planted_quantity",
ADD COLUMN     "area_in_km" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "harvested_quantity_in_kg" INTEGER,
ADD COLUMN     "planted_quantity_in_kg" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "public"."sites" DROP COLUMN "area",
ADD COLUMN     "area_in_km" INTEGER NOT NULL;
