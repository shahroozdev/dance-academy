"use client";

import { ArrowDown, ArrowUp, Music } from "lucide-react";
import { useMemo } from "react";

import { Badge } from "@/components/common/badge";
import { Button } from "@/components/common/button";
import { ContentTable, type ContentColumn } from "@/components/content/content-table";
import { useContentUser } from "@/components/content/content-user-context";
import { EditorNotice, VisibilityBadge } from "@/components/content/editor-parts";
import { PageHeader } from "@/components/shared/page-header";
import type { QueryData } from "@/hooks/query-registry";
import { useMutate } from "@/hooks/useMutate";
import { useQuery } from "@/hooks/useQuery";

type StyleRow = QueryData<"getContentDanceStyles">[number];

const BASE_COLUMNS: ContentColumn<StyleRow>[] = [
  { header: "Program", cell: (style) => <span className="font-medium">{style.name}</span> },
  {
    header: "Studio Admin",
    cell: (style) => <Badge variant={style.isActive ? "outline" : "secondary"}>{style.isActive ? "Active" : "Inactive"}</Badge>,
  },
  { header: "Website", cell: (style) => <VisibilityBadge isVisible={style.websiteVisible} /> },
  {
    header: "Ready",
    cell: (style) => {
      const missing = [!style.hasDetails && "text", !style.hasPhoto && "photo"].filter(Boolean).join(" and ");
      return <span className="text-sm text-muted-foreground">{missing ? `Needs ${missing}` : "Ready"}</span>;
    },
  },
];

export default function DanceStylesPage() {
  const { isOwner } = useContentUser();
  const { data, isLoading, error } = useQuery("getContentDanceStyles", []);
  const { mutate: move, isLoading: isMoving } = useMutate("moveDanceStyle", { invalidateKeys: ["getContentDanceStyles"] });
  const noneShown = !!data && !data.some((style) => style.websiteVisible && style.isActive);

  const columns = useMemo<ContentColumn<StyleRow>[]>(() => {
    if (!isOwner) return BASE_COLUMNS;
    return [
      ...BASE_COLUMNS,
      {
        header: "Order",
        cell: (style) => (
          // Keeps a click on these buttons from also opening the style (the row is clickable).
          <div className="flex gap-1" onClick={(event) => event.stopPropagation()}>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Move ${style.name} earlier`}
              disabled={isMoving}
              onClick={() => move(style.id, "up")}
            >
              <ArrowUp />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Move ${style.name} later`}
              disabled={isMoving}
              onClick={() => move(style.id, "down")}
            >
              <ArrowDown />
            </Button>
          </div>
        ),
      },
    ];
  }, [isOwner, isMoving, move]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dance Styles"
        subtitle="Studio Admin's dance programs, as shown on the Training page, the home page, and the contact form. Add or rename a program in Studio Admin → Programs."
      />
      {noneShown && (
        <EditorNotice>
          No style is switched on yet, so the website keeps showing its original four styles. Once one is switched on,
          the website shows only the styles switched on here.
        </EditorNotice>
      )}
      <ContentTable
        icon={Music}
        title="All Programs"
        rows={data}
        isLoading={isLoading}
        error={error}
        emptyMessage="No dance programs yet. Add one in Studio Admin → Programs."
        columns={columns}
        rowKey={(style) => style.id}
        rowHref={(style) => `/content/dance-styles/${style.id}`}
      />
    </div>
  );
}
