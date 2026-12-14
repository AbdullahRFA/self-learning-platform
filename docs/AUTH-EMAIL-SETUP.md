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

## Google OAuth

In **Google Cloud Console → APIs & Services → Credentials**, create an **OAuth client ID** with application type **Web application**. Add these authorized JavaScript origins:

```text
http://localhost:3000
https://self-learning-platform-delta.vercel.app
```

Add this authorized redirect URI, replacing `<project-ref>` with the project reference in `NEXT_PUBLIC_SUPABASE_URL` (the hostname is `<project-ref>.supabase.co`):

```text
https://<project-ref>.supabase.co/auth/v1/callback
```

In **Supabase → Authentication → Providers → Google**, enable Google and paste the Google **Client ID** and **Client secret**. In **Authentication → URL Configuration**, keep the Site URL as `https://self-learning-platform-delta.vercel.app` and add these OAuth callback URLs to the redirect allow list:

```text
http://localhost:3000/auth/callback
https://self-learning-platform-delta.vercel.app/auth/callback
```

Apply `supabase/migrations/20261214000800_google_profile_metadata.sql` to the hosted database after confirming the migration contents. The application does not need the Google client secret or a Supabase secret key in its environment.

In **Project Settings → Auth → SMTP Settings**, enter the SMTP host, port, username, password, and sender identity provided by the chosen email service. Verify the sender domain with that provider first. Keep SMTP credentials in the Supabase dashboard; they are not application environment variables.
