/* ============================================================
   SEED DATA — the factual backbone of Conflict Atlas.
   Neutral, educational summaries of major conflicts.
   ============================================================ */

export interface SeedCountry {
  code: string; // ISO 3166-1 numeric (matches world-atlas ids)
  name: string;
  region: string;
  flag: string;
  lat: number;
  lon: number;
}

export interface SeedConflict {
  slug: string;
  name: string;
  category: string;
  status: string;
  region: string;
  startYear: number;
  endYear: number | null;
  intensity: number; // 1-5
  overview: string;
  summary: string;
  humanitarianImpact: string;
  peaceEfforts: string;
  casualties: string;
  displaced: string;
  featured: boolean;
  countries: { code: string; role: string }[];
  events: { year: number; date?: string; title: string; description?: string }[];
  parties: { name: string; type: string; side: string }[];
  references: { source: string; url?: string }[];
}

export const COUNTRIES: SeedCountry[] = [
  { code: "840", name: "United States", region: "Americas", flag: "🇺🇸", lat: 39.8, lon: -98.6 },
  { code: "124", name: "Canada", region: "Americas", flag: "🇨🇦", lat: 56.1, lon: -106.3 },
  { code: "484", name: "Mexico", region: "Americas", flag: "🇲🇽", lat: 23.6, lon: -102.6 },
  { code: "076", name: "Brazil", region: "Americas", flag: "🇧🇷", lat: -10.2, lon: -53.1 },
  { code: "032", name: "Argentina", region: "Americas", flag: "🇦🇷", lat: -34.4, lon: -65.8 },
  { code: "170", name: "Colombia", region: "Americas", flag: "🇨🇴", lat: 4.1, lon: -72.6 },
  { code: "862", name: "Venezuela", region: "Americas", flag: "🇻🇪", lat: 6.4, lon: -66.6 },
  { code: "604", name: "Peru", region: "Americas", flag: "🇵🇪", lat: -9.2, lon: -75.0 },
  { code: "826", name: "United Kingdom", region: "Europe", flag: "🇬🇧", lat: 54.4, lon: -3.4 },
  { code: "250", name: "France", region: "Europe", flag: "🇫🇷", lat: 46.6, lon: 2.2 },
  { code: "276", name: "Germany", region: "Europe", flag: "🇩🇪", lat: 51.2, lon: 10.5 },
  { code: "380", name: "Italy", region: "Europe", flag: "🇮🇹", lat: 42.5, lon: 12.6 },
  { code: "724", name: "Spain", region: "Europe", flag: "🇪🇸", lat: 40.0, lon: -3.7 },
  { code: "643", name: "Russia", region: "Europe", flag: "🇷🇺", lat: 61.5, lon: 90.3 },
  { code: "804", name: "Ukraine", region: "Europe", flag: "🇺🇦", lat: 48.9, lon: 31.3 },
  { code: "616", name: "Poland", region: "Europe", flag: "🇵🇱", lat: 51.9, lon: 19.1 },
  { code: "112", name: "Belarus", region: "Europe", flag: "🇧🇾", lat: 53.7, lon: 27.9 },
  { code: "688", name: "Serbia", region: "Europe", flag: "🇷🇸", lat: 44.0, lon: 21.0 },
  { code: "070", name: "Bosnia and Herzegovina", region: "Europe", flag: "🇧🇦", lat: 44.2, lon: 17.7 },
  { code: "191", name: "Croatia", region: "Europe", flag: "🇭🇷", lat: 45.1, lon: 15.2 },
  { code: "705", name: "Slovenia", region: "Europe", flag: "🇸🇮", lat: 46.2, lon: 14.99 },
  { code: "004", name: "Afghanistan", region: "Asia", flag: "🇦🇫", lat: 33.9, lon: 67.7 },
  { code: "364", name: "Iran", region: "Middle East", flag: "🇮🇷", lat: 32.4, lon: 53.7 },
  { code: "368", name: "Iraq", region: "Middle East", flag: "🇮🇶", lat: 33.2, lon: 43.7 },
  { code: "760", name: "Syria", region: "Middle East", flag: "🇸🇾", lat: 34.8, lon: 38.9 },
  { code: "400", name: "Jordan", region: "Middle East", flag: "🇯🇴", lat: 30.6, lon: 36.2 },
  { code: "422", name: "Lebanon", region: "Middle East", flag: "🇱🇧", lat: 33.9, lon: 35.9 },
  { code: "376", name: "Israel", region: "Middle East", flag: "🇮🇱", lat: 31.0, lon: 34.9 },
  { code: "275", name: "Palestine", region: "Middle East", flag: "🇵🇸", lat: 31.95, lon: 35.23 },
  { code: "682", name: "Saudi Arabia", region: "Middle East", flag: "🇸🇦", lat: 23.9, lon: 45.1 },
  { code: "792", name: "Turkey", region: "Middle East", flag: "🇹🇷", lat: 39.0, lon: 35.2 },
  { code: "414", name: "Kuwait", region: "Middle East", flag: "🇰🇼", lat: 29.3, lon: 47.5 },
  { code: "887", name: "Yemen", region: "Middle East", flag: "🇾🇪", lat: 15.5, lon: 48.5 },
  { code: "156", name: "China", region: "Asia", flag: "🇨🇳", lat: 35.0, lon: 104.2 },
  { code: "392", name: "Japan", region: "Asia", flag: "🇯🇵", lat: 36.2, lon: 138.3 },
  { code: "356", name: "India", region: "Asia", flag: "🇮🇳", lat: 22.6, lon: 79.0 },
  { code: "586", name: "Pakistan", region: "Asia", flag: "🇵🇰", lat: 30.4, lon: 69.3 },
  { code: "704", name: "Vietnam", region: "Asia", flag: "🇻🇳", lat: 15.9, lon: 105.8 },
  { code: "408", name: "North Korea", region: "Asia", flag: "🇰🇵", lat: 40.3, lon: 127.5 },
  { code: "410", name: "South Korea", region: "Asia", flag: "🇰🇷", lat: 36.4, lon: 127.8 },
  { code: "116", name: "Cambodia", region: "Asia", flag: "🇰🇭", lat: 12.6, lon: 104.9 },
  { code: "144", name: "Sri Lanka", region: "Asia", flag: "🇱🇰", lat: 7.9, lon: 80.8 },
  { code: "104", name: "Myanmar", region: "Asia", flag: "🇲🇲", lat: 21.9, lon: 95.96 },
  { code: "764", name: "Thailand", region: "Asia", flag: "🇹🇭", lat: 15.9, lon: 100.99 },
  { code: "051", name: "Armenia", region: "Asia", flag: "🇦🇲", lat: 40.1, lon: 45.0 },
  { code: "031", name: "Azerbaijan", region: "Asia", flag: "🇦🇿", lat: 40.1, lon: 47.6 },
  { code: "268", name: "Georgia", region: "Asia", flag: "🇬🇪", lat: 42.3, lon: 43.4 },
  { code: "729", name: "Sudan", region: "Africa", flag: "🇸🇩", lat: 13.8, lon: 30.2 },
  { code: "728", name: "South Sudan", region: "Africa", flag: "🇸🇸", lat: 7.0, lon: 30.0 },
  { code: "231", name: "Ethiopia", region: "Africa", flag: "🇪🇹", lat: 9.1, lon: 40.5 },
  { code: "232", name: "Eritrea", region: "Africa", flag: "🇪🇷", lat: 15.2, lon: 39.8 },
  { code: "706", name: "Somalia", region: "Africa", flag: "🇸🇴", lat: 5.2, lon: 46.2 },
  { code: "404", name: "Kenya", region: "Africa", flag: "🇰🇪", lat: 0.0, lon: 37.9 },
  { code: "646", name: "Rwanda", region: "Africa", flag: "🇷🇼", lat: -1.9, lon: 29.9 },
  { code: "180", name: "DR Congo", region: "Africa", flag: "🇨🇩", lat: -2.9, lon: 23.7 },
  { code: "434", name: "Libya", region: "Africa", flag: "🇱🇾", lat: 26.3, lon: 17.2 },
  { code: "148", name: "Chad", region: "Africa", flag: "🇹🇩", lat: 15.5, lon: 18.7 },
  { code: "710", name: "South Africa", region: "Africa", flag: "🇿🇦", lat: -30.6, lon: 22.9 },
  { code: "566", name: "Nigeria", region: "Africa", flag: "🇳🇬", lat: 9.1, lon: 8.7 },
  { code: "012", name: "Algeria", region: "Africa", flag: "🇩🇿", lat: 28.0, lon: 2.6 },
  { code: "504", name: "Morocco", region: "Africa", flag: "🇲🇦", lat: 31.8, lon: -7.1 },
  { code: "036", name: "Australia", region: "Asia", flag: "🇦🇺", lat: -25.3, lon: 133.8 },
];

