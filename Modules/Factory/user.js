const EmailNotify = require("../Strategies/emailNotify");
const SmsNotify = require("../Strategies/smsNotify");

class NotificationFactory {
    static create(type) {
        switch (type) {
            case "email":
                return new EmailNotify();
            case "sms":
                return new SmsNotify();
            default:
                throw new Error("Invalid notification type");
        }
    }
}

module.exports = NotificationFactory;
