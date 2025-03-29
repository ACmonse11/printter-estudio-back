import Joi from "joi";
import { Request, Response, NextFunction } from "express";

const contactFormSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  phone: Joi.string().optional(),
  company: Joi.string().optional(),
  message: Joi.string().required(),
  type: Joi.string().valid("corporative", "social", "Textile").required(),
});

export const validateContactForm = (req: Request, res: Response, next: NextFunction): void => {
  const { error } = contactFormSchema.validate(req.body);

  if (error) {
    // Llamar a next() con el error para que el manejador de errores lo procese
    return next({
      status: 400,
      message: error.details[0].message,
    });
  }

  // Si la validación pasa, pasamos al siguiente middleware
  next();
};
