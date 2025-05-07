import { Router } from "express";
import { handleContactForm } from "../controllers/contacController";
import { validateContactForm } from "../middlewares/validateInput";

const router = Router();

// Permitir solicitudes preflight (CORS
router.post("/", validateContactForm, handleContactForm);

export default router;
