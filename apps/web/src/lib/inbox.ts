export type ChatMessage = {
  id: string;
  from: "me" | "them";
  text: string;
  at: string;
};

export type Thread = {
  id: string;
  name: string;
  listingId?: string;
  listingTitle: string;
  messages: ChatMessage[];
  unread: number;
};

const KEY = "tekanakoin.inbox";

function welcome(): Thread {
  return {
    id: "equipe",
    name: "Tekanakoin",
    listingTitle: "La messagerie est ouverte",
    unread: 1,
    messages: [
      {
        id: "welcome",
        from: "them",
        text: "Bienvenue. Depuis une annonce, « Contacter » ouvre une discussion ici. Vos messages restent sur cet appareil en attendant le serveur. L'équipe ne vous demandera jamais un code PIN.",
        at: new Date().toISOString(),
      },
    ],
  };
}

export function readThreads(): Thread[] {
  if (typeof window === "undefined") return [welcome()];
  try {
    const raw = localStorage.getItem(KEY);
    const saved = raw ? (JSON.parse(raw) as Thread[]) : [];
    if (!saved.some((thread) => thread.id === "equipe")) {
      return [welcome(), ...saved];
    }
    return saved;
  } catch {
    return [welcome()];
  }
}

function write(threads: Thread[]) {
  localStorage.setItem(KEY, JSON.stringify(threads));
}

export function ensureListingThread(input: {
  listingId: string;
  title: string;
  seller: string;
}): Thread {
  const threads = readThreads();
  const existing = threads.find((thread) => thread.listingId === input.listingId);
  if (existing) return existing;
  const created: Thread = {
    id: `listing-${input.listingId}`,
    name: input.seller,
    listingId: input.listingId,
    listingTitle: input.title,
    unread: 0,
    messages: [
      {
        id: `open-${input.listingId}`,
        from: "them",
        text: "Écrivez votre premier message. Le vendeur le verra dans sa boîte Tekanakoin. Proposez un lieu public et un horaire, et payez seulement après avoir vu le bien.",
        at: new Date().toISOString(),
      },
    ],
  };
  write([created, ...threads]);
  return created;
}

export function sendMessage(threadId: string, text: string): Thread[] {
  const threads = readThreads().map((thread) => {
    if (thread.id !== threadId) return thread;
    return {
      ...thread,
      unread: 0,
      messages: [
        ...thread.messages,
        {
          id: `m-${Date.now()}`,
          from: "me" as const,
          text,
          at: new Date().toISOString(),
        },
      ],
    };
  });
  write(threads);
  return threads;
}

export function markRead(threadId: string): Thread[] {
  const threads = readThreads().map((thread) =>
    thread.id === threadId ? { ...thread, unread: 0 } : thread
  );
  write(threads);
  return threads;
}

export function unreadCount(): number {
  return readThreads().reduce((sum, thread) => sum + thread.unread, 0);
}
