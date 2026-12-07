import type { CSSProperties, ReactNode } from "react";

// TODO-CLEANUP: dummy people. Replace the 80 names, roles, cities and the initials circles with the real team and their photos.
const NAMES = (
  "Aarti S,Nisha V,Pooja I,Meera J,Farah K,Divya N,Kavita R,Sana A,Ritu S,Anjali D," +
  "Tanvi K,Heena P,Rekha M,Swati G,Neha B,Komal T,Isha C,Payal R,Sneha L,Rashmi H," +
  "Mansi D,Juhi A,Preeti N,Shalini K,Deepa V,Lata S,Archana P,Bhavna J,Charu M,Disha R," +
  "Esha T,Falguni B,Gauri K,Hina Z,Indu S,Jaya P,Kiran A,Lavanya R,Madhu G,Namrata D," +
  "Ojaswi H,Pallavi C,Radhika N,Seema T,Trisha M,Uma K,Vidya B,Yamini S,Zoya F,Anita L," +
  "Bindu R,Chitra V,Dolly P,Ekta S,Gita M,Hema J,Ira K,Jyoti D,Kriti A,Leela B," +
  "Mamta N,Nandini G,Om Prabha S,Poonam T,Rani C,Sushma H,Tara R,Urvi P,Vaishali K,Warda S," +
  "Aditi M,Bharti L,Chandni V,Dhara J,Gunjan A,Harini P,Jasmeet K,Lalita D,Minal S,Sapna R"
).split(",");

const ROLES = [
  { r: "Recruiter, IT", d: "Finds product and engineering talent for fast growing startups." },
  { r: "Talent Partner", d: "Runs hiring end to end for our non-IT clients." },
  { r: "Sourcing Specialist", d: "Builds candidate pipelines before a role is even opened." },
  { r: "Executive Search", d: "Handles confidential CXO and leadership searches." },
  { r: "Client Success", d: "Keeps every client brief clear and every shortlist on track." },
  { r: "Recruiter, BFSI", d: "Hires for banks, NBFCs, insurance and fintech teams." },
  { r: "Training Lead", d: "Teaches our Beyond Bias batches how to recruit from home." },
  { r: "Employer of Record", d: "Looks after payroll and compliance for companies hiring in India." },
  { r: "Reference Checks", d: "Gets honest, confidential feedback before key hires." },
  { r: "Volume Hiring", d: "Hires hundreds of people a month for large teams." },
];
const CITIES = ["Pune", "Lucknow", "Kochi", "Jaipur", "Bhopal", "Bengaluru", "Hyderabad", "Indore", "Patna", "Kolkata", "Nagpur", "Surat", "Chennai", "Ranchi"];
const TINTS = [["#fbe3e6", "#f6c9cf"], ["#f4f4f5", "#dcdce0"], ["#fdeef0", "#f8d9dd"], ["#ececee", "#d2d2d7"], ["#fdf6f7", "#f3d5da"]];

const PEOPLE = NAMES.map((n, i) => ({
  n,
  ...ROLES[(i * 7) % ROLES.length],
  c: CITIES[(i * 5) % CITIES.length],
  g: TINTS[(i * 3) % TINTS.length],
}));


// TODO-CLEANUP: drawn stand-in faces. Replace with each person's real webcam style photo.
const SKIN = ["#f1c9a5", "#e0a97e", "#c98a5b", "#a96a3f", "#8a5232"];
const HAIR = ["#2b1b17", "#3d2618", "#5a3a22", "#1c1c1f", "#6b4a2e"];
const TOP = ["#5f5a5d", "#e58a94", "#4b4548", "#8a7a7e", "#b93743", "#6b5a5d", "#3b252a", "#f3d5da"];

