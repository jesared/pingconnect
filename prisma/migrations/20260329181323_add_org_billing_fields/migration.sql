-- CreateEnum
CREATE TYPE "OrganizationPlan" AS ENUM ('STARTER', 'PRO', 'ENTERPRISE');

-- CreateEnum
CREATE TYPE "OrganizationStatus" AS ENUM ('ACTIVE', 'PAUSED', 'SUSPENDED');

-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "participants" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Organization" ADD COLUMN     "mrrCents" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "plan" "OrganizationPlan" NOT NULL DEFAULT 'STARTER',
ADD COLUMN     "status" "OrganizationStatus" NOT NULL DEFAULT 'ACTIVE';
