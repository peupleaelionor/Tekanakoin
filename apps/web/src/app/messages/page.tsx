"use client";

import { FormEvent, Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Send } from "lucide-react";
import { cn, timeAgo } from "@/lib/utils";
import { ensureListingThread, markRead, readThreads, sendMessage, type Thread } from "@/lib/inbox";
import { readAccount } from "@/lib/local-account";

const prompts = ["C'est toujours disponible ?", "Je peux passer aujourd'hui.", "Quel est le dernier prix ?"];

function Messages() {
  const params = useSearchParams();
  const [threads, setThreads] = useState<Thread[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [named, setNamed] = useState(false);

  useEffect(() => {
    let next = readThreads();
    const listing = params.get("listing");
    if (listing) {
      const thread = ensureListingThread({
        listingId: listing,
        title: params.get("titre") || "Annonce",
        seller: params.get("vendeur") || "Vendeur",
      });
      next = readThreads();
      setSelected(thread.id);
      setThreads(markRead(thread.id));
    } else {
      setThreads(next);
    }
    setNamed(Boolean(readAccount()));
  }, [params]);

  const active = threads.find((thread) => thread.id === selected);

  function open(id: string) {
    setSelected(id);
    setThreads(markRead(id));
  }

  function submit(event?: FormEvent, text = draft) {
    event?.preventDefault();
    const value = text.trim();
    if (!value || !selected) return;
    setThreads(sendMessage(selected, value));
    setDraft("");
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {!named && (
        <p className="mt-4 rounded-xl bg-canvas px-4 py-3 text-sm text-gray-600">
          <Link href="/compte?next=/messages" className="font-semibold text-primary-700">
            Créez un compte
          </Link>{" "}
          pour que vos messages portent votre nom.
        </p>
      )}
      <div className="my-4 flex h-[calc(100vh-9rem)] overflow-hidden rounded-2xl border border-line bg-white">
        <div className={cn("w-full shrink-0 border-r md:w-80", selected ? "hidden md:block" : "block")}>
          <div className="flex h-14 items-center border-b px-4">
            <h1 className="text-lg font-semibold text-gray-900">Messages</h1>
          </div>
          {threads.map((thread) => (
            <button
              key={thread.id}
              type="button"
              onClick={() => open(thread.id)}
              className={cn("flex w-full gap-3 border-b px-4 py-4 text-left hover:bg-gray-50", selected === thread.id && "bg-primary-50")}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
                {thread.name.charAt(0)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold text-gray-900">{thread.name}</span>
                  <span className="text-xs text-gray-400">{timeAgo(thread.messages.at(-1)?.at || "")}</span>
                </span>
                <span className="mt-0.5 block truncate text-xs text-gray-500">{thread.listingTitle}</span>
                <span className="mt-1 block truncate text-sm text-gray-600">{thread.messages.at(-1)?.text}</span>
              </span>
              {thread.unread > 0 && (
                <span className="self-center rounded-full bg-primary-600 px-1.5 text-[10px] font-bold text-white">{thread.unread}</span>
              )}
            </button>
          ))}
        </div>

        <div className={cn("min-w-0 flex-1 flex-col", selected ? "flex" : "hidden md:flex")}>
          {active ? (
            <>
              <div className="flex h-14 items-center gap-3 border-b px-4">
                <button type="button" onClick={() => setSelected(null)} className="md:hidden" aria-label="Retour">
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">{active.name}</p>
                  <p className="truncate text-xs text-gray-500">
                    {active.listingId ? (
                      <Link href={`/listing/${active.listingId}`} className="hover:underline">{active.listingTitle}</Link>
                    ) : (
                      active.listingTitle
                    )}
                  </p>
                </div>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {active.messages.map((message) => (
                  <div key={message.id} className={cn("flex", message.from === "me" ? "justify-end" : "justify-start")}>
                    <div className={cn("max-w-[80%] rounded-2xl px-4 py-2.5", message.from === "me" ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-900")}>
                      <p className="text-sm">{message.text}</p>
                      <p className={cn("mt-1 text-[10px]", message.from === "me" ? "text-primary-100" : "text-gray-400")}>{timeAgo(message.at)}</p>
                    </div>
                  </div>
                ))}
              </div>
              {active.id !== "equipe" && (
                <div className="flex gap-2 overflow-x-auto px-4 pb-2">
                  {prompts.map((prompt) => (
                    <button key={prompt} type="button" onClick={() => submit(undefined, prompt)} className="shrink-0 rounded-full border border-line px-3 py-1 text-xs text-gray-700">
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
              <form onSubmit={submit} className="flex gap-2 border-t p-3">
                <input
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Écrire un message"
                  className="h-11 min-w-0 flex-1 rounded-xl border border-line px-3 text-sm outline-none focus:border-primary-600"
                />
                <button type="submit" aria-label="Envoyer" className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-600 text-white">
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center px-6 text-center text-sm text-gray-500">
              Choisissez une discussion, ou contactez un vendeur depuis son annonce.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MessagesPage() {
  return (
    <Suspense>
      <Messages />
    </Suspense>
  );
}
