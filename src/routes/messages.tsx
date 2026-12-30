import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/market/shell";
import { PromptChips } from "@/components/market/prompts";
import { LISTINGS } from "@/lib/market/data";
import { ago } from "@/lib/market/format";
import { useI18n, type Lang } from "@/lib/market/i18n";
import { draftWarning, messagePrompts } from "@/lib/market/prompts";
import { sendMessage, useMarket } from "@/lib/market/store";
import type { Listing } from "@/lib/market/types";

function str(v: unknown) {
  return typeof v === "string" ? v : "";
}

const inbox = { t: "", d: "" };
const WEEK = 7 * 86400000;

export const Route = createFileRoute("/messages")({
  validateSearch: (search: Record<string, unknown>) => ({
    t: str(search.t),
    d: str(search.d).slice(0, 600),
  }),
  component: MessagesPage,
});

function MessagesPage() {
  const { t, d } = Route.useSearch();
  const threads = useMarket((s) => s.threads);
  const mine = useMarket((s) => s.mine);
  const { tr, lang } = useI18n();
  const all = [...mine, ...LISTINGS];
  const active = threads.find((th) => th.id === t) ?? null;
  const [text, setText] = useState(d);
  const [bound, setBound] = useState(`${t}\n${d}`);
  const [scope, setScope] = useState<"all" | "week">("all");
  if (bound !== `${t}\n${d}`) {
    setBound(`${t}\n${d}`);
    setText(d);
  }
  const shown = threads.filter((th) => {
    if (scope === "all") return true;
    const last = th.messages[th.messages.length - 1];
    return last ? Date.now() - last.at < WEEK : false;
  });

  return (
    <AppShell>
      {active ? (
        <ThreadView
          listing={all.find((l) => l.id === active.listingId) ?? null}
          messages={active.messages}
          text={text}
          setText={setText}
          lang={lang}
        />
      ) : (
        <>
          <h1 className="mt-4 text-center text-xl font-semibold">{tr("msgTitle")}</h1>
          {threads.length === 0 ? (
            <div className="mt-16 text-center">
              <p className="text-lg font-semibold">{tr("msgEmpty")}</p>
              <p className="mx-auto mt-2 max-w-xs text-sm text-muted">{tr("msgEmptyHint")}</p>
              <Link
                to="/"
                className="mt-6 inline-flex h-12 items-center rounded-full bg-price px-6 font-semibold text-on-primary"
              >
                {tr("seeAds")}
              </Link>
            </div>
          ) : (
            <>
              <div className="mt-4 flex gap-2">
                {(
                  [
                    ["all", "msgAll"],
                    ["week", "msgWeek"],
                  ] as const
                ).map(([id, key]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setScope(id)}
                    className={`h-10 rounded-full px-4 text-sm font-semibold ring-1 ${
                      scope === id ? "bg-soft text-primary ring-primary" : "bg-paper text-ink ring-line"
                    }`}
                  >
                    {tr(key)}
                  </button>
                ))}
              </div>
              {shown.length === 0 ? (
                <p className="mt-6 text-sm text-muted">{tr("msgPick")}</p>
              ) : (
                <ul className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
                  {shown.map((th) => {
                    const listing = all.find((l) => l.id === th.listingId);
                    const last = th.messages[th.messages.length - 1];
                    return (
                      <li key={th.id}>
                        <Link to="/messages" search={{ t: th.id, d: "" }} className="flex items-center gap-3 px-3 py-3">
                          {listing?.photos[0] ? (
                            <img src={listing.photos[0]} alt="" className="size-14 shrink-0 rounded-xl object-cover" />
                          ) : (
                            <span className="size-14 shrink-0 rounded-xl bg-mist" />
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-semibold">{listing?.title ?? tr("msgRemoved")}</span>
                            <span className="mt-0.5 block truncate text-sm text-muted">
                              {last?.text ?? tr("msgEmpty")}
                            </span>
                            <span className="mt-0.5 block truncate text-xs text-muted" suppressHydrationWarning>
                              {listing ? listing.seller.name : ""}
                              {last ? ` · ${ago(last.at)}` : ""}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </>
          )}
        </>
      )}
    </AppShell>
  );
}

function ThreadView({
  listing,
  messages,
  text,
  setText,
  lang,
}: {
  listing: Listing | null;
  messages: { id: string; text: string; at: number }[];
  text: string;
  setText: (v: string) => void;
  lang: Lang;
}) {
  const { tr } = useI18n();
  const prompts = listing ? messagePrompts(listing, lang) : [];
  const warn = draftWarning(text, lang);
  const locale = lang === "en" ? "en" : "fr";
  return (
    <div>
      <Link to="/messages" search={inbox} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
        <ChevronLeft size={18} />
        {tr("msgBack")}
      </Link>
      {listing ? (
        <Link
          to="/annonce/$id"
          params={{ id: listing.id }}
          className="mt-3 flex items-center gap-3 rounded-2xl border border-line bg-paper p-3"
        >
          {listing.photos[0] ? (
            <img src={listing.photos[0]} alt="" className="size-14 rounded-xl object-cover" />
          ) : (
            <span className="size-14 rounded-xl bg-mist" />
          )}
          <span className="min-w-0">
            <span className="block truncate font-semibold">{listing.title}</span>
            <span className="block truncate text-sm text-muted">{listing.area}</span>
          </span>
        </Link>
      ) : (
        <p className="mt-3 font-semibold">{tr("msgRemoved")}</p>
      )}
      {listing ? (
        <div className="mt-3 rounded-2xl border border-line bg-paper p-4">
          <p className="font-semibold">{tr("msgAbout")}</p>
          <p className="mt-2 flex items-center gap-2 text-sm">
            <MapPin size={16} className="text-primary" />
            {listing.area}
            {listing.area === listing.province ? "" : `, ${listing.province}`}
          </p>
          <p className="mt-1 text-sm text-muted">
            {listing.seller.name} · {listing.seller.kind === "professionnel" ? tr("pro") : tr("individual")}
          </p>
        </div>
      ) : null}
      <ul className="mt-4 space-y-3">
        {messages.map((m, i) => {
          const prev = messages[i - 1];
          const day = new Date(m.at).toDateString();
          const showDay = !prev || new Date(prev.at).toDateString() !== day;
          return (
            <li key={m.id}>
              {showDay ? (
                <p className="mb-2 text-center text-xs text-muted" suppressHydrationWarning>
                  {new Date(m.at).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })}
                </p>
              ) : null}
              <div className="ml-10 rounded-2xl rounded-br-md bg-price/10 px-3 py-2 text-sm text-ink">{m.text}</div>
              <p className="mt-1 text-right text-xs text-muted" suppressHydrationWarning>
                {ago(m.at)}
              </p>
            </li>
          );
        })}
      </ul>
      {prompts.length > 0 ? (
        <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
          <PromptChips prompts={prompts} current={text} onPick={setText} />
        </div>
      ) : null}
      <form
        className="sticky bottom-[4.75rem] z-20 mt-3 flex items-center gap-2 rounded-full border border-line bg-paper p-1"
        onSubmit={(e) => {
          e.preventDefault();
          if (!listing || !text.trim() || warn) return;
          sendMessage(listing.id, text);
          setText("");
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={tr("msgWrite")}
          aria-label={tr("msgWrite")}
          className="h-11 min-w-0 flex-1 bg-transparent px-3 outline-none"
        />
        <button
          type="submit"
          disabled={!text.trim() || !listing || Boolean(warn)}
          aria-label={tr("msgSend")}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-price text-on-primary disabled:opacity-40"
        >
          <Send size={18} />
        </button>
      </form>
      {warn ? <p className="mt-2 text-sm font-semibold text-price">{warn}</p> : null}
    </div>
  );
}
