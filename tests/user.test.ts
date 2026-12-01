import { describe, expect, it } from "vitest";
import { createUser } from "../src/user";
import { ERROR_MESSAGES } from "../src/assets/error.msg";

describe("user functions", () => {
    it("should return a user with the right shape", () => {
        const newUser = createUser({name: "userOne", email: "userOne@email.com", avatar: "userOne.jpeg"});
        expect(newUser).toMatchObject({
            name: "userOne",
            email: "userOne@email.com",
            avatar: "userOne.jpeg"
        })
    })
    
    it("should throw an error if an email is invalid", () => {
        const newUser = {name: "userOne", email: undefined, avatar: "userOne.jpeg"};
        expect(() => createUser(newUser)).toThrow(
            ERROR_MESSAGES.emailError
        )
    })
})

//TODO: toEqual and toMatchObject: implement them