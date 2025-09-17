// middleware.ts
import { withAuth } from "@kinde-oss/kinde-auth-nextjs/middleware";

export default withAuth(
  async function middleware() {
    // optional: you could log requests or customize behavior here
  },
  {
    publicPaths: ["/"], // 👈 index page is public
  }
);

export const config = {
  matcher: [
    // Run middleware on everything EXCEPT Next.js internals and static files
    "/((?!_next|.*\\..*).*)",
  ],
};
