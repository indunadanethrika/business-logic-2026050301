const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

const mongoose = require('mongoose');
port = 3002;
host = 'localhost';

const router = require('./router');

const uri = 'mongodb+srv://inethrika:1qaz2wsx@cluster0.rp5yq4p.mongodb.net/?appName=Cluster0';

const connect = async () => {
    try {
        await mongoose.connect(uri);
        console.log('connected to MongoDB');
    }
    catch(error)
    {
        console.log('MongoDB error: ', error);
    }
};

connect();

const server = app.listen( port, host, () => {
    console.log(`Node server is listening to ${server.address().port}`);
    //console.log('Node server is listning to ${ server.address.port()}');
});

app.use('/api', router);