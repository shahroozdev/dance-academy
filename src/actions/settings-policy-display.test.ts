import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ requireOwner: vi.fn(), findUnique: vi.fn(), upsert: vi.fn() }));

vi.mock("@/actions/access", () => ({ requireAdmin: vi.fn(), requireOwner: mocks.requireOwner }));
vi.mock("@/lib/cloudinary", () => ({ CLOUDINARY_ADMIN_FOLDER: "admin", uploadNewFile: vi.fn() }));
vi.mock("@/lib/db", () => ({ db: { studioSettings: { findUnique: mocks.findUnique, upsert: mocks.upsert } } }));

import { getPublicRegistrationPolicy, updateRegistrationPolicyDisplay } from "@/actions/settings";

const saved = {
  registrationPolicyTitle: "Class Guide",
  registrationPolicyContent: "Fees\nPaid monthly.",
  registrationPolicyAgreementLabel: "I agree.",
  registrationPolicyVersion: 4,
};

beforeEach(() => {
  vi.resetAllMocks();
});

describe("registration guide display", () => {
  it("sends the guide to the form when it is shown in full or behind a button", async () => {
    for (const display of ["FULL", "COLLAPSED"] as const) {
      mocks.findUnique.mockResolvedValue({ ...saved, registrationPolicyDisplay: display });
      await expect(getPublicRegistrationPolicy()).resolves.toMatchObject({
        registrationPolicyContent: "Fees\nPaid monthly.",
        registrationPolicyDisplay: display,
      });
    }
  });

  it("never sends a hidden guide's text to the website, but keeps the agreement", async () => {
    mocks.findUnique.mockResolvedValue({ ...saved, registrationPolicyDisplay: "HIDDEN" });
    await expect(getPublicRegistrationPolicy()).resolves.toEqual({
      ...saved,
      registrationPolicyContent: null,
      registrationPolicyDisplay: "HIDDEN",
    });
  });

  it("changes the display without creating a new policy version", async () => {
    mocks.upsert.mockResolvedValue({ ...saved, registrationPolicyDisplay: "HIDDEN", smtpPassword: null, whatsappAccessToken: null });
    await updateRegistrationPolicyDisplay({ registrationPolicyDisplay: "HIDDEN" });
    expect(mocks.requireOwner).toHaveBeenCalled();
    expect(mocks.upsert).toHaveBeenCalledWith(expect.objectContaining({ update: { registrationPolicyDisplay: "HIDDEN" } }));
  });

  it("refuses a display it does not know", async () => {
    await expect(updateRegistrationPolicyDisplay({ registrationPolicyDisplay: "LINK" as never })).rejects.toThrow();
    expect(mocks.upsert).not.toHaveBeenCalled();
  });
});
