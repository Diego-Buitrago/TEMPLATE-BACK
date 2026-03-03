import bcrypt from 'bcrypt';
import { AuthenticatedRequest, UserContext } from '../interfaces/general';

export const hashPassword = async (password: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    bcrypt.genSalt(10, (err, salt) => {
      if (err) {
        reject(err);
      }

      bcrypt.hash(password, salt, (err, hash) => {
        if (err) {
          reject(err);
        }

        resolve(hash);
      });
    });
});
}
  
export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    bcrypt.compare(password, hashedPassword, (err, isMatch) => {
      if (err) {
        reject(err);
      }
      resolve(isMatch);
    });
  });
};

export const formatDate = (dateObj) => {
  if (!dateObj) return ""; // Si no hay fecha, retorna cadena vacía
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0'); // Meses 0-11 → +1
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};


export const normalizeDate = (value: string | Date | null | undefined): string | null => {
  if (!value) {
    return null;
  }

  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return formatDate(date);
};


export const getUserContext = (req: AuthenticatedRequest): UserContext | null => {
  if (!req.user || req.user.userId === null || req.user.userId === undefined) {
    return null;
  }

  return {
    userId: req.user.userId,
    userName: req.user.userName,
  };
};
