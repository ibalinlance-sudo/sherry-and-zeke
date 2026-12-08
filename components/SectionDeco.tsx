// Soft background for a light section: a CSS watercolour wash in dusty pink and lavender, a fine rose frame,
// pink wisteria in the corners and (optionally) a wisteria garland hanging from the top.
// Purely decorative: sits behind the content and ignores clicks.
type Spot = "tl" | "tr" | "bl" | "br" | "ml" | "mr" | "top";

const SRC: Record<Spot, string> = {
  tl: "/decoration/left-top.webp",
  tr: "/decoration/right-top.webp",
  bl: "/decoration/left-bottom.webp",
  br: "/decoration/right-bottom.webp",
  ml: "/decoration/left-bottom.webp",
  mr: "/decoration/right-top.webp",
  top: "/decoration/top-decoration.webp",
};

export default function SectionDeco({ spots, frame = true }: { spots: Spot[]; frame?: boolean }) {
  return (
    <div className="sdeco" aria-hidden>
      <span className="sdeco-wash" />
      {frame && <span className="sdeco-frame" />}
      {spots.map((s) => <img key={s} className={`sdeco-flower sdeco-${s}`} src={SRC[s]} alt="" loading="lazy" decoding="async" />)}
    </div>
  );
}
