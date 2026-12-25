// MIC20 1st Sem MB15 Enterobacteriaceae: Introduction, Shigella, Salmonella and E. coli
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "mB15", short: "B15 · Enterobacteriaceae: Introduction, Shigella, Salmonella and E. coli",
  meta: "Module B15 · Dr. Alyssa Faye Juco · July 31, 2026",
  look: "vivid",
  sections: [
  { id:"mB15-s1", title:"I. Enterobacterales: Overview", blocks:[
    {t:"note", label:"Source note", text:"Built from Module B15 of the trans, based on the discussion of Dr. Juco (July 31, 2026). Figure No. 2 is a picture of a textbook table, so it was typed out."},
    {t:"table", title:"Groups of Gram-negative bacilli", head:["Group", "Point"], rows:[["**Enterobacterales**", "Live in the **gut**"], ["**Nonfermenters**", "**Environmental** bacteria"], ["**Other gut pathogens**", "***Vibrio, Campylobacter***"], ["***Legionella, Francisella***", "Special epidemiology"], ["**Others**", "***Haemophilus*** and miscellaneous genera"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"checks", label:"Diagram 1", title:"What defines the Enterobacterales", items:[{t:"**Gram-negative bacilli**, no spores"}, {t:"**Facultative anaerobes**"}, {t:"Nonmotile or **peritrichous flagella**", sub:"Flagella all around the cell"}, {t:"**Oxidase negative**, except ***Plesiomonas***"}, {t:"**Ferment glucose** with acid"}, {t:"**Reduce nitrate to nitrite**"}]},
    {t:"checks", label:"Diagram 1", title:"Genera: MYCKEEPPSSS", items:[{t:"***Morganella***"}, {t:"***Yersinia***"}, {t:"***Citrobacter***"}, {t:"***Klebsiella***"}, {t:"***Enterobacter***"}, {t:"***Escherichia***"}, {t:"***Proteus***"}, {t:"***Providencia***"}, {t:"***Salmonella***"}, {t:"***Shigella***"}, {t:"***Serratia***"}], ic:["M", "Y", "C", "K", "E", "E", "P", "P", "S", "S", "S"]},
    {t:"case", label:"Question", prompt:"A Gram-negative rod ferments glucose but is oxidase positive. Can it be E. coli?", answer:"No", rationale:"Members of this order are oxidase negative, except Plesiomonas."},
    {t:"case", label:"Why?", prompt:"1. Why do urine dipsticks test for nitrite? 2. Why is oxidase done first?", answer:"1. Most of these bacteria reduce nitrate to nitrite, so nitrite suggests their presence. 2. One quick test separates this order from Vibrio, Campylobacter and Pseudomonas."}
  ]},
  { id:"mB15-s2", title:"II. Growth and Identification", blocks:[
    {t:"table", title:"Rapid presumptive identification {BK}", head:["Lactose", "Organism", "Clue"], rows:[["**Fast**", "***Escherichia coli***", "**Metallic sheen**. Motile, flat, nonviscous"], ["Fast", "***Enterobacter aerogenes, E. cloacae***", "Raised, **no sheen**, often motile, more viscous"], ["Fast", "***Klebsiella pneumoniae***", "**Very viscous, mucoid**. Nonmotile"], ["**Slow**", "***Edwardsiella, Serratia, Citrobacter, Arizona, Providencia, Erwinia***", "Named only"], ["**None**", "***Shigella***", "**Nonmotile**, no gas from dextrose"], ["None", "***Salmonella***", "**Motile**, acid and usually gas"], ["None", "***Proteus***", "**Swarming**. Urea is split fast, **ammonia** smell"], ["None", "***Pseudomonas***", "**Blue-green** pigment, **sweetish** smell"]], noFolders:true, widths:[14, 42, 44], pad:"snug", fromFig:"Figure No. 2", caption:"Pseudomonas is not one of the Enterobacterales. It is listed for comparison."},
    {t:"table", title:"Shigella vs Salmonella", head:["Feature", "Shigella", "Salmonella"], rows:[["Motility (key)", "**Nonmotile**", "**Motile**"], ["Hydrogen sulfide", "**Not produced**", "**Produced by most**. Black colonies or tubes"], ["Lactose", "Not fermented", "Not fermented, nor sucrose"], ["Other sugars", "Acid but **no gas**", "**Glucose and mannose** fermented"], ["Relation", "Shares antigens with ***E. coli, Hafnia alvei, Plesiomonas***", "**Vi antigen** in ***S. typhi***"]], of:"Agent"},
    {t:"prose", text:"The lecturer's memory aids: the salmon **swims**, so ***Salmonella*** is **motile**. Fried salmon turns **black**, so it makes **hydrogen sulfide**."},
    {t:"figrow", figs:[{slot:"mB15-f3", label:"Figure No. 3", caption:"Proteus swarming", describes:"Waves of growth spread out from the center."}, {slot:"mB15-f3b", label:"Figure No. 3 (second panel)", caption:"Mucoid colonies", describes:"Thick, wet, joined growth."}]},
    {t:"checks", label:"Diagram 1", title:"Other colony clues", items:[{t:"***Serratia marcescens***", sub:"May have a **red pigment**"}, {t:"***E. coli***", sub:"**Indole positive**"}]},
    {t:"case", label:"Question", prompt:"Pale colonies on MacConkey agar are nonmotile and make no hydrogen sulfide. Which genus?", answer:"Shigella", rationale:"Salmonella is motile and usually turns black."},
    {t:"case", label:"Why?", prompt:"1. Why are Klebsiella colonies mucoid? 2. Why is lactose the first question on MacConkey agar?", answer:"1. The large polysaccharide capsule holds water. 2. The main intestinal pathogens, Salmonella and Shigella, do not ferment it."}
  ]},
  { id:"mB15-s3", title:"III. Antigenic Structure", blocks:[
    {t:"figure", slot:"mB15-f1", label:"Figure No. 1", caption:"Antigenic structure of Enterobacteriaceae", describes:"O: lipopolysaccharide. K: capsule. H: flagella."},
    {t:"table", title:"O, K and H antigens", head:["Antigen", "Site", "Features"], rows:[["**O**, somatic", "Outer part of the **lipopolysaccharide**. Repeating polysaccharide units", "More than 150. **Resists heat and alcohol**. Antibody is mostly **IgM**. Found by agglutination"], ["**K**, capsular", "Outside the O antigen. Polysaccharide or protein", "More than 100. **Heat-labile**. Linked to **virulence**"], ["**H**, flagellar", "**Flagella**", "More than 50. **Heat-labile**"], ["**Vi**", "Capsule of ***S. typhi***", "**Heat-labile** polysaccharide"]], noFolders:true, widths:[18, 36, 46], pad:"snug", caption:"Memory aid: O for wOl, K for Kapsule and Killer, H for wHip, tyVi for Vi."},
    {t:"prose", text:"***Klebsiella*** has a **large polysaccharide capsule**. It is identified by the **capsular swelling test**. The lecturer's sample exam clue: **mucoid colonies + positive capsular swelling = *Klebsiella***."},
    {t:"prose", text:"One organism may carry **several O antigens**. Most ***Shigella*** share O antigens with ***E. coli***. ***E. coli*** can also cross-react with *Providencia, Klebsiella* and ***Salmonella***."},
    {t:"prose", text:"**Serotyping** uses the O and H antigens. There are **six subspecies** of ***Salmonella enterica***. **Subspecies I** is the most common in humans. In the United States, serotypes **typhimurium** and **enteritidis** are the most common. Slide agglutination sorts **serogroups A, B, C and D**. ***S. typhi*** belongs to **serogroup D** and has **Vi**."},
    {t:"case", label:"Question", prompt:"Why can a stool isolate that agglutinates with Shigella serum still be E. coli?", answer:"They share O antigens", rationale:"Biochemical tests must confirm it."},
    {t:"case", label:"Why?", prompt:"1. Why can the Vi antigen hide the O antigen in a test? 2. Why is the O antigen heat-stable and H not?", answer:"1. It covers the surface, so O antibody cannot reach. Heating removes Vi because it is heat-labile. 2. O is a polysaccharide. H is a protein, flagellin, which is denatured by heat."}
  ]},
  { id:"mB15-s4", title:"IV. Endotoxin and Other Virulence Factors", blocks:[
    {t:"prose", text:"**Endotoxin** is the **lipopolysaccharide** of the cell wall. It causes fever, chills, hypotension, granulocytosis, thrombocytopenia and **disseminated intravascular coagulation (DIC)**."},
    {t:"flow", label:"Diagram 1", title:"Endotoxic shock", nodes:[{t:"Gram-negative septicemia"}, {t:"Endotoxin meets macrophages, leukocytes, platelets, complement"}, {t:"Cachectin and other mediators are released", sub:"Cachectin is TNF"}, {t:"Proteolytic enzymes and vasoactive substances rise"}, {t:"Blood pools, vessels constrict, cardiac output falls"}, {t:"Shock and multiple organ injury"}]},
    {t:"prose", text:"The lethal effect **depends on macrophage activation**."},
    {t:"table", title:"Other factors", head:["Factor", "Role"], rows:[["**K1 antigen**", "Capsule of ***E. coli*** strains that cause **neonatal meningitis**"], ["**Capsule of *Klebsiella***", "**Blocks phagocytosis**. Lobar pneumonia"], ["**Vi antigen**", "May **block killing inside phagocytes**"], ["**Fimbriae**", "**Adherence** to mucosa"], ["**Plasmids**", "Invasive property of ***Salmonella, Shigella***, enteroinvasive ***E. coli***. They also carry LT and ST genes"]], noFolders:true, widths:[30, 70], pad:"snug"},
    {t:"table", title:"LT vs ST enterotoxin", head:["Feature", "LT", "ST"], rows:[["Enzyme (key)", "**Adenylate cyclase**", "**Guanylate cyclase**"], ["Messenger", "**cAMP** rises", "**cGMP** rises"], ["Heat", "Destroyed", "Survives"], ["Result", "More water and ion **secretion**", "Less water and ion **absorption**"]], of:"Agent"},
    {t:"note", label:"Corrected · Jawetz", text:"The trans says that ST causes uptake of water and ions. ST raises cGMP, which blocks absorption of salt and water, so fluid stays in the gut."},
    {t:"case", label:"Question", prompt:"A patient with E. coli in the blood has fever, low pressure and bleeding from puncture sites. Which molecule started this?", answer:"Lipid A of endotoxin", rationale:"It is the toxic part of lipopolysaccharide."},
    {t:"case", label:"Why?", prompt:"1. Why can shock get worse after the first antibiotic dose? 2. Why is endotoxin not used to make a toxoid?", answer:"1. Killed bacteria release more lipopolysaccharide. 2. It is a lipid and sugar complex, not a protein that can be inactivated and stay antigenic."}
  ]},
  { id:"mB15-s5", title:"V. Clinical Infections", blocks:[
    {t:"prose", text:"These bacteria live on **plants, soil, water** and in the **intestines** of humans and animals. They cause abscess, pneumonia, meningitis, septicemia and **urinary tract infection (UTI)**."},
    {t:"table", title:"Disease and usual organism", head:["Disease", "Organisms"], rows:[["**Urinary tract infection**", "***E. coli***, the **most common**. ***Proteus mirabilis, Klebsiella pneumoniae, K. oxytoca***"], ["**Pneumonia**", "***Klebsiella pneumoniae***. **Lobar**, **currant jelly sputum**, old or immunocompromised"], ["**Bacteremia**", "*K. pneumoniae, E. coli, P. mirabilis, Enterobacter*. Seen in newborns and infants"], ["**Hospital-acquired**, multidrug resistant", "***Citrobacter, Enterobacter, Serratia***"], ["**Diarrhea**", "***Salmonella, Shigella, E. coli, Yersinia***. ***Plesiomonas*** also infects the gut"]], noFolders:true, widths:[32, 68], pad:"snug", caption:"UTI memory aid KKEP: two Klebsiella, E. coli, Proteus."},
    {t:"table", title:"Antibiotic susceptibility", head:["Drug", "Expected result"], rows:[["**Ampicillin**", "Once common activity against ***E. coli*** and ***P. mirabilis***"], ["**First-generation cephalosporin** (cefazolin)", "**Resistant**: *Enterobacter, Serratia, Citrobacter, Proteus vulgaris, Providencia, Morganella, Yersinia*"], ["**Third-generation cephalosporin** (ceftriaxone, cefotaxime, ceftazidime)", "Many members remain **susceptible**"]], noFolders:true, widths:[40, 60], pad:"snug"},
    {t:"case", label:"Question", prompt:"An elderly man with alcoholism coughs thick, red, jelly-like sputum. X-ray shows one consolidated lobe. Organism?", answer:"Klebsiella pneumoniae", rationale:"Currant jelly sputum is the clue."},
    {t:"case", label:"Why?", prompt:"1. Why is E. coli the first cause of urinary infection? 2. Why do hospitals see resistant Enterobacter?", answer:"1. It lives next to the urethra and has fimbriae that hold on to the bladder lining. 2. It has an inducible beta-lactamase, and antibiotics select for it."}
  ]},
  { id:"mB15-s6", title:"VI. Shigella: Organism and Pathogenesis", blocks:[
    {t:"entity", kind:"Agent", name:"Shigella", subtitle:"Bacillary dysentery", rows:[["Shape", "Slender Gram-negative rods, **coccobacillary** when young"], ["Habitat", "**Only the gut** of humans and primates"], ["Motility", "**Nonmotile**"], ["Gas and H2S", "**None**"]]},
    {t:"table", title:"Species", head:["Species", "Where"], rows:[["***S. dysenteriae***", "**Impoverished tropical** countries"], ["***S. flexneri***", "Less developed countries. Men who have sex with men"], ["***S. sonnei***", "**Industrialized** countries. Children under 5"]], noFolders:true, widths:[34, 66], pad:"snug"},
    {t:"note", label:"Corrected · Jawetz", text:"The trans says that Shigella ferments glucose except S. sonnei. All Shigella ferment glucose. S. sonnei is the exception for lactose, which it ferments slowly."},
    {t:"flow", label:"Diagram 1", title:"How Shigella invades", nodes:[{t:"Enters the mucosal cell", sub:"Induced phagocytosis"}, {t:"Escapes the vacuole"}, {t:"Multiplies in the cytoplasm"}, {t:"Passes to the next cell"}, {t:"Microabscesses in the colon and terminal ileum"}, {t:"Necrosis, shallow ulcers, bleeding, pseudomembrane"}]},
    {t:"figure", slot:"mB15-f4", label:"Figure No. 4", caption:"Erosion of the large intestine", describes:"Blood and mucus patches on the mucosa."},
    {t:"prose", text:"**Bloodstream invasion is rare**. The lecturer's triad: **ulceration, bleeding, bloody diarrhea**."},
    {t:"prose", text:"**Toxins**: all have **endotoxin**. ***S. dysenteriae*** **type 1**, the **Shiga bacillus**, makes a **heat-labile exotoxin** that affects the gut and the central nervous system (CNS). This is **Shiga toxin**."},
    {t:"case", label:"Question", prompt:"Which bacterium spreads from cell to cell and almost never enters the blood?", answer:"Shigella", rationale:"Salmonella typhi is the opposite."},
    {t:"case", label:"Why?", prompt:"1. Why does Shigella cause blood in the stool but ETEC does not? 2. Why does Shiga toxin harm cells?", answer:"1. Shigella invades and destroys the mucosa. ETEC only sends a toxin. 2. It removes one adenine from the 60S ribosome, so protein synthesis stops."}
  ]},
  { id:"mB15-s7", title:"VII. Shigella: Clinical Picture and Management", blocks:[
    {t:"prose", text:"**Spread** is from **person to person** in **crowded places**: day care centers, asylums, prisons, barracks and cruise ships. **Flies** can also carry it."},
    {t:"flow", label:"Diagram 1", title:"Clinical course", nodes:[{t:"Incubation 1–2 days"}, {t:"Sudden abdominal pain, fever, watery diarrhea"}, {t:"A day later: more stools, less liquid", sub:"Blood and mucus"}, {t:"Tenesmus"}]},
    {t:"prose", text:"**Tenesmus** is painful straining to pass stool. It is **very characteristic** of ***Shigella*** {MK}."},
    {t:"checks", label:"Diagram 1", title:"Diagnosis", items:[{t:"**Specimen**: fresh stool, **mucus flecks**, rectal swab"}, {t:"**Culture** on differential media. No hydrogen sulfide"}, {t:"**Serology** is not used. The IgM made is **not protective**, so reinfection can occur"}, {t:"**NAAT**", sub:"Nucleic acid amplification test"}]},
    {t:"prose", text:"**Treatment**: ciprofloxacin, ampicillin, doxycycline, co-trimoxazole. **Azithromycin** is usual in **children**."},
    {t:"checks", label:"Diagram 1", title:"Prevention", items:[{t:"Sanitary **water, food, milk, sewage** and **fly control**"}, {t:"**Isolate** patients, disinfect excreta"}, {t:"Find **carriers**, above all **food handlers**"}, {t:"Treat infected people"}]},
    {t:"case", label:"Question", prompt:"Twenty children in a day care center have fever, bloody stool and straining. Why does it spread so easily?", answer:"A very low infective dose", rationale:"Fewer than 200 organisms are enough. {BK}"},
    {t:"case", label:"Why?", prompt:"1. Why does the volume of stool fall when blood appears? 2. Why take mucus flecks and not only stool?", answer:"1. The disease moves from the small bowel, which secretes fluid, to the colon, which is inflamed and ulcerated. 2. The bacteria are in the inflamed mucosa, so mucus holds more of them."}
  ]},
  { id:"mB15-s8", title:"VIII. Salmonella: The Organism", blocks:[
    {t:"entity", kind:"Agent", name:"Salmonella", subtitle:"Motile, hydrogen sulfide positive", rows:[["Motility", "**Peritrichous flagella**"], ["Sugars", "**No** lactose or sucrose. **Glucose and mannose** fermented"], ["H2S", "**Positive**"], ["Source", "**Food and water**. **Shellfish** are important"], ["Human-adapted", "***S. typhi, S. paratyphi***"], ["Animal-adapted", "Others. They can infect humans"]]},
    {t:"prose", text:"The **incidence** depends on the number of **human carriers**, the environment and the **water supply**. Every typhoid case can be traced to a carrier. The famous example is **Typhoid Mary**."},
    {t:"table", title:"Virulence factors", head:["Factor", "Role"], rows:[["**Enterotoxin**", "**Diarrhea**"], ["**Type 1 fimbriae**", "**Adherence**"], ["**Cytotoxin**", "Inhibits host **protein synthesis**"], ["**Flagella**", "**Motility**"]], noFolders:true, widths:[34, 66], pad:"snug"},
    {t:"table", title:"Three clinical forms", head:["Form", "Species"], rows:[["**Typhoid fever**", "***S. typhi***"], ["**Bacteremia with focal lesions**", "***S. choleraesuis***"], ["**Enterocolitis**, self-limited", "Other ***Salmonella***"]], noFolders:true, widths:[46, 54], pad:"snug"},
    {t:"case", label:"Question", prompt:"Black colonies grow from stool on a hydrogen sulfide medium. The isolate is motile and does not ferment lactose. Genus?", answer:"Salmonella", rationale:"Proteus can also be black but splits urea."},
    {t:"case", label:"Why?", prompt:"1. Why is typhoid tied to human carriers and not to chickens? 2. Why do people with low stomach acid get infected more easily?", answer:"1. S. typhi is adapted only to humans. 2. Acid kills most swallowed organisms, so the needed dose falls."}
  ]},
  { id:"mB15-s9", title:"IX. Typhoid Fever: Pathogenesis and Clinical Picture", blocks:[
    {t:"prose", text:"**Typhoid** means **typhus-like**. **Sources** are sick people, **asymptomatic carriers**, flies and cockroaches. Contaminated food and water is the most common."},
    {t:"flow", label:"Diagram 1", title:"Pathogenesis", nodes:[{t:"Swallowed", sub:"Infective dose 10⁶ to 10¹⁰"}, {t:"Enters M cells and invades the submucosa"}, {t:"Multiplies in the reticuloendothelial system"}, {t:"Enters the blood"}, {t:"Peyer's patches, gallbladder, kidneys"}]},
    {t:"prose", text:"The **reticuloendothelial system (RES)** is the network of macrophages in the liver, spleen and nodes. **M cells** are the cells over Peyer's patches that take up antigens."},
    {t:"figrow", figs:[{slot:"mB15-f5", label:"Figure No. 5", caption:"Histologic changes in typhoid fever", describes:"A section of the inflamed bowel wall."}, {slot:"mB15-f5b", label:"Figure No. 5 (second panel)", caption:"Bowel specimen", describes:"Dark, inflamed mucosa."}]},
    {t:"entity", kind:"Condition", name:"Typhoid fever", subtitle:"Enteric fever by Salmonella typhi", rows:[["Incubation", "10–14 days"], ["Fever", "**Remittent**, about 40°C by the end of week 1"], ["General", "Malaise, anorexia, headache, myalgia, like a viral illness"], ["Bowel", "**Constipation** may occur. Diarrhea is **rarely** prominent"], ["Abdomen", "**Rose spots**, enlarged liver or spleen in some"], ["Complication", "Ulcers that **perforate**"]]},
    {t:"figrow", figs:[{slot:"mB15-f6", label:"Figure No. 6", caption:"Rose spots", describes:"Small pink spots on the abdomen."}, {slot:"mB15-f6b", label:"Figure No. 6 (second panel)", caption:"Rose spots, wider view", describes:"Scattered pink spots."}]},
    {t:"table", title:"Outcomes", head:["Outcome", "Rate"], rows:[["Recovery", "Most"], ["**Relapse**", "10%"], ["**Carrier**", "3%"], ["Complications, death", "Some"]], noFolders:true, widths:[60, 40], pad:"snug"},
    {t:"note", label:"Corrected · Jawetz", text:"The trans prints the infective dose as 106-1010. It should be 10 to the 6th up to 10 to the 10th. It also calls the ulcers flask-shaped. That term is for amebiasis. Typhoid ulcers are oval and run along the bowel, over Peyer's patches."},
    {t:"case", label:"Question", prompt:"A man has fever that climbs for a week, constipation, headache and pink spots on the abdomen. Diagnosis?", answer:"Typhoid fever", rationale:"Rose spots and stepwise fever are the clues."},
    {t:"case", label:"Why?", prompt:"1. Why do carriers have the bacteria in the gallbladder? 2. Why does perforation occur in week 3?", answer:"1. S. typhi survives in bile and on gallstones and leaves in the stool. 2. Peyer's patches become necrotic and ulcerate by then."}
  ]},
  { id:"mB15-s10", title:"X. Typhoid Fever: Diagnosis and Treatment", blocks:[
    {t:"prose", text:"Diagnosis usually starts from the **clinical picture**. The order of positive specimens is **BUS: Blood, Urine, Stool** {MK}. Blood is best in the **first days**, urine after about 1 week, stool after 1–2 weeks."},
    {t:"prose", text:"The isolate is positive for motility, hydrogen sulfide, lysine, ornithine and **citrate**."},
    {t:"table", title:"Widal vs Typhidot", head:["Feature", "Widal", "Typhidot"], rows:[["What it finds (key)", "**Agglutinating** antibody to **O and H**", "**IgM and IgG** on a nitrocellulose strip"], ["Reading", "**O** titer: **acute**. **H** titer: **past infection or immunization**", "**Blue** dot after a peroxidase step"], ["Best use", "Two samples with a **fourfold rise**", "**Rapid** result"]], of:"Test"},
    {t:"table", title:"Reading Typhidot", head:["IgM", "IgG", "Meaning"], rows:[["**+**", "+ or –", "**Acute** typhoid"], ["**–**", "**+**", "**Past**, persistent, relapse, reinfection, convalescent or **carrier**"], ["–", "–", "**Not** typhoid"]], noFolders:true, widths:[16, 20, 64], pad:"snug", align:["center", "center", "left"]},
    {t:"table", title:"Treatment", head:["Situation", "Drug"], rows:[["**First choice**, all ages", "**Ceftriaxone**"], ["**Second choice**", "**Ampicillin** in children, **ciprofloxacin** in adults"], ["**Penicillin allergy**", "**Trimethoprim-sulfamethoxazole** in children. In adults, the same or **chloramphenicol**"]], noFolders:true, widths:[34, 66], pad:"snug"},
    {t:"prose", text:"**Prevention**: immunization, sanitation, and **find and treat carriers**."},
    {t:"case", label:"Question", prompt:"On day 3 of fever, which specimen is most likely to grow S. typhi?", answer:"Blood", rationale:"Stool becomes positive later."},
    {t:"case", label:"Why?", prompt:"1. Why is one Widal test hard to read in the Philippines? 2. Why is a carrier treated even without symptoms?", answer:"1. Many people have antibody from old infection or vaccine. Only a fourfold rise shows a new infection. 2. The carrier passes bacteria to others, above all when handling food."}
  ]},
  { id:"mB15-s11", title:"XI. Salmonellosis", blocks:[
    {t:"prose", text:"Salmonella gastroenteritis is a **self-limited enterocolitis**. It comes from **meat, poultry, eggs**, egg products and **unpasteurized milk**."},
    {t:"flow", label:"Diagram 1", title:"Pathogenesis", nodes:[{t:"S. enteritidis is eaten"}, {t:"Enters epithelium of the terminal small bowel"}, {t:"Moves to the lamina propria of the ileocecal region"}, {t:"Multiplies in lymphoid follicles"}, {t:"Inflammation raises prostaglandins and cAMP"}, {t:"Diarrhea"}]},
    {t:"prose", text:"Neutrophils keep the infection in the gut, so bacteremia is uncommon."},
    {t:"prose", text:"Stools are frequent, watery, green and foul, with **fever** and **abdominal pain**. Severe cases have **dehydration, cramps, hypotension** and **renal failure**, in the **very young and very old**. The lecture says that an **exotoxin** causes the diarrhea."},
    {t:"table", title:"Typhoid fever vs salmonellosis", head:["Feature", "Typhoid fever", "Salmonellosis"], rows:[["Organism (key)", "***S. typhi***, human only", "***S. enteritidis*** and others, animal source"], ["Spread in the body", "**Blood** and many organs", "Stays in the **gut**"], ["Main sign", "**Fever**, constipation", "**Diarrhea**"], ["Antibiotics", "**Yes**", "**Limited use**"]], of:"Condition"},
    {t:"checks", label:"Diagram 1", title:"Diagnosis", items:[{t:"**Culture** takes time, and food may hold few organisms"}, {t:"**DNA probe** kits"}, {t:"**ELISA** kits with monoclonal antibody", sub:"One-day result, useful for food screening"}]},
    {t:"checks", label:"Diagram 1", title:"Management", items:[{t:"**Fluids and electrolytes**"}, {t:"**No drugs that slow the gut** {MK}"}, {t:"Antibiotics have **limited use**"}, {t:"Hygiene, safe food, **no raw eggs**"}]},
    {t:"case", label:"Question", prompt:"A healthy adult has 1 day of watery green stool after eating raw eggs. Which drug should be avoided?", answer:"Loperamide", rationale:"Slowing the gut keeps the bacteria inside."},
    {t:"case", label:"Why?", prompt:"1. Why are antibiotics not routine? 2. Why do infants and the elderly need closer watch?", answer:"1. They do not shorten simple illness and can prolong carriage. 2. They dehydrate faster and have a higher risk of bacteremia."}
  ]},
  { id:"mB15-s12", title:"XII. Escherichia coli: The Organism", blocks:[
    {t:"prose", text:"***E. coli*** is the most abundant facultative anaerobe in the colon."},
    {t:"checks", label:"Diagram 1", title:"Laboratory profile", items:[{t:"**Lactose** positive"}, {t:"**Indole**, lysine decarboxylase and mannitol positive"}, {t:"**Gas** from glucose"}, {t:"**Metallic green sheen** on **EMB agar**", sub:"Eosin methylene blue"}, {t:"**Hemolysis** on blood agar in many urine isolates"}]},
    {t:"table", title:"Strains that cause diarrhea", head:["Strain", "Meaning"], rows:[["**ETEC**", "Entero**toxigenic**"], ["**EHEC or STEC**", "Entero**hemorrhagic**, Shiga toxin-producing"], ["**EPEC**", "Entero**pathogenic**"], ["**EIEC**", "Entero**invasive**"], ["**EAEC**", "Entero**aggregative**"]], noFolders:true, widths:[34, 66], pad:"snug"},
    {t:"case", label:"Question", prompt:"Urine grows lactose-positive colonies with a green sheen and a positive spot indole. What is it?", answer:"Escherichia coli", rationale:"These three are enough for a presumptive report."},
    {t:"case", label:"Why?", prompt:"1. Why does E. coli give a sheen on EMB agar? 2. Why is E. coli in water a warning?", answer:"1. It ferments lactose strongly, and the acid makes the dyes precipitate. 2. It lives in the gut, so it shows fecal contamination."}
  ]},
  { id:"mB15-s13", title:"XIII. Diarrheagenic E. coli", blocks:[
    {t:"table", title:"The five strains", head:["Strain", "How it acts", "Who and stool"], rows:[["**ETEC**", "**LT** raises cAMP. **ST** raises cGMP", "**Traveler's diarrhea**. Children under 5 in developing countries. **Watery**, like mild cholera, **no blood**"], ["**EHEC**", "**Shiga-like toxins 1 and 2**", "**Undercooked ground beef**. **Bloody**, afebrile, few leukocytes"], ["**EPEC**", "Adherence factor and **attachment and effacement**. Microvilli are destroyed", "**Infants**, nursery outbreaks. **Watery**, vomiting, fever"], ["**EIEC**", "**Invades** mucosal cells, like ***Shigella***", "Children and travelers. **Bloody**"], ["**EAEC**", "Aggregates on the mucosa", "**Watery, mucoid**, long-lasting. Travelers, **HIV**"]], noFolders:true, widths:[14, 40, 46], pad:"snug", minW:580},
    {t:"prose", text:"**EHEC** serotype **O157:H7** is the most common. The infective dose is low, **under 200 colony-forming units**. It is also called **hamburger diarrhea**. The **CDC** advises that stool be tested for **Shiga toxins 1 and 2**."},
    {t:"checks", label:"Diagram 1", title:"Hemolytic uremic syndrome: RMT", items:[{t:"**Renal failure**, acute"}, {t:"**Microangiopathic hemolytic anemia**"}, {t:"**Thrombocytopenia**"}], ic:["R", "M", "T"]},
    {t:"prose", text:"**Microangiopathic** means that red cells are broken as they pass through small vessels with clots."},
    {t:"checks", label:"Diagram 1", title:"Preventing EHEC infection", items:[{t:"**Cook ground beef** thoroughly"}, {t:"Avoid **raw milk** and unpasteurized apple cider"}]},
    {t:"note", label:"Corrected · Jawetz", text:"The trans lists antibiotics for EHEC with systemic disease. Most references advise against antibiotics in this infection because they may raise toxin release and the risk of hemolytic uremic syndrome. Care is supportive. EHEC attaches and makes toxin. It does not truly invade."},
    {t:"note", label:"AI explains", text:"The trans gives less than 14 days for the diarrhea of EAEC. Persistent diarrhea is defined as 14 days or longer, which is the form linked with EAEC and HIV."},
    {t:"prose", text:"**EPEC** diarrhea is usually self-limited but can be **chronic**. **Antibiotics shorten** it and cure the chronic form."},
    {t:"case", label:"Question", prompt:"A child has bloody stool with no fever after a hamburger. A week later the urine output falls and platelets are low. Name the complication.", answer:"Hemolytic uremic syndrome", rationale:"Shiga-like toxin from O157:H7 injures the kidney."},
    {t:"case", label:"Why?", prompt:"1. Why is there no fever in EHEC colitis? 2. Why is ground beef riskier than steak?", answer:"1. The bacteria stay on the surface. The toxin does the harm with little inflammation. 2. Grinding mixes surface bacteria into the center, which may stay undercooked."}
  ]},
  { id:"mB15-s14", title:"XIV. E. coli: Other Infections", blocks:[
    {t:"checks", label:"Diagram 1", title:"Outside the gut", items:[{t:"**Urinary tract infection**", sub:"***E. coli*** is the **most common** cause"}, {t:"**Neonatal meningitis**", sub:"***E. coli*** and **group B streptococci** lead in infants"}, {t:"**Neonatal sepsis**"}, {t:"**Nosocomial septicemia**"}]},
    {t:"prose", text:"**No single drug** fits all infections. Options are sulfonamides, ampicillin, cephalosporins, fluoroquinolones and **aminoglycosides**, guided by susceptibility."},
    {t:"prose", text:"**Prevention**: handwashing, strict **asepsis**, sterile equipment, disinfection, careful use of **intravenous therapy** and keeping the **urinary tract sterile**."},
    {t:"case", label:"Question", prompt:"A 5-day-old has fever and a bulging fontanelle. CSF shows Gram-negative rods. Which antigen do most such strains carry?", answer:"K1", rationale:"It is the capsule linked to neonatal meningitis."},
    {t:"case", label:"Why?", prompt:"1. Why does the K1 capsule help in the newborn? 2. Why must a urinary catheter be removed early?", answer:"1. It resembles a sugar on human nerve cells, so the immune response is weak. 2. Bacteria climb along it into the bladder."}
  ]},
  { id:"mB15-s15", title:"XV. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["**Enterobacterales**: ferment glucose, oxidase negative, nitrate to nitrite.", "***Shigella***: nonmotile, no hydrogen sulfide. ***Salmonella***: motile, hydrogen sulfide.", "**O** is heat-stable. **K, H, Vi** are heat-labile.", "**LT** raises cAMP. **ST** raises cGMP.", "**Typhoid**: rose spots, **BUS**, **ceftriaxone**.", "**Tenesmus** with blood and mucus: ***Shigella***.", "**EHEC O157:H7**: ground beef, **hemolytic uremic syndrome**. **ETEC**: traveler's diarrhea."]}
  ]}
  ],
  summary: [
    "## I. Enterobacterales: Overview",
    "Gram-negative, oxidase negative, ferment glucose",
    "Reduce nitrate to nitrite",
    "## II. Growth and Identification",
    "E. coli: sheen. Klebsiella: mucoid",
    "Proteus: swarming. Serratia: red",
    "Shigella and Salmonella do not ferment lactose",
    "## III. Antigenic Structure",
    "O: lipopolysaccharide, heat-stable",
    "K: capsule. H: flagella",
    "Vi: Salmonella typhi",
    "## IV. Endotoxin and Other Virulence Factors",
    "Fever, hypotension, clotting",
    "LT: cAMP. ST: cGMP",
    "K1: neonatal meningitis",
    "## V. Clinical Infections",
    "E. coli: first cause of urinary infection",
    "Klebsiella: currant jelly sputum",
    "## VI. Shigella: Organism and Pathogenesis",
    "Invades and spreads from cell to cell",
    "Bloodstream invasion is rare",
    "## VII. Shigella: Clinical Picture and Management",
    "Incubation 1–2 days, tenesmus",
    "Azithromycin in children",
    "## VIII. Salmonella: The Organism",
    "Motile, hydrogen sulfide positive",
    "S. typhi infects only humans",
    "## IX. Typhoid Fever: Pathogenesis and Clinical Picture",
    "Incubation 10–14 days",
    "Rose spots, constipation, stepwise fever",
    "Carrier 3%, relapse 10%",
    "## X. Typhoid Fever: Diagnosis and Treatment",
    "Blood, urine, stool in that order",
    "Fourfold rise in Widal",
    "Ceftriaxone first",
    "## XI. Salmonellosis",
    "Eggs, poultry, raw milk",
    "Fluids, no antimotility drugs",
    "## XII. Escherichia coli: The Organism",
    "Lactose and indole positive, green sheen",
    "## XIII. Diarrheagenic E. coli",
    "ETEC: watery, travelers",
    "EHEC: bloody, hamburger, uremic syndrome",
    "EPEC: infants. EIEC: like Shigella",
    "## XIV. E. coli: Other Infections",
    "Neonatal meningitis with K1"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"Which test is negative in most Enterobacterales?", lvl:1, opts:["Glucose fermentation", "Nitrate reduction", "Catalase", "Oxidase"], a:3, r:"Plesiomonas is the exception. (Sec. I)", w:["It is positive", "It is positive", "It is positive", ""]},
    {q:"What do these bacteria reduce?", lvl:1, opts:["Tellurite to black tellurium", "Hemoglobin to methemoglobin", "Nitrate to nitrite", "Sulfate to sulfuric acid"], a:2, r:"The urine nitrite test uses this. (Sec. I)", w:["This is Corynebacterium", "This is alpha hemolysis", "", "This is not the test"]},
    {q:"Which organism has a metallic sheen?", lvl:1, opts:["Klebsiella pneumoniae", "Escherichia coli", "Proteus mirabilis", "Shigella sonnei"], a:1, r:"It ferments lactose strongly. (Sec. II)", w:["It is mucoid", "", "It swarms", "It has no sheen"]},
    {q:"Which organism swarms on agar?", lvl:1, opts:["Proteus", "Shigella", "Klebsiella", "Serratia"], a:0, r:"It also splits urea. (Sec. II)", w:["", "It is nonmotile", "It is nonmotile", "It may be red"]},
    {q:"What separates Shigella from Salmonella?", lvl:2, opts:["Gram stain", "Motility", "Lactose", "Oxidase"], a:1, r:"Salmonella swims. (Sec. II)", w:["Both are negative", "", "Neither ferments it", "Both are negative"]},
    {q:"Which organism may have a red pigment?", lvl:1, opts:["Citrobacter freundii", "Morganella morganii", "Serratia marcescens", "Yersinia enterocolitica"], a:2, r:"The memory aid is SeREDtia. (Sec. II)", w:["It has no red pigment", "It has no red pigment", "", "It has no red pigment"]},
    {q:"Which antigen is heat-stable?", lvl:1, opts:["O", "K", "H", "Vi"], a:0, r:"It is part of lipopolysaccharide. (Sec. III)", w:["", "It is heat-labile", "It is a protein and heat-labile", "It is heat-labile"]},
    {q:"Where is the H antigen?", lvl:1, opts:["Capsule", "Outer lipopolysaccharide", "Ribosome", "Flagella"], a:3, r:"Think of a whip. (Sec. III)", w:["This is K", "This is O", "It is not a surface antigen", ""]},
    {q:"Mucoid colonies and a positive capsular swelling test suggest what?", lvl:2, opts:["Salmonella typhi", "Klebsiella", "Shigella flexneri", "Escherichia coli"], a:1, r:"It has a large K antigen. (Sec. III)", w:["It has Vi but is not mucoid", "", "It has no large capsule", "It is flat and nonviscous"]},
    {q:"What does LT activate?", lvl:1, opts:["Adenylate cyclase", "Guanylate cyclase", "Protein kinase of T cells", "Elongation factor 2"], a:0, r:"cAMP rises. (Sec. IV)", w:["", "This is ST", "This is not its action", "This is diphtheria toxin"]},
    {q:"What is cachectin?", lvl:2, opts:["Complement C3", "Lipid A", "TNF", "Interferon"], a:2, r:"It plays a major role in shock. (Sec. IV)", w:["It is another mediator", "This is the trigger", "", "It is another cytokine"]},
    {q:"Which antigen is linked to neonatal meningitis?", lvl:1, opts:["O157", "Vi", "H7", "K1"], a:3, r:"It is a capsule of E. coli. (Sec. IV)", w:["This is in EHEC", "This is Salmonella typhi", "This is in EHEC", ""]},
    {q:"Which organism gives currant jelly sputum?", lvl:1, opts:["Proteus mirabilis", "Salmonella enteritidis", "Shigella sonnei", "Klebsiella pneumoniae"], a:3, r:"It causes lobar pneumonia. (Sec. V)", w:["It causes urinary infection", "It causes enterocolitis", "It stays in the gut", ""]},
    {q:"Which drug is Enterobacter expected to resist?", lvl:2, opts:["Ceftriaxone in most cases", "Ceftazidime in most cases", "Cefazolin", "Cefotaxime in most cases"], a:2, r:"It is a first-generation cephalosporin. (Sec. V)", w:["Many remain susceptible", "Many remain susceptible", "", "Many remain susceptible"]},
    {q:"Which Shigella is common in industrialized countries?", lvl:1, opts:["S. dysenteriae", "S. sonnei", "S. flexneri", "S. typhi"], a:1, r:"Children under 5 are affected. (Sec. VI)", w:["It is in poor tropical countries", "", "It is in less developed countries", "This is Salmonella"]},
    {q:"How does Shigella reach the next cell?", lvl:2, opts:["Through the cytoplasm", "By the bloodstream", "By free swimming", "By spores"], a:0, r:"It spreads from cell to cell. (Sec. VI)", w:["", "This is rare", "It is nonmotile", "It has none"]},
    {q:"What is tenesmus?", lvl:1, opts:["Painful straining", "Bloody vomiting", "Painless jaundice", "Loss of appetite"], a:0, r:"It is typical of Shigella. (Sec. VII)", w:["", "This is hematemesis", "This is a liver sign", "This is anorexia"]},
    {q:"Which drug is usual for shigellosis in children?", lvl:2, opts:["Vancomycin", "Metronidazole", "Azithromycin", "Isoniazid"], a:2, r:"Ciprofloxacin is another option in adults. (Sec. VII)", w:["It is for Gram-positive bacteria", "It is for anaerobes and amebae", "", "It is for tuberculosis"]},
    {q:"Which species causes bacteremia with focal lesions?", lvl:1, opts:["S. enteritidis", "S. sonnei", "S. paratyphi", "S. choleraesuis"], a:3, r:"The lesions are metastatic. (Sec. VIII)", w:["It causes enterocolitis", "This is Shigella", "It causes enteric fever", ""]},
    {q:"What is the incubation of typhoid fever?", lvl:1, opts:["1–6 hours", "10–14 days", "1–2 days", "3–6 months"], a:1, r:"The bacteria first grow in macrophages. (Sec. IX)", w:["This is B. cereus", "", "This is Shigella", "This is too long"]},
    {q:"Which bowel sign can occur early in typhoid?", lvl:2, opts:["Rice-water stool", "Constipation", "Bloody mucus with straining", "Fatty stool"], a:1, r:"Diarrhea is rarely prominent. (Sec. IX)", w:["This is cholera", "", "This is Shigella", "This is malabsorption"]},
    {q:"What share of typhoid patients become carriers?", lvl:1, opts:["10%", "30%", "50%", "3%"], a:3, r:"The gallbladder is the main site. (Sec. IX)", w:["This is the relapse rate", "This is too high", "This is too high", ""]},
    {q:"What is the first-choice drug for typhoid?", lvl:1, opts:["Ampicillin", "Chloramphenicol", "Ceftriaxone", "Ciprofloxacin"], a:2, r:"It suits both adults and children. (Sec. X)", w:["It is second choice in children", "It is for adults with allergy", "", "It is second choice in adults"]},
    {q:"What does a high H titer alone suggest?", lvl:2, opts:["Past infection or vaccine", "Acute infection", "No contact with Salmonella", "A carrier of Shigella"], a:0, r:"O titers rise in acute infection. (Sec. X)", w:["", "This is the O titer", "There was contact", "It is another genus"]},
    {q:"Which treatment is wrong in salmonellosis?", lvl:2, opts:["Oral fluids", "Electrolytes", "Antimotility drug", "Rest at home"], a:2, r:"It keeps the bacteria in the gut. (Sec. XI)", w:["They are the main care", "They are the main care", "", "It is reasonable"]},
    {q:"Which test is positive in E. coli?", lvl:1, opts:["Indole", "Urease", "Hydrogen sulfide", "Oxidase"], a:0, r:"Spot indole is a quick test. (Sec. XII)", w:["", "This is Proteus", "This is Salmonella", "It is negative"]},
    {q:"Which strain causes traveler's diarrhea most often?", lvl:1, opts:["EHEC", "EPEC", "EIEC", "ETEC"], a:3, r:"It makes LT and ST. (Sec. XIII)", w:["It gives bloody stool", "It affects infants", "It gives bloody stool", ""]},
    {q:"Which serotype is linked to hemolytic uremic syndrome?", lvl:1, opts:["K1", "O157:H7", "Serogroup D", "Type 1 Shiga bacillus only"], a:1, r:"It makes Shiga-like toxin. (Sec. XIII)", w:["This is a capsule type", "", "This is Salmonella typhi", "This is Shigella"]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A man has 4 days of rising fever and headache after drinking river water. Which specimen should be cultured first?", lvl:3, opts:["Stool", "Blood", "Urine", "Sputum"], a:1, r:"The order is blood, urine, stool. (Sec. X)", w:["It is positive later", "", "It is positive after about 1 week", "It is not the site"]},
    {q:"A food handler has no symptoms. Typhidot shows IgM negative and IgG positive. What must be ruled out?", lvl:4, opts:["Acute typhoid", "No past contact", "Shigellosis", "Carrier state"], a:3, r:"Culture stool several times. (Sec. X)", w:["IgM would be positive", "IgG shows contact", "The test is for typhoid", ""]},
    {q:"A 4-year-old has bloody stool and no fever, then pallor, low platelets and rising creatinine. What food is most likely?", lvl:3, opts:["Fried rice", "Raw oysters", "Undercooked hamburger", "Canned beans"], a:2, r:"EHEC O157:H7 is the cause. (Sec. XIII)", w:["This is B. cereus", "This is Vibrio", "", "This suggests botulism"]},
    {q:"Why might you avoid antibiotics in this same child?", lvl:4, opts:["More toxin may be released", "They dissolve platelets", "They feed the bacteria", "They cause meningitis"], a:0, r:"Supportive care is advised. (Sec. XIII)", w:["", "They do not", "They do not", "They do not"]},
    {q:"Soldiers in one barracks have cramps, fever and watery stool, then blood, mucus and straining. Which organism?", lvl:3, opts:["ETEC", "Salmonella typhi", "Shigella", "Vibrio cholerae"], a:2, r:"Crowding and tenesmus are the clues. (Sec. VII)", w:["It has no blood", "It gives fever and constipation", "", "It has no blood or fever"]},
    {q:"A tourist in Manila has 3 days of watery stool with no blood or fever. Which two messengers rise in the gut cells?", lvl:3, opts:["cAMP and cGMP", "TNF and interferon", "Histamine and tryptase", "EF-2 and NAD"], a:0, r:"ETEC makes LT and ST. (Sec. XIII)", w:["", "These are cytokines", "These are from mast cells", "These are for diphtheria toxin"]},
    {q:"A woman has dysuria. Urine grows lactose-positive, indole-positive rods. Which organism?", lvl:3, opts:["Staphylococcus saprophyticus", "Proteus mirabilis", "Klebsiella pneumoniae", "Escherichia coli"], a:3, r:"It is the most common cause. (Sec. V)", w:["It is a Gram-positive coccus", "It does not ferment lactose", "It is mucoid and indole negative", ""]},
    {q:"A nursery has eight infants with watery, non-bloody diarrhea. Biopsy shows loss of microvilli under attached bacteria. What is the strain?", lvl:4, opts:["EIEC", "EPEC", "ETEC", "EHEC"], a:1, r:"This is attachment and effacement. (Sec. XIII)", w:["It invades cells", "", "It leaves the microvilli intact", "It gives bloody stool"]},
    {q:"A family ate homemade mayonnaise. A day later all have fever and green watery stool. Which organism?", lvl:3, opts:["Bacillus cereus", "Salmonella enteritidis", "Staphylococcus aureus", "Shigella flexneri"], a:1, r:"Raw egg is the source. (Sec. XI)", w:["Onset is in hours with no fever", "", "Onset is 2–6 hours", "Stool has blood and mucus"]},
    {q:"A patient with Klebsiella bacteremia has hypotension, low platelets and oozing. Which body cell drives this reaction?", lvl:4, opts:["Red blood cell", "Keratinocyte", "Goblet cell", "Macrophage"], a:3, r:"It releases cachectin. (Sec. IV)", w:["It carries oxygen", "It is a skin cell", "It makes mucus", ""]},
    {q:"A 1-week-old has meningitis. CSF grows a lactose-positive Gram-negative rod. Which virulence factor is typical?", lvl:3, opts:["Shiga-like toxin", "Vi antigen", "K1 capsule", "LT enterotoxin"], a:2, r:"Group B streptococci are the other main cause. (Sec. XIV)", w:["This is EHEC", "This is S. typhi", "", "This is ETEC"]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why is Shigella not black on hydrogen sulfide media?", lvl:2, opts:["It makes no H2S", "It is killed by iron", "It hides the black color", "It needs oxygen to grow"], a:0, r:"Pattern: why item. Salmonella makes it. (Sec. II)", w:["", "It is not", "It does not", "It is facultative"]},
    {q:"Why can a person get shigellosis twice?", lvl:2, opts:["The bacteria form spores", "The gut has no IgA", "Antibody is not protective", "The first infection was viral"], a:2, r:"Pattern: why item. Several serotypes also exist. (Sec. VII)", w:["They do not", "It has", "", "This is not implied"]},
    {q:"Why are antimotility drugs avoided?", lvl:2, opts:["They kill normal flora", "They cause fever directly", "They block fluid intake", "They retain the bacteria"], a:3, r:"Pattern: why item. Diarrhea helps clear the organism. (Sec. XI)", w:["This is an antibiotic effect", "They do not", "They do not", ""]},
    {q:"All are Enterobacterales except", lvl:3, opts:["Pseudomonas", "Serratia", "Yersinia", "Providencia"], a:0, r:"Pattern: negative stem. Pseudomonas is a nonfermenter. (Sec. I)", w:["", "It is a member", "It is a member", "It is a member"]},
    {q:"Which strain gives bloody stool by invading cells?", lvl:3, opts:["EHEC", "EIEC", "ETEC", "EAEC"], a:1, r:"Pattern: mechanism. It behaves like Shigella. (Sec. XIII)", w:["It gives bloody stool by toxin", "", "It gives watery stool", "It gives mucoid stool"]},
    {q:"Which pair is mismatched?", lvl:3, opts:["K antigen, capsule", "H antigen, flagella", "O antigen, heat-labile", "Vi antigen, S. typhi"], a:2, r:"Pattern: negative stem. The O antigen is heat-stable. (Sec. III)", w:["Correct pair", "Correct pair", "", "Correct pair"]},
    {q:"Why does S. typhi reach many organs?", lvl:2, opts:["It dissolves the bowel wall", "It has a spore stage", "It uses the nerves", "It travels in macrophages"], a:3, r:"Pattern: why item. It multiplies in the reticuloendothelial system. (Sec. IX)", w:["This is not the route", "It has none", "This is not the route", ""]},
    {q:"Which Widal result best supports acute typhoid?", lvl:3, opts:["Fourfold rise in O titer", "Single H titer that is high", "Unchanged O titers after 2 weeks", "Negative O and H"], a:0, r:"Pattern: number clue. Two samples are needed. (Sec. X)", w:["", "It may be an old infection", "This is not acute", "There is no antibody"]},
    {q:"Which is NOT part of hemolytic uremic syndrome?", lvl:3, opts:["Acute renal failure", "High platelets", "Hemolytic anemia", "Broken red cells"], a:1, r:"Pattern: negative stem. Platelets are low. (Sec. XIII)", w:["It is part of it", "", "It is part of it", "They are part of it"]},
    {q:"Why is EHEC stool bloody with few leukocytes?", lvl:2, opts:["The bacteria invade deeply", "The patient has no bone marrow", "Blood comes from hemorrhoids", "A toxin does the damage"], a:3, r:"Pattern: why item. Inflammation is mild. (Sec. XIII)", w:["They stay on the surface", "This is not implied", "It comes from the colon", ""]},
    {q:"Which rate series for typhoid is correct?", lvl:3, opts:["Carrier 10%, relapse 3%", "Carrier 30%, relapse 50%", "Carrier 3%, relapse 10%", "Carrier 0%, relapse 0%"], a:2, r:"Pattern: number series. Learn both together. (Sec. IX)", w:["The two are reversed", "Both are too high", "", "Both occur"]}
  ]}
  ],
  match: [
    {id:"mB15-mt1", title:"Organism to colony clue", left:"Organism", right:"Clue", pairs:[["Escherichia coli", "Metallic sheen", "EMB agar"], ["Klebsiella pneumoniae", "Mucoid colonies", "Capsule"], ["Proteus mirabilis", "Swarming", "Urea split"], ["Serratia marcescens", "Red pigment", "Hospital infection"], ["Salmonella", "Black colonies", "Hydrogen sulfide"]]},
    {id:"mB15-mt2", title:"Strain to mechanism", left:"Strain", right:"Mechanism", pairs:[["ETEC", "LT and ST enterotoxins", "Traveler"], ["EHEC", "Shiga-like toxins", "Hamburger"], ["EPEC", "Attachment and effacement", "Infants"], ["EIEC", "Invasion of mucosal cells", "Like Shigella"]], extra:["Superantigen on T cells"]},
    {id:"mB15-mt3", title:"Disease to feature", left:"Disease", right:"Feature", pairs:[["Typhoid fever", "Rose spots", "Constipation"], ["Shigellosis", "Tenesmus", "Blood and mucus"], ["Salmonellosis", "Green watery stool", "Eggs"], ["Hemolytic uremic syndrome", "Renal failure and low platelets", "O157:H7"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|mB15", value:{title:"B15 · Enterobacteriaceae: Introduction, Shigella, Salmonella and E. coli", tables:[
  {title:"Shigella or Salmonella", head:["Feature", "Shigella", "Salmonella"], rows:[["**Motility**", "Nonmotile", "Motile"], ["**Hydrogen sulfide**", "–", "+"], ["Blood invasion", "Rare", "Typical of typhoid"], ["Key sign", "Tenesmus", "Rose spots"]]},
  {title:"E. coli strains", head:["Strain", "Stool", "Clue"], rows:[["**ETEC**", "Watery", "Traveler"], ["**EHEC**", "Bloody, no fever", "Hamburger"], ["**EPEC**", "Watery", "Infant nursery"], ["**EIEC**", "Bloody", "Like Shigella"], ["**EAEC**", "Mucoid, long", "HIV"]]},
  {title:"Typhidot", head:["IgM", "IgG", "Meaning"], rows:[["**+**", "+ or –", "Acute"], ["**–**", "+", "Past or carrier"], ["**–**", "–", "Not typhoid"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
