import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getUsers } from "@/lib/users";

// The home page looks different depending on WHO is logged in.
export default async function Home() {
  const user = await getCurrentUser();

  // nobody logged in → go log in
  if (!user) {
    redirect("/login");
  }

  // locked out
  if (user.locked) {
    return (
      <main className="page">
        <div className="box locked">
          <h1>🔒 Locked out</h1>
          <p>Sorry {user.name}, your account is locked. Ask an admin for help.</p>
          <LogoutButton />
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="box">
        <h1>
          {user.emoji} Welcome, {user.name}!
        </h1>
        <p className="role">{user.role}</p>

        {user.role === "admin" ? <AdminView /> : <MemberView />}

        <LogoutButton />
      </div>
    </main>
  );
}

// only admins see this: every user and whether they're locked
function AdminView() {
  const users = getUsers();

  return (
    <div>
      <h2>All users</h2>
      <ul className="user-list">
        {users.map((u) => (
          <li key={u.username}>
            {u.emoji} {u.name} ({u.role}) {u.locked ? "🔒 locked" : "✅ active"}
          </li>
        ))}
      </ul>
    </div>
  );
}

// members see this
function MemberView() {
  return <p>You&apos;re a member. Here&apos;s your secret: 🍪 the cookies are in the break room.</p>;
}

function LogoutButton() {
  return (
    <form action="/api/logout" method="POST">
      <button type="submit" className="secondary">Log out</button>
    </form>
  );
}
