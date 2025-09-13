/*
  Warnings:

  - You are about to drop the column `crop_type` on the `plantations` table. All the data in the column will be lost.
  - You are about to drop the column `citizen_id` on the `requests` table. All the data in the column will be lost.
  - You are about to drop the column `latitude` on the `requests` table. All the data in the column will be lost.
  - You are about to drop the column `longitude` on the `requests` table. All the data in the column will be lost.
  - Added the required column `plantation_type_id` to the `plantations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `planted_date` to the `plantations` table without a default value. This is not possible if the table is not empty.
  - Made the column `site_id` on table `requests` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `latitude` to the `sites` table without a default value. This is not possible if the table is not empty.
  - Added the required column `longitude` to the `sites` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."requests" DROP CONSTRAINT "requests_citizen_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."requests" DROP CONSTRAINT "requests_site_id_fkey";

-- AlterTable
ALTER TABLE "public"."plantations" DROP COLUMN "crop_type",
ADD COLUMN     "harvested_date" TIMESTAMP(3),
ADD COLUMN     "plantation_type_id" TEXT NOT NULL,
ADD COLUMN     "planted_date" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "harvested_quantity" DROP NOT NULL;

-- AlterTable
ALTER TABLE "public"."requests" DROP COLUMN "citizen_id",
DROP COLUMN "latitude",
DROP COLUMN "longitude",
ALTER COLUMN "site_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "public"."sites" ADD COLUMN     "latitude" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "longitude" DOUBLE PRECISION NOT NULL;

-- CreateTable
CREATE TABLE "public"."plantation_types" (
    "id" TEXT NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "description" VARCHAR(255),
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "plantation_types_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "plantation_types_name_key" ON "public"."plantation_types"("name");

-- AddForeignKey
ALTER TABLE "public"."plantations" ADD CONSTRAINT "plantations_plantation_type_id_fkey" FOREIGN KEY ("plantation_type_id") REFERENCES "public"."plantation_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."requests" ADD CONSTRAINT "requests_site_id_fkey" FOREIGN KEY ("site_id") REFERENCES "public"."sites"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
