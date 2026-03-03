import { pool } from '../db/connection';
import jwt from "jsonwebtoken";
import { Response,  NextFunction } from 'express';
import { AuthenticatedRequest } from '../interfaces/general';

type ResponseSection = { message: string };
type typeDecoded = { userId: number, email: string };

export const verifyToken = async (req: AuthenticatedRequest, res: Response<ResponseSection>, next: NextFunction) => {

  const client = await pool.connect();
  try {
    const authorization = req.get("Authorization");
    let token = "";

    if (authorization && authorization.toLowerCase().startsWith("bearer")) {
      token = authorization.substring(7);
    }

    if (!token) {
      client.release();
      return res.status(401).json({ message: 'Autentificación Invalida' });
    }

    jwt.verify(token, process.env.JWT_SECRET, async (err, decoded: typeDecoded) => {
      if (err) {
        console.log(err);
        client.release();
        return res.status(401).json({ message: "Autorización invalida" });
      } else {
        const { userId, email } = decoded;

        const {rows} = await client.query(`SELECT CONCAT(name, ' ', last_name) name FROM auth.users WHERE user_id = $1 AND email = $2 AND fk_status_id = 1 LIMIT 1`, [userId, email]);

        if (!(rows.length > 0)) {
          client.release();
          return res.status(401).json({ message: "Autorización invalida" });
        }

        client.release();
        req.user = { userId: userId, userName: rows[0].name };
        
        next();       
      }
    });
  } catch (error) {
    client.release();
    console.log(error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};
