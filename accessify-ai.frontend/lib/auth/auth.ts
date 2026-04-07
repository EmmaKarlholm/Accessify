import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { CreateUserResponse } from "../api/generated/models"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Accessify Auth",
      credentials: {
        username: { label: "Username", type: "string" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const res = await fetch(`/api/users/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(credentials),
        })

        if (!res.ok) {
          return null
        }

        // Get user from request
        const user: CreateUserResponse = await res.json()

        const sessionCookie = res.headers.getSetCookie
          ? res.headers.getSetCookie().join("; ")
          : res.headers.get("set-cookie")

        return {
          ...user,
          sessionCookie,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        return { ...token, ...user }
      }
      return token
    },

    async session({ session, token }) {
      if (session.user) {
        Object.assign(session.user, token)
      }

      return session
    },
  },
  pages: {
    signIn: "/login",
  },
})
