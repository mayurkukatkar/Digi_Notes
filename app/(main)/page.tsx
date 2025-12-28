
import Link from 'next/link'
import { getNotes, createNote } from '../actions'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { formatDate } from '@/lib/utils'

export default async function Dashboard() {
    const notes = await getNotes()

    return (
        <div className="max-w-4xl mx-auto space-y-8 py-8 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">Welcome to DigiNotes</h1>
                    <p className="mt-2 text-xl text-muted-foreground">
                        Your personal knowledge vault.
                    </p>
                </div>
                <form action={createNote}>
                    <Button size="lg" className="gap-2">
                        <Plus className="h-5 w-5" />
                        New Note
                    </Button>
                </form>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {/* Quick Action Card (Optional duplicate of button but visual) */}
                <form action={createNote} className="contents">
                    <button className="text-left p-6 border border-dashed rounded-lg hover:bg-accent/50 transition-colors flex flex-col items-center justify-center text-muted-foreground gap-2 h-[200px]">
                        <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                            <Plus className="h-6 w-6" />
                        </div>
                        <span className="font-medium">Create New Note</span>
                    </button>
                </form>

                {notes.map((note: any) => (
                    <Link key={note.id} href={`/notes/${note.id}`} className="block">
                        <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer bg-card h-[200px] flex flex-col">
                            <h3 className="font-semibold text-lg mb-2 truncate">{note.title || 'Untitled'}</h3>
                            <div className="flex-1 overflow-hidden relative">
                                <div className="text-sm text-muted-foreground line-clamp-4 prose prose-sm dark:prose-invert" dangerouslySetInnerHTML={{ __html: note.content || '' }} />
                                {/* Gradient overlay for fade effect */}
                                <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-card to-transparent" />
                            </div>
                            <div className="mt-4 pt-4 border-t text-xs text-muted-foreground flex justify-between items-center">
                                <span>{formatDate(note.updated_at)}</span>
                            </div>
                        </div>
                    </Link>
                ))}

                {notes.length === 0 && (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        <p>No notes yet. Create one to get started!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
