# Email authentication setup

The application sends email verification and password recovery through Supabase Auth. Configure a custom SMTP provider before opening registration to real users. Supabase's built-in sender is limited to project team members and low-volume testing.

## Supabase email templates

In **Authentication → Email Templates**, set the **Confirm signup** action link to:

```text
{{ .RedirectTo }}&token_hash={{ .TokenHash }}
```

Set the **Reset password** action link to:

```text
{{ .RedirectTo }}&token_hash={{ .TokenHash }}
```

The confirmation route verifies `token_hash` on the server and establishes the session in an `HttpOnly` cookie. Recovery links send the signed-in user to `/reset-password`.

## URLs and SMTP

In **Authentication → URL Configuration**:

- Set **Site URL** to `https://self-learning-platform-delta.vercel.app`.
- Add `http://localhost:3000/auth/confirm?type=email`, `http://localhost:3000/auth/confirm?type=recovery`, `https://self-learning-platform-delta.vercel.app/auth/confirm?type=email`, and `https://self-learning-platform-delta.vercel.app/auth/confirm?type=recovery` to the redirect URL allow list.
- To test a Vercel preview, add its exact `/auth/confirm?type=email` and `/auth/confirm?type=recovery` URLs to the allow list.

In **Project Settings → Auth → SMTP Settings**, enter the SMTP host, port, username, password, and sender identity provided by the chosen email service. Verify the sender domain with that provider first. Keep SMTP credentials in the Supabase dashboard; they are not application environment variables.
