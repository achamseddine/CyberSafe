export function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3000/api/admin/v1';
}

export function getPublicApiHealthUrl(): string {
  const apiOrigin = new URL(getApiBaseUrl()).origin;
  return `${apiOrigin}/health/live`;
}
