/**
 * Republic Runners — 7 C3 / GED Social Studies & Personal Finance Worlds (Ages 11-18)
 */

function makeQuips(name, extra) {
  return [
    ...extra,
    "I like hamburgers—especially when supply is high and prices drop!",
    `Order in the court! ${name} vetoed your escape pass!`,
    "Hehehe! Which branch of government writes the laws?!",
    "Wait up! Can you tell a primary source from a secondary source?!",
    "Hold still! Let's check your Bill of Rights knowledge!",
    "Need a civics clue? Tap the Hint Scroll anytime!",
    "Bet you can't ace these GED Social Studies challenges!"
  ];
}

function makeDefeatQuips(name) {
  return [
    `Motion carried! You out-debated ${name}!`,
    "Hmph! My veto was overridden by a 2/3 majority—you know your Civics!",
    "No fair! You crushed History, Economics, AND the Constitution!",
    `${name} salutes a true Constitutional Scholar!`
  ];
}

function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const SVG_SUPPLY_DEMAND = `<svg viewBox="0 0 210 120" width="210" height="120" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <line x1="34" y1="14" x2="34" y2="96" stroke="#1b2a4a" stroke-width="2"/>
  <line x1="34" y1="96" x2="196" y2="96" stroke="#1b2a4a" stroke-width="2"/>
  <line x1="48" y1="86" x2="178" y2="24" stroke="#10b981" stroke-width="3"/>
  <line x1="48" y1="24" x2="178" y2="86" stroke="#ef4444" stroke-width="3"/>
  <circle cx="113" cy="55" r="5" fill="#2563eb"/>
  <text x="160" y="22" font-size="10" font-weight="bold" font-family="monospace" fill="#10b981">Supply</text>
  <text x="155" y="92" font-size="10" font-weight="bold" font-family="monospace" fill="#ef4444">Demand</text>
  <text x="115" y="112" text-anchor="middle" font-size="9" font-family="monospace">Quantity →</text>
  <text x="14" y="60" font-size="9" font-family="monospace" transform="rotate(-90 14,60)">Price →</text>
</svg>`;

const BANKS = {
  constitution: [
    { prompt: "Which branch of the U.S. government has the power to WRITE federal laws?", answer: "Legislative Branch (Congress)", wrong: ["Executive Branch (President)", "Judicial Branch (Supreme Court)", "State Governors"], hint: "Legislate literally means to make laws (House + Senate)!" },
    { prompt: "If the President vetoes a bill, how can Congress still pass it using Checks & Balances?", answer: "Override the veto with a 2/3 vote in both houses", wrong: ["Ask the Supreme Court to sign it", "Wait 10 days", "Hold a national coin flip"], hint: "2/3 supermajority in both the House and Senate overrides a veto!" },
    { prompt: "Which Amendment in the Bill of Rights protects freedom of speech, religion, and the press?", answer: "1st Amendment", wrong: ["4th Amendment", "10th Amendment", "19th Amendment"], hint: "The very FIRST Amendment protects the five core freedoms!" }
  ],
  sources: [
    { prompt: 'Declaration of Independence (1776): "Governments derive their just powers from the consent of the governed." This means:', answer: "Government power comes from the people", wrong: ["Kings rule by birthright", "Only judges can vote", "Taxes should be zero"], hint: '"Consent of the governed" = popular sovereignty (rule by the people)!' },
    { prompt: "Which of the following is a PRIMARY source from the Civil War?", answer: "A diary written by a soldier in 1863", wrong: ["A 2024 history textbook", "A modern documentary film", "An encyclopedia article"], hint: "Primary sources are created AT THE TIME of the event by an eyewitness!" },
    { prompt: 'Gettysburg Address (1863): Lincoln spoke of "government of the people, by the people, for the people" to emphasize:', answer: "Preserving democratic self-government", wrong: ["Expanding overseas colonies", "Ending all elections", "Building railroads"], hint: "Lincoln was reaffirming the core promise of democracy!" }
  ],
  history: [
    { prompt: "Why did American colonists protest 'No taxation without representation' before 1776?", answer: "Britain taxed them even though colonists had no elected voice in Parliament", wrong: ["They refused to use paper money", "They wanted higher tariffs", "They had no ships"], hint: "They wanted elected representatives to approve taxes!" },
    { prompt: "What major change did the 13th Amendment (1865) achieve after the Civil War?", answer: "Abolished slavery across the United States", wrong: ["Created the Supreme Court", "Started the Space Race", "Lowered the voting age to 18"], hint: "13th = Freedom from slavery, 14th = Equal citizenship, 15th = Voting rights!" },
    { prompt: "What was the main goal of the 1964 Civil Rights Act?", answer: "Outlaw discrimination based on race, color, religion, sex, or national origin", wrong: ["Start the Louisiana Purchase", "Build the Panama Canal", "End Prohibition"], hint: "A landmark victory of the Civil Rights Movement!" }
  ],
  geography: [
    { prompt: "Lines of LATITUDE (like the Equator) run horizontally and measure distance:", answer: "North or South of the Equator", wrong: ["East or West of the Prime Meridian", "Above sea level", "Between time zones"], hint: "Remember 'Lat is Flat' — like ladder rungs climbing North & South!" },
    { prompt: "Why have major human cities historically grown right beside rivers and coastlines?", answer: "Fresh water, fertile farmland, and easier trade/transportation", wrong: ["To avoid sunlight", "Because mountains have no air", "To stay far from fish"], hint: "Rivers provided drinking water, irrigation, and shipping highways!" },
    { prompt: "Which ocean lies between the East Coast of North America and Europe?", answer: "Atlantic Ocean", wrong: ["Pacific Ocean", "Indian Ocean", "Arctic Ocean"], hint: "The Mayflower crossed the Atlantic Ocean!" }
  ],
  economics: [
    { prompt: "On the Supply & Demand graph, what does the blue intersection dot represent?", svg: SVG_SUPPLY_DEMAND, answer: "Equilibrium price (where supply equals demand)", wrong: ["A severe shortage", "Inflation rate", "Federal tax rate"], hint: "Where the green Supply and red Demand lines cross = Market Equilibrium!" },
    { prompt: "You have $20 and can buy EITHER a book OR a movie ticket. Choosing the book makes the movie ticket your:", answer: "Opportunity cost", wrong: ["Inflation", "Compound interest", "Gross profit"], hint: "Opportunity cost = the value of the next-best choice you gave up!" },
    { prompt: "Why does COMPOUND INTEREST grow savings much faster than simple interest over 20 years?", answer: "You earn interest on BOTH your original money AND your previously earned interest", wrong: ["Banks double your deposit every Tuesday", "Taxes disappear automatically", "Prices drop every year"], hint: "Interest earning interest creates exponential snowball growth!" }
  ],
  media: [
    { prompt: "Which statement is a verifiable FACT rather than an opinion?", answer: "The U.S. Constitution was ratified in 1788.", wrong: ["History is the most exciting school subject.", "Summer is better than winter.", "Pizza tastes way better than burgers."], hint: "Facts can be proven true or false with objective evidence!" },
    { prompt: "A news chart starts its Y-axis at 98% instead of 0%, making a tiny 1% difference look huge. This is:", answer: "A misleading/truncated graph", wrong: ["A primary source", "Checks and balances", "An unbiased control"], hint: "Always check the Y-axis scale before trusting a dramatic-looking chart!" },
    { prompt: "Before sharing a surprising headline online, what is the smartest fact-checking step?", answer: "Check the original source and verify across multiple reliable outlets", wrong: ["Share it immediately if it has lots of likes", "Only read the headline", "Assume caps-lock means it's true"], hint: "Lateral reading across trustworthy sources catches misinformation!" }
  ],
  finale: [
    { prompt: "Under FEDERALISM, power in the United States is shared between:", answer: "The national (federal) government and state governments", wrong: ["Only the President and mayors", "Foreign kings and Congress", "Banks and newspapers"], hint: "Federalism divides authority between Washington D.C. and the 50 states!" },
    { prompt: "If consumer DEMAND for a popular console skyrockets while SUPPLY stays tiny, what usually happens to the price?", answer: "The price rises", wrong: ["The price drops to zero", "Supply instantly triples overnight", "Taxes become illegal"], hint: "High demand + low supply drives prices up!" },
    { prompt: "Which constitutional principle gives the Supreme Court the power to strike down an unconstitutional law?", answer: "Judicial Review (Marbury v. Madison)", wrong: ["Executive Veto", "Filibuster", "Electoral College"], hint: "Established in 1803, Judicial Review lets courts review laws against the Constitution!" }
  ]
};

const _bags = new Map();
const _lastPrompt = new Map();
function drawFromBank(levelId, bank) {
  let bag = _bags.get(levelId);
  if (!bag || bag.length === 0) {
    bag = shuffle([...bank]);
    const prev = _lastPrompt.get(levelId);
    if (bag.length > 1 && bag[bag.length - 1].prompt === prev) {
      [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
    }
    _bags.set(levelId, bag);
  }
  const item = bag.pop();
  _lastPrompt.set(levelId, item.prompt);
  return item;
}

export function generateCivicsQuestion(levelId) {
  const bank = BANKS[levelId] || BANKS.constitution;
  const item = drawFromBank(levelId, bank);
  return {
    prompt: item.prompt,
    svg: item.svg || "",
    hint: item.hint,
    answer: item.answer,
    choices: shuffle([item.answer, ...item.wrong])
  };
}

export const LEVELS = [
  {
    id: "constitution", index: 0, number: 1, name: "Constitution Castle", subtitle: "3 branches & Bill of Rights!", badge: "Civics",
    focus: "3 Branches, Checks & Balances & Bill of Rights", mazeW: 15, mazeH: 11, monsterCount: 3, questionsNeeded: 5, paceSec: 36,
    bgm: "./assets/music/nursery.mp3", tileset: "./assets/tiles/nursery_tiles.png",
    palette: { floorA: "#fff6e8", floorB: "#fbead4", wallFill: "#89b7e5", wallTop: "#b8d9f8", wallStroke: "#3e6494", accent: "#f59e0b", badgeBg: "#fef3c7" },
    monsters: [{ id: "goblin", name: "Veto Goblin", sprite: "./assets/sprites/monsters/printer-goblin.png", quips: makeQuips("Veto Goblin", ["I vetoed your hallway pass—override me with 2/3!", "Name the 3 branches fast!", "Constitution Castle duel!"]), defeatQuips: makeDefeatQuips("Veto Goblin") }],
    boss: { id: "owl", name: "Justice Owl", sprite: "./assets/sprites/monsters/pop-quiz-owl.png", quips: makeQuips("Justice Owl", ["HOO! Defend the Bill of Rights to pass!", "Checks and balances keep democracy strong!", "Castle Boss!"]), defeatQuips: makeDefeatQuips("Justice Owl") }
  },
  {
    id: "sources", index: 1, number: 2, name: "Primary Source Detective", subtitle: "Founding docs & speeches!", badge: "GED Sources",
    focus: "Primary vs. Secondary Sources & Historic Speeches", mazeW: 17, mazeH: 11, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/elementary_tiles.png",
    palette: { floorA: "#f4f6fb", floorB: "#e5ecf7", wallFill: "#4d78b8", wallTop: "#75a1de", wallStroke: "#243b63", accent: "#3b82f6", badgeBg: "#dbeafe" },
    monsters: [{ id: "mimic", name: "Archive Mimic", sprite: "./assets/sprites/monsters/backpack-mimic.png", quips: makeQuips("Archive Mimic", ["Eyewitness diary or modern textbook—which is primary?!", "Decode the Declaration of Independence!", "Archive chase!"]), defeatQuips: makeDefeatQuips("Archive Mimic") }],
    boss: { id: "teddy", name: "Historian Teddy", sprite: "./assets/sprites/monsters/sleepy-teddy.png", quips: makeQuips("Historian Teddy", ["Read Lincoln's words closely!", "Primary sources are GED Social Studies gold!", "Archive Boss!"]), defeatQuips: makeDefeatQuips("Historian Teddy") }
  },
  {
    id: "history", index: 2, number: 3, name: "U.S. History Time-Track", subtitle: "Revolution to Civil Rights!", badge: "U.S. History",
    focus: "Key Turning Points in U.S. History", mazeW: 19, mazeH: 13, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/highschool_tiles.png",
    palette: { floorA: "#fef2f2", floorB: "#fee2e2", wallFill: "#dc2626", wallTop: "#f87171", wallStroke: "#7f1d1d", accent: "#ef4444", badgeBg: "#fee2e2" },
    monsters: [{ id: "imp", name: "Timeline Imp", sprite: "./assets/sprites/monsters/espresso-imp.png", quips: makeQuips("Timeline Imp", ["No taxation without representation!", "What did the 13th Amendment abolish?!", "Time-Track sprint!"]), defeatQuips: makeDefeatQuips("Timeline Imp") }],
    boss: { id: "dragon", name: "Epoch Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Epoch Dragon", ["Connect cause and effect across American history!", "Civil Rights Act of 1964—ready?!", "History Boss!"]), defeatQuips: makeDefeatQuips("Epoch Dragon") }
  },
  {
    id: "geography", index: 3, number: 4, name: "World Geography Atlas", subtitle: "Latitude, oceans & cities!", badge: "Geography",
    focus: "Latitude/Longitude, Oceans & Human Geography", mazeW: 19, mazeH: 13, monsterCount: 4, questionsNeeded: 5, paceSec: 36,
    bgm: "./assets/music/nursery.mp3", tileset: "./assets/tiles/college_tiles.png",
    palette: { floorA: "#f0fdf4", floorB: "#dcfce7", wallFill: "#16a34a", wallTop: "#4ade80", wallStroke: "#14532d", accent: "#10b981", badgeBg: "#d1fae5" },
    monsters: [{ id: "owl2", name: "Compass Owl", sprite: "./assets/sprites/monsters/pop-quiz-owl.png", quips: makeQuips("Compass Owl", ["Lat is flat! Which direction does latitude measure?!", "Why do great cities grow near rivers?!", "Atlas sprint!"]), defeatQuips: makeDefeatQuips("Compass Owl") }],
    boss: { id: "dragon2", name: "Atlas Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Atlas Dragon", ["Sail the Atlantic and chart the globe!", "Geography unlocks the world!", "Atlas Boss!"]), defeatQuips: makeDefeatQuips("Atlas Dragon") }
  },
  {
    id: "economics", index: 4, number: 5, name: "Econ & Money Smarts", subtitle: "Supply/demand & compound interest!", badge: "Econ & Finance",
    focus: "Supply & Demand, Opportunity Cost & Compound Interest", mazeW: 21, mazeH: 15, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/workplace_tiles.png",
    palette: { floorA: "#eff6ff", floorB: "#dbeafe", wallFill: "#2563eb", wallTop: "#60a5fa", wallStroke: "#1e3a8a", accent: "#0ea5e9", badgeBg: "#e0f2fe" },
    monsters: [{ id: "imp2", name: "Inflation Imp", sprite: "./assets/sprites/monsters/espresso-imp.png", quips: makeQuips("Inflation Imp", ["Spot the Equilibrium price on my supply/demand graph!", "What is opportunity cost?!", "Market chase!"]), defeatQuips: makeDefeatQuips("Inflation Imp") }],
    boss: { id: "count", name: "Count Compound", sprite: "./assets/sprites/monsters/count-snackula.png", quips: makeQuips("Count Compound", ["I vant to grow your savings with compound interest! Ah ah ah!", "Master economics to escape!", "Finance Boss!"]), defeatQuips: makeDefeatQuips("Count Compound") }
  },
  {
    id: "media", index: 5, number: 6, name: "Media & Fact-Check Lab", subtitle: "Facts, bias & tricky charts!", badge: "Media Literacy",
    focus: "Fact vs. Opinion & Spotting Misleading Graphs", mazeW: 21, mazeH: 15, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/boss.mp3", tileset: "./assets/tiles/dungeon_tiles.png",
    palette: { floorA: "#e6e2ec", floorB: "#d6d0e0", wallFill: "#5e5478", wallTop: "#7f73a1", wallStroke: "#2e2740", accent: "#f97316", badgeBg: "#ffedd5" },
    monsters: [{ id: "goblin2", name: "Rumor Goblin", sprite: "./assets/sprites/monsters/printer-goblin.png", quips: makeQuips("Rumor Goblin", ["I cropped the Y-axis to make 1% look huge—catch me!", "Fact or opinion? Decide fast!", "Fact-Check Lab race!"]), defeatQuips: makeDefeatQuips("Rumor Goblin") }],
    boss: { id: "mimic2", name: "Clickbait Mimic", sprite: "./assets/sprites/monsters/backpack-mimic.png", quips: makeQuips("Clickbait Mimic", ["Always verify sources before sharing!", "Sharp citizens spot misleading charts!", "Media Boss!"]), defeatQuips: makeDefeatQuips("Clickbait Mimic") }
  },
  {
    id: "finale", index: 6, number: 7, name: "Citizen Boss Finale", subtitle: "Full GED Social Studies!", badge: "GED Civics",
    focus: "Federalism, Judicial Review & Economic Synthesis", mazeW: 23, mazeH: 17, monsterCount: 5, questionsNeeded: 5, paceSec: 42,
    bgm: "./assets/music/boss.mp3", tileset: "./assets/tiles/vampire_tiles.png",
    palette: { floorA: "#f2e7ee", floorB: "#e5d5df", wallFill: "#742a4a", wallTop: "#9b3d66", wallStroke: "#3b1124", accent: "#a855f7", badgeBg: "#f3e8ff" },
    monsters: [{ id: "dragon3", name: "Federalism Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Federalism Dragon", ["National AND State power working together!", "Judicial Review—Marbury v. Madison!", "Town Hall sprint!"]), defeatQuips: makeDefeatQuips("Federalism Dragon") }],
    boss: { id: "count2", name: "Grand Senator Count", sprite: "./assets/sprites/monsters/count-snackula.png", quips: makeQuips("Grand Senator Count", ["Final Boss! Conquer GED Social Studies & Civics!", "Show me you're ready for college & citizenship!", "Grand Victory awaits!"]), defeatQuips: makeDefeatQuips("Grand Senator Count") }
  }
];

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
