import { z } from "zod";
import { emailSchema, honeypotSchema, utmSchema, websiteSchema } from "./shared";
import { normalizeCountryPhone } from "./phoneValidation";



export const partnerEnquirySchema = z.object({
  organisation: z.string().trim().min(2, "Enter your organisation name").max(150),
  organisationType: z.string().trim().min(2, "Enter your organisation type").max(150),
  country: z.string().trim().min(2, "Select a country").max(100),
  website: websiteSchema,
  contactPerson: z.string().trim().min(1, "Enter a contact person").max(100),
  designation: z.string().trim().max(100).optional(),
  email: emailSchema,
  phone: z.string().trim().min(1, "Enter your phone number").max(18),
  approximateMembership: z.string().trim().max(100).optional(),
  industryRepresented: z.string().trim().max(200).optional(),
  natureOfEnquiry: z.string().trim().min(2, "Describe the nature of your enquiry").max(200),
  message: z.string().trim().max(2000).optional(),
  website_hp: honeypotSchema,
  startedAt: z.number().optional(),
  utm: utmSchema,
  landingPage: z.string().max(300).optional(),
}).superRefine((data, ctx) => {
  if (!normalizeCountryPhone(data.phone, data.country, false)) {
    ctx.addIssue({ code: "custom", path: ["phone"], message: "Enter a valid phone number for the selected country." });
  }
}).transform(data => ({
  ...data,
  phone: normalizeCountryPhone(data.phone, data.country, false) ?? data.phone,
}));

export type PartnerEnquiryInput = z.infer<typeof partnerEnquirySchema>;
