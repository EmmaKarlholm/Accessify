import * as z from "zod"

export const formSchema = z
  .object({
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(50, "Username must be at most 50 characters"),
    fullname: z
      .string()
      .min(1, "Name must be at least 1 character")
      .max(100, "Name must be at most 100 characters"),
    email: z.email("Please input a valid email").min(1, "Email can't be blank"),
    password: z.union([
      z.literal(""),
      z
        .string()
        .min(12, "Password must be at least 12 characters")
        .max(100, "Password must be at most 100 characters")
        .regex(
          // Regexp info:
          //   \p{Ll} is all lower case,
          //   \p{Lu} is all upper case,
          //   +$/u adds all unicode characters
          /^(?=.*\p{Ll})(?=.*\p{Lu}).+$/u,
          "Password must contain at least one lower and one upper case character"
        ),
    ]),
    currentPassword: z.string(),
    confirmPassword: z.string(),
  })
  .refine(data => data.password === "" || data.currentPassword !== "", {
    message: "Please enter your current password",
    path: ["currentPassword"],
  })
  .refine(
    data => data.password === "" || data.password === data.confirmPassword,
    { message: "Passwords do not match", path: ["confirmPassword"] }
  )

export type FormValues = z.infer<typeof formSchema>

export const simpleFields: {
  name: "username" | "fullname" | "email"
  label: string
  placeholder: string
}[] = [
  { name: "username", label: "Username", placeholder: "New username" },
  { name: "fullname", label: "Full Name", placeholder: "What is your new name?" },
  { name: "email", label: "Email", placeholder: "New email address" },
]
