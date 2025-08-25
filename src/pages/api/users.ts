import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
import { getUsers, createUser } from '../../utils/userService';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    jwt.verify(token, process.env.JWT_SECRET!);

    if (req.method === 'GET') {
      const users = await getUsers();
      return res.status(200).json(users);
    } else if (req.method === 'POST') {
      const { email, password, roleId } = req.body;

      if (!email || !password || !roleId) {
        return res.status(400).json({ error: 'Invalid data' });
      }

      const user = await createUser(email, password, roleId);
      return res.status(201).json(user);
    } else {
      return res.status(405).json({ error: 'Method not allowed' });
    }
  } catch (error) {
    console.error('Users error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}