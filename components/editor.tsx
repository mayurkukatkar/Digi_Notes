"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Youtube from "@tiptap/extension-youtube";
import { Button } from "./ui/button";
import { Bold, Italic, Heading1, Heading2, List, Code, Quote, Undo, Redo } from "lucide-react";

// Basic Toolbar for testing
const Toolbar = ({ editor }: { editor: any }) => {
    if (!editor) return null;
    return (
        <div className="flex flex-wrap gap-1 p-2 border-b mb-4 sticky top-0 bg-background z-10 items-center">
            <Button size="icon" variant={editor.isActive("bold") ? "default" : "ghost"} onClick={() => editor.chain().focus().toggleBold().run()}>
                <Bold className="h-4 w-4" />
            </Button>
            <Button size="icon" variant={editor.isActive("italic") ? "default" : "ghost"} onClick={() => editor.chain().focus().toggleItalic().run()}>
                <Italic className="h-4 w-4" />
            </Button>
            <div className="w-px h-6 bg-border mx-2" />
            <Button size="icon" variant={editor.isActive("heading", { level: 1 }) ? "default" : "ghost"} onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>
                <Heading1 className="h-4 w-4" />
            </Button>
            <Button size="icon" variant={editor.isActive("heading", { level: 2 }) ? "default" : "ghost"} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
                <Heading2 className="h-4 w-4" />
            </Button>
            <Button size="icon" variant={editor.isActive("bulletList") ? "default" : "ghost"} onClick={() => editor.chain().focus().toggleBulletList().run()}>
                <List className="h-4 w-4" />
            </Button>
            <Button size="icon" variant={editor.isActive("codeBlock") ? "default" : "ghost"} onClick={() => editor.chain().focus().toggleCodeBlock().run()}>
                <Code className="h-4 w-4" />
            </Button>
            <Button size="icon" variant={editor.isActive("blockquote") ? "default" : "ghost"} onClick={() => editor.chain().focus().toggleBlockquote().run()}>
                <Quote className="h-4 w-4" />
            </Button>
            <div className="flex-1" />
            <Button size="icon" variant="ghost" onClick={() => editor.chain().focus().undo().run()}>
                <Undo className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" onClick={() => editor.chain().focus().redo().run()}>
                <Redo className="h-4 w-4" />
            </Button>
        </div>
    )
}

export function Editor({ content = "", onChange }: { content?: string, onChange?: (html: string) => void }) {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Image,
            Youtube.configure({
                controls: false,
            })
        ],
        content: content,
        immediatelyRender: false,
        editorProps: {
            attributes: {
                class: "prose prose-sm sm:prose-base dark:prose-invert focus:outline-none max-w-none min-h-[300px]",
            }
        },
        onUpdate: ({ editor }) => {
            onChange?.(editor.getHTML());
        }
    });

    return (
        <div className="flex flex-col h-full">
            <Toolbar editor={editor} />
            <div className="flex-1 p-4 overflow-auto">
                <EditorContent editor={editor} />
            </div>
        </div>
    )
}
