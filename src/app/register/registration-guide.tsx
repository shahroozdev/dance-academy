import { BookOpenText, ChevronDown } from "lucide-react";

import type { PublicRegistrationPolicy } from "@/actions/settings";
import { RegistrationPolicyContent } from "@/components/common/registration-policy-content";

/** The line above the guide and consent boxes, matching how the owner chose to show the guide. */
export const REGISTRATION_GUIDE_INTRO = {
  FULL: "Please review the class guide, then confirm your choices to complete registration.",
  COLLAPSED: "Open the class guide to review it, then confirm your choices to complete registration.",
  HIDDEN: "Please confirm your choices to complete registration.",
} as const;

/**
 * The studio's class guide on the registration form: in full, behind a "Read the class guide"
 * button, or not at all (Studio Admin → Settings → Registration Policies). When hidden, the guide's
 * text is never sent to the page.
 */
export function RegistrationGuide({ policy }: { policy: PublicRegistrationPolicy }) {
  const content = policy.registrationPolicyContent;
  if (content === null) return null;

  const guide = (
    <RegistrationPolicyContent
      title={policy.registrationPolicyTitle}
      content={content}
      version={policy.registrationPolicyVersion}
    />
  );

  return {
    FULL: () => (
      <div className="relative overflow-hidden rounded-xl border bg-muted/20 shadow-sm">
        <div className="max-h-[34rem] overflow-y-auto p-4 pr-3 sm:p-5 sm:pr-4">{guide}</div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-background/90 to-transparent" />
      </div>
    ),
    COLLAPSED: () => (
      <details className="group overflow-hidden rounded-xl border bg-muted/20 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 font-medium text-foreground [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2">
            <BookOpenText className="size-4 text-primary" aria-hidden="true" />
            Read the class guide
          </span>
          <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="max-h-[34rem] overflow-y-auto border-t p-4 pr-3 sm:p-5 sm:pr-4">{guide}</div>
      </details>
    ),
    HIDDEN: () => null,
  }[policy.registrationPolicyDisplay]();
}
