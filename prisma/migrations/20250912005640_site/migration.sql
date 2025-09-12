/*
  Warnings:

  - You are about to drop the column `admin_id` on the `requests` table. All the data in the column will be lost.
  - You are about to drop the column `cropType` on the `sites` table. All the data in the column will be lost.
  - You are about to alter the column `area` on the `sites` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Integer`.
  - Added the required column `workers` to the `sites` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."requests" DROP CONSTRAINT "requests_admin_id_fkey";

-- AlterTable
ALTER TABLE "public"."requests" DROP COLUMN "admin_id";

-- AlterTable
ALTER TABLE "public"."sites" DROP COLUMN "cropType",
ADD COLUMN     "workers" INTEGER NOT NULL,
ALTER COLUMN "area" SET DATA TYPE INTEGER;
