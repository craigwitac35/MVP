import Link from "next/link";

export default function MarketingPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-24 text-center">
      <h1 className="text-4xl font-bold tracking-tight">
        Your recovery, one day at a time
      </h1>
      <p className="max-w-prose text-lg text-gray-600">
        Track your sobriety streak, log daily mood and cravings, journal your
        reflections, and reach your support contacts when you need them most.
      </p>
      <div className="flex gap-4">
        <Link
          href="/sign-up"
          className="rounded-lg bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition-colors"
        >
          Get started
        </Link>
        <Link
          href="/sign-in"
          className="rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-gray-50 transition-colors"
        >
          Sign in
        </Link>
      </div>
      <p className="text-sm text-gray-500 max-w-sm">
        <strong>Safety note:</strong> This app supports wellness tracking. It is
        not a substitute for emergency or clinical care.
      </p>
    </main>
  );
}
