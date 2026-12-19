const steps = [
  { title: 'Fill', position: '7.42% 48.26%', description: 'Fill a cotton steeping bag with your tea bath blend. A large bag gives you up to 4 baths.' },
  { title: 'Steep', position: '37.2% 48.26%', description: 'Steep it in boiled water for 2 minutes, then pour it into your bath.' },
  { title: 'Immerse', position: '66.96% 48.26%', description: 'Scan the QR code and press play on our guided breathwork and curated playlist.' },
  { title: 'Reset', position: '96.64% 48.26%', description: 'Soak for 35 minutes and let the botanicals work.' },
];

export default function RecoveryRitual() {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 bg-[#E4D4B5] px-6 py-10 text-[#1B3638] sm:px-10 lg:px-[5.8vw] lg:py-10" aria-labelledby="recovery-ritual-title">
      <div className="mx-auto max-w-[1320px]">
        <h2 id="recovery-ritual-title" className="bath-ritual-type text-center text-[clamp(30px,2.3vw,36px)]">
          Your 35<span className="font-['Montserrat',sans-serif]">-</span>Minute Recovery Ritual
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {steps.map((step) => (
            <article key={step.title}>
              <div
                role="img"
                aria-label={`${step.title} step of the bathing ritual`}
                className="aspect-[308/463] w-full rounded-[8px] bg-[#d6bc97] bg-no-repeat"
                style={{ backgroundImage: "url('/35min.png')", backgroundSize: '467.53% 155.94%', backgroundPosition: step.position }}
              />
              <h3 className="bath-ritual-type mt-4 text-[32px]">{step.title}</h3>
              <p className="mt-2 font-['Montserrat',sans-serif] text-[15px] font-medium leading-[1.35]">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
