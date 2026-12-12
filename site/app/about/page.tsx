import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import { sourceUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About On Hand and Corey Haines",
  description:
    "Why Corey Haines built On Hand, the free clipboard manager for Mac that keeps your history on your Mac, and the other free Mac apps he makes.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About On Hand and Corey Haines", url: "/about", images: "/opengraph-image" },
};

export default function About() {
  return (
    <>
      <SiteNav />
      <main className="document wrap">
        <h1>About On Hand.</h1>
        <p>
          On Hand is a free clipboard manager for Mac. It remembers the text, links, and images you
          copy, so you can search for them later and copy them back, and it keeps everything on your
          Mac.
        </p>
        <h2>Who makes it</h2>
        <p>
          I&apos;m Corey Haines. I run Conversion Factory, a marketing agency for B2B SaaS companies,
          and I write Swipe Files, a newsletter where I break down real-world marketing strategies. I
          also make small Mac apps for problems I keep running into myself, and On Hand is one of
          them. You can read more about me at <a href="https://corey.co/">corey.co</a>, along with{" "}
          <a href="https://corey.co/projects">everything I&apos;ve built</a>.
        </p>
        <p>
          I care a lot about productivity and efficiency, and about making the most of my time. Small
          apps like this one are how I win a little of it back.
        </p>
        <h2>Why I built On Hand</h2>
        <p>
          I copy things all day, from code and links to addresses and screenshots, and I kept losing
          the one I needed a few copies back. The clipboard managers I tried either sent my history
          somewhere or cost a subscription, and some happily saved my passwords. So I built the one I
          wanted: it keeps everything on my Mac, skips passwords and keys, and finds any clip in a
          second. And it&apos;s free. The <a href={sourceUrl}>source is on GitHub</a>.
        </p>
        <h2>The name</h2>
        <p>
          When something&apos;s on hand, it&apos;s close by and ready the moment you need it. That&apos;s
          what On Hand does with everything you copy: it keeps your clips on your Mac, ready to find
          and copy again.
        </p>
        <h2>More free Mac apps</h2>
        <p>On Hand is one of a few small, free Mac apps I make. These go well with it:</p>
        <ul>
          <li>
            <a href="https://exhibitaformac.com/">Exhibit A</a>: mark up a screenshot in a few keystrokes.
          </li>
          <li>
            <a href="https://coatcheckformac.com/">Coat Check</a>: reach the menu bar icons the notch hides.
          </li>
          <li>
            <a href="https://spareformac.com/">Spare</a>: see what&apos;s using your Mac.
          </li>
          <li>
            <a href="https://midnightoil.app/">Midnight Oil</a>: keep your Mac awake.
          </li>
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
