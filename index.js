import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import rutasProductos from "./src/routes/products.routes.js";
import authRouter from './src/routes/auth.routes.js';
import 'dotenv/config';

const app = express();
app.use(cors({origin: "*"})); //Con esto ya habilito para todo tipo de solicitudes
app.use(bodyParser.json());
app.use('/auth', authRouter);
app.use("/api", rutasProductos);

//middle para manejo de errores 404
app.use((req,res,next)=> {
    res.status(404).json({
        error: "404 ruta no encontrada",
        mensaje: `el recurso ${req.url} no existe`
    })
});

//Configuracion de puerto
const PORT = 3000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
