export const API_ENDPOINTS = {
  SIGNUP: "/auth/signup",
  LOGIN: "/auth/login",
  LOGOUT: "/auth/logout",
  DASHBOARD: "/links/dashboard",
  LINKS: "/links",
  LINK: (id: string) => `/links/${id}`,
  LINK_REDIRECT: (code: string) => `/links/redirect/${code}`,
};
