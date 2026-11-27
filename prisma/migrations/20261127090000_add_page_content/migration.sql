-- Editable wording for the public pages (Content Portal → Page Text). Additive only.
CREATE TABLE "PageContent" (
    "pageKey" TEXT NOT NULL,
    "content" JSONB NOT NULL,
    "updatedByName" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PageContent_pkey" PRIMARY KEY ("pageKey")
);
