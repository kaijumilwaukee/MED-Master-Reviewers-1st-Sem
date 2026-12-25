// MIC20 1st Sem M7 Bacterial Physiology
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "m7", short: "M7 · Bacterial Physiology",
  meta: "Module 7 · Dr. Ma. Charissa Allanigue · July 10, 2026",
  look: "vivid",
  sections: [
  { id:"m7-s1", title:"I. Overview: Prokaryotes and Physiology", blocks:[
    {t:"note", label:"Source note", text:"Built from Module 7 of the trans, based on the discussion of Dr. Allanigue (July 10, 2026). Corrections are checked against Jawetz, Melnick and Adelberg's Medical Microbiology."},
    {t:"prose", text:"**Bacterial physiology** is the study of how a bacterium works. It covers structure-function relationships, metabolism, growth, reproduction, adaptation and the **response to environmental changes**."},
    {t:"figure", slot:"m7-f1", label:"Figure No. 1", caption:"A prokaryotic cell", describes:"Labels: pili, plasmid, capsule, cell wall, plasma membrane, nucleoid, ribosomes, cytoplasm and flagellum."},
    {t:"checks", label:"Diagram 1", title:"All bacteria are prokaryotes. They have no", items:[{t:"**Nucleus**", sub:"DNA lies in the nucleoid"}, {t:"**Mitochondria**", sub:"The membrane makes the energy"}, {t:"**Golgi apparatus**"}, {t:"**Endoplasmic reticulum**"}]},
    {t:"head", text:"Why it matters", lvl:1},
    {t:"list", items:["**Correct media selection**", "**Interpretation of biochemical reactions**", "**Antibiotic susceptibility testing**", "**Identification of pathogens**", "**Detection of resistance mechanisms**"]},
    {t:"case", label:"Why?", prompt:"1. Why does a clinician need bacterial physiology? 2. Why can bacteria make ATP without mitochondria?", answer:"1. It decides which medium grows the organism, how tests are read and which drug will work. 2. Their electron transport chain is in the cytoplasmic membrane."}
  ]},
  { id:"m7-s2", title:"II. Cytoplasmic Membrane", blocks:[
    {t:"checks", label:"Diagram 1", title:"Functions of the cytoplasmic membrane", items:[{t:"**Selective permeability**"}, {t:"**Energy generation**", sub:"Electron transport chain and ATP synthesis"}, {t:"**Transport of nutrients**"}, {t:"**Biosynthesis of phospholipids**"}]},
    {t:"prose", text:"The bacterial membrane has **no sterols**, except in ***Mycoplasma***."},
    {t:"case", label:"Question", prompt:"The bacterial membrane has no sterols. What is the clinical significance?", answer:"Polymyxins can damage the bacterial membrane", rationale:"They act like detergents on membrane phospholipids."},
    {t:"note", label:"AI explains", text:"**Polymyxins** such as colistin bind the lipid A of gram-negative bacteria and disrupt the membrane. Human membranes contain cholesterol and little negative charge outside, so they are affected less, though kidney toxicity still occurs."},
    {t:"case", label:"Why?", prompt:"1. Why do antifungals that target sterols fail against most bacteria? 2. Why does membrane damage kill the cell fast?", answer:"1. Most bacteria have no sterols in their membrane, so the target is missing. 2. The cell loses its ion gradient, so ATP synthesis and transport stop."}
  ]},
  { id:"m7-s3", title:"III. Ribosomes and Antibiotic Targets", blocks:[
    {t:"prose", text:"**Ribosomes** are the site of **protein synthesis** and the target of specific antibiotics."},
    {t:"figure", slot:"m7-f2", label:"Figure No. 2", caption:"Prokaryotic and eukaryotic ribosomes", describes:"Prokaryotic: 50S and 30S form 70S. Eukaryotic: 60S and 40S form 80S."},
    {t:"table", title:"Prokaryotic vs eukaryotic ribosomes", head:["Feature", "Prokaryotic", "Eukaryotic"], rows:[["Whole ribosome (key)", "**70S**", "**80S**"], ["Large subunit", "**50S** (5S and 23S rRNA, 34 proteins)", "**60S** (5S, 5.8S and 28S rRNA, 50 proteins)"], ["Small subunit", "**30S** (16S rRNA, 21 proteins)", "**40S** (18S rRNA, 33 proteins)"]], of:"Agent"},
    {t:"note", label:"Corrected · Jawetz", text:"The bullets of the trans swap the subunits. They give 50S and 30S to eukaryotes and 60S and 40S to prokaryotes. The trans's own Figure No. 2 is right: prokaryotes have 50S and 30S. **S** is the Svedberg unit of sedimentation, so the numbers do not add up."},
    {t:"table", title:"Ribosome inhibitors", head:["50S inhibitors", "30S inhibitors"], rows:[["**Macrolides**", "**Aminoglycosides**"], ["**Chloramphenicol**", "**Tetracyclines**"], ["**Clindamycin**", ""], ["**Linezolid**", ""]], noFolders:true, widths:[50, 50], pad:"snug"},
    {t:"case", label:"Question", prompt:"A patient takes doxycycline, a tetracycline. Which ribosomal subunit is blocked?", answer:"30S", rationale:"Aminoglycosides also act here."},
    {t:"case", label:"Why?", prompt:"1. Why can these drugs kill bacteria and spare the patient? 2. Why may some ribosome drugs still cause toxicity?", answer:"1. Human cells use 80S ribosomes, which these drugs bind poorly. 2. Mitochondrial ribosomes resemble bacterial ones, so high or long exposure can affect them."}
  ]},
  { id:"m7-s4", title:"IV. ATP Generation and Fermentation", blocks:[
    {t:"table", title:"Aerobic vs anaerobic respiration", head:["Feature", "Aerobic", "Anaerobic"], rows:[["Final electron acceptor (key)", "**Oxygen**", "**Nitrate, sulfate, carbon dioxide**"], ["Oxygen", "**Required**", "**Not required**"], ["ATP yield", "**Highest**", "Lower"], ["Examples", "***Pseudomonas***, ***Mycobacterium tuberculosis***", "***Escherichia coli***, ***Salmonella***"]], of:"Agent"},
    {t:"head", text:"Fermentation", lvl:1},
    {t:"prose", text:"**Fermentation** has no electron transport chain. ATP comes from substrate-level phosphorylation. The products are **acids, alcohols and gas**."},
    {t:"flow", label:"Diagram 1", title:"Carbohydrate fermentation test", nodes:[{t:"Bacteria ferment glucose"}, {t:"Acid forms"}, {t:"Color changes", sub:"Red to yellow in the figure"}]},
    {t:"figure", slot:"m7-f3", label:"Figure No. 3", caption:"Carbohydrate fermentation test", describes:"A: yellow, acid. A/G: yellow with gas in the small tube. Control: red, no fermentation."},
    {t:"case", label:"Question", prompt:"A tube turns yellow and a bubble appears in the inner tube. How is this read?", answer:"Acid and gas production", rationale:"The organism ferments the sugar."},
    {t:"case", label:"Why?", prompt:"1. Why does aerobic respiration give the most ATP? 2. Why does the indicator change color?", answer:"1. Oxygen is the strongest electron acceptor, so the full electron transport chain can run. 2. Fermentation makes acid, which lowers the pH of the medium."}
  ]},
  { id:"m7-s5", title:"V. Growth Requirements", blocks:[
    {t:"table", title:"Nutrients", head:["Group", "Members"], rows:[["**Macronutrients**", "Carbon, nitrogen, hydrogen, oxygen, sulfur, phosphorus"], ["**Micronutrients**", "Iron, magnesium, calcium, manganese, zinc, copper"]], noFolders:true, widths:[32, 68], pad:"snug", caption:"Other needs listed in the trans: water, temperature, pH, osmotic pressure and oxygen."},
    {t:"prose", text:"Some bacteria cannot make vitamins, amino acids, purines or pyrimidines. They need **enrichment media** that supply them."},
    {t:"prose", text:"**Fastidious organisms** have **complex nutritional and environmental requirements**."},
    {t:"table", title:"Fastidious organisms and media", head:["Organism", "Medium"], rows:[["***Haemophilus influenzae***", "**Chocolate agar**, which gives **X and V factors**"], ["***Neisseria gonorrhoeae***", "**Chocolate agar**"], ["***Legionella***", "**Buffered charcoal yeast agar**"]], noFolders:true, widths:[45, 55], pad:"snug"},
    {t:"note", label:"AI explains", text:"**X factor** is hemin and **V factor** is NAD. Heating blood breaks the red cells and releases both, which is why chocolate agar works."},
    {t:"table", title:"Temperature classes", head:["Class", "Range"], rows:[["**Psychrophiles**", "0–20°C"], ["**Mesophiles**", "20–45°C"], ["**Thermophiles**", "45–80°C"]], noFolders:true, widths:[50, 50], pad:"snug", caption:"Human pathogens are mesophiles, since body temperature is 37°C."},
    {t:"list", items:["**pH**: most pathogens grow at **6.5 to 7.5**.", "**Osmotic pressure**: most need **isotonic** conditions. ***Staphylococcus*** is the exception and tolerates **high salt**, as in mannitol salt agar."]},
    {t:"case", label:"Question", prompt:"A sputum culture on blood agar is negative, but Legionella is suspected. Which medium is needed?", answer:"Buffered charcoal yeast agar", rationale:"Legionella is fastidious."},
    {t:"case", label:"Why?", prompt:"1. Why does mannitol salt agar select for Staphylococcus? 2. Why does H. influenzae not grow well on plain blood agar?", answer:"1. The high salt stops most other bacteria, but Staphylococcus tolerates it. 2. V factor stays locked inside the intact red cells."}
  ]},
  { id:"m7-s6", title:"VI. Oxygen Requirements", blocks:[
    {t:"prose", text:"Aerobic metabolism makes **reactive oxygen species (ROS)**: superoxide, hydrogen peroxide and hydroxyl radicals. Bacteria need enzymes such as **superoxide dismutase, catalase and peroxidase** to remove them."},
    {t:"table", title:"Oxygen classes", head:["Class", "Need for oxygen", "Examples"], rows:[["**Obligate aerobes**", "**Required**", "***Pseudomonas aeruginosa***, ***Mycobacterium tuberculosis***"], ["**Facultative anaerobes**", "**Optional**", "***Escherichia coli***, ***Staphylococcus aureus***"], ["**Obligate anaerobes**", "**Toxic**. They lack protective enzymes", "***Clostridium***, ***Bacteroides***"], ["**Microaerophiles**", "**Low** oxygen required", "***Campylobacter jejuni***, ***Helicobacter pylori***"]], noFolders:true, widths:[28, 32, 40], pad:"snug"},
    {t:"case", label:"Question", prompt:"A bacterium grows with or without oxygen. Which class is it?", answer:"Facultative anaerobe", rationale:"Escherichia coli and Staphylococcus aureus are examples."},
    {t:"case", label:"Why?", prompt:"1. Why does oxygen kill Clostridium? 2. Why does tuberculosis often settle in the upper lung?", answer:"1. It lacks superoxide dismutase, catalase and peroxidase, so ROS build up. 2. It is an obligate aerobe, and the upper lobes have high oxygen tension."}
  ]},
  { id:"m7-s7", title:"VII. Bacterial Growth and the Growth Curve", blocks:[
    {t:"prose", text:"Bacteria multiply by **binary fission**: one cell divides into two. It is **rapid** in ***E. coli*** and **slow** in ***M. tuberculosis***."},
    {t:"figure", slot:"m7-f4", label:"Figure No. 4", caption:"Binary fission", describes:"DNA is copied, the membrane elongates, a cross wall forms and two daughter cells separate."},
    {t:"case", label:"Question", prompt:"What test is used to detect M. tuberculosis?", answer:"GeneXpert", rationale:"It is a rapid nucleic acid test, so there is no need to wait for a slow culture."},
    {t:"figure", slot:"m7-f5", label:"Figure No. 5", caption:"The bacterial growth curve", describes:"Lag, log, stationary and death phases."},
    {t:"table", title:"Phases of growth", head:["Phase", "What happens"], rows:[["**Lag**", "**Adaptation**. No increase in cell number. High metabolic activity and protein synthesis"], ["**Log**", "**Rapid multiplication**. **Shortest generation time**. Highest metabolic activity. Most susceptible to antibiotics"], ["**Stationary**", "Nutrients are depleted and waste builds up. **Growth equals death**. Makes spores, secondary metabolites and virulence factors"], ["**Death**", "**Decline in viable cells**. **Autolysis** and loss of viability"]], noFolders:true, widths:[20, 80], pad:"snug"},
    {t:"case", label:"Question", prompt:"Penicillin is added to a broth while the bacteria double every 20 minutes. Which phase is this, and will it work?", answer:"Log phase, and it works best here", rationale:"Growing cells are building new wall."},
    {t:"case", label:"Why?", prompt:"1. Why does tuberculosis need months of treatment? 2. Why is the lag phase not a resting phase?", answer:"1. It divides slowly. Drugs act best on dividing cells, so it takes longer to kill all of them. 2. The cells are making enzymes and proteins they need for the new environment."}
  ]},
  { id:"m7-s8", title:"VIII. Genome and Plasmids", blocks:[
    {t:"prose", text:"The bacterial **genome** is a **single, circular chromosome** of **double-stranded DNA**, found in the **nucleoid**. Some bacteria also have **plasmids**."},
    {t:"prose", text:"**Plasmids** are **extrachromosomal DNA** that **replicate independently**. They may carry antibiotic resistance, virulence genes, toxins and metabolic enzymes."},
    {t:"figure", slot:"m7-f6", label:"Figure No. 6", caption:"Evolution of genomes", describes:"Gene acquisition adds plasmids, prophages and islands (PAIs, GEIs). Genome reduction follows deletions, rearrangements and mutations."},
    {t:"case", label:"Question", prompt:"A bacterium loses a circle of DNA and becomes sensitive to an antibiotic. What did it lose?", answer:"A plasmid", rationale:"Plasmids often carry resistance genes."},
    {t:"case", label:"Why?", prompt:"1. Why is plasmid resistance worse for a ward than a chromosomal mutation? 2. Why can a plasmid replicate by itself?", answer:"1. A plasmid can pass to other bacteria, even to other species. A mutation mostly passes to daughter cells. 2. It has its own origin of replication."}
  ]},
  { id:"m7-s9", title:"IX. Horizontal Gene Transfer, Transposons and Integrons", blocks:[
    {t:"prose", text:"**Horizontal gene transfer** moves genes between cells that are not parent and daughter. There are **three major mechanisms**."},
    {t:"table", title:"Three mechanisms", head:["Mechanism", "How DNA moves"], rows:[["**Transformation**", "**Uptake of naked DNA** from the surroundings"], ["**Transduction**", "Transfer by a **bacteriophage**, a virus of bacteria"], ["**Conjugation**", "**Direct transfer** between cells. **Most important in multidrug resistance (MDR)**"]], noFolders:true, widths:[30, 70], pad:"snug"},
    {t:"figure", slot:"m7-f7", label:"Figure No. 7", caption:"Horizontal gene transfer", describes:"A: conjugation through a pilus. B: transformation from a dead cell. C: transduction by a phage."},
    {t:"head", text:"Mobile genes", lvl:1},
    {t:"table", title:"Transposons vs integrons", head:["Feature", "Transposon", "Integron"], rows:[["Action (key)", "**Jumps** between chromosomes and plasmids", "**Captures resistance gene cassettes**"], ["Nickname", "**Jumping genes**", "None in the trans"], ["Importance", "Carries resistance and virulence genes", "**Hospital-acquired MDR** organisms"]], of:"Agent"},
    {t:"figure", slot:"m7-f8", label:"Figure No. 8", caption:"Transposon", describes:"The element leaves one site and inserts into another, which interrupts that DNA sequence."},
    {t:"figure", slot:"m7-f9", label:"Figure No. 9", caption:"Integron", describes:"A circular gene cassette is inserted into the array at the att site by the IntI enzyme."},
    {t:"case", label:"Question", prompt:"Naked DNA from dead bacteria is added to a live culture, and the live cells gain a capsule. What is this?", answer:"Transformation", rationale:"No phage or cell contact is needed."},
    {t:"case", label:"Why?", prompt:"1. Why is conjugation the main route of MDR? 2. Why can a transposon switch a gene off?", answer:"1. One plasmid can carry several resistance genes and pass all of them at once by direct contact. 2. It can insert inside the gene and break its sequence."}
  ]},
  { id:"m7-s10", title:"X. Bacterial Virulence", blocks:[
    {t:"prose", text:"**Virulence factors** are properties that help bacteria resist stressors, such as **antibiotics** and the **immune system**, so that they survive."},
    {t:"checks", label:"Diagram 1", title:"Examples of virulence factors", items:[{t:"**Biofilm formation**", sub:"A community of bacteria in a sticky matrix"}, {t:"**Capsule production**"}, {t:"**Spore formation**"}, {t:"**Toxin production**"}, {t:"**Quorum sensing**", sub:"Signals that tell bacteria how crowded they are"}, {t:"**Antibiotic resistance**"}, {t:"**Immune evasion**"}, {t:"**Persistent infection**", sub:"***Staphylococcus epidermidis***, ***Pseudomonas aeruginosa***"}]},
    {t:"case", label:"Question", prompt:"A catheter infection keeps coming back after antibiotics. S. epidermidis is grown each time. What explains this?", answer:"Biofilm on the catheter", rationale:"The biofilm shields bacteria from drugs and immune cells."},
    {t:"case", label:"Why?", prompt:"1. Why is an infected catheter often removed? 2. Why do bacteria wait for a quorum before making toxins?", answer:"1. Antibiotics reach bacteria in a biofilm poorly, so the surface must be taken out. 2. A small number would be cleared by the host. Many cells acting together can overcome it."}
  ]},
  { id:"m7-s11", title:"XI. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["Prokaryotic ribosome is **70S**: **50S and 30S**. Eukaryotic is **80S**.", "**50S**: macrolides, chloramphenicol, clindamycin, linezolid. **30S**: aminoglycosides, tetracyclines.", "**No sterols** in bacterial membranes except ***Mycoplasma***. **Polymyxins** damage the membrane.", "Fermentation: no electron transport chain, **substrate-level phosphorylation**.", "***Legionella***: buffered charcoal yeast agar. ***H. influenzae***: chocolate agar, X and V factors.", "**Log phase**: most susceptible to antibiotics. **Stationary phase**: spores and virulence factors.", "**Transformation** naked DNA, **transduction** phage, **conjugation** direct contact and MDR.", "**Transposons** jump. **Integrons** capture cassettes."]}
  ]}
  ],
  summary: [
    "## I. Overview: Prokaryotes and Physiology",
    "No nucleus, mitochondria, Golgi or endoplasmic reticulum",
    "Guides media, biochemical tests, susceptibility testing",
    "## II. Cytoplasmic Membrane",
    "Selective permeability, energy, transport, phospholipids",
    "No sterols except Mycoplasma",
    "Polymyxins damage the membrane",
    "## III. Ribosomes and Antibiotic Targets",
    "Prokaryotic: 70S, from 50S and 30S",
    "Eukaryotic: 80S, from 60S and 40S",
    "50S: macrolides, chloramphenicol, clindamycin, linezolid",
    "30S: aminoglycosides, tetracyclines",
    "## IV. ATP Generation and Fermentation",
    "Aerobic: oxygen is the final acceptor, highest ATP",
    "Anaerobic: nitrate, sulfate, carbon dioxide",
    "Fermentation: substrate-level phosphorylation, acids, alcohols, gas",
    "Glucose fermentation: acid, then color change",
    "## V. Growth Requirements",
    "Fastidious: complex requirements",
    "H. influenzae: X and V factors, chocolate agar",
    "Legionella: buffered charcoal yeast agar",
    "Mesophiles: 20–45°C",
    "Most pathogens: pH 6.5 to 7.5",
    "Staphylococcus: tolerates high salt",
    "## VI. Oxygen Requirements",
    "Obligate aerobes: Pseudomonas, M. tuberculosis",
    "Facultative: E. coli, S. aureus",
    "Obligate anaerobes: Clostridium, Bacteroides",
    "Microaerophiles: Campylobacter, Helicobacter",
    "## VII. Bacterial Growth and the Growth Curve",
    "Binary fission: fast in E. coli, slow in M. tuberculosis",
    "Lag: adaptation, no increase in number",
    "Log: fastest growth, most susceptible to antibiotics",
    "Stationary: growth equals death, spores",
    "Death: autolysis",
    "## VIII. Genome and Plasmids",
    "Single circular double-stranded DNA in the nucleoid",
    "Plasmids: extrachromosomal, replicate independently",
    "## IX. Horizontal Gene Transfer, Transposons and Integrons",
    "Transformation: naked DNA",
    "Transduction: bacteriophage",
    "Conjugation: direct transfer, main route of MDR",
    "Transposons: jumping genes",
    "Integrons: capture gene cassettes",
    "## X. Bacterial Virulence",
    "Biofilm, capsule, spore, toxin, quorum sensing",
    "Persistent infection: S. epidermidis, P. aeruginosa"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"Which structure is found in bacteria?", lvl:1, opts:["Nucleus", "Mitochondria", "Nucleoid", "Golgi apparatus"], a:2, r:"The DNA lies in the nucleoid. (Sec. I)", w:["Prokaryotes have none", "Prokaryotes have none", "", "Prokaryotes have none"]},
    {q:"Where is the electron transport chain of bacteria?", lvl:2, opts:["Cytoplasmic membrane", "Mitochondria", "Capsule", "Nucleoid"], a:0, r:"The membrane also makes ATP. (Sec. II)", w:["", "Bacteria have none", "It is a coating", "It holds DNA"]},
    {q:"Which bacterium has sterols in its membrane?", lvl:1, opts:["Escherichia coli", "Mycoplasma", "Pseudomonas", "Staphylococcus"], a:1, r:"It is the exception. (Sec. II)", w:["It has no sterols", "", "It has no sterols", "It has no sterols"]},
    {q:"Which drug group damages the bacterial membrane?", lvl:1, opts:["Macrolides", "Tetracyclines", "Aminoglycosides", "Polymyxins"], a:3, r:"They act like detergents. (Sec. II)", w:["They act on the 50S subunit", "They act on the 30S subunit", "They act on the 30S subunit", ""]},
    {q:"What is the size of the prokaryotic ribosome?", lvl:1, opts:["80S", "70S", "60S", "40S"], a:1, r:"It is made of 50S and 30S. (Sec. III)", w:["This is eukaryotic", "", "This is the large eukaryotic subunit", "This is the small eukaryotic subunit"]},
    {q:"Which drug is a 50S inhibitor?", lvl:1, opts:["Clindamycin", "Tetracycline", "Gentamicin", "Polymyxin"], a:0, r:"Macrolides, chloramphenicol and linezolid also act here. (Sec. III)", w:["", "It acts on 30S", "It is an aminoglycoside, 30S", "It acts on the membrane"]},
    {q:"Which drug group acts on the 30S subunit?", lvl:1, opts:["Macrolides", "Chloramphenicol", "Linezolid", "Aminoglycosides"], a:3, r:"Tetracyclines also act here. (Sec. III)", w:["They act on 50S", "It acts on 50S", "It acts on 50S", ""]},
    {q:"What is the final electron acceptor in aerobic respiration?", lvl:1, opts:["Nitrate", "Sulfate", "Oxygen", "Glucose"], a:2, r:"It gives the highest ATP yield. (Sec. IV)", w:["It is used in anaerobic respiration", "It is used in anaerobic respiration", "", "It is the fuel"]},
    {q:"How is ATP made in fermentation?", lvl:2, opts:["Oxidative phosphorylation", "Substrate-level phosphorylation", "Photophosphorylation", "ATP uptake from the host"], a:1, r:"There is no electron transport chain. (Sec. IV)", w:["It needs an electron transport chain", "", "It needs light", "This is not fermentation"]},
    {q:"What color change means acid in the figure of the fermentation test?", lvl:1, opts:["Red to yellow", "Yellow to blue", "Clear to black", "Blue to green"], a:0, r:"Acid lowers the pH. (Sec. IV)", w:["", "This is not shown", "This is not shown", "This is not shown"]},
    {q:"Which is a product of fermentation?", lvl:2, opts:["Oxygen", "Nitrate", "Alcohol", "Superoxide"], a:2, r:"Acids and gas are also made. (Sec. IV)", w:["It is not produced", "It is an electron acceptor", "", "It comes from aerobic metabolism"]},
    {q:"Which medium grows Legionella?", lvl:1, opts:["Mannitol salt agar with phenol red", "Chocolate agar", "Plain nutrient agar", "Buffered charcoal yeast agar"], a:3, r:"Legionella is a fastidious organism. (Sec. V)", w:["It is for Staphylococcus", "It is for Haemophilus and Neisseria", "Legionella is fastidious", ""]},
    {q:"Which factors does Haemophilus influenzae need?", lvl:1, opts:["A and B", "D and K", "H and O", "X and V"], a:3, r:"They are found in chocolate agar. (Sec. V)", w:["These are not growth factors here", "These are vitamins", "These are antigens", ""]},
    {q:"At what temperature range do mesophiles grow?", lvl:2, opts:["0–20°C", "45–80°C", "20–45°C", "80–100°C"], a:2, r:"Human pathogens are here. (Sec. V)", w:["These are psychrophiles", "These are thermophiles", "", "This is above the ranges listed"]},
    {q:"Which organism tolerates high salt?", lvl:1, opts:["Neisseria", "Staphylococcus", "Legionella", "Haemophilus"], a:1, r:"Mannitol salt agar uses this property. (Sec. V)", w:["It is fastidious", "", "It needs a special medium", "It needs X and V factors"]},
    {q:"Which pH suits most pathogens?", lvl:1, opts:["6.5 to 7.5", "1.5 to 3.0", "4.0 to 5.0", "9.0 to 10.0"], a:0, r:"It is close to neutral. (Sec. V)", w:["", "This is gastric acid", "This is too acidic for most", "This is too alkaline for most"]},
    {q:"Which bacterium is an obligate anaerobe?", lvl:1, opts:["Bacteroides", "Pseudomonas aeruginosa", "Escherichia coli", "Helicobacter pylori"], a:0, r:"Clostridium is the other example. (Sec. VI)", w:["", "It is an obligate aerobe", "It is facultative", "It is microaerophilic"]},
    {q:"Which enzyme do obligate anaerobes lack?", lvl:2, opts:["DNA polymerase", "RNA polymerase", "Lysozyme", "Catalase"], a:3, r:"They also lack superoxide dismutase and peroxidase. (Sec. VI)", w:["Every cell needs it", "Every cell needs it", "It is a host enzyme", ""]},
    {q:"Which bacterium is a microaerophile?", lvl:1, opts:["Mycobacterium tuberculosis", "Clostridium", "Campylobacter jejuni", "Staphylococcus aureus"], a:2, r:"It needs low oxygen. (Sec. VI)", w:["It is an obligate aerobe", "It is an obligate anaerobe", "", "It is facultative"]},
    {q:"How do bacteria multiply?", lvl:1, opts:["Mitosis", "Binary fission", "Budding", "Meiosis"], a:1, r:"One cell divides into two. (Sec. VII)", w:["It is in eukaryotic cells", "", "It is typical of yeasts", "It forms gametes"]},
    {q:"In which phase are bacteria most susceptible to antibiotics?", lvl:1, opts:["Log", "Lag", "Stationary", "Death"], a:0, r:"Generation time is shortest. (Sec. VII)", w:["", "There is no increase in number", "Growth equals death", "Cells are already dying"]},
    {q:"What happens in the lag phase?", lvl:2, opts:["Autolysis", "Adaptation", "Spore formation", "Fastest doubling"], a:1, r:"Metabolism and protein synthesis are high. (Sec. VII)", w:["This is the death phase", "", "This is the stationary phase", "This is the log phase"]},
    {q:"In which phase does growth equal death?", lvl:2, opts:["Log", "Lag", "Stationary", "Death"], a:2, r:"Nutrients are depleted. (Sec. VII)", w:["Growth is much higher than death", "There is little growth or death", "", "Death is higher than growth"]},
    {q:"What is extrachromosomal DNA called?", lvl:1, opts:["Nucleoid", "Ribosome", "Capsid", "Plasmid"], a:3, r:"It replicates independently. (Sec. VIII)", w:["It is the region of the chromosome", "It makes protein", "It is the coat of a virus", ""]},
    {q:"Which process uses a bacteriophage?", lvl:1, opts:["Transduction", "Transformation", "Conjugation", "Transposition"], a:0, r:"A phage is a virus of bacteria. (Sec. IX)", w:["", "It uses naked DNA", "It uses direct contact", "It moves genes inside the cell"]},
    {q:"Which process is most important in multidrug resistance?", lvl:1, opts:["Transformation", "Binary fission", "Transduction", "Conjugation"], a:3, r:"It transfers plasmids directly. (Sec. IX)", w:["It is less important here", "It is vertical transfer", "It is less important here", ""]},
    {q:"Which element captures resistance gene cassettes?", lvl:1, opts:["Transposon", "Prophage", "Integron", "Nucleoid"], a:2, r:"It is important in hospital-acquired MDR. (Sec. IX)", w:["It jumps between DNA sites", "It is a virus genome in the chromosome", "", "It holds the chromosome"]},
    {q:"What do bacteria use to sense how many they are?", lvl:1, opts:["Conjugation", "Quorum sensing", "Autolysis", "Fermentation"], a:1, r:"It is listed among the virulence factors. (Sec. X)", w:["It transfers DNA", "", "It breaks down the cell", "It makes ATP"]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A patient on an antibiotic that blocks the 50S subunit asks which it is. Which one fits?", lvl:3, opts:["Doxycycline, a tetracycline", "Azithromycin, a macrolide", "Gentamicin, an aminoglycoside", "Colistin, a polymyxin"], a:1, r:"Macrolides are 50S inhibitors. (Sec. III)", w:["It acts on 30S", "", "It acts on 30S", "It acts on the membrane"]},
    {q:"A drug stops growth of a gram-negative rod but not of human cells. It binds 16S rRNA. Where does it act?", lvl:4, opts:["50S subunit", "60S subunit", "40S subunit", "30S subunit"], a:3, r:"The 16S rRNA is in the 30S subunit. (Sec. III)", w:["It holds 5S and 23S rRNA", "It is in human ribosomes", "It holds 18S rRNA", ""]},
    {q:"An unknown rod turns the glucose tube yellow, with a bubble. What did it make?", lvl:3, opts:["Acid and gas", "Acid alone", "Gas alone", "Neither acid nor gas"], a:0, r:"Yellow means acid, and the bubble means gas. (Sec. IV)", w:["", "Then there would be no bubble", "The color would not change", "The tube would stay red"]},
    {q:"A swab from a urethral discharge shows gram-negative diplococci. Which medium should be used?", lvl:3, opts:["Mannitol salt agar", "Charcoal yeast agar", "Chocolate agar", "Plain nutrient agar"], a:2, r:"Neisseria gonorrhoeae is fastidious. (Sec. V)", w:["It is for Staphylococcus", "It is for Legionella", "", "The organism is fastidious"]},
    {q:"A deep wound with dead tissue and gas grows only in a jar without air. Which organism is likely?", lvl:3, opts:["Pseudomonas aeruginosa", "Clostridium", "Mycobacterium tuberculosis", "Staphylococcus aureus"], a:1, r:"Oxygen is toxic to obligate anaerobes. (Sec. VI)", w:["It needs oxygen", "", "It needs oxygen", "It would also grow in air"]},
    {q:"A gastric biopsy organism grows only when oxygen is reduced to a low level. Which class is it?", lvl:3, opts:["Obligate aerobe", "Obligate anaerobe", "Microaerophile", "Facultative anaerobe"], a:2, r:"Helicobacter pylori is the example. (Sec. VI)", w:["It needs normal oxygen", "It needs no oxygen", "", "It grows in both"]},
    {q:"A child with cough for a month needs a quick test for tuberculosis. Culture will take weeks. Which test helps?", lvl:4, opts:["GeneXpert", "Gram stain", "Glucose fermentation", "Mannitol salt agar"], a:0, r:"M. tuberculosis grows slowly. (Sec. VII)", w:["", "The organism stains poorly", "It is not used for this organism", "It is for Staphylococcus"]},
    {q:"A penicillin kills a fresh culture quickly but hardly affects a 5-day-old broth. Why?", lvl:4, opts:["The old cells have no ribosomes", "The old broth has more nutrients", "The old cells have become viruses", "The old cells are not dividing"], a:3, r:"Penicillin works best in the log phase. (Sec. VII)", w:["They still have them", "It has fewer", "This does not happen", ""]},
    {q:"Klebsiella in an ICU becomes resistant to four drugs in one week, as does E. coli in the next bed. What is the best explanation?", lvl:4, opts:["Four separate mutations in each", "Loss of the chromosome", "Autolysis of the bacteria", "Plasmid conjugation"], a:3, r:"One plasmid can carry many genes between species. (Sec. IX)", w:["This is very unlikely in a week", "The cell would die", "It ends the cell", ""]},
    {q:"DNase added to a culture stops gene transfer. Which process was it?", lvl:3, opts:["Transformation", "Transduction", "Conjugation", "Binary fission"], a:0, r:"Naked DNA is destroyed by DNase. (Sec. IX)", w:["", "The phage coat protects DNA", "DNA passes directly through contact", "DNA stays inside the cell"]},
    {q:"A patient with a prosthetic valve has repeated S. epidermidis infection. Which factor is most important?", lvl:3, opts:["Spore formation", "Tetanus toxin", "Biofilm formation", "Acid-fast wall"], a:2, r:"Biofilm on devices causes persistent infection. (Sec. X)", w:["Staphylococci do not form spores", "It is made by Clostridium tetani", "", "It is found in mycobacteria"]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why does Mycoplasma need sterols?", lvl:2, opts:["It has two walls", "It has no cell wall", "It lives in high salt", "It forms spores"], a:1, r:"Pattern: why item. Sterols make the membrane stronger. (Sec. II)", w:["It has none", "", "This is Staphylococcus", "It does not"]},
    {q:"Why do ribosome-blocking antibiotics spare human cells?", lvl:2, opts:["Human cells have no ribosomes at all", "Human cells do not make protein", "Human ribosomes are 70S", "Human ribosomes are 80S"], a:3, r:"Pattern: why item. The target differs. (Sec. III)", w:["They have 80S ribosomes", "They do", "This is prokaryotic", ""]},
    {q:"Why does fermentation yield little ATP?", lvl:2, opts:["It has no electron transport chain", "It uses too much oxygen for each glucose", "It occurs in mitochondria", "It destroys ribosomes"], a:0, r:"Pattern: why item. Only substrate-level phosphorylation works. (Sec. IV)", w:["", "It does not need oxygen", "Bacteria have none", "It does not"]},
    {q:"All inhibit the 50S subunit EXCEPT", lvl:3, opts:["Linezolid", "Tetracycline", "Clindamycin", "Chloramphenicol"], a:1, r:"Pattern: negative stem. Tetracyclines act on 30S. (Sec. III)", w:["It is a 50S inhibitor", "", "It is a 50S inhibitor", "It is a 50S inhibitor"]},
    {q:"Which pair is correct?", lvl:3, opts:["Staphylococcus, chocolate agar", "Haemophilus, mannitol salt agar", "Legionella, charcoal yeast agar", "Neisseria gonorrhoeae, plain agar"], a:2, r:"Pattern: series. Know organism and medium together. (Sec. V)", w:["It is matched with mannitol salt agar", "It needs chocolate agar", "", "It needs chocolate agar"]},
    {q:"Why is oxygen toxic to obligate anaerobes?", lvl:2, opts:["They cannot make protein", "They have no membrane", "They cannot remove ROS", "They have too much catalase"], a:2, r:"Pattern: why item. Protective enzymes are missing. (Sec. VI)", w:["They have ribosomes", "Every cell has one", "", "They lack it"]},
    {q:"Which statement about the lag phase is false?", lvl:3, opts:["Cell number doubles rapidly", "Protein synthesis is active", "Metabolic activity is high", "Cells adapt to the medium"], a:0, r:"Pattern: negative stem. Doubling belongs to the log phase. (Sec. VII)", w:["", "True", "True", "True"]},
    {q:"In which phase do Bacillus and Clostridium form spores?", lvl:3, opts:["Lag", "Log", "All phases equally", "Stationary"], a:3, r:"Pattern: integration with Module 5. Nutrients are depleted. (Sec. VII)", w:["Cells are adapting", "Nutrients are plenty", "Spores follow a lack of nutrients", ""]},
    {q:"Which is NOT horizontal gene transfer?", lvl:3, opts:["Transduction", "Binary fission", "Conjugation", "Transformation"], a:1, r:"Pattern: negative stem. Fission passes genes to daughter cells. (Sec. IX)", w:["It uses a phage", "", "It uses direct contact", "It uses naked DNA"]},
    {q:"Why are transposons called jumping genes?", lvl:2, opts:["They jump between patients", "They move between DNA sites", "They make bacteria motile", "They skip replication"], a:1, r:"Pattern: definition. They move between chromosomes and plasmids. (Sec. IX)", w:["Bacteria spread, not the gene alone", "", "Flagella do this", "They are copied with the DNA"]},
    {q:"Why does a biofilm make treatment fail?", lvl:2, opts:["The bacteria become viruses", "The bacteria lose their DNA", "Drugs reach the bacteria poorly", "The drug turns into a nutrient"], a:2, r:"Pattern: why item. The matrix also blocks immune cells. (Sec. X)", w:["This does not happen", "They still have it", "", "This is not the mechanism"]}
  ]}
  ],
  match: [
    {id:"m7-mt1", title:"Drug to target", left:"Drug", right:"Target", pairs:[["Macrolides", "50S subunit", "Also clindamycin and linezolid"], ["Tetracyclines", "30S subunit", "Also aminoglycosides"], ["Polymyxins", "Cell membrane", "Detergent-like"], ["Penicillin", "Peptidoglycan cross-links", "Best in log phase"]], extra:["80S ribosome"]},
    {id:"m7-mt2", title:"Organism to oxygen need", left:"Organism", right:"Need", pairs:[["Pseudomonas aeruginosa", "Oxygen required", "Obligate aerobe"], ["Staphylococcus aureus", "Oxygen optional", "Facultative"], ["Bacteroides", "Oxygen is toxic", "Obligate anaerobe"], ["Helicobacter pylori", "Low oxygen", "Microaerophile"]]},
    {id:"m7-mt3", title:"Term to meaning", left:"Term", right:"Meaning", pairs:[["Transformation", "Uptake of naked DNA", "From dead cells"], ["Transduction", "Transfer by a phage", "Bacteriophage"], ["Conjugation", "Direct transfer", "Main route of MDR"], ["Transposon", "Jumping gene", "Moves between DNA sites"], ["Integron", "Captures cassettes", "Hospital MDR"], ["Plasmid", "Extrachromosomal DNA", "Replicates independently"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|m7", value:{title:"M7 · Bacterial Physiology", tables:[
  {title:"Oxygen classes", head:["Class", "Example"], rows:[["**Obligate aerobe**", "Pseudomonas aeruginosa"], ["**Facultative anaerobe**", "Escherichia coli"], ["**Obligate anaerobe**", "Clostridium"], ["**Microaerophile**", "Helicobacter pylori"]]},
  {title:"Growth phases", head:["Phase", "Key point"], rows:[["**Lag**", "Adaptation"], ["**Log**", "Antibiotics work best"], ["**Stationary**", "Growth equals death"], ["**Death**", "Autolysis"]]},
  {title:"Gene transfer", head:["Route", "DNA moves by"], rows:[["**Transformation**", "Naked DNA"], ["**Transduction**", "Bacteriophage"], ["**Conjugation**", "Direct contact"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
