import {Expression} from "./Expression";

export class TerminalExpression implements Expression {
    constructor(private word: string) {
    }

    interpret(message: string): boolean {
        return message.toLowerCase().includes(this.word.toLowerCase());
    }
}
