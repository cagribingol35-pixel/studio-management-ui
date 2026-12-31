// API başka bir adreste çalışıyorsa .env.local dosyasına VITE_API_URL yazılabilir.
const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5050'
).replace(/\/$/, '');

const TIMEOUT_MS = 10_000;

async function get(path, signal) {
  const response = await fetch(`${API_URL}${path}`, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT_MS)])
  });
  if (!response.ok) {
    throw new Error(`${path} isteği ${response.status} döndürdü`);
  }
  return response.json();
}

export async function addMember(name) {
  let response;
  try {
    response = await fetch(`${API_URL}/api/members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
      signal: AbortSignal.timeout(TIMEOUT_MS)
    });
  } catch {
    throw new Error(
      'API’den yanıt gelmedi. Yeniden denemeden önce üyenin listede olup olmadığına bakın.'
    );
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      body?.errors?.Name?.[0] ?? body?.detail ?? 'Üye kaydedilemedi.'
    );
  }
  return body;
}

export async function deleteMember(id) {
  let response;
  try {
    response = await fetch(`${API_URL}/api/members/${id}`, {
      method: 'DELETE',
      signal: AbortSignal.timeout(TIMEOUT_MS)
    });
  } catch {
    throw new Error('API’den yanıt gelmedi. Üye silinmemiş olabilir.');
  }

  // 404: üye başka bir yerden zaten silinmiş; istenen sonuç aynı.
  if (!response.ok && response.status !== 404) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.detail ?? 'Üye silinemedi.');
  }
}

export async function getStudioData(signal) {
  const [rooms, trainers, members, todaySessions, allSessions] =
    await Promise.all([
      get('/api/rooms', signal),
      get('/api/trainers', signal),
      get('/api/members', signal),
      get('/api/sessions/today', signal),
      get('/api/sessions', signal)
    ]);

  return {
    trainers,
    members,
    sessions: todaySessions,
    // API salonun derslerini ayrıca vermez; o salondaki ders kayıtlarından çıkarılır.
    rooms: rooms.map((room) => ({
      ...room,
      lessons: [
        ...new Set(
          allSessions
            .filter((session) => session.roomId === room.id)
            .map((session) => session.lesson)
        )
      ]
    }))
  };
}
