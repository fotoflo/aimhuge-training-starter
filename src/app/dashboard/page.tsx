import { createClient } from "@/lib/supabase/server";
import { addNote, deleteNote } from "@/actions/notes";

interface Note {
  id: string;
  body: string;
  created_at: string;
}

export default async function Dashboard() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: notes } = await supabase
    .from("notes")
    .select("id, body, created_at")
    .order("created_at", { ascending: false });

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Your dashboard</h1>
          <p className="mt-1 text-sm text-foreground/60">{user?.email}</p>
        </div>
        <form action="/auth/signout" method="post">
          <button className="rounded-lg border border-card-border px-3 py-1.5 text-sm hover:border-accent">
            Sign out
          </button>
        </form>
      </div>

      <section className="mt-10">
        <h2 className="text-sm font-semibold text-foreground/80">Notes</h2>
        <p className="mb-4 text-sm text-foreground/50">
          A tiny demo of Supabase + RLS. Only you can see these.
        </p>

        <form action={addNote} className="flex gap-2">
          <input
            name="body"
            placeholder="Write a note…"
            className="flex-1 rounded-lg border border-card-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-accent"
          />
          <button className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-black hover:opacity-90">
            Add
          </button>
        </form>

        <ul className="mt-4 space-y-2">
          {(notes as Note[] | null)?.map((note) => (
            <li
              key={note.id}
              className="flex items-center justify-between rounded-lg border border-card-border bg-surface-2 px-3 py-2 text-sm"
            >
              <span>{note.body}</span>
              <form action={deleteNote}>
                <input type="hidden" name="id" value={note.id} />
                <button className="text-foreground/40 hover:text-rose-400">×</button>
              </form>
            </li>
          ))}
          {(!notes || notes.length === 0) && (
            <li className="rounded-lg border border-dashed border-card-border px-3 py-6 text-center text-sm text-foreground/40">
              No notes yet — add your first one above.
            </li>
          )}
        </ul>
      </section>
    </main>
  );
}
