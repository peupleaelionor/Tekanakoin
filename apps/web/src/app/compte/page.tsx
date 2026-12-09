"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Account, clearAccount, readAccount, saveAccount } from "@/lib/local-account";
import { Suspense } from "react";

function AccountForm() {
  const router = useRouter();
  const next = useSearchParams().get("next") || "/";
  const [account, setAccount] = useState<Account | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Kinshasa");
  const [kind, setKind] = useState<Account["kind"]>("individual");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const current = readAccount();
    setAccount(current);
    setReady(true);
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    const created: Account = {
      name: name.trim(),
      email: email.trim(),
      city,
      kind,
      createdAt: new Date().toISOString(),
    };
    saveAccount(created);
    setAccount(created);
    router.push(next);
  }

  if (!ready) return null;

  if (account) {
    return (
      <div className="mx-auto max-w-lg px-4 py-10">
        <p className="text-sm font-medium text-primary-700">Compte</p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900">{account.name}</h1>
        <p className="mt-2 text-sm text-gray-600">
          {account.kind === "pro" ? "Professionnel" : "Particulier"} · {account.city}
        </p>
        <p className="mt-1 text-sm text-gray-500">{account.email}</p>
        <p className="mt-4 text-sm leading-relaxed text-gray-600">
          Le compte est enregistré sur cet appareil. Il sert à signer vos messages. La connexion par téléphone arrivera avec le serveur.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/sell" className="inline-flex h-11 items-center rounded-xl bg-primary-600 px-4 text-sm font-semibold text-white">
            Déposer une annonce
          </Link>
          <Link href="/messages" className="inline-flex h-11 items-center rounded-xl border border-line px-4 text-sm font-semibold text-gray-800">
            Ouvrir les messages
          </Link>
          <button
            type="button"
            onClick={() => {
              clearAccount();
              setAccount(null);
            }}
            className="inline-flex h-11 items-center text-sm text-gray-500"
          >
            Sortir
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <p className="text-sm font-medium text-primary-700">Compte</p>
      <h1 className="mt-1 text-2xl font-semibold text-gray-900">Créer un compte</h1>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        Un nom, une ville, et vous pouvez écrire aux vendeurs. Aucun mot de passe n'est stocké : ce compte reste sur votre téléphone pour l'instant.
      </p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-gray-800">
          Nom affiché
          <input required value={name} onChange={(event) => setName(event.target.value)} className="mt-1 h-12 w-full rounded-xl border border-line px-3" />
        </label>
        <label className="block text-sm font-medium text-gray-800">
          Adresse mail
          <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 h-12 w-full rounded-xl border border-line px-3" />
        </label>
        <label className="block text-sm font-medium text-gray-800">
          Ville
          <input required value={city} onChange={(event) => setCity(event.target.value)} className="mt-1 h-12 w-full rounded-xl border border-line px-3" />
        </label>
        <div className="grid grid-cols-2 gap-2">
          {(["individual", "pro"] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setKind(value)}
              className={`h-11 rounded-xl border text-sm font-semibold ${kind === value ? "border-primary-600 bg-primary-50 text-primary-800" : "border-line text-gray-700"}`}
            >
              {value === "pro" ? "Professionnel" : "Particulier"}
            </button>
          ))}
        </div>
        <button type="submit" className="h-12 w-full rounded-xl bg-primary-600 text-sm font-semibold text-white">
          Continuer
        </button>
      </form>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense>
      <AccountForm />
    </Suspense>
  );
}
