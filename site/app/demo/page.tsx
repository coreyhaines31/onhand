import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, Code2, Filter, LockKeyhole, Pin, Search } from "lucide-react";
import ClipboardDemo from "@/components/clipboard-demo";
import CopyBlock from "@/components/copy-block";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import { brewCommand } from "@/lib/install";
import { downloadUrl, sourceUrl } from "@/lib/site";

const title = "Live Demo: Try the On Hand Clipboard Manager in Your Browser";
const description =
  "Search a sample clipboard history, find a screenshot by the words inside it, pin clips, and see how On Hand skips passwords and API keys. No download needed.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/demo" },
  openGraph: {
    title,
    description,
    url: "/demo",
    images: { url: "/og-video.png", width: 1200, height: 630, alt: "On Hand clipboard history panel" },
  },
  twitter: { card: "summary_large_image", title, description, images: "/og-video.png" },
};

export default function DemoPage() {
  return (
    <main>
      <SiteNav>
        <section className="hero bx-hero-grid demo-hero">
          <div className="hero-copy demo-intro">
            <p className="bx-badge">
              <i aria-hidden="true" />
              Live demo with sample data
            </p>
            <h1 className="headline">
              Try On Hand
              <br />
              <span>in your browser.</span>
            </h1>
            <p className="bx-lede">
              Find a charge in a screenshot. Copy the highlighted line into
              an expense report, then clear the search to explore the other clips.
            </p>
            <Link className="hero-note" href="/privacy">
              <LockKeyhole size={16} aria-hidden />
              On Hand reads images and stores history on your Mac.
            </Link>
          </div>
          <div className="hero-copy demo-more">
            <ul className="demo-tips">
              <li>
                <Search size={16} aria-hidden />
                <span>
                  Replace the search with <b>OrderList</b> to find the line of code in an error screenshot.
                </span>
              </li>
              <li>
                <Pin size={16} aria-hidden />
                <span>
                  Pin a clip, then open <b>Pinned</b> to see your boards.
                </span>
              </li>
              <li>
                <Filter size={16} aria-hidden />
                <span>
                  Use <b>Links</b> and <b>Images</b> to show one kind of clip.
                </span>
              </li>
              <li>
                <LockKeyhole size={16} aria-hidden />
                <span>
                  Scroll to <b>Not saved</b> to see a password and an API key On
                  Hand skipped.
                </span>
              </li>
            </ul>
            <div className="bx-cta">
              <a className="bx-btn" href={downloadUrl}>
                <ArrowDown size={18} aria-hidden />
                Download On Hand free
              </a>
              <a className="bx-btn sec" href={sourceUrl}>
                <Code2 size={18} aria-hidden />
                View source code
              </a>
            </div>
            <div className="demo-brew">
              <span className="bx-meta">Or install with Homebrew</span>
              <CopyBlock text={brewCommand} label="Homebrew install command" />
            </div>
            <p className="bx-meta download-note">
              macOS 14+ · Apple silicon and Intel · <Link href="/install">Installation guide</Link>
            </p>
          </div>
          <div className="hero-visual">
            <div className="bx-mount">
              <span className="bx-screw" />
              <span className="bx-screw" />
              <span className="bx-screw" />
              <span className="bx-screw" />
              <ClipboardDemo />
            </div>
            <p className="demo-caption">
              A web demo with sample data. It never reads your clipboard. Copy puts
              the sample text on it, nothing more.
            </p>
          </div>
        </section>
      </SiteNav>
      <section className="bx-section">
        <div className="bx-wrap">
          <div className="lf-head">
            <span className="bx-eyebrow">Demo vs. the Mac app</span>
            <h2>The real thing keeps your copies, on your Mac.</h2>
            <p>
              The demo resets when you reload. On Hand keeps what you copy in a
              local history and opens it from any app.
            </p>
          </div>
          <div className="lf-cards">
            <article className="bx-card">
              <h3>Your history, not ours</h3>
              <p>
                On Hand saves text, links, and images as you copy them. Nothing
                leaves your Mac, and there’s no account.
              </p>
            </article>
            <article className="bx-card">
              <h3>Screenshots you can search</h3>
              <p>
                It reads the words in every image you copy, on your Mac.{" "}
                <Link href="/features/search-text-in-images">How image search works</Link>
              </p>
            </article>
            <article className="bx-card">
              <h3>Secrets never make the list</h3>
              <p>
                In the app, skipped passwords and keys don’t appear in history at
                all. The menu bar icon tells you what it skipped.{" "}
                <Link href="/features/protect-api-keys">How it protects keys</Link>
              </p>
            </article>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
