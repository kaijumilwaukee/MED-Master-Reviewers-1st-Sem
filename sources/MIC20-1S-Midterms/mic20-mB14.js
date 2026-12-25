// MIC20 1st Sem MB14 Bordetella pertussis
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "mB14", short: "B14 · Bordetella pertussis",
  meta: "Module B14 · Dr. Kimmy R. Valentin · July 31, 2026",
  look: "vivid",
  sections: [
  { id:"mB14-s1", title:"I. The Genus Bordetella", blocks:[
    {t:"note", label:"Source note", text:"Built from Module B14 of the trans, based on the discussion of Dr. Valentin (July 31, 2026). Reference cited: Jawetz, Melnick and Adelberg's Medical Microbiology, 29th edition. The figures of the pathogenesis, clinical stages, DOH schedule and species comparison were typed out."},
    {t:"prose", text:"***Bordetella*** are **small Gram-negative coccobacilli** that infect the **respiratory tract** of humans and animals. The family is **Alcaligenaceae**. A **coccobacillus** is a very short rod."},
    {t:"table", title:"Species and disease", head:["Species", "Disease"], rows:[["***B. pertussis***", "**Pertussis**, whooping cough"], ["***B. parapertussis***", "**Mild** pertussis-like illness"], ["***B. bronchiseptica***", "**Animal** respiratory disease. **Opportunistic** in immunocompromised humans"], ["***B. holmesii***", "**Bacteremia**, pertussis-like illness"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"table", title:"Comparison of three species", head:["Feature", "B. pertussis", "B. parapertussis", "B. bronchiseptica"], rows:[["Infects humans", "**Yes**", "Yes", "Rare"], ["**Pertussis toxin**", "**Yes**", "**No**", "**No**"], ["Severity", "**Severe**", "Mild", "Opportunistic"], ["Vaccine protection", "**Good**", "Partial", "None"]], noFolders:true, widths:[28, 24, 24, 24], pad:"snug", minW:520, fromFig:"Figure No. 7"},
    {t:"prose", text:"Pertussis is still one of the **leading vaccine-preventable diseases** in the world."},
    {t:"case", label:"Question", prompt:"Which single product separates B. pertussis from the other two species?", answer:"Pertussis toxin", rationale:"Only B. pertussis makes it."},
    {t:"case", label:"Why?", prompt:"1. Why is B. parapertussis illness milder? 2. Why can the vaccine not protect well against the other species?", answer:"1. It has adhesins and other toxins but does not make pertussis toxin. 2. The vaccine antigens come from B. pertussis, and the match is only partial."}
  ]},
  { id:"mB14-s2", title:"II. Characteristics and Growth", blocks:[
    {t:"entity", kind:"Agent", name:"Bordetella pertussis", subtitle:"Small Gram-negative coccobacillus", rows:[["Oxygen", "**Strict aerobe**"], ["Structure", "**Nonmotile, no spores, thin capsule**"], ["Growth", "**Fastidious**. Needs enriched media"], ["Media", "**Bordet-Gengou agar, Regan-Lowe charcoal agar** {MK}"], ["Incubation", "35–37°C, high humidity, 3–7 days"], ["Host", "**Humans**"]]},
    {t:"table", title:"Biochemical tests", head:["Test", "Result"], rows:[["Oxidase", "**Positive**"], ["Catalase", "**Positive**"], ["Urease", "**Negative**"], ["Motility", "**Negative**"]], noFolders:true, widths:[50, 50], pad:"snug"},
    {t:"figure", slot:"mB14-f4", label:"Figure No. 4", caption:"Growth media for B. pertussis", describes:"A: black Regan-Lowe and red Bordet-Gengou agar. B: small shiny colonies on each."},
    {t:"case", label:"Question", prompt:"Why is charcoal added to Regan-Lowe agar?", answer:"It absorbs toxic substances", rationale:"Fatty acids in the medium would inhibit the organism."},
    {t:"case", label:"Why?", prompt:"1. Why is routine blood agar not enough? 2. Why must the plate be kept for a week?", answer:"1. The organism is fastidious and is harmed by substances in ordinary media. 2. It grows slowly, over 3–7 days."}
  ]},
  { id:"mB14-s3", title:"III. Pertussis Toxin", blocks:[
    {t:"prose", text:"Pertussis toxin (PT) is the most important exotoxin. It is an **AB toxin**: **A is active** and inside, **B binds** and is outside."},
    {t:"flow", label:"Diagram 1", title:"Mechanism of pertussis toxin", nodes:[{t:"B binds the host cell"}, {t:"A enters"}, {t:"ADP-ribose is added to the inhibitory G protein", sub:"Gi is inactivated"}, {t:"Adenylate cyclase is not held back"}, {t:"cAMP rises"}]},
    {t:"table", title:"Effects", head:["Effect", "Why"], rows:[["**Lymphocytosis** {MK}", "Lymphocytes **stay in the blood** and cannot enter lymphoid tissue"], ["**Histamine sensitization**", "Stronger reaction to histamine"], ["**High insulin**", "Leads to **hypoglycemia**"], ["**Immune suppression**", "Immune cells do not move or signal well"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"prose", text:"The lecturer's clue: a high white cell count with many **lymphocytes** in a patient who does **not look viral** can be pertussis."},
    {t:"table", title:"Toxins that raise cAMP", head:["Toxin", "How"], rows:[["**Pertussis toxin**", "**Turns off the inhibitor**, Gi"], ["**Cholera toxin and LT**", "**Keep the stimulator on**, Gs"], ["**Edema factor, adenylate cyclase toxin**", "**Are** adenylate cyclases themselves"]], noFolders:true, widths:[42, 58], pad:"snug", caption:"Three ways to the same messenger."},
    {t:"case", label:"Question", prompt:"An infant with cough has 40,000 white cells per µL, mostly lymphocytes. What causes this count?", answer:"Pertussis toxin", rationale:"It keeps lymphocytes in the blood."},
    {t:"case", label:"Why?", prompt:"1. Why lymphocytosis and not neutrophilia in a bacterial disease? 2. Why can an infant with pertussis have low blood sugar?", answer:"1. The toxin blocks the signal that lets lymphocytes leave the blood for lymph nodes. 2. The toxin removes the brake on insulin release."}
  ]},
  { id:"mB14-s4", title:"IV. Other Virulence Factors", blocks:[
    {t:"figure", slot:"mB14-f1", label:"Figure No. 1", caption:"Bordetella pertussis", describes:"Surface: fimbriae, FHA, pertactin, adenylate cyclase toxin, BrkA, TCF. Released: pertussis toxin, tracheal cytotoxin, dermonecrotic toxin."},
    {t:"table", title:"Attachment factors", head:["Factor", "Role"], rows:[["**Filamentous hemagglutinin (FHA)**", "**Major adhesin**. Binds **ciliated cells** and macrophages"], ["**Pertactin**", "Outer membrane protein. Adhesion to respiratory epithelium"], ["**Fimbriae**, also agglutinogens", "Attachment. Also stimulate **protective antibody**"]], noFolders:true, widths:[42, 58], pad:"snug"},
    {t:"prose", text:"An **agglutinogen** is a substance that stimulates a specific antibody."},
    {t:"table", title:"Damaging factors", head:["Factor", "Role"], rows:[["**Adenylate cyclase toxin (ACT)**", "Enters **neutrophils and macrophages**. Raises cAMP. **Phagocytosis fails**"], ["**Tracheal cytotoxin (TCT)** {HL}", "A **peptidoglycan fragment**. Paralyzes and kills ciliated cells. Clearance is lost and **cough persists**"], ["**Lipooligosaccharide (LOS)**", "Acts like **endotoxin**. Inflammation"]], noFolders:true, widths:[42, 58], pad:"snug"},
    {t:"case", label:"Question", prompt:"Which factor explains why the cough lasts for weeks after the bacteria are dead?", answer:"Tracheal cytotoxin", rationale:"The ciliated cells must grow back."},
    {t:"case", label:"Why?", prompt:"1. Why does losing cilia lead to coughing fits? 2. Why is FHA a good vaccine antigen?", answer:"1. Mucus cannot be swept up, so coughing is the only way to clear it. 2. Antibody to it stops the first step, which is attachment."}
  ]},
  { id:"mB14-s5", title:"V. Pathogenesis", blocks:[
    {t:"flow", label:"Diagram 1", title:"From droplet to whoop", nodes:[{t:"Inhalation", sub:"Respiratory droplets"}, {t:"Attachment to ciliated cells of the upper airway"}, {t:"Toxin production"}, {t:"Cilia are paralyzed or destroyed"}, {t:"Thick mucus collects"}, {t:"Irritation triggers repeated cough"}, {t:"Paroxysm with a whoop on inspiration"}, {t:"Vomiting after cough, with or without apnea"}]},
    {t:"prose", text:"The organism **does not invade tissue**. Disease comes from **toxins and inflammation**. **Paroxysmal** means in sudden repeated attacks. **Post-tussive** means after coughing. **Apnea** is a pause in breathing."},
    {t:"prose", text:"The **whoop** is the sound of air pulled in fast through a narrow glottis at the end of the attack."},
    {t:"case", label:"Question", prompt:"Are blood cultures useful in pertussis?", answer:"No", rationale:"The bacteria stay on the airway surface."},
    {t:"case", label:"Why?", prompt:"1. Why do small infants often have no whoop? 2. Why does vomiting follow the cough?", answer:"1. They are too weak to draw in air with force. Apnea may be the only sign. 2. Long forceful coughing raises the pressure in the abdomen and triggers the gag reflex."}
  ]},
  { id:"mB14-s6", title:"VI. Clinical Stages and Complications", blocks:[
    {t:"prose", text:"**Incubation: 7–10 days** {MK}."},
    {t:"table", title:"Three stages", head:["Stage", "Length", "Findings", "Key event"], rows:[["**Catarrhal**", "1–2 weeks", "Like a **common cold**: coryza, low-grade fever, mild cough. **Most contagious**", "Attachment, toxin starts"], ["**Paroxysmal**", "2–6 weeks", "**Repeated coughs, whoop, vomiting, apnea, cyanosis**. Most severe", "Cilia damaged, mucus"], ["**Convalescent**", "**2–3 weeks or more**", "Attacks become fewer. Slow recovery", "Cilia return"]], noFolders:true, widths:[18, 17, 39, 26], pad:"snug", minW:620, fromFig:"Clinical stages figure"},
    {t:"prose", text:"**Coryza** is a runny nose. **Cyanosis** is a blue color from low oxygen."},
    {t:"table", title:"Complications by age", head:["Group", "Complications"], rows:[["**Infants**", "**Apnea**, seizures and encephalopathy from **hypoxia**, **pneumonia**, death"], ["**Children**", "Weight loss, otitis media"], ["**Adults**", "**Rib fracture** in about 4%, urinary incontinence, syncope"]], noFolders:true, widths:[22, 78], pad:"snug"},
    {t:"prose", text:"**Pneumonia** is the most common cause of hospitalization and death {MK}. It comes from ***Bordetella*** itself or a **secondary** bacterium."},
    {t:"case", label:"Question", prompt:"A 6-week-old has pauses in breathing and turns blue, with only a mild cough. An older sibling has coughed for 3 weeks. What is feared?", answer:"Pertussis", rationale:"Apnea can be the main sign in infants."},
    {t:"case", label:"Why?", prompt:"1. Why is the disease most contagious when it looks least serious? 2. Why do adults break ribs?", answer:"1. Bacteria are most numerous in the catarrhal stage, before the cough becomes typical. 2. The coughing is violent and repeated for weeks."}
  ]},
  { id:"mB14-s7", title:"VII. Host Response", blocks:[
    {t:"table", title:"Immune response", head:["Arm", "Parts"], rows:[["**Innate**", "**Neutrophils, macrophages**. Only partial protection, since toxins **block phagocytosis**"], ["**Humoral**", "Antibody to **pertussis toxin, FHA, pertactin**"], ["**Cellular**", "**Th1** releases **interferon-gamma**, which activates macrophages. **Th17** recruits **neutrophils**"]], noFolders:true, widths:[22, 78], pad:"snug"},
    {t:"case", label:"Question", prompt:"Which helper cell brings neutrophils to the airway?", answer:"Th17", rationale:"Th1 activates macrophages."},
    {t:"case", label:"Why?", prompt:"1. Why does natural infection not protect for life? 2. Why does the acellular vaccine protect for a shorter time?", answer:"1. Antibody and memory fade over years, so adults can be infected again. 2. It gives a weaker Th1 and Th17 response than the whole bacterium."}
  ]},
  { id:"mB14-s8", title:"VIII. Laboratory Diagnosis", blocks:[
    {t:"prose", text:"**Specimen**: **nasopharyngeal swab**. The yield is highest in the catarrhal stage {MK}."},
    {t:"table", title:"Which swab to use", head:["Swab", "Use", "Why"], rows:[["**Dacron or rayon**, flexible", "**Yes**", "No toxic substance"], ["**Cotton**", "**No**", "**Fatty acids** kill the bacteria: false-negative **culture**"], ["**Calcium alginate**", "**No**", "Ruins the DNA test: false-negative **PCR**"]], noFolders:true, widths:[32, 14, 54], pad:"snug"},
    {t:"figrow", figs:[{slot:"mB14-f3", label:"Figure No. 3", caption:"Dacron swab", describes:"Swabs with blue plastic shafts."}, {slot:"mB14-f3b", label:"Figure No. 3 (second panel)", caption:"Rayon swab", describes:"A white swab."}]},
    {t:"table", title:"Tests", head:["Test", "Points"], rows:[["**Culture**", "**Historical gold standard**. **Specific** but **slow**. Less sensitive after antibiotics"], ["**PCR**", "**Preferred now**. **Rapid, very sensitive**. Best in the **first 3 weeks**"], ["**Direct fluorescent antibody**", "Low sensitivity, rarely used"], ["**Serology**", "**Late** disease, adults, epidemiology"], ["**Complete blood count**", "**Marked absolute lymphocytosis**"]], noFolders:true, widths:[34, 66], pad:"snug"},
    {t:"case", label:"Question", prompt:"An adult has coughed for 6 weeks. PCR is negative. Which test can still help?", answer:"Serology", rationale:"Antibody is high in late disease."},
    {t:"case", label:"Why?", prompt:"1. Why does PCR stay positive longer than culture? 2. Why take the swab from the nasopharynx and not the throat?", answer:"1. It finds DNA even from dead bacteria. 2. The ciliated cells that the organism binds are in the nasopharynx."}
  ]},
  { id:"mB14-s9", title:"IX. Treatment and Infection Control", blocks:[
    {t:"table", title:"Treatment", head:["Part", "What"], rows:[["**Macrolides**, first line", "**Azithromycin, clarithromycin, erythromycin**"], ["**Macrolide allergy**", "**Trimethoprim-sulfamethoxazole**"], ["**Supportive**", "Hydration, oxygen, airway support. **Hospitalize infants** because of apnea"]], noFolders:true, widths:[32, 68], pad:"snug"},
    {t:"prose", text:"Antibiotics **reduce transmission** but have little effect once the paroxysmal cough has begun, since the disease is **toxin-mediated** {MK}."},
    {t:"prose", text:"Use **droplet precautions**. Treated patients are isolated for 5 days after antibiotics start. Untreated patients are isolated for 21 days."},
    {t:"prose", text:"**Post-exposure prophylaxis** is a **macrolide** for household contacts, high-risk contacts and exposed **healthcare workers**."},
    {t:"note", label:"AI explains", text:"In infants younger than 1 month, azithromycin is preferred. Erythromycin in this age is linked to infantile hypertrophic pyloric stenosis."},
    {t:"case", label:"Question", prompt:"A child in the third week of whooping cough gets azithromycin. The mother asks why the cough goes on. What do you say?", answer:"The toxin has already done its damage", rationale:"The drug stops spread to others."},
    {t:"case", label:"Why?", prompt:"1. Why treat at all in the paroxysmal stage? 2. Why does early treatment work better?", answer:"1. It clears the bacteria from the nose and protects contacts. 2. Fewer bacteria mean less toxin before the cilia are lost."}
  ]},
  { id:"mB14-s10", title:"X. Prevention and Epidemiology", blocks:[
    {t:"prose", text:"**Vaccination** is the **most important** intervention."},
    {t:"table", title:"Whole-cell vs acellular pertussis vaccine", head:["Feature", "Whole-cell (wP)", "Acellular (aP)"], rows:[["Content (key)", "**Whole killed bacterium**", "**Purified parts**: toxin, FHA, pertactin, fimbriae"], ["Immune response", "**Highly immunogenic**", "Weaker"], ["Reactions", "**More**", "**Fewer**"], ["Use", "Pentavalent vaccine in the Philippines", "Many programs"]], of:"Agent"},
    {t:"figure", slot:"mB14-f5", label:"Figure No. 5", caption:"Vaccine components", describes:"Top: whole-cell vaccine with endotoxin and all surface proteins. Bottom: acellular vaccine with only four purified antigens."},
    {t:"table", title:"DOH routine schedule in the first year", head:["Vaccine", "When"], rows:[["**BCG, hepatitis B**", "At birth"], ["**Pentavalent** (DPT, hepatitis B, Hib)", "**1½, 2½, 3½ months**"], ["**Oral polio, pneumococcal conjugate**", "1½, 2½, 3½ months"], ["**Inactivated polio**", "3½ months in this chart"], ["**Measles, mumps, rubella**", "9 months and 1 year"]], noFolders:true, widths:[50, 50], pad:"snug", fromFig:"Figure No. 6", caption:"Limang bisita hanggang birthday niya: five visits until the first birthday."},
    {t:"prose", text:"**Tdap in pregnancy** gives the baby **passive antibody** and protects the newborn before the first dose."},
    {t:"prose", text:"**Millions of cases** occur annually. **Unvaccinated infants** are severely affected."},
    {t:"checks", label:"Diagram 1", title:"Epidemiology", items:[{t:"Spread by **respiratory droplets**. **Highly contagious**"}, {t:"Most deaths are in children **under 1 year**"}, {t:"High risk: **infants, pregnant women, unvaccinated children, immunocompromised**"}]},
    {t:"checks", label:"Diagram 1", title:"Mnemonic: PERTUSSIS", items:[{t:"Paroxysmal cough", ic:"P"}, {t:"Epithelial attachment", ic:"E"}, {t:"Respiratory disease", ic:"R"}, {t:"Tracheal cytotoxin", ic:"T"}, {t:"Unvaccinated infants are severely affected", ic:"U"}, {t:"Systemic toxins", ic:"S"}, {t:"Small Gram-negative coccobacillus", ic:"S"}, {t:"Increased lymphocytes", ic:"I"}, {t:"Spread by droplets", ic:"S"}]},
    {t:"case", label:"Question", prompt:"Why vaccinate a pregnant woman who had all her childhood shots?", answer:"Her IgG protects the newborn", rationale:"Her own old antibody has faded."},
    {t:"case", label:"Why?", prompt:"1. Why are newborns the most at risk? 2. Why does pertussis return in vaccinated countries?", answer:"1. They are too young for the first dose at 6 weeks, and their airways are small. 2. Immunity fades, so adolescents and adults carry it to infants."}
  ]},
  { id:"mB14-s11", title:"XI. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["***B. pertussis***: small Gram-negative coccobacillus, strict aerobe, **Bordet-Gengou** and **Regan-Lowe**.", "**Pertussis toxin** inactivates Gi, raises cAMP and causes **lymphocytosis**.", "**Tracheal cytotoxin** kills ciliated cells.", "**Catarrhal**: most contagious, best time for swab. **Paroxysmal**: whoop. **Convalescent**: slow recovery.", "**Nasopharyngeal** Dacron or rayon swab, **PCR** first.", "**Macrolide** reduces spread. Isolate 5 days treated, 21 days untreated.", "**Tdap in pregnancy** protects the newborn."]}
  ]}
  ],
  summary: [
    "## I. The Genus Bordetella",
    "Small Gram-negative coccobacilli",
    "B. parapertussis: milder, no pertussis toxin",
    "## II. Characteristics and Growth",
    "Strict aerobe, oxidase and catalase positive, urease negative",
    "Bordet-Gengou and Regan-Lowe agar, 3–7 days",
    "## III. Pertussis Toxin",
    "Turns off Gi, cAMP rises",
    "Lymphocytosis, hypoglycemia, histamine sensitization",
    "## IV. Other Virulence Factors",
    "FHA: major adhesin",
    "Tracheal cytotoxin: kills ciliated cells",
    "Adenylate cyclase toxin: blocks phagocytosis",
    "## V. Pathogenesis",
    "No tissue invasion",
    "Cilia lost, mucus, cough, whoop",
    "## VI. Clinical Stages and Complications",
    "Incubation 7–10 days",
    "Catarrhal 1–2 weeks, paroxysmal 2–6 weeks",
    "Pneumonia is the main cause of death",
    "## VII. Host Response",
    "Th1: macrophages. Th17: neutrophils",
    "## VIII. Laboratory Diagnosis",
    "Nasopharyngeal swab, Dacron or rayon",
    "PCR is best in the first 3 weeks",
    "## IX. Treatment and Infection Control",
    "Azithromycin or another macrolide",
    "Isolate 5 days treated, 21 days untreated",
    "## X. Prevention and Epidemiology",
    "Acellular vaccine: fewer reactions",
    "Tdap in pregnancy protects the newborn"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"What is the shape of Bordetella?", lvl:1, opts:["Large boxcar rod", "Curved motile rod", "Coccobacillus", "Coccus in clusters"], a:2, r:"It is small and Gram-negative. (Sec. I)", w:["This is Bacillus", "This is Vibrio", "", "This is Staphylococcus"]},
    {q:"Which species mainly affects animals?", lvl:1, opts:["B. pertussis", "B. bronchiseptica", "B. holmesii", "B. parapertussis"], a:1, r:"It is opportunistic in weak hosts. (Sec. I)", w:["It affects humans", "", "It causes bacteremia in humans", "It causes mild human illness"]},
    {q:"Which species makes pertussis toxin?", lvl:2, opts:["B. parapertussis", "B. bronchiseptica", "All three equally", "B. pertussis"], a:3, r:"This explains the severe disease. (Sec. I)", w:["It does not", "It does not", "Only one does", ""]},
    {q:"Which medium grows B. pertussis?", lvl:1, opts:["Regan-Lowe", "Tinsdale", "MacConkey", "Mannitol salt"], a:0, r:"Bordet-Gengou is the other. (Sec. II)", w:["", "This is for Corynebacterium", "This is for enteric rods", "This is for staphylococci"]},
    {q:"What is the oxygen need of B. pertussis?", lvl:1, opts:["Strict aerobe", "Strict anaerobe", "Facultative anaerobe", "Microaerophile"], a:0, r:"It lives on the airway surface. (Sec. II)", w:["", "It needs oxygen", "It cannot grow without oxygen", "This is Campylobacter"]},
    {q:"Which test is negative in B. pertussis?", lvl:2, opts:["Oxidase", "Catalase", "Urease", "Pertussis toxin gene"], a:2, r:"Motility is also negative. (Sec. II)", w:["It is positive", "It is positive", "", "It is present"]},
    {q:"What does pertussis toxin inactivate?", lvl:1, opts:["Elongation factor 2", "Desmoglein-1", "The 60S ribosome", "Gi protein"], a:3, r:"cAMP then rises. (Sec. III)", w:["This is diphtheria toxin", "This is exfoliative toxin", "This is Shiga toxin", ""]},
    {q:"Which blood finding is typical?", lvl:1, opts:["Eosinophilia", "Lymphocytosis", "Neutropenia", "Low hemoglobin only"], a:1, r:"Lymphocytes cannot leave the blood. (Sec. III)", w:["This suggests allergy or worms", "", "This suggests marrow failure", "This is anemia"]},
    {q:"Why can hypoglycemia occur?", lvl:2, opts:["The bacteria eat all glucose", "The liver is destroyed", "The gut cannot absorb sugar", "Insulin release rises"], a:3, r:"It is an effect of pertussis toxin. (Sec. III)", w:["They stay in the airway", "It is not the target", "It is not affected", ""]},
    {q:"Which part of the AB toxin binds the cell?", lvl:1, opts:["A", "Both A and B equally", "B", "Neither"], a:2, r:"A then enters. (Sec. III)", w:["This is the active enzyme", "Only B binds", "", "B binds the receptor"]},
    {q:"What is the major adhesin?", lvl:1, opts:["Tracheal cytotoxin", "FHA", "Lipooligosaccharide", "Pertussis toxin A part"], a:1, r:"It binds ciliated cells. (Sec. IV)", w:["It kills ciliated cells", "", "It acts like endotoxin", "It is an enzyme"]},
    {q:"What is tracheal cytotoxin made of?", lvl:1, opts:["Peptidoglycan fragment", "Capsular polysaccharide", "Flagellar protein", "Lipid A"], a:0, r:"It paralyzes cilia. (Sec. IV)", w:["", "This is a capsule", "The bacterium is nonmotile", "This is part of lipooligosaccharide"]},
    {q:"What does adenylate cyclase toxin do to neutrophils?", lvl:2, opts:["Stops phagocytosis", "Makes them divide faster", "Turns them into lymphocytes", "Raises their number in blood"], a:0, r:"It raises cAMP inside them. (Sec. IV)", w:["", "It does not", "It does not", "Lymphocytes rise"]},
    {q:"Where does the organism attach?", lvl:1, opts:["Alveolar capillaries", "Red blood cells in the spleen", "Ciliated airway cells", "Gastric mucosa"], a:2, r:"It stays on the surface. (Sec. V)", w:["It does not enter blood", "This is not the site", "", "This is Helicobacter"]},
    {q:"What makes the whooping sound?", lvl:2, opts:["Air leaving the stomach", "Fast air intake", "Fluid in the alveoli", "Narrow bronchi in asthma"], a:1, r:"Air passes a narrow glottis. (Sec. V)", w:["This is belching", "", "This gives crackles", "This gives wheeze"]},
    {q:"What is the incubation period?", lvl:1, opts:["1–2 days", "2–6 hours", "10–14 weeks", "7–10 days"], a:3, r:"The catarrhal stage follows. (Sec. VI)", w:["This is Shigella", "This is staphylococcal food poisoning", "This is too long", ""]},
    {q:"Which stage is the most contagious?", lvl:1, opts:["Paroxysmal", "Catarrhal", "Convalescent", "Incubation"], a:1, r:"It looks like a common cold. (Sec. VI)", w:["Spread is less than before", "", "Few bacteria remain", "Symptoms have not begun"]},
    {q:"How long does the paroxysmal stage last?", lvl:1, opts:["1–2 days", "6–12 months", "2–6 weeks", "3–5 days"], a:2, r:"It is the most severe stage. (Sec. VI)", w:["This is too short", "This is too long", "", "This is too short"]},
    {q:"What is the main cause of death?", lvl:2, opts:["Pneumonia", "Rib fracture", "Otitis media", "Weight loss"], a:0, r:"Infants are the most at risk. (Sec. VI)", w:["", "It is an adult complication", "It is mild", "It is a child complication"]},
    {q:"Which cell releases interferon-gamma?", lvl:1, opts:["Plasma cell", "Neutrophil", "Goblet cell", "Th1"], a:3, r:"It activates macrophages. (Sec. VII)", w:["It makes antibody", "It engulfs microbes", "It makes mucus", ""]},
    {q:"Which specimen is best?", lvl:1, opts:["Blood culture", "Stool sample", "Nasopharyngeal swab", "Sputum from the mouth"], a:2, r:"Ciliated cells are there. (Sec. VIII)", w:["There is no bacteremia", "It is not an enteric disease", "", "It has oral flora"]},
    {q:"Why is a cotton swab avoided?", lvl:2, opts:["It is too stiff for the nose", "It turns the medium black", "It gives false-positive PCR", "Fatty acids kill the bacteria"], a:3, r:"Use Dacron or rayon. (Sec. VIII)", w:["This is not the reason", "This is not the reason", "It gives false-negative culture", ""]},
    {q:"Which test is preferred today?", lvl:1, opts:["Direct fluorescent antibody", "PCR", "Widal test", "Elek test"], a:1, r:"It is rapid and sensitive. (Sec. VIII)", w:["It has low sensitivity", "", "It is for typhoid", "It is for diphtheria"]},
    {q:"When is PCR most useful?", lvl:2, opts:["First 3 weeks", "After 3 months", "Only before symptoms", "After full recovery"], a:0, r:"Bacterial DNA is high early. (Sec. VIII)", w:["", "Serology is better late", "It is used in illness", "There is little DNA"]},
    {q:"Which drug group is first line?", lvl:1, opts:["Penicillins", "Aminoglycosides", "Macrolides", "Antifungals"], a:2, r:"Azithromycin is an example. (Sec. IX)", w:["They are not the choice", "They are not the choice", "", "It is bacterial"]},
    {q:"How long is an untreated patient isolated?", lvl:2, opts:["5 days", "21 days", "2 days", "90 days"], a:1, r:"Bacteria are shed for about this time. (Sec. IX)", w:["This is after antibiotics", "", "This is too short", "This is too long"]},
    {q:"Which vaccine has fewer side effects?", lvl:1, opts:["Acellular", "Whole-cell", "Live attenuated", "Toxoid of tetanus"], a:0, r:"It has purified parts only. (Sec. X)", w:["", "It has more reactions", "None is in routine use", "It is another vaccine"]},
    {q:"Which vaccine is given in pregnancy to protect the newborn?", lvl:1, opts:["MMR", "BCG", "Varicella", "Tdap"], a:3, r:"Maternal IgG crosses the placenta. (Sec. X)", w:["It is live and avoided", "It is given at birth", "It is live and avoided", ""]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A 7-year-old has had coughing fits for 3 weeks, then a loud breath in, then vomiting. Which stage is this?", lvl:3, opts:["Paroxysmal", "Catarrhal", "Convalescent", "Incubation"], a:0, r:"The whoop is typical. (Sec. VI)", w:["", "This looks like a cold", "Attacks become fewer", "There are no symptoms"]},
    {q:"A cAMP assay is high in cells treated with four toxins. Which toxin acts by turning off an inhibitor?", lvl:4, opts:["Cholera toxin", "Edema factor", "Pertussis toxin", "Diphtheria toxin"], a:2, r:"It inactivates Gi. (Sec. III)", w:["It keeps the stimulator on", "It is a cyclase itself", "", "It does not raise cAMP"]},
    {q:"A nurse was coughed on by an unmasked child with pertussis. She has no symptoms. What should she get?", lvl:3, opts:["Antitoxin from horse serum", "No action until she coughs", "Isoniazid for 6 months", "A macrolide now"], a:3, r:"This is post-exposure prophylaxis. (Sec. IX)", w:["This is for diphtheria", "She may spread it", "This is for tuberculosis", ""]},
    {q:"A clinic used calcium alginate swabs. All PCR tests are negative in a clear outbreak. What is the best explanation?", lvl:4, opts:["The outbreak is not real", "The swab blocked the DNA test", "PCR cannot find bacteria", "Vaccines destroyed the DNA"], a:1, r:"Use Dacron or rayon swabs. (Sec. VIII)", w:["It is clinically clear", "", "It can", "They do not"]},
    {q:"A 5-week-old has apnea and a white count of 60,000 per µL with 80% lymphocytes. What is the first action?", lvl:3, opts:["Give cough syrup at home", "Wait for serology", "Admit to hospital", "Give Tdap to the infant"], a:2, r:"Infants need oxygen and airway support. (Sec. VI)", w:["Apnea is dangerous", "This is a late test", "", "It does not treat"]},
    {q:"A woman with pertussis is allergic to azithromycin. Which drug is next?", lvl:3, opts:["TMP-SMX", "Clarithromycin", "Erythromycin", "Vancomycin"], a:0, r:"It is the alternative. (Sec. IX)", w:["", "It is also a macrolide", "It is also a macrolide", "It is for Gram-positive bacteria"]},
    {q:"A father asks if his son may return to school. The boy started azithromycin 3 days ago. What do you say?", lvl:4, opts:["He may return today", "Wait 2 more days", "Wait 18 more days", "Wait until the cough is gone"], a:1, r:"Isolation is 5 days after antibiotics. (Sec. IX)", w:["Five days are needed", "", "This is for untreated patients", "It may last weeks"]},
    {q:"A 40-year-old has coughed for 8 weeks after a cold. Culture and PCR are negative. What result would support pertussis?", lvl:3, opts:["Low lymphocyte count", "Positive Coombs test", "Growth on MacConkey agar", "High antibody to the toxin"], a:3, r:"Serology helps in late disease. (Sec. VIII)", w:["This is not supportive", "This is for hemolysis", "It does not grow there", ""]},
    {q:"A mutant strain cannot make FHA. What will be lost first?", lvl:3, opts:["Attachment", "Histamine sensitization", "Peptidoglycan", "Endotoxin effect"], a:0, r:"FHA is the major adhesin. (Sec. IV)", w:["", "This is pertussis toxin", "It is still in the wall", "This is lipooligosaccharide"]},
    {q:"A country changes from whole-cell to acellular vaccine. Ten years later, teenagers have more pertussis. Why?", lvl:4, opts:["The new vaccine is live", "Immunity fades sooner", "The bacteria became viruses", "The vaccine causes disease"], a:1, r:"It gives a weaker cellular response. (Sec. X)", w:["It is purified protein", "", "This is impossible", "It cannot"]},
    {q:"A dog breeder on chemotherapy has a cough. Culture grows a motile, urease-positive Bordetella. Which species?", lvl:3, opts:["B. pertussis", "B. parapertussis", "B. holmesii", "B. bronchiseptica"], a:3, r:"It is an animal pathogen. (Sec. I)", w:["It is nonmotile and urease negative", "It is nonmotile", "It is linked with bacteremia", ""]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why do antibiotics not stop the whoop?", lvl:2, opts:["The bacteria are resistant", "The drug does not reach the airway", "Toxin damage is done", "The cough is allergic"], a:2, r:"Pattern: why item. Early treatment works better. (Sec. IX)", w:["They are usually susceptible", "It does", "", "It is toxin-mediated"]},
    {q:"Why is there lymphocytosis?", lvl:2, opts:["The marrow makes only lymphocytes", "Cells stay in the blood", "A virus is also present", "The spleen is removed"], a:1, r:"Pattern: why item. They cannot enter lymphoid tissue. (Sec. III)", w:["It does not", "", "It is not needed", "It is not"]},
    {q:"Why does mucus collect in the airway?", lvl:2, opts:["Cilia are lost", "The lungs make more water", "The nose is blocked", "The child eats less"], a:0, r:"Pattern: why item. Tracheal cytotoxin is responsible. (Sec. V)", w:["", "This is not the cause", "This is not the cause", "This is not the cause"]},
    {q:"All describe B. pertussis except", lvl:3, opts:["Oxidase positive", "Encapsulated", "Fastidious", "Motile"], a:3, r:"Pattern: negative stem. It is nonmotile. (Sec. II)", w:["True", "True", "True", ""]},
    {q:"Which pair is mismatched?", lvl:3, opts:["FHA, adhesin", "TCT, ciliary death", "Pertactin, endotoxin", "ACT, raised cAMP"], a:2, r:"Pattern: negative stem. Pertactin is an adhesin. (Sec. IV)", w:["Correct pair", "Correct pair", "", "Correct pair"]},
    {q:"Which number pair for isolation is correct?", lvl:3, opts:["21 treated, 5 untreated", "5 treated, 21 untreated", "3 treated, 7 untreated", "7 treated, 10 untreated"], a:1, r:"Pattern: number series. The unit is days. (Sec. IX)", w:["They are reversed", "", "These are culture days", "These are incubation days"]},
    {q:"Why is the catarrhal stage best for culture?", lvl:2, opts:["The cough is loudest then", "Antibody is highest then", "Most bacteria are present", "The patient is no longer infectious"], a:2, r:"Pattern: why item. The cold looks harmless. (Sec. VIII)", w:["It is mild then", "It rises later", "", "They are most infectious"]},
    {q:"Which complication is matched with the right age?", lvl:3, opts:["Adult, rib fracture", "Infant, urinary incontinence", "Adult, apnea", "Infant, syncope"], a:0, r:"Pattern: series by age. The rate is about 4%. (Sec. VI)", w:["", "This is adult", "This is infant", "This is adult"]},
    {q:"Why vaccinate the mother and not the newborn?", lvl:2, opts:["Newborns cannot be infected", "The vaccine is live", "The mother is the only carrier", "Newborns respond too slowly"], a:3, r:"Pattern: why item. Passive IgG covers the gap. (Sec. X)", w:["They are at highest risk", "It is not", "Any contact can be", ""]},
    {q:"Which T cell and result are matched?", lvl:3, opts:["Th1, eosinophils", "Th17, IgE", "Th17, neutrophils", "Th1, histamine"], a:2, r:"Pattern: series. Th1 activates macrophages. (Sec. VII)", w:["Th2 does this", "Th2 does this", "", "Mast cells release it"]},
    {q:"Which test has the lowest value today?", lvl:3, opts:["Direct fluorescent antibody", "PCR", "Culture", "Serology in late disease"], a:0, r:"Pattern: ranking. It has low sensitivity. (Sec. VIII)", w:["", "It is preferred", "It is specific", "It is useful late"]}
  ]}
  ],
  match: [
    {id:"mB14-mt1", title:"Factor to action", left:"Factor", right:"Action", pairs:[["Pertussis toxin", "Inactivates Gi", "Lymphocytosis"], ["FHA", "Binds ciliated cells", "Adhesin"], ["Tracheal cytotoxin", "Kills ciliated cells", "Peptidoglycan"], ["Adenylate cyclase toxin", "Stops phagocytosis", "cAMP"], ["Lipooligosaccharide", "Acts like endotoxin", "Inflammation"]]},
    {id:"mB14-mt2", title:"Stage to finding", left:"Stage", right:"Finding", pairs:[["Catarrhal", "Looks like a common cold", "Most contagious"], ["Paroxysmal", "Whoop and vomiting", "Severe"], ["Convalescent", "Fewer attacks", "Slow recovery"]], extra:["Honey-colored crusts"]},
    {id:"mB14-mt3", title:"Test to best use", left:"Test", right:"Best use", pairs:[["PCR", "First 3 weeks", "Rapid"], ["Culture", "Early disease, high specificity", "Slow"], ["Serology", "Late disease and adults", "Antibody"]], extra:["Detects hemolysis"]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|mB14", value:{title:"B14 · Bordetella pertussis", tables:[
  {title:"Stages", head:["Stage", "Length", "Clue"], rows:[["**Catarrhal**", "1–2 weeks", "Cold, most contagious"], ["**Paroxysmal**", "2–6 weeks", "Whoop, vomiting"], ["**Convalescent**", "2–3 weeks or more", "Fewer attacks"]]},
  {title:"Virulence factors", head:["Factor", "Action"], rows:[["**Pertussis toxin**", "Turns off Gi, lymphocytosis"], ["**FHA**", "Attachment"], ["**Tracheal cytotoxin**", "Kills ciliated cells"], ["**Adenylate cyclase toxin**", "Blocks phagocytosis"]]},
  {title:"Swab choice", head:["Swab", "Verdict"], rows:[["**Dacron or rayon**", "Use"], ["**Cotton**", "Kills the bacteria"], ["**Calcium alginate**", "Spoils PCR"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
