VERION — Supabase Auth replacement files

Files:
- signup.html
- login.html
- db.js
- supabase.js

IMPORTANT:
1. Keep your existing styles.css.
2. Put these files in the same folder as your current signup.html/login.html.
3. In supabase.js replace:
   PASTE_YOUR_API_URL_HERE
   PASTE_YOUR_PUBLISHABLE_KEY_HERE
   with your Supabase API URL and Publishable key.
4. The SQL from the previous dashboard package must already be executed.
5. Do NOT put the Supabase Service Role Key in these files.
6. The old localStorage users-db/session authentication is removed.

Admin:
The previous SQL promotes verioncompany10@gmail.com to admin.
If you want another admin email, change that in Supabase SQL.

Email confirmation:
If email confirmation is enabled in Supabase Auth, signup will show a confirmation message and the user must confirm their email before signing in.
