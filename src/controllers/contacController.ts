// contactController.ts

import { Request, Response } from "express";
import { sendEmail } from "../services/emailService";

export const handleContactForm = async (req: Request, res: Response) => {
  const { name, email, phone, company, message, type } = req.body;

  // Aseguramos que 'company' solo se incluye cuando el tipo es 'corporative'
  const companyInfo = type === "corporative" && company ? ` ${company}` : '';

  try {
    // Enviar el correo al administrador
    await sendEmail(name, email, phone, companyInfo, message, type);

    // Respuesta al usuario
    res.status(200).json({ message: "Tu mensaje ha sido recibido. Nos pondremos en contacto pronto." });
  } catch (error) {
    console.error("Error al enviar el correo: ", error);
    res.status(500).json({ message: "Hubo un problema, por favor intenta más tarde." });
  }
};
