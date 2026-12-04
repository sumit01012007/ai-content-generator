import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher(["/dashboard(.*)","/"]);

export default clerkMiddleware(async (auth, req) => {
  // Keep local development usable when Clerk's hosted UI is unavailable.
  // Production deployments continue to require an authenticated session.
  if (process.env.NODE_ENV !== "development" && isProtectedRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpg|jpeg|gif|png|svg|ttf|woff2?|ico)).*)",
    "/(api|trpc)(.*)",
  ],
};
