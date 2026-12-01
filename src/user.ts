import { ERROR_MESSAGES } from "./assets/error.msg";

type User = {
    name: string;
    email: string;
    avatar: string;
};

const checkEmail = (inputEmail: any): boolean => {
    return typeof(inputEmail) == "string";
}

export function createUser(input: any): User {
    if (checkEmail(input.email)){
    const createdUser = {
        name: input.name,
        email: input.email,
        avatar: input.avatar
    };
    return createdUser;
} else {
    throw new Error(ERROR_MESSAGES.emailError);
}
};


