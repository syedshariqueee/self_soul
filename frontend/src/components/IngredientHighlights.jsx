import { Link } from 'react-router-dom';

const ingredients = [
  { name: 'Calendula', image: 'Calendula.jpg', caption: 'Traditionally valued for soothing skin' },
  { name: 'Blue Lotus', image: 'Blue Lotus.jpg', caption: 'Promotes relaxation and clear skin' },
  { name: 'Vetiver', image: 'Vetiver.jpg', caption: 'Used in cooling inspired Ayurvedic rituals' },
  { name: 'Green Tea', image: 'Green Tea.jpg', caption: 'Naturally refreshing with antioxidant properties' },
  { name: 'Chamomile', image: 'Chamomile.jpg', caption: 'Used in calming and soothing skin rituals' },
  { name: 'Orange Peel', image: 'orange peel.jpg', caption: 'Leaves skin looking brighter and glowing' },
  { name: 'Neem', image: 'neem.jpg', caption: 'Traditionally used in cleansing skin rituals' },
];

export default function IngredientHighlights() {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 bg-[#1B3638] px-5 py-10 text-center text-[#EBDDD1] sm:px-8 md:py-12 lg:px-[4.8vw]" aria-labelledby="ingredient-highlights-title">
      <div className="mx-auto max-w-[1302px]">
        <h2 id="ingredient-highlights-title" className="bath-ritual-type text-[clamp(34px,3.82vw,55px)]">
          Every Ingredient has a job
        </h2>
        <div className="mt-7 grid grid-cols-2 justify-items-center gap-x-5 gap-y-8 sm:grid-cols-4 lg:mt-9 lg:grid-cols-7 lg:gap-x-6">
          {ingredients.map((ingredient) => (
            <article key={ingredient.name} className="flex w-full max-w-[170px] flex-col items-center">
              <img
                src={`/ingredent/${encodeURIComponent(ingredient.image)}`}
                alt={ingredient.name}
                className="aspect-square w-full max-w-[140px] rounded-full object-cover"
                loading="lazy"
              />
              <h3 className="bath-ritual-type mt-3 w-full border-b border-[#EBDDD1]/60 pb-1 text-[clamp(22px,2.22vw,32px)] text-[#D6BC97]">
                {ingredient.name}
              </h3>
              <p className="mt-2 max-w-[160px] font-['Montserrat',sans-serif] text-xs font-medium leading-[1.2] sm:text-[14px]">
                {ingredient.caption}
              </p>
            </article>
          ))}
        </div>
        <Link to="/ingredients" className="mt-7 inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#EBDDD1] px-6 py-2 font-['Montserrat',sans-serif] text-xs font-medium transition-colors hover:bg-[#D6BC97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EBDDD1] sm:text-sm">
          <span className="text-[#1B3638]">EXPLORE OUR INGREDIENT GALLERY</span>
        </Link>
      </div>
    </section>
  );
}
