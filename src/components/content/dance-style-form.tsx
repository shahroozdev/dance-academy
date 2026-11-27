"use client";

import { danceStyleSchema, type DanceStyleInput } from "@/actions/content.schema";
import { FORM, FormFeilds } from "@/components/common/form";
import { Switch } from "@/components/common/switch";
import { useContentUser } from "@/components/content/content-user-context";
import { FormFooter, FormSection } from "@/components/content/editor-parts";
import { MediaField } from "@/components/content/media-field";
import { useQuery } from "@/hooks/useQuery";

type DanceStyleFormProps = {
  defaultValues: DanceStyleInput;
  /** Whether the website can fall back to a Website Settings photo when none is chosen here. */
  hasBuiltInPhoto: boolean;
  onSubmit: (values: DanceStyleInput) => Promise<unknown>;
  isSaving: boolean;
  error?: unknown;
  disabled?: boolean;
};

export function DanceStyleForm({ defaultValues, hasBuiltInPhoto, onSubmit, isSaving, error, disabled = false }: DanceStyleFormProps) {
  const { isOwner } = useContentUser();
  const { data: assets } = useQuery("getContentMediaAssets", [{ kind: "IMAGE" }]);

  return (
    <FORM
      schema={danceStyleSchema}
      defaultValues={defaultValues}
      onSubmit={async (values) => {
        try {
          await onSubmit(values);
        } catch {
          /* The error is shown in the footer. */
        }
      }}
    >
      {(form) => (
        <fieldset disabled={disabled} className="flex min-w-0 flex-col gap-8 p-4">
          <FormSection title="On the website" description="Leave a blank line in a text box to start a new paragraph.">
            <FormFeilds<DanceStyleInput>
              name="summary"
              label="Short summary (home page card)"
              type="textarea"
              placeholder="One or two sentences."
            />
            <FormFeilds<DanceStyleInput> name="description" label="Training page text" type="textarea" />
            <FormFeilds<DanceStyleInput> name="audience" label="Who it is for (optional)" placeholder="e.g. Adults" />
            <MediaField<DanceStyleInput> name="photoId" label="Photo" assets={assets} />
            <p className="text-sm text-muted-foreground">
              {hasBuiltInPhoto
                ? "With no photo chosen, the website keeps this style's current Training photo (changeable in Website Settings)."
                : "Choose a photo before showing this style on the website."}
            </p>
          </FormSection>

          <FormSection title="Visibility">
            <div className="flex items-center justify-between gap-4 rounded-md border p-3">
              <div className="min-w-0">
                <label htmlFor="style-visible" className="text-sm font-medium">
                  Show this style on the website
                </label>
                <p className="text-sm text-muted-foreground">
                  {isOwner
                    ? "Shown on the Training page, the home page, and in the contact form's choices."
                    : "Only a Content Owner can show or hide a dance style."}
                </p>
              </div>
              <Switch
                id="style-visible"
                checked={form.watch("isVisible")}
                onCheckedChange={(checked) => form.setValue("isVisible", checked, { shouldDirty: true })}
                disabled={disabled || !isOwner}
              />
            </div>
          </FormSection>

          <FormFooter
            error={error}
            cancelHref="/content/dance-styles"
            isSaving={isSaving}
            submitLabel="Save changes"
            disabled={disabled}
          />
        </fieldset>
      )}
    </FORM>
  );
}
