const notification=require("../services/notify");

class User {
    constructor(notifyVar){
        this.notificationService = notifyVar;
    }

    create(body){
        const notificationResult = this.notificationService.notify(body.user, body.type);
        return  "user created"
    }
}

module.exports = new User(notification);

