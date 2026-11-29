import {Ticket} from "./Ticket";

export abstract class SupportHandler {
    private next: SupportHandler | null = null;

    setNext(next: SupportHandler): SupportHandler {
        this.next = next;
        return next;
    }

    handle(t: Ticket): void {
        if (this.canHandle(t)) {
            this.process(t);
            return;
        }

        if (this.next) {
            this.next.handle(t);
            return;
        }

        console.log(`Tiket #${t.id} hal qilinmadi!`);
    }

    abstract canHandle(t: Ticket): boolean;

    abstract process(t: Ticket): void;
}
