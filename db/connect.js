const mongoose = require('mongoose');

const db = async () => {
    
         mongoose.connect('mongodb://localhost:27017/data').then(()=>{

             console.log('Connected to MongoDB');
         }).    
         catch((err) => {
             console.log('Error connecting to MongoDB', err);
         });
};

module.exports = db;