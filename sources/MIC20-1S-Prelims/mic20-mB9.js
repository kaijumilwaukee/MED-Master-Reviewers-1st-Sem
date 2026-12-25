// MIC20 1st Sem MB9 Other Anaerobic Gram-Positive Bacilli and Cocci
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "mB9", short: "B9 · Other Anaerobic Gram-Positive Bacilli and Cocci",
  meta: "Module B9 · Dr. Kimmy R. Valentin · July 24, 2026",
  look: "vivid",
  sections: [
  { id:"mB9-s1", title:"I. Anaerobes in the Normal Flora", blocks:[
    {t:"note", label:"Source note", text:"Built from Module B9 of the trans, based on the discussion of Dr. Valentin (July 24, 2026). Figure No. 7 and Figure No. 8 show the same drawing, so only the clearer one is kept. Some figures are photos of a lecture screen."},
    {t:"prose", text:"**Anaerobes** are bacteria that grow without oxygen. Many are **normal flora** of the oral cavity, gut and skin. They cause infection when **barriers are broken**, as in **trauma and surgery**."},
    {t:"prose", text:"***Clostridium*** species are the most famous anaerobic Gram-positive bacilli, and they form **spores**. This module covers the **non-spore-forming** group."},
    {t:"table", title:"Anaerobic Gram-positive cocci and what their names mean", head:["Genus", "Meaning"], rows:[["***Anaerococcus***", "Coccus **without air**"], ["***Atopobium***", "**Uncommon** life"], ["***Finegoldia***", "Named after **Sid Finegold**, American microbiologist"], ["***Micromonas***", "**Tiny** cell"], ["***Peptoniphilus***", "**Loves peptones**, its main energy source"], ["***Peptostreptococcus***", "The **digesting** streptococcus"], ["***Schleiferella***", "Named after **K.H. Schleifer**, German microbiologist"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"table", title:"Anaerobic Gram-positive rods and what their names mean", head:["Genus", "Meaning"], rows:[["***Actinomyces***", "**Ray fungus**, from the radial filaments in its granules"], ["***Bifidobacterium***", "Small **cleft** or forked rod"], ["***Cutibacterium***", "**Skin** bacterium"], ["***Eubacterium***", "**Beneficial** rod, normally present"], ["***Lactobacillus***", "**Milk** bacillus. **Lactic acid** is its main product"], ["***Mobiluncus***", "**Motile curved** rod, a hook"], ["***Propionibacterium***", "Makes **propionic acid**"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"note", label:"AI explains", text:"Actinomyces is a bacterium, not a fungus, in spite of its name. Micromonas micros is now called Parvimonas micra in current books."},
    {t:"case", label:"Question", prompt:"A mixed infection follows bowel surgery. Gram stain shows Gram-positive cocci that grow only without oxygen. Which genus fits?", answer:"Peptostreptococcus or a related coccus", rationale:"These are normal gut and mucosal flora."},
    {t:"case", label:"Why?", prompt:"1. Why do anaerobic infections often have several species? 2. Why must the specimen avoid air?", answer:"1. The flora leaks as a group, and other bacteria use up the oxygen. 2. Oxygen kills strict anaerobes, so the culture would be falsely negative."}
  ]},
  { id:"mB9-s2", title:"II. Cutibacterium: Characteristics", blocks:[
    {t:"entity", kind:"Agent", name:"Cutibacterium acnes", subtitle:"Formerly Propionibacterium acnes", rows:[["Gram stain", "Small, **Gram-positive, pleomorphic** rods. Short chains or clumps"], ["Oxygen", "**Anaerobic to aerotolerant**"], ["Spores", "**None**"], ["Main product", "**Propionic acid**"], ["Flora", "**Skin** with sebaceous glands, conjunctiva, external ear canal, oropharynx, gut, female genital tract"], ["Name", "Changed from **Propionibacterium** in 2016"]]},
    {t:"prose", text:"**Pleomorphic** means of variable shape. **Aerotolerant** bacteria do not use oxygen for energy but can **survive in its presence**."},
    {t:"table", title:"Species linked with humans", head:["Species", "Importance"], rows:[["***C. acnes***", "**Most significant**. Causes acne"], ["***C. avidum***", "Occasional infection"], ["***C. granulosum***", "Less common"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"checks", label:"Diagram 1", title:"Predisposing factors", items:[{t:"**Foreign bodies**", sub:"Prosthetic devices, catheters, shunts, prosthetic valves"}, {t:"**Broken skin**"}, {t:"**Anaerobic conditions**", sub:"Oily skin and blocked sebaceous glands"}]},
    {t:"case", label:"Question", prompt:"Why does C. acnes prefer the face and upper back?", answer:"Many sebaceous glands", rationale:"Sebum feeds the bacterium."},
    {t:"case", label:"Why?", prompt:"1. Why can a skin organism be an anaerobe? 2. Why does it infect implants more than normal tissue?", answer:"1. It lives deep in the follicle, where sebum keeps the oxygen low. 2. The foreign surface lets it form a biofilm away from phagocytes."}
  ]},
  { id:"mB9-s3", title:"III. Cutibacterium: Virulence and Acne", blocks:[
    {t:"figure", slot:"mB9-f1", label:"Figure No. 1", caption:"Virulence factors of C. acnes", describes:"EPS builds a biofilm. Lipase, proteases, hyaluronate lyase and CAMP factor damage tissue."},
    {t:"table", title:"Virulence factors", head:["Factor", "Effect"], rows:[["**Lipase** {MK}", "Breaks **skin lipids** into **free fatty acids**, which cause **inflammation**"], ["**Proteases, neuraminidase, hyaluronidase**", "Break down host tissue"], ["**Biofilm**", "Made of extracellular polymeric substances (EPS). Gives **antibiotic resistance**. Key in **device infection**"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"flow", label:"Diagram 1", title:"How acne forms", nodes:[{t:"Sebum and dead skin cells plug the pore"}, {t:"The follicle becomes anaerobic"}, {t:"C. acnes multiplies"}, {t:"Lipase releases free fatty acids"}, {t:"Skin is irritated and sheds faster", sub:"The plug grows"}, {t:"Inflammation of the pilosebaceous unit"}, {t:"Comedones, pustules, cysts"}]},
    {t:"figure", slot:"mB9-f2", label:"Figure No. 2", caption:"Acne formation", describes:"A lecture slide with the follicle at three stages."},
    {t:"prose", text:"**Acne vulgaris** is the **most common** disease. The **pilosebaceous unit** is the hair follicle with its sebaceous gland. A **comedone** is a plugged follicle."},
    {t:"checks", label:"Diagram 1", title:"Opportunistic infections", items:[{t:"**Prosthetic valve endocarditis**"}, {t:"**Prosthetic joint** arthritis and osteomyelitis"}, {t:"**CNS shunt** infection"}, {t:"**Endophthalmitis** after eye surgery"}, {t:"**Wound infection**"}]},
    {t:"case", label:"Question", prompt:"Six months after shoulder replacement, a man has dull pain. Culture grows a slow Gram-positive rod on day 5. Which organism?", answer:"Cutibacterium acnes", rationale:"It is a slow, low-grade device infection."},
    {t:"case", label:"Why?", prompt:"1. Why does acne start at puberty? 2. Why can shunt infection be missed?", answer:"1. Androgens enlarge the sebaceous glands, so there is more sebum. 2. Growth takes days, and the organism is often dismissed as a contaminant."}
  ]},
  { id:"mB9-s4", title:"IV. Cutibacterium: Diagnosis and Treatment", blocks:[
    {t:"prose", text:"**Specimens**: pus, tissue, blood and material from a **device**."},
    {t:"figrow", figs:[{slot:"mB9-f3", label:"Figure No. 3", caption:"Microscopy", describes:"Small Gram-positive rods in short chains and clumps."}, {slot:"mB9-f4", label:"Figure No. 4", caption:"Culture on blood agar", describes:"Small, white, opaque colonies."}]},
    {t:"checks", label:"Diagram 1", title:"Laboratory profile", items:[{t:"**Slow growth**, 2–5 days"}, {t:"**Anaerobic or microaerophilic** conditions"}, {t:"**Small, white, opaque** colonies"}, {t:"**Catalase positive**"}, {t:"**Indole positive**", sub:"Purple color in the lecture"}]},
    {t:"prose", text:"**Microaerophilic** means growth with low oxygen."},
    {t:"table", title:"Treatment of acne", head:["Group", "Drug"], rows:[["**Topical**", "**Benzoyl peroxide, clindamycin, erythromycin**"], ["**Systemic**", "**Doxycycline, minocycline**"], ["**Retinoid**", "**Isotretinoin**. Reduces sebum. Needs a prescription. Can cause **birth defects** and organ toxicity"]], noFolders:true, widths:[24, 76], pad:"snug"},
    {t:"prose", text:"**Serious infections** respond to penicillins, clindamycin, tetracyclines and **vancomycin**. The organism is **often resistant to metronidazole** {MK}. **Prevention**: strict **aseptic technique** in prosthetic and shunt surgery and **skin preparation** before procedures."},
    {t:"case", label:"Question", prompt:"Why is metronidazole a poor choice for C. acnes even though it is an anaerobe?", answer:"It is often resistant", rationale:"It tolerates oxygen and does not activate the drug well."},
    {t:"case", label:"Why?", prompt:"1. Why should a laboratory hold the culture longer than 2 days? 2. Why does isotretinoin help so much in severe acne?", answer:"1. C. acnes needs up to 5 days or more to be seen. 2. It shrinks sebaceous glands, so the bacterium loses its food and its plug."}
  ]},
  { id:"mB9-s5", title:"V. Lactobacilli: Characteristics and Habitat", blocks:[
    {t:"entity", kind:"Agent", name:"Lactobacillus", subtitle:"Lactic acid producer", rows:[["Gram stain", "**Gram-positive, slender, non-spore-forming rods**, often in **chains**"], ["Catalase", "**Negative**"], ["Growth", "Slightly **acidic, low oxygen**. **Fastidious**, needs complex nutrients"], ["Main product", "**Lactic acid** from carbohydrates"], ["Virulence", "**Low**. Opportunistic"]]},
    {t:"table", title:"Cutibacterium vs Lactobacillus", head:["Feature", "Cutibacterium", "Lactobacillus"], rows:[["Catalase (key)", "**Positive**", "**Negative**"], ["Main acid", "**Propionic**", "**Lactic**"], ["Main site", "**Skin**", "**Vagina, gut, mouth**"], ["Vancomycin", "Susceptible", "**Many strains resistant**"]], of:"Agent"},
    {t:"checks", label:"Diagram 1", title:"Habitat", items:[{t:"**Oral cavity, gut, female genital tract**"}, {t:"**Fermented food**", sub:"Yogurt, cheese, pickles, kimchi, atchara, burong isda, kefir"}]},
    {t:"prose", text:"**Yakult** was developed in **Japan in 1935** by **Dr. Minoru Shirota**. It is fermented from water, skimmed milk powder and sugar with the probiotic ***Lacticaseibacillus paracasei*** Shirota."},
    {t:"case", label:"Question", prompt:"Which quick test separates Lactobacillus from Cutibacterium?", answer:"Catalase", rationale:"Lactobacillus does not bubble."},
    {t:"case", label:"Why?", prompt:"1. Why do lactobacilli survive in sour food? 2. Why do they need rich media?", answer:"1. They make the acid and tolerate it better than other bacteria. 2. They cannot make many amino acids and vitamins."}
  ]},
  { id:"mB9-s6", title:"VI. Lactobacilli in the Vagina", blocks:[
    {t:"flow", label:"Diagram 1", title:"How the vagina stays acidic", nodes:[{t:"Estrogen"}, {t:"Glycogen is stored in the epithelium"}, {t:"Lactobacilli turn it into lactic acid"}, {t:"pH stays at 3.8–4.5"}, {t:"Pathogens cannot grow"}]},
    {t:"figure", slot:"mB9-f5", label:"Figure No. 5", caption:"Protective role of lactobacilli", describes:"They line the epithelium, make acid and leave no space for pathogens."},
    {t:"prose", text:"They also make **hydrogen peroxide** and cover the epithelium, which blocks other bacteria. Examples of pathogens held back are ***Candida albicans*** and ***Gardnerella vaginalis***."},
    {t:"figure", slot:"mB9-f8", label:"Figure No. 8", caption:"Normal flora against bacterial vaginosis", describes:"Left: lactobacilli and low pH. Right: mixed overgrowth, amines, high pH and irritation."},
    {t:"table", title:"Normal vaginal flora vs bacterial vaginosis", head:["Feature", "Normal", "Bacterial vaginosis"], rows:[["Main bacteria (key)", "***Lactobacillus***", "**Mixed**, such as ***Gardnerella***"], ["pH", "3.8–4.5", "**Above 4.5**"], ["Products", "Lactic acid, hydrogen peroxide", "**Amines**, with odor"], ["Result", "Protection", "**Irritation**, abnormal discharge"]], of:"Condition"},
    {t:"checks", label:"Diagram 1", title:"Why lactobacilli decrease", items:[{t:"**Antibiotics**", sub:"Kill good and bad bacteria"}, {t:"**Menopause**", sub:"Less estrogen"}, {t:"**Douching**", sub:"Washes the flora away"}]},
    {t:"case", label:"Question", prompt:"A woman finishes a course of broad-spectrum antibiotics and gets vaginal itching with white discharge. What is the link?", answer:"Loss of lactobacilli", rationale:"The pH rises and Candida overgrows."},
    {t:"case", label:"Why?", prompt:"1. Why is the vaginal pH higher before puberty and after menopause? 2. Why does bacterial vaginosis have a fishy odor?", answer:"1. Low estrogen means little glycogen, so there is little lactic acid. 2. The mixed bacteria make volatile amines."}
  ]},
  { id:"mB9-s7", title:"VII. Lactobacilli in the Gut, Mouth and Disease", blocks:[
    {t:"table", title:"Role by site", head:["Site", "Role"], rows:[["**Gut**", "**Colonization resistance**. Makes **bacteriocins** that kill ***Listeria, Salmonella*** and ***Clostridioides difficile***"], ["**Mouth**", "In **dental plaque**. Lactic acid destroys **enamel** and gives **dental caries**. Species: *L. casei, L. acidophilus*"], ["**Blood**", "Rare **bacteremia and endocarditis** in immunocompromise, prosthetic valves or broad-spectrum antibiotics"]], noFolders:true, widths:[18, 82], pad:"snug"},
    {t:"prose", text:"**Bacteriocins** are proteins that kill other bacteria. Lactobacillus is the **second** most cariogenic organism. The **first** is ***Streptococcus mutans***."},
    {t:"figure", slot:"mB9-f6", label:"Figure No. 6", caption:"Lactobacillus in dental plaque", describes:"Acid from the plaque erodes the enamel."},
    {t:"checks", label:"Diagram 1", title:"Laboratory profile", items:[{t:"Specimens: **blood, vaginal swab, dental plaque**"}, {t:"**Gram-positive rods**"}, {t:"**Small gray-white** colonies on blood agar in **microaerophilic** conditions"}, {t:"**Catalase negative**, ferments glucose to lactic acid"}]},
    {t:"prose", text:"**Treatment is usually not needed** for colonization. For infection, susceptibility varies: penicillin with an aminoglycoside, clindamycin or erythromycin. **Many strains resist vancomycin** {MK}. Selected strains are used as **probiotics** to restore normal flora."},
    {t:"case", label:"Question", prompt:"A man with a prosthetic valve has Gram-positive, catalase-negative rods in blood, resistant to vancomycin. Which genus?", answer:"Lactobacillus", rationale:"It is a rare cause of endocarditis."},
    {t:"case", label:"Why?", prompt:"1. Why is Lactobacillus helpful in the vagina and harmful on teeth? 2. Why is vancomycin not effective?", answer:"1. The product is the same acid. It blocks pathogens on mucosa but dissolves enamel. 2. Their cell wall precursors end in D-lactate, so vancomycin cannot bind."}
  ]},
  { id:"mB9-s8", title:"VIII. Other Anaerobic Gram-Positive Bacteria", blocks:[
    {t:"table", title:"The other genera", head:["Genus", "Features", "Disease", "Treatment"], rows:[["***Eubacterium***", "**Strict** anaerobic rod. Oral and gut flora", "**Mixed** infection: oral, lung, abdominal, genital", "Metronidazole, clindamycin, carbapenem"], ["***Bifidobacterium***", "Nonmotile, **branched** rod. Colon, vagina, mouth", "**Rarely** pathogenic. Bacteremia in weak hosts. Used in **probiotics**", "Not given in the lecture"], ["***Anaerococcus, Finegoldia***", "Cocci, once in ***Peptostreptococcus***. Skin and mucosa", "**Abscess, diabetic foot, chronic wound**", "Penicillin, clindamycin, metronidazole, carbapenem"]], noFolders:true, widths:[22, 28, 26, 24], pad:"snug", minW:640},
    {t:"case", label:"Question", prompt:"A diabetic foot ulcer grows an anaerobic Gram-positive coccus from skin flora. Name a likely genus.", answer:"Finegoldia", rationale:"Anaerococcus is also possible."},
    {t:"case", label:"Why?", prompt:"1. Why is the diabetic foot a good place for anaerobes? 2. Why are carbapenems useful in mixed infection?", answer:"1. Poor blood flow lowers oxygen in the tissue. 2. They cover Gram-positive, Gram-negative and anaerobic bacteria together."}
  ]},
  { id:"mB9-s9", title:"IX. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["***Cutibacterium acnes***: skin, **propionic acid**, catalase positive, indole positive.", "**Lipase** makes free fatty acids that inflame the follicle. **Biofilm** explains device infection.", "***C. acnes*** is often resistant to **metronidazole**.", "***Lactobacillus***: **lactic acid**, catalase negative, many strains resist **vancomycin**.", "**Vaginal pH 3.8–4.5**. Loss of lactobacilli leads to **bacterial vaginosis**.", "***Streptococcus mutans*** is first and ***Lactobacillus*** second in dental caries."]}
  ]}
  ],
  summary: [
    "## I. Anaerobes in the Normal Flora",
    "Mouth, gut and skin flora",
    "Infection follows broken barriers",
    "## II. Cutibacterium: Characteristics",
    "Pleomorphic Gram-positive rod, no spores",
    "Propionic acid, aerotolerant",
    "Renamed in 2016",
    "## III. Cutibacterium: Virulence and Acne",
    "Lipase releases free fatty acids",
    "Biofilm on valves, joints and shunts",
    "## IV. Cutibacterium: Diagnosis and Treatment",
    "Slow growth: 2–5 days",
    "Catalase and indole positive",
    "Resistant to metronidazole",
    "## V. Lactobacilli: Characteristics and Habitat",
    "Slender rods in chains, catalase negative",
    "Lactic acid, fermented food",
    "## VI. Lactobacilli in the Vagina",
    "Estrogen, glycogen, lactic acid",
    "pH 3.8–4.5",
    "Loss: bacterial vaginosis",
    "## VII. Lactobacilli in the Gut, Mouth and Disease",
    "Bacteriocins protect the gut",
    "Second in dental caries",
    "Many strains resist vancomycin",
    "## VIII. Other Anaerobic Gram-Positive Bacteria",
    "Eubacterium: mixed infection",
    "Bifidobacterium: branched, probiotic",
    "Finegoldia: abscess, diabetic foot"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"What separates this group from Clostridium?", lvl:1, opts:["No cell wall", "Growth in air only", "No spores", "Gram-negative stain"], a:2, r:"Clostridium forms spores. (Sec. I)", w:["They have one", "They are anaerobes", "", "They are Gram-positive"]},
    {q:"What does Peptoniphilus mean?", lvl:1, opts:["Loving peptones", "Skin bacterium", "Tiny cell", "Motile hook"], a:0, r:"Peptones are its energy source. (Sec. I)", w:["", "This is Cutibacterium", "This is Micromonas", "This is Mobiluncus"]},
    {q:"Which genus name means ray fungus?", lvl:1, opts:["Bifidobacterium", "Actinomyces", "Eubacterium", "Lactobacillus"], a:1, r:"The filaments are radial in granules. (Sec. I)", w:["This means cleft rod", "", "This means beneficial rod", "This means milk bacillus"]},
    {q:"When do normal anaerobes cause disease?", lvl:2, opts:["After every meal", "Only in newborns", "When oxygen rises", "After barriers break"], a:3, r:"Trauma and surgery are examples. (Sec. I)", w:["They live in the gut in peace", "All ages can be affected", "Oxygen harms them", ""]},
    {q:"What is the main acid of Cutibacterium?", lvl:1, opts:["Lactic acid", "Mycolic acid", "Hydrochloric acid", "Propionic acid"], a:3, r:"The old name shows this product. (Sec. II)", w:["This is Lactobacillus", "This is a wall lipid of mycobacteria", "This is from the stomach", ""]},
    {q:"When was Propionibacterium renamed?", lvl:1, opts:["2016", "1935", "1880", "2026"], a:0, r:"The new name points to skin. (Sec. II)", w:["", "This is the year of Yakult", "This is the first description of staphylococci", "This is the year of the lecture"]},
    {q:"What does aerotolerant mean?", lvl:2, opts:["Needs high oxygen to grow", "Survives in oxygen", "Dies at once in oxygen", "Uses oxygen when present"], a:1, r:"It does not use oxygen for energy. (Sec. II)", w:["This is a strict aerobe", "", "This is a strict anaerobe", "This is facultative"]},
    {q:"Which species is the most significant in humans?", lvl:1, opts:["C. avidum", "C. granulosum", "C. acnes", "C. diphtheriae"], a:2, r:"It causes acne. (Sec. II)", w:["It causes occasional infection", "It is less common", "", "This is another genus"]},
    {q:"Which enzyme releases free fatty acids from sebum?", lvl:1, opts:["Catalase", "Lipase", "Coagulase", "Urease"], a:1, r:"The fatty acids irritate the skin. (Sec. III)", w:["It splits peroxide", "", "It forms fibrin", "It splits urea"]},
    {q:"What is the role of EPS?", lvl:2, opts:["Breaks down hyaluronic acid", "Produces propionic acid", "Builds a biofilm", "Forms spores"], a:2, r:"It protects from antibiotics. (Sec. III)", w:["This is hyaluronidase", "This is fermentation", "", "There are none"]},
    {q:"Which structure is inflamed in acne?", lvl:1, opts:["Sweat gland duct", "Nail matrix", "Dermal papilla only", "Pilosebaceous unit"], a:3, r:"It is the follicle with its gland. (Sec. III)", w:["This is not the site", "This is not the site", "The follicle and gland are involved", ""]},
    {q:"Which condition helps C. acnes multiply in a pore?", lvl:2, opts:["A plug that blocks air", "High oxygen flow", "Dry skin with no sebum", "Frequent washing"], a:0, r:"The plug makes the follicle anaerobic. (Sec. III)", w:["", "It prefers low oxygen", "It needs sebum", "This removes the plug"]},
    {q:"How long does C. acnes take to grow?", lvl:1, opts:["2–5 days", "2–6 hours", "20 minutes", "6–8 weeks"], a:0, r:"Hold the culture longer. (Sec. IV)", w:["", "This is too short", "This is a division time", "This is Mycobacterium tuberculosis"]},
    {q:"Which test is positive in C. acnes?", lvl:1, opts:["Coagulase", "Oxidase", "Urease", "Indole"], a:3, r:"Catalase is also positive. (Sec. IV)", w:["This is S. aureus", "This is not listed", "This is not listed", ""]},
    {q:"Which drug often fails against C. acnes?", lvl:2, opts:["Penicillin", "Clindamycin", "Metronidazole", "Doxycycline"], a:2, r:"This is unusual for an anaerobe. (Sec. IV)", w:["It is active", "It is active", "", "It is active"]},
    {q:"Which acne drug can cause birth defects?", lvl:1, opts:["Benzoyl peroxide", "Isotretinoin", "Topical erythromycin", "Topical clindamycin"], a:1, r:"It needs a prescription. (Sec. IV)", w:["It is topical", "", "It is topical", "It is topical"]},
    {q:"What is the catalase result of Lactobacillus?", lvl:1, opts:["Negative", "Positive", "Variable by age", "Positive only in milk"], a:0, r:"It does not bubble. (Sec. V)", w:["", "This is Cutibacterium", "This is not described", "This is not described"]},
    {q:"What is the main product of Lactobacillus?", lvl:1, opts:["Propionic acid", "Butyric acid", "Lactic acid", "Ammonia"], a:2, r:"It comes from carbohydrates. (Sec. V)", w:["This is Cutibacterium", "This is typical of clostridia", "", "This comes from urease"]},
    {q:"Which growth condition suits Lactobacillus?", lvl:2, opts:["Alkaline, high oxygen", "High salt, dry", "Very hot, no nutrients", "Acidic, low oxygen"], a:3, r:"It also needs complex nutrients. (Sec. V)", w:["This is the opposite", "This suits staphylococci", "It is fastidious", ""]},
    {q:"What is the normal vaginal pH?", lvl:1, opts:["1.5–2.5", "3.8–4.5", "6.5–7.0", "7.35–7.45"], a:1, r:"Lactic acid keeps it low. (Sec. VI)", w:["This is gastric acid", "", "This is too high", "This is blood"]},
    {q:"Which hormone supports vaginal lactobacilli?", lvl:2, opts:["Insulin", "Estrogen", "Cortisol", "Thyroxine"], a:1, r:"It increases glycogen. (Sec. VI)", w:["It is not the link", "", "It is not the link", "It is not the link"]},
    {q:"Which organism overgrows in bacterial vaginosis?", lvl:1, opts:["Cutibacterium acnes", "Streptococcus mutans", "Gardnerella vaginalis", "Corynebacterium diphtheriae"], a:2, r:"The overgrowth is mixed. (Sec. VI)", w:["It is a skin organism", "It is an oral organism", "", "It is a throat pathogen"]},
    {q:"What rises in bacterial vaginosis?", lvl:2, opts:["pH and amines", "Lactic acid", "Hydrogen peroxide", "Lactobacilli"], a:0, r:"The pH goes above 4.5. (Sec. VI)", w:["", "It falls", "It falls", "They decrease"]},
    {q:"What are bacteriocins?", lvl:1, opts:["Acids that dissolve enamel", "Sugars that feed bacteria", "Drugs that kill fungi", "Proteins that kill bacteria"], a:3, r:"They target Listeria and Salmonella. (Sec. VII)", w:["This is lactic acid", "This is glycogen", "These are antifungals", ""]},
    {q:"Which organism is the first cause of dental caries?", lvl:1, opts:["Lactobacillus casei", "Eubacterium species", "Streptococcus mutans", "Cutibacterium acnes"], a:2, r:"Lactobacillus is second. (Sec. VII)", w:["It is second", "They are not named for caries", "", "It is a skin organism"]},
    {q:"Which drug do many lactobacilli resist?", lvl:2, opts:["Penicillin", "Vancomycin", "Clindamycin", "Erythromycin"], a:1, r:"This is unusual for a Gram-positive rod. (Sec. VII)", w:["It is a treatment", "", "It is a treatment", "It is a treatment"]},
    {q:"Which genus is branched and used in probiotics?", lvl:1, opts:["Finegoldia", "Eubacterium", "Peptoniphilus", "Bifidobacterium"], a:3, r:"It lives in the colon. (Sec. VIII)", w:["It is a coccus", "It causes mixed infection", "It is a coccus", ""]},
    {q:"Which genus is linked to diabetic foot infection?", lvl:1, opts:["Finegoldia", "Lactobacillus", "Bifidobacterium", "Atopobium"], a:0, r:"It lives on skin. (Sec. VIII)", w:["", "It is not typical here", "It is rarely pathogenic", "It is not named for this"]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A teenager has oily skin, comedones and pustules on the face. Which bacterial product starts the inflammation?", lvl:3, opts:["Exfoliative toxin", "Lactic acid", "Superantigen", "Free fatty acids"], a:3, r:"Lipase breaks the sebum. (Sec. III)", w:["This gives peeling", "This is Lactobacillus", "This gives shock", ""]},
    {q:"A child with a ventricular shunt has mild fever for 2 weeks. On day 4, the fluid grows pleomorphic Gram-positive rods that are catalase and indole positive. What is it?", lvl:4, opts:["Listeria monocytogenes", "Lactobacillus", "C. acnes", "C. diphtheriae"], a:2, r:"Slow growth and a device are the clues. (Sec. III)", w:["It grows in 1 day and is indole negative", "It is catalase negative", "", "It is a throat pathogen"]},
    {q:"A valve infection with C. acnes was treated with metronidazole and did not improve. Which change fits the lecture?", lvl:4, opts:["Use penicillin", "Use a higher dose of metronidazole", "Use topical benzoyl peroxide", "Stop all drugs"], a:0, r:"Clindamycin or vancomycin are also possible. (Sec. IV)", w:["", "It is often resistant", "It is for skin", "This is a serious infection"]},
    {q:"A 20-year-old woman with severe acne asks for isotretinoin. What must be checked first?", lvl:3, opts:["Penicillin allergy", "Pregnancy", "Hearing", "Lactose intolerance"], a:1, r:"It can cause birth defects. (Sec. IV)", w:["It is not a penicillin", "", "This is for aminoglycosides", "This is not relevant"]},
    {q:"A 55-year-old woman after menopause has a vaginal pH of 6. What is the first cause of this change?", lvl:3, opts:["High lactic acid", "Too many lactobacilli", "High glycogen", "Low estrogen"], a:3, r:"Glycogen falls and lactobacilli decrease. (Sec. VI)", w:["This would lower the pH", "This would lower the pH", "It falls with estrogen", ""]},
    {q:"A woman douches daily and has a thin, fishy discharge. What should she be told?", lvl:3, opts:["Douche with stronger soap", "Stop douching", "Take estrogen for life", "Avoid yogurt"], a:1, r:"Douching removes lactobacilli. (Sec. VI)", w:["This makes it worse", "", "This is not the cause", "This is not the cause"]},
    {q:"A patient on broad-spectrum antibiotics has endocarditis with a Gram-positive, catalase-negative rod. Vancomycin fails. What combination fits the lecture?", lvl:4, opts:["Penicillin and aminoglycoside", "Metronidazole and cefazolin", "Isoniazid and rifampin", "Doxycycline and nystatin"], a:0, r:"The organism is Lactobacillus. (Sec. VII)", w:["", "This is not listed", "These are for tuberculosis", "This is not listed"]},
    {q:"After antibiotics, a man gets C. difficile colitis. Which normal defense was lost?", lvl:3, opts:["Gastric enamel", "Complement activity", "Colonization resistance", "Skin sebum"], a:2, r:"Normal flora makes bacteriocins and takes up space. (Sec. VII)", w:["There is no such defense", "This is not affected", "", "This is not in the gut"]},
    {q:"A chronic wound grows an anaerobic coccus once called Peptostreptococcus. Which drug is NOT suitable from the lecture list?", lvl:3, opts:["Isoniazid", "Penicillin", "Clindamycin", "Metronidazole"], a:0, r:"Isoniazid acts only on mycobacteria. (Sec. VIII)", w:["", "It is listed", "It is listed", "It is listed"]},
    {q:"A laboratory discards all cultures after 24 hours. Which infection will it miss most often?", lvl:3, opts:["Staphylococcal abscess", "C. acnes joint infection", "Escherichia coli cystitis", "Streptococcal pharyngitis"], a:1, r:"It needs 2–5 days. (Sec. IV)", w:["It grows in 1 day", "", "It grows in 1 day", "It grows in 1 day"]},
    {q:"After a dog bite, a deep closed wound has foul pus. Routine culture is sterile. What is the best explanation?", lvl:4, opts:["The pus had no bacteria", "Antibody cleared the wound", "The bacteria need light", "Anaerobes were killed by air"], a:3, r:"Use anaerobic transport. (Sec. I)", w:["The foul smell says otherwise", "There is pus", "They do not", ""]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why does lipase cause inflammation?", lvl:2, opts:["It clots blood in the follicle", "It kills all skin flora", "Fatty acids irritate skin", "It raises oxygen"], a:2, r:"Pattern: why item. The skin sheds faster and the plug grows. (Sec. III)", w:["This is coagulase", "It does not", "", "It has no such effect"]},
    {q:"Why is an acidic vagina protective?", lvl:2, opts:["Acid kills sperm only", "Acid makes antibody", "Pathogens cannot grow well", "Acid removes glycogen"], a:2, r:"Pattern: why item. The pH is 3.8–4.5. (Sec. VI)", w:["The effect is on microbes", "Plasma cells do", "", "Bacteria use glycogen"]},
    {q:"Why do antibiotics lead to vaginal candidiasis?", lvl:2, opts:["They feed the fungus", "They kill lactobacilli", "They lower the pH", "They block estrogen"], a:1, r:"Pattern: why item. Fungi are not killed by antibacterial drugs. (Sec. VI)", w:["They do not", "", "It rises", "They do not"]},
    {q:"All are true of Cutibacterium except", lvl:3, opts:["Pleomorphic rod", "Skin flora", "Catalase positive", "Spore-forming"], a:3, r:"Pattern: negative stem. It is non-spore-forming. (Sec. II)", w:["True", "True", "True", ""]},
    {q:"Which pair is mismatched?", lvl:3, opts:["Lactobacillus, catalase positive", "Cutibacterium, propionic acid", "Bifidobacterium, branched rod", "Mobiluncus, motile curved rod"], a:0, r:"Pattern: negative stem. Lactobacillus is catalase negative. (Sec. V)", w:["", "Correct pair", "Correct pair", "Correct pair"]},
    {q:"Which anaerobe in this module is often resistant to metronidazole?", lvl:3, opts:["C. acnes", "Eubacterium", "Finegoldia", "Anaerococcus"], a:0, r:"Pattern: one exception. It tolerates oxygen. (Sec. IV)", w:["", "Metronidazole is listed for it", "Metronidazole is listed for it", "Metronidazole is listed for it"]},
    {q:"Why do lactobacilli cause caries?", lvl:2, opts:["They cut the gum", "Acid dissolves enamel", "They form spores in teeth", "They block saliva"], a:1, r:"Pattern: why item. Lactic acid is made in plaque. (Sec. VII)", w:["They do not", "", "They have none", "They do not"]},
    {q:"Why does a biofilm lead to chronic infection?", lvl:2, opts:["It feeds neutrophils", "It raises blood oxygen", "Drugs penetrate poorly", "It dissolves the implant"], a:2, r:"Pattern: why item. Removal of the device is often needed. (Sec. III)", w:["It blocks them", "It does not", "", "It coats it"]},
    {q:"Which genus is a strict anaerobic rod in mixed infections?", lvl:3, opts:["Finegoldia", "Lactobacillus", "Cutibacterium", "Eubacterium"], a:3, r:"Pattern: one discriminator. It is oral and intestinal flora. (Sec. VIII)", w:["It is a coccus", "It tolerates low oxygen", "It is aerotolerant", ""]},
    {q:"Which finding favors bacterial vaginosis over normal flora?", lvl:3, opts:["pH above 4.5", "Abundant lactobacilli", "High hydrogen peroxide", "pH of 4.0"], a:0, r:"Pattern: number clue. Amines are also present. (Sec. VI)", w:["", "This is normal", "This is normal", "This is normal"]},
    {q:"Which statement about Yakult is correct?", lvl:3, opts:["It was made in Korea", "It has a probiotic strain", "It is fermented soy", "It contains Gardnerella"], a:1, r:"Pattern: trivia from the lecture. It dates from 1935. (Sec. V)", w:["It was made in Japan", "", "It uses skimmed milk powder", "It has a Lactobacillus relative"]}
  ]}
  ],
  match: [
    {id:"mB9-mt1", title:"Genus to name meaning", left:"Genus", right:"Meaning", pairs:[["Finegoldia", "Named after an American microbiologist", "Sid Finegold"], ["Bifidobacterium", "Cleft rod", "Branched"], ["Mobiluncus", "Motile curved rod", "Hook"], ["Eubacterium", "Beneficial rod", "Normally present"], ["Micromonas", "Tiny cell", "Small coccus"]]},
    {id:"mB9-mt2", title:"Organism to disease", left:"Organism", right:"Disease", pairs:[["Cutibacterium acnes", "Acne vulgaris", "Pilosebaceous unit"], ["Lactobacillus casei", "Dental caries", "Acid on enamel"], ["Gardnerella vaginalis", "Bacterial vaginosis", "pH above 4.5"], ["Finegoldia", "Diabetic foot infection", "Skin flora"]]},
    {id:"mB9-mt3", title:"Drug to role", left:"Drug", right:"Role", pairs:[["Benzoyl peroxide", "Topical acne treatment", "Over the counter"], ["Isotretinoin", "Reduces sebum", "Birth defects"], ["Doxycycline", "Systemic acne antibiotic", "Tetracycline"], ["Metronidazole", "Often fails for C. acnes", "Resistance"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|mB9", value:{title:"B9 · Other Anaerobic Gram-Positive Bacilli and Cocci", tables:[
  {title:"Two main genera", head:["Feature", "Cutibacterium", "Lactobacillus"], rows:[["**Acid**", "Propionic", "Lactic"], ["**Catalase**", "+", "–"], ["**Site**", "Skin", "Vagina, gut, mouth"], ["Drug problem", "Metronidazole", "Vancomycin"]]},
  {title:"Vaginal flora", head:["Feature", "Normal", "Bacterial vaginosis"], rows:[["**Bacteria**", "Lactobacillus", "Mixed, Gardnerella"], ["**pH**", "3.8–4.5", "Above 4.5"]]},
  {title:"Other genera", head:["Genus", "Clue"], rows:[["**Eubacterium**", "Strict anaerobe, mixed infection"], ["**Bifidobacterium**", "Branched, probiotic"], ["**Finegoldia**", "Diabetic foot, abscess"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
