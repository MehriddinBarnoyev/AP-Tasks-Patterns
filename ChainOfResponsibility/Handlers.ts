import {SupportHandler} from "./SupportHandler";
import {Ticket} from "./Ticket";

export class ChatBot extends SupportHandler {
    canHandle(t: Ticket): boolean {
        return t.level === 1;
    }

    process(t: Ticket): void {
        console.log(`[Bot] Tiket #${t.id} hal qilindi: ${t.message}`);
    }
}

export class Operator extends SupportHandler {
    canHandle(t: Ticket): boolean {
        return t.level === 2;
    }

    process(t: Ticket): void {
        console.log(`[Operator] Tiket #${t.id} hal qilindi: ${t.message}`);
    }
}

export class Manager extends SupportHandler {
    canHandle(t: Ticket): boolean {
        return t.level === 3;
    }

    process(t: Ticket): void {
        console.log(`[Menejer] Tiket #${t.id} hal qilindi: ${t.message}`);
    }
}
