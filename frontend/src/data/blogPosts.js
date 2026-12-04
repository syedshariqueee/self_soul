export const BLOG_POSTS = [
  {
    slug: 'make-room-for-a-ritual',
    category: 'Ritual Notes',
    title: 'Make room for a ritual that feels like yours',
    excerpt: 'A few thoughtful details can turn an everyday bath into a welcome pause in your day.',
    image: '/home/banner.jpeg',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Begin with the time you have',
        paragraphs: [
          'A self-care ritual does not need a perfect setting or a long stretch of free time. Start with the moment available to you: a warm bath, a few quiet minutes after a shower, or a simple pause before bed.',
          'Choose one small thing that helps you slow down. Put your phone aside, set out a soft towel, or make the room feel a little calmer. The ritual is yours to shape.',
        ],
      },
      {
        heading: 'Choose products with intention',
        paragraphs: [
          'Think about the kind of experience you want. A bath fizz or mineral salt can bring a fragrant touch to bathwater; a gentle soap can make cleansing feel considered; a body scrub can add a moment of massage to your routine.',
          'Use each product according to its directions and let one or two favourites be enough. A routine that feels easy to return to is often the one that lasts.',
        ],
      },
      {
        heading: 'Let the small details count',
        paragraphs: [
          'Notice the textures, the scent in the room, and the feeling of taking your time. You do not have to turn the moment into a checklist or make it look a certain way.',
          'When you are finished, take a moment to settle back into the day. A good ritual leaves room for you, exactly as you are.',
        ],
      },
    ],
  },
  {
    slug: 'build-a-bath-ritual',
    category: 'Bath Rituals',
    title: 'A simple guide to building a bath ritual',
    excerpt: 'Bring together a few familiar steps for a bath that feels calm, comfortable, and personal.',
    image: '/home/relaxing.jpeg',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Set the scene simply',
        paragraphs: [
          'Start with a comfortable room and water at a temperature that feels right to you. Keep a towel and anything else you need within reach so you can settle in without rushing around.',
          'If you enjoy fragrance, choose a scent you like and keep the rest of the space uncluttered. A quiet playlist or a few minutes without screens can be just as welcome.',
        ],
      },
      {
        heading: 'Choose a bath-time companion',
        paragraphs: [
          'Bath salts and fizz are made to accompany a soak. Follow the amount and use instructions on the product label, then give the product time to dissolve or disperse as directed.',
          'After your bath, cleanse with soap if you wish. On another day, you might include a body scrub in your shower routine. There is no need to use every product at once; choose what suits the moment.',
        ],
      },
      {
        heading: 'Finish at your own pace',
        paragraphs: [
          'When you step out, dry off gently and follow the directions for any leave-on product you choose. Body oils are typically used after bathing; check your label for the best way to apply yours.',
          'Keep the routine flexible. A short soak can be a ritual too, and the best version is one that feels comfortable for you.',
        ],
      },
    ],
  },
  {
    slug: 'find-a-scent-for-the-moment',
    category: 'Scent Stories',
    title: 'Finding a scent for the moment',
    excerpt: 'From soft florals to warm, familiar notes, let your own preferences guide your next ritual.',
    image: '/home/rightside.jpeg',
    readTime: '3 min read',
    sections: [
      {
        heading: 'Notice what you naturally reach for',
        paragraphs: [
          'Some people love the softness of a floral scent; others prefer something fresh, green, or warm. Think about the fragrances you already enjoy in candles, gardens, or everyday products.',
          'Your preference can change with the season or the time of day. Treat choosing a scent as an invitation to explore, not a rule to follow.',
        ],
      },
      {
        heading: 'Explore the Self Soul range',
        paragraphs: [
          'Lavende Lune brings a familiar lavender note. Roselle Rust and Marigold Mirage take a floral direction, while Mystic Mogra Muse is inspired by jasmine. Eucalume Essence has a fresh botanical character, and Vanille Mocha offers a warmer scent profile.',
          'If you are new to a fragrance, begin with one product and read its ingredient list and directions. That gives you a simple way to see how it fits your routine.',
        ],
      },
      {
        heading: 'Make the choice your own',
        paragraphs: [
          'There is no single scent for a quiet evening or a bright morning. Pick the one you enjoy, and let your own senses be the guide.',
        ],
      },
    ],
  },
  {
    slug: 'a-more-considered-self-care-shelf',
    category: 'Thoughtful Care',
    title: 'A more considered self-care shelf',
    excerpt: 'A few practical ways to choose products you will enjoy using and keep your routine uncluttered.',
    image: '/home/nourishing.jpeg',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Start with the products you use',
        paragraphs: [
          'Before adding something new, notice what is already part of your routine. A soap, scrub, oil, or bath soak each has a different role, so choose the one that fills a real place in your day.',
          'A small, useful selection can make it easier to find what you need and enjoy what you have.',
        ],
      },
      {
        heading: 'Read the details',
        paragraphs: [
          'Take a moment to check the ingredient list, product size, and directions. These details help you make a choice that suits your preferences and understand how a product is intended to be used.',
          'Store products as directed on their packaging and keep the directions nearby if you are trying a new kind of product.',
        ],
      },
      {
        heading: 'Leave room for a little joy',
        paragraphs: [
          'Practical choices can still feel special. A scent you like, a texture you look forward to, or a set chosen for someone you care about can make an ordinary routine feel more personal.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug) || null;
}
