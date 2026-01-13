const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'jeetprajapati1617@gmail.com',        
        pass: 'iidubteqlqpqbgoa'   
    }
});

const sendBookingEmail = async (to, data) => {
    await transporter.sendMail({
        from: `"CinemaBook 🎬" <yourgmail@gmail.com>`,
        to,
        subject: '🎟️ Ticket Confirmed - CinemaBook',
        html: `
            <h2>Booking Confirmed 🎉</h2>
            <p><b>Movie:</b> ${data.movie.title}</p>
            <p><b>Seats:</b> ${data.seats.join(', ')}</p>
            <p><b>Total Price:</b> ₹${data.totalPrice}</p>
        `
    });
};

module.exports = sendBookingEmail;




// iidu bteq lqpq bgoa