const {Router} = require("express"); //Import Router to creater routes managers
const indexRoutes = Router();
const {getMessages} = require("../controllers/messageController");

indexRoutes.get("/", getMessages);//when someone visits GET "/" it runs getMessages


module.exports = indexRoutes; //export the router to use it in the app.js