/*
  Warnings:

  - You are about to drop the column `color` on the `categories` table. All the data in the column will be lost.
  - You are about to drop the column `color_hexadecimal` on the `plantation_types` table. All the data in the column will be lost.
  - You are about to drop the column `area_in_km` on the `plantations` table. All the data in the column will be lost.
  - You are about to drop the column `area_in_km` on the `sites` table. All the data in the column will be lost.
  - You are about to drop the `images` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `area_in_square_mt` to the `plantations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `plot` to the `plantations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `area_in_square_mt` to the `sites` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."images" DROP CONSTRAINT "images_request_id_fkey";

-- AlterTable
ALTER TABLE "public"."addresses" ALTER COLUMN "number" DROP NOT NULL;

-- AlterTable
ALTER TABLE "public"."categories" DROP COLUMN "color";

-- AlterTable
ALTER TABLE "public"."plantation_types" DROP COLUMN "color_hexadecimal";

-- AlterTable
ALTER TABLE "public"."plantations" DROP COLUMN "area_in_km",
ADD COLUMN     "area_in_square_mt" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "plot" VARCHAR(50) NOT NULL;

-- AlterTable
ALTER TABLE "public"."sites" DROP COLUMN "area_in_km",
ADD COLUMN     "area_in_square_mt" INTEGER NOT NULL;

-- DropTable
DROP TABLE "public"."images";

-- CreateTable
CREATE TABLE "public"."harvests" (
    "id" TEXT NOT NULL,
    "quantity_in_kg" INTEGER NOT NULL,
    "harvest_date" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "plantation_id" TEXT NOT NULL,

    CONSTRAINT "harvests_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."harvests" ADD CONSTRAINT "harvests_plantation_id_fkey" FOREIGN KEY ("plantation_id") REFERENCES "public"."plantations"("id") ON DELETE CASCADE ON UPDATE CASCADE;
