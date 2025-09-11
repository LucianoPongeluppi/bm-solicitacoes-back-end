-- AlterTable
ALTER TABLE "public"."orders" ADD COLUMN     "site_id" TEXT;

-- CreateTable
CREATE TABLE "public"."sites" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "area" DOUBLE PRECISION NOT NULL,
    "crop_type" TEXT NOT NULL,
    "planted_quantity" INTEGER NOT NULL,
    "harvested_quantity" INTEGER NOT NULL,
    "workers" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "citizen_id" TEXT NOT NULL,

    CONSTRAINT "sites_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."sites" ADD CONSTRAINT "sites_citizen_id_fkey" FOREIGN KEY ("citizen_id") REFERENCES "public"."citizens"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."orders" ADD CONSTRAINT "orders_site_id_fkey" FOREIGN KEY ("site_id") REFERENCES "public"."sites"("id") ON DELETE SET NULL ON UPDATE CASCADE;
