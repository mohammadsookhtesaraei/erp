
import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

// Strapi user type
interface StrapiUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

// Strapi response type
interface StrapiAuthResponse {
  jwt: string;
  user: StrapiUser;
  error?: {
    message: string;
  };
}

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "Strapi",

      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      // Authenticate user with Strapi
      async authorize(credentials) {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/auth/local`,
          {
            method: "POST",
            body: JSON.stringify({
              identifier: credentials?.email,
              password: credentials?.password,
            }),
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const data: StrapiAuthResponse = await res.json();

        if (!res.ok || !data.jwt) {
          throw new Error(data.error?.message || "Login failed");
        }

        console.log("Strapi status:", res.status);
console.log("Strapi response:", data);

        return {
          id: String(data.user.id),
          name: data.user.username,
          email: data.user.email,
          firstName: data.user.firstName,
          lastName: data.user.lastName,
          jwt: data.jwt,
        };
      },
    }),
  ],

  callbacks: {
    // Store user data in JWT
    async jwt({ token, user }) {
      if (user) {
        token.jwt = user.jwt;
        token.id = user.id;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
      }

      return token;
    },

    // Add JWT data to session
    async session({ session, token }) {
      session.user.id = token.id;
      session.user.firstName = token.firstName;
      session.user.lastName = token.lastName;
      
        // Strapi JWT is not exposed to the client
    //   session.jwt = token.jwt;

      return session;
    },
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
};
