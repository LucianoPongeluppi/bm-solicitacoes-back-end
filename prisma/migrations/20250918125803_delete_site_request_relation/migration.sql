-- DropForeignKey
ALTER TABLE "public"."requests" DROP CONSTRAINT "requests_site_id_fkey";

-- AlterTable
ALTER TABLE "public"."requests" ALTER COLUMN "site_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."requests" ADD CONSTRAINT "requests_site_id_fkey" FOREIGN KEY ("site_id") REFERENCES "public"."sites"("id") ON DELETE SET NULL ON UPDATE CASCADE;
