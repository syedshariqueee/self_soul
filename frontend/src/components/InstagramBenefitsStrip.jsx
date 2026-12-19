const benefits = [
  '100% natural botanicals',
  'Clean Beauty',
  'Plant based Bathcare',
  '100% Organic',
  '100% Pure',
  'Ayurvedic Beauty',
  'Herbal Care',
  'Holistic Self Care',
];

export default function InstagramBenefitsStrip() {
  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#235347] py-4 text-[#FDF3EC]">
      <div className="flex w-max animate-[marquee_30s_linear_infinite] font-['Montserrat',sans-serif] text-[15px] font-medium leading-[1.4] motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center gap-7 pr-7 sm:gap-10 sm:pr-10">
            {benefits.map((benefit) => <span key={benefit} className="whitespace-nowrap">{benefit}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}
