const officialAsset = name => `assets/${name}`;

const productGrades = [
  ['DH028BOPG', 'For Packaging Film Products'],
  ['DH030BOPA', 'For Packaging Film Products'],
  ['DH030MG', 'For Injection Molded Products'],
  ['DH035HSG', 'For High-Speed Raffia Products'],
  ['DH035SG', 'For Raffia Products'],
  ['DH050SG', 'For Raffia Products'],
  ['DH055MG', 'For Injection Molded Products']
];

const documentTable = (folder, suffix = '') => `
  <div class="document-table">
    <div class="document-row document-head"><span>Product</span><span>Grade</span><span>Use</span><span>Data Sheet</span></div>
    ${productGrades.map(([grade, use], index) => `
      <div class="document-row">
        <span>${index === 3 ? 'Homopolymer' : ''}</span><strong>${grade}</strong><span>${use}</span>
        <a href="assets/documents/${folder}/${suffix ? `${grade}${suffix}.pdf` : `Dangote-TDS_${grade}.pdf`}" target="_blank" rel="noopener">Download <b>↓</b></a>
      </div>`).join('')}
  </div>`;

const msdsDocuments = [
  ['Substance & Undertaking Identification', 'Substance-Undertaking-Identification.pdf'],
  ['Composition & Information on Ingredients', 'Composition-Information-on-Ingredients.pdf'],
  ['Hazards Identification', 'Hazards-Identification.pdf'],
  ['First Aid Measures', 'First-Aid-Measures.pdf'],
  ['Fire Fighting Measures', 'Fire-Fighting-Measures.pdf'],
  ['Accidental Release Measures', 'Accidental-Release-Measures.pdf'],
  ['Handling and Storage', 'Handling-and-Storage.pdf'],
  ['Exposure Controls / Personal Protection', 'Exposure-Controls-Personal-Protection.pdf'],
  ['Physical and Chemical Properties', 'Physical-and-Chemical-Properties.pdf'],
  ['Stability and Reactivity', 'Stability-and-Reactivity.pdf'],
  ['Toxicological Information', 'Toxicological-Information.pdf'],
  ['Ecological Information', 'Ecological-Information.pdf'],
  ['Disposal Considerations', 'Disposal-Considerations.pdf'],
  ['Transport Information', 'Transport-Information.pdf'],
  ['Regulatory Information', 'Regulatory-Information.pdf']
];

const directors = [
  {slug:'aliko-dangote', name:'Aliko Dangote (GCON)', role:'President/Chief Executive', image:'director-aliko.jpg', bio:'Mr. Aliko Dangote is the founder and president/chief executive of the Dangote Group, the largest conglomerate in West Africa. He began his business career in 1978, trading in rice, sugar and cement, before he ventured into full-scale manufacturing. He was named Co-chair of the US-Africa Business Center, in September 2016, by the US Chamber of Commerce.'},
  {slug:'olakunle-alake', name:'Olakunle Alake', role:'Vice President, DIL Businesses', image:'director-olakunle.jpg', bio:'Mr. Olakunle Alake is the Group Vice President, DIL Businesses. He started his career with PriceWaterhouseCoopers, a firm of Chartered Accountants, in September 1984 and resigned in 1990 to join Liberty Merchant Bank Limited, a financial institution of the Dangote Group, as the Financial Controller.'},
  {slug:'devakumar-edwin', name:'Devakumar V.G. Edwin', role:'Group Vice President, Oil & Gas and Fertiliser', image:'director-edwin.jpg', bio:'Mr. D.V.G Edwin is the Group Vice President, Oil & Gas and Fertiliser. He started his career in 1978, and he progressed to the level of Managing Director in 1989, in India. During his career in India in Industrial Management, his areas of focus were industrial engineering, cost reduction, human capital management, general management, and project management.'},
  {slug:'david-bird', name:'David Bird', role:'Chief Executive Officer', image:'director-david.jpg', bio:'Mr. David Bird is a global energy industry executive with extensive leadership experience across upstream, midstream, and downstream oil and gas operations, refining, petrochemicals, and LNG, spanning multiple continents.'},
  {slug:'fatima-aliko-dangote', name:'Fatima Aliko-Dangote', role:'Group Executive Director, Group Commercial Operations – Oil & Gas', image:'director-fatima.jpg', bio:'Ms. Fatima Aliko-Dangote is currently the Group Executive Director of Dangote Industries Limited, in charge of Group Commercial Operations – Oil & Gas, providing commercial leadership across the energy businesses including the Dangote Refinery & Petrochemicals, Dangote Fertiliser and West Africa Exploration & Production, Upstream.'},
  {slug:'aliyu-suleiman', name:'Aliyu Suleiman', role:'Director/Group Chief Strategy Officer', image:'director-aliyu.jpg', bio:'Mr. Aliyu Suleiman is an established strategy and business transformation executive with over two decades of professional experience spanning management consulting, oil and gas, banking, and industrial conglomerates.'},
  {slug:'abubakar-balarabe-mahmoud', name:'Abubakar Balarabe Mahmoud, SAN', role:'Director', image:'director-mahmoud.jpg', bio:'Mr. A.B. Mahmoud is an accomplished legal practitioner and arbitrator with over 40 years of experience across private practice, public service, and corporate governance.'},
  {slug:'mutiu-sunmonu', name:'Mutiu Sunmonu, CON', role:'Director', image:'director-mutiu.jpg', bio:'Dr. Mutiu Sunmonu is a distinguished corporate leader with over 40 years of experience in the oil and gas industry, primarily with Shell Petroleum Development Company (SPDC), where he held senior leadership roles across Nigeria, the United Kingdom, and the Netherlands.'},
  {slug:'adedapo-adeolu-segun', name:'Adedapo Adeolu Segun', role:'Director', image:'director-adedapo.jpg', bio:'Mr. Adedapo Segun is a seasoned finance executive with over 35 years of extensive experience in the oil and gas industry, spanning financial management, corporate strategy, and large-scale enterprise transformation.'},
  {slug:'viswanathan-shankar', name:'Viswanathan Shankar', role:'Director', image:'director-shankar.jpg', bio:'Mr. Viswanathan Shankar is the Co-founder and Chief Executive Officer of Gateway Partners, a private equity firm focused on investing in the dynamic growth markets of Africa, Middle East and Asia.'}
];

const directorHref = director => `?page=${director.slug}`;

const directorCardMarkup = director => `
  <article class="board-live-director">
    <h4><a href="${directorHref(director)}">${director.name}</a></h4>
    <p class="board-live-role">${director.role}</p>
    <span class="board-live-red-line" aria-hidden="true"></span>
    <a class="board-live-portrait" href="${directorHref(director)}" aria-label="Read more about ${director.name}">
      <img src="assets/${director.image}" width="1200" height="1200" loading="lazy" alt="${director.name}">
    </a>
    <p class="board-live-bio">${director.bio}</p>
    <a class="board-live-button" href="${directorHref(director)}">Read More...</a>
  </article>`;

const directorPairs = directors.slice(1).reduce((rows, director, index) => {
  if (index % 2 === 0) rows.push([director]);
  else rows[rows.length - 1].push(director);
  return rows;
}, []);

const pillars = [
  ['Financial','Sustaining Returns on Investment','For a diverse group like ours, it’s essential we bolster the financial performance of our businesses using value driven techniques in keeping our strategies relevant.'],
  ['Social','Inspiring collective growth','Our approach is to build a workforce that can drive the brand’s current and future demands and we achieve this through various capacity building initiatives.'],
  ['Institutional','Achieving excellence in Governance','We are improving the perception of the brand by matching interests of the business with interest of our varied stakeholders in a way that drives goodwill.'],
  ['Cultural','A place for everyone','We harmonize people from any culture or ethnicity in a way that is free of bias. Our workplace is inclusive enough to cater for every stakeholder in the most ethical way possible.'],
  ['Environmental','Protecting our environment','We adopt policies and practices that improve the state of our lands, preserve the quality of our air and water, and also sustain the viability of our natural resources.'],
  ['Economic','Fostering economic prosperity','We establish efficient, world class facilities that promote industrialization, inclusiveness, and economic growth that can power our communities.'],
  ['Operational','Making progress a continuous journey','We are all about improving the quality of our product and service delivery by investing efforts into researching new trends and best practices that can be readily applicable for our people.']
];

