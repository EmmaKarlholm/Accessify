import { z } from "zod"

export const createWebsiteSchema = z.object({
  Title: z
    .string()
    .min(1, { message: "You must enter a title." })
    .max(200, { message: "Title cannot be longer than 200 characters." }),

  BaseURL: z
    .string()
    .min(1, { message: "You must enter a URL." })
    .transform(urlInput => {
      const trimmedUrl = urlInput.trim()

      if (
        !trimmedUrl.startsWith("http://") &&
        !trimmedUrl.startsWith("https://")
      ) {
        return `https://${trimmedUrl}`
      } else {
        return trimmedUrl
      }
    })
    .pipe(z.url({ message: "A valid URL format is required." })),
})

export type CreateWebsiteFormValues = z.infer<typeof createWebsiteSchema>

export const requestAccountDeletionSchema = z
  .object({
    password: z
      .string()
      .min(1, { message: "You must enter your current password." }),
    confirmPassword: z
      .string()
      .min(1, { message: "You must confirm your password." }),
  })
  .refine(data => data.password === data.confirmPassword, {
    message:
      "The passwords you provided do not match. Ensure they are identical and try again",
    path: ["confirmPassword"],
  })

export type RequestAccountDeletionFormValues = z.infer<
  typeof requestAccountDeletionSchema
>
