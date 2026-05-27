const paymentService = require("../services/payment");
class Payment {
  create(req, res) {
    const { body } = req;
    const result = paymentService.pay(body);
    res.send(result);
  }
}
module.exports = new Payment();
