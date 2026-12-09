// "Order of the Day": a simple, compact program list, straight on the page (no card). One row per moment: the time, a small icon on a thin line, and the
// moment (with its place or note, if any). The same single column on phones and computers; the list fades in with the page.
import { timelineIcon } from "@/lib/timeline";
import { IconPin } from "./Icons";

type Item = { time: string; label: string; place?: string; note?: string; icon?: string };

export default function Timeline({ items }: { items: Item[] }) {
  return (
    <ol className="tl3 reveal">
      {items.map((s, i) => {
        const icon = timelineIcon(s);
        return (
          <li key={s.label + i} className="tl3-item">
            <span className="tl3-time">{s.time}</span>
            <span className="tl3-mark" aria-hidden>
              {icon ? <span className="tl3-icon" style={{ WebkitMaskImage: `url("${icon}")`, maskImage: `url("${icon}")` }} /> : <span className="tl3-dot" />}
            </span>
            <span className="tl3-what">
              <span className="tl3-label">{s.label}</span>
              {s.place && <span className="tl3-place"><IconPin aria-hidden />{s.place}</span>}
              {s.note && <span className="tl3-note">{s.note}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
