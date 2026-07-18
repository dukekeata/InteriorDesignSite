import Link from "next/link";

export default function SignupPage() {
  return (
    <section className="page-card auth-card">
      <h1 className="page-title">Join</h1>
      <p className="auth-subtitle">Create your Interiors by McCoy account to save photos, follow pros, and join conversations.</p>

      <div className="oauth-buttons">
        <button className="oauth-button">
          Sign up with Google
        </button>
        <button className="oauth-button">
          Sign up with Apple
        </button>
      </div>

      <div className="oauth-divider">or with email</div>

      <form className="auth-form" action="#" method="post">
        <label className="auth-field">
          <span>Full Name</span>
          <input type="text" name="name" placeholder="Your name" autoComplete="name" required />
        </label>

        <label className="auth-field">
          <span>Email</span>
          <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
        </label>

        <label className="auth-field">
          <span>Password</span>
          <input type="password" name="password" placeholder="Create a password" autoComplete="new-password" minLength={8} required />
        </label>

        <label style={{ display: "flex", gap: "8px", alignItems: "flex-start", fontSize: "0.9rem", color: "var(--muted)", marginTop: "-4px" }}>
          <input type="checkbox" required style={{ marginTop: "4px" }} />
          <span>I agree to the Terms of Service and Privacy Policy.</span>
        </label>

        <button className="auth-button" type="submit">
          Create Account
        </button>
      </form>

      <p className="auth-meta">
        Already have an account? <Link href="/login">Sign in</Link>
      </p>
    </section>
  );
}
