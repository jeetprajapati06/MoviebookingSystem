const express = require('express');
const router = express.Router();
const {
    userregisterpage,
    userdashboard,
    selectSeatPage,
    userloginpage,
    registerdata,
    login,
    movieDetailPage,
    bookingConfirmationPage
} = require('../controllers/usercontroller');
const { confirmBooking } = require('../controllers/emailcontroller');
// const { register } = require('module');
router.post('/confirm-booking', confirmBooking);
router.get('/login', userloginpage); 
router.get('/register', userregisterpage);
router.get('/userdashboard', userdashboard);

router.get('/movie/:id', movieDetailPage);
router.get('/', userloginpage);
router.post('/',login);
router.post('/registerdata',registerdata);
router.get('/movie/:id/seats', selectSeatPage);
router.get('/booking-confirmation', bookingConfirmationPage);


router.get('/movie/test', (req, res) => {
    res.send('Movie route working');
});

module.exports = router;