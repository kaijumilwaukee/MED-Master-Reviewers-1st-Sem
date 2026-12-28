// PHARM20 Finals M22 Diuretics
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m22", short: "M22 · Diuretics",
  meta: "Module 22 · Dr. Aileen Icban · September 29, 2026",
  look: "vivid",
  sections: [
  {id:"s1", title:"I. Orientation, Legend and Shorthand", blocks:[
    {t:"prose", text:"This module is **Module 22, Diuretics**, discussed by **Dr. Aileen Icban** on **September 29, 2026**. It is built in two halves. The first half walks the nephron segment by segment, naming the transporter of each segment and what it moves. The second half takes each diuretic class in turn, and every class is understood by asking one question: which transporter does it block, and in which segment? Everything else, the urine picture, the blood picture and the toxicities, falls out of that answer."},
    {t:"key", label:"The trans's own icon legend", items:[
      "The brain icon marks a **Must Know** point, written here as {MK}.",
      "The notepad icon marks material from the **Old Transes**, written here as {OT}.",
      "The book icon marks a point from a **Book**, written here as {BK}.",
      "The star icon marks a **Highlighted** point, written here as {HL}."
    ]},
    {t:"table", title:"Shorthand and abbreviations used in this trans", head:["Written as","Meaning"], rows:[
      ["PCT","Proximal convoluted tubule"],
      ["LoH, TAL","Loop of Henle and thick ascending limb"],
      ["DCT","Distal convoluted tubule"],
      ["CT, CD","Collecting tubule and collecting duct"],
      ["GFR","Glomerular filtration rate"],
      ["NHE3","Sodium hydrogen exchanger 3, the main PCT cotransporter"],
      ["NKCC2","The sodium, potassium and two chloride cotransporter of the thick ascending limb"],
      ["ROMK","Renal outer medullary potassium channel"],
      ["NCC","The sodium chloride cotransporter of the distal convoluted tubule"],
      ["ENaC","Epithelial sodium channel of the principal cell"],
      ["SGLT2","Sodium glucose cotransporter 2 of the proximal tubule"],
      ["CA","Carbonic anhydrase"],
      ["ADH","Antidiuretic hormone, also called vasopressin"],
      ["AQP2, AQP3, AQP4","Aquaporin water channels 2, 3 and 4"],
      ["DI","Diabetes insipidus"],
      ["SIADH","Syndrome of inappropriate antidiuretic hormone secretion"],
      ["ANP, BNP, CNP","Atrial, brain and C-type natriuretic peptide"],
      ["RAAS","Renin angiotensin aldosterone system"],
      ["ACE, ARB","Angiotensin converting enzyme and angiotensin receptor blocker"],
      ["PTH","Parathyroid hormone"],
      ["PGE2, PGI2, PGD2, PGF2a, TXA2","The renal prostaglandins and thromboxane A2 named in the trans"],
      ["NSAID","Non-steroidal anti-inflammatory drug"],
      ["OAT, OATP1","Organic anion transporter, which thiazides compete with for urate"],
      ["TGF","Tubuloglomerular feedback"],
      ["ICF, ECF","Intracellular fluid and extracellular fluid"],
      ["IOP","Intraocular pressure"],
      ["CSF","Cerebrospinal fluid"],
      ["LFT","Liver function test"],
      ["Conn syndrome","Primary hyperaldosteronism"],
      ["HPN, HTN","Hypertension"],
      ["CHF, HF","Congestive heart failure and heart failure"],
      ["DOC","Drug of choice"],
      ["DM","Diabetes mellitus"],
      ["CYP11b2, CYP11b1","Aldosterone synthase and the enzyme required for cortisol synthesis"],
      ["CYP3A4","The hepatic enzyme whose inhibitors raise eplerenone levels"],
      ["eGFR under 30 to 40","Estimated glomerular filtration rate in mL per minute, below which thiazides lose effect"],
      ["q, OD, IV","Every, once daily and intravenous"],
      ["Pababa equals palabas yung tubig, pataas equals wala ng tubig","Filipino aside: going down the water goes out, going up there is no more water, the lecturer's swimming analogy for the loop of Henle"],
      ["Mas matagal maco-control ang blood pressure","Filipino aside meaning the blood pressure is controlled for longer, said of thiazides against loop diuretics"],
      ["Dehyrated, Apxarenone, hydrochlorothiazole, Trimethoprim","Typographical slips in the trans for dehydrated, apararenone, hydrochlorothiazide and the spelling of trimethoprim"],
      ["HCO2","The trans writes HCO2 in several places where bicarbonate, HCO3, is meant"]
    ]},
    {t:"table", title:"Ion and formula notation used in the trans's tables", head:["Written as","Read as"], rows:[
      ["Na+","Sodium ion"],
      ["K+","Potassium ion"],
      ["Ca2+, Ca++","Calcium ion"],
      ["Mg2+, Mg++","Magnesium ion"],
      ["Cl-","Chloride ion"],
      ["H+","Hydrogen ion"],
      ["HCO3-, written HCO2 in places","Bicarbonate ion"],
      ["PO4","Phosphate"],
      ["CO2","Carbon dioxide"],
      ["H2O, written H20 in places","Water"],
      ["H2CO3","Carbonic acid"],
      ["NaHCO3","Sodium bicarbonate"],
      ["NaCl","Sodium chloride"],
      ["NaK2Cl, Na-K-2Cl","The sodium, potassium and two chloride cotransporter, NKCC2"],
      ["Na-H","The sodium hydrogen exchanger, NHE3"],
      ["Na+/Ca2+","The sodium calcium exchanger of the basolateral membrane"],
      ["Br-, Fl-, I-","Bromide, fluoride and iodide"],
      ["Glucose +3 or +4","The dipstick grading of glycosuria"],
      ["Under 30 mL per min","An eGFR below thirty millilitres per minute"],
      ["Ca2+k","A typographical slip in Table No. 3 for lowered urinary calcium"],
      ["TAL","The thick ascending limb, which mediates the most prominent response to loop diuretics"],
      ["Clinical indications, continued","The trans splits the potassium-sparing indications over two pages"]
    ]},
    {t:"note", tone:"violet", title:"Source note", text:"The reference list for this module reads only: notes from the discussion by Dr. Icban. Two slips are worth knowing before the tables are read. Table No. 8, the review table, prints Thiazides: inhibit NaCl in the PCT, where every other part of the trans correctly places the thiazide site in the distal convoluted tubule; the table is kept as printed and the correction is noted beside it. Table No. 8 also lists hypocalcemia under loop diuretics, which matches the loop mechanism, while Table No. 2 lists raised urinary calcium for the same drugs; both are the same fact seen from the two sides. Several bicarbonate values are written HCO2 for HCO3. All of the trans's tables, Tables 1 to 8, are set as text rather than as images, so they are typed out in full here; the 23 numbered figures are cropped, and their captions sit below each image."}
  ]},
  {id:"s2", title:"II. Renal Physiology: the Nephron", blocks:[
    {t:"figure", slot:"m22-f1", cap:"Figure No. 1 Tubule Transport Systems and Sites of Action for Diuretics"},
    {t:"key", label:"The orienting facts", items:[
      "The focus and effects of diuretics are on tubular secretion and reabsorption.",
      "The nephron is divided anatomically and physiologically: Bowman's capsule, then the glomerulus, then the PCT, then the loop of Henle, which is the descending loop, the thin ascending loop and the thick ascending loop, then the DCT, then the collecting tubule or duct.",
      "{OT} Afferent arteriole, then the glomerulus within Bowman's capsule, forming a filtrate, then the efferent arteriole.",
      "{OT} When there is constriction in the afferent arteriole, there is decreased glomerular filtration."
    ]},
    {t:"flow", style:"vertical", nodes:[
      {t:"Bowman's capsule and glomerulus", sub:"Filtration from the afferent arteriole forms the ultrafiltrate"},
      {t:"Proximal convoluted tubule", sub:"NHE3; most solute reabsorbed; isoosmolar fluid"},
      {t:"Loop of Henle", sub:"Descending limb permeable to water; thick ascending limb has NKCC2 and is the diluting segment"},
      {t:"Distal convoluted tubule", sub:"NCC; calcium reabsorbed under parathyroid hormone"},
      {t:"Collecting tubule and duct", sub:"ENaC in the principal cell; final sodium, potassium and hydrogen balance"}
    ]}
  ]},
  {id:"s3", title:"III. The Proximal Convoluted Tubule", blocks:[
    {t:"figure", slot:"m22-f2", cap:"Figure No. 2 Proximal Convoluted Tubule"},
    {t:"key", label:"The facts of the segment", items:[
      "Main cotransporter: the sodium hydrogen exchanger 3, NHE3.",
      "Bicarbonate and ammonium will be coming from the glomerular filtrate, by the route blood, then afferent and efferent arteriole, then ultrafiltrate, then PCT.",
      "In the ultrafiltrate a sodium hydrogen exchanger is present, and sodium will be reabsorbed.",
      "In the PCT, MOST of the solutes are reabsorbed.",
      "Water is also reabsorbed and has the same osmolality as the plasma, so the PCT is ISOOSMOLAR fluid.",
      "`65%` of sodium is reabsorbed, as well as bicarbonate and glucose, according to Doc.",
      "When there is a decrease in blood volume, more fluid will be reabsorbed in the PCT.",
      "`65%` of filtered sodium, potassium, calcium and magnesium.",
      "The PCT is divided into `3` segments: S1, S2 and S3. Most of the drugs are absorbed in the S2 segment, including uric acid.",
      "**`85%` of filtered sodium bicarbonate.**",
      "**`100%` of filtered glucose and amino acids.**"
    ]},
    {t:"flow", style:"vertical", nodes:[
      {t:"Sodium reabsorbed", sub:"Which stimulates the secretion of hydrogen"},
      {t:"Hydrogen meets bicarbonate", sub:"Hydrogen binds bicarbonate from the ultrafiltrate, giving carbonic acid"},
      {t:"Carbonic anhydrase acts", sub:"Carbonic acid is dehydrated, forming carbon dioxide and water"},
      {t:"Carbon dioxide reabsorbed", sub:"It goes back into the PCT cell by simple diffusion"},
      {t:"Reassembled in the cell", sub:"Carbon dioxide combines with water, forming carbonic acid again"},
      {t:"Dissociation", sub:"Into bicarbonate and hydrogen"},
      {t:"Net result", sub:"Bicarbonate is reabsorbed into the blood together with sodium"}
    ]},
    {t:"key", label:"Two consequences", items:[
      "Sodium is reabsorbed with the action of the sodium potassium ATPase pump.",
      "Block this cotransporter and sodium will not be reabsorbed: sodium and bicarbonate will be excreted in the urine.",
      "**Water follows solute, so reabsorption remains isosmotic.**"
    ]},
    {t:"note", tone:"teal", title:"Batch 2026 {OT}", text:"In the sodium hydrogen exchanger, after glomerular filtration, sodium would be reabsorbed. Present in the lumen is the exchanger in which sodium is reabsorbed in exchange for hydrogen. Hydrogen binds to bicarbonate from the ultrafiltrate, forming carbonic acid, which is dehydrated by carbonic anhydrase to form water and carbon dioxide. Carbon dioxide then diffuses into the PCT, possibly binding to water by the action of carbonic anhydrase to give carbonic acid again. It is hydrolyzed into hydrogen and bicarbonate. Bicarbonate is reabsorbed by the bicarbonate sodium exchanger, and bicarbonate reabsorption occurs in the PCT. Hydrogen is then available again in exchange for sodium."}
  ]},
  {id:"s4", title:"IV. The Loop of Henle", blocks:[
    {t:"figure", slot:"m22-f3", cap:"Figure No. 3 Loop of Henle"},
    {t:"prose", text:"The loop of Henle is divided into `3` segments: the descending limb, the thin ascending limb and the thick ascending limb."},
    {t:"table", title:"The three segments", head:["Segment","Water","What happens"], rows:[
      ["Descending limb","Water-permeable","Osmolarity of the ultrafiltrate rises: less water and more solute. Water exits and the tubular fluid concentrates. Reabsorption of water is by osmosis, because of the difference in salt content. This is the site of action of mannitol"],
      ["Thin ascending limb","Water-impermeable","Sodium chloride exits passively"],
      ["Thick ascending limb","Water-impermeable, the diluting segment","Water is not reabsorbed and is retained in the thick ascending loop"]
    ]},
    {t:"note", tone:"violet", title:"The lecturer's swimming analogy", text:"Doc related it to swimming: pababa equals palabas yung tubig, pataas equals wala ng tubig, meaning on the way down the water goes out, and on the way up there is no more water."},
    {t:"key", label:"Where water can cross", items:[
      "**PCT and descending limb: water is permeable.**",
      "The rest is impermeable to water, except for the collecting tubule, which only becomes permeable with ADH."
    ]},
    {t:"figure", slot:"m22-f4", cap:"Figure No. 4 Thick Ascending Limb"},
    {t:"key", label:"The thick ascending limb", items:[
      "Cotransporter: NKCC2, the sodium, potassium and two chloride carrier, so two different cations and two anions in total.",
      "Sodium will be reabsorbed with potassium and two chloride. Block this and sodium and chloride will be secreted.",
      "Because of the increase in positive potential, potassium will be secreted through the ROMK channel, raising the **positive potential in the lumen urine**, which drives **magnesium and calcium to be reabsorbed**.",
      "Block this and there is no positive potential, so magnesium and calcium will be secreted.",
      "`15` to `25%` of filtered sodium, potassium and chloride is actively reabsorbed."
    ]},
    {t:"table", title:"The three steps the trans numbers", head:["Step","Event","Consequence"], rows:[
      ["1","NKCC2 moves sodium, potassium and two chloride","Electroneutral uptake across the luminal membrane"],
      ["2","Potassium recycles into the lumen","Recycling creates a lumen-positive electrical potential"],
      ["3","Magnesium and calcium move paracellularly","The positive lumen drives the divalent cations toward blood"],
      ["Net","Salt leaves without water","Tubular fluid becomes dilute"]
    ]},
    {t:"note", tone:"teal", title:"Batch 2026 {OT}", text:"Descending limb: this is where osmotic diuretics produce their effects, since water is highly permeable. Osmotic diuretics are any solutes that, when they pass through the descending loop of Henle, will not be reabsorbed; they block the reabsorption of water, so more water is excreted in the urine. Ascending loop: the thin ascending loop does passive reabsorption of sodium and chloride, while the thick ascending loop, the diluting segment, does active reabsorption of sodium and chloride. From the ultrafiltrate, sodium, potassium and two chloride are reabsorbed by the NKCC exchanger, so there are two cations and two anions reabsorbed in the loop of Henle. When NKCC is reabsorbed there is an increase in the concentration of potassium; excess potassium accumulation gives diffusion of potassium by the ROMK channel, giving a positive potential, which stimulates the opening of the paracellular pathway where magnesium and calcium diffuse paracellularly."},
    {t:"key", label:"If NKCC2 is blocked", items:[
      "**No potassium would create a positive potential.**",
      "No magnesium and calcium would be reabsorbed; instead they will be secreted.",
      "Sodium that is reabsorbed would be reabsorbed into the blood by the sodium potassium ATPase in the basolateral membrane.",
      "In the loop of Henle there is active reabsorption of `15` to `25%` of filtered sodium, potassium and two chloride.",
      "It is also considered the diluting segment, because water is impermeable."
    ]}
  ]},
  {id:"s5", title:"V. Renal Prostaglandins", blocks:[
    {t:"key", label:"Why they matter to diuretics", items:[
      "PGE2 reinforces diuresis by limiting salt and water reabsorption.",
      "Diuretics also block sodium reabsorption; what happens if NSAIDs are added? The answer is that the diuretic loses part of its effect."
    ]},
    {t:"note", tone:"teal", title:"Batch 2026 {OT}", text:"The renal prostaglandins are PGE2, PGI2, PGD2, PGF2a and TXA2. PGE2 blunts sodium reabsorption in the thick ascending limb of Henle and ADH-mediated water transport in the collecting tubules. It can also decrease the vasopressin-induced natriuresis in water permeability and aquaporin trafficking. The prostaglandins contribute to the diuretic efficacy of loop diuretics. NSAIDs, or any drug that blocks cyclooxygenase or prostaglandin synthesis, will interfere with loop diuretic activity and with thiazides, and will affect renal blood flow as well as GFR."},
    {t:"table", title:"Cause and effect", head:["Step","Site","What happens"], rows:[
      ["1","Thick ascending limb","Less sodium chloride reabsorption; PGE2 restrains medullary thick ascending limb transport and supports natriuresis"],
      ["2","Collecting duct","Less water uptake; PGE2 opposes vasopressin and cAMP signaling and aquaporin-2 trafficking"],
      ["3","With NSAIDs","Blocking prostaglandin synthesis may reduce loop-diuretic efficacy"],
      ["Summary","Whole nephron","Prostaglandins amplify salt and water loss, and NSAIDs can weaken the effect"]
    ]}
  ]},
  {id:"s6", title:"VI. Tubuloglomerular Feedback", blocks:[
    {t:"key", label:"Where it sits", items:[
      "Also located in the loop of Henle, and **in contact with the afferent arteriole.**",
      "An increase in sodium in the ascending loop is detected by the macula densa.",
      "The macula densa matches filtration to distal sodium chloride delivery.",
      "Step 1: distal sodium chloride reaches the macula densa. Step 2: NKCC2 senses luminal sodium chloride. Step 3: the signal adjusts glomerular tone."
    ]},
    {t:"table", title:"The two directions of tubuloglomerular feedback", head:["Step","If sodium chloride delivery is HIGH","If sodium chloride delivery is LOW"], rows:[
      ["1","ATP gives rise to adenosine; adenosine activates A1 receptors","Adenosine falls while nitric oxide and PGE2 rise, so afferent constrictor tone relaxes"],
      ["2","The afferent arteriole constricts, so renal blood flow and glomerular pressure fall","The afferent arteriole dilates; renin release increases and activates the RAAS, restoring GFR and increasing urine output"],
      ["3","GFR falls and renin release falls, so less sodium chloride is filtered and delivered distally, and urine is decreased","Filtration is supported, sodium retention rises and distal delivery recovers"],
      ["One line","High sodium chloride: adenosine and the A1 receptor lower GFR","Low sodium chloride: nitric oxide, PGE2 and renin support filtration and sodium retention"]
    ]},
    {t:"note", tone:"orange", title:"The aside on ATP", text:"Urination increases if you give a drug that inhibits ATP."}
  ]},
  {id:"s7", title:"VII. The Distal Convoluted Tubule", blocks:[
    {t:"figure", slot:"m22-f5", cap:"Figure No. 5 Distal Convoluted Tubule"},
    {t:"key", label:"The facts of the segment", items:[
      "**Cotransporter: NCC, the sodium chloride cotransporter.**",
      "NCC reabsorbs sodium and chloride from the ultrafiltrate.",
      "**It is also impermeable to water.**",
      "Through the sodium potassium ATPase, sodium is reabsorbed in the blood; chloride diffuses by passive transport.",
      "Parathyroid hormone receptors are present in the DCT, and they are responsible for the reabsorption of calcium.",
      "Calcium is reabsorbed with the use of calcium ATPase and the sodium calcium exchanger.",
      "It is the site of action of thiazides, which block NCC."
    ]},
    {t:"figure", slot:"m22-f16", cap:"Figure No. 16 Distal Convoluted Tubule Mechanism"},
    {t:"note", tone:"teal", title:"Batch 2026 {OT}", text:"The exchanger in the distal convoluted tubule is NCC, the sodium chloride cotransporter, where sodium and chloride are reabsorbed. The trans calls the DCT the active site where `48%` of the filtered sodium and chloride are reabsorbed; standard physiology gives the DCT only about five to eight per cent, and the figure is kept here as the trans states it. The difference between the loop of Henle and the DCT is calcium: in the loop it moves paracellularly down the lumen-positive voltage, while in the DCT it is taken up transcellularly under parathyroid hormone."},

    {t:"prose", text:"This is also the site of action of thiazides, so sodium chloride will not be reabsorbed if NCC is blocked. Because the cell then holds less sodium, **the sodium calcium exchanger runs faster** and more calcium moves out of the cell toward blood, which is the mechanism behind the hypercalcemia seen with thiazides."},
    {t:"figure", slot:"m22-f17", cap:"Figure No. 17 Calcium Regulation at the DCT"},
    {t:"table", title:"Calcium handling along the nephron, as the trans states it", head:["Segment","How calcium moves"], rows:[
      ["PCT","Volume reabsorption; calcium follows water and sodium"],
      ["Thick ascending limb","The lumen-positive potential drives paracellular calcium reabsorption"],
      ["DCT","Transcellular and hormone-controlled: calcium enters the epithelial cell through TRPV5 driven by the strong transepithelial concentration gradient, is buffered by calbindin and carried to the basolateral membrane, then is pumped into the interstitium by the sodium calcium exchanger and the calcium ATPase. PTH increases calcium reabsorption by increasing TRPV5"]
    ]}
  ]},
  {id:"s8", title:"VIII. The Collecting Tubule", blocks:[
    {t:"figure", slot:"m22-f6", cap:"Figure No. 6 Collecting tubule"},
    {t:"key", label:"The two cell types", items:[
      "Principal cell: has the ENaC, the epithelial sodium channel, and an aldosterone receptor.",
      "Sodium would be reabsorbed in exchange for potassium; sodium is then reabsorbed in the blood by the sodium potassium ATPase.",
      "Intercalated cell: this is where bicarbonate is exchanged for chloride.",
      "It has the final say on sodium, potassium and acid handling.",
      "Block ENaC and sodium is excreted while potassium is retained, which is why the ENaC blockers are potassium-sparing."
    ]},
    {t:"figure", slot:"m22-f19", cap:"Figure No. 19 Ion transport pathways across the luminal and basolateral membranes of collecting tubule cells"},
    {t:"note", tone:"teal", title:"Batch 2026 {OT}", text:"The collecting tubule has principal cells and intercalated cells. In the principal cells, sodium is reabsorbed through the ENaC channel, and potassium is secreted into the lumen, with aldosterone acting on the mineralocorticoid receptor to increase both. In the intercalated cells, bicarbonate is secreted in exchange for chloride, and hydrogen is pumped into the lumen, so the intercalated cells handle acid and base."}
  ]},
  {id:"s9", title:"IX. Antidiuretic Hormone", blocks:[
    {t:"figure", slot:"m22-f7", cap:"Figure No. 7 V2 to cAMP to AQP2"},
    {t:"key", label:"What ADH is and where it acts", items:[
      "**Antidiuretic hormone, ADH, is also called vasopressin.**",
      "It is produced in the hypothalamus and stored and released by the posterior pituitary.",
      "It acts on the collecting tubule, which is otherwise impermeable to water.",
      "ADH binds the V2 receptor on the basolateral membrane, which raises cAMP, which inserts aquaporin-2 into the luminal membrane.",
      "Water then moves from the lumen into the cell through AQP2 and leaves through AQP3 and AQP4 on the blood side."
    ]},
    {t:"table", title:"The vasopressin receptors", head:["Receptor","Where","What it does"], rows:[
      ["V1a","Vascular smooth muscle","Vasoconstriction, so vasopressin raises blood pressure"],
      ["V1b, also called V3","Anterior pituitary","ACTH release"],
      ["V2","Collecting duct basolateral membrane","cAMP, aquaporin-2 insertion, water reabsorption; also releases von Willebrand factor and factor VIII"]
    ]},
    {t:"figure", slot:"m22-f8", cap:"Figure No. 8 Renal conservation of water"},
    {t:"figure", slot:"m22-f22", cap:"Figure No. 22 Vasopressin receptor signaling and renal water handling"},
    {t:"table", title:"The two diabetes insipidus", head:["Feature","Central diabetes insipidus","Nephrogenic diabetes insipidus"], rows:[
      ["Problem","The posterior pituitary does not release enough ADH","The kidney does not respond to ADH"],
      ["Urine","Large volumes of dilute urine","Large volumes of dilute urine"],
      ["Response to desmopressin","Urine concentrates, because the hormone is what was missing","Urine does not concentrate, because the receptor or the aquaporin is the problem"],
      ["Treatment","ADH agonists: desmopressin","Thiazides, amiloride, and removal of the offending drug; lithium is a common cause"]
    ]},
    {t:"note", tone:"orange", title:"{MK} Why thiazides treat nephrogenic DI", text:"It sounds backwards that a diuretic treats a disease of too much urine. Thiazides cause a mild volume contraction, which makes the PCT reabsorb more sodium and water proximally, so less fluid reaches the collecting duct in the first place. The urine volume falls even though the drug is a diuretic."}
  ]},
  {id:"s10", title:"X. Natriuretic Peptides", blocks:[
    {t:"figure", slot:"m22-f9", cap:"Figure No. 9 Mechanism of action of natriuretic peptides"},
    {t:"key", label:"The trigger and the response", items:[
      "The triggers are cardiac distension, sympathetic stimulation and angiotensin II.",
      "**ANP and BNP are released.**",
      "**They cause vasodilation, which lowers blood pressure.**",
      "They raise GFR, suppress renin, and so lower angiotensin II and aldosterone.",
      "They cause natriuresis and diuresis, which lowers blood volume.",
      "So the natriuretic peptides are the body's own counterweight to the RAAS."
    ]},
    {t:"table", title:"The natriuretic peptides named in the trans", head:["Peptide","Source","Drug form"], rows:[
      ["ANP, atrial natriuretic peptide","Atria, released on atrial stretch","Carperitide"],
      ["BNP, brain natriuretic peptide","Ventricles, released on ventricular stretch","Nesiritide"],
      ["CNP, C-type natriuretic peptide","Endothelium and the central nervous system","None named"],
      ["Urodilatin","The kidney itself, a renal form of ANP","None named"]
    ]},
    {t:"note", tone:"violet", title:"Why they matter clinically", text:"BNP is measured as a marker of heart failure precisely because ventricular stretch releases it. Giving it as a drug, nesiritide, was an attempt to use the body's own vasodilating and natriuretic signal as a treatment for acute decompensated heart failure."}
  ]},
  {id:"s11", title:"XI. Physiology Recap Before the Drugs", blocks:[
    {t:"table", title:"One line per segment: the transporter, the fraction and the drug", head:["Segment","Transporter","Sodium reabsorbed","Drug class acting here"], rows:[
      ["Proximal convoluted tubule","NHE3, with carbonic anhydrase; SGLT2 for glucose","`65%` of filtered sodium, `85%` of bicarbonate, `100%` of glucose and amino acids","Carbonic anhydrase inhibitors and SGLT2 inhibitors"],
      ["Descending limb of Henle","No active transporter; water-permeable","Water only","Osmotic diuretics, mannitol"],
      ["Thin ascending limb","Passive sodium chloride exit","Small","None"],
      ["Thick ascending limb","NKCC2, with ROMK recycling","`15` to `25%` of filtered sodium","Loop diuretics, the high-ceiling diuretics"],
      ["Distal convoluted tubule","NCC","About `5` to `8%`","Thiazides"],
      ["Collecting tubule","ENaC in the principal cell, under aldosterone","The final `2` to `5%`","Potassium-sparing diuretics and ADH drugs"]
    ]},
    {t:"note", tone:"teal", title:"The rule that makes the second half easy", text:"The further upstream a diuretic works, the more sodium it could in principle block, but downstream segments reclaim much of it, which is why the carbonic anhydrase inhibitors are weak. The thick ascending limb has the largest reabsorptive capacity that is not downstream-compensated, which is why loop diuretics are the most powerful, or high-ceiling, class."}
  ]},
  {id:"s12", title:"XII. Drugs Used in Renal Disorders: the Map", blocks:[
    {t:"figure", slot:"m22-f10", cap:"Figure No. 10 Drugs used in Renal Disorders"},
    {t:"prose", text:"Remember what the ions secreted are, the exchangers, and the location, to remember what the expected urine and blood levels are {MK}. The whole class list divides first into **drugs that modify salt excretion** and **drugs that modify water excretion**."},
    {t:"table", title:"The classification the figure draws", head:["Branch","Site","Class"], rows:[
      ["Drugs that modify salt excretion","PCT","Carbonic anhydrase inhibitors"],
      ["Drugs that modify salt excretion","TAL","Loop diuretics, furosemide"],
      ["Drugs that modify salt excretion","DCT","Thiazides"],
      ["Drugs that modify salt excretion","CCT","Potassium-sparing diuretics, spironolactone"],
      ["Drugs that modify water excretion","Descending limb","Osmotic diuretics, mannitol"],
      ["Drugs that modify water excretion","Collecting duct","ADH agonists, desmopressin, and ADH antagonists"]
    ], fromFig:"m22-f10"},
    {t:"table", title:"Recall questions the lecturer asked before starting the drugs", head:["Question","Answer"], rows:[
      ["At what part of the nephron is bicarbonate mostly absorbed?","PCT"],
      ["Where is water mostly reabsorbed?","Descending loop of Henle"],
      ["Which part of the nephron is the diluting segment?","Thick ascending limb"],
      ["At what part of the nephron will there be calcium reabsorption?","PCT, about `70%` of calcium, loop of Henle about `20%`, and DCT about `5%`"]
    ]}
  ]},
  {id:"s13", title:"XIII. Carbonic Anhydrase Inhibitors: Mechanism", blocks:[
    {t:"figure", slot:"m22-f11", cap:"Figure No. 11 Carbonic Anhydrase Inhibitors"},
    {t:"key", label:"{MK} The one thing to get right", items:[
      "In the PCT the exchanger present is the sodium hydrogen exchanger, but the drug does not block the exchanger itself; instead it blocks the enzyme, carbonic anhydrase.",
      "If carbonic anhydrase is blocked, there is no bicarbonate reabsorption.",
      "Carbonic anhydrase is inhibited, so bicarbonate secretion is inhibited, and sodium secretion will also be inhibited, as there will be no hydrogen influx in exchange for sodium for reabsorption.",
      "The result is raised sodium, potassium, calcium, bicarbonate and phosphate levels in the urine.",
      "If bicarbonate reabsorption is inhibited there is a significant loss of bicarbonate, leading to hyperchloremic metabolic acidosis.",
      "The overall effect of acetazolamide is `45%` inhibition of bicarbonate reabsorption.",
      "Carbonic anhydrase inhibitors are well absorbed after oral administration and excreted by secretion in the proximal tubule S2 segment."
    ]},
    {t:"note", tone:"orange", title:"{MK} Why efficacy fades", text:"The diuretic effect of carbonic anhydrase inhibitors diminishes over time, because the block is in the PCT, but other solutes would pass on the different parts of the nephron, so the downstream segments reclaim what the PCT lost. That is why the efficacy decreases over several days. This self-limiting effect is the reason the class is a weak diuretic."},
    {t:"figure", slot:"m22-f12", cap:"Figure No. 12 Drug inhibitors of carbonic anhydrase"},
    {t:"note", tone:"violet", title:"On the figure above", text:"The figure is a reproduction of a textbook table of relative potency, oral availability, half-life and route of elimination for this class. The print in the scan is too small to transcribe reliably, so the values are not typed out here; read them from the cropped figure itself."},
    {t:"key", label:'The "-MIDE" drugs {OT}', items:[
      "**Acetazolamide, the prototype.**",
      "**Brinzolamide.**",
      "**Dorzolamide.**",
      "**Dichlorphenamide.**",
      "**Methazolamide.**"
    ]}
  ]},
  {id:"s14", title:"XIV. Carbonic Anhydrase Inhibitors: Urine and Blood Picture", blocks:[
    {t:"table", title:"Table No. 1 Urine levels and blood chemistry with the use of carbonic anhydrase inhibitors", head:["URINE LEVELS","BLOOD CHEMISTRY"], rows:[
      ["Raised sodium, potassium, calcium, bicarbonate and phosphate","Hypokalemia, and hyperchloremic metabolic acidosis"]
    ]},
    {t:"table", title:"Batch 2026: why each value moves {OT}", head:["Finding","Why it happens"], rows:[
      ["Raised sodium in the urine","Sodium will not be reabsorbed because there is no hydrogen available in exchange for the sodium in the sodium hydrogen exchanger, so it is present in the urine, producing increased sodium excretion. Because the exchanger is blocked, less sodium is reabsorbed, so more sodium present in the lumen is excreted"],
      ["Raised potassium in the urine","Due to the increased sodium delivery in the collecting tubule. If bicarbonate reabsorption is blocked, sodium also is not reabsorbed, so sodium delivery to the loop of Henle, DCT and then the collecting tubule rises; increased sodium reabsorption there makes the lumen negative, so chloride is reabsorbed and potassium is secreted. The more sodium delivered to the collecting tubule, the more potassium will be secreted"],
      ["Raised calcium in the urine","Most of the reabsorption of calcium, phosphate and bicarbonate occurs in the PCT. Bicarbonate from the ultrafiltrate will not combine with hydrogen because the exchanger is blocked, so more bicarbonate is lost in the urine, and the bicarbonate loss causes acidosis"],
      ["Hypokalemia","Because in the collecting tubule more sodium is present, sodium predominates over potassium, so more potassium is secreted by the ROMK channel as well as by aldosterone, and aldosterone would stimulate hypokalemia"],
      ["Hyperchloremia","More sodium delivery to the collecting tubule means more sodium reabsorbed, making the lumen negative, which drives chloride reabsorption. That increased chloride reabsorption into the blood gives hyperchloremic metabolic acidosis. The lumen-negative potential develops when sodium entry predominates over potassium, and that potential stimulates the paracellular diffusion of chloride back to the interstitium"]
    ]},
    {t:"case", label:"Question", prompt:"What would be the metabolic derangement seen in carbonic anhydrase inhibition?", answer:"Metabolic acidosis.", why:"Blocking carbonic anhydrase stops proximal bicarbonate reclamation, so bicarbonate is lost in the urine while chloride is retained: a hyperchloremic, normal anion gap metabolic acidosis."}
  ]},
  {id:"s15", title:"XV. Carbonic Anhydrase Inhibitors: Clinical Indications", blocks:[
    {t:"checks", title:"The GUMA mnemonic", items:[
      {k:"G", v:"Glaucoma"},
      {k:"U", v:"Urinary alkalinization"},
      {k:"M", v:"Metabolic alkalosis"},
      {k:"A", v:"Acute mountain sickness"}
    ]},
    {t:"table", title:"Each indication and its reason", head:["Indication","Why the drug works there","Drugs named"], rows:[
      ["Glaucoma, to reduce aqueous humor","Less bicarbonate secretion gives less aqueous humor formation, so the intraocular pressure falls","Topical: dorzolamide and brinzolamide, commonly prescribed. Oral: dichlorphenamide and methazolamide"],
      ["Urinary alkalinization","Reduced tubular hydrogen secretion alkalinizes the urine and enhances elimination of weak acids such as cystine and uric acid; bicarbonate is not reabsorbed, and it is alkaline","Acetazolamide"],
      ["Metabolic alkalosis","Bicarbonate loss helps correct alkalemia when additional diuresis is acceptable","Acetazolamide"],
      ["Acute mountain sickness","Acidification and reduced fluid formation improve symptoms and rapidly reduce pulmonary and cerebral edema","Acetazolamide"]
    ]},
    {t:"table", title:"Other uses, grouped as the trans groups them", head:["Group","Reason given","Uses"], rows:[
      ["CSF and pressure","Reducing cerebrospinal fluid or fluid formation explains this cluster","CSF leakage from tumor or head trauma, because bicarbonate is necessary for CSF formation, so decreased CSF formation means decreased CSF leakage and decreased signs and symptoms {MK}; idiopathic intracranial hypertension; nephrogenic diabetes insipidus"],
      ["Neurologic and sensory","Central nervous system pH and fluid effects support selected specialist uses","Epilepsy, Meniere disease, Kleine-Levin syndrome"],
      ["Electrolyte and metabolic","Induced acidosis and urinary solute losses may be therapeutic","Hypokalemic periodic paralysis, where the drug can also cause hypokalemia but in some forms this helps through the effect of bicarbonate secretion, working like potassium hyperpolarization {MK}; and hyperphosphatemia"]
    ]}
  ]},
  {id:"s16", title:"XVI. Carbonic Anhydrase Inhibitors: Toxicity and Cautions", blocks:[
    {t:"table", title:"Expected toxicities", head:["Toxicity","Mechanism"], rows:[
      ["Sulfonamide-type reactions","The class is sulfonamide-derived"],
      ["Hyperchloremic metabolic acidosis","Due to the increased delivery of sodium to the collecting tubules {MK}"],
      ["Calcium and phosphate renal stones","Due to alkalinization of the urine {MK}"],
      ["Phosphorus and renal potassium wasting","More sodium reaches the collecting tubule, the lumen becomes more negative, and potassium secretion rises"]
    ]},
    {t:"table", title:"Avoid or use extreme caution", head:["Situation","Why"], rows:[
      ["Hyperammonemia","When carbonic anhydrase inhibitors are given, excretion of ammonium is reduced; alkalinization of the urine increases the conversion of ammonia to ammonium {MK}"],
      ["Hepatic encephalopathy","Secondary to increased ammonium accumulation"],
      ["Sulfonamide hypersensitivity","Cross-reaction with the drug class"],
      ["Salicylate interaction","Concurrent salicylates may cause carbonic anhydrase inhibitor accumulation, central nervous system toxicity and severe metabolic acidosis. Given together with a salicylate, the toxicity of the carbonic anhydrase inhibitor rises and the acidosis is aggravated"]
    ]},
    {t:"key", label:"The drug list, once more", items:[
      "**Acetazolamide, brinzolamide, dorzolamide, dichlorphenamide and methazolamide.**"
    ]},
    {t:"ai", title:"See AI explanation: why urinary ammonium trapping matters", items:[
      {p:"The trans states that carbonic anhydrase inhibitors cause hyperammonemia and can precipitate hepatic encephalopathy. The step-by-step reason below is Claude's expansion of that line, not extra material from the lecture."},
      {h:"Ammonia versus ammonium"},
      {why:[
        {icon:"1", tone:"violet", title:"Two forms of the same molecule", text:"Ammonia, NH3, is uncharged and lipid-soluble; ammonium, NH4 plus, is charged and cannot cross membranes.", why:"Only the uncharged form diffuses back out of the tubule into the blood."},
        {icon:"2", tone:"teal", title:"Acid urine traps ammonium", text:"Normally the proximal tubule secretes hydrogen, so tubular fluid is acidic and ammonia is protonated to ammonium.", why:"Trapped as a charged ion, the nitrogen is carried out in the urine and never returns to the blood."},
        {icon:"3", tone:"orange", title:"The drug alkalinizes the urine", text:"Blocking carbonic anhydrase removes the hydrogen supply, so the urine becomes alkaline.", why:"Less ammonia is protonated, so more diffuses back into the blood as ammonia instead of leaving as ammonium."},
        {icon:"4", tone:"red", title:"The clinical consequence", text:"Blood ammonia rises. In a patient whose liver already cannot clear it, this can tip them into hepatic encephalopathy.", why:"This is why cirrhosis is a reason to avoid the class, even though the trans also lists cirrhotic edema as a diuretic indication for other classes."}
      ]}
    ]}
  ]},
  {id:"s17", title:"XVII. SGLT2 Inhibitors", blocks:[
    {t:"figure", slot:"m22-f13", cap:"Figure No. 13 SGLT2 inhibitors, with sodium hydrogen exchange via NH3"},
    {t:"key", label:"The mechanism", items:[
      "**SGLT2 reabsorbs most glucose in the ultrafiltrate.**",
      "`40` to `50%` of blood glucose may be reduced.",
      "If glucose reabsorption is inhibited, together with sodium, then sodium and glucose are secreted in the urine.",
      "In the proximal tubule the drug blocks SGLT2 glucose uptake; about `90%` of filtered glucose is normally reclaimed through this pathway.",
      "**It would not cause hypoglycemia.**",
      "Inhibition produces glycosuria, modest natriuresis and osmotic diuresis.",
      "It reduces cardiorenal stress: the class provides cardioprotective and renoprotective benefits.",
      "**It would also reduce weight.**",
      "RAAS link: angiotensin II increases SGLT2 expression through AT1 receptors, and RAAS blockade lowers SGLT2 availability.",
      "Considered third-line drugs in the management of diabetes."
    ]},
    {t:"table", title:"Expected urine levels with an SGLT2 inhibitor", head:["Finding","Why"], rows:[
      ["Sodium increases, but not that significant compared with carbonic anhydrase inhibitors","Only part of proximal sodium uptake is coupled to glucose"],
      ["Potassium does not increase","Most of the sodium would be reabsorbed in the sodium hydrogen exchanger, so distal sodium delivery barely rises"],
      ["Remember the main effect","Glucose reabsorption is what is blocked"],
      ["In urinalysis","Glucose plus `3` or plus `4`; protein negative, unless there is a renal problem"]
    ]},
    {t:"key", label:'The "-gliflozin" drugs', items:[
      "**Dapagliflozin, ipragliflozin, canagliflozin, empagliflozin and ertugliflozin.**"
    ]},
    {t:"table", title:"Adverse effects", head:["Effect","Why and the case the lecturer gave"], rows:[
      ["Urinary tract infections and fungal infections","Since the drug causes glucosuria, the sugar in the urine feeds organisms"],
      ["Vaginal itchiness, especially among the elderly","Case: a patient was prescribed canagliflozin, then complained of severe pain due to vaginal itchiness"]
    ]}
  ]},
  {id:"s18", title:"XVIII. Loop Diuretics: Mechanism", blocks:[
    {t:"figure", slot:"m22-f14", cap:"Figure No. 14 Loop diuretics, high-ceiling diuretics"},
    {t:"key", label:"Why the loop is the strongest target", items:[
      "Most of the diuretics and uric acid are reabsorbed in the S2 segment {MK}.",
      "Because of hypovolemia, the drug would enhance uric acid reabsorption {MK}.",
      "Loop diuretics target the thick ascending limb, the diluting segment. This segment normally reabsorbs a large fraction of filtered sodium chloride, and water is impermeable there.",
      "They block a high-capacity pathway: NKCC2 inhibition sharply increases downstream sodium delivery.",
      "They generate brisk diuresis: salt loss pulls water into the urine and relieves volume overload."
    ]},
    {t:"figure", slot:"m22-f15", cap:"Figure No. 15 Thick ascending limb ion transport pathway"},
    {t:"table", title:"The three consequences of blocking NKCC2", head:["Step","What the drug does","Consequence"], rows:[
      ["1","Inhibits luminal NKCC2","Less sodium, potassium and two chloride enter thick ascending limb cells from tubular fluid, so sodium goes to the urine. If sodium and potassium are not reabsorbed there is no positive potential"],
      ["2","Reduces potassium recycling and voltage","The lumen-positive potential that drives paracellular transport falls"],
      ["3","Increases magnesium and calcium excretion","With no positive potential they are secreted. More distal sodium delivery also promotes potassium and hydrogen secretion"]
    ]},
    {t:"key", label:"The drugs, and the sulfonamide point", items:[
      "**Furosemide, torsemide, bumetanide and ethacrynic acid.**",
      "All drugs are sulfonamide derivatives except for ethacrynic acid.",
      "If you have a patient who is allergic to sulfonamide, give ethacrynic acid."
    ]},
    {t:"note", tone:"violet", title:"On the figure above", text:"The figure is a reproduction of a textbook table of relative potency, oral availability, half-life and route of elimination for this class. The print in the scan is too small to transcribe reliably, so the values are not typed out here; read them from the cropped figure itself."},
  ]},
  {id:"s19", title:"XIX. Loop Diuretics: Urine and Blood Picture", blocks:[
    {t:"prose", text:"Urine levels in patients receiving loop diuretics: sodium, potassium, calcium and magnesium are all increased."},
    {t:"table", title:"Table No. 2 Urine levels and blood chemistry with the use of loop diuretics", head:["URINE LEVELS","BLOOD CHEMISTRY"], rows:[
      ["Raised sodium, potassium, calcium, magnesium and chloride","Low potassium, alkalosis, low magnesium, and raised uric acid"]
    ]},
    {t:"table", title:"Why each blood value moves", head:["Finding","Mechanism, step by step"], rows:[
      ["Hypokalemia","Potassium is secreted at the collecting tubule, because distal sodium delivery is high"],
      ["Alkalosis","Where sodium goes, water follows. Increased sodium and water excretion lowers blood volume, which activates the RAAS, which raises aldosterone, which drives potassium and hydrogen secretion, which raises bicarbonate in the blood: metabolic alkalosis"],
      ["Hypomagnesemia","Decreased positive potential means magnesium will not be reabsorbed into the blood. The severity, and that of hyponatremia, is higher in thiazide diuretics than in loop diuretics"],
      ["Hyperuricemia","If a highly efficacious diuretic such as furosemide is given, blood volume decreases, so reabsorption of solutes present in the S2 segment of the PCT rises, including uric acid"]
    ]},
    {t:"note", tone:"violet", title:"Source note on the hyperuricemia line", text:"The trans writes the chain as blood volume decreases, then GFR increases, then increased reabsorption of solutes in the S2 segment. Physiologically a fall in effective circulating volume lowers GFR and raises the filtration fraction, and it is the rise in proximal reabsorption that traps urate. The conclusion the lecturer draws, that volume depletion enhances proximal urate reabsorption, is the one repeated under Toxicity and is the one to carry into an exam."}
  ]},
  {id:"s20", title:"XX. Loop Diuretics: Clinical Indications", blocks:[
    {t:"table", title:"Indications and the reasoning behind each", head:["Indication","Why loop diuretics"], rows:[
      ["Acute pulmonary edema and heart failure","Rapidly reduces pulmonary congestion and left ventricular filling pressure"],
      ["Edematous conditions","Mobilizes excess extracellular volume when weaker diuretics are insufficient"],
      ["Acute kidney injury","May increase urine flow and enhance potassium secretion, but does not replace treatment of the cause. In a kidney injury there is retention of potassium; if potassium is to be reduced, give loop diuretics"],
      ["Hypercalcemia with saline","Increases urinary calcium excretion after volume restoration"],
      ["Hyperkalemia","Raises distal sodium delivery and supports urinary potassium loss; increased distal sodium delivery leads to potassium secretion"],
      ["Selected anion interactions","Can enhance excretion of bromide, fluoride and iodide"],
      ["Specialist and investigational","Bumetanide in autism spectrum disorder"],
      ["The strongest indication","Symptomatic volume overload requiring rapid decongestion"]
    ]},
    {t:"table", title:"Why hypercalcemia needs BOTH furosemide and saline", head:["Question the lecturer asked","Answer"], rows:[
      ["Why are loop diuretics used in the treatment of hypercalcemia?","Loop diuretics inhibit the sodium, potassium and two chloride cotransporter. There will be loss of the positive potential that would enhance magnesium and calcium reabsorption. As a result calcium reabsorption would be low, so calcium in the blood is low"],
      ["Why do you need to add saline?","Because there will be volume depletion; to restore the volume depletion you need to give an intravenous bolus"],
      ["What happens if saline is withheld?","If you do not give saline, the PCT will respond to volume depletion by reabsorbing more water. Calcium will also be reabsorbed, which defeats the purpose of lowering calcium in the blood"]
    ]}
  ]},
  {id:"s21", title:"XXI. Loop Diuretics: Toxicity and Interactions", blocks:[
    {t:"table", title:"Toxicity", head:["Toxicity","Mechanism"], rows:[
      ["Volume depletion","Hypotension and reduced effective volume, because they are highly efficacious diuretics"],
      ["Hypokalemic alkalosis","Distal sodium delivery drives potassium and hydrogen loss; the increase in delivery of sodium leads to potassium secretion together with hydrogen"],
      ["Hypomagnesemia","Loss of thick ascending limb voltage increases magnesium excretion"],
      ["Ototoxicity","Inner ear ion transport is disrupted, and the risk rises with high exposure"],
      ["Hyperuricemia","Volume depletion enhances proximal urate reabsorption. Gout is a relative contraindication {MK}"],
      ["Sulfonamide reactions","Cross-reactivity may occur; ethacrynic acid is not a sulfonamide"],
      ["General caution","Use cautiously when aggressive diuresis could destabilize cirrhosis, renal failure or heart failure"]
    ]},
    {t:"table", title:"Interaction leading to consequence", head:["Drug added","Consequence","Mechanism"], rows:[
      ["Lithium","Clearance decreases","Reduced renal lithium elimination increases the risk of accumulation and toxicity"],
      ["ACE inhibitors","Hypotension","The blood pressure fall is greatest when diuretic-induced sodium depletion is already present"],
      ["NSAIDs","The diuretic effect decreases","Prostaglandin inhibition promotes sodium retention and blunts the blood pressure response"],
      ["Digoxin","Toxicity increases","Diuretic-induced hypokalemia leaves less potassium competing with digoxin at the sodium potassium ATPase"]
    ]},
    {t:"note", tone:"red", title:"The checklist before escalating a dose", text:"Check lithium, blood pressure, NSAID exposure, potassium and digoxin risk before escalating the dose."}
  ]},
  {id:"s22", title:"XXII. Thiazide Diuretics: Drugs and Mechanism", blocks:[
    {t:"key", label:"The drugs", items:[
      "**Chlorothiazide, hydrochlorothiazide, chlorthalidone, indapamide and bendroflumethiazide.**"
    ]},
    {t:"table", title:"Questions the lecturer asked at the start of the class", head:["Question","Answer"], rows:[
      ["What is the cotransporter present in the DCT?","NCC, the sodium chloride cotransporter"],
      ["If you inhibit the NCC cotransporter, what would happen?","Sodium will be secreted and will go to the collecting tubule. In the collecting tubule more sodium would be reabsorbed, and potassium would be secreted"],
      ["So with thiazides, will they cause metabolic acidosis or alkalosis?","Alkalosis"],
      ["In what condition are thiazides indicated for calcium?","Idiopathic hypercalciuria. If there is excessive calcium in the urine, thiazides enhance calcium reabsorption and reduce calcium in the urine"]
    ]},
    {t:"table", title:"The distal tubule mechanism, in three steps", head:["Step","What happens","Consequence"], rows:[
      ["1","Block luminal NCC","Sodium and chloride reabsorption fall in the DCT"],
      ["2","Deliver sodium downstream","Late distal sodium uptake promotes potassium secretion"],
      ["3","Lose salt, water, potassium and hydrogen","The expected pattern is natriuresis with hypokalemic alkalosis"]
    ]}
  ]},
  {id:"s23", title:"XXIII. Thiazides and Calcium", blocks:[
    {t:"table", title:"Why thiazides RAISE blood calcium", head:["Site","Mechanism"], rows:[
      ["PCT, volume contraction","Thiazide-induced volume depletion enhances proximal sodium and passive calcium reabsorption, where about `70%` of filtered calcium is normally reclaimed"],
      ["DCT, stronger sodium calcium exchange","NCC blockade lowers intracellular sodium, strengthening basolateral sodium calcium exchange and increasing calcium reabsorption"],
      ["DCT, hormonal","This is the site of parathyroid hormone. The remaining `5%` of calcium is reabsorbed by the action of PTH"]
    ]},
    {t:"case", label:"Question", prompt:"Would you give a thiazide to a patient with hypercalcemia?", answer:"No.", why:"Thiazides block the sodium chloride cotransporter, but they do not have an effect on calcium secretion; the main regulatory hormone of calcium is parathyroid hormone. They increase calcium reabsorption through the sodium calcium exchanger on the basolateral membrane, so calcium reabsorption increases. Giving a thiazide to a patient with hypercalcemia can aggravate the hypercalcemia."},
    {t:"table", title:"Table No. 3 Urine levels and blood chemistry with the use of thiazide diuretics", head:["URINE LEVELS","BLOOD CHEMISTRY"], rows:[
      ["Raised sodium, potassium and chloride; LOWERED calcium","Low potassium, alkalosis, RAISED calcium, and raised uric acid"]
    ]},
    {t:"table", title:"{MK} The two mechanisms for hyperuricemia with thiazide use", head:["Mechanism","How it works"], rows:[
      ["1. Volume depletion","Similar to loop diuretics: because of volume depletion, the drug will enhance uric acid reabsorption"],
      ["2. Competition at the transporter","It also competes with the OAT transporter, so instead of uric acid being reabsorbed, thiazide will be reabsorbed; thereby uric acid will be secreted. The net result is that uric acid is retained in the blood"]
    ]},
    {t:"case", label:"Question", prompt:"Why is hypomagnesemia more frequent and more severe with thiazides than with loop diuretics?", answer:"Because thiazides act on the channel involved in calcium and magnesium reabsorption.", why:"Therefore thiazides can cause more severe hypomagnesemia than loop diuretics, even though the loop is the segment where most paracellular magnesium reabsorption happens."}
  ]},
  {id:"s24", title:"XXIV. Thiazide Diuretics: Clinical Indications", blocks:[
    {t:"table", title:"Each indication and the reasoning", head:["Indication","Why thiazides"], rows:[
      ["Hypertension","Initial diuresis lowers volume; longer-term sodium loss reduces vascular rigidity and peripheral resistance"],
      ["Heart failure and edema","Useful for modest chronic volume control, but less effective than loop diuretics, especially at low GFR under `30` to `40`, EXCEPT for indapamide and bendroflumethiazide. For a patient with hypertension and renal insufficiency with eGFR under `30` to `40`, indapamide and bendroflumethiazide can be given; but if a diuretic is needed for that patient, a loop diuretic is preferred over a thiazide"],
      ["Idiopathic hypercalciuria","Lower urinary calcium helps prevent recurrent calcium nephrolithiasis, because blocking the sodium chloride cotransporter would enhance calcium reabsorption"],
      ["Nephrogenic diabetes insipidus","Volume contraction increases proximal water reabsorption, while DCT blockade reduces hypotonic fluid formation, paradoxically lowering urine volume"]
    ]},
    {t:"case", label:"Question", prompt:"Why is a thiazide the drug of choice in hypertension rather than a loop diuretic?", answer:"Because the thiazide effect lasts longer.", why:"While both of them would inhibit sodium reabsorption, at different sites, the effects of loop diuretics are sudden and abrupt, while with a thiazide the effect is longer: as the lecturer put it, mas matagal maco-control ang blood pressure, the blood pressure is controlled for longer."},
    {t:"note", tone:"teal", title:"Nephrogenic DI spelled out", text:"In nephrogenic diabetes insipidus there is decreased responsiveness to ADH, producing dilute urine. If a thiazide is given, blood volume would be reduced, because sodium chloride is passed out in the urine and water follows. As a response more water will be reabsorbed in the PCT, hence reducing the polyuria and polydipsia present in nephrogenic DI."}
  ]},
  {id:"s25", title:"XXV. Thiazide Diuretics: Toxicity", blocks:[
    {t:"table", title:"Electrolyte and volume toxicities", head:["Toxicity","Mechanism"], rows:[
      ["Hypokalemic metabolic alkalosis","Blockage of the sodium chloride cotransporter would increase delivery of sodium to the collecting tubule. In the collecting tubule, if more sodium is reabsorbed, more potassium would be secreted together with hydrogen"],
      ["Hyponatremia and volume depletion","Higher ADH, reduced diluting capacity and thirst reinforce the fall in sodium"],
      ["Hypomagnesemia and hypercalcemia","In the proximal tubule, thiazide-induced volume depletion leads to enhanced sodium and passive calcium reabsorption. In the DCT, lowering of intracellular sodium by thiazide-induced blockade of sodium entry enhances sodium calcium exchange in the basolateral membrane and increases overall reabsorption of calcium"]
    ]},
    {t:"table", title:"Metabolic and other toxicities", head:["Toxicity","Mechanism"], rows:[
      ["Hyperglycemia and hyperlipidemia","Insulin release and sensitivity and lipid metabolism may be impaired. Thiazides cause a `5` to `15%` increase in total serum cholesterol and low-density lipoproteins"],
      ["Hyperuricemia and gout risk","Increased tubular urate reabsorption can precipitate gout. Thiazides are the diuretics most associated with development of gout, by competing with OATP1"],
      ["Allergic and skin reactions","Sulfonamide reactions, and a skin-cancer signal with bendroflumethiazide"]
    ]}
  ]},
  {id:"s26", title:"XXVI. Potassium-Sparing Diuretics: the Three Mechanisms", blocks:[
    {t:"prose", text:"Potassium-sparing diuretics prevent potassium secretion by antagonizing the effects of aldosterone in the collecting tubules. **All of them would cause hyperkalemia.**"},
    {t:"figure", slot:"m22-f18", cap:"Figure No. 18 Potassium-sparing diuretics classification based on mechanism of action"},
    {t:"table", title:"The three mechanisms the figure classifies", head:["Mechanism","How it works","Drugs"], rows:[
      ["Block the mineralocorticoid receptor","Inhibits sodium reabsorption and potassium secretion, causing hyperkalemia. If potassium is not secreted, it will be reabsorbed from the urine, causing acidosis","Spironolactone; eplerenone; and the non-steroidal mineralocorticoid antagonists finerenone for cardioprotection, esaxerenone to reduce albuminuria, and apararenone"],
      ["Block luminal ENaC directly","In the collecting tubule the ENaC channel is responsible for sodium reabsorption. If sodium reabsorption is blocked, it creates a less lumen-negative electrical potential that inhibits potassium secretion, causing hyperkalemia and metabolic acidosis","Amiloride and triamterene. Trimethoprim has similar activity to triamterene and also causes hyperkalemia"],
      ["Reduce aldosterone synthesis","The newest class of potassium-sparing diuretics are the aldosterone synthase, or CYP11b2, inhibitors","Baxdrostat, the best-studied of these compounds, which has `100` to `1` selectivity for CYP11b2 as compared with CYP11b1, the enzyme required for cortisol synthesis, and effectively lowers aldosterone levels"]
    ], fromFig:"m22-f18"},
    {t:"note", tone:"orange", title:"Why selectivity for CYP11b2 is the point", text:"Aldosterone synthase, CYP11b2, and the enzyme required for cortisol synthesis, CYP11b1, are closely related. A drug that hits both would suppress cortisol as well as aldosterone, which would be dangerous. Baxdrostat's `100` to `1` selectivity is what lets it lower aldosterone without causing adrenal insufficiency."}
  ]},
  {id:"s27", title:"XXVII. The Collecting Tubule Picture and Table No. 4", blocks:[
    {t:"prose", text:"Inward diffusion of sodium through the epithelial sodium channel makes the tubular lumen more negative, creating a lumen-negative transepithelial potential. This electrical gradient promotes chloride reabsorption and drives potassium and hydrogen secretion into the tubular lumen. Aldosterone, acting through the intracellular mineralocorticoid receptor, increases ENaC activity and enhances these processes. The collecting tubule regulates the final sodium and potassium content of the urine."},
    {t:"table", title:"Summary of the potassium-sparing picture", head:["Compartment","Finding"], rows:[
      ["Urine","High sodium, less potassium"],
      ["Blood chemistry","Hyperkalemia and hyperchloremic acidosis"]
    ]},
    {t:"table", title:"Table No. 4 Mineralocorticoid receptor antagonists, the aldosterone antagonists and potassium-sparing diuretics", head:["Drug","Oral availability","Half-life in hours","Route of elimination"], rows:[
      ["Spironolactone","About `65%`","About `1.6`","Metabolism"],
      ["Canrenone","`80%`","`3.7` to `22`","Metabolism"],
      ["Potassium canrenoate","`100%`","`3.7` to `22`","Metabolism"],
      ["Eplerenone","`69%`","About `5`","Metabolism"],
      ["Finerenone","`44%`","About `5`","Metabolism"]
    ]},
    {t:"table", title:"The individual mineralocorticoid receptor antagonists", head:["Drug","What distinguishes it"], rows:[
      ["Spironolactone","Slow onset; hepatic inactivation; androgen-receptor effects can cause gynecomastia and reduced libido"],
      ["Eplerenone","Greater mineralocorticoid receptor selectivity and fewer sex-hormone effects"],
      ["Finerenone and esaxerenone","Non-steroidal options emphasized for cardiorenal protection with finerenone, or reduced albuminuria with esaxerenone, in type 2 diabetes mellitus"]
    ]}
  ]},
  {id:"s28", title:"XXVIII. Drugs that Inhibit Luminal ENaC: Amiloride and Triamterene", blocks:[
    {t:"prose", text:"Amiloride and triamterene directly block ENaC in principal cells."},
    {t:"table", title:"The three steps", head:["Step","What happens"], rows:[
      ["Sodium entry falls","Luminal ENaC blockage reduces sodium uptake in the collecting tubule"],
      ["The lumen becomes less negative","Reduced electrogenic sodium reabsorption weakens the driving force for secretion"],
      ["Potassium and hydrogen secretion fall","The expected blood pattern is hyperkalemia with metabolic acidosis"]
    ]},
    {t:"key", label:"Two practical points", items:[
      "Triamterene has a shorter half-life, hence it is given more frequently than amiloride.",
      "Direct ENaC blockage acts downstream of aldosterone to spare potassium, which is why it still works when the aldosterone pathway is not the problem."
    ]}
  ]},
  {id:"s29", title:"XXIX. Potassium-Sparing Diuretics: Clinical Indications", blocks:[
    {t:"table", title:"Indications", head:["Indication","Detail"], rows:[
      ["Primary mineralocorticoid excess","Primary hyperaldosteronism, that is Conn syndrome; and ectopic ACTH production"],
      ["Resistant hypertension","Aldosterone-directed therapy is especially relevant when primary hyperaldosteronism is present. The drug of choice for resistant hypertension is potassium-sparing {MK}"],
      ["Secondary aldosterone excess","Heart failure; hepatic cirrhosis with ascites; nephrotic syndrome; low effective intravascular volume. Due to the decrease in blood volume in these patients there will be a benefit in opposing aldosterone"],
      ["Add-on to loop or thiazide therapy","Counters the secondary aldosterone response to diuretic-induced volume contraction. Example: a patient on a loop diuretic still needs a diuretic, but the serum potassium is `3`, so spironolactone is given to counteract the hypokalemia"],
      ["Others","Spironolactone for acne treatment: among the other drugs, spironolactone would have an endocrine effect as it binds to the androgen receptor, so there would be fewer signs of hyperandrogenism"]
    ]},
    {t:"case", label:"Question", prompt:"If you have a patient with resistant hypertension due to primary mineralocorticoid excess, would a loop diuretic be of benefit?", answer:"No. The drug of choice for resistant hypertension would be a potassium-sparing diuretic.", why:"If a loop diuretic is given, there would be a decrease in blood volume. Then there would be enhanced reabsorption of water and a decrease in GFR. To restore GFR, renin would be secreted, and renin would produce angiotensin and ultimately more aldosterone, which is exactly the hormone already in excess. The loop diuretic therefore feeds the problem it is meant to treat."}
  ]},
  {id:"s30", title:"XXX. Potassium-Sparing Diuretics: Toxicity and Interactions", blocks:[
    {t:"table", title:"Major toxicities", head:["Group","Toxicity","Detail"], rows:[
      ["Electrolyte and renal","Hyperkalemia","Risk rises with kidney disease and with drugs that reduce renin or angiotensin activity. Spironolactone carries more risk than finerenone"],
      ["Electrolyte and renal","Hyperchloremic metabolic acidosis","Reduced distal hydrogen secretion parallels reduced potassium secretion"],
      ["Electrolyte and renal","Acute renal failure","Reported with the combination of triamterene and indomethacin"],
      ["Hormonal and drug-specific","Spironolactone endocrine effects","Lesser hyperandrogenism, which is the basis of its use in acne and hirsutism; gynecomastia and menstrual irregularities reflect off-target steroid-receptor activity"],
      ["Hormonal and drug-specific","Triamterene","Drug precipitation can contribute to nephrolithiasis"]
    ]},
    {t:"note", tone:"red", title:"The one safety line to carry", text:"The dominant safety signal is hyperkalemia, especially when renal function or RAAS activity is reduced."},
    {t:"table", title:"Prescribing cautions and interactions", head:["Point","Detail"], rows:[
      ["Baseline potassium","Existing hyperkalemia is a contraindication to potassium-sparing therapy. Always check potassium levels when prescribing potassium-sparing diuretics, because side effects of hyperkalemia present with cardiac symptoms such as irregularity"],
      ["Additive RAAS effects","ACE inhibitors, ARBs, aliskiren, beta blockers and NSAIDs can further increase hyperkalemia risk. Example: lisinopril, an ACE inhibitor, with potassium-sparing spironolactone will aggravate hyperkalemia, because inhibiting ACE reduces synthesis of aldosterone, so potassium will not be secreted"],
      ["Beta blockers in particular","They can increase the risk of hyperkalemia since there will be decreased renin leading to decreased aldosterone secretion"],
      ["Eplerenone exposure","CYP3A4 inhibitors increase eplerenone levels: erythromycin, fluconazole and grapefruit juice"]
    ]}
  ]},
  {id:"s31", title:"XXXI. Osmotic Diuretics", blocks:[
    {t:"figure", slot:"m22-f20", cap:"Figure No. 20 Solute transport systems of the nephron and sites of action of diuretics"},
    {t:"table", title:"The core mechanism, in three steps", head:["Step","What happens"], rows:[
      ["Filtered at the glomerulus","An osmotically active agent enters tubular fluid"],
      ["Poorly reabsorbed","The solute remains in the lumen, especially through the PCT and descending limb"],
      ["Water reabsorption fails","The countervailing osmotic force increases urine volume and carries solute downstream"]
    ]},
    {t:"key", label:"The drugs and the segment", items:[
      "**Examples: mannitol, glycerin, isosorbide and urea.**",
      "Water is highly permeable in the descending limb of the loop of Henle.",
      "If you give a drug or solute in the descending limb of the loop of Henle that is not readily reabsorbed, that solute would attract water and, through osmosis, it will be secreted in the urine."
    ]},
    {t:"figure", slot:"m22-f21", cap:"Figure No. 21 Common osmotically active agents"},
    {t:"table", title:"The physiologic sequence after a dose", head:["Step","What happens","Why it matters"], rows:[
      ["Pull water from the cells","Plasma osmolality rises and water shifts from the intracellular fluid to the extracellular fluid, so there is ECF volume expansion","This is the step that lowers intracranial and intraocular pressure, and also the step that can decompensate a failing heart"],
      ["Expand ECF and renal blood flow","The initial intravascular expansion changes renal blood flow and increases renal perfusion","Perfusing the medulla washes out its solute"],
      ["Lower medullary tonicity","Less water leaves the descending limb and less sodium chloride is reabsorbed passively","The concentrating mechanism is blunted, so dilute urine pours out"]
    ]},
    {t:"table", title:"Clinical indications", head:["Indication","Detail"], rows:[
      ["Increase urine flow","Osmotic diuretics can be used, but there is no effect on electrolytes. Promotes excretion of nephrotoxic substances such as cisplatin"],
      ["Reduce intracranial or intraocular pressure","Osmotic extraction of water reduces pressure in closed compartments"],
      ["Assess response to a test dose","`12.5` g of intravenous mannitol, targeting a urine flow over `50` mL per hour for `3` hours"]
    ]},
    {t:"table", title:"Toxicity", head:["Toxicity","Mechanism"], rows:[
      ["ECF expansion","Since water is extracted from the cells, it would cause extracellular fluid expansion, which can worsen decompensation before diuresis occurs"],
      ["Dehydration","Since there is increased urine output"],
      ["Hypernatremia","Due to the increased water loss"],
      ["Hyperkalemia","Due to shift of potassium from intracellular to extracellular"],
      ["Dilutional hyponatremia","Since water is extracted from the cell, the first move is a fall in serum sodium before the water is passed"],
      ["Acute renal failure","Excess osmotic load and rising osmolality can impair renal function"]
    ]},
    {t:"note", tone:"orange", title:"{MK} The two sodium findings are not a contradiction", text:"Mannitol produces dilutional hyponatremia FIRST, as water is pulled out of cells into plasma, and hypernatremia LATER, once that water has been passed out as urine and the patient is left dry. Which one appears depends on when the serum sodium is drawn."}
  ]},
  {id:"s32", title:"XXXII. ADH Agonists: Vasopressin and Desmopressin", blocks:[
    {t:"key", label:"Mechanism and effect", items:[
      "**They cause water reabsorption.**",
      "They activate renal V2 receptors, raising cAMP signaling, which increases collecting-duct water permeability.",
      "They concentrate the urine: water reabsorption rises, and excessive dilute urine output falls."
    ]},
    {t:"table", title:"Indication and hazard", head:["Point","Detail"], rows:[
      ["Treat central diabetes insipidus","Best suited to inadequate vasopressin secretion, not renal resistance. In central DI there is ADH insufficiency, so ADH agonist supplementation is beneficial"],
      ["Main hazard","Water intoxication from excessive V2-mediated water retention"],
      ["Cautions","Use caution with angina, hypertension or heart failure; avoid in renal failure"]
    ]}
  ]},
  {id:"s33", title:"XXXIII. ADH Antagonists: the Vaptans", blocks:[
    {t:"figure", slot:"m22-f23", cap:"Figure No. 23 Classification of ADH Antagonists"},
    {t:"table", title:"The classification the figure draws", head:["Branch","Sub-branch","Drugs"], rows:[
      ["Non-selective","Acts without receptor selectivity","Lithium and demeclocycline"],
      ["Selective","V1a","Conivaptan, which also acts at V2"],
      ["Selective","V2","Tolvaptan, lixivaptan, mozavaptan and satavaptan"]
    ], fromFig:"m22-f23"},
    {t:"table", title:"How they work: free-water excretion WITHOUT natriuresis", head:["Mechanism","Detail"], rows:[
      ["Block ADH receptors","Water will not be reabsorbed through aquaporin channels, giving dilute urine. Conivaptan and tolvaptan directly antagonize vasopressin signaling"],
      ["Reduce cAMP-dependent water uptake","Demeclocycline and lithium also blunt the renal response to ADH"],
      ["Increase free water clearance","Aquaresis occurs without directly reducing sodium reabsorption or stimulating tubuloglomerular feedback"]
    ]},
    {t:"table", title:"Clinical indications", head:["Condition","Detail and drug of choice"], rows:[
      ["SIADH, the syndrome of inappropriate antidiuretic hormone secretion","Corrects excess ADH-driven water retention. Demeclocycline and tolvaptan, with tolvaptan the drug of choice. The main management for SIADH is still water restriction"],
      ["Heart failure","Targets ADH excess associated with low effective circulating volume. Intravenous conivaptan is the drug of choice"],
      ["Autosomal dominant polycystic kidney disease","Tolvaptan is the drug of choice, countering vasopressin-driven cAMP signaling"]
    ]},
    {t:"table", title:"Toxicity and receptor context", head:["Toxicity","Detail"], rows:[
      ["Excess aquaresis","Dry mouth, thirst, hypotension and nephrogenic diabetes insipidus"],
      ["Renal failure","Reduced kidney function increases treatment risk, particularly with lithium and demeclocycline"],
      ["Tolvaptan","Hypotension and elevation of liver function tests"],
      ["Demeclocycline","Avoid in liver disease"]
    ]},
    {t:"note", tone:"red", title:"{MK} The trap", text:"In a patient with nephrogenic diabetes insipidus, never give tolvaptan, because it will antagonize ADH, and in diabetes insipidus the levels of ADH are already low or the receptor is already unresponsive. The drug of choice there is a thiazide diuretic. Note also that lithium, used for psychiatric disorders, can itself cause nephrogenic diabetes insipidus, which is why amiloride is the named treatment for lithium-induced DI."}
  ]},
  {id:"s34", title:"XXXIV. Clinical Pharmacology: Edematous States", blocks:[
    {t:"prose", text:"Diuretics are used to increase excretion of water and electrolytes. They may be classified into **edematous** and **non-edematous** uses. In the edematous group, reduced renal blood flow leads to sodium and water retention, which leads to volume expansion, which produces edema."},
    {t:"table", title:"Table No. 5 Edematous States", head:["State","The problem","Drug of choice and cautions"], rows:[
      ["Heart failure","Reduce pulmonary vascular congestion to improve oxygenation and myocardial function; reduce preload","Drug of choice: loop diuretics"],
      ["Kidney disease and renal failure","Salt and water retention; for short-term fluid management in some patients with acute renal failure; hyperkalemia","Drug of choice: thiazide diuretic, which is ineffective when GFR is under `30` mL per minute, or a loop diuretic. Change to indapamide if GFR is under `30` mL per minute. Acetazolamide is avoided because it would exacerbate acidosis. Potassium-sparing agents are avoided because of hyperkalemia"],
      ["Hepatic cirrhosis","Edema and ascites with elevated portal hydrostatic pressure and reduced oncotic pressure; high aldosterone level","Drug of choice: spironolactone or eplerenone, with or without loop diuretics. Vaptans are avoided because they increase transaminases and liver function tests"],
      ["Idiopathic edema","Fluctuating salt retention and edema","Drug of choice: spironolactone"]
    ]},
    {t:"ai", title:"See AI explanation: why cirrhotic ascites is a spironolactone disease", items:[
      {p:"The trans states that hepatic cirrhosis has a high aldosterone level and that spironolactone is the drug of choice. The chain below is Claude's expansion of why that is so, not additional lecture material."},
      {h:"From portal hypertension to aldosterone"},
      {why:[
        {icon:"1", tone:"violet", title:"Splanchnic vasodilation", text:"Portal hypertension and nitric oxide widen the splanchnic bed, so blood pools there.", why:"The effective arterial blood volume falls even though total body water is high."},
        {icon:"2", tone:"orange", title:"The kidney senses underfill", text:"Reduced renal perfusion is read as hypovolemia.", why:"Renin is released, so angiotensin II and then aldosterone rise."},
        {icon:"3", tone:"teal", title:"Aldosterone is also cleared less", text:"The diseased liver inactivates aldosterone poorly.", why:"Levels stay high for longer, so the hormonal drive to retain sodium is doubled."},
        {icon:"4", tone:"red", title:"Why a loop diuretic alone disappoints", text:"A loop diuretic raises distal sodium delivery into a collecting tubule that is already maximally aldosterone-driven.", why:"The sodium is reclaimed distally and potassium is lost, so blocking the mineralocorticoid receptor directly is the rational first move."}
      ]}
    ]}
  ]},
  {id:"s35", title:"XXXV. Clinical Pharmacology: Non-Edematous States", blocks:[
    {t:"table", title:"Table No. 6 Non-edematous States", head:["State","The reasoning","Drugs"], rows:[
      ["Hypertension","Enhance efficacy of ACE inhibitors; vasodilation counters salt and water retention","Hydrochlorothiazide; chlorthalidone, which is more effective with a longer half-life; loop diuretics for mild renal insufficiency and heart failure; spironolactone for drug-resistant hypertension"],
      ["Hypertension, additional notes","Which agent and when","The drug of choice for hypertension is chlorthalidone. If eGFR is under `30`, use a loop diuretic such as furosemide. If there are two to four antihypertensive drugs already and the case is considered resistant, use spironolactone"],
      ["Nephrolithiasis","Calcium phosphate and calcium oxalate stones; the aim is to enhance calcium reabsorption so less calcium reaches the urine","Thiazide, because its effect is in the DCT, so it will enhance calcium reabsorption in the DCT and reduce calcium in the urine"],
      ["Hypercalcemia","To reduce calcium reabsorption","Saline plus loop diuretics"],
      ["Diabetes insipidus","Central DI and nephrogenic DI","Thiazide for nephrogenic DI; an ADH agonist for central DI"],
      ["Renal and cardiac protection","Cardioprotective; lowers albuminuria in diabetic patients","Finerenone"]
    ]},
    {t:"table", title:"Table No. 7 Choice of Diuretics in Clinical Practice", head:["CONDITION","DIURETIC OF CHOICE"], rows:[
      ["Congestive heart failure","Furosemide"],
      ["Acute pulmonary edema","Furosemide"],
      ["Hypertension","Hydrochlorothiazide"],
      ["Hepatic cirrhosis","Spironolactone"],
      ["Lithium-induced diabetes insipidus","Amiloride"],
      ["Calcium stones","Hydrochlorothiazide"],
      ["Idiopathic hypercalciuria","Hydrochlorothiazide"],
      ["Hirsutism","Spironolactone"],
      ["Polycystic ovary syndrome","Spironolactone"],
      ["Idiopathic hypercalcemia","Furosemide"],
      ["Nephrogenic diabetes insipidus","Hydrochlorothiazide"]
    ]},
    {t:"note", tone:"teal", title:"How to hold Table No. 7 in mind", text:"Three of the rows are the same idea seen twice. Furosemide appears wherever fluid must come off fast or calcium must come down, hydrochlorothiazide wherever calcium must be kept in the body or urine volume reduced, and spironolactone wherever aldosterone or androgen is the driver. Read down the list once with those three headings and it collapses from eleven facts to three."}
  ]},
  {id:"s36", title:"XXXVI. The Seven Cases", blocks:[
    {t:"case", label:"Case 1", prompt:"A 7 year old boy was brought to the clinic by his mother. He complains of sharp pain in his flanks, as well as dysuria and frequency. The doctor orders a 24-hour urine calcium test, and the results come back abnormal. After additional workup, the child is diagnosed with idiopathic hypercalciuria. What is a common medication used to treat this condition? A. Loop diuretics. B. Carbonic anhydrase inhibitors. C. Thiazide diuretics. D. Potassium-sparing diuretics. E. Osmotic diuretics.", answer:"C. Thiazide diuretics.", why:"The site of action of thiazide diuretics is in the DCT, which gives increased reabsorption of calcium and therefore decreased excretion of calcium in the urine. Lowering urinary calcium is exactly what prevents recurrent calcium stones."},
    {t:"case", label:"Case 2", prompt:"A 45 year old woman with a long history of alcohol abuse is being treated for cirrhosis-associated ascites. Her internist decided to give her amiloride, a diuretic helpful in edema caused by cirrhosis. What common side effects should be monitored in this patient? A. Hypernatremia. B. Hypocalcemia. C. Hyperphosphatemia. D. Hypermagnesemia. E. Hyperkalemia.", answer:"E. Hyperkalemia.", why:"Amiloride is a potassium-sparing diuretic whose mechanism is to directly inhibit ENaC in the late distal tubule and collecting duct, giving decreased sodium reabsorption and decreased potassium secretion. Potassium that is not secreted stays in the blood."},
    {t:"case", label:"Case 3", prompt:"A 54 year old man develops congestive heart failure after suffering his second myocardial infarction. His physician puts him on a regimen of several medications, including furosemide. On follow-up, the patient is found to have hypokalemia, likely secondary to furosemide use. The addition of which medication would likely resolve the problem of hypokalemia while helping to treat the underlying condition, heart failure? A. Allopurinol. B. Hydrochlorothiazide. C. Spironolactone. D. Acetazolamide. E. Ethacrynic acid.", answer:"C. Spironolactone.", why:"Spironolactone is a potassium-sparing diuretic, so it corrects the hypokalemia, and it is itself a treatment for heart failure through mineralocorticoid receptor blockade. Hydrochlorothiazide, acetazolamide and ethacrynic acid would each worsen the potassium loss."},
    {t:"case", label:"Case 4", prompt:"An 87 year old woman who is taking multiple medications for her heart disease is prescribed gentamicin for diverticulitis. After a few days of taking the antibiotic, she complains of dizziness and tinnitus. What heart medication might she be on? A. Spironolactone. B. Hydrochlorothiazide. C. Mannitol. D. Ethacrynic acid. E. Urea.", answer:"D. Ethacrynic acid.", why:"She has tinnitus, meaning the drug is ototoxic. The diuretics that cause ototoxicity are the loop diuretics, so the correct answer is ethacrynic acid. The aminoglycoside is ototoxic as well, so the two together compound the injury to inner ear ion transport."},
    {t:"case", label:"Case 5", prompt:"A 58 year old woman with dyspnea and bradycardia at 40 beats per minute was brought to the emergency department. She had a history of coronary angioplasty and a myocardial infarction. She was also taking the ACE inhibitor lisinopril, as well as the diuretics bendroflumethiazide and amiloride. Which of the following laboratory parameters is most likely seen in this case? A. Raised serum potassium. B. Raised urine potassium. C. Increased natriuresis. D. Reduced natriuresis. E. Raised plasma glucose.", answer:"A. Raised serum potassium concentrations.", why:"Bendroflumethiazide is a thiazide and acts on the DCT. Amiloride is potassium-sparing and acts on the collecting tubules. Lisinopril is an ACE inhibitor. Since amiloride is potassium-sparing, it will result in hyperkalemia, and lisinopril, being an ACE inhibitor, will also reduce aldosterone, so potassium is not secreted and stays in the serum. Aldosterone normally causes sodium reabsorption and potassium secretion. The bradycardia is the cardiac sign of that hyperkalemia."},
    {t:"case", label:"Case 6", prompt:"A 60 year old businessman with chronic heart failure, previously on digoxin and furosemide, now presents with vomiting, acute decompensated heart failure, and metabolic disturbances. He has significant peripheral edema and metabolic alkalosis, with pH 7.50, pCO2 45, HCO3 36 and sodium 140. Which of the following drugs is most appropriate for the treatment of his edema? A. Acetazolamide. B. Eplerenone. C. Hydrochlorothiazide. D. Tolvaptan.", answer:"A. Acetazolamide.", why:"The goal is to cause acidosis to correct the metabolic alkalosis. Acetazolamide causes bicarbonate secretion, leading to acidosis, and at the same time produces some diuresis for the edema. A thiazide would deepen the alkalosis."},
    {t:"case", label:"Case 7", prompt:"A 62 year old man with advanced prostate cancer is admitted to the emergency department, presenting with mental obtundation. His electrolyte panel reveals a serum calcium level of 16.5 mg per dL, well above the normal range of 8.5 to 10.5 mg per dL. Which therapy would be most effective for treating this severe hypercalcemia? A. Acetazolamide plus saline infusion. B. Furosemide plus saline infusion. C. Hydrochlorothiazide plus saline infusion. D. Mannitol plus saline infusion. E. Spironolactone plus saline infusion.", answer:"B. Furosemide plus saline infusion.", why:"Furosemide would enhance calcium excretion by blocking the sodium, potassium and two chloride cotransporter, giving a less positive lumen potential, so calcium and magnesium are excreted and the blood calcium level falls. The saline is required to restore the volume that the diuresis removes, because volume depletion would otherwise drive proximal reabsorption of calcium and defeat the purpose."}
  ]},
  {id:"s37", title:"XXXVII. Table No. 8 Review of Major Diuretic Classes", blocks:[
    {t:"table", title:"Table No. 8 Review of Major Diuretic Classes, as printed in the trans", head:["DRUG","MECHANISMS","URINE LEVELS","BLOOD CHEMISTRY"], rows:[
      ["Carbonic anhydrase inhibitors","Inhibit carbonic anhydrase in the PCT","Elevated sodium, potassium, calcium, bicarbonate and phosphate","Hypokalemia, acidosis, hyperchloremia"],
      ["Loop diuretics","Inhibit the sodium, potassium and two chloride carrier in the thick ascending limb","Elevated sodium, potassium, calcium, magnesium and chloride; decreased bicarbonate","Hypokalemia, alkalosis, hypomagnesemia, hypocalcemia"],
      ["Thiazides","Inhibit sodium chloride in the PCT, as printed; the DCT is meant","Elevated sodium, potassium and chloride; decreased calcium","Hypokalemia, alkalosis, hypercalcemia, hyperuricemia"],
      ["Potassium-sparing agents","Inhibit sodium channels or antagonize aldosterone receptors in the collecting tubule","Elevated sodium; decreased potassium","Hyperkalemia, acidosis"]
    ]},
    {t:"note", tone:"violet", title:"Source note on this table", text:"The thiazide row prints the PCT where the DCT is meant; every other part of the trans, and Figure No. 16, places the NCC and therefore the thiazide site in the distal convoluted tubule. Keep the table's urine and blood columns, which are correct, and correct the segment. The osmotic diuretics and the ADH drugs are not in this review table because neither acts by blocking a named sodium transporter."},
    {t:"table", title:"The same four classes read as one grid", head:["Class","Segment","Target","Potassium in blood","Acid-base","Calcium in blood"], rows:[
      ["Carbonic anhydrase inhibitors","PCT","Carbonic anhydrase","Low","Metabolic acidosis, hyperchloremic","Lowered, calcium is lost in urine"],
      ["Loop diuretics","Thick ascending limb","NKCC2","Low","Metabolic alkalosis","Lowered"],
      ["Thiazides","Distal convoluted tubule","NCC","Low","Metabolic alkalosis","RAISED"],
      ["Potassium-sparing diuretics","Collecting tubule","ENaC or the mineralocorticoid receptor","RAISED","Metabolic acidosis","Not a feature"]
    ]},
    {t:"note", tone:"orange", title:"{MK} The exam shortcut", text:"Three of the four classes cause hypokalemia and one causes hyperkalemia. Of the three, two cause alkalosis and one causes acidosis. So: carbonic anhydrase inhibitors are the odd one among the potassium-losers because they acidify; potassium-sparing diuretics are the odd class overall because they retain potassium AND acidify. Thiazides are the only class that raises blood calcium."}
  ]},
  {id:"s38", title:"XXXVIII. Final Review", blocks:[
    {t:"key", label:"The twenty facts that carry this module", items:[
      "The PCT uses NHE3 and reabsorbs `65%` of filtered sodium, `85%` of bicarbonate and `100%` of glucose and amino acids; it is isoosmolar, and most drugs and uric acid are handled in its S2 segment.",
      "The descending limb is water-permeable and is the site of osmotic diuretics; the thick ascending limb is water-impermeable, uses NKCC2, reabsorbs `15` to `25%` of filtered sodium and is the diluting segment.",
      "Potassium recycling through ROMK makes the thick ascending limb lumen positive, and that positive lumen is what drives paracellular magnesium and calcium reabsorption.",
      "The DCT uses NCC, is water-impermeable, and reabsorbs calcium under parathyroid hormone through TRPV5, calbindin and the basolateral sodium calcium exchanger.",
      "The collecting tubule has principal cells with ENaC under aldosterone, and intercalated cells that exchange bicarbonate for chloride; it sets the final sodium, potassium and acid content of urine.",
      "ADH acts at V2 to raise cAMP and insert aquaporin-2; V1a gives vasoconstriction and V1b gives ACTH release.",
      "Carbonic anhydrase inhibitors block the ENZYME, not the exchanger, give `45%` inhibition of bicarbonate reabsorption, lose efficacy over several days, and cause hyperchloremic metabolic acidosis with hypokalemia.",
      "The GUMA indications are glaucoma, urinary alkalinization, metabolic alkalosis and acute mountain sickness; avoid in hyperammonemia, hepatic encephalopathy, sulfonamide allergy and with salicylates.",
      "SGLT2 inhibitors block reclamation of about `90%` of filtered glucose, give glycosuria with modest natriuresis, do not cause hypoglycemia, do not raise urinary potassium, reduce weight and are cardioprotective and renoprotective; their adverse effects are urinary tract and fungal infections.",
      "Loop diuretics block NKCC2, are the high-ceiling diuretics, raise urinary sodium, potassium, calcium, magnesium and chloride, and give hypokalemic alkalosis with hypomagnesemia and hyperuricemia.",
      "All loop diuretics are sulfonamide derivatives except ethacrynic acid, which is the one to give in sulfonamide allergy, and which is also the classic ototoxic answer.",
      "Hypercalcemia is treated with furosemide PLUS saline, because without the saline the volume-depleted PCT reabsorbs calcium and defeats the treatment.",
      "Thiazides block NCC, LOWER urinary calcium and RAISE blood calcium, so they treat idiopathic hypercalciuria and calcium stones but must never be given in hypercalcemia.",
      "Thiazides cause hyperuricemia by two mechanisms: volume depletion driving proximal urate reabsorption, and competition with the OAT transporter; they are the diuretics most associated with gout.",
      "Thiazides lose effect when eGFR falls below `30` to `40`, except indapamide and bendroflumethiazide; chlorthalidone is the drug of choice for hypertension because its effect lasts longest.",
      "Thiazides treat nephrogenic diabetes insipidus by volume contraction that raises proximal water reabsorption, paradoxically lowering urine volume.",
      "Potassium-sparing diuretics come in three kinds: mineralocorticoid receptor blockers, ENaC blockers, and the aldosterone synthase inhibitor baxdrostat; all cause hyperkalemia with metabolic acidosis.",
      "Spironolactone causes gynecomastia and reduced libido through androgen-receptor binding, which is also why it is used for acne, hirsutism and polycystic ovary syndrome; eplerenone is more selective.",
      "Osmotic diuretics work in the descending limb, pull water out of cells first, and can cause ECF expansion, dilutional hyponatremia early and hypernatremia later; the mannitol test dose is `12.5` g intravenously targeting over `50` mL per hour for `3` hours.",
      "Vaptans give aquaresis without natriuresis: tolvaptan for SIADH and polycystic kidney disease, intravenous conivaptan for heart failure, and never a vaptan in nephrogenic diabetes insipidus, where the thiazide is the answer."
    ]},
    {t:"table", title:"The classic traps in this module", head:["Trap","The right answer"], rows:[
      ["A diuretic that treats a disease of too much urine","Thiazides for nephrogenic diabetes insipidus, by volume contraction raising proximal reabsorption"],
      ["A diuretic that raises blood calcium","Thiazides, through volume contraction and stronger basolateral sodium calcium exchange"],
      ["A loop diuretic given without saline in hypercalcemia","Volume depletion drives proximal calcium reabsorption and the calcium does not fall"],
      ["A potassium-sparing diuretic plus an ACE inhibitor","Both reduce potassium secretion, so hyperkalemia is additive and can present as bradycardia"],
      ["Table No. 8's thiazide row","It prints PCT but means DCT"],
      ["Mannitol's sodium","Dilutional hyponatremia first, hypernatremia later"],
      ["The ototoxic diuretic in a sulfonamide-allergic patient","Ethacrynic acid, which is both the non-sulfonamide and the most ototoxic of the loop drugs"],
      ["Acetazolamide for edema in metabolic alkalosis","Correct, because bicarbonate loss corrects the alkalosis while producing diuresis"]
    ]},
    {t:"note", tone:"teal", title:"How to revise this module in ten minutes", text:"Draw the nephron once from memory and label six things: NHE3 with carbonic anhydrase, the water-permeable descending limb, NKCC2 with ROMK, NCC, ENaC with the mineralocorticoid receptor, and aquaporin-2 under V2. Write one drug class beside each. Then for each class write two words: the potassium direction and the acid-base direction. Everything else in this module is a consequence of those twelve words."}
  ]}
  ],
  summary: [
    "Diuretics are understood by asking which transporter a drug blocks and in which nephron segment.",
    "The nephron runs Bowman capsule, glomerulus, proximal convoluted tubule, loop of Henle, distal convoluted tubule, collecting tubule.",
    "Constriction of the afferent arteriole decreases glomerular filtration.",
    "The proximal convoluted tubule uses the sodium hydrogen exchanger three.",
    "The proximal convoluted tubule reabsorbs sixty five percent of filtered sodium.",
    "It reabsorbs eighty five percent of filtered bicarbonate.",
    "It reabsorbs one hundred percent of filtered glucose and amino acids.",
    "Proximal tubular fluid stays isoosmolar because water follows solute.",
    "The proximal tubule has three segments called S one, S two and S three.",
    "Most drugs and uric acid are handled in the S two segment.",
    "Carbonic anhydrase dehydrates carbonic acid into water and carbon dioxide.",
    "Bicarbonate is reabsorbed together with sodium in the proximal tubule.",
    "The descending limb of Henle is permeable to water.",
    "The thin ascending limb loses sodium chloride passively.",
    "The thick ascending limb is impermeable to water and is the diluting segment.",
    "The thick ascending limb uses the sodium potassium two chloride carrier called NKCC two.",
    "It reabsorbs fifteen to twenty five percent of filtered sodium.",
    "Potassium recycles through the ROMK channel and makes the lumen positive.",
    "The lumen positive potential drives paracellular magnesium and calcium reabsorption.",
    "Blocking NKCC two removes that potential so magnesium and calcium are lost.",
    "Prostaglandin E two blunts sodium reabsorption in the thick ascending limb.",
    "Prostaglandin E two also opposes vasopressin at the collecting duct.",
    "NSAIDs block prostaglandin synthesis and weaken loop and thiazide diuretics.",
    "The macula densa senses distal sodium chloride delivery.",
    "High sodium chloride delivery raises adenosine and constricts the afferent arteriole.",
    "Low sodium chloride delivery raises nitric oxide and renin and supports filtration.",
    "The distal convoluted tubule uses the sodium chloride cotransporter called NCC.",
    "Parathyroid hormone controls calcium reabsorption in the distal convoluted tubule.",
    "Calcium leaves the distal cell by the sodium calcium exchanger and calcium ATPase.",
    "The collecting tubule principal cell has the epithelial sodium channel ENaC.",
    "Aldosterone acts on the mineralocorticoid receptor of the principal cell.",
    "The intercalated cell exchanges bicarbonate for chloride and secretes hydrogen.",
    "Antidiuretic hormone is also called vasopressin.",
    "The V two receptor raises cyclic AMP and inserts aquaporin two.",
    "The V one a receptor causes vasoconstriction.",
    "The V one b receptor causes ACTH release.",
    "Central diabetes insipidus is a failure of ADH release.",
    "Nephrogenic diabetes insipidus is renal unresponsiveness to ADH.",
    "Atrial natriuretic peptide is given as carperitide.",
    "Brain natriuretic peptide is given as nesiritide.",
    "C type natriuretic peptide comes from the endothelium and nervous system.",
    "Urodilatin is the renal natriuretic peptide.",
    "Natriuretic peptides cause vasodilation, natriuresis and suppression of renin.",
    "Carbonic anhydrase inhibitors block the enzyme, not the sodium hydrogen exchanger.",
    "Acetazolamide gives forty five percent inhibition of bicarbonate reabsorption.",
    "Carbonic anhydrase inhibitors are absorbed orally and secreted in the S two segment.",
    "Their efficacy fades over several days as downstream segments compensate.",
    "The carbonic anhydrase inhibitor drugs end in the letters MIDE.",
    "Acetazolamide is the prototype carbonic anhydrase inhibitor.",
    "Dorzolamide and brinzolamide are the topical agents for glaucoma.",
    "Dichlorphenamide and methazolamide are the oral agents for glaucoma.",
    "Carbonic anhydrase inhibitors raise urinary sodium, potassium, calcium, bicarbonate and phosphate.",
    "They cause hypokalemia and hyperchloremic metabolic acidosis.",
    "The GUMA mnemonic is glaucoma, urinary alkalinization, metabolic alkalosis and acute mountain sickness.",
    "Urinary alkalinization enhances elimination of cystine and uric acid.",
    "Acetazolamide reduces cerebrospinal fluid formation because bicarbonate is needed for it.",
    "Other uses include idiopathic intracranial hypertension and epilepsy.",
    "Meniere disease and Kleine Levin syndrome are specialist uses.",
    "Hypokalemic periodic paralysis and hyperphosphatemia are metabolic uses.",
    "Carbonic anhydrase inhibitors cause calcium and phosphate renal stones through alkaline urine.",
    "They cause hyperammonemia because urinary ammonium excretion falls.",
    "They are avoided in hepatic encephalopathy and sulfonamide hypersensitivity.",
    "Salicylates given together cause accumulation, central nervous system toxicity and severe acidosis.",
    "SGLT two reabsorbs most filtered glucose in the proximal tubule.",
    "About ninety percent of filtered glucose is normally reclaimed by that pathway.",
    "SGLT two inhibitors lower blood glucose by forty to fifty percent.",
    "SGLT two inhibitors do not cause hypoglycemia.",
    "They give glycosuria, modest natriuresis and osmotic diuresis.",
    "They are cardioprotective, renoprotective and reduce weight.",
    "Angiotensin two raises SGLT two expression through the AT one receptor.",
    "SGLT two inhibitors are third line drugs in diabetes management.",
    "Urinary potassium does not rise with SGLT two inhibitors.",
    "Urinalysis shows glucose plus three or plus four with negative protein.",
    "The SGLT two inhibitor drugs end in the letters GLIFLOZIN.",
    "Dapagliflozin, ipragliflozin, canagliflozin, empagliflozin and ertugliflozin are the examples.",
    "Their adverse effects are urinary tract infections and fungal infections.",
    "Vaginal itchiness is common, especially among elderly patients.",
    "Loop diuretics act on the thick ascending limb and are called high ceiling diuretics.",
    "Furosemide, torsemide, bumetanide and ethacrynic acid are the loop diuretics.",
    "All loop diuretics are sulfonamide derivatives except ethacrynic acid.",
    "Give ethacrynic acid to a patient allergic to sulfonamide.",
    "Loop diuretics raise urinary sodium, potassium, calcium, magnesium and chloride.",
    "Loop diuretics cause hypokalemia, alkalosis, hypomagnesemia and hyperuricemia.",
    "Alkalosis follows volume loss, RAAS activation and aldosterone driven hydrogen secretion.",
    "Hyperuricemia follows volume depletion that enhances proximal urate reabsorption.",
    "Loop diuretics are first choice in acute pulmonary edema and heart failure.",
    "They are used in acute kidney injury to help lower potassium.",
    "Hypercalcemia is treated with furosemide plus saline infusion.",
    "Saline is essential or the proximal tubule reabsorbs calcium again.",
    "Loop diuretics help hyperkalemia by raising distal sodium delivery.",
    "Bumetanide is investigational in autism spectrum disorder.",
    "Ototoxicity is the classic loop diuretic toxicity.",
    "Gout is a relative contraindication to loop diuretics.",
    "Loop diuretics reduce lithium clearance and risk lithium toxicity.",
    "Loop diuretics with ACE inhibitors cause marked hypotension.",
    "Loop diuretics raise digoxin toxicity through hypokalemia.",
    "Thiazides are chlorothiazide, hydrochlorothiazide, chlorthalidone, indapamide and bendroflumethiazide.",
    "Thiazides block the NCC cotransporter in the distal convoluted tubule.",
    "Thiazides cause natriuresis with hypokalemic alkalosis.",
    "Thiazides lower urinary calcium and raise blood calcium.",
    "Volume contraction raises proximal passive calcium reabsorption.",
    "Lower intracellular sodium strengthens basolateral sodium calcium exchange.",
    "Never give a thiazide to a patient with hypercalcemia.",
    "Hypomagnesemia is more severe with thiazides than with loop diuretics.",
    "Thiazides cause hyperuricemia by volume depletion and by competing at the OAT transporter.",
    "Thiazides are the diuretics most associated with gout.",
    "Thiazides are less effective than loop diuretics when GFR falls below thirty to forty.",
    "Indapamide and bendroflumethiazide still work at low GFR.",
    "Chlorthalidone is the drug of choice for hypertension because it lasts longer.",
    "Thiazides treat idiopathic hypercalciuria and prevent calcium stones.",
    "Thiazides treat nephrogenic diabetes insipidus by volume contraction.",
    "Thiazides cause hyperglycemia and hyperlipidemia.",
    "Thiazides raise total cholesterol and LDL by five to fifteen percent.",
    "Bendroflumethiazide carries a skin cancer signal.",
    "Potassium sparing diuretics oppose aldosterone in the collecting tubule.",
    "All potassium sparing diuretics cause hyperkalemia.",
    "The three mechanisms are receptor blockade, ENaC blockade and synthase inhibition.",
    "Spironolactone and eplerenone block the mineralocorticoid receptor.",
    "Finerenone gives cardioprotection and esaxerenone lowers albuminuria.",
    "Amiloride and triamterene block the epithelial sodium channel directly.",
    "Trimethoprim acts like triamterene and also causes hyperkalemia.",
    "Baxdrostat inhibits aldosterone synthase with one hundred to one selectivity.",
    "Spironolactone causes gynecomastia and reduced libido through androgen receptor binding.",
    "Eplerenone is more selective and has fewer sex hormone effects.",
    "Triamterene has a shorter half life than amiloride.",
    "ENaC blockade works downstream of aldosterone.",
    "Potassium sparing diuretics treat primary hyperaldosteronism or Conn syndrome.",
    "They are the drugs of choice for resistant hypertension.",
    "They are used in heart failure, cirrhosis with ascites and nephrotic syndrome.",
    "They are added to loop or thiazide therapy to correct hypokalemia.",
    "Spironolactone is used for acne, hirsutism and polycystic ovary syndrome.",
    "Existing hyperkalemia contraindicates potassium sparing therapy.",
    "ACE inhibitors, ARBs, aliskiren, beta blockers and NSAIDs add to hyperkalemia risk.",
    "CYP three A four inhibitors raise eplerenone levels.",
    "Erythromycin, fluconazole and grapefruit juice are the named inhibitors.",
    "Triamterene with indomethacin has caused acute renal failure.",
    "Triamterene can precipitate and contribute to nephrolithiasis.",
    "Osmotic diuretics are mannitol, glycerin, isosorbide and urea.",
    "Osmotic diuretics work mainly in the descending limb.",
    "They are filtered, poorly reabsorbed and hold water in the lumen.",
    "Mannitol first pulls water out of cells and expands extracellular fluid.",
    "That expansion can decompensate heart failure before diuresis begins.",
    "Mannitol lowers intracranial and intraocular pressure.",
    "Mannitol promotes excretion of nephrotoxic substances such as cisplatin.",
    "The mannitol test dose is twelve point five grams intravenously.",
    "The target urine flow is over fifty millilitres per hour for three hours.",
    "Mannitol causes dilutional hyponatremia early and hypernatremia later.",
    "Mannitol can cause hyperkalemia by shifting potassium out of cells.",
    "Vasopressin and desmopressin are the ADH agonists.",
    "They activate V two receptors and concentrate the urine.",
    "Desmopressin treats central diabetes insipidus.",
    "Water intoxication is the main hazard of ADH agonists.",
    "Avoid ADH agonists in renal failure and use caution in angina and heart failure.",
    "The vaptans give free water excretion without natriuresis.",
    "Aquaresis means water loss without sodium loss.",
    "Conivaptan and tolvaptan directly antagonize vasopressin signalling.",
    "Demeclocycline and lithium blunt the renal response to ADH.",
    "Lithium and demeclocycline are the non selective ADH antagonists.",
    "Conivaptan blocks V one a and V two receptors.",
    "Tolvaptan, lixivaptan, mozavaptan and satavaptan are V two selective.",
    "Tolvaptan is the drug of choice for SIADH.",
    "Water restriction remains the main management for SIADH.",
    "Intravenous conivaptan is the drug of choice in heart failure.",
    "Tolvaptan is the drug of choice in autosomal dominant polycystic kidney disease.",
    "Vaptans cause dry mouth, thirst, hypotension and nephrogenic diabetes insipidus.",
    "Tolvaptan causes hypotension and raised liver function tests.",
    "Demeclocycline is avoided in liver disease.",
    "Never give tolvaptan in nephrogenic diabetes insipidus.",
    "Lithium itself can cause nephrogenic diabetes insipidus.",
    "Amiloride is the diuretic of choice for lithium induced diabetes insipidus.",
    "Loop diuretics are the drug of choice in heart failure edema.",
    "Thiazides are ineffective in renal failure when GFR is under thirty.",
    "Acetazolamide is avoided in renal failure because it worsens acidosis.",
    "Spironolactone or eplerenone is the choice in hepatic cirrhosis.",
    "Vaptans are avoided in cirrhosis because they raise transaminases.",
    "Spironolactone is the choice in idiopathic edema.",
    "Hydrochlorothiazide is the choice in hypertension and in calcium stones.",
    "Furosemide is the choice in congestive heart failure and acute pulmonary edema.",
    "Furosemide is the choice in idiopathic hypercalcemia.",
    "Hydrochlorothiazide is the choice in nephrogenic diabetes insipidus.",
    "Spironolactone is the choice in hirsutism and polycystic ovary syndrome.",
    "Carbonic anhydrase inhibitors act in the proximal tubule and cause acidosis.",
    "Loop diuretics act in the thick ascending limb and cause alkalosis.",
    "Thiazides act in the distal tubule and cause alkalosis with hypercalcemia.",
    "Potassium sparing agents act in the collecting tubule and cause hyperkalemia with acidosis.",
    "Table number eight prints the proximal tubule for thiazides but means the distal tubule.",
    "Three diuretic classes cause hypokalemia and only potassium sparing agents cause hyperkalemia.",
    "Thiazides are the only class that raises blood calcium.",
    "Acetazolamide treats edema when metabolic alkalosis must be corrected at the same time.",
    "Ethacrynic acid is both the non sulfonamide loop diuretic and the most ototoxic.",
    "Hyperkalemia from potassium sparing agents can present as bradycardia.",
    "Lecturer Doctor Aileen Icban discussed Module twenty two Diuretics on September twenty nine, two thousand and twenty six.",
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
  {q:"Which cotransporter is the main carrier of the proximal convoluted tubule?", lvl:1, opts:["The sodium potassium two chloride carrier known as NKCC2", "The sodium hydrogen exchanger three, NHE3", "The sodium chloride cotransporter known as NCC", "The epithelial sodium channel known as ENaC"], a:1, r:"Main cotransporter: the sodium hydrogen exchanger 3, NHE3 (Sec. III)."},
  {q:"What fraction of filtered sodium is reabsorbed in the proximal convoluted tubule?", lvl:1, opts:["About one quarter of the filtered load", "About one tenth of the filtered load", "Essentially none of the filtered load", "`65%`"], a:3, r:"`65%` of sodium is reabsorbed, as well as bicarbonate and glucose (Sec. III)."},
  {q:"What fraction of filtered sodium bicarbonate is reabsorbed proximally?", lvl:1, opts:["`85%`", "About half of the filtered bicarbonate", "About one fifth of the filtered bicarbonate", "None, because bicarbonate is not reabsorbed"], a:0, r:"**`85%` of filtered sodium bicarbonate** is reabsorbed in the PCT (Sec. III)."},
  {q:"How much filtered glucose and amino acid is reabsorbed in the proximal tubule?", lvl:1, opts:["Roughly two thirds of the filtered load", "Roughly one third of the filtered load", "Only the glucose, and none of the amino acids", "`100%`"], a:3, r:"**`100%` of filtered glucose and amino acids** (Sec. III)."},
  {q:"The osmolality of proximal tubular fluid compared with plasma is best described as what?", lvl:1, opts:["Markedly hypoosmolar compared with the plasma", "Isoosmolar", "Markedly hyperosmolar compared with the plasma", "Variable, depending entirely on the ADH level"], a:1, r:"Water is also reabsorbed and has the same osmolality as the plasma, so the PCT is ISOOSMOLAR fluid (Sec. III)."},
  {q:"Into how many segments is the proximal convoluted tubule divided?", lvl:1, opts:["Two segments, a luminal and a basolateral one", "`3`", "Four segments, labelled S1 through S4", "It has no recognised segmental divisions"], a:1, r:"The PCT is divided into `3` segments: S1, S2 and S3 (Sec. III)."},
  {q:"In which proximal segment are most drugs and uric acid handled?", lvl:1, opts:["S2", "S1, the first part just beyond the glomerulus", "S3, the straight part entering the medulla", "Equally across all three of the segments"], a:0, r:"Most of the drugs are absorbed in the S2 segment, including uric acid (Sec. III)."},
  {q:"Which enzyme dehydrates carbonic acid into water and carbon dioxide in the tubular lumen?", lvl:1, opts:["Aldosterone synthase, also called CYP11b2", "Carbonic anhydrase", "The sodium potassium ATPase of the basolateral side", "Angiotensin converting enzyme in the brush border"], a:1, r:"Carbonic acid is dehydrated by carbonic anhydrase to form water and carbon dioxide (Sec. III)."},
  {q:"Which limb of the loop of Henle is freely permeable to water?", lvl:1, opts:["The descending limb", "The thin ascending limb of the loop", "The thick ascending limb of the loop", "None of the limbs of the loop of Henle"], a:0, r:"**Descending limb: water-permeable**, so the ultrafiltrate concentrates (Sec. IV)."},
  {q:"Which segment of the nephron is called the diluting segment?", lvl:1, opts:["The proximal convoluted tubule and its S2 part", "The descending limb of the loop of Henle", "The thick ascending limb", "The collecting duct under the influence of ADH"], a:2, r:"The thick ascending limb is water-impermeable, the diluting segment (Sec. IV)."},
  {q:"Which carrier is blocked by loop diuretics in the thick ascending limb?", lvl:1, opts:["NKCC2", "NCC, the sodium chloride cotransporter", "NHE3, the sodium hydrogen exchanger", "ENaC, the epithelial sodium channel"], a:0, r:"Cotransporter: NKCC2, the sodium, potassium and two chloride carrier (Sec. IV)."},
  {q:"How many ions in total does NKCC2 move in one cycle?", lvl:1, opts:["Four, which are two cations and two anions", "Two, which are one cation and one anion", "Three, which are two cations and one anion", "Five, which are three cations and two anions"], a:0, r:"Sodium will be reabsorbed with potassium and two chloride, so two different cations and two anions in total (Sec. IV)."},
  {q:"Through which channel does potassium recycle into the lumen of the thick ascending limb?", lvl:1, opts:["ROMK", "ENaC, the epithelial sodium channel of the principal cell", "TRPV5, the calcium channel of the distal tubule", "AQP2, the aquaporin of the collecting duct"], a:0, r:"Potassium will be secreted through the ROMK channel (Sec. IV)."},
  {q:"What does the lumen-positive potential of the thick ascending limb drive?", lvl:1, opts:["Paracellular reabsorption of magnesium and calcium", "Paracellular secretion of sodium and chloride ions", "Transcellular reabsorption of glucose and amino acids", "Insertion of aquaporin channels into the membrane"], a:0, r:"The increase in positive potential drives magnesium and calcium to be reabsorbed (Sec. IV)."},
  {q:"What fraction of filtered sodium is actively reabsorbed in the loop of Henle?", lvl:1, opts:["Roughly `60` to `70%` of the filtered load", "Roughly `2` to `5%` of the filtered load", "Essentially none of the filtered sodium load", "`15` to `25%`"], a:3, r:"`15` to `25%` of filtered sodium, potassium and chloride is actively reabsorbed (Sec. IV)."},
  {q:"Which prostaglandin blunts sodium reabsorption in the thick ascending limb?", lvl:1, opts:["PGD2, which is released mainly from mast cells", "TXA2, which is the platelet thromboxane", "PGE2", "PGF2a, which acts mainly on uterine muscle"], a:2, r:"PGE2 blunts sodium reabsorption in the thick ascending limb of Henle (Sec. V)."},
  {q:"Why do NSAIDs reduce the effect of loop diuretics?", lvl:1, opts:["They block cyclooxygenase and so block prostaglandin synthesis", "They bind the loop diuretic itself in the gut lumen", "They block NKCC2 at a second, allosteric binding site", "They prevent the loop diuretic from being secreted at all alone"], a:0, r:"NSAIDs, or any drug that blocks cyclooxygenase or prostaglandin synthesis, will interfere with loop diuretic activity (Sec. V)."},
  {q:"Which structure senses distal sodium chloride delivery in tubuloglomerular feedback?", lvl:1, opts:["The juxtaglomerular cell of the efferent arteriole", "The macula densa", "The podocyte of the glomerular capillary tuft", "The intercalated cell of the collecting duct"], a:1, r:"An increase in sodium in the ascending loop is detected by the macula densa (Sec. VI)."},
  {q:"When distal sodium chloride delivery is HIGH, what happens to the afferent arteriole?", lvl:1, opts:["It dilates, so renal blood flow and GFR both rise", "It constricts, so renal blood flow and GFR fall", "It is unaffected, because only the efferent tone changes", "It constricts, but the GFR paradoxically rises sharply"], a:1, r:"Adenosine activates A1 receptors, the afferent arteriole constricts, so renal blood flow and glomerular pressure fall (Sec. VI)."},
  {q:"Which mediator rises when distal sodium chloride delivery is LOW?", lvl:1, opts:["Renin, along with nitric oxide and PGE2", "Adenosine, acting at the A1 receptor", "Thromboxane A2, from the platelet pathway", "Aldosterone, released from the macula densa"], a:0, r:"Adenosine falls while nitric oxide and PGE2 rise; renin release increases and activates the RAAS (Sec. VI)."},
  {q:"Which cotransporter is found in the distal convoluted tubule?", lvl:1, opts:["NKCC2, the carrier of the thick ascending limb", "NCC", "NHE3, the exchanger of the proximal tubule", "ROMK, the potassium recycling channel"], a:1, r:"**Cotransporter: NCC, the sodium chloride cotransporter** (Sec. VII)."},
  {q:"Which hormone controls calcium reabsorption in the distal convoluted tubule?", lvl:1, opts:["Aldosterone from the adrenal zona glomerulosa", "Parathyroid hormone", "Antidiuretic hormone from the posterior pituitary", "Atrial natriuretic peptide from the cardiac atria"], a:1, r:"Parathyroid hormone receptors are present in the DCT, and they are responsible for the reabsorption of calcium (Sec. VII)."},
  {q:"Which cell of the collecting tubule carries ENaC and the aldosterone receptor?", lvl:1, opts:["The intercalated cell of the collecting tubule", "The macula densa cell of the juxtaglomerular body", "The mesangial cell within the glomerular tuft", "The principal cell"], a:3, r:"Principal cell: has the ENaC, the epithelial sodium channel, and an aldosterone receptor (Sec. VIII)."},
  {q:"What does the intercalated cell of the collecting tubule exchange?", lvl:1, opts:["Sodium for potassium across the luminal side", "Calcium for magnesium at the basolateral side", "Bicarbonate for chloride", "Glucose for sodium across the brush border"], a:2, r:"Intercalated cell: this is where bicarbonate is exchanged for chloride (Sec. VIII)."},
  {q:"Which receptor does ADH use to make the collecting duct permeable to water?", lvl:1, opts:["V2", "V1a, found on vascular smooth muscle cells", "V1b, found in the anterior pituitary gland", "The mineralocorticoid receptor in the cytoplasm"], a:0, r:"ADH binds the V2 receptor on the basolateral membrane, which raises cAMP, which inserts aquaporin-2 (Sec. IX)."},
  {q:"Which second messenger carries the V2 receptor signal?", lvl:1, opts:["Inositol trisphosphate and diacylglycerol", "cAMP", "Cyclic GMP generated by guanylyl cyclase", "Calcium released from the mitochondrial store"], a:1, r:"It raises cAMP, which inserts aquaporin-2 into the luminal membrane (Sec. IX)."},
  {q:"Which aquaporin is inserted into the luminal membrane by ADH?", lvl:1, opts:["AQP2", "AQP3, which sits on the basolateral side", "AQP4, which sits on the basolateral side", "AQP1, which is found in the descending limb"], a:0, r:"cAMP inserts aquaporin-2 into the luminal membrane (Sec. IX)."},
  {q:"Which vasopressin receptor mediates vasoconstriction?", lvl:1, opts:["V2, the one found on the collecting duct", "V1b, the one found in the pituitary gland", "The atrial natriuretic peptide receptor", "V1a"], a:3, r:"V1a, on vascular smooth muscle: vasoconstriction, so vasopressin raises blood pressure (Sec. IX)."},
  {q:"Which natriuretic peptide is given as the drug nesiritide?", lvl:1, opts:["BNP", "ANP, the atrial natriuretic peptide", "CNP, the C-type natriuretic peptide", "Urodilatin, the renal natriuretic peptide"], a:0, r:"BNP, brain natriuretic peptide, from the ventricles: nesiritide (Sec. X)."},
  {q:"Which natriuretic peptide is given as the drug carperitide?", lvl:1, opts:["ANP", "BNP, the brain natriuretic peptide", "CNP, the C-type natriuretic peptide", "Urodilatin, which comes from the kidney"], a:0, r:"ANP, atrial natriuretic peptide, from the atria: carperitide (Sec. X)."},
  {q:"Where does urodilatin come from?", lvl:1, opts:["The atria of the heart on stretch", "The ventricles of the heart on stretch", "The kidney itself", "The endothelium and the nervous system"], a:2, r:"Urodilatin: the kidney itself, a renal form of ANP (Sec. X)."},
  {q:"What are the triggers for release of ANP and BNP?", lvl:1, opts:["A fall in plasma osmolality sensed by the hypothalamus in every patient", "A rise in serum potassium sensed by the adrenal cortex", "A fall in distal sodium chloride at the macula densa", "Cardiac distension, sympathetic stimulation and angiotensin II"], a:3, r:"The triggers are cardiac distension, sympathetic stimulation and angiotensin II (Sec. X)."},
  {q:"What do carbonic anhydrase inhibitors actually block?", lvl:1, opts:["The enzyme carbonic anhydrase, not the exchanger itself", "The sodium hydrogen exchanger directly at its luminal face", "The basolateral sodium potassium ATPase of the tubular cell", "The sodium bicarbonate cotransporter on the blood side"], a:0, r:"The drug does not block the exchanger itself; instead it blocks the enzyme, carbonic anhydrase (Sec. XIII)."},
  {q:"What percentage of bicarbonate reabsorption is inhibited by acetazolamide?", lvl:1, opts:["Essentially all of the filtered bicarbonate", "`45%`", "Around `10%` of the filtered bicarbonate", "Around `90%` of the filtered bicarbonate"], a:1, r:"The overall effect of acetazolamide is `45%` inhibition of bicarbonate reabsorption (Sec. XIII)."},
  {q:"Where are carbonic anhydrase inhibitors excreted?", lvl:1, opts:["By filtration alone at the glomerular basement membrane", "By biliary excretion after conjugation in the liver", "By secretion in the collecting duct intercalated cell", "By secretion in the proximal tubule S2 segment"], a:3, r:"Well absorbed after oral administration and excreted by secretion in the proximal tubule S2 segment (Sec. XIII)."},
  {q:"Why does the diuretic effect of carbonic anhydrase inhibitors fade over several days?", lvl:1, opts:["The drug is progressively destroyed by hepatic metabolism", "Carbonic anhydrase is rapidly resynthesised in the tubule cell", "Downstream nephron segments reabsorb the solutes the PCT lost", "The kidney stops secreting the drug into the tubular lumen"], a:2, r:"The block is in the PCT, but other solutes would pass on the different parts of the nephron, so efficacy decreases over several days (Sec. XIII)."},
  {q:"Which letters end the names of the carbonic anhydrase inhibitors?", lvl:1, opts:["GLIFLOZIN, as in the glucose transport blockers", "VAPTAN, as in the vasopressin blocking agents", "MIDE", "RENONE, as in the newer aldosterone blockers"], a:2, r:'**The "-MIDE" drugs: acetazolamide, brinzolamide, dorzolamide, dichlorphenamide and methazolamide** (Sec. XIII).'},
  {q:"Which drug is the prototype carbonic anhydrase inhibitor?", lvl:1, opts:["Dorzolamide, which is used as eye drops", "Acetazolamide", "Methazolamide, which is given by mouth", "Dichlorphenamide, which is given by mouth"], a:1, r:"Acetazolamide is the prototype (Sec. XIII)."},
  {q:"Which carbonic anhydrase inhibitors are used topically for glaucoma?", lvl:1, opts:["Dorzolamide and brinzolamide", "Dichlorphenamide and methazolamide by mouth", "Acetazolamide and furosemide in combination", "Ethacrynic acid and bumetanide in combination"], a:0, r:"Topical: dorzolamide, brinzolamide, commonly prescribed (Sec. XV)."},
  {q:"What acid-base disturbance do carbonic anhydrase inhibitors cause?", lvl:1, opts:["Hyperchloremic metabolic acidosis", "Hypochloremic metabolic alkalosis of the usual kind", "A primary respiratory alkalosis with compensation", "A high anion gap metabolic acidosis from lactate"], a:0, r:"There would be a significant loss of bicarbonate, leading to hyperchloremic metabolic acidosis (Sec. XIII)."},
  {q:"Which urinary ions rise with carbonic anhydrase inhibition?", lvl:1, opts:["Only bicarbonate, with all other ions unchanged", "Chloride alone, with the other ions all falling", "Magnesium and calcium alone, as in the loop drugs alone", "Sodium, potassium, calcium, bicarbonate and phosphate"], a:3, r:"Raised sodium, potassium, calcium, bicarbonate and phosphate levels in the urine (Sec. XIII)."},
  {q:"What does the GUMA mnemonic stand for?", lvl:1, opts:["Glaucoma, urinary alkalinization, metabolic alkalosis, acute mountain sickness", "Gout, uremia, myopathy and acute mountain sickness", "Glaucoma, uremia, metabolic acidosis and anuria", "Gout, urolithiasis, metabolic alkalosis and ascites at any dose in every patient"], a:0, r:"Mnemonic: GUMA, for glaucoma, urinary alkalinization, metabolic alkalosis and acute mountain sickness (Sec. XV)."},
  {q:"Why do carbonic anhydrase inhibitors lower intraocular pressure?", lvl:1, opts:["They constrict the vessels supplying the ciliary body directly", "They open the trabecular meshwork and improve outflow", "Less bicarbonate secretion means less aqueous humor formation", "They draw water out of the vitreous by an osmotic effect"], a:2, r:"Less bicarbonate secretion gives less aqueous humor formation, so the intraocular pressure falls (Sec. XV)."},
  {q:"Which weak acids are eliminated faster when the urine is alkalinized?", lvl:1, opts:["Amphetamine and the other weak bases", "Lithium and the other monovalent cations", "Digoxin and the other cardiac glycosides", "Cystine and uric acid"], a:3, r:"Reduced tubular hydrogen secretion alkalinizes urine and enhances elimination of weak acids such as cystine and uric acid (Sec. XV)."},
  {q:"Why does acetazolamide help in CSF leakage?", lvl:1, opts:["Bicarbonate is necessary for CSF formation, so less CSF is made", "It seals the dural defect through which the fluid escapes", "It raises the systemic blood pressure and so opposes the leak alone", "It increases absorption of CSF at the arachnoid granulations"], a:0, r:"Bicarbonate is necessary for CSF formation, so decreased CSF formation means decreased CSF leakage and decreased signs and symptoms (Sec. XV)."},
  {q:"Which kind of renal stone is caused by carbonic anhydrase inhibitors?", lvl:1, opts:["Uric acid stones from the acidified urine", "Cystine stones from a transport defect", "Calcium and phosphate stones", "Struvite stones from a urea-splitting organism"], a:2, r:"Calcium and phosphate renal stones, due to alkalinization of urine (Sec. XVI)."},
  {q:"Why do carbonic anhydrase inhibitors cause hyperammonemia?", lvl:1, opts:["Urinary ammonium excretion is reduced when the urine is alkaline", "The liver is directly inhibited from making urea by the drug alone", "The gut flora are stimulated to produce much more ammonia", "Protein catabolism in muscle rises sharply during treatment"], a:0, r:"When carbonic anhydrase inhibitors are given, excretion of ammonium is reduced; alkalinization increases the conversion of ammonia to ammonium (Sec. XVI)."},
  {q:"What happens when salicylates are given with a carbonic anhydrase inhibitor?", lvl:1, opts:["The diuretic effect is completely abolished within hours", "Drug accumulation, CNS toxicity and severe metabolic acidosis", "The salicylate level falls far below the therapeutic range alone", "A severe metabolic alkalosis develops instead of acidosis"], a:1, r:"Concurrent salicylates may cause carbonic anhydrase inhibitor accumulation, CNS toxicity and severe metabolic acidosis (Sec. XVI)."},
  {q:"What does SGLT2 normally reabsorb?", lvl:1, opts:["Most of the bicarbonate in the ultrafiltrate", "Most of the glucose in the ultrafiltrate", "Most of the magnesium in the ultrafiltrate", "Most of the uric acid in the ultrafiltrate"], a:1, r:"**SGLT2 reabsorbs most glucose in the ultrafiltrate** (Sec. XVII)."},
  {q:"About what proportion of filtered glucose is reclaimed through the SGLT2 pathway?", lvl:1, opts:["Roughly one half of the filtered glucose", "Roughly one quarter of the filtered glucose", "`90%`", "Essentially none, since glucose is not filtered"], a:2, r:"About `90%` of filtered glucose is normally reclaimed through this pathway (Sec. XVII)."},
  {q:"By how much may blood glucose be reduced by SGLT2 inhibitors?", lvl:1, opts:["By about `5` to `10%` at the most", "`40` to `50%`", "By more than `90%` within a single day", "Not at all, since they only act on sodium"], a:1, r:"`40` to `50%` of blood glucose may be reduced (Sec. XVII)."},
  {q:"Do SGLT2 inhibitors cause hypoglycemia?", lvl:1, opts:["No, they do not cause hypoglycemia", "Yes, severe hypoglycemia is the main hazard", "Yes, but only when combined with metformin", "Yes, in every patient with normal renal function"], a:0, r:"**It would not cause hypoglycemia** (Sec. XVII)."},
  {q:"What happens to urinary potassium with an SGLT2 inhibitor?", lvl:1, opts:["It rises more than with any other diuretic", "It rises as much as with a loop diuretic", "It does not increase", "It falls far below the normal daily output"], a:2, r:"Potassium does not increase; most of the sodium would be reabsorbed in the sodium hydrogen exchanger (Sec. XVII)."},
  {q:"What does the urinalysis typically show on an SGLT2 inhibitor?", lvl:1, opts:["Protein plus `3` with no glucose at all present", "Glucose plus `3` or plus `4` with negative protein", "Both glucose and protein strongly positive always", "Neither glucose nor protein, because both are reabsorbed"], a:1, r:"In urinalysis: glucose plus `3` or plus `4`; protein negative, unless there is a renal problem (Sec. XVII)."},
  {q:"Which receptor does angiotensin II use to raise SGLT2 expression?", lvl:1, opts:["The AT1 receptor", "The AT2 receptor of the vascular wall", "The mineralocorticoid receptor of the cytoplasm", "The V2 vasopressin receptor of the collecting duct"], a:0, r:"Angiotensin II increases SGLT2 expression through AT1 receptors (Sec. XVII)."},
  {q:"What are the characteristic adverse effects of SGLT2 inhibitors?", lvl:1, opts:["Urinary tract and fungal infections from the glucosuria", "Severe ototoxicity with tinnitus and vertigo", "Gynecomastia and menstrual irregularity in most users alone", "Hyperkalemia with a metabolic acidosis in most users"], a:0, r:"Since it causes glucosuria, it can lead to UTIs and fungal infections (Sec. XVII)."},
  {q:"Which letters end the names of the SGLT2 inhibitors?", lvl:1, opts:["MIDE, as in the carbonic anhydrase blockers", "VAPTAN, as in the vasopressin blocking agents", "GLIFLOZIN", "THIAZIDE, as in the distal tubule blockers"], a:2, r:"**Dapagliflozin, ipragliflozin, canagliflozin, empagliflozin and ertugliflozin** (Sec. XVII)."},
  {q:"Why are loop diuretics called high-ceiling diuretics?", lvl:1, opts:["They are effective only at very high plasma concentrations alone", "They raise the ceiling of the glomerular filtration rate", "They block a high-capacity pathway in the thick ascending limb", "They act at the highest point of the nephron anatomically"], a:2, r:"Block a high-capacity pathway: NKCC2 inhibition sharply increases downstream sodium delivery (Sec. XVIII)."},
  {q:"Which loop diuretic is NOT a sulfonamide derivative?", lvl:1, opts:["Furosemide, the most commonly used agent", "Bumetanide, the most potent of the group", "Torsemide, the longest acting of the group", "Ethacrynic acid"], a:3, r:"All drugs are sulfonamide derivatives except for ethacrynic acid (Sec. XVIII)."},
  {q:"Which urinary ions rise on a loop diuretic?", lvl:1, opts:["Only sodium and chloride, with the others unchanged", "Sodium, potassium, calcium, magnesium and chloride", "Only bicarbonate and phosphate, as in acetazolamide", "Calcium falls while all the other ions rise together"], a:1, r:"Urine levels in patients receiving loop diuretics: sodium, potassium, calcium and magnesium are all increased (Sec. XIX)."},
  {q:"What acid-base disturbance follows loop diuretic use?", lvl:1, opts:["Hyperchloremic metabolic acidosis as with acetazolamide", "Metabolic alkalosis", "A high anion gap metabolic acidosis from ketones", "A primary respiratory acidosis from hypoventilation"], a:1, r:"Alkalosis: increased sodium and water excretion lowers blood volume, which activates the RAAS, raising aldosterone and driving potassium and hydrogen secretion (Sec. XIX)."},
  {q:"Why does a loop diuretic cause hypomagnesemia?", lvl:1, opts:["Magnesium is actively pumped into the urine by the drug in every patient", "Magnesium absorption from the gut is completely blocked", "Magnesium is shifted from the blood into the cells", "The lumen-positive potential is lost, so magnesium is not reabsorbed"], a:3, r:"Decreased positive potential means magnesium will not be reabsorbed into the blood (Sec. XIX)."},
  {q:"Why does a loop diuretic cause hyperuricemia?", lvl:1, opts:["The drug directly inhibits uric acid secretion in the gut", "It increases purine synthesis in the liver substantially", "It competes with urate at the glomerular filtration barrier", "Volume depletion enhances proximal urate reabsorption"], a:3, r:"**Volume depletion enhances proximal urate reabsorption** (Sec. XXI)."},
  {q:"What is the strongest indication for a loop diuretic?", lvl:1, opts:["Mild essential hypertension in an otherwise well patient", "Prevention of recurrent calcium-containing renal stones", "Symptomatic volume overload requiring rapid decongestion", "Long term control of idiopathic hypercalciuria in a child"], a:2, r:"The strongest indication is symptomatic volume overload requiring rapid decongestion (Sec. XX)."},
  {q:"Which two things are given together to treat hypercalcemia?", lvl:1, opts:["Furosemide and a saline infusion", "Hydrochlorothiazide and a saline infusion", "Acetazolamide and a potassium supplement", "Spironolactone and an infusion of mannitol"], a:0, r:"Hypercalcemia with saline: a loop diuretic increases urinary calcium excretion after volume restoration (Sec. XX)."},
  {q:"Which anions can loop diuretics help excrete?", lvl:1, opts:["Phosphate, sulfate and nitrate ions", "Bromide, fluoride and iodide", "Only chloride, and no other anion at all", "Bicarbonate alone, as acetazolamide does"], a:1, r:"Selected anion interactions: can enhance excretion of bromide, fluoride and iodide (Sec. XX)."},
  {q:"Which loop diuretic is being investigated in autism spectrum disorder?", lvl:1, opts:["Furosemide, the most widely used agent", "Ethacrynic acid, the non-sulfonamide agent", "Torsemide, the longest acting of the group", "Bumetanide"], a:3, r:"Specialist and investigational: bumetanide in autism spectrum disorder (Sec. XX)."},
  {q:"Which toxicity is characteristic of loop diuretics and not of thiazides?", lvl:1, opts:["Hyperuricemia leading to an attack of gout", "Hypokalemia with a metabolic alkalosis", "Hyperglycemia and a rise in serum lipids", "Ototoxicity"], a:3, r:"Ototoxicity: inner ear ion transport is disrupted, and the risk rises with high exposure (Sec. XXI)."},
  {q:"What is the effect of a loop diuretic on lithium?", lvl:1, opts:["Clearance increases, so lithium levels fall below therapeutic alone", "Lithium is unaffected, because it is not handled renally", "Lithium binds the diuretic and both drugs are inactivated", "Clearance decreases, so lithium can accumulate to toxic levels"], a:3, r:"Lithium: clearance decreases; reduced renal lithium elimination increases the risk of accumulation and toxicity (Sec. XXI)."},
  {q:"Why does a loop diuretic increase digoxin toxicity?", lvl:1, opts:["Hypokalemia leaves less potassium competing with digoxin", "It raises the absorption of digoxin from the small intestine", "It displaces digoxin from its plasma protein binding sites", "It inhibits the hepatic metabolism of digoxin substantially"], a:0, r:"Diuretic-induced hypokalemia leaves less potassium competing with digoxin at the sodium potassium ATPase (Sec. XXI)."},
  {q:"Which of these is a thiazide diuretic?", lvl:1, opts:["Chlorthalidone", "Bumetanide, which acts on the loop of Henle", "Acetazolamide, which acts in the proximal tubule", "Amiloride, which acts on the collecting tubule"], a:0, r:"**Chlorothiazide, hydrochlorothiazide, chlorthalidone, indapamide and bendroflumethiazide** (Sec. XXII)."},
  {q:"What happens to urinary calcium on a thiazide?", lvl:1, opts:["It rises sharply above the normal daily output", "It falls", "It stays exactly the same as before treatment", "It rises at first and then falls after some weeks"], a:1, r:"Table No. 3: urine shows raised sodium, potassium and chloride, with LOWERED calcium (Sec. XXIII)."},
  {q:"What happens to blood calcium on a thiazide?", lvl:1, opts:["It falls below the normal reference range", "It is completely unchanged by the treatment", "It falls at first and then rises after some weeks", "It rises"], a:3, r:"Blood chemistry on a thiazide: low potassium, alkalosis, RAISED calcium, and raised uric acid (Sec. XXIII)."},
  {q:"Which basolateral carrier is strengthened when a thiazide lowers cell sodium?", lvl:1, opts:["The sodium potassium two chloride carrier", "The sodium calcium exchanger", "The sodium hydrogen exchanger three", "The sodium glucose cotransporter two"], a:1, r:"NCC blockade lowers intracellular sodium, strengthening basolateral sodium calcium exchange and increasing calcium reabsorption (Sec. XXIII)."},
  {q:"What are the two mechanisms of thiazide-induced hyperuricemia?", lvl:1, opts:["Volume depletion and competition with the OAT transporter", "Increased purine synthesis and reduced gut excretion", "Direct glomerular damage and reduced urate filtration", "Reduced hepatic metabolism and increased bone turnover alone"], a:0, r:"Two mechanisms: volume depletion enhances uric acid reabsorption, and the drug competes with the OAT transporter (Sec. XXIII)."},
  {q:"Below which eGFR do most thiazides lose their effect?", lvl:1, opts:["`30` to `40` mL per minute", "Below `80` mL per minute in most patients", "Below `10` mL per minute in most patients", "They never lose effect at any level of eGFR"], a:0, r:"Less effective than loop diuretics, especially at low GFR under `30` to `40` (Sec. XXIV)."},
  {q:"Which two thiazide-type agents still work at low GFR?", lvl:1, opts:["Chlorothiazide and hydrochlorothiazide", "Chlorthalidone and hydrochlorothiazide", "Indapamide and bendroflumethiazide", "Acetazolamide and dichlorphenamide"], a:2, r:"Less effective at low GFR EXCEPT for indapamide and bendroflumethiazide (Sec. XXIV)."},
  {q:"Which thiazide is named as the drug of choice for hypertension?", lvl:1, opts:["Hydrochlorothiazide, the most widely prescribed", "Indapamide, which is used at low filtration rates", "Bendroflumethiazide, which has a skin cancer signal", "Chlorthalidone"], a:3, r:"The drug of choice for hypertension is chlorthalidone (Sec. XXXV)."},
  {q:"Why is a thiazide preferred to a loop diuretic in hypertension?", lvl:1, opts:["The thiazide effect lasts longer, so pressure is controlled for longer", "The thiazide is far more potent at removing sodium than a loop in every patient", "The loop diuretic does not lower blood pressure at any dose", "The loop diuretic cannot be given by mouth in most patients"], a:0, r:"The effects of loop diuretics are sudden and abrupt, while with a thiazide the effect is longer: mas matagal maco-control ang blood pressure (Sec. XXIV)."},
  {q:"By how much do thiazides raise total serum cholesterol and LDL?", lvl:1, opts:["By more than half of the baseline value", "`5` to `15%`", "By less than `1%`, which is not significant", "They lower cholesterol rather than raising it"], a:1, r:"Thiazides cause a `5` to `15%` increase in total serum cholesterol and low-density lipoproteins (Sec. XXV)."},
  {q:"Which thiazide carries a skin-cancer signal?", lvl:1, opts:["Bendroflumethiazide", "Chlorthalidone, the longest acting of the group", "Hydrochlorothiazide, the most commonly used", "Indapamide, which works at low filtration rates"], a:0, r:"Allergic and skin reactions: sulfonamide reactions and a skin-cancer signal with bendroflumethiazide (Sec. XXV)."},
  {q:"Which transporter do thiazides compete with, causing urate retention?", lvl:1, opts:["OATP1, the organic anion transporter", "NKCC2, in the thick ascending limb", "ENaC, in the collecting tubule cell alone", "AQP2, in the collecting duct lumen"], a:0, r:"Thiazides are the diuretics most associated with development of gout by competing with OATP1 (Sec. XXV)."},
  {q:"How do potassium-sparing diuretics prevent potassium secretion?", lvl:1, opts:["By blocking the ROMK channel of the thick ascending limb", "By increasing the lumen-negative potential of the collecting duct alone", "By stimulating the sodium potassium ATPase on the blood side", "By antagonizing the effects of aldosterone in the collecting tubules"], a:3, r:"Potassium-sparing diuretics prevent potassium secretion by antagonizing the effects of aldosterone in the collecting tubules (Sec. XXVI)."},
  {q:"What electrolyte abnormality do ALL potassium-sparing diuretics cause?", lvl:1, opts:["Hyperkalemia", "Hypokalemia, as the other classes do", "Hypercalcemia, as the thiazides do", "Hypomagnesemia, as the loop drugs do"], a:0, r:"**All of them would cause hyperkalemia** (Sec. XXVI)."},
  {q:"Which drugs block the mineralocorticoid receptor?", lvl:1, opts:["Amiloride and triamterene directly", "Acetazolamide and methazolamide", "Furosemide and ethacrynic acid", "Spironolactone and eplerenone"], a:3, r:"Drugs under this classification: spironolactone, eplerenone, and the non-steroidal antagonists (Sec. XXVI)."},
  {q:"Which drugs block luminal ENaC directly?", lvl:1, opts:["Spironolactone and eplerenone", "Amiloride and triamterene", "Finerenone and esaxerenone", "Tolvaptan and conivaptan"], a:1, r:"Drugs under this classification: amiloride and triamterene (Sec. XXVI)."},
  {q:"Which common antibiotic acts like triamterene and causes hyperkalemia?", lvl:1, opts:["Gentamicin, an aminoglycoside agent", "Trimethoprim", "Erythromycin, a macrolide antibiotic", "Fluconazole, an antifungal triazole"], a:1, r:"Trimethoprim has similar activity to triamterene and also causes hyperkalemia (Sec. XXVI)."},
  {q:"Which enzyme does baxdrostat inhibit?", lvl:1, opts:["CYP11b1, which is required for cortisol", "CYP3A4, which metabolises eplerenone", "Carbonic anhydrase of the proximal tubule", "Aldosterone synthase, which is CYP11b2"], a:3, r:"The newest class are the aldosterone synthase, or CYP11b2, inhibitors; baxdrostat is the best studied (Sec. XXVI)."},
  {q:"What is baxdrostat's selectivity for CYP11b2 over CYP11b1?", lvl:1, opts:["About `2` to `1`, which is modest", "`100` to `1`", "About `10` to `1`, which is moderate", "It has no selectivity between the two"], a:1, r:"Baxdrostat has `100` to `1` selectivity for CYP11b2 as compared with CYP11b1 (Sec. XXVI)."},
  {q:"Which mineralocorticoid antagonist causes gynecomastia?", lvl:1, opts:["Eplerenone, which is far more selective", "Spironolactone", "Finerenone, which is non-steroidal", "Esaxerenone, which lowers albuminuria"], a:1, r:"Spironolactone: slow onset, hepatic inactivation, androgen-receptor effects can cause gynecomastia and reduced libido (Sec. XXVII)."},
  {q:"Which non-steroidal mineralocorticoid antagonist is emphasized for cardioprotection?", lvl:1, opts:["Esaxerenone, which lowers albuminuria", "Eplerenone, which is a steroidal agent", "Finerenone", "Canrenone, which is a spironolactone metabolite"], a:2, r:"Non-steroidal options are emphasized for cardiorenal protection with finerenone (Sec. XXVII)."},
  {q:"Which non-steroidal mineralocorticoid antagonist is emphasized for reducing albuminuria?", lvl:1, opts:["Finerenone, which gives cardioprotection", "Spironolactone, which has androgen effects", "Esaxerenone", "Amiloride, which blocks ENaC directly"], a:2, r:"Non-steroidal options are emphasized for reduced albuminuria with esaxerenone in type 2 diabetes mellitus (Sec. XXVII)."},
  {q:"Which ENaC blocker has the shorter half-life and must be given more often?", lvl:1, opts:["Amiloride, which is the longer acting one", "Triamterene", "Spironolactone, which has a slow onset", "Eplerenone, which is given once each day"], a:1, r:"Triamterene has a shorter half-life, hence it is given more frequently than amiloride (Sec. XXVIII)."},
  {q:"What is the drug of choice for resistant hypertension?", lvl:1, opts:["A loop diuretic given at a high dose", "A carbonic anhydrase inhibitor by mouth", "A potassium-sparing diuretic", "An osmotic diuretic given intravenously"], a:2, r:"The drug of choice for resistant hypertension is potassium-sparing (Sec. XXIX)."},
  {q:"Which potassium-sparing drug is used for acne, hirsutism and polycystic ovary syndrome?", lvl:1, opts:["Spironolactone", "Eplerenone, the more selective agent", "Amiloride, which blocks ENaC directly", "Triamterene, which also blocks ENaC"], a:0, r:"Spironolactone for acne treatment: it binds the androgen receptor, so there would be fewer signs of hyperandrogenism (Sec. XXIX)."},
  {q:"Which drugs add to the hyperkalemia risk of potassium-sparing diuretics?", lvl:1, opts:["ACE inhibitors, ARBs, aliskiren, beta blockers and NSAIDs", "Statins, fibrates, ezetimibe and the bile acid resins", "Beta agonists, insulin and the inhaled corticosteroids alone", "Proton pump inhibitors and the histamine two blockers"], a:0, r:"ACE inhibitors, ARBs, aliskiren, beta blockers and NSAIDs can further increase hyperkalemia risk (Sec. XXX)."},
  {q:"Why do beta blockers raise the risk of hyperkalemia?", lvl:1, opts:["Decreased renin leads to decreased aldosterone secretion", "They block the sodium potassium ATPase of muscle cells", "They increase potassium release from the hepatic stores alone", "They directly block ENaC in the collecting tubule cell"], a:0, r:"Beta blockers can increase the risk of hyperkalemia since there will be decreased renin leading to decreased aldosterone secretion (Sec. XXX)."},
  {q:"Which enzyme inhibitors raise eplerenone levels?", lvl:1, opts:["CYP11b2 inhibitors such as the drug baxdrostat", "Carbonic anhydrase inhibitors such as acetazolamide alone", "Monoamine oxidase inhibitors used in depression", "CYP3A4 inhibitors such as erythromycin and fluconazole"], a:3, r:"CYP3A4 inhibitors increase eplerenone levels: erythromycin, fluconazole and grapefruit juice (Sec. XXX)."},
  {q:"Which combination has been reported to cause acute renal failure?", lvl:1, opts:["Spironolactone with hydrochlorothiazide", "Furosemide with an intravenous saline load", "Triamterene with indomethacin", "Acetazolamide with a topical dorzolamide"], a:2, r:"Acute renal failure: reported with the combination of triamterene and indomethacin (Sec. XXX)."},
  {q:"Which potassium-sparing drug can precipitate and cause stones?", lvl:1, opts:["Triamterene", "Amiloride, the other ENaC blocker", "Spironolactone, the steroidal agent", "Finerenone, the non-steroidal agent"], a:0, r:"**Triamterene: drug precipitation can contribute to nephrolithiasis** (Sec. XXX)."},
  {q:"Which agents are the osmotic diuretics?", lvl:1, opts:["Furosemide, torsemide and bumetanide", "Amiloride, triamterene and trimethoprim alone", "Mannitol, glycerin, isosorbide and urea", "Tolvaptan, conivaptan and lixivaptan"], a:2, r:"**Examples: mannitol, glycerin, isosorbide and urea** (Sec. XXXI)."},
  {q:"At which segment do osmotic diuretics mainly act?", lvl:1, opts:["The thick ascending limb of the loop of Henle", "The descending limb of the loop of Henle", "The distal convoluted tubule of the nephron", "The collecting duct under the influence of ADH"], a:1, r:"Water is highly permeable in the descending limb of the loop of Henle, which is where an unreabsorbed solute holds water in the lumen (Sec. XXXI)."},
  {q:"What is the mannitol test dose?", lvl:1, opts:["`125` g given by mouth as a single dose", "`1.25` g intravenously over several hours", "`12.5` g intravenously", "`500` mg intravenously as a slow infusion"], a:2, r:"Assess response to a test dose: `12.5` g intravenous mannitol (Sec. XXXI)."},
  {q:"What urine flow is targeted after a mannitol test dose?", lvl:1, opts:["Over `5` mL per hour for `12` hours", "Over `50` mL per hour for `3` hours", "Over `500` mL per hour for `3` hours", "Any measurable urine output at all"], a:1, r:"Target urine flow over `50` mL per hour for `3` hours (Sec. XXXI)."},
  {q:"Which nephrotoxic drug's excretion is promoted by an osmotic diuretic?", lvl:1, opts:["Digoxin, the cardiac glycoside", "Lithium, used in bipolar disorder", "Cisplatin", "Warfarin, the oral anticoagulant"], a:2, r:"Promotes excretion of nephrotoxic substances such as cisplatin (Sec. XXXI)."},
  {q:"Why can mannitol worsen heart failure before it helps?", lvl:1, opts:["It directly depresses contractility of the cardiac muscle in every patient", "It expands the extracellular fluid by pulling water out of cells", "It causes an immediate and profound hypotensive episode", "It blocks the beta receptors of the myocardial tissue"], a:1, r:"ECF expansion: since water is extracted from the cells, it would cause ECF expansion, which can worsen decompensation before diuresis occurs (Sec. XXXI)."},
  {q:"Why does mannitol cause hyperkalemia?", lvl:1, opts:["Potassium shifts from the intracellular to the extracellular space", "Potassium excretion in the urine is completely blocked", "Potassium absorption from the gut is sharply increased", "Aldosterone secretion is directly suppressed by the drug in every patient"], a:0, r:"Hyperkalemia due to shift of potassium from intracellular to extracellular (Sec. XXXI)."},
  {q:"Which receptor do vasopressin and desmopressin activate on the kidney?", lvl:1, opts:["The V1a receptor of smooth muscle", "The mineralocorticoid receptor", "The atrial natriuretic peptide receptor", "The renal V2 receptor"], a:3, r:"Activate renal V2 receptors, raising cAMP signaling, which increases collecting-duct water permeability (Sec. XXXII)."},
  {q:"Which form of diabetes insipidus is treated with desmopressin?", lvl:1, opts:["Nephrogenic diabetes insipidus", "Central diabetes insipidus", "Lithium-induced diabetes insipidus", "Diabetes mellitus with polyuria"], a:1, r:"Treat central diabetes insipidus: best suited to inadequate vasopressin secretion, not renal resistance (Sec. XXXII)."},
  {q:"What is the main hazard of an ADH agonist?", lvl:1, opts:["Severe dehydration from excessive water loss alone", "Water intoxication from excessive water retention", "Profound hyperkalemia and cardiac arrhythmia", "Irreversible ototoxicity with hearing loss"], a:1, r:"Main hazard: water intoxication from excessive V2-mediated water retention (Sec. XXXII)."},
  {q:"What does aquaresis mean?", lvl:1, opts:["Loss of sodium without any water loss", "Loss of potassium without any water loss", "Free water excretion without natriuresis", "Retention of water without sodium retention"], a:2, r:"Free-water excretion without natriuresis: aquaresis occurs without directly reducing sodium reabsorption (Sec. XXXIII)."},
  {q:"Which two drugs are the NON-selective ADH antagonists?", lvl:1, opts:["Tolvaptan and conivaptan", "Mozavaptan and satavaptan alone", "Amiloride and triamterene", "Lithium and demeclocycline"], a:3, r:"Non-selective: lithium and demeclocycline (Sec. XXXIII)."},
  {q:"Which vaptan is listed as acting at V1a as well as V2?", lvl:1, opts:["Tolvaptan, the oral selective agent", "Lixivaptan, a V2 selective agent", "Conivaptan", "Satavaptan, a V2 selective agent"], a:2, r:"Selective, V1a: conivaptan, which also acts at V2 (Sec. XXXIII)."},
  {q:"Which drug is the drug of choice for SIADH?", lvl:1, opts:["Conivaptan given intravenously", "Tolvaptan", "Desmopressin given by nasal spray", "Hydrochlorothiazide given by mouth"], a:1, r:"SIADH: demeclocycline and tolvaptan, with tolvaptan the drug of choice (Sec. XXXIII)."},
  {q:"What remains the main management of SIADH?", lvl:1, opts:["A high sodium intravenous load", "An ADH agonist given by injection", "A loop diuretic given at a high dose", "Water restriction"], a:3, r:"The main management for SIADH is still water restriction (Sec. XXXIII)."},
  {q:"Which vaptan is the drug of choice in heart failure?", lvl:1, opts:["Intravenous conivaptan", "Oral tolvaptan given once daily", "Oral demeclocycline given daily", "Oral lixivaptan given once daily"], a:0, r:"Heart failure: intravenous conivaptan is the drug of choice (Sec. XXXIII)."},
  {q:"Which vaptan is the drug of choice in autosomal dominant polycystic kidney disease?", lvl:1, opts:["Tolvaptan", "Conivaptan given intravenously", "Demeclocycline given by mouth", "Lithium given as a daily tablet"], a:0, r:"Autosomal dominant polycystic kidney disease: tolvaptan is the drug of choice (Sec. XXXIII)."},
  {q:"Which vaptan toxicity involves the liver?", lvl:1, opts:["Tolvaptan causes elevation of liver function tests", "Conivaptan causes an acute hepatic necrosis in every patient", "Lixivaptan causes a cholestatic jaundice", "Mozavaptan causes portal hypertension"], a:0, r:"Tolvaptan: hypotension and elevation of liver function tests (Sec. XXXIII)."},
  {q:"Which drug must never be given in nephrogenic diabetes insipidus?", lvl:1, opts:["Hydrochlorothiazide given daily", "Amiloride given once each day", "Indapamide given once each day", "Tolvaptan"], a:3, r:"Never give tolvaptan because it will antagonize ADH; in diabetes insipidus the levels of ADH are low (Sec. XXXIII)."},
  {q:"Which drug used in psychiatry can cause nephrogenic diabetes insipidus?", lvl:1, opts:["Lithium", "Fluoxetine, a serotonin reuptake blocker", "Haloperidol, a typical antipsychotic drug", "Diazepam, a benzodiazepine anxiolytic"], a:0, r:"Lithium is used for psychiatric disorders but can cause nephrogenic diabetes insipidus (Sec. XXXIII)."},
  {q:"What is the drug of choice for the edema of heart failure?", lvl:1, opts:["A loop diuretic", "A thiazide diuretic given daily", "A carbonic anhydrase inhibitor", "A potassium-sparing diuretic alone"], a:0, r:"Heart failure: drug of choice is loop diuretics (Sec. XXXIV)."},
  {q:"Which diuretic is avoided in renal failure because it worsens acidosis?", lvl:1, opts:["Acetazolamide", "Furosemide given intravenously", "Indapamide given once each day", "Mannitol given as a test dose"], a:0, r:"Acetazolamide is avoided because it would exacerbate acidosis (Sec. XXXIV)."},
  {q:"What is the drug of choice for the edema and ascites of hepatic cirrhosis?", lvl:1, opts:["Furosemide used entirely alone", "Acetazolamide used entirely alone", "Spironolactone or eplerenone", "Tolvaptan used entirely alone"], a:2, r:"Hepatic cirrhosis: drug of choice is spironolactone or eplerenone, with or without loop diuretics (Sec. XXXIV)."},
  {q:"Why are vaptans avoided in hepatic cirrhosis?", lvl:1, opts:["They cause a profound and immediate hyperkalemia", "They increase transaminases and liver function tests", "They precipitate as crystals and cause renal stones", "They cause an irreversible loss of hearing in cirrhosis"], a:1, r:"Vaptans are avoided because they increase transaminases and liver function tests (Sec. XXXIV)."},
  {q:"What is the drug of choice for idiopathic edema?", lvl:1, opts:["Furosemide given each morning", "Mannitol given as an infusion", "Spironolactone", "Acetazolamide given by mouth"], a:2, r:"Idiopathic edema: fluctuating salt retention and edema, drug of choice spironolactone (Sec. XXXIV)."},
  {q:"Which diuretic is the choice for lithium-induced diabetes insipidus?", lvl:1, opts:["Furosemide given each morning", "Spironolactone given each day", "Acetazolamide given each day", "Amiloride"], a:3, r:"Table No. 7: lithium-induced diabetes insipidus is treated with amiloride (Sec. XXXV)."},
  {q:"Which diuretic is the choice for hirsutism and polycystic ovary syndrome?", lvl:1, opts:["Hydrochlorothiazide by mouth", "Furosemide given each morning", "Amiloride given once each day", "Spironolactone"], a:3, r:"Table No. 7: hirsutism and polycystic ovary syndrome are treated with spironolactone (Sec. XXXV)."},
  {q:"Which diuretic is the choice for idiopathic hypercalcemia?", lvl:1, opts:["Hydrochlorothiazide by mouth", "Furosemide", "Spironolactone given each day", "Acetazolamide given each day"], a:1, r:"Table No. 7: idiopathic hypercalcemia is treated with furosemide (Sec. XXXV)."},
  {q:"Which diuretic is the choice for calcium stones and idiopathic hypercalciuria?", lvl:1, opts:["Hydrochlorothiazide", "Furosemide given each morning", "Acetazolamide given each day", "Mannitol given as an infusion"], a:0, r:"Table No. 7: calcium stones and idiopathic hypercalciuria are both treated with hydrochlorothiazide (Sec. XXXV)."},
  {q:"According to Table No. 8, what is the blood picture with potassium-sparing agents?", lvl:1, opts:["Hypokalemia with an alkalosis", "Hypokalemia with an acidosis", "Hyperkalemia with an alkalosis", "Hyperkalemia with acidosis"], a:3, r:"Potassium-sparing agents: hyperkalemia, acidosis (Sec. XXXVII)."},
  {q:"Which segment does Table No. 8 wrongly give for thiazides?", lvl:1, opts:["The PCT, where the DCT is meant", "The DCT, where the PCT is meant", "The thick ascending limb of Henle", "The collecting duct of the nephron"], a:0, r:"The thiazide row prints the PCT where the DCT is meant (Sec. XXXVII)."},
  {q:"Which diuretic class is the only one that raises blood calcium?", lvl:1, opts:["Loop diuretics such as furosemide", "Carbonic anhydrase inhibitors", "Thiazides", "Potassium-sparing diuretics"], a:2, r:"Thiazides are the only class that raises blood calcium (Sec. XXXVII)."}
  ]},
  {key:"exam2", label:"Application and Analysis", items:[
  {q:"A patient on acetazolamide for glaucoma develops a normal anion gap acidosis. What is the mechanism?", lvl:3, opts:["An unmeasured organic acid accumulates in the plasma", "Lactate is generated by tissue hypoperfusion in the kidney", "Carbon dioxide is retained because ventilation is depressed in every patient", "Bicarbonate is lost in the urine while chloride is retained distally"], a:3, r:"Blocking the enzyme stops proximal bicarbonate reclamation; the lumen-negative potential distally drives chloride reabsorption, giving a hyperchloremic, normal gap acidosis (Sec. XIV)."},
  {q:"Why does acetazolamide raise urinary potassium even though it acts in the proximal tubule?", lvl:3, opts:["It blocks the ROMK potassium channel of the thick ascending limb", "It directly stimulates aldosterone release from the adrenal gland in every patient", "More sodium reaches the collecting tubule, so more potassium is secreted", "It inhibits the sodium potassium ATPase of the principal cell"], a:2, r:"Due to the increased sodium delivery in the collecting tubule: the more sodium delivered, the more potassium will be secreted (Sec. XIV)."},
  {q:"A cirrhotic patient is started on acetazolamide and becomes confused. What is the most likely explanation?", lvl:3, opts:["The drug is directly neurotoxic to the cerebral cortex", "Severe hypoglycemia has developed from the diuresis", "Alkaline urine traps less ammonium, so blood ammonia rises", "The drug has precipitated as crystals inside the kidney alone"], a:2, r:"Hyperammonemia: excretion of ammonium is reduced, and alkalinization of urine increases conversion of ammonia to ammonium, so hepatic encephalopathy can follow (Sec. XVI)."},
  {q:"A climber takes acetazolamide before a high ascent. Which effect is being sought?", lvl:3, opts:["Alkalinization of the blood, which suppresses the hypoxic drive", "A rise in haemoglobin concentration to improve oxygen carriage", "A fall in cerebral blood flow produced by direct vasoconstriction in every patient", "Acidification of the blood, which stimulates ventilation and reduces edema"], a:3, r:"Acute mountain sickness: acidification and reduced fluid formation improve symptoms and rapidly reduce pulmonary and cerebral edema (Sec. XV)."},
  {q:"A patient on an SGLT2 inhibitor has glucose plus four but negative protein on urinalysis. How should this be read?", lvl:3, opts:["Expected drug effect, since the glucose transporter is blocked", "Evidence of early diabetic nephropathy requiring referral", "Evidence of a urinary tract infection needing an antibiotic", "A laboratory error, because both should be positive together alone"], a:0, r:"In urinalysis: glucose plus `3` or plus `4`; protein negative, unless there is a renal problem (Sec. XVII)."},
  {q:"Why does an SGLT2 inhibitor not cause hypoglycemia?", lvl:3, opts:["It is never absorbed in sufficient quantity to lower glucose", "It increases urinary glucose loss without driving insulin secretion", "It blocks glucose uptake into cells rather than into the blood alone", "It is always co-prescribed with a glucose infusion for safety"], a:1, r:"Inhibition produces glycosuria, modest natriuresis and osmotic diuresis; it would not cause hypoglycemia (Sec. XVII)."},
  {q:"An elderly woman on canagliflozin complains of severe vulval itching. What is the mechanism?", lvl:3, opts:["Glucose in the urine supports fungal overgrowth", "The drug is deposited in the skin and causes irritation", "The drug causes a dermatological sulfonamide reaction", "Dehydration has caused the mucosal surfaces to crack"], a:0, r:"Since it causes glucosuria, it can lead to UTIs and fungal infections; the lecturer's case was vaginal itchiness after canagliflozin (Sec. XVII)."},
  {q:"A patient on an ACE inhibitor is started on an SGLT2 inhibitor. What happens to SGLT2 availability?", lvl:3, opts:["It rises, because renin release is increased by the ACE inhibitor", "It is unchanged, since SGLT2 expression is not hormone-controlled", "It falls, because RAAS blockade lowers SGLT2 expression", "It rises sharply, so the SGLT2 inhibitor dose must be doubled"], a:2, r:"Angiotensin II increases SGLT2 expression through AT1 receptors, and RAAS blockade lowers SGLT2 availability (Sec. XVII)."},
  {q:"Why does blocking NKCC2 cause urinary magnesium and calcium loss?", lvl:3, opts:["The drug directly blocks the magnesium and calcium channels in every patient", "The lumen-positive voltage that drives their paracellular uptake is lost", "Parathyroid hormone secretion is suppressed by the drug", "The glomerulus begins to filter far more of both cations"], a:1, r:"Reduces potassium recycling and voltage: the lumen-positive potential that drives paracellular transport falls, so magnesium and calcium are secreted (Sec. XVIII)."},
  {q:"A patient with a sulfonamide allergy needs a powerful diuretic. Which should be chosen?", lvl:3, opts:["Furosemide at a reduced dose", "Bumetanide at a reduced dose", "Torsemide given intravenously", "Ethacrynic acid"], a:3, r:"All drugs are sulfonamide derivatives except for ethacrynic acid; if a patient is allergic to sulfonamide, give ethacrynic acid (Sec. XVIII)."},
  {q:"Why does a loop diuretic cause metabolic alkalosis rather than acidosis?", lvl:3, opts:["Bicarbonate reabsorption in the proximal tubule is completely blocked", "Carbon dioxide is retained because respiratory drive is depressed", "Chloride is retained in preference to bicarbonate at the collecting duct", "RAAS activation raises aldosterone, which drives hydrogen secretion"], a:3, r:"Increased sodium and water excretion lowers blood volume, activating the RAAS, raising aldosterone, driving potassium and hydrogen secretion, raising blood bicarbonate (Sec. XIX)."},
  {q:"A patient on furosemide for heart failure develops a serum potassium of 3.0. Which addition treats both problems?", lvl:3, opts:["Spironolactone", "Hydrochlorothiazide at a low dose", "Acetazolamide given once each day", "A second dose of furosemide at night"], a:0, r:"Add-on to loop or thiazide therapy counters the secondary aldosterone response; the lecturer's own example was spironolactone for a potassium of `3` (Sec. XXIX)."},
  {q:"Why must saline accompany furosemide in hypercalcemia?", lvl:3, opts:["Volume depletion would make the proximal tubule reabsorb calcium again", "Saline is required to dissolve the furosemide before infusion", "Saline directly binds calcium ions and carries them to the urine in every patient", "Without saline the furosemide would precipitate in the tubule"], a:0, r:"If you do not give saline, the PCT will respond to volume depletion by reabsorbing more water, and calcium will also be reabsorbed, which defeats the purpose (Sec. XX)."},
  {q:"A patient on lithium is started on furosemide. What should be monitored?", lvl:3, opts:["Thyroid function, because lithium is thyrotoxic", "Liver enzymes, because lithium is hepatotoxic", "Lithium levels, because renal clearance falls", "The platelet count, because lithium suppresses marrow"], a:2, r:"Lithium: clearance decreases; reduced renal lithium elimination increases the risk of accumulation and toxicity (Sec. XXI)."},
  {q:"A patient on an NSAID gets a poor response to furosemide. Why?", lvl:3, opts:["Prostaglandin inhibition promotes sodium retention and blunts the effect", "The NSAID binds furosemide in the plasma and inactivates it", "The NSAID blocks NKCC2 at the same site as the diuretic", "The NSAID increases renal blood flow and washes the drug out in every patient"], a:0, r:"NSAIDs: the diuretic effect decreases, because prostaglandin inhibition promotes sodium retention and blunts the blood pressure response (Sec. XXI)."},
  {q:"Why does the same volume depletion that drives diuresis also raise serum urate?", lvl:3, opts:["The kidney begins to synthesise uric acid from tubular purines alone", "Proximal reabsorption rises, and urate is handled in the S2 segment", "Urate filtration at the glomerulus stops completely", "The drug chemically converts allantoin back into urate"], a:1, r:"Most of the diuretics and uric acid are reabsorbed in the S2 segment; because of hypovolemia, the drug would enhance uric acid reabsorption (Sec. XVIII)."},
  {q:"A patient with gout needs a diuretic for pulmonary edema. What is the right reasoning?", lvl:3, opts:["Gout is an absolute contraindication, so no diuretic may be given at all alone", "Gout makes loop diuretics more effective, so the dose can be lowered", "Gout is a relative contraindication, so treat the edema and watch the urate", "Gout is unaffected by diuretics, so no special attention is required"], a:2, r:"Relative contraindication: gout. A relative contraindication means the benefit of rapid decongestion can still outweigh the risk (Sec. XXI)."},
  {q:"Why does a thiazide lower urinary calcium while a loop diuretic raises it?", lvl:3, opts:["Both drugs act at the same site, so the difference is dose-related only", "The thiazide enhances distal calcium reabsorption; the loop removes the driving voltage", "The thiazide blocks calcium filtration at the glomerular basement membrane", "The loop diuretic stimulates parathyroid hormone while the thiazide blocks it in every patient"], a:1, r:"NCC blockade lowers intracellular sodium, strengthening basolateral sodium calcium exchange, while loop diuretics abolish the lumen-positive potential (Sec. XXIII)."},
  {q:"A child with recurrent calcium stones has idiopathic hypercalciuria. Which drug is right?", lvl:3, opts:["A loop diuretic such as furosemide", "A carbonic anhydrase inhibitor by mouth", "An osmotic diuretic given intravenously", "A thiazide diuretic"], a:3, r:"Idiopathic hypercalciuria: lower urinary calcium helps prevent recurrent calcium nephrolithiasis, because blocking NCC enhances calcium reabsorption (Sec. XXIV)."},
  {q:"Why would a thiazide be wrong in a patient with hypercalcemia of malignancy?", lvl:3, opts:["It has no diuretic effect at all in the presence of cancer", "It causes a severe hyperkalemia in hypercalcemic patients", "It raises blood calcium further by enhancing reabsorption", "It accelerates the growth of the underlying malignancy"], a:2, r:"Giving a thiazide to a patient with hypercalcemia can aggravate the hypercalcemia (Sec. XXIII)."},
  {q:"A hypertensive patient has an eGFR of 25. Which choice follows the trans?", lvl:3, opts:["Hydrochlorothiazide at a doubled dose is the right choice alone", "Acetazolamide is preferred because it works proximally", "No diuretic of any class may be used at this eGFR", "A loop diuretic is preferred, though indapamide can still work"], a:3, r:"Less effective at low GFR under `30` to `40` EXCEPT indapamide and bendroflumethiazide; but if a diuretic is needed for that patient, a loop diuretic is preferred over a thiazide (Sec. XXIV)."},
  {q:"Why is hypomagnesemia more severe with thiazides than with loop diuretics?", lvl:3, opts:["Thiazides are more potent natriuretics than loop diuretics are in every patient", "Thiazides block magnesium absorption from the small intestine", "Thiazides shift magnesium from the blood into the bone matrix", "Thiazides affect the channel involved in calcium and magnesium handling"], a:3, r:"It has an effect on the channel involved in calcium and magnesium reabsorption, so thiazides can cause more severe hypomagnesemia than loop diuretics (Sec. XXIII)."},
  {q:"A patient on a thiazide develops a serum sodium of 125. What explains it?", lvl:3, opts:["The drug directly chelates sodium ions within the plasma in every patient", "Higher ADH, reduced diluting capacity and thirst together lower sodium", "The adrenal cortex stops producing aldosterone entirely", "Sodium is shifted into cells in exchange for potassium"], a:1, r:"Hyponatremia and volume depletion: higher ADH, reduced diluting capacity, and thirst reinforce the fall in sodium (Sec. XXV)."},
  {q:"Why is a thiazide given in nephrogenic diabetes insipidus?", lvl:3, opts:["It restores the collecting duct's responsiveness to vasopressin in every patient", "It replaces the missing antidiuretic hormone directly", "Volume contraction raises proximal reabsorption, so less fluid reaches the duct", "It blocks the vasopressin receptor and stops the polyuria"], a:2, r:"Volume contraction increases proximal water reabsorption while DCT blockade reduces hypotonic-fluid formation, paradoxically lowering urine volume (Sec. XXIV)."},
  {q:"A patient on spironolactone and lisinopril has a potassium of 6.1. What is the mechanism?", lvl:3, opts:["The ACE inhibitor directly blocks ENaC in the collecting tubule alone", "Spironolactone causes potassium release from skeletal muscle", "Both drugs reduce aldosterone action, so potassium is not secreted", "The combination reduces glomerular filtration of potassium"], a:2, r:"Lisinopril with potassium-sparing spironolactone will aggravate hyperkalemia; inhibiting ACE reduces synthesis of aldosterone, so potassium will not be secreted (Sec. XXX)."},
  {q:"Why is a loop diuretic the wrong choice in resistant hypertension due to primary aldosteronism?", lvl:3, opts:["Loop diuretics cannot lower blood pressure in any patient at all", "Loop diuretics directly stimulate the adrenal gland to make aldosterone alone", "Loop diuretics are contraindicated whenever the potassium is low", "Volume loss stimulates renin and so adds more aldosterone to the problem"], a:3, r:"If you give a loop diuretic, blood volume falls, GFR falls, renin is secreted, and renin would produce angiotensin and aldosterone, potentiating the hypertension (Sec. XXIX)."},
  {q:"A man on spironolactone develops breast tenderness. Which drug is the rational substitute?", lvl:3, opts:["Amiloride given at a higher dose", "Eplerenone", "Triamterene given twice each day", "Furosemide given each morning"], a:1, r:"Eplerenone: greater mineralocorticoid-receptor selectivity and fewer sex-hormone effects (Sec. XXVII)."},
  {q:"A patient on eplerenone is prescribed erythromycin. What is the concern?", lvl:3, opts:["Erythromycin displaces eplerenone from its protein binding sites", "CYP3A4 inhibition raises eplerenone levels and the hyperkalemia risk", "Erythromycin blocks renal secretion of eplerenone at the S2 segment alone", "Erythromycin itself blocks ENaC and adds to potassium retention"], a:1, r:"CYP3A4 inhibitors increase eplerenone levels: erythromycin, fluconazole and grapefruit juice (Sec. XXX)."},
  {q:"Why does ENaC blockade spare potassium even when aldosterone is high?", lvl:3, opts:["It destroys the aldosterone molecule in the tubular lumen", "It acts downstream of the receptor, on the channel itself", "It prevents aldosterone from being synthesised in the adrenal", "It blocks the ROMK channel through which potassium leaves"], a:1, r:"Direct ENaC blockage acts downstream of aldosterone to spare potassium (Sec. XXVIII)."},
  {q:"A patient on trimethoprim and an ACE inhibitor becomes hyperkalemic. Why?", lvl:3, opts:["Trimethoprim acts like triamterene and blocks the sodium channel", "Trimethoprim destroys the gut flora that normally excrete potassium", "Trimethoprim causes haemolysis and releases cellular potassium", "Trimethoprim blocks the renal secretion of the ACE inhibitor"], a:0, r:"Trimethoprim has similar activity to triamterene and also causes hyperkalemia (Sec. XXVI)."},
  {q:"Why does mannitol lower intracranial pressure?", lvl:3, opts:["It directly constricts the cerebral arterioles and lowers flow", "It blocks production of cerebrospinal fluid at the plexus", "Raised plasma osmolality draws water out of brain tissue", "It opens the arachnoid granulations and improves drainage"], a:2, r:"Reduce intracranial or intraocular pressure: osmotic extraction of water reduces pressure in closed compartments (Sec. XXXI)."},
  {q:"A patient given mannitol has a serum sodium of 128 one hour later, then 149 the next morning. What explains this?", lvl:3, opts:["A laboratory error on one of the two measurements", "The mannitol has been metabolised into sodium chloride at any dose in every patient", "The patient has developed an independent case of SIADH", "Dilutional hyponatremia first, then hypernatremia once the water is passed"], a:3, r:"Dilutional hyponatremia since water is extracted from the cell, and hypernatremia due to the increased water loss, depending on when the sodium is drawn (Sec. XXXI)."},
  {q:"Why can mannitol cause acute renal failure?", lvl:3, opts:["It crystallises in the tubules and obstructs them mechanically alone", "It is directly toxic to the proximal tubular epithelium", "It causes profound renal vasoconstriction through the RAAS", "Excess osmotic load and rising osmolality impair renal function"], a:3, r:"Acute renal failure: excess osmotic load and rising osmolality can impair renal function (Sec. XXXI)."},
  {q:"A patient with SIADH is given tolvaptan. What should the urine do?", lvl:3, opts:["Become more concentrated as free water is retained", "Show a marked rise in sodium excretion as well", "Stop entirely until the vasopressin level normalises alone", "Become dilute, because aquaporin insertion is blocked"], a:3, r:"Block ADH receptors: water will not be reabsorbed through aquaporin channels, giving dilute urine, and aquaresis occurs without natriuresis (Sec. XXXIII)."},
  {q:"Why is tolvaptan the wrong drug in nephrogenic diabetes insipidus?", lvl:3, opts:["It is too potent and would cause severe water retention", "It raises ADH levels and would worsen the hyponatremia", "It is contraindicated in all patients with a normal potassium alone", "ADH action is already absent, so blocking it worsens the polyuria"], a:3, r:"Never give tolvaptan because it will antagonize ADH; in diabetes insipidus levels of ADH are low. The drug of choice is a thiazide diuretic (Sec. XXXIII)."},
  {q:"A patient on a vaptan reports dry mouth and thirst and becomes hypotensive. What is this?", lvl:3, opts:["An allergic reaction to the vasopressin antagonist", "An early sign of drug-induced hepatic failure", "Excess aquaresis from too much free water loss", "A sign that the drug has not been absorbed at all"], a:2, r:"Excess aquaresis: dry mouth, thirst, hypotension, nephrogenic diabetes insipidus (Sec. XXXIII)."},
  {q:"Why does cirrhotic ascites respond to spironolactone better than to furosemide alone?", lvl:3, opts:["Furosemide cannot be absorbed in patients with liver disease in every patient", "Aldosterone is high, so blocking its receptor is the rational first move", "Spironolactone directly lowers the portal venous pressure", "Furosemide has no effect on sodium handling in cirrhosis"], a:1, r:"Hepatic cirrhosis: edema and ascites with high aldosterone level; drug of choice spironolactone or eplerenone, with or without loop diuretics (Sec. XXXIV)."},
  {q:"A patient in renal failure with hyperkalemia needs a diuretic. Which class is avoided?", lvl:3, opts:["Loop diuretics, because of their effect on calcium alone", "Thiazide diuretics, because they cause alkalosis", "Osmotic diuretics, because they expand the ECF", "Potassium-sparing diuretics, because of hyperkalemia"], a:3, r:"Kidney disease and renal failure: potassium-sparing agents are avoided because of hyperkalemia (Sec. XXXIV)."},
  {q:"A hypertensive patient is already on four drugs and remains uncontrolled. What should be added?", lvl:3, opts:["A second loop diuretic agent", "Acetazolamide given by mouth", "Spironolactone", "Mannitol by slow infusion"], a:2, r:"If there are two to four antihypertensive drugs already and the case is considered resistant, use spironolactone (Sec. XXXV)."},
  {q:"Why is chlorthalidone preferred to hydrochlorothiazide for blood pressure?", lvl:3, opts:["It is the only thiazide that works at a low eGFR", "It has no risk of hypokalemia at any dose used", "It is more effective and has a longer half-life", "It is the only thiazide that lowers urinary calcium"], a:2, r:"Chlorthalidone: more effective and longer half-life (Sec. XXXV)."},
  {q:"A patient has heart failure, metabolic alkalosis and edema. Which diuretic suits both problems?", lvl:3, opts:["Hydrochlorothiazide by mouth", "Eplerenone given once daily", "Tolvaptan given once daily", "Acetazolamide"], a:3, r:"The goal is to cause acidosis to correct the metabolic alkalosis; acetazolamide causes bicarbonate secretion, leading to acidosis (Sec. XXXVI, Case 6)."},
  {q:"Why does hyperkalemia from a potassium-sparing diuretic matter clinically?", lvl:3, opts:["It causes an immediate and irreversible loss of hearing", "It causes crystals to deposit in the joints, giving gout alone", "It leads to a severe hypoglycemia within a few hours", "It presents with cardiac symptoms such as rhythm irregularity"], a:3, r:"Side effects of hyperkalemia present with cardiac symptoms such as irregularity, which is why potassium must be checked before prescribing (Sec. XXX)."},
  {q:"Which single feature best separates a thiazide from a loop diuretic on a blood panel?", lvl:3, opts:["The serum potassium is raised with the thiazide only at any dose in every patient", "The serum bicarbonate falls with the thiazide only", "The serum magnesium is raised with the thiazide only", "The serum calcium is raised with the thiazide and lowered with the loop"], a:3, r:"Thiazides give hypercalcemia; loop diuretics lower calcium by abolishing the lumen-positive potential (Sec. XXXVII)."},
  {q:"Which single feature best separates a carbonic anhydrase inhibitor from a loop diuretic?", lvl:3, opts:["The potassium result, which is raised with one and lowered with the other", "The acid-base result: acidosis with one and alkalosis with the other", "The sodium result, which is unchanged with one of the two drugs", "The calcium result, which is identical with both of the two drugs"], a:1, r:"Carbonic anhydrase inhibitors: hypokalemia with acidosis. Loop diuretics: hypokalemia with alkalosis (Sec. XXXVII)."},
  {q:"A patient has an eGFR of 20 and needs a thiazide-type agent. What does the trans advise?", lvl:3, opts:["Double the hydrochlorothiazide dose", "Change to indapamide", "Add acetazolamide to the thiazide", "Add a potassium-sparing diuretic"], a:1, r:"Change to indapamide if GFR is under `30` mL per minute (Sec. XXXIV)."},
  {q:"Which finding would suggest that a diuretic has produced tubuloglomerular feedback?", lvl:3, opts:["A rise in GFR whenever distal sodium chloride delivery increases", "A fall in renin release when distal sodium chloride delivery falls in every patient", "Complete loss of autoregulation at every level of sodium delivery", "Afferent constriction with a fall in GFR after high distal sodium delivery"], a:3, r:"If sodium chloride delivery is HIGH: adenosine activates A1 receptors, the afferent arteriole constricts, and GFR falls (Sec. VI)."},
  {q:"Why do the vaptans not cause sodium loss?", lvl:3, opts:["They block sodium reabsorption and water reabsorption equally alone", "They stimulate aldosterone, which retains all of the sodium", "They block water reabsorption without touching sodium transport", "They are given with a sodium infusion to prevent the loss"], a:2, r:"Aquaresis occurs without directly reducing sodium reabsorption or stimulating tubuloglomerular feedback (Sec. XXXIII)."},
  {q:"Which drug class would be expected to RAISE serum bicarbonate?", lvl:3, opts:["Carbonic anhydrase inhibitors, through loss of urinary bicarbonate", "Potassium-sparing agents, through reduced distal hydrogen secretion alone", "Loop diuretics and thiazides, through aldosterone-driven hydrogen loss", "Osmotic diuretics, through a direct effect on the proximal tubule"], a:2, r:"Loop and thiazide diuretics cause alkalosis; carbonic anhydrase inhibitors and potassium-sparing agents cause acidosis (Sec. XXXVII)."},
  {q:"A patient is given a mannitol test dose and passes 20 mL per hour. How should this be read?", lvl:3, opts:["The target was met, so a full treatment dose should follow alone", "The target was not met, so the renal response is inadequate", "The result is normal and no further action is required", "The dose was too large and should be halved next time"], a:1, r:"Assess response to a test dose: `12.5` g intravenous mannitol, target urine flow over `50` mL per hour for `3` hours (Sec. XXXI)."},
  {q:"Why is a potassium level mandatory before prescribing spironolactone?", lvl:3, opts:["Spironolactone cannot be absorbed when potassium is low", "The dose is calculated directly from the potassium value in every patient", "Potassium determines which salt form of the drug to use", "Existing hyperkalemia is a contraindication to the whole class"], a:3, r:"Existing hyperkalemia is a contraindication to potassium-sparing therapy; always check potassium levels when prescribing (Sec. XXX)."},
  {q:"Which patient would be expected to benefit from finerenone specifically?", lvl:3, opts:["A type 2 diabetic with albuminuria and cardiac risk", "A patient with acute pulmonary edema needing fast relief", "A child with idiopathic hypercalciuria and stones", "A climber preparing for a high altitude ascent"], a:0, r:"Non-steroidal options are emphasized for cardiorenal protection with finerenone, or reduced albuminuria with esaxerenone, in type 2 diabetes mellitus (Sec. XXVII)."}
  ]},
  {key:"cases", label:"Clinical Integration", items:[
  {q:"A 7 year old boy has flank pain, dysuria and frequency. A 24-hour urine calcium is abnormal and he is diagnosed with idiopathic hypercalciuria. Which drug is used?", lvl:4, opts:["Loop diuretics given once each morning", "Thiazide diuretics", "Carbonic anhydrase inhibitors given orally", "Potassium-sparing diuretics given daily"], a:1, r:"The site of action of thiazide diuretics is in the DCT, giving increased calcium reabsorption and so decreased calcium in the urine (Sec. XXXVI, Case 1)."},
  {q:"A 45 year old woman with cirrhotic ascites is started on amiloride. Which electrolyte abnormality must be watched for?", lvl:4, opts:["Hypernatremia with a rising serum sodium", "Hypocalcemia with tetany and paraesthesia", "Hyperkalemia", "Hypermagnesemia with depressed reflexes"], a:2, r:"Amiloride directly inhibits ENaC in the late distal tubule and collecting duct, giving decreased sodium reabsorption and decreased potassium secretion (Sec. XXXVI, Case 2)."},
  {q:"A 54 year old man with heart failure on furosemide develops hypokalemia. Which addition corrects it and also treats the heart failure?", lvl:4, opts:["Hydrochlorothiazide added once daily", "Spironolactone", "Acetazolamide added once each day", "Ethacrynic acid added once daily"], a:1, r:"Spironolactone is a potassium-sparing diuretic and is itself a treatment for heart failure through mineralocorticoid receptor blockade (Sec. XXXVI, Case 3)."},
  {q:"An 87 year old woman on a heart medication is given gentamicin and develops dizziness and tinnitus. Which heart drug is she most likely on?", lvl:4, opts:["Ethacrynic acid", "Spironolactone taken each morning", "Mannitol given as an infusion", "Urea given as an oral solution"], a:0, r:"She has tinnitus, meaning the drug is ototoxic; the diuretics that cause ototoxicity are the loop diuretics (Sec. XXXVI, Case 4)."},
  {q:"A 58 year old woman on lisinopril, bendroflumethiazide and amiloride presents with bradycardia at 40 beats per minute. Which laboratory value is expected?", lvl:4, opts:["Raised urinary potassium excretion", "Markedly increased natriuresis", "Raised plasma glucose concentration", "Raised serum potassium"], a:3, r:"Amiloride is potassium-sparing and lisinopril reduces aldosterone, so potassium is not secreted and stays in the serum; the bradycardia is the cardiac sign (Sec. XXXVI, Case 5)."},
  {q:"A 60 year old man with heart failure on digoxin and furosemide has edema and a pH of 7.50 with bicarbonate 36. Which drug treats the edema best here?", lvl:4, opts:["Acetazolamide", "Eplerenone given once each day", "Hydrochlorothiazide by mouth", "Tolvaptan given once each day"], a:0, r:"The goal is to cause acidosis to correct the metabolic alkalosis; acetazolamide causes bicarbonate secretion, leading to acidosis (Sec. XXXVI, Case 6)."},
  {q:"A 62 year old man with prostate cancer is obtunded with a serum calcium of 16.5. Which therapy is most effective?", lvl:4, opts:["Furosemide plus saline infusion", "Acetazolamide plus saline infusion", "Hydrochlorothiazide plus saline infusion", "Spironolactone plus saline infusion"], a:0, r:"Furosemide enhances calcium excretion by blocking NKCC2, and the saline restores the volume so the proximal tubule does not reclaim the calcium (Sec. XXXVI, Case 7)."},
  {q:"A patient with glaucoma on long-term acetazolamide develops flank pain and a radio-opaque stone. What is the mechanism?", lvl:4, opts:["Acid urine favours uric acid stone formation in this setting alone", "The drug precipitates directly as crystals inside the tubule", "Hypercalcemia from the drug has caused a calcium deposit", "Alkaline urine favours calcium and phosphate stone formation"], a:3, r:"Calcium and phosphate renal stones, due to alkalinization of urine (Sec. XVI)."},
  {q:"A diabetic on empagliflozin loses weight and his albuminuria falls. Which property explains this?", lvl:4, opts:["The drug suppresses appetite through a central mechanism", "The drug blocks protein reabsorption in the proximal tubule in every patient", "The class is cardioprotective and renoprotective and reduces weight", "The drug increases muscle breakdown and so lowers weight"], a:2, r:"Reduce cardiorenal stress: the class provides cardioprotective and renoprotective benefits; it would also reduce weight (Sec. XVII)."},
  {q:"A patient with acute pulmonary edema is given intravenous furosemide and improves within minutes. Which action is responsible?", lvl:4, opts:["Direct positive inotropic action on the failing left ventricle in every patient", "Immediate correction of the underlying coronary obstruction", "Blockade of the sympathetic drive to the pulmonary vasculature", "Rapid reduction of pulmonary congestion and left ventricular filling pressure"], a:3, r:"Acute pulmonary edema and heart failure: rapidly reduces pulmonary congestion and left ventricular filling pressure (Sec. XX)."},
  {q:"A patient with acute kidney injury has a potassium of 6.2. How can a loop diuretic help?", lvl:4, opts:["It directly binds potassium in the gut and removes it in the stool alone", "It shifts potassium into the cells in exchange for hydrogen ions", "It raises distal sodium delivery and so supports urinary potassium loss", "It blocks the renal secretion of potassium and lowers the level"], a:2, r:"Hyperkalemia: raises distal sodium delivery and supports urinary potassium loss; increased distal sodium delivery leads to potassium secretion (Sec. XX)."},
  {q:"A patient on a thiazide for hypertension develops a painful swollen first toe joint. What happened?", lvl:4, opts:["The thiazide has deposited as crystals directly inside the joint in every patient", "Hypercalcemia from the thiazide has caused calcium deposition", "Hyperuricemia from volume depletion and OAT competition has caused gout", "A sulfonamide hypersensitivity reaction has involved the joint"], a:2, r:"Thiazides are the diuretics most associated with development of gout by competing with OATP1, in addition to the volume-depletion mechanism (Sec. XXV)."},
  {q:"A woman with polycystic ovary syndrome and hirsutism is started on a diuretic that improves both. Which one?", lvl:4, opts:["Spironolactone", "Furosemide taken each morning", "Amiloride taken each morning", "Acetazolamide taken each day"], a:0, r:"Table No. 7: hirsutism and polycystic ovary syndrome are both treated with spironolactone, through androgen receptor binding (Sec. XXXV)."},
  {q:"A bipolar patient on lithium develops polyuria and dilute urine. Which diuretic is indicated?", lvl:4, opts:["Furosemide taken each morning", "Acetazolamide taken each day", "Amiloride", "Mannitol given as an infusion"], a:2, r:"Table No. 7: lithium-induced diabetes insipidus is treated with amiloride, which blocks the channel through which lithium enters the principal cell (Sec. XXXV)."},
  {q:"A patient with autosomal dominant polycystic kidney disease is started on a drug that slows cyst growth. Which one?", lvl:4, opts:["Tolvaptan", "Conivaptan given intravenously", "Demeclocycline given by mouth", "Desmopressin given by nasal spray"], a:0, r:"Autosomal dominant polycystic kidney disease: tolvaptan counters vasopressin-driven cAMP signaling (Sec. XXXIII)."},
  {q:"A patient with SIADH has a sodium of 118 and is confused. What is the first line of management?", lvl:4, opts:["An immediate infusion of mannitol to raise osmolality", "Desmopressin to concentrate the urine and retain sodium alone", "A loop diuretic alone without any sodium replacement", "Water restriction, with tolvaptan if that is not enough"], a:3, r:"Main management for SIADH: water restriction, with demeclocycline and tolvaptan as the drugs, tolvaptan being the drug of choice (Sec. XXXIII)."},
  {q:"A heart failure patient with low effective circulating volume and high ADH is given a vaptan intravenously. Which one?", lvl:4, opts:["Tolvaptan given by mouth", "Conivaptan", "Demeclocycline by mouth", "Lixivaptan given by mouth"], a:1, r:"Heart failure: intravenous conivaptan is the drug of choice (Sec. XXXIII)."},
  {q:"A cirrhotic patient on a vaptan has rising transaminases. What does the trans say?", lvl:4, opts:["This is unrelated to the drug and reflects the cirrhosis alone alone", "The vaptan dose should be doubled to overcome the resistance", "Vaptans are avoided in cirrhosis because they raise liver enzymes", "The enzymes always rise and never require any action at all"], a:2, r:"Vaptans are avoided because they increase transaminases and liver function tests (Sec. XXXIV)."},
  {q:"A patient with raised intracranial pressure after head trauma is given mannitol and transiently deteriorates. Why?", lvl:4, opts:["The initial extracellular fluid expansion precedes the diuresis", "The mannitol has crossed into the brain and worsened the edema alone", "The mannitol has caused an immediate severe hypotension", "The mannitol has caused an acute haemolysis of red cells"], a:0, r:"ECF expansion can worsen decompensation before diuresis occurs (Sec. XXXI)."},
  {q:"A patient on cisplatin is given an osmotic diuretic. What is the purpose?", lvl:4, opts:["To reverse the chemotherapeutic effect of the drug", "To correct the hyperkalemia caused by the drug", "To promote excretion of the nephrotoxic drug", "To concentrate the urine and spare renal water"], a:2, r:"Increase urine flow: promotes excretion of nephrotoxic substances such as cisplatin (Sec. XXXI)."},
  {q:"A patient with central diabetes insipidus is given desmopressin and the urine concentrates. What does this confirm?", lvl:4, opts:["The problem was renal resistance to a normal vasopressin level in every patient", "The patient actually has uncontrolled diabetes mellitus", "The patient has SIADH rather than diabetes insipidus", "The problem was inadequate vasopressin secretion, not renal resistance"], a:3, r:"Best suited to inadequate vasopressin secretion, not renal resistance; in central DI there is ADH insufficiency (Sec. XXXII)."},
  {q:"A patient on desmopressin becomes confused with a sodium of 120. What has happened?", lvl:4, opts:["Excessive sodium loss in the urine from a natriuretic effect alone", "An allergic reaction to the synthetic peptide hormone", "Water intoxication from excessive V2-mediated water retention", "A direct central nervous system toxicity of the drug"], a:2, r:"Main hazard: water intoxication from excessive V2-mediated water retention (Sec. XXXII)."},
  {q:"A patient with Conn syndrome and resistant hypertension is prescribed a diuretic. Which is correct?", lvl:4, opts:["Spironolactone, because the mineralocorticoid receptor is the problem", "Furosemide, because it is the strongest available diuretic", "Acetazolamide, because it works earliest in the nephron", "Mannitol, because it draws fluid out of the tissues fastest in every patient"], a:0, r:"Primary mineralocorticoid excess: primary hyperaldosteronism, that is Conn syndrome; the drug of choice for resistant hypertension is potassium-sparing (Sec. XXIX)."},
  {q:"A patient started on triamterene plus indomethacin develops rising creatinine. What is the recognised association?", lvl:4, opts:["Indomethacin crystallises in the tubule and obstructs it", "Triamterene directly destroys the glomerular basement membrane alone", "This combination has been reported to cause acute renal failure", "The combination causes a severe haemolysis with pigment injury"], a:2, r:"Acute renal failure: reported with the combination of triamterene and indomethacin (Sec. XXX)."},
  {q:"A patient on a beta blocker is given spironolactone and becomes hyperkalemic. What is the link?", lvl:4, opts:["The beta blocker lowers renin, so aldosterone falls further", "The beta blocker directly blocks ENaC in the principal cell", "The beta blocker reduces renal blood flow and filtration only", "The beta blocker displaces spironolactone from plasma protein"], a:0, r:"Beta blockers can increase the risk of hyperkalemia since there will be decreased renin leading to decreased aldosterone secretion (Sec. XXX)."},
  {q:"A patient on hydrochlorothiazide has a fasting glucose that has drifted up over a year. What explains it?", lvl:4, opts:["The thiazide blocks glucose reabsorption in the proximal tubule alone", "The thiazide stimulates glucagon release from the pancreas", "Insulin release and sensitivity may be impaired by the thiazide", "The thiazide destroys the beta cells of the pancreatic islets"], a:2, r:"Hyperglycemia and hyperlipidemia: insulin release and sensitivity and lipid metabolism may be impaired (Sec. XXV)."},
  {q:"A patient with glaucoma cannot tolerate oral acetazolamide. What alternative does the trans give?", lvl:4, opts:["An oral loop diuretic taken each morning", "Topical dorzolamide or brinzolamide eye drops", "An oral thiazide diuretic taken each day", "An intravenous infusion of mannitol daily alone"], a:1, r:"Topical: dorzolamide, brinzolamide, commonly prescribed (Sec. XV)."},
  {q:"A patient with a CSF leak after head trauma is given acetazolamide. What is the rationale?", lvl:4, opts:["Bicarbonate is needed for CSF formation, so less CSF is produced", "The drug seals the dural defect through which fluid escapes", "The drug raises intracranial pressure and tamponades the leak alone", "The drug promotes clotting at the site of the dural tear"], a:0, r:"Bicarbonate is necessary for CSF formation, so decreased CSF formation means decreased CSF leakage and decreased signs and symptoms (Sec. XV)."},
  {q:"A patient with hypokalemic periodic paralysis is given acetazolamide, which also lowers potassium. Why is this still rational?", lvl:4, opts:["The potassium fall is trivial and never reaches a harmful level alone", "The drug is given with a potassium infusion in every case", "In some forms the bicarbonate secretion effect is itself helpful", "The paralysis is caused by alkalosis, which the drug reverses"], a:2, r:"Carbonic anhydrase inhibitors can also cause hypokalemia, but in some forms of hypokalemic periodic paralysis this would help with the effect of bicarbonate secretion; it works like potassium hyperpolarization (Sec. XV)."},
  {q:"A patient with chronic kidney disease and an eGFR of 25 is on hydrochlorothiazide with no effect. What is the next step?", lvl:4, opts:["Switch to a loop diuretic, or to indapamide if a thiazide-type is wanted", "Double the hydrochlorothiazide dose and review in a month in every patient", "Add acetazolamide to potentiate the thiazide effect", "Add a potassium-sparing diuretic to the thiazide"], a:0, r:"Thiazide is ineffective when GFR is under `30` mL per minute; change to indapamide if GFR is under `30`, and a loop diuretic is preferred when a diuretic is needed (Sec. XXXIV)."},
  {q:"A patient on furosemide and digoxin develops nausea and visual disturbance. What is the likely link?", lvl:4, opts:["Furosemide has blocked the hepatic metabolism of digoxin", "Hypokalemia has increased digoxin binding at the sodium pump", "Digoxin has blocked the renal secretion of the furosemide alone", "Both drugs compete at the same renal tubular transporter"], a:1, r:"Digoxin: toxicity increases, because diuretic-induced hypokalemia leaves less potassium competing with digoxin at the sodium potassium ATPase (Sec. XXI)."},
  {q:"A patient on furosemide and lisinopril becomes profoundly hypotensive on the first dose. What is the mechanism?", lvl:4, opts:["The ACE inhibitor blocks the renal secretion of the furosemide in every patient", "The furosemide raises the plasma level of the ACE inhibitor", "The combination directly dilates the cerebral vasculature", "Sodium depletion from the diuretic magnifies the ACE inhibitor effect"], a:3, r:"ACE inhibitors: hypotension; the blood-pressure fall is greatest when diuretic-induced sodium depletion is already present (Sec. XXI)."},
  {q:"A patient on a potassium-sparing diuretic develops a normal anion gap acidosis. What is the mechanism?", lvl:4, opts:["Bicarbonate is lost proximally as with acetazolamide treatment in every patient", "Lactate accumulates because tissue perfusion has fallen", "Ketoacids accumulate because insulin secretion is blocked", "Reduced distal hydrogen secretion parallels reduced potassium secretion"], a:3, r:"Hyperchloremic metabolic acidosis: reduced distal hydrogen secretion parallels reduced potassium secretion (Sec. XXX)."},
  {q:"A patient has nephrotic syndrome with a low effective intravascular volume. Why might a potassium-sparing agent help?", lvl:4, opts:["The drug replaces the albumin lost in the urine directly", "The drug closes the glomerular pores and stops the protein loss", "Secondary aldosterone excess is driving the sodium retention", "The drug raises the plasma oncotic pressure substantially"], a:2, r:"Secondary aldosterone excess: heart failure, hepatic cirrhosis with ascites, nephrotic syndrome, low effective intravascular volume (Sec. XXIX)."},
  {q:"A patient on a thiazide has a serum calcium of 10.9 with normal parathyroid hormone. What is the most likely cause?", lvl:4, opts:["An occult malignancy producing parathyroid hormone related peptide in every patient", "The thiazide itself, through enhanced proximal and distal calcium reabsorption", "Primary hyperparathyroidism despite the normal hormone level", "Excessive dietary calcium intake alone without a drug effect"], a:1, r:"In the proximal tubule volume depletion enhances passive calcium reabsorption, and in the DCT lower cell sodium enhances sodium calcium exchange (Sec. XXV)."},
  {q:"A child with nephrogenic diabetes insipidus passes less urine after starting a thiazide. Is this expected?", lvl:4, opts:["Yes, volume contraction raises proximal water reabsorption", "No, a diuretic should always increase the urine volume", "Yes, because the thiazide restores the response to ADH", "No, this indicates that the diagnosis must be incorrect alone"], a:0, r:"Volume contraction increases proximal water reabsorption while DCT blockade reduces hypotonic-fluid formation, paradoxically lowering urine volume (Sec. XXIV)."},
  {q:"A patient on acetazolamide for epilepsy is also taking aspirin regularly. What should be anticipated?", lvl:4, opts:["A complete loss of the anticonvulsant effect of acetazolamide alone", "Accumulation of the acetazolamide with CNS toxicity and acidosis", "A severe metabolic alkalosis from the combined treatment", "An increased risk of calcium phosphate stone formation only"], a:1, r:"Salicylate interaction: concurrent salicylates may cause carbonic anhydrase inhibitor accumulation, CNS toxicity and severe metabolic acidosis (Sec. XVI)."},
  {q:"A patient receives mannitol for raised intraocular pressure and develops heart failure symptoms. Which patient group is most at risk?", lvl:4, opts:["Those with chronic kidney disease, because the drug is not filtered", "Those with limited cardiac reserve, because the ECF expands first", "Those with liver disease, because the drug is not metabolised", "Those with diabetes, because the drug raises blood glucose"], a:1, r:"ECF expansion can worsen decompensation before diuresis occurs (Sec. XXXI)."},
  {q:"A hypertensive patient with mild renal insufficiency and heart failure needs a diuretic. What does Table No. 6 suggest?", lvl:4, opts:["Acetazolamide, because it works earliest in the nephron", "A loop diuretic, for mild renal insufficiency and heart failure", "An osmotic diuretic, for the fastest fluid removal possible alone", "An ADH agonist, to reduce the urine volume at night"], a:1, r:"Table No. 6, hypertension: loop diuretics for mild renal insufficiency and heart failure (Sec. XXXV)."},
  {q:"A patient's chart lists a diuretic that raises urinary sodium but lowers urinary potassium. Which class is it?", lvl:4, opts:["A potassium-sparing diuretic", "A loop diuretic such as furosemide", "A thiazide such as hydrochlorothiazide", "A carbonic anhydrase inhibitor by mouth"], a:0, r:"Summary: urine shows high sodium and less potassium; blood chemistry shows hyperkalemia and hyperchloremic acidosis (Sec. XXVII)."}
  ]}
  ],
  match: [
  {key:"m1", label:"Nephron segment to transporter", pairs:[
    ["Proximal convoluted tubule","NHE3"],
    ["Thick ascending limb","NKCC2"],
    ["Distal convoluted tubule","NCC"],
    ["Collecting tubule principal cell","ENaC"],
    ["Thick ascending limb potassium recycling","ROMK"],
    ["Collecting duct luminal membrane under ADH","AQP2"],
    ["Proximal tubule glucose uptake","SGLT2"],
    ["Distal tubule calcium entry","TRPV5"]
  ]},
  {key:"m2", label:"Drug class to site of action", pairs:[
    ["Carbonic anhydrase inhibitors","Proximal convoluted tubule"],
    ["Osmotic diuretics","Descending limb of the loop of Henle"],
    ["Loop diuretics","Thick ascending limb"],
    ["Thiazides","Distal convoluted tubule"],
    ["Potassium-sparing diuretics","Collecting tubule"],
    ["ADH agonists and antagonists","Collecting duct"]
  ]},
  {key:"m3", label:"Carbonic anhydrase inhibitors", pairs:[
    ["The prototype drug","Acetazolamide"],
    ["Topical agents for glaucoma","Dorzolamide and brinzolamide"],
    ["Oral agents for glaucoma","Dichlorphenamide and methazolamide"],
    ["Percentage inhibition of bicarbonate reabsorption","`45%`"],
    ["The acid-base result","Hyperchloremic metabolic acidosis"],
    ["The four-letter mnemonic","GUMA"],
    ["The stone type caused","Calcium and phosphate"],
    ["The dangerous co-prescription","Salicylates"]
  ]},
  {key:"m4", label:"Loop diuretics", pairs:[
    ["The non-sulfonamide loop diuretic","Ethacrynic acid"],
    ["The characteristic ear toxicity","Ototoxicity with tinnitus"],
    ["The acid-base result","Metabolic alkalosis"],
    ["The cation lost most severely besides potassium","Magnesium"],
    ["Investigational use in a neurodevelopmental disorder","Bumetanide"],
    ["Partner therapy in hypercalcemia","Saline infusion"],
    ["Drug whose toxicity rises through hypokalemia","Digoxin"],
    ["Drug whose clearance falls when co-prescribed","Lithium"]
  ]},
  {key:"m5", label:"Thiazide diuretics", pairs:[
    ["Drug of choice for hypertension, longer half-life","Chlorthalidone"],
    ["Two agents that still work at low GFR","Indapamide and bendroflumethiazide"],
    ["The agent with a skin cancer signal","Bendroflumethiazide"],
    ["The transporter thiazides compete with for urate","OATP1"],
    ["Direction of urinary calcium","Lowered"],
    ["Direction of blood calcium","Raised"],
    ["Rise in total cholesterol and LDL","`5` to `15%`"],
    ["The paradoxical indication","Nephrogenic diabetes insipidus"]
  ]},
  {key:"m6", label:"Potassium-sparing diuretics by mechanism", pairs:[
    ["Mineralocorticoid receptor blockade, steroidal","Spironolactone and eplerenone"],
    ["Mineralocorticoid receptor blockade, non-steroidal","Finerenone and esaxerenone"],
    ["Direct ENaC blockade","Amiloride and triamterene"],
    ["Aldosterone synthase inhibition","Baxdrostat"],
    ["An antibiotic that behaves like triamterene","Trimethoprim"],
    ["The shared electrolyte result","Hyperkalemia"]
  ]},
  {key:"m7", label:"Potassium-sparing drug to its distinguishing feature", pairs:[
    ["Gynecomastia and reduced libido","Spironolactone"],
    ["Greater receptor selectivity, fewer sex-hormone effects","Eplerenone"],
    ["Cardioprotection in type 2 diabetes","Finerenone"],
    ["Reduced albuminuria in type 2 diabetes","Esaxerenone"],
    ["Shorter half-life, given more often","Triamterene"],
    ["Drug of choice for lithium-induced diabetes insipidus","Amiloride"],
    ["Selectivity of `100` to `1` for CYP11b2","Baxdrostat"],
    ["Levels raised by erythromycin and grapefruit juice","Eplerenone"]
  ]},
  {key:"m8", label:"ADH drugs", pairs:[
    ["ADH agonist for central diabetes insipidus","Desmopressin"],
    ["Non-selective ADH antagonists","Lithium and demeclocycline"],
    ["Vaptan acting at V1a as well as V2","Conivaptan"],
    ["Drug of choice for SIADH","Tolvaptan"],
    ["Drug of choice in heart failure, given intravenously","Conivaptan"],
    ["Drug of choice in polycystic kidney disease","Tolvaptan"],
    ["Avoided in liver disease","Demeclocycline"],
    ["Never given in nephrogenic diabetes insipidus","Tolvaptan"]
  ]},
  {key:"m9", label:"Condition to diuretic of choice, Table No. 7", pairs:[
    ["Congestive heart failure","Furosemide"],
    ["Acute pulmonary edema","Furosemide"],
    ["Hypertension","Hydrochlorothiazide"],
    ["Hepatic cirrhosis","Spironolactone"],
    ["Lithium-induced diabetes insipidus","Amiloride"],
    ["Calcium stones","Hydrochlorothiazide"],
    ["Hirsutism","Spironolactone"],
    ["Idiopathic hypercalcemia","Furosemide"]
  ]},
  {key:"m10", label:"Class to blood chemistry, Table No. 8", pairs:[
    ["Carbonic anhydrase inhibitors","Hypokalemia with acidosis and hyperchloremia"],
    ["Loop diuretics","Hypokalemia with alkalosis and hypomagnesemia"],
    ["Thiazides","Hypokalemia with alkalosis and hypercalcemia"],
    ["Potassium-sparing agents","Hyperkalemia with acidosis"]
  ]},
  {key:"m11", label:"Numbers from this module", pairs:[
    ["Sodium reabsorbed in the proximal tubule","`65%`"],
    ["Bicarbonate reabsorbed in the proximal tubule","`85%`"],
    ["Glucose and amino acids reabsorbed proximally","`100%`"],
    ["Sodium reabsorbed in the loop of Henle","`15` to `25%`"],
    ["Bicarbonate reabsorption blocked by acetazolamide","`45%`"],
    ["Filtered glucose reclaimed by SGLT2","`90%`"],
    ["Blood glucose reduction by SGLT2 inhibitors","`40` to `50%`"],
    ["Mannitol test dose","`12.5` g intravenously"]
  ]},
  {key:"m12", label:"The seven cases to their answers", pairs:[
    ["Idiopathic hypercalciuria in a 7 year old boy","Thiazide diuretics"],
    ["Amiloride for cirrhotic ascites","Monitor for hyperkalemia"],
    ["Hypokalemia on furosemide in heart failure","Add spironolactone"],
    ["Tinnitus with gentamicin and a heart drug","Ethacrynic acid"],
    ["Bradycardia on lisinopril, a thiazide and amiloride","Raised serum potassium"],
    ["Edema with a metabolic alkalosis","Acetazolamide"],
    ["Serum calcium of 16.5 in prostate cancer","Furosemide plus saline"]
  ]}
  ],
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m22", value:{title:"M22 Summary Tables", tables:[
 {title:"Nephron segments at a glance", cols:["Segment","Transporter","Water","Sodium reabsorbed","Drug class"], rows:[
  ["Proximal convoluted tubule","NHE3 with carbonic anhydrase, and SGLT2","Permeable, isoosmolar","`65%`","Carbonic anhydrase inhibitors, SGLT2 inhibitors"],
  ["Descending limb","None active","Permeable","None","Osmotic diuretics"],
  ["Thin ascending limb","Passive sodium chloride exit","Impermeable","Small","None"],
  ["Thick ascending limb","NKCC2 with ROMK","Impermeable, diluting segment","`15` to `25%`","Loop diuretics"],
  ["Distal convoluted tubule","NCC, with PTH for calcium","Impermeable","`5` to `8%`","Thiazides"],
  ["Collecting tubule","ENaC under aldosterone","Permeable only with ADH","The final `2` to `5%`","Potassium-sparing diuretics, ADH drugs"]
 ]},
 {title:"Proximal tubule reabsorption figures", cols:["Substance","Fraction reabsorbed"], rows:[
  ["Sodium, potassium, calcium and magnesium","`65%`"],
  ["Sodium bicarbonate","`85%`"],
  ["Glucose and amino acids","`100%`"],
  ["Segment where drugs and uric acid are handled","S2"]
 ]},
 {title:"Tubuloglomerular feedback", cols:["Sodium chloride delivery","Mediator","Afferent arteriole","GFR and renin"], rows:[
  ["High","Adenosine at the A1 receptor","Constricts","GFR falls, renin falls, urine decreases"],
  ["Low","Nitric oxide and PGE2","Dilates","GFR supported, renin rises, sodium retained"]
 ]},
 {title:"The vasopressin receptors", cols:["Receptor","Location","Effect"], rows:[
  ["V1a","Vascular smooth muscle","Vasoconstriction"],
  ["V1b, also V3","Anterior pituitary","ACTH release"],
  ["V2","Collecting duct basolateral membrane","cAMP, AQP2 insertion, water reabsorption"]
 ]},
 {title:"Natriuretic peptides", cols:["Peptide","Source","Drug form"], rows:[
  ["ANP","Atria","Carperitide"],
  ["BNP","Ventricles","Nesiritide"],
  ["CNP","Endothelium and central nervous system","None named"],
  ["Urodilatin","Kidney","None named"]
 ]},
 {title:"Carbonic anhydrase inhibitors", cols:["Item","Detail"], rows:[
  ["Target","The enzyme carbonic anhydrase, not the exchanger"],
  ["Bicarbonate reabsorption blocked","`45%`"],
  ["Drugs","Acetazolamide, brinzolamide, dorzolamide, dichlorphenamide, methazolamide"],
  ["Urine","Raised sodium, potassium, calcium, bicarbonate, phosphate"],
  ["Blood","Hypokalemia and hyperchloremic metabolic acidosis"],
  ["Why efficacy fades","Downstream segments reclaim the solute over several days"],
  ["Indications","GUMA: glaucoma, urinary alkalinization, metabolic alkalosis, acute mountain sickness"],
  ["Other uses","CSF leak, idiopathic intracranial hypertension, nephrogenic DI, epilepsy, Meniere disease, Kleine-Levin syndrome, hypokalemic periodic paralysis, hyperphosphatemia"],
  ["Toxicities","Sulfonamide reactions, acidosis, calcium phosphate stones, phosphorus and potassium wasting"],
  ["Avoid in","Hyperammonemia, hepatic encephalopathy, sulfonamide allergy, with salicylates"]
 ]},
 {title:"SGLT2 inhibitors", cols:["Item","Detail"], rows:[
  ["Target","SGLT2 in the proximal tubule"],
  ["Filtered glucose normally reclaimed","`90%`"],
  ["Blood glucose lowered","`40` to `50%`"],
  ["Drugs","Dapagliflozin, ipragliflozin, canagliflozin, empagliflozin, ertugliflozin"],
  ["Urine","Glucose plus `3` or `4`, protein negative, sodium mildly raised, potassium unchanged"],
  ["Extra benefits","Cardioprotection, renoprotection, weight loss"],
  ["RAAS link","Angiotensin II raises SGLT2 expression via AT1"],
  ["Adverse effects","Urinary tract and fungal infections, vaginal itchiness"]
 ]},
 {title:"Loop diuretics", cols:["Item","Detail"], rows:[
  ["Target","NKCC2 in the thick ascending limb"],
  ["Drugs","Furosemide, torsemide, bumetanide, ethacrynic acid"],
  ["Non-sulfonamide member","Ethacrynic acid"],
  ["Urine","Raised sodium, potassium, calcium, magnesium, chloride; decreased bicarbonate"],
  ["Blood","Hypokalemia, alkalosis, hypomagnesemia, hyperuricemia"],
  ["Indications","Acute pulmonary edema, heart failure, edema, acute kidney injury, hypercalcemia with saline, hyperkalemia"],
  ["Toxicities","Volume depletion, hypokalemic alkalosis, hypomagnesemia, ototoxicity, hyperuricemia"],
  ["Interactions","Lithium accumulation, hypotension with ACE inhibitors, blunting by NSAIDs, digoxin toxicity"]
 ]},
 {title:"Thiazide diuretics", cols:["Item","Detail"], rows:[
  ["Target","NCC in the distal convoluted tubule"],
  ["Drugs","Chlorothiazide, hydrochlorothiazide, chlorthalidone, indapamide, bendroflumethiazide"],
  ["Urine","Raised sodium, potassium, chloride; LOWERED calcium"],
  ["Blood","Hypokalemia, alkalosis, RAISED calcium, hyperuricemia"],
  ["Two hyperuricemia mechanisms","Volume depletion, and competition at the OAT transporter"],
  ["Limit of usefulness","eGFR under `30` to `40`, except indapamide and bendroflumethiazide"],
  ["Indications","Hypertension, heart failure and edema, idiopathic hypercalciuria, nephrogenic diabetes insipidus"],
  ["Toxicities","Hypokalemic alkalosis, hyponatremia, hypomagnesemia, hypercalcemia, hyperglycemia, hyperlipidemia, gout, skin reactions"]
 ]},
 {title:"Potassium-sparing diuretics", cols:["Mechanism","Drugs","Key point"], rows:[
  ["Mineralocorticoid receptor blockade","Spironolactone, eplerenone, finerenone, esaxerenone, apararenone","Spironolactone binds the androgen receptor; eplerenone is selective"],
  ["Direct ENaC blockade","Amiloride, triamterene; trimethoprim behaves similarly","Acts downstream of aldosterone"],
  ["Aldosterone synthase inhibition","Baxdrostat","`100` to `1` selectivity for CYP11b2 over CYP11b1"]
 ]},
 {title:"Table No. 4 Mineralocorticoid receptor antagonists", cols:["Drug","Oral availability","Half-life in hours","Elimination"], rows:[
  ["Spironolactone","About `65%`","About `1.6`","Metabolism"],
  ["Canrenone","`80%`","`3.7` to `22`","Metabolism"],
  ["Potassium canrenoate","`100%`","`3.7` to `22`","Metabolism"],
  ["Eplerenone","`69%`","About `5`","Metabolism"],
  ["Finerenone","`44%`","About `5`","Metabolism"]
 ]},
 {title:"Potassium-sparing indications and hazards", cols:["Item","Detail"], rows:[
  ["Primary mineralocorticoid excess","Conn syndrome and ectopic ACTH production"],
  ["Resistant hypertension","Potassium-sparing agents are the drug of choice"],
  ["Secondary aldosterone excess","Heart failure, cirrhosis with ascites, nephrotic syndrome"],
  ["Add-on therapy","Counters the aldosterone response to loop or thiazide diuretics"],
  ["Other uses","Spironolactone for acne, hirsutism, polycystic ovary syndrome"],
  ["Dominant hazard","Hyperkalemia, worse with renal disease or reduced RAAS activity"],
  ["Additive drugs","ACE inhibitors, ARBs, aliskiren, beta blockers, NSAIDs"],
  ["Eplerenone interaction","CYP3A4 inhibitors: erythromycin, fluconazole, grapefruit juice"],
  ["Reported renal failure","Triamterene with indomethacin"]
 ]},
 {title:"Osmotic diuretics", cols:["Item","Detail"], rows:[
  ["Drugs","Mannitol, glycerin, isosorbide, urea"],
  ["Main site","Descending limb of the loop of Henle"],
  ["Sequence","Water out of cells, ECF expansion, then lower medullary tonicity"],
  ["Indications","Increase urine flow, excrete cisplatin, lower intracranial and intraocular pressure"],
  ["Test dose","`12.5` g intravenous mannitol, target over `50` mL per hour for `3` hours"],
  ["Toxicities","ECF expansion, dehydration, hypernatremia, hyperkalemia, dilutional hyponatremia, acute renal failure"]
 ]},
 {title:"ADH agonists and antagonists", cols:["Group","Drugs","Use"], rows:[
  ["Agonists","Vasopressin, desmopressin","Central diabetes insipidus; hazard is water intoxication"],
  ["Non-selective antagonists","Lithium, demeclocycline","Blunt the renal response to ADH"],
  ["V1a and V2 antagonist","Conivaptan","Intravenous drug of choice in heart failure"],
  ["V2 selective antagonists","Tolvaptan, lixivaptan, mozavaptan, satavaptan","Tolvaptan for SIADH and polycystic kidney disease"]
 ]},
 {title:"Diabetes insipidus compared", cols:["Feature","Central","Nephrogenic"], rows:[
  ["Problem","Inadequate ADH release","Renal unresponsiveness to ADH"],
  ["Response to desmopressin","Urine concentrates","Urine does not concentrate"],
  ["Treatment","Desmopressin","Thiazide, amiloride for lithium-induced"],
  ["Drug to avoid","None of the vaptans is indicated","Tolvaptan, which would worsen it"]
 ]},
 {title:"Table No. 5 Edematous states", cols:["State","Drug of choice","Cautions"], rows:[
  ["Heart failure","Loop diuretics","Reduce preload and pulmonary congestion"],
  ["Kidney disease and renal failure","Thiazide, or loop; indapamide if GFR under `30`","Avoid acetazolamide and potassium-sparing agents"],
  ["Hepatic cirrhosis","Spironolactone or eplerenone, with or without a loop diuretic","Avoid vaptans, which raise liver enzymes"],
  ["Idiopathic edema","Spironolactone","Fluctuating salt retention"]
 ]},
 {title:"Table No. 6 Non-edematous states", cols:["State","Drugs"], rows:[
  ["Hypertension","Hydrochlorothiazide; chlorthalidone as drug of choice; loop diuretic if eGFR under `30`; spironolactone if resistant"],
  ["Nephrolithiasis","Thiazide, which enhances calcium reabsorption in the DCT"],
  ["Hypercalcemia","Saline plus loop diuretics"],
  ["Diabetes insipidus","Thiazide for nephrogenic; ADH agonist for central"],
  ["Renal and cardiac protection","Finerenone"]
 ]},
 {title:"Table No. 7 Choice of diuretics in clinical practice", cols:["Condition","Diuretic of choice"], rows:[
  ["Congestive heart failure","Furosemide"],
  ["Acute pulmonary edema","Furosemide"],
  ["Hypertension","Hydrochlorothiazide"],
  ["Hepatic cirrhosis","Spironolactone"],
  ["Lithium-induced diabetes insipidus","Amiloride"],
  ["Calcium stones","Hydrochlorothiazide"],
  ["Idiopathic hypercalciuria","Hydrochlorothiazide"],
  ["Hirsutism","Spironolactone"],
  ["Polycystic ovary syndrome","Spironolactone"],
  ["Idiopathic hypercalcemia","Furosemide"],
  ["Nephrogenic diabetes insipidus","Hydrochlorothiazide"]
 ]},
 {title:"Table No. 8 Review of major diuretic classes", cols:["Class","Mechanism","Urine","Blood"], rows:[
  ["Carbonic anhydrase inhibitors","Inhibit carbonic anhydrase in the PCT","Raised sodium, potassium, calcium, bicarbonate, phosphate","Hypokalemia, acidosis, hyperchloremia"],
  ["Loop diuretics","Inhibit NKCC2 in the thick ascending limb","Raised sodium, potassium, calcium, magnesium, chloride; decreased bicarbonate","Hypokalemia, alkalosis, hypomagnesemia, hypocalcemia"],
  ["Thiazides","Inhibit NCC; the table prints PCT but the DCT is meant","Raised sodium, potassium, chloride; decreased calcium","Hypokalemia, alkalosis, hypercalcemia, hyperuricemia"],
  ["Potassium-sparing agents","Block sodium channels or the aldosterone receptor in the collecting tubule","Raised sodium, decreased potassium","Hyperkalemia, acidosis"]
 ]},
 {title:"The seven cases", cols:["Case","Scenario","Answer"], rows:[
  ["1","Boy with flank pain and idiopathic hypercalciuria","Thiazide diuretics"],
  ["2","Woman on amiloride for cirrhotic ascites","Watch for hyperkalemia"],
  ["3","Hypokalemia on furosemide in heart failure","Spironolactone"],
  ["4","Tinnitus after gentamicin plus a heart drug","Ethacrynic acid"],
  ["5","Bradycardia on lisinopril, bendroflumethiazide and amiloride","Raised serum potassium"],
  ["6","Edema with metabolic alkalosis in heart failure","Acetazolamide"],
  ["7","Serum calcium of 16.5 in prostate cancer","Furosemide plus saline infusion"]
 ]},
 {title:"Interactions to remember", cols:["Drug pair","Consequence"], rows:[
  ["Loop diuretic and lithium","Lithium clearance falls, risk of toxicity"],
  ["Loop diuretic and ACE inhibitor","Marked hypotension"],
  ["Loop diuretic and NSAID","Diuretic effect blunted"],
  ["Loop diuretic and digoxin","Digoxin toxicity through hypokalemia"],
  ["Carbonic anhydrase inhibitor and salicylate","Drug accumulation, CNS toxicity, severe acidosis"],
  ["Potassium-sparing agent and ACE inhibitor or ARB","Additive hyperkalemia"],
  ["Eplerenone and a CYP3A4 inhibitor","Raised eplerenone levels"],
  ["Triamterene and indomethacin","Acute renal failure"],
  ["Trimethoprim with any potassium-sparing agent","Additive hyperkalemia"]
 ]},
 {title:"Source slips in this trans", cols:["Where","What it says","What is meant"], rows:[
  ["Table No. 8, thiazide row","Inhibit sodium chloride in the PCT","The distal convoluted tubule"],
  ["Several places","HCO2","HCO3, bicarbonate"],
  ["Potassium-sparing drug list","Apxarenone","Apararenone"],
  ["Loop diuretic hyperuricemia","Blood volume decreases then GFR increases","Effective volume falls and proximal reabsorption rises"],
  ["Thiazide table","Decreased Ca2 plus k","Decreased urinary calcium"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
