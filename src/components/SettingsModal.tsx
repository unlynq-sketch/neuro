import { useApp } from '../store';
import { X, Shield, Star } from 'lucide-react';

export function SettingsModal({ onClose }: { onClose: () => void }) {
  const { settings, updateSettings } = useApp();

  return (
    <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6">
      <div className="bg-[#0A0A0B] border border-white/10 rounded-2xl w-full max-w-md p-8 relative shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
        
        <h2 className="text-[22px] font-light tracking-[-0.05em] text-[#E0E0E0] mb-8">Preferences</h2>
        
        <div className="space-y-8">
          {/* Subscription Section */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Star size={16} className="text-white" />
              <h3 className="text-[11px] uppercase tracking-[0.15em] text-white/60">Subscription</h3>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => updateSettings({ subscription: 'free' })}
                className={`flex-1 py-3 px-4 rounded-xl border transition-all text-sm font-light ${
                  settings.subscription === 'free' 
                    ? 'border-white/30 bg-white/5 text-white' 
                    : 'border-white/10 text-white/40 hover:border-white/20'
                }`}
              >
                Standard
              </button>
              <button 
                onClick={() => updateSettings({ subscription: 'pro' })}
                className={`flex-1 py-3 px-4 rounded-xl border transition-all text-sm font-light ${
                  settings.subscription === 'pro' 
                    ? 'border-white bg-white/10 text-white' 
                    : 'border-white/10 text-white/40 hover:border-white/20'
                }`}
              >
                Neuro Pro
              </button>
            </div>
            {settings.subscription === 'pro' && (
              <p className="text-[11px] text-white/40 mt-3 font-light">
                Pro active. Unlimited thoughts, lifetime memory retention.
              </p>
            )}
          </section>

          {/* Privacy Section */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Shield size={16} className="text-white" />
              <h3 className="text-[11px] uppercase tracking-[0.15em] text-white/60">Privacy & Data</h3>
            </div>
            
            <div className="space-y-3">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="mt-0.5 relative">
                  <input 
                    type="radio" 
                    name="privacy" 
                    className="opacity-0 absolute"
                    checked={settings.privacyMode === 'standard'}
                    onChange={() => updateSettings({ privacyMode: 'standard' })}
                  />
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${settings.privacyMode === 'standard' ? 'border-white' : 'border-white/20'}`}>
                    {settings.privacyMode === 'standard' && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </div>
                <div>
                  <div className="text-[14px] text-white/90 group-hover:text-white transition-colors">Standard Sync</div>
                  <div className="text-[12px] text-white/50 mt-0.5 leading-relaxed font-light">
                    Voice interactions and thoughts are processed in the cloud for faster response times.
                  </div>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="mt-0.5 relative">
                  <input 
                    type="radio" 
                    name="privacy" 
                    className="opacity-0 absolute"
                    checked={settings.privacyMode === 'strict'}
                    onChange={() => updateSettings({ privacyMode: 'strict' })}
                  />
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${settings.privacyMode === 'strict' ? 'border-white' : 'border-white/20'}`}>
                    {settings.privacyMode === 'strict' && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </div>
                <div>
                  <div className="text-[14px] text-white/90 group-hover:text-white transition-colors">Strict / Zero-Retention</div>
                  <div className="text-[12px] text-white/50 mt-0.5 leading-relaxed font-light">
                    Maximum anonymity. Audio isn't stored. Personal identifying info is redacted before processing.
                  </div>
                </div>
              </label>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
