import { describe, expect, it } from "vitest";
import { createUser } from "../src/user";

describe("user functions", () => {
    it("should return a user with the right shape", () => {
        const newUser = createUser({name: "someName", email: "someName@email.com", avatar: "someAvatar"});
        expect(newUser).toMatchObject({
            name: "userOne",
            email: "userOne@email.com",
            avatar: "userOne.jpeg"
        })
    })
})

//TODO: toEqual and toMatchObject: implement them