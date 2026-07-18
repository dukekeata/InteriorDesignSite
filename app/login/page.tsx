import Link from "next/link";

export default function LoginPage() {
  return (
    <section className="page-card auth-card">
      <h1 className="page-title">Sign In</h1>
      <p className="auth-subtitle">Access your saved ideabooks, discussions, and design preferences.</p>

      <div className="oauth-buttons">
        <button className="oauth-button">
          Continue with Google
        </button>
        <button className="oauth-button">
          Continue with Apple
        </button>
      </div>

      <div className="oauth-divider">or</div>

      <form className="auth-form" action="#" method="post">
        <label className="auth-field">
          <span>Email</span>
          <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
        </label>

        <label className="auth-field">
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Password</span>
            <Link href="#" style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Forgot password?</Link>
          </div>
          <input type="password" name="password" placeholder="Enter your password" autoComplete="current-password" required />
        </label>

        <button className="auth-button" type="submit">
          Sign In
        </button>
      </form>

      <p className="auth-meta">
        New here? <Link href="/signup">Create an account</Link>
      </p>
    </section>
  );
}
