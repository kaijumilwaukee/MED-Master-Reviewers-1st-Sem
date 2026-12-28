// MIC20 1st Sem MB10 Bacillus cereus and Bacillus anthracis
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "mB10", short: "B10 · Bacillus cereus and Bacillus anthracis",
  meta: "Module B10 · Dr. Ma. Charissa Allanigue · July 17, 2026",
  look: "vivid",
  sections: [
  { id:"mB10-s1", title:"I. The Genus Bacillus", blocks:[
    {t:"note", label:"Source note", text:"Built from Module B10 of the trans, based on the discussion of Dr. Allanigue (July 17, 2026). References cited: Jawetz, Melnick and Adelberg's Medical Microbiology, 28th edition, and Bailey and Scott's Diagnostic Microbiology, 15th edition."},
    {t:"entity", kind:"Agent", name:"Bacillus", subtitle:"Large Gram-positive spore-forming rods", rows:[["Gram stain", "**Large Gram-positive rods with square ends**, boxcar shaped"], ["Oxygen", "**Aerobic or facultative anaerobic**"], ["Spores", "**Oval, central or subterminal, non-bulging**"], ["Resistance", "Spores resist **heat, radiation, drying and disinfectants**"], ["Catalase", "**Positive**"], ["Habitat", "**Soil, dust, air, water**"]]},
    {t:"table", title:"Bacillus vs Clostridium", head:["Feature", "Bacillus", "Clostridium"], rows:[["Oxygen (key)", "**Grows in air**", "**Anaerobic**"], ["Catalase", "**Positive**", "Usually negative"], ["Spore", "Does **not** swell the cell", "Often **bulges** the cell"]], of:"Agent"},
    {t:"table", title:"B. anthracis vs B. cereus", head:["Feature", "B. anthracis", "B. cereus"], rows:[["Motility (key)", "**Nonmotile**", "**Motile**"], ["Hemolysis on blood agar", "**Nonhemolytic**", "**Beta-hemolytic**"], ["Capsule", "**Poly-D-glutamic acid**", "None"], ["Penicillin", "Usually susceptible", "**Resistant**"], ["Disease", "**Anthrax**", "**Food poisoning**, eye infection"]], of:"Agent"},
    {t:"case", label:"Question", prompt:"Large Gram-positive rods grow in air, do not swim and do not lyse blood. Which species?", answer:"Bacillus anthracis", rationale:"B. cereus is motile and beta-hemolytic."},
    {t:"case", label:"Why?", prompt:"1. Why do spores matter in anthrax? 2. Why does boiling not always make rice safe?", answer:"1. They survive in soil for decades and are the form that infects. 2. B. cereus spores survive boiling and grow when the rice stays warm."}
  ]},
  { id:"mB10-s2", title:"II. Bacillus anthracis: Morphology and Virulence", blocks:[
    {t:"prose", text:"***B. anthracis*** has a **bamboo stick** appearance. It is **nonmotile** and **nonhemolytic**. Its capsule of poly-D-glutamic acid is **antiphagocytic**."},
    {t:"figrow", figs:[{slot:"mB10-f1", label:"Figure No. 1", caption:"B. anthracis", describes:"From left: Gram stain, blood agar, gelatin stab."}, {slot:"mB10-f7", label:"Figure No. 7", caption:"Bacterial culture of B. anthracis", describes:"Colonies at 24 hours, motility test, Gram stain, sticky colonies that stand up, and fluorescent staining."}]},
    {t:"table", title:"Three parts of the exotoxin", head:["Part", "Action"], rows:[["**Protective antigen (PA)**", "**Binds** the host cell and carries the others in"], ["**Edema factor (EF)**", "**Adenylate cyclase**. Raises **cAMP**, so fluid leaves the cell and causes **edema**"], ["**Lethal factor (LF)**", "**Zinc metalloprotease**. Cuts **MAPKK**, a signal protein. Cells die and tissue becomes **necrotic**"]], noFolders:true, widths:[34, 66], pad:"snug"},
    {t:"table", title:"Edema toxin vs lethal toxin", head:["Feature", "Edema toxin", "Lethal toxin"], rows:[["Made of (key)", "**PA + EF**", "**PA + LF**"], ["Main effect", "**Swelling**", "**Necrosis**, cell death"]], of:"Agent"},
    {t:"note", label:"Corrected · Jawetz", text:"The trans says that lethal factor inhibits cell death and that protective antigen helps resist drugs and disinfectants. Lethal factor cuts mitogen-activated protein kinase kinase and leads to cell death. Protective antigen is only the binding part. It is the spore that resists disinfectants."},
    {t:"prose", text:"***cAMP*** is cyclic adenosine monophosphate, a messenger inside the cell."},
    {t:"case", label:"Question", prompt:"Which part of the toxin is the best vaccine target, and why?", answer:"Protective antigen", rationale:"Without it, neither edema factor nor lethal factor can enter."},
    {t:"case", label:"Why?", prompt:"1. Why is the capsule unusual? 2. Why does one binding part serve two toxins?", answer:"1. It is made of an amino acid polymer. Most bacterial capsules are polysaccharides. 2. PA forms a pore that lets either factor enter the cell."}
  ]},
  { id:"mB10-s3", title:"III. Cutaneous Anthrax", blocks:[
    {t:"flow", label:"Diagram 1", title:"From spore to eschar", nodes:[{t:"Spores enter small cuts", sub:"People who handle cattle or sheep"}, {t:"Spores germinate into vegetative bacilli"}, {t:"PA, EF and LF are made"}, {t:"Painless papule"}, {t:"Vesicle"}, {t:"Ulcer with black eschar", sub:"Malignant pustule"}]},
    {t:"figrow", figs:[{slot:"mB10-f2", label:"Figure No. 2", caption:"Progression of cutaneous anthrax", describes:"Days 1–2: papule. Days 3–6: dark center. Later: black eschar with vesicles around it."}, {slot:"mB10-f3", label:"Figure No. 3", caption:"Mechanism of cutaneous anthrax", describes:"Spores enter the dermis, macrophages take them up, and bacilli reach blood and lymph nodes."}]},
    {t:"prose", text:"The **eschar** is a black crust of dead tissue. The lesion is called a **malignant pustule** {MK}. The wide **edema** is due to **EF**. The **central necrosis** is due to **LF**."},
    {t:"prose", text:"It usually **stays localized**. Some bacilli may enter the blood and cause **septicemia, toxemia and death** if untreated."},
    {t:"case", label:"Question", prompt:"A goat farmer has a black, painless sore on the forearm with marked swelling. What is the diagnosis?", answer:"Cutaneous anthrax", rationale:"Painless black eschar with edema is typical."},
    {t:"case", label:"Why?", prompt:"1. Why is the lesion painless? 2. Why is the swelling larger than the sore?", answer:"1. The toxins kill tissue and limit the inflammatory response, and nerve endings are damaged. 2. Edema factor spreads and makes cells lose fluid over a wide area."}
  ]},
  { id:"mB10-s4", title:"IV. Pulmonary Anthrax", blocks:[
    {t:"prose", text:"Also called **wool sorter's disease**. **Case fatality** is up to 85% if it is not treated early."},
    {t:"flow", label:"Diagram 1", title:"From lung to mediastinum", nodes:[{t:"Spores of 1–5 µm are inhaled"}, {t:"They reach the alveoli"}, {t:"Alveolar macrophages engulf them"}, {t:"Carried to mediastinal lymph nodes"}, {t:"Germination and toxin production"}, {t:"Edema and hemorrhagic inflammation of the mediastinum"}, {t:"Septicemia, shock, death"}]},
    {t:"figrow", figs:[{slot:"mB10-f4", label:"Figure No. 4", caption:"Pathogenesis of pulmonary anthrax", describes:"Spores enter the alveoli and are carried to the lymph nodes of the mediastinum."}, {slot:"mB10-f5", label:"Figure No. 5", caption:"Chest imaging", describes:"Arrowheads point to the widened mediastinum."}]},
    {t:"checks", label:"Diagram 1", title:"Signs and symptoms", items:[{t:"**Fever, cough, dyspnea, chest pain**"}, {t:"**Widened mediastinum** on imaging {MK}"}]},
    {t:"case", label:"Question", prompt:"A worker in a wool factory has fever, shock and a wide mediastinum on X-ray. The lung fields are clear. Which disease?", answer:"Pulmonary anthrax", rationale:"The disease is in the mediastinal nodes, not in the alveoli."},
    {t:"case", label:"Why?", prompt:"1. Why is the mediastinum wide while the lungs look clear? 2. Why is early treatment vital?", answer:"1. Spores germinate in the lymph nodes, not in the alveoli. 2. Antibiotics kill the bacilli but do not remove toxin that is already made."}
  ]},
  { id:"mB10-s5", title:"V. Gastrointestinal Anthrax", blocks:[
    {t:"prose", text:"It follows **eating improperly cooked infected meat**."},
    {t:"table", title:"Oropharyngeal vs intestinal anthrax", head:["Feature", "Oropharyngeal", "Intestinal"], rows:[["Site (key)", "**Mouth and throat**", "**Terminal ileum or cecum**"], ["Signs", "**Ulcer**, painful swollen **cervical nodes**, neck edema, sore throat, dysphagia", "**Abdominal pain, nausea, vomiting, bloody diarrhea**"]], of:"Condition"},
    {t:"prose", text:"Bacilli go deeper to the **mesenteric lymph nodes** and then to the **bloodstream**, which leads to **septicemia**."},
    {t:"figure", slot:"mB10-f6", label:"Figure No. 6", caption:"Gastrointestinal form of anthrax", describes:"Infected meat, a black scab in the stomach, bloody vomit and bloody diarrhea."},
    {t:"case", label:"Question", prompt:"A family eats meat from a cow that died suddenly. They have fever and bloody diarrhea. Which form is this?", answer:"Intestinal anthrax", rationale:"Infected meat is the source."},
    {t:"case", label:"Why?", prompt:"1. Why must a cow that died suddenly not be opened? 2. Why are cervical nodes involved in the throat form?", answer:"1. Bacilli in blood form spores when they meet air, and the soil stays contaminated. 2. They drain the ulcer in the oropharynx."}
  ]},
  { id:"mB10-s6", title:"VI. Anthrax: Treatment and Prevention", blocks:[
    {t:"table", title:"Treatment", head:["Part", "Drug"], rows:[["**First line**", "**Ciprofloxacin or doxycycline**"], ["**Combined with**", "**Rifampin or clindamycin**"], ["**Antitoxin**, for systemic disease", "**Raxibacumab or obiltoxaximab**"]], noFolders:true, widths:[42, 58], pad:"snug"},
    {t:"checks", label:"Diagram 1", title:"Prevention", items:[{t:"**Vaccine based on protective antigen**", sub:"For people at risk, such as military and laboratory workers. Needs **multiple doses**"}, {t:"**Vaccinate livestock**"}, {t:"**Dispose of infected carcasses** properly"}]},
    {t:"prose", text:"The vaccine gives protection **against the toxins**. ***B. anthracis*** can also be used as a **bioweapon**."},
    {t:"note", label:"Corrected · Jawetz", text:"One line in the trans says that repeated exposure is needed for the vaccine to work. The vaccine works before exposure. What is repeated is the dose of vaccine."},
    {t:"case", label:"Question", prompt:"Why add clindamycin to ciprofloxacin in severe anthrax?", answer:"It lowers toxin production", rationale:"It stops protein synthesis."},
    {t:"case", label:"Why?", prompt:"1. Why are antitoxins needed when antibiotics are given? 2. Why is treatment after inhalation continued for many weeks?", answer:"1. Antibiotics do not act on toxin in the blood. Raxibacumab binds protective antigen. 2. Spores can stay dormant in the lung and germinate late."}
  ]},
  { id:"mB10-s7", title:"VII. Bacillus cereus: Characteristics and Toxins", blocks:[
    {t:"entity", kind:"Agent", name:"Bacillus cereus", subtitle:"Motile, beta-hemolytic, food poisoning", rows:[["Gram stain", "**Gram-positive rod**, **motile**"], ["Blood agar", "**Large, flat, spreading** colonies, **beta-hemolytic**"], ["Penicillin", "**Resistant**"]]},
    {t:"figure", slot:"mB10-f8", label:"Figure No. 8", caption:"B. cereus on blood agar", describes:"Large flat colonies with clear hemolysis."},
    {t:"table", title:"Emetic vs diarrheal type of B. cereus food poisoning", head:["Feature", "Emetic", "Diarrheal"], rows:[["Toxin (key)", "**Heat-stable**, preformed **cereulide**", "**Heat-labile enterotoxin**"], ["Onset", "**1–6 hours**", "**8–16 hours**"], ["Main sign", "**Vomiting**", "**Watery diarrhea**, cramps"], ["Food", "**Fried rice**", "**Meat and vegetables**"], ["Course", "Resolves in **24 hours**", "Resolves in **24 hours**"]], of:"Condition"},
    {t:"prose", text:"The diarrheal toxins are **hemolysin BL, non-hemolytic enterotoxin** and **cytotoxin K**. They stimulate **adenylate cyclase**, so **cAMP** rises in the intestinal epithelium and **fluid is secreted** into the lumen."},
    {t:"note", label:"Corrected · Jawetz", text:"The trans calls the emetic toxin a superantigen. Cereulide is a small ring-shaped peptide that triggers vomiting through the vagus nerve. Superantigens are toxins such as TSST-1."},
    {t:"case", label:"Question", prompt:"Two hours after eating reheated fried rice, a student vomits many times. Why did reheating not help?", answer:"Cereulide is heat-stable", rationale:"It was already in the rice."},
    {t:"case", label:"Why?", prompt:"1. Why is fried rice the typical food? 2. Why does the diarrheal type take longer?", answer:"1. Cooked rice is left at room temperature. Surviving spores germinate and make toxin. 2. The bacteria must first make toxin in the gut."}
  ]},
  { id:"mB10-s8", title:"VIII. Bacillus cereus: Other Disease and Other Species", blocks:[
    {t:"figure", slot:"mB10-f9", label:"Figure No. 9", caption:"Clinical manifestations of B. cereus", describes:"Emetic and diarrheal gastroenteritis, eye infection, and severe pneumonia, shunt infection, endocarditis and meningitis."},
    {t:"checks", label:"Diagram 1", title:"Outside the gut", items:[{t:"**Eye infection**", sub:"Severe **keratitis, endophthalmitis, panophthalmitis** after **trauma** or a contaminated **contact lens**. Rapid loss of the eye"}, {t:"**Systemic infection**", sub:"Rare. IV catheter, CNS shunt, endocarditis, bacteremia, meningitis, severe pneumonia"}]},
    {t:"prose", text:"The figure lists **clindamycin and vancomycin** for eye infection. **Keratitis** is infection of the cornea. **Endophthalmitis** is infection inside the eye. **Panophthalmitis** involves the whole eye."},
    {t:"table", title:"Other Bacillus species", head:["Species", "Point"], rows:[["***B. subtilis***", "Rare **opportunistic** infection"], ["***B. thuringiensis***", "**Insect pathogen**. Rarely infects humans"], ["***B. mycoides***", "**Nonpathogenic**, saprophytic"]], noFolders:true, widths:[38, 62], pad:"snug"},
    {t:"prose", text:"A **saprophyte** lives on dead matter."},
    {t:"figure", slot:"mB10-f10", label:"Figure No. 10", caption:"B. subtilis", describes:"Gram-positive rods."},
    {t:"case", label:"Question", prompt:"A farmer is hit in the eye by a soil-covered branch. Within a day the eye is filled with pus. Which Bacillus is feared?", answer:"Bacillus cereus", rationale:"It can destroy the eye fast."},
    {t:"case", label:"Why?", prompt:"1. Why is penicillin a poor choice for B. cereus eye infection? 2. Why is B. thuringiensis useful in farming?", answer:"1. The bacterium makes a beta-lactamase. 2. Its protein toxin kills insects and is almost harmless to humans."}
  ]},
  { id:"mB10-s9", title:"IX. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["***Bacillus***: large Gram-positive rods, square ends, spores, catalase positive, grow in air.", "***B. anthracis***: nonmotile, nonhemolytic, capsule of **poly-D-glutamic acid**.", "**PA** binds. **EF** raises cAMP and causes edema. **LF** cuts MAPKK and causes necrosis.", "**Skin**: painless black eschar. **Lung**: widened mediastinum. **Gut**: bloody diarrhea.", "**Ciprofloxacin or doxycycline**, plus antitoxin in systemic disease.", "***B. cereus***: rice, vomiting in 1–6 hours. Meat, diarrhea in 8–16 hours."]}
  ]}
  ],
  summary: [
    "## I. The Genus Bacillus",
    "Large Gram-positive boxcar rods",
    "Spores do not swell the cell",
    "Catalase positive, grows in air",
    "## II. Bacillus anthracis: Morphology and Virulence",
    "Bamboo stick, nonmotile, nonhemolytic",
    "Capsule: poly-D-glutamic acid",
    "PA binds, EF raises cAMP, LF cuts MAPKK",
    "## III. Cutaneous Anthrax",
    "Papule, vesicle, ulcer, black eschar",
    "Painless malignant pustule",
    "## IV. Pulmonary Anthrax",
    "Wool sorter's disease",
    "Widened mediastinum, fatality up to 85%",
    "## V. Gastrointestinal Anthrax",
    "Infected undercooked meat",
    "Bloody diarrhea, ileum or cecum",
    "## VI. Anthrax: Treatment and Prevention",
    "Ciprofloxacin or doxycycline",
    "Antitoxin: raxibacumab, obiltoxaximab",
    "Vaccine uses protective antigen",
    "## VII. Bacillus cereus: Characteristics and Toxins",
    "Motile, beta-hemolytic, penicillin resistant",
    "Emetic: rice, 1–6 hours, heat-stable",
    "Diarrheal: meat, 8–16 hours, heat-labile",
    "## VIII. Bacillus cereus: Other Disease and Other Species",
    "Eye infection after trauma",
    "B. thuringiensis: insect pathogen"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"What is the shape of Bacillus species?", lvl:1, opts:["Cocci in clusters", "Curved rods", "Rods with square ends", "Club-shaped rods"], a:2, r:"They look like boxcars. (Sec. I)", w:["This is Staphylococcus", "This is Vibrio", "", "This is Corynebacterium"]},
    {q:"Where are the spores in the cell?", lvl:1, opts:["Always terminal and bulging", "Central or subterminal", "Outside the cell wall", "In the capsule"], a:1, r:"They do not swell the cell. (Sec. I)", w:["This suits Clostridium tetani", "", "They form inside", "They form in the cell"]},
    {q:"What is the catalase result of Bacillus?", lvl:1, opts:["Positive", "Negative", "Positive only in spores", "Not testable"], a:0, r:"It helps separate it from Clostridium. (Sec. I)", w:["", "This is typical of Clostridium", "It is a test of growing cells", "It is an easy test"]},
    {q:"Which trait separates B. cereus from B. anthracis?", lvl:2, opts:["Gram stain", "Spore formation", "Catalase", "Motility"], a:3, r:"B. cereus is motile. (Sec. I)", w:["Both are positive", "Both form spores", "Both are positive", ""]},
    {q:"What is the capsule of B. anthracis made of?", lvl:1, opts:["Hyaluronic acid", "Poly-D-glutamic acid", "Polysaccharide of glucose", "Mycolic acid"], a:1, r:"It is antiphagocytic. (Sec. II)", w:["This is Streptococcus pyogenes", "", "This is not the lecture answer", "This is a wall lipid"]},
    {q:"What is the action of edema factor?", lvl:1, opts:["Adenylate cyclase", "Zinc metalloprotease", "Receptor binding only", "ADP-ribosylation of EF-2"], a:0, r:"cAMP rises. (Sec. II)", w:["", "This is lethal factor", "This is protective antigen", "This is diphtheria toxin"]},
    {q:"What does lethal factor cut?", lvl:1, opts:["Desmoglein-1", "Elongation factor 2", "Immunoglobulin G", "MAPKK"], a:3, r:"It is a zinc metalloprotease. (Sec. II)", w:["This is exfoliative toxin", "This is diphtheria toxin", "This is a bacterial protease", ""]},
    {q:"Which pair forms edema toxin?", lvl:2, opts:["PA and LF", "EF and LF", "PA and EF", "LF and capsule"], a:2, r:"PA is the binding part. (Sec. II)", w:["This is lethal toxin", "They cannot enter without PA", "", "The capsule is not a toxin"]},
    {q:"What is the job of protective antigen?", lvl:2, opts:["Carry toxins into cells", "Protect the host from infection", "Raise cAMP in cells", "Coat the bacterium"], a:0, r:"It binds the host cell. (Sec. II)", w:["", "It serves the bacterium", "This is edema factor", "This is the capsule"]},
    {q:"What is the first lesion of cutaneous anthrax?", lvl:1, opts:["Black eschar", "Honey-colored crust", "Deep abscess", "Painless papule"], a:3, r:"A vesicle follows. (Sec. III)", w:["This comes last", "This is impetigo", "This is not typical", ""]},
    {q:"What is the late lesion called?", lvl:1, opts:["Carbuncle", "Malignant pustule", "Chancre", "Gumma"], a:1, r:"It has a black eschar. (Sec. III)", w:["This is staphylococcal", "", "This is syphilis", "This is late syphilis"]},
    {q:"Which factor explains the wide swelling around the ulcer?", lvl:2, opts:["Lethal factor", "Capsule", "Edema factor", "Spore coat"], a:2, r:"Raised cAMP moves fluid out. (Sec. III)", w:["It causes necrosis", "It blocks phagocytosis", "", "It gives resistance"]},
    {q:"Who is at risk of cutaneous anthrax?", lvl:1, opts:["Cattle handlers", "People with acne", "Contact lens users", "Newborns in intensive care"], a:0, r:"Spores live in soil and on animals. (Sec. III)", w:["", "This is Cutibacterium", "This is B. cereus", "This is not typical"]},
    {q:"What is another name for pulmonary anthrax?", lvl:1, opts:["Farmer's lung", "Wool sorter's disease", "Legionnaires disease", "Whooping cough"], a:1, r:"Wool can carry spores. (Sec. IV)", w:["This is hypersensitivity pneumonitis", "", "This is Legionella", "This is Bordetella"]},
    {q:"What is seen on the chest X-ray?", lvl:1, opts:["Upper lobe cavity", "Lobar consolidation", "Widened mediastinum", "Bilateral hilar calcium"], a:2, r:"The lymph nodes are involved. (Sec. IV)", w:["This is tuberculosis", "This is typical pneumonia", "", "This is not typical"]},
    {q:"What carries spores from the alveoli to the nodes?", lvl:2, opts:["Neutrophils", "Red blood cells", "Mast cells", "Macrophages"], a:3, r:"Spores germinate in the nodes. (Sec. IV)", w:["They are not the carrier here", "They do not engulf", "They act in allergy", ""]},
    {q:"What size are the inhaled spores?", lvl:1, opts:["50–100 µm", "0.01 µm", "500 µm", "1–5 µm"], a:3, r:"Small size lets them reach the alveoli. (Sec. IV)", w:["They would be trapped in the nose", "This is smaller than many viruses", "This is visible to the eye", ""]},
    {q:"How is gastrointestinal anthrax acquired?", lvl:1, opts:["Infected undercooked meat", "Reheated fried rice", "Inhaled wool dust", "A cut in the skin"], a:0, r:"Ulcers form in the gut. (Sec. V)", w:["", "This is B. cereus", "This is pulmonary", "This is cutaneous"]},
    {q:"Where are the ulcers of the intestinal form?", lvl:2, opts:["Duodenal bulb", "Terminal ileum or cecum", "Rectum only", "Lower esophagus"], a:1, r:"Bloody diarrhea follows. (Sec. V)", w:["This is peptic ulcer", "", "This is not typical", "This is reflux"]},
    {q:"Which drug is first line for anthrax?", lvl:1, opts:["Metronidazole", "Isoniazid", "Ciprofloxacin", "Nitrofurantoin"], a:2, r:"Doxycycline is the other. (Sec. VI)", w:["It is for anaerobes", "It is for tuberculosis", "", "It is for cystitis"]},
    {q:"What is raxibacumab?", lvl:2, opts:["A live vaccine", "An antitoxin", "A fluoroquinolone", "A macrolide"], a:1, r:"It is used in systemic anthrax. (Sec. VI)", w:["It is an antibody", "", "This is ciprofloxacin", "This is erythromycin"]},
    {q:"What is the anthrax vaccine based on?", lvl:1, opts:["Lethal factor alone", "The whole spore coat", "The capsule only", "Protective antigen"], a:3, r:"Antibody stops toxin entry. (Sec. VI)", w:["It is not the base", "It is not the base", "It is not the base", ""]},
    {q:"Which toxin causes the emetic type?", lvl:1, opts:["Cereulide", "Hemolysin BL", "Cytotoxin K", "Cholera toxin"], a:0, r:"It is heat-stable. (Sec. VII)", w:["", "This is diarrheal", "This is diarrheal", "This is Vibrio"]},
    {q:"What food is linked to the emetic type?", lvl:1, opts:["Canned meat", "Raw oysters", "Fried rice", "Soft cheese"], a:2, r:"Cooked rice is left warm. (Sec. VII)", w:["This suggests other organisms", "This is Vibrio", "", "This is Listeria"]},
    {q:"What is the onset of the diarrheal type?", lvl:2, opts:["1–6 hours", "8–16 hours", "5–10 minutes", "3–5 days"], a:1, r:"The toxin is made in the gut. (Sec. VII)", w:["This is the emetic type", "", "This is too short", "This is too long"]},
    {q:"How do B. cereus colonies look on blood agar?", lvl:2, opts:["Small, golden, raised", "Black with halos", "Flat, beta-hemolytic", "Nonhemolytic, sticky"], a:2, r:"They are large and spreading. (Sec. VII)", w:["This is S. aureus", "This is C. diphtheriae on Tinsdale", "", "This is B. anthracis"]},
    {q:"Which species is an insect pathogen?", lvl:1, opts:["B. thuringiensis", "B. subtilis", "B. mycoides", "B. cereus"], a:0, r:"It rarely infects humans. (Sec. VIII)", w:["", "It is a rare opportunist", "It is saprophytic", "It causes food poisoning"]},
    {q:"Which eye disease can B. cereus cause?", lvl:1, opts:["Glaucoma", "Cataract", "Color blindness", "Endophthalmitis"], a:3, r:"It follows trauma. (Sec. VIII)", w:["This is high eye pressure", "This is a cloudy lens", "This is inherited", ""]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A slaughterhouse worker has a painless black sore on the hand with large swelling. Gram stain shows large Gram-positive rods. What is the first-line drug?", lvl:3, opts:["Penicillin V for 3 days", "Ciprofloxacin", "Clindamycin cream", "Metronidazole"], a:1, r:"This is cutaneous anthrax. (Sec. III)", w:["This is not the lecture choice", "", "This is not enough", "It is for anaerobes"]},
    {q:"A postal worker has fever, chest pain and shock 3 days after opening a letter with powder. X-ray shows a wide mediastinum. What is the infecting form?", lvl:4, opts:["Vegetative rod", "Free toxin", "Capsule fragment", "Spore"], a:3, r:"Spores of 1–5 µm reach the alveoli. (Sec. IV)", w:["It dies in dry powder", "It is made in the body", "It is not infective", ""]},
    {q:"The same patient is on ciprofloxacin but worsens. What should be added for the toxin?", lvl:4, opts:["Obiltoxaximab", "Isotretinoin", "Diphtheria antitoxin", "Vitamin K"], a:0, r:"It binds protective antigen. (Sec. VI)", w:["", "This is for acne", "It is for another toxin", "It has no effect"]},
    {q:"Ten people eat fried rice at noon. At 2 PM seven of them vomit. Which organism is most likely?", lvl:3, opts:["Salmonella", "Vibrio cholerae", "B. cereus", "Clostridium perfringens"], a:2, r:"The incubation is 1–6 hours. (Sec. VII)", w:["Onset is 6 to 48 hours", "It gives rice-water stool", "", "It gives diarrhea after 8 to 16 hours"]},
    {q:"A cook asks if boiling yesterday's rice again will remove the risk. What is the best answer?", lvl:4, opts:["Yes, all toxin is destroyed", "Yes, if salt is added", "No, the toxin survives", "No, because boiling makes spores"], a:2, r:"Chill rice soon after cooking. (Sec. VII)", w:["Cereulide is heat-stable", "Salt does not destroy it", "", "It does not"]},
    {q:"A group eats beef stew at 7 AM. At 5 PM they have cramps and watery diarrhea with no vomiting. Which toxin type?", lvl:3, opts:["Heat-stable cereulide", "TSST-1", "Edema toxin", "Heat-labile enterotoxin"], a:3, r:"Onset is 10 hours. (Sec. VII)", w:["This gives early vomiting", "This gives shock", "This is anthrax", ""]},
    {q:"A contact lens user has a painful eye that becomes cloudy in 1 day. Culture shows motile, hemolytic Gram-positive rods. What is it?", lvl:3, opts:["B. cereus", "B. anthracis", "C. diphtheriae", "C. acnes"], a:0, r:"It destroys the eye fast. (Sec. VIII)", w:["", "It is nonmotile and nonhemolytic", "It is not a usual cause here", "It grows slowly"]},
    {q:"After eating meat from a sick cow, a man has a mouth ulcer, neck swelling and trouble swallowing. Which form?", lvl:3, opts:["Pulmonary anthrax", "Oropharyngeal anthrax", "Cutaneous anthrax", "Respiratory diphtheria"], a:1, r:"The cervical nodes are swollen. (Sec. V)", w:["It involves the mediastinum", "", "It involves the skin", "It gives an adherent membrane"]},
    {q:"A mutant B. anthracis makes no protective antigen. What will happen in an infected animal?", lvl:4, opts:["More edema than usual", "Little toxin damage", "More necrosis than usual", "No capsule"], a:1, r:"EF and LF need PA to enter. (Sec. II)", w:["EF cannot enter", "", "LF cannot enter", "The capsule is separate"]},
    {q:"A cow dies of anthrax on a farm. What should be done first?", lvl:3, opts:["Open it to find the cause", "Sell the meat at once", "Dispose of the carcass safely", "Leave it in the field"], a:2, r:"Then vaccinate the herd. (Sec. VI)", w:["This spreads spores", "It is infective", "", "Spores contaminate soil"]},
    {q:"A blood culture shows Gram-positive rods with spores that grow well in air. The laboratory suspects Clostridium. What is wrong?", lvl:3, opts:["Clostridium is anaerobic", "Clostridium has no spores", "Clostridium is a coccus", "Clostridium is Gram-negative"], a:0, r:"Growth in air points to Bacillus. (Sec. I)", w:["", "It has spores", "It is a rod", "It is Gram-positive"]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why is protective antigen essential?", lvl:2, opts:["It kills cells by itself", "It feeds the bacteria", "It makes spores", "It lets the toxins enter"], a:3, r:"Pattern: why item. The name comes from its use in the vaccine. (Sec. II)", w:["It only binds", "It is not a nutrient", "It does not", ""]},
    {q:"Why does edema factor cause swelling?", lvl:2, opts:["Vessels are cut open", "cAMP rises", "Fibrin is dissolved", "Antibody is lost"], a:1, r:"Pattern: why item. It is an adenylate cyclase. (Sec. II)", w:["This is not the action", "", "This is staphylokinase", "This is not the action"]},
    {q:"Why is pulmonary anthrax not a true pneumonia?", lvl:2, opts:["The bacteria do not reach the lung", "It affects only the skin", "The airway has no macrophages", "Nodes are the main site"], a:3, r:"Pattern: why item. Germination occurs in mediastinal nodes. (Sec. IV)", w:["Spores reach the alveoli", "This is cutaneous", "It has them", ""]},
    {q:"All describe B. anthracis except", lvl:3, opts:["Motile", "Capsule of poly-D-glutamic acid", "Nonhemolytic on blood agar", "Bamboo stick appearance"], a:0, r:"Pattern: negative stem. It is nonmotile. (Sec. II)", w:["", "True", "True", "True"]},
    {q:"Which pair is mismatched?", lvl:3, opts:["Diarrheal, heat-labile", "Emetic, fried rice", "Emetic, 8–16 hours", "Diarrheal, meat"], a:2, r:"Pattern: negative stem. Emetic onset is 1–6 hours. (Sec. VII)", w:["Correct pair", "Correct pair", "", "Correct pair"]},
    {q:"Why is the emetic type so rapid?", lvl:2, opts:["The bacteria divide faster in the stomach", "The spores burst in saliva", "The toxin is injected", "The toxin is preformed"], a:3, r:"Pattern: why item. No growth in the gut is needed. (Sec. VII)", w:["Acid slows them", "They do not", "It is eaten", ""]},
    {q:"Why does Bacillus survive drying in soil?", lvl:2, opts:["It forms spores", "It has a thick capsule", "It lives inside worms", "It grows without water"], a:0, r:"Pattern: why item. Spores also resist heat and disinfectants. (Sec. I)", w:["", "Only one species has it", "It is free in soil", "It is dormant"]},
    {q:"Which feature favors anthrax over a furuncle?", lvl:3, opts:["Pus in the center", "Hair follicle origin", "No pain", "Clusters of cocci"], a:2, r:"Pattern: one discriminator. Anthrax has a black eschar. (Sec. III)", w:["This is a furuncle", "This is a furuncle", "", "This is S. aureus"]},
    {q:"Which is NOT a treatment for anthrax?", lvl:3, opts:["Doxycycline", "Isotretinoin", "Clindamycin", "Raxibacumab"], a:1, r:"Pattern: negative stem. Isotretinoin is for acne. (Sec. VI)", w:["It is first line", "", "It is added", "It is an antitoxin"]},
    {q:"Which toxin series is correct?", lvl:3, opts:["EF, metalloprotease", "LF, metalloprotease", "PA, adenylate cyclase", "LF, receptor binding"], a:1, r:"Pattern: series. Learn PA, EF and LF as one table. (Sec. II)", w:["EF is a cyclase", "", "PA binds", "LF is an enzyme"]},
    {q:"Which statement is correct?", lvl:3, opts:["B. mycoides is nonpathogenic", "B. subtilis causes wool sorter's disease", "B. thuringiensis causes rice poisoning", "B. cereus is nonmotile"], a:0, r:"Pattern: true statement. It is a saprophyte. (Sec. VIII)", w:["", "This is B. anthracis", "This is B. cereus", "It is motile"]}
  ]}
  ],
  match: [
    {id:"mB10-mt1", title:"Toxin part to action", left:"Part", right:"Action", pairs:[["Protective antigen", "Binds the host cell", "Entry"], ["Edema factor", "Raises cAMP", "Swelling"], ["Lethal factor", "Cuts MAPKK", "Necrosis"], ["Cereulide", "Triggers vomiting", "Heat-stable"], ["Hemolysin BL", "Causes watery diarrhea", "Heat-labile"]]},
    {id:"mB10-mt2", title:"Form of anthrax to clue", left:"Form", right:"Clue", pairs:[["Cutaneous", "Painless black eschar", "Malignant pustule"], ["Pulmonary", "Widened mediastinum", "Wool sorter's disease"], ["Intestinal", "Bloody diarrhea", "Terminal ileum"], ["Oropharyngeal", "Mouth ulcer with swollen neck", "Dysphagia"]]},
    {id:"mB10-mt3", title:"Species to point", left:"Species", right:"Point", pairs:[["B. cereus", "Food poisoning", "Motile"], ["B. thuringiensis", "Insect pathogen", "Farming"], ["B. mycoides", "Nonpathogenic", "Saprophyte"], ["B. subtilis", "Rare opportunist", "Weak host"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|mB10", value:{title:"B10 · Bacillus cereus and Bacillus anthracis", tables:[
  {title:"Anthracis or cereus", head:["Feature", "B. anthracis", "B. cereus"], rows:[["**Motility**", "Nonmotile", "Motile"], ["**Hemolysis**", "None", "Beta"], ["**Penicillin**", "Susceptible", "Resistant"], ["**Disease**", "Anthrax", "Food poisoning, eye"]]},
  {title:"Forms of anthrax", head:["Form", "Clue"], rows:[["**Cutaneous**", "Painless black eschar"], ["**Pulmonary**", "Widened mediastinum"], ["**Gastrointestinal**", "Bloody diarrhea after meat"]]},
  {title:"B. cereus food poisoning", head:["Type", "Food", "Onset"], rows:[["**Emetic**", "Fried rice", "1–6 hours"], ["**Diarrheal**", "Meat, vegetables", "8–16 hours"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
