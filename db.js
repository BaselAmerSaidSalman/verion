// db.js
// Supabase compatibility layer for the existing VÉRION pages.
// Authentication is now handled entirely by Supabase Auth.
// Do NOT store passwords or users in localStorage.

async function getCurrentUser() {
  try {
    const { data, error } = await supabaseClient.auth.getUser();

    if (error || !data.user) return null;

    const user = data.user;

    const { data: profile } = await supabaseClient
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (profile?.is_banned) {
      await supabaseClient.auth.signOut();
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      name: profile?.full_name || user.user_metadata?.full_name || "",
      full_name: profile?.full_name || user.user_metadata?.full_name || "",
      role: profile?.role || "user",
      is_banned: profile?.is_banned || false,
      createdAt: profile?.created_at || user.created_at
    };
  } catch (error) {
    console.error("getCurrentUser error:", error);
    return null;
  }
}

async function loadSession() {
  const { data } = await supabaseClient.auth.getSession();
  return data.session || null;
}

async function saveSession() {
  // Supabase automatically persists the authenticated session.
  return true;
}

async function clearSession() {
  const { error } = await supabaseClient.auth.signOut();
  if (error) console.error("Sign out error:", error);
}

async function signOut() {
  await clearSession();
  window.location.href = "login.html";
}

// Kept for compatibility with older pages.
// These no longer create local users or passwords.
async function loadUsers() {
  const { data, error } = await supabaseClient
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("loadUsers error:", error);
    return [];
  }

  return data || [];
}

async function saveUsers() {
  console.warn("saveUsers() is disabled. Supabase Auth manages users.");
  return false;
}

async function ensureSeedAdmin(users) {
  // Admin promotion is handled in Supabase SQL, not in browser code.
  return users || [];
}

function uid() {
  return crypto.randomUUID();
}
