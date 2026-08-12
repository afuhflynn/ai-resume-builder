-- AlterTable
ALTER TABLE "Referral" ALTER COLUMN "referredId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Resume" ADD COLUMN     "certifications" JSONB[] DEFAULT ARRAY[]::JSONB[],
ADD COLUMN     "designConfig" JSONB,
ADD COLUMN     "format" TEXT,
ADD COLUMN     "isBlackWhite" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "leadership" JSONB[] DEFAULT ARRAY[]::JSONB[],
ADD COLUMN     "portfolioLinks" JSONB[] DEFAULT ARRAY[]::JSONB[],
ADD COLUMN     "qrEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "references" JSONB[] DEFAULT ARRAY[]::JSONB[],
ADD COLUMN     "viewCount" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "JobApplication" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "resumeId" TEXT,
    "company" TEXT NOT NULL,
    "position" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "interviewDate" TIMESTAMP(3),
    "contacts" JSONB[] DEFAULT ARRAY[]::JSONB[],
    "priority" TEXT,
    "salaryMin" INTEGER,
    "salaryMax" INTEGER,
    "salaryRange" TEXT,
    "currency" TEXT,
    "location" TEXT,
    "notes" TEXT,
    "appliedDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "JobApplication_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "JobApplication_userId_idx" ON "JobApplication"("userId");

-- CreateIndex
CREATE INDEX "JobApplication_resumeId_idx" ON "JobApplication"("resumeId");

-- CreateIndex
CREATE INDEX "JobApplication_status_idx" ON "JobApplication"("status");

-- CreateIndex
CREATE INDEX "JobApplication_priority_idx" ON "JobApplication"("priority");

-- CreateIndex
CREATE INDEX "JobApplication_company_idx" ON "JobApplication"("company");

-- CreateIndex
CREATE INDEX "Resume_viewCount_idx" ON "Resume"("viewCount");

-- AddForeignKey
ALTER TABLE "JobApplication" ADD CONSTRAINT "JobApplication_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobApplication" ADD CONSTRAINT "JobApplication_resumeId_fkey" FOREIGN KEY ("resumeId") REFERENCES "Resume"("id") ON DELETE SET NULL ON UPDATE CASCADE;