export const CONFLICTS: SeedConflict[] = [
  {
    slug: "world-war-i",
    name: "World War I",
    category: "Interstate War",
    status: "Historical",
    region: "Global",
    startYear: 1914,
    endYear: 1918,
    intensity: 5,
    overview:
      "A global conflict centered in Europe that reshaped empires and redrew national borders, drawing in more than 30 nations through competing alliance systems.",
    summary: "The Great War — industrial warfare that ended four empires and reordered the modern world.",
    humanitarianImpact:
      "Roughly 17 million dead and 20 million wounded; widespread famine, the 1918 influenza pandemic, and mass displacement across Europe and the Middle East.",
    peaceEfforts:
      "Concluded by the Treaty of Versailles (1919), which founded the League of Nations — a first attempt at collective security that ultimately failed to prevent a second world war.",
    casualties: "~17 million",
    displaced: "~7 million",
    featured: true,
    countries: [
      { code: "276", role: "primary" }, { code: "250", role: "primary" }, { code: "826", role: "primary" },
      { code: "643", role: "primary" }, { code: "380", role: "primary" }, { code: "840", role: "involved" },
      { code: "616", role: "involved" }, { code: "422", role: "involved" }, { code: "760", role: "involved" },
    ],
    events: [
      { year: 1914, date: "Jun 1914", title: "Assassination at Sarajevo", description: "Archduke Franz Ferdinand is killed, triggering alliance cascades and mobilizations." },
      { year: 1914, date: "Aug 1914", title: "War engulfs Europe", description: "Germany invades Belgium; Britain, France and Russia face the Central Powers." },
      { year: 1916, title: "Battle of Verdun & the Somme", description: "Year-long attrition produces over a million casualties on the Western Front." },
      { year: 1917, title: "United States enters the war", description: "U.S. forces tip the balance on the Western Front; Russia exits after revolution." },
      { year: 1918, date: "Nov 1918", title: "Armistice", description: "Fighting ends on the 11th hour of the 11th day of the 11th month." },
    ],
    parties: [
      { name: "German Empire", type: "state", side: "A" }, { name: "Austro-Hungarian Empire", type: "state", side: "A" },
      { name: "Ottoman Empire", type: "state", side: "A" }, { name: "French Republic", type: "state", side: "B" },
      { name: "British Empire", type: "state", side: "B" }, { name: "Russian Empire", type: "state", side: "B" },
      { name: "United States", type: "state", side: "B" },
    ],
    references: [
      { source: "Library of Congress — World War I Collection", url: "https://www.loc.gov/collections/world-war-i-rotogravures/" },
      { source: "Imperial War Museum", url: "https://www.iwm.org.uk/history" },
    ],
  },
  {
    slug: "world-war-ii",
    name: "World War II",
    category: "Interstate War",
    status: "Historical",
    region: "Global",
    startYear: 1939,
    endYear: 1945,
    intensity: 5,
    overview:
      "The deadliest conflict in human history, fought across six continents, ending with the first use of nuclear weapons and the birth of the United Nations.",
    summary: "Total war on a planetary scale — the founding trauma of the modern international order.",
    humanitarianImpact:
      "70–85 million dead, including the Holocaust and other mass atrocities; tens of millions displaced; entire cities destroyed in Europe and Asia.",
    peaceEfforts:
      "Ended with the Axis surrender in 1945. The UN Charter (1945), the Genocide Convention and the Bretton Woods institutions were built to prevent recurrence.",
    casualties: "~75 million",
    displaced: "~60 million",
    featured: true,
    countries: [
      { code: "276", role: "primary" }, { code: "392", role: "primary" }, { code: "380", role: "primary" },
      { code: "840", role: "primary" }, { code: "826", role: "primary" }, { code: "250", role: "primary" },
      { code: "643", role: "involved" }, { code: "356", role: "involved" }, { code: "156", role: "involved" },
      { code: "586", role: "involved" }, { code: "704", role: "involved" }, { code: "116", role: "involved" },
    ],
    events: [
      { year: 1939, date: "Sep 1939", title: "Germany invades Poland", description: "Britain and France declare war; the European war begins." },
      { year: 1941, title: "Global escalation", description: "Germany invades the USSR; Japan attacks Pearl Harbor, bringing the U.S. into a truly world war." },
      { year: 1944, title: "D-Day & the Eastern Front", description: "Allied landings in Normandy and Soviet advances squeeze Germany from two sides." },
      { year: 1945, date: "May 1945", title: "Victory in Europe", description: "Nazi Germany surrenders unconditionally." },
      { year: 1945, date: "Aug–Sep 1945", title: "Atomic bombs & Japanese surrender", description: "Hiroshima and Nagasaki precede Japan's surrender, ending the war." },
    ],
    parties: [
      { name: "Nazi Germany", type: "state", side: "A" }, { name: "Imperial Japan", type: "state", side: "A" },
      { name: "Fascist Italy", type: "state", side: "A" }, { name: "United States", type: "state", side: "B" },
      { name: "Soviet Union", type: "state", side: "B" }, { name: "United Kingdom", type: "state", side: "B" },
    ],
    references: [
      { source: "National WWII Museum", url: "https://www.nationalww2museum.org/" },
      { source: "UN — History of the UN", url: "https://www.un.org/en/about-us/history-of-the-un" },
    ],
  },
  {
    slug: "korean-war",
    name: "Korean War",
    category: "Interstate War",
    status: "Frozen",
    region: "Asia",
    startYear: 1950,
    endYear: 1953,
    intensity: 4,
    overview:
      "A Cold War proxy war on the Korean peninsula that ended in armistice rather than a peace treaty, leaving the two Koreas technically still at war.",
    summary: "The first hot war of the Cold War — frozen in place since 1953.",
    humanitarianImpact:
      "Around 3 million dead, the near-total devastation of Korean cities, and millions of families separated by the Demilitarized Zone.",
    peaceEfforts:
      "The 1953 Korean Armistice Agreement halted fighting and created the DMZ. Periodic diplomatic efforts continue, but no formal peace treaty has been signed.",
    casualties: "~3 million",
    displaced: "~5 million",
    featured: true,
    countries: [
      { code: "410", role: "primary" }, { code: "408", role: "primary" }, { code: "840", role: "primary" },
      { code: "156", role: "involved" }, { code: "643", role: "involved" },
    ],
    events: [
      { year: 1950, date: "Jun 1950", title: "North invades South", description: "North Korean forces cross the 38th parallel." },
      { year: 1950, title: "Inchon & intervention", description: "A UN counter-offensive led by the U.S. reverses the tide; China then enters the war." },
      { year: 1951, title: "Stalemate at the 38th parallel", description: "Front lines stabilize into two years of trench warfare." },
      { year: 1953, date: "Jul 1953", title: "Armistice signed", description: "Fighting stops; the border is fixed near the original dividing line." },
    ],
    parties: [
      { name: "North Korea (DPRK)", type: "state", side: "A" }, { name: "China (PRC)", type: "state", side: "A" },
      { name: "South Korea (ROK)", type: "state", side: "B" }, { name: "United Nations Command", type: "organization", side: "B" },
      { name: "United States", type: "state", side: "B" },
    ],
    references: [
      { source: "U.S. Office of the Historian", url: "https://history.state.gov/milestones/1945-1952/korean-war" },
      { source: "Council on Foreign Relations", url: "https://www.cfr.org/" },
    ],
  },
  {
    slug: "vietnam-war",
    name: "Vietnam War",
    category: "Civil War",
    status: "Resolved",
    region: "Asia",
    startYear: 1955,
    endYear: 1975,
    intensity: 4,
    overview:
      "A Cold War conflict combining civil war, anti-colonial struggle and great-power intervention across Indochina, ending in the reunification of Vietnam under the North.",
    summary: "A divisive Cold War struggle whose memory still shapes how wars are debated.",
    humanitarianImpact:
      "An estimated 1–3 million Vietnamese dead, plus hundreds of thousands of Cambodians and Laotians; lasting harm from unexploded ordnance and defoliants.",
    peaceEfforts:
      "The 1973 Paris Peace Accords enabled U.S. withdrawal, but fighting continued until the fall of Saigon in 1975.",
    casualties: "~2 million",
    displaced: "~3 million",
    featured: false,
    countries: [
      { code: "704", role: "primary" }, { code: "840", role: "primary" }, { code: "116", role: "involved" },
      { code: "643", role: "involved" }, { code: "156", role: "involved" },
    ],
    events: [
      { year: 1955, title: "Division of Vietnam", description: "After French withdrawal, the country is split between North and South." },
      { year: 1965, title: "U.S. escalation", description: "Large-scale U.S. troop deployments begin; bombing campaigns intensify." },
      { year: 1968, title: "Tet Offensive", description: "A surprise offensive shifts U.S. public opinion against the war." },
      { year: 1973, title: "Paris Peace Accords", description: "U.S. forces withdraw under a negotiated ceasefire." },
      { year: 1975, title: "Fall of Saigon", description: "North Vietnamese forces reunify the country, ending the war." },
    ],
    parties: [
      { name: "North Vietnam", type: "state", side: "A" }, { name: "Viet Cong", type: "non-state", side: "A" },
      { name: "South Vietnam", type: "state", side: "B" }, { name: "United States", type: "state", side: "B" },
    ],
    references: [
      { source: "U.S. Office of the Historian", url: "https://history.state.gov/" },
      { source: "National Archives — Vietnam War", url: "https://www.archives.gov/research/military/vietnam-war" },
    ],
  },
  {
    slug: "afghanistan-conflict",
    name: "War in Afghanistan",
    category: "Insurgency",
    status: "Ongoing",
    region: "Asia",
    startYear: 1978,
    endYear: null,
    intensity: 4,
    overview:
      "A four-decade arc of conflict — from Soviet intervention through civil war, Taliban rule, the post-2001 international campaign, and the Taliban's 2021 return to power.",
    summary: "Four decades of war that have made Afghanistan a defining case in intervention and insurgency.",
    humanitarianImpact:
      "Hundreds of thousands dead; one of the world's largest refugee populations over decades; deep humanitarian and economic crisis since 2021.",
    peaceEfforts:
      "The 2020 Doha Agreement set conditions for U.S. withdrawal. The Taliban's 2021 takeover reshaped, rather than resolved, the conflict.",
    casualties: "~700,000+",
    displaced: "~6 million",
    featured: true,
    countries: [
      { code: "004", role: "primary" }, { code: "840", role: "primary" }, { code: "643", role: "involved" },
      { code: "586", role: "involved" }, { code: "364", role: "involved" },
    ],
    events: [
      { year: 1979, title: "Soviet invasion", description: "The USSR intervenes to prop up a communist government, sparking a decade-long war." },
      { year: 1996, title: "Taliban take Kabul", description: "The Taliban establish a government after years of civil war." },
      { year: 2001, title: "U.S.-led invasion", description: "Following 9/11, a coalition topples the Taliban and targets al-Qaeda." },
      { year: 2020, title: "Doha Agreement", description: "The U.S. and Taliban agree on a conditions-based withdrawal." },
      { year: 2021, title: "Taliban return", description: "As Western forces withdraw, the Taliban retake the country." },
    ],
    parties: [
      { name: "Taliban", type: "non-state", side: "A" }, { name: "Islamic State–Khorasan", type: "non-state", side: "A" },
      { name: "Afghan Republic", type: "state", side: "B" }, { name: "United States & NATO", type: "organization", side: "B" },
    ],
    references: [
      { source: "Crisis Group — Afghanistan", url: "https://www.crisisgroup.org/asia/south-asia/afghanistan" },
      { source: "UNHCR — Afghanistan", url: "https://www.unhcr.org/afghanistan" },
    ],
  },
  {
    slug: "iran-iraq-war",
    name: "Iran–Iraq War",
    category: "Interstate War",
    status: "Resolved",
    region: "Middle East",
    startYear: 1980,
    endYear: 1988,
    intensity: 4,
    overview:
      "An eight-year trench war began when Iraq invaded Iran, becoming one of the longest conventional wars of the 20th century and including chemical weapons use.",
    summary: "A devastating eight-year war that hardened a bitter regional rivalry.",
    humanitarianImpact:
      "Hundreds of thousands dead and wounded on both sides; chemical weapons caused lasting injuries, and cities were heavily damaged.",
    peaceEfforts:
      "UN Security Council Resolution 598 led to a 1988 ceasefire accepted by both sides, restoring pre-war borders.",
    casualties: "~1 million",
    displaced: "~2 million",
    featured: false,
    countries: [
      { code: "364", role: "primary" }, { code: "368", role: "primary" }, { code: "840", role: "involved" },
      { code: "422", role: "involved" },
    ],
    events: [
      { year: 1980, date: "Sep 1980", title: "Iraq invades Iran", description: "Border and revolutionary tensions erupt into full-scale war." },
      { year: 1982, title: "Iran pushes back", description: "Iranian offensives drive Iraqi forces out and push into Iraq." },
      { year: 1986, title: "War of the cities", description: "Mutual missile and air strikes target civilian populations." },
      { year: 1988, date: "Aug 1988", title: "Ceasefire", description: "Both sides accept UNSC Resolution 598, ending the war." },
    ],
    parties: [
      { name: "Iran", type: "state", side: "A" }, { name: "Iraq", type: "state", side: "B" },
      { name: "United Nations", type: "organization", side: "N" },
    ],
    references: [
      { source: "Britannica — Iran-Iraq War", url: "https://www.britannica.com/event/Iran-Iraq-War" },
    ],
  },
  {
    slug: "gulf-war",
    name: "Gulf War",
    category: "Interstate War",
    status: "Resolved",
    region: "Middle East",
    startYear: 1990,
    endYear: 1991,
    intensity: 3,
    overview:
      "A U.S.-led international coalition expelled Iraqi forces from Kuwait after a rapid, high-technology air and ground campaign authorized by the United Nations.",
    summary: "A UN-authorized coalition war that liberated Kuwait in weeks.",
    humanitarianImpact:
      "Tens of thousands of casualties; mass displacement of Kuwaitis and foreign workers; severe environmental damage from burning oil wells.",
    peaceEfforts:
      "UNSC resolutions authorized the use of force after diplomacy failed; the war ended with Iraq's withdrawal and acceptance of ceasefire terms.",
    casualties: "~30,000–50,000",
    displaced: "~1 million",
    featured: false,
    countries: [
      { code: "414", role: "primary" }, { code: "368", role: "primary" }, { code: "840", role: "primary" },
      { code: "682", role: "involved" }, { code: "826", role: "involved" }, { code: "250", role: "involved" },
    ],
    events: [
      { year: 1990, date: "Aug 1990", title: "Iraq invades Kuwait", description: "Iraq annexes Kuwait, prompting global condemnation." },
      { year: 1990, title: "UN authorization", description: "The Security Council sets a deadline and authorizes 'all necessary means'." },
      { year: 1991, date: "Jan 1991", title: "Operation Desert Storm", description: "A massive air campaign precedes a 100-hour ground offensive." },
      { year: 1991, date: "Feb 1991", title: "Liberation of Kuwait", description: "Coalition forces expel Iraq; a ceasefire is declared." },
    ],
    parties: [
      { name: "Iraq", type: "state", side: "A" }, { name: "Kuwait", type: "state", side: "B" },
      { name: "U.S.-led Coalition", type: "organization", side: "B" },
    ],
    references: [
      { source: "U.S. Office of the Historian", url: "https://history.state.gov/" },
    ],
  },
  {
    slug: "yugoslav-wars",
    name: "Yugoslav Wars",
    category: "Civil War",
    status: "Resolved",
    region: "Europe",
    startYear: 1991,
    endYear: 2001,
    intensity: 4,
    overview:
      "A series of interconnected wars as the Socialist Federal Republic of Yugoslavia broke apart, marked by ethnic cleansing and the worst violence in Europe since 1945.",
    summary: "The violent breakup of Yugoslavia — ethnic war at Europe's doorstep.",
    humanitarianImpact:
      "About 140,000 dead and millions displaced; the 1995 Srebrenica massacre was later ruled genocide by international courts.",
    peaceEfforts:
      "The 1995 Dayton Agreement ended the Bosnian War; NATO interventions and the 1999 Kumanovo Agreement concluded the Kosovo phase.",
    casualties: "~140,000",
    displaced: "~4 million",
    featured: false,
    countries: [
      { code: "191", role: "primary" }, { code: "070", role: "primary" }, { code: "688", role: "primary" },
      { code: "705", role: "primary" }, { code: "840", role: "involved" }, { code: "826", role: "involved" },
    ],
    events: [
      { year: 1991, title: "Slovenia & Croatia declare independence", description: "Brief war in Slovenia; a longer, bloodier war begins in Croatia." },
      { year: 1992, title: "War in Bosnia", description: "A multi-sided war and siege of Sarajevo begin." },
      { year: 1995, title: "Srebrenica & Dayton", description: "Massacre at Srebrenica precedes the U.S.-brokered Dayton Agreement." },
      { year: 1999, title: "Kosovo war", description: "NATO bombing and a refugee crisis culminate in a peace deal." },
      { year: 2001, title: "Conflict winds down", description: "Insurgency in Macedonia is resolved, closing the Yugoslav era." },
    ],
    parties: [
      { name: "Bosniaks", type: "non-state", side: "A" }, { name: "Bosnian Serbs", type: "non-state", side: "B" },
      { name: "Bosnian Croats", type: "non-state", side: "B" }, { name: "FR Yugoslavia", type: "state", side: "B" },
      { name: "NATO", type: "organization", side: "N" },
    ],
    references: [
      { source: "ICTY — International Criminal Tribunal", url: "https://www.icty.org/" },
      { source: "Crisis Group — Balkans", url: "https://www.crisisgroup.org/europe/balkans" },
    ],
  },
  {
    slug: "rwandan-genocide",
    name: "Rwandan Genocide",
    category: "Genocide",
    status: "Resolved",
    region: "Africa",
    startYear: 1990,
    endYear: 1994,
    intensity: 5,
    overview:
      "A civil war between the Rwandan government and the Rwandan Patriotic Front culminated in the 1994 genocide, in which up to 800,000 Tutsi and moderate Hutu were killed in 100 days.",
    summary: "One hundred days of genocide that stunned the world and reshaped Africa's Great Lakes.",
    humanitarianImpact:
      "An estimated 800,000 killed in the genocide; millions fled into neighboring Zaire (DRC), fueling subsequent regional conflicts.",
    peaceEfforts:
      "The RPF's military victory ended the genocide. Post-conflict justice combined national courts, the ICTR, and community 'gacaca' courts.",
    casualties: "~800,000–1,000,000",
    displaced: "~2 million",
    featured: false,
    countries: [
      { code: "646", role: "primary" }, { code: "180", role: "involved" }, { code: "231", role: "involved" },
      { code: "840", role: "involved" }, { code: "826", role: "involved" },
    ],
    events: [
      { year: 1990, title: "Civil war begins", description: "The RPF invades from Uganda, starting a civil war." },
      { year: 1993, title: "Arusha Accords", description: "A power-sharing agreement is signed but never fully implemented." },
      { year: 1994, date: "Apr 1994", title: "Genocide begins", description: "After a plane crash kills the president, systematic killings erupt." },
      { year: 1994, date: "Jul 1994", title: "RPF takes Kigali", description: "The RPF victory ends the genocide; a massive exodus follows." },
    ],
    parties: [
      { name: "Rwandan Government / Interahamwe", type: "non-state", side: "A" }, { name: "Rwandan Patriotic Front", type: "non-state", side: "B" },
      { name: "United Nations (UNAMIR)", type: "organization", side: "N" },
    ],
    references: [
      { source: "United Nations — Rwanda", url: "https://www.un.org/en/preventgenocide/rwanda/" },
      { source: "ICTR", url: "https://www.unictr.org/" },
    ],
  },
  {
    slug: "darfur-conflict",
    name: "War in Darfur",
    category: "Insurgency",
    status: "Ceasefire",
    region: "Africa",
    startYear: 2003,
    endYear: 2020,
    intensity: 4,
    overview:
      "A conflict in western Sudan between rebel groups and government-backed militias (the Janjaweed) that produced a major humanitarian catastrophe and the first ICC arrest warrant for a sitting head of state.",
    summary: "A rebellion in western Sudan that became a byword for mass atrocity.",
    humanitarianImpact:
      "An estimated 300,000 dead and nearly 3 million displaced; widespread atrocities led the U.S. to label it genocide.",
    peaceEfforts:
      "A 2020 peace agreement between Sudan's transitional government and several rebel groups aimed to end the conflict, though insecurity persists.",
    casualties: "~300,000",
    displaced: "~3 million",
    featured: false,
    countries: [
      { code: "729", role: "primary" }, { code: "148", role: "involved" }, { code: "231", role: "involved" },
    ],
    events: [
      { year: 2003, title: "Rebellion erupts", description: "Darfuri rebel groups accuse Khartoum of oppressing the region; the state arms militias." },
      { year: 2004, title: "Humanitarian crisis", description: "Mass displacement and atrocities draw global attention." },
      { year: 2009, title: "ICC indictment", description: "The ICC issues an arrest warrant for Sudan's president." },
      { year: 2020, title: "Juba Peace Agreement", description: "A deal with several armed movements is signed." },
    ],
    parties: [
      { name: "Sudanese Government", type: "state", side: "A" }, { name: "Janjaweed / RSF", type: "non-state", side: "A" },
      { name: "SLA / JEM rebel groups", type: "non-state", side: "B" }, { name: "African Union–UN Mission", type: "organization", side: "N" },
    ],
    references: [
      { source: "UN — Darfur", url: "https://www.un.org/en/peacekeepingoperations/legacy/africa" },
      { source: "ICC", url: "https://www.icc-cpi.int/" },
    ],
  },
  {
    slug: "iraq-war",
    name: "Iraq War",
    category: "Interstate War",
    status: "Resolved",
    region: "Middle East",
    startYear: 2003,
    endYear: 2011,
    intensity: 4,
    overview:
      "A U.S.-led invasion toppled Saddam Hussein's government, beginning a years-long insurgency and sectarian conflict that reshaped the region.",
    summary: "An invasion that toppled a regime and opened years of insurgency.",
    humanitarianImpact:
      "Hundreds of thousands dead; massive displacement; long-term instability that later fed the rise of extremist groups.",
    peaceEfforts:
      "U.S. combat operations formally ended in 2011, though violence and political instability persisted, culminating in later conflicts.",
    casualties: "~460,000",
    displaced: "~4 million",
    featured: false,
    countries: [
      { code: "368", role: "primary" }, { code: "840", role: "primary" }, { code: "826", role: "involved" },
      { code: "364", role: "involved" },
    ],
    events: [
      { year: 2003, date: "Mar 2003", title: "Invasion begins", description: "A U.S.-led coalition invades, citing weapons of mass destruction." },
      { year: 2003, title: "Fall of Baghdad", description: "Saddam Hussein's government is toppled; the Ba'ath party is dissolved." },
      { year: 2006, title: "Sectarian civil war", description: "Insurgency and sectarian violence escalate sharply." },
      { year: 2011, title: "U.S. withdrawal", description: "U.S. combat forces withdraw, ending the formal mission." },
    ],
    parties: [
      { name: "Iraqi Government", type: "state", side: "A" }, { name: "Ba'athist insurgents", type: "non-state", side: "A" },
      { name: "United States & Coalition", type: "organization", side: "B" },
    ],
    references: [
      { source: "Costs of War — Brown University", url: "https://costsofwar.org/" },
    ],
  },
  {
    slug: "israeli-palestinian-conflict",
    name: "Israeli–Palestinian Conflict",
    category: "Border Dispute",
    status: "Ongoing",
    region: "Middle East",
    startYear: 1948,
    endYear: null,
    intensity: 5,
    overview:
      "One of the world's most enduring conflicts, rooted in competing national movements and territorial claims, punctuated by wars, uprisings, peace processes, and recurrent cycles of violence.",
    summary: "A century-old struggle over land, identity, and statehood.",
    humanitarianImpact:
      "Decades of casualties and displacement; recurring humanitarian emergencies, most acutely in Gaza, and one of the world's longest-standing refugee populations.",
    peaceEfforts:
      "The Oslo Accords (1990s) created a framework for negotiation; numerous plans (Camp David, the Road Map, Abraham Accords) have followed without a final settlement.",
    casualties: "Tens of thousands+",
    displaced: "Millions (since 1948)",
    featured: true,
    countries: [
      { code: "376", role: "primary" }, { code: "275", role: "primary" }, { code: "422", role: "involved" },
      { code: "760", role: "involved" }, { code: "400", role: "involved" }, { code: "682", role: "involved" },
      { code: "364", role: "involved" }, { code: "840", role: "involved" },
    ],
    events: [
      { year: 1948, title: "1948 Arab–Israeli War", description: "Israel's founding war produces large-scale displacement." },
      { year: 1967, title: "Six-Day War", description: "Israel captures the West Bank, Gaza, East Jerusalem, the Golan and Sinai." },
      { year: 1993, title: "Oslo Accords", description: "Mutual recognition between Israel and the PLO; a peace process begins." },
      { year: 2000, title: "Second Intifada", description: "A Palestinian uprising leads to years of intensified violence." },
      { year: 2023, title: "War in Gaza", description: "A major escalation follows the October 7 attacks, causing immense casualties." },
    ],
    parties: [
      { name: "Israel", type: "state", side: "A" }, { name: "Palestinian Authority", type: "non-state", side: "B" },
      { name: "Hamas", type: "non-state", side: "B" }, { name: "United Nations", type: "organization", side: "N" },
    ],
    references: [
      { source: "UN — Question of Palestine", url: "https://www.un.org/unispal/" },
      { source: "Crisis Group — Israel/Palestine", url: "https://www.crisisgroup.org/middle-east-north-africa/eastern-mediterranean/israel-palestine" },
    ],
  },
  {
    slug: "syrian-civil-war",
    name: "Syrian Civil War",
    category: "Civil War",
    status: "Ongoing",
    region: "Middle East",
    startYear: 2011,
    endYear: null,
    intensity: 5,
    overview:
      "Beginning as anti-government protests in 2011, Syria's conflict became a multi-sided civil war drawing in regional and global powers and producing one of the largest displacement crises of the century.",
    summary: "A protest movement that spiraled into a devastating multi-sided war.",
    humanitarianImpact:
      "Over 500,000 dead and more than half the population displaced; vast destruction of cities and infrastructure, and a lasting refugee crisis.",
    peaceEfforts:
      "UN-led Geneva talks, the Astana process, and Security Council Resolution 2254 have pursued a political settlement, while the country remains fragmented.",
    casualties: "~500,000+",
    displaced: "~13 million",
    featured: true,
    countries: [
      { code: "760", role: "primary" }, { code: "643", role: "involved" }, { code: "364", role: "involved" },
      { code: "792", role: "involved" }, { code: "682", role: "involved" }, { code: "840", role: "involved" },
    ],
    events: [
      { year: 2011, title: "Uprising begins", description: "Protests during the Arab Spring are met with deadly force." },
      { year: 2012, title: "Civil war", description: "The conflict militarizes into a full-scale civil war." },
      { year: 2014, title: "Rise of ISIS", description: "Extremist groups seize territory in eastern Syria." },
      { year: 2015, title: "Foreign intervention deepens", description: "Russian intervention and a U.S.-led coalition reshape the battlefield." },
      { year: 2024, title: "Government falls", description: "A rebel offensive topples the Assad government, opening a new phase." },
    ],
    parties: [
      { name: "Syrian Government", type: "state", side: "A" }, { name: "Syrian Opposition", type: "non-state", side: "B" },
      { name: "SDF", type: "non-state", side: "B" }, { name: "Hayat Tahrir al-Sham", type: "non-state", side: "B" },
      { name: "Russia", type: "state", side: "A" }, { name: "U.S.-led Coalition", type: "organization", side: "B" },
    ],
    references: [
      { source: "UNHCR — Syria", url: "https://www.unhcr.org/syria-emergency" },
      { source: "Crisis Group — Syria", url: "https://www.crisisgroup.org/middle-east-north-africa/eastern-mediterranean/syria" },
    ],
  },
  {
    slug: "south-sudan-civil-war",
    name: "South Sudanese Civil War",
    category: "Civil War",
    status: "Ceasefire",
    region: "Africa",
    startYear: 2013,
    endYear: 2020,
    intensity: 4,
    overview:
      "A political dispute within the world's newest state descended into ethnic civil war just two years after independence, causing a major humanitarian crisis.",
    summary: "Civil war in the world's youngest nation.",
    humanitarianImpact:
      "Nearly 400,000 dead and millions displaced; recurring famine in a country already among the world's poorest.",
    peaceEfforts:
      "The 2018 Revitalised Peace Agreement ended major fighting; a unity government formed in 2020, though local violence continues.",
    casualties: "~400,000",
    displaced: "~4 million",
    featured: false,
    countries: [
      { code: "728", role: "primary" }, { code: "729", role: "involved" }, { code: "231", role: "involved" },
      { code: "826", role: "involved" }, { code: "840", role: "involved" },
    ],
    events: [
      { year: 2011, title: "Independence", description: "South Sudan becomes independent after a 2005 peace deal." },
      { year: 2013, title: "Civil war erupts", description: "A political crisis splits the army along ethnic lines." },
      { year: 2016, title: "Fighting resumes", description: "A peace deal collapses, renewing large-scale violence." },
      { year: 2018, title: "Peace agreement", description: "The Revitalised Agreement ends major hostilities." },
    ],
    parties: [
      { name: "SPLM (Government)", type: "state", side: "A" }, { name: "SPLM-IO (Opposition)", type: "non-state", side: "B" },
      { name: "United Nations (UNMISS)", type: "organization", side: "N" },
    ],
    references: [
      { source: "Crisis Group — South Sudan", url: "https://www.crisisgroup.org/africa/horn-africa/south-sudan" },
    ],
  },
  {
    slug: "yemen-civil-war",
    name: "Yemeni Civil War",
    category: "Civil War",
    status: "Ongoing",
    region: "Middle East",
    startYear: 2014,
    endYear: null,
    intensity: 5,
    overview:
      "A multi-sided civil war intensified when Houthi forces seized the capital, prompting a Saudi-led intervention and producing what the UN has called one of the world's worst humanitarian crises.",
    summary: "A regionalized civil war and one of the world's worst humanitarian crises.",
    humanitarianImpact:
      "Hundreds of thousands dead from combat and hunger; the vast majority of the population needs humanitarian aid, with widespread disease and famine risk.",
    peaceEfforts:
      "UN-mediated talks produced a 2022 truce that largely held, and a 2023 roadmap toward a broader settlement, though a final peace remains elusive.",
    casualties: "~377,000",
    displaced: "~4.5 million",
    featured: true,
    countries: [
      { code: "887", role: "primary" }, { code: "682", role: "primary" }, { code: "364", role: "involved" },
      { code: "840", role: "involved" }, { code: "826", role: "involved" },
    ],
    events: [
      { year: 2014, title: "Houthis take Sanaa", description: "Houthi forces capture the capital and advance south." },
      { year: 2015, title: "Saudi-led intervention", description: "A coalition begins an air campaign to restore the government." },
      { year: 2018, title: "Humanitarian emergency", description: "Famine and disease drive a catastrophic humanitarian crisis." },
      { year: 2022, title: "UN truce", description: "A nationwide truce brings a relative reduction in fighting." },
    ],
    parties: [
      { name: "Houthis (Ansar Allah)", type: "non-state", side: "A" }, { name: "Yemeni Government", type: "state", side: "B" },
      { name: "Saudi-led Coalition", type: "organization", side: "B" }, { name: "STC", type: "non-state", side: "B" },
    ],
    references: [
      { source: "UN OCHA — Yemen", url: "https://www.unocha.org/yemen" },
      { source: "Crisis Group — Yemen", url: "https://www.crisisgroup.org/middle-east-north-africa/gulf-and-arabian-peninsula/yemen" },
    ],
  },
  {
    slug: "russia-ukraine-war",
    name: "Russia–Ukraine War",
    category: "Interstate War",
    status: "Ongoing",
    region: "Europe",
    startYear: 2014,
    endYear: null,
    intensity: 5,
    overview:
      "Beginning with the 2014 annexation of Crimea and war in the Donbas, the conflict escalated dramatically in 2022 when Russia launched a full-scale invasion of Ukraine — Europe's largest war since 1945.",
    summary: "Europe's largest war since 1945 — a full-scale invasion and a war of attrition.",
    humanitarianImpact:
      "Tens of thousands of military casualties on both sides, thousands of civilian deaths, and the fastest-growing refugee crisis in Europe since WWII, with over 6 million Ukrainians abroad.",
    peaceEfforts:
      "Multiple rounds of negotiations and peace plans (Istanbul, various mediation efforts) have not produced a durable settlement; fighting continues.",
    casualties: "Hundreds of thousands",
    displaced: "~10 million",
    featured: true,
    countries: [
      { code: "804", role: "primary" }, { code: "643", role: "primary" }, { code: "840", role: "involved" },
      { code: "276", role: "involved" }, { code: "826", role: "involved" }, { code: "616", role: "involved" },
    ],
    events: [
      { year: 2014, title: "Annexation of Crimea", description: "Russia annexes Crimea; war breaks out in the Donbas." },
      { year: 2015, title: "Minsk II", description: "A fragile ceasefire is brokered but repeatedly violated." },
      { year: 2022, date: "Feb 2022", title: "Full-scale invasion", description: "Russia launches a multi-front invasion of Ukraine." },
      { year: 2022, title: "Counteroffensives", description: "Ukraine retakes territory in the north, east and south." },
      { year: 2023, title: "War of attrition", description: "Front lines harden into a grinding attritional conflict." },
    ],
    parties: [
      { name: "Russia", type: "state", side: "A" }, { name: "Ukraine", type: "state", side: "B" },
      { name: "NATO (support to Ukraine)", type: "organization", side: "B" }, { name: "United Nations", type: "organization", side: "N" },
    ],
    references: [
      { source: "Crisis Group — Ukraine", url: "https://www.crisisgroup.org/europe-central-asia/eastern-europe/ukraine" },
      { source: "UNHCR — Ukraine", url: "https://www.unrefugees.org/emergencies/ukraine/" },
    ],
  },
  {
    slug: "nagorno-karabakh-conflict",
    name: "Nagorno-Karabakh Conflict",
    category: "Border Dispute",
    status: "Resolved",
    region: "Asia",
    startYear: 1988,
    endYear: 2023,
    intensity: 4,
    overview:
      "A territorial dispute between Armenia and Azerbaijan over the Nagorno-Karabakh region and surrounding territories, fought across three decades and two full wars.",
    summary: "A three-decade territorial struggle ending in Azerbaijan's recapture of Karabakh.",
    humanitarianImpact:
      "Tens of thousands dead and wounded; the 2023 offensive displaced nearly the entire Armenian population of Nagorno-Karabakh.",
    peaceEfforts:
      "A 1994 ceasefire froze lines for decades. After Azerbaijan's 2020 victory, a 2023 offensive and the dissolution of the separatist entity effectively ended the dispute.",
    casualties: "~40,000+",
    displaced: "~1 million",
    featured: false,
    countries: [
      { code: "051", role: "primary" }, { code: "031", role: "primary" }, { code: "643", role: "involved" },
      { code: "792", role: "involved" },
    ],
    events: [
      { year: 1988, title: "Karabakh movement", description: "As the USSR weakens, ethnic tensions erupt into open conflict." },
      { year: 1994, title: "First war ceasefire", description: "Armenian forces control Karabakh and surrounding districts; a ceasefire freezes lines." },
      { year: 2020, title: "Second Karabakh War", description: "Azerbaijan recovers much of the territory in a 44-day war." },
      { year: 2023, title: "Azerbaijani offensive", description: "A swift offensive ends separatist rule; Armenians flee en masse." },
    ],
    parties: [
      { name: "Armenia", type: "state", side: "A" }, { name: "Republic of Artsakh", type: "non-state", side: "A" },
      { name: "Azerbaijan", type: "state", side: "B" }, { name: "OSCE Minsk Group", type: "organization", side: "N" },
    ],
    references: [
      { source: "Crisis Group — Nagorno-Karabakh", url: "https://www.crisisgroup.org/europe-central-asia/caucasus/nagorno-karabakh-conflict" },
    ],
  },
  {
    slug: "tigray-war",
    name: "Tigray War",
    category: "Civil War",
    status: "Ceasefire",
    region: "Africa",
    startYear: 2020,
    endYear: 2022,
    intensity: 4,
    overview:
      "A civil war in northern Ethiopia between federal forces (and allies) and the Tigray People's Liberation Front, marked by mass atrocities and famine-like conditions.",
    summary: "A brutal two-year civil war in northern Ethiopia.",
    humanitarianImpact:
      "An estimated 300,000–500,000+ dead, widespread atrocities on all sides, and a blockade-driven humanitarian emergency.",
    peaceEfforts:
      "A 2022 cessation of hostilities agreement, signed in Pretoria, ended major fighting, though some armed groups remain active.",
    casualties: "~300,000–500,000",
    displaced: "~2.5 million",
    featured: false,
    countries: [
      { code: "231", role: "primary" }, { code: "232", role: "involved" }, { code: "840", role: "involved" },
      { code: "826", role: "involved" },
    ],
    events: [
      { year: 2020, date: "Nov 2020", title: "War begins", description: "Federal forces move on Tigray after clashes with the TPLF." },
      { year: 2021, title: "TPLF advances", description: "Tigrayan forces push toward Addis Ababa before being pushed back." },
      { year: 2022, title: "Pretoria agreement", description: "African Union-brokered talks end major hostilities." },
    ],
    parties: [
      { name: "Ethiopian Government", type: "state", side: "A" }, { name: "Eritrea", type: "state", side: "A" },
      { name: "TPLF", type: "non-state", side: "B" }, { name: "African Union", type: "organization", side: "N" },
    ],
    references: [
      { source: "Crisis Group — Ethiopia", url: "https://www.crisisgroup.org/africa/horn-africa/ethiopia" },
      { source: "OHCHR — Ethiopia", url: "https://www.ohchr.org/" },
    ],
  },
  {
    slug: "sri-lankan-civil-war",
    name: "Sri Lankan Civil War",
    category: "Civil War",
    status: "Resolved",
    region: "Asia",
    startYear: 1983,
    endYear: 2009,
    intensity: 4,
    overview:
      "A 26-year conflict between the Sri Lankan government and the Liberation Tigers of Tamil Eelam (LTTE), who sought an independent Tamil state, ending in a decisive government victory.",
    summary: "A quarter-century civil war ended by a decisive military offensive.",
    humanitarianImpact:
      "An estimated 80,000–100,000 dead; a brutal final phase in 2009 caused large civilian casualties and allegations of war crimes on both sides.",
    peaceEfforts:
      "A 2002 ceasefire mediated by Norway ultimately collapsed; the war ended militarily in 2009 with the defeat of the LTTE.",
    casualties: "~100,000",
    displaced: "~1 million",
    featured: false,
    countries: [
      { code: "144", role: "primary" }, { code: "356", role: "involved" }, { code: "840", role: "involved" },
    ],
    events: [
      { year: 1983, title: "Black July", description: "Anti-Tamil riots are seen as the start of the civil war." },
      { year: 2002, title: "Ceasefire agreement", description: "A Norwegian-brokered truce pauses major fighting." },
      { year: 2007, title: "Government offensives", description: "Sri Lankan forces launch a final campaign to defeat the LTTE." },
      { year: 2009, title: "War's end", description: "The LTTE leadership is killed; the war is declared over." },
    ],
    parties: [
      { name: "Sri Lankan Government", type: "state", side: "A" }, { name: "LTTE (Tamil Tigers)", type: "non-state", side: "B" },
      { name: "United Nations", type: "organization", side: "N" },
    ],
    references: [
      { source: "OHCHR — Sri Lanka", url: "https://www.ohchr.org/en/countries/asia/ohchr-srilanka" },
    ],
  },
  {
    slug: "myanmar-civil-war",
    name: "Myanmar Civil War",
    category: "Civil War",
    status: "Ongoing",
    region: "Asia",
    startYear: 2021,
    endYear: null,
    intensity: 4,
    overview:
      "Following a 2021 military coup, Myanmar descended into a widespread armed conflict pitting the military against a coalition of pro-democracy forces and ethnic armed organizations.",
    summary: "A post-coup uprising that has become a nationwide armed resistance.",
    humanitarianImpact:
      "Tens of thousands dead and displaced; millions in need of humanitarian assistance amid an economic and political crisis.",
    peaceEfforts:
      "ASEAN's 'five-point consensus' and various mediation efforts have made limited progress; the conflict continues.",
    casualties: "~50,000+",
    displaced: "~3 million",
    featured: false,
    countries: [
      { code: "104", role: "primary" }, { code: "840", role: "involved" }, { code: "826", role: "involved" },
    ],
    events: [
      { year: 2021, date: "Feb 2021", title: "Military coup", description: "The Tatmadaw seizes power, sparking mass protests." },
      { year: 2021, title: "Resistance forms", description: "Pro-democracy groups and ethnic armies take up arms." },
      { year: 2023, title: "Major offensives", description: "A coordinated 'Three Brotherhood Alliance' seizes territory." },
      { year: 2024, title: "Conflict intensifies", description: "Resistance forces control significant swaths of the country." },
    ],
    parties: [
      { name: "Myanmar Military (Tatmadaw)", type: "state", side: "A" }, { name: "National Unity Government", type: "non-state", side: "B" },
      { name: "Ethnic Armed Organizations", type: "non-state", side: "B" }, { name: "ASEAN", type: "organization", side: "N" },
    ],
    references: [
      { source: "Crisis Group — Myanmar", url: "https://www.crisisgroup.org/asia/south-east-asia/myanmar" },
    ],
  },
];

