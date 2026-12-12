"use client";
import {
  AlignLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  CirclePause,
  CirclePlay,
  Copy,
  Mountain,
  Image as ImageIcon,
  KeyRound,
  Link,
  LockKeyhole,
  Pin,
  Search,
  X,
} from "lucide-react";
import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";
import { type Clip, demoBoards as boards, demoClips, demoSkipped as skipped } from "@/lib/demo-clips";
import { copyText } from "@/components/copy-block";

const filters = ["All", "Pinned", "Links", "Images"];
const example = "design retainer";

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

// Prefer a complete match when the same word appears on several lines.
function imageMatch(clip: Clip, words: string[]) {
  if (!clip.ocr || !words.length) return null;
  const lines = clip.ocr.split("\n");
  return (
    (lines.find((line) => words.every((word) => line.toLocaleLowerCase().includes(word))) ??
      lines.find((line) => words.some((word) => line.toLocaleLowerCase().includes(word))))?.trim() ?? null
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
    return <span className="ico" aria-hidden="true"><ImageIcon size={13} /></span>;
  }
  return (
    <span className="ico" aria-hidden="true">
      {clip.kind === "link" ? <Link size={12} /> : <AlignLeft size={12} />}
    </span>
  );
}

export default function ClipboardDemo() {
  const [clips, setClips] = useState(demoClips);
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [query, setQuery] = useState(example);
  const [filter, setFilter] = useState("All");
  const [board, setBoard] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [selectedID, setSelectedID] = useState<number | null>(null);
  const [previewID, setPreviewID] = useState<number | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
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
  const matchLine = visible.length === 1 && imageMatch(selected, words);
  const suggestion = query === example ? "OrderList" : example;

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

  async function copy(clip: Clip, text = imageMatch(clip, words) ?? clip.text) {
    setSelectedID(clip.id);
    setNotice(null);
    const success = await copyText(text);
    setCopied(success ? text : null);
    setCopyFailed(!success);
  }

  function changeSearch(value: string) {
    setQuery(value);
    setSelectedID(null);
    setNotice(null);
    setCopied(null);
    setCopyFailed(false);
  }

  function chooseFilter(item: string) {
    setFilter(item);
    setBoard(null);
    changeSearch("");
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") changeSearch("");
    if (!visible.length) return;
    const index = selected ? visible.indexOf(selected) : -1;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const next = Math.min(visible.length - 1, Math.max(0, index + step));
      setSelectedID(visible[next].id);
      list.current?.children[next]?.scrollIntoView({ block: "nearest", behavior: "instant" });
    } else if (event.key === "Enter" && selected) {
      copy(selected);
    }
  }

  return (
    <div
      className="pop light demo-pop"
      role="group"
      aria-label="Interactive On Hand preview"
    >
      <div className="fas">
        <div className="fh">
          {preview ? (
            <span className="demo-title">
              <button
                className="tbi"
                autoFocus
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
              Sample clips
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
          </span>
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
                <small>Text in image</small>
                <p>{highlight(preview.ocr ?? preview.text, words)}</p>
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
            <button className="b pri wide" onClick={() => copy(preview, preview.ocr ?? preview.text)}>
              {copied === (preview.ocr ?? preview.text) ? "Copied" : "Copy text"}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="field demo-search">
            <Search size={13} aria-hidden="true" />
            <input
              ref={search}
              value={query}
              onChange={(event) => changeSearch(event.target.value)}
              onFocus={(event) => event.target.select()}
              onKeyDown={handleKey}
              placeholder="Search clipboard history"
              aria-label="Search demo clips"
            />
            {query && (
              <button
                onClick={() => { changeSearch(""); search.current?.focus(); }}
                aria-label="Clear demo search"
              >
                <X size={12} />
              </button>
            )}
          </div>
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
          <div className="demo-list" ref={list} key={`${filter}-${query}-${board}`}>
            {matchLine ? (
              <div className="demo-result">
                <div className="demo-kind">
                  <ImageIcon size={15} /> {selected.source} · {age(selected.minutesAgo)}
                  <button className="pin-button" aria-pressed={selected.pinned} onClick={() => pin(selected.id)}>
                    <Pin size={14} /> {selected.pinned ? "Unpin" : "Pin"}
                  </button>
                </div>
                <div className={`demo-shot ${selected.invoice ? "invoice" : ""}`}>
                  {selected.ocr?.split("\n").map((line, index) => (
                    <div key={index}>
                      {selected.invoice && index === 0 && <Mountain size={24} aria-hidden />}
                      {highlight(line, words)}
                    </div>
                  ))}
                </div>
                <div className="slip">
                  <span className="sclip" />
                  <small>Text in image</small>
                  <code>{matchLine}</code>
                  <button className="b pri" onClick={() => copy(selected)}>
                    {copied === matchLine ? <><Check size={15} /> Copied</> : <><Copy size={15} /> Copy line</>}
                  </button>
                </div>
              </div>
            ) : visible.length ? (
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
                      aria-label={`Copy ${match ?? clip.text}`}
                    >
                      <Thumbnail clip={clip} copied={copied === (match ?? clip.text)} />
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
                        setCopied(null);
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
        {!preview && (
          <button className="demo-example" onClick={() => {
            setFilter("All");
            setBoard(null);
            changeSearch(suggestion);
            search.current?.focus();
          }}>
            Try “{suggestion}”
          </button>
        )}
        <span
          role="status"
          aria-live="polite"
          className="demo-status"
        >
          {notice
            ? notice
            : copyFailed
            ? "Copy blocked. Select text manually."
            : copied !== null
              ? "Copied · ⌘V to paste"
              : preview ? "Clip preview" : matchLine ? "↵ Copy line" : `${visible.length} results · ↑↓ select  ↵ copy`}
        </span>
      </div>
    </div>
  );
}
