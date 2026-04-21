export default function Privacy() {
  return (
    <div className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_center,_#111115_0%,_#0A0A0B_100%)] scrollbar-hide py-20 px-6">
      <div className="max-w-3xl mx-auto bg-black/40 border border-white/5 rounded-2xl p-12 backdrop-blur-sm shadow-2xl mb-20">
        <h1 className="text-4xl font-light tracking-[-0.05em] text-white mb-8">Privacy Policy</h1>
        <div className="space-y-6 text-sm font-light text-white/60 leading-relaxed">
          <p>Last updated: April 21, 2026</p>
          <p>Your privacy is not a feature at Neuro; it is the entire foundation. We believe your thoughts belong exclusively to you.</p>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">1. Information Collection</h2>
            <p><strong>Standard Mode:</strong> In standard mode, your data (thoughts, tasks, node structures) is securely processed by our AI endpoints but stored entirely in your local browser storage if you are on a free plan. We do not retain these records in a centralized database unless you explicitly activate a Pro Sync plan.</p>
            <p className="mt-4"><strong>Strict / Zero-Retention:</strong> If enabled, maximum anonymity is forced. Audio is processed natively on your device or via ephemeral APIs and immediately discarded. PII is redacted locally before any data leaves your client. We do not aggregate your usage.</p>
          </section>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">2. Third-Party Access</h2>
            <p>We use Gemini AI for raw cognitive processing. We do not allow third-party language models to use your personal node data to train base models. We do not sell your personal data to ad networks, data brokers, or intelligence corporations.</p>
          </section>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">3. Cookies & Tracking</h2>
            <p>We use local storage (specifically <code>neuro_nodes</code>, <code>neuro_settings</code>, etc.) essentially as technical cookies to remember your state. We do not use cross-site tracking cookies to monitor your behavior outside this application.</p>
          </section>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">4. Data Deletion</h2>
            <p>You can erase your entire existence on our platform simply by clearing your browser data or clicking "Delete All" in your settings. Because we don't hold the data in standard mode, there is nothing to request deletion of.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
