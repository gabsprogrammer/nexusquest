const LEVEL_FACTOR = 100;

function calculateRequiredXP(level: number) {
    return level * LEVEL_FACTOR;
}

// Simulating the Game Engine Math locally without the DB for Unit Tests
describe('RPG Engine Math', () => {
    it('calculates the required XP for leveling up correctly', () => {
        expect(calculateRequiredXP(1)).toBe(100);
        expect(calculateRequiredXP(5)).toBe(500);
        expect(calculateRequiredXP(10)).toBe(1000);
    });

    it('processes a combat round favoring the hero', () => {
        const hero = { hp: 100, attack: 15, defense: 5 };
        const monster = { hp: 50, attack: 8 };

        // Hero attacks
        const damageToMonster = Math.max(1, hero.attack + 2); // Simulating random factor 2
        monster.hp -= damageToMonster;

        expect(damageToMonster).toBe(17);
        expect(monster.hp).toBe(33);

        // Monster attacks
        const damageToHero = Math.max(1, monster.attack - Math.floor(hero.defense / 2));
        hero.hp -= damageToHero;

        // attack(8) - (defense(5)/2 = 2) = 6 damage to hero
        expect(damageToHero).toBe(6);
        expect(hero.hp).toBe(94);
    });
});
