// The login page. The form sends username + password to POST /api/login.
export default async function LoginPage({ searchParams }) {
  const { error } = await searchParams;

  return (
    <main className="page">
      <form className="box" action="/api/login" method="POST">
        <h1>Log in</h1>

        {error && <p className="error">Wrong username or password.</p>}

        <input name="username" placeholder="Username" required />
        <input name="password" type="password" placeholder="Password" required />
        <button type="submit">Log in</button>
      </form>
    </main>
  );
}
