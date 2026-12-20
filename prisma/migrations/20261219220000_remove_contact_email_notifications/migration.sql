DROP INDEX "ContactLead_notificationStatus_createdAt_idx";
DROP INDEX "ContactLead_submissionId_key";

ALTER TABLE "ContactLead"
DROP COLUMN "subject",
DROP COLUMN "submissionId",
DROP COLUMN "notificationStatus",
DROP COLUMN "notificationMessageId";
