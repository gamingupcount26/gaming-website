import { useEffect, useRef, useState } from "react";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Link2,
  Undo2,
  Redo2,
  Eraser,
  Code2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Heading1,
  Heading2,
  Heading3,
  Smile,
  Palette,
  Highlighter,
  Image as ImageIcon,
  Loader2,
  Video,
  Minus,
  Trash2,
  Subscript,
  Superscript,
  IndentIncrease,
  IndentDecrease,
  HelpCircle,
  ListTree,
} from "lucide-react";

const FONTS = [
  { label: "Sans (default)", value: "" },
  { label: "Archivo", value: "Archivo, sans-serif" },
  { label: "Inter", value: "Inter, sans-serif" },
  { label: "Helvetica", value: "Helvetica, Arial, sans-serif" },
  { label: "Arial Narrow", value: "'Arial Narrow', Arial, sans-serif" },
  { label: "Verdana", value: "Verdana, Geneva, sans-serif" },
  { label: "Tahoma", value: "Tahoma, sans-serif" },
  { label: "Trebuchet", value: "'Trebuchet MS', sans-serif" },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Garamond", value: "Garamond, serif" },
  { label: "Palatino", value: "'Palatino Linotype', Palatino, serif" },
  { label: "Times", value: "'Times New Roman', serif" },
  { label: "Courier", value: "'Courier New', monospace" },
  { label: "Menlo / Mono", value: "Menlo, ui-monospace, monospace" },
  { label: "Brush Script", value: "'Brush Script MT', cursive" },
  { label: "Impact", value: "Impact, sans-serif" },
];

const SIZES = [
  { label: "Tiny", value: "0.75rem" },
  { label: "Small", value: "0.875rem" },
  { label: "Normal", value: "1rem" },
  { label: "Medium", value: "1.25rem" },
  { label: "Large", value: "1.5rem" },
  { label: "XL", value: "1.875rem" },
  { label: "Huge", value: "2.5rem" },
  { label: "Display", value: "3.5rem" },
];

const COLORS = [
  "#111111",
  "#525252",
  "#8a8a8a",
  "#ffffff",
  "#1d4ed8",
  "#0ea5e9",
  "#059669",
  "#65a30d",
  "#ca8a04",
  "#ea580c",
  "#dc2626",
  "#9333ea",
];

const EMOJIS =
  "😀 😃 😄 😁 😊 🙂 😉 😍 🤩 🤔 🤝 👍 👎 👏 🙌 💪 🔥 ✨ ⭐ 🎯 🚀 📈 📉 💡 💰 💵 🏦 🧾 📊 📌 📝 📚 🗂️ ⏱️ ✅ ❌ ⚠️ ❤️ 🎉 🏆 🌍 🏢 🛠️ ⚙️ 🔒 📣 ☕".split(
    " ",
  );

type Props = {
  value: string;
  onChange: (v: string) => void;
  onUploadImage?: (f: File) => Promise<string>;
  onUploadVideo?: (f: File) => Promise<string>;
  onAddFaq?: () => void;
};

