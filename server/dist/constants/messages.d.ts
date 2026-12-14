export declare const messages: {
    success: {
        SIGNUP_SUCCESS: string;
        LOGIN_SUCCESS: string;
        LOGOUT_SUCCESS: string;
        LINK_CREATED: string;
        ITEM_FETCHED: (item: string) => string;
    };
    error: {
        NOT_FOUND: (item: string) => string;
        UNAUTHERISED: string;
        SHORT_LINK_CONFLICT: string;
    };
};
