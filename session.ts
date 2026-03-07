function generateSessionToken(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function getSessionToken(): string {
  const key = 'calculator_session_token';
  let token = localStorage.getItem(key);

  if (!token) {
    token = generateSessionToken();
    localStorage.setItem(key, token);
  }

  return token;
}

export function clearSessionToken(): void {
  localStorage.removeItem('calculator_session_token');
}
