'use client';

import { useCallback, useEffect, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import { Table } from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import './blog-editor.css';

function cleanPastedHtml(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<\/?(font|span)(\s[^>]*)?>/gi, '')
    .replace(/\sstyle="[^"]*"/gi, '')
    .replace(/\sclass="[^"]*"/gi, '')
    .replace(/<meta[\s\S]*?>/gi, '');
}

type Props = {
  name: string;
  defaultValue?: string | null;
  required?: boolean;
};

function ToolbarButton({
  label,
  active,
  disabled,
  onClick,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={active ? 'is-active' : undefined}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export function BlogBodyEditor({ name, defaultValue, required }: Props) {
  const [sourceMode, setSourceMode] = useState(false);
  const [sourceHtml, setSourceHtml] = useState(defaultValue || '');
  const [hiddenHtml, setHiddenHtml] = useState(defaultValue || '');

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { rel: 'noopener noreferrer' },
      }),
      Image.configure({ allowBase64: false }),
      Table.configure({ resizable: false }),
      TableRow,
      TableHeader,
      TableCell,
      Placeholder.configure({ placeholder: 'Write your article…' }),
    ],
    content: defaultValue || '',
    immediatelyRender: false,
    editorProps: {
      transformPastedHTML: cleanPastedHtml,
    },
    onUpdate: ({ editor: ed }) => {
      setHiddenHtml(ed.getHTML());
    },
  });

  useEffect(() => {
    if (!editor) return;
    const html = defaultValue || '';
    if (html && editor.getHTML() !== html) {
      editor.commands.setContent(html, { emitUpdate: false });
      setHiddenHtml(html);
    }
  }, [defaultValue, editor]);

  const syncFromSource = useCallback(() => {
    if (!editor) return;
    editor.commands.setContent(sourceHtml, { emitUpdate: true });
    setHiddenHtml(sourceHtml);
    setSourceMode(false);
  }, [editor, sourceHtml]);

  const toggleSource = () => {
    if (!editor) return;
    if (!sourceMode) {
      setSourceHtml(editor.getHTML());
      setSourceMode(true);
      return;
    }
    syncFromSource();
  };

  const setLink = () => {
    if (!editor) return;
    const previous = editor.getAttributes('link').href as string | undefined;
    const url = window.prompt('Link URL', previous || 'https://');
    if (url === null) return;
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    const openNewTab = window.confirm('Open link in a new tab?');
    editor
      .chain()
      .focus()
      .extendMarkRange('link')
      .setLink({
        href: url,
        target: openNewTab ? '_blank' : null,
      })
      .run();
  };

  const insertImage = () => {
    if (!editor) return;
    const src = window.prompt('Image URL (uploaded via Image field or /img/blog/…)');
    if (!src) return;
    const alt = window.prompt('Alt text for accessibility', '') || '';
    editor.chain().focus().setImage({ src, alt }).run();
  };

  const insertTable = () => {
    if (!editor) return;
    editor.chain().focus().insertTable({ rows: 3, cols: 2, withHeaderRow: true }).run();
  };

  if (!editor) {
    return (
      <textarea
        name={name}
        required={required}
        rows={16}
        defaultValue={defaultValue || ''}
        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
      />
    );
  }

  return (
    <div>
      <input type="hidden" name={name} value={hiddenHtml} required={required && !hiddenHtml.trim()} />
      <div className="blog-editor-wrap">
        <div className="blog-editor-toolbar" role="toolbar" aria-label="Article formatting">
          <ToolbarButton
            label="H2"
            active={editor.isActive('heading', { level: 2 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          />
          <ToolbarButton
            label="H3"
            active={editor.isActive('heading', { level: 3 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          />
          <ToolbarButton
            label="Text"
            active={editor.isActive('paragraph')}
            onClick={() => editor.chain().focus().setParagraph().run()}
          />
          <span className="sep" aria-hidden="true" />
          <ToolbarButton
            label="B"
            active={editor.isActive('bold')}
            onClick={() => editor.chain().focus().toggleBold().run()}
          />
          <ToolbarButton
            label="I"
            active={editor.isActive('italic')}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          />
          <ToolbarButton
            label="U"
            active={editor.isActive('underline')}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          />
          <span className="sep" aria-hidden="true" />
          <ToolbarButton
            label="Bullets"
            active={editor.isActive('bulletList')}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          />
          <ToolbarButton
            label="Numbers"
            active={editor.isActive('orderedList')}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
          />
          <ToolbarButton
            label="Quote"
            active={editor.isActive('blockquote')}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
          />
          <span className="sep" aria-hidden="true" />
          <ToolbarButton label="Link" active={editor.isActive('link')} onClick={setLink} />
          <ToolbarButton label="Image" onClick={insertImage} />
          <ToolbarButton label="Table" onClick={insertTable} />
          <ToolbarButton
            label="Add row"
            disabled={!editor.can().addRowAfter()}
            onClick={() => editor.chain().focus().addRowAfter().run()}
          />
          <ToolbarButton
            label="Add col"
            disabled={!editor.can().addColumnAfter()}
            onClick={() => editor.chain().focus().addColumnAfter().run()}
          />
          <ToolbarButton
            label="Del row"
            disabled={!editor.can().deleteRow()}
            onClick={() => editor.chain().focus().deleteRow().run()}
          />
          <ToolbarButton
            label="Del col"
            disabled={!editor.can().deleteColumn()}
            onClick={() => editor.chain().focus().deleteColumn().run()}
          />
          <span className="sep" aria-hidden="true" />
          <ToolbarButton
            label="Clear fmt"
            onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}
          />
          <ToolbarButton label="Undo" disabled={!editor.can().undo()} onClick={() => editor.chain().focus().undo().run()} />
          <ToolbarButton label="Redo" disabled={!editor.can().redo()} onClick={() => editor.chain().focus().redo().run()} />
          <ToolbarButton label={sourceMode ? 'Visual' : 'HTML'} active={sourceMode} onClick={toggleSource} />
        </div>
        {sourceMode ? (
          <textarea
            className="blog-editor-source"
            value={sourceHtml}
            onChange={(e) => setSourceHtml(e.target.value)}
            aria-label="HTML source"
          />
        ) : (
          <div className="blog-editor-content">
            <EditorContent editor={editor} />
          </div>
        )}
      </div>
    </div>
  );
}