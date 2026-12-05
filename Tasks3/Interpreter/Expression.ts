export interface Expression {
    interpret(message: string): boolean;
}
