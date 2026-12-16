// TODO(Ali): Call the selected AI provider with server-only credentials.
export async function summarizePost() { throw Object.assign(new Error('AI provider not configured.'), { statusCode: 503 }) }
