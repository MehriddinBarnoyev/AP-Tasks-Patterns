import {Cashier, BreakfastOrderBuilder, BusinessLunchOrderBuilder} from "./Order";

export class BuilderRunner {
    static main(): void {
        const cashier = new Cashier();

        cashier.setBuilder(new BreakfastOrderBuilder());
        console.log(cashier.buildOrder().toString());

        cashier.setBuilder(new BusinessLunchOrderBuilder());
        console.log(cashier.buildOrder().toString());
    }
}

BuilderRunner.main()
