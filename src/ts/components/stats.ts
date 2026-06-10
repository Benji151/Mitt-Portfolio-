import type { StatsItem } from "../types/interface";
import { appendChildren, createElement } from "../utils/dom";

export const buildStats = (stats: StatsItem[]) => {
  const section = document.getElementById("stats") as HTMLElement;
  if (!section) return;

  const inner = createElement("div", "stats-inner");

  for (const stat of stats) {
    const card = createElement("div", "stat-card");
    const number = createElement("div", "stat-number", stat.num);
    const label = createElement("div", "stat-label", stat.label);
    appendChildren(card, [number, label]);
    inner.appendChild(card);
  }

  section.appendChild(inner);
};