const pillarColors = ['#E84669','#B83C8D','#169BD7','#F29338','#3DAB4E','#4DB698','#4C2158'];

const pillarIcons = [
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M9 20h28M9 25h24M12 15h17l6 5-6 5H12l-5-5 5-5Zm4 17h17m-15 0v8m6-8v8m6-8v8M14 44h22"/><circle cx="45" cy="42" r="12"/><path d="M45 35v14m4-10c-1-2-7-2-7 1 0 4 7 1 7 5 0 3-6 3-8 1"/></svg>`,
  `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="16" r="6"/><circle cx="14" cy="28" r="5"/><circle cx="50" cy="28" r="5"/><path d="M21 47c1-9 5-15 11-15s10 6 11 15M5 49c1-8 4-13 9-13 4 0 7 3 8 8m20 0c1-5 4-8 8-8 5 0 8 5 9 13M25 52h14"/></svg>`,
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 25h48L32 8 8 25Zm5 0v27m38-27v27M8 52h48M18 28v18m9-18v18m10-18v18m9-18v18M5 57h54"/><circle cx="32" cy="18" r="3"/></svg>`,
  `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="17" r="5"/><circle cx="18" cy="25" r="4"/><circle cx="46" cy="25" r="4"/><path d="M25 38c1-7 3-11 7-11s6 4 7 11M9 43c1-7 4-11 9-11 4 0 7 3 8 8m12 0c1-5 4-8 8-8 5 0 8 4 9 11M7 50c8-1 14 1 19 7m31-7c-8-1-14 1-19 7"/></svg>`,
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54V26m0 7c-7-1-12-5-14-12 8-1 13 3 14 12Zm0-1c7-1 12-5 14-12-8-1-13 3-14 12ZM8 48c8-2 15 0 22 6m26-6c-8-2-15 0-22 6M6 56h52"/></svg>`,
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M9 52h46M13 48V29h10v19m6 0V20h10v28m6 0V11h10v37M11 22l13-8 10 3L53 6"/><circle cx="15" cy="17" r="3"/><circle cx="34" cy="17" r="3"/><circle cx="53" cy="6" r="3"/></svg>`,
  `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="8" width="34" height="46" rx="2"/><path d="M20 18h18M20 25h14M20 32h9"/><circle cx="43" cy="43" r="12"/><path d="m43 36 2 3 4-1 1 4 3 2-2 4 1 4-4 1-2 3-4-2-4 1-1-4-3-2 2-4-1-4 4-1 2-3Z"/><circle cx="43" cy="43" r="3"/></svg>`
];

const sustainabilityPillarMarkup = index => {
  const [name,title,body] = pillars[index];
  return `<button class="sus-live-pillar" type="button" style="--pillar-color:${pillarColors[index]}" data-sustainability-pillar aria-pressed="false" aria-label="${name}: ${title}">
    <span class="sus-live-pillar-inner">
      <span class="sus-live-pillar-face sus-live-pillar-front">
        <span class="sus-live-pillar-icon">${pillarIcons[index]}</span>
        <span class="sus-live-pillar-name">${name}</span>
      </span>
      <span class="sus-live-pillar-face sus-live-pillar-back">
        <strong>${title}</strong>
        <span>${body}</span>
      </span>
    </span>
  </button>`;
};

