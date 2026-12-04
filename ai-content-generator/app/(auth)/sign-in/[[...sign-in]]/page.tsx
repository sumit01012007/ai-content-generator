import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0a0a0f] px-4 py-10 text-white">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-violet-950/30">
        <div className="mb-7 text-center">
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-400">
            Sign in to open your AI content dashboard.
          </p>
        </div>
        <SignIn
          forceRedirectUrl="/dashboard"
          fallbackRedirectUrl="/dashboard"
          appearance={{
            elements: {
              rootBox: "mx-auto w-full",
              card: "w-full bg-transparent shadow-none",
            },
          }}
        />
        <noscript>
          <p className="mt-4 text-sm text-amber-300">
            Sign-in needs JavaScript enabled in your browser.
          </p>
        </noscript>
        <p className="mt-5 text-center text-xs text-slate-500">
          The secure sign-in form needs a connection to Clerk. If it does not
          appear, check your connection and Clerk application keys.
        </p>
      </section>
    </main>

  );
}
