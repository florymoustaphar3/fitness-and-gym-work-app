export interface Environment {
  production: boolean;
  /** Same-origin path so session cookies and XSRF protection work without CORS. */
  apiUrl: string;
}
