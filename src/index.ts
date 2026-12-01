import { ERROR_MESSAGES } from "./assets/error.msg.js";

export function sayHello(name: string): string {
    if (typeof name !== "string") {
        throw new Error(ERROR_MESSAGES.stringError)
    }
    
    return `Hello ${name.toUpperCase()}`
}

// console.log(sayHello(12))