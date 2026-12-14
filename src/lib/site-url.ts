type SiteUrlEnvironment = {
  NEXT_PUBLIC_SITE_URL?: string | undefined;
  VERCEL_ENV?: string | undefined;
  VERCEL_PROJECT_PRODUCTION_URL?: string | undefined;
  VERCEL_URL?: string | undefined;
};

export function getSiteUrl(
  environment: SiteUrlEnvironment = {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    VERCEL_ENV: process.env.VERCEL_ENV,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
    VERCEL_URL: process.env.VERCEL_URL,
  },
): string {
  const configuredUrl = environment.NEXT_PUBLIC_SITE_URL?.trim();
  const deploymentHost =
    environment.VERCEL_ENV === "production"
      ? environment.VERCEL_PROJECT_PRODUCTION_URL
      : environment.VERCEL_URL;
  const value = configuredUrl || deploymentHost || "http://localhost:3000";
  const url = new URL(value.includes("://") ? value : `https://${value}`);

  return url.origin;
}
