import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'nexus_super_secret';

// POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const { email, password, heroName } = req.body;

        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // Transação: Criar Usuário e Herói Inicial juntos
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                hero: {
                    create: {
                        name: heroName || 'New Hero',
                        hp: 100,
                        maxHp: 100,
                        attack: 15,
                        defense: 5
                    }
                }
            },
            include: { hero: true }
        });

        const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

        return res.json({ token, hero: user.hero });
    } catch (err) {
        return res.status(500).json({ error: 'Server error during registration' });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({
            where: { email },
            include: { hero: true }
        });

        if (!user) return res.status(401).json({ error: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

        const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

        return res.json({ token, hero: user.hero });
    } catch (err) {
        return res.status(500).json({ error: 'Server error during login' });
    }
});

// Middleware de Autenticação para exportar
export const authenticate = (req: any, res: any, next: any) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'Unauthorized' });

    const token = authHeader.split(' ')[1];
    try {
        const payload = jwt.verify(token, JWT_SECRET) as { userId: number };
        req.userId = payload.userId;
        next();
    } catch (err) {
        return res.status(401).json({ error: 'Invalid token' });
    }
};

export default router;
