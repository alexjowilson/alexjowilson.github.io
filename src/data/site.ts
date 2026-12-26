// Everything personal lives here. Leave a link as '' and it won't show on the site.
export const site = {
  name: 'Alex Wilson',
  title: 'Alex Wilson, software engineer',
  description:
    'Software engineer in Everett, Washington. I build full-stack apps and tools I’d use myself, including GoVendGo, live ordering for food trucks.',
  email: 'alexjowilson7@gmail.com',
  form: 'https://formspree.io/f/xbjqzybq',
  links: [
    { label: 'GitHub', url: 'https://github.com/alexjowilson' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/alexander-jo-wilson/' },
  ].filter((l) => l.url),
};

// The skills line-up, a 4-3-3 listed from attack to goalkeeper, each row left to right.
export const lineup = [
  [
    { name: 'React', note: 'Where I started on the web in 2021. The food order app and expense tracker are both React.' },
    { name: 'Next.js', note: 'Leads the line on GoVendGo: the map, the menu, checkout and the owner dashboard.' },
    { name: 'MicroPython', note: 'Runs on the GPS tracker inside the truck and reports its position over LTE.' },
  ],
  [
    { name: 'Firebase', note: 'Accounts, photos and real-time messages in FlashChat.' },
    { name: 'Swift', note: 'What I write my iOS apps in, including FlashChat and Clima.' },
    { name: 'TypeScript', note: 'Keeps the GoVendGo front end and its API honest.' },
  ],
  [
    { name: 'Robot Framework', note: 'My go-to for automation. It checks GoVendGo in production on a schedule.' },
    { name: 'Postgres', note: 'Stores orders, menus and truck locations for GoVendGo, through Supabase.' },
    { name: 'Docker', note: 'Runs databases locally so my projects start the same way every time.' },
    { name: 'Python', note: 'Plays right back, like me. It’s my main language, from test automation to the restock bot.', start: true },
  ],
  [{ name: 'GitHub Actions', note: 'Last line of defence. Tests run here before anything ships.' }],
];

export const offPitch = [
  {
    title: 'Playing',
    text: 'Right back, pretty much my whole life. I have two teams in the Greater Seattle Soccer League (GSSL) and two in the Olympic Soccer League in Everett, plus I manage and play for an indoor team at Arena Sports in Mill Creek.',
  },
  {
    title: 'Watching',
    text: 'Weekends are for Inter Miami because of Messi, FC Barcelona and Lamine Yamal, AC Milan for Christian Pulisic, and the Seattle Sounders. The USA too.',
  },
  { title: 'Reading', text: 'Manga, mostly Blue Lock. I own every volume in English plus all of Episode Nagi, and volume 38 is on preorder.' },
  { title: 'Speaking', text: 'English and Spanish. I’m level 46 in Spanish on Duolingo.' },
  { title: 'Listening', text: 'Ken Carson, Playboi Carti, Drake, Bad Bunny and Karol G right now. I collect vinyl too, 82 records so far.' },
  { title: 'Eating', text: 'Phở, sushi and carne asada tacos.' },
  { title: 'Gaming', text: 'Fortnite, EA FC 27 and GTA VI. Add me on Xbox: AlexTheKingIV' },
];
