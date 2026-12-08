import { formatNumber } from "@/lib/format";
import type { Property } from "@/types";
import styles from "./Properties.module.css";

const competitorDots = [[28, 41], [39, 37], [44, 53], [29, 57], [37, 68], [46, 68], [71, 58], [77, 59], [82, 56]];

type Props = {
  items: Property[];
  selectedId: string;
  onSelect: (id: string) => void;
  showCompetitors: boolean;
};

/** خريطة توضيحية، تُستبدل بخريطة حية عند الربط. الإحداثيات من اليسار. */
export function PropertyMap({ items, selectedId, onSelect, showCompetitors }: Props) {
  return (
    <div className={styles.map} dir="ltr">
      <div className={styles.roadH} />
      <div className={styles.roadV} />
      <div className={styles.zone} style={{ left: "23%", top: "36%", width: "26%", height: "38%" }}><span>حي الراجحي</span></div>
      <div className={styles.zone} style={{ left: "61%", top: "24%", width: "25%", height: "38%" }}><span>حي العليا</span></div>
      {showCompetitors && competitorDots.map(([x, y]) => (
        <i key={`${x}-${y}`} className={styles.competitor} style={{ left: `${x}%`, top: `${y}%` }} />
      ))}
      {items.map((p) => (
        <button
          key={p.id}
          type="button"
          className={styles.pin}
          aria-pressed={p.id === selectedId}
          style={{ left: `${p.pin.x}%`, top: `${p.pin.y}%` }}
          onClick={() => onSelect(p.id)}
        >
          {formatNumber(p.annualRent)}
        </button>
      ))}
      <p className={styles.mapNote} dir="rtl">● مقهى منافس · ┄ حدود الحي · خريطة توضيحية</p>
    </div>
  );
}
