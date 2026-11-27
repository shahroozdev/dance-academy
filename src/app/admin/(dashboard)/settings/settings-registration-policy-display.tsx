"use client";

import { Save, SlidersHorizontal } from "lucide-react";

import type { StudioSettingsData } from "@/actions/settings";
import { registrationPolicyDisplaySchema, type RegistrationPolicyDisplayInput } from "@/actions/settings.schema";
import { Button } from "@/components/common/button";
import { Card, CardTitle } from "@/components/common/card";
import { FORM, FormFeilds } from "@/components/common/form";
import { useMutate } from "@/hooks/useMutate";

const DISPLAY_OPTIONS = [
  { value: "FULL", label: "Show the full guide" },
  { value: "COLLAPSED", label: "Show a \"Read the class guide\" button" },
  { value: "HIDDEN", label: "Hide the guide (agreement only)" },
];

const DISPLAY_HELP = {
  FULL: "Parents see the whole guide next to the agreement, as they do today.",
  COLLAPSED: "The guide stays on the form but is closed until a parent opens it.",
  HIDDEN:
    "The guide's text is not on the website at all, so share it with families yourself. Consider changing the agreement wording below to say so, e.g. \"I agree to the studio's policies, which the studio has shared with me.\"",
} as const;

/** How the public registration form shows the class guide. Changing it does not create a new policy version. */
export function RegistrationPolicyDisplayCard({ settings }: { settings: StudioSettingsData }) {
  const { mutate, isLoading } = useMutate("updateRegistrationPolicyDisplay", { invalidateKeys: ["getStudioSettings"] });

  return (
    <Card
      header={
        <CardTitle className="flex items-center gap-2 text-base">
          <SlidersHorizontal className="size-4 text-primary" />
          On the Registration Form
        </CardTitle>
      }
      headerClassName="border-b"
    >
      <FORM<RegistrationPolicyDisplayInput>
        schema={registrationPolicyDisplaySchema}
        defaultValues={{ registrationPolicyDisplay: settings.registrationPolicyDisplay }}
        onSubmit={(data) => mutate(data)}
      >
        {(form) => (
          <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1 space-y-2">
              <FormFeilds<RegistrationPolicyDisplayInput>
                name="registrationPolicyDisplay"
                label="How parents see the class guide"
                type="select"
                options={DISPLAY_OPTIONS}
              />
              <p className="text-xs leading-5 text-muted-foreground">
                {DISPLAY_HELP[form.watch("registrationPolicyDisplay")]} The agreement tick box is always required, and this
                does not change the policy version.
              </p>
            </div>
            <Button type="submit" disabled={isLoading || !form.formState.isDirty}>
              <Save className="size-4" />
              {isLoading ? "Saving..." : "Save"}
            </Button>
          </div>
        )}
      </FORM>
    </Card>
  );
}
