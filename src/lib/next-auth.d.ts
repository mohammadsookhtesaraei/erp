
import { DefaultSession, DefaultUser } from "next-auth";
import { JWT as DefaultJWT } from "next-auth/jwt";

// Extend User type
declare module "next-auth" {
  interface User extends DefaultUser {
    id: string;
    firstName: string;
    lastName: string;
    jwt: string;
  }

  // Extend Session type
  interface Session extends DefaultSession {
    user: {
      id: string;
      firstName: string;
      lastName: string;
    } & DefaultSession["user"];

    jwt: string;
  }
}

// Extend JWT token type
declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id: string;
    firstName: string;
    lastName: string;
    jwt: string;
  }
}
