export const messages = {
  success: {
    SIGNUP_SUCCESS: "Signup success full",
    LOGIN_SUCCESS: "Login success full",
    LOGOUT_SUCCESS: "Logout success full",
    LINK_CREATED: "Short link created successfully",
    LINK_DELETED: "Short link deleted successfully",
    ITEM_FETCHED: (item: string) => `${item} fetched successfully`,
  },
  error: {
    NOT_FOUND: (item: string) => `${item} is missing `,
    UNAUTHERISED: "Invalid user session",
    SHORT_LINK_CONFLICT:
      "Could not generate a unique short code, please try again",
  },
};
