const express = require("express"); //Framework for nodejs
const path = require("node:path"); //module to manage file routes
const indexRoutes = require("./routes/indexRoutes"); //routes
const newRoutes = require("./routes/newRoutes");
const messageRoutes = require("./routes/messageRoutes");


const PORT = process.env.PORT || 3000;
const app = express();   //create the express app

//middleware - Functions that process the requests before they reach the routes
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public'))); //To use static files (css or img)
//EJS - template engines
app.set("views", path.join(__dirname, "views")); //
app.set("view engine", "ejs");
//import routes
app.use("/", indexRoutes);
app.use("/new", newRoutes); //all routes that start with /new
app.use("/message", messageRoutes);
//start server
app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`);
});
module.exports = app;


