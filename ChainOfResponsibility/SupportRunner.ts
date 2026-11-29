import {Ticket} from "./Ticket";
import {ChatBot, Manager, Operator} from "./Handlers";

export class SupportRunner {
    static main(): void {
        const chatBot = new ChatBot();
        const operator = new Operator();
        const manager = new Manager();

        chatBot.setNext(operator).setNext(manager);

        const tickets = [
            new Ticket(1, "Parolni qanday o'zgartiraman?", 1),
            new Ticket(2, "To'lov o'tmadi", 2),
            new Ticket(3, "Pulni qaytarish", 3),
            new Ticket(4, "Ma'lumotlar sizib chiqdi", 4),
        ];

        for (const ticket of tickets) {
            chatBot.handle(ticket);
        }
    }
}

SupportRunner.main()
