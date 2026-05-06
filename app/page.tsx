export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Startup Benchmarking
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Compare Your Startup Metrics to Peers
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Anonymously submit your MRR, churn, and CAC. Get instant benchmark reports showing how you stack up against companies at your stage and in your industry.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Benchmark Access — $25/mo
        </a>
        <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. 100% anonymous submissions.</p>
      </section>

      {/* Metrics highlight */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { label: "MRR Growth", value: "Percentile rank vs peers" },
          { label: "Churn Rate", value: "Stage-adjusted benchmarks" },
          { label: "CAC Ratio", value: "Industry comparisons" }
        ].map((item) => (
          <div key={item.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-center">
            <div className="text-[#58a6ff] font-semibold text-sm mb-1">{item.label}</div>
            <div className="text-[#8b949e] text-xs">{item.value}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$25</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited metric submissions",
              "Full benchmark comparison reports",
              "Filter by stage & industry",
              "Percentile rankings for MRR, churn, CAC",
              "Monthly updated benchmark data"
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Start Benchmarking
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "Is my data really anonymous?",
              a: "Yes. We never collect company names, emails, or identifying information with your metrics. Submissions are stored with only stage and industry tags."
            },
            {
              q: "How are benchmarks calculated?",
              a: "We aggregate anonymized submissions and compute percentile distributions per stage (pre-seed, seed, Series A+) and industry vertical, updated monthly."
            },
            {
              q: "Can I cancel anytime?",
              a: "Absolutely. Cancel your subscription at any time from your billing portal. No contracts, no questions asked."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} Startup Metrics Benchmark Tool. All rights reserved.
      </footer>
    </main>
  );
}
