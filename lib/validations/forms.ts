/**
 * Schemas for public forms (contact, event registration) with user-facing error messages.
 */

import * as z from "zod"
import { ContactBodySchema } from "@linkcraft/contracts"

// The contact form uses the API's own rules, so both sides always agree.
export const contactSchema = ContactBodySchema

// Validates public event attendee registration fields and required consent checkbox.
export const registrationSchema = z.object({
  name: z.string().min(1, "Enter your name."),
  email: z
    .string()
    .min(1, "Enter your email.")
    .email("Enter a valid email address."),
  phone: z.string().optional(),
  consent: z.boolean().refine((v) => v, "Please agree to continue."),
})

export type ContactData = z.infer<typeof contactSchema>
export type RegistrationData = z.infer<typeof registrationSchema>
