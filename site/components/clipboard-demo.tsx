"use client";
import {
  AlignLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  CirclePause,
  CirclePlay,
  Ellipsis,
  Image as ImageIcon,
  KeyRound,
  Link,
  LockKeyhole,
  Pin,
  Search,
  X,
} from "lucide-react";
import { type CSSProperties, type KeyboardEvent, type ReactNode, useState } from "react";
import type { Clip, SkippedCopy } from "@/lib/demo-clips";

// The same sample clips as the Mac app's demo mode.
const initialClips: Clip[] = [
  {
    id: 1,
    kind: "text",
    text: "Everything you copy, close at hand.",
    source: "Notes",
    minutesAgo: 0,
    pinned: true,
  },
  {
    id: 2,
    kind: "text",
    text: "let smallThings = makeSomethingUseful()",
    source: "Xcode",
    minutesAgo: 8,
    pinned: true,
    board: "Snippets",
  },
  {
    id: 3,
    kind: "image",
    text: "Order #4021 · Ships Thursday",
    source: "Screenshot",
    minutesAgo: 1,
    pinned: false,
  },
  {
    id: 4,
    kind: "link",
    text: "https://developer.apple.com/design/",
    source: "Safari",
    minutesAgo: 2,
    pinned: false,
  },
  {
    id: 5,
    kind: "text",
    text: "Good tools get out of your way. Great tools feel like they were always there.",
    source: "Notes",
    minutesAgo: 4,
    pinned: false,
  },
  {
    id: 6,
    kind: "text",
    text: "Meet at the little coffee shop on the corner. Thursday, 10:30.",
    source: "Messages",
    minutesAgo: 6,
    pinned: false,
  },
];

const filters = ["All", "Pinned", "Links", "Images"];
const defaultBoards = ["Snippets", "Addresses"];

function age(minutes: number) {
  if (minutes === 0) return "Just now";
  return minutes < 60 ? `${minutes}m ago` : `${Math.floor(minutes / 60)}h ago`;
}

