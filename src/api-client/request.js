export const requestJson = async (path, { method = 'GET', token, body, signal } = {}) => {
  const headers = {}

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  const options = {
    method,
    headers,
    signal,
    ...(body !== undefined && { body: JSON.stringify(body) }),
  }
  let response
  try {
    response = await fetch(path, options)
  } catch (error) {
    if (error instanceof TypeError && !(signal?.aborted && error === signal.reason)) {
      const networkError = new Error('Network request failed', { cause: error })
      networkError.name = 'NetworkError'
      throw networkError
    }
    throw error
  }

  if (!response.ok) {
    const error = new Error('Request failed')
    error.status = response.status
    if (response.status === 401) {
      error.name = 'UnauthorizedError'
    }
    throw error
  }

  return response.json()
}
