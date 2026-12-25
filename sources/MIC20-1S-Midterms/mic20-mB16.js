// MIC20 1st Sem MB16 The Vibrios: Cholera and Parahaemolyticus
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "mB16", short: "B16 · The Vibrios: Cholera and Parahaemolyticus",
  meta: "Module B16 · Dr. Ma. Charissa Allanigue · August 14, 2026",
  look: "vivid",
  sections: [
  { id:"mB16-s1", title:"I. The Genus Vibrio", blocks:[
    {t:"note", label:"Source note", text:"Built from Module B16 of the trans, based on the discussion of Dr. Allanigue (August 14, 2026). The trans cites notes from the discussion by Dr. Bondoc. It uses Table No. 1 twice."},
    {t:"checks", label:"Diagram 1", title:"General characteristics", items:[{t:"**Gram-negative**, **curved or comma-shaped** rods"}, {t:"About **1.5–3 µm** long"}, {t:"**Motile**, single **polar flagellum**"}, {t:"**No spores**"}, {t:"**Oxidase positive** {MK}"}, {t:"**Facultative anaerobes**"}, {t:"**Grow in alkaline** media"}]},
    {t:"prose", text:"***Vibrio*** lives in **seawater, estuaries, brackish water, rivers** and **coasts**, and in **shellfish** and other seafood. **Brackish** water is a mix of fresh and salt water."},
    {t:"prose", text:"***V. cholerae*** spreads by the **fecal-oral** route in contaminated **water and food**, and through poor sanitation. **Other species** come from **contaminated seafood** or from wounds exposed to seawater {MK}."},
    {t:"table", title:"Vibrio species in human disease {OT}", head:["Species", "Source", "Disease"], rows:[["***V. cholerae***", "Water, food", "**Gastroenteritis**"], ["***V. parahaemolyticus***", "Shellfish, seawater", "Gastroenteritis, wound infection, bacteremia"], ["***V. vulnificus***", "Shellfish, seawater", "**Bacteremia, wound infection, cellulitis**"], ["***V. alginolyticus***", "Seawater", "Wound infection, **external otitis**"], ["***V. mimicus***", "**Fresh water**", "Gastroenteritis, wound infection, bacteremia"], ["***V. fluvialis***", "Seafood", "Gastroenteritis, wound infection, bacteremia"], ["***V. furnissii***", "Seawater", "Gastroenteritis"], ["***V. harveyi***", "Seawater", "Wound infection (**shark bite**)"], ["***V. metschnikovii***", "Unknown", "Bacteremia"], ["***V. cincinnatiensis***", "Unknown", "Bacteremia, **meningitis**"]], noFolders:true, widths:[32, 26, 42], pad:"snug", minW:520},
    {t:"case", label:"Question", prompt:"Which test quickly tells Vibrio from the Enterobacteriaceae?", answer:"Oxidase", rationale:"Vibrio is oxidase positive."},
    {t:"case", label:"Why?", prompt:"1. Why is alkaline peptone water used for Vibrio? 2. Why do cases rise in warm months?", answer:"1. Vibrio tolerates a high pH that slows most gut flora. 2. Vibrio multiplies in warm coastal water."}
  ]},
  { id:"mB16-s2", title:"II. Vibrio cholerae: Groups", blocks:[
    {t:"prose", text:"**Cholera** is an **acute intestinal infection** with profuse, painless, watery diarrhea that leads to **severe dehydration**."},
    {t:"prose", text:"Strains are grouped by the **O antigen**. **O1** causes most classic outbreaks. **O139** causes epidemic cholera in **Asia** {MK}."},
    {t:"table", title:"Subgroups of O1", head:["Division", "Members", "Point"], rows:[["**Biotypes** (2)", "**Classical, El Tor**", "**El Tor** is predominant. It caused the **7th pandemic** {MK}. Classical is linked to **earlier pandemics**"], ["**Serotypes** (3)", "**Ogawa, Inaba, Hikojima**", "Based on parts of the O antigen"]], noFolders:true, widths:[22, 32, 46], pad:"snug", minW:500},
    {t:"prose", text:"A **pandemic** is an epidemic that spreads over many countries."},
    {t:"case", label:"Question", prompt:"Which two serogroups cause epidemic cholera?", answer:"O1 and O139", rationale:"Other serogroups cause milder, scattered disease."},
    {t:"case", label:"Why?", prompt:"1. Why did El Tor spread so well? 2. Why does immunity to O1 not protect against O139?", answer:"1. It survives longer in the environment and causes more mild or silent infections, so carriers move unnoticed. 2. The O antigen, which is the target of antibody, is different."}
  ]},
  { id:"mB16-s3", title:"III. Pathogenesis of Cholera", blocks:[
    {t:"figrow", figs:[{slot:"mB16-f1", label:"Figure No. 1", caption:"Pathogenesis, steps 1 to 3", describes:"Ingestion, survival in the intestine and colonization."}, {slot:"mB16-f2", label:"Figure No. 2", caption:"Pathogenesis, steps 4 to 6", describes:"Toxin release, mechanism and excretion."}]},
    {t:"flow", label:"Diagram 1", title:"Steps", nodes:[{t:"Ingestion", sub:"Water or food, especially seafood. Many bacteria are needed because acid kills them"}, {t:"Survival", sub:"Motile vibrios reach the small intestine. Low gastric acid raises the risk"}, {t:"Colonization", sub:"Toxin-coregulated pilus"}, {t:"Cholera toxin", sub:"B binds GM1 and A enters"}, {t:"cAMP rises", sub:"Chloride leaves through CFTR. Sodium and water follow"}, {t:"Excretion", sub:"Rice-water stool contaminates the environment"}]},
    {t:"table", title:"The two main factors", head:["Factor", "Action"], rows:[["**Toxin-coregulated pilus (TCP)**", "**Colonization factor**. Attachment, **microcolonies**. Linked to **gaining the cholera toxin genes**"], ["**Cholera toxin**", "**AB5 enterotoxin**: **1 A** and **5 B** subunits"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"flow", label:"Diagram 1", title:"Cholera toxin", nodes:[{t:"Five B subunits bind the GM1 ganglioside"}, {t:"A enters the cell"}, {t:"A1 adds ADP-ribose to Gs alpha"}, {t:"Gs cannot switch off"}, {t:"Adenylate cyclase stays active"}, {t:"cAMP rises and CFTR opens"}, {t:"Chloride, sodium and water are lost"}]},
    {t:"prose", text:"The toxin acts on **GM1 ganglioside** receptors and **Gs alpha**. Persistent **adenylate cyclase** activity raises **cAMP** {MK}. The bacteria **do not invade**, so the stool has mucus and cell debris but no blood."},
    {t:"note", label:"AI explains", text:"The toxin genes sit on a bacteriophage named CTX phi. This virus uses the toxin-coregulated pilus as its receptor. That is why a strain must have the pilus before it can gain the toxin."},
    {t:"case", label:"Question", prompt:"A person on omeprazole gets cholera from a small amount of water. Why?", answer:"Less acid", rationale:"Gastric acid normally kills most of the swallowed bacteria."},
    {t:"case", label:"Why?", prompt:"1. Why does oral rehydration work even with the toxin present? 2. Why is the stool not bloody?", answer:"1. The toxin does not affect the sodium-glucose transporter, so glucose pulls sodium and water in. 2. The mucosa stays intact."}
  ]},
  { id:"mB16-s4", title:"IV. Clinical Manifestations of Cholera", blocks:[
    {t:"figure", slot:"mB16-f3", label:"Figure No. 3", caption:"Clinical manifestations of cholera", describes:"Sudden onset, dehydration, electrolyte loss, shock and the mechanism of fluid loss."},
    {t:"table", title:"Findings", head:["Part", "Details"], rows:[["**Sudden onset**", "**Profuse watery diarrhea**, vomiting. **Rice-water stool**: pale, watery, with mucus {MK}"], ["**Dehydration**", "Severe thirst, dry mouth, **sunken eyes**, dry skin, poor skin turgor, weakness, **muscle cramps**"], ["**Electrolyte loss**", "**Sodium, chloride, bicarbonate, potassium, water**. **Metabolic acidosis, hypokalemia**"], ["**Severe cases**", "Hypovolemic shock, acute kidney injury, altered mental status, coma, **death if untreated**"]], noFolders:true, widths:[26, 74], pad:"snug"},
    {t:"prose", text:"**Skin turgor** is how fast pinched skin flattens. **Hypovolemic shock** is shock from low blood volume."},
    {t:"case", label:"Question", prompt:"Why does cholera cause metabolic acidosis?", answer:"Bicarbonate is lost in stool", rationale:"Poor perfusion adds lactic acid."},
    {t:"case", label:"Why?", prompt:"1. Why are there muscle cramps? 2. Why does the kidney fail?", answer:"1. Potassium and other electrolytes are lost. 2. Low blood volume cuts the renal blood flow."}
  ]},
  { id:"mB16-s5", title:"V. Diagnosis, Treatment and Prevention of Cholera", blocks:[
    {t:"table", title:"Laboratory diagnosis", head:["Test", "Result"], rows:[["**Stool microscopy**", "Curved Gram-negative rods"], ["**Alkaline peptone water**", "**Enrichment**"], ["**TCBS agar**", "**Yellow colonies**: ferments **sucrose** {MK}"], ["**Serogrouping**", "O1 (Classical, El Tor), O139"], ["**Others**", "Biochemistry, serology, **PCR**"]], noFolders:true, widths:[38, 62], pad:"snug"},
    {t:"prose", text:"**TCBS** is thiosulfate-citrate-bile salts-sucrose agar. An **enrichment** broth lets a few target bacteria outgrow the others."},
    {t:"figrow", figs:[{slot:"mB16-f4a", label:"Figure No. 4 (first panel)", caption:"Gram stain", describes:"Curved pink rods."}, {slot:"mB16-f4b", label:"Figure No. 4 (second panel)", caption:"Culture", describes:"A: enrichment broth. B: plain TCBS. C: yellow colonies. D: green colonies."}, {slot:"mB16-f4c", label:"Figure No. 4 (third panel)", caption:"Biochemical strip", describes:"Color changes in small cups identify the species."}]},
    {t:"table", title:"Treatment", head:["Part", "What"], rows:[["**Fluids**, first and rapid", "Oral rehydration solution for mild or moderate. **Intravenous fluid** for severe, such as **lactated Ringer's** {MK}"], ["**Antibiotics**", "**Adjunct only**: **doxycycline, azithromycin**"], ["**Zinc**", "For **children**"], ["**Complications**", "Treat them"]], noFolders:true, widths:[28, 72], pad:"snug"},
    {t:"checks", label:"Diagram 1", title:"Prevention", items:[{t:"**Safe drinking water**"}, {t:"**Sanitation and hygiene**"}, {t:"**Cook food well**, avoid raw seafood"}, {t:"**Oral cholera vaccine** in high-risk areas"}, {t:"**Early detection** and prompt treatment"}]},
    {t:"case", label:"Question", prompt:"A man with cholera is in shock. What is given first?", answer:"Intravenous fluid", rationale:"An antibiotic does not replace the lost volume."},
    {t:"case", label:"Why?", prompt:"1. Why use lactated Ringer's and not plain dextrose water? 2. Why give an antibiotic at all?", answer:"1. It has sodium, potassium and a base, which the patient lost. 2. It shortens the diarrhea and the shedding of bacteria."}
  ]},
  { id:"mB16-s6", title:"VI. Vibrio parahaemolyticus", blocks:[
    {t:"prose", text:"It lives in **marine and estuarine** water. Infection follows **raw or undercooked seafood**, mostly **shellfish** (oysters, clams, mussels). It was first isolated in **Japan in 1950** from **semi-fried sardines** {OT}. It is common in **Japan, Singapore** and other places where seafood is eaten raw."},
    {t:"prose", text:"**Incubation: 4 hours to 4 days**, usually **12–24 hours**."},
    {t:"figure", slot:"mB16-f5", label:"Figure No. 5", caption:"Pathogenesis of V. parahaemolyticus", describes:"From contaminated seafood to watery diarrhea, with the action of the hemolysins on the epithelium."},
    {t:"table", title:"Virulence factors", head:["Factor", "Effect"], rows:[["**Thermostable direct hemolysin (TDH)** and **TDH-related hemolysin (TRH)**", "**Enterotoxicity, cytotoxicity, fluid secretion**, inflammation"], ["**Others**", "Type III secretion system, urease, adhesins"]], noFolders:true, widths:[52, 48], pad:"snug"},
    {t:"table", title:"Clinical picture", head:["Form", "Findings"], rows:[["**Gastroenteritis**", "**Watery diarrhea, cramps**, nausea, vomiting, fever, headache, malaise. **Self-limited, 2–5 days**"], ["**Outside the gut**", "**Wound infection** after handling seafood or contact with the sea"], ["**Severe disease**", "Young children, elderly, immunocompromised, **chronic liver disease**"]], noFolders:true, widths:[28, 72], pad:"snug"},
    {t:"note", label:"Source note", text:"The Batch 2028 notes say the diarrhea is explosive and bloody but short. Most cases are watery. Blood appears in a minority."},
    {t:"table", title:"Laboratory diagnosis", head:["Test", "Result"], rows:[["**Specimen**", "Stool"], ["**TCBS agar**", "**Green colonies**: does **not** ferment sucrose {MK}"], ["**Blood agar with 1–3% NaCl**", "Grows. It is **halophilic**, or salt-loving"], ["**Gram stain, oxidase**", "Curved Gram-negative rods, **positive**"], ["**Kanagawa phenomenon**", "**Hemolysis of human red cells** on **Wagatsuma agar** {MK}"], ["**PCR**", "Finds **TDH and TRH** genes"]], noFolders:true, widths:[40, 60], pad:"snug"},
    {t:"prose", text:"**Treatment**: supportive, with **oral rehydration**. Antibiotics are usually not needed. For severe cases or high-risk patients: **doxycycline, ciprofloxacin** or **azithromycin**. **Control**: **refrigerate** seafood that is eaten raw, and **cook** when possible."},
    {t:"case", label:"Question", prompt:"Ten people have watery diarrhea 18 hours after raw oysters. Green colonies grow on TCBS agar. Agent?", answer:"V. parahaemolyticus", rationale:"V. cholerae gives yellow colonies."},
    {t:"case", label:"Why?", prompt:"1. Why must salt be added to the medium? 2. Why does the Kanagawa test matter?", answer:"1. The organism is halophilic and bursts or fails to grow without salt. 2. It detects the thermostable direct hemolysin, which marks strains that cause disease."}
  ]},
  { id:"mB16-s7", title:"VII. Vibrio vulnificus", blocks:[
    {t:"prose", text:"It comes from raw or undercooked oysters or from **seawater on an open wound**."},
    {t:"checks", label:"Diagram 1", title:"Risk factors for severe disease", items:[{t:"**Chronic liver disease, cirrhosis** {MK}"}, {t:"**Hemochromatosis**", sub:"Iron overload"}, {t:"**Diabetes mellitus**"}, {t:"**Alcoholism**"}, {t:"**Immunocompromised** states"}]},
    {t:"figrow", figs:[{slot:"mB16-f6", label:"Figure No. 6", caption:"Pathogenesis of V. vulnificus", describes:"Entry, growth in an iron-rich environment, toxins and invasive disease."}, {slot:"mB16-f7", label:"Figure No. 7", caption:"Clinical manifestations of V. vulnificus", describes:"Gastrointestinal infection against wound infection and septicemia."}]},
    {t:"flow", label:"Diagram 1", title:"Why liver disease is dangerous", nodes:[{t:"Liver disease"}, {t:"More available iron and weaker defense"}, {t:"V. vulnificus takes up iron with siderophores"}, {t:"Fast growth"}, {t:"Bacteremia, shock and organ failure"}]},
    {t:"prose", text:"The key is **available iron**. A **siderophore** is a molecule that captures iron."},
    {t:"table", title:"Toxins", head:["Toxin", "Action"], rows:[["**Vulnolysin (VvhA)**", "**Pore-forming hemolysin**"], ["**MARTX** toxin", "Multifunctional autoprocessing RTX toxin. Disrupts cell processes. Helps **survival and tissue invasion**"], ["**Lipopolysaccharide**", "Endotoxin effect"]], noFolders:true, widths:[34, 66], pad:"snug"},
    {t:"table", title:"Clinical forms", head:["Form", "Findings"], rows:[["**Gastrointestinal**", "Fever, abdominal pain, diarrhea, nausea, vomiting. Self-limited, 1–3 days"], ["**Wound infection and septicemia**", "**Severe cellulitis, hemorrhagic bullae, necrosis**. Fast course, **septic shock, death** {MK}"]], noFolders:true, widths:[34, 66], pad:"snug"},
    {t:"prose", text:"A **bulla** is a large blister. **Treat at once**: **doxycycline + ceftazidime**, or **doxycycline + a fluoroquinolone**. The alternative is a third-generation cephalosporin + tetracycline. Add intravenous fluid, wound debridement and care for shock."},
    {t:"case", label:"Question", prompt:"A man with cirrhosis has hemorrhagic bullae on the leg and shock one day after raw oysters. Agent?", answer:"Vibrio vulnificus", rationale:"Iron overload feeds it."},
    {t:"case", label:"Why?", prompt:"1. Why start antibiotics before the culture result? 2. Why are two drugs used?", answer:"1. The patient can die within one to two days. 2. They act on different targets, and the infection is often fatal."}
  ]},
  { id:"mB16-s8", title:"VIII. Vibrio alginolyticus and Summary", blocks:[
    {t:"prose", text:"***V. alginolyticus*** follows exposure of wounds to seawater. It causes **otitis externa** and **wound** and **soft tissue** infection."},
    {t:"figure", slot:"mB16-f8", label:"Figure No. 8", caption:"Pathogenesis of V. alginolyticus", describes:"Exposure, adherence, virulence factors, tissue damage and infection of the ear or skin."},
    {t:"table", title:"Virulence factors", head:["Factor", "Action"], rows:[["**AlgA**, alginolytic enzyme", "Breaks **alginate** of marine organisms, helps invasion"], ["**Siderophores**", "Take **iron** from the host"], ["**Proteases and lipases**", "Tissue damage and spread"]], noFolders:true, widths:[40, 60], pad:"snug"},
    {t:"prose", text:"**Treatment**: ceftazidime or cefepime, ciprofloxacin or levofloxacin, doxycycline or an **aminoglycoside**. **Clean and irrigate** the wound. Use topical or systemic drugs by severity."},
    {t:"table", title:"The four species", head:["Species", "Source", "TCBS", "Disease"], rows:[["***V. cholerae***", "Contaminated food or water", "**Yellow**", "**Cholera**"], ["***V. parahaemolyticus***", "Raw or undercooked seafood", "**Green**", "**Gastroenteritis**"], ["***V. vulnificus***", "Raw oysters, seawater", "**Green**", "Gastroenteritis, **wound infection, sepsis**"], ["***V. alginolyticus***", "Seawater", "**Yellow** (the trans says green)", "**Otitis externa**, soft tissue infection"]], noFolders:true, widths:[25, 26, 19, 30], pad:"snug", minW:600},
    {t:"note", label:"Corrected · Jawetz", text:"The trans lists V. alginolyticus as green on TCBS agar. It ferments sucrose, so its colonies are yellow, like V. cholerae. V. alginolyticus grows in high salt, but V. cholerae grows without added salt."},
    {t:"case", label:"Question", prompt:"A swimmer has ear pain. Yellow colonies grow on TCBS agar and in 8% salt. Agent?", answer:"V. alginolyticus", rationale:"V. cholerae does not need or tolerate that much salt."},
    {t:"case", label:"Why?", prompt:"1. Why does TCBS turn yellow? 2. Why does the ear become infected?", answer:"1. Sucrose fermentation makes acid, which changes the dye. 2. Seawater stays in the canal and softens the skin."}
  ]},
  { id:"mB16-s9", title:"IX. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["***Vibrio***: curved Gram-negative rod, **oxidase positive**, single polar flagellum.", "*V. cholerae*: O1 and O139. **El Tor** caused the 7th pandemic. **Yellow** on TCBS.", "**Cholera toxin**: B binds **GM1**, A keeps **Gs** on, **cAMP** rises. Rice-water stool.", "**Fluids first**. Antibiotics are an adjunct.", "***V. parahaemolyticus***: **green**, salt-loving, **Kanagawa** test, seafood.", "***V. vulnificus***: **liver disease and iron**, **hemorrhagic bullae**, doxycycline + ceftazidime.", "***V. alginolyticus***: **ear and wound** after seawater."]}
  ]}
  ],
  summary: [
    "## I. The Genus Vibrio",
    "Curved Gram-negative rod, oxidase positive",
    "Seawater, shellfish, contaminated water",
    "## II. Vibrio cholerae: Groups",
    "O1 and O139 cause epidemics",
    "El Tor: 7th pandemic",
    "## III. Pathogenesis of Cholera",
    "TCP: colonization",
    "Toxin: GM1, Gs, cAMP, CFTR",
    "## IV. Clinical Manifestations of Cholera",
    "Rice-water stool, sunken eyes, cramps",
    "Metabolic acidosis, hypokalemia, shock",
    "## V. Diagnosis, Treatment and Prevention of Cholera",
    "TCBS: yellow",
    "Fluids first, doxycycline or azithromycin as adjunct",
    "## VI. Vibrio parahaemolyticus",
    "TCBS: green, needs salt",
    "TDH and TRH, Kanagawa phenomenon",
    "## VII. Vibrio vulnificus",
    "Cirrhosis, iron overload",
    "Hemorrhagic bullae, septic shock",
    "Doxycycline + ceftazidime",
    "## VIII. Vibrio alginolyticus and Summary",
    "Otitis externa and wound infection"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"What shape is Vibrio?", lvl:1, opts:["Curved rod", "Coccus in chains", "Branching filament", "Boxcar rod"], a:0, r:"It is also called comma-shaped. (Sec. I)", w:["", "This is Streptococcus", "This is Actinomyces", "This is Bacillus or Clostridium"]},
    {q:"Which test is positive in Vibrio but negative in E. coli?", lvl:1, opts:["Catalase", "Oxidase", "Nitrate reduction", "Glucose fermentation"], a:1, r:"It is the first bench test. (Sec. I)", w:["Both are positive", "", "Both are positive", "Both are positive"]},
    {q:"How many flagella does Vibrio usually have?", lvl:1, opts:["Many around the cell", "None", "Tufts at both ends", "One polar"], a:3, r:"It gives darting motility. (Sec. I)", w:["This is peritrichous", "It is motile", "This is Spirillum", ""]},
    {q:"Which species is linked with fresh water?", lvl:2, opts:["V. harveyi", "V. alginolyticus", "V. mimicus", "V. furnissii"], a:2, r:"It causes gastroenteritis. (Sec. I)", w:["It is from seawater", "It is from seawater", "", "It is from seawater"]},
    {q:"Which serogroups cause epidemic cholera?", lvl:1, opts:["O157 and O104", "O2 and O3", "A and B", "O1 and O139"], a:3, r:"They are based on the O antigen. (Sec. II)", w:["These are E. coli", "These are not epidemic", "These are not Vibrio groups", ""]},
    {q:"Which biotype caused the 7th pandemic?", lvl:1, opts:["Classical", "Ogawa", "El Tor", "Inaba"], a:2, r:"It is now predominant. (Sec. II)", w:["It is linked to earlier pandemics", "It is a serotype", "", "It is a serotype"]},
    {q:"Which is a serotype of O1?", lvl:2, opts:["El Tor", "Hikojima", "Classical", "Kanagawa"], a:1, r:"Ogawa and Inaba are the others. (Sec. II)", w:["It is a biotype", "", "It is a biotype", "It is a hemolysis test"]},
    {q:"Where do the B subunits of cholera toxin bind?", lvl:1, opts:["GM1 ganglioside", "Desmoglein-1", "Gb3", "ACE2"], a:0, r:"There are five B subunits. (Sec. III)", w:["", "This is exfoliative toxin", "This is Shiga toxin", "This is SARS-CoV-2"]},
    {q:"Which protein is locked on by cholera toxin?", lvl:1, opts:["Gi", "Ras", "Elongation factor 2", "Gs"], a:3, r:"It keeps adenylate cyclase active. (Sec. III)", w:["This is pertussis toxin", "This is not the target", "This is diphtheria toxin", ""]},
    {q:"Which channel lets chloride out?", lvl:2, opts:["CFTR", "Aquaporin", "Sodium-glucose transporter", "Potassium channel"], a:0, r:"cAMP opens it. (Sec. III)", w:["", "It carries water", "It absorbs sodium", "It carries potassium"]},
    {q:"What is the role of the toxin-coregulated pilus?", lvl:2, opts:["Hemolysis", "Spore formation", "Colonization", "Urea splitting"], a:2, r:"It forms microcolonies. (Sec. III)", w:["This is a hemolysin", "Vibrio has no spores", "", "This is urease"]},
    {q:"What is typical of cholera stool?", lvl:1, opts:["Red currant jelly look", "Rice-water look", "Black and tarry", "Greasy and floating"], a:1, r:"It has mucus but no blood. (Sec. IV)", w:["This is intussusception", "", "This is upper bleeding", "This is fat malabsorption"]},
    {q:"Which acid-base problem occurs in cholera?", lvl:1, opts:["Metabolic alkalosis", "Respiratory acidosis", "No change", "Metabolic acidosis"], a:3, r:"Bicarbonate is lost in stool. (Sec. IV)", w:["This is from vomiting alone", "This is from low ventilation", "Bicarbonate is lost", ""]},
    {q:"What is the cause of death in untreated cholera?", lvl:2, opts:["Meningitis", "Bowel perforation", "Hypovolemic shock", "Paralysis"], a:2, r:"Fluid loss is massive. (Sec. IV)", w:["It does not invade", "This is typhoid fever", "", "This is botulism"]},
    {q:"What color is V. cholerae on TCBS agar?", lvl:1, opts:["Yellow", "Green", "Black", "Red"], a:0, r:"It ferments sucrose. (Sec. V)", w:["", "This is V. parahaemolyticus", "This is H₂S on other media", "This is a lactose fermenter on MacConkey"]},
    {q:"What is the main treatment of cholera?", lvl:1, opts:["Antibiotic alone", "Fluid replacement", "Antidiarrheal drug", "Antitoxin injection"], a:1, r:"Give it fast. (Sec. V)", w:["It is an adjunct", "", "It is not the treatment", "It is not used"]},
    {q:"What is given to children with cholera besides fluids?", lvl:2, opts:["Zinc", "Vitamin K", "Aspirin", "Iron"], a:0, r:"It shortens diarrhea. (Sec. V)", w:["", "It is for bleeding", "It is unsafe in children", "It is not for acute diarrhea"]},
    {q:"Which broth enriches Vibrio?", lvl:1, opts:["Selenite broth", "Alkaline peptone water", "Thioglycollate broth", "Brain-heart infusion"], a:1, r:"Vibrio tolerates high pH. (Sec. V)", w:["It is for Salmonella", "", "It is for anaerobes", "It is a general broth"]},
    {q:"Which food carries V. parahaemolyticus?", lvl:1, opts:["Fried rice", "Raw eggs", "Honey", "Raw shellfish"], a:3, r:"It lives in the sea. (Sec. VI)", w:["This is B. cereus", "This is Salmonella", "This is C. botulinum", ""]},
    {q:"What does halophilic mean?", lvl:1, opts:["Heat-loving", "Acid-loving", "Salt-loving", "Cold-loving"], a:2, r:"It needs sodium chloride. (Sec. VI)", w:["This is thermophilic", "This is acidophilic", "", "This is psychrophilic"]},
    {q:"What does the Kanagawa phenomenon show?", lvl:2, opts:["Swarming on blood agar", "Capsular swelling", "Clumping with latex", "Hemolysis of human red cells"], a:3, r:"It uses Wagatsuma agar. (Sec. VI)", w:["This is Proteus", "This is Quellung", "This is agglutination", ""]},
    {q:"What is the usual incubation of V. parahaemolyticus?", lvl:2, opts:["12–24 hours", "1–2 hours", "7–10 days", "3–4 weeks"], a:0, r:"The full range is 4 hours to 4 days. (Sec. VI)", w:["", "This is a preformed toxin", "This is too long", "This is too long"]},
    {q:"Which genes does PCR look for?", lvl:2, opts:["mecA and vanA", "cagA and vacA", "TDH and TRH", "stx1 and stx2"], a:2, r:"They code for hemolysins. (Sec. VI)", w:["These are resistance genes", "These are H. pylori genes", "", "These are Shiga toxin genes"]},
    {q:"Which condition raises the risk of severe V. vulnificus?", lvl:1, opts:["Myopia", "Cirrhosis", "Asthma alone", "Acne"], a:1, r:"More iron is available. (Sec. VII)", w:["It is not a risk", "", "It is not listed", "It is not a risk"]},
    {q:"What skin lesion suggests V. vulnificus?", lvl:1, opts:["Honey-colored crust", "Hemorrhagic bulla", "Rose spot", "Black eschar without pain"], a:1, r:"It progresses fast. (Sec. VII)", w:["This is impetigo", "", "This is typhoid fever", "This is anthrax"]},
    {q:"What kind of toxin is vulnolysin?", lvl:2, opts:["ADP-ribosylating", "Superantigen", "Pore-forming", "Neurotoxin"], a:2, r:"It is a hemolysin. (Sec. VII)", w:["This is cholera toxin", "This is TSST-1", "", "This is botulinum toxin"]},
    {q:"Which species causes ear infection in swimmers?", lvl:1, opts:["V. cholerae", "V. fluvialis", "V. mimicus", "V. alginolyticus"], a:3, r:"The disease is otitis externa. (Sec. VIII)", w:["It is enteric", "It is from seafood", "It is from fresh water", ""]},
    {q:"What does AlgA break down?", lvl:2, opts:["Alginate", "Urea", "Collagen only", "Lactose"], a:0, r:"It is an enzyme of V. alginolyticus. (Sec. VIII)", w:["", "This is urease", "This is collagenase", "This is beta-galactosidase"]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A man from a flooded town has 15 liquid stools in a day and no fever. He is drowsy, with no radial pulse. What is the first step?", lvl:3, opts:["Oral doxycycline", "IV lactated Ringer's", "Loperamide", "Stool culture before any fluid"], a:1, r:"This is severe dehydration. (Sec. V)", w:["It is an adjunct", "", "It does not replace fluid", "Do not delay fluids"]},
    {q:"Guests at a wedding ate oyster salad. Eighteen hours later, many have cramps and watery stool. The colonies are green on TCBS agar. Agent?", lvl:3, opts:["V. cholerae", "S. aureus", "C. perfringens", "V. parahaemolyticus"], a:3, r:"The salt-loving agent lives in shellfish. (Sec. VI)", w:["It is yellow", "It starts within hours", "It does not grow on TCBS", ""]},
    {q:"A fisherman with cirrhosis cuts his hand on a crab. By night he has purple blisters and low blood pressure. Which therapy fits?", lvl:4, opts:["Penicillin alone", "Oral fluids only", "Doxycycline + ceftazidime", "Topical mupirocin"], a:2, r:"Add debridement and fluids. (Sec. VII)", w:["It does not cover Vibrio well", "It is invasive disease", "", "It is invasive disease"]},
    {q:"A drug that blocks CFTR is given to a patient with cholera. What is expected?", lvl:4, opts:["Less stool volume", "More vomiting of blood", "Death of the bacteria", "Less binding to GM1"], a:0, r:"Chloride can no longer leave. (Sec. III)", w:["", "This is not expected", "It acts on the host", "It acts later"]},
    {q:"A surfer has a painful ear canal with discharge. The isolate is curved, oxidase positive and grows in high salt. Agent?", lvl:3, opts:["V. alginolyticus", "P. aeruginosa", "S. aureus", "V. cholerae"], a:0, r:"It follows seawater exposure. (Sec. VIII)", w:["", "It is straight and green", "It is a coccus", "It does not grow in high salt"]},
    {q:"An outbreak strain in Bangladesh has typical cholera but does not react with O1 antiserum. Which serogroup is likely?", lvl:3, opts:["O157", "O139", "El Tor", "Inaba"], a:1, r:"It appeared in Asia. (Sec. II)", w:["This is E. coli", "", "This is a biotype of O1", "This is a serotype of O1"]},
    {q:"A woman with cholera has weak legs and flat T waves on the ECG. Which electrolyte is low?", lvl:3, opts:["Calcium", "Chloride only", "Magnesium only", "Potassium"], a:3, r:"Potassium is lost in the stool. (Sec. IV)", w:["It prolongs the QT interval", "It does not flatten T waves", "This is not the main loss", ""]},
    {q:"Two strains of V. parahaemolyticus are tested. Only strain A lyses human red cells on Wagatsuma agar. What does this mean?", lvl:4, opts:["B makes cholera toxin", "A ferments sucrose", "A makes TDH", "B is a different genus"], a:2, r:"This is the Kanagawa phenomenon. (Sec. VI)", w:["This is V. cholerae", "This is not tested", "", "It is not"]},
    {q:"A man with hemochromatosis asks which food to avoid. What do you say?", lvl:3, opts:["Boiled rice", "Bananas", "Raw oysters", "Pasteurized milk"], a:2, r:"Iron overload favors V. vulnificus. (Sec. VII)", w:["It is safe", "They are safe", "", "It is safe"]},
    {q:"A volunteer needs far fewer V. cholerae cells to become ill after taking sodium bicarbonate. Why?", lvl:3, opts:["Acid is neutralized", "Bicarbonate feeds the toxin", "GM1 increases", "The pilus grows longer"], a:0, r:"Gastric acid is a barrier. (Sec. III)", w:["", "It does not", "It does not", "It does not"]},
    {q:"A town reports 30 cases of cholera. Which measure best stops the spread now?", lvl:4, opts:["Antibiotics for everyone", "Safe water and sanitation", "Travel ban only", "Closing all windows"], a:1, r:"The route is fecal-oral. (Sec. V)", w:["This drives resistance", "", "It does not clean the water", "It is not airborne"]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why is the diarrhea of cholera painless and without blood?", lvl:2, opts:["The bowel is paralyzed", "The patient is too weak", "The colon is the target", "No invasion"], a:3, r:"Pattern: why item. The mucosa is intact. (Sec. III)", w:["It is not", "This is not the reason", "It is the small intestine", ""]},
    {q:"Why are antibiotics only an adjunct?", lvl:2, opts:["Fluid loss kills", "They never work", "They are toxic", "They feed the bacteria"], a:0, r:"Pattern: why item. Volume comes first. (Sec. V)", w:["", "They shorten illness", "They are usually safe", "They do not"]},
    {q:"Why is liver disease a risk?", lvl:2, opts:["Less stomach acid", "More free iron", "Fewer red cells", "More bile salts"], a:1, r:"Pattern: why item. Host defense is also weak. (Sec. VII)", w:["This is not the main reason", "", "This is not the main reason", "This is not the main reason"]},
    {q:"Why does Vibrio grow on TCBS agar while most gut flora do not?", lvl:2, opts:["It likes acid", "It forms spores", "It tolerates pH 8.6", "It lacks a cell wall"], a:2, r:"Pattern: why item. The medium is alkaline. (Sec. I)", w:["It is killed by acid", "It does not", "", "It has one"]},
    {q:"All are green on TCBS agar except", lvl:3, opts:["V. vulnificus", "V. parahaemolyticus", "V. mimicus", "V. cholerae"], a:3, r:"Pattern: negative stem. V. cholerae ferments sucrose. (Sec. VIII)", w:["It is green", "It is green", "It is green", ""]},
    {q:"Which pair is mismatched?", lvl:3, opts:["V. harveyi, infant formula", "V. vulnificus, oysters", "V. cholerae, water", "V. alginolyticus, ear"], a:0, r:"Pattern: negative stem. V. harveyi follows a shark bite. (Sec. VIII)", w:["", "Correct pair", "Correct pair", "Correct pair"]},
    {q:"Which order is correct for cholera toxin?", lvl:3, opts:["Gs, GM1, chloride, cAMP", "cAMP, GM1, Gs, chloride", "GM1, Gs, cAMP, chloride", "Chloride, cAMP, Gs, GM1"], a:2, r:"Pattern: sequence. Water follows chloride. (Sec. III)", w:["Binding comes first", "cAMP comes third", "", "It is reversed"]},
    {q:"Which grouping is correct?", lvl:3, opts:["Biotypes: Ogawa, Inaba", "Serotypes: O1, O139", "Serogroups: Hikojima, El Tor", "Biotypes: Classical, El Tor"], a:3, r:"Pattern: classification series. Serotypes are three. (Sec. II)", w:["These are serotypes", "These are serogroups", "These are not serogroups", ""]},
    {q:"Why refrigerate seafood that is eaten raw?", lvl:2, opts:["To kill all Vibrio", "To slow growth", "To remove the salt", "To break down TDH"], a:1, r:"Pattern: why item. Cooking is better. (Sec. VI)", w:["Cold does not kill all", "", "It does not", "It is heat stable"]},
    {q:"Which is NOT expected in cholera?", lvl:3, opts:["Sunken eyes and dry mouth", "Poor skin turgor", "Muscle cramps", "High fever, bloody stool"], a:3, r:"Pattern: negative stem. This suggests dysentery. (Sec. IV)", w:["It is expected", "It is expected", "It is expected", ""]},
    {q:"Which statement on V. vulnificus is true?", lvl:3, opts:["It causes only mild ear infection", "It can kill quickly", "It is spread by mosquitoes", "It is treated with fluids alone"], a:1, r:"Pattern: true statement. Treat before culture results. (Sec. VII)", w:["This is V. alginolyticus", "", "It is not", "It needs antibiotics"]}
  ]}
  ],
  match: [
    {id:"mB16-mt1", title:"Species to clue", left:"Species", right:"Clue", pairs:[["V. cholerae", "Rice-water stool", "Yellow"], ["V. parahaemolyticus", "Kanagawa phenomenon", "Green"], ["V. vulnificus", "Hemorrhagic bullae", "Cirrhosis"], ["V. alginolyticus", "Otitis externa", "Swimmer"], ["V. harveyi", "Shark bite wound", "Seawater"]]},
    {id:"mB16-mt2", title:"Toxin or factor to action", left:"Factor", right:"Action", pairs:[["Cholera toxin", "Keeps Gs active", "cAMP"], ["TCP", "Colonization", "Pilus"], ["TDH", "Lyses human red cells", "Heat stable"], ["Vulnolysin", "Forms pores", "Hemolysin"], ["Siderophore", "Captures iron", "Growth"]]},
    {id:"mB16-mt3", title:"Patient to fluid", left:"Patient", right:"Fluid plan", pairs:[["Mild dehydration", "Oral rehydration solution", "Drinks well"], ["Severe dehydration", "Intravenous lactated Ringer's", "Shock"], ["Child with diarrhea", "Oral fluids with zinc", "Supplement"]], extra:["Free water by enema"]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|mB16", value:{title:"B16 · The Vibrios: Cholera and Parahaemolyticus", tables:[
  {title:"Four species", head:["Species", "TCBS", "Disease"], rows:[["**V. cholerae**", "Yellow", "Cholera"], ["**V. parahaemolyticus**", "Green", "Gastroenteritis"], ["**V. vulnificus**", "Green", "Sepsis, bullae"], ["**V. alginolyticus**", "Yellow", "Otitis externa"]]},
  {title:"Virulence factors", head:["Factor", "Species"], rows:[["**Cholera toxin**", "V. cholerae"], ["**TCP**", "V. cholerae"], ["**TDH and TRH**", "V. parahaemolyticus"], ["Vulnolysin, MARTX", "V. vulnificus"], ["**AlgA**", "V. alginolyticus"]]},
  {title:"Treatment", head:["Disease", "First step"], rows:[["**Cholera**", "Fluids"], ["**V. parahaemolyticus**", "Oral rehydration"], ["**V. vulnificus**", "Doxycycline + ceftazidime"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