export function RichTextEditor({ value, onChange, onUploadImage, onUploadVideo, onAddFaq }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);
  const [html, setHtml] = useState(false);
  const [menu, setMenu] = useState<null | "color" | "highlight" | "emoji">(null);
  const [uploading, setUploading] = useState(false);
  const [selBox, setSelBox] = useState<{ top: number; left: number } | null>(null);
  const selectedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (ref.current && !html && ref.current.innerHTML !== value)
      ref.current.innerHTML = value || "";
  }, [value, html]);

  const sync = () => onChange(ref.current?.innerHTML ?? "");

  function cmd(command: string, arg?: string) {
    ref.current?.focus();
    document.execCommand("styleWithCSS", false, "true");
    document.execCommand(command, false, arg);
    sync();
    setMenu(null);
  }

  function insertHTML(fragment: string) {
    ref.current?.focus();
    document.execCommand("insertHTML", false, fragment);
    sync();
    setMenu(null);
  }

  function setFontSize(size: string) {
    ref.current?.focus();
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) return;
    const text = sel.toString();
    insertHTML(`<span style="font-size:${size}">${escapeHtml(text)}</span>`);
  }

  function addLink() {
    const url = prompt("Link URL (https://...)");
    if (url) cmd("createLink", url);
  }

  function addVideoLink() {
    const url = prompt("Video URL (YouTube, Vimeo, or a direct .mp4 link)");
    if (!url) return;
    insertHTML(videoEmbedHTML(url.trim()));
  }

  async function onPaste(e: React.ClipboardEvent<HTMLDivElement>) {
    const items = Array.from(e.clipboardData?.items ?? []);
    const media = items.find((it) => it.type.startsWith("image/") || it.type.startsWith("video/"));
    if (media) {
      const file = media.getAsFile();
      if (file) {
        e.preventDefault();
        await pickMedia(file);
        return;
      }
    }
    const text = e.clipboardData?.getData("text/plain")?.trim();
    if (text && isVideoUrl(text)) {
      e.preventDefault();
      insertHTML(videoEmbedHTML(text));
    }
  }

  async function onDrop(e: React.DragEvent<HTMLDivElement>) {
    const file = Array.from(e.dataTransfer?.files ?? []).find(
      (f) => f.type.startsWith("image/") || f.type.startsWith("video/"),
    );
    if (!file) return;
    e.preventDefault();
    await pickMedia(file);
  }

  async function pickMedia(file: File) {
    const isVideo = file.type.startsWith("video/");
    const upload = isVideo ? (onUploadVideo ?? onUploadImage) : onUploadImage;
    if (!upload) return;
    setUploading(true);
    try {
      const url = await upload(file);
      insertHTML(
        isVideo
          ? `<video src="${url}" controls playsinline style="border-radius:12px;max-width:100%"></video><p><br/></p>`
          : `<img src="${url}" alt="" style="border-radius:12px;max-width:100%" />`,
      );
    } finally {
      setUploading(false);
    }
  }

  function insertFaq() {
    if (onAddFaq) {
      onAddFaq();
      return;
    }
    insertHTML(
      `<div class="rte-faq"><details open><summary>Your question here?</summary><div class="rte-faq-a"><p>Write the answer here…</p></div></details></div><p><br/></p>`,
    );
  }

  function insertToc() {
    const host = ref.current;
    if (!host) return;
    const heads = Array.from(host.querySelectorAll("h2, h3, h4")) as HTMLElement[];
    const items = heads
      .filter((h) => (h.textContent ?? "").trim())
      .map((h) => {
        const text = (h.textContent ?? "").trim();
        if (!h.id)
          h.id =
            "s-" +
            text
              .toLowerCase()
              .replace(/[^\w\s-]/g, "")
              .trim()
              .replace(/[\s_-]+/g, "-")
              .slice(0, 60);
        return `<li><a href="#${h.id}">${escapeHtml(text)}</a></li>`;
      });
    if (!items.length) {
      alert("Add some headings (Heading 2/3) first — the table of contents is built from them.");
      return;
    }
    sync();
    insertHTML(
      `<nav class="rte-toc"><p class="rte-toc-title">Table of Contents</p><ul>${items.join("")}</ul></nav><p><br/></p>`,
    );
  }

  function clearSelection() {
    ref.current
      ?.querySelectorAll(".rte-selected")
      .forEach((n) => n.classList.remove("rte-selected"));
    setSelBox(null);
    selectedRef.current = null;
  }

  function onContentClick(e: React.MouseEvent<HTMLDivElement>) {
    const target = (e.target as HTMLElement).closest(
      "img, video, .rte-embed",
    ) as HTMLElement | null;
    clearSelection();
    if (!target || !ref.current) return;
    target.classList.add("rte-selected");
    selectedRef.current = target;
    const host = ref.current.getBoundingClientRect();
    const box = target.getBoundingClientRect();
    setSelBox({ top: box.top - host.top + 8, left: box.left - host.left + 8 });
  }

  function onContentKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if ((e.key === "Delete" || e.key === "Backspace") && selectedRef.current) {
      e.preventDefault();
      removeSelectedMedia();
    }
  }

  function removeSelectedMedia() {
    selectedRef.current?.remove();
    clearSelection();
    sync();
  }

  const wordCount = (value || "")
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return (
    <div
      className="relative rounded-2xl border border-border bg-background"
      onClick={() => menu && setMenu(null)}
    >
      <div
        className="sticky top-14 z-40 flex flex-wrap items-center gap-1 rounded-t-2xl border-b border-border bg-paper/95 px-2 py-2 backdrop-blur supports-[backdrop-filter]:bg-paper/80"
        onClick={(e) => e.stopPropagation()}
      >
        <select
          onChange={(e) => {
            cmd("formatBlock", e.target.value);
            e.currentTarget.selectedIndex = 0;
          }}
          className="h-8 rounded-md border border-border bg-background px-2 text-xs text-ink"
          defaultValue=""
        >
          <option value="" disabled>
            Style
          </option>
          <option value="p">Paragraph</option>
          <option value="h2">Heading 2</option>
          <option value="h3">Heading 3</option>
          <option value="h4">Heading 4</option>
          <option value="blockquote">Quote</option>
          <option value="pre">Code block</option>
        </select>

        <select
          onChange={(e) => {
            cmd("fontName", e.target.value);
            e.currentTarget.selectedIndex = 0;
          }}
          className="h-8 rounded-md border border-border bg-background px-2 text-xs text-ink"
          defaultValue=""
        >
          <option value="" disabled>
            Font
          </option>
          {FONTS.map((f) => (
            <option key={f.label} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>

        <select
          onChange={(e) => {
            setFontSize(e.target.value);
            e.currentTarget.selectedIndex = 0;
          }}
          className="h-8 rounded-md border border-border bg-background px-2 text-xs text-ink"
          defaultValue=""
        >
          <option value="" disabled>
            Size
          </option>
          {SIZES.map((s) => (
            <option key={s.label} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>

        <Divider />
        <Btn onClick={() => cmd("bold")} title="Bold">
          <Bold className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("italic")} title="Italic">
          <Italic className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("underline")} title="Underline">
          <Underline className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("strikeThrough")} title="Strikethrough">
          <Strikethrough className="h-4 w-4" />
        </Btn>

        <Divider />
        <Btn onClick={() => cmd("formatBlock", "h2")} title="Heading 2">
          <Heading1 className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("formatBlock", "h3")} title="Heading 3">
          <Heading2 className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("formatBlock", "h4")} title="Heading 4">
          <Heading3 className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("formatBlock", "blockquote")} title="Quote">
          <Quote className="h-4 w-4" />
        </Btn>

        <Divider />
        <Btn onClick={() => cmd("insertUnorderedList")} title="Bullet list">
          <List className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("insertOrderedList")} title="Numbered list">
          <ListOrdered className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("justifyLeft")} title="Align left">
          <AlignLeft className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("justifyCenter")} title="Align center">
          <AlignCenter className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("justifyRight")} title="Align right">
          <AlignRight className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("justifyFull")} title="Justify">
          <AlignJustify className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("outdent")} title="Outdent">
          <IndentDecrease className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("indent")} title="Indent">
          <IndentIncrease className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("subscript")} title="Subscript">
          <Subscript className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("superscript")} title="Superscript">
          <Superscript className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("insertHorizontalRule")} title="Divider">
          <Minus className="h-4 w-4" />
        </Btn>

        <Divider />
        <Popover
          open={menu === "color"}
          onToggle={() => setMenu(menu === "color" ? null : "color")}
          title="Text color"
          icon={<Palette className="h-4 w-4" />}
        >
          <Swatches onPick={(c) => cmd("foreColor", c)} />
        </Popover>
        <Popover
          open={menu === "highlight"}
          onToggle={() => setMenu(menu === "highlight" ? null : "highlight")}
          title="Highlight"
          icon={<Highlighter className="h-4 w-4" />}
        >
          <Swatches onPick={(c) => cmd("hiliteColor", c)} extra={["transparent"]} />
        </Popover>
        <Popover
          open={menu === "emoji"}
          onToggle={() => setMenu(menu === "emoji" ? null : "emoji")}
          title="Emoji"
          icon={<Smile className="h-4 w-4" />}
          wide
        >
          <div className="grid grid-cols-8 gap-1">
            {EMOJIS.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => insertHTML(e)}
                className="rounded-md p-1 text-lg hover:bg-cream"
              >
                {e}
              </button>
            ))}
          </div>
        </Popover>

        <Divider />
        <Btn onClick={addLink} title="Insert link">
          <Link2 className="h-4 w-4" />
        </Btn>
        {onUploadImage && (
          <Btn onClick={() => fileRef.current?.click()} title="Insert image">
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ImageIcon className="h-4 w-4" />
            )}
          </Btn>
        )}
        <Btn onClick={addVideoLink} title="Embed video (YouTube, Vimeo, MP4 link)">
          <Video className="h-4 w-4" />
        </Btn>
        {(onUploadVideo || onUploadImage) && (
          <Btn onClick={() => videoRef.current?.click()} title="Upload video file">
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <span className="text-[10px] font-semibold">MP4</span>
            )}
          </Btn>
        )}
        <Btn onClick={insertFaq} title="Insert FAQ dropdown">
          <HelpCircle className="h-4 w-4" />
        </Btn>
        <Btn onClick={insertToc} title="Insert table of contents">
          <ListTree className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("removeFormat")} title="Clear formatting">
          <Eraser className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("undo")} title="Undo">
          <Undo2 className="h-4 w-4" />
        </Btn>
        <Btn onClick={() => cmd("redo")} title="Redo">
          <Redo2 className="h-4 w-4" />
        </Btn>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-[11px] uppercase tracking-wider text-charcoal-light">
            {wordCount} words
          </span>
          <Btn onClick={() => setHtml((h) => !h)} title="HTML source" active={html}>
            <Code2 className="h-4 w-4" />
          </Btn>
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && pickMedia(e.target.files[0])}
        />
        <input
          ref={videoRef}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && pickMedia(e.target.files[0])}
        />
      </div>

      {html ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={18}
          className="w-full rounded-b-2xl bg-background px-4 py-3 font-mono text-xs text-ink focus:outline-none"
        />
      ) : (
        <div className="relative">
          <div
            ref={ref}
            contentEditable
            suppressContentEditableWarning
            onInput={() => {
              sync();
              clearSelection();
            }}
            onBlur={sync}
            onPaste={onPaste}
            onDragOver={(e) => e.preventDefault()}
            onDrop={onDrop}
            onClick={onContentClick}
            onKeyDown={onContentKeyDown}
            data-placeholder="Paste or drop an image or video anywhere, or start writing…"
            className="rte-content min-h-[420px] rounded-b-2xl px-5 py-4 text-[15px] leading-relaxed text-ink focus:outline-none"
          />
          {selBox && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={removeSelectedMedia}
              style={{ top: selBox.top, left: selBox.left }}
              className="absolute z-30 flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-background shadow-lg"
            >
              <Trash2 className="h-3.5 w-3.5" /> Remove
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function Swatches({ onPick, extra = [] }: { onPick: (c: string) => void; extra?: string[] }) {
  return (
    <div className="grid grid-cols-6 gap-1.5">
      {[...COLORS, ...extra].map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onPick(c)}
          style={{
            background:
              c === "transparent"
                ? "repeating-conic-gradient(#ddd 0% 25%, #fff 0% 50%) 50%/8px 8px"
                : c,
          }}
          className="h-6 w-6 rounded-md border border-border"
          aria-label={c}
        />
      ))}
    </div>
  );
}

