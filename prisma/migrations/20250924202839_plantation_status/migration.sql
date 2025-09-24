/*
  Warnings:

  - You are about to drop the column `is_active` on the `plantations` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "public"."PlantationStatus" AS ENUM ('GROWING', 'FINISHED');

-- AlterTable
ALTER TABLE "public"."plantations" DROP COLUMN "is_active",
ADD COLUMN     "status" "public"."PlantationStatus" NOT NULL DEFAULT 'GROWING';
