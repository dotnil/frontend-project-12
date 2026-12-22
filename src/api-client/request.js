export const requestJson = async (path, { method = 'GET', token, body, signal } = {}) => {
  const headers = {}

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  const response = await fetch(path, {
    method,
    headers,
    signal,
    ...(body !== undefined && { body: JSON.stringify(body) }),
  })

  if (!response.ok) {
    const error = new Error('Request failed')
    error.status = response.status
    throw error
  }

  return response.json()
}
