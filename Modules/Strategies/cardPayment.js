class CardPayment {
    pay(data) {
        return "payment done using " + data.method;
    }
}

module.exports = CardPayment;
