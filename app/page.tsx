export default function Home() {
  const nodes = [
    {
      id: 1,
      title: "User Goal",
      subtitle: "Launch AI Startup",
      x: 500,
      y: 80,
      status: "active",
    },
    {
      id: 2,
      title: "Research Agent",
      subtitle: "Market Analysis",
      x: 180,
      y: 260,
      status: "running",
    },
    {
      id: 3,
      title: "Product Agent",
      subtitle: "MVP Planning",
      x: 500,
      y: 260,
      status: "running",
    },
    {
      id: 4,
      title: "Growth Agent",
      subtitle: "User Acquisition",
      x: 820,
      y: 260,
      status: "idle",
    },
  ];

  const connections = [
    [1, 2],
    [1, 3],
    [1, 4],
  ];

  const getNode = (id: number) =>
    nodes.find((node) => node.id === id);

  return (
    <main className="w-full h-screen bg-black overflow-hidden text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,255,255,0.12),transparent_40%)]" />

      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-6 border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Delegation
            <span className="text-cyan-400">OS</span>
          </h1>

          <p className="text-sm text-zinc-400 mt-1">
            Operating System for Autonomous AI Work
          </p>
        </div>

        <button className="px-5 py-3 rounded-2xl bg-cyan-400 text-black font-semibold">
          Deploy Workflow
        </button>
      </div>

      <div className="absolute inset-0 mt-24">
        <svg className="absolute inset-0 w-full h-full">
          {connections.map(([fromId, toId], idx) => {
            const from = getNode(fromId);
            const to = getNode(toId);

            if (!from || !to) return null;

            return (
              <line
                key={idx}
                x1={from.x + 110}
                y1={from.y + 90}
                x2={to.x + 110}
                y2={to.y}
                stroke="rgba(0,255,255,0.25)"
                strokeWidth="2"
              />
            );
          })}
        </svg>

        {nodes.map((node) => (
          <div
            key={node.id}
            className="absolute w-[220px] rounded-3xl border border-cyan-500/20 bg-zinc-950/80 backdrop-blur-xl p-5 shadow-2xl hover:scale-105 transition-all"
            style={{
              left: node.x,
              top: node.y,
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />

              <div className="text-[10px] uppercase tracking-widest text-zinc-500">
                {node.status}
              </div>
            </div>

            <h3 className="text-lg font-semibold">
              {node.title}
            </h3>

            <p className="text-sm text-zinc-400 mt-2">
              {node.subtitle}
            </p>

            <div className="mt-5 flex items-center justify-between text-xs text-zinc-500">
              <span>AI Worker</span>
              <span>Connected</span>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[700px] rounded-3xl border border-white/10 bg-black/60 backdrop-blur-2xl p-4 flex items-center gap-4">
        <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />

        <input
          className="flex-1 bg-transparent outline-none text-lg placeholder:text-zinc-500"
          placeholder="Delegate a goal..."
        />

        <button className="px-5 py-3 rounded-2xl bg-cyan-400 text-black font-semibold">
          Execute
        </button>
      </div>
    </main>
  );
}