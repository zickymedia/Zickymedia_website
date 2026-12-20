ALTER TABLE "ContactLead"
ADD COLUMN "subject" TEXT,
ADD COLUMN "submissionId" TEXT,
ADD COLUMN "notificationStatus" TEXT NOT NULL DEFAULT 'PENDING',
ADD COLUMN "notificationMessageId" TEXT;

CREATE UNIQUE INDEX "ContactLead_submissionId_key" ON "ContactLead"("submissionId");
CREATE INDEX "ContactLead_notificationStatus_createdAt_idx"
ON "ContactLead"("notificationStatus", "createdAt");
