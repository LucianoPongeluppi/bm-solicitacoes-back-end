/*
  Warnings:

  - The values [TERMS_OF_SERVICE] on the enum `TermType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "public"."TermType_new" AS ENUM ('PRIVACY_POLICY', 'TERMS_OF_USE');
ALTER TABLE "public"."terms" ALTER COLUMN "type" TYPE "public"."TermType_new" USING ("type"::text::"public"."TermType_new");
ALTER TYPE "public"."TermType" RENAME TO "TermType_old";
ALTER TYPE "public"."TermType_new" RENAME TO "TermType";
DROP TYPE "public"."TermType_old";
COMMIT;
