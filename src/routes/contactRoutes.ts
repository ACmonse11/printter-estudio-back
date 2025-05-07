import { Router } from "express";
import { handleContactForm } from "../controllers/contacController";
import { validateContactForm } from "../middlewares/validateInput";

const router = Router();

// Permitir solicitudes preflight (CORS)
router.options("/", (req, res) => {
    res.sendStatus(200);
  });

router.post("/", validateContactForm, handleContactForm);

export default router;
