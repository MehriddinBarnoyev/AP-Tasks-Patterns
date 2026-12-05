import {Expression} from "./Expression";

export class NotExpression implements Expression {
    constructor(private expression: Expression) {
    }

    interpret(message: string): boolean {
        return !this.expression.interpret(message);
    }
}
