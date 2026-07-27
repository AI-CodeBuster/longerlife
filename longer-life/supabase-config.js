/**
 * Supabase connection settings for the Longer Life website.
 *
 * IMPORTANT — SECURITY:
 * Never put your Postgres connection string or database password here.
 * A page's JavaScript is fully visible to anyone who views the source,
 * so only the public "anon" API key belongs in a file like this
 * (Supabase's Row Level Security policies keep it safe to expose).
 *
 * TO CONNECT THIS SITE TO YOUR SUPABASE PROJECT:
 * 1. In the Supabase dashboard, open Project Settings > API.
 * 2. Copy the "Project URL" and the "anon public" key into the two
 *    fields below.
 * 3. In the SQL editor, run the statements in supabase-schema.sql
 *    (included in this folder) to create the "longer_life" table
 *    (Contact form submissions) and the "program_questions" table
 *    (FAQ "Ask a question" submissions), plus an insert-only Row
 *    Level Security policy for the public anon role on each.
 * 4. Reload the site — the Contact form and the FAQ "Ask a question"
 *    form will start writing rows into those tables automatically.
 */
const SUPABASE_CONFIG = {
  url: "https://pbkrvtqkztswhxupjqqc.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBia3J2dHFrenRzd2h4dXBqcXFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxNDIzNDksImV4cCI6MjEwMDcxODM0OX0.9TcuPFD8cV45emKoxGf2wV_L0Z6oZl04oNdwTtEeIzg",
};

const supabaseIsConfigured = () =>
  Boolean(SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey);

/**
 * Inserts a row into a Supabase table via the auto-generated REST API.
 * Falls back to logging locally when Supabase hasn't been configured yet,
 * so the UI still works end-to-end during development.
 */
async function saveToSupabase(table, payload) {
  if (!supabaseIsConfigured()) {
    console.warn(
      `[Longer Life] Supabase is not configured yet. Would have inserted into "${table}":`,
      payload
    );
    return { ok: true, mocked: true };
  }

  const response = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_CONFIG.anonKey,
      Authorization: `Bearer ${SUPABASE_CONFIG.anonKey}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(`Supabase insert failed (${response.status}): ${errorText}`);
  }

  return { ok: true, mocked: false };
}
