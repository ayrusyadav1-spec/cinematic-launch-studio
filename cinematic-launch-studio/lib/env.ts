const required = ["DATABASE_URL", "JWT_SECRET", "ADMIN_EMAIL", "ADMIN_PASSWORD"] as const;

for (const key of required) {
  if (!process.env[key]) {
    // Keep startup failures explicit when config is incomplete.
    throw new Error(`Missing required env var: ${key}`);
  }
}

export const env = {
  databaseUrl: process.env.DATABASE_URL as string,
  jwtSecret: process.env.JWT_SECRET as string,
  adminEmail: process.env.ADMIN_EMAIL as string,
  adminPassword: process.env.ADMIN_PASSWORD as string,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
};
