const notificationFactory=require('../Modules/Factory/user');
class NotificationService {
      notify(user,type) {
        const strategy = notificationFactory.create(type);
        return strategy.notify(user);
    }
}

module.exports = new NotificationService;
