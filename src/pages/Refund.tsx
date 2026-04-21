export default function Refund() {
  return (
    <div className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_center,_#111115_0%,_#0A0A0B_100%)] scrollbar-hide py-20 px-6">
      <div className="max-w-3xl mx-auto bg-black/40 border border-white/5 rounded-2xl p-12 backdrop-blur-sm shadow-2xl mb-20">
        <h1 className="text-4xl font-light tracking-[-0.05em] text-white mb-8">Refund Policy</h1>
        <div className="space-y-6 text-sm font-light text-white/60 leading-relaxed">
          <p>Last updated: April 21, 2026</p>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">1. Standard 14-Day Refund</h2>
            <p>We want you to be completely satisfied with Neuro Pro. If for any reason you are not completely satisfied with your subscription, you may request a full refund within the first 14 days of your initial purchase. No questions asked.</p>
          </section>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">2. Recurring Subscriptions</h2>
            <p>For monthly subscriptions past the initial 14-day window, we do not offer prorated refunds. You may cancel your subscription at any time, and you will retain access to Neuro Pro features until the end of your current billing cycle.</p>
          </section>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">3. How to Request</h2>
            <p>To request a refund, simply send an email from the account associated with your purchase to support@neuro-app.com with your receipt identifier. Refunds are processed back to the original payment method within 5-10 business days.</p>
          </section>
          <section>
            <h2 className="text-lg text-white mb-3 mt-8">4. Abuse of Policy</h2>
            <p>We reserve the right to refuse refunds to anyone who abuses this policy, such as repeatedly purchasing and requesting refunds.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
