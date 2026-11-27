import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { RegistrationGuide } from "@/app/register/registration-guide";

const policy = {
  registrationPolicyTitle: "Class Guide",
  registrationPolicyContent: "Fees\nPaid monthly.",
  registrationPolicyAgreementLabel: "I agree.",
  registrationPolicyVersion: 4,
};

describe("the class guide on the registration form", () => {
  it("shows the whole guide in full mode", () => {
    const html = renderToStaticMarkup(<RegistrationGuide policy={{ ...policy, registrationPolicyDisplay: "FULL" }} />);
    expect(html).toContain("Paid monthly.");
    expect(html).not.toContain("<details");
  });

  it("puts the guide behind a closed \"Read the class guide\" button in collapsed mode", () => {
    const html = renderToStaticMarkup(<RegistrationGuide policy={{ ...policy, registrationPolicyDisplay: "COLLAPSED" }} />);
    expect(html).toContain("<details");
    expect(html).not.toContain("<details open");
    expect(html).toContain("Read the class guide");
  });

  it("renders nothing when the guide is hidden", () => {
    const hidden = { ...policy, registrationPolicyContent: null, registrationPolicyDisplay: "HIDDEN" as const };
    expect(renderToStaticMarkup(<RegistrationGuide policy={hidden} />)).toBe("");
  });
});
