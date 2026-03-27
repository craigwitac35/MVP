export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <h1 className="text-2xl font-bold text-center">Reset your password</h1>
        <p className="text-sm text-center text-gray-600">
          Enter your email address and we&apos;ll send you a link to reset your
          password.
        </p>
        <form
          className="space-y-4"
          action="/api/auth/forgot-password"
          method="POST"
        >
          <div className="space-y-1">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-2 text-white font-medium hover:bg-blue-700 transition-colors"
          >
            Send reset link
          </button>
        </form>
        <p className="text-sm text-center">
          <a href="/sign-in" className="text-gray-500 hover:underline">
            Back to sign in
          </a>
        </p>
      </div>
    </main>
  );
}
