// MIC20 1st Sem MB11 Gram-Negative Anaerobic Bacteria
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "mB11", short: "B11 · Gram-Negative Anaerobic Bacteria",
  meta: "Module B11 · Dr. John Vallado · July 24, 2026",
  look: "vivid",
  sections: [
  { id:"mB11-s1", title:"I. Anaerobes and Their Habitat", blocks:[
    {t:"note", label:"Source note", text:"Built from Module B11 of the trans, based on the discussion of Dr. Vallado (July 24, 2026). The trans uses Table No. 1 and Figure No. 11 twice. Figure No. 10 was typed out."},
    {t:"prose", text:"**Anaerobes** grow only in complete or nearly complete absence of oxygen. The **non-sporing anaerobes** form no spores. They are **normal flora** and **opportunistic**."},
    {t:"prose", text:"They live on the **skin** and in the mouth, respiratory tract, gut and **genitourinary tract**, where they often **outnumber aerobes**."},
    {t:"table", title:"How many anaerobes", head:["Site", "Number or ratio"], rows:[["Mouth and skin", "**10 to 30 times** the aerobes"], ["Intestine", "**1,000 times** the aerobes"], ["Saliva", "10⁸ per mL"], ["Small intestine", "10⁵ per mL"], ["**Colon**", "**10¹¹ per gram**, the highest"]], noFolders:true, widths:[40, 60], pad:"snug"},
    {t:"table", title:"Sorting the non-sporing anaerobes", head:["Group", "Genera"], rows:[["**Gram-negative bacilli**", "***Bacteroides, Prevotella, Porphyromonas, Fusobacterium, Leptotrichia***"], ["**Gram-negative cocci**", "***Veillonella***"], ["**Gram-positive bacilli**", "***Eubacterium, Propionibacterium, Lactobacillus, Mobiluncus, Bifidobacterium, Actinomyces***"], ["**Gram-positive cocci**", "***Peptococcus, Peptostreptococcus***"]], noFolders:true, widths:[32, 68], pad:"snug"},
    {t:"case", label:"Question", prompt:"Which part of the body has the most anaerobes?", answer:"Colon", rationale:"It holds about 10¹¹ per gram."},
    {t:"case", label:"Why?", prompt:"1. Why does a ruptured appendix lead to anaerobic infection? 2. Why can anaerobes live in the mouth, which is full of air?", answer:"1. The contents of the colon, which are rich in anaerobes, spill into a sterile cavity. 2. Gum crevices and plaque are poor in oxygen, and neighbors use up what enters."}
  ]},
  { id:"mB11-s2", title:"II. Bacteroides and Fusobacterium", blocks:[
    {t:"table", title:"Bacteroides vs Fusobacterium", head:["Feature", "Bacteroides", "Fusobacterium"], rows:[["Shape (key)", "Rods with **rounded ends**", "**Slender rods with pointed ends**"], ["Size", "0.5–0.8 µm by 1.5–4.5 µm", "Thin and long"], ["Special", "Most are **encapsulated**. **Vacuoles** and irregular staining in broth", "Resembles Bacteroides but tapered"], ["Role", "**Largest part** of the gut flora, normally mutualistic", "**Periodontal disease, Lemierre syndrome, skin ulcers**"]], of:"Agent"},
    {t:"figrow", figs:[{slot:"mB11-f1", label:"Figure No. 1", caption:"Bacteroides", describes:"Pink rods with rounded ends."}, {slot:"mB11-f2", label:"Figure No. 2", caption:"Fusobacterium", describes:"Slender pink rods with pointed ends."}]},
    {t:"prose", text:"Both are **Gram-negative, obligate anaerobes** without spores. A diet high in **protein and animal fat** favors ***Bacteroides*** in the gut."},
    {t:"prose", text:"**Lemierre syndrome** is a possibly fatal complication of an upper respiratory infection. ***Fusobacterium necrophorum*** causes most cases. The infection reaches the **internal jugular vein**, which clots. {BK}"},
    {t:"note", label:"Corrected · Jawetz", text:"The trans says that B. fragilis is motile. B. fragilis is nonmotile. Its polysaccharide capsule is its main virulence factor and drives abscess formation."},
    {t:"case", label:"Question", prompt:"A student has a sore throat, then fever, neck pain and lung abscesses. Blood grows slender, pointed Gram-negative rods. Organism?", answer:"Fusobacterium necrophorum", rationale:"This is Lemierre syndrome."},
    {t:"case", label:"Why?", prompt:"1. Why is B. fragilis found in most abdominal abscesses although it is not the most common Bacteroides in the gut? 2. Why do lung abscesses form in Lemierre syndrome?", answer:"1. Its capsule makes it more virulent than its neighbors. 2. Infected clots break off from the jugular vein and lodge in the lungs."}
  ]},
  { id:"mB11-s3", title:"III. Prevotella and Porphyromonas", blocks:[
    {t:"table", title:"Prevotella vs Porphyromonas", head:["Feature", "Prevotella", "Porphyromonas"], rows:[["Site (key)", "**Mouth, vagina, gut**", "**Saliva**"], ["Disease", "Aspiration pneumonia, lung abscess, empyema, chronic otitis media, sinusitis, periodontal abscess", "**Periodontitis**"], ["Colony", "**Brick red fluorescence**", "**Black or tan** pigment"]], of:"Agent"},
    {t:"prose", text:"Both are **nonmotile Gram-negative rods**. ***Porphyromonas*** belongs to the family **Porphyromonadaceae**."},
    {t:"figrow", figs:[{slot:"mB11-f3", label:"Figure No. 3", caption:"Prevotella", describes:"An illustration of short rods."}, {slot:"mB11-f4", label:"Figure No. 4", caption:"Porphyromonas", describes:"An illustration of short rods."}]},
    {t:"prose", text:"**Empyema**, also called **pyothorax** or purulent pleuritis, is pus between the lung and the chest wall. **Periodontitis** is inflammation of the tissue that holds the teeth."},
    {t:"case", label:"Question", prompt:"An alcoholic man with bad teeth has foul sputum and a lung cavity with an air-fluid level. Which anaerobe from the mouth is likely?", answer:"Prevotella", rationale:"It enters by aspiration."},
    {t:"case", label:"Why?", prompt:"1. Why is aspiration pneumonia often anaerobic? 2. Why does empyema need drainage?", answer:"1. Saliva from diseased gums carries many oral anaerobes into the lung. 2. The pus has no blood supply, so drugs reach it poorly."}
  ]},
  { id:"mB11-s4", title:"IV. Mobiluncus and Veillonella", blocks:[
    {t:"prose", text:"***Mobiluncus*** is a **curved anaerobic rod** of the **vagina**. Its wall resembles that of **Gram-positive** bacteria, but it stains **Gram-negative or variable**. It is found with ***Gardnerella vaginalis*** in **bacterial vaginosis**."},
    {t:"figure", slot:"mB11-f5", label:"Figure No. 5", caption:"Mobiluncus and Gardnerella vaginalis", describes:"A large epithelial cell covered with Gardnerella. The square shows curved Mobiluncus."},
    {t:"prose", text:"The lecturer describes the epithelial cell as a **fried egg**. The violet dots around it are ***Gardnerella***."},
    {t:"prose", text:"***Veillonella*** is a Gram-negative anaerobic coccus. It is known for **fermenting lactate**. It lives in the **mouth and intestine** and can cause **osteomyelitis** and **endocarditis**, for example ***V. parvula***. Osteomyelitis is common in **diabetic foot**."},
    {t:"figure", slot:"mB11-f6", label:"Figure No. 6", caption:"Veillonella", describes:"An illustration of cocci in pairs and clusters."},
    {t:"case", label:"Question", prompt:"Name the only Gram-negative anaerobic coccus in this module.", answer:"Veillonella", rationale:"It uses lactate."},
    {t:"case", label:"Why?", prompt:"1. Why does Veillonella live beside acid-forming bacteria in plaque? 2. Why does Mobiluncus stain poorly with Gram stain?", answer:"1. It uses the lactate that streptococci make. 2. Its Gram-positive wall is thin, so the crystal violet washes out."}
  ]},
  { id:"mB11-s5", title:"V. How Anaerobic Infection Begins", blocks:[
    {t:"checks", label:"Diagram 1", title:"Predisposing factors", items:[{t:"**Trauma, tissue necrosis**"}, {t:"**Impaired circulation, hematoma**"}, {t:"**Foreign body**"}, {t:"**Diabetes, malnutrition, malignancy**"}, {t:"**Prolonged antibiotics**"}]},
    {t:"flow", label:"Diagram 1", title:"Sequence of events", nodes:[{t:"Trauma to a protective barrier"}, {t:"Flora enters deeper tissue"}, {t:"Vascular stasis"}, {t:"Anaerobes grow and multiply"}, {t:"Anaerobic infection"}]},
    {t:"prose", text:"The infection is usually **polymicrobial**: several anaerobes with **facultative** and **aerobic** bacteria. It is usually **localized**, but it can spread by blood and cause **bacteremia**."},
    {t:"prose", text:"For a **diabetic foot**, the lecturer advises cover for **Gram-negative, Gram-positive** and **anaerobic** bacteria."},
    {t:"case", label:"Question", prompt:"Why does a crushed limb invite anaerobes?", answer:"Dead tissue has no oxygen", rationale:"The blood supply is lost."},
    {t:"case", label:"Why?", prompt:"1. Why do aerobes help anaerobes in the same wound? 2. Why does prolonged antibiotic use predispose?", answer:"1. They use the remaining oxygen and lower the redox potential. 2. It upsets the normal balance and selects resistant anaerobes."}
  ]},
  { id:"mB11-s6", title:"VI. Clues to an Anaerobic Infection", blocks:[
    {t:"checks", label:"Diagram 1", title:"Suspect anaerobes when you find", items:[{t:"**Foul-smelling** discharge {MK}"}, {t:"Site **near a mucosal surface**"}, {t:"**Closed space abscess**: lung, brain, pleura"}, {t:"**Gas in tissue**", sub:"Crepitus when pressed"}, {t:"**Necrotic** tissue"}, {t:"**Sterile pus**", sub:"Negative aerobic culture"}, {t:"**No response** to usual antibiotics"}, {t:"**Human or animal bite**"}, {t:"**Sulfur granules** in pus", sub:"Actinomyces"}]},
    {t:"prose", text:"**Crepitus** is a crackling feeling from gas under the skin."},
    {t:"case", label:"Question", prompt:"Foul pus from a brain abscess shows many bacteria on Gram stain, but the culture is negative. What does this suggest?", answer:"Anaerobes", rationale:"The routine culture was done in air."},
    {t:"case", label:"Why?", prompt:"1. Why do anaerobes smell foul? 2. Why is gas not proof of Clostridium?", answer:"1. They make short-chain fatty acids, amines and sulfur compounds. 2. Mixed infection with other anaerobes and coliforms can also form gas."}
  ]},
  { id:"mB11-s7", title:"VII. Specimens and Transport", blocks:[
    {t:"table", title:"Suitable against unsuitable specimens", head:["Site", "Suitable", "Unsuitable"], rows:[["Head and neck", "**Tissue fluid aspirate, CSF**", "Throat or nasopharyngeal **swab**"], ["Respiratory", "**Pleural fluid**, bronchoalveolar lavage", "**Expectorated sputum**, nasal swab"], ["Abdomen", "**Peritoneal fluid, abscess aspirate**", "Gastric lavage, rectal swab, colostomy drainage"], ["Urinary", "**Suprapubic aspirate**", "**Voided** or catheterized urine, urethral swab"], ["Genital", "**Endometrial specimen**", "Vaginal or cervical swab"], ["Bone, joint, soft tissue", "**Bone marrow, synovial fluid**, endoscopy specimen", "Swab of **superficial** material"]], noFolders:true, widths:[20, 42, 38], pad:"snug", minW:560},
    {t:"prose", text:"Unsuitable specimens are **contaminated with normal anaerobes**. When a skin swab must be used, swab the **junction of normal and affected skin**. A swab of the center gives mostly **necrotic tissue**."},
    {t:"checks", label:"Diagram 1", title:"Transport", items:[{t:"**Syringe aspirate**", sub:"Needle plugged with a cork"}, {t:"**Robertson cooked meat medium**"}, {t:"**Enriched thioglycollate broth**"}, {t:"**Oxygen-free tubes** gassed with CO₂ or N₂"}, {t:"**Anaerobic pouch**"}, {t:"Swab in **liquid Stuart medium**"}]},
    {t:"figrow", figs:[{slot:"mB11-f7", label:"Figure No. 7", caption:"Aspirating syringe and transport medium", describes:"A syringe, and a bottle of cooked meat medium."}, {slot:"mB11-f8", label:"Figure No. 8", caption:"Culture swabs with liquid Stuart medium", describes:"Swabs with their transport tubes."}, {slot:"mB11-f9", label:"Figure No. 9", caption:"Anaerobic pouch", describes:"A sealed pouch with a transport vial."}]},
    {t:"note", label:"AI explains", text:"Plugging a needle carries a risk of needlestick injury. Most hospitals now remove the needle, cap the syringe, or put the aspirate in an anaerobic vial."},
    {t:"case", label:"Question", prompt:"Which urine specimen can be cultured for anaerobes?", answer:"Suprapubic aspirate", rationale:"It bypasses the urethra, which has its own flora."},
    {t:"case", label:"Why?", prompt:"1. Why is an aspirate better than a swab? 2. Why is sputum useless for anaerobic culture?", answer:"1. It holds more material and is less exposed to air. 2. It passes through the mouth, which holds many normal anaerobes."}
  ]},
  { id:"mB11-s8", title:"VIII. Laboratory Diagnosis", blocks:[
    {t:"flow", label:"Diagram 1", title:"From specimen to identification", nodes:[{t:"Anaerobic specimen"}, {t:"Gram stain and colony morphology"}, {t:"Biochemical and carbohydrate fermentation tests"}, {t:"Gas chromatography of metabolic products"}, {t:"Antibiotic sensitivity pattern"}, {t:"Identification"}]},
    {t:"checks", label:"Diagram 1", title:"Culture media", items:[{t:"**Brucella blood agar** (BRBA)"}, {t:"**Phenylethyl alcohol agar** (PEA)"}, {t:"**Kanamycin-vancomycin laked blood agar** (KVLBA)"}, {t:"**Bacteroides bile esculin agar** (BEA)"}, {t:"**Neomycin blood agar** (NBA)"}]},
    {t:"prose", text:"The **anaerobic jar** is tightly sealed. **Hydrogen** joins the oxygen to form water with a **palladium** catalyst. **Methylene blue** is the indicator. In the lecture, the charge is activated with **sulfuric acid**."},
    {t:"figrow", figs:[{slot:"mB11-f11", label:"Figure No. 11", caption:"Anaerobic jar", describes:"Two jars with gas packs."}, {slot:"mB11-f11b", label:"Figure No. 11 (second)", caption:"Black pigment", describes:"Dark colonies of Porphyromonas and Prevotella."}, {slot:"mB11-f12", label:"Figure No. 12", caption:"Brick red fluorescence", describes:"Colonies glow under ultraviolet light."}]},
    {t:"table", title:"Colony features", head:["Feature", "Organism"], rows:[["**Agar pitting**", "***Bacteroides ureolyticus***"], ["**Black or tan pigment**", "***Porphyromonas***"], ["**Brick red fluorescence**", "***Prevotella***"], ["**Fried egg**", "***Fusobacterium necrophorum***"], ["**Speckled or bread crumb**", "***Fusobacterium nucleatum***"], ["**Greening of medium**", "***Fusobacterium varium***"], ["**Molar tooth**", "***Actinomyces***"]], noFolders:true, widths:[42, 58], pad:"snug"},
    {t:"prose", text:"Both ***Porphyromonas*** and ***Prevotella*** can form dark brown or black pigment and glow **brick red** under **366 nm** ultraviolet light."},
    {t:"table", title:"Special potency disks", head:["Organism", "Kanamycin 1,000 µg", "Vancomycin 5 µg", "Colistin 10 µg"], rows:[["***Bacteroides fragilis***", "**R**", "**R**", "**R**"], ["***Bacteroides ureolyticus***", "S", "R", "S"], ["***Fusobacterium***", "S", "R", "R"], ["***Prevotella***", "R", "R", "Variable"], ["***Veillonella***", "S", "R", "S"]], noFolders:true, widths:[34, 24, 22, 20], pad:"snug", align:["left", "center", "center", "center"], minW:520, caption:"S susceptible, R resistant. All five resist vancomycin."},
    {t:"case", label:"Question", prompt:"An anaerobic Gram-negative rod resists all three disks. Which organism?", answer:"Bacteroides fragilis", rationale:"It is the only one with three R."},
    {t:"case", label:"Why?", prompt:"1. Why does methylene blue show that the jar works? 2. Why do all these organisms resist vancomycin?", answer:"1. It is blue with oxygen and colorless without it. 2. The outer membrane of Gram-negative bacteria keeps the large molecule out."}
  ]},
  { id:"mB11-s9", title:"IX. Resistance and Treatment", blocks:[
    {t:"prose", text:"Most ***B. fragilis, Prevotella*** and ***Porphyromonas*** make **beta-lactamase**, so they resist **penicillins** and many **cephalosporins**. High-dose piperacillin, imipenem and **beta-lactamase inhibitors** overcome this. ***Bacteroides*** also has plasmid-mediated resistance to clindamycin."},
    {t:"table", title:"Treatment", head:["Part", "What to do"], rows:[["**Surgery**", "Drain the abscess: the definitive treatment {MK}. **Debride** the wound. Curettage of necrotic tissue"], ["**Antibiotics**", "**Metronidazole**, penicillin, clindamycin, cephalosporins"]], noFolders:true, widths:[24, 76], pad:"snug"},
    {t:"prose", text:"**Debridement** is the removal of dead tissue."},
    {t:"case", label:"Question", prompt:"A liver abscess with B. fragilis does not improve on metronidazole alone. What is missing?", answer:"Drainage", rationale:"Pus must be removed."},
    {t:"case", label:"Why?", prompt:"1. Why does metronidazole work only in anaerobes? 2. Why is penicillin a poor choice below the diaphragm?", answer:"1. It must be reduced to its active form, and only anaerobes have the enzymes with a low enough potential. 2. B. fragilis from the gut makes beta-lactamase."}
  ]},
  { id:"mB11-s10", title:"X. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["***Bacteroides***: rounded ends, largest part of the gut flora. ***B. fragilis*** resists kanamycin, vancomycin and colistin.", "***Fusobacterium***: pointed ends, **Lemierre syndrome**.", "***Porphyromonas***: black pigment, periodontitis. ***Prevotella***: brick red fluorescence, aspiration.", "***Veillonella***: the Gram-negative anaerobic coccus.", "Clues: **foul smell, gas, abscess, sterile pus**.", "Send **aspirates**, not swabs. **Drainage** is the definitive treatment. **Metronidazole** is the main drug."]}
  ]}
  ],
  summary: [
    "## I. Anaerobes and Their Habitat",
    "Normal flora of skin, mouth, gut and genital tract",
    "Colon has the highest number",
    "## II. Bacteroides and Fusobacterium",
    "Bacteroides: rounded ends, capsule",
    "Fusobacterium: pointed ends, Lemierre syndrome",
    "## III. Prevotella and Porphyromonas",
    "Prevotella: aspiration, lung abscess, empyema",
    "Porphyromonas: periodontitis",
    "## IV. Mobiluncus and Veillonella",
    "Mobiluncus: curved, with Gardnerella",
    "Veillonella: Gram-negative coccus, uses lactate",
    "## V. How Anaerobic Infection Begins",
    "Barrier injury, stasis, growth",
    "Usually polymicrobial",
    "## VI. Clues to an Anaerobic Infection",
    "Foul smell, gas, abscess, sterile pus",
    "Sulfur granules suggest Actinomyces",
    "## VII. Specimens and Transport",
    "Aspirate is best",
    "No swabs, sputum or voided urine",
    "## VIII. Laboratory Diagnosis",
    "Jar: hydrogen, palladium, methylene blue",
    "B. fragilis resists all three disks",
    "Molar tooth: Actinomyces",
    "## IX. Resistance and Treatment",
    "Beta-lactamase is common",
    "Drain first, then metronidazole"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"What defines an obligate anaerobe?", lvl:1, opts:["Growth only with high oxygen", "Growth with or without oxygen", "Growth only inside cells", "Growth without oxygen"], a:3, r:"Oxygen is toxic to it. (Sec. I)", w:["This is a strict aerobe", "This is facultative", "This is an obligate intracellular microbe", ""]},
    {q:"Where are anaerobes most numerous?", lvl:1, opts:["Saliva in the mouth", "Small intestine", "Colon", "Surface of the skin"], a:2, r:"It has about 10¹¹ per gram. (Sec. I)", w:["It has 10⁸ per mL", "It has 10⁵ per mL", "", "It has fewer"]},
    {q:"Which genus is a Gram-negative anaerobic coccus?", lvl:1, opts:["Peptostreptococcus", "Veillonella", "Prevotella", "Peptococcus"], a:1, r:"It ferments lactate. (Sec. I)", w:["It is Gram-positive", "", "It is a rod", "It is Gram-positive"]},
    {q:"What do the ends of Fusobacterium look like?", lvl:1, opts:["Pointed", "Square", "Rounded", "Club-shaped"], a:0, r:"The rods are slender. (Sec. II)", w:["", "This is Bacillus", "This is Bacteroides", "This is Corynebacterium"]},
    {q:"Which disease is due to F. necrophorum?", lvl:1, opts:["Whooping cough", "Wool sorter's disease", "Scalded skin syndrome", "Lemierre syndrome"], a:3, r:"It follows an upper respiratory infection. (Sec. II)", w:["This is Bordetella", "This is anthrax", "This is S. aureus", ""]},
    {q:"Which diet favors Bacteroides in the gut?", lvl:2, opts:["High animal fat", "High in plant fiber alone", "Only fruit and rice", "Low in all protein"], a:0, r:"Protein also favors it. (Sec. II)", w:["", "This favors other genera", "This is not the lecture answer", "High protein favors it"]},
    {q:"Which genus is most linked with periodontitis?", lvl:1, opts:["Veillonella", "Porphyromonas", "Mobiluncus", "Bifidobacterium"], a:1, r:"It lives in saliva. (Sec. III)", w:["It is linked with bone and heart infection", "", "It is vaginal", "It is a gut commensal"]},
    {q:"What is empyema?", lvl:1, opts:["Air in the pleural space", "Pus in the brain", "Pus in the pleural space", "Blood in the lung"], a:2, r:"It is also called pyothorax. (Sec. III)", w:["This is pneumothorax", "This is a brain abscess", "", "This is hemorrhage"]},
    {q:"Which organism fits aspiration pneumonia?", lvl:2, opts:["Mobiluncus", "Escherichia coli O157", "Prevotella", "Bacillus cereus"], a:2, r:"It is oral flora. (Sec. III)", w:["It is vaginal", "It is a gut pathogen", "", "It is food-borne"]},
    {q:"Which organism is found with Gardnerella?", lvl:1, opts:["Fusobacterium", "Mobiluncus", "Bacteroides ureolyticus", "Veillonella parvula"], a:1, r:"Both occur in bacterial vaginosis. (Sec. IV)", w:["It is oral", "", "It is not the pair", "It is not the pair"]},
    {q:"What does Veillonella ferment?", lvl:2, opts:["Cellulose", "Mannitol", "Urea", "Lactate"], a:3, r:"Neighbors in plaque make it. (Sec. IV)", w:["It is not known for this", "This is S. aureus", "This is not fermentation", ""]},
    {q:"What usually starts an anaerobic infection?", lvl:1, opts:["Barrier injury", "Inhaled dust", "Mosquito bite", "Contaminated vaccine"], a:0, r:"The flora enters deeper tissue. (Sec. V)", w:["", "It is not the usual route", "It is not the usual route", "It is not the usual route"]},
    {q:"What does polymicrobial mean?", lvl:2, opts:["One very resistant organism", "Many host cells", "Several organisms", "One organism in many organs"], a:2, r:"Aerobes and anaerobes occur together. (Sec. V)", w:["It is about number", "It is about microbes", "", "It is about number"]},
    {q:"Which clue best suggests anaerobes?", lvl:1, opts:["Clear, thin discharge", "Foul smell", "Itching without pus", "Rose spots"], a:1, r:"Their products are volatile. (Sec. VI)", w:["It suggests other causes", "", "It suggests allergy", "This is typhoid fever"]},
    {q:"What does crepitus show?", lvl:1, opts:["Fluid in a joint", "Hard calcium", "Loss of sensation", "Gas in the tissue"], a:3, r:"It crackles when pressed. (Sec. VI)", w:["This is effusion", "This is calcification", "This is nerve damage", ""]},
    {q:"What do sulfur granules in pus suggest?", lvl:2, opts:["Actinomyces", "Prevotella", "Staphylococcus aureus", "Escherichia coli"], a:0, r:"They are clumps of filaments. (Sec. VI)", w:["", "It gives brick red fluorescence", "It gives golden colonies", "It gives a metallic sheen"]},
    {q:"Which specimen is suitable for anaerobic culture?", lvl:1, opts:["Throat swab", "Abscess aspirate", "Voided urine", "Rectal swab"], a:1, r:"It avoids normal flora and air. (Sec. VII)", w:["It has normal flora", "", "It has urethral flora", "It has colonic flora"]},
    {q:"Where should a skin wound be swabbed?", lvl:2, opts:["Center of the dead tissue", "Healthy skin far away", "The dressing only", "Junction with normal skin"], a:3, r:"The living organisms are at the edge. (Sec. VII)", w:["It gives necrotic material", "It gives flora", "It is not the lesion", ""]},
    {q:"Which medium is used for transport?", lvl:1, opts:["Mannitol salt agar", "Tinsdale agar", "Robertson cooked meat", "MacConkey agar"], a:2, r:"It protects anaerobes. (Sec. VII)", w:["It is for staphylococci", "It is for Corynebacterium", "", "It is for Gram-negative rods"]},
    {q:"What is the catalyst in the anaerobic jar?", lvl:1, opts:["Palladium", "Mercury", "Platinum wire loop", "Iodine"], a:0, r:"It joins hydrogen with oxygen. (Sec. VIII)", w:["", "It is not used", "It is for streaking", "It is a mordant"]},
    {q:"Which indicator shows absence of oxygen?", lvl:1, opts:["Phenol red", "Methylene blue", "Crystal violet", "Eosin"], a:1, r:"It turns colorless. (Sec. VIII)", w:["It shows acid", "", "It is a Gram stain dye", "It is a stain and medium dye"]},
    {q:"Which wavelength is used for brick red fluorescence?", lvl:2, opts:["254 nm", "580 nm", "366 nm", "1,000 nm"], a:2, r:"It is long-wave ultraviolet. (Sec. VIII)", w:["It is germicidal ultraviolet", "It is yellow light", "", "It is infrared"]},
    {q:"Which colony looks like a molar tooth?", lvl:1, opts:["Fusobacterium varium", "Bacteroides ureolyticus", "Porphyromonas", "Actinomyces"], a:3, r:"The surface is lobed. (Sec. VIII)", w:["It greens the medium", "It pits the agar", "It is black or tan", ""]},
    {q:"Which organism resists kanamycin, vancomycin and colistin?", lvl:2, opts:["B. fragilis", "Fusobacterium", "Veillonella", "B. ureolyticus"], a:0, r:"It has the RRR pattern. (Sec. VIII)", w:["", "It is kanamycin susceptible", "It resists only vancomycin", "It resists only vancomycin"]},
    {q:"What enzyme makes B. fragilis resist penicillin?", lvl:1, opts:["Coagulase", "Catalase", "Beta-lactamase", "DNase"], a:2, r:"Inhibitors can overcome it. (Sec. IX)", w:["It clots plasma", "It splits peroxide", "", "It breaks DNA"]},
    {q:"What is the definitive treatment of an abscess?", lvl:1, opts:["Oral vitamins", "Cold compress", "Topical antibiotic", "Drainage"], a:3, r:"Then give antibiotics. (Sec. IX)", w:["They do not treat it", "It does not treat it", "It does not reach pus", ""]},
    {q:"Which drug faces plasmid-mediated resistance in Bacteroides?", lvl:2, opts:["Metronidazole", "Clindamycin", "Imipenem", "Piperacillin with inhibitor"], a:1, r:"The gene moves between strains. (Sec. IX)", w:["It is still the main drug", "", "It overcomes resistance", "It overcomes resistance"]},
    {q:"Which antibiotic is a main drug for these anaerobes?", lvl:1, opts:["Metronidazole", "Vancomycin", "Isoniazid", "Nystatin"], a:0, r:"It is activated in anaerobes. (Sec. IX)", w:["", "They resist it", "It is for tuberculosis", "It is for fungi"]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A 19-year-old has sore throat, then rigors, neck swelling along the jugular vein and lung nodules. What caused this?", lvl:3, opts:["Streptococcus pneumoniae", "Bacteroides fragilis", "Corynebacterium diphtheriae", "Fusobacterium necrophorum"], a:3, r:"This is Lemierre syndrome. (Sec. II)", w:["It does not clot the jugular vein", "It is abdominal", "It gives a pseudomembrane", ""]},
    {q:"Pus from an abdominal abscess grows a Gram-negative rod only in the jar. It resists kanamycin, vancomycin and colistin. Which drug fits?", lvl:4, opts:["Penicillin G", "Vancomycin", "Metronidazole", "Gentamicin"], a:2, r:"It is Bacteroides fragilis. (Sec. VIII)", w:["It makes beta-lactamase", "It is resistant", "", "Anaerobes cannot take it up"]},
    {q:"A nurse sends a wound swab in a dry tube 6 hours after collection. The report is no growth, but the wound smells foul. What went wrong?", lvl:3, opts:["The laboratory used too much blood", "Air killed the anaerobes", "The wound is viral", "The tube was too cold for viruses"], a:1, r:"Send an aspirate in anaerobic transport. (Sec. VII)", w:["This is not the cause", "", "The smell suggests bacteria", "It is not about viruses"]},
    {q:"A woman with a stroke chokes on food. Two weeks later she has a lung cavity and foul sputum. Which source gave the bacteria?", lvl:3, opts:["Her own mouth", "Hospital water", "A sick visitor", "Her bowel"], a:0, r:"Oral anaerobes were aspirated. (Sec. III)", w:["", "This suggests other organisms", "This suggests a virus", "This is not the usual route"]},
    {q:"A man with diabetes has a deep foot ulcer with crepitus. Which cover should be started?", lvl:4, opts:["Gram-positive cover only, by mouth", "Gram-negative cover only", "Gram-positive, Gram-negative, anaerobic", "Antifungal only"], a:2, r:"The infection is polymicrobial. (Sec. V)", w:["The infection is mixed", "The infection is mixed", "", "It is bacterial"]},
    {q:"A child bitten by a dog has swollen tissue. Aerobic culture is negative on day 2, but he is not better on cefazolin. What should be suspected?", lvl:3, opts:["Drug fever", "Anaerobic infection", "Viral rabies wound", "Contact dermatitis"], a:1, r:"Bites carry oral anaerobes. (Sec. VI)", w:["The wound is swollen", "", "Rabies does not form an abscess", "This does not fit"]},
    {q:"A vaginal smear shows epithelial cells covered with tiny rods and some curved rods. Which two bacteria are seen?", lvl:3, opts:["Gardnerella and Mobiluncus", "Candida and Trichomonas", "Lactobacillus and Prevotella", "Neisseria and Chlamydia"], a:0, r:"This is bacterial vaginosis. (Sec. IV)", w:["", "They are not bacteria", "They are not curved", "They are not seen this way"]},
    {q:"In an anaerobic jar, the methylene blue strip is still blue after a day. What does this mean?", lvl:4, opts:["The bacteria are dead", "The jar is ready", "The agar is too acidic", "Oxygen is still present"], a:3, r:"Results from this jar are not valid. (Sec. VIII)", w:["The strip does not test them", "It should be colorless", "The strip does not test acid", ""]},
    {q:"An abscess is treated with the right antibiotic for 5 days, but fever persists. What is the next step?", lvl:3, opts:["Double the paracetamol", "Stop all treatment", "Drain the abscess", "Add a second antiviral"], a:2, r:"Drainage is definitive. (Sec. IX)", w:["It does not treat the cause", "The infection persists", "", "It is bacterial"]},
    {q:"A doctor wants an anaerobic culture for a lower lung infection. Which specimen is acceptable?", lvl:3, opts:["Expectorated sputum", "Pleural fluid", "Nasal swab", "Throat swab"], a:1, r:"It is from a closed space. (Sec. VII)", w:["It has oral flora", "", "It has nasal flora", "It has oral flora"]},
    {q:"Colonies from a gum abscess are black on blood agar. Which genus is most likely?", lvl:3, opts:["Veillonella", "Fusobacterium", "Eubacterium", "Porphyromonas"], a:3, r:"It causes periodontitis. (Sec. VIII)", w:["It is a coccus without black pigment", "It looks like bread crumbs or a fried egg", "It is Gram-positive", ""]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why can pus with bacteria be reported as sterile?", lvl:2, opts:["It was cultured in air", "The bacteria were all viruses", "The pus had no protein", "Gram stain killed them"], a:0, r:"Pattern: why item. Anaerobes need special culture. (Sec. VI)", w:["", "Gram stain showed bacteria", "Pus is rich in protein", "It is a separate slide"]},
    {q:"Why is voided urine rejected?", lvl:2, opts:["It carries urethral flora", "It has too little water", "It is too acidic to test", "Urine is always sterile"], a:0, r:"Pattern: why item. Use a suprapubic aspirate. (Sec. VII)", w:["", "This is not the reason", "This is not the reason", "Voided urine is not"]},
    {q:"Why does an abscess need drainage?", lvl:2, opts:["Antibiotics feed the bacteria", "Drugs penetrate poorly", "Drainage kills viruses", "Pus raises the oxygen"], a:1, r:"Pattern: why item. The center has no blood supply. (Sec. IX)", w:["They do not", "", "It is bacterial", "It is low in oxygen"]},
    {q:"All are Gram-negative anaerobes except", lvl:3, opts:["Bacteroides", "Prevotella", "Veillonella", "Eubacterium"], a:3, r:"Pattern: negative stem. Eubacterium is Gram-positive. (Sec. I)", w:["It is Gram-negative", "It is Gram-negative", "It is Gram-negative", ""]},
    {q:"Which pair is mismatched?", lvl:3, opts:["Agar pitting, B. ureolyticus", "Greening, F. varium", "Fried egg, Actinomyces", "Bread crumb, F. nucleatum"], a:2, r:"Pattern: negative stem. Fried egg is F. necrophorum. (Sec. VIII)", w:["Correct pair", "Correct pair", "", "Correct pair"]},
    {q:"Which is NOT suitable for anaerobic culture?", lvl:3, opts:["Synovial fluid", "Bone marrow", "Endometrial specimen", "Cervical swab"], a:3, r:"Pattern: negative stem. The cervix has normal flora. (Sec. VII)", w:["It is suitable", "It is suitable", "It is suitable", ""]},
    {q:"Why is a hematoma a risk?", lvl:2, opts:["It cools the tissue strongly", "It attracts viruses", "Blood without flow has no oxygen", "It raises tissue oxygen"], a:2, r:"Pattern: why item. Vascular stasis comes before growth. (Sec. V)", w:["This is not the reason", "This is not the reason", "", "It is the opposite"]},
    {q:"Which disk result do all five organisms share?", lvl:3, opts:["Kanamycin susceptible", "Vancomycin resistant", "Colistin resistant", "Kanamycin resistant"], a:1, r:"Pattern: series. They are Gram-negative. (Sec. VIII)", w:["B. fragilis resists it", "", "Veillonella is susceptible", "Fusobacterium is susceptible"]},
    {q:"Why is Mobiluncus called Gram-variable?", lvl:2, opts:["Its Gram-positive wall is thin", "It has no wall at all", "It changes species", "It forms spores in stain"], a:0, r:"Pattern: why item. It may lose the violet dye. (Sec. IV)", w:["", "It has a wall", "It does not", "It does not"]},
    {q:"Which statement on Bacteroides is true?", lvl:3, opts:["It is a spore-former", "It dominates gut flora", "It grows best in air", "It is a coccus"], a:1, r:"Pattern: true statement. It is normally mutualistic. (Sec. II)", w:["It has no spores", "", "It is an obligate anaerobe", "It is a rod"]},
    {q:"Which drug overcomes resistance in B. fragilis?", lvl:3, opts:["Ampicillin alone", "Penicillin V", "Cephalexin", "Imipenem"], a:3, r:"Pattern: resistance. Piperacillin with an inhibitor also works. (Sec. IX)", w:["Beta-lactamase breaks it", "Beta-lactamase breaks it", "Many cephalosporins fail", ""]}
  ]}
  ],
  match: [
    {id:"mB11-mt1", title:"Genus to clue", left:"Genus", right:"Clue", pairs:[["Fusobacterium", "Slender rod with pointed ends", "Lemierre syndrome"], ["Porphyromonas", "Black pigment", "Periodontitis"], ["Prevotella", "Brick red fluorescence", "Aspiration"], ["Veillonella", "Ferments lactate", "Coccus"], ["Mobiluncus", "Curved vaginal rod", "Gardnerella"]]},
    {id:"mB11-mt2", title:"Colony to organism", left:"Colony", right:"Organism", pairs:[["Agar pitting", "Bacteroides ureolyticus", "Pits"], ["Fried egg", "Fusobacterium necrophorum", "Round center"], ["Bread crumb", "Fusobacterium nucleatum", "Speckled"], ["Molar tooth", "Actinomyces", "Lobed"], ["Greening", "Fusobacterium varium", "Medium"]]},
    {id:"mB11-mt3", title:"Jar part to role", left:"Part", right:"Role", pairs:[["Hydrogen", "Joins with oxygen", "Forms water"], ["Palladium", "Catalyst", "Coated pellets"], ["Methylene blue", "Indicator", "Colorless without oxygen"]], extra:["Yellow pH indicator"]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|mB11", value:{title:"B11 · Gram-Negative Anaerobic Bacteria", tables:[
  {title:"Genus to disease", head:["Genus", "Disease"], rows:[["**Bacteroides**", "Abdominal abscess"], ["**Fusobacterium**", "Lemierre syndrome"], ["**Prevotella**", "Aspiration pneumonia, lung abscess"], ["**Porphyromonas**", "Periodontitis"], ["**Veillonella**", "Osteomyelitis, endocarditis"]]},
  {title:"Colony clues", head:["Clue", "Organism"], rows:[["**Black pigment**", "Porphyromonas"], ["**Brick red fluorescence**", "Prevotella"], ["**Fried egg**", "Fusobacterium necrophorum"], ["**Bread crumb**", "Fusobacterium nucleatum"], ["**Molar tooth**", "Actinomyces"]]},
  {title:"Good and bad specimens", head:["Good", "Bad"], rows:[["**Pleural fluid**", "Expectorated sputum"], ["**Suprapubic aspirate**", "Voided urine"], ["**Abscess aspirate**", "Rectal swab"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
