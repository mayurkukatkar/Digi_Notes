
import { getNote } from "@/app/actions";
import { NoteEditor } from "@/components/note-editor";
import { notFound } from "next/navigation";

export default async function NotePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const note = await getNote(id);

    if (!note) {
        notFound();
    }

    return (
        <NoteEditor
            noteId={note.id}
            initialTitle={note.title}
            initialContent={note.content}
        />
    )
}