const newsItems = [
  {date:'2025-04-15',type:'PRESS RELEASE',title:'NUJ COMMENDS DANGOTE FOR CRASHING PETROL PRICE',image:null,source:'https://refinery.dangote.com/2025/04/15/nuj-commends-dangote-for-crashing-petrol-price-2/'},
  {date:'2025-02-26',type:'PRESS RELEASE',title:'OFFICIAL STATEMENT ON THE REDUCTION IN EX-DEPOT PRICE OF PMS BY N65',image:'news-price.jpg',source:'https://refinery.dangote.com/2025/02/26/official-statement-on-the-reduction-in-ex-depot-price-of-pms-by-n65/'},
  {date:'2025-02-23',type:'PRESS RELEASE',title:'We have over N600bn worth of petrol in store ― Dangote',image:'news-zambia.jpg',source:'https://refinery.dangote.com/2025/02/23/we-have-over-n600bn-worth-of-petrol-in-store-%e2%80%95-dangote/'},
  {date:'2025-02-06',type:'NEWS',title:'FG Should Support Domestic Industries to Achieve $1 Trillion Economy – NESG',image:'news-nesg.jpg',source:'https://refinery.dangote.com/2025/02/06/fg-should-support-domestic-industries-to-achieve-1-trillion-economy-nesg/'},
  {date:'2025-02-01',type:'PRESS RELEASE',title:'OFFICIAL STATEMENT ON THE REDUCTION IN EX-DEPOT PRICE OF PMS',image:'news-statement.png',source:'https://refinery.dangote.com/2025/02/01/official-statement-on-the-reduction-in-ex-depot-price-of-pms/'},
  {date:'2025-01-21',type:'PRESS RELEASE',title:'Dangote Petroleum Refinery Awards Scholarships to 473 Students',image:'news-scholarships.jpg',source:'https://refinery.dangote.com/2025/01/21/dangote-petroleum-refinery-awards-scholarships-to-473-students/'},
  {date:'2025-01-17',type:'NEWS',title:'Depot price hike: Marketers jostle to join Ardova, Heyden in Dangote Refinery bulk-purchase incentives',image:'news-tank.jpeg',source:'https://refinery.dangote.com/2025/01/17/depot-price-hike-marketers-jostle-to-join-ardova-heyden-in-dangote-refinery-bulk-purchase-incentives/'},
  {date:'2024-12-16',type:'NEWS',title:'Dangote Refinery, wonder of modern technology ― Japan Ambassador, business community',image:null,source:'https://refinery.dangote.com/2024/12/16/dangote-refinery-wonder-of-modern-technology-%e2%80%95-japan-ambassador-business-community/'},
  {date:'2024-11-27',type:'NEWS',title:'OGUNCCIMA hails Dangote Refinery’s impact on Nigeria’s economy, private sector',image:'news-refinery-logo.png',source:'https://refinery.dangote.com/2024/11/27/ogunccima-hails-dangote-refinerys-impact-on-nigerias-economy-private-sector/'},
  {date:'2024-11-26',type:'NEWS',title:'Dangote Refinery wins groundbreaking investment awards',image:'news-awards.jpg',source:'https://refinery.dangote.com/2024/11/26/dangote-refinery-wins-groundbreaking-investment-awards/'},
  {date:'2024-11-13',type:'NEWS',title:'Govt’s support for Dangote Refinery will encourage further investments in downstream ― MAN',image:'news-man-visit.jpg',source:'https://refinery.dangote.com/2024/11/13/govts-support-for-dangote-refinery-will-encourage-further-investments-in-downstream-%e2%80%95-man/'},
  {date:'2024-11-12',type:'NEWS',title:'Oil cabals crippled govt refineries, now working against Dangote Refinery ― Pastor Adeboye',image:'news-aliko.jpg',source:'https://refinery.dangote.com/2024/11/12/oil-cabals-crippled-govt-refineries-now-working-against-dangote-refinery-%e2%80%95-pastor-adeboye/'},
  {date:'2024-11-05',type:'NEWS',title:'Deregulation not a license to blend off-spec products, jeopardise national interest, Dangote tells Pinnacle Oil',image:'news-refinery-banner.jpg',source:'https://refinery.dangote.com/2024/11/05/deregulation-not-a-license-to-blend-off-spec-products-jeopardise-national-interest-dangote-tells-pinnacle-oil/'},
  {date:'2024-10-10',type:'NEWS',title:'Dangote says Nigeria can become refining hub',image:'news-refinery.jpg',source:'https://refinery.dangote.com/2024/10/10/dangote-says-nigeria-can-become-refining-hub/'},
  {date:'2024-09-03',type:'NEWS',title:'Sigh of relief as Dangote Refinery launches Euro-V Petrol',image:null,source:'https://refinery.dangote.com/2024/09/03/sigh-of-relief-as-dangote-refinery-launches-euro-v-petrol/'},
  {date:'2024-08-26',type:'NEWS',title:'Engineers hail Dangote Petroleum Refinery as Awesome and Mind-blowing',image:'news-engineers.jpg',source:'https://refinery.dangote.com/2024/08/26/engineers-hail-dangote-petroleum-refinery-as-awesome-and-mind-blowing/'},
  {date:'2024-08-22',type:'NEWS',title:'NBA says domestic refining will address fuel scarcity, queues',image:'news-nba.jpg',source:'https://refinery.dangote.com/2024/08/22/nba-says-domestic-refining-will-address-fuel-scarcity-queues/'},
  {date:'2024-08-09',type:'PRESS RELEASE',title:'Dangote clarifies its stand on crude supply to its Refinery',image:'news-home3.jpg',source:'https://refinery.dangote.com/2024/08/09/dangote-clarifies-its-stand-on-crude-supply-to-its-refinery/'},
  {date:'2024-08-05',type:'PRESS RELEASE',title:'Dangote Refinery: Civil societies to monitor crude sales compliance by NNPCL',image:'news-cso-tour.jpg',source:'https://refinery.dangote.com/2024/08/05/dangote-refinery-civil-societies-to-monitor-crude-sales-compliance-by-nnpcl/'},
  {date:'2024-07-29',type:'PRESS RELEASE',title:'HOSTCOM backs Dangote, modular refineries to end importation of petrol, diesel, others',image:'news-hostcom.jpeg',source:'https://refinery.dangote.com/2024/07/29/hostcom-backs-dangote-modular-refineries-to-end-importation-of-petrol-diesel-others/'},
  {date:'2024-07-25',type:'NEWS',title:'Shareholders condemn demarketing of Dangote Refinery',image:'news-aliko-refinery.jpg',source:'https://refinery.dangote.com/2024/07/25/shareholders-condemn-demarketing-of-dangote-refinery/'},
  {date:'2024-07-21',type:'PRESS RELEASE',title:'Dangote: Our Refinery is having repeated orders from abroad',image:'news-reps-tour.jpg',source:'https://refinery.dangote.com/2024/07/21/dangote-our-refinery-is-having-repeated-orders-from-abroad/'},
  {date:'2024-07-17',type:'NEWS',title:'Dangote commends NUPRC for publishing Domestic Crude Supply Obligation Guidelines',image:'news-aliko.jpg',source:'https://refinery.dangote.com/2024/07/17/dangote-commends-nuprc-for-publishing-domestic-crude-supply-obligation-guidelines/'},
  {date:'2024-07-08',type:'NEWS',title:'Dangote Refinery capable of solving Nigeria’s forex problems, catalysing economic devt ― S&P Global',image:'news-sp-global.jpg',source:'https://refinery.dangote.com/2024/07/08/dangote-refinery-capable-of-solving-nigerias-forex-problems-catalysing-economic-devt-%e2%80%95-sp-global/'},
  {date:'2024-06-26',type:'PRESS RELEASE',title:'Dangote Refinery contains minor fire at its effluent treatment plant',image:'news-refinery-logo.png',source:'https://refinery.dangote.com/2024/06/26/dangote-refinery-contains-minor-fire-at-its-effluent-treatment-plant/'},
  {date:'2024-06-26',type:'NEWS',title:'Netizens condemn IOCs, saboteurs, say FG must protect Dangote Refinery',image:'news-aliko.jpg',source:'https://refinery.dangote.com/2024/06/26/netizens-condemn-iocs-saboteurs-say-fg-must-protect-dangote-refinery/'},
  {date:'2024-06-24',type:'NEWS',title:'Dangote accuses IOCs of plotting against Oil Refinery',image:'news-energy-editors.jpg',source:'https://refinery.dangote.com/2024/06/24/dangote-accuses-iocs-of-plotting-against-oil-refinery/'},
  {date:'2024-06-08',type:'PRESS RELEASE',title:'Dangote Refinery: Shame to past Nigerian govts ― Sen Akpabio',image:'news-senate-visit.jpg',source:'https://refinery.dangote.com/2024/06/08/dangote-refinery-shame-to-past-nigerian-govts-%e2%80%95-sen-akpabio/'},
  {date:'2024-04-23',type:'PRESS RELEASE',title:'Again, Dangote crashes diesel, and Aviation fuel prices further to N940, N980 respectively',image:'news-refinery-logo.png',source:'https://refinery.dangote.com/2024/04/23/again-dangote-crashes-diesel-and-aviation-fuel-prices-further-to-n940-n980-respectively/'},
  {date:'2024-04-17',type:'PRESS RELEASE',title:'Dangote crashes Diesel price to N1,000 per litre',image:'news-refinery.jpg',source:'https://refinery.dangote.com/2024/04/17/dangote-crashes-diesel-price-to-n1000-per-litre/'}
];

