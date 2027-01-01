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

const SVG_THREE_BRANCHES = `<svg viewBox="0 0 264 115" width="264" height="115" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <text x="132" y="16" text-anchor="middle" font-size="10" font-weight="bold" font-family="monospace" fill="#1b2a4a">U.S. CONSTITUTION (3 BRANCHES)</text>
  <line x1="132" y1="20" x2="132" y2="34" stroke="#1b2a4a" stroke-width="2"/>
  <line x1="46" y1="34" x2="218" y2="34" stroke="#1b2a4a" stroke-width="2"/>
  <line x1="46" y1="34" x2="46" y2="44" stroke="#1b2a4a" stroke-width="2"/>
  <line x1="132" y1="34" x2="132" y2="44" stroke="#1b2a4a" stroke-width="2"/>
  <line x1="218" y1="34" x2="218" y2="44" stroke="#1b2a4a" stroke-width="2"/>
  <rect x="8" y="44" width="76" height="60" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="46" y="60" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="monospace" fill="#1d4ed8">LEGISLATIVE</text>
  <text x="46" y="75" text-anchor="middle" font-size="8" font-family="monospace">Congress</text>
  <text x="46" y="92" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace">Writes Laws</text>
  <rect x="94" y="44" width="76" height="60" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="132" y="60" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="monospace" fill="#b45309">EXECUTIVE</text>
  <text x="132" y="75" text-anchor="middle" font-size="8" font-family="monospace">President</text>
  <text x="132" y="92" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace">Enforces Laws</text>
  <rect x="180" y="44" width="76" height="60" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="218" y="60" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="monospace" fill="#15803d">JUDICIAL</text>
  <text x="218" y="75" text-anchor="middle" font-size="8" font-family="monospace">Supreme Ct.</text>
  <text x="218" y="92" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace">Interprets</text>
</svg>`;

const SVG_CHECKS_BALANCES = `<svg viewBox="0 0 260 120" width="260" height="120" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <polygon points="130,22 44,96 216,96" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>
  <rect x="86" y="8" width="88" height="24" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="130" y="24" text-anchor="middle" font-size="9" font-weight="bold" font-family="monospace" fill="#1d4ed8">CONGRESS</text>
  <rect x="10" y="84" width="86" height="26" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="53" y="101" text-anchor="middle" font-size="9" font-weight="bold" font-family="monospace" fill="#b45309">PRESIDENT</text>
  <rect x="164" y="84" width="86" height="26" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="207" y="101" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="monospace" fill="#15803d">SUPREME CT</text>
  <text x="64" y="54" text-anchor="middle" font-size="7.5" font-weight="bold" font-family="monospace" fill="#dc2626">Veto / 2/3</text>
  <text x="196" y="54" text-anchor="middle" font-size="7.5" font-weight="bold" font-family="monospace" fill="#15803d">Judicial Review</text>
  <text x="130" y="108" text-anchor="middle" font-size="7.5" font-weight="bold" font-family="monospace" fill="#1b2a4a">Appoints Judges</text>
</svg>`;

const SVG_PRIMARY_PARCHMENT = `<svg viewBox="0 0 250 110" width="250" height="110" style="background:#fef9c3;border:2px solid #92400e;border-radius:8px;display:block;margin:0 auto;">
  <rect x="8" y="8" width="234" height="94" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.5" stroke-dasharray="3 2"/>
  <text x="125" y="26" text-anchor="middle" font-size="9.5" font-weight="bold" font-family="serif" fill="#78350f">PRIMARY SOURCE · 1776</text>
  <text x="125" y="47" text-anchor="middle" font-size="9.5" font-style="italic" font-family="serif" fill="#1b2a4a">"We hold these truths to be self-evident..."</text>
  <text x="125" y="66" text-anchor="middle" font-size="9.5" font-style="italic" font-family="serif" fill="#1b2a4a">"...consent of the governed."</text>
  <circle cx="212" cy="82" r="11" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/>
  <text x="212" y="85" text-anchor="middle" font-size="7" font-weight="bold" font-family="monospace" fill="#fef08a">1776</text>
  <text x="24" y="87" font-size="8" font-family="monospace" fill="#78350f">Eyewitness Founding Document</text>
</svg>`;

const SVG_US_TIMELINE = `<svg viewBox="0 0 270 105" width="270" height="105" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <text x="135" y="16" text-anchor="middle" font-size="9.5" font-weight="bold" font-family="monospace" fill="#1b2a4a">U.S. HISTORY TIMELINE</text>
  <line x1="18" y1="56" x2="252" y2="56" stroke="#1b2a4a" stroke-width="3"/>
  <circle cx="26" cy="56" r="5" fill="#ef4444"/><text x="26" y="44" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace">1776</text><text x="26" y="74" text-anchor="middle" font-size="7" font-family="monospace">Decl.</text>
  <circle cx="70" cy="56" r="5" fill="#f59e0b"/><text x="70" y="44" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace">1787</text><text x="70" y="74" text-anchor="middle" font-size="7" font-family="monospace">Const.</text>
  <circle cx="114" cy="56" r="5" fill="#10b981"/><text x="114" y="44" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace">1803</text><text x="114" y="74" text-anchor="middle" font-size="7" font-family="monospace">LA Pur.</text>
  <circle cx="158" cy="56" r="5" fill="#3b82f6"/><text x="158" y="44" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace">1865</text><text x="158" y="74" text-anchor="middle" font-size="7" font-family="monospace">13th Am.</text>
  <circle cx="202" cy="56" r="5" fill="#8b5cf6"/><text x="202" y="44" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace">1920</text><text x="202" y="74" text-anchor="middle" font-size="7" font-family="monospace">19th Am.</text>
  <circle cx="246" cy="56" r="5" fill="#ec4899"/><text x="246" y="44" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace">1964</text><text x="246" y="74" text-anchor="middle" font-size="7" font-family="monospace">Civ.Rts</text>
  <text x="135" y="94" text-anchor="middle" font-size="8" font-family="monospace" fill="#475569">Revolution → Constitution → Civil Rights</text>
</svg>`;

const SVG_WORLD_ATLAS = `<svg viewBox="0 0 260 120" width="260" height="120" style="background:#e0f2fe;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <line x1="10" y1="68" x2="250" y2="68" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
  <text x="246" y="64" text-anchor="end" font-size="7.5" font-weight="bold" font-family="monospace" fill="#dc2626">Equator (0° Lat)</text>
  <line x1="162" y1="10" x2="162" y2="112" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>
  <text x="166" y="20" font-size="7.5" font-weight="bold" font-family="monospace" fill="#1d4ed8">Prime Meridian (0° Lon)</text>
  <path d="M26,22 L76,20 L84,48 L56,64 L32,48 Z" fill="#86efac" stroke="#15803d" stroke-width="1.5"/>
  <text x="55" y="44" text-anchor="middle" font-size="7.5" font-weight="bold" font-family="monospace">N. America</text>
  <path d="M150,24 L196,22 L200,48 L156,50 Z" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>
  <text x="175" y="40" text-anchor="middle" font-size="7.5" font-weight="bold" font-family="monospace">Europe</text>
  <text x="118" y="48" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace" fill="#0369a1">Atlantic</text>
  <text x="118" y="58" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace" fill="#0369a1">Ocean</text>
  <circle cx="30" cy="96" r="14" fill="#fff" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="30" y="90" text-anchor="middle" font-size="7.5" font-weight="bold" font-family="monospace" fill="#dc2626">N</text>
  <text x="30" y="106" text-anchor="middle" font-size="7" font-family="monospace">S</text>
  <text x="20" y="99" text-anchor="middle" font-size="7" font-family="monospace">W</text>
  <text x="40" y="99" text-anchor="middle" font-size="7" font-family="monospace">E</text>
</svg>`;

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

const SVG_TRUNCATED_CHART = `<svg viewBox="0 0 240 120" width="240" height="120" style="background:#fff;border:2px solid #dc2626;border-radius:8px;display:block;margin:0 auto;">
  <text x="120" y="15" text-anchor="middle" font-size="9.5" font-weight="bold" font-family="monospace" fill="#dc2626">⚠ CHECK THE Y-AXIS!</text>
  <line x1="46" y1="24" x2="46" y2="96" stroke="#1b2a4a" stroke-width="2"/>
  <line x1="46" y1="96" x2="220" y2="96" stroke="#1b2a4a" stroke-width="2"/>
  <text x="40" y="30" text-anchor="end" font-size="8.5" font-family="monospace">100%</text>
  <text x="40" y="62" text-anchor="end" font-size="8.5" font-family="monospace">99%</text>
  <text x="40" y="96" text-anchor="end" font-size="8.5" font-weight="bold" font-family="monospace" fill="#dc2626">98%!</text>
  <rect x="74" y="74" width="44" height="22" fill="#94a3b8" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="96" y="70" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="monospace">98.5%</text>
  <text x="96" y="110" text-anchor="middle" font-size="8.5" font-family="monospace">Brand A</text>
  <rect x="148" y="34" width="44" height="62" fill="#ef4444" stroke="#1b2a4a" stroke-width="1.5"/>
  <text x="170" y="30" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="monospace">99.5%</text>
  <text x="170" y="110" text-anchor="middle" font-size="8.5" font-family="monospace">Brand B</text>
</svg>`;

const SVG_ELECTORAL_MAP = `<svg viewBox="0 0 260 110" width="260" height="110" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <text x="130" y="17" text-anchor="middle" font-size="9.5" font-weight="bold" font-family="monospace" fill="#1b2a4a">ELECTORAL COLLEGE (538 VOTES)</text>
  <rect x="20" y="32" width="110" height="26" fill="#3b82f6" stroke="#1b2a4a" stroke-width="1.5"/>
  <rect x="130" y="32" width="110" height="26" fill="#ef4444" stroke="#1b2a4a" stroke-width="1.5"/>
  <line x1="130" y1="24" x2="130" y2="66" stroke="#1b2a4a" stroke-width="2.5"/>
  <text x="130" y="79" text-anchor="middle" font-size="9.5" font-weight="bold" font-family="monospace" fill="#b45309">★ 270 TO WIN ★</text>
  <text x="130" y="98" text-anchor="middle" font-size="8" font-family="monospace" fill="#475569">State Votes = Senators (2) + House Seats</text>
</svg>`;

const SVG_FEDERALISM_VENN = `<svg viewBox="0 0 260 115" width="260" height="115" style="background:#fff;border:2px solid #1b2a4a;border-radius:8px;display:block;margin:0 auto;">
  <text x="130" y="14" text-anchor="middle" font-size="9.5" font-weight="bold" font-family="monospace" fill="#1b2a4a">FEDERALISM (SHARED POWER)</text>
  <circle cx="92" cy="64" r="42" fill="#dbeafe" fill-opacity="0.75" stroke="#2563eb" stroke-width="2"/>
  <circle cx="168" cy="64" r="42" fill="#dcfce7" fill-opacity="0.75" stroke="#16a34a" stroke-width="2"/>
  <text x="72" y="54" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace" fill="#1d4ed8">FEDERAL</text>
  <text x="72" y="68" text-anchor="middle" font-size="7.5" font-family="monospace">Defense</text>
  <text x="72" y="79" text-anchor="middle" font-size="7.5" font-family="monospace">Currency</text>
  <text x="130" y="58" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace" fill="#7c3aed">SHARED</text>
  <text x="130" y="71" text-anchor="middle" font-size="7.5" font-family="monospace">Taxes</text>
  <text x="130" y="82" text-anchor="middle" font-size="7.5" font-family="monospace">Courts</text>
  <text x="188" y="54" text-anchor="middle" font-size="8" font-weight="bold" font-family="monospace" fill="#15803d">STATES</text>
  <text x="188" y="68" text-anchor="middle" font-size="7.5" font-family="monospace">Schools</text>
  <text x="188" y="79" text-anchor="middle" font-size="7.5" font-family="monospace">Licenses</text>
</svg>`;

const BANKS = {
  constitution: [
    { prompt: "Which branch of the U.S. government has the power to WRITE federal laws?", svg: SVG_THREE_BRANCHES, answer: "Legislative Branch (Congress)", wrong: ["Executive Branch (President)", "Judicial Branch (Supreme Court)", "State Governors"], hint: "Legislate literally means to make laws (House + Senate)!" },
    { prompt: "If the President vetoes a bill, how can Congress still pass it using Checks & Balances?", svg: SVG_CHECKS_BALANCES, answer: "Override the veto with a 2/3 vote in both houses", wrong: ["Ask the Supreme Court to sign it", "Wait 10 days", "Hold a national coin flip"], hint: "2/3 supermajority in both the House and Senate overrides a veto!" },
    { prompt: "Which Amendment in the Bill of Rights protects freedom of speech, religion, and the press?", answer: "1st Amendment", wrong: ["4th Amendment", "10th Amendment", "19th Amendment"], hint: "The very FIRST Amendment protects the five core freedoms!" },
    { prompt: "Which branch of the U.S. government ENFORCES federal laws and commands the armed forces?", svg: SVG_THREE_BRANCHES, answer: "Executive Branch (President)", wrong: ["Legislative Branch", "Judicial Branch", "City Council"], hint: "Execute = carry out and enforce the laws!" },
    { prompt: "Which branch INTERPRETS the Constitution and decides if laws are constitutional?", svg: SVG_THREE_BRANCHES, answer: "Judicial Branch (Supreme Court & Federal Courts)", wrong: ["Executive Branch", "Legislative Branch", "Cabinet Departments"], hint: "Judges interpret laws and protect constitutional rights!" },
    { prompt: "How many U.S. Senators represent EACH state regardless of population?", answer: "2 Senators per state (100 total)", wrong: ["1 Senator", "10 Senators", "Based on state land area"], hint: "The Senate gives every state equal representation (2 each)!" },
    { prompt: "What determines how many representatives a state gets in the House of Representatives?", answer: "The state's population (counted every 10 years by the Census)", wrong: ["Each state always gets 2", "The state's geographic size", "How old the state is"], hint: "More populous states have more House seats!" },
    { prompt: "Which Amendment protects citizens against unreasonable searches and seizures without a warrant?", answer: "4th Amendment", wrong: ["1st Amendment", "8th Amendment", "22nd Amendment"], hint: "The 4th Amendment protects your privacy, home, and papers!" },
    { prompt: "Why did the Framers create SEPARATION OF POWERS across three branches?", svg: SVG_CHECKS_BALANCES, answer: "So no single person or branch can hold absolute, unchecked power", wrong: ["To make voting illegal", "To eliminate state governments", "To copy European monarchies"], hint: "Dividing power prevents tyranny!" },
    { prompt: "What are the first ten amendments to the U.S. Constitution collectively called?", answer: "The Bill of Rights", wrong: ["The Magna Carta", "The Articles of Confederation", "The Federalist Papers"], hint: "Added in 1791 to explicitly guarantee individual liberties!" },
    { prompt: "How can the Supreme Court check the power of Congress under Checks & Balances?", svg: SVG_CHECKS_BALANCES, answer: "Declare an unconstitutional law invalid (Judicial Review)", wrong: ["Veto bills before voting", "Write replacement taxes", "Fire all Senators"], hint: "Courts strike down laws that violate the Constitution!" },
    { prompt: "Which Amendment guarantees the right to a speedy, public trial by an impartial jury in criminal cases?", answer: "6th Amendment", wrong: ["1st Amendment", "3rd Amendment", "10th Amendment"], hint: "The 6th Amendment also guarantees the right to legal counsel (a lawyer)!" },
    { prompt: "Under Article II of the Constitution, who serves as Commander-in-Chief of the U.S. military?", answer: "The President of the United States", wrong: ["The Speaker of the House", "The Chief Justice", "The Senate Majority Leader"], hint: "Civilian control of the military places the President as Commander-in-Chief!" },
    { prompt: "Which Amendment reserves powers NOT given to the federal government to the states or the people?", answer: "10th Amendment", wrong: ["2nd Amendment", "5th Amendment", "8th Amendment"], hint: "The 10th Amendment is the Bill of Rights cornerstone of Federalism!" }
  ],
  sources: [
    { prompt: 'Declaration of Independence (1776): "Governments derive their just powers from the consent of the governed." This means:', svg: SVG_PRIMARY_PARCHMENT, answer: "Government power comes from the people", wrong: ["Kings rule by birthright", "Only judges can vote", "Taxes should be zero"], hint: '"Consent of the governed" = popular sovereignty (rule by the people)!' },
    { prompt: "Which of the following is a PRIMARY source from the Civil War?", answer: "A diary written by a soldier in 1863", wrong: ["A 2024 history textbook", "A modern documentary film", "An encyclopedia article"], hint: "Primary sources are created AT THE TIME of the event by an eyewitness!" },
    { prompt: 'Gettysburg Address (1863): Lincoln spoke of "government of the people, by the people, for the people" to emphasize:', answer: "Preserving democratic self-government", wrong: ["Expanding overseas colonies", "Ending all elections", "Building railroads"], hint: "Lincoln was reaffirming the core promise of democracy!" },
    { prompt: 'Preamble to the Constitution: "We the People of the United States..." establishes which principle?', svg: SVG_PRIMARY_PARCHMENT, answer: "Popular sovereignty (the people are the source of authority)", wrong: ["Rule by hereditary nobility", "Military dictatorship", "No written laws"], hint: 'Starting with "We the People" places authority in citizens!' },
    { prompt: "Which of the following is a SECONDARY source about the American Revolution?", answer: "A biography of George Washington written in 2018", wrong: ["Paul Revere's 1775 letter", "The original 1776 Declaration", "A soldier's 1777 journal"], hint: "Secondary sources analyze and interpret events AFTER they happened!" },
    { prompt: "Why were the Federalist Papers (1787–1788) written by Hamilton, Madison, and Jay?", answer: "To persuade states to ratify the new U.S. Constitution", wrong: ["To declare war on Spain", "To invent the telegraph", "To ban newspapers"], hint: "They explained how the Constitution's checks and balances would work!" },
    { prompt: "In 1215, England's Magna Carta introduced what landmark idea later echoed in the U.S. Constitution?", answer: "Rule of law—even the king must obey the law", wrong: ["Universal internet access", "Paper currency", "Space exploration"], hint: "Magna Carta limited royal power and protected due process!" },
    { prompt: "When analyzing a historical political cartoon, what should you identify FIRST?", answer: "The cartoonist's point of view, symbols, and historical context", wrong: ["The price of ink", "How many words rhyme", "Whether it uses color"], hint: "Political cartoons use exaggeration and symbols to argue a viewpoint!" },
    { prompt: 'Martin Luther King Jr.\'s "I Have a Dream" speech (1963) appealed directly to:', answer: "America's founding ideals of equality and freedom for all", wrong: ["Ending the Constitution", "Closing public schools", "Lowering speed limits"], hint: "He called the Declaration of Independence a 'promissory note' for all citizens!" },
    { prompt: "Why do historians compare MULTIPLE primary sources about the same event?", answer: "To cross-check facts and understand different eyewitness perspectives", wrong: ["Because one source is always illegible", "To make books heavier", "To avoid reading dates"], hint: "Every eyewitness has a limited angle—corroboration gives the full picture!" },
    { prompt: "A historian reads a 1920 newspaper editorial written the day the 19th Amendment passed. What kind of source is it?", answer: "A primary source showing contemporary public opinion", wrong: ["A secondary encyclopedia", "A modern fictional novel", "An archaeological fossil"], hint: "Newspapers published at the time of an event are valuable primary sources!" },
    { prompt: "What did President Abraham Lincoln's Emancipation Proclamation (1863) declare?", answer: "That enslaved people in rebelling Confederate states were free", wrong: ["The end of World War I", "The Louisiana Purchase", "Women's suffrage nationwide"], hint: "It transformed the Civil War into a decisive fight for freedom!" },
    { prompt: "Why is checking the DATE and AUTHOR of a historical document essential when reading a primary source?", answer: "It reveals the author's perspective, purpose, and historical context", wrong: ["To count the number of syllables", "Because older ink is always wrong", "To ignore the main message"], hint: "Sourcing (who wrote it, when, and why) unlocks deeper meaning!" },
    { prompt: "Which 1620 agreement signed by Pilgrims aboard ship established an early model of self-government?", answer: "The Mayflower Compact", wrong: ["The Treaty of Paris", "The Monroe Doctrine", "The Bill of Rights"], hint: "Signers agreed to form a 'civil body politic' and obey fair laws together!" }
  ],
  history: [
    { prompt: "Why did American colonists protest 'No taxation without representation' before 1776?", answer: "Britain taxed them even though colonists had no elected voice in Parliament", wrong: ["They refused to use paper money", "They wanted higher tariffs", "They had no ships"], hint: "They wanted elected representatives to approve taxes!" },
    { prompt: "What major change did the 13th Amendment (1865) achieve after the Civil War?", svg: SVG_US_TIMELINE, answer: "Abolished slavery across the United States", wrong: ["Created the Supreme Court", "Started the Space Race", "Lowered the voting age to 18"], hint: "13th = Freedom from slavery, 14th = Equal citizenship, 15th = Voting rights!" },
    { prompt: "What was the main goal of the 1964 Civil Rights Act?", answer: "Outlaw discrimination based on race, color, religion, sex, or national origin", wrong: ["Start the Louisiana Purchase", "Build the Panama Canal", "End Prohibition"], hint: "A landmark victory of the Civil Rights Movement!" },
    { prompt: "How did the Louisiana Purchase (1803) transform the young United States?", svg: SVG_US_TIMELINE, answer: "It roughly doubled U.S. territory and secured the Mississippi River", wrong: ["It ended World War I", "It created the Bill of Rights", "It built the Erie Canal"], hint: "President Jefferson bought the vast territory from France for $15 million!" },
    { prompt: "What major right did the 19th Amendment (1920) guarantee nationwide?", answer: "Women's right to vote (women's suffrage)", wrong: ["Freedom of speech", "Abolition of poll taxes", "18-year-old voting"], hint: "Decades of advocacy by suffragists won the 19th Amendment!" },
    { prompt: "What was the primary goal of President Franklin D. Roosevelt's New Deal in the 1930s?", answer: "Relief, recovery, and reform to lift America out of the Great Depression", wrong: ["To colonize Mars", "To start the Gold Rush", "To end all railroads"], hint: "New Deal programs created jobs, bank insurance (FDIC), and Social Security!" },
    { prompt: "What did the Supreme Court rule in Brown v. Board of Education (1954)?", answer: "Racial segregation in public schools is unconstitutional", wrong: ["States can print their own coins", "Schools cannot have libraries", "Voting is optional"], hint: 'It overturned "separate but equal" in public education!' },
    { prompt: "How did the Industrial Revolution of the 1800s change daily life in America?", answer: "Factories, railroads, and machines shifted workers from farms to growing cities", wrong: ["Everyone moved back to hunting", "All factories closed", "Telegraphs were banned"], hint: "Mechanization and rail transport sparked rapid urbanization!" },
    { prompt: "Why did the United States replace the Articles of Confederation with the Constitution in 1787?", answer: "The Articles gave the national government too little power to tax or enforce laws", wrong: ["The Articles gave the President too much power", "There were too many states", "They lost the paper"], hint: "Under the Articles, Congress couldn't even levy taxes or regulate interstate trade!" },
    { prompt: "What was the Cold War (1947–1991) primarily a rivalry between?", answer: "The United States (democratic/capitalist) and the Soviet Union (communist)", wrong: ["Spain and Portugal", "Rome and Carthage", "North and South America"], hint: "It was a decades-long ideological, economic, and space-race standoff!" },
    { prompt: "According to the U.S. History Timeline, which landmark event occurred in 1803?", svg: SVG_US_TIMELINE, answer: "The Louisiana Purchase", wrong: ["The 13th Amendment", "The Civil Rights Act", "The Declaration of Independence"], hint: "Look at the green dot on the timeline at 1803!" },
    { prompt: "What event in December 1941 directly led the United States to enter World War II?", answer: "The attack on Pearl Harbor", wrong: ["The Boston Tea Party", "The Moon landing", "The Louisiana Purchase"], hint: "President Roosevelt called December 7, 1941 'a date which will live in infamy'!" },
    { prompt: "What did the 15th Amendment (1870) prohibit states from doing?", answer: "Denying the right to vote based on race, color, or previous servitude", wrong: ["Building public railroads", "Collecting state sales tax", "Electing state governors"], hint: "The 15th Amendment was the third Reconstruction Amendment protecting voting rights!" },
    { prompt: "What was the main purpose of the Marshall Plan (1948) after World War II?", answer: "Provide U.S. economic aid to help rebuild Western Europe", wrong: ["Build the Panama Canal", "Abolish state legislatures", "Explore Antarctica"], hint: "Rebuilding war-torn Europe strengthened democratic allies and global trade!" }
  ],
  geography: [
    { prompt: "Lines of LATITUDE (like the Equator) run horizontally and measure distance:", svg: SVG_WORLD_ATLAS, answer: "North or South of the Equator", wrong: ["East or West of the Prime Meridian", "Above sea level", "Between time zones"], hint: "Remember 'Lat is Flat' — like ladder rungs climbing North & South!" },
    { prompt: "Why have major human cities historically grown right beside rivers and coastlines?", answer: "Fresh water, fertile farmland, and easier trade/transportation", wrong: ["To avoid sunlight", "Because mountains have no air", "To stay far from fish"], hint: "Rivers provided drinking water, irrigation, and shipping highways!" },
    { prompt: "Which ocean lies between the East Coast of North America and Europe?", svg: SVG_WORLD_ATLAS, answer: "Atlantic Ocean", wrong: ["Pacific Ocean", "Indian Ocean", "Arctic Ocean"], hint: "The Mayflower crossed the Atlantic Ocean!" },
    { prompt: "Lines of LONGITUDE (meridians) run from pole to pole and measure distance:", svg: SVG_WORLD_ATLAS, answer: "East or West of the Prime Meridian", wrong: ["North or South of the Equator", "Below ocean depth", "Rainfall per year"], hint: "Longitude lines are LONG vertical arcs that also organize world time zones!" },
    { prompt: "What is the main difference between WEATHER and CLIMATE?", answer: "Weather is short-term daily conditions; climate is the long-term average pattern", wrong: ["Climate only happens in summer", "Weather only happens indoors", "They are identical"], hint: "Climate is what you expect over decades; weather is what you wear today!" },
    { prompt: "Which massive mountain range stretches down the western side of North America?", answer: "The Rocky Mountains", wrong: ["The Himalayas", "The Alps", "The Andes"], hint: "The Rockies run from Canada all the way through New Mexico!" },
    { prompt: "How does a map's SCALE BAR help a traveler?", answer: "It converts inches/centimeters on the map into real-world miles or kilometers", wrong: ["It shows who lives in each town", "It measures wind speed", "It points to the Moon"], hint: "Without a scale, you wouldn't know if two cities are 5 miles or 500 miles apart!" },
    { prompt: "Why are regions near the Equator generally warm year-round?", answer: "They receive direct, concentrated sunlight throughout the entire year", wrong: ["They are closer to volcanoes", "They have no oceans", "Wind never blows there"], hint: "Direct overhead sunlight heats the tropics much more than slanted polar rays!" },
    { prompt: "Which man-made waterway connects the Atlantic and Pacific Oceans in Central America?", answer: "The Panama Canal", wrong: ["The Suez Canal", "The Grand Canyon", "The Mississippi River"], hint: "Opened in 1914, it saved ships a massive voyage around South America!" },
    { prompt: "Moving from rural farms into rapidly growing cities in search of jobs is called:", answer: "Urbanization", wrong: ["Glaciation", "Photosynthesis", "Isolation"], hint: "Urban = city! Industrial growth drove worldwide urbanization!" },
    { prompt: "Looking at the World Atlas diagram, what is the 0° line of LONGITUDE running vertically?", svg: SVG_WORLD_ATLAS, answer: "The Prime Meridian", wrong: ["The Equator", "The Tropic of Cancer", "The Arctic Circle"], hint: "The Prime Meridian passes through Greenwich, England at 0° longitude!" },
    { prompt: "Which ocean is the LARGEST and deepest on Earth, bordering the West Coast of North America?", answer: "Pacific Ocean", wrong: ["Atlantic Ocean", "Arctic Ocean", "Indian Ocean"], hint: "The Pacific Ocean covers nearly one-third of Earth's entire surface!" },
    { prompt: "What is a 'rain shadow' created by a tall mountain range?", answer: "A dry region on the downwind side because mountains block moist air", wrong: ["A shadow cast by thunderclouds at noon", "A tropical rainforest valley", "An underground river"], hint: "Moist air cools and drops rain on the windward slope, leaving dry air behind the peak!" },
    { prompt: "Which imaginary line at 0° LATITUDE divides Earth into the Northern and Southern Hemispheres?", answer: "The Equator", wrong: ["The Prime Meridian", "The International Date Line", "The Mason-Dixon Line"], hint: "Equator sounds like 'equal'—it splits Earth into equal north and south halves!" }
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
    { prompt: "What happens when a government or household spends MORE money than it takes in?", answer: "A budget deficit (requiring borrowing)", wrong: ["A budget surplus", "Zero opportunity cost", "Instant deflation"], hint: "Spending > Income = Deficit; Income > Spending = Surplus!" },
    { prompt: "What is the main difference between a DEBIT card and a CREDIT card?", answer: "A debit card spends money directly from your checking account; a credit card borrows money you must repay", wrong: ["Debit cards charge 30% interest daily", "Credit cards never need to be repaid", "They work identically"], hint: "Debit = your own money now; Credit = a short-term loan!" },
    { prompt: "What is an EMERGENCY FUND in personal finance?", answer: "Cash savings set aside to cover unexpected expenses without going into debt", wrong: ["A high-risk lottery ticket", "Money spent on vacations", "A business tariff"], hint: "Keeping 3–6 months of essentials saved protects you from surprise bills!" },
    { prompt: "When a single company controls an entire market with no competition, economists call it a:", answer: "Monopoly", wrong: ["Democracy", "Surplus", "Tariff"], hint: "Mono- means 'one'—one seller controlling the whole market!" },
    { prompt: "According to the Law of Demand shown on the red curve, if a snack's price rises sharply, quantity demanded usually:", svg: SVG_SUPPLY_DEMAND, answer: "Decreases (fewer shoppers buy it)", wrong: ["Triples automatically", "Stays frozen forever", "Turns negative"], hint: "Higher prices discourage buyers, moving left along the red Demand curve!" }
  ],
  media: [
    { prompt: "Which statement is a verifiable FACT rather than an opinion?", answer: "The U.S. Constitution was ratified in 1788.", wrong: ["History is the most exciting school subject.", "Summer is better than winter.", "Pizza tastes way better than burgers."], hint: "Facts can be proven true or false with objective evidence!" },
    { prompt: "This news chart starts its Y-axis at 98% instead of 0%, making a tiny 1% gap look huge. This is:", svg: SVG_TRUNCATED_CHART, answer: "A misleading/truncated graph", wrong: ["A primary source", "Checks and balances", "An unbiased control"], hint: "Always check the Y-axis scale before trusting a dramatic-looking chart!" },
    { prompt: "Before sharing a surprising headline online, what is the smartest fact-checking step?", answer: "Check the original source and verify across multiple reliable outlets", wrong: ["Share it immediately if it has lots of likes", "Only read the headline", "Assume caps-lock means it's true"], hint: "Lateral reading across trustworthy sources catches misinformation!" },
    { prompt: "What is CONFIRMATION BIAS when reading news?", answer: "Favoring information that already agrees with what you believe while ignoring contrary facts", wrong: ["Double-checking a receipt", "Reading two newspapers", "Asking a librarian"], hint: "Good critical thinkers actively seek evidence from multiple sides!" },
    { prompt: "An article labeled 'SPONSORED CONTENT' on a news site means:", answer: "A company paid to place it as advertising, not independent journalism", wrong: ["It won a Pulitzer Prize", "It is an official government law", "It was peer-reviewed by scientists"], hint: "Always notice who funded a piece of media!" },
    { prompt: "Why are 'clickbait' headlines written with extreme shock words ('YOU WON'T BELIEVE...')?", answer: "To provoke strong emotions and get clicks/ad revenue rather than inform calmly", wrong: ["To summarize neutral data", "Because shorter words are banned", "To cite primary sources"], hint: "Emotional outrage is often used to bypass critical thinking!" },
    { prompt: "What makes a news report BALANCED and objective?", answer: "It cites verified evidence, separates facts from opinion, and includes multiple viewpoints", wrong: ["It uses all-caps exclamation marks", "It hides its sources", "It only quotes one anonymous comment"], hint: "Look for named sources, verifiable data, and fair representation!" },
    { prompt: "What is a 'filter bubble' or 'echo chamber' on social media?", answer: "Algorithms showing mostly posts you already agree with, hiding other perspectives", wrong: ["A literal glass dome", "A free fact-checking tool", "A library reading room"], hint: "Algorithms optimize for engagement, so intentionally read diverse reliable sources!" },
    { prompt: "If a viral photo claims to show a flood 'happening today,' how can you verify it?", answer: "Run a reverse-image search to check when and where the photo was actually taken", wrong: ["Count the number of emojis", "Zoom in on the clouds", "Assume viral posts are always live"], hint: "Old photos are frequently recycled with false captions!" },
    { prompt: "Why is a free, independent press protected by the 1st Amendment?", answer: "So journalists can investigate issues and inform citizens without government censorship", wrong: ["So newspapers are always free of charge", "So ads have no rules", "To replace Congress"], hint: "An informed public is essential for a healthy democracy!" },
    { prompt: "Why should you check the 'About' page and funding of an unfamiliar news website?", answer: "To evaluate its credibility, expertise, and possible bias or conflicts of interest", wrong: ["To see its font size", "Because every website is a government agency", "To count its banner ads"], hint: "Knowing who runs and funds a site helps you judge trustworthiness!" },
    { prompt: "What is SATIRE in media (such as a parody news website)?", answer: "Humor or exaggeration meant to poke fun at issues—not literal factual reporting", wrong: ["An official court ruling", "A peer-reviewed census", "A breaking weather alert"], hint: "Always check if a wild headline comes from a satire/parody outlet before sharing!" },
    { prompt: "What is the key difference between MISINFORMATION and DISINFORMATION?", answer: "Misinformation is false info shared by mistake; disinformation is deliberately created to deceive", wrong: ["They are both verified facts", "Disinformation only appears in textbooks", "Misinformation is always illegal"], hint: "Dis-information involves deliberate intent to mislead!" },
    { prompt: "When a viral post quotes a dramatic statistic without citing the study or sample size, a smart reader should:", answer: "Look up the original data and check how the study was conducted", wrong: ["Repost it immediately", "Assume big numbers are always true", "Delete all graphs"], hint: "Missing sources are a major red flag—always trace claims to the original data!" }
  ],
  finale: [
    { prompt: "Under FEDERALISM, power in the United States is shared between:", svg: SVG_FEDERALISM_VENN, answer: "The national (federal) government and state governments", wrong: ["Only the President and mayors", "Foreign kings and Congress", "Banks and newspapers"], hint: "Federalism divides authority between Washington D.C. and the 50 states!" },
    { prompt: "If consumer DEMAND for a popular console skyrockets while SUPPLY stays tiny, what usually happens to the price?", svg: SVG_SUPPLY_DEMAND, answer: "The price rises", wrong: ["The price drops to zero", "Supply instantly triples overnight", "Taxes become illegal"], hint: "High demand + low supply drives prices up!" },
    { prompt: "Which constitutional principle gives the Supreme Court the power to strike down an unconstitutional law?", svg: SVG_CHECKS_BALANCES, answer: "Judicial Review (Marbury v. Madison)", wrong: ["Executive Veto", "Filibuster", "Electoral College"], hint: "Established in 1803, Judicial Review lets courts review laws against the Constitution!" },
    { prompt: "Which civic duty is REQUIRED by law for eligible U.S. citizens when summoned?", answer: "Serving on a jury", wrong: ["Running for Senate", "Writing a newspaper column", "Joining a political party"], hint: "Jury duty guarantees citizens a fair trial by their peers!" },
    { prompt: "What does the 14th Amendment's 'Equal Protection Clause' guarantee?", answer: "States must apply the law fairly and equally to all people", wrong: ["Every state must have the same weather", "No state can build highways", "Only federal courts exist"], hint: "The 14th Amendment is a cornerstone of U.S. civil rights!" },
    { prompt: "When a country specializes in goods it produces efficiently and trades with others, both countries generally:", answer: "Gain access to more goods at lower cost (comparative advantage)", wrong: ["Lose all their jobs", "Run out of currency", "Stop producing food"], hint: "Specialization and voluntary trade expand total wealth!" },
    { prompt: "Which document serves as the 'Supreme Law of the Land' in the United States?", answer: "The U.S. Constitution", wrong: ["The Mayflower Compact", "A state driver's handbook", "The Gettysburg Address"], hint: "Article VI's Supremacy Clause makes the Constitution the highest law!" },
    { prompt: "In a representative democracy (republic), how do citizens hold elected leaders accountable?", answer: "Through free, regular elections, petitions, and peaceful civic participation", wrong: ["By waiting for a monarch", "By banning public debate", "Leaders serve for life without votes"], hint: "Voting and active citizenship keep representatives accountable!" },
    { prompt: "Why does the Federal Reserve adjust interest rates?", answer: "To promote stable prices (control inflation) and healthy employment", wrong: ["To pass criminal laws", "To draw state borders", "To count the Census"], hint: "Higher rates cool inflation; lower rates encourage borrowing and growth!" },
    { prompt: "What is the main purpose of the Electoral College in U.S. presidential elections?", svg: SVG_ELECTORAL_MAP, answer: "Each state casts electoral votes (equal to its Senators + Representatives) to elect the President", wrong: ["To grade college essays", "To appoint local sheriffs", "To write state budgets"], hint: "A candidate needs at least 270 of 538 electoral votes to win!" },
    { prompt: "In the Federalism diagram, which power is SHARED (concurrent) by both federal and state governments?", svg: SVG_FEDERALISM_VENN, answer: "Collecting taxes and running court systems", wrong: ["Printing U.S. currency", "Declaring war on foreign nations", "Issuing state driver's licenses alone"], hint: "Look in the overlapping purple center of the Venn diagram!" },
    { prompt: "What right did the 26th Amendment (1971) guarantee nationwide?", answer: "The right for citizens to vote starting at age 18", wrong: ["Free college tuition", "Term limits for Supreme Court justices", "Abolition of income taxes"], hint: "Passed during the Vietnam War era: 'Old enough to fight, old enough to vote!'" },
    { prompt: "What is DUE PROCESS of law (protected by the 5th and 14th Amendments)?", answer: "Government must follow fair, established legal procedures before depriving anyone of life, liberty, or property", wrong: ["Laws change every Tuesday", "Taxes are optional", "Police never need warrants"], hint: "Due process guarantees fairness and notice in every legal proceeding!" },
    { prompt: "In a market economy, how does healthy COMPETITION among businesses benefit consumers?", answer: "It encourages lower prices, higher quality, and innovation", wrong: ["It removes all product choices", "It forces prices to double", "It bans advertising"], hint: "Businesses compete for customers by offering better value and new ideas!" }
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

export const LEVEL_LESSONS = {
  constitution: [
    {
      icon: "🏛️",
      title: "The Three Branches of U.S. Government",
      bullets: [
        "Legislative Branch (Congress = House + Senate): WRITES federal laws.",
        "Executive Branch (President): ENFORCES federal laws and commands the armed forces.",
        "Judicial Branch (Supreme Court & Federal Courts): INTERPRETS the Constitution and reviews laws."
      ],
      spoken: "The three branches of U.S. government! The Legislative Branch, Congress, writes laws. The Executive Branch, the President, enforces laws. And the Judicial Branch, the Supreme Court, interprets the Constitution."
    },
    {
      icon: "⚖️",
      title: "Checks, Balances & Representation",
      bullets: [
        "Separation of Powers ensures no single person or branch holds absolute, unchecked power.",
        "If the President vetoes a bill, Congress can override the veto with a 2/3 vote in BOTH houses!",
        "Every state gets 2 Senators (equal representation), while House seats depend on population (counted every 10 years by the Census)."
      ],
      spoken: "Checks, balances, and representation! Separation of powers prevents tyranny. Congress can override a presidential veto with a two-thirds vote in both houses. Every state gets two Senators, while House seats are based on population."
    },
    {
      icon: "📜",
      title: "The Bill of Rights (First 10 Amendments)",
      bullets: [
        "Added in 1791 to explicitly protect individual liberties against government overreach.",
        "1st Amendment: protects freedom of speech, religion, press, assembly, and petition.",
        "4th Amendment: protects citizens against unreasonable searches and seizures without a warrant!"
      ],
      spoken: "The Bill of Rights is the first ten amendments to the Constitution! The First Amendment protects speech, religion, and the press, and the Fourth Amendment protects against unreasonable searches without a warrant."
    }
  ],
  sources: [
    {
      icon: "📜",
      title: "Founding Documents & Popular Sovereignty",
      bullets: [
        "Declaration of Independence (1776): 'consent of the governed' means government power comes from the PEOPLE.",
        "Preamble ('We the People...') establishes popular sovereignty; Magna Carta (1215) introduced the Rule of Law.",
        "The Federalist Papers (Hamilton, Madison, Jay) were written to persuade states to ratify the Constitution!"
      ],
      spoken: "Founding documents and popular sovereignty! Consent of the governed and We the People mean power comes from citizens. Magna Carta established rule of law, and the Federalist Papers urged ratification of the Constitution."
    },
    {
      icon: "🔎",
      title: "Primary vs. Secondary Sources",
      bullets: [
        "Primary Source: created AT THE TIME of an event by an eyewitness (e.g., an 1863 Civil War soldier's diary).",
        "Secondary Source: analyzes or interprets events AFTERWARD (e.g., a 2018 biography or textbook).",
        "Historians compare MULTIPLE primary sources to cross-check facts and understand different perspectives!"
      ],
      spoken: "Primary versus secondary sources! A primary source is an eyewitness record from the time, like a soldier's diary. A secondary source is written later, like a textbook or biography. Comparing multiple sources gives the clearest picture."
    },
    {
      icon: "🎙️",
      title: "Speeches & Political Cartoons",
      bullets: [
        "Lincoln's Gettysburg Address ('of, by, for the people') reaffirmed democratic self-government.",
        "Dr. Martin Luther King Jr.'s 'I Have a Dream' speech appealed to America's founding ideals of equality.",
        "When reading a political cartoon, first identify the cartoonist's point of view, symbols, and historical context!"
      ],
      spoken: "Speeches and political cartoons! Lincoln's Gettysburg Address and Dr. King's I Have a Dream speech both appealed to democratic equality. For political cartoons, always examine the symbols, viewpoint, and historical context."
    }
  ],
  history: [
    {
      icon: "🗽",
      title: "Revolution to Constitution (1776–1803)",
      bullets: [
        "Colonists protested 'No taxation without representation' because they had no elected voice in British Parliament.",
        "The Articles of Confederation gave Congress too little power to tax or enforce laws, leading to the 1787 Constitution.",
        "The Louisiana Purchase (1803) roughly doubled U.S. territory and secured the Mississippi River!"
      ],
      spoken: "Revolution to Constitution! Colonists opposed taxes without elected representation. Because the Articles of Confederation were too weak, Americans wrote the Constitution in 1787. In 1803, the Louisiana Purchase doubled U.S. territory."
    },
    {
      icon: "🚂",
      title: "Civil War, Reconstruction & Industry",
      bullets: [
        "13th Amendment (1865): abolished slavery across the United States.",
        "The Industrial Revolution shifted workers from farms into growing cities with factories and railroads.",
        "The 19th Amendment (1920) guaranteed women's right to vote nationwide!"
      ],
      spoken: "Civil War, Reconstruction, and Industry! The Thirteenth Amendment abolished slavery in 1865. The Industrial Revolution brought factories, railroads, and growing cities, and the Nineteenth Amendment won women's suffrage in 1920."
    },
    {
      icon: "🤝",
      title: "New Deal, Civil Rights & Cold War",
      bullets: [
        "FDR's New Deal (1930s) focused on Relief, Recovery, and Reform to lift America out of the Great Depression.",
        "Brown v. Board of Education (1954) outlawed school segregation; the 1964 Civil Rights Act banned discrimination.",
        "The Cold War (1947–1991) was a long rivalry between the democratic United States and the communist Soviet Union."
      ],
      spoken: "The New Deal, Civil Rights, and the Cold War! FDR's New Deal fought the Great Depression. Brown versus Board of Education and the 1964 Civil Rights Act outlawed segregation and discrimination, while the Cold War pitted the U.S. against the Soviet Union."
    }
  ],
  geography: [
    {
      icon: "🧭",
      title: "Latitude, Longitude & Map Scales",
      bullets: [
        "Latitude ('Lat is Flat') runs horizontally and measures North/South of the Equator.",
        "Longitude (meridians) runs pole-to-pole and measures East/West of the Prime Meridian.",
        "A map's Scale Bar converts map inches/cm into real-world miles or kilometers!"
      ],
      spoken: "Latitude, longitude, and map scales! Latitude lines run horizontally north and south of the Equator. Longitude runs east and west of the Prime Meridian. Scale bars convert map distances into real miles or kilometers."
    },
    {
      icon: "🌊🏔️",
      title: "Landforms, Oceans & Waterways",
      bullets: [
        "The Atlantic Ocean lies between North America's East Coast and Europe; the Rocky Mountains run down western North America.",
        "The Panama Canal connects the Atlantic and Pacific Oceans in Central America.",
        "Major cities historically grew beside rivers and coastlines for fresh water, fertile soil, and trade!"
      ],
      spoken: "Landforms, oceans, and waterways! The Atlantic lies between North America and Europe, the Rockies span the West, the Panama Canal links Atlantic and Pacific, and historic cities grew beside rivers for water and trade."
    },
    {
      icon: "☀️🏙️",
      title: "Climate vs. Weather & Urbanization",
      bullets: [
        "Weather is short-term daily conditions; Climate is the long-term average pattern over decades.",
        "Regions near the Equator stay warm year-round because they receive direct, concentrated sunlight.",
        "Moving from rural farms into growing cities for jobs is called Urbanization!"
      ],
      spoken: "Climate versus weather and urbanization! Weather is daily; climate is the long-term pattern. The Equator is warm from direct sunlight, and moving from farms to cities is called urbanization."
    }
  ],
  economics: [
    {
      icon: "📊",
      title: "Scarcity, Opportunity Cost & Profit",
      bullets: [
        "Scarcity: human wants are unlimited, while resources (time, money, materials) are limited.",
        "Opportunity Cost: the value of the next-best alternative you give up when making a choice.",
        "Profit = Revenue − Expenses (e.g., $60 revenue − $22 expenses = $38 profit)!"
      ],
      spoken: "Scarcity, opportunity cost, and profit! Scarcity forces trade-offs, opportunity cost is the next-best choice you give up, and profit equals revenue minus expenses."
    },
    {
      icon: "📈",
      title: "Supply, Demand & Market Equilibrium",
      bullets: [
        "On a Supply & Demand graph, the intersection point is Equilibrium Price (where supply equals demand).",
        "High demand + low supply pushes prices UP; high supply + low demand pushes prices DOWN.",
        "A Tariff is a tax on imported goods; GDP measures a nation's total annual goods and services!"
      ],
      spoken: "Supply, demand, and equilibrium! Where supply meets demand is the market equilibrium price. High demand with scarce supply raises prices. Tariffs tax imports, and GDP measures total national production."
    },
    {
      icon: "💰",
      title: "Saving, Inflation & Investing",
      bullets: [
        "Compound Interest grows savings exponentially because you earn interest on BOTH principal AND prior interest.",
        "Inflation is a general rise in prices over time; spending more than income creates a budget deficit.",
        "Diversifying investments across many companies lowers risk so one failure won't wipe out savings!"
      ],
      spoken: "Saving, inflation, and investing! Compound interest earns interest on previous interest. Inflation means prices rise over time, spending more than income causes a deficit, and diversifying reduces risk."
    }
  ],
  media: [
    {
      icon: "📰",
      title: "Facts, Opinions & Verification",
      bullets: [
        "A Fact can be proven true or false with objective evidence; an Opinion expresses personal taste or value.",
        "Before sharing a surprising headline, verify the original source across multiple reliable outlets (lateral reading).",
        "Use reverse-image search to check whether a viral photo was recycled from an older event!"
      ],
      spoken: "Facts, opinions, and verification! Facts are provable with evidence. Always check original sources across multiple reliable outlets before sharing, and reverse-image search suspicious viral photos."
    },
    {
      icon: "📉",
      title: "Spotting Bias, Clickbait & Misleading Charts",
      bullets: [
        "Watch out for truncated Y-axes (e.g., starting at 98% instead of 0%) that exaggerate tiny differences!",
        "Confirmation Bias is favoring stories that already match your beliefs; Filter Bubbles show mostly one viewpoint.",
        "Clickbait uses extreme shock words for ad clicks, and 'Sponsored Content' is paid advertising!"
      ],
      spoken: "Spotting bias, clickbait, and misleading charts! Check graph scales so truncated axes don't fool you. Watch out for confirmation bias, algorithm filter bubbles, clickbait headlines, and paid sponsored content."
    },
    {
      icon: "🗽",
      title: "Balanced Journalism & Free Press",
      bullets: [
        "Balanced reporting cites verified evidence, separates facts from opinion, and includes multiple viewpoints.",
        "The 1st Amendment protects an independent press so citizens stay informed without government censorship!"
      ],
      spoken: "Balanced journalism and a free press! Trustworthy reports cite evidence and show multiple viewpoints, and the First Amendment protects an independent press for a healthy democracy."
    }
  ],
  finale: [
    {
      icon: "🇺🇸",
      title: "Constitutional Foundations",
      bullets: [
        "The U.S. Constitution is the 'Supreme Law of the Land' (Article VI Supremacy Clause).",
        "Federalism shares power between the national government and state governments.",
        "Judicial Review (Marbury v. Madison, 1803) lets the Supreme Court strike down unconstitutional laws!"
      ],
      spoken: "Constitutional foundations! The Constitution is the supreme law of the land, federalism divides power between national and state governments, and judicial review lets courts strike down unconstitutional laws."
    },
    {
      icon: "🗳️",
      title: "Citizenship, Rights & Elections",
      bullets: [
        "The 14th Amendment's Equal Protection Clause requires states to apply the law fairly to all people.",
        "Serving on a jury when summoned is a civic duty required by law; free elections hold leaders accountable.",
        "In the Electoral College, states cast electoral votes (Senators + Representatives) — 270 of 538 wins the presidency!"
      ],
      spoken: "Citizenship, rights, and elections! The Fourteenth Amendment guarantees equal protection, jury duty is a civic responsibility, and a presidential candidate needs 270 electoral votes to win."
    },
    {
      icon: "🌐",
      title: "Markets, Trade & Monetary Policy",
      bullets: [
        "High demand + low supply drives prices up; specialization and voluntary trade benefit both partners (comparative advantage).",
        "The Federal Reserve adjusts interest rates to promote stable prices (control inflation) and healthy employment!"
      ],
      spoken: "Markets, trade, and monetary policy! Specialization and trade create comparative advantage, and the Federal Reserve adjusts interest rates to keep prices stable and employment healthy. Good luck in the Grand Finale!"
    }
  ]
};

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
