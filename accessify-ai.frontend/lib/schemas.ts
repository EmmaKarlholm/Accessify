import { z } from "zod"

export const createWebsiteSchema = z.object({
  Title: z
    .string()
    .min(1, { error: "You must enter a title." })
    .max(200, { error: "Title cannot be longer than 200 characters." }),

  BaseURL: z
    .string()
    .min(1, { error: "You must enter a URL." })
    .transform((urlInput) => {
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
    .pipe(z.url({ error: "A valid URL format is required." })),
})

export type CreateWebsiteFormValues = z.infer<typeof createWebsiteSchema>
