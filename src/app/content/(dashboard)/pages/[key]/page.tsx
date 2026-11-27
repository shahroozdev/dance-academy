"use client";

import { ExternalLink, RotateCcw, Type } from "lucide-react";
import { useParams } from "next/navigation";

import { PAGE_CONTENT_SCHEMAS } from "@/actions/content.schema";
import { Button } from "@/components/common/button";
import { Card } from "@/components/common/card";
import { FORM, FormFeilds } from "@/components/common/form";
import { useContentUser } from "@/components/content/content-user-context";
import { EditorNotice, EditorSkeleton, FormFooter, FormSection, NotFoundState } from "@/components/content/editor-parts";
import { PageHeader } from "@/components/shared/page-header";
import type { QueryKey } from "@/hooks/query-registry";
import { useMutate } from "@/hooks/useMutate";
import { useQuery } from "@/hooks/useQuery";
import { PAGE_EDITOR_SECTIONS } from "@/lib/page-content-editor";
import type { PageContent } from "@/types/page-content";

import type { FieldValues } from "react-hook-form";
import type { ZodType } from "zod";

const INVALIDATE_KEYS: QueryKey[] = ["getContentPage", "getContentPages"];

export default function EditPageTextPage() {
  const key = useParams().key as string;
  const { isOwner } = useContentUser();
  const { data, isLoading } = useQuery("getContentPage", [key]);
  const { mutate, isLoading: isSaving, error } = useMutate("updatePageContent", { invalidateKeys: INVALIDATE_KEYS });

  if (isLoading && !data) return <EditorSkeleton />;
  if (!data) return <NotFoundState label="page" backHref="/content/pages" />;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`${data.label} page`}
        subtitle="Saved changes appear on the website straight away."
        actions={
          <Button variant="outline" asChild>
            {/* A plain anchor: this opens the public page in a new tab, outside the portal. */}
            <a href={data.path} target="_blank" rel="noreferrer">
              <ExternalLink className="size-4" />
              View page
            </a>
          </Button>
        }
      />
      {!isOwner && <EditorNotice>Only a Content Owner can change the page text.</EditorNotice>}
      <Card
        header={
          <div className="flex items-center gap-2">
            <Type className="size-5 text-muted-foreground" />
            <span className="text-sm font-medium">Page text</span>
          </div>
        }
        headerClassName="border-b"
      >
        {/* Each page has its own fields, so the form is typed loosely and checked by that page's schema. */}
        <FORM<FieldValues>
          schema={PAGE_CONTENT_SCHEMAS[data.key] as ZodType<FieldValues>}
          defaultValues={data.content}
          onSubmit={async (values) => {
            try {
              await mutate(data.key, values as PageContent);
            } catch {
              /* The error is shown in the footer. */
            }
          }}
        >
          {(form) => (
            <fieldset disabled={!isOwner} className="flex min-w-0 flex-col gap-8 p-4">
              {PAGE_EDITOR_SECTIONS[data.key].map((section) => (
                <FormSection key={section.title} title={section.title} description={section.description}>
                  {section.fields.map((field) => (
                    <FormFeilds
                      key={field.name}
                      name={field.name}
                      label={field.label}
                      type={field.multiline ? "textarea" : undefined}
                      required={field.required}
                    />
                  ))}
                </FormSection>
              ))}
              <div className="flex flex-col items-start gap-2 border-t pt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    Object.entries(data.defaults).forEach(([section, value]) =>
                      form.setValue(section, value, { shouldDirty: true }),
                    )
                  }
                >
                  <RotateCcw className="size-4" />
                  Restore original wording
                </Button>
                <p className="text-xs text-muted-foreground">
                  Fills in the website&apos;s original wording for this whole page. Nothing changes until you save.
                </p>
              </div>
              <FormFooter
                error={error}
                cancelHref="/content/pages"
                isSaving={isSaving}
                submitLabel="Save page text"
                disabled={!isOwner}
              />
            </fieldset>
          )}
        </FORM>
      </Card>
    </div>
  );
}