/* MUN country profiles */
export const MUN_PROFILES: {
  numericCode: string;
  foreignPolicy: string;
  strategicInterests: string;
  allies: string;
  rivals: string;
  organizations: string;
  recentActions: string;
  summary: string;
}[] = [
  {
    numericCode: "840",
    foreignPolicy: "Pursues alliance-led liberal order; 'pivot' between deterrence and diplomacy; emphasizes rules-based international system.",
    strategicInterests: "Alliance credibility in Europe & Indo-Pacific; technology & supply-chain security; counterterrorism.",
    allies: "NATO members, Japan, South Korea, Australia, Israel",
    rivals: "China (systemic), Russia, Iran",
    organizations: "NATO, UN, G7, QUAD, AUKUS",
    recentActions: "Sustained security assistance to Ukraine; reinforced Indo-Pacific alliances; export controls on advanced semiconductors.",
    summary: "A global power balancing alliance commitments with strategic competition and domestic political constraints.",
  },
  {
    numericCode: "804",
    foreignPolicy: "Aspirant Western integration; sovereignty and territorial integrity above all; alliance-building as existential insurance.",
    strategicInterests: "EU and NATO membership; rebuilding defense industry; securing Black Sea grain corridors.",
    allies: "United States, Poland, Baltic states, EU & UK",
    rivals: "Russia",
    organizations: "UN, Council of Europe, aspiring EU & NATO",
    recentActions: "Diplomatic offensive for arms and aid; grain-export agreements; constitutional EU candidacy.",
    summary: "A frontline democracy whose war has redefined European security.",
  },
  {
    numericCode: "643",
    foreignPolicy: "Multipolar great-power posture; opposes NATO expansion; seeks to revise what it sees as a U.S.-led order.",
    strategicInterests: "Near-abroader influence; energy leverage; partnership with China and the Global South.",
    allies: "Belarus, China, Iran, North Korea (transactional)",
    rivals: "NATO, United States, Ukraine",
    organizations: "UN (P5), BRICS, CSTO, CIS, SCO",
    recentActions: "Full-scale invasion of Ukraine; deepened ties with China, Iran and North Korea; expanded BRICS outreach.",
    summary: "A sanctioned energy power pursuing a revisionist, multipolar foreign policy.",
  },
  {
    numericCode: "156",
    foreignPolicy: "Assertive 'great power rejuvenation'; Belt & Road connectivity; expanding influence within and beyond its region.",
    strategicInterests: "Taiwan; technological self-sufficiency; energy security; regional maritime claims.",
    allies: "Russia, Pakistan, Iran (strategic partners)",
    rivals: "United States, India, Japan",
    organizations: "UN (P5), BRICS, SCO, AIIB",
    recentActions: "Mediated Saudi–Iran normalization; expanded Belt & Road; intensified pressure around Taiwan.",
    summary: "A rising superpower projecting economic and diplomatic influence worldwide.",
  },
  {
    numericCode: "376",
    foreignPolicy: "Security-first doctrine prioritizing deterrence; normalization with Arab states via the Abraham Accords.",
    strategicInterests: "Preventing a nuclear Iran; countering Iran-aligned networks; technology and defense exports.",
    allies: "United States, Egypt, Jordan, Gulf states",
    rivals: "Iran, Hezbollah, Hamas",
    organizations: "UN",
    recentActions: "Major military operations since October 2023; expanded normalization efforts; strikes against Iranian proxies.",
    summary: "A technologically advanced regional power focused on security and deterrence.",
  },
  {
    numericCode: "364",
    foreignPolicy: "Revolutionary anti-Western posture; 'Look East' strategy; support for a network of regional allies.",
    strategicInterests: "Nuclear program leverage; Gulf security; economic sanctions relief.",
    allies: "Russia, China, Syria, Hezbollah, Houthis",
    rivals: "Israel, United States, Saudi Arabia",
    organizations: "UN, SCO, BRICS",
    recentActions: "Joined SCO and BRICS; armed Russia; direct exchanges with Israel in 2024.",
    summary: "A sanctioned regional power central to several Middle East conflicts.",
  },
];
