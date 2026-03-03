import { Router} from 'express';
const router = Router();

import { getProfiles, validateToken } from '../controller/generarController';
import { verifyToken } from '../middleware/authJwt';

router.get('/validate_token', verifyToken, validateToken);

router.get('/get_profiles', verifyToken, getProfiles);
  
export default router; 
