-- DropForeignKey
ALTER TABLE "public"."plantations" DROP CONSTRAINT "plantations_site_id_fkey";

-- AddForeignKey
ALTER TABLE "public"."plantations" ADD CONSTRAINT "plantations_site_id_fkey" FOREIGN KEY ("site_id") REFERENCES "public"."sites"("id") ON DELETE CASCADE ON UPDATE CASCADE;
