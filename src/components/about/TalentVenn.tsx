// Three joined circles with Hireginie's red mark where they meet.
export default function TalentVenn() {
  const t = "#3b252a";
  return (
    <svg viewBox="0 0 500 420" role="img" aria-label="Hireginie sits where business, human potential and technology meet" className="mx-auto h-auto w-full max-w-[520px]">
      <circle cx={250} cy={135} r="130" fill="#b93743" fillOpacity="0.1" stroke="#b93743" strokeOpacity="0.55" strokeWidth="1.5" />
      <circle cx={168} cy={275} r="130" fill="#b93743" fillOpacity="0.16" stroke="#b93743" strokeOpacity="0.8" strokeWidth="1.5" />
      <circle cx={332} cy={275} r="130" fill="#4b4548" fillOpacity="0.12" stroke="#4b4548" strokeOpacity="0.6" strokeWidth="1.5" />
      <g textAnchor="middle" fill={t} fontSize="22" fontWeight="600">
        <text x="250" y="88">Business</text>
        <text x="250" y="114">excellence</text>
        <text x="112" y="283">Human</text>
        <text x="112" y="309">potential</text>
        <text x="392" y="283">Intelligent</text>
        <text x="392" y="309">recruitment</text>
      </g>
      {/* only the red mark: the left 61px of the 216x70 logo */}
      <svg x="224" y="187" width="52" height="60" viewBox="0 0 61 70" overflow="hidden">
        <image href="/logo/hireginiemasterlogos/logo-b.png" width="216" height="70" />
      </svg>
    </svg>
  );
}
