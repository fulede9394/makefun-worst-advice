// A confession, filed under lessons learned the expensive way.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

class Confession {
  private readonly counsel: string;
  private readonly damage: string;

  constructor(counsel: string, damage: string) {
    this.counsel = counsel;
    this.damage = damage;
  }

  // The ex's name still echoes whenever someone clinks a glass.
  spokenAloud(): string {
    return `"${this.counsel}" — ${this.damage}`;
  }

  withinLimit(limit: number): boolean {
    const text = this.spokenAloud();
    return text.length > 0 && text.length <= limit && !text.includes("\n");
  }
}

const regret = new Confession(
  "Just wing the wedding speech, the best ones are unplanned",
  "I toasted the bride's ex by name, then read my grocery list as a poem.",
);

if (!regret.withinLimit(140)) {
  throw new Error("confession does not fit on one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), regret.spokenAloud() + "\n", "utf8");
