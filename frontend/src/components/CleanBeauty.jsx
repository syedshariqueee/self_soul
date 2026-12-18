const badges = [
  {
    id: 'vegan', top: '100% VEGAN', bottom: 'INGREDIENTS',
    icon: <><path d="M50 70V43m0 18C37 61 31 52 31 40c12 0 20 7 19 21Zm0-8c0-13 8-21 20-23 1 12-6 21-20 23Z" /><path d="m37 47 13 14m14-24L50 53" /></>,
  },
  {
    id: 'cruelty', top: 'CRUELTY FREE', bottom: 'NO ANIMAL TESTING',
    icon: <><path d="M40 49c-8-10-9-20-4-21 5-1 9 11 11 20m4-1c0-13 3-23 8-22 6 2 1 16-2 24" /><path d="M39 49c-9 4-12 13-7 19 5 6 29 7 36-1 6-8-2-17-13-19-6-2-11-1-16 1Z" /><path d="M44 58h1m13 0h1m-9 6 3 2 3-2" /></>,
  },
  {
    id: 'eco', top: 'ECO FRIENDLY', bottom: 'ECO FRIENDLY',
    icon: <><path d="M50 65 34 49c-9-10 4-19 12-10l4 4 4-4c8-9 21 0 12 10Z" /><path d="M38 68c-9-3-15-11-15-21 8 1 14 5 19 12m20 9c9-3 15-11 15-21-8 1-14 5-19 12" /></>,
  },
  {
    id: 'paraben', top: 'NO PARABENS', bottom: 'NO MINERAL OILS',
    icon: <><path d="M43 30h14m-11 0v17L34 66c-2 4 0 7 5 7h22c5 0 7-3 5-7L54 47V30M39 60h22" /><circle cx="47" cy="65" r="2" /><circle cx="55" cy="56" r="2" /></>,
  },
  {
    id: 'sustainable', top: 'SUSTAINABLE', bottom: 'PRODUCTION',
    icon: <><circle cx="50" cy="50" r="22" /><ellipse cx="50" cy="50" rx="10" ry="22" /><path d="M28 50h44M32 39h36M32 61h36" /></>,
  },
];

function BeautyBadge({ badge }) {
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={`${badge.top} ${badge.bottom}`} className="h-full w-full">
      <defs>
        <path id={`${badge.id}-top`} d="M 15,50 A 35,35 0 0,1 85,50" />
        <path id={`${badge.id}-bottom`} d="M 13,50 A 37,37 0 0,0 87,50" />
      </defs>
      <circle cx="50" cy="50" r="49" fill="#004638" />
      <g fill="#F5E9D1" fontFamily="Montserrat, sans-serif" fontSize="7.2" fontWeight="600" letterSpacing="1.1" textAnchor="middle">
        <text><textPath href={`#${badge.id}-top`} startOffset="50%">{badge.top}</textPath></text>
        <text><textPath href={`#${badge.id}-bottom`} startOffset="50%">{badge.bottom}</textPath></text>
      </g>
      <g fill="none" stroke="#F5E9D1" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{badge.icon}</g>
    </svg>
  );
}

export default function CleanBeauty() {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 bg-[#E4D4B5] px-6 pb-10 pt-6 text-center text-[#1B3638] md:px-[7.1vw] lg:min-h-[376px]" aria-labelledby="clean-beauty-title">
      <h2 id="clean-beauty-title" className="bath-ritual-type text-[clamp(32px,3.82vw,55px)]" style={{ lineHeight: 1.62 }}>
        Clean Beauty<span className="font-['Montserrat',sans-serif]">,</span> It<span className="font-['Montserrat',sans-serif]">&apos;</span>s in our DNA<span className="font-['Montserrat',sans-serif]">!</span>
      </h2>
      <p className="mx-auto mt-3 max-w-[1279px] font-['Montserrat',sans-serif] text-base font-medium leading-[1.62] md:text-[18px]">
        Our entire product portfolio is clean, green, and cruelty-free. At least 99% of plant-based ingredients are derived from organic farming, and all products contain a minimum of 98% natural ingredients. We also test our products for suitability to even the most sensitive skin, so the whole family can feel confident using SELF SOUL.
      </p>
      <div className="mx-auto mt-5 flex max-w-full flex-wrap justify-center gap-4 sm:gap-6">
        {badges.map((badge) => <div key={badge.id} className="h-[72px] w-[72px] sm:h-[92px] sm:w-[92px]"><BeautyBadge badge={badge} /></div>)}
      </div>
    </section>
  );
}
