const axios = require('axios'); 
require('dotenv').config();

const serviceId = process.env.BserviceId;
const templateId = process.env.BtemplateId;
const userId = process.env.GUserId;

class EmailServices {
    static async bookService(email,fullName,seviceType,myMessage) {
        const url = 'https://api.emailjs.com/api/v1.0/email/send';

        try {
            const response = await axios.post(url, {
                service_id: serviceId,
                template_id: templateId,
                user_id: userId,
                template_params: {
                    to_email: email,
                    from_name: "Gasafe Ventures",
                    to_name: fullName,
                    reply_to: 'gassafe78@gmail.com',
                    message: myMessage,
                    serviceType:seviceType
                },
            }, {
                headers: {
                    'origin': 'https://maifriend-server.onrender.com/',
                    'Content-Type': 'application/json',
                },
            });

            console.log('Email sent successfully:', response.data);
            return true; // Return true indicating success
        } catch (error) {
            console.error('Failed to send email:', error);
            return false; // Return false indicating failure
        }
    }
}

module.exports = EmailServices;