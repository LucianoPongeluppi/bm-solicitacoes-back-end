/*
  Warnings:

  - Added the required column `color_hexadecimal` to the `plantation_types` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."plantation_types" ADD COLUMN     "color_hexadecimal" VARCHAR(20) NOT NULL;
