import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    // Match all pathnames except for
    // - /api routes
    // - /_next (Next.js internals)
    // - /static (static files)
    // - /auth/callback (OAuth callback)
    // - /.*\\..*$ (files with extensions, e.g., .ico, .png)
    "/((?!api|_next|static|auth/callback|.*\\..*$).*)",
  ],
};
