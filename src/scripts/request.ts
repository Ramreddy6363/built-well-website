/** The visit request, kept in this tab only so the next page can repeat it back. */
const KEY = 'visit-request';
export type VisitRequest = Record<string, string>;

export function saveRequest(request: VisitRequest) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(request));
  } catch {
    // Storage can be blocked. The sent page then shows its general wording.
  }
}

export function readRequest(): VisitRequest | null {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
  } catch {
    return null;
  }
}
