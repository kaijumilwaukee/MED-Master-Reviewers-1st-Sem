// PED20 M15 · Fluids and Electrolytes
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m15", short: "M15 · Fluids and Electrolytes", meta: "Module 15 · Dr. Lea Marie Yap-Angeles · October 13, 2026", look: "vivid", sections: [
  {id: "m15-s1", title: "I. Total Body Water", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Yap-Angeles. Figures No. 4 to 7 are text flow charts, so they were redrawn as flows, and Figure No. 3 was typed out as a table."},
    {t: "prose", text: "**Water** is the most plentiful component of the body. **Total body water (TBW)** as a percentage of body weight is **highest in the fetus**, reaching up to 90% in early life."},
    {t: "table", title: "TBW by age", head: ["Age", "TBW, % of body weight"], rows: [
      ["Early fetus", "Up to 90%"],
      ["**Preterm newborn**", "Higher than term"],
      ["**Term newborn**", "About 75%"],
      ["**1 year to puberty**", "About 60%, stable"],
      ["**End of puberty, male**", "Stays about 60%"],
      ["**End of puberty, female**", "Falls to about **50 to 55%**"]
    ], noFolders: true, widths: [50, 50], pad: "tight"},
    {t: "figure", slot: "m15-m15-f1", label: "Figure No. 1", caption: "TBW, ICF and ECF as a percentage of body weight by age.", describes: "TBW falls from fetus to 1 year. ECF starts above ICF and the lines cross in early infancy."},
    {t: "list", items: ["**Muscle holds more water than fat.** At puberty males gain muscle and females gain fat, so female TBW falls.", "**Overweight children** have a lower TBW percentage because of high fat.", "In **dehydration**, TBW falls and becomes a smaller percentage of body weight."]},
    {t: "head", text: "ECF and ICF after birth", lvl: 1},
    {t: "list", items: ["In the fetus and newborn, extracellular fluid (ECF) is larger than intracellular fluid (ICF).", "**Postnatal diuresis** causes an immediate fall in ECF.", "ICF keeps expanding from **cellular growth**.", "By 1 year, the ratio is close to the adult level, **ICF above ECF**."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do infants dehydrate so fast? 2. Why does a term baby lose weight in the first days?", answer: "1. Most of their water sits in the ECF, which is the first to be lost, and they lose more through skin and stool for their size. 2. Postnatal diuresis removes extra ECF. This is normal, not poor feeding."}
  ]},
  {id: "m15-s2", title: "II. Fluid Compartments and Electrolytes", blocks: [
    {t: "figure", slot: "m15-m15-f2", label: "Figure No. 2", caption: "Components of TBW.", describes: "Blocks: intracellular 30 to 40%, interstitial 15%, plasma 5%."},
    {t: "table", title: "Fluid compartments", head: ["Compartment", "% of body weight", "Notes"], rows: [
      ["**Intracellular fluid (ICF)**", "**30 to 40%**", "Larger compartment after age 1. Holds most of the potassium and the intracellular anions"],
      ["**Extracellular fluid (ECF)**", "**20 to 25%**", "Plasma plus interstitial fluid"],
      ["**Plasma**", "5%", "Major component of the vascular space"],
      ["**Interstitial fluid**", "15%", "Between the cells"]
    ], noFolders: true, widths: [30, 24, 46], pad: "snug"},
    {t: "prose", text: "Plasma and interstitial fluid stay in balance through **hydrostatic and oncotic pressure**, which is crucial for tissue perfusion. Plasma has more **albumin**, so it draws water into the vessels. This depends on the **limited permeability of capillaries to albumin**."},
    {t: "table", title: "Major cations and anions (mEq/L)", head: ["Ion", "Plasma", "Intracellular"], rows: [
      ["## Cations"],
      ["**Sodium**", "140", "13"],
      ["**Potassium**", "4", "140"],
      ["Calcium", "2.5", "None shown"],
      ["Magnesium", "1.1", "7"],
      ["## Anions"],
      ["**Chloride**", "104", "3"],
      ["Bicarbonate", "24", "10"],
      ["Protein", "14", "40"],
      ["**Phosphate**", "2", "107"],
      ["Other", "6", "None shown"]
    ], noFolders: true, widths: [40, 30, 30], pad: "tight", fromFig: "Figure No. 3"},
    {t: "list", items: ["ECF: main cation **sodium**, main anion **chloride**.", "ICF: main cation **potassium**, almost **30 times** the ECF level, and main anion **phosphate**.", "Anions differ because some intracellular molecules cannot cross the cell membrane.", "The ~~Na-K ATPase~~ pump moves sodium out and potassium in, helped by membrane ion channels."]},
    {t: "prose", text: "**Serum electrolytes show only the ECF.** They do not represent total body electrolytes, since the ICF cannot be measured. Keep this in mind when correcting a disorder."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does a low albumin cause edema? 2. Why can serum potassium be normal with a large body deficit?", answer: "1. Less oncotic pull means water stays in the interstitial space. 2. Nearly all potassium is inside cells, and it shifts out to hold the serum level, as in diabetic ketoacidosis."}
  ]},
  {id: "m15-s3", title: "III. Osmolality and Its Regulation", blocks: [
    {t: "prose", text: "ICF and ECF are in **osmotic equilibrium**: water crosses the cell membrane toward the side with the higher concentration. Normal plasma osmolality is 285 to 295 mOsm/kg."},
    {t: "table", title: "Terms", head: ["Term", "Meaning"], rows: [
      ["**Effective osmolality (tonicity)**", "The osmotic force that moves water between ICF and ECF"],
      ["**Osmolal gap**", "Measured osmolality is above the calculated by **more than 10 mOsm/kg**. Seen with unmeasured osmoles: mannitol, ethylene glycol, ethanol"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "note", label: "AI explains", text: "Calculated osmolality = 2 x Na + glucose/18 + BUN/2.8, with glucose and BUN in mg/dL. For Na 140, glucose 90 and BUN 14: 280 + 5 + 5 = 290."},
    {t: "flow", title: "ADH pathway", nodes: [
      {t: "Effective osmolality rises", sub: "Sensed by the hypothalamus"},
      {t: "ADH is secreted", sub: "Antidiuretic hormone"},
      {t: "V2 receptor", sub: "Collecting duct cells"},
      {t: "cAMP rises", sub: "Second messenger"},
      {t: "Permeability to water rises", sub: "Water is reabsorbed"},
      {t: "Concentrated urine", sub: "Less water excretion"}
    ]},
    {t: "flow", title: "Thirst pathway", nodes: [
      {t: "Serum osmolality rises", sub: ""},
      {t: "Hypothalamus", sub: ""},
      {t: "Cerebral cortex", sub: ""},
      {t: "Thirst", sub: "The child drinks"}
    ], style: "pills"},
    {t: "list", items: ["~~ADH~~ (antidiuretic hormone) is not all or nothing. The response is **graduated**, by plasma osmolality and intravascular volume.", "**Volume beats osmolality**: volume depletion stimulates ADH and thirst whatever the plasma osmolality is."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is urea not an effective osmole? 2. Why can a dehydrated child be hyponatremic?", answer: "1. It crosses cell membranes freely, so it does not pull water from one side. 2. Low volume keeps ADH on, so water is held even though sodium is already low."}
  ]},
  {id: "m15-s4", title: "IV. Regulation of Volume", blocks: [
    {t: "prose", text: "Adequate intravascular volume is critical for survival, since either deficit or overload causes morbidity and mortality. Sodium balance is the main regulator of volume status, and the **kidney** decides sodium balance by changing how much filtered sodium is reabsorbed."},
    {t: "table", title: "Sodium handling along the nephron", head: ["Site", "Role"], rows: [
      ["**Proximal tubule and loop of Henle**", "Reabsorb the **majority** of filtered sodium"],
      ["**Distal tubule and collecting duct**", "**Precise regulation** of sodium balance"]
    ], noFolders: true, widths: [44, 56], pad: "snug"},
    {t: "flow", title: "Volume falls: renin-angiotensin-aldosterone", nodes: [
      {t: "Effective volume falls", sub: "Sensed by the juxtaglomerular apparatus"},
      {t: "Renin", sub: "Acts on angiotensinogen"},
      {t: "Angiotensin I", sub: "Changed by ACE"},
      {t: "Angiotensin II", sub: "Vasoconstriction, sodium reabsorption"},
      {t: "Aldosterone", sub: "Sodium and water in, potassium out"}
    ]},
    {t: "list", items: ["~~Angiotensin II~~: vasoconstriction raises blood pressure, blood volume rises, and ~~aldosterone~~ is made.", "~~Aldosterone~~: more **sodium and water reabsorption**, more **potassium secretion** in urine."]},
    {t: "flow", title: "Volume rises: atrial natriuretic peptide", nodes: [
      {t: "Volume expansion", sub: "Atrial wall distends"},
      {t: "ANP released", sub: "From the atria"},
      {t: "GFR rises", sub: "More filtered"},
      {t: "Sodium reabsorption blocked", sub: "In the collecting duct"}
    ]},
    {t: "prose", text: "~~Atrial natriuretic peptide (ANP)~~ is the brake: it raises the glomerular filtration rate (GFR) and wastes sodium."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is sodium, not water, the volume regulator? 2. Why does vomiting lead to low potassium?", answer: "1. Sodium stays in the ECF and water follows it. Water alone spreads into cells, so only a small part stays in the vessels. 2. Volume loss turns on aldosterone, which trades potassium for sodium in the urine."}
  ]},
  {id: "m15-s5", title: "V. Sodium and the Causes of Hypernatremia", blocks: [
    {t: "prose", text: "**Sodium** is the dominant cation of the ECF, the main determinant of extracellular osmolality, and critical for intravascular volume."},
    {t: "list", items: ["**Intake**: diet, no more than 2,500 mg a day. **Glucose enhances sodium absorption** through a cotransport system.", "**Excretion**: stool (minimal unless there is diarrhea), sweat, and the **kidney, the principal site** of regulation."]},
    {t: "prose", text: "**Hypernatremia** here is a sodium **above 150 mEq/L**."},
    {t: "table", title: "Causes of hypernatremia", head: ["Group", "Causes"], rows: [
      ["## Excess sodium"],
      ["Intake", "**Improperly mixed formula**, seawater or NaCl ingestion, intentional salt poisoning (child abuse or Munchausen syndrome by proxy)"],
      ["Given", "Excess sodium bicarbonate, IV **hypertonic saline**"],
      ["Hormone", "Hyperaldosteronism"],
      ["## Water deficit"],
      ["**Nephrogenic diabetes insipidus**", "Acquired, X-linked, autosomal recessive, autosomal dominant"],
      ["Insensible losses", "**Premature infants, radiant warmers, phototherapy**"],
      ["Inadequate intake", "**Ineffective breastfeeding**, neglect or abuse, **adipsia** (no thirst, from damage to the hypothalamus such as trauma)"],
      ["## Water and sodium deficit"],
      ["Gastrointestinal", "**Diarrhea**, emesis or nasogastric suction, osmotic cathartics (lactulose)"],
      ["Skin", "Burns, excessive sweating"],
      ["Kidney", "Osmotic diuretics (mannitol), diabetes insipidus, chronic kidney disease (dysplasia and obstructive uropathy), polyuric phase of acute tubular necrosis"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "prose", text: "**Formula**: some mothers add extra powder in the belief that thicker milk is healthier. The infant relies on milk alone, cannot express thirst, and cannot refuse the salty taste."},
    {t: "prose", text: "**Nephrogenic diabetes insipidus** causes hypernatremia when the child has no access to water or cannot drink: neurologic impairment, immature infants, vomiting, anorexia."},
    {t: "note", label: "AI suggests", text: "Nelson defines hypernatremia as above 145 mEq/L, and notes that 150 is sometimes used. The trans says adipsia leads to hyponatremia, but no thirst means less water, so it is hypernatremia. Diabetes mellitus, not insipidus, belongs in the water and sodium deficit list, since diabetes insipidus loses water only."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do breastfed newborns get hypernatremia? 2. Why does diarrhea sometimes raise sodium?", answer: "1. Little milk intake plus normal skin losses leaves a pure water deficit, and milk sodium stays high when little is removed. 2. Watery stool often holds less sodium than plasma, so more water than sodium is lost, worse if the child cannot drink."}
  ]},
  {id: "m15-s6", title: "VI. Hypernatremia: Clinical Manifestations", blocks: [
    {t: "prose", text: "Most patients come in with **dehydration**, but look better than their water loss."},
    {t: "flow", title: "Why the signs are late", nodes: [
      {t: "ECF sodium rises", sub: "Osmolality rises"},
      {t: "Water leaves cells", sub: "ICF to ECF"},
      {t: "Vessels stay full", sub: "BP and urine output held"},
      {t: "Losses continue", sub: "Dehydration shows late"}
    ]},
    {t: "list", items: ["**Irritable, restless, weak, lethargic.**", "**High-pitched cry, hyperpnea.**", "**Very thirsty** if alert. May be febrile.", "**Hyperglycemia and mild hypocalcemia.**"]},
    {t: "head", text: "Brain hemorrhage, the most devastating consequence", lvl: 1},
    {t: "flow", title: "Shrinking brain", nodes: [
      {t: "Water leaves brain cells", sub: "Brain volume shrinks"},
      {t: "Brain pulls from the skull", sub: "And from the meninges"},
      {t: "Vessels stretch", sub: "Intracerebral and bridging veins"},
      {t: "Hemorrhage", sub: "Seizures and coma"}
    ]},
    {t: "table", title: "Other complications", head: ["Complication", "Notes"], rows: [
      ["**Seizures and coma**", "From hemorrhage, but **most often during correction** of hypernatremia"],
      ["**Central pontine and extrapontine myelinolysis**", "Demyelination with sodium swings"],
      ["**Thrombosis**", "From dehydration and a hypercoagulable state: stroke, dural sinus thrombosis, peripheral and **renal vein thrombosis**"]
    ], noFolders: true, widths: [40, 60], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The trans links myelinolysis to rapid correction of hypernatremia. The classic cause is rapid correction of chronic hyponatremia. Rapid correction of hypernatremia causes cerebral edema."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why can the pinched skin feel doughy? 2. Why is the child irritable, not limp?", answer: "1. Water shifts from cells to the ECF, so the skin does not tent as in other dehydration. 2. Shrunken brain cells fire abnormally, while blood pressure is still kept up."}
  ]},
  {id: "m15-s7", title: "VII. Hypernatremia: Treatment", blocks: [
    {t: "flow", title: "Brain adaptation and the danger of speed", nodes: [
      {t: "Slow hypernatremia", sub: "Brain cells shrink"},
      {t: "Idiogenic osmoles form", sub: "Electrolytes also enter"},
      {t: "Brain osmolality rises", sub: "Water returns, size restored"},
      {t: "Sodium lowered too fast", sub: "Plasma is now dilute"},
      {t: "Water rushes in", sub: "Cerebral edema"}
    ]},
    {t: "prose", text: "**Goal**: lower serum sodium by no more than 12 mEq/L every 24 hours, or 0.5 mEq/L per hour. {MK}"},
    {t: "list", items: ["**Idiogenic osmoles** are molecules the brain makes to raise its own osmolality and keep its water.", "A **good history** tells how fast it developed.", "If it developed quickly, the brain has not made osmoles. Acute severe hypernatremia from sodium administration can be corrected rapidly."]},
    {t: "table", title: "Treatment by situation", head: ["Situation", "Treatment"], rows: [
      ["**Hypernatremic dehydration**", "First priority: restore intravascular volume with isotonic fluid. Normal saline is preferred. Lactated Ringer has less sodium and may drop serum sodium faster"],
      ["**Sodium overload**", "Sodium-free IV fluid (**D5W**), **loop diuretics**, peritoneal dialysis"],
      ["**Hyperglycemia**", "Usually **no insulin**. Lower the glucose in the IV fluid"],
      ["**All**", "Treat the underlying cause"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "note", label: "AI suggests", text: "Recent editions of Nelson set a slower limit of about 10 mEq/L per 24 hours. Use the 12 of the lecture for the exam and the lower one in practice."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why not give insulin for the high glucose? 2. Why start with normal saline if sodium is already high? 3. A child seizes 6 hours into treatment. What happened?", answer: "1. A fast fall in glucose lowers plasma osmolality at once, which adds to the risk of cerebral edema. 2. At 154 mEq/L it is dilute for this patient, so it fills the vessels while lowering sodium slowly. 3. Sodium fell too fast and the brain swelled. Give hypertonic saline."}
  ]},
  {id: "m15-s8", title: "VIII. Hyponatremia: Classification and Hypovolemic Causes", blocks: [
    {t: "prose", text: "**Hyponatremia** is a serum sodium **below 135 mEq/L**. First ask if it is true, then ask for the volume status."},
    {t: "table", title: "False and dilutional hyponatremia", head: ["Type", "Serum osmolality", "Cause"], rows: [
      ["**Pseudohyponatremia**", "**Normal**", "High plasma **lipids** (cholesterol, triglycerides) or **protein** (IVIG infusion, hypergammaglobulinemia)"],
      ["**Hyperosmolarity**", "**High**", "Dilution: water shifts from ICF to ECF. **Hyperglycemia, mannitol**"],
      ["**True hyponatremia**", "**Low**", "Hypovolemic, euvolemic or hypervolemic"]
    ], noFolders: true, widths: [30, 24, 46], pad: "snug"},
    {t: "table", title: "Causes of hypovolemic hyponatremia", head: ["Group", "Causes"], rows: [
      ["## Extrarenal"],
      ["**Gastrointestinal**", "Emesis, **diarrhea: the most common cause**"],
      ["Skin", "Sweating and burns. Sodium-rich sweat in **cystic fibrosis**, pseudohypoaldosteronism, aldosterone deficiency"],
      ["Third space losses", "Hyponatremia appears when **hypotonic fluid** replaces isotonic losses"],
      ["## Renal"],
      ["**Diuretics**", "**Thiazides** carry more risk than loop diuretics"],
      ["Osmotic diuresis", "Urea builds up in renal failure and acts as an osmotic diuretic"],
      ["Tubular and obstructive", "Postobstructive diuresis, obstructive uropathy, polyuric phase of acute tubular necrosis, tubulointerstitial nephritis, proximal (type II) renal tubular acidosis"],
      ["Inherited", "Juvenile nephronophthisis, autosomal recessive polycystic kidney disease"],
      ["**Cerebral salt wasting**", "Brain injury with renal sodium loss"],
      ["**Lack of aldosterone effect**", "**High serum potassium**: absent aldosterone, pseudohypoaldosteronism, urinary tract obstruction or infection"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "columns", head: ["Loop diuretic", "Thiazide diuretic"], cols: [
      ["Blocks sodium reabsorption in the medullary loop", "The medulla cannot become very concentrated", "Water cannot be fully retained, so it is **protective**"],
      ["Acts in the distal tubule", "The urine can still be concentrated", "Water is retained, so there is a **higher risk** of hyponatremia"]
    ], caption: "Loop vs thiazide diuretics."},
    {t: "note", label: "AI explains", text: "In hyperglycemia, sodium falls by about 1.6 mEq/L for every 100 mg/dL of glucose above normal. It rises again as glucose falls, so it needs no sodium."},
    {t: "note", label: "AI suggests", text: "The trans says loop diuretics are protective because they cannot maximally dilute the urine. The protection comes from not being able to concentrate it, since the medulla loses its gradient."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do lipids give a false low sodium? 2. Low sodium with high potassium suggests what?", answer: "1. They take up space in the sample. The sodium per liter of plasma water is normal. 2. Missing aldosterone effect, as in congenital adrenal hyperplasia. Treat as an emergency."}
  ]},
  {id: "m15-s9", title: "IX. Euvolemic and Hypervolemic Hyponatremia", blocks: [
    {t: "prose", text: "In the **syndrome of inappropriate antidiuretic hormone (SIADH)**, ADH secretion is **not inhibited** by low osmolality or an expanded volume. Water is kept and sodium is diluted."},
    {t: "table", title: "Causes of euvolemic hyponatremia", head: ["Group", "Causes"], rows: [
      ["**ADH effect**", "**SIADH**, desmopressin acetate"],
      ["**Hormone deficiency**", "Glucocorticoid deficiency, **hypothyroidism**"],
      ["**Water intoxication**", "Excess hypotonic IV fluid (iatrogenic), **diluted formula**, feeding infants too much water, swimming lessons, tap water enema, child abuse, psychogenic polydipsia, marathon running with too much water, beer potomania"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "table", title: "Causes of hypervolemic hyponatremia", head: ["Cause", "Mechanism"], rows: [
      ["**Congestive heart failure**", "Low cardiac output lowers effective volume, so ADH and aldosterone rise"],
      ["**Cirrhosis, nephrotic syndrome**", "Third space loss lowers effective volume, so ADH and aldosterone rise. Hypotonic replacement adds to it"],
      ["**Renal failure**", "ADH is suppressed, but **little urine is formed**, so water cannot leave"],
      ["**Capillary leak**", "Plasma moves to the tissues"],
      ["**Hypoalbuminemia**", "From GI disease (protein-losing enteropathy)"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "prose", text: "In these states **water intake exceeds sodium intake**, and it cannot be corrected until the volume depletion inside the vessels is addressed."},
    {t: "note", label: "Source note", text: "The trans writes tap water edema and beer protomania, read here as tap water enema and beer potomania."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is SIADH euvolemic and not edematous? 2. Why do edematous patients keep holding water?", answer: "1. Retained water expands volume slightly, so ANP rises and the kidney dumps sodium. The extra volume leaves, the low sodium stays. 2. The kidney reads only the blood in the arteries, which is low, not the fluid in the tissues."}
  ]},
  {id: "m15-s10", title: "X. Hyponatremia: Manifestations and Treatment", blocks: [
    {t: "flow", title: "Brain cell swelling", nodes: [
      {t: "ECF osmolality falls", sub: "Water enters cells"},
      {t: "Brain cells swell", sub: "The skull cannot expand"},
      {t: "Intracranial pressure rises", sub: "Headache, emesis, seizures"},
      {t: "Brainstem herniation", sub: "Apnea, if acute and severe"}
    ]},
    {t: "prose", text: "Cell swelling matters most in a **confined space, the brain**."},
    {t: "list", items: ["**Neurologic**: anorexia, nausea, emesis, malaise, lethargy, confusion, agitation, headache, **seizures, coma**, decreased reflexes.", "Hypothermia, **Cheyne-Stokes respiration**, muscle cramps and weakness.", "Hyponatremic dehydration shows more signs of volume depletion than an equal water loss with normal or high sodium."]},
    {t: "head", text: "Treatment", lvl: 1},
    {t: "list", items: ["Avoid a rise above 12 mEq/L per day. Too fast causes **central pontine myelinolysis**. {MK} This limit does not apply to acute hyponatremia.", "**Severe symptoms (shock or seizures)**: bolus of **hypertonic saline (3% NaCl)**, even if hyponatremia was slow. Give just enough to stop the symptoms, then correct slowly.", "Each 1 mL/kg of 3% NaCl raises sodium by about 1 mEq/L. Symptomatic patients usually respond to **4 to 6 mL/kg**."]},
    {t: "table", title: "Treatment by type", head: ["Type", "Treatment"], rows: [
      ["**Hypovolemic**", "First, restore intravascular volume with **isotonic saline** (or LR)"],
      ["**Hypervolemic**", "**Water and sodium restriction** is the cornerstone. Nephrotic: albumin and diuresis. Heart failure: improve cardiac output"],
      ["**Acute water intoxication**", "**Hypertonic saline** to reverse cerebral edema, since the brain had no time to adapt"],
      ["Chronic, poor solute intake", "Right formula, remove excess water"],
      ["Non-physiologic ADH stimuli", "Water restriction"],
      ["Hypothyroidism or cortisol deficiency", "Specific hormone replacement"],
      ["**SIADH**", "**Fluid restriction is the mainstay.** Furosemide with hypertonic saline. **Conivaptan**"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "prose", text: "**Conivaptan** is a ~~V2 receptor~~ antagonist. The collecting duct becomes less permeable to water, giving **aquaresis** (loss of water without salt). It is approved for short-term therapy of euvolemic hyponatremia, usually SIADH."},
    {t: "table", title: "Hypernatremia vs hyponatremia", head: ["Feature", "Hypernatremia", "Hyponatremia"], rows: [
      ["Cutoff (key)", "Above 150 mEq/L (lecture)", "Below 135 mEq/L"],
      ["Water moves", "Out of brain cells", "Into brain cells"],
      ["Brain danger", "Shrinks, hemorrhage", "Swells, herniation"],
      ["Signs of volume loss", "Late, milder", "Early, worse"],
      ["Too rapid correction", "Cerebral edema", "Central pontine myelinolysis"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does fast correction damage the pons? 2. Why does hyponatremic dehydration look worse? 3. Why not normal saline for SIADH?", answer: "1. Adapted brain cells lost their osmoles. When plasma sodium jumps, water leaves the cells and myelin-making cells die, most in the pons. 2. Water moves from ECF into cells, so the vessels lose twice. 3. The kidney excretes the salt and keeps the water, so sodium may fall further."}
  ]},
  {id: "m15-s11", title: "XI. Potassium Metabolism", blocks: [
    {t: "prose", text: "**Potassium** is about 150 mEq/L inside cells. The ~~Na-K ATPase~~ pump keeps it there, and the gradient makes the **resting membrane potential**."},
    {t: "list", items: ["Needed for the electrical response of **nerve and muscle** and the contraction of cardiac, skeletal and smooth muscle.", "Affects cellular enzymes and maintains cell volume.", "**Most body potassium is in muscle.**"]},
    {t: "table", title: "Potassium shifts", head: ["Into cells (serum falls)", "Out of cells (serum rises)"], rows: [
      ["~~Insulin~~", "Exercise"],
      ["**High pH**", "**Low pH**"],
      ["**Beta-adrenergic agonists**", "**Alpha-adrenergic agonists**"],
      ["", "High plasma osmolality"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "list", items: ["**Intake**: recommended 1 to 2 mEq/kg a day. Most is absorbed in the small intestine. The colon exchanges body potassium for luminal sodium.", "**Excretion**: sweat, colon (little unless there is diarrhea), and **urine**.", "Sites of regulation: **distal tubule and collecting duct**. Main hormone: ~~aldosterone~~."]},
    {t: "table", title: "Urinary potassium secretion", head: ["Increased by", "Decreased by"], rows: [
      ["Glucocorticoids", "~~Insulin~~"],
      ["ADH", "Catecholamines"],
      ["**High urine flow rate**", "Urinary ammonia"],
      ["**High sodium delivery** to the distal nephron", ""],
      ["**Loop and thiazide diuretics**", ""]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "note", label: "Source note", text: "The trans writes the recommended intake as 1 to 2 mEq/L. It is read here as mEq/kg, since intake is by body weight."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does acidosis raise serum potassium? 2. Why do diuretics waste potassium?", answer: "1. Hydrogen enters cells to be buffered, and potassium leaves in exchange. 2. More sodium and flow reach the collecting duct. Sodium is taken back and potassium is pushed out."}
  ]},
  {id: "m15-s12", title: "XII. Hyperkalemia", blocks: [
    {t: "prose", text: "Always rule out a **spurious (false) laboratory value** first: **hemolysis** from a poor blood draw, tissue ischemia during the draw, **thrombocytosis, leukocytosis**. Process the sample soon."},
    {t: "table", title: "Causes of hyperkalemia", head: ["Group", "Causes"], rows: [
      ["**Increased intake**", "IV or oral potassium, **blood transfusion**. Before prescribing, make sure the patient is still losing potassium"],
      ["**Transcellular shift, ICF to ECF**", "**Acidosis, rhabdomyolysis, tumor lysis syndrome**, tissue necrosis, hemolysis, hematoma, GI bleeding, **succinylcholine**, digitalis or fluoride intoxication, beta blockers, exercise, hyperosmolality, **insulin deficiency**, malignant hyperthermia, hyperkalemic periodic paralysis"],
      ["## Decreased excretion"],
      ["**Renal failure**", "Less filtration and secretion"],
      ["**Primary adrenal disease**", "Low aldosterone: acquired Addison disease, **21-hydroxylase deficiency**, 3-beta-hydroxysteroid dehydrogenase deficiency, lipoid congenital adrenal hyperplasia, adrenal hypoplasia congenita, aldosterone synthase deficiency, adrenoleukodystrophy"],
      ["**Hyporeninemic hypoaldosteronism**", "Low renin, so low aldosterone: urinary tract obstruction, sickle cell disease, kidney transplant, lupus nephritis"],
      ["**Renal tubular disease**", "Pseudohypoaldosteronism types I and II, urinary tract obstruction, sickle cell disease, kidney transplant"],
      ["**Drugs**", "ACE inhibitors, angiotensin II blockers, potassium-sparing diuretics, calcineurin inhibitors, NSAIDs, **trimethoprim**, heparin, drug-induced potassium channel syndrome"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "head", text: "ECG changes, in order", lvl: 1},
    {t: "flow", title: "ECG in hyperkalemia", nodes: [
      {t: "Peaked T waves", sub: "First sign"},
      {t: "Long PR interval", sub: ""},
      {t: "Flat P wave", sub: ""},
      {t: "Wide QRS complex", sub: ""},
      {t: "Ventricular fibrillation", sub: "Arrest"}
    ], style: "pills"},
    {t: "prose", text: "The effects come from the role of potassium in **membrane polarization**."},
    {t: "note", label: "AI explains", text: "The trans gives no treatment. Standard steps: stop all potassium. Calcium gluconate steadies the heart membrane at once. Insulin with glucose, inhaled salbutamol and bicarbonate push potassium into cells. Loop diuretics, exchange resins and dialysis remove it from the body. Hyperkalemia is usually above 5.5 mEq/L in children."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does hyperkalemia cause weakness and arrhythmia? 2. Why is succinylcholine dangerous in burns or muscle disease?", answer: "1. A high outside potassium partly depolarizes the membrane, so sodium channels stay inactive and conduction slows. 2. It opens channels all over the damaged muscle, and potassium pours out."}
  ]},
  {id: "m15-s13", title: "XIII. Hypokalemia: Causes", blocks: [
    {t: "table", title: "Causes without renal loss", head: ["Group", "Causes"], rows: [
      ["**Spurious**", "**High white blood cell count**: the cells take up potassium in the tube"],
      ["**Transcellular shift, ECF to ICF**", "**Alkalemia, insulin, beta-adrenergic agonists**, theophylline, barium, toluene, cesium chloride, hypokalemic periodic paralysis, thyrotoxic periodic paralysis"],
      ["**Decreased intake**", "Anorexia nervosa"],
      ["**Extrarenal loss**", "**Diarrhea**, laxative abuse, sweating, sodium polystyrene sulfonate (Kayexalate) or clay ingestion"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "table", title: "Renal losses by acid-base state", head: ["State", "Causes"], rows: [
      ["**Metabolic acidosis**", "**Distal and proximal renal tubular acidosis**, ureterosigmoidostomy, **diabetic ketoacidosis**"],
      ["**No specific disturbance**", "Tubular toxins (**amphotericin, cisplatin, aminoglycosides**), interstitial nephritis, diuretic phase of acute tubular necrosis, postobstructive diuresis, **hypomagnesemia**, high urine anions (penicillins)"],
      ["**Metabolic alkalosis, low urine chloride**", "**Emesis or nasogastric suction**, chloride-losing diarrhea, cystic fibrosis, low-chloride formula, post-hypercapnia, previous loop or thiazide use"],
      ["Metabolic alkalosis, high urine chloride, normal BP", "**Gitelman syndrome, Bartter syndrome**, autosomal dominant hypoparathyroidism, loop and thiazide diuretics"],
      ["Metabolic alkalosis, high urine chloride, high BP", "Adrenal adenoma or hyperplasia, glucocorticoid-remediable aldosteronism, renovascular disease, renin-secreting tumor, 17-alpha and 11-beta-hydroxylase deficiency, Cushing syndrome, 11-beta-hydroxysteroid dehydrogenase deficiency, licorice, **Liddle syndrome**"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "flow", title: "Vomiting to hypokalemia", nodes: [
      {t: "Gastric HCl lost", sub: "Metabolic alkalosis"},
      {t: "Bicarbonate in urine", sub: "Potassium goes with it"},
      {t: "Volume falls", sub: "Aldosterone rises"},
      {t: "Sodium kept, potassium lost", sub: "Hypokalemia worsens"}
    ]},
    {t: "prose", text: "So **correct the volume depletion** to correct the electrolyte problem."},
    {t: "table", title: "Hypertension with low potassium, not from aldosterone", head: ["Defect", "Mechanism"], rows: [
      ["**17-alpha-hydroxylase deficiency**", "High **11-deoxycorticosterone**. Uniform hypertension"],
      ["**11-beta-hydroxylase deficiency**", "High **11-deoxycorticosterone**. Variable hypertension"],
      ["**Cushing syndrome**", "High cortisol"],
      ["**11-beta-hydroxysteroid dehydrogenase deficiency**", "Cortisol is not changed to cortisone, so it binds the aldosterone receptor: **apparent mineralocorticoid excess**. Responds well to **spironolactone**"],
      ["**Licorice**", "**Glycyrrhizic acid** inhibits 11-beta-hydroxysteroid dehydrogenase"]
    ], noFolders: true, widths: [40, 60], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The trans says cortisone binds the aldosterone receptor. It is cortisol that binds. Cortisone is the inactive form."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why check urine chloride in metabolic alkalosis? 2. Why must magnesium be corrected first?", answer: "1. Low chloride means volume loss, which responds to saline. High chloride means the kidney itself is wasting salt. 2. Low magnesium opens potassium channels in the tubule, so given potassium is lost in the urine."}
  ]},
  {id: "m15-s14", title: "XIV. Hypokalemia: Manifestations and Treatment", blocks: [
    {t: "prose", text: "Hypokalemia mainly affects the **heart and skeletal muscle**."},
    {t: "table", title: "Hyperkalemia vs hypokalemia on ECG", head: ["Feature", "Hyperkalemia", "Hypokalemia"], rows: [
      ["T wave (key)", "Peaked", "Flattened"],
      ["Other waves", "Flat P, long PR, wide QRS", "**U wave**, depressed ST segment"],
      ["Arrhythmia", "Ventricular fibrillation", "Supraventricular and ventricular tachycardia, heart block, with digitalis"]
    ]},
    {t: "table", title: "Effects by system", head: ["System", "Effect"], rows: [
      ["**Heart**", "More prone to **digitalis-induced arrhythmia**"],
      ["**Skeletal muscle**", "Weakness and cramps. Below 2.5 mEq/L: paralysis, legs first, then arms"],
      ["**Gut**", "Slow motility: constipation first, then **ileus below 2.5 mEq/L**"],
      ["**Bladder**", "Poor function, urinary retention"],
      ["**Kidney**", "Polyuria and polydipsia, more ammonia production, kidney damage"],
      ["**Growth**", "Poor linear growth"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "table", title: "Treatment", head: ["Route", "Use"], rows: [
      ["**IV potassium**", "Severe hypokalemia. 0.5 to 1 mEq/kg/hour, adult maximum **40 mEq**. Risk of hyperkalemia"],
      ["**Oral potassium**", "Slower onset, safer"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "note", label: "AI suggests", text: "IV potassium is usually written as 0.5 to 1 mEq/kg per dose over 1 hour, on a cardiac monitor, and never as an IV push."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does low potassium cause ileus? 2. Why polyuria?", answer: "1. Smooth muscle becomes hyperpolarized and cannot fire, so the gut stops. 2. The collecting duct answers ADH poorly when potassium is low, which is an acquired nephrogenic diabetes insipidus."}
  ]},
  {id: "m15-s15", title: "XV. Magnesium and Hypomagnesemia", blocks: [
    {t: "list", items: ["**Magnesium** is the **4th most common cation** in the body and the 3rd most common intracellular cation.", "**Bone holds 50 to 60%.** Muscle and liver hold most of the intracellular part.", "Normal plasma level: **1.5 to 2.3 mg/dL** (1.2 to 1.9 mEq/L).", "Needed for hundreds of enzymes, **membrane stabilization and nerve conduction**."]},
    {t: "table", title: "Magnesium balance", head: ["Step", "Facts"], rows: [
      ["**Absorption**", "30 to 40% of dietary magnesium, mainly in the **small intestine**"],
      ["Lowered by", "Free fatty acids, phytate, phosphate, oxalate, faster intestinal motility, excess calcium"],
      ["Raised by", "~~Vitamin D~~ and ~~PTH~~ (parathyroid hormone)"],
      ["**Excretion**", "The **kidney** is the principal regulator. No defined hormonal system, although PTH may increase resorption"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "table", title: "Causes of hypomagnesemia", head: ["Group", "Causes"], rows: [
      ["**Gastrointestinal**", "**Diarrhea**, nasogastric suction or emesis, inflammatory bowel disease, celiac disease, cystic fibrosis, intestinal lymphangiectasia, small bowel resection or bypass, pancreatitis, protein-calorie malnutrition, hypomagnesemia with secondary hypocalcemia"],
      ["**Renal: drugs**", "**Amphotericin, cisplatin**, cyclosporin, **loop diuretics**, mannitol, pentamidine, **aminoglycosides**"],
      ["Renal: disease", "Diabetes, recovery phase of acute tubular necrosis, postobstructive nephropathy, interstitial nephritis, glomerulonephritis, after kidney transplant, hypercalcemia, IV fluids, primary aldosteronism"],
      ["Renal: genetic", "**Gitelman and Bartter syndromes**, familial hypomagnesemia with hypercalciuria and nephrocalcinosis, renal magnesium wasting (recessive and dominant), autosomal dominant hypoparathyroidism, mitochondrial disorders"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "table", title: "Miscellaneous causes", head: ["Cause", "Mechanism"], rows: [
      ["Poor intake", "Uncommon, since most food has magnesium. Seen in hospital patients on magnesium-free fluids"],
      ["**Hungry bone syndrome**", "After **parathyroidectomy**, bone takes up magnesium fast as it forms"],
      ["**Insulin**", "Glucose enters cells and magnesium follows"],
      ["**Pancreatitis**", "Saponification of calcium and magnesium in necrotic fat"],
      ["**Infant of a diabetic mother**", "Transient. The mother loses magnesium by osmotic diuresis from hyperglycemia"],
      ["Intrauterine growth restriction", "Low stores at birth"],
      ["**Exchange transfusion**", "**Citrate** in the donor blood removes magnesium"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "flow", title: "Low magnesium to tetany", nodes: [
      {t: "Magnesium below 0.7 mg/dL", sub: ""},
      {t: "PTH release impaired", sub: ""},
      {t: "Secondary hypocalcemia", sub: ""},
      {t: "Tetany and seizures", sub: "Chvostek and Trousseau signs"}
    ]},
    {t: "prose", text: "Hypocalcemia usually occurs only when magnesium is **below 0.7 mg/dL**. It also causes **hypokalemia** by renal potassium wasting, and **rickets** if hypocalcemia persists."},
    {t: "head", text: "Treatment", lvl: 1},
    {t: "list", items: ["**Severe**: parenteral **magnesium sulfate 25 to 50 mg/kg** (0.05 to 0.1 mL/kg of 50% solution, or 2.5 to 5 mg/kg elemental). Repeat every 6 hours for 2 to 3 doses, every 8 to 12 hours in neonates.", "**Long-term**: oral, in **divided doses** to lessen the cathartic effect. Alternatives: IM injection or nighttime nasogastric infusion."]},
    {t: "note", label: "Source note", text: "The trans opens this topic with almost always secondary to excessive intake. That line belongs to hypermagnesemia."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does calcium not correct the tetany? 2. Why does a newborn of a diabetic mother become jittery?", answer: "1. PTH stays off until magnesium is replaced, so the calcium falls again. 2. Think of low glucose, then low calcium and low magnesium."}
  ]},
  {id: "m15-s16", title: "XVI. Hypermagnesemia", blocks: [
    {t: "prose", text: "**Hypermagnesemia** is **almost always secondary to excessive intake**. {MK} It is unusual except in neonates of mothers given IV magnesium for preeclampsia or eclampsia."},
    {t: "list", items: ["**Sources**: laxatives, enemas, cathartics used for drug overdose, antacids, transplacental transfer.", "**Kidneys excrete the excess**, so chronic renal failure raises the risk.", "**Other conditions**: familial hypocalciuric hypercalcemia, diabetic ketoacidosis, lithium ingestion, milk alkali syndrome, tumor lysis syndrome."]},
    {t: "table", title: "Manifestations by mechanism (from above 4.5 mg/dL)", head: ["Mechanism", "Signs"], rows: [
      ["**Blocks acetylcholine release** at the neuromuscular junction", "**Hypotonia, hyporeflexia, weakness, paralysis** {MK}"],
      ["**Direct CNS depression**", "Lethargy, sleepiness, poor suck"],
      ["**Vasodilation**", "Hypotension, flushing"],
      ["**Heart**", "Prolonged PR, QRS and QT intervals"],
      ["**Severe, above 15 mg/dL**", "**Complete heart block, cardiac arrest**"]
    ], noFolders: true, widths: [44, 56], pad: "snug"},
    {t: "table", title: "Treatment", head: ["Measure", "When"], rows: [
      ["**IV hydration and loop diuretics**", "First step"],
      ["**Dialysis**", "Severe cases"],
      ["**Exchange transfusion**", "Newborns"],
      ["**Calcium gluconate 100 mg/kg IV**", "Acute emergency. Counteracts magnesium at nerve and heart. Works only for a short time"]
    ], noFolders: true, widths: [42, 58], pad: "snug"},
    {t: "table", title: "Hypomagnesemia vs hypermagnesemia", head: ["Feature", "Hypomagnesemia", "Hypermagnesemia"], rows: [
      ["Reflexes (key)", "Tetany, increased", "Decreased or absent"],
      ["Usual cause", "GI or renal loss", "Excess intake"],
      ["Treatment", "Magnesium sulfate", "Hydration, diuretic, calcium gluconate"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why check the knee jerk of a mother on magnesium sulfate? 2. Why does calcium help?", answer: "1. Loss of reflexes comes before respiratory paralysis, so it is the first warning. 2. Calcium competes with magnesium at the nerve ending and restores acetylcholine release."}
  ]},
  {id: "m15-s17", title: "XVII. Phosphorus Metabolism", blocks: [
    {t: "prose", text: "**Phosphorus** is mostly in **bone or inside cells**, with less than 1% in plasma. It is highest in **early infancy and childhood**, when growth needs it."},
    {t: "list", items: ["Component of **ATP** and other trinucleotides: cellular energy.", "Needed for nucleic acid synthesis and cell membranes.", "Essential for **skeletal mineralization**."]},
    {t: "table", title: "Phosphorus balance", head: ["Step", "Facts"], rows: [
      ["**Intake**", "Best sources are **milk and milk products**. High in meat and fish. Vegetables have more than fruits and grains. **65% is absorbed**"],
      ["**Absorption**", "Almost only in the small intestine, by paracellular diffusion and a **vitamin D-regulated transcellular pathway** {MK}"],
      ["**Excretion**", "The **kidney** regulates balance. About 85% of the filtered load is reabsorbed"]
    ], noFolders: true, widths: [24, 76], pad: "snug"},
    {t: "table", title: "Hormones and phosphorus", head: ["Signal", "Effect on phosphorus"], rows: [
      ["~~PTH~~", "Less renal resorption, **more phosphate in urine**"],
      ["**Low plasma phosphorus**", "Stimulates ~~1-alpha-hydroxylase~~: calcidiol becomes **calcitriol**, so gut absorption and renal resorption rise"],
      ["~~Phosphatonin~~", "Blocks renal resorption and 1-alpha-hydroxylase: **phosphaturia and hypophosphatemia**"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "table", title: "Serum phosphorus by age", head: ["Age", "mg/dL"], rows: [
      ["**0 to 5 days**", "**4 to 8.2**"],
      ["1 to 3 years", "3.6 to 6.5"],
      ["4 to 11 years", "3.7 to 5.6"],
      ["12 to 15 years", "2.9 to 5.4"],
      ["16 to 19 years", "2.7 to 4.7"]
    ], noFolders: true, widths: [50, 50], pad: "tight", fromFig: "Table No. 1"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why use an age-based range? 2. What is a phosphatonin?", answer: "1. A level of 3 mg/dL is normal in a teenager but low in a toddler. 2. A hormone that makes the kidney spill phosphate. FGF-23 is the main one and drives X-linked hypophosphatemic rickets."}
  ]},
  {id: "m15-s18", title: "XVIII. Hypophosphatemia", blocks: [
    {t: "table", title: "Causes of hypophosphatemia", head: ["Group", "Causes"], rows: [
      ["**Transcellular shift**", "**Refeeding, insulin or glucose infusion** (phosphorus follows glucose into the cell), total parenteral nutrition, respiratory alkalosis, tumor growth, bone marrow transplantation (hematopoietic reconstitution), hungry bone syndrome"],
      ["**Decreased intake** (unusual)", "Nutritional, premature infants, low-phosphorus formula, antacids and phosphorus binders, especially aluminum hydroxide, which bind dietary and secreted phosphorus"],
      ["**Renal loss**", "**Hyperparathyroidism**, parathyroid hormone-related peptide, X-linked or autosomal dominant hypophosphatemic rickets, tumor-induced osteomalacia, **Fanconi syndrome**, Dent disease, hypophosphatemic rickets with hypercalciuria"],
      ["**Multifactorial**", "Vitamin D deficiency, vitamin D-dependent rickets types 1 and 2, **alcoholism (most common cause in adults)**, sepsis, dialysis"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "flow", title: "Refeeding syndrome", nodes: [
      {t: "Malnourished child", sub: "Phosphorus stores low"},
      {t: "Feeding starts", sub: "First 5 days"},
      {t: "Insulin and anabolism", sub: "Cells need phosphorus"},
      {t: "Phosphorus leaves plasma", sub: "Hypophosphatemia"},
      {t: "Organs fail", sub: "Weakness, arrhythmia"}
    ]},
    {t: "prose", text: "So **increase nutrition gradually and supplement phosphorus**. In **vitamin D deficiency**, gut and kidney take up less phosphorus, and low calcium causes **secondary hyperparathyroidism**, which wastes more."},
    {t: "head", text: "Manifestations", lvl: 1},
    {t: "prose", text: "**Long term**: **rickets**. Severe, below 1 to 1.5 mg/dL: any organ may fail, since phosphorus is part of **ATP** and needed for glycolysis."},
    {t: "table", title: "Effects of severe hypophosphatemia", head: ["System", "Effect"], rows: [
      ["**Blood**", "Hemolysis, white cell dysfunction. **Low 2,3-diphosphoglycerate (2,3-DPG)** impairs oxygen release to tissues"],
      ["**Muscle**", "Proximal weakness and atrophy. Rhabdomyolysis: the most common and most important complication of acute hypophosphatemia"],
      ["**Breathing**", "In the ICU: slow weaning from the ventilator or acute respiratory failure"],
      ["**Heart**", "Cardiac dysfunction"],
      ["**Nerve**", "Tremor, paresthesia, ataxia, seizures, delirium, coma"]
    ], noFolders: true, widths: [22, 78], pad: "snug"},
    {t: "prose", text: "**Rhabdomyolysis** follows a rapid shift into cells in a child already depleted, such as in **anorexia nervosa**. It can also be protective, since lysed cells release their phosphorus."},
    {t: "head", text: "Treatment", lvl: 1},
    {t: "list", items: ["**Mild**: none, unless there is chronic depletion or ongoing loss.", "**Oral phosphorus**: may cause diarrhea, so divide the doses.", "**IV phosphorus**: severe deficiency, or cannot tolerate oral.", "**More dietary phosphorus** is the only step needed when intake is inadequate."]},
    {t: "note", label: "Source note", text: "The trans says potassium shifts into the cells before rhabdomyolysis. From the context it is phosphorus."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does low 2,3-DPG harm tissues? 2. Why can the serum level look normal in rhabdomyolysis?", answer: "1. Hemoglobin holds oxygen more tightly, so tissues starve even with normal saturation. 2. Broken muscle releases phosphorus and hides the deficiency."}
  ]},
  {id: "m15-s19", title: "XIX. Hyperphosphatemia", blocks: [
    {t: "prose", text: "Renal insufficiency is the most common cause. It develops only when kidney function is below 30% of normal, since the gut absorbs a large phosphorus intake without a guard."},
    {t: "table", title: "Other causes of hyperphosphatemia", head: ["Group", "Causes"], rows: [
      ["**Transcellular shift**", "**Tumor lysis syndrome, rhabdomyolysis**, acute hemolysis, diabetic ketoacidosis, lactic acidosis"],
      ["**Increased intake**", "**Enemas and laxatives**, cow's milk in infants, treatment of hypophosphatemia, vitamin D intoxication"],
      ["**Decreased excretion**", "Renal failure, **hypoparathyroidism or pseudohypoparathyroidism**, acromegaly (growth hormone), hyperthyroidism (thyroxine), tumoral calcinosis"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "head", text: "Two principal consequences", lvl: 1},
    {t: "table", title: "Consequences of hyperphosphatemia", head: ["Consequence", "Mechanism and signs"], rows: [
      ["**Hypocalcemia**", "Calcium-phosphate salts deposit in tissue, 1,25-dihydroxyvitamin D production is blocked, bone resorption falls"],
      ["**Systemic calcification**", "Solubility of calcium and phosphorus is exceeded. **Conjunctiva**: foreign body feeling, erythema, injection. Ominous: **hypoxia** from lung calcification, **renal failure** from nephrocalcinosis"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "head", text: "Treatment", lvl: 1},
    {t: "list", items: ["**Mild with reasonable renal function**: resolves on its own. Restrict dietary phosphorus and give IV fluid to enhance excretion.", "**More significant**: add an **oral phosphorus binder**.", "**Dialysis**: no response, or renal insufficiency supervenes."]},
    {t: "table", title: "Phosphorus binders", head: ["Feature", "Aluminum hydroxide", "Calcium carbonate"], rows: [
      ["Strength (key)", "Very efficient", "Effective alternative"],
      ["Best for", "Short use with normal kidneys", "Child who also has **hypocalcemia**"],
      ["Caution", "**Not in chronic renal insufficiency**: aluminum toxicity", "May raise calcium"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does hypoparathyroidism raise phosphorus? 2. Why not give calcium freely in tumor lysis?", answer: "1. Without PTH the kidney keeps phosphate instead of spilling it. 2. With high phosphorus it precipitates in the kidney and other tissues. Give it only for symptoms."}
  ]},
  {id: "m15-s20", title: "XX. Dehydration and Oral Rehydration", blocks: [
    {t: "prose", text: "First identify the **degree of dehydration**. The pre-illness weight is often unknown, so signs matter. If signs fall under different degrees, **treat by the highest degree**."},
    {t: "table", title: "Degrees of dehydration", head: ["Feature", "Mild", "Moderate", "Severe"], rows: [
      ["**Loss, infant**", "**Below 5%**", "**5 to 10%**", "**Above 10%**"],
      ["**Loss, older child or adult**", "**Below 3%**", "**3 to 6%**", "**Above 6%**"],
      ["Pulse", "Normal or increased", "Tachycardia", "Rapid and weak, or absent peripheral pulses"],
      ["Blood pressure", "Normal", "Normal", "**Decreased**"],
      ["Urine output", "Decreased", "Little or none", "**None**"],
      ["Behavior", "Thirsty, normal activity", "Irritable or lethargic", "Limp, depressed consciousness"],
      ["Eyes and fontanel", "Normal", "Sunken", "Very sunken"],
      ["Tears", "Present", "Decreased", "None"],
      ["Mucous membranes", "Normal", "Dry", "Parched"],
      ["Skin elasticity", "Normal", "Mild delay", "Delayed"],
      ["**Capillary refill**", "Normal", "**Above 1.5 seconds**", "**Above 3 seconds**"],
      ["Skin", "Normal", "Cool and pale", "**Cold and mottled**"]
    ], noFolders: true, widths: [22, 22, 26, 30], pad: "tight", minW: 620, fromFig: "Table No. 2"},
    {t: "prose", text: "**Oral rehydration therapy (ORT)** is the **preferred** way to rehydrate and replace ongoing losses. Most cases can be managed with it."},
    {t: "table", title: "Oral rehydration guide", head: ["Degree", "ORS"], rows: [
      ["**Mild**", "**50 mL/kg** within 4 hours"],
      ["**Moderate**", "**100 mL/kg** over 4 hours"],
      ["**Each watery stool**", "Add **10 mL/kg**"],
      ["**Severe**", "**Treat intravenously**"],
      ["**Maintenance**", "Volume of ORS equal to stool losses"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "prose", text: "The computed amount is **only an estimate**. Monitor vital signs, and urine specific gravity if available, then raise or lower the amount. {OT}"},
    {t: "table", title: "When IV and not ORT", head: ["Risks that may need IV resuscitation", "Limitations to ORT"], rows: [
      ["Age below 6 months, prematurity, chronic illness", "**Shock**"],
      ["Fever: above 38°C below 3 months, 39°C at 3 to 36 months", "**Ileus**, intussusception"],
      ["Bloody diarrhea, persistent emesis", "**Severe emesis**, carbohydrate intolerance"],
      ["Poor urine output, sunken eyes, depressed consciousness", "**Stool output above 10 mL/kg/hour**"]
    ], noFolders: true, widths: [54, 46], pad: "snug"},
    {t: "table", title: "WHO/UNICEF ORS", head: ["Content (mmol/L)", "Old ORS (1975)", "New ORS (2004)"], rows: [
      ["Sodium", "90", "75"],
      ["Potassium", "20", "20"],
      ["Chloride", "80", "65"],
      ["Citrate", "10", "10"],
      ["Glucose", "111", "75"],
      ["**Osmolarity (mOsm/L)**", "311", "245"]
    ], noFolders: true, widths: [40, 30, 30], pad: "tight", fromFig: "Table No. 3"},
    {t: "prose", text: "In the new ORS, for all ages and all causes of diarrhea {MK}, **sodium and glucose are equal** because of the **sodium-glucose transporter**. There is less risk of hyperosmolarity, and it is not significantly linked with hyponatremia or hypernatremia."},
    {t: "note", label: "AI suggests", text: "This lecture gives 100 mL/kg for moderate dehydration. WHO Plan B in M14 gives 75 mL/kg over 4 hours for some dehydration. Answer with the source named in the question."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are the percentages lower for older children? 2. Why is a stool output above 10 mL/kg/hour a limit?", answer: "1. They have less body water per kilogram, so the same percentage lost is a bigger share of their ECF. 2. The gut loses water faster than a child can drink it."}
  ]},
  {id: "m15-s21", title: "XXI. Intravenous Therapy, Phases and Monitoring", blocks: [
    {t: "flow", title: "IV management of dehydration", nodes: [
      {t: "Restore volume", sub: "NS 20 mL/kg over 20 minutes, repeat after reassessment"},
      {t: "Rapid repletion", sub: "20 mL/kg NS or LR over 2 hours, maximum 1 L"},
      {t: "Compute 24 hours", sub: "Maintenance + deficit"},
      {t: "Subtract", sub: "Isotonic fluid already given"},
      {t: "Give the rest", sub: "Over 24 hours"},
      {t: "Replace ongoing losses", sub: "As they occur"}
    ]},
    {t: "list", items: ["Normal saline 20 mL/kg over 20 minutes restores intravascular volume. Repeat as needed after assessment. {MK}", "**Rapid volume repletion**: 20 mL/kg of normal saline or lactated Ringer, maximum 1 L, over 2 hours. {MK}", "Subtract the isotonic fluid already given, so the patient is not **overhydrated**."]},
    {t: "table", title: "Phases of fluid therapy", head: ["Feature", "Rehydration (deficit therapy)", "Maintenance"], rows: [
      ["Aim (key)", "Correct the **abnormal loss** at once, shown by acute weight loss", "Keep the internal milieu stable after it is restored"],
      ["Time", "Within **4 to 6 hours** of starting", "After rehydration"],
      ["Gives", "The deficit", "**Normal daily needs** plus all **ongoing abnormal losses**"]
    ]},
    {t: "table", title: "Maintenance fluid by weight (Holliday-Segar)", head: ["Body weight", "Fluid per day"], rows: [
      ["First 10 kg", "100 mL/kg"],
      ["Next 10 kg", "1,000 mL + 50 mL/kg above 10 kg"],
      ["Above 20 kg", "1,500 mL + 20 mL/kg above 20 kg"]
    ], noFolders: true, widths: [40, 60], pad: "snug", caption: "The trans uses maintenance without the formula. Added here from Nelson."},
    {t: "case", label: "Question", prompt: "A 10-kg infant has 10% dehydration and received one 20 mL/kg bolus. How much fluid is left for 24 hours?", answer: "1,800 mL", rationale: "Maintenance 1,000 mL + deficit 1,000 mL (10% of 10 kg) = 2,000 mL. Subtract the 200 mL bolus."},
    {t: "table", title: "Monitoring", head: ["What", "Look for"], rows: [
      ["**Vital signs**", "Pulse, blood pressure, cardiac rate"],
      ["**Intake and output**", "Fluid balance, urine output"],
      ["**Physical examination**", "**Weight**, signs of depletion or overload: fontanel, eyes, capillary refill"],
      ["**Electrolytes**", "If needed"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why isotonic fluid for the bolus? 2. Why is weight the best guide?", answer: "1. Hypotonic fluid moves into cells, does not fill the vessels and can cause cerebral edema. 2. Over a few hours a weight change is almost all water. One kilogram is about one liter."}
  ]},
  {id: "m15-final", title: "XXII. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["TBW is about 75% at term and 60% at 1 year; ICF exceeds ECF by 1 year.", "Volume beats osmolality; sodium balance sets volume.", "Hypernatremia shrinks the brain and hides dehydration; lower sodium by no more than 12 mEq/L a day or it swells.", "Hyponatremia swells the brain; 3% NaCl for seizures; too fast gives pontine myelinolysis.", "SIADH: fluid restriction, then conivaptan.", "Hyperkalemia: peaked T first. Hypokalemia: flat T and U wave, paralysis below 2.5.", "Low magnesium gives low calcium and low potassium; high magnesium removes reflexes, give calcium gluconate.", "Refeeding drops phosphorus; renal failure raises it and lowers calcium.", "ORS 50 mL/kg mild, 100 mL/kg moderate; severe is IV with NS 20 mL/kg.", "24-hour fluid = maintenance + deficit - bolus."]}
  ]}
], summary: ["## I. Total body water", "Term 75%, 1 year 60%, adult female 50 to 55%", "Preterm more than term, fat holds less", "## II. Compartments", "ICF 30 to 40, interstitial 15, plasma 5", "ECF sodium and chloride, ICF potassium and phosphate", "## III. Osmolality", "285 to 295 mOsm/kg, gap above 10", "ADH, V2, cAMP, water kept", "## IV. Volume", "Renin, angiotensin II, aldosterone keep sodium", "ANP wastes sodium", "## V. Hypernatremia causes", "Thick formula, poor breastfeeding, diabetes insipidus, diarrhea", "## VI. Hypernatremia signs", "High-pitched cry, late dehydration, brain hemorrhage, clots", "## VII. Hypernatremia treatment", "NS first, then 0.5 mEq/L per hour, 12 per day", "Too fast is cerebral edema", "## VIII. Hyponatremia types", "Lipids and protein give normal osmolality", "Diarrhea is the most common hypovolemic cause", "## IX. Euvolemic and hypervolemic", "SIADH, hypothyroidism, diluted formula", "Heart failure, cirrhosis, nephrotic, renal failure", "## X. Hyponatremia treatment", "1 mL/kg of 3% NaCl raises sodium by 1", "SIADH restrict fluid", "## XI. Potassium", "Insulin, alkalosis and beta agonists push it in", "Aldosterone excretes it", "## XII. Hyperkalemia", "Peaked T, long PR, flat P, wide QRS, fibrillation", "Check for hemolysis", "## XIII. Hypokalemia causes", "Vomiting has low urine chloride", "Bartter and Gitelman have high urine chloride and normal BP", "## XIV. Hypokalemia signs", "Flat T, U wave, ileus, paralysis", "IV 0.5 to 1 mEq/kg/hour", "## XV. Hypomagnesemia", "Below 0.7 mg/dL gives tetany", "Magnesium sulfate 25 to 50 mg/kg", "## XVI. Hypermagnesemia", "Excess intake, no reflexes, calcium gluconate 100 mg/kg", "## XVII. Phosphorus", "Kidney reabsorbs 85%, PTH wastes it", "## XVIII. Hypophosphatemia", "Refeeding, rhabdomyolysis, rickets", "## XIX. Hyperphosphatemia", "Renal function below 30%, hypocalcemia, calcification", "No aluminum in chronic renal insufficiency", "## XX. Dehydration", "Infant 5 and 10%, older child 3 and 6%", "ORS 50 or 100 mL/kg in 4 hours", "## XXI. IV therapy", "NS 20 mL/kg in 20 minutes", "100, 50, 20 mL/kg rule", "## Commonly confused", "Hypernatremia corrected fast is edema, hyponatremia corrected fast is myelinolysis", "Peaked T is high potassium, U wave is low potassium", "Pseudohyponatremia has normal osmolality, hyperglycemia has high", "Loop diuretics protect from low sodium, thiazides do not"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "What is the approximate total body water of a term newborn?", lvl: 1, opts: ["75% of body weight", "50% of body weight", "60% of body weight", "90% of body weight"], a: 0, r: "It falls to about 60% by 1 year. (Sec. I)", w: ["", "Adult female.", "From 1 year.", "Early fetus."]},
    {q: "What is the main intracellular anion?", lvl: 1, opts: ["Chloride", "Bicarbonate", "Potassium", "Phosphate"], a: 3, r: "About 107 mEq/L inside cells. (Sec. II)", w: ["Main ECF anion.", "Only about 10 inside cells.", "A cation.", ""]},
    {q: "Which receptor does ADH act on in the collecting duct?", lvl: 1, opts: ["V1", "AT1", "Beta-1", "V2"], a: 3, r: "It raises cAMP and water permeability. (Sec. III)", w: ["Vessels.", "Angiotensin II.", "Heart and juxtaglomerular cells.", ""]},
    {q: "What is the effect of atrial natriuretic peptide?", lvl: 2, opts: ["Higher renin and sodium retention", "Higher GFR and sodium loss", "Vasoconstriction and more thirst", "More aldosterone and potassium loss"], a: 1, r: "Released when the **atria** are stretched. (Sec. IV)", w: ["The opposite system.", "", "Angiotensin II.", "Angiotensin II."]},
    {q: "Which is a pure water deficit?", lvl: 2, opts: ["Diarrhea with frequent watery stools", "Nephrogenic diabetes insipidus", "Burns over a large skin surface area", "Osmotic diuresis from mannitol infusion"], a: 1, r: "Water is lost without sodium. (Sec. V)", w: ["Water and sodium.", "", "Water and sodium.", "Water and sodium."]},
    {q: "Why is blood pressure kept longer in hypernatremic dehydration?", lvl: 2, opts: ["Water moves from cells to the ECF", "The heart rate falls and stroke volume rises", "Aldosterone is switched off by the high sodium", "Water moves from the ECF into the cells"], a: 0, r: "So the vessels stay filled. (Sec. VI)", w: ["", "Not the mechanism.", "Would lower volume.", "That is hyponatremia."]},
    {q: "What does the brain make to adapt to slow hypernatremia?", lvl: 1, opts: ["Phosphatonins", "Natriuretic peptides from the atria", "Idiogenic osmoles", "Free water by aerobic metabolism"], a: 2, r: "They pull water back into the cells. (Sec. VII)", w: ["Act on the kidney.", "From the heart.", "", "Not an adaptation."]},
    {q: "A child has low sodium with normal serum osmolality. Which is the likely cause?", lvl: 2, opts: ["Hyperglycemia in new-onset diabetes", "SIADH from bacterial meningitis", "High triglycerides", "Diarrhea replaced with plain water"], a: 2, r: "**Pseudohyponatremia**. (Sec. VIII)", w: ["Osmolality is high.", "Osmolality is low.", "", "Osmolality is low."]},
    {q: "Why does hyponatremia develop in renal failure?", lvl: 2, opts: ["ADH is released in excess by the pituitary", "Too little urine is formed", "Too much sodium is lost in the sweat", "Lipids displace water in the blood sample"], a: 1, r: "Water cannot leave, though **ADH** is suppressed. (Sec. IX)", w: ["It is suppressed.", "", "Cystic fibrosis.", "Pseudohyponatremia."]},
    {q: "What is the mainstay of therapy for SIADH?", lvl: 1, opts: ["Fluid restriction", "Isotonic saline infusion", "Desmopressin", "Oral sodium with free water"], a: 0, r: "**Conivaptan** is an option for the short term. (Sec. X)", w: ["", "For hypovolemic patients.", "It would worsen it.", "Water is the problem."]},
    {q: "Which drives potassium into cells?", lvl: 1, opts: ["Exercise", "Low blood pH", "Insulin", "Alpha agonists"], a: 2, r: "So do **high pH** and beta agonists. (Sec. XI)", w: ["Moves it out.", "Moves it out.", "", "Move it out."]},
    {q: "What is the first ECG change in hyperkalemia?", lvl: 1, opts: ["Appearance of a U wave", "Widening of the QRS complex", "Peaked T wave", "Depression of the ST segment"], a: 2, r: "Then a long PR interval. (Sec. XII)", w: ["Hypokalemia.", "Comes later.", "", "Hypokalemia."]},
    {q: "Which gives hypokalemia, metabolic alkalosis and LOW urine chloride?", lvl: 2, opts: ["Persistent vomiting", "Gitelman syndrome", "Liddle syndrome", "Distal renal tubular acidosis"], a: 0, r: "The kidney saves chloride when volume is low. (Sec. XIII)", w: ["", "High urine chloride.", "High urine chloride with high BP.", "Acidosis."]},
    {q: "At what level may hypokalemia cause paralysis?", lvl: 1, opts: ["Below 2.5 mEq/L", "Below 5.5 mEq/L", "Below 4.5 mEq/L", "Below 3.5 mEq/L"], a: 0, r: "Legs first, then **arms**. (Sec. XIV)", w: ["", "Normal levels are included.", "Normal levels are included.", "Mild, usually no paralysis."]},
    {q: "How does hypomagnesemia cause hypocalcemia?", lvl: 2, opts: ["It blocks calcium channels in bone", "It raises phosphatonin from the bone", "It impairs PTH release", "It precipitates calcium in soft tissue"], a: 2, r: "Usually below **0.7 mg/dL**. (Sec. XV)", w: ["Not the mechanism.", "Lowers phosphate.", "", "Hyperphosphatemia."]},
    {q: "Which newborn is at risk of hypermagnesemia?", lvl: 1, opts: ["Baby of a mother with diabetes and hyperglycemia", "Baby with intrauterine growth restriction at term", "Baby of a mother treated for eclampsia", "Baby who had an exchange transfusion for jaundice"], a: 2, r: "Magnesium crosses the **placenta**. (Sec. XVI)", w: ["Hypomagnesemia.", "Hypomagnesemia.", "", "Hypomagnesemia."]},
    {q: "What fraction of filtered phosphorus does the kidney reabsorb?", lvl: 1, opts: ["85%", "30%", "65%", "99%"], a: 0, r: "**PTH** lowers it. (Sec. XVII)", w: ["", "Near the share of magnesium absorbed.", "Share of intake absorbed.", "Too high."]},
    {q: "What is the most important complication of acute hypophosphatemia?", lvl: 2, opts: ["Rhabdomyolysis", "Conjunctival calcification", "Complete heart block", "Cerebral hemorrhage"], a: 0, r: "Cells run out of **ATP**. (Sec. XVIII)", w: ["", "Hyperphosphatemia.", "Hypermagnesemia.", "Hypernatremia."]},
    {q: "What is the most common cause of hyperphosphatemia?", lvl: 1, opts: ["Tumor lysis syndrome after chemotherapy", "Phosphate enemas for constipation", "Vitamin D intoxication in infancy", "Renal insufficiency"], a: 3, r: "When function is below 30%. (Sec. XIX)", w: ["A shift, less common.", "Less common.", "Less common.", ""]},
    {q: "How much ORS is given for moderate dehydration in this lecture?", lvl: 1, opts: ["10 mL/kg over 4 hours", "100 mL/kg over 4 hours", "50 mL/kg over 4 hours", "20 mL/kg over 20 minutes"], a: 1, r: "Mild is **50 mL/kg**. (Sec. XX)", w: ["Per watery stool.", "", "Mild.", "IV bolus."]},
    {q: "What bolus restores intravascular volume?", lvl: 1, opts: ["NS 20 mL/kg over 20 minutes", "D5W 20 mL/kg over 20 minutes", "LR 100 mL/kg over 20 minutes", "3% NaCl 20 mL/kg over 2 hours"], a: 0, r: "**Repeat** after reassessment. (Sec. XXI)", w: ["", "Hypotonic, leaves the vessels.", "Overload.", "Far too much sodium."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A 10-day-old breastfed baby lost 14% of birth weight. Sodium is 162 mEq/L and the latch is poor. What is the mechanism?", lvl: 3, opts: ["Sodium excess from concentrated formula", "Sodium excess from hyperaldosteronism", "Renal salt loss from adrenal failure", "Water deficit from poor intake"], a: 3, r: "**Ineffective breastfeeding** leaves skin losses unreplaced. (Sec. V)", w: ["The baby is breastfed.", "Rare, no weight loss.", "Sodium would be low.", ""]},
    {q: "The same baby has a sodium of 162 mEq/L and poor perfusion. What is given first?", lvl: 3, opts: ["D5W alone", "Hypertonic saline", "Insulin drip", "Normal saline"], a: 3, r: "Volume first, even with high sodium. (Sec. VII)", w: ["Drops sodium too fast.", "Raises sodium.", "Not used for the high glucose.", ""]},
    {q: "After 8 hours the sodium is 144 mEq/L and the baby has a seizure. What happened?", lvl: 4, opts: ["Bridging vein rupture from brain shrinkage", "Central pontine myelinolysis from a sodium rise", "Cerebral edema", "Hypomagnesemic tetany from IV fluid"], a: 2, r: "Sodium fell by 18 in 8 hours, faster than **0.5 mEq/L per hour**. (Sec. VII)", w: ["Occurs while sodium is high.", "Sodium fell.", "", "Not suggested."]},
    {q: "A 2-week-old boy has vomiting, sodium 118 and potassium 7.8 mEq/L. Which defect explains both?", lvl: 3, opts: ["Lack of aldosterone", "Excess ADH", "Loss of gastric acid from pyloric stenosis", "Excess cortisol from an adrenal tumor"], a: 0, r: "As in **21-hydroxylase deficiency**. (Sec. VIII)", w: ["", "Potassium would be normal.", "Potassium would be low.", "Potassium would be low."]},
    {q: "A 4-month-old fed diluted formula arrives with a seizure. Sodium is 116 mEq/L. What is given?", lvl: 3, opts: ["Conivaptan by mouth", "Isotonic saline over 24 hours", "Fluid restriction alone", "3% NaCl bolus"], a: 3, r: "**4 to 6 mL/kg** usually stops the seizure. (Sec. X)", w: ["Too slow.", "Too slow for a seizure.", "Too slow for a seizure.", ""]},
    {q: "A well child has a potassium of 7.2 mEq/L after a difficult heel prick. The ECG is normal. What is next?", lvl: 3, opts: ["Start peritoneal dialysis at once", "Give insulin with glucose", "Repeat the sample", "Start a potassium-sparing diuretic"], a: 2, r: "**Hemolysis** gives a false high value. (Sec. XII)", w: ["Not yet confirmed.", "Not yet confirmed.", "", "It would raise potassium."]},
    {q: "A 6-year-old has hypertension, potassium 2.6 mEq/L and low renin and aldosterone, and eats licorice daily. Which enzyme is blocked? (HSD: hydroxysteroid dehydrogenase)", lvl: 4, opts: ["17-alpha-hydroxylase", "11-beta-HSD", "21-hydroxylase", "1-alpha-hydroxylase"], a: 1, r: "**Cortisol** then acts on the aldosterone receptor. (Sec. XIII)", w: ["A form of adrenal hyperplasia.", "", "Causes high potassium.", "Makes calcitriol."]},
    {q: "A newborn whose mother received magnesium sulfate is limp with no reflexes and a slow heart rate. What is given now?", lvl: 3, opts: ["Calcium gluconate IV", "Magnesium sulfate IM", "Oral aluminum hydroxide", "Potassium chloride IV"], a: 0, r: "It acts at once but briefly. (Sec. XVI)", w: ["", "Worsens it.", "A phosphorus binder.", "No role."]},
    {q: "A girl with anorexia nervosa has weakness and dark urine on day 3 of full feeding. Which level is most likely low?", lvl: 3, opts: ["Sodium", "Chloride", "Urea", "Phosphorus"], a: 3, r: "**Refeeding** drives it into cells, with rhabdomyolysis. (Sec. XVIII)", w: ["Not the main change.", "Not the main change.", "Does not cause this.", ""]},
    {q: "A 1-year-old has moist lips and good activity, but cold mottled skin and no urine for 12 hours. How is the dehydration classified?", lvl: 3, opts: ["Mild", "Moderate", "None", "Severe"], a: 3, r: "Use the **highest degree** shown. (Sec. XX)", w: ["Ignores the severe signs.", "Signs are not averaged.", "Clear signs are present.", ""]},
    {q: "A boy with meningitis has sodium 122 mEq/L, normal volume, low serum osmolality and concentrated urine. What is the diagnosis?", lvl: 3, opts: ["SIADH", "Cerebral salt wasting", "Diabetes insipidus", "Pseudohyponatremia"], a: 0, r: "ADH is **not inhibited** by the low osmolality. (Sec. IX)", w: ["", "The volume would be low.", "Sodium high, urine dilute.", "Osmolality is normal."]},
    {q: "A child with leukemia starts chemotherapy. Phosphorus is 9 mg/dL and twitching appears. Which level explains the twitching?", lvl: 3, opts: ["Low sodium", "High calcium", "Low calcium", "High magnesium"], a: 2, r: "Calcium-phosphate salts **deposit in tissue**. (Sec. XIX)", w: ["Not caused by phosphorus.", "Causes weakness, not tetany.", "", "Causes loss of reflexes."]},
    {q: "A 5-kg infant in shock got two boluses of 20 mL/kg. The 24-hour need computed is 1,000 mL. How much is left to give?", lvl: 3, opts: ["600 mL", "800 mL", "900 mL", "1,000 mL"], a: 1, r: "Subtract the 200 mL already given. (Sec. XXI)", w: ["Subtracted twice the amount.", "", "Subtracted one bolus only.", "Forgot the boluses, risk of overload."]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "Sodium is 130 mEq/L, glucose 180 mg/dL and BUN 28 mg/dL. What is the calculated osmolality?", lvl: 3, opts: ["260 mOsm/kg", "280 mOsm/kg", "270 mOsm/kg", "468 mOsm/kg"], a: 1, r: "Pattern: calculation. 2 x Na, plus 10 from glucose, plus 10 from BUN. (Sec. III)", w: ["Counted sodium only.", "", "Left out one term.", "Added raw values."]},
    {q: "How much would 5 mL/kg of 3% NaCl raise serum sodium?", lvl: 3, opts: ["About 1 mEq/L", "About 5 mEq/L", "About 12 mEq/L", "About 15 mEq/L"], a: 1, r: "Pattern: calculation. Each **1 mL/kg** adds about 1. (Sec. X)", w: ["That is 1 mL/kg.", "", "The daily limit.", "Too high."]},
    {q: "All increase urinary potassium secretion EXCEPT:", lvl: 4, opts: ["Insulin", "Glucocorticoids", "High urine flow rate", "Loop and thiazide diuretics"], a: 0, r: "Pattern: NOT item. It decreases secretion. (Sec. XI)", w: ["", "Increase.", "Increases.", "Increase."]},
    {q: "A child on cisplatin stays hypokalemic despite potassium supplements. What should be checked?", lvl: 4, opts: ["Phosphorus", "Uric acid", "Magnesium", "Albumin"], a: 2, r: "Pattern: true cause upstream. Low magnesium causes **renal potassium wasting**. (Sec. XV)", w: ["Does not control potassium.", "No effect on potassium.", "", "No effect on potassium."]},
    {q: "A child with chronic renal insufficiency has high phosphorus and low calcium. Which binder fits?", lvl: 3, opts: ["Aluminum hydroxide", "Calcium carbonate", "Magnesium hydroxide", "Sodium polystyrene"], a: 1, r: "Pattern: right drug for the patient. It also treats **hypocalcemia**. (Sec. XIX)", w: ["Aluminum toxicity.", "", "Hypermagnesemia.", "Binds potassium."]},
    {q: "What is the daily maintenance fluid of a 14-kg child?", lvl: 3, opts: ["700 mL", "1,200 mL", "1,080 mL", "1,400 mL"], a: 1, r: "Pattern: calculation. 1,000 + 4 x 50. (Sec. XXI)", w: ["Used 50 mL/kg for all.", "", "Used 20 mL/kg above 10 kg.", "Used 100 mL/kg for all."]},
    {q: "All are correct in hypernatremic dehydration EXCEPT:", lvl: 4, opts: ["Give insulin for hyperglycemia", "Restore volume with isotonic saline first", "Lower sodium by 0.5 mEq/L per hour or less", "Ask in the history how fast it developed"], a: 0, r: "Pattern: NOT item. Lower the **glucose in the IV fluid** instead. (Sec. VII)", w: ["", "Correct.", "Correct.", "Correct."]}
  ]}
], match: [
  {id: "m15-match1", title: "Disorder and clue", left: "Disorder", right: "Clue", pairs: [
    ["Hyperkalemia", "Peaked T wave"],
    ["Hypokalemia", "U wave"],
    ["Hypomagnesemia", "Chvostek sign"],
    ["Hypermagnesemia", "Absent reflexes"],
    ["Hyperphosphatemia", "Ectopic calcification"]
  ], extra: ["High-pitched cry"]},
  {id: "m15-match2", title: "Hormone and action", left: "Hormone", right: "Action", pairs: [
    ["ADH", "Water kept in the collecting duct"],
    ["Aldosterone", "Sodium in, potassium out"],
    ["ANP", "Raises GFR, wastes sodium"],
    ["PTH", "Raises urinary phosphate"],
    ["Insulin", "Moves potassium into cells"]
  ], extra: ["Releases idiogenic osmoles"]},
  {id: "m15-match3", title: "Cause and type of hyponatremia", left: "Cause", right: "Type", pairs: [
    ["Hypertriglyceridemia", "Normal osmolality"],
    ["Mannitol", "High osmolality"],
    ["Diarrhea", "Hypovolemic"],
    ["SIADH", "Euvolemic"],
    ["Cirrhosis", "Hypervolemic"]
  ], extra: ["Hypernatremia"]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m15", value: {title: "M15 · Fluids and Electrolytes", tables: [
  {title: "TBW by age", head: ["Age", "TBW"], rows: [
    ["Term", "75%"],
    ["1 year", "60%"],
    ["Adult male", "60%"],
    ["Adult female", "50 to 55%"]
  ]},
  {title: "Sodium disorders", head: ["Feature", "High", "Low"], rows: [
    ["Brain", "Shrinks", "Swells"],
    ["Dehydration", "Looks mild", "Looks severe"],
    ["Fast correction", "Cerebral edema", "Pontine myelinolysis"],
    ["Emergency fluid", "Isotonic saline", "3% NaCl"]
  ]},
  {title: "Hyponatremia by volume", head: ["Volume", "Cause", "Treatment"], rows: [
    ["Low", "Diarrhea, thiazides", "Isotonic saline"],
    ["Normal", "SIADH, water intoxication", "Fluid restriction"],
    ["High", "Heart failure, nephrotic", "Water and sodium restriction"]
  ]},
  {title: "Potassium", head: ["Feature", "High", "Low"], rows: [
    ["T wave", "Peaked", "Flat with U wave"],
    ["Muscle", "Weakness", "Paralysis, ileus"],
    ["Causes", "Renal failure, 21-hydroxylase deficiency", "Vomiting, diarrhea, diuretics"]
  ]},
  {title: "Hypokalemia with alkalosis", head: ["Urine chloride", "BP", "Think of"], rows: [
    ["Low", "Normal or low", "Vomiting"],
    ["High", "Normal", "Bartter, Gitelman"],
    ["High", "High", "Hyperaldosteronism, Liddle"]
  ]},
  {title: "Magnesium and phosphorus", head: ["State", "Main clue"], rows: [
    ["Low magnesium", "Tetany"],
    ["High magnesium", "Hyporeflexia"],
    ["Low phosphorus", "Rhabdomyolysis, rickets"],
    ["High phosphorus", "Hypocalcemia, calcification"]
  ]},
  {title: "Dehydration", head: ["Degree", "Infant", "Older", "Fluid"], rows: [
    ["Mild", "Below 5%", "Below 3%", "ORS 50 mL/kg"],
    ["Moderate", "5 to 10%", "3 to 6%", "ORS 100 mL/kg"],
    ["Severe", "Above 10%", "Above 6%", "IV NS 20 mL/kg"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
