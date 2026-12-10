import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/market/shell";
import { PromptChips } from "@/components/market/prompts";
import { LISTINGS, isExampleListing } from "@/lib/market/data";
import { ago } from "@/lib/market/format";
import { draftWarning, messagePrompts } from "@/lib/market/prompts";
import { sendMessage, useMarket } from "@/lib/market/store";
import type { Listing } from "@/lib/market/types";

function str(v: unknown) {
  return typeof v === "string" ? v : "";
}

const inbox = { t: "", d: "" };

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
  const all = [...mine, ...LISTINGS];
  const active = threads.find((th) => th.id === t) ?? null;
  const [text, setText] = useState(d);
  const [bound, setBound] = useState(`${t}\n${d}`);
  if (bound !== `${t}\n${d}`) {
    setBound(`${t}\n${d}`);
    setText(d);
  }

  return (
    <AppShell>
      <h1 className="mt-4 text-2xl font-semibold">Messages</h1>
      {threads.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-line bg-paper p-6">
          <p className="font-semibold">Aucune discussion.</p>
          <p className="mt-1 text-sm text-muted">
            Ouvrez une annonce, choisissez une phrase, puis envoyez. Sur une annonce exemple, personne ne
            répond : le texte reste ici pour vous entraîner.
          </p>
          <Link to="/" className="mt-4 inline-flex h-11 items-center font-semibold text-primary">
            Voir les annonces
          </Link>
        </div>
      ) : (
        <div className="mt-4 grid items-start gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
          <ul className={`${active ? "hidden lg:block" : ""} divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper`}>
            {threads.map((th) => {
              const listing = all.find((l) => l.id === th.listingId);
              const last = th.messages[th.messages.length - 1];
              const on = th.id === active?.id;
              return (
                <li key={th.id}>
                  <Link
                    to="/messages"
                    search={{ t: th.id, d: "" }}
                    className={`flex gap-3 p-3 ${on ? "bg-soft" : ""}`}
                  >
                    {listing?.photos[0] ? (
                      <img src={listing.photos[0]} alt="" className="size-14 rounded-lg object-cover" />
                    ) : (
                      <span className="size-14 rounded-lg bg-mist" />
                    )}
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{listing?.title ?? "Annonce"}</span>
                      <span className="line-clamp-2 text-sm text-muted">{last?.text ?? "Aucun message envoyé"}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className={active ? "" : "hidden lg:block"}>
            {active ? (
              <ThreadView
                listing={all.find((l) => l.id === active.listingId) ?? null}
                messages={active.messages}
                text={text}
                setText={setText}
              />
            ) : (
              <p className="rounded-2xl border border-line bg-paper p-6 text-sm text-muted">
                Choisissez une discussion.
              </p>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
}

function ThreadView({
  listing,
  messages,
  text,
  setText,
}: {
  listing: Listing | null;
  messages: { id: string; text: string; at: number }[];
  text: string;
  setText: (v: string) => void;
}) {
  const example = listing ? isExampleListing(listing.id) : false;
  const prompts = listing ? messagePrompts(listing) : [];
  const warn = draftWarning(text);
  return (
    <div>
      <Link to="/messages" search={inbox} className="text-sm font-semibold text-primary lg:hidden">
        Toutes les discussions
      </Link>
      {listing ? (
        <Link to="/annonce/$id" params={{ id: listing.id }} className="mt-2 block font-semibold text-primary">
          {listing.title}
        </Link>
      ) : (
        <p className="mt-2 font-semibold">Annonce retirée</p>
      )}
      <p className="mt-2 text-sm text-muted">
        {example
          ? "Annonce exemple. Le numéro sur la fiche est d’habillage : personne ne répond. Votre texte reste sur cet appareil."
          : "Ce fil reste sur cet appareil. Pour joindre le vendeur tout de suite, WhatsApp s’ouvre depuis l’annonce si le numéro est le sien."}
      </p>
      <ul className="mt-3 space-y-2">
        {messages.length === 0 ? (
          <li className="text-sm text-muted">Aucune phrase envoyée. Choisissez-en une, corrigez-la, puis envoyez.</li>
        ) : null}
        {messages.map((m) => (
          <li key={m.id} className="ml-8 rounded-2xl rounded-br-md bg-primary px-3 py-2 text-sm text-on-primary">
            <span className="mb-0.5 block text-xs font-semibold text-on-primary/80">Vous</span>
            {m.text}
            <span className="mt-1 block text-xs text-on-primary/70" suppressHydrationWarning>
              {ago(m.at)}
            </span>
          </li>
        ))}
      </ul>
      {prompts.length > 0 ? (
        <div className="mt-4">
          <p className="mb-2 text-sm font-semibold">Propositions</p>
          <p className="mb-2 text-sm text-muted">Touchez une phrase, corrigez-la, puis envoyez. Rien ne part tout seul.</p>
          <PromptChips prompts={prompts} current={text} onPick={setText} />
        </div>
      ) : null}
      <form
        className="mt-4 flex gap-2"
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
          placeholder="Écrire sans code secret"
          aria-label="Votre message"
          className="h-12 min-w-0 flex-1 rounded-xl border border-line bg-paper px-3"
        />
        <button
          type="submit"
          disabled={!text.trim() || !listing || Boolean(warn)}
          className="h-12 rounded-xl bg-primary px-4 font-semibold text-on-primary disabled:opacity-50"
        >
          Envoyer
        </button>
      </form>
      {warn ? <p className="mt-2 text-sm font-semibold text-price">{warn}</p> : null}
      <p className="mt-2 text-xs text-muted">Pas de code PIN. Pas d’acompte avant d’avoir vu le bien.</p>
    </div>
  );
}
