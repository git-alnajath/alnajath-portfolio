import type { Experience } from "./experience";

/**
 * Hidden Studio storage — commits the experience JSON straight to the repo
 * through the GitHub Contents API using a fine-grained token supplied by the
 * owner at runtime. No token or secret is ever shipped in the bundle.
 */
export const STUDIO_REPO = {
  owner: "git-alnajath",
  repo: "alnajath-portfolio",
  branch: "main",
  path: "src/data/experience.json",
};

const API = "https://api.github.com";
const TOKEN_KEY = "an_studio_gh_token_v1";

export const NEW_TOKEN_URL =
  "https://github.com/settings/personal-access-tokens/new";

export function getStoredToken(): string {
  try {
    return localStorage.getItem(TOKEN_KEY) ?? "";
  } catch {
    return "";
  }
}

export function storeToken(token: string) {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // Private mode / storage disabled — token stays in memory for this session.
  }
}

export function clearStoredToken() {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore
  }
}

function headers(token: string, extra?: Record<string, string>) {
  return {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28",
    ...extra,
  };
}

function repoBase() {
  return `${API}/repos/${STUDIO_REPO.owner}/${STUDIO_REPO.repo}`;
}

function contentsUrl() {
  return `${repoBase()}/contents/${STUDIO_REPO.path}`;
}

function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

async function readError(res: Response): Promise<string> {
  try {
    const data = await res.json();
    if (data && typeof data.message === "string") return data.message;
  } catch {
    // ignore body parse issues
  }
  return res.statusText || `HTTP ${res.status}`;
}

function friendlyStatus(status: number, message: string): string {
  if (status === 401) return "Token invalid or expired. Create a new fine-grained token.";
  if (status === 403)
    return "Token doesn't have permission. Give it Contents: Read and write on this repository.";
  if (status === 404)
    return "Repository not found or the token can't access it. Check repository access.";
  if (status === 409) return "Conflict while saving. Try again in a moment.";
  return message;
}

export interface VerifyResult {
  ok: boolean;
  message: string;
  login?: string;
}

export async function verifyToken(token: string): Promise<VerifyResult> {
  try {
    const res = await fetch(`${repoBase()}`, {
      headers: headers(token),
    });
    if (!res.ok) {
      const msg = await readError(res);
      return { ok: false, message: friendlyStatus(res.status, msg) };
    }
    let login: string | undefined;
    try {
      const userRes = await fetch(`${API}/user`, { headers: headers(token) });
      if (userRes.ok) {
        const user = await userRes.json();
        if (typeof user.login === "string") login = user.login;
      }
    } catch {
      // login is optional
    }
    return { ok: true, message: "Connected to the repository.", login };
  } catch {
    return { ok: false, message: "Network error — check your connection and try again." };
  }
}

export interface PublishResult {
  ok: boolean;
  message: string;
  commitUrl?: string;
}

export async function publishExperiences(
  token: string,
  experiences: Experience[]
): Promise<PublishResult> {
  try {
    const getRes = await fetch(
      `${contentsUrl()}?ref=${encodeURIComponent(STUDIO_REPO.branch)}&t=${Date.now()}`,
      { headers: headers(token), cache: "no-store" }
    );

    let sha: string | undefined;
    if (getRes.ok) {
      const data = await getRes.json();
      if (typeof data.sha === "string") sha = data.sha;
    } else if (getRes.status !== 404) {
      const msg = await readError(getRes);
      return { ok: false, message: friendlyStatus(getRes.status, msg) };
    }

    const content = `${JSON.stringify(experiences, null, 2)}\n`;
    const body = {
      message: "Update experience via portfolio studio",
      content: toBase64(content),
      branch: STUDIO_REPO.branch,
      ...(sha ? { sha } : {}),
    };

    const putRes = await fetch(contentsUrl(), {
      method: "PUT",
      headers: headers(token, { "Content-Type": "application/json" }),
      body: JSON.stringify(body),
    });

    if (!putRes.ok) {
      const msg = await readError(putRes);
      return { ok: false, message: friendlyStatus(putRes.status, msg) };
    }

    const data = await putRes.json();
    return {
      ok: true,
      message: "Published to GitHub. Changes are live on the public site.",
      commitUrl: data?.commit?.html_url,
    };
  } catch {
    return { ok: false, message: "Network error while publishing. Try again." };
  }
}
