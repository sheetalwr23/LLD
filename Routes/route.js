const express=require('express');
const Router=express.Router();
const user=require('../Controller/user');
const payment=require('../Controller/payment');

Router.post('/users',user.create);
Router.post('/payment',payment.create);

module.exports = Router;
