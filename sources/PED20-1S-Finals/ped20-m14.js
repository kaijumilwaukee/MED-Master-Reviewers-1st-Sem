// PED20 M14 · IMCI
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m14", short: "M14 · IMCI", meta: "Module 14 · Dr. Carla Maja Lizl A. Montaña · October 6, 2026", look: "vivid", sections: [
  {id: "m14-s1", title: "I. Why IMCI Was Created", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Montaña and the WHO IMCI charts pasted in the trans. Chart pictures were typed out as tables, with pink or red, yellow and green rows kept as headings. The trans uses Figure No. 10 and Figure No. 30 twice. For exact charts, the trans points to the IMCI Pedia folder shared with the batch."},
    {t: "prose", text: "**Integrated Management of Childhood Illness (IMCI)** is a strategy for the integrated case management of the most common symptoms and conditions causing illness and death in **children under 5 years**. It was created by the **WHO and UNICEF** in the late 1990s."},
    {t: "list", items: ["**The problem**: in developing countries like the Philippines, many first-level facilities (barangay health centers, local clinics) have few resources and no laboratory or radiology. Millions of caregivers bring sick children there, and some potentially fatal conditions cannot be fully diagnosed.", "**The answer**: community health workers have a key role, so IMCI gives them **clinical algorithms and training materials** for sick infants and children in low-resource settings."]},
    {t: "table", title: "Aims of IMCI", head: ["Improve", "How"], rows: [
      ["**Case management skills**", "Locally accepted clinical guidelines built on **selected signs and symptoms**, not on a single diagnosis, to guide rational treatment"],
      ["**Health systems**", "Guidelines for initial therapy and a stronger **referral chain** from first level to tertiary care"],
      ["**Family and community practices**", "Beyond the immediate cure: nutrition, immunization, counseling and other holistic needs"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "head", text: "Impact", lvl: 1},
    {t: "list", items: ["Over a hundred countries have adopted it since the mid-1990s.", "A **Cochrane review** (Gera et al., 2016) linked it with a **15% reduction in child mortality** when done at scale in facilities and communities.", "It is essential for **Sustainable Development Goal target 3.2**: under-5 mortality of 25 or less per 1,000 live births by 2030."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does IMCI classify instead of diagnose? 2. Why integrated?", answer: "1. A health center has no X-ray or culture. Signs such as breathing rate and chest indrawing are enough to decide who needs a hospital, a clinic drug or home care. 2. A sick child often has several problems at once, such as pneumonia with diarrhea and malnutrition. Treating only the complaint misses the one that kills."}
  ]},
  {id: "m14-s2", title: "II. The IMCI Management Process", blocks: [
    {t: "flow", title: "Five steps", nodes: [
      {t: "Assess", sub: "Signs and symptoms"},
      {t: "Classify", sub: "Red, yellow, green"},
      {t: "Treat", sub: "Clinic or home"},
      {t: "Counsel", sub: "The caregiver"},
      {t: "Follow up", sub: "On a set date"}
    ], style: "pills"},
    {t: "prose", text: "**Assess** for signs of serious illness that need urgent referral, signs of common conditions, and then nutrition, immunization and other problems. The signs rest on expert clinical opinion and research."},
    {t: "table", title: "The three color zones", head: ["Zone", "Meaning", "Action"], rows: [
      ["**Red (pink)**", "Very serious condition", "**Urgent pre-referral treatment, then refer** to a higher center"],
      ["**Yellow**", "Serious condition, ambulatory care", "**Treat and advise in the clinic**"],
      ["**Green**", "Less serious condition", "**Home treatment and advice**"]
    ], noFolders: true, widths: [22, 36, 42], pad: "snug"},
    {t: "prose", text: "A child often has signs from more than one box. **Always use the more severe classification**: signs in red and yellow make the child red. {MK}"},
    {t: "checks", title: "General danger signs (any one is red)", items: [
      {ic: "1", t: "Unable to drink or breastfeed", sub: "Difficulty with oral intake"},
      {ic: "2", t: "Vomits everything", sub: "Difficulty with oral intake"},
      {ic: "3", t: "Convulsions", sub: "A danger sign by itself"},
      {ic: "4", t: "Lethargic or unconscious", sub: "Decrease in sensorium"}
    ], tone: "warn"},
    {t: "prose", text: "Order of the visit: ask the **chief complaint**, rapidly check the four **general danger signs**, assess the **main symptoms**, then classify. After all conditions are classified, review every treatment and make one **integrated treatment plan**."},
    {t: "list", items: ["**Before urgent referral**, essential pre-referral treatment is given at the clinic.", "**Clinic treatment** usually includes the first dose of the oral drug, immunization, and teaching on home treatment.", "**Counseling**: home treatment, local infections, oral and topical drugs, feeding and fluids, breastfeeding, well-child care.", "**Follow-up**: give a specific date, and teach the signs that mean return immediately."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why give the first dose before the transfer? 2. Why does the worst sign decide the color?", answer: "1. The trip can take hours. In sepsis each hour without an antibiotic raises the risk of death. 2. One danger sign predicts death even if everything else looks mild, so averaging the signs would hide it."}
  ]},
  {id: "m14-s3", title: "III. Sick Young Infant (Up to 2 Months): Bacterial Infection", blocks: [
    {t: "figure", slot: "m14-m14-f1", label: "Figure No. 1", caption: "IMCI for the sick young infant, up to 2 months.", describes: "Flow chart: greet the caregiver, check danger signs, assess main symptoms, classify into red, yellow or green."},
    {t: "prose", text: "Main symptoms assessed at this age: **jaundice, diarrhea, HIV status** (infant's or mother's), **feeding problem and growth**, immunizations, then other problems and the mother's health."},
    {t: "prose", text: "Five common illnesses up to 2 months: serious bacterial infection, very severe disease, pneumonia or local infection; diarrhea; jaundice; HIV infection; feeding problems and low birth weight."},
    {t: "prose", text: "The **white box** is the assessment area of every IMCI chart. For infection it asks about **difficulty feeding and convulsions**, and looks for breathing rate over **one full minute** (repeat if 60 or more, infant calm), severe chest indrawing, axillary temperature, movements, the umbilicus and skin pustules."},
    {t: "table", title: "Classify bacterial infection in the young infant", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## Red"],
      ["Any one: not able to feed or not feeding well, **convulsions, severe chest indrawing**, fever **38°C or more**, temperature **below 35.5°C**, moves only when stimulated or not at all, fast breathing (60 or more) in an infant under 7 days", "Possible serious bacterial infection or very severe disease", "First dose of **IM antibiotics**, prevent low blood sugar, **refer urgently**, keep warm on the way. Treat in the clinic only if referral is refused or not feasible"],
      ["## Yellow"],
      ["Fast breathing (60 or more) in an infant 7 to 59 days old", "**Pneumonia**", "**Oral amoxicillin for 7 days**, home care, follow-up in 3 days"],
      ["Umbilicus red or draining pus, or **skin pustules**", "**Local bacterial infection**", "**Amoxicillin for 5 days**, teach home treatment, follow-up in 2 days"],
      ["## Green"],
      ["No signs of bacterial infection or very severe disease", "**Infection unlikely**", "Advise home care"]
    ], noFolders: true, widths: [44, 24, 32], pad: "snug", fromFig: "Figure No. 2", minW: 620},
    {t: "list", items: ["In pneumonia, the **earliest sign is tachypnea**. Below 2 months it means 60 or more breaths per minute. {MK}", "**Signs of respiratory failure**: severe chest indrawing, and decreased sensorium from hypoxia.", "A child with high fever, lethargy, RR of 60 or a history of convulsion is **red**.", "Yellow: tachypnea alone (low-risk pneumonia), or localized infection without sepsis and with fair pulses."]},
    {t: "prose", text: "Most common causes of severe bacterial infection at this age: high-risk pneumonia, bacterial sepsis or septic shock, and meningitis."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is a low temperature as alarming as a fever? 2. Why is fast breathing red in the first week but yellow after it? 3. Why count a full minute, twice?", answer: "1. Septic newborns often fail to mount a fever. Below 35.5°C may be the only sign of sepsis. 2. Infection in the first 7 days is more often early-onset sepsis and moves fast, so it needs injectable drugs in a hospital. 3. Young infants breathe in irregular bursts, and crying raises the rate."}
  ]},
  {id: "m14-s4", title: "IV. WHO Training Case: Gemma, Bacterial Infection", blocks: [
    {t: "prose", text: "**Gemma** is **45 days old**, 3 kg, axillary temperature 37°C."},
    {t: "table", title: "Assessment of Gemma", head: ["Check", "Finding"], rows: [
      ["Convulsions", "No"],
      ["Breaths in one minute", "41"],
      ["**Severe chest indrawing**", "**Present**, with subcostal retractions"],
      ["**Nasal flaring**", "**Present**"],
      ["**Grunting**", "**Present**. Grunting is expiration against a closed glottis"],
      ["Bulging fontanel", "Bulging feels like a hard, well-inflated basketball. A normal fontanel is soft, like the nose"],
      ["Pus from the ear", "None"],
      ["Umbilicus red or draining pus, or redness reaching the skin", "None"],
      ["Temperature", "37°C, no fever at examination"],
      ["Skin pustules", "None"],
      ["**Lethargic or unconscious**", "**Drowsy, lethargic**"],
      ["**Movements less than normal**", "**Yes**"]
    ], noFolders: true, widths: [44, 56], pad: "tight"},
    {t: "note", label: "AI suggests", text: "The trans marks Gemma as tachypneic with 41 breaths per minute. The cutoff below 2 months is 60, so 41 is not fast breathing. She is still red because of severe chest indrawing and lethargy."},
    {t: "case", label: "Question", prompt: "How would you classify Gemma?", answer: "**Red zone**", rationale: "No convulsions, but **severe chest indrawing and lethargy**, with grunting and alar flaring as signs of impending respiratory failure. She needs urgent referral and probably intubation. Her skin has no local infection and would be green alone, but the red signs win. {OT}"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does an infant grunt? 2. Why check the umbilicus in every young infant?", answer: "1. Closing the glottis during expiration keeps pressure in the airways, so collapsing alveoli stay open. It is self-made positive pressure. 2. The cord stump is an open door for bacteria in the first weeks, and redness that spreads to the skin can lead to sepsis."}
  ]},
  {id: "m14-s5", title: "V. Red Zone: Pre-referral Treatment", blocks: [
    {t: "flow", title: "Before the transfer", nodes: [
      {t: "Call", sub: "Refer to the tertiary hospital"},
      {t: "Inject", sub: "Gentamicin and ampicillin"},
      {t: "Feed", sub: "Prevent low blood sugar"},
      {t: "Warm", sub: "Skin-to-skin or swaddle"},
      {t: "Send", sub: "Referral note"}
    ], style: "pills"},
    {t: "table", title: "First doses of intramuscular antibiotics", head: ["Weight", "Gentamicin 40 mg/mL", "Gentamicin 20 mg/mL", "Ampicillin 250 mg/1.5 mL"], rows: [
      ["1.5 to 2.4 kg", "0.2 mL", "0.4 mL", "0.8 mL"],
      ["2.5 to 3.9 kg", "0.4 mL", "0.8 mL", "1.2 mL"],
      ["4.0 to 5.9 kg", "0.6 mL", "1.2 mL", "1.5 mL"]
    ], noFolders: true, widths: [28, 24, 24, 24], pad: "snug", fromFig: "Figure No. 4, Figure No. 15", minW: 480, caption: "For ampicillin, add 1.3 mL sterile water to a 250 mg vial."},
    {t: "list", items: ["Gentamicin IM: 5 to 7.5 mg/kg per day. {OT}", "**Ampicillin IM: 50 mg/kg.** {OT}", "If referral is refused or not feasible and the infant has critical illness: gentamicin **once daily** and ampicillin **twice daily** until referral is possible, or for 7 days."]},
    {t: "table", title: "Prevent low blood sugar", head: ["The infant", "Do"], rows: [
      ["Can breastfeed", "Ask the mother to breastfeed"],
      ["Cannot breastfeed but can swallow", "**20 to 50 mL (10 mL/kg)** expressed breastmilk, or sugar water: 4 level teaspoons (20 g) in 200 mL clean water"],
      ["**Cannot swallow** (lethargic, like Gemma)", "The same amount by **nasogastric tube**, or orogastric tube in a newborn"]
    ], noFolders: true, widths: [36, 64], pad: "snug", fromFig: "Figure No. 3, Figure No. 4"},
    {t: "prose", text: "A very sick infant is **hypermetabolic** from the infection, so the risk of **hypoglycemia** is high. Severe disease also presents with **hypothermia**, so teach **thermoregulation**: skin-to-skin contact, or clothing, hat, gloves, socks and a blanket. {OT}"},
    {t: "prose", text: "On the way: write a **referral note**, give frequent sips of ORS if the infant is dehydrated and can drink, and continue breastfeeding."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why ampicillin with gentamicin? 2. Why no oral feeding in a lethargic infant?", answer: "1. Ampicillin covers group B streptococcus and Listeria. Gentamicin covers gram-negative rods such as E. coli. Together they cover neonatal sepsis. 2. The swallow and gag reflexes are weak, so milk can enter the lungs. A tube is safer."}
  ]},
  {id: "m14-s6", title: "VI. Yellow Zone: Oral Antibiotics and Local Infection", blocks: [
    {t: "table", title: "Oral amoxicillin for the young infant, twice daily", head: ["Weight", "Tablet 125 mg", "Tablet 250 mg", "Syrup 125 mg/5 mL"], rows: [
      ["1.5 to 2.4 kg", "1", "½", "5 mL"],
      ["2.5 to 3.9 kg", "1", "½", "5 mL"],
      ["4.0 to 5.9 kg", "2", "1", "10 mL"]
    ], noFolders: true, widths: [28, 24, 24, 24], pad: "snug", fromFig: "Figure No. 5, Figure No. 6", minW: 480, caption: "Pneumonia 7 days. Local bacterial infection 5 days."},
    {t: "head", text: "Teach the mother to give oral medicines at home", lvl: 1},
    {t: "list", items: ["**Determine** the right drug and dose for age or weight.", "**Tell** her what it is for.", "**Demonstrate** how to measure a dose with a cup, dropper or syringe, and the exact amount, to avoid underdosage and overdosage.", "**Watch** her practise (return demonstration).", "Ask her to **give the first dose** herself.", "Explain, then **label and package**. Write the dose on the box.", "If more than one drug, count and package each **separately**.", "**Finish the whole course** even if the infant is better, and explain the importance of **compliance**.", "**Check her understanding** before she leaves."], ord: true},
    {t: "table", title: "Treat local infection at home", head: ["Problem", "Steps"], rows: [
      ["**Skin pustules or umbilical infection**", "Twice daily for 5 days: wash hands, gently wash off pus and crusts with soap and water, dry, paint with **0.5% gentian violet**, wash hands again"],
      ["**Thrush** (ulcers or white patches in the mouth)", "4 times daily for 7 days: wash hands, paint the mouth with **half-strength gentian violet (0.25%)** using a clean soft cloth around the finger, wash hands again"]
    ], noFolders: true, widths: [34, 66], pad: "snug", fromFig: "Figure No. 7"},
    {t: "list", items: ["**Gentian violet** is a topical antifungal and antibacterial solution.", "Use what the setting has: alcohol and povidone-iodine are used if available. {OT}", "If antifungals are in the clinic, **fluconazole** may be given for thrush. {OT}", "**Immunize every sick young infant** if a dose is due."]},
    {t: "note", label: "AI suggests", text: "The trans also advises gargling for thrush. A young infant cannot gargle, so clean the mouth with a soft cloth. Oral nystatin is the usual first choice for infant thrush, with fluconazole when it fails."},
    {t: "table", title: "Follow-up of infection", head: ["Problem", "Return", "If worse", "If improving"], rows: [
      ["**Pneumonia**", "3 days {MK}", "New sign or worse: refer to hospital", "Finish the 7 days of amoxicillin and return in 4 more days"],
      ["**Local infection**", "2 days {MK}", "Pus or redness the same or worse: refer to hospital", "Complete the 5 days and continue home care"]
    ], noFolders: true, widths: [20, 16, 32, 32], pad: "snug", fromFig: "Figure No. 8", minW: 560},
    {t: "prose", text: "Follow-up is set for when the antibiotic is expected to work, about **48 to 72 hours**. Teach the caregiver the red flags at home, such as **tachypnea**. {OT}"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why let the mother give the first dose in the clinic? 2. Why is the oral mucosa painted with half the strength?", answer: "1. It proves she can measure it, and the nurse can correct her at once. 2. Full-strength gentian violet can ulcerate the mouth lining."}
  ]},
  {id: "m14-s7", title: "VII. Jaundice", blocks: [
    {t: "prose", text: "The most important question is the **onset**, because it separates pathologic from non-pathologic jaundice. {MK}"},
    {t: "table", title: "Classify jaundice in the young infant", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## Red"],
      ["Any jaundice within the first 24 hours, or **yellow palms and soles** at any age", "**Severe jaundice**", "Prevent low blood sugar, **refer urgently**, keep warm"],
      ["## Yellow"],
      ["Jaundice **after 24 hours** and palms and soles **not yellow**", "**Jaundice**", "Home care, return at once if palms or soles turn yellow, refer if older than 14 days, follow-up in 1 day"],
      ["## Green"],
      ["No jaundice", "**No jaundice**", "Advise home care"]
    ], noFolders: true, widths: [40, 22, 38], pad: "snug", fromFig: "Figure No. 9.1", minW: 620},
    {t: "table", title: "Non-pathologic vs pathologic jaundice", head: ["Feature", "Physiologic or breastfeeding jaundice", "Pathologic jaundice"], rows: [
      ["Onset (key)", "After 24 hours of life", "Before 24 hours of life"],
      ["Duration", "Not prolonged", "Beyond 21 days (3 weeks)"],
      ["Extent", "Face and chest", "Palms and soles"],
      ["Child", "Active", "May be drowsy"],
      ["Zone", "Yellow", "Red"]
    ]},
    {t: "prose", text: "Jaundice spreads **cephalocaudally**, from face to chest to limbs. **Yellow palms and soles** are a red flag for severe jaundice. {MK}"},
    {t: "flow", title: "ABO incompatibility to kernicterus", nodes: [
      {t: "Mother type O", sub: "Baby type A or B"},
      {t: "Anti-A and anti-B cross", sub: "Through the placenta"},
      {t: "Hemolysis", sub: "In the first day"},
      {t: "Bilirubin rises", sub: "Beyond the liver's capacity"},
      {t: "Kernicterus", sub: "Irreversible brain damage"}
    ]},
    {t: "list", items: ["Early severe jaundice suggests **hemolysis from ABO incompatibility, or sepsis**. One patient of the lecturer reached a bilirubin of 40, against about 11 as the usual level in an infant.", "**Kernicterus** is irreversible brain damage from bilirubin. {MK}", "Tertiary care with a neonatal ICU gives **phototherapy (blue light)**, and a **double volume exchange transfusion** if very severe.", "Other causes: **G6PD deficiency** and thyroid disease. {OT}", "**Prolonged jaundice**: think of **biliary atresia**, blockage of the ducts that carry bile out of the liver, and refer for pediatric surgery. {OT}"]},
    {t: "head", text: "Home care and follow-up", lvl: 1},
    {t: "list", items: ["Early morning or late afternoon sun with only the diaper on, never when the sun is high, since UV harms the skin. {OT}", "**Follow up after 1 day** to see if jaundice progressed. If it did, assess the **neurologic status**."]},
    {t: "table", title: "Follow-up after 1 day", head: ["Finding", "Do"], rows: [
      ["Palms and soles **yellow**", "Refer to hospital"],
      ["Not yellow, jaundice **not decreased**", "Home care, return again in 1 day"],
      ["Jaundice **decreasing**", "Home care, return at 2 weeks of age. Refer if it continues beyond 2 weeks"]
    ], noFolders: true, widths: [44, 56], pad: "snug", fromFig: "Figure No. 9.2"},
    {t: "note", label: "AI suggests", text: "Three points to check. The lecture uses 21 days for prolonged jaundice, while the WHO chart refers after 14 days. The trans lists congenital hyperthyroidism, but the classic cause of prolonged newborn jaundice is congenital hypothyroidism. The American Academy of Pediatrics does not recommend sunlight as treatment for jaundice, since the dose is uncontrolled and it risks burns and overheating."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is jaundice in the first 24 hours never physiologic? 2. Why does breast milk intake matter?", answer: "1. Physiologic jaundice needs days for bilirubin to build up behind an immature liver. In one day only hemolysis or infection makes that much. 2. Few feeds mean few stools, so bilirubin is reabsorbed from the gut. More frequent breastfeeding clears it."}
  ]},
  {id: "m14-s8", title: "VIII. Diarrhea: Classifying Dehydration", blocks: [
    {t: "table", title: "WHO clinical classification of dehydration", head: ["Parameter", "A. No dehydration", "B. Some dehydration", "C. Severe dehydration"], rows: [
      ["**General condition**", "Well, alert", "**Restless, irritable**", "**Lethargic or unconscious, floppy**"],
      ["**Eyes**", "Normal", "**Sunken**", "Very sunken and dry"],
      ["**Thirst**", "Drinks normally, not thirsty", "**Thirsty, drinks eagerly**", "Drinks poorly or not able to drink"],
      ["**Skin pinch**", "Goes back quickly", "Goes back **slowly**, under 2 seconds", "Goes back **very slowly**, over 2 seconds"],
      ["**Body weight loss**", "Below 5%", "5 to 10%", "Above 10%"],
      ["**Estimated fluid deficit**", "Up to 50 mL/kg", "50 to 100 mL/kg", "Above 100 mL/kg"]
    ], noFolders: true, widths: [20, 24, 27, 29], pad: "snug", minW: 600, fromFig: "Table No. 1"},
    {t: "prose", text: "**Four clinical signs**: sensorium, sunken eyes, thirst, and skin pinch (or capillary refill time). **Two signs** are enough to place a child in a category. {MK}"},
    {t: "table", title: "What separates the categories", head: ["Sign", "Separates"], rows: [
      ["**Sunken eyes**", "B from A {OT}"],
      ["**Decreased sensorium**", "C from A and B {OT}"],
      ["**Thirst**", "A drinks normally, B drinks eagerly, C cannot drink {OT}"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "prose", text: "Capillary refill time in dehydration is **more than 2 seconds**."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does a dehydrated child become lethargic? 2. Why does the skin tent? 3. Why can the skin pinch mislead?", answer: "1. Low blood volume cuts blood flow to the brain. It means shock is near. 2. Fluid leaves the interstitial space to fill the vessels, so the skin loses its spring. 3. It is slow in marasmus from lost fat, and quick in obese or edematous children, so a second sign is always needed."}
  ]},
  {id: "m14-s9", title: "IX. WHO Treatment Plans A, B and C", blocks: [
    {t: "table", title: "Plans A, B and C", head: ["Plan", "For", "Where", "Give"], rows: [
      ["**A**", "No dehydration", "Home", "ORS after each loose stool or vomit"],
      ["**B**", "Some dehydration", "Clinic", "75 mL/kg of ORS (or plain LR) over 4 hours {MK}"],
      ["**C**", "Severe dehydration", "Tertiary care", "100 mL/kg IV: 30 mL/kg, then 70 mL/kg"]
    ], noFolders: true, widths: [10, 24, 20, 46], pad: "snug", minW: 480},
    {t: "head", text: "Plan A", lvl: 1},
    {t: "table", title: "ORS for no signs of dehydration", head: ["Age", "After each loose stool", "Fluids"], rows: [
      ["**Below 2 years**", "**50 to 100 mL** (¼ to ½ cup) {MK}", "ORS, rice water, yogurt, soup with salt"],
      ["**2 to 10 years**", "**100 to 200 mL** (½ to 1 cup)", "Same"],
      ["**Above 10 years**", "As much as desired", "Same"]
    ], noFolders: true, widths: [26, 38, 36], pad: "snug", fromFig: "Table No. 2, Table No. 6"},
    {t: "table", title: "Composition of ORS", head: ["Content (mmol/L)", "Standard ORS", "Reduced osmolarity ORS"], rows: [
      ["Glucose", "111", "75"],
      ["Sodium", "90", "75"],
      ["Potassium", "20", "20"],
      ["Chloride", "80", "65"],
      ["Base", "30, **bicarbonate**", "10, **citrate**"],
      ["Osmolarity (mOsm/L)", "311", "245"]
    ], noFolders: true, widths: [36, 32, 32], pad: "tight", fromFig: "Table No. 3, Table No. 7"},
    {t: "prose", text: "Reduced osmolarity ORS (ORS 75), at **245 mOsm/L**, is the one recommended."},
    {t: "note", label: "AI explains", text: "Add the reduced ORS column and you get 245. The standard column adds to 311 only with citrate 10. With bicarbonate 30 it would be 331."},
    {t: "figure", slot: "m14-m14-f104", label: "Figure No. 10.4", caption: "ORS preparation, from the CDC.", describes: "Wash hands, wash the container, put the powder in one liter of treated water and stir."},
    {t: "list", items: ["Read the sachet: brands differ, such as 1 sachet in 1 L or in 2 L of water.", "Prepared ORS is good for **24 hours**, kept in the refrigerator. {MK}", "CDC guide per day: half a liter for babies and toddlers, 1 L for children, 3 L for adults, while going to the clinic."]},
    {t: "head", text: "Plan B", lvl: 1},
    {t: "list", items: ["Starts with a **4-hour treatment period at the clinic**. Dehydration is treated before other problems.", "If the child vomits, give ORS by **nasogastric tube**, or hydrate IV."]},
    {t: "case", label: "Question", prompt: "A 2-month-old weighs 5 kg and has some dehydration. How much fluid is given?", answer: "**375 mL over 4 hours**", rationale: "5 kg x 75 mL/kg = 375 mL. Divided by 4 hours, that is about 93 mL per hour."},
    {t: "head", text: "Plan C", lvl: 1},
    {t: "table", title: "The 30 and 70 rule", head: ["Age", "First 30 mL/kg", "Next 70 mL/kg", "Total"], rows: [
      ["**Below 12 months**", "**1 hour**", "**5 hours**", "6 hours"],
      ["**12 months and older**", "**30 minutes**", "**2½ hours**", "3 hours"]
    ], noFolders: true, widths: [28, 24, 24, 24], pad: "snug", fromFig: "Table No. 4, Table No. 8", minW: 460},
    {t: "prose", text: "Use an isotonic solution or **plain LR**. A 5 kg baby below 12 months gets **150 mL in 1 hour**, then **350 mL over 5 hours**. Older children are rehydrated faster."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why must ORS contain glucose? 2. Why is lower osmolarity better? 3. Why slower for infants?", answer: "1. Glucose and sodium enter the gut cell together through SGLT1, and water follows. This works even when toxins make the gut secrete. 2. A thinner solution pulls less water into the gut, so there is less stool, less vomiting and less need for IV fluid. 3. Their heart and kidneys handle a fast load poorly, so they get the same 100 mL/kg over twice the time."}
  ]},
  {id: "m14-s10", title: "X. Antimicrobials, Zinc, Diet and Adjuncts", blocks: [
    {t: "table", title: "Antimicrobials for common causes of diarrhea", head: ["Disease", "Drug of choice", "Alternative"], rows: [
      ["**Cholera**", "**Tetracycline** 50 mg/kg/day in 4 doses x 3 days", "Erythromycin 50 mg/kg/day in 4 doses x 3 days"],
      ["**Shigellosis**", "**Ciprofloxacin** 30 mg/kg/day in 2 doses x 3 days", "Ceftriaxone 50 to 100 mg/kg/day once daily IM x 2 to 5 days"],
      ["**Amoebiasis**", "**Metronidazole** 30 mg/kg/day in 3 doses x 5 to 10 days", "None listed"],
      ["**Giardiasis**", "**Metronidazole** 15 mg/kg/day in 3 doses x 5 days", "Tinidazole 50 mg/kg single dose"]
    ], noFolders: true, widths: [20, 42, 38], pad: "snug", minW: 560, fromFig: "Table No. 5, Table No. 9"},
    {t: "prose", text: "**Zinc sulfate** is the **most important adjunct**, given for 2 weeks."},
    {t: "table", title: "Supplements and adjuncts", head: ["Item", "Dose"], rows: [
      ["**Zinc**, below 6 months", "**10 mg/day**"],
      ["**Zinc**, above 6 months", "**20 mg/day**. Drops: 1 mL has 10 mg elemental zinc"],
      ["**Racecadotril**", "An **antisecretory** drug, in the first 3 days of diarrhea"],
      ["**Probiotics**", "~~Lactobacillus reuteri~~ or ~~Saccharomyces boulardii~~, total of 7 days"],
      ["**Vitamin A**, single dose", "Below 6 months 50,000 IU. Above 12 months **200,000 IU**"],
      ["**Folic acid**", "5 mg on day 1, then 1 mg/day for 2 weeks"],
      ["**Elemental copper**", "0.1 mg/kg/day"],
      ["**Magnesium sulfate**", "2 mL of 50% solution IM"],
      ["**Iron**", "3 mg/kg/day if anemic, **starting on the 2nd week**"]
    ], noFolders: true, widths: [36, 64], pad: "tight"},
    {t: "note", label: "AI suggests", text: "The trans gives two rules for zinc below 6 months: not recommended, since it may make the diarrhea persist, and 10 mg/day. The WHO dose is 10 mg/day for 10 to 14 days below 6 months. The PPS guideline limits routine zinc to those above 6 months. Vitamin A from 6 to 12 months is 100,000 IU, in the IMCI chart for measles."},
    {t: "note", label: "AI explains", text: "The last four rows match the WHO plan for severe malnutrition with diarrhea, not for simple gastroenteritis. Iron waits until the second week because early iron feeds bacteria and adds oxidative stress."},
    {t: "head", text: "Diet", lvl: 1},
    {t: "list", items: ["**No restriction**. Continue breastfeeding.", "Early feeding with an **age-appropriate diet**.", "Lactose-free diet if diarrhea lasts more than 7 days, because of transient lactose intolerance."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does lactose intolerance follow long diarrhea? 2. Why are routine antibiotics not given?", answer: "1. Lactase sits at the tips of the villi, which are lost first. Undigested lactose holds water in the gut. 2. Most childhood diarrhea is viral. Drugs are for cholera, bloody diarrhea and proven parasites."}
  ]},
  {id: "m14-s11", title: "XI. Young Infant with Diarrhea: Gemma and the IMCI Charts", blocks: [
    {t: "prose", text: "A young infant has diarrhea when stools have changed from the usual pattern and are frequent and watery. The frequent semi-solid stools of a breastfed baby are **not** diarrhea."},
    {t: "table", title: "Classify dehydration in the young infant (two signs)", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## Red"],
      ["Moves only when stimulated or not at all, sunken eyes, skin pinch goes back **very slowly**", "**Severe dehydration**", "**Plan C** if no other severe classification. If there is one, **refer urgently** with frequent sips of ORS, continue breastfeeding, keep warm"],
      ["## Yellow"],
      ["**Restless, irritable**, sunken eyes, skin pinch goes back **slowly**", "**Some dehydration**", "**Plan B** with breastmilk. Refer if another severe classification. Follow-up in 2 days if no improvement"],
      ["## Green"],
      ["Not enough signs for some or severe", "**No dehydration**", "**Plan A**. Follow-up in 2 days if no improvement"]
    ], noFolders: true, widths: [38, 22, 40], pad: "snug", fromFig: "Figure No. 10.1, Figure No. 25", minW: 620},
    {t: "case", label: "Question", prompt: "Gemma has had diarrhea for 4 days with no blood. She is lethargic, her eyes are not sunken, and the skin pinch goes back very slowly. Classify her.", answer: "**Diarrhea with severe dehydration**", rationale: "Two signs, lethargy and very slow skin pinch. No blood, so not dysentery. With possible serious bacterial infection too, she is **referred to tertiary care**."},
    {t: "note", label: "AI suggests", text: "The trans also calls this severe persistent diarrhea because it lasted 4 days. Persistent means 14 days or more, so 4 days is acute diarrhea."},
    {t: "table", title: "Plan C in detail", head: ["Situation", "Do"], rows: [
      ["**IV fluid can be given now**", "Ringer's lactate, or normal saline: **100 mL/kg**, as 30 mL/kg in 1 hour then 70 mL/kg in 5 hours (below 12 months)"],
      ["During the drip", "Reassess every 1 to 2 hours. If not improving, run it faster. Give ORS about 5 mL/kg/hour as soon as the infant can drink, usually after 3 to 4 hours"],
      ["**IV available within 30 minutes**", "Refer urgently, with sips of ORS on the way"],
      ["No IV, but tube or mouth is possible", "ORS **20 mL/kg/hour for 6 hours** (total 120 mL/kg). Slow down for repeated vomiting or a distended abdomen. No improvement after 3 hours: send for IV"],
      ["After 6 hours", "Reclassify and choose Plan A, B or C. Observe at least 6 hours after rehydration"]
    ], noFolders: true, widths: [34, 66], pad: "snug", fromFig: "Figure No. 10.2"},
    {t: "table", title: "Plans A and B for the young infant", head: ["Plan", "Steps"], rows: [
      ["**A**: home", "Give **extra fluid** by breastfeeding more often and longer. Continue **exclusive breastfeeding**. Teach **when to return**. ORS 50 to 100 mL after each loose stool, small sips from a cup, 2 packets to take home. If the infant vomits, wait 10 minutes, then go on more slowly"],
      ["**B**: clinic", "Weight in kg x 75 mL in 4 hours. Below 6 kg (up to 4 months) this is **200 to 450 mL**. After 4 hours reassess, reclassify and begin feeding"]
    ], noFolders: true, widths: [20, 80], pad: "snug", fromFig: "Figure No. 10.3"},
    {t: "prose", text: "**Follow-up after 2 days**: ask if the diarrhea stopped or progressed, and repeat the IMCI process. If it has **not stopped**, assess, classify and treat again. {OT} If it **stopped**, continue exclusive breastfeeding. {OT}"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is thirst missing from the young infant chart? 2. Why refer Gemma instead of starting Plan C?", answer: "1. A young infant cannot show thirst reliably. Movement replaces it. 2. She has a second severe classification, possible sepsis, that the clinic cannot treat."}
  ]},
  {id: "m14-s12", title: "XII. HIV Infection in the Young Infant", blocks: [
    {t: "prose", text: "At primary care, screen the HIV status of mother and baby. {OT} In the Philippines, pregnant women are screened at prenatal check-up. Refer an infant with possible HIV to an **infectious disease specialist**. {MK}"},
    {t: "table", title: "Classify HIV infection", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## Yellow"],
      ["Positive **virological** test in the infant", "**Confirmed HIV infection**", "Cotrimoxazole prophylaxis from 4 to 6 weeks, antiretroviral treatment and HIV care, start the mother on antiretrovirals"],
      ["Positive **serological** test in the infant, or HIV-positive mother with an infant who has a negative virological test but is breastfeeding or stopped less than 6 weeks ago, or HIV-positive mother with an untested infant", "**HIV exposed: possible HIV infection**", "Cotrimoxazole prophylaxis from 4 to 6 weeks, antiretroviral prophylaxis by risk, **virological test**, treat the mother"],
      ["No test for mother or infant", "**HIV infection status unknown**", "Start testing and counselling: test the mother, then the infant if she is positive"],
      ["## Green"],
      ["Negative test in the mother, or negative virological test in the infant", "**HIV infection unlikely**", "Treat other infections, advise on feeding and the mother's health"]
    ], noFolders: true, widths: [42, 22, 36], pad: "snug", fromFig: "Figure No. 10 (second)", minW: 620},
    {t: "table", title: "Cotrimoxazole prophylaxis, once daily", head: ["Age", "Syrup 40/200 mg per 5 mL", "Paediatric tablet 20/100 mg", "Adult tablet 80/400 mg"], rows: [
      ["Below 6 months", "2.5 mL", "1", "Not used"],
      ["6 months to 5 years", "5 mL", "2", "½"]
    ], noFolders: true, widths: [28, 24, 24, 24], pad: "snug", fromFig: "Figure No. 6, Figure No. 16", minW: 500, caption: "Do not give to an infant below 1 month who is premature or jaundiced."},
    {t: "prose", text: "It protects against ~~Pneumocystis jirovecii~~ **pneumonia**, the AIDS-defining lung infection with the highest mortality in very young infants. {MK}"},
    {t: "prose", text: "Highly active antiretroviral therapy (HAART) is **3 or more agents**: 2 **nucleoside reverse transcriptase inhibitors (NRTIs)** such as zidovudine and lamivudine, plus another reverse transcriptase inhibitor or a **protease inhibitor** such as ritonavir. {OT}"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is an antibody test not enough in an infant? 2. Why does cotrimoxazole wait until 4 weeks?", answer: "1. The mother's IgG crosses the placenta and can stay up to 18 months. Only a virological test (PCR) finds the infant's own infection. 2. Sulfonamides push bilirubin off albumin, which risks kernicterus in the newborn."}
  ]},
  {id: "m14-s13", title: "XIII. Feeding, Low Weight and Immunization", blocks: [
    {t: "prose", text: "Assess the **adequacy of feeding**, the mother's **technique**, and the **WHO weight-for-age Z score**. Watch a breastfeed for **4 minutes** if the infant has not fed in the last hour."},
    {t: "checks", title: "Good attachment (all four)", items: [
      {ic: "1", t: "More areola above than below", sub: "Seen above the top lip"},
      {ic: "2", t: "Mouth wide open", sub: "Before latching"},
      {ic: "3", t: "Lower lip turned outward", sub: "Not tucked in"},
      {ic: "4", t: "Chin touching the breast", sub: "Close hold"}
    ], tone: "good"},
    {t: "prose", text: "**Effective sucking** is slow deep sucks with pauses. Clear a blocked nose if it interferes. Look for **ulcers or white patches**, which cause poor feeding."},
    {t: "table", title: "Classify feeding and weight in breastfed infants", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## Red"],
      ["Weight below 2 kg in an infant under 7 days {MK}", "**Very low weight for age**", "Refer to a hospital with a neonatal ICU for Kangaroo mother care, prevent low blood sugar, keep warm"],
      ["## Yellow"],
      ["Not well attached, not sucking effectively, fewer than 8 breastfeeds in 24 hours, receives other foods or drinks, weight **below -2 Z score**, or thrush", "Feeding problem or low weight for age", "Teach position and attachment, or express milk and feed by cup. Breastfeed as often as the infant wants, day and night. Reduce other foods. Treat thrush"],
      ["## Green"],
      ["Weight -2 Z score or more, no feeding problem", "**No feeding problem**", "Praise the mother, advise home care"]
    ], noFolders: true, widths: [40, 22, 38], pad: "snug", fromFig: "Figure No. 11", minW: 620},
    {t: "prose", text: "An infant should feed every **2 to 3 hours**. Not breastfeeding at all: refer for counselling and possible relactation, and teach how to prepare breastmilk substitutes and use a cup."},
    {t: "table", title: "Immunization of the young infant", head: ["Age", "Vaccines"], rows: [
      ["**Birth**", "BCG, hepatitis B birth dose, OPV 0"],
      ["6 weeks", "DPT+Hib 1, hepatitis B 1, OPV 1, rotavirus 1, pneumococcal conjugate vaccine (PCV) 1"]
    ], noFolders: true, widths: [24, 76], pad: "snug", fromFig: "Figure No. 12"},
    {t: "list", items: ["Give all missed doses on this visit, and immunize sick infants **unless they are being referred**.", "**No BCG** if HIV positive, or if HIV status is unknown with symptoms of HIV.", "Then check the **mother**: nutrition, anemia, contraception, hygiene."]},
    {t: "table", title: "Follow-up of the young infant", head: ["Problem", "First follow-up"], rows: [
      ["Jaundice", "1 day"],
      ["Diarrhea, feeding problem, thrush, local bacterial infection", "2 days"],
      ["Pneumonia, or severe pneumonia when referral is refused", "3 days"],
      ["Low weight for age, **not** receiving breastmilk", "7 days"],
      ["Low weight for age, breastfed", "14 days"],
      ["Confirmed or exposed to HIV", "National guidelines"]
    ], noFolders: true, widths: [64, 36], pad: "tight", fromFig: "Figure No. 13"},
    {t: "prose", text: "**Return immediately** if the infant breastfeeds poorly, has reduced activity, becomes sicker, develops fever, feels unusually cold, has fast or difficult breathing, or has yellow palms or soles."},
    {t: "note", label: "Source note", text: "The trans says to follow up a feeding problem after 14 days. The chart separates them: feeding problem or thrush in 2 days, low weight for age in 14 days."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does Kangaroo mother care work? 2. Why is a cup preferred over a bottle?", answer: "1. Skin-to-skin contact keeps a small infant warm, steadies breathing and makes frequent breastfeeding easy. 2. A bottle teaches a different suck and is hard to clean, so the infant may refuse the breast and get diarrhea."}
  ]},
  {id: "m14-s14", title: "XIV. Sick Child 2 Months to 5 Years: Cough or Difficult Breathing", blocks: [
    {t: "figure", slot: "m14-m14-f14", label: "Figure No. 14", caption: "IMCI for the sick child, 2 months to 5 years.", describes: "Flow chart: greet the caregiver, check the four general danger signs, assess main symptoms, classify."},
    {t: "prose", text: "The algorithm is the same. Check the **four danger signs** (unable to drink, vomits everything, convulsions, lethargy). {MK} Then assess the main symptoms: **cough, fever** (malaria and measles are common causes of illness in developing countries), **anemia**, and localized infections such as **ear problems**."},
    {t: "table", title: "Fast breathing by age", head: ["Age", "Breaths per minute"], rows: [
      ["**2 months and below**", "**60 or more**"],
      ["**2 to 12 months**", "**50 or more**"],
      ["**1 year and above**", "**40 or more**"]
    ], noFolders: true, widths: [50, 50], pad: "snug", caption: "All three cutoffs are must know. {MK}"},
    {t: "table", title: "Classify cough or difficult breathing", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## Red"],
      ["Any general danger sign, or stridor in a calm child", "**Severe pneumonia or very severe disease**", "First dose of antibiotic (gentamicin), refer urgently"],
      ["## Yellow"],
      ["**Chest indrawing or fast breathing**", "**Pneumonia**", "**Oral amoxicillin**, treat wheeze, follow-up in 2 to 3 days"],
      ["## Green"],
      ["No signs of pneumonia or very severe disease", "**Cough or cold**", "Soothe the throat with a safe remedy, such as breast milk for a breastfed infant"]
    ], noFolders: true, widths: [36, 28, 36], pad: "snug", fromFig: "Figure No. 32.1, Figure No. 30", minW: 620},
    {t: "note", label: "AI suggests", text: "The lecture lists chest retractions and wheezing among signs of severe pneumonia. The current WHO chart in Figure No. 32.1 puts chest indrawing alone in yellow. In the young infant below 2 months, severe chest indrawing stays red."},
    {t: "table", title: "Oral amoxicillin, twice daily for 5 days", head: ["Age or weight", "Tablet 250 mg", "Syrup 250 mg/5 mL"], rows: [
      ["2 to 12 months (4 to below 10 kg)", "1", "5 mL"],
      ["12 months to 3 years (10 to below 14 kg)", "2", "10 mL"],
      ["3 to 5 years (14 to 19 kg)", "3", "15 mL"]
    ], noFolders: true, widths: [48, 26, 26], pad: "snug", fromFig: "Figure No. 16, Figure No. 21"},
    {t: "prose", text: "For **pneumonia and acute ear infection**, amoxicillin is first line, since **resistance to cotrimoxazole is high**. The lecture gives **3 to 7 days**. The older chart (Batch 2028) allowed cotrimoxazole or amoxicillin twice daily, 3 days for pneumonia and 5 days for ear infection."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the cutoff fall with age? 2. Why must the child be calm for stridor?", answer: "1. The normal resting rate falls as the lungs grow, so 45 is normal at 6 months but fast at 2 years. 2. Crying makes turbulent flow in a normal airway. Stridor at rest means real narrowing of the upper airway."}
  ]},
  {id: "m14-s15", title: "XV. Wheezing and the Spacer", blocks: [
    {t: "prose", text: "If the child **wheezes**, think of **hyperactive airways** and give an **inhaled bronchodilator (salbutamol)**, for 5 days. A **spacer** is a device that delivers inhaled drug effectively into the lungs. No child under 5 should use an inhaler without one, since they cannot coordinate their breath. It works as well as a nebulizer if used correctly."},
    {t: "prose", text: "**Dose**: salbutamol metered dose inhaler, 100 mcg per puff, 2 puffs, repeated up to 3 times every 15 minutes before classifying pneumonia."},
    {t: "figure", slot: "m14-m14-f18", label: "Figure No. 18", caption: "A makeshift spacer from a plastic bottle.", describes: "Inhaler fitted into the base of a clear plastic bottle, whose wide end serves as the mask."},
    {t: "head", text: "Make a spacer from a 500 mL bottle", lvl: 1},
    {t: "list", items: ["Cut a hole in the **base** in the shape of the inhaler mouthpiece.", "Cut the bottle between the upper quarter and the lower three quarters, and **discard the upper quarter**.", "Cut a small **V** in the border of the large open part, so it fits the child's nose and serves as a mask.", "Soften the edge with a candle or lighter flame.", "For a small baby, use a plastic cup (not polystyrene) with a similar hole."], ord: true},
    {t: "head", text: "Use it", lvl: 1},
    {t: "list", items: ["Remove the cap and **shake the inhaler well**.", "Insert the mouthpiece through the hole.", "Place the open end over the child's **mouth**, breathing in and out normally.", "Press the inhaler and wait **3 to 4 breaths** (the lecture says 5 to 10), then repeat.", "A new spacer is primed with 4 to 5 extra puffs."], ord: true},
    {t: "prose", text: "Two puffs are usual at the start. Five puffs at once is too much."},
    {t: "note", label: "Source note", text: "The spacer steps are typed from Figure No. 17. The photo of a child using a mask spacer in Figure No. 18 was left out."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why try salbutamol before calling it pneumonia? 2. Why does a spacer help?", answer: "1. Bronchospasm alone causes fast breathing and indrawing. If both settle after the puffs, the child has asthma or a viral wheeze, not pneumonia. 2. Large, fast droplets land in the bottle and not in the throat. The fine ones hang in the air until the child breathes in."}
  ]},
  {id: "m14-s16", title: "XVI. Diarrhea in the Child 2 Months to 5 Years", blocks: [
    {t: "table", title: "Classify by dehydration (two signs)", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## Red"],
      ["**Lethargic or unconscious**, sunken eyes, not able to drink or drinking poorly, skin pinch **very slow**", "**Severe dehydration**", "**Plan C**. If another severe classification, refer with sips of ORS. If 2 years or older and cholera is in the area, give an antibiotic for cholera"],
      ["## Yellow"],
      ["**Restless, irritable**, sunken eyes, **drinks eagerly, thirsty**, skin pinch **slow**", "**Some dehydration**", "**Plan B**, zinc and food. Follow-up in 5 days if not improving"],
      ["## Green"],
      ["Not enough signs", "**No dehydration**", "**Plan A**, zinc and food at home. Follow-up in 5 days if not improving"]
    ], noFolders: true, widths: [40, 20, 40], pad: "snug", fromFig: "Figure No. 19, Figure No. 32.2", minW: 620},
    {t: "prose", text: "Then classify by **duration** {MK} and by **blood**. **Acute diarrhea** lasts below 14 days and **persistent diarrhea** 14 days or more."},
    {t: "table", title: "Classify by duration and blood", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## Red"],
      ["**14 days or more, with dehydration**", "**Severe persistent diarrhea**", "Treat dehydration first, then refer to hospital"],
      ["## Yellow"],
      ["**14 days or more, no dehydration**", "**Persistent diarrhea**", "Advise on feeding, multivitamins and minerals with zinc for 14 days, follow-up in 5 days"],
      ["**Blood in the stool**", "**Dysentery**", "**Ciprofloxacin for 3 days**, follow-up in 3 days"]
    ], noFolders: true, widths: [36, 26, 38], pad: "snug", fromFig: "Figure No. 19, Figure No. 32.3", minW: 620},
    {t: "note", label: "Source note", text: "The trans writes acute diarrhea as more than 14 days. The chart and the rest of the trans show it is less than 14 days."},
    {t: "prose", text: "About **60% of dysentery** seen in clinics is from ~~Shigella~~. A **stool culture** takes 2 to 3 days and is not always available, so the antibiotic is given right away."},
    {t: "table", title: "Oral drugs for dysentery and cholera", head: ["Drug", "Age", "Dose"], rows: [
      ["**Ciprofloxacin** 15 mg/kg twice daily x 3 days", "Below 6 months", "½ of 250 mg tablet, or ¼ of 500 mg"],
      ["Same", "6 months to 5 years", "1 of 250 mg tablet, or ½ of 500 mg"],
      ["**Erythromycin** 4 times daily x 3 days (cholera)", "2 to 5 years (10 to 19 kg)", "1 tablet of 250 mg"],
      ["**Tetracycline** 4 times daily x 3 days (cholera)", "2 to 5 years (10 to 19 kg)", "1 tablet of 250 mg"]
    ], noFolders: true, widths: [42, 26, 32], pad: "snug", minW: 560, fromFig: "Figure No. 16, Figure No. 22, Figure No. 23, Figure No. 24"},
    {t: "note", label: "AI suggests", text: "Tetracycline stains growing teeth below 8 years. Current WHO advice for cholera is single-dose doxycycline, with azithromycin as an option for children."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is persistent diarrhea with dehydration red? 2. Why treat dysentery without a culture?", answer: "1. Fourteen days of loss means a damaged gut and malnutrition, so mortality is much higher than in a short illness. 2. Shigella invades the colon and spreads easily. Waiting 3 days risks seizures, hemolytic uremic syndrome and death."}
  ]},
  {id: "m14-s17", title: "XVII. Fever: Malaria", blocks: [
    {t: "prose", text: "Fever in IMCI is by history, by touch, or an axillary temperature of **37.5°C or above**. The main differentials are **malaria and measles**. In the Philippines malaria is endemic in areas such as the outskirts of **Palawan**."},
    {t: "list", items: ["**Ask how long.** If more than 7 days, assess the pattern, since malaria has typical patterns by species.", "**Stiff neck**: malaria can also involve the brain, and meningitis must be considered.", "**Anemia**: malaria **hemolyzes red cells**.", "**Signs of measles**: generalized rash with cough, runny nose or red eyes."]},
    {t: "table", title: "Classify fever", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## High or low malaria risk"],
      ["Red: any general danger sign or stiff neck", "**Very severe febrile disease**", "First dose of **artesunate or quinine**, first dose of antibiotic, prevent low blood sugar, one dose of paracetamol if **38.5°C or above, refer urgently**"],
      ["Yellow: malaria test **positive**", "**Malaria**", "First-line **oral antimalarial**, paracetamol if high fever, antibiotic for a bacterial cause, follow-up in 3 days if fever persists"],
      ["Green: malaria test **negative**, other cause present", "**Fever: no malaria**", "Paracetamol, treat the cause, follow-up in 3 days if fever persists"],
      ["## No malaria risk"],
      ["Red: any general danger sign or stiff neck", "**Very severe febrile disease**", "Antibiotic, prevent low blood sugar, paracetamol, **refer urgently**"],
      ["Green: neither", "**Fever**", "Paracetamol, treat the cause, follow-up in 3 days if fever persists"]
    ], noFolders: true, widths: [34, 24, 42], pad: "snug", fromFig: "Figure No. 26", minW: 620, caption: "Fever every day for more than 7 days: refer for assessment."},
    {t: "prose", text: "**Test for malaria** in all fever cases in a **high-risk** area, and in a **low-risk** area if no obvious cause is present."},
    {t: "table", title: "Severe vs uncomplicated malaria", head: ["Feature", "Severe malaria", "Uncomplicated malaria"], rows: [
      ["Danger signs (key)", "Lethargy, seizures, stiff neck", "None, only fever"],
      ["Drugs in the lecture", "Quinine + tetracycline + clindamycin", "Artemether-lumefantrine (Co-artemether) and primaquine"],
      ["Where", "Refer, tertiary care", "Clinic and home"]
    ]},
    {t: "table", title: "Pre-referral drugs for severe malaria", head: ["Age or weight", "Rectal artesunate 50 mg", "Rectal artesunate 200 mg", "IM artesunate 20 mg/mL", "IM quinine 150 mg/mL", "IM quinine 300 mg/mL"], rows: [
      ["2 to 4 months (4 to below 6 kg)", "1", "None", "½ mL", "0.4 mL", "0.2 mL"],
      ["4 to 12 months (6 to below 10 kg)", "2", "None", "1 mL", "0.6 mL", "0.3 mL"],
      ["12 months to 2 years (10 to below 12 kg)", "2", "None", "1.5 mL", "0.8 mL", "0.4 mL"],
      ["2 to 3 years (12 to below 14 kg)", "3", "1", "1.5 mL", "1.0 mL", "0.5 mL"],
      ["3 to 5 years (14 to 19 kg)", "3", "1", "2 mL", "1.2 mL", "0.6 mL"]
    ], noFolders: true, widths: [25, 15, 15, 15, 15, 15], pad: "tight", minW: 700, fromFig: "Figure No. 27", caption: "Artesunate: rectal 10 mg/kg, IM 2.4 mg/kg."},
    {t: "list", items: ["**Artesunate IM, no referral possible**: repeat after 12 hours, then daily until the child can take oral drugs.", "**Artesunate suppository**: repeat every 24 hours.", "**Quinine IM**: child lies down for 1 hour. Repeat at 4 and 8 hours, then every 12 hours, for no more than 1 week. In low-risk areas, none below 4 months of age."]},
    {t: "table", title: "Artemether-lumefantrine (20 mg/120 mg), twice daily for 3 days", head: ["Weight and age", "Tablets per dose"], rows: [
      ["5 to below 10 kg (2 to 12 months)", "1"],
      ["10 to below 14 kg (12 months to 3 years)", "1"],
      ["14 to below 19 kg (3 to 5 years)", "2"]
    ], noFolders: true, widths: [62, 38], pad: "tight", fromFig: "Figure No. 27"},
    {t: "prose", text: "Give the first dose in the clinic and watch for 1 hour. If the child vomits within an hour, repeat it. Give the second dose after 8 hours, then twice daily for 2 more days, **with food**."},
    {t: "note", label: "AI suggests", text: "WHO now prefers parenteral artesunate over quinine for severe malaria at all ages. Quinine is the fallback. Tetracyclines are avoided below 8 years."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why add primaquine? 2. Why give both an antimalarial and an antibiotic? 3. Why prevent low blood sugar in malaria?", answer: "1. Artemether-lumefantrine kills blood forms. Primaquine kills gametocytes, which spread infection, and the liver hypnozoites of P. vivax. Check G6PD first. 2. At a health center, severe malaria, sepsis and meningitis look the same, so both are covered before transfer. 3. Parasites burn glucose, and quinine releases insulin."}
  ]},
  {id: "m14-s18", title: "XVIII. Fever: Measles", blocks: [
    {t: "prose", text: "Measles shows fever, a generalized cephalocaudal rash, and one of the triad: cough, runny nose (coryza), red eyes (conjunctivitis). Ask for measles now or **within the last 3 months**, and look for mouth ulcers, pus from the eye and clouding of the cornea."},
    {t: "table", title: "Classify measles", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## Red"],
      ["Any general danger sign, clouding of the cornea, or deep or extensive mouth ulcers", "**Severe complicated measles**", "**Vitamin A**, first dose of antibiotic (gentamicin IM if needed), **tetracycline eye ointment** if the cornea is clouded or the eye has pus, **refer urgently**"],
      ["## Yellow"],
      ["Pus draining from the eye, or mouth ulcers", "**Measles with eye or mouth complications**", "**Vitamin A**, tetracycline eye ointment, gentian violet for mouth ulcers, follow-up in 3 days (2 days in the lecture)"],
      ["## Green"],
      ["Measles now or within the last 3 months", "**Measles**", "**Vitamin A**"]
    ], noFolders: true, widths: [36, 26, 38], pad: "snug", fromFig: "Figure No. 26", minW: 620},
    {t: "table", title: "Vitamin A for measles or persistent diarrhea", head: ["Age", "Dose"], rows: [
      ["**6 to 12 months**", "**100,000 IU**"],
      ["**1 year and older**", "**200,000 IU**"]
    ], noFolders: true, widths: [50, 50], pad: "snug", fromFig: "Figure No. 28"},
    {t: "list", items: ["**Supplementation**: first dose any time after 6 months of age, then **every 6 months** for all children.", "**Do not give** an extra dose if one was given in the past month, or if the child is on RUTF for severe acute malnutrition.", "Always record the dose on the child's card."]},
    {t: "table", title: "Local treatment", head: ["Site", "Steps"], rows: [
      ["**Eye**: tetracycline ointment", "Clean both eyes 4 times daily with clean cloth and water, then place a small amount inside the lower lid of **both eyes 4 times daily**, until there is no pus. Put nothing else in the eye"],
      ["**Mouth ulcers**: gentian violet", "**Twice daily**: wash hands, clean the mouth with a soft cloth wet with salt water, paint with 0.25% gentian violet. Continue 48 hours after the ulcers heal. Paracetamol for pain"]
    ], noFolders: true, widths: [32, 68], pad: "snug", fromFig: "Figure No. 30, Figure No. 30 (second image)"},
    {t: "prose", text: "Other complications to watch for: **measles pneumonia**, stridor, diarrhea, ear infection and malnutrition. Measles is viral, but an antibiotic is given for **superimposed bacterial infection**."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why vitamin A for a viral infection? 2. Why ask about the last 3 months?", answer: "1. Measles uses up vitamin A stores and strips the lining of the eye, gut and airway. Replacing it lowers death and blindness. 2. Measles wipes out immune memory, so pneumonia and diarrhea keep coming for weeks after the rash."}
  ]},
  {id: "m14-s19", title: "XIX. Ear Problem", blocks: [
    {t: "prose", text: "Ask about **otalgia** (ear pain), **ear discharge**, and **for how long**. Feel for tender swelling behind the ear."},
    {t: "table", title: "Classify ear problem", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## Red"],
      ["**Tender swelling behind the ear**", "**Mastoiditis**", "First dose of antibiotic, first dose of paracetamol, **refer urgently** to a hospital with ENT"],
      ["## Yellow"],
      ["Pus draining for **less than 14 days**, or **ear pain**", "**Acute ear infection**", "**Oral amoxicillin for 5 days**, paracetamol, dry by wicking, follow-up in 5 days"],
      ["Pus draining for **14 days or more**", "**Chronic ear infection**", "Dry by wicking, topical quinolone eardrops for 14 days, follow-up in 5 days"],
      ["## Green"],
      ["No ear pain and no pus", "**No ear infection**", "No treatment"]
    ], noFolders: true, widths: [36, 24, 40], pad: "snug", fromFig: "Figure No. 29", minW: 620},
    {t: "list", items: ["**Mastoiditis**: infection has spread to the mastoid bone.", "Acute suppurative otitis media: the lecture uses **high-dose amoxicillin or co-amoxiclav**, up to 7 to 10 days."]},
    {t: "head", text: "Dry wicking, at least 3 times daily", lvl: 1},
    {t: "list", items: ["Roll clean absorbent cloth or soft, strong tissue paper into a **wick**.", "Place it in the ear, and remove it when wet.", "Replace with a clean one and repeat until the ear is **dry**.", "Then instill **quinolone eardrops** (ciprofloxacin, norfloxacin or ofloxacin) for 2 weeks."], ord: true},
    {t: "note", label: "AI suggests", text: "The trans writes the first antibiotic for mastoiditis as drops. Drops do not reach the bone. The chart means a systemic first dose, by injection or mouth. The trans also calls it an inner ear problem, but mastoiditis starts from the middle ear."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does chronic discharge get drops and not oral drugs? 2. Why dry the ear first?", answer: "1. The eardrum is open, so drops reach the middle ear at very high levels, including against Pseudomonas. 2. Pus blocks the drops and keeps the ear wet, which feeds bacteria."}
  ]},
  {id: "m14-s20", title: "XX. Malnutrition", blocks: [
    {t: "prose", text: "Look for **edema of both feet**, get the **weight-for-height or length (WFH/L)** Z score, and measure the **mid-upper arm circumference (MUAC)** from 6 months of age. **Ready-to-use therapeutic food (RUTF)** is used for the appetite test and for feeding."},
    {t: "table", title: "Classify acute malnutrition", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## Red"],
      ["**Edema of both feet**, or WFH/L **below -3** Z or MUAC **below 115 mm** plus any one: medical complication, not able to finish RUTF, breastfeeding problem", "**Complicated severe acute malnutrition**", "First dose of antibiotic, prevent low blood sugar, keep warm, **refer urgently**"],
      ["## Yellow"],
      ["WFH/L **below -3** Z or MUAC **below 115 mm**, and able to finish RUTF", "**Uncomplicated severe acute malnutrition**", "Oral antibiotic for 5 days, **RUTF** from 6 months, assess for TB, follow-up in 7 days"],
      ["WFH/L **-3 to -2** Z, or MUAC **115 to 125 mm**", "**Moderate acute malnutrition**", "Counsel on feeding, assess for TB, follow-up in 30 days (7 days if feeding problem)"],
      ["## Green"],
      ["WFH/L **-2 Z or more**, or MUAC **125 mm or more**", "**No acute malnutrition**", "If below 2 years, assess and counsel on feeding"]
    ], noFolders: true, widths: [42, 24, 34], pad: "snug", fromFig: "Figure No. 30 (second)", minW: 620},
    {t: "prose", text: "**Medical complication** means a general danger sign, any severe classification, or pneumonia with chest indrawing."},
    {t: "table", title: "Marasmus vs kwashiorkor", head: ["Feature", "Marasmus", "Kwashiorkor"], rows: [
      ["Look (key)", "Skin and bones, like a skeleton", "Edema of both feet with wasting"],
      ["Lack", "Calories in general", "Protein"],
      ["Differential", "Chronic illness", "Nephrotic syndrome"]
    ]},
    {t: "prose", text: "Both are **protein-energy malnutrition**. {MK} Labs show anemia. These children are very prone to **bacterial infection**, so antibiotics are given."},
    {t: "head", text: "Severe malnutrition: intervention", lvl: 1},
    {t: "list", items: ["**Refer urgently** to a center with a gastroenterology and nutrition specialist.", "**Increase calories slowly.** A sudden load can cause electrolyte imbalance (refeeding syndrome).", "**Prevent low blood sugar.**"]},
    {t: "prose", text: "**Very low weight**: assess and counsel on feeding, follow up after 30 days."},
    {t: "note", label: "AI suggests", text: "The trans writes a WFH/L of more than -2 Z as severe acute malnutrition. The chart cutoff for severe is below -3 Z. From -3 to -2 is moderate."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does refeeding cause trouble? 2. Why give antibiotics without fever? 3. Why does RUTF decide the color?", answer: "1. Carbohydrate raises insulin, which drives phosphate, potassium and magnesium into cells. Blood levels crash and the heart can fail. 2. A severely malnourished child cannot mount a fever or raise white cells, so infection hides. 3. A child who finishes it has a working gut and appetite, so home treatment is safe."}
  ]},
  {id: "m14-s21", title: "XXI. Anemia", blocks: [
    {t: "prose", text: "Look at the **palms**: severe pallor, some pallor or none."},
    {t: "table", title: "Classify anemia", head: ["Signs", "Classify", "Treatment"], rows: [
      ["## Red"],
      ["**Severe palmar pallor**", "**Severe anemia**", "**Refer urgently**"],
      ["## Yellow"],
      ["**Some palmar pallor**", "**Anemia**", "**Iron**, **mebendazole** if 1 year or older with no dose in the last 6 months, follow-up in 14 days"],
      ["## Green"],
      ["No palmar pallor", "**No anemia**", "If below 2 years, assess and counsel on feeding. Feeding problem: follow-up in 5 days"]
    ], noFolders: true, widths: [32, 24, 44], pad: "snug", fromFig: "Figure No. 31", minW: 620},
    {t: "list", items: ["**Iron deficiency** is the most common cause of anemia in children. Others: bleeding, hemolytic anemia, G6PD deficiency, leukemia.", "Check vital signs: the child may be **tachycardic**.", "**Malaria-endemic area**: give an oral antimalarial.", "**Hookworm** and other intestinal parasites cause bleeding and loss of iron.", "Assess for **sickle cell anemia** where it is common."]},
    {t: "prose", text: "**Do not give iron** to a child with severe acute malnutrition on **RUTF**, because RUTF already has enough iron."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why use the palms? 2. Why does anemia cause tachycardia?", answer: "1. They have little pigment and their capillaries lie near the surface, so pallor shows in any skin color. 2. Less hemoglobin carries less oxygen, so the heart beats faster to keep up delivery."}
  ]},
  {id: "m14-s22", title: "XXII. WHO Training Case: Jenny", blocks: [
    {t: "prose", text: "**Jenny** is **15 months** old, 6 kg, temperature 37°C, brought for diarrhea."},
    {t: "table", title: "Jenny, step by step", head: ["Step", "Finding", "Classify"], rows: [
      ["**Danger signs**", "Drinks, no vomiting, no convulsions, active", "None"],
      ["**Cough**", "5 days, **42 breaths per minute**, no chest indrawing, no stridor", "**Pneumonia** (yellow)"],
      ["**Diarrhea: dehydration**", "Not restless, eyes not sunken, **drinks eagerly**, skin pinch immediate", "**No dehydration** (green), only one sign"],
      ["**Diarrhea: duration and blood**", "2 days, no blood", "Not persistent, not dysentery"],
      ["**Fever**", "None", "None"],
      ["**Ear problem**", "None", "None"],
      ["**Malnutrition and anemia**", "**Visible severe wasting**, some palmar pallor, no edema of the feet, very low weight for age", "**Severe malnutrition or severe anemia** (pink)"]
    ], noFolders: true, widths: [24, 46, 30], pad: "snug", minW: 560, fromFig: "Figure No. 32.1, Figure No. 32.2, Figure No. 32.3"},
    {t: "table", title: "Older chart used for Jenny's malnutrition", head: ["Signs", "Classify"], rows: [
      ["## Red"],
      ["**Visible severe wasting**, severe palmar pallor, or edema of both feet", "**Severe malnutrition or severe anemia**"],
      ["## Yellow"],
      ["Some palmar pallor, or very low weight for age", "**Anemia or very low weight**"],
      ["## Green"],
      ["Not very low weight and no other sign", "No anemia and not very low weight"]
    ], noFolders: true, widths: [56, 44], pad: "snug", fromFig: "Figure No. 32.4"},
    {t: "case", label: "Question", prompt: "What is the final classification and plan for Jenny?", answer: "Pneumonia, diarrhea with no dehydration, and severe malnutrition: refer", rationale: "One pink classification is enough. She is **referred to a higher institution**, even without a general danger sign."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is 42 fast for Jenny but not for Gemma? 2. Why does eager drinking alone not mean dehydration?", answer: "1. Jenny is 15 months, cutoff 40. Gemma is 45 days, cutoff 60. 2. The rule needs two signs. She has only one."}
  ]},
  {id: "m14-s23", title: "XXIII. Follow-up: When to Return", blocks: [
    {t: "table", title: "First follow-up, children 2 months to 5 years", head: ["Problem", "Return in"], rows: [
      ["**Pneumonia, dysentery**, malaria or fever if it persists, measles with eye or mouth complications", "2 days"],
      ["Persistent diarrhea, acute or chronic ear infection, feeding problem, cough or cold not improving", "5 days"],
      ["**Anemia**", "14 days"],
      ["**Very low weight for age**", "30 days"]
    ], noFolders: true, widths: [68, 32], pad: "snug", fromFig: "Figure No. 33"},
    {t: "table", title: "Return immediately", head: ["Child", "Signs"], rows: [
      ["**Any sick child**", "Not able to drink or breastfeed, becomes sicker, develops a fever"],
      ["**Cough or cold**", "Also fast breathing or difficult breathing"],
      ["**Diarrhea**", "Also blood in the stool or drinking poorly"]
    ], noFolders: true, widths: [30, 70], pad: "snug", fromFig: "Figure No. 33"},
    {t: "list", items: ["**Iron therapy**: within 14 to 30 days expect a rise in **hemoglobin**, ferritin and mean corpuscular volume (MCV).", "**Very low weight**: after teaching feeding, reassess in 30 days.", "At the next well-child visit, give the next **immunization**."]},
    {t: "note", label: "Source note", text: "The newer chart pages in the trans use 3 days for dysentery, malaria and measles complications. The lecture and Figure No. 33 use 2 days. The trans writes pteridine and MCB, read here as ferritin and MCV, and lists rickets with low weight at 30 days."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is anemia seen after 14 days and low weight after 30? 2. Why use the earliest date for a child with several problems?", answer: "1. Marrow answers iron within 1 to 2 weeks, but weight gain takes a month to show on the chart. 2. The most dangerous problem fails first. The others can be checked on the same visit."}
  ]},
  {id: "m14-final", title: "XXIV. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["IMCI: children under 5, five steps: assess, classify, treat, counsel, follow up.", "Red refer, yellow clinic, green home; the worst sign decides.", "Danger signs: cannot drink, vomits everything, convulsions, lethargic.", "Fast breathing: 60 below 2 months, 50 to 12 months, 40 above 1 year.", "Pre-referral: IM gentamicin and ampicillin, sugar, warmth.", "Jaundice before 24 hours or yellow palms and soles is severe.", "Dehydration needs two signs; Plan B is 75 mL/kg in 4 hours, Plan C is 30 then 70 mL/kg.", "Persistent diarrhea is 14 days or more; blood means ciprofloxacin.", "Ear pus: below 14 days oral amoxicillin, 14 days or more eardrops, swelling behind the ear refer.", "Severe malnutrition: below -3 Z, MUAC below 115 mm, or edema of both feet."]}
  ]}
], summary: ["## I. Why IMCI", "WHO and UNICEF, children under 5", "15% fewer deaths, SDG 3.2 is 25 per 1,000 by 2030", "## II. Process", "Assess, classify, treat, counsel, follow up", "Worst sign decides the color", "## III. Young infant infection", "Tachypnea is 60 or more", "Red: 38°C or more, below 35.5°C, severe indrawing, convulsions", "## IV. Gemma", "45 days, indrawing and lethargy, red", "## V. Red zone", "Gentamicin 5 to 7.5 mg/kg/day, ampicillin 50 mg/kg", "Breastmilk 10 mL/kg, tube if lethargic", "## VI. Yellow zone", "Amoxicillin 7 days pneumonia, 5 days local", "Gentian violet 0.5% skin, 0.25% mouth", "## VII. Jaundice", "Before 24 hours or palms and soles is red", "Follow up in 1 day", "## VIII. Dehydration", "Two signs are enough", "Deficit 50, 50 to 100, above 100 mL/kg", "## IX. Plans", "A 50 to 100 mL per stool below 2 years", "B 75 mL/kg in 4 hours", "C 30 then 70 mL/kg, 6 hours or 3 hours", "Reduced ORS 245 mOsm/L", "## X. Drugs and zinc", "Cholera tetracycline, Shigella ciprofloxacin, amoeba and Giardia metronidazole", "Zinc 20 mg/day above 6 months, 2 weeks", "## XI. Young infant diarrhea", "Movement replaces thirst", "ORS by tube 20 mL/kg/hour for 6 hours", "## XII. HIV", "Virological test confirms", "Cotrimoxazole from 4 to 6 weeks for Pneumocystis", "## XIII. Feeding", "Below 2 kg in the first 7 days, refer", "At least 8 feeds a day", "## XIV. Cough in the child", "Cutoffs 60, 50, 40", "Stridor in a calm child is red", "## XV. Spacer", "2 puffs, up to 3 times every 15 minutes", "500 mL bottle works", "## XVI. Child diarrhea", "Persistent is 14 days or more", "Blood is dysentery, ciprofloxacin 3 days", "## XVII. Malaria", "Stiff neck or danger sign is severe", "Artemether-lumefantrine 3 days with food", "## XVIII. Measles", "Vitamin A 100,000 IU then 200,000 IU from 1 year", "Cloudy cornea is red", "## XIX. Ear", "14 days divides acute and chronic", "Wick dry, quinolone drops 2 weeks", "## XX. Malnutrition", "Below -3 Z or MUAC below 115 mm", "Refeed slowly", "## XXI. Anemia", "Palms, iron, mebendazole, 14 days", "No iron with RUTF", "## XXII. Jenny", "Pneumonia, no dehydration, severe malnutrition", "## XXIII. Follow-up", "2, 5, 14, 30 days", "## Commonly confused", "Young infant pneumonia 3 days, older child 2 days", "Eager drinking is some, poor drinking is severe", "Gentian violet 0.5% is for skin, 0.25% for mouth", "Severe persistent has dehydration, persistent has none"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "IMCI is a strategy for children of what age?", lvl: 1, opts: ["Under 1 year only", "Under 5 years", "Under 10 years, including school age", "Under 18 years, including adolescents"], a: 1, r: "The common causes of **illness and death** at this age. (Sec. I)", w: ["Older children are also covered.", "", "Too wide.", "Too wide."]},
    {q: "A child has one sign in the red box and three in the yellow box. How is the child classified?", lvl: 1, opts: ["Yellow, since most signs are there", "Green after the first clinic dose", "Unclassified until the laboratory results", "Red"], a: 3, r: "The **more severe** classification always wins. (Sec. II)", w: ["Signs are not averaged.", "Treatment does not change the class.", "IMCI needs no laboratory.", ""]},
    {q: "Which is NOT a general danger sign?", lvl: 2, opts: ["Vomits everything", "Lethargic or unconscious", "Fast breathing", "Unable to drink or breastfeed"], a: 2, r: "It points to **pneumonia**, not to the four signs. (Sec. II)", w: ["A danger sign.", "A danger sign.", "", "A danger sign."]},
    {q: "Which axillary temperature alone puts a 3-week-old in the red zone?", lvl: 1, opts: ["36.0°C", "37.2°C", "35.2°C", "37.8°C"], a: 2, r: "Below 35.5°C counts, as does 38°C or more. (Sec. III)", w: ["Above the low cutoff.", "Normal.", "", "Below 38°C."]},
    {q: "A calm 20-day-old breathes 64 times per minute and has no other sign. What is the classification?", lvl: 2, opts: ["Pneumonia", "Possible serious bacterial infection", "Infection unlikely, home care only", "Local bacterial infection of the skin"], a: 0, r: "Fast breathing at **7 to 59 days** is yellow. (Sec. III)", w: ["", "That is for an infant under 7 days.", "The rate is 60 or more.", "No pustules or umbilical pus."]},
    {q: "What does grunting in a young infant represent?", lvl: 2, opts: ["Expiration on a closed glottis", "Inspiration through a narrowed larynx", "Expiration through narrowed bronchi", "Vibration of mucus in the nasal passages"], a: 0, r: "It keeps the alveoli **open**. (Sec. IV)", w: ["", "That is stridor.", "That is wheezing.", "That is a blocked nose."]},
    {q: "What is the pre-referral antibiotic pair for a young infant in the red zone?", lvl: 1, opts: ["Amoxicillin and cotrimoxazole", "Ceftriaxone and metronidazole", "Ciprofloxacin and erythromycin", "Gentamicin and ampicillin"], a: 3, r: "Both are given **IM**. (Sec. V)", w: ["Oral drugs.", "Not the IMCI pair.", "For dysentery and cholera.", ""]},
    {q: "What strength of gentian violet is painted on infected skin?", lvl: 1, opts: ["0.05%", "0.5%", "0.25%", "5%"], a: 1, r: "Half strength, 0.25%, is for the mouth. (Sec. VI)", w: ["Too weak.", "", "For thrush.", "Too strong."]},
    {q: "What is the most important question in a jaundiced newborn?", lvl: 1, opts: ["When the jaundice started", "Whether the mother took iron in pregnancy", "How many siblings had fever this month", "What color the urine was at birth"], a: 0, r: "Onset within **24 hours** is severe. (Sec. VII)", w: ["", "Not related.", "Not related.", "Less useful than onset."]},
    {q: "How many signs are needed to place a child in a dehydration category?", lvl: 1, opts: ["One", "Three", "Four", "Two"], a: 3, r: "Out of sensorium, eyes, thirst and **skin pinch**. (Sec. VIII)", w: ["Not enough.", "More than needed.", "More than needed.", ""]},
    {q: "What is the osmolarity of reduced osmolarity ORS?", lvl: 1, opts: ["111 mOsm/L", "290 mOsm/L", "311 mOsm/L", "245 mOsm/L"], a: 3, r: "Glucose and sodium are 75 each. (Sec. IX)", w: ["Glucose in standard ORS.", "Near plasma.", "Standard ORS.", ""]},
    {q: "A 2-year-old has severe dehydration. Over what time is the first 30 mL/kg given?", lvl: 2, opts: ["1 hour", "30 minutes", "2½ hours", "4 hours"], a: 1, r: "The next 70 mL/kg runs over **2½ hours**. (Sec. IX)", w: ["Below 12 months.", "", "The second phase.", "Plan B."]},
    {q: "What is the drug of choice for amoebiasis?", lvl: 1, opts: ["Metronidazole", "Erythromycin", "Ciprofloxacin", "Ceftriaxone"], a: 0, r: "30 mg/kg/day in **3 doses**. (Sec. X)", w: ["", "Alternative for cholera.", "For shigellosis.", "Alternative for shigellosis."]},
    {q: "Which sign replaces thirst in the young infant dehydration chart?", lvl: 2, opts: ["Moisture of the tongue and lips", "Number of wet diapers in a day", "Fullness of the anterior fontanel", "Movement of the infant"], a: 3, r: "Moving only when **stimulated** is severe. (Sec. XI)", w: ["Not on the chart.", "Not on the chart.", "Not on the chart.", ""]},
    {q: "Why is cotrimoxazole given to an HIV-exposed infant?", lvl: 1, opts: ["To clear the virus from the infant's blood", "To treat thrush that blocks breastfeeding", "To prevent Pneumocystis pneumonia", "To replace BCG vaccination in the first year"], a: 2, r: "It has the **highest mortality** in very young infants. (Sec. XII)", w: ["It is not an antiretroviral.", "Gentian violet or an antifungal.", "", "It gives no immunity to TB."]},
    {q: "Which is a sign of good attachment?", lvl: 2, opts: ["Lower lip tucked inward over the gum", "Lower lip turned outward", "More areola seen below the bottom lip", "Chin held well away from the breast"], a: 1, r: "With mouth wide open and chin on the breast. (Sec. XIII)", w: ["Poor attachment.", "", "It should be above the top lip.", "The chin should touch."]},
    {q: "What is fast breathing in an 8-month-old?", lvl: 1, opts: ["30 or more per minute", "50 or more per minute", "40 or more per minute", "60 or more per minute"], a: 1, r: "For **2 to 12 months**. (Sec. XIV)", w: ["Normal.", "", "For 1 year and above.", "For below 2 months."]},
    {q: "How is salbutamol given before classifying pneumonia in a wheezing child?", lvl: 1, opts: ["2 puffs, up to 3 times, 15 minutes apart", "5 puffs at once, without a spacer, then refer", "1 puff every 4 hours for the next 5 days", "10 puffs every 5 minutes until the wheeze is gone"], a: 0, r: "Through a **spacer**. (Sec. XV)", w: ["", "Too much, and a spacer is needed.", "Not the rapid trial.", "Too much."]},
    {q: "Which organism is assumed to cause dysentery in the clinic?", lvl: 1, opts: ["Vibrio cholerae", "Giardia lamblia", "Shigella", "Rotavirus"], a: 2, r: "About 60% of cases. (Sec. XVI)", w: ["Watery stools.", "Greasy stools, no blood.", "", "Watery stools."]},
    {q: "A child vomits 30 minutes after the first dose of artemether-lumefantrine. What is done?", lvl: 2, opts: ["Wait for the next dose at 8 hours", "Double the evening dose of the same drug", "Repeat the dose", "Shift to primaquine alone for 3 days"], a: 2, r: "Vomiting within **1 hour** means it was lost. (Sec. XVII)", w: ["The first dose was not absorbed.", "Risk of overdose.", "", "It does not treat the blood stage well."]},
    {q: "What vitamin A dose is given to a 9-month-old with measles?", lvl: 1, opts: ["100,000 IU", "20,000 IU", "50,000 IU", "200,000 IU"], a: 0, r: "For **6 to 12 months**. (Sec. XVIII)", w: ["", "Not a chart dose.", "Below 6 months.", "From 1 year."]},
    {q: "What is the treatment of ear discharge lasting 3 weeks?", lvl: 1, opts: ["Oral amoxicillin and paracetamol for 5 days", "First dose of antibiotic and urgent referral", "No treatment, with home care advice alone", "Dry wicking and quinolone eardrops"], a: 3, r: "**14 days or more** is chronic. (Sec. XIX)", w: ["For acute infection.", "For mastoiditis.", "Pus is draining.", ""]},
    {q: "Which MUAC defines severe acute malnutrition from 6 months of age?", lvl: 1, opts: ["Below 125 mm", "Below 135 mm", "Below 145 mm", "Below 115 mm"], a: 3, r: "**115 to 125 mm** is moderate. (Sec. XX)", w: ["Includes moderate.", "Includes normal.", "Includes normal.", ""]},
    {q: "Which anemic child should NOT be given iron?", lvl: 2, opts: ["One with some palmar pallor and no other sign", "One with hookworm who was given mebendazole", "One on RUTF for severe malnutrition", "One 2 years old who eats little meat or fish"], a: 2, r: "RUTF already has **enough iron**. (Sec. XXI)", w: ["Iron is the treatment.", "Iron replaces the loss.", "", "Iron deficiency is likely."]},
    {q: "Jenny drinks eagerly but her eyes and skin pinch are normal. How is her hydration classified?", lvl: 2, opts: ["No dehydration", "Some dehydration, for Plan B in the clinic", "Severe dehydration, for Plan C by vein", "Severe persistent diarrhea, for referral"], a: 0, r: "She has only **one sign**. (Sec. XXII)", w: ["", "Two signs are needed.", "No severe sign.", "Only 2 days of diarrhea."]},
    {q: "When does a child treated for anemia first return?", lvl: 1, opts: ["14 days", "2 days", "5 days", "30 days"], a: 0, r: "Marrow answers iron in **1 to 2 weeks**. (Sec. XXIII)", w: ["", "Pneumonia and dysentery.", "Ear infection.", "Very low weight."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A 3-week-old weighing 3 kg is lethargic with severe chest indrawing. The hospital is 2 hours away. How is low blood sugar prevented before the trip?", lvl: 3, opts: ["Sugar water fed quickly from a feeding bottle", "Direct breastfeeding for as long as she wants", "Nothing by mouth or tube until the hospital", "Expressed breastmilk by nasogastric tube"], a: 3, r: "About **10 mL/kg**, since the infant cannot swallow safely. (Sec. V)", w: ["Risk of aspiration.", "Too lethargic to feed.", "Risk of hypoglycemia.", ""]},
    {q: "A type O mother brings an 18-hour-old, type A baby who is yellow down to the chest. What is the best step?", lvl: 3, opts: ["Home care with morning sun and return in 1 day", "Refer urgently", "Observe until palms and soles turn yellow", "Stop breastfeeding and return after 2 weeks"], a: 1, r: "Jaundice before **24 hours** is severe. Think of ABO hemolysis. (Sec. VII)", w: ["For onset after 24 hours.", "", "Too late.", "Not indicated."]},
    {q: "A 5-week-old is still jaundiced with pale stools. Which condition must be ruled out first?", lvl: 3, opts: ["Breastfeeding jaundice", "Biliary atresia", "Physiologic jaundice", "ABO incompatibility"], a: 1, r: "Prolonged jaundice needs **pediatric surgery**. (Sec. VII)", w: ["Stools stay yellow.", "", "Gone by this age.", "Shows in the first day."]},
    {q: "An 8-month-old weighing 8 kg with some dehydration keeps vomiting ORS. What is the best plan?", lvl: 3, opts: ["ORS by cup at home, 100 mL after each loose stool", "Plain LR by vein, 800 mL given over 6 hours", "No fluids until the vomiting has stopped for a day", "ORS by nasogastric tube, 600 mL in 4 hours"], a: 3, r: "8 x **75 mL/kg**. (Sec. IX)", w: ["Plan A.", "Plan C.", "Dehydration would worsen.", ""]},
    {q: "A 4-day-old weighs 1.8 kg and feeds well. What is the classification?", lvl: 3, opts: ["Low weight for age, return after 14 days", "No feeding problem, praise the mother", "Very low weight for age", "Feeding problem, return after 2 days"], a: 2, r: "Below 2 kg within 7 days needs referral. (Sec. XIII)", w: ["For heavier infants below -2 Z.", "The weight is a red sign.", "", "No attachment problem."]},
    {q: "A 3-year-old with cough for 3 days breathes 44 times per minute, drinks well, has no stridor and no wheeze. What is given?", lvl: 3, opts: ["Intramuscular gentamicin and urgent referral", "Oral amoxicillin at home", "A soothing remedy for the throat alone", "Inhaled salbutamol by spacer for 5 days"], a: 1, r: "**Fast breathing** alone is pneumonia, yellow. (Sec. XIV)", w: ["No danger sign.", "", "The rate is above 40.", "No wheeze."]},
    {q: "The same child returns after 2 days, now unable to drink and with stridor while asleep. What is the classification?", lvl: 4, opts: ["Severe pneumonia or very severe disease", "Pneumonia, for a second course of amoxicillin", "Cough or cold, for home care and fluids", "Acute ear infection with referred throat pain"], a: 0, r: "A danger sign and stridor at rest. (Sec. XIV)", w: ["", "Now in red.", "Now in red.", "No ear sign."]},
    {q: "A 1-year-old has had loose stools for 16 days. Eyes are sunken and skin pinch is slow. What is the classification?", lvl: 3, opts: ["Severe persistent diarrhea", "Persistent diarrhea without dehydration", "Dysentery with some signs of dehydration", "Acute diarrhea with some dehydration"], a: 0, r: "**14 days or more** with dehydration. (Sec. XVI)", w: ["", "Two signs of dehydration.", "No blood.", "Beyond 14 days."]},
    {q: "A 4-year-old from Palawan has fever, a seizure and a stiff neck. What is given before transfer?", lvl: 3, opts: ["Artemether-lumefantrine tablets for 3 days at home", "Paracetamol alone until the blood smear is ready", "Primaquine and vitamin A, with review in 3 days", "First doses of artesunate and an antibiotic"], a: 3, r: "With sugar and **paracetamol**, then refer. (Sec. XVII)", w: ["For uncomplicated malaria.", "Too late.", "Not for severe disease.", ""]},
    {q: "A 10-month-old has a MUAC of 110 mm, finishes the RUTF portion and has no complication or edema. What is the classification?", lvl: 3, opts: ["Complicated severe acute malnutrition", "Uncomplicated severe acute malnutrition", "Moderate acute malnutrition in a young child", "No acute malnutrition, with feeding advice"], a: 1, r: "Below **115 mm** but able to finish RUTF. (Sec. XX)", w: ["No complication, and appetite is good.", "", "115 to 125 mm.", "125 mm or more."]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "All are red signs in a 2-week-old EXCEPT:", lvl: 4, opts: ["Three skin pustules on the trunk", "Movement only when stimulated", "Axillary temperature of 38.4°C", "Convulsion at home this morning"], a: 0, r: "Pattern: NOT item. This is **local** infection, yellow. (Sec. III)", w: ["", "Red.", "Red.", "Red."]},
    {q: "A 3-kg infant needs gentamicin at 5 mg/kg per day before referral. What is the dose?", lvl: 3, opts: ["5 mg", "22.5 mg", "150 mg", "15 mg"], a: 3, r: "Pattern: calculation. 3 x 5. (Sec. V)", w: ["Forgot the weight.", "Used 7.5 mg/kg.", "Used the ampicillin dose.", ""]},
    {q: "A 6-kg, 7-month-old has severe dehydration. How much plain LR is given in the first hour?", lvl: 3, opts: ["420 mL", "450 mL", "180 mL", "600 mL"], a: 2, r: "Pattern: calculation. 6 x **30 mL/kg**. (Sec. IX)", w: ["The next 5 hours.", "Plan B volume.", "", "The full 100 mL/kg."]},
    {q: "A 6-week-old breastfed infant of an HIV-positive mother has a negative PCR. What is the classification?", lvl: 4, opts: ["HIV infection unlikely", "Confirmed HIV infection", "HIV exposed", "HIV status unknown"], a: 2, r: "Pattern: true but incomplete test. **Breastfeeding** keeps the exposure going. (Sec. XII)", w: ["The mother is positive and still breastfeeding.", "Needs a positive virological test.", "", "Both were tested."]},
    {q: "Three children have measles: one with a rash only, one with pus from the eye, one with a cloudy cornea. Which treatment do all three get?", lvl: 3, opts: ["Tetracycline eye ointment", "Vitamin A", "First dose of an antibiotic", "Gentian violet for the mouth"], a: 1, r: "Pattern: series. It is given in all three colors. (Sec. XVIII)", w: ["Only with eye signs.", "", "Only in red.", "Only with mouth ulcers."]},
    {q: "Which pair is correct for a 2-year-old with ear pus?", lvl: 4, opts: ["8 days of pus: oral amoxicillin", "8 days of pus: quinolone drops for 14 days", "20 days of pus: urgent referral for surgery", "20 days of pus: oral amoxicillin for 5 days"], a: 0, r: "Pattern: cutoff item. Below 14 days is acute. (Sec. XIX)", w: ["", "For chronic infection.", "For swelling behind the ear.", "For acute infection."]}
  ]}
], match: [
  {id: "m14-match1", title: "Sign and classification", left: "Sign", right: "Classification", pairs: [
    ["Stridor in a calm child", "Severe pneumonia"],
    ["Tender swelling behind the ear", "Mastoiditis"],
    ["Clouding of the cornea", "Severe complicated measles"],
    ["Edema of both feet", "Complicated severe acute malnutrition"],
    ["Yellow palms and soles", "Severe jaundice"]
  ], extra: ["Dysentery"]},
  {id: "m14-match2", title: "Problem and drug", left: "Problem", right: "Drug", pairs: [
    ["Shigellosis", "Ciprofloxacin"],
    ["Giardiasis", "Metronidazole"],
    ["Cholera", "Tetracycline"],
    ["HIV-exposed infant", "Cotrimoxazole"],
    ["Pneumonia in yellow zone", "Amoxicillin"]
  ], extra: ["Racecadotril"]},
  {id: "m14-match3", title: "Problem and first follow-up", left: "Problem", right: "Return in", pairs: [
    ["Jaundice", "1 day"],
    ["Pneumonia in a 3-year-old", "2 days"],
    ["Acute ear infection", "5 days"],
    ["Anemia", "14 days"],
    ["Very low weight for age", "30 days"]
  ], extra: ["6 months"]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m14", value: {title: "M14 · IMCI", tables: [
  {title: "Fast breathing", head: ["Age", "Rate"], rows: [
    ["Below 2 months", "60 or more"],
    ["2 to 12 months", "50 or more"],
    ["1 to 5 years", "40 or more"]
  ]},
  {title: "Red signs by problem", head: ["Problem", "Red sign"], rows: [
    ["Any", "General danger sign"],
    ["Cough", "Stridor in a calm child"],
    ["Jaundice", "Before 24 hours, palms and soles"],
    ["Fever", "Stiff neck"],
    ["Measles", "Cloudy cornea, deep ulcers"],
    ["Ear", "Swelling behind the ear"],
    ["Nutrition", "Edema of both feet"],
    ["Anemia", "Severe palmar pallor"]
  ]},
  {title: "Plans", head: ["Plan", "Volume", "Time"], rows: [
    ["A", "50 to 100 mL below 2 years", "Each stool"],
    ["B", "75 mL/kg", "4 hours"],
    ["C, below 12 months", "30 then 70 mL/kg", "1 then 5 hours"],
    ["C, older", "30 then 70 mL/kg", "30 min then 2½ hours"]
  ]},
  {title: "Follow-up in young infants", head: ["Problem", "Days"], rows: [
    ["Jaundice", "1"],
    ["Diarrhea, feeding, thrush, local infection", "2"],
    ["Pneumonia", "3"],
    ["Low weight, breastfed", "14"]
  ]},
  {title: "Follow-up in children", head: ["Problem", "Days"], rows: [
    ["Pneumonia, dysentery", "2"],
    ["Ear infection, feeding", "5"],
    ["Anemia", "14"],
    ["Very low weight", "30"]
  ]},
  {title: "Drug by problem", head: ["Problem", "Drug"], rows: [
    ["Pneumonia, acute ear", "Amoxicillin"],
    ["Dysentery", "Ciprofloxacin"],
    ["Cholera", "Tetracycline"],
    ["Chronic ear", "Quinolone drops"],
    ["HIV exposed", "Cotrimoxazole"],
    ["Measles", "Vitamin A"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
