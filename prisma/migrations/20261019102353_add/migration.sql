-- AlterTable
ALTER TABLE "promises" ADD COLUMN     "address" TEXT,
ADD COLUMN     "dueDate" TIMESTAMP(3),
ADD COLUMN     "email" TEXT,
ADD COLUMN     "fullName" TEXT,
ADD COLUMN     "gender" TEXT,
ADD COLUMN     "nextOfKin" TEXT,
ADD COLUMN     "phone" TEXT,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'pending';
