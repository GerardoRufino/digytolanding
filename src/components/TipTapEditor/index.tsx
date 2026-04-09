'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import Link from '@tiptap/extension-link'
import TextAlign from '@tiptap/extension-text-align'
import Placeholder from '@tiptap/extension-placeholder'
import { TextStyle } from '@tiptap/extension-text-style'
import Color from '@tiptap/extension-color'
import Image from '@tiptap/extension-image'
import { useField } from '@payloadcms/ui'
import './styles.css'

const HEADING_OPTIONS = [
    { label: 'Párrafo', value: 'paragraph' },
    { label: 'Título 1', value: 'h1' },
    { label: 'Título 2', value: 'h2' },
    { label: 'Título 3', value: 'h3' },
    { label: 'Título 4', value: 'h4' },
]

const COLORS = ['#0D1B3E', '#079ACD', '#0ACE9E', '#6366F1', '#F59E0B', '#EF4444', '#6B7280']

export function TipTapEditor({ path }: { path: string }) {
    const { value, setValue } = useField<string>({ path })

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: { levels: [1, 2, 3, 4] },
            }),
            Underline,
            TextStyle,
            Color,
            TextAlign.configure({ types: ['heading', 'paragraph'] }),
            Placeholder.configure({ placeholder: 'Escribe el contenido de la noticia...' }),
            Link.configure({ openOnClick: false }),
            Image.configure({ inline: false, allowBase64: true }),
        ],
        content: value || '',
        onUpdate: ({ editor }) => {
            setValue(editor.getHTML())
        },
        editorProps: {
            attributes: {
                class: 'tiptap-editor-content',
            },
        },
    })

    if (!editor) return null

    const activeHeading = () => {
        for (let i = 1; i <= 4; i++) {
            if (editor.isActive('heading', { level: i })) return `h${i}`
        }
        return 'paragraph'
    }

    const setHeading = (val: string) => {
        if (val === 'paragraph') editor.chain().focus().setParagraph().run()
        else
            editor
                .chain()
                .focus()
                .toggleHeading({ level: parseInt(val[1]) as 1 | 2 | 3 | 4 })
                .run()
    }

    const addImage = () => {
        const url = window.prompt('URL de la imagen:')
        if (url) editor.chain().focus().setImage({ src: url }).run()
    }

    const setLink = () => {
        const prev = editor.getAttributes('link').href
        const url = window.prompt('URL del enlace:', prev)
        if (url === null) return
        if (url === '') {
            editor.chain().focus().unsetLink().run()
            return
        }
        editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
    }

    return (
        <div className="tiptap-wrapper">
            {/* ── Toolbar ── */}
            <div className="tiptap-toolbar">
                {/* Tipo de bloque */}
                <select
                    value={activeHeading()}
                    onChange={(e) => setHeading(e.target.value)}
                    className="tiptap-select"
                >
                    {HEADING_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </select>

                <div className="tiptap-divider" />

                {/* Alineación */}
                <button
                    title="Izquierda"
                    className={editor.isActive({ textAlign: 'left' }) ? 'active' : ''}
                    onClick={() => editor.chain().focus().setTextAlign('left').run()}
                >
                    ⬛
                </button>
                <button
                    title="Centro"
                    className={editor.isActive({ textAlign: 'center' }) ? 'active' : ''}
                    onClick={() => editor.chain().focus().setTextAlign('center').run()}
                >
                    ☰
                </button>
                <button
                    title="Derecha"
                    className={editor.isActive({ textAlign: 'right' }) ? 'active' : ''}
                    onClick={() => editor.chain().focus().setTextAlign('right').run()}
                >
                    ▤
                </button>

                <div className="tiptap-divider" />

                {/* Formato */}
                <button
                    title="Negrita"
                    className={editor.isActive('bold') ? 'active' : ''}
                    onClick={() => editor.chain().focus().toggleBold().run()}
                >
                    <b>B</b>
                </button>
                <button
                    title="Itálica"
                    className={editor.isActive('italic') ? 'active' : ''}
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                >
                    <i>I</i>
                </button>
                <button
                    title="Subrayado"
                    className={editor.isActive('underline') ? 'active' : ''}
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                >
                    <u>U</u>
                </button>
                <button
                    title="Tachado"
                    className={editor.isActive('strike') ? 'active' : ''}
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                >
                    <s>S</s>
                </button>
                <button
                    title="Código"
                    className={editor.isActive('code') ? 'active' : ''}
                    onClick={() => editor.chain().focus().toggleCode().run()}
                >
                    {'<>'}
                </button>

                <div className="tiptap-divider" />

                {/* Listas */}
                <button
                    title="Lista ordenada"
                    className={editor.isActive('orderedList') ? 'active' : ''}
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                >
                    1.
                </button>
                <button
                    title="Lista no ordenada"
                    className={editor.isActive('bulletList') ? 'active' : ''}
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                >
                    •
                </button>
                <button
                    title="Cita"
                    className={editor.isActive('blockquote') ? 'active' : ''}
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                >
                    &ldquo;
                </button>

                <div className="tiptap-divider" />

                {/* Color */}
                <div className="tiptap-colors">
                    {COLORS.map((c) => (
                        <button
                            key={c}
                            title={c}
                            className={`tiptap-color-dot ${editor.isActive('textStyle', { color: c }) ? 'active' : ''}`}
                            style={{ background: c }}
                            onClick={() => editor.chain().focus().setColor(c).run()}
                        />
                    ))}
                </div>

                <div className="tiptap-divider" />

                {/* Imagen y link */}
                <button title="Insertar imagen" onClick={addImage}>
                    🖼
                </button>
                <button
                    title="Enlace"
                    className={editor.isActive('link') ? 'active' : ''}
                    onClick={setLink}
                >
                    🔗
                </button>

                <div className="tiptap-divider" />

                {/* Deshacer/Rehacer */}
                <button title="Deshacer" onClick={() => editor.chain().focus().undo().run()}>
                    ↩
                </button>
                <button title="Rehacer" onClick={() => editor.chain().focus().redo().run()}>
                    ↪
                </button>
            </div>

            {/* ── Área de edición ── */}
            <EditorContent editor={editor} />
        </div>
    )
}
