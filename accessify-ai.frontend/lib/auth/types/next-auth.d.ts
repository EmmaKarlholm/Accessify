import { CreateUserResponse } from "@/lib/api/generated/models"
import { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface User extends CreateUserResponse {
    sessionCookie?: string | null
  }

  interface Session {
    user: {
      sessionCookie?: string | null
    } & CreateUserResponse &
      DefaultSession["user"]
  }

  declare module "next-auth/jwt" {
    interface JWT extends CreateUserResponse {
      sessionCookie?: string | null
    }
  }
}
