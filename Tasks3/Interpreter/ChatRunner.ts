import {TerminalExpression} from "./TerminalExpression";
import {NotExpression} from "./NotExpression";

export class ChatRunner {
    static main(): void {
        const containsSpam = new TerminalExpression("spam");
        const notSpam = new NotExpression(containsSpam);

        const messages = [
            "Hello everyone",
            "This is spam",
            "Welcome to Java",
            "Spam message",
        ];

        for (const message of messages) {
            console.log(`${message} -> ${notSpam.interpret(message)}`);
        }
    }
}

ChatRunner.main()
