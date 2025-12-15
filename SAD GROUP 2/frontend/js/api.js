const API = 'http://127.0.0.1:3000/api';

/* ---------- AUTH HELPERS ---------- */
export function saveAuth(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

export function getToken() {
  return localStorage.getItem('token');
}

export function getUser() {
  return JSON.parse(localStorage.getItem('user'));
}

/* ---------- REQUEST HELPERS ---------- */
export async function post(path, data) {
  const res = await fetch(API + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return await res.json();
}

export async function get(path) {
  const res = await fetch(API + path, {
    headers: {
      'Authorization': 'Bearer ' + getToken()
    }
  });
  return await res.json();
}
