
import jwt from 'jsonwebtoken'
import { JWT_PAYLOAD } from '../types/general';

const SECRET = process.env.JWT_SECRET || 'your-secret-key';
export const createToken = (payload: JWT_PAYLOAD): string => {
  return jwt.sign(payload, SECRET, { expiresIn: '1d' });
}
export const verifyToken = (token: string): any => {
  try {
    return jwt.verify(token, SECRET);
  } catch (error) {
    throw new Error('Invalid token');
  }
};