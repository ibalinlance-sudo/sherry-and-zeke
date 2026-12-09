"use client";
import { useWedding } from "./WeddingProvider";
import Monogram from "./Monogram";
import CoupleName from "./CoupleName";
import SectionDeco from "./SectionDeco";

/** "Welcome to the Season of Us" (invitationTitle): a framed card with the monogram, the Bible verse, the welcome message and the couple's sign-off. */
export default function Invitation() {
  const wedding = useWedding();
  const paragraphs = (wedding.invitation ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return (
    <section id="invitation" className="invite center has-deco">
      <SectionDeco spots={["top", "bl", "br"]} frame={false} />
      <div className="invite-card narrow reveal">
        <span className="invite-mono" aria-hidden><Monogram /></span>
        {wedding.invitationVerse && (
          <blockquote className="invite-verse">
            <p>{wedding.invitationVerse}</p>
            {wedding.invitationVerseRef && <cite>{wedding.invitationVerseRef}</cite>}
          </blockquote>
        )}
        <span className="invite-orn" aria-hidden>
          <svg viewBox="0 0 160 14" fill="none" stroke="currentColor" strokeWidth=".8" strokeLinecap="round">
            <path d="M8 7 H64 M96 7 H152" />
            <path d="M80 2.5 L84.5 7 L80 11.5 L75.5 7 Z" fill="currentColor" fillOpacity=".25" />
            <path d="M73 7 q -5 -5 -10 -2.5 q 4 3.5 10 2.5 Z M87 7 q 5 -5 10 -2.5 q -4 3.5 -10 2.5 Z" fill="currentColor" fillOpacity=".2" />
          </svg>
        </span>
        <p className="eyebrow">{wedding.invitationTitle || "With Grateful Hearts"}</p>
        <div className="invite-text">
          {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        {wedding.invitationSignoff && <p className="invite-sign">{wedding.invitationSignoff}</p>}
        {wedding.invitationNames
          ? <p className="invite-names invite-names-text">{wedding.invitationNames}</p>
          : <p className="invite-names"><CoupleName /></p>}
        <p className="invite-date">{wedding.dateLabel}</p>
      </div>
    </section>
  );
}
