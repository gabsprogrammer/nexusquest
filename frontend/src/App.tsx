import { useState } from 'react';
import { Sword, Store, User } from 'lucide-react';

export default function App() {
  const [tab, setTab] = useState('combat');
  const [heroHp, setHeroHp] = useState(100);
  const [monsterHp, setMonsterHp] = useState(50);
  const [log, setLog] = useState<string[]>(['Wild Goblin appeared!']);

  const attackMonster = () => {
    if (monsterHp <= 0) return;

    const damage = Math.floor(Math.random() * 10) + 5;
    const newMonsterHp = Math.max(0, monsterHp - damage);
    setMonsterHp(newMonsterHp);

    setLog(prev => [`Hero dealt ${damage} damage!`, ...prev].slice(0, 5));

    if (newMonsterHp > 0) {
      setTimeout(() => {
        const monsterDmg = Math.floor(Math.random() * 5) + 1;
        setHeroHp(h => Math.max(0, h - monsterDmg));
        setLog(prev => [`Goblin dealt ${monsterDmg} damage!`, ...prev].slice(0, 5));
      }, 500);
    } else {
      setLog(prev => ['Victory! You earned 10 GEMS!', ...prev].slice(0, 5));
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-900 text-slate-100 shadow-2xl relative">
      {/* Header Profile */}
      <header className="flex justify-between items-center p-4 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center font-bold">N</div>
          <div>
            <h1 className="font-bold leading-tight" aria-label="Hero Name">Nexus Hero</h1>
            <p className="text-xs text-slate-400" aria-label="Hero Level">Lvl 5 • 250 XP</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-emerald-400 font-bold" aria-label="Hero Gems">💎 150</p>
          <p className="text-amber-400 font-bold" aria-label="Hero Gold">🪙 850</p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {tab === 'combat' && (
          <div className="space-y-6 animate-fade-in" aria-label="Combat Screen">
            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-red-900/50">
                <div className="h-full bg-red-500 transition-all duration-300" style={{ width: `${(monsterHp / 50) * 100}%` }}></div>
              </div>
              <h2 className="text-xl font-bold mt-2" aria-label="Monster Name">👺 Wild Goblin</h2>
              <p className="text-slate-400 mb-4" aria-label="Monster HP">HP: {monsterHp} / 50</p>
              <button
                onClick={attackMonster}
                aria-label="Attack Button"
                disabled={monsterHp <= 0}
                className="w-full py-3 bg-red-600 hover:bg-red-500 active:scale-95 transition-all rounded-lg font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed">
                {monsterHp > 0 ? 'ATTACK' : 'DEFEATED'}
              </button>
            </div>

            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <h3 className="font-bold mb-2 text-slate-400 text-sm tracking-wider uppercase">Battle Log</h3>
              <div className="space-y-2" aria-label="Battle Log List">
                {log.map((entry, idx) => (
                  <p key={idx} className={`text-sm ${idx === 0 ? 'text-white' : 'text-slate-500'}`}>
                    {entry}
                  </p>
                ))}
              </div>
            </div>

            <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <h3 className="font-bold mb-2 text-slate-400 text-sm tracking-wider uppercase">Your Vitality</h3>
              <div className="w-full h-4 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 transition-all duration-300" style={{ width: `${heroHp}%` }}></div>
              </div>
              <p className="text-right text-xs mt-1 text-slate-400" aria-label="Player HP">{heroHp} / 100 HP</p>
            </div>
          </div>
        )}

        {tab === 'store' && (
          <div className="space-y-4 animate-fade-in" aria-label="Store Screen">
            <h2 className="text-2xl font-bold text-center text-emerald-400 mb-6">Gem Store</h2>
            {[
              { id: 'small', gems: 50, price: '$4.99' },
              { id: 'medium', gems: 120, price: '$9.99' },
              { id: 'large', gems: 300, price: '$19.99' }
            ].map(pkg => (
              <div key={pkg.id} className="flex justify-between items-center bg-slate-800 p-4 rounded-xl border border-slate-700">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💎</span>
                  <div>
                    <h3 className="font-bold">{pkg.gems} Gems</h3>
                    <p className="text-xs text-slate-400">Instant Delivery</p>
                  </div>
                </div>
                <button
                  aria-label={`Buy ${pkg.gems} gems`}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg font-bold">
                  {pkg.price}
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'profile' && (
          <div className="space-y-4 animate-fade-in" aria-label="Profile Screen">
            <div className="text-center p-6 pb-2">
              <div className="w-24 h-24 mx-auto bg-blue-500 rounded-full flex items-center justify-center text-4xl mb-4 border-4 border-slate-800 shadow-xl">
                🧙‍♂️
              </div>
              <h2 className="text-2xl font-bold">Nexus Hero</h2>
              <p className="text-blue-400">Level 5 Mage</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800 p-4 rounded-xl text-center border border-slate-700">
                <p className="text-slate-400 text-xs uppercase mb-1">Attack</p>
                <p className="text-xl font-bold text-red-400">15 ⚔️</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-xl text-center border border-slate-700">
                <p className="text-slate-400 text-xs uppercase mb-1">Defense</p>
                <p className="text-xl font-bold text-blue-400">5 🛡️</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="flex justify-around items-center p-3 bg-slate-900 border-t border-slate-800 pb-safe">
        <button
          aria-label="Combat Tab"
          onClick={() => setTab('combat')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${tab === 'combat' ? 'text-red-500' : 'text-slate-500 hover:text-slate-300'}`}>
          <Sword size={24} />
          <span className="text-[10px] uppercase font-bold tracking-wider">Combat</span>
        </button>
        <button
          aria-label="Store Tab"
          onClick={() => setTab('store')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${tab === 'store' ? 'text-emerald-500' : 'text-slate-500 hover:text-slate-300'}`}>
          <Store size={24} />
          <span className="text-[10px] uppercase font-bold tracking-wider">Store</span>
        </button>
        <button
          aria-label="Profile Tab"
          onClick={() => setTab('profile')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${tab === 'profile' ? 'text-blue-500' : 'text-slate-500 hover:text-slate-300'}`}>
          <User size={24} />
          <span className="text-[10px] uppercase font-bold tracking-wider">Profile</span>
        </button>
      </nav>
    </div>
  );
}
