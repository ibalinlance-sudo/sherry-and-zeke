// Soft background for a light section: the couple's watercolour paper, a fine amber frame and autumn leaf sprigs
// in the corners (public/decoration). There is no hanging garland in this set, so a "top" spot shows nothing.
// Purely decorative: sits behind the content and ignores clicks.
type Spot = "tl" | "tr" | "bl" | "br" | "ml" | "mr" | "top";

const SRC: Partial<Record<Spot, string>> = {
  tl: "/decoration/top-left.webp",
  tr: "/decoration/top-right.webp",
  bl: "/decoration/bottom-left.webp",
  br: "/decoration/bottom-right.webp",
  ml: "/decoration/deco-bottom-left.webp",
  mr: "/decoration/top-right.webp",
};

export default function SectionDeco({ spots, frame = true }: { spots: Spot[]; frame?: boolean }) {
  return (
    <div className="sdeco" aria-hidden>
      <span className="sdeco-wash" />
      {frame && <span className="sdeco-frame" />}
      {spots.filter((s) => SRC[s]).map((s) => <img key={s} className={`sdeco-flower sdeco-${s}`} src={SRC[s]} alt="" loading="lazy" decoding="async" />)}
    </div>
  );
}
