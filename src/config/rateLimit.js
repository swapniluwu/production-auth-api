export const LIMITS = {
    LOGIN: {
        windowMs: 15 * 60 * 1000,
        max: 5,
    },

    REGISTER: {
        windowMs: 60 * 60 * 1000,
        max: 10,
    },

    FORGOT_PASSWORD: {
        windowMs: 60 * 60 * 1000,
        max: 3,
    },

    VERIFY_EMAIL: {
        windowMs: 60 * 60 * 1000,
        max: 5,
    },

    REFRESH_TOKEN: {
        windowMs: 15 * 60 * 1000,
        max: 20,
    },
};