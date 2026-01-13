const mongoose = require('mongoose');
const usermodel = require('../model/usermodel');
const Movie = require('../model/moviemodel');
const sendBookingEmail = require('../utils/email');

const userregisterpage = (req, res) => {
    res.render('pages/register');
}

const userloginpage = (req, res) => {
    res.render('pages/index');
};


const userdashboard = async(req, res) => {
    try {
        const movies = await Movie.find();
        console.log(movies);
        res.render('pages/userdashboard', { movies });
    }
    catch (error) {
        console.log(error);
        res.send('Error loading dashboard');
    }
    
}

const registerdata = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.send("All fields are required");
        }

        const user = new usermodel({
            username,
            email,
            password
        });

        await user.save();

        console.log(`User Registered: ${username}, ${email}, ${password}`);

        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.send("Registration failed");
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.send("All fields are required");
        }

        const user = await usermodel.findOne({ email });

        if (!user) {
            return res.send("User not found");
        }

        if (user.password !== password) {
            return res.send("Invalid password");
        }

        console.log(`User Logged In: ${email}`);

        res.redirect('/userdashboard');
    } catch (error) {
        console.error(error);
        res.send("Login failed");
    }
};


const movieDetailPage = async (req, res) => {
    try {
        const movieId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(movieId)) {
            return res.send('Invalid movie id');
        }

        const movie = await Movie.findById(movieId);

        if (!movie) {
            return res.send('Movie not found');
        }

        res.render('pages/moviedetail', { movie });

    } catch (error) {
        console.log(error);
        res.send('Error loading movie detail');
    }
};
const selectSeatPage = async (req, res) => {
    try {
        const movieId = req.params.id;

        const movie = await Movie.findById(movieId);
        if (!movie) {
            return res.send('Movie not found');
        }

        const pricePerSeat = 250;

        res.render('pages/selectseat', {
            movie,
            pricePerSeat
        });

    } catch (error) {
        console.log(error);
        res.send('Error loading seat selection page');
    }
};
const bookingConfirmationPage = (req, res) => {
    res.render('pages/bookingconfirmation');
};


module.exports = {
    userregisterpage,
    userdashboard,
    registerdata,
    userloginpage,
    login,
    movieDetailPage,
    selectSeatPage,
    bookingConfirmationPage
};