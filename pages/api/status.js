export default function handler(req, res) {
  // Only allow GET for status
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // Example server-side state (in-memory)
  // In real projects, don't rely on in-memory for state across invocations.
  const state = {
    uptime: Date.now(),
    loads: {
      light1: global.__LOAD_STATE?.light1 || false,
      fan: global.__LOAD_STATE?.fan || false
    },
    note: 'This response is JSON via res.json() (safe for Vercel)'
  }

  return res.status(200).json(state)
}
