const userService = require("../services/user");

class User {
    create(req,res) {
        try {
            const {body} = req;
            const result = userService.create(body);
            res.send(result);
        } catch (error) {
            res.status(400).send(error.message);
        }
    }
}

module.exports = new User();
