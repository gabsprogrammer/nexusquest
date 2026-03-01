import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate } from './auth';

const router = Router();
const prisma = new PrismaClient();

// MOCK: Integration with External Payment System (Stripe)
// POST /api/store/buy-gems
router.post('/buy-gems', authenticate, async (req: any, res) => {
    try {
        const { packageId } = req.body;

        let amountUsd = 0;
        let gemsToAdd = 0;

        switch (packageId) {
            case 'small': amountUsd = 499; gemsToAdd = 50; break;
            case 'medium': amountUsd = 999; gemsToAdd = 120; break;
            case 'large': amountUsd = 1999; gemsToAdd = 300; break;
            default: return res.status(400).json({ error: 'Invalid package' });
        }

        // Criando a transação pendente (Mock API REST Stripe Call)
        const transaction = await prisma.transaction.create({
            data: {
                userId: req.userId,
                amount: amountUsd,
                gemsAdded: gemsToAdd,
                status: 'PENDING',
                stripeId: `mock_pi_${Date.now()}` // Mocked Stripe Intent ID
            }
        });

        // SIMULANDO UM WEBHOOK DE SUCESSO DO STRIPE (Async Logic)
        setTimeout(async () => {
            await prisma.transaction.update({
                where: { id: transaction.id },
                data: { status: 'COMPLETED' }
            });

            const hero = await prisma.hero.findUnique({ where: { userId: req.userId } });
            if (hero) {
                await prisma.hero.update({
                    where: { userId: req.userId },
                    data: { gems: hero.gems + gemsToAdd }
                });
            }
            console.log(`[Stripe Webhook Mock] Transaction ${transaction.id} completed. Added ${gemsToAdd} gems.`);
        }, 1500); // Demora 1.5s pra simular a rede

        return res.json({
            success: true,
            message: 'Payment initiated via Stripe Simulation. Gems will be added shortly.',
            transactionId: transaction.id
        });

    } catch (err) {
        return res.status(500).json({ error: 'Store checkout failed' });
    }
});

export default router;
