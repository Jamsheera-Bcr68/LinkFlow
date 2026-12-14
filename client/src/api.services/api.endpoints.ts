export const API_ENDPOINTS = {
  SIGNUP: "/auth/signup",
  LOGIN: "/auth/login",
  LOGOUT: "/auth/logout",
  DASHBOARD: "/links/dashboard",
  LINKS: "/links",
  LINK: (code: string) => `/links/redirect/${code}`,
};
