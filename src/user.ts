type User = {
    name: string;
    email: string;
    avatar: string;
};

export function createUser(input: any): User {
    const createdUser = {
        name: input.name,
        email: input.email,
        avatar: input.avatar
    };
    return createdUser;
};