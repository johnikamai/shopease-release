/** Keep structured backend errors out of React's child renderer. */
export function apiErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  const data = error?.response?.data;
  if (typeof data === 'string' && data.trim() && !/<(?:html|!doctype)/i.test(data)) return data;
  if (typeof data?.message === 'string' && data.message.trim()) return data.message;
  return fallback;
}
