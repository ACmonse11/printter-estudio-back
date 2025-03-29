import { Router } from "express";
import { handleContactForm } from "../controllers/contacController";
import { validateContactForm } from "../middlewares/validateInput";

const router = Router();

router.post("/", validateContactForm, handleContactForm);

export default router;
