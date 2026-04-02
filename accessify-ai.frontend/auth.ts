import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const res = await fetch("", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(credentials),
        })

        if (!res.ok) {
          return null
        }

        const user = await res.json()

        const setCookieHeaders = res.headers.getSetCookie()

        return {
          id: user.id,
          name: user.username,
          email: user.email,
          cookies: setCookieHeaders,
        }
      },
    }),
  ],
  callbacks: {},
})
