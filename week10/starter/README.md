# Login App (starter)

A super simple login app. Users live in a text file (`data/users.json`), and the home page changes based on who's logged in.

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Test accounts

| Username | Password | What you'll see |
| --- | --- | --- |
| `ada` | `admin123` | admin view: a list of every user |
| `sam` | `password` | member view |
| `max` | `letmein` | 🔒 locked out |

## Your job: build the auth

The pages are done, but nobody can log in yet. Build:

1. `findUser()` and `getCurrentUser()` in `lib/auth.js`
2. `app/api/login/route.js`: `POST`, checks the form, sets a `user` cookie, redirects home
3. `app/api/logout/route.js`: `POST`, deletes the cookie, redirects to `/login`

## How it works (when you're done)

1. `/login` has a form that POSTs to `/api/login`.
2. `/api/login` checks the username + password against `data/users.json`. If they match, it saves the username in a cookie.
3. `/` reads that cookie to find out who you are, then shows the admin view, the member view, or the locked-out screen.
4. **Log out** POSTs to `/api/logout`, which deletes the cookie.

## Files

- `data/users.json`: the users. Edit it and refresh the page; no restart needed.
- `lib/users.js`: reads the users file
- `lib/auth.js`: `findUser()` and `getCurrentUser()`
- `app/api/login/route.js` and `app/api/logout/route.js`

## ⚠️ Not safe for real apps

This is the simplest possible version. Real apps:

- **hash passwords** (bcrypt) instead of storing them as plain text
- use a **signed session or token** instead of a plain `user=sam` cookie (anyone can edit their cookie to `user=ada`!)
- keep users in a real database
- usually use a library like **Auth.js** or **Clerk**
