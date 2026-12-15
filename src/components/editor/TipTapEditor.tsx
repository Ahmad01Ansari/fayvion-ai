"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableCell } from "@tiptap/extension-table-cell";
import Youtube from "@tiptap/extension-youtube";
import { TaskList } from "@tiptap/extension-task-list";
import { TaskItem } from "@tiptap/extension-task-item";
import { marked } from "marked";
import TipTapRenderer from "@/components/blog/TipTapRenderer";
import { Extension, nodeInputRule } from "@tiptap/core";
import { Plugin } from "@tiptap/pm/state";
import Heading from "@tiptap/extension-heading";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { common, createLowlight } from "lowlight";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Code,
  Heading1,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Upload,
  Link as LinkIcon,
  Video,
  Table as TableIcon,
  Minus,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

const lowlight = createLowlight(common);

const TechnicalImage = Image.extend({
  name: "technicalAsset",

  addAttributes() {
    return {
      src: {
        default: null,
        parseHTML: (element) => element.getAttribute("src"),
      },
      alt: {
        default: "Article Image",
        parseHTML: (element) => element.getAttribute("alt"),
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: "img[src]",
        getAttrs: (element) => {
          if (typeof element === "string") return false;

          return {
            src: element.getAttribute("src"),
            alt: element.getAttribute("alt"),
          };
        },
      },
    ];
  },

  addInputRules() {
    return [
      nodeInputRule({
        find: /!\[(.+|.*?)\]\((.+|.*?)(\s+".*")?\)\s$/,
        type: this.type,
        getAttributes: (match) => {
          const [, alt, src] = match;

          return { src, alt };
        },
      }),
    ];
  },
});

const PasteMarkdown = Extension.create({
  name: "pasteMarkdown",
  addProseMirrorPlugins() {
    const { editor } = this;

    return [
      new Plugin({
        props: {
          handlePaste: (_view, event) => {
            const text = event.clipboardData?.getData("text/plain");

            if (!text) return false;

            const isMarkdown =
              /(\*\*|__).*(\*\*|__)|#\s|#{2,6}\s|^\s*[-*+]\s|\[.*\]\(.*\)|!\[.*\]\(.*\)/m.test(
                text
              );

            if (isMarkdown) {
              try {
                const renderer = new marked.Renderer();
                renderer.image = ({ href, title, text: altText }) =>
                  `<img data-type="technicalAsset" src="${href}" alt="${altText}" title="${title || ""}" />`;

                const html = marked.parse(text, {
                  renderer,
                  gfm: true,
                  breaks: true,
                }) as string;

                if (html) {
                  editor.chain().focus().insertContent(html).run();

                  return true;
                }
              } catch (e) {
                console.error("Markdown paste failed:", e);
              }
            }

            return false;
          },
        },
      }),
    ];
  },
});

interface EditorProps {
  content: any;
  onChange: (json: any) => void;
  onStatsChange?: (stats: { words: number; readTime: number }) => void;
}

export default function TipTapEditor({ content, onChange, onStatsChange }: EditorProps) {
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      PasteMarkdown,
      StarterKit.configure({
        heading: false,
        codeBlock: false,
        dropcursor: false,
        gapcursor: false,
        link: false,
        underline: false,
      }),
      Heading.configure({ levels: [1, 2, 3] }),
      CodeBlockLowlight.configure({ lowlight }),
      Underline,
      Link.configure({ openOnClick: false }),
      TechnicalImage.configure({ allowBase64: true }),
      Placeholder.configure({
        placeholder:
          "Write your article here... (Supports Markdown paste, headings, code blocks, images & tables)",
      }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
      Youtube.configure({ controls: false }),
      TaskList,
      TaskItem.configure({ nested: true }),
    ],
    content: content || "",
    onUpdate: ({ editor }) => {
      const json = editor.getJSON();
      onChange(json);

      if (onStatsChange) {
        const plain = editor.getText().trim();
        const words = plain ? plain.split(/\s+/).length : 0;
        const readTime = Math.max(1, Math.ceil(words / 200));
        onStatsChange({ words, readTime });
      }
    },
    editorProps: {
      attributes: {
        class:
          "prose prose-invert prose-lg max-w-none focus:outline-none min-h-[520px] text-text-high leading-relaxed py-6",
      },
    },
  });

  useEffect(() => {
    if (editor && content && editor.getJSON() !== content) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  if (!editor) return null;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;
    setIsUploading(true);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();

      if (res.ok && data.url) {
        editor
          .chain()
          .focus()
          .insertContent({
            type: "technicalAsset",
            attrs: { src: data.url, alt: file.name.replace(/\.[^/.]+$/, "") },
          })
          .run();
      }
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const insertImageByUrl = () => {
    const url = window.prompt("Paste image URL (https://... or /uploads/...):");

    if (!url) return;
    editor
      .chain()
      .focus()
      .insertContent({
        type: "technicalAsset",
        attrs: { src: url, alt: "Article visual" },
      })
      .run();
  };

  const insertLink = () => {
    const url = window.prompt("Enter link URL:");

    if (!url) return;
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const insertYoutube = () => {
    const url = window.prompt("Enter YouTube video URL:");

    if (!url) return;
    editor.commands.setYoutubeVideo({ src: url });
  };

  return (
    <div className="w-full relative">
      {/* LinkedIn-Style Sticky Minimal Formatting Bar */}
      <div className="sticky top-20 z-20 flex flex-wrap items-center gap-1 py-2.5 px-3 mb-6 rounded-xl bg-surface-100/95 backdrop-blur-md border border-border-dim shadow-lg">
        <ToolbarButton
          title="Heading 1"
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          active={editor.isActive("heading", { level: 1 })}
        >
          <Heading1 size={15} />
        </ToolbarButton>
        <ToolbarButton
          title="Heading 2"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          active={editor.isActive("heading", { level: 2 })}
        >
          <Heading2 size={15} />
        </ToolbarButton>
        <ToolbarButton
          title="Heading 3"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          active={editor.isActive("heading", { level: 3 })}
        >
          <Heading3 size={15} />
        </ToolbarButton>

        <div className="w-px h-4 bg-border-dim mx-1" />

        <ToolbarButton
          title="Bold"
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive("bold")}
        >
          <Bold size={15} />
        </ToolbarButton>
        <ToolbarButton
          title="Italic"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive("italic")}
        >
          <Italic size={15} />
        </ToolbarButton>
        <ToolbarButton
          title="Underline"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          active={editor.isActive("underline")}
        >
          <UnderlineIcon size={15} />
        </ToolbarButton>

        <div className="w-px h-4 bg-border-dim mx-1" />

        <ToolbarButton
          title="Bullet List"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive("bulletList")}
        >
          <List size={15} />
        </ToolbarButton>
        <ToolbarButton
          title="Numbered List"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive("orderedList")}
        >
          <ListOrdered size={15} />
        </ToolbarButton>
        <ToolbarButton
          title="Quote"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          active={editor.isActive("blockquote")}
        >
          <Quote size={15} />
        </ToolbarButton>
        <ToolbarButton
          title="Code Block"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          active={editor.isActive("codeBlock")}
        >
          <Code size={15} />
        </ToolbarButton>
        <ToolbarButton
          title="Divider"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
        >
          <Minus size={15} />
        </ToolbarButton>

        <div className="w-px h-4 bg-border-dim mx-1" />

        <ToolbarButton title="Insert Link" onClick={insertLink} active={editor.isActive("link")}>
          <LinkIcon size={15} />
        </ToolbarButton>
        <ToolbarButton
          title="Upload Image"
          onClick={() => fileInputRef.current?.click()}
        >
          {isUploading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
        </ToolbarButton>
        <ToolbarButton title="Insert Image URL" onClick={insertImageByUrl}>
          <ImageIcon size={15} />
        </ToolbarButton>
        <ToolbarButton title="Embed YouTube" onClick={insertYoutube}>
          <Video size={15} />
        </ToolbarButton>
        <ToolbarButton
          title="Insert Table"
          onClick={() =>
            editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
          }
        >
          <TableIcon size={15} />
        </ToolbarButton>

        <div className="flex-grow" />

        <ToolbarButton title="Undo" onClick={() => editor.chain().focus().undo().run()}>
          <Undo size={15} />
        </ToolbarButton>
        <ToolbarButton title="Redo" onClick={() => editor.chain().focus().redo().run()}>
          <Redo size={15} />
        </ToolbarButton>
        <ToolbarButton
          title={isPreviewMode ? "Back to Editor" : "Preview Article"}
          onClick={() => setIsPreviewMode(!isPreviewMode)}
          active={isPreviewMode}
        >
          {isPreviewMode ? <EyeOff size={15} /> : <Eye size={15} />}
        </ToolbarButton>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={handleImageUpload}
      />

      {isPreviewMode ? (
        <div className="rounded-xl border border-border-dim bg-surface-100/40 p-8 min-h-[520px]">
          <TipTapRenderer content={editor.getJSON()} />
        </div>
      ) : (
        <EditorContent editor={editor} />
      )}
    </div>
  );
}

function ToolbarButton({
  children,
  onClick,
  active,
  title,
}: {
  children: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  title?: string;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${
        active
          ? "bg-accent-orange text-white"
          : "text-text-low hover:text-text-high hover:bg-surface-200"
      }`}
    >
      {children}
    </button>
  );
}
