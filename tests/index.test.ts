import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error.msg";

describe("Tests for sayHello function for different values", () => {
    it("should return 'hello BOB' when called with bob as an argument", () => {
        const result = sayHello('bob')
        expect(result).toBe("Hello BOB")
    });

    // it("should return an error if called with a boolean value", () => {
    //     expect(() => sayHello(true:).toThrow(ERROR_MESSAGES.stringError))
    // })

    it.each([
        [12, "a number"],
        [true, "boolean"],
        [null, "null was passed"],
        [{name: "Bob"}, "an object"],
        [["Alice", "Bob"], "an array"]
    ])("throws error when %s is passed", (input: unknown, _description: string) => {
        expect(() => sayHello(input as string)).toThrow(ERROR_MESSAGES.stringError);
    });
});
