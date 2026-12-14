import { useRef, useState, type ReactNode } from "react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Youtube from "@tiptap/extension-youtube";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import { AlignCenter, AlignLeft, AlignRight, Bold, Eraser, ImagePlus, Italic, Link2, List, ListOrdered, Loader2, Minus, Quote, Redo2, Strikethrough, Underline, Undo2 } from "lucide-react";
import { cleanBodyHtml, demoteHeadings, looksLikeMarkdown, markdownToHtml } from "@/core/paste-format";
import { embedYoutubeLinks, youtubeEmbedUrl } from "@/core/youtube";

interface Props {
  value: string;
  onChange: (html: string) => void;
  onUpload: (file: File) => Promise<string>;
  onError: (message: string) => void;
}

const STRUCTURE = /<(h[1-6]|ul|ol|li|strong|b|em|i|blockquote|a|img|table|pre)\b/i;

export function ArticleBodyEditor({ value, onChange, onUpload, onError }: Props) {
  const ref = useRef<Editor | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function addImages(files: File[]) {
    const images = files.filter((f) => f.type.startsWith("image/"));
    if (!images.length) return;
    onError(""); setUploading(true);
    try {
      for (const file of images) {
        const src = await onUpload(file);
        ref.current?.chain().focus().setImage({ src, alt: file.name.replace(/\.[^.]+$/, "") }).run();
      }
    } catch (e) { onError(e instanceof Error ? e.message : "Upload failed"); }
    setUploading(false);
  }

  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3, 4] }, link: { openOnClick: false, autolink: true } }),
      Image,
      Youtube.configure({ nocookie: true, addPasteHandler: false, autoplay: false, width: 640, height: 360, HTMLAttributes: { title: "YouTube video player", loading: "lazy", allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen", referrerpolicy: "strict-origin-when-cross-origin" } }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Write or paste your article here. Formatting from ChatGPT, Word or Google Docs is kept." }),
    ],
    content: embedYoutubeLinks(value),
    editorProps: {
      attributes: { class: "gp-rte-content", "aria-label": "Article body", role: "textbox", "aria-multiline": "true" },
      transformPastedHTML: (html) => embedYoutubeLinks(demoteHeadings(html)),
      handleKeyDown: (view, event) => {
        if (event.key !== "Enter" || event.shiftKey || !view.state.selection.empty) return false;
        const { $from } = view.state.selection;
        if ($from.parent.type.name !== "paragraph") return false;
        const src = youtubeEmbedUrl($from.parent.textContent);
        if (!src) return false;
        ref.current?.chain().focus().setTextSelection({ from: $from.before(), to: $from.after() }).setYoutubeVideo({ src }).run();
        return true;
      },
      handlePaste: (_view, event) => {
        const data = event.clipboardData;
        if (!data) return false;
        const files = Array.from(data.files);
        if (files.some((f) => f.type.startsWith("image/"))) { void addImages(files); return true; }
        const text = data.getData("text/plain");
        const html = data.getData("text/html");
        const video = youtubeEmbedUrl(text);
        if (video) {
          ref.current?.chain().focus().setYoutubeVideo({ src: video }).run();
          return true;
        }
        // Markdown arrives as plain text (ChatGPT's copy button); turn it into real formatting.
        if (looksLikeMarkdown(text) && !STRUCTURE.test(html)) {
          ref.current?.chain().focus().insertContent(embedYoutubeLinks(markdownToHtml(text))).run();
          return true;
        }
        return false;
      },
      handleDrop: (_view, event) => {
        const files = Array.from(event.dataTransfer?.files ?? []);
        if (!files.some((f) => f.type.startsWith("image/"))) return false;
        event.preventDefault(); void addImages(files); return true;
      },
    },
    onUpdate: ({ editor: e }) => onChange(cleanBodyHtml(e.getHTML())),
  });
  ref.current = editor;

  const block = !editor ? "p" : editor.isActive("heading", { level: 2 }) ? "h2" : editor.isActive("heading", { level: 3 }) ? "h3" : editor.isActive("heading", { level: 4 }) ? "h4" : "p";
  function setBlock(v: string) {
    if (!editor) return;
    if (v === "p") editor.chain().focus().setParagraph().run();
    else editor.chain().focus().setHeading({ level: Number(v.slice(1)) as 2 | 3 | 4 }).run();
  }
  function link() {
    if (!editor) return;
    const current = (editor.getAttributes("link")["href"] as string | undefined) ?? "";
    const url = window.prompt("Link address (leave empty to remove the link)", current || "https://");
    if (url === null) return;
    const clean = url.trim();
    const video = youtubeEmbedUrl(clean);
    if (video) { editor.chain().focus().setYoutubeVideo({ src: video }).run(); return; }
    if (!clean || clean === "https://") editor.chain().focus().extendMarkRange("link").unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: /^(https?:|mailto:|\/)/i.test(clean) ? clean : `https://${clean}` }).run();
  }

  const B = ({ label, on, run, children }: { label: string; on?: boolean; run: () => void; children: ReactNode }) => (
    <button type="button" className={on ? "is-on" : undefined} aria-label={label} title={label} aria-pressed={on ?? false} disabled={!editor} onMouseDown={(e) => e.preventDefault()} onClick={run}>{children}</button>
  );
  const is = (name: string | Record<string, unknown>) => (editor ? (typeof name === "string" ? editor.isActive(name) : editor.isActive(name)) : false);

  return (
    <div className="gp-rte">
      <div className="gp-rte-bar" role="toolbar" aria-label="Formatting">
        <select aria-label="Text style" value={block} disabled={!editor} onChange={(e) => setBlock(e.target.value)}>
          <option value="p">Normal text</option><option value="h2">Heading</option><option value="h3">Subheading</option><option value="h4">Small heading</option>
        </select>
        <i />
        <B label="Bold" on={is("bold")} run={() => editor?.chain().focus().toggleBold().run()}><Bold size={16} /></B>
        <B label="Italic" on={is("italic")} run={() => editor?.chain().focus().toggleItalic().run()}><Italic size={16} /></B>
        <B label="Underline" on={is("underline")} run={() => editor?.chain().focus().toggleUnderline().run()}><Underline size={16} /></B>
        <B label="Strikethrough" on={is("strike")} run={() => editor?.chain().focus().toggleStrike().run()}><Strikethrough size={16} /></B>
        <i />
        <B label="Bullet list" on={is("bulletList")} run={() => editor?.chain().focus().toggleBulletList().run()}><List size={16} /></B>
        <B label="Numbered list" on={is("orderedList")} run={() => editor?.chain().focus().toggleOrderedList().run()}><ListOrdered size={16} /></B>
        <B label="Quote" on={is("blockquote")} run={() => editor?.chain().focus().toggleBlockquote().run()}><Quote size={16} /></B>
        <i />
        <B label="Align left" on={is({ textAlign: "left" })} run={() => editor?.chain().focus().setTextAlign("left").run()}><AlignLeft size={16} /></B>
        <B label="Align center" on={is({ textAlign: "center" })} run={() => editor?.chain().focus().setTextAlign("center").run()}><AlignCenter size={16} /></B>
        <B label="Align right" on={is({ textAlign: "right" })} run={() => editor?.chain().focus().setTextAlign("right").run()}><AlignRight size={16} /></B>
        <i />
        <B label="Link" on={is("link")} run={link}><Link2 size={16} /></B>
        <B label="Insert image" run={() => fileInput.current?.click()}>{uploading ? <Loader2 size={16} className="gp-spin" /> : <ImagePlus size={16} />}</B>
        <B label="Divider line" run={() => editor?.chain().focus().setHorizontalRule().run()}><Minus size={16} /></B>
        <B label="Clear formatting" run={() => editor?.chain().focus().unsetAllMarks().clearNodes().run()}><Eraser size={16} /></B>
        <i />
        <B label="Undo" run={() => editor?.chain().focus().undo().run()}><Undo2 size={16} /></B>
        <B label="Redo" run={() => editor?.chain().focus().redo().run()}><Redo2 size={16} /></B>
      </div>
      <EditorContent editor={editor} />
      {uploading && <p className="gp-rte-status" role="status">Uploading image…</p>}
      <input ref={fileInput} type="file" accept="image/*" multiple hidden onChange={(e) => { void addImages(Array.from(e.target.files ?? [])); e.target.value = ""; }} />
    </div>
  );
}
