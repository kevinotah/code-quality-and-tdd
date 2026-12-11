import { ERROR_MESSAGES } from "./assets/error.msg";

type User = {
    id: number;
    name: string;
    email: string;
    address: {
        city: string | null;
        country: string | null;
    };
    skills: string[];
    avatar: string | null;
};

let nextId = 1;

const checkEmail = (inputEmail: any): boolean => {
    return typeof(inputEmail) == "string";
}

export function createUser(input: any = {}): User {
    if (!checkEmail(input.email)) {
        throw new Error(ERROR_MESSAGES.emailError);
    }

    return {
        id: nextId++,
        name: input.name,
        email: input.email,
        address: {
            city: input.address?.city ?? null,
            country: input.address?.country ?? null
        },
        skills: [...(input.skills ?? [])],
        avatar: input.avatar ?? null
    };
};

export function formatUser(user: User): any {
    return { id: user.id, name: user.name, email: user.email };
}

export function addSkill(user: User, skill: string): User {
    return { ...user, skills: [...user.skills, skill] };
}

export function findUserByEmail(users: User[], email: string): User | null {
    return users.find(user => user.email === email) ?? null;
}

export function filterUsersByCountry(users: User[], country: string): User[] {
    return users.filter(user => user.address?.country === country);
}