function escape(word: string) {
  return word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlight(text: string, words: string[]): ReactNode {
  if (!words.length) return text;
  const parts = text.split(new RegExp(`(${words.map(escape).join("|")})`, "gi"));
  return parts.map((part, index) =>
    index % 2 ? <mark key={index}>{part}</mark> : part,
  );
}

// The line of an image's text that matched, when the match isn't in the row title.
function imageMatch(clip: Clip, words: string[]) {
  if (!clip.ocr || !words.length) return null;
  const title = clip.text.toLocaleLowerCase();
  if (words.every((word) => title.includes(word))) return null;
  return (
    clip.ocr
      .split("\n")
      .find((line) => words.some((word) => line.toLocaleLowerCase().includes(word)))
      ?.trim() ?? null
  );
}

function Thumbnail({ clip, copied }: { clip: Clip; copied: boolean }) {
  if (copied) {
    return (
      <span className="ico" aria-hidden="true">
        <Check size={13} />
      </span>
    );
  }
  if (clip.kind === "image") {
    return <span className="thumb" aria-hidden="true" />;
  }
  return (
    <span className="ico" aria-hidden="true">
      {clip.kind === "link" ? <Link size={12} /> : <AlignLeft size={12} />}
    </span>
  );
}

type Props = {
  sample?: Clip[];
  boards?: string[];
  skipped?: SkippedCopy[];
};

export default function ClipboardDemo({
  sample = initialClips,
  boards = defaultBoards,
  skipped = [],
}: Props) {
  const [clips, setClips] = useState(sample);
  const [notice, setNotice] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [board, setBoard] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [selectedID, setSelectedID] = useState<number | null>(null);
  const [previewID, setPreviewID] = useState<number | null>(null);
  const [copiedID, setCopiedID] = useState<number | null>(null);
  const [copyFailed, setCopyFailed] = useState(false);
  const preview = clips.find((clip) => clip.id === previewID);
  const words = query.toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const visible = clips
    .filter(
      (clip) =>
        (filter !== "Pinned" || clip.pinned) &&
        (filter !== "Pinned" || board === null || clip.board === board) &&
        (filter !== "Links" || clip.kind === "link") &&
        (filter !== "Images" || clip.kind === "image") &&
        words.every((word) =>
          `${clip.text} ${clip.ocr ?? ""} ${clip.source}`
            .toLocaleLowerCase()
            .includes(word),
        ),
    )
    .sort(
      (left, right) =>
        Number(right.pinned) - Number(left.pinned) ||
        left.minutesAgo - right.minutesAgo,
    );
  const selected = visible.find((clip) => clip.id === selectedID) ?? visible[0];

  function pin(id: number) {
    setNotice(null);
    setClips((current) =>
      current.map((clip) =>
        clip.id === id
          ? { ...clip, pinned: !clip.pinned, board: undefined }
          : clip,
      ),
    );
  }

  async function copy(clip: Clip) {
    setSelectedID(clip.id);
    setNotice(null);
    try {
      // Browsers can't put a sample screenshot on the clipboard, so image clips copy their text.
      await navigator.clipboard.writeText(clip.text);
      setCopiedID(clip.id);
      setCopyFailed(false);
    } catch {
      setCopyFailed(true);
    }
  }

  function chooseFilter(item: string) {
    setFilter(item);
    setBoard(null);
    setNotice(null);
    setSelectedID(null);
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (!visible.length) return;
    const index = selected ? visible.indexOf(selected) : -1;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setSelectedID(
        visible[Math.min(visible.length - 1, Math.max(0, index + step))].id,
      );
    } else if (event.key === "Enter" && selected) {
      copy(selected);
    }
  }

  const onClipboard =
    clips.find((clip) => clip.id === copiedID) ??
    [...clips].sort((left, right) => left.minutesAgo - right.minutesAgo)[0];

  return (
    <div
      className="pop light demo-pop"
      style={{ "--acc": "#b43a9e" } as CSSProperties}
      role="group"
      aria-label="Interactive On Hand preview"
    >
      <div className="fas">
        <div className="fh">
          {preview ? (
            <span className="demo-title">
              <button
                className="tbi"
                onClick={() => setPreviewID(null)}
                aria-label="Back to demo history"
              >
                <ChevronLeft size={14} />
              </button>
              <strong>Clip preview</strong>
            </span>
          ) : (
            <span className="np">
              <i aria-hidden="true" />
              Clips
            </span>
          )}
          <span className="tbar">
            <button
              className="tbi"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Resume capture" : "Pause capture"}
              title={paused ? "Resume capture" : "Pause capture"}
            >
              {paused ? <CirclePlay size={13} /> : <CirclePause size={13} />}
            </button>
            <span
              className="tbi"
              title="Settings and shortcuts are in the Mac app"
              aria-hidden="true"
            >
              <Ellipsis size={13} />
            </span>
          </span>
        </div>
        {onClipboard && (
          <div className="slip" aria-hidden="true">
            <span className="sclip" />
            <code>{onClipboard.text}</code>
            <small>
              On the clipboard now · {onClipboard.source} ·{" "}
              {age(onClipboard.minutesAgo)}
            </small>
          </div>
        )}
        <div className="labs" aria-hidden="true">
          <span className="lo">Passwords skipped</span>
          <span className="ls">Clipboard</span>
        </div>
      </div>
      {preview ? (
        <div className="demo-detail">
          <div className="sect">
            <span className="demo-kind">
              {preview.kind === "image" ? (
                <ImageIcon size={12} />
              ) : preview.kind === "link" ? (
                <Link size={12} />
              ) : (
                <AlignLeft size={12} />
              )}
              {preview.kind === "image"
                ? "Image"
                : preview.kind === "link"
                  ? "Link"
                  : "Text"}
            </span>
            <span>
              From {preview.source} · {age(preview.minutesAgo)}
            </span>
          </div>
          <div className="demo-content">
            {preview.kind === "image" ? (
              <>
                <div className="demo-shot">{preview.ocr ?? preview.text}</div>
                <small>Text in image</small>
                <p>{preview.ocr ?? preview.text}</p>
              </>
            ) : (
              preview.text
            )}
          </div>
          <div className="acts">
            <button
              className="b"
              onClick={() => pin(preview.id)}
              aria-pressed={preview.pinned}
            >
              <Pin size={12} />
              {preview.pinned ? "Unpin" : "Pin"}
            </button>
            <button className="b pri wide" onClick={() => copy(preview)}>
              {copiedID === preview.id ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      ) : (
        <>
          <label className="field demo-search">
            <Search size={13} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSelectedID(null);
                setNotice(null);
              }}
              onKeyDown={handleKey}
              placeholder="Search clipboard history"
              aria-label="Search demo clips"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Clear demo search"
              >
                <X size={12} />
              </button>
            )}
          </label>
          {paused && (
            <div className="notice demo-paused">
              <span className="led-l ca">Capture paused</span>
              <p>Capture is paused. New copies aren’t saved.</p>
              <button className="b sm" onClick={() => setPaused(false)}>
                Resume
              </button>
            </div>
          )}
          <div className="tabs" role="group" aria-label="Filter demo clips">
            {filters.map((item) => (
              <button
                key={item}
                aria-pressed={filter === item}
                className={filter === item ? "on" : ""}
                onClick={() => chooseFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          {filter === "Pinned" && (
            <div className="tabs demo-boards" role="group" aria-label="Boards">
              {[null, ...boards].map((name) => (
                <button
                  key={name ?? "all"}
                  className={board === name ? "on" : ""}
                  aria-pressed={board === name}
                  onClick={() => {
                    setBoard(name);
                    setSelectedID(null);
                  }}
                >
                  {name ?? "All pinned"}
                </button>
              ))}
            </div>
          )}
          <div className="demo-list">
            {visible.length ? (
              visible.map((clip, index) => {
                const match = imageMatch(clip, words);
                return (
                  <div
                    className={`demo-row ${clip === selected ? "sel" : ""}`}
                    key={clip.id}
                  >
                    <button
                      className="clip-copy"
                      onClick={() => copy(clip)}
                      aria-label={`Copy ${clip.text}`}
                    >
                      <Thumbnail clip={clip} copied={copiedID === clip.id} />
                      <span className="clip-text">
                        <span className={clip.text.includes("()") ? "nm clip" : "nm"}>
                          {highlight(clip.text, words)}
                        </span>
                        {match ? (
                          <small className="sb ocr-match">
                            Text in image: {highlight(match, words)}
                          </small>
                        ) : (
                          <small className="sb">
                            {clip.source} · {age(clip.minutesAgo)}
                            {clip.board && <> · {clip.board}</>}
                          </small>
                        )}
                      </span>
                    </button>
                    {index < 9 && <kbd className="clip-shortcut">⌘{index + 1}</kbd>}
                    <button
                      className="preview-button"
                      onClick={() => {
                        setSelectedID(clip.id);
                        setPreviewID(clip.id);
                        setNotice(null);
                      }}
                      aria-label={`Preview ${clip.text}`}
                    >
                      <ChevronRight size={12} />
                    </button>
                    <button
                      className={`pin-button ${clip.pinned ? "pinned" : ""}`}
                      aria-label={`${clip.pinned ? "Unpin" : "Pin"} ${clip.text}`}
                      aria-pressed={clip.pinned}
                      onClick={() => pin(clip.id)}
                    >
                      <Pin size={12} />
                    </button>
                  </div>
                );
              })
            ) : (
              <div className="demo-empty">
                {filter === "Pinned" && !query
                  ? "Nothing pinned here yet."
                  : "No matching clips."}
                <small>
                  {filter === "Pinned" && !query
                    ? "Pin a clip from All to keep it here."
                    : "Try another word, or the name of an app."}
                </small>
              </div>
            )}
            {filter === "All" && !query && skipped.length > 0 && (
              <>
                <div className="demo-group">Not saved</div>
                {skipped.map((item) => (
                  <div className="demo-row skipped" key={item.id}>
                    <button
                      className="clip-copy"
                      onClick={() => {
                        setCopiedID(null);
                        setNotice("Not in history · Nothing to copy");
                      }}
                      aria-label={`${item.kind === "key" ? "Secret key" : "Password"} that On Hand didn’t save`}
                    >
                      <span className="ico" aria-hidden="true">
                        {item.kind === "key" ? <KeyRound size={12} /> : <LockKeyhole size={12} />}
                      </span>
                      <span className="clip-text">
                        <span className="nm masked">{item.masked}</span>
                        <small className="sb">
                          {item.detail} · {age(item.minutesAgo)}
                        </small>
                      </span>
                    </button>
                  </div>
                ))}
              </>
            )}
          </div>
        </>
      )}
      <div className="pf">
        <span className="demo-state">
          <i className={paused ? "paused" : ""} aria-hidden="true" />
          {paused ? "Capture paused" : "Capturing · On this Mac only"} ·{" "}
          {visible.length === 1 ? "1 item" : `${visible.length} items`}
        </span>
        <span
          role="status"
          aria-live="polite"
          className="demo-status"
        >
          {notice
            ? notice
            : copyFailed
            ? "This browser blocked copying."
            : copiedID !== null
              ? "Copied · ⌘V to paste"
              : "↑↓ select  ↵ copy"}
        </span>
      </div>
    </div>
  );
}
