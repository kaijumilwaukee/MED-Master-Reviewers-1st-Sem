// MIC20 1st Sem MB1 Corynebacteria
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "mB1", short: "B1 · Corynebacteria",
  meta: "Module B1 · Dr. Alyssa Faye Juco · July 24, 2026",
  look: "vivid",
  sections: [
  { id:"mB1-s1", title:"I. Corynebacterium diphtheriae: Epidemiology", blocks:[
    {t:"note", label:"Source note", text:"Built from Module B1 of the trans, based on the discussion of Dr. Juco (July 24, 2026). The trans states the toxin and diagnosis parts twice. They are merged here. The post-exposure picture was typed out as a table."},
    {t:"prose", text:"*Corynebacterium diphtheriae* causes **diphtheria**. It is the **principal human pathogen** of the genus. Diphtheria is rare in developed countries but **common in the Philippines**."},
    {t:"table", title:"Epidemiology", head:["Item", "Fact"], rows:[["Only known host", "**Humans**"], ["Source", "**Healthy, asymptomatic, immune carriers**, mostly in the **nose**"], ["Spread", "**Airborne droplets** from the nose, or **direct contact** with skin infection"], ["Survival", "Many weeks in **dust and fomites**"], ["At risk", "Infants **3–6 months** and older children who are **not fully immunized**"]], noFolders:true, widths:[28, 72], pad:"snug"},
    {t:"prose", text:"A **fomite** is an object that carries infection, such as a towel or toy."},
    {t:"case", label:"Question", prompt:"A child with diphtheria has no sick contact. Where did the infection most likely come from?", answer:"A healthy carrier", rationale:"Immune people can carry the organism in the nose with no symptoms."},
    {t:"case", label:"Why?", prompt:"1. Why are infants of 3–6 months at risk? 2. Why can a vaccinated person still be a carrier?", answer:"1. Antibody from the mother is fading and the first vaccine series is not yet complete. 2. The vaccine gives antibody to the toxin. It does not stop the bacterium from living in the nose."}
  ]},
  { id:"mB1-s2", title:"II. Morphology, Culture and Species", blocks:[
    {t:"entity", kind:"Agent", name:"Corynebacterium diphtheriae", subtitle:"Gram-positive club-shaped bacillus", rows:[["Gram stain", "**Gram-positive bacillus, club-shaped**. Coryne is Greek for club"], ["Lacks", "**Unencapsulated, nonmotile, nonsporulating**"], ["Size", "0.5–1 µm wide and several micrometers long"], ["Inside", "**Metachromatic granules**, which give a **beaded** look"], ["Arrangement", "Parallel or at acute angles: **Chinese characters**"], ["Oxygen", "Grows aerobically on most ordinary media"]]},
    {t:"figure", slot:"mB1-n1", label:"Figure No. ", caption:"Gram stain of Corynebacterium", describes:"Club-shaped rods beside a lantern with Asian characters, to show the arrangement."},
    {t:"prose", text:"**Metachromatic granules** are phosphate stores that take a different color from the rest of the cell with **methylene blue**."},
    {t:"table", title:"Colonies", head:["Medium", "Appearance"], rows:[["**Blood agar**", "**Small, granular, gray**, irregular edges, small zones of **hemolysis**"], ["**Tellurite agar**", "**Brown to black**. Tellurite is reduced **inside the cell**"]], noFolders:true, widths:[30, 70], pad:"snug"},
    {t:"prose", text:"There are **four biotypes**: gravis, mitis, intermedius, belfanti. The **gravis** type causes **more severe disease**."},
    {t:"table", title:"Other species", head:["Species", "Point"], rows:[["***C. ulcerans***", "**Diphtheria-like** illness"], ["***C. pseudotuberculosis***", "Granulomatous disease or **lymphadenitis**"], ["***C. jeikeium***", "**Opportunistic**"], ["***C. xerosis, C. striatum***", "Named only"], ["***C. aquaticum, C. genitalium, C. bovis***", "Appear in the **environment**"]], noFolders:true, widths:[42, 58], pad:"snug"},
    {t:"prose", text:"Most corynebacteria are **normal flora** of the human body."},
    {t:"note", label:"Corrected · Jawetz", text:"The trans says agar with potassium. It should read potassium tellurite agar. The trans later writes telluride plate, which is the same tellurite medium."},
    {t:"case", label:"Question", prompt:"A throat smear shows Gram-positive rods that lie at angles like Chinese letters. Which genus?", answer:"Corynebacterium", rationale:"Other clues are the club shape and beaded granules."},
    {t:"case", label:"Why?", prompt:"1. Why do the cells lie at sharp angles? 2. Why is a Gram stain alone not enough for diagnosis?", answer:"1. After division the two cells stay partly attached and snap to one side. 2. Harmless corynebacteria of the throat look the same. Toxin must be shown."}
  ]},
  { id:"mB1-s3", title:"III. Diphtheria Toxin", blocks:[
    {t:"prose", text:"The **toxin** causes the disease. The species has both **toxigenic and non-toxigenic** strains."},
    {t:"checks", label:"Diagram 1", title:"Properties", items:[{t:"**Heat-labile polypeptide**, single chain, three domains"}, {t:"**62 kDa**"}, {t:"Lethal dose **0.1 µg/kg**"}]},
    {t:"table", title:"Fragment A vs fragment B of diphtheria toxin", head:["Feature", "Fragment A", "Fragment B"], rows:[["Role (key)", "**Active** part", "**Binding** and transport"], ["Action", "**Inactivates EF-2**, so the polypeptide chain stops growing", "Binds host cells and moves fragment A **into the cell**"], ["Alone", "Needs **NAD** as a cofactor", "**No independent activity**. Size 38 kDa"]], of:"Agent"},
    {t:"prose", text:"**EF-2** is elongation factor 2. It moves the growing polypeptidyl-tRNA along the ribosome, a step called **translocation**. **NAD** is nicotinamide adenine dinucleotide."},
    {t:"flow", label:"Diagram 1", title:"How the toxin kills a cell", nodes:[{t:"Fragment B binds the host cell"}, {t:"Fragment A enters"}, {t:"NAD is split", sub:"Free nicotinamide is released"}, {t:"ADP-ribose is joined to EF-2", sub:"EF-2 is inactive"}, {t:"Protein synthesis stops abruptly"}, {t:"Cell necrosis"}]},
    {t:"note", label:"AI explains", text:"The tox gene is carried by a bacteriophage. A strain makes toxin only if it is infected by this phage. This is called lysogeny. Low iron raises toxin production."},
    {t:"case", label:"Question", prompt:"Which other toxin has the same target as diphtheria toxin?", answer:"Exotoxin A of Pseudomonas aeruginosa", rationale:"Both add ADP-ribose to EF-2. {BK}"},
    {t:"case", label:"Why?", prompt:"1. Why is one molecule of fragment A enough to kill a cell? 2. Why does fragment A do nothing by itself outside the cell?", answer:"1. It is an enzyme. It is not used up and can inactivate many EF-2 molecules. 2. It cannot cross the membrane without fragment B."}
  ]},
  { id:"mB1-s4", title:"IV. Respiratory Diphtheria: Pathogenesis", blocks:[
    {t:"flow", label:"Diagram 1", title:"From toxin to distant damage", nodes:[{t:"Toxin is absorbed into the mucous membrane"}, {t:"Epithelium is destroyed", sub:"Superficial inflammation"}, {t:"Pseudomembrane forms", sub:"Necrotic epithelium, fibrin, red cells, white cells"}, {t:"More toxin is made and absorbed"}, {t:"Distant damage", sub:"Heart, nerves, liver, adrenals"}]},
    {t:"prose", text:"The **pseudomembrane** is on the **tonsils, pharynx or larynx**. **Removal causes bleeding**. The lecturer's exam clue: **pseudomembrane + club-shaped rod = *Corynebacterium*** {HL}."},
    {t:"prose", text:"Severe respiratory disease is **multisystemic**. It can cause **myocarditis**, nerve damage, **liver** injury and **adrenal hemorrhage**."},
    {t:"case", label:"Question", prompt:"Why does the membrane bleed when it is pulled off?", answer:"It includes the dead epithelium", rationale:"The membrane is stuck to the tissue and vessels under it."},
    {t:"case", label:"Why?", prompt:"1. Why is it called a pseudomembrane? 2. Why is there damage in the heart when the bacteria stay in the throat?", answer:"1. It is not true tissue. It is a layer of dead cells, fibrin and blood cells. 2. The bacteria do not invade the blood. The toxin does."}
  ]},
  { id:"mB1-s5", title:"V. Respiratory Diphtheria: Clinical Picture", blocks:[
    {t:"prose", text:"**Incubation period: 2–6 days** {MK}."},
    {t:"checks", label:"Diagram 1", title:"Clinical diagnosis", items:[{t:"**Sore throat**"}, {t:"**Adherent pseudomembrane** on the tonsils, pharynx or nose"}, {t:"**Low-grade fever**"}, {t:"Plus isolation of ***C. diphtheriae*** or matching Gram-positive bacilli on histology"}]},
    {t:"figrow", figs:[{slot:"mB1-f1", label:"Figure No. 1", caption:"Pseudomembranous lesion in the tonsillopharyngeal region", describes:"A gray-white membrane on the tonsil."}, {slot:"mB1-f2", label:"Figure No. 2", caption:"Bull neck", describes:"Massive swelling below the jaw."}]},
    {t:"prose", text:"The membrane is gray or whitish, sharply demarcated and **tightly adherent**. The most common site is the **tonsillopharyngeal** region."},
    {t:"prose", text:"**Bull neck** is **massive edema** of the submandibular and paratracheal region. The lymph nodes enlarge and can obstruct the airway. It comes with **foul breath, thick speech** and **stridor**. **Hoarseness** points to **laryngeal diphtheria**."},
    {t:"table", title:"Systemic effects of the toxin", head:["System", "Effects"], rows:[["**Nerves**, toxic demyelination", "**Palatal palsy** with difficulty swallowing and abnormal voice, ocular paralysis, facial paralysis, pseudobulbar palsy"], ["**Heart**, direct toxic effect", "**Myocarditis, tachyarrhythmia**, circulatory collapse"]], noFolders:true, widths:[32, 68], pad:"snug"},
    {t:"note", label:"Corrected · Jawetz", text:"The trans writes toxic myelination. The toxin damages myelin, so the term is toxic demyelination."},
    {t:"case", label:"Question", prompt:"Two weeks after a severe sore throat, a child has a nasal voice and fluid comes out of the nose when drinking. What happened?", answer:"Palatal palsy from diphtheria toxin", rationale:"The toxin has injured the nerves of the palate."},
    {t:"case", label:"Why?", prompt:"1. Why is a bull neck an emergency? 2. Why do arrhythmias occur?", answer:"1. Swelling and distorted anatomy can close the airway suddenly, above all during handling. 2. The toxin stops protein synthesis in heart muscle and conducting tissue."}
  ]},
  { id:"mB1-s6", title:"VI. Cutaneous Diphtheria", blocks:[
    {t:"prose", text:"**Cutaneous diphtheria** is more common in the **tropics**, such as the Philippines, and in **immunocompromised, homeless or poor** people and **alcoholics**."},
    {t:"figure", slot:"mB1-f3", label:"Figure No. 3", caption:"Cutaneous diphtheria", describes:"A punched-out ulcer with necrotic sloughing on a limb."},
    {t:"flow", label:"Diagram 1", title:"Course of skin disease", nodes:[{t:"Earlier skin trauma"}, {t:"Membrane on a non-healing, infected wound"}, {t:"Slow absorption of toxin", sub:"Mostly local effect"}, {t:"Small amounts lead to antitoxin antibodies"}]},
    {t:"prose", text:"The typical lesion is a **punched-out ulcer** with **necrotic sloughing** or a **pseudomembrane**, most often on the **extremities**. Diagnosis needs **culture from the lesion**."},
    {t:"table", title:"Respiratory vs cutaneous diphtheria", head:["Feature", "Respiratory", "Cutaneous"], rows:[["Lesion (key)", "**Pseudomembrane** in the throat", "**Punched-out ulcer** on a limb"], ["Toxin effect", "**Systemic**: heart, nerves", "Mostly **local**. Slow absorption"], ["Strain", "Toxigenic for systemic disease", "Need **not** be toxigenic"], ["Immunity", "Often poor after illness", "Small doses of toxin **promote antitoxin**"]], of:"Condition"},
    {t:"prose", text:"**Non-toxigenic strains** can infect the skin or nasopharynx, but they cause **no systemic effects**."},
    {t:"case", label:"Question", prompt:"A homeless man has a deep round ulcer on the leg that will not heal. Culture on tellurite is black. Diagnosis?", answer:"Cutaneous diphtheria", rationale:"Confirm by culture from the lesion."},
    {t:"case", label:"Why?", prompt:"1. Why does skin disease rarely harm the heart? 2. Why does skin disease matter for the community?", answer:"1. Little toxin is absorbed from the skin, and antibodies form in time. 2. The wounds spread the organism by contact to people who are not immune."}
  ]},
  { id:"mB1-s7", title:"VII. Laboratory Diagnosis", blocks:[
    {t:"prose", text:"Take the **history** first: **travel, immunization status**, throat symptoms and fever. Take a **Dacron swab** from the **pseudomembrane** or lesion **before antibiotics**."},
    {t:"table", title:"Culture media", head:["Medium", "What is seen"], rows:[["**Tinsdale**", "**Black colonies with halos**"], ["**Loeffler**", "**Metachromatic granules**"], ["**Tellurite plate**", "**Gray-black** colonies"]], noFolders:true, widths:[32, 68], pad:"snug", caption:"A memory aid: Loeffler for the look of the cell, Tinsdale for the halo."},
    {t:"checks", label:"Diagram 1", title:"Smear", items:[{t:"**Gram stain**", sub:"Gram-positive club-shaped bacilli {MK}"}, {t:"**Methylene blue**", sub:"Shows the metachromatic granules"}]},
    {t:"table", title:"Proving the toxin", head:["Test", "What it finds"], rows:[["**Elek test**", "**Toxin**, by precipitation in agar"], ["**PCR**", "The **toxin gene**"], ["**Enzyme immunoassay (EIA)**", "**Toxin**"], ["**Serology**", "**Antibody** level against the toxin"]], noFolders:true, widths:[38, 62], pad:"snug"},
    {t:"case", label:"Question", prompt:"Which test proves that an isolate makes toxin?", answer:"Elek test", rationale:"Antitoxin and toxin meet in agar and form a line."},
    {t:"case", label:"Why?", prompt:"1. Why take the swab before antibiotics? 2. Why is a positive PCR not full proof of disease-causing toxin?", answer:"1. Antibiotics kill the organism, so the culture may be falsely negative. 2. It finds the gene. Some strains carry a gene that is not expressed, so the Elek test is still useful."}
  ]},
  { id:"mB1-s8", title:"VIII. Treatment", blocks:[
    {t:"flow", label:"Diagram 1", title:"Order of care", nodes:[{t:"Secure the airway", sub:"ABCs. Intubate if there is distress"}, {t:"Give diphtheria antitoxin at once", sub:"On clinical diagnosis"}, {t:"Give antibiotics", sub:"Penicillin or erythromycin"}, {t:"Isolate and protect contacts"}]},
    {t:"prose", text:"Diphtheria antitoxin (DAT) is an **equine serum product** and the **gold standard** treatment {HL}. Give it **immediately** to probable cases on **clinical diagnosis**. Do not wait for culture."},
    {t:"prose", text:"DAT neutralizes only **free toxin**. Toxin that has **already entered cells is not affected**, so early dosing lowers complications and mortality."},
    {t:"table", title:"Dose of antitoxin", head:["Severity", "Dose for adults and children"], rows:[["Laryngeal or pharyngeal, 2 days duration", "**20,000–40,000 IU**"], ["**Nasopharyngeal**", "**40,000–60,000 IU**"], ["**Extensive**, 3 or more days, or diffuse neck swelling", "**80,000–100,000 IU**"]], noFolders:true, widths:[58, 42], pad:"snug", caption:"The lecturer said that there is no need to memorize the doses."},
    {t:"table", title:"Diphtheria antitoxin vs antibiotics", head:["Feature", "Antitoxin", "Antibiotic"], rows:[["Target (key)", "**Free toxin**", "**Bacteria**"], ["Effect", "Stops further damage", "Stops growth and **transmission**. Does **not** act on toxin"], ["Example", "DAT from horse serum", "**Penicillin G, erythromycin**"]], of:"Agent"},
    {t:"table", title:"Antibiotics for 14 days", head:["Drug", "First", "Then"], rows:[["**Procaine penicillin G**", "600,000 units IM every 12 hours. Children 12,500–25,000 U/kg", "Oral **penicillin V** 125–250 mg four times daily"], ["**Erythromycin**", "500 mg IV every 6 hours. Children 40–50 mg/kg per day", "500 mg by mouth four times daily"]], noFolders:true, widths:[26, 40, 34], pad:"snug", caption:"Change to oral when the patient can swallow comfortably."},
    {t:"note", label:"Corrected · Jawetz", text:"The trans says that antitoxin is contraindicated in pregnancy. Diphtheria can kill both mother and child, so current public health guidance allows antitoxin in pregnancy when it is needed. The real caution is allergy to horse serum. Follow your lecturer's answer in the exam."},
    {t:"case", label:"Question", prompt:"A child has a gray tonsillar membrane and bull neck. The culture will take 2 days. When do you give antitoxin?", answer:"Now", rationale:"Treatment is based on clinical suspicion."},
    {t:"case", label:"Why?", prompt:"1. Why are antibiotics given if they do not stop the toxin already made? 2. Why ask about allergy to horses?", answer:"1. They stop new toxin and stop spread to other people. 2. The antitoxin is horse protein. It can cause anaphylaxis or serum sickness."}
  ]},
  { id:"mB1-s9", title:"IX. Prevention", blocks:[
    {t:"prose", text:"The aims are to **limit toxigenic strains** in the population and to keep a **high level of immunization**."},
    {t:"checks", label:"Diagram 1", title:"Measures", items:[{t:"**Vaccination** with diphtheria toxoid, combined with tetanus and pertussis", sub:"DPT: 3 doses, then 2 boosters at about **12 months** and 4–6 years"}, {t:"**Isolation and hygiene**"}, {t:"**Post-exposure prophylaxis** for relatives and healthcare workers"}]},
    {t:"prose", text:"**Contacts are treated** because the incubation period is 2–6 days, so an infected contact may still look well."},
    {t:"table", title:"Post-exposure prophylaxis", head:["Drug", "Children", "Adults"], rows:[["**Benzathine penicillin IM**, single dose", "**5 years or less**: 600,000 units", "**Over 5 years**: 1,200,000 units"], ["**Erythromycin**, 7 days", "40 mg/kg per day, divided every 6 hours", "1 g per day, 250 mg every 6 hours"], ["**Azithromycin**, 7 days", "10–12 mg/kg once daily, up to 500 mg per day", "500 mg once daily"]], noFolders:true, widths:[32, 36, 32], pad:"snug", fromFig:"Figure No. 4"},
    {t:"case", label:"Question", prompt:"The healthy sister of a patient has a normal throat. Does she need treatment?", answer:"Yes, prophylaxis", rationale:"She may be in the incubation period."},
    {t:"case", label:"Why?", prompt:"1. Why does the vaccine use a toxoid? 2. Why are boosters needed?", answer:"1. The disease is due to toxin. Antibody to the toxoid blocks fragment B from binding. 2. Antitoxin levels fall with time when the toxin is no longer met."}
  ]},
  { id:"mB1-s10", title:"X. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["**Gram-positive club-shaped** rod, Chinese characters, **metachromatic granules**.", "Fragment B binds. Fragment A inactivates EF-2 and stops protein synthesis.", "**Gray adherent pseudomembrane** that **bleeds** when removed.", "**Bull neck** is an airway emergency.", "**Tinsdale**: black with halos. **Loeffler**: granules. **Elek**: toxin.", "**Antitoxin first**, on clinical diagnosis. Then **penicillin or erythromycin**.", "**Heart and nerves** are the main distant targets."]}
  ]}
  ],
  summary: [
    "## I. Corynebacterium diphtheriae: Epidemiology",
    "Humans are the only known host",
    "Healthy nasal carriers are the source",
    "## II. Morphology, Culture and Species",
    "Gram-positive club-shaped rod, Chinese characters",
    "Metachromatic granules with methylene blue",
    "Biotypes: gravis, mitis, intermedius, belfanti",
    "## III. Diphtheria Toxin",
    "Fragment B binds, fragment A inactivates EF-2",
    "Protein synthesis stops",
    "Needs NAD",
    "## IV. Respiratory Diphtheria: Pathogenesis",
    "Pseudomembrane: dead epithelium, fibrin, blood cells",
    "Toxin travels, bacteria stay",
    "## V. Respiratory Diphtheria: Clinical Picture",
    "Incubation 2–6 days",
    "Sore throat, low-grade fever, adherent membrane",
    "Bull neck: secure the airway",
    "Myocarditis and palatal palsy",
    "## VI. Cutaneous Diphtheria",
    "Punched-out ulcer on a limb",
    "Mostly local effect",
    "## VII. Laboratory Diagnosis",
    "Tinsdale: black colonies with halos",
    "Loeffler: granules",
    "Elek test: toxin",
    "## VIII. Treatment",
    "Airway, antitoxin, antibiotics",
    "Antitoxin acts on free toxin only",
    "Penicillin G or erythromycin for 14 days",
    "## IX. Prevention",
    "DPT: 3 doses, then 2 boosters",
    "Treat exposed contacts"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"What is the only known host of C. diphtheriae?", lvl:1, opts:["Cattle and goats", "Rodents in the city", "Humans", "Contaminated soil"], a:2, r:"Healthy carriers are the source. (Sec. I)", w:["They are not the host", "They are not the host", "", "It is not free-living there"]},
    {q:"Where do most carriers hold the organism?", lvl:1, opts:["Large intestine", "Urinary bladder", "Blood", "Nose"], a:3, r:"It then spreads through the air. (Sec. I)", w:["This is not its site", "This is not its site", "The bacteria do not invade the blood", ""]},
    {q:"How long can the bacillus survive in dust?", lvl:2, opts:["A few seconds only", "Many weeks", "About one hour", "One day at most"], a:1, r:"Fomites can spread it. (Sec. I)", w:["It is much hardier", "", "It is longer", "It is longer"]},
    {q:"What shape is C. diphtheriae?", lvl:1, opts:["Club", "Comma", "Spiral or corkscrew", "Lancet-shaped pair"], a:0, r:"Coryne is Greek for club. (Sec. II)", w:["", "This is Vibrio", "This is a spirochete", "This is the pneumococcus"]},
    {q:"Which stain shows metachromatic granules?", lvl:1, opts:["Methylene blue", "Acid-fast stain", "India ink stain", "Silver stain"], a:0, r:"The granules store phosphate. (Sec. II)", w:["", "This is for mycobacteria", "This shows capsules", "This shows spirochetes and fungi"]},
    {q:"What arrangement is typical?", lvl:1, opts:["Grape-like clusters", "Chinese characters", "Long chains of cocci", "Diplococci in cells"], a:1, r:"Cells lie parallel or at acute angles. (Sec. II)", w:["This is Staphylococcus", "", "This is Streptococcus", "This is Neisseria"]},
    {q:"Why are colonies black on tellurite agar?", lvl:2, opts:["The red cells are lysed", "Mannitol is fermented", "Tellurite is reduced", "Urea is split"], a:2, r:"Reduction occurs inside the cell. (Sec. II)", w:["This is hemolysis", "This turns agar yellow", "", "This turns agar pink"]},
    {q:"Which biotype causes more severe disease?", lvl:1, opts:["Mitis", "Belfanti", "Intermedius", "Gravis"], a:3, r:"The name suggests grave disease. (Sec. II)", w:["It is usually milder", "It is seldom toxigenic", "It is not singled out", ""]},
    {q:"Which species causes a diphtheria-like illness?", lvl:2, opts:["C. ulcerans", "C. jeikeium", "C. aquaticum", "C. pseudotuberculosis"], a:0, r:"It can also carry the toxin gene. (Sec. II)", w:["", "It is an opportunist", "It is environmental", "It causes lymphadenitis"]},
    {q:"What does fragment A inactivate?", lvl:1, opts:["The 50S ribosome", "Acetylcholine", "EF-2", "RNA polymerase"], a:2, r:"Elongation of the polypeptide stops. (Sec. III)", w:["Macrolides act there", "Botulinum toxin blocks its release", "", "Rifampin acts there"]},
    {q:"What is the job of fragment B?", lvl:1, opts:["Split NAD in the cytosol", "Lyse red blood cells", "Digest the membrane fat", "Bind the host cell"], a:3, r:"It then carries fragment A inside. (Sec. III)", w:["This is fragment A", "This is a hemolysin", "This is a lipase", ""]},
    {q:"Which cofactor does fragment A need?", lvl:2, opts:["ATP from the host", "NAD", "Zinc ion", "Calcium ion"], a:1, r:"ADP-ribose from it is joined to EF-2. (Sec. III)", w:["It is not the cofactor", "", "This is for tetanus toxin", "It is not needed"]},
    {q:"What is the lethal dose of the toxin?", lvl:1, opts:["0.1 µg/kg", "1 mg/kg", "10 mg/kg", "100 µg/kg"], a:0, r:"It is very potent. (Sec. III)", w:["", "This is far too high", "This is far too high", "This is a thousand times higher"]},
    {q:"What does the pseudomembrane contain?", lvl:1, opts:["Living squamous epithelium only", "Dead epithelium and fibrin", "Fungal hyphae and spores", "Granulomas with giant cells"], a:1, r:"Red and white blood cells are also in it. (Sec. IV)", w:["The cells are dead", "", "This is candidiasis", "This is tuberculosis"]},
    {q:"What happens when the membrane is removed?", lvl:2, opts:["It comes off with no change", "It dissolves in saline", "It grows back as normal skin", "It bleeds"], a:3, r:"This is very characteristic. (Sec. IV)", w:["This fits thrush better", "It is tightly attached", "It does not", ""]},
    {q:"What is the incubation period?", lvl:1, opts:["2–6 hours", "2–6 weeks", "2–6 days", "2–6 months"], a:2, r:"Contacts may look well in this time. (Sec. V)", w:["This is staphylococcal food poisoning", "This is too long", "", "This is too long"]},
    {q:"What is a bull neck?", lvl:1, opts:["Wasted neck muscles", "Thyroid enlargement", "Neck edema", "Stiff neck in meningitis"], a:2, r:"The submandibular and paratracheal areas swell. (Sec. V)", w:["The neck is swollen", "It is edema and nodes", "", "This is another sign"]},
    {q:"What does hoarseness suggest?", lvl:2, opts:["Laryngeal disease", "Ocular paralysis", "Cardiac involvement", "Cutaneous disease"], a:0, r:"The vocal cords are in the larynx. (Sec. V)", w:["", "This affects the eyes", "This gives arrhythmia", "This gives an ulcer"]},
    {q:"Which heart complication is typical?", lvl:1, opts:["Mitral stenosis", "Pericardial tumor", "Aortic aneurysm", "Myocarditis"], a:3, r:"It is a direct toxic effect. (Sec. V)", w:["This is rheumatic disease", "It is not related", "This is late syphilis", ""]},
    {q:"What is the typical skin lesion?", lvl:1, opts:["Honey-colored crust", "Punched-out ulcer", "Painless black eschar", "Itchy wheal"], a:1, r:"It has necrotic sloughing. (Sec. VI)", w:["This is impetigo", "", "This is anthrax", "This is urticaria"]},
    {q:"Where are skin lesions most common?", lvl:2, opts:["Extremities", "Scalp", "Nail beds", "Back of the trunk"], a:0, r:"Earlier trauma is the entry point. (Sec. VI)", w:["", "It is not the usual site", "They are not the usual site", "It is not the usual site"]},
    {q:"Which medium shows black colonies with halos?", lvl:1, opts:["Loeffler", "MacConkey", "Tinsdale", "Mannitol salt"], a:2, r:"It contains tellurite. (Sec. VII)", w:["It shows granules", "It is for Gram-negative rods", "", "It is for staphylococci"]},
    {q:"Which test shows toxin production?", lvl:1, opts:["Coombs test", "Widal test", "Catalase test", "Elek test"], a:3, r:"Toxin and antitoxin precipitate in agar. (Sec. VII)", w:["It finds antibody on red cells", "It is for typhoid", "It finds an enzyme", ""]},
    {q:"When should the swab be taken?", lvl:2, opts:["After 14 days of antibiotics", "Before antibiotics", "Only after antitoxin fails", "After the membrane falls off"], a:1, r:"Antibiotics can make culture negative. (Sec. VII)", w:["Growth would be lost", "", "Take it early", "Take it from the membrane"]},
    {q:"What is the source of diphtheria antitoxin?", lvl:1, opts:["Human placenta", "Chicken egg white", "Mouse plasma cells", "Horse serum"], a:3, r:"Allergy is a concern. (Sec. VIII)", w:["It is not the source", "It is not the source", "It is not the source", ""]},
    {q:"Which toxin does antitoxin neutralize?", lvl:2, opts:["Toxin inside the cell", "Toxin bound to EF-2", "Free toxin", "The gene for toxin"], a:2, r:"Give it as soon as possible. (Sec. VIII)", w:["It cannot be reached", "It is inside the cell", "", "It does not act on DNA"]},
    {q:"Which antibiotic is an alternative to penicillin?", lvl:1, opts:["Erythromycin", "Vancomycin for all", "Isoniazid", "Metronidazole"], a:0, r:"It is a macrolide. (Sec. VIII)", w:["", "It is not the lecture choice", "It is for tuberculosis", "It is for anaerobes"]},
    {q:"How many primary DPT doses are given before the boosters?", lvl:2, opts:["One", "Three", "Two", "Six"], a:1, r:"Boosters follow at about 12 months and 4–6 years. (Sec. IX)", w:["This is not enough", "", "There are two boosters", "This is too many"]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A 5-year-old with no vaccines has low-grade fever and a gray membrane on the tonsils that bleeds when touched. Which organism is most likely?", lvl:3, opts:["Candida albicans", "C. diphtheriae", "Streptococcus pyogenes", "Epstein-Barr virus"], a:1, r:"The adherent gray membrane is the clue. (Sec. V)", w:["White plaques wipe off", "", "Exudate does not form an adherent gray membrane", "It gives large nodes and fatigue"]},
    {q:"The same child has stridor and a swollen neck. What comes first?", lvl:4, opts:["Wait for the Elek test", "Give the DPT booster", "Remove the membrane", "Secure the airway"], a:3, r:"Then give antitoxin and antibiotics. (Sec. VIII)", w:["Delay can kill", "It does not treat", "It bleeds and may block the airway", ""]},
    {q:"A patient got antitoxin on day 7 and still developed myocarditis. Why?", lvl:4, opts:["Toxin was already in cells", "Antitoxin causes myocarditis", "The bacteria resisted antitoxin", "The dose works only in adults"], a:0, r:"Only free toxin can be neutralized. (Sec. VIII)", w:["", "It does not", "It acts on toxin", "It works at all ages"]},
    {q:"Three weeks after a sore throat, a boy cannot move his eyes well and chokes on water. What is the mechanism?", lvl:3, opts:["Bacterial growth in the brain", "Autoimmune attack on receptors", "Toxic demyelination", "Blocked acetylcholine release"], a:2, r:"The toxin injures cranial nerves. (Sec. V)", w:["The bacteria stay local", "This is myasthenia gravis", "", "This is botulism"]},
    {q:"A farm worker has a round, deep ulcer on the shin with a gray base. Heart and nerves are normal. What explains this?", lvl:3, opts:["The strain has spores", "He was given antitoxin", "Skin has no blood supply", "Slow toxin absorption"], a:3, r:"Skin disease is mostly local. (Sec. VI)", w:["It has none", "This is not stated", "It has", ""]},
    {q:"A laboratory grows C. diphtheriae from a well child. The Elek test is negative. What does this mean?", lvl:3, opts:["The child has severe disease", "The culture is wrong", "The strain makes no toxin", "The child needs antitoxin now"], a:2, r:"It will not cause systemic effects. (Sec. VII)", w:["There is no toxin", "Non-toxigenic strains exist", "", "There is nothing to neutralize"]},
    {q:"A nurse examined a patient yesterday without a mask. She feels well. What is the best plan?", lvl:4, opts:["Give prophylaxis now", "Wait for a sore throat", "Give antitoxin at once", "Do nothing if vaccinated"], a:0, r:"Incubation lasts 2–6 days. (Sec. IX)", w:["", "She may spread it by then", "She has no disease", "She may still carry it"]},
    {q:"A drug that blocks fragment B is tested. What will happen to cells that meet the toxin?", lvl:4, opts:["EF-2 will still be blocked", "They will survive", "They will burst at once", "They will make more toxin"], a:1, r:"Without binding there is no entry. (Sec. III)", w:["Fragment A cannot enter", "", "The toxin does not lyse cells", "Bacteria make it"]},
    {q:"A smear shows beaded Gram-positive rods. What stain best confirms the beads?", lvl:3, opts:["Ziehl-Neelsen", "India ink", "Giemsa for parasites", "Methylene blue"], a:3, r:"The granules are metachromatic. (Sec. II)", w:["It is for acid-fast rods", "It is for capsules", "It is not the lecture stain", ""]},
    {q:"An outbreak starts in a school where nobody was sick before. Which source fits best?", lvl:3, opts:["An immune carrier", "A sick dog", "Undercooked chicken", "Pond water"], a:0, r:"Carriers have no symptoms. (Sec. I)", w:["", "Humans are the only host", "It is not food-borne", "It is not water-borne"]},
    {q:"A man with suspected diphtheria once had anaphylaxis to horse serum. Why is this important?", lvl:4, opts:["Penicillin is made from horses", "The vaccine has horse cells", "Antitoxin is equine", "Horses carry the disease"], a:2, r:"He may react to the antitoxin. (Sec. VIII)", w:["It is from a mold", "It is a toxoid", "", "Humans are the host"]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why does diphtheria toxin stop cell growth?", lvl:2, opts:["DNA is cut into pieces", "EF-2 is inactivated", "The membrane is punctured", "cAMP rises greatly"], a:1, r:"Pattern: why item. Chain elongation needs EF-2. (Sec. III)", w:["This is not its action", "", "This is a pore-forming toxin", "This is cholera or anthrax toxin"]},
    {q:"Why is the lesion called a pseudomembrane?", lvl:2, opts:["It is made by viruses", "It covers only the skin", "It contains no cells", "It is not living tissue"], a:3, r:"Pattern: why item. It is exudate with dead epithelium. (Sec. IV)", w:["It is bacterial", "It covers mucosa", "It has dead cells", ""]},
    {q:"Why must antitoxin be given early?", lvl:2, opts:["It expires after one hour", "Bound toxin is out of reach", "The bacteria become resistant", "The membrane blocks it"], a:1, r:"Pattern: why item. It acts on free toxin only. (Sec. VIII)", w:["This is not the reason", "", "It does not act on them", "It is given by injection"]},
    {q:"Why are antibiotics still given?", lvl:2, opts:["They neutralize toxin", "They repair the heart", "They stop spread", "They dissolve the membrane"], a:2, r:"Pattern: why item. They also stop new toxin. (Sec. VIII)", w:["Antitoxin does this", "They do not", "", "They do not"]},
    {q:"All describe C. diphtheriae except", lvl:3, opts:["Spore-forming", "Gram-positive", "Nonmotile rod", "Unencapsulated"], a:0, r:"Pattern: negative stem. It is nonsporulating. (Sec. II)", w:["", "True", "True", "True"]},
    {q:"Which pair is mismatched?", lvl:3, opts:["Elek, granules", "Loeffler, granules", "Tinsdale, halos", "Tellurite, gray-black"], a:0, r:"Pattern: negative stem. Elek shows toxin. (Sec. VII)", w:["", "Correct pair", "Correct pair", "Correct pair"]},
    {q:"Which finding is NOT due to circulating toxin?", lvl:3, opts:["Myocarditis", "Palatal palsy", "Ocular paralysis", "Tonsillar membrane"], a:3, r:"Pattern: local or distant. The membrane is local. (Sec. V)", w:["It is a distant effect", "It is a distant effect", "It is a distant effect", ""]},
    {q:"Why treat relatives who feel well?", lvl:2, opts:["They all have bull neck", "They may be incubating", "They need less vaccine later", "They have fever already"], a:1, r:"Pattern: why item. Incubation is 2–6 days. (Sec. IX)", w:["They feel well", "", "They still need it", "They feel well"]},
    {q:"Which statement on cutaneous diphtheria is true?", lvl:3, opts:["It always damages the heart", "It occurs only in cold countries", "A toxigenic strain is not required", "It is diagnosed without culture"], a:2, r:"Pattern: true statement. Local infection needs no toxin. (Sec. VI)", w:["It is mostly local", "It is common in the tropics", "", "Culture is needed"]},
    {q:"Which toxin has the same molecular target?", lvl:3, opts:["Pseudomonas exotoxin A", "Tetanus toxin", "Cholera toxin", "Shiga toxin"], a:0, r:"Pattern: mechanism series. Both act on EF-2. (Sec. III)", w:["", "It cuts a release protein", "It raises cAMP", "It acts on the 60S ribosome"]},
    {q:"Which statement matches the lecture on antitoxin?", lvl:2, opts:["It replaces antibiotics", "It needs culture proof", "It is given by mouth", "It is the gold standard"], a:3, r:"Pattern: true statement. It is an equine serum product. (Sec. VIII)", w:["Both are given", "Clinical suspicion is enough", "It is injected", ""]}
  ]}
  ],
  match: [
    {id:"mB1-mt1", title:"Medium or test to finding", left:"Test", right:"Finding", pairs:[["Tinsdale", "Black colonies with halos", "Tellurite"], ["Loeffler", "Metachromatic granules", "Cell detail"], ["Elek", "Toxin precipitate in agar", "Antitoxin strip"], ["PCR", "Toxin gene", "DNA"]], extra:["Yellow color from mannitol"]},
    {id:"mB1-mt2", title:"Fragment or factor to role", left:"Factor", right:"Role", pairs:[["Fragment A", "Inactivates EF-2", "Enzyme"], ["Fragment B", "Binds the host cell", "Carrier"], ["EF-2", "Translocation", "Moves tRNA"], ["NAD", "Donates ADP-ribose", "Cofactor"]]},
    {id:"mB1-mt3", title:"Species to clue", left:"Species", right:"Clue", pairs:[["C. ulcerans", "Diphtheria-like illness", "Can be toxigenic"], ["C. pseudotuberculosis", "Granulomatous lymphadenitis", "Nodes"], ["C. jeikeium", "Opportunistic infection", "Weak host"], ["C. aquaticum", "Environment", "Water"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|mB1", value:{title:"B1 · Corynebacteria", tables:[
  {title:"Toxin fragments", head:["Fragment", "Job"], rows:[["**A**", "Inactivates EF-2"], ["**B**", "Binds and carries A into the cell"]]},
  {title:"Culture and tests", head:["Test", "Finding"], rows:[["**Tinsdale**", "Black with halos"], ["**Loeffler**", "Metachromatic granules"], ["**Tellurite**", "Gray-black"], ["**Elek**", "Toxin line in agar"]]},
  {title:"Respiratory or cutaneous", head:["Feature", "Respiratory", "Cutaneous"], rows:[["**Lesion**", "Pseudomembrane", "Punched-out ulcer"], ["**Effect**", "Systemic", "Mostly local"], ["Setting", "Not immunized", "Tropics, homeless"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
