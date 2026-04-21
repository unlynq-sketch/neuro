import { useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Analytics } from "@vercel/analytics/react";
import { AppProvider } from './store';
import { ChatInterface } from './components/ChatInterface';
import { Network3D } from './components/Network3D';
import { Shield } from 'lucide-react';

// Pages
import Pricing from './pages/Pricing';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Refund from './pages/Refund';

function Workspace() {
  return (
    <main className="flex-1 flex overflow-hidden">
      <div className="w-[400px] h-full flex-shrink-0 border-r border-white/5 bg-[#0A0A0B]">
        <ChatInterface />
      </div>
      <div className="flex-1 h-full relative bg-[radial-gradient(circle_at_center,_#111115_0%,_#0A0A0B_100%)]">
        <Network3D />
      </div>
    </main>
  );
}

export default function App() {
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  return (
    <AppProvider>
      <div className="flex flex-col w-full h-screen overflow-hidden bg-[#0A0A0B] text-[#E0E0E0] font-sans">
        
        <header className="flex items-center justify-between h-[64px] px-[40px] border-b border-white/5 shrink-0 z-50">
          <Link to="/" className="text-[22px] font-semibold tracking-[-0.05em] text-white decoration-none">neuro</Link>
          <div className="flex items-center gap-[32px]">
            <nav className="flex gap-[20px] text-[12px] text-white/50 tracking-[0.02em]">
              <Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link to="/refund" className="hover:text-white transition-colors">Refund</Link>
            </nav>
            <div className="flex gap-[24px] text-[12px] text-white/40 tracking-[0.05em] uppercase border-l border-white/10 pl-[32px]">
              <span>Pro Membership Active</span>
              <span className="flex items-center gap-2">
                <Shield size={12} /> Encrypted Node Sync
              </span>
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Workspace />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/refund" element={<Refund />} />
        </Routes>
        
        <Analytics />
      </div>
    </AppProvider>
  );
}
