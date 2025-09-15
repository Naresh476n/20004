export default async function handler(req, res) {
  // Allow only POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // Ensure Content-Type is application/json
  if (!req.headers['content-type'] || !req.headers['content-type'].includes('application/json')) {
    return res.status(400).json({ error: 'Expected application/json' })
  }

  let body
  try {
    body = req.body
  } catch (err) {
    return res.status(400).json({ error: 'Invalid JSON body' })
  }

  const load = body?.load
  if (!load) {
    return res.status(400).json({ error: 'Missing "load" in request body' })
  }

  // Toggle in-memory state (for demo only)
  if (!global.__LOAD_STATE) global.__LOAD_STATE = {}
  global.__LOAD_STATE[load] = !global.__LOAD_STATE[load]

  const response = {
    message: `Toggled ${load}`,
    loads: global.__LOAD_STATE
  }

  // Always return JSON via res.json() — this avoids BODY_NOT_A_STRING_FROM_FUNCTION
  return res.status(200).json(response)
}
