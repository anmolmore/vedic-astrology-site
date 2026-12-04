// Logic and references: every rule the app applies, grouped by category,
// with the source it rests on. Rendered on the Research tab.
//
// Primary text: Brihat Parasara Hora Sastra, tr. Girish Chand Sharma
// (Sagar Publications, 2006, two volumes). Chapter numbers differ between
// translations, so a BPHS chapter is given only where this project has
// checked it against that edition's own table of contents; everything else
// is marked "verify" until checked against the book.
//
// type:   bphs | classical | modern | software | popular | app
// status: checked  — chapter checked against the Sharma table of contents
//         verify   — source named, chapter or verse still to be checked
//         na       — not a classical rule (popular practice, software, this app)
(function (root) {
  'use strict';

  var TYPES = {
    bphs: 'BPHS (Sharma)', classical: 'Other classical text', modern: 'Modern author',
    software: 'Software reference', popular: 'Popular practice', app: 'App convention'
  };
  var STATUS = { checked: 'Chapter checked', verify: 'To verify', na: 'Not classical' };

  function R(rule, where, type, ref, status, note) {
    return { rule: rule, where: where, type: type, ref: ref, status: status, note: note || '' };
  }

  var CATEGORIES = [
    { name: 'Chart calculation', rules: [
      R('Sidereal positions with the Lahiri (Chitrapaksha) ayanamsa', 'calc-core.js', 'modern',
        'Lahiri ayanamsa, Indian Calendar Reform Committee (1955)', 'na', 'Positions from the astronomy-engine library.'),
      R('Whole-sign houses: the ascendant sign is H1', 'calc-core.js', 'popular',
        'South Indian rashi-chart practice', 'na'),
      R('Rahu and Ketu: mean node by default, true node optional', 'calc-core.js', 'app', 'App setting', 'na'),
      R('Nakshatras of 13°20′ and padas of 3°20′', 'calc-core.js', 'bphs', 'BPHS — nakshatra division', 'verify'),
      R('Divisional charts (D1–D60) and their sign rules', 'calc-core.js', 'bphs', 'BPHS — Shodasavarga (divisional charts)', 'verify'),
      R('Combustion orbs: Moon 12°, Mars 17°, Mercury 14° (12° retrograde), Jupiter 11°, Venus 10° (8° retrograde), Saturn 15°',
        'calc-core.js', 'classical', 'Surya Siddhanta — combustion orbs', 'verify'),
      R('Baladi avastha (infant, youth, adult, old, dead) by degree', 'calc-core.js', 'bphs', 'BPHS — Avasthas of the planets', 'verify'),
      R('Vargottama: the same sign in D1 and D9', 'calc-core.js', 'popular', 'Common definition', 'na')
    ] },

    { name: 'Dignity and relationships', rules: [
      R('Exaltation and debilitation signs and degrees', 'shadbala.js', 'bphs', 'BPHS — exaltation, debilitation and moolatrikona', 'verify'),
      R('Moolatrikona signs and degree ranges', 'shadbala.js', 'bphs', 'BPHS — exaltation, debilitation and moolatrikona', 'verify'),
      R('Own signs (sign lordship)', 'calc-core.js', 'bphs', 'BPHS — nature of the signs and their lords', 'verify'),
      R('Natural (naisargika) relationships between planets', 'calc-core.js', 'bphs', 'BPHS — natural relationships', 'verify'),
      R('Temporary relationships and the five-fold compound (panchadha) relationship', 'calc-core.js', 'bphs',
        'BPHS — temporal and compound relationships', 'verify'),
      R('Natural benefics and malefics; the waxing Moon benefic, Mercury by association', 'interpret.js', 'bphs',
        'BPHS — nature of the planets', 'verify', 'Code comments cite "Ch. 3 v.11" from another translation.'),
      R('Rahu behaves like Saturn, Ketu like Mars (Shanivat Rahu, Kujavat Ketu)', 'calc-core.js, interpret.js', 'classical',
        'Classical commentary dictum, not a BPHS verse', 'verify'),
      R('Rahu exalted in Taurus, Ketu in Scorpio; moolatrikona Gemini and Sagittarius', 'shadbala.js', 'popular',
        'Commonly cited nodal dignities (sources differ)', 'na'),
      R('Rahu co-rules Aquarius and Virgo, Ketu Scorpio and Pisces', 'calc-core.js', 'app',
        'App convention for node lordship', 'na'),
      R('Dignity flags on the charts (Ex, Deb, MT, Lord)', 'app.js', 'bphs', 'BPHS dignities, as above', 'verify')
    ] },

    { name: 'Strength: Shadbala, Bhava Bala, Ishta/Kashta', rules: [
      R('Shadbala: Sthana, Dig, Kala, Chesta, Naisargika and Drik Bala', 'shadbala.js', 'bphs',
        'BPHS Ch. 29 — Evaluation of Strengths', 'checked'),
      R('Order of the Kala Bala parts and their arithmetic', 'shadbala.js', 'modern',
        'B.V. Raman, Graha and Bhava Balas', 'na'),
      R('Minimum required Shadbala per planet (in Rupas)', 'shadbala.js', 'bphs', 'BPHS Ch. 29 — Evaluation of Strengths', 'checked'),
      R('Chesta Bala values fitted to a reference program', 'shadbala.js', 'software',
        'Parashara’s Light 9.0, fitted over fifteen dates', 'na', 'An empirical fit, not a derived rule.'),
      R('Yuddha Bala (planetary war) conventions', 'shadbala.js', 'app', 'Assumed conventions, unconfirmed', 'na'),
      R('Ishta and Kashta Bala exist and pair as auspicious against distress strength', 'shadbala.js', 'bphs',
        'BPHS Ch. 30 — Ishta and Kashta Balas', 'checked'),
      R('Ishta = (Uchcha + Chesta) ÷ 2, Kashta = 60 − Ishta', 'shadbala.js', 'software',
        'Parashara’s Light (reproduces its values)', 'na', 'The textbook form is the geometric mean.'),
      R('Bhava Bala: Bhavadhipati, Dig and Drishti Bala', 'shadbala.js', 'bphs', 'BPHS — Bhava Bala', 'verify'),
      R('Bhava Bala occupation and day-night factors', 'shadbala.js', 'modern', 'B.V. Raman, Graha and Bhava Balas', 'na'),
      R('House benchmark: the lord’s required Shadbala plus 30 Virupas', 'interpret.js', 'app', 'App convention', 'na')
    ] },

    { name: 'Layer 1 — functional nature', rules: [
      R('Functional nature by lordship from the ascendant', 'interpret.js', 'classical',
        'Laghu Parashari (Jataka Chandrika)', 'verify'),
      R('Lord of a kendra and a trikona is a yogakaraka', 'interpret.js', 'bphs', 'BPHS Ch. 36 — Yoga Karakas', 'checked'),
      R('The lagna lord is always benefic', 'interpret.js', 'classical', 'Laghu Parashari', 'verify'),
      R('Trikona lords benefic; lords of 3, 6, 8 and 11 malefic', 'interpret.js', 'classical', 'Laghu Parashari', 'verify'),
      R('Kendradhipati dosha shown as “weakened benefic” (still coloured and treated as malefic)', 'interpret.js', 'app', 'App labelling of the Laghu Parashari rule', 'na'),
      R('Kendradhipati dosha: natural benefics owning kendras lose their benefic quality', 'interpret.js', 'classical',
        'Laghu Parashari', 'verify'),
      R('Lords of H2 and H12 are neutral, by association', 'interpret.js', 'classical', 'Laghu Parashari', 'verify'),
      R('Sun and Moon exempt from the H8-lord blemish', 'interpret.js', 'popular', 'Common reading of Laghu Parashari', 'verify'),
      R('A planet owning two signs follows its moolatrikona sign’s house', 'interpret.js', 'popular',
        'Common commentary practice', 'na'),
      R('Mild tag: a malefic through H3 and/or H11 only, with no dusthana', 'interpret.js', 'app', 'App convention', 'na'),
      R('Natural nature shown first: Moon by phase, Mercury by conjunction with a malefic (display only)', 'interpret.js', 'classical', 'BPHS Ch. 3 — natural benefics and malefics', 'verify'),
      R('Maraka: lords of H2 and H7', 'interpret.js', 'bphs', 'BPHS Ch. 46 — Maraka (Killer) Planets', 'checked'),
      R('Badhaka: H11 lord (movable), H9 (fixed), H7 (dual ascendant)', 'interpret.js', 'classical',
        'Prasna Marga — badhaka', 'verify'),
      R('Rahu and Ketu take their dispositor’s nature; a mixed one tips malefic in a dusthana', 'interpret.js', 'app',
        'App convention', 'na')
    ] },

    { name: 'Layer 2 — strength and tone', rules: [
      R('Strength: Shadbala against the classical minimum', 'interpret.js', 'bphs', 'BPHS Ch. 29 — Evaluation of Strengths', 'checked'),
      R('Tone = dignity vote + Ishta/Kashta vote', 'interpret.js', 'app', 'App convention', 'na'),
      R('Dignity votes: exalted, own, moolatrikona, best friend +1; friend +½; neutral 0; enemy −½; worst enemy, debilitated −1',
        'interpret.js', 'app', 'App scale over the BPHS dignity order', 'na'),
      R('Ishta/Kashta leans when one leads by 10 Virupas or more', 'interpret.js', 'app', 'App threshold', 'na'),
      R('Neecha Bhanga (cancelled debilitation)', 'interpret.js', 'classical', 'Phaladeepika — Neecha Bhanga', 'verify'),
      R('Natural malefics in Upachaya houses (3, 6, 10, 11) give favourable results', 'interpret.js', 'popular',
        'Common teaching', 'na'),
      R('Saturn in H8 supports longevity; Ketu in H12 supports liberation', 'interpret.js', 'popular',
        'Karaka-based teaching', 'na'),
      R('Rahu and Ketu: conditions under which their results turn favourable', 'interpret.js', 'bphs',
        'BPHS — effects of Rahu and Ketu dashas', 'verify', 'Code comments cite chapters from another translation.'),
      R('One-line reading from functional nature × tone', 'interpret.js', 'app', 'App wording table', 'na')
    ] },

    { name: 'Layer 3 — association', rules: [
      R('Graha drishti: all planets aspect the 7th; Mars 4, 8; Jupiter 5, 9; Saturn 3, 10', 'app.js', 'bphs',
        'BPHS — planetary aspects', 'verify'),
      R('Rahu and Ketu aspect the 7th only', 'app.js', 'app', 'App convention (sources differ)', 'na'),
      R('A natural benefic’s aspect protects, a natural malefic’s restricts', 'interpret.js', 'popular', 'Common teaching', 'na'),
      R('Houses read through their lord’s placement', 'interpret.js', 'bphs', 'BPHS Ch. 27 — Effects of the Bhava Lords', 'checked'),
      R('Kartari: a house hemmed in by benefics or malefics', 'interpret.js', 'popular', 'Common teaching', 'na'),
      R('Bhavat Bhavam: the Nth house counted from house N (2N−1), read for relatives and as support for the house',
        'interpret.js', 'classical', 'Classical bhavat bhavam principle (e.g. 5th from 5th for grandchildren, 9th from 9th for the grandfather)', 'verify',
        'The relative-derivations are widely taught; the verdict (lord’s dignity, lord’s house, occupants, Bhava Bala rank) and the non-relative meanings are this app’s own extension. Not scored.'),
      R('Argala: planets in the 2nd, 4th, 11th (and 5th, secondary) support a planet; the 12th, 10th, 3rd (and 9th) obstruct, blocking it when as many or more', 'interpret.js', 'bphs', 'BPHS — Argala Adhyaya', 'verify',
        'Counted by sign with the nodes included; sources differ on whether the nodes count and on the exceptions to blocking. Listed, not scored.'),
      R('Nakshatra lord read by its own functional nature for this lagna', 'interpret.js', 'popular', 'Common teaching', 'na',
        'A benefic planet in a malefic nakshatra lord’s star carries that tension; listed, not scored.'),
      R('Avasthas (Baladi, Jagradadi, Deeptadi, Shayanadi) shown on the planet card as readiness to act', 'interpret.js', 'bphs', 'BPHS — Avasthas', 'verify',
        'Listed, not scored. Baladi on the nodes is a modern extension.'),
      R('Education by house: lower from H4 (and H2), higher from H5 and H9, completion from H11', 'interpret.js', 'popular', 'Common teaching', 'verify'),
      R('Administration and daily tasks: H10 and Sun (administration), H6 and Saturn (daily work and routine)', 'interpret.js', 'popular', 'Common teaching', 'verify'),
      R('Metals by planet (Sun gold/copper, Moon silver, Mars iron/copper, Mercury brass, Jupiter gold, Venus silver/platinum, Saturn iron/lead)', 'interpret.js', 'popular', 'Common teaching; sources differ on several pairs', 'verify',
        'Sources disagree on several pairs (Sun copper or gold, Mars copper or iron, Jupiter gold or tin, the node metals). Shown as convention, not scored.'),
      R('Natural significators (karakas) of each house', 'interpret.js', 'bphs', 'BPHS — karakas of the houses', 'verify'),
      R('Dispositor chains followed to self-rule or a loop', 'interpret.js', 'app', 'App extension of BPHS Ch. 27', 'na')
    ] },

    { name: 'Layer 4 — dasha', rules: [
      R('Vimshottari: 120 years, nine lords, starting from the Moon’s nakshatra lord', 'calc-core.js', 'bphs',
        'BPHS — Vimshottari Dasha', 'verify'),
      R('Antardasha and Pratyantardasha in proportion to their years', 'calc-core.js', 'bphs', 'BPHS — Antardashas', 'verify'),
      R('A year of 365.25 days', 'calc-core.js', 'app', 'App convention (sources use 360, 365.25 or 365.2422)', 'na'),
      R('Yogas deliver in the dasha of the planets forming them', 'interpret.js', 'bphs',
        'BPHS Ch. 43 — Combinations for Wealth; Ch. 44 — Combinations for Penury', 'checked'),
      R('MD–AD placement: 6/8 and 2/12 strain, 1/7 push-pull, 3/11 and kendras support, trikonas harmonise', 'interpret.js', 'popular',
        'Common teaching', 'na'),
      R('Houses a period lord activates: those it occupies and rules (nodes through their dispositor)', 'interpret.js', 'popular',
        'Common teaching', 'na'),
      R('The person’s age beside each period', 'app.js', 'app', 'Arithmetic from the birth date', 'na')
    ] },

    { name: 'Layer 5 — transit', rules: [
      R('Saturn and Jupiter aspects in transit as in the natal chart', 'app.js', 'bphs', 'BPHS — planetary aspects', 'verify'),
      R('Double transit: Saturn and Jupiter both on a house trigger its promise', 'app.js', 'modern',
        'K.N. Rao (popularised)', 'na'),
      R('Favourable transits from the Moon: Saturn 3, 6, 11; Jupiter 2, 5, 7, 9, 11', 'app.js', 'classical',
        'Phaladeepika — Gochara (transits)', 'verify'),
      R('Trigger windows scanned in 10-day steps across the AD and the next', 'app.js', 'app', 'App method', 'na')
    ] },

    { name: 'Yogas', rules: [
      R('Raja Yogas', 'interpret.js', 'bphs', 'BPHS Ch. 41 — Raja Yogas', 'checked'),
      R('Yogas for royal association', 'interpret.js', 'bphs', 'BPHS Ch. 42 — Yogas for Royal Association', 'checked'),
      R('Dhana (wealth) Yogas', 'interpret.js', 'bphs', 'BPHS Ch. 43 — Combinations for Wealth', 'checked'),
      R('Daridra (penury) Yogas', 'interpret.js', 'bphs', 'BPHS Ch. 44 — Combinations for Penury', 'checked'),
      R('Nabhasha Yogas', 'interpret.js', 'bphs', 'BPHS Ch. 37 — Nabhasha Yogas', 'checked'),
      R('Pancha Mahapurusha Yogas', 'interpret.js', 'bphs', 'BPHS — chapter not yet located in this edition', 'verify'),
      R('Viparita Raja Yoga (Harsha, Sarala, Vimala)', 'interpret.js', 'classical', 'Phaladeepika / Uttara Kalamrita', 'verify'),
      R('Parivartana classes: Maha, Khala, Dainya', 'interpret.js', 'classical', 'Phaladeepika — Parivartana', 'verify'),
      R('Gaja Kesari Yoga', 'interpret.js', 'popular', 'Common teaching (also in later classics)', 'verify'),
      R('Lakshmi Narayana Yoga (Mercury with Venus)', 'interpret.js', 'popular', 'Later tradition, not in BPHS', 'na'),
      R('Dispositor loops of three or more planets', 'interpret.js', 'app', 'App extension', 'na'),
      R('Yoga Bhanga caution when the forming planet is weak', 'interpret.js', 'app', 'App extension of BPHS Ch. 46’s trigger logic', 'na')
    ] },

    { name: 'Chart overlays', rules: [
      R('Gandanta: water-to-fire junctions, last and first 3°20′', 'app.js', 'bphs', 'BPHS — Gandanta births', 'verify'),
      R('Dispositor, aspect, exchange and karaka network arrows', 'app.js', 'app', 'App visualisation of the rules above', 'na'),
      R('Arrowhead colour = functional nature, fill = tone, width = Shadbala', 'app.js', 'app', 'App encoding', 'na'),
      R('Dasha and house activation overlay', 'app.js', 'app', 'App visualisation', 'na')
    ] },

    { name: 'Interpretive text', rules: [
      R('Body, Mind and Soul read from the ascendant, Moon and Sun', 'interpret.js', 'popular', 'Common teaching', 'na'),
      R('Sign archetypes and planet flavours', 'interpret.js', 'app', 'App synthesis', 'na'),
      R('House meanings (significations)', 'interpret.js', 'bphs', 'BPHS — effects of the houses', 'verify'),
      R('Tripod impact on Body, Mind and Soul', 'interpret.js', 'app', 'App method', 'na')
    ] },

    { name: 'Remedies', rules: [
      R('Gemstone per planet', 'remedies.js', 'popular', 'Ratna shastra tradition', 'na'),
      R('Remedial measures for afflicted planets', 'remedy-data.js', 'bphs', 'BPHS — remedies for planetary afflictions', 'verify'),
      R('Severity scoring and remedy paths', 'remedies.js', 'app', 'App method', 'na')
    ] }
  ];

  root.References = { TYPES: TYPES, STATUS: STATUS, CATEGORIES: CATEGORIES };
})(typeof window !== 'undefined' ? window : this);
