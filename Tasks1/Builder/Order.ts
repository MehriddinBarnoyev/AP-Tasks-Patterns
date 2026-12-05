export type DrinkKind = "ESPRESSO" | "GREEN_TEA" | "CAPPUCCINO";

export class Order {
    name = "";
    drink: DrinkKind | null = null;
    dessert = "";
    price = 0;

    toString(): string {
        return `Order{name='${this.name}', drink=${this.drink}, dessert='${this.dessert}', price=${this.price}}`;
    }
}

export abstract class OrderBuilder {
    protected order!: Order;

    createOrder(): this {
        this.order = new Order();
        return this;
    }

    abstract buildName(): this;
    abstract buildDrink(): this;
    abstract buildDessert(): this;
    abstract buildPrice(): this;

    getOrder(): Order {
        return this.order;
    }
}

export class BreakfastOrderBuilder extends OrderBuilder {
    buildName() {
        this.order.name = "Nonushta kombo";
        return this;
    }
    buildDrink() {
        this.order.drink = "ESPRESSO";
        return this;
    }
    buildDessert() {
        this.order.dessert = "Kruassan";
        return this;
    }
    buildPrice() {
        this.order.price = 25000;
        return this;
    }
}

export class BusinessLunchOrderBuilder extends OrderBuilder {
    buildName() {
        this.order.name = "Biznes lanch";
        return this;
    }
    buildDrink() {
        this.order.drink = "GREEN_TEA";
        return this;
    }
    buildDessert() {
        this.order.dessert = "Tiramisu";
        return this;
    }
    buildPrice() {
        this.order.price = 60000;
        return this;
    }
}

export class Cashier {
    private builder!: OrderBuilder;

    setBuilder(builder: OrderBuilder): void {
        this.builder = builder;
    }

    buildOrder(): Order {
        return this.builder
            .createOrder()
            .buildName()
            .buildDrink()
            .buildDessert()
            .buildPrice()
            .getOrder();
    }
}