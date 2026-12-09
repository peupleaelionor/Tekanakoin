export type Account = {
  name: string;
  email: string;
  city: string;
  kind: "individual" | "pro";
  createdAt: string;
};

const ACCOUNT = "tekanakoin.account";

export function readAccount(): Account | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ACCOUNT);
    return raw ? (JSON.parse(raw) as Account) : null;
  } catch {
    return null;
  }
}

export function saveAccount(account: Account) {
  localStorage.setItem(ACCOUNT, JSON.stringify(account));
}

export function clearAccount() {
  localStorage.removeItem(ACCOUNT);
}
