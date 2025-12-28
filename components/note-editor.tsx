"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { Editor } from "./editor";
import { updateNote } from "@/app/actions";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface NoteEditorProps {
    noteId: string;
    initialTitle: string;
    initialContent: string;
}

function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);
    return debouncedValue;
}

export function NoteEditor({ noteId, initialTitle, initialContent }: NoteEditorProps) {
    const [title, setTitle] = useState(initialTitle);
    const [content, setContent] = useState(initialContent);
    const [isSaving, setIsSaving] = useState(false);

    // Track initial mount to avoid saving on load
    const isMounted = useRef(false);

    const debouncedTitle = useDebounce(title, 1000);
    const debouncedContent = useDebounce(content, 1000);

    const handleSave = useCallback(async () => {
        setIsSaving(true);
        try {
            await updateNote(noteId, debouncedTitle, debouncedContent);
        } catch (error) {
            console.error("Failed to auto-save:", error);
        } finally {
            setIsSaving(false);
        }
    }, [noteId, debouncedTitle, debouncedContent]);

    useEffect(() => {
        if (!isMounted.current) {
            isMounted.current = true;
            return;
        }
        handleSave();
    }, [debouncedTitle, debouncedContent, handleSave]);

    return (
        <div className="h-full flex flex-col relative bg-background">
            <div className="border-b p-4 flex items-center justify-between sticky top-0 z-10 bg-background/80 backdrop-blur-sm">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Untitled Note"
                    className="text-2xl font-bold bg-transparent border-none focus:outline-none w-full text-foreground placeholder:text-muted-foreground"
                />
                <div className="flex items-center gap-2 text-xs text-muted-foreground mr-4 whitespace-nowrap min-w-[100px] justify-end">
                    {isSaving ? (
                        <>
                            <Loader2 className="h-3 w-3 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        "All changes saved"
                    )}
                </div>
            </div>
            <div className="flex-1 overflow-hidden">
                <Editor content={content} onChange={setContent} />
            </div>
        </div>
    );
}
