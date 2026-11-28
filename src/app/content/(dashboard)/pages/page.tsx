"use client";

import { Type } from "lucide-react";

import { Badge } from "@/components/common/badge";
import { ContentTable, type ContentColumn } from "@/components/content/content-table";
import { useContentUser } from "@/components/content/content-user-context";
import { EditorNotice } from "@/components/content/editor-parts";
import { PageHeader } from "@/components/shared/page-header";
import { useQuery } from "@/hooks/useQuery";
import type { ContentPageSummary } from "@/types/page-content";

const formatChange = (page: ContentPageSummary) =>
  page.updatedAt
    ? `${new Date(page.updatedAt).toLocaleDateString("en-US", { dateStyle: "medium" })}${page.updatedByName ? ` by ${page.updatedByName}` : ""}`
    : "—";

const COLUMNS: ContentColumn<ContentPageSummary>[] = [
  { header: "Page", cell: (page) => <span className="font-medium">{page.label}</span> },
  { header: "Heading", cell: (page) => <span className="line-clamp-1">{page.headingPreview}</span> },
  {
    header: "Wording",
    cell: (page) => <Badge variant={page.isSaved ? "default" : "secondary"}>{page.isSaved ? "Edited" : "Original"}</Badge>,
  },
  { header: "Last changed", cell: formatChange },
];

export default function PageTextListPage() {
  const { isOwner } = useContentUser();
  const { data, isLoading, error } = useQuery("getContentPages", []);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Page Text"
        subtitle="The headings and text on each website page. Saved changes appear on the website straight away."
      />
      {!isOwner && <EditorNotice>Only a Content Owner can change the page text.</EditorNotice>}
      <p className="text-sm text-muted-foreground">
        The registration form&apos;s class guide, and whether parents see it, is changed in Studio Admin → Settings →
        Registration Policies.
      </p>
      <ContentTable
        icon={Type}
        title="Website Pages"
        rows={data}
        isLoading={isLoading}
        error={error}
        emptyMessage="No pages found."
        columns={COLUMNS}
        rowKey={(page) => page.key}
        rowHref={(page) => `/content/pages/${page.key}`}
      />
    </div>
  );
}
