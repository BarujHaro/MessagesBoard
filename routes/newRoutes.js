const {Router} = require("express");
const newRoutes = Router();
const {showForm, createMessage} = require("../controllers/messageController");

newRoutes.get("/", showForm);
newRoutes.post("/", createMessage);

module.exports = newRoutes;