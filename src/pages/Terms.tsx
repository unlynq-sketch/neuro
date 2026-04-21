export default function Terms() {
  return (
    <div className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_center,_#111115_0%,_#0A0A0B_100%)] scrollbar-hide py-20 px-6">
      <div className="max-w-3xl mx-auto bg-black/40 border border-white/5 rounded-2xl p-12 backdrop-blur-sm shadow-2xl mb-20">
        <h1 className="text-4xl font-light tracking-[-0.05em] text-white mb-8">Terms of Service</h1>
        <div className="space-y-6 text-sm font-light text-white/60 leading-relaxed">
          <p>Last updated: April 21, 2026</p>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">1. Acceptance of Terms</h2>
            <p>By accessing and using Neuro ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. The Service is provided "as is" and your use of the Service is entirely at your own risk. If you do not agree to these terms, simply do not use the application.</p>
          </section>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">2. Description of Service</h2>
            <p>Neuro is a minimalist, AI-powered productivity interface built to capture thoughts, goals, and tasks dynamically. We offer both a Free standard tier operating locally, and a Pro tier requiring recurring payments.</p>
          </section>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">3. Use of Service</h2>
            <p>You must not misuse the Service. You agree to use it only for its intended purpose: as a private neural connection and productivity tool. You may not attempt to reverse engineer, disrupt, or exploit the APIs providing the artificial intelligence processing.</p>
          </section>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">4. Intellectual Property</h2>
            <p>The Service and its original content, features, and visual neuro-network rendering are owned by Neuro and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.</p>
          </section>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">5. Termination</h2>
            <p>We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the Service will immediately cease.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
