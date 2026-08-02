import nodemailer from "nodemailer";

export const sendEmail = async (options) => {
    const hasAuth = process.env.SMTP_EMAIL?.trim() !== '' && process.env.SMTP_PASSWORD?.trim() !== '';
    const auth = {};
    if (hasAuth) {
        auth['auth'] = {user: process.env.SMTP_EMAIL, password: process.env.SMTP_PASSWORD};
    }

    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        ...auth,
    });

    const message = {
        from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
        to: options.email,
        subject: options.subject,
        text: options.message,
    };

    const info = await transporter.sendMail(message);

    console.log('Message send: %s', info.messageId);
}