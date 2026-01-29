//Data base on memory (temporal)
//Array that store all the messages
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  },
    {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  },
    {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  },
    {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  },
    {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

//Show all messages in the main page
const getMessages = (req, res) => {
    //res.render() - take an EJS template and data and generate a HTML
    res.render("index", { //Use the template index in views and sends the parameters
        title: "Message Board",
        messages: messages
    });
};

const showForm = (req, res) => {
    res.render("form", {
        title: "New message form"
    });
};

const createMessage = (req, res) => {
    //req.body - contains the data from de POST form
    const {messageUser, messageText} = req.body;
    if(messageUser && messageText){ //validates the content
        messages.push({  //Add a new message in the array
            text: messageText,
            user: messageUser,
            added: new Date()
        });
    }
    res.redirect("/");
};

const getMessage = (req, res) => {
    const messageId = parseInt(req.params.id);

    if(messageId >= 0 && messageId < messages.length){
        res.render('message', {//This call the template "message", send the user to this page
            title: 'Message details',
            message: messages[messageId]
        });
    }else{
        res.status(404).send('Message not found');
    }

};


module.exports = {
    getMessages,
    showForm,
    createMessage,
    getMessage,
    messages
};