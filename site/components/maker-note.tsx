import Image from "next/image";

export default function MakerNote() {
  return (
    <section className="bx-section founder" id="why" aria-labelledby="founder-title">
      <div className="bx-wrap founder-letter">
        <header>
          <span className="bx-eyebrow">A note from the founder</span>
          <h2 id="founder-title">The one I needed was <em>three copies ago.</em></h2>
        </header>
        <div className="founder-byline">
          <Image src="/founder/corey-haines.jpg" alt="" width={640} height={800} unoptimized />
          <div>
            <strong>Corey Haines</strong>
            Founder, On Hand
          </div>
        </div>
        <div className="founder-copy">
          <p>
            Say I copy a screenshot of a headline I love. Then a link, a quote,
            and an email address. How do I get the headline back?
          </p>
          <p className="founder-thesis"><em>I wanted a clipboard that could find that headline and forget my password.</em></p>
          <p><strong>Make screenshots searchable.</strong> A few words from the headline should be enough.</p>
          <p><strong>Keep it on my Mac.</strong> That’s where On Hand reads the text and searches my history.</p>
          <p><strong>Skip the sensitive stuff.</strong> On Hand ignores copies marked as concealed and excludes several password managers by default.</p>
          <p><strong>Give me the last word.</strong> I can exclude an app or forget a clip.</p>
          <p>I hope On Hand saves you a few trips back to that tab, too.</p>
          <Image className="founder-signature" src="/founder/corey-signature.png" alt="" width={640} height={231} unoptimized />
        </div>
      </div>
    </section>
  );
}
