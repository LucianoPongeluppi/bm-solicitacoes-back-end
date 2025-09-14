/*
  Warnings:

  - You are about to drop the column `plantation_type_id` on the `plantations` table. All the data in the column will be lost.
  - Added the required column `crop_type_id` to the `plantations` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."plantations" DROP CONSTRAINT "plantations_plantation_type_id_fkey";

-- AlterTable
ALTER TABLE "public"."plantations" DROP COLUMN "plantation_type_id",
ADD COLUMN     "crop_type_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."plantations" ADD CONSTRAINT "plantations_crop_type_id_fkey" FOREIGN KEY ("crop_type_id") REFERENCES "public"."plantation_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
