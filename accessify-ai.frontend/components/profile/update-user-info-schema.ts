import * as z from "zod"

export const formSchema = z
  .object({
    username: z
      .string()
      .min(3, "Username must be at least 3 characters long.")
      .max(50, "Username must be at most 50 characters long."),
    fullname: z
      .string()
      .min(1, "Name must be at least 1 character.")
      .max(100, "Name must be at most 100 characters."),
    email: z.email("Please input a valid email").min(1, "Email can't be blank"),
    password: z.union([
      z.literal(""),
      z
        .string()
        .min(12, "Password must be at least 12 characters.")
        .max(100, "Password must be at most 100 characters.")
        // Regexp info:
        //   \p{Ll} is all lower case,
        //   \p{Lu} is all upper case,
        //   and adding /u allows for unicode, such as åäö etc
        .regex(
          /(?=.*\p{Ll})/u,
          "Password must contain at least one lowercase character."
        )
        .regex(
          /(?=.*\p{Lu})/u,
          "Password must contain at least one uppercase character."
        )
        .regex(/(?=.*\d)/, "Password must contain at least one digit."),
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
    {
      message:
        "The passwords you provided do not match. Ensure they are identical and try again",
      path: ["confirmPassword"],
    }
  )

export type FormValues = z.infer<typeof formSchema>

const emailTooltip =
  "A valid email address is required, ensure it follows the following structure: name@domain.com"

export const simpleFields: {
  name: "username" | "fullname" | "email"
  label: string
  placeholder: string
  tooltip?: string
}[] = [
  { name: "username", label: "Username", placeholder: "New username" },
  {
    name: "fullname",
    label: "Full Name",
    placeholder: "What is your new name?",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "New email address",
    tooltip: emailTooltip,
  },
]
