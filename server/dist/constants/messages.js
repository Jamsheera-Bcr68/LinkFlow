"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.messages = void 0;
exports.messages = {
    success: {
        SIGNUP_SUCCESS: "Signup success full",
        LOGIN_SUCCESS: "Login success full",
        LOGOUT_SUCCESS: "Logout success full",
        LINK_CREATED: "Short link created successfully",
        ITEM_FETCHED: (item) => `${item} fetched successfully`,
    },
    error: {
        NOT_FOUND: (item) => `${item} is missing `,
        UNAUTHERISED: "Invalid user session",
        SHORT_LINK_CONFLICT: "Could not generate a unique short code, please try again",
    },
};
//# sourceMappingURL=messages.js.map