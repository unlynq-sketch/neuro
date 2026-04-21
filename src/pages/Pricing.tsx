import { Link } from 'react-router-dom';

export default function Pricing() {
  return (
    <div className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_center,_#111115_0%,_#0A0A0B_100%)] flex flex-col items-center py-20 px-6 scrollbar-hide">
      <div className="max-w-4xl w-full text-center mb-16">
        <h1 className="text-5xl font-light tracking-[-0.05em] text-white mb-6">Simple, transparent pricing.</h1>
        <p className="text-white/50 text-lg font-light max-w-xl mx-auto">
          Start for free, upgrade when your neural network expands. All plans include end-to-end encryption.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl pb-20">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-10 flex flex-col">
          <h2 className="text-2xl font-light text-white mb-2">Standard</h2>
          <div className="text-4xl font-light text-white mb-6">$0<span className="text-lg text-white/40">/mo</span></div>
          <p className="text-white/50 text-sm mb-8 font-light leading-relaxed">
            Perfect for casual thought logging and basic task tracking. Local storage only.
          </p>
          <ul className="space-y-4 mb-10 flex-1 text-sm font-light text-white/70">
            <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-white/20" /> Up to 500 neural nodes</li>
            <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-white/20" /> Voice and Text Input</li>
            <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-white/20" /> Native browser talk-back</li>
            <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-white/20" /> English & Hindi Support</li>
          </ul>
          <Link to="/" className="w-full py-3 rounded-xl border border-white/20 text-center text-sm font-light hover:bg-white/5 transition-colors text-white block">Start Free</Link>
        </div>

        <div className="bg-white/10 border border-white/20 rounded-2xl p-10 flex flex-col relative shadow-[0_0_40px_rgba(255,255,255,0.05)]">
          <div className="absolute top-0 right-10 transform -translate-y-1/2 bg-white text-black px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-semibold">Recommended</div>
          <h2 className="text-2xl font-light text-white mb-2">Neuro Pro</h2>
          <div className="text-4xl font-light text-white mb-6">$10<span className="text-lg text-white/40">/mo</span></div>
          <p className="text-white/50 text-sm mb-8 font-light leading-relaxed">
            For power users who need infinite memory retention and secure cloud syncing.
          </p>
          <ul className="space-y-4 mb-10 flex-1 text-sm font-light text-white/90">
            <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-white" /> Infinite neural nodes</li>
            <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-white" /> End-to-end encrypted cloud sync</li>
            <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-white" /> Advanced AI insight extraction</li>
            <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-white" /> Priority processing speed</li>
          </ul>
          <button className="w-full py-3 rounded-xl bg-white text-black text-center text-sm font-medium hover:bg-white/90 transition-colors">Upgrade to Pro</button>
        </div>
      </div>
    </div>
  );
}
