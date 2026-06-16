type TestUser = {
    email: string;
    password: string;
    role: 'admin' | 'helper' | 'user';
};

export const users: Record<'admin' | 'helper' | 'user', TestUser> = {
    admin: {
        email: process.env.ADMIN_EMAIL || 'admin@test.com',
        password: process.env.ADMIN_PASSWORD || 'admin123',
        role: 'admin'
    },
    helper: {
        email: process.env.HELPER_EMAIL || 'helper@test.com',
        password: process.env.HELPER_PASSWORD || 'helper123',
        role: 'helper'
    },
    user: {
        email: process.env.USER_EMAIL || 'user@test.com',
        password: process.env.USER_PASSWORD || 'user123',
        role: 'user'
    }
};