import { z } from "zod";

const hexColorRegex = /^#[0-9A-Fa-f]{6}$/;

// primaryColor/secondaryColor/accentColor come from a fixed set of presets in the UI (see
// THEME_PRESETS in settings-client.tsx), but validated as plain hex here since that's what
// actually gets stored — the schema doesn't need to know about the preset list.
export const themeSettingsSchema = z.object({
  primaryColor: z.string().regex(hexColorRegex, "Must be a valid hex color (e.g. #9B1B5E)"),
  secondaryColor: z.string().regex(hexColorRegex, "Must be a valid hex color"),
  accentColor: z.string().regex(hexColorRegex, "Must be a valid hex color"),
  fontSize: z.enum(["SMALL", "MEDIUM", "LARGE"]),
});

export type ThemeSettingsInput = z.infer<typeof themeSettingsSchema>;

export const businessProfileSchema = z.object({
  studioName: z.string().min(1).max(100),
});

export type BusinessProfileInput = z.infer<typeof businessProfileSchema>;

export const registrationPolicySettingsSchema = z.object({
  registrationPolicyTitle: z.string().trim().min(1, "Enter a policy title").max(200),
  registrationPolicyContent: z.string().trim().min(1, "Enter the policy content").max(20000),
  registrationPolicyAgreementLabel: z.string().trim().min(1, "Enter the agreement wording").max(500),
});

export type RegistrationPolicySettingsInput = z.infer<typeof registrationPolicySettingsSchema>;

/** How the public registration form shows the class guide. Saved on its own: it is not a new policy version. */
export const registrationPolicyDisplaySchema = z.object({ registrationPolicyDisplay: z.enum(["FULL", "COLLAPSED", "HIDDEN"]) });
export type RegistrationPolicyDisplayInput = z.infer<typeof registrationPolicyDisplaySchema>;

// Percentages are entered as a fraction (e.g. 0.05 = 5%).
export const discountSettingsSchema = z.object({
  multiClassDiscountPct: z.coerce.number().min(0, "Must be 0 or greater").max(1, "Must be 1 or less (e.g. 0.05 for 5%)"),
  siblingDiscountPct: z.coerce.number().min(0, "Must be 0 or greater").max(1, "Must be 1 or less (e.g. 0.05 for 5%)"),
});

export type DiscountSettingsInput = z.infer<typeof discountSettingsSchema>;

// dueDayOfMonth is a calendar day (1-28, to stay valid in every month); reminders fire this many
// days after that date passes on a still-UNPAID/PARTIAL bill (§5.4).
export const reminderSettingsSchema = z.object({
  dueDayOfMonth: z.coerce.number().int().min(1, "Must be between 1 and 28").max(28, "Must be between 1 and 28"),
  paymentReminderDaysAfterDue: z.coerce.number().int().min(0, "Must be 0 or greater").max(60, "Must be 60 or less"),
});

export type ReminderSettingsInput = z.infer<typeof reminderSettingsSchema>;

export const billingAlertSettingsSchema = z.object({
  billingAlertEnabled: z.boolean(),
  parentNotificationAlertEnabled: z.boolean(),
  registrationAlertEnabled: z.boolean(),
  paymentRecordedAlertEnabled: z.boolean(),
  creditAlertEnabled: z.boolean(),
  billingFailureAlertEnabled: z.boolean(),
  parentNotificationFailureAlertEnabled: z.boolean(),
  paymentReminderFailureAlertEnabled: z.boolean(),
  unfinalizedFeeAlertEnabled: z.boolean(),
  billingAlertEmail: z.email("Enter a valid email address").max(255).optional().or(z.literal("")),
});

export type BillingAlertSettingsInput = z.infer<typeof billingAlertSettingsSchema>;

// smtpPassword is left blank when the studio doesn't want to change the stored secret.
export const smtpSettingsSchema = z.object({
  smtpHost: z.string().max(255).optional().or(z.literal("")),
  smtpPort: z.coerce.number().int().min(1).max(65535).optional(),
  smtpSecure: z.boolean().optional(),
  smtpUser: z.string().max(255).optional().or(z.literal("")),
  smtpPassword: z.string().max(500).optional().or(z.literal("")),
  emailFrom: z.string().max(255).optional().or(z.literal("")),
});

export type SmtpSettingsInput = z.infer<typeof smtpSettingsSchema>;

// whatsappAccessToken is left blank when the studio doesn't want to change the stored secret.
export const whatsappSettingsSchema = z.object({
  whatsappPhoneNumberId: z.string().max(255).optional().or(z.literal("")),
  whatsappBusinessAccountId: z.string().max(255).optional().or(z.literal("")),
  whatsappAccessToken: z.string().max(1000).optional().or(z.literal("")),
});

export type WhatsappSettingsInput = z.infer<typeof whatsappSettingsSchema>;

export const studioSettingsUpdateSchema = themeSettingsSchema
  .merge(businessProfileSchema)
  .merge(discountSettingsSchema)
  .merge(reminderSettingsSchema)
  .merge(billingAlertSettingsSchema)
  .merge(smtpSettingsSchema)
  .merge(whatsappSettingsSchema)
  .partial();

export type StudioSettingsUpdateInput = z.infer<typeof studioSettingsUpdateSchema>;
