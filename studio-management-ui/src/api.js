// API başka bir adreste çalışıyorsa .env.local dosyasına VITE_API_URL yazılabilir.
const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5050'
).replace(/\/$/, '');

async function get(path, signal) {
  const response = await fetch(`${API_URL}${path}`, { signal });
  if (!response.ok) {
    throw new Error(`${path} isteği ${response.status} döndürdü`);
  }
  return response.json();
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
