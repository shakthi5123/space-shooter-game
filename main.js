export default function SpaceShooterGame() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold mb-6 text-cyan-400">
        Space Shooter
      </h1>

      <div className="bg-zinc-900 border border-cyan-500/30 rounded-3xl p-8 w-full max-w-4xl shadow-2xl">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Defend The Galaxy 🚀
            </h2>

            <p className="text-zinc-400 leading-8 mb-6">
              A futuristic arcade shooter built using React and Tailwind CSS.
              Dodge enemy attacks, destroy alien ships, and survive as long as possible.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button className="bg-cyan-500 hover:bg-cyan-600 transition px-6 py-3 rounded-2xl font-semibold">
                Start Game
              </button>

              <button className="border border-zinc-700 hover:bg-zinc-800 transition px-6 py-3 rounded-2xl font-semibold">
                Leaderboard
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="bg-zinc-800 rounded-2xl p-4 text-center">
                <h3 className="text-2xl font-bold text-cyan-400">120+</h3>
                <p className="text-sm text-zinc-400 mt-1">Levels</p>
              </div>

              <div className="bg-zinc-800 rounded-2xl p-4 text-center">
                <h3 className="text-2xl font-bold text-pink-400">50+</h3>
                <p className="text-sm text-zinc-400 mt-1">Weapons</p>
              </div>

              <div className="bg-zinc-800 rounded-2xl p-4 text-center">
                <h3 className="text-2xl font-bold text-yellow-400">∞</h3>
                <p className="text-sm text-zinc-400 mt-1">Action</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full" />

            <div className="relative bg-zinc-950 border border-cyan-500/20 rounded-3xl p-10 w-full max-w-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-zinc-400 text-sm">Score</p>
                  <h2 className="text-3xl font-bold">12,450</h2>
                </div>

                <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm">
                  Online
                </div>
              </div>

              <div className="bg-zinc-900 rounded-2xl h-64 flex items-center justify-center border border-zinc-800 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.08)_1px,_transparent_1px)] bg-[size:20px_20px]" />

                <div className="text-7xl animate-bounce relative z-10">
                  🚀
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-6">
                <div className="bg-zinc-800 rounded-xl p-3 text-center">
                  <p className="text-zinc-400 text-sm">Health</p>
                  <h3 className="font-bold text-green-400">98%</h3>
                </div>

                <div className="bg-zinc-800 rounded-xl p-3 text-center">
                  <p className="text-zinc-400 text-sm">Ammo</p>
                  <h3 className="font-bold text-yellow-400">240</h3>
                </div>

                <div className="bg-zinc-800 rounded-xl p-3 text-center">
                  <p className="text-zinc-400 text-sm">Enemies</p>
                  <h3 className="font-bold text-red-400">18</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-zinc-500 mt-10 text-center max-w-2xl leading-7">
        Next Step: Add keyboard movement, bullets, enemy spawning,
        collision detection, score system, and game-over logic using React state and hooks.
      </p>
    </div>
  );
}
