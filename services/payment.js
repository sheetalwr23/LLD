const PaymentFactory = require("../Modules/Factory/payment");

class PaymentService {
    constructor(paymentFactory) {
        this.paymentFactory = paymentFactory;
    }

    pay(body) {
        const paymentStrategy = this.paymentFactory.create(body.method);
        return paymentStrategy.pay({ method: body.method });
    }
}

module.exports = new PaymentService(PaymentFactory);
