import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate } from './auth';

const router = Router();
const prisma = new PrismaClient();

const LEVEL_FACTOR = 100;

function calculateRequiredXP(level: number) {
    return level * LEVEL_FACTOR;
}

// GET /api/game/hero
router.get('/hero', authenticate, async (req: any, res) => {
    try {
        const hero = await prisma.hero.findUnique({ where: { userId: req.userId } });
        res.json({ hero });
    } catch (err) {
        res.status(500).json({ error: 'Error fetching hero' });
    }
});

// GET /api/game/monsters
router.get('/monsters', authenticate, async (req, res) => {
    try {
        const monsters = await prisma.monster.findMany();
        res.json({ monsters });
    } catch (err) {
        res.status(500).json({ error: 'Error fetching monsters' });
    }
});

// POST /api/game/combat/:monsterId
router.post('/combat/:monsterId', authenticate, async (req: any, res) => {
    try {
        const hero = await prisma.hero.findUnique({ where: { userId: req.userId } });
        const monster = await prisma.monster.findUnique({ where: { id: parseInt(req.params.monsterId) } });

        if (!hero || !monster) return res.status(404).json({ error: 'Hero or Monster not found' });

        // Lógica de Negócios: Batalha em Turnos Simples Math RNG
        let heroHp = hero.hp;
        let monsterHp = monster.hp;
        let combatLog = [];

        while (heroHp > 0 && monsterHp > 0) {
            // Hero attacks
            const damageToMonster = Math.max(1, hero.attack + Math.floor(Math.random() * 5));
            monsterHp -= damageToMonster;
            combatLog.push(`Hero dealt ${damageToMonster} damage.`);

            if (monsterHp <= 0) break;

            // Monster attacks
            const damageToHero = Math.max(1, monster.attack - Math.floor(hero.defense / 2));
            heroHp -= damageToHero;
            combatLog.push(`Monster dealt ${damageToHero} damage.`);
        }

        const win = heroHp > 0;
        let updatedHero = hero;

        if (win) {
            combatLog.push(`Victory! Gained ${monster.xpReward} XP and ${monster.goldReward} Gold.`);

            let newXp = hero.xp + monster.xpReward;
            let newLevel = hero.level;
            let newMaxHp = hero.maxHp;
            let newAttack = hero.attack;
            let newDefense = hero.defense;

            // Level Up Curve Math
            const requiredXP = calculateRequiredXP(newLevel);
            if (newXp >= requiredXP) {
                newLevel++;
                newXp -= requiredXP;
                newMaxHp += 20;
                newAttack += 5;
                newDefense += 2;
                combatLog.push(`LEVEL UP! You are now level ${newLevel}!`);
            }

            updatedHero = await prisma.hero.update({
                where: { userId: req.userId },
                data: {
                    xp: newXp,
                    level: newLevel,
                    gold: hero.gold + monster.goldReward,
                    hp: newMaxHp, // Curar no level up ou vitoria
                    maxHp: newMaxHp,
                    attack: newAttack,
                    defense: newDefense
                }
            });
        } else {
            combatLog.push('Defeat! You died.');
            // Penalidade: perde um pouco de ouro e reseta HP
            updatedHero = await prisma.hero.update({
                where: { userId: req.userId },
                data: {
                    hp: hero.maxHp,
                    gold: Math.max(0, hero.gold - 5)
                }
            });
        }

        res.json({
            win,
            log: combatLog,
            hero: updatedHero
        });

    } catch (err) {
        res.status(500).json({ error: 'Combat server error' });
    }
});

export default router;
