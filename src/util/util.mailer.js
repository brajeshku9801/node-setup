import nodemailer from 'nodemailer'

const smtp_mailer = async (user_email, sub, message) => {
    try{
        const smtp = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.SMTP_MAIL,
                pass: process.env.SMTP_PASS
            }
        });

        await smtp.sendMail({
            from: process.env.SMTP_MAIL,
            to: user_email,
            subject: sub,
            html: message
        })
        return 'message sent !'
    }
    catch(err){
        console.log(err.message)
        return 'failed! to send message !'
    }
}

export default smtp_mailer