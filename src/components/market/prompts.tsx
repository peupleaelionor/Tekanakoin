import type { DraftPrompt } from "@/lib/market/prompts";

export function PromptChips({
  prompts,
  current,
  onPick,
}: {
  prompts: DraftPrompt[];
  current: string;
  onPick: (text: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {prompts.map((p) => {
        const on = current.trim() === p.text;
        return (
          <button
            key={p.key}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(p.text)}
            className={`min-h-11 rounded-full px-3 py-2 text-left text-sm font-semibold ring-1 ring-line ${on ? "bg-soft text-primary" : "bg-paper text-ink"}`}
          >
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
