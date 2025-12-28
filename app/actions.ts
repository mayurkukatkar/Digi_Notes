'use server'

import { supabase } from '@/lib/supabase'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createNote() {
    const { data, error } = await supabase
        .from('notes')
        .insert([
            { title: 'Untitled Note', content: '<p></p>' },
        ])
        .select()
        .single()

    if (error) {
        console.error('Error creating note:', error)
        throw new Error('Failed to create note')
    }

    redirect(`/notes/${data.id}`)
}

export async function updateNote(id: string, title: string, content: string) {
    const { error } = await supabase
        .from('notes')
        .update({ title, content, updated_at: new Date().toISOString() })
        .eq('id', id)

    if (error) {
        console.error('Error updating note:', error)
        throw new Error('Failed to update note')
    }

    revalidatePath(`/notes/${id}`)
    revalidatePath('/')
}

export async function getNote(id: string) {
    const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('id', id)
        .single()

    if (error) {
        return null
    }

    return data
}

export async function getNotes() {
    const { data, error } = await supabase
        .from('notes')
        .select('*')
        .order('updated_at', { ascending: false })

    if (error) {
        console.error('Error fetching notes:', error)
        return []
    }

    return data
}
