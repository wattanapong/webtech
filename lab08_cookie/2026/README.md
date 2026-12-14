# CH8 · Authentication, Authorization & PDPA – the "Updated 2026" code

Slides: **CH8 – Authentication, Authorization and PDPA**. The screenshot slides use the older folders:
Ex1 = `../ex0`, Ex2 = `../ex1`, Ex3 = `../ex2` (Express 4, md5/cookies – kept for comparison).

| Folder / file | Slides | What it is |
|---------------|--------|------------|
| `database/ex1_iot_user.sql` | 5–6, 12–13 | Ex1 table `user` in DB `iot` with plain-text test users (test/test, john/1234) |
| `database/schema.sql` | 20 | `privilege` + `user` (bcrypt hash, `active`, `consent_at`) in DB `webtech` |
| `ex1_simple_login/` | 9–14 | Ex1 updated: EJS, `express.urlencoded`, no body-parser – still plain-text passwords on purpose |
| `ex2_login_register/` | 30–39, 50, 56, 60, 62, 86, 90 | Ex2 + Lab 10 A: bcrypt, `express-session` + MySQL store, `requireLogin`, logout, consent + `/privacy` |
| `ex3_admin_role/` | 59–62, 88, 91–92 | Ex3 + Lab 10 B ("Your Assignment"): `requireRole('admin')`, admin list, enable/disable, register → member redirect |
| `cookie-demo/` | 53 | `res.cookie`, `cookie-parser`, `clearCookie` |

## Run Ex2 / Ex3 (slide 89)

```bash
mysql -u root -p < lab08_cookie/2026/database/schema.sql
cd lab08_cookie/2026/ex3_admin_role          # or ex2_login_register
npm install
cp .env.example .env                          # set DB_PASSWORD and SESSION_SECRET
npm run dev                                   # http://localhost:3000
```

Register a user (password 8+ characters, tick the consent box), then make the first user an admin:

```sql
UPDATE webtech.user SET privilege_id = 2 WHERE id = 1;
```

Log out and in again (the role is read at login).

## UAT (slide 92)

| Test | Expected |
|------|----------|
| Register john / 1234 (too short) | Error: 8+ characters |
| Register john / secret123 without consent | Error: accept the Privacy Notice (the browser blocks it first – the server checks again) |
| Register john again | 409 Username already taken |
| Login john / wrong | Wrong Username or Password |
| Login john / secret123 | /member/member shows "Hello john" |
| Edit connect.sid cookie in DevTools | Redirect to login |
| john opens /member/admin | 403 Forbidden (ex3) |
| Admin disables john → john logs in | Wrong Username or Password (ex3) |
| Logout, then press Back + reload | Redirect to login |