function Face({ i, size = 100 }: { i: number; size?: number }) {
  const skin = SKIN[(i * 3) % SKIN.length], hair = HAIR[(i * 7) % HAIR.length], top = TOP[(i * 5) % TOP.length];
  const style = i % 4; // 0 long, 1 bun, 2 bob, 3 tied back
  return (
    <svg viewBox="-24 8 148 83" width={size} height={size} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {style === 0 && <path d="M26 52c-2-26 12-36 24-36s26 10 24 36c-1 14 3 26 3 34H23c0-8 4-20 3-34z" fill={hair} />}
      {style === 1 && <circle cx="50" cy="15" r="9" fill={hair} />}
      {style === 2 && <path d="M27 50c-2-24 10-34 23-34s25 10 23 34c0 8 2 14 2 18H25c0-4 2-10 2-18z" fill={hair} />}
      <path d="M12 100c0-18 14-27 38-27s38 9 38 27z" fill={top} />
      <rect x="44" y="60" width="12" height="16" rx="5" fill={skin} />
      <ellipse cx="50" cy="45" rx="17" ry="20" fill={skin} />
      {style !== 3 ? <path d="M33 42c2-14 10-19 17-19s15 5 17 19c-5-6-11-9-17-9s-12 3-17 9z" fill={hair} /> : <path d="M33 44c0-16 8-22 17-22s17 6 17 22c-4-8-10-11-17-11s-13 3-17 11z" fill={hair} />}
      <circle cx="43.5" cy="47" r="1.6" fill="#3b252a" /><circle cx="56.5" cy="47" r="1.6" fill="#3b252a" />
      <path d="M44 55c3 3 9 3 12 0" stroke="#7a3b3b" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

const COLS_LG = 10;
const COLS_SM = 5;
const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2);

// Where the card opens: sideways it stays inside the window, and the first rows open downwards.
function place(i: number) {
  const lg = i % COLS_LG, sm = i % COLS_SM;
  const side = (c: number, cols: number, p: string) =>
    c < 2 ? `${p}left-0 ${p}right-auto ${p}translate-x-0` : c >= cols - 2 ? `${p}right-0 ${p}left-auto ${p}translate-x-0` : `${p}left-1/2 ${p}right-auto ${p}-translate-x-1/2`;
  const v = Math.floor(i / COLS_LG) < 3 ? "top-full mt-2" : "bottom-full mb-2";
  return `${v} ${side(sm, COLS_SM, "")} ${side(lg, COLS_LG, "lg:")}`;
}


export default function TeamMeeting({ hd, title = "A team of 80+, working as one", sub = "Recruiters, sourcers and specialists across India, each with their own background and craft, bringing depth, discipline and care to every search.", sides = false, eyebrow, footer, after, sideLeft, className = "bg-white py-16 lg:py-[88px]", speaker = true }: { speaker?: boolean; hd: CSSProperties; footer?: ReactNode; after?: ReactNode; sideLeft?: ReactNode; className?: string; title?: string; sub?: string; sides?: boolean; eyebrow?: string }) {
  return (
    <section className={className}>
      <div className="pw">
        {eyebrow && <p className="mb-3 text-center font-mono text-[12px] uppercase tracking-[0.16em] text-[#b93743]">{eyebrow}</p>}
        <h2 style={hd} className={`text-center font-semibold ${eyebrow ? "text-[30px] leading-[40px] lg:text-[42px] lg:leading-[54px]" : "text-[28px] leading-[44px] lg:text-[34px]"}`}>
          {title}
        </h2>
        <p className="mx-auto mt-[22px] max-w-[660px] text-center text-[17px] text-[#333] lg:text-[19px] lg:leading-[30px]">
          {sub}
        </p>
        {footer}

        {/* The meeting window */}
        <div className={`relative mx-auto mt-9 ${sides ? "max-w-[720px] min-[1440px]:max-w-[940px]" : "max-w-[940px]"}`}>
          {sides && (
            <>
              <div className="absolute right-[calc(100%+24px)] top-1/2 hidden w-[190px] -translate-y-1/2 text-right min-[1200px]:block min-[1440px]:right-[calc(100%+36px)] min-[1440px]:w-[200px]">
                <span className="ml-auto block h-px w-10 bg-[#b93743]" />
                <p style={hd} className="mt-4 text-[24px] font-semibold leading-[34px] text-[#3b252a]">We work from different places.</p>
                {sideLeft}
              </div>
              <div className="absolute left-[calc(100%+24px)] top-1/2 hidden w-[190px] -translate-y-1/2 min-[1200px]:block min-[1440px]:left-[calc(100%+36px)] min-[1440px]:w-[200px]">
                <span className="block h-px w-10 bg-[#b93743]" />
                <p style={hd} className="mt-4 text-[24px] font-semibold leading-[34px] text-[#3b252a]">We work towards the same thing.</p>
                <p className="mt-3 text-[14px] leading-[22px] text-[#5f5a5d]">Creating someone&rsquo;s next opportunity.</p>
              </div>
            </>
          )}
        {/* Laptop lid */}
        <div className="relative rounded-t-[20px] rounded-b-[6px] bg-[#2b2e35] p-[10px] pt-[16px] shadow-[0_40px_70px_-36px_rgba(43,46,53,0.6)]">
        <span className="absolute left-1/2 top-[6px] h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-[#555a64]" />
        <div className="rounded-[8px] border border-[#e4e4e7] bg-[#f6f6f7] p-2.5 font-mono [background-image:linear-gradient(rgba(95,104,119,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(95,104,119,0.045)_1px,transparent_1px)] [background-size:16px_16px] sm:p-3">
          <div className="flex items-center justify-between px-1 pb-2 text-[10px] uppercase tracking-[0.12em] text-[#6b5b5f]">
            <b className="font-medium text-[#3b252a]">Hireginie team</b>
            <span>80+ specialists</span>
          </div>

          <div className="grid grid-cols-5 gap-[3px] lg:grid-cols-10">
            {PEOPLE.map((p, i) => (
              <div key={p.n} tabIndex={0} aria-label={`${p.n}, ${p.r}, ${p.c}`} className="group/tile relative aspect-[16/9] outline-none hover:z-30 focus:z-30">
                <div
                  className={`absolute inset-0 overflow-hidden rounded-[4px] border [&_svg]:saturate-[.55] [&_svg]:brightness-[.97] transition-all duration-200 group-hover/tile:scale-[1.25] group-hover/tile:border-[#5f5a5d] group-hover/tile:shadow-[0_0_14px_rgba(95,104,119,0.55)] group-focus/tile:scale-[1.25] group-focus/tile:border-[#5f5a5d] ${speaker && i === 23 ? "border-[#5f5a5d] shadow-[0_0_0_1px_#5f5a5d,0_0_10px_rgba(95,104,119,0.5)]" : "border-white/70"}`}
                  style={{ background: "linear-gradient(160deg,#f3f4f6,#e4e4e7)" }}
                >
                  <Face i={i} />
                  <span className="absolute bottom-[3px] left-[3px] hidden max-w-[calc(100%-6px)] items-center gap-[3px] truncate rounded-[2px] bg-[#3b252a]/60 px-[3px] text-[6px] leading-[8px] text-white backdrop-blur-sm sm:flex">
                    {i % 4 === 1 && (
                      <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M4 4l16 16" /></svg>
                    )}
                    {p.n}
                  </span>
                </div>

                {/* Opens on hover or tap: just who they are */}
                <div className={`pointer-events-none invisible absolute z-40 flex w-[190px] items-center gap-3 rounded-xl border border-[#5f5a5d] bg-white p-3 opacity-0 shadow-[0_20px_40px_-16px_rgba(59,37,42,0.4)] transition-opacity duration-200 group-hover/tile:visible group-hover/tile:opacity-100 group-focus/tile:visible group-focus/tile:opacity-100 ${place(i)}`}>
                  <span className="relative h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full" style={{ background: `linear-gradient(145deg, ${p.g[0]}, ${p.g[1]})` }}><Face i={i} /></span>
                  <div className="min-w-0">
                    <b className="block truncate text-[14px] leading-[18px] text-[#3b252a]">{p.n}</b>
                    <span className="block text-[12px] leading-[16px] text-[#5f5a5d]">{p.r}</span>
                    <span className="block text-[12px] leading-[16px] text-[#6b5b5f]">{p.c}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Meet style call controls */}
          <div className="mt-3 flex items-center justify-center gap-2">
            {[
              <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
              <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10l5-3v10l-5-3z" /></>,
              <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M9 11.5a2 2 0 1 0 0 1M15 11.5a2 2 0 1 0 0 1" /></>,
              <><circle cx="12" cy="12" r="9" /><path d="M8.5 14c1 1.5 2.2 2.2 3.5 2.2s2.5-.7 3.5-2.2M9 9.5h.01M15 9.5h.01" /></>,
              <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M12 8v5M9.5 10.5L12 8l2.5 2.5M8 20h8" /></>,
              <><path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11V6a1.5 1.5 0 0 1 3 0v8c0 4-2.5 6-5.5 6S7 18 6 15l-1.5-3.5a1.4 1.4 0 0 1 2.4-1.2L8 12" /></>,
              <><circle cx="12" cy="5" r="1.2" /><circle cx="12" cy="12" r="1.2" /><circle cx="12" cy="19" r="1.2" /></>,
            ].map((p, k) => (
              <span key={k} className="grid h-8 w-8 place-items-center rounded-full border border-[#e4e4e7] bg-white text-[#3b252a]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{p}</svg>
              </span>
            ))}
            <span className="ml-1 grid h-8 w-12 place-items-center rounded-full bg-[#d93025] text-white" aria-label="Leave call">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 9c-3.3 0-6.3 1-8.3 2.7-.5.5-.6 1.200-.2 1.800l1.300 1.900c.4.500 1 .6 1.500.3l2.400-1.300c.4-.2.600-.6.600-1v-1.600c1.400-.4 2.800-.4 4.200 0V14c0 .4.200.8.600 1l2.400 1.300c.5.300 1.100.2 1.500-.3l1.300-1.900c.4-.6.300-1.300-.2-1.800C18.300 10 15.300 9 12 9z" /></svg>
            </span>
          </div>
        </div>
        </div>
        {/* Laptop base */}
        <div className="relative mx-[-3%] h-[14px] rounded-b-[16px] bg-gradient-to-b from-[#dfe2e7] to-[#b4b8c0] shadow-[0_18px_30px_-16px_rgba(43,46,53,0.5)]">
          <span className="absolute left-1/2 top-0 h-[5px] w-[110px] -translate-x-1/2 rounded-b-[8px] bg-[#a3a8b1]" />
        </div>
        </div>
        {after}
      </div>
    </section>
  );
}
