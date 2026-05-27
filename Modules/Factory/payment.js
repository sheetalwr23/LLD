const CardPayment = require("../Strategies/cardPayment");
const UpiPayment = require("../Strategies/upiPayment");

class PaymentFactory {
    static create(method) {
        switch (method) {
            case "card":
                return new CardPayment();
            case "upi":
                return new UpiPayment();
            default:
                throw new Error("Invalid payment method");
        }
    }
}

module.exports = PaymentFactory;
