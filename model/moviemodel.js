const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: String,
    genre: [String],
    duration: String,
    language: String,
    rating: Number,
    poster: String,
    description: String,
    releaseYear: Number
});

module.exports = mongoose.model('Movie', movieSchema);
