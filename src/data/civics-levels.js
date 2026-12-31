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
    { prompt: "Which Amendment in the Bill of Rights protects freedom of speech, religion, and the press?", answer: "1st Amendment", wrong: ["4th Amendment", "10th Amendment", "19th Amendment"], hint: "The very FIRST Amendment protects the five core freedoms!" },
    { prompt: "Which branch of the U.S. government ENFORCES federal laws and commands the armed forces?", answer: "Executive Branch (President)", wrong: ["Legislative Branch", "Judicial Branch", "City Council"], hint: "Execute = carry out and enforce the laws!" },
    { prompt: "Which branch INTERPRETS the Constitution and decides if laws are constitutional?", answer: "Judicial Branch (Supreme Court & Federal Courts)", wrong: ["Executive Branch", "Legislative Branch", "Cabinet Departments"], hint: "Judges interpret laws and protect constitutional rights!" },
    { prompt: "How many U.S. Senators represent EACH state regardless of population?", answer: "2 Senators per state (100 total)", wrong: ["1 Senator", "10 Senators", "Based on state land area"], hint: "The Senate gives every state equal representation (2 each)!" },
    { prompt: "What determines how many representatives a state gets in the House of Representatives?", answer: "The state's population (counted every 10 years by the Census)", wrong: ["Each state always gets 2", "The state's geographic size", "How old the state is"], hint: "More populous states have more House seats!" },
    { prompt: "Which Amendment protects citizens against unreasonable searches and seizures without a warrant?", answer: "4th Amendment", wrong: ["1st Amendment", "8th Amendment", "22nd Amendment"], hint: "The 4th Amendment protects your privacy, home, and papers!" },
    { prompt: "Why did the Framers create SEPARATION OF POWERS across three branches?", answer: "So no single person or branch can hold absolute, unchecked power", wrong: ["To make voting illegal", "To eliminate state governments", "To copy European monarchies"], hint: "Dividing power prevents tyranny!" },
    { prompt: "What are the first ten amendments to the U.S. Constitution collectively called?", answer: "The Bill of Rights", wrong: ["The Magna Carta", "The Articles of Confederation", "The Federalist Papers"], hint: "Added in 1791 to explicitly guarantee individual liberties!" }
  ],
  sources: [
    { prompt: 'Declaration of Independence (1776): "Governments derive their just powers from the consent of the governed." This means:', answer: "Government power comes from the people", wrong: ["Kings rule by birthright", "Only judges can vote", "Taxes should be zero"], hint: '"Consent of the governed" = popular sovereignty (rule by the people)!' },
    { prompt: "Which of the following is a PRIMARY source from the Civil War?", answer: "A diary written by a soldier in 1863", wrong: ["A 2024 history textbook", "A modern documentary film", "An encyclopedia article"], hint: "Primary sources are created AT THE TIME of the event by an eyewitness!" },
    { prompt: 'Gettysburg Address (1863): Lincoln spoke of "government of the people, by the people, for the people" to emphasize:', answer: "Preserving democratic self-government", wrong: ["Expanding overseas colonies", "Ending all elections", "Building railroads"], hint: "Lincoln was reaffirming the core promise of democracy!" },
    { prompt: 'Preamble to the Constitution: "We the People of the United States..." establishes which principle?', answer: "Popular sovereignty (the people are the source of authority)", wrong: ["Rule by hereditary nobility", "Military dictatorship", "No written laws"], hint: 'Starting with "We the People" places authority in citizens!' },
    { prompt: "Which of the following is a SECONDARY source about the American Revolution?", answer: "A biography of George Washington written in 2018", wrong: ["Paul Revere's 1775 letter", "The original 1776 Declaration", "A soldier's 1777 journal"], hint: "Secondary sources analyze and interpret events AFTER they happened!" },
    { prompt: "Why were the Federalist Papers (1787–1788) written by Hamilton, Madison, and Jay?", answer: "To persuade states to ratify the new U.S. Constitution", wrong: ["To declare war on Spain", "To invent the telegraph", "To ban newspapers"], hint: "They explained how the Constitution's checks and balances would work!" },
    { prompt: "In 1215, England's Magna Carta introduced what landmark idea later echoed in the U.S. Constitution?", answer: "Rule of law—even the king must obey the law", wrong: ["Universal internet access", "Paper currency", "Space exploration"], hint: "Magna Carta limited royal power and protected due process!" },
    { prompt: "When analyzing a historical political cartoon, what should you identify FIRST?", answer: "The cartoonist's point of view, symbols, and historical context", wrong: ["The price of ink", "How many words rhyme", "Whether it uses color"], hint: "Political cartoons use exaggeration and symbols to argue a viewpoint!" },
    { prompt: 'Martin Luther King Jr.\'s "I Have a Dream" speech (1963) appealed directly to:', answer: "America's founding ideals of equality and freedom for all", wrong: ["Ending the Constitution", "Closing public schools", "Lowering speed limits"], hint: "He called the Declaration of Independence a 'promissory note' for all citizens!" },
    { prompt: "Why do historians compare MULTIPLE primary sources about the same event?", answer: "To cross-check facts and understand different eyewitness perspectives", wrong: ["Because one source is always illegible", "To make books heavier", "To avoid reading dates"], hint: "Every eyewitness has a limited angle—corroboration gives the full picture!" }
  ],
  history: [
    { prompt: "Why did American colonists protest 'No taxation without representation' before 1776?", answer: "Britain taxed them even though colonists had no elected voice in Parliament", wrong: ["They refused to use paper money", "They wanted higher tariffs", "They had no ships"], hint: "They wanted elected representatives to approve taxes!" },
    { prompt: "What major change did the 13th Amendment (1865) achieve after the Civil War?", answer: "Abolished slavery across the United States", wrong: ["Created the Supreme Court", "Started the Space Race", "Lowered the voting age to 18"], hint: "13th = Freedom from slavery, 14th = Equal citizenship, 15th = Voting rights!" },
    { prompt: "What was the main goal of the 1964 Civil Rights Act?", answer: "Outlaw discrimination based on race, color, religion, sex, or national origin", wrong: ["Start the Louisiana Purchase", "Build the Panama Canal", "End Prohibition"], hint: "A landmark victory of the Civil Rights Movement!" },
    { prompt: "How did the Louisiana Purchase (1803) transform the young United States?", answer: "It roughly doubled U.S. territory and secured the Mississippi River", wrong: ["It ended World War I", "It created the Bill of Rights", "It built the Erie Canal"], hint: "President Jefferson bought the vast territory from France for $15 million!" },
    { prompt: "What major right did the 19th Amendment (1920) guarantee nationwide?", answer: "Women's right to vote (women's suffrage)", wrong: ["Freedom of speech", "Abolition of poll taxes", "18-year-old voting"], hint: "Decades of advocacy by suffragists won the 19th Amendment!" },
    { prompt: "What was the primary goal of President Franklin D. Roosevelt's New Deal in the 1930s?", answer: "Relief, recovery, and reform to lift America out of the Great Depression", wrong: ["To colonize Mars", "To start the Gold Rush", "To end all railroads"], hint: "New Deal programs created jobs, bank insurance (FDIC), and Social Security!" },
    { prompt: "What did the Supreme Court rule in Brown v. Board of Education (1954)?", answer: "Racial segregation in public schools is unconstitutional", wrong: ["States can print their own coins", "Schools cannot have libraries", "Voting is optional"], hint: 'It overturned "separate but equal" in public education!' },
    { prompt: "How did the Industrial Revolution of the 1800s change daily life in America?", answer: "Factories, railroads, and machines shifted workers from farms to growing cities", wrong: ["Everyone moved back to hunting", "All factories closed", "Telegraphs were banned"], hint: "Mechanization and rail transport sparked rapid urbanization!" },
    { prompt: "Why did the United States replace the Articles of Confederation with the Constitution in 1787?", answer: "The Articles gave the national government too little power to tax or enforce laws", wrong: ["The Articles gave the President too much power", "There were too many states", "They lost the paper"], hint: "Under the Articles, Congress couldn't even levy taxes or regulate interstate trade!" },
    { prompt: "What was the Cold War (1947–1991) primarily a rivalry between?", answer: "The United States (democratic/capitalist) and the Soviet Union (communist)", wrong: ["Spain and Portugal", "Rome and Carthage", "North and South America"], hint: "It was a decades-long ideological, economic, and space-race standoff!" }
  ],
  geography: [
    { prompt: "Lines of LATITUDE (like the Equator) run horizontally and measure distance:", answer: "North or South of the Equator", wrong: ["East or West of the Prime Meridian", "Above sea level", "Between time zones"], hint: "Remember 'Lat is Flat' — like ladder rungs climbing North & South!" },
    { prompt: "Why have major human cities historically grown right beside rivers and coastlines?", answer: "Fresh water, fertile farmland, and easier trade/transportation", wrong: ["To avoid sunlight", "Because mountains have no air", "To stay far from fish"], hint: "Rivers provided drinking water, irrigation, and shipping highways!" },
    { prompt: "Which ocean lies between the East Coast of North America and Europe?", answer: "Atlantic Ocean", wrong: ["Pacific Ocean", "Indian Ocean", "Arctic Ocean"], hint: "The Mayflower crossed the Atlantic Ocean!" },
    { prompt: "Lines of LONGITUDE (meridians) run from pole to pole and measure distance:", answer: "East or West of the Prime Meridian", wrong: ["North or South of the Equator", "Below ocean depth", "Rainfall per year"], hint: "Longitude lines are LONG vertical arcs that also organize world time zones!" },
    { prompt: "What is the main difference between WEATHER and CLIMATE?", answer: "Weather is short-term daily conditions; climate is the long-term average pattern", wrong: ["Climate only happens in summer", "Weather only happens indoors", "They are identical"], hint: "Climate is what you expect over decades; weather is what you wear today!" },
    { prompt: "Which massive mountain range stretches down the western side of North America?", answer: "The Rocky Mountains", wrong: ["The Himalayas", "The Alps", "The Andes"], hint: "The Rockies run from Canada all the way through New Mexico!" },
    { prompt: "How does a map's SCALE BAR help a traveler?", answer: "It converts inches/centimeters on the map into real-world miles or kilometers", wrong: ["It shows who lives in each town", "It measures wind speed", "It points to the Moon"], hint: "Without a scale, you wouldn't know if two cities are 5 miles or 500 miles apart!" },
    { prompt: "Why are regions near the Equator generally warm year-round?", answer: "They receive direct, concentrated sunlight throughout the entire year", wrong: ["They are closer to volcanoes", "They have no oceans", "Wind never blows there"], hint: "Direct overhead sunlight heats the tropics much more than slanted polar rays!" },
    { prompt: "Which man-made waterway connects the Atlantic and Pacific Oceans in Central America?", answer: "The Panama Canal", wrong: ["The Suez Canal", "The Grand Canyon", "The Mississippi River"], hint: "Opened in 1914, it saved ships a massive voyage around South America!" },
    { prompt: "Moving from rural farms into rapidly growing cities in search of jobs is called:", answer: "Urbanization", wrong: ["Glaciation", "Photosynthesis", "Isolation"], hint: "Urban = city! Industrial growth drove worldwide urbanization!" }
  ],
  economics: [
    { prompt: "On the Supply & Demand graph, what does the blue intersection dot represent?", svg: SVG_SUPPLY_DEMAND, answer: "Equilibrium price (where supply equals demand)", wrong: ["A severe shortage", "Inflation rate", "Federal tax rate"], hint: "Where the green Supply and red Demand lines cross = Market Equilibrium!" },
    { prompt: "You have $20 and can buy EITHER a book OR a movie ticket. Choosing the book makes the movie ticket your:", answer: "Opportunity cost", wrong: ["Inflation", "Compound interest", "Gross profit"], hint: "Opportunity cost = the value of the next-best choice you gave up!" },
    { prompt: "Why does COMPOUND INTEREST grow savings much faster than simple interest over 20 years?", answer: "You earn interest on BOTH your original money AND your previously earned interest", wrong: ["Banks double your deposit every Tuesday", "Taxes disappear automatically", "Prices drop every year"], hint: "Interest earning interest creates exponential snowball growth!" },
    { prompt: "What is INFLATION in an economy?", answer: "A general rise in prices over time, reducing each dollar's purchasing power", wrong: ["When stores give away free goods", "A drop in unemployment", "Printing fewer coins"], hint: "With inflation, $10 buys slightly less than it used to!" },
    { prompt: "In economics, SCARCITY means:", answer: "Human wants are unlimited, while resources (time, money, materials) are limited", wrong: ["Nothing is ever for sale", "Every store is closed", "Money grows on trees"], hint: "Scarcity is the reason we must make budgets and trade-offs!" },
    { prompt: "If a lemonade stand earns $60 in revenue and spends $22 on lemons and cups, what is its PROFIT?", answer: "$38", wrong: ["$82", "$60", "$22"], hint: "Profit = Revenue − Expenses ($60 − $22 = $38)!" },
    { prompt: "What does GDP (Gross Domestic Product) measure?", answer: "The total value of all final goods and services produced inside a country in a year", wrong: ["A country's land area", "The number of voters", "Average rainfall"], hint: "GDP is a key yardstick for the size and health of a nation's economy!" },
    { prompt: "Why is DIVERSIFYING investments (spreading money across many companies) smarter than buying just one stock?", answer: "It lowers risk so one failing company won't wipe out your savings", wrong: ["It guarantees 1,000% profit overnight", "It eliminates all math", "Banks require it by law"], hint: "Don't put all your eggs in one basket!" },
    { prompt: "A tax placed on imported goods from another country is called a:", answer: "Tariff", wrong: ["Dividend", "Coupon", "Subsidy"], hint: "Tariffs raise the price of foreign imports to protect domestic producers or raise revenue!" },
    { prompt: "What happens when a government or household spends MORE money than it takes in?", answer: "A budget deficit (requiring borrowing)", wrong: ["A budget surplus", "Zero opportunity cost", "Instant deflation"], hint: "Spending > Income = Deficit; Income > Spending = Surplus!" }
  ],
  media: [
    { prompt: "Which statement is a verifiable FACT rather than an opinion?", answer: "The U.S. Constitution was ratified in 1788.", wrong: ["History is the most exciting school subject.", "Summer is better than winter.", "Pizza tastes way better than burgers."], hint: "Facts can be proven true or false with objective evidence!" },
    { prompt: "A news chart starts its Y-axis at 98% instead of 0%, making a tiny 1% difference look huge. This is:", answer: "A misleading/truncated graph", wrong: ["A primary source", "Checks and balances", "An unbiased control"], hint: "Always check the Y-axis scale before trusting a dramatic-looking chart!" },
    { prompt: "Before sharing a surprising headline online, what is the smartest fact-checking step?", answer: "Check the original source and verify across multiple reliable outlets", wrong: ["Share it immediately if it has lots of likes", "Only read the headline", "Assume caps-lock means it's true"], hint: "Lateral reading across trustworthy sources catches misinformation!" },
    { prompt: "What is CONFIRMATION BIAS when reading news?", answer: "Favoring information that already agrees with what you believe while ignoring contrary facts", wrong: ["Double-checking a receipt", "Reading two newspapers", "Asking a librarian"], hint: "Good critical thinkers actively seek evidence from multiple sides!" },
    { prompt: "An article labeled 'SPONSORED CONTENT' on a news site means:", answer: "A company paid to place it as advertising, not independent journalism", wrong: ["It won a Pulitzer Prize", "It is an official government law", "It was peer-reviewed by scientists"], hint: "Always notice who funded a piece of media!" },
    { prompt: "Why are 'clickbait' headlines written with extreme shock words ('YOU WON'T BELIEVE...')?", answer: "To provoke strong emotions and get clicks/ad revenue rather than inform calmly", wrong: ["To summarize neutral data", "Because shorter words are banned", "To cite primary sources"], hint: "Emotional outrage is often used to bypass critical thinking!" },
    { prompt: "What makes a news report BALANCED and objective?", answer: "It cites verified evidence, separates facts from opinion, and includes multiple viewpoints", wrong: ["It uses all-caps exclamation marks", "It hides its sources", "It only quotes one anonymous comment"], hint: "Look for named sources, verifiable data, and fair representation!" },
    { prompt: "What is a 'filter bubble' or 'echo chamber' on social media?", answer: "Algorithms showing mostly posts you already agree with, hiding other perspectives", wrong: ["A literal glass dome", "A free fact-checking tool", "A library reading room"], hint: "Algorithms optimize for engagement, so intentionally read diverse reliable sources!" },
    { prompt: "If a viral photo claims to show a flood 'happening today,' how can you verify it?", answer: "Run a reverse-image search to check when and where the photo was actually taken", wrong: ["Count the number of emojis", "Zoom in on the clouds", "Assume viral posts are always live"], hint: "Old photos are frequently recycled with false captions!" },
    { prompt: "Why is a free, independent press protected by the 1st Amendment?", answer: "So journalists can investigate issues and inform citizens without government censorship", wrong: ["So newspapers are always free of charge", "So ads have no rules", "To replace Congress"], hint: "An informed public is essential for a healthy democracy!" }
  ],
  finale: [
    { prompt: "Under FEDERALISM, power in the United States is shared between:", answer: "The national (federal) government and state governments", wrong: ["Only the President and mayors", "Foreign kings and Congress", "Banks and newspapers"], hint: "Federalism divides authority between Washington D.C. and the 50 states!" },
    { prompt: "If consumer DEMAND for a popular console skyrockets while SUPPLY stays tiny, what usually happens to the price?", answer: "The price rises", wrong: ["The price drops to zero", "Supply instantly triples overnight", "Taxes become illegal"], hint: "High demand + low supply drives prices up!" },
    { prompt: "Which constitutional principle gives the Supreme Court the power to strike down an unconstitutional law?", answer: "Judicial Review (Marbury v. Madison)", wrong: ["Executive Veto", "Filibuster", "Electoral College"], hint: "Established in 1803, Judicial Review lets courts review laws against the Constitution!" },
    { prompt: "Which civic duty is REQUIRED by law for eligible U.S. citizens when summoned?", answer: "Serving on a jury", wrong: ["Running for Senate", "Writing a newspaper column", "Joining a political party"], hint: "Jury duty guarantees citizens a fair trial by their peers!" },
    { prompt: "What does the 14th Amendment's 'Equal Protection Clause' guarantee?", answer: "States must apply the law fairly and equally to all people", wrong: ["Every state must have the same weather", "No state can build highways", "Only federal courts exist"], hint: "The 14th Amendment is a cornerstone of U.S. civil rights!" },
    { prompt: "When a country specializes in goods it produces efficiently and trades with others, both countries generally:", answer: "Gain access to more goods at lower cost (comparative advantage)", wrong: ["Lose all their jobs", "Run out of currency", "Stop producing food"], hint: "Specialization and voluntary trade expand total wealth!" },
    { prompt: "Which document serves as the 'Supreme Law of the Land' in the United States?", answer: "The U.S. Constitution", wrong: ["The Mayflower Compact", "A state driver's handbook", "The Gettysburg Address"], hint: "Article VI's Supremacy Clause makes the Constitution the highest law!" },
    { prompt: "In a representative democracy (republic), how do citizens hold elected leaders accountable?", answer: "Through free, regular elections, petitions, and peaceful civic participation", wrong: ["By waiting for a monarch", "By banning public debate", "Leaders serve for life without votes"], hint: "Voting and active citizenship keep representatives accountable!" },
    { prompt: "Why does the Federal Reserve adjust interest rates?", answer: "To promote stable prices (control inflation) and healthy employment", wrong: ["To pass criminal laws", "To draw state borders", "To count the Census"], hint: "Higher rates cool inflation; lower rates encourage borrowing and growth!" },
    { prompt: "What is the main purpose of the Electoral College in U.S. presidential elections?", answer: "Each state casts electoral votes (equal to its Senators + Representatives) to elect the President", wrong: ["To grade college essays", "To appoint local sheriffs", "To write state budgets"], hint: "A candidate needs at least 270 of 538 electoral votes to win!" }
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