const newsCardMarkup = ({date,type,title,image,source}, index) => {
  const searchText = `${title} ${type} ${date}`.toLowerCase().replace(/&/g,'&amp;').replace(/"/g,'&quot;');
  const localHref = `?page=${newsSlug(title)}`;
  return `<article class="newsroom-live-card" data-news-card data-news-page="${Math.floor(index / 6) + 1}" data-news-search-text="${searchText}"${index >= 6 ? ' hidden' : ''}>
    ${image ? `<a class="newsroom-live-image" href="${localHref}" aria-label="Read ${title}"><img src="assets/${image}" alt="${title}" loading="lazy"><span class="newsroom-live-badge">${type}</span></a>` : ''}
    <div class="newsroom-live-copy">
      <h2><a href="${localHref}">${title}</a></h2>
      <a class="newsroom-live-more" href="${localHref}">Read More »</a>
    </div>
  </article>`;
};

const newsroomItems = newsItems.filter(({type}) => type === 'NEWS');

const newsSlug = title => `news-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`;

const newsDetails = {
  'NUJ COMMENDS DANGOTE FOR CRASHING PETROL PRICE': [
    'The Nigeria Union of Journalists commended Dangote Petroleum Refinery for measures aimed at reducing the price of petrol and easing the burden on consumers.'
  ],
  'OFFICIAL STATEMENT ON THE REDUCTION IN EX-DEPOT PRICE OF PMS BY N65': [
    'Dangote Petroleum Refinery has announced a reduction in the ex-depot (gantry) price of Premium Motor Spirit (PMS), commonly referred to as petrol, by N65.00, from N890 to N825 per litre, effective from 27th February 2025.',
    'This strategic price adjustment is designed to provide essential relief to Nigerians in anticipation of the upcoming Ramadan season, while also supporting President Bola Ahmed Tinubu’s economic recovery policy by alleviating the financial burden on the Nigerian populace.',
    'Dangote Petroleum Refinery assures the public of a consistent supply of petroleum products, with sufficient reserves to meet domestic demand, as well as a surplus for export to enhance the country’s foreign exchange earnings.'
  ],
  'We have over N600bn worth of petrol in store ― Dangote': [
    'President of Dangote Industries Limited, Aliko Dangote, revealed that Dangote Petroleum Refinery has enough Premium Motor Spirit in storage to sufficiently meet the local needs of Nigeria.',
    'Speaking after a tour of the Refinery complex by a Zambian Government delegation, Dangote said the refinery has more than half a billion litres of petroleum and over N600 billion worth of products in its tanks.',
    'He explained that the refinery is not only for Nigeria but for Africa, and emphasised the importance of sustaining trade through the African Continental Free Trade Area.'
  ],
  'FG Should Support Domestic Industries to Achieve $1 Trillion Economy – NESG': [
    'The Nigerian Economic Summit Group called for stronger support for domestic industries as Nigeria works towards a $1 trillion economy.',
    'During a visit to the refinery and fertiliser plants, NESG leaders praised the level of investment, technology and the sophistication of the young Nigerian engineers operating world-class laboratories and central control units.'
  ],
  'OFFICIAL STATEMENT ON THE REDUCTION IN EX-DEPOT PRICE OF PMS': [
    'Dangote Petroleum Refinery reduced the ex-depot price of Premium Motor Spirit from N950 to N890, effective from Saturday, 1st February 2025.',
    'The adjustment followed the positive outlook within the global energy and gas markets and a reduction in international crude oil prices.',
    'The refinery stated that the reduction would support a meaningful decrease in the cost of petrol nationwide, with a positive ripple effect across the economy.'
  ],
  'Dangote Petroleum Refinery Awards Scholarships to 473 Students': [
    'Dangote Petroleum Refinery awarded scholarships to 473 students from its host communities as part of its continuing investment in education and community development.',
    'The initiative forms part of the company’s commitment to building local capacity and creating opportunities for young people in its neighbouring communities.'
  ],
  'Depot price hike: Marketers jostle to join Ardova, Heyden in Dangote Refinery bulk-purchase incentives': [
    'Petroleum product marketers expressed growing interest in Dangote Refinery’s bulk-purchase incentives following the participation of Ardova and Heyden.',
    'The programme is designed to improve distribution efficiency and help make high-quality refined products available across the country.'
  ],
  'Dangote Refinery wins groundbreaking investment awards': [
    'Dangote Industries Limited and its subsidiaries received excellence awards from the Nigeria Employers’ Consultative Association during its 2024 annual recognition night in Lagos.',
    'Dangote Group was recognised under the Visible Impact Award for Resilience and Entrepreneurship, while the 650,000 barrels-per-day Dangote Refinery received the Groundbreaking Investment award.',
    'The recognitions reflect the Group’s commitment to investment, responsible business practice, employment and national development.'
  ]
};

const pages = {
  'about-us': {
    kicker:'About Us', title:'About Dangote Refinery', hero:'about-new-head-banner.jpg', fullPage:true,
    intro:'Dangote is one of the few companies in the world executing a Petroleum Refinery and a Petrochemical complex directly as an Engineering, Procurement, and Construction (EPC) Contractor.',
    html:`<section class="about-live-hero" aria-labelledby="about-live-title">
      <div class="about-live-hero-inner">
        <div class="about-live-hero-primary">
          <h1 id="about-live-title">About Dangote Refinery</h1>
          <p>Dangote is one of the few companies in the world executing a Petroleum Refinery and a Petrochemical complex directly as an Engineering, Procurement, and Construction (EPC) Contractor. Globally, apart from three companies, no individual owner has done the complete EPC Contract for a Petroleum Refinery.</p>
        </div>
        <div class="about-live-hero-secondary">
          <p>In terms of employment generation, over 30,000 are currently working at the refinery project site, through various contractors. When operational, the petroleum refinery is going to generate 100,000 direct and indirect jobs for Nigerian youths.</p>
        </div>
        <div class="about-live-hero-spacer" aria-hidden="true"></div>
      </div>
    </section>
    <section class="about-live-section">
      <div class="about-live-row about-live-row-scope">
        <div class="about-live-copy">
          <h2>Scope of Operations</h2>
          <p>Dangote Petroleum Refinery with capacity to refine 650,000 barrels of crude oil per day covers an area of approximately 2,635 hectares and is located in the Lekki Free Trade Zone in Lagos.</p>
        </div>
        <div class="about-live-image"><img src="${officialAsset('gas-tanks.jpg')}" width="580" height="394" alt="Dangote Petroleum Refinery storage tanks"></div>
      </div>
    </section>
    <section class="about-live-section">
      <div class="about-live-row about-live-row-local">
        <div class="about-live-image"><img src="${officialAsset('manpower.jpg')}" width="580" height="394" alt="A welder participating in Dangote local content development"></div>
        <div class="about-live-panel-column">
          <div class="about-live-panel">
            <h2>Local Content Development</h2>
            <p>Artisans: We have trained over 400 artisans selected from host communities in the areas of masonry, carpentry, AC Electricians, Plumbing, Welders, Iron-benders, and Auto Mechanics. In collaboration with the Nigerian Directorate of Employment and Nigerian Content Development and Monitoring Board.</p>
          </div>
        </div>
      </div>
    </section>
    <section class="about-live-section">
      <div class="about-live-row about-live-row-manpower">
        <div class="about-live-copy">
          <h2>Manpower Development</h2>
          <p>Training of 900 young engineers in refineries outside the country. Another six Mechanical Engineers trained at the GE University in Italy. 50 Process engineers trained by Honeywell.UOP for six months, 50 management Trainees; Secondment for succession. Currently, six selected and under training in ABU R &amp; D Zeolites in conjunction with NCDMB</p>
        </div>
        <div class="about-live-image"><img src="${officialAsset('local-content.jpg')}" width="580" height="394" alt="Dangote manpower development trainees"></div>
      </div>
    </section>
    <section class="about-live-beyond" aria-labelledby="about-beyond-title">
      <div class="about-live-beyond-inner">
        <h2 id="about-beyond-title">Beyond Investment</h2>
        <p>70% of the site was swamp, the land had to be reclaimed. 65 million cubic metres of sand filling costing approximately 300 million to elevate the height by 1.5 metres to insure against any potential impact of increase in mean sea level due to global warming</p>
      </div>
    </section>`
  },
  'our-products': {
    kicker:'Our Products', title:'Our Products', hero:'products-live-hero.jpg', fullPage:true,
    intro:'The refinery is designed to use the latest technology to comply with stringent guidelines and regulations to protect the local environment, and at the same time produce the latest environmentally friendly petroleum products for worldwide markets',
    html:`<section class="products-live-hero" aria-labelledby="products-live-title">
      <div class="products-live-hero-inner">
        <div class="products-live-hero-copy">
          <h1 id="products-live-title">Our Products</h1>
          <p>The refinery is designed to use the latest technology to comply with stringent guidelines and regulations to protect the local environment, and at the same time produce the latest environmentally friendly petroleum products for worldwide markets</p>
        </div>
        <div aria-hidden="true"></div>
      </div>
    </section>
    <section class="products-live-quality" aria-labelledby="products-quality-title">
      <h2 id="products-quality-title">Quality Products</h2>
    </section>
    <section class="products-live-catalogue" aria-label="Product categories">
      <div class="products-live-grid">
        <a class="products-live-card products-live-card--gasoline" href="#gasoline">
          <img src="assets/product-symbol.png" width="34" height="34" alt="">
          <h3>Gasoline</h3><p>Euro-V Standard</p>
        </a>
        <a class="products-live-card products-live-card--diesel" href="#diesel">
          <img src="assets/product-symbol.png" width="34" height="34" alt="">
          <h3>Diesel</h3><p>Euro-V Standard</p>
        </a>
        <a class="products-live-card products-live-card--jetfuel" href="#aviation-fuel">
          <img src="assets/product-symbol.png" width="34" height="34" alt="">
          <h3>Jetfuel</h3><p>Aviation Turbine Fuel</p>
        </a>
        <a class="products-live-card products-live-card--polypropylene" href="#plastic-products">
          <img src="assets/product-symbol.png" width="34" height="34" alt="">
          <h3>Polypropylene</h3><p>Thermoplastic Polymer</p>
        </a>
      </div>
    </section>
    <section class="products-live-gasoline" id="gasoline" aria-labelledby="products-gasoline-title">
      <div class="products-live-gasoline-copy">
        <h2 id="products-gasoline-title">Gasoline</h2>
        <p>Gasoline is a fuel made from crude oil and other petroleum liquids. Gasoline is mainly used in vehicle engines. It can be used to power cars, sport utility vehicles, light trucks, recreational vehicles, small aircraft, power generating sets, equipment and tools.</p>
      </div>
    </section>
    <section class="products-live-split-section" id="diesel" aria-labelledby="products-diesel-title">
      <div class="products-live-split products-live-split--diesel">
        <div class="products-live-media"><img src="assets/products-diesel.jpg" width="1046" height="710" alt="A diesel nozzle refuelling a vehicle"></div>
        <div class="products-live-panel">
          <h2 id="products-diesel-title">Diesel</h2>
          <p>Diesel fuel is combustible liquid used as fuel for diesel engines, obtained from fractions of crude oil that are less volatile than the fractions used in gasoline. In diesel engines the fuel is ignited not by a spark, as in gasoline engines, but by the heat of air compressed in the cylinder, with the fuel injected in a spray into the hot compressed air.</p>
        </div>
      </div>
    </section>
    <section class="products-live-aviation" id="aviation-fuel" aria-labelledby="products-aviation-title">
      <div class="products-live-aviation-inner">
        <div class="products-live-aviation-copy">
          <h2 id="products-aviation-title">Aviation fuel</h2>
          <p>Aviation fuels are petroleum-based fuels, or petroleum and synthetic fuel blends, used to power aircraft. They aid in aircraft propulsion. A basic distinction is made between four different aviation fuels:</p>
        </div>
        <div class="products-live-aviation-list">
          <ul><li>Jet fuel (Jet A-1, kerosene)</li><li>Kerosene-gasoline mixture (Jet B)</li><li>Aviation gasoline (avgas)</li><li>Biokerosene</li></ul>
        </div>
      </div>
    </section>
    <section class="products-live-split-section products-live-plastic-section" id="plastic-products" aria-labelledby="products-plastic-title">
      <div class="products-live-split products-live-split--plastic">
        <div class="products-live-media"><img src="assets/products-plastic.jpeg" width="1500" height="1000" alt="Plastic products made with polypropylene"></div>
        <div class="products-live-panel">
          <h2 id="products-plastic-title">Plastic products</h2>
          <p>Polypropylene is a thermoplastic polymer used in a wide variety of applications. It has a slippery, tactile surface, making it ideal for plastic furniture low friction applications, such as gears in machinery and vehicles. In its fibre form, polypropylene uses are for a much wider range of other products, including ropes, twine, tape, carpets, upholstery, clothing and camping equipment. Its waterproof properties make it especially effective for the marine sector.</p>
        </div>
      </div>
    </section>`
  },
  'petrochemicals': {
    kicker:'Petrochemicals', title:'Dangote Petrochemicals', hero:'petro-live-video-fallback.jpg', fullPage:true,
    intro:'The Dangote Petroleum Refinery & Petrochemicals produces a vast range of first-rate polypropylene grades for customers worldwide.',
    html:`<section class="petro-live-hero" aria-labelledby="petro-live-title">
      <div class="petro-live-video" aria-hidden="true">
        <img class="petro-live-video-local" src="assets/petro-live-video-fallback.jpg" alt="Dangote Petrochemicals polypropylene plant">
      </div>
      <div class="petro-live-hero-overlay"></div>
      <div class="petro-live-hero-panel">
        <h1 id="petro-live-title">Dangote Petrochemicals</h1>
        <div class="petro-live-hero-copy">
          <p>The Dangote Petroleum Refinery &amp; Petrochemicals, the world’s largest single-train facility is modeled to produce the highest grade of Polypropylene (PP) in the world-class plant in Ibeju-Lekki, Lagos, Nigeria. Its vast range of products (155) is tailored to cater to all the polypropylene demands of customers globally in any quantity from its 830 KTA (Kilo Tonnes per Annum) plant, which is to be expanded to 1,000 KTA soon.</p>
          <p>Our prime objective and targets is to ensure that our PP products are of first-rate quality with the highest customer services and guaranteed satisfaction for all the Homo polymer, Random co-polymer and Impact co-polymer grades. The process technology licensor – M/S INEOS, USA is one of the renowned names in the polypropylene field.</p>
        </div>
      </div>
    </section>
    <section class="petro-live-intro" aria-labelledby="petro-polypropylene-title">
      <div class="petro-live-intro-media"><img src="assets/petro-live-intro.jpg" width="986" height="804" alt="Dangote Petrochemicals polypropylene plant"></div>
      <div class="petro-live-intro-copy">
        <h2 id="petro-polypropylene-title">Polypropylene</h2>
        <div><p>Polypropylene (PP) is a widely used thermoplastic polymer, produced through the polymerisation of propylene, a byproduct of petroleum and natural gas refining. Known for its versatility, strength, and chemical resistance, polypropylene finds applications across numerous industries, including packaging, automotive, textiles, healthcare, and consumer goods. It is lightweight, durable, and cost-effective, making it a popular choice for both everyday products and specialised industrial uses.</p>
        <p>Polypropylene is also valued for its recyclability, contributing to growing sustainability efforts in the plastic industry. With increasing global demand driven by industrial growth and innovation, polypropylene continues to play a vital role in shaping various sectors. Its adaptability and environmental potential ensure its continued relevance in the evolving materials landscape.</p></div>
      </div>
    </section>
    <section class="petro-live-grades-heading" aria-labelledby="petro-grades-title"><h2 id="petro-grades-title">Polypropylene (PP) Grades</h2></section>
    <section class="petro-live-grades" aria-label="Polypropylene grade families">
      <div class="petro-live-grades-grid">
        <div class="petro-live-grade-cell"><article class="petro-live-grade-card petro-live-grade-card--homo"><img src="assets/petro-live-icon-homo.png" width="150" height="150" alt=""><p>Homopolymer</p><h3>77 Grades</h3></article></div>
        <div class="petro-live-grade-cell"><article class="petro-live-grade-card petro-live-grade-card--random"><img src="assets/petro-live-icon-random.png" width="150" height="150" alt=""><p>Random Copolymer</p><h3>37 Grades</h3></article></div>
        <div class="petro-live-grade-cell"><article class="petro-live-grade-card petro-live-grade-card--impact"><img src="assets/petro-live-icon-impact.png" width="150" height="150" alt=""><p>Impact Copolymer</p><h3>41 Grades</h3></article></div>
      </div>
    </section>
    <section class="petro-live-numbers" aria-labelledby="petro-number-title">
      <div class="petro-live-number-media"><img src="assets/petro-live-grades.jpeg" width="1500" height="1000" alt="Polypropylene plastic products"></div>
      <div class="petro-live-number-copy">
        <h2 id="petro-number-title">Number of Grades</h2>
        <div class="petro-live-number-ring"><strong>155</strong></div>
        <p>Total number of 155 PP grades will be produced to delight all the needs of any customer demand worldwide.</p>
      </div>
    </section>
    <section class="petro-live-trains" aria-labelledby="petro-trains-title">
      <div class="petro-live-trains-card">
        <h2 id="petro-trains-title">There are two Trains:</h2>
        <div><p>Train A – 500 KTA</p><p>Train B – 330 KTA</p></div>
        <h3>Total capacity = 830 KTA</h3>
      </div>
    </section>
    <section class="petro-live-types" aria-labelledby="petro-types-title">
      <div class="petro-live-types-card reveal">
        <h2 id="petro-types-title">Polypropylene Type</h2>
        <table class="petro-live-types-table">
          <colgroup><col class="petro-type-product"><col class="petro-type-grade"><col class="petro-type-use"><col class="petro-type-mfi"><col class="petro-type-density"></colgroup>
          <thead><tr><th>PRODUCT</th><th>GRADE</th><th>USE</th><th>MELT FLOW INDEX (MFI)</th><th>DENSITY</th></tr></thead>
          <tbody>
            <tr><td></td><td>DH028BOPG</td><td>For Packaging Film Products</td><td>2.8 g/10 min</td><td>0.9 g/cc</td></tr>
            <tr><td></td><td>DH030BOPA</td><td>For Packaging Film Products</td><td>3.0 g/10 min</td><td>0.9 g/cc</td></tr>
            <tr><td></td><td>DH030MG</td><td>For Injection Molded Products</td><td>3.0 g/10 min</td><td>0.9 g/cc</td></tr>
            <tr><td>Homopolymer</td><td>DH035HSG</td><td>For High-Speed Raffia Products</td><td>3.5 g/10 min</td><td>0.9 g/cc</td></tr>
            <tr><td></td><td>DH035SG</td><td>For Raffia Products</td><td>3.5 g/10 min</td><td>0.9 g/cc</td></tr>
            <tr><td></td><td>DH050SG</td><td>For Raffia Products</td><td>5.0 g/10 min</td><td>0.9 g/cc</td></tr>
            <tr><td></td><td>DH055MG</td><td>For Injection Molded Products</td><td>5.5 g/10 min</td><td>0.9 g/cc</td></tr>
          </tbody>
        </table>
      </div>
    </section>`
  },
  'technical-data-sheet': {
    kicker:'Polypropylene', title:'Technical Data Sheet', hero:'petrochemicals-new.jpg', fullPage:true,
    intro:'Technical specifications for Dangote’s high-performance polypropylene grades.',
    html:`<section class="tds-live-hero" aria-labelledby="tds-live-title">
      <div class="tds-live-hero-slides" aria-hidden="true">
        <div class="tds-live-hero-slide tds-live-hero-slide--one"></div>
        <div class="tds-live-hero-slide tds-live-hero-slide--two"></div>
      </div>
      <div class="tds-live-hero-panel">
        <h1 id="tds-live-title">Polypropylene Technical Data Sheet</h1>
      </div>
    </section>
    <section class="tds-live-overview" aria-labelledby="tds-live-overview-title">
      <div class="tds-live-overview-media">
        <img src="assets/dangote-petrochemicals.jpg" width="1227" height="759" alt="Dangote Petrochemicals polypropylene plant">
      </div>
      <div class="tds-live-overview-copy">
        <h2 id="tds-live-overview-title">Technical Data Sheet</h2>
        <p>Dangote’s $2 billion Petrochemical Plant located in Ibeju-Lekki, Lagos State, is designed to produce 77 different high-performance grades of Polypropylene (PP) in the country.</p>
        <p>With a turnover of $1.2 billion, the 900,000 metric tonnes per annum capacity Dangote Petrochemical plant, situated alongside the Dangote Petroleum Refinery, has been strategically positioned to cater to the demands of the growing plastic processing downstream industries; not only in Africa but also in other parts of the world.</p>
      </div>
    </section>
    <section class="tds-live-sheet" aria-labelledby="tds-live-sheet-title">
      <div class="tds-live-sheet-frame">
        <h2 id="tds-live-sheet-title">Technical Data Sheet</h2>
        <div class="tds-live-table" role="table" aria-label="Polypropylene technical data sheets">
          <div class="tds-live-table-row tds-live-table-head" role="row">
            <span class="tds-live-spacer" role="columnheader" aria-hidden="true"></span>
            <span role="columnheader">PRODUCT</span>
            <span role="columnheader">GRADE</span>
            <span role="columnheader">USE</span>
            <span role="columnheader">DATA SHEET</span>
            <span class="tds-live-spacer" role="columnheader" aria-hidden="true"></span>
          </div>
          ${productGrades.map(([grade, use], index) => `<div class="tds-live-table-row tds-live-table-body" role="row">
            <span class="tds-live-spacer" role="cell" aria-hidden="true"></span>
            <span role="cell">${index === 3 ? 'Homopolymer' : ''}</span>
            <span role="cell">${grade}</span>
            <span role="cell">${use}</span>
            <a role="cell" href="assets/documents/tds/Dangote-TDS_${grade}.pdf" target="_blank" rel="noopener" aria-label="Download the ${grade} technical data sheet">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7 1h2v7.1l2.1-2.1 1.4 1.4L8 12 3.5 7.4 4.9 6 7 8.1V1Zm-4 10h2v2h6v-2h2v4H3v-4Z"></path></svg>
              <span>Download</span>
            </a>
            <span class="tds-live-spacer" role="cell" aria-hidden="true"></span>
          </div>`).join('')}
        </div>
      </div>
    </section>`
  },
  'certificate-of-analysis': {
    kicker:'Polypropylene', title:'Certificate of Analysis', hero:'dangote-petrochemicals.jpg', fullPage:true,
    intro:'Official certificates of analysis for Dangote polypropylene grades.',
    html:`<section class="tds-live-hero coa-live-hero" aria-labelledby="coa-live-title">
      <div class="tds-live-hero-slides" aria-hidden="true">
        <div class="tds-live-hero-slide tds-live-hero-slide--one"></div>
        <div class="tds-live-hero-slide tds-live-hero-slide--two"></div>
      </div>
      <div class="tds-live-hero-panel coa-live-hero-panel">
        <h1 id="coa-live-title">Polypropylene Certificate of Analysis</h1>
      </div>
    </section>
    <section class="tds-live-overview" aria-labelledby="coa-live-overview-title">
      <div class="tds-live-overview-media">
        <img src="assets/dangote-petrochemicals.jpg" width="1227" height="759" alt="Dangote Petrochemicals polypropylene plant">
      </div>
      <div class="tds-live-overview-copy">
        <h2 id="coa-live-overview-title">Certificate of Analysis</h2>
        <p>About certificate of analysis</p>
        <p>With a turnover of $1.2 billion, the 900,000 metric tonnes per annum capacity Dangote Petrochemical plant, situated alongside the Dangote Petroleum Refinery, has been strategically positioned to cater to the demands of the growing plastic processing downstream industries; not only in Africa but also in other parts of the world.</p>
      </div>
    </section>
    <section class="tds-live-sheet coa-live-sheet" aria-labelledby="coa-live-sheet-title">
      <div class="tds-live-sheet-frame">
        <h2 id="coa-live-sheet-title">Certificate of Analysis</h2>
        <div class="tds-live-table" role="table" aria-label="Polypropylene certificates of analysis">
          <div class="tds-live-table-row tds-live-table-head" role="row">
            <span class="tds-live-spacer" role="columnheader" aria-hidden="true"></span>
            <span role="columnheader">PRODUCT</span>
            <span role="columnheader">GRADE</span>
            <span role="columnheader">USE</span>
            <span role="columnheader">DATA SHEET</span>
            <span class="tds-live-spacer" role="columnheader" aria-hidden="true"></span>
          </div>
          ${productGrades.map(([grade, use], index) => `<div class="tds-live-table-row tds-live-table-body" role="row">
            <span class="tds-live-spacer" role="cell" aria-hidden="true"></span>
            <span role="cell">${index === 3 ? 'Homopolymer' : ''}</span>
            <span role="cell">${grade}</span>
            <span role="cell">${use}</span>
            <a role="cell" href="assets/documents/coa/${grade}-COA.pdf" target="_blank" rel="noopener" aria-label="Download the ${grade} certificate of analysis">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7 1h2v7.1l2.1-2.1 1.4 1.4L8 12 3.5 7.4 4.9 6 7 8.1V1Zm-4 10h2v2h6v-2h2v4H3v-4Z"></path></svg>
              <span>Download</span>
            </a>
            <span class="tds-live-spacer" role="cell" aria-hidden="true"></span>
          </div>`).join('')}
        </div>
      </div>
    </section>`
  },
  'material-safety-data-sheet': {
    kicker:'Polypropylene', title:'Material Safety Data Sheet', hero:'petrochemicals-new.jpg', fullPage:true,
    intro:'Environment, health, handling and safety information for Dangote polypropylene.',
    html:`<section class="tds-live-hero msds-live-hero" aria-labelledby="msds-live-title">
      <div class="tds-live-hero-slides" aria-hidden="true">
        <div class="tds-live-hero-slide tds-live-hero-slide--one"></div>
        <div class="tds-live-hero-slide tds-live-hero-slide--two"></div>
      </div>
      <div class="tds-live-hero-panel msds-live-hero-panel">
        <h1 id="msds-live-title">Polypropylene Material Safety Data Sheet</h1>
      </div>
    </section>
    <section class="tds-live-overview" aria-labelledby="msds-live-overview-title">
      <div class="tds-live-overview-media">
        <img src="assets/dangote-petrochemicals.jpg" width="1227" height="759" alt="Dangote Petrochemicals polypropylene plant">
      </div>
      <div class="tds-live-overview-copy">
        <h2 id="msds-live-overview-title">Material Safety Data Sheet</h2>
        <p>Dangote’s $2 billion Petrochemical Plant located in Ibeju-Lekki, Lagos State, is designed to produce 77 different high-performance grades of Polypropylene (PP) in the country.</p>
        <p>With a turnover of $1.2 billion, the 900,000 metric tonnes per annum capacity Dangote Petrochemical plant, situated alongside the Dangote Petroleum Refinery, has been strategically positioned to cater to the demands of the growing plastic processing downstream industries; not only in Africa but also in other parts of the world.</p>
      </div>
    </section>
    <section class="msds-live-documents" aria-labelledby="msds-live-documents-title">
      <div class="msds-live-documents-frame">
        <h2 id="msds-live-documents-title">Material Safety Data Sheet</h2>
        <div class="msds-live-documents-grid">
          ${msdsDocuments.map(([title,file])=>`<a class="msds-live-document" href="assets/documents/msds/${file}" target="_blank" rel="noopener" aria-label="Download ${title}">
            <span>${title}</span>
            <i class="msds-live-download" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M11 3h2v9.17l3.59-3.58L18 10l-6 6-6-6 1.41-1.41L11 12.17V3Zm-6 13h2v3h10v-3h2v5H5v-5Z"></path></svg></i>
          </a>`).join('')}
        </div>
      </div>
      <div class="msds-live-other" aria-labelledby="msds-live-other-title">
        <h2 id="msds-live-other-title">OTHER INFORMATION</h2>
        <p>The information provided in this Material Safety Data Sheet has been based upon the current level of information available, for the purpose of specifying the requirements regarding environment, health and safety in conjunction with the product. They are not to be interpreted as a warranty for specific product characteristics. DPRP takes no responsibility for inappropriate use, processing and handling by purchasers and users of the product. The data provided here is applicable only to the Product sold by DPRP and not to products sold by others. It relates only to the Product and does not relate to its use in combination with any other product or material or in any process. Local laws and regulations and conditions of use and suitability of the product for particular uses are beyond the control of DPRP; all risks of use, storage, handling, transportation and disposal of the Product are therefore assumed by the user and DPRP expressly disclaims all warranties of every kind and nature, including warranties of merchantability and fitness for a particular purpose in respect to the use or suitability of the Product. DPRP shall not be responsible for any damage or injury resulting from abnormal use of the Product, from any failure to adhere to recommendations, or from any hazards inherent in the nature of the Product. Appropriate warnings and safe handling procedures should be provided to all handlers</p>
      </div>
    </section>`
  },
  'sustainability': {
    kicker:'Sustainability', title:'Building a more viable continent', hero:'local-content.jpg', fullPage:true,
    intro:'We create ventures that serve stakeholders, communities and the people concerned.',
    html:`<section class="sus-live-hero" aria-labelledby="sus-live-hero-title">
      <div class="sus-live-hero-overlay"></div>
      <div class="sus-live-hero-copy">
        <p class="sus-live-kicker">Sustainability</p>
        <h1 id="sus-live-hero-title">Building a more viable continent</h1>
        <p>Dangote Group is all about creating ventures that serves the interest of stakeholders, communities and the people concerned. We believe in establishing impactful businesses that are socially responsible to cater for people’s needs.</p>
      </div>
    </section>
    <section class="sus-live-grow" aria-labelledby="sus-live-grow-title">
      <h2 id="sus-live-grow-title">Let's Grow Together</h2>
      <div class="sus-live-grow-columns">
        <div>
          <p>People are the major reason why businesses and activities happen. As an essential entity of life, it’s important that as businesses grow, the people should also experience growth.</p>
          <p>This is why the Dangote Foundation has been created to add value to people’s lives in numerous and impactful ways. We organize a series of activities that are aimed at touching the lives of people in Africa and shaping them to achieve remarkable feats in life.</p>
          <p>The Dangote Foundation is committed to adding value to people’s lives by facilitating health, education, and empowerment initiatives across the continent.</p>
        </div>
        <div>
          <p>We are doing this by funding and facilitating several causes within Nigeria and Africa in a bid to improve the lives of less privileged people.</p>
          <p>From children to mothers and also the less privileged, combating Severe Acute Malnutrition (SAM) in children, is at the core of our programming. We strive to improve the outcome of children’s lives using our investments in health, education, and economic empowerment to help lift people out of poverty and position them for greatness.</p>
        </div>
      </div>
    </section>
    <section class="sus-live-way" aria-labelledby="sus-live-way-title">
      <div class="sus-live-way-copy">
        <h2 id="sus-live-way-title">The Dangote Way</h2>
        <p>The 7 Pillars of Sustainability are at the core of The Dangote Way. This reflects our personal commitment to building a socially responsible and impactful business that serves all stakeholders.</p>
      </div>
      <div class="sus-live-pillars" id="sustainability-pillars">
        <div class="sus-live-pillar-column">${[0,1].map(sustainabilityPillarMarkup).join('')}</div>
        <div class="sus-live-pillar-column">${[2,3,4].map(sustainabilityPillarMarkup).join('')}</div>
        <div class="sus-live-pillar-column">${[5,6].map(sustainabilityPillarMarkup).join('')}</div>
      </div>
      <a class="sus-live-read-more" href="#sustainability-pillars" data-sustainability-read-more aria-expanded="false">
        <span>Read More</span><i aria-hidden="true">⟶</i>
      </a>
    </section>`
  },
  'investor-relations': {
    kicker:'Investor Relations', title:'Investing in Africa’s energy transformation', hero:'investor-relations.png',
    intro:'A compelling investment opportunity backed by scale, efficiency and long-term growth potential.',
    html:`<section class="page-section"><div class="page-container feature-split"><img src="${officialAsset('investor-relations.png')}" alt="Dangote Refinery Investor Relations"><div><p class="section-label">Investor Relations</p><h2>Sustainable value. Long-term returns.</h2><p>With its world-class capacity, integrated operations, and access to growing African markets, Dangote Petroleum Refinery is built to generate sustainable value and attractive long-term returns for investors.</p></div></div></section>`
  },
  'board-of-directors': {
    kicker:'Leadership', title:'Board of Directors', hero:'boardroom-scaled.jpg', fullPage:true,
    intro:'Guided by a highly experienced Board of Directors, Dangote Petroleum Refinery is committed to excellence, accountability, and delivering value to all stakeholders.',
    html:`<section class="board-live-hero" aria-labelledby="board-live-title">
      <div class="board-live-hero-inner">
        <div class="board-live-hero-spacer" aria-hidden="true"></div>
        <div class="board-live-hero-copy">
          <h1 id="board-live-title">Board of Directors</h1>
          <p>Guided by a highly experienced Board of Directors, Dangote Petroleum Refinery is committed to excellence, accountability, and delivering value to all stakeholders.</p>
        </div>
        <div class="board-live-hero-spacer" aria-hidden="true"></div>
      </div>
    </section>
    <section class="board-live-content" aria-label="Dangote Petroleum Refinery Board members">
      <div class="board-live-container">
        <article class="board-live-feature">
          <a class="board-live-feature-portrait" href="${directorHref(directors[0])}" aria-label="Read more about ${directors[0].name}">
            <img src="assets/${directors[0].image}" width="1200" height="1200" alt="${directors[0].name}">
          </a>
          <div class="board-live-feature-copy">
            <h3><a href="${directorHref(directors[0])}">${directors[0].name}</a></h3>
            <p class="board-live-role">${directors[0].role}</p>
            <span class="board-live-red-line" aria-hidden="true"></span>
            <div class="board-live-bio">
              <p>Mr. Aliko Dangote is the founder and president/chief executive of the Dangote Group, the largest conglomerate in West Africa. He began his business career in 1978, trading in rice, sugar and cement, before he ventured into full-scale manufacturing.</p>
              <p>He was named Co-chair of the US-Africa Business Center, in September 2016, by the US Chamber of Commerce.</p>
            </div>
            <a class="board-live-button" href="${directorHref(directors[0])}">Read More...</a>
          </div>
        </article>
        <div class="board-live-section-rule board-live-section-rule-blue" aria-hidden="true"></div>
        ${directorPairs.map(pair => `<section class="board-live-row">${pair.map(directorCardMarkup).join('')}</section>`).join('<div class="board-live-section-rule" aria-hidden="true"></div>')}
      </div>
    </section>`
  },
  'news-events': {
    kicker:'News Room', title:'News & Events', hero:'home3.jpg', fullPage:true,
    intro:'Stay up to date with the latest news from Dangote Refinery.',
    html:`<section class="newsroom-live" aria-labelledby="newsroom-live-title">
      <div class="newsroom-live-search-wrap">
        <h1 id="newsroom-live-title">NEWS ROOM</h1>
        <form class="newsroom-live-search" data-news-form role="search">
          <label class="screen-reader-only" for="newsroom-search">Search news and events</label>
          <input id="newsroom-search" type="search" data-news-search placeholder="Type something here" autocomplete="off">
          <button class="newsroom-live-clear" type="reset" data-news-clear aria-label="Clear search" hidden>&times;</button>
          <button class="newsroom-live-submit" type="submit" aria-label="Search">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.75" cy="10.75" r="6.25"></circle><path d="m15.5 15.5 5 5"></path></svg>
          </button>
        </form>
      </div>
      <div class="newsroom-live-listing">
        <div class="newsroom-live-grid" data-news-grid>${newsroomItems.map(newsCardMarkup).join('')}</div>
        <p class="newsroom-live-empty" data-news-empty hidden>No news or events match your search.</p>
        <nav class="newsroom-live-pagination" data-news-pagination aria-label="News pagination"></nav>
        <p class="screen-reader-only" data-news-status aria-live="polite">Showing page 1 of ${Math.ceil(newsroomItems.length / 6)}.</p>
      </div>
    </section>`
  },
  'contact-us': {
    kicker:'Contact Us', title:'Contact Us', hero:'home2.jpg', fullPage:true,
    intro:'Working with Dangote is more than just a career; it’s meaningful work that improves the lives of millions of people.',
    html:`<section class="contact-live-page" aria-labelledby="contact-live-title">
      <div class="contact-live-shell">
        <div class="contact-live-intro">
          <h1 id="contact-live-title">Contact Us</h1>
          <p>Working with the Dangote is more than just a career; it’s meaningful work that improves the lives of millions of people.</p>
        </div>
        <div class="contact-live-form-card">
          <h2>How can we help you?</h2>
          <form class="contact-live-form contact-form" data-subject="Dangote Refinery website enquiry">
            <label>Your Name<input type="text" name="name" autocomplete="name" required></label>
            <label>Email<input type="email" name="email" autocomplete="email" required></label>
            <label>How Can We Help You?
              <span class="contact-live-select">
                <select name="topic">
                  <option value="Product and Supply Enquiry">Product and Supply Enquiry</option>
                  <option value="Commercial Partnership">Commercial Partnership</option>
                  <option value="Safety, Quality and Compliance">Safety, Quality and Compliance</option>
                </select>
              </span>
            </label>
            <label class="contact-live-message">Your Message<textarea name="message" rows="3"></textarea></label>
            <div class="contact-live-submit-row">
              <button type="submit"><span>Send</span><span aria-hidden="true">⟶</span></button>
              <p class="form-status" role="status" aria-live="polite"></p>
            </div>
          </form>
        </div>
      </div>
    </section>
    <section class="contact-live-details" aria-label="Dangote Refinery contact information">
      <div class="contact-live-details-grid">
        <article class="contact-live-detail contact-live-inquiries">
          <h2>General Inquiries</h2>
          <p>Call: <a href="tel:+447446330912">+447446330912</a></p>
          <p>Email: <a href="mailto:info@dangotes.org">info@dangotes.org</a></p>
        </article>
        <article class="contact-live-detail contact-live-address">
          <h2>Plant Address:</h2>
          <p>Dangote Industries Free Zone Development Company (DIFZDC)</p>
          <p>Lekki Coastal Road,</p>
          <p>Ibeju-Lekki, Lagos</p>
        </article>
        <div class="contact-live-map" role="img" aria-label="Dangote Refinery plant location map"><span>Dangote Refinery Plant<br><small>Lekki Coastal Road, Ibeju-Lekki, Lagos</small></span></div>
      </div>
    </section>`
  },
  'privacy-policy': {
    kicker:'Legal', title:'Privacy Policy', hero:'home_1.jpg', intro:'How Dangote Group protects and manages personal information.',
    html:`<section class="page-section"><div class="page-container legal-content"><h2>Overview</h2><p>Dangote Group is committed to protecting the privacy and confidentiality of Personal Information about its employees, customers, business partners and other identifiable individuals.</p><h2>Purpose</h2><p>The Group respects the privacy of its employees and third parties and recognizes the need for appropriate protection and management of Personal Information.</p><h2>Policy</h2><p>The Group is guided by the principles of notice, choice, accountability for onward transfer, security, data integrity and purpose limitation, access, recourse, enforcement and liability.</p><h2>Security</h2><p>The Group takes reasonable and appropriate measures to protect Personal Information from loss, misuse and unauthorized access, disclosure, alteration, and destruction.</p><h2>Cookies</h2><p>The Group’s website uses session cookies. These cookies expire at the end of the user session when the browser is closed.</p></div></section>`
  },
  'terms-of-use': {
    kicker:'Legal', title:'Terms of Use', hero:'home_1.jpg', intro:'Terms governing access to and use of this website.',
    html:`<section class="page-section"><div class="page-container legal-content"><h2>Website Use</h2><p>This website and its content are provided for general information. By accessing the website, you agree to use it lawfully and responsibly.</p><h2>Intellectual Property</h2><p>The Dangote name, trademarks, logos, photographs, written material and other website content are owned by or licensed to Dangote Petroleum Refinery and may not be reproduced without permission.</p><h2>External Links</h2><p>Links to external websites are provided for convenience. Dangote Petroleum Refinery is not responsible for the availability or content of third-party websites.</p></div></section>`
  }
};

function contactForm(subject) {
  return `<section class="page-section"><div class="page-container form-layout"><div><p class="section-label">How can we help you?</p><h2>Send us a message.</h2><p>Complete the form and our team will respond to your enquiry.</p></div><form class="contact-form" data-subject="${subject}"><label>Your Name<input name="name" required></label><label>Email<input type="email" name="email" required></label><label>How Can We Help You?<select name="topic"><option>General enquiry</option><option>Product enquiry</option><option>Investor relations</option><option>Media request</option></select></label><label class="full">Your Message<textarea name="message" rows="5" required></textarea></label><button type="submit">Send <span>→</span></button><p class="form-status" role="status"></p></form></div></section>`;
}

directors.forEach(d => {
  pages[d.slug] = {
    kicker:'Board of Directors', title:d.name, hero:d.image, intro:d.role,
    html:`<section class="page-section"><div class="page-container profile-layout"><img src="assets/${d.image}" alt="${d.name}"><div><p class="section-label">${d.role}</p><h2>${d.name}</h2><p class="large-copy dark">${d.bio}</p><a class="text-link" href="?page=board-of-directors">← Back to Board of Directors</a></div></div></section>`
  };
});

newsItems.forEach(({date,type,title,image,source}) => {
  pages[newsSlug(title)] = {
    kicker:type, title, hero:image || 'home3.jpg', intro:`Published ${date}`,
    html:`<article class="page-section"><div class="page-container news-article"><p class="section-label">${type} · ${date}</p>${image ? `<img src="assets/${image}" alt="${title}">` : ''}<div class="prose">${(newsDetails[title] || []).map(paragraph=>`<p>${paragraph}</p>`).join('')}</div><a class="text-link" href="?page=news-events">← Back to News & Events</a></div></article>`
  };
});

window.SITE_PAGES = pages;
window.SITE_DIRECTORS = directors;
