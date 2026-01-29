const {Router} = require("express"); //Import Router to creater routes managers
const messageRoutes = Router();
const {getMessage} = require("../controllers/messageController");

messageRoutes.get("/:id", getMessage);//when someone visits GET "/" it runs getMessages


module.exports = messageRoutes; //export the router to use it in the app.js