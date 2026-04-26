const BASE = '/api'

function getToken() {
  return localStorage.getItem('fit_token')
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`
  }
}

async function handle(res) {
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || `Error ${res.status}`)
  }
  return res.json()
}

// Auth
export const api = {
  register: (data) =>
    fetch(`${BASE}/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(handle),

  login: (data) =>
    fetch(`${BASE}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(handle),

  // Activities
  getActivities: (userId) =>
    fetch(`${BASE}/activities`, {
      headers: { ...authHeaders(), 'X-User-ID': userId }
    }).then(handle),

  createActivity: (data) =>
    fetch(`${BASE}/activities`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(data)
    }).then(handle),

  // Recommendations
  getRecommendationsByUser: (userId) =>
    fetch(`${BASE}/recommendation/user/${userId}`, {
      headers: authHeaders()
    }).then(handle),

  getRecommendationsByActivity: (activityId) =>
    fetch(`${BASE}/recommendation/activity/${activityId}`, {
      headers: authHeaders()
    }).then(handle),

  generateRecommendation: (data) =>
    fetch(`${BASE}/recommendation/generate`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(data)
    }).then(handle),
}
