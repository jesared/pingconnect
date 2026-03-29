-- CreateEnum
CREATE TYPE "LogType" AS ENUM ('INFO', 'BILLING', 'SECURITY');

-- AlterTable
ALTER TABLE "Organization" ADD COLUMN     "eventLimit" INTEGER NOT NULL DEFAULT 10,
ADD COLUMN     "seatLimit" INTEGER NOT NULL DEFAULT 50;

-- CreateTable
CREATE TABLE "OrganizationLog" (
    "id" TEXT NOT NULL,
    "organizationId" TEXT NOT NULL,
    "type" "LogType" NOT NULL DEFAULT 'INFO',
    "message" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OrganizationLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "OrganizationLog_organizationId_createdAt_idx" ON "OrganizationLog"("organizationId", "createdAt");

-- AddForeignKey
ALTER TABLE "OrganizationLog" ADD CONSTRAINT "OrganizationLog_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