function Popover({ open, onToggle, title, icon, children, wide }: any) {
  return (
    <div className="relative">
      <Btn onClick={onToggle} title={title} active={open}>
        {icon}
      </Btn>
      {open && (
        <div
          className={`absolute z-30 mt-1 rounded-xl border border-border bg-background p-2 shadow-lg ${wide ? "w-64" : "w-40"}`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

function Btn({
  onClick,
  title,
  children,
  active,
}: {
  onClick: () => void;
  title: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      title={title}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`grid h-8 w-8 place-items-center rounded-md text-ink transition-colors hover:bg-cream ${active ? "bg-ink text-background hover:bg-ink" : ""}`}
    >
      {children}
    </button>
  );
}

const Divider = () => <span className="mx-1 h-5 w-px bg-border" />;

function escapeHtml(s: string) {
  return s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c] as string);
}

function isVideoUrl(url: string) {
  return (
    /^https?:\/\/\S+$/i.test(url) &&
    /(youtube\.com|youtu\.be|vimeo\.com|\.mp4|\.webm|\.ogg)/i.test(url)
  );
}

function videoEmbedHTML(url: string) {
  const safe = escapeHtml(url).replace(/"/g, "&quot;");
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/i);
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  const src = yt
    ? `https://www.youtube.com/embed/${yt[1]}`
    : vimeo
      ? `https://player.vimeo.com/video/${vimeo[1]}`
      : null;
  if (src) {
    return `<div class="rte-embed"><iframe src="${src}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture" allowfullscreen></iframe></div><p><br/></p>`;
  }
  return `<video src="${safe}" controls playsinline style="border-radius:12px;max-width:100%"></video><p><br/></p>`;
}
