// src/app/auth/resend/page.tsx
export default function ResendPage() {
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-2 text-xl font-semibold">Resend confirmation</h1>
      <p className="mb-4 text-sm">
        If an account exists for that email, we’ll send a new link.
      </p>
      {/* Implement your form + server action later; this stub prevents 404s */}
      <form className="flex gap-2">
        <input
          className="input flex-1"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
        />
        <button className="btn" disabled type="submit">
          Send
        </button>
      </form>
    </main>
  );
}
