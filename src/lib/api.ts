// src/lib/api.ts
let _token: string | null = null;

const TOKEN_KEY = "auth_token";

/** احفظ التوكن محليًا (للصفحات اللي تعتمد عليه) */
export function setToken(token: string | null) {
  _token = token;
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {}
}

/** رجّع التوكن (إن وُجد) */
export function getToken(): string | null {
  if (_token) return _token;
  try {
    _token = localStorage.getItem(TOKEN_KEY);
  } catch {}
  return _token;
}

/**
 * نداء API موحّد:
 * - يرسل الكوكيز (لأن الدخول عندنا بالكوكي)
 * - ولو فيه توكن (مشروعك القديم)، يضيف Authorization Bearer
 */
export async function api<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(opts.headers as Record<string, string> || {}),
  };
  if (token && !headers["Authorization"]) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`/api${path}`, {
    credentials: "include",
    ...opts,
    headers,
  } as RequestInit);

  if (!res.ok) {
    // حاول ترجيع رسالة الخطأ المفيدة إن وجدت
    let msg = `API error: ${res.status}`;
    try {
      const j = await res.json();
      if (j?.message) msg = j.message;
    } catch {}
    throw new Error(msg);
  }

  // إذا كان الرد بدون جسم (204)، رجّع أي شيء مناسب
  const text = await res.text();
  return (text ? JSON.parse(text) : ({} as T));
}
