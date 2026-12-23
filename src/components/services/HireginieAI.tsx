export default function HireginieAI({ serif }: { serif: string }) {
  return (
    <section id="hireginie-ai" className="hai relative overflow-hidden py-16 lg:py-[110px]" style={{ scrollMarginTop: 110 }}>
      <style>{`
        .hai{background:linear-gradient(180deg,#fff,#fbf6f7)}
        .hai-orb{position:absolute;border-radius:9999px;filter:blur(70px);pointer-events:none;animation:hai-drift 14s ease-in-out infinite alternate}
        .hai-orb.a{width:360px;height:360px;left:12%;top:-10%;background:rgba(185,55,67,.16)}
        .hai-orb.b{width:420px;height:420px;right:10%;bottom:-20%;background:rgba(77,109,138,.2);animation-delay:-7s}
        @keyframes hai-drift{to{transform:translate(70px,40px) scale(1.15)}}
        @media (prefers-reduced-motion:reduce){.hai-orb{animation:none}}
      `}</style>
      <div className="hai-orb a" aria-hidden />
      <div className="hai-orb b" aria-hidden />
      <div className="pw relative text-center">
        <span className="inline-block rounded-lg border border-[#b93743]/40 bg-white px-4 py-1.5 text-[13px] font-semibold text-[#b93743]">Coming Soon</span>
        <h2 className="mt-5 text-[34px] font-medium leading-[1.1] text-[#3b252a] lg:text-[48px]" style={{ fontFamily: serif }}>
          Hireginie<span style={{ color: "#4D6D8A" }}>.ai</span>
        </h2>
        <p className="mt-3 text-[18px] font-medium text-[#4D6D8A]">Our AI First Talent Marketplace</p>
        <p className="mx-auto mt-4 max-w-[520px] text-[16px] leading-[1.7] text-[#555]">
          An AI-powered platform that brings businesses, talent and partners together for faster hiring and seamless collaboration.
        </p>
      </div>
    </section>
  );
}
