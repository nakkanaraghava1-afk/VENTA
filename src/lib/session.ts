const KEY = 'vanta_session_id';

export function getSessionId(): string {
  let id = localStorage.getItem(KEY);
  if (!id) {
    id =
      'sess_' +
      Math.random().toString(36).slice(2, 10) +
      Date.now().toString(36);
    localStorage.setItem(KEY, id);
  }
  return id;
}
