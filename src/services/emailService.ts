import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export const sendEmail = async (
  name: string,
  email: string,
  phone: string,
  company: string | undefined,
  message: string,
  type: "corporative" | "social" | "Textile"
) => {
  const adminHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #2c3e50; color: white; padding: 20px; text-align: center;">
        <h1 style="margin: 0; font-size: 24px;">Nuevo mensaje de contacto - ${type}</h1>
      </div>
      <div style="padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; border-radius: 4px; padding: 15px; margin-bottom: 15px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
          <h2 style="color: #2c3e50; border-bottom: 1px solid #eee; padding-bottom: 10px; margin-top: 0;">Información del contacto</h2>
          <p><strong style="color: #2c3e50;">Nombre:</strong> ${name}</p>
          <p><strong style="color: #2c3e50;">Email:</strong> <a href="mailto:${email}" style="color: #3498db;">${email}</a></p>
          <p><strong style="color: #2c3e50;">Teléfono:</strong> <a href="tel:${phone}" style="color: #3498db;">${phone}</a></p>
          ${company ? `<p><strong style="color: #2c3e50;">Empresa:</strong> ${company}</p>` : ""}
        </div>
        <div style="background-color: white; border-radius: 4px; padding: 15px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
          <h2 style="color: #2c3e50; border-bottom: 1px solid #eee; padding-bottom: 10px; margin-top: 0;">Mensaje</h2>
          <p style="white-space: pre-line;">${message}</p>
        </div>
      </div>
      <div style="background-color: #f1f1f1; padding: 15px; text-align: center; font-size: 12px; color: #777;">
        <p>Este mensaje fue enviado desde el formulario de contacto de tu sitio web.</p>
      </div>
    </div>
  `;

  const mailOptions = {
    from: `"Formulario de Contacto" <${process.env.SMTP_USER}>`,
    to: process.env.SMTP_USER,
    subject: `Nuevo mensaje de ${type} - ${name}`,
    html: adminHtml
  };

  await transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log("Error sending email: ", error);
      throw new Error("Error al enviar el correo");
    } else {
      console.log("Email sent successfully:", info.response);
    }
  });
};
