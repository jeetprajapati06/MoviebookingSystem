const sendBookingEmail = require('../utils/email');

const confirmBooking = async (req, res) => {
    try {
        console.log('REQ BODY 👉', req.body);

        const { email, movie, seats, totalPrice } = req.body;

        if (!email || !movie || !seats || !totalPrice) {
            return res.status(400).json({
                success: false,
                message: 'Missing booking data'
            });
        }

        await sendBookingEmail(email, {
            movie,
            seats,
            totalPrice
        });

        return res.json({
            success: true,
            message: 'Booking confirmed & email sent'
        });

    } catch (error) {
        console.error('EMAIL ERROR 👉', error);
        return res.status(500).json({
            success: false,
            message: 'Email sending failed'
        });
    }
};

module.exports = { confirmBooking };
