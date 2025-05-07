import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import contactRoutes from "./routes/contactRoutes";

// Configurar variables de ento
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigins = [
  'https://www.printterestudio.com',
  'http://localhost:5173'
];

// Middleware
app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
  credentials: true
}));


app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Limitar las peticiones
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 200, // 100 requests por IP
  message: "Demasiadas peticiones, intenta más tarde."
});
app.use(limiter);

// Rutas
app.use("/api/contact", contactRoutes);


app.listen(PORT, () => {  
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
