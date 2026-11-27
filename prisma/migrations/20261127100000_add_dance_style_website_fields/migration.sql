-- Website presentation of each dance program (Content Portal → Dance Styles). Additive only.
-- AlterTable
ALTER TABLE "DanceProgram" ADD COLUMN     "websiteAudience" TEXT,
ADD COLUMN     "websiteDescription" TEXT,
ADD COLUMN     "websitePhotoId" TEXT,
ADD COLUMN     "websiteSortOrder" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "websiteSummary" TEXT,
ADD COLUMN     "websiteVisible" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE INDEX "DanceProgram_websiteVisible_idx" ON "DanceProgram"("websiteVisible");

-- AddForeignKey
ALTER TABLE "DanceProgram" ADD CONSTRAINT "DanceProgram_websitePhotoId_fkey" FOREIGN KEY ("websitePhotoId") REFERENCES "MediaAsset"("id") ON DELETE SET NULL ON UPDATE CASCADE;

