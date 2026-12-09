import 'dotenv/config';
import { drizzleAdapter } from '@better-auth/drizzle-adapter';
import { betterAuth } from 'better-auth';
import { account, session, user, verification } from './db/auth-schema';
import { db } from './db/db';
import { authBaseUrl, webOrigin } from './public-url';
import { ucrEmail } from './ucr-email';

const ucrOnly = 'Sign in with a ucr.edu or student.ucr.edu Google account.';

export const auth = betterAuth({
  baseURL: authBaseUrl(),
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [webOrigin()],
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: { user, session, account, verification },
  }),
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || 'missing',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'missing',
      prompt: 'select_account',
    },
  },
  user: {
    // Runs on Google sign-in, account link, and user creation. The email is the only check.
    validateUserInfo: ({ user: candidate }) => {
      if (!ucrEmail(candidate.email)) {
        return { error: 'ucr_email_required', errorDescription: ucrOnly };
      }
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (created) => {
          const email = ucrEmail(created.email);
          if (!email) return false;
          return { data: { ...created, email } };
        },
      },
    },
  },
});

export type Auth = typeof auth;
