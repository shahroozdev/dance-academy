"use client";

import { useParams } from "next/navigation";

import { Card } from "@/components/common/card";
import { useContentUser } from "@/components/content/content-user-context";
import { DanceStyleForm } from "@/components/content/dance-style-form";
import { EditorNotice, EditorSkeleton, NotFoundState, VisibilityBadge } from "@/components/content/editor-parts";
import { PageHeader } from "@/components/shared/page-header";
import type { QueryKey } from "@/hooks/query-registry";
import { useMutate } from "@/hooks/useMutate";
import { useQuery } from "@/hooks/useQuery";

const INVALIDATE_KEYS: QueryKey[] = ["getContentDanceStyleById", "getContentDanceStyles"];

export default function EditDanceStylePage() {
  const id = useParams().id as string;
  const { isOwner } = useContentUser();
  const { data, isLoading } = useQuery("getContentDanceStyleById", [id]);
  const { mutate, isLoading: isSaving, error } = useMutate("updateDanceStyle", { invalidateKeys: INVALIDATE_KEYS });

  if (isLoading && !data) return <EditorSkeleton />;
  if (!data) return <NotFoundState label="dance style" backHref="/content/dance-styles" />;

  // A style that is on the website is live content, so only an owner changes it.
  const canEdit = isOwner || !data.isVisible;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={data.name}
        subtitle="The name, and whether classes are offered, are changed in Studio Admin → Programs."
        actions={<VisibilityBadge isVisible={data.isVisible} />}
      />
      {!data.isActive && (
        <EditorNotice>
          This program is inactive in Studio Admin, so the website does not show it even if it is switched on here.
        </EditorNotice>
      )}
      {data.isPrefilled && (
        <EditorNotice>
          The text below is the website&apos;s current wording for this style. It is saved here when you press Save.
        </EditorNotice>
      )}
      {!canEdit && (
        <EditorNotice>
          This style is shown on the website, so only a Content Owner can change it. You can still read it here.
        </EditorNotice>
      )}
      <Card>
        <DanceStyleForm
          defaultValues={data.values}
          hasBuiltInPhoto={data.hasBuiltInPhoto}
          onSubmit={(values) => mutate(id, values)}
          isSaving={isSaving}
          error={error}
          disabled={!canEdit}
        />
      </Card>
    </div>
  );
}
