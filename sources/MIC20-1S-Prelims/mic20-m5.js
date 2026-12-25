// MIC20 1st Sem M5 Introduction to Bacteriology: Bacterial Cell Structure
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "m5", short: "M5 · Introduction to Bacteriology: Bacterial Cell Structure",
  meta: "Module 5 · Dr. John R. Vallado · July 3, 2026",
  look: "vivid",
  sections: [
  { id:"m5-s1", title:"I. Seeing Microorganisms: Microscopy", blocks:[
    {t:"note", label:"Source note", text:"Built from Module 5 of the trans by Dr. Vallado (July 3, 2026). The trans lists no references, so corrections are checked against Jawetz, Melnick and Adelberg's Medical Microbiology."},
    {t:"figure", slot:"m5-f1", label:"Figure No. 1", caption:"A prokaryotic cell", describes:"Labels: capsule, cell wall, cytoplasmic membrane, ribosomes, cytoplasm, nucleoid, pili and flagella."},
    {t:"prose", text:"**Contrast** is the difference in light between the specimen and its surroundings. Each microscope makes contrast in its own way."},
    {t:"table", title:"Types of microscopy", head:["Type", "How it works", "Use to remember"], rows:[["**Bright field**", "Difference in **contrast** between the specimen and the surrounding medium", "Stained smears"], ["**Phase contrast**", "Difference in the **phases of light**, depending on whether the structure is opaque, translucent or transparent", "Living, unstained cells"], ["**Dark field**", "Light reaches the specimen from the **sides**", "**Treponemes**"], ["**Fluorescence**", "A **fluorescent dye** lights up. An antigen-antibody reaction with the dye also gives **fluorescence**", "Labelled antibody tests"], ["**Electron**", "Electrons are used in place of light. The product is a **micrograph**", "Very small structures"]], noFolders:true, widths:[22, 48, 30], pad:"snug"},
    {t:"table", title:"Transmission vs scanning electron microscope", head:["Feature", "Transmission electron microscope (TEM)", "Scanning electron microscope (SEM)"], rows:[["Main use (key)", "**Internal detail**", "**3D images** of the surface"], ["Method", "Specimen is bombarded with a ray of electrons from an **electron gun**", "Surface is scanned"], ["Resolving power", "Higher", "**Lower**"], ["Extra use", "Cell ultrastructure", "**Forensics**"]], of:"Test"},
    {t:"case", label:"Question", prompt:"A genital ulcer sample is suspected to contain Treponema. Which microscope is usually used?", answer:"Dark field", rationale:"Treponemes are too thin for bright field. Side lighting makes them shine on a dark background."},
    {t:"case", label:"Why?", prompt:"1. Why are treponemes seen on dark field but not on Gram stain? 2. Why does SEM give a 3D image?", answer:"1. They are very thin and take up little stain. Light scattered from the sides makes them bright. 2. It collects electrons from the surface, not electrons that pass through the specimen."}
  ]},
  { id:"m5-s2", title:"II. Overview of Bacterial Structures", blocks:[
    {t:"checks", label:"Diagram 1", title:"Main structures of the bacterial cell", items:[{t:"**Cell wall**", sub:"Shape and protection"}, {t:"**Capsule**", sub:"Protection from being eaten"}, {t:"**Cell membrane**", sub:"Transport and energy"}, {t:"**Flagella**", sub:"Locomotion"}, {t:"**Fimbriae and pili**", sub:"Attachment and DNA transfer"}, {t:"**Cytoplasm**", sub:"Site of most metabolism"}, {t:"**Inclusions**", sub:"Storage"}, {t:"**Ribosomes**", sub:"Protein synthesis"}, {t:"**Nucleoid**", sub:"DNA"}, {t:"**Cell envelope**", sub:"Membrane, wall and, if present, the capsule"}]},
    {t:"prose", text:"**Encapsulated bacteria** differ in virulence and pathogenicity. Examples are ***Neisseria*** and ***Haemophilus***."},
    {t:"case", label:"Question", prompt:"A patient had a splenectomy after a road crash. Which vaccines should be given?", answer:"Vaccines against encapsulated bacteria", rationale:"Without a spleen, the patient is prone to infections by encapsulated bacteria."},
    {t:"case", label:"Why?", prompt:"1. Why does losing the spleen matter for encapsulated bacteria? 2. Why is the envelope clinically important?", answer:"1. The spleen filters blood and clears bacteria coated with antibody. Capsules block phagocytosis, so these bacteria depend on this clearance to be removed. 2. It is the part that faces the host and the drugs. It decides stain, virulence and many antibiotic targets."}
  ]},
  { id:"m5-s3", title:"III. Cell Wall: Function and Peptidoglycan", blocks:[
    {t:"checks", label:"Diagram 1", title:"Functions of the cell wall", items:[{t:"**Shape**", sub:"A rigid structure"}, {t:"**Protection**", sub:"Prevents **osmotic shock**. A thick wall is a defence mechanism {OT}"}, {t:"**Identification**", sub:"First method to tell bacteria apart. Gram stain depends on how the wall reacts {OT}"}, {t:"**Cell division**", sub:"Acts as a template {OT}"}, {t:"**Biosynthesis**", sub:"Primer for its own synthesis. It is not inert, and it has channels for active transport {OT}"}]},
    {t:"prose", text:"**Peptidoglycan** gives the wall its **rigidity**. It is unique to **Eubacteria**, the true bacteria. Its backbone is made of **NAM** (N-acetylmuramic acid) and **NAG** (N-acetylglucosamine)."},
    {t:"flow", label:"Diagram 1", title:"How peptidoglycan is built", nodes:[{t:"NAM and NAG alternate", sub:"Sugar backbone"}, {t:"Peptide side chains hang from NAM", sub:"D-alanine, DAP and lysine are key molecules"}, {t:"Cross-links join the chains", sub:"The wall becomes strong"}]},
    {t:"note", label:"Corrected · Jawetz", text:"The trans calls NAM and NAG the main chain peptide that cross-links. They are amino sugars that form the backbone. The cross-links are made by the peptide side chains, which contain D-alanine, diaminopimelic acid (DAP) and lysine."},
    {t:"head", text:"Drugs and enzymes that act on the wall", lvl:1},
    {t:"table", title:"Attack on the cell wall", head:["Agent", "Action"], rows:[["**Penicillin**", "Removes the **cross-linkages**, which leaves holes"], ["**Lysozyme**", "Immune defence that targets the wall and makes holes"]], noFolders:true, widths:[30, 70], pad:"snug"},
    {t:"case", label:"Question", prompt:"A bacterium is placed in water while penicillin is present, and it bursts. What was lost?", answer:"Cross-links of peptidoglycan", rationale:"The weak wall cannot resist osmotic pressure."},
    {t:"case", label:"Why?", prompt:"1. Why is penicillin harmless to human cells? 2. Why does penicillin work best on growing bacteria?", answer:"1. Human cells have no peptidoglycan, so there is no target. 2. It stops new cross-links. A cell that is not building wall does not need them."}
  ]},
  { id:"m5-s4", title:"IV. Gram-Positive, Gram-Negative and Special Walls", blocks:[
    {t:"figure", slot:"m5-f2", label:"Figure No. 2 and 3", caption:"Gram-negative and gram-positive cell walls", describes:"Left: diagrams of both walls. Right: electron micrographs. The caption in the trans reads Example of a Prokaryotic Cell."},
    {t:"table", title:"Gram-positive vs gram-negative cell wall", head:["Feature", "Gram-positive", "Gram-negative"], rows:[["Peptidoglycan (key)", "**Thick, 20–80 nm**", "**Thin, 2 nm**"], ["Outer membrane", "Absent", "**Present**, two layers"], ["Special molecule", "**Teichoic and teichuronic acids**", "**LPS** (lipopolysaccharide)"], ["Periplasmic space", "Not featured", "Amino acids, sugars, enzymes, D-glucose"], ["Porins", "Absent", "**Present**"], ["Pathogenicity in the lecture", "Lower", "**Most pathogenic**"]], of:"Agent"},
    {t:"prose", text:"**Teichoic and teichuronic acids** hold the peptidoglycan layers together. They make up 50% of the dry weight of the wall and **10% of the cell**."},
    {t:"table", title:"Parts of the gram-negative envelope", head:["Part", "Role"], rows:[["**Outer membrane**", "Bilayer. The inner part is like the cell membrane. The outer part carries LPS"], ["**LPS**", "**Lipid A** and **core**. Antigenic site and **endotoxin**. Adds to virulence {OT}"], ["**Porins**", "Channels for **passive diffusion** of small **hydrophilic** molecules (low molecular weight, LMW)"], ["**Lipoprotein**", "Stabilizes the outer membrane"], ["**Periplasmic space**", "Holds enzymes and sugars. **MDO** (membrane-derived oligosaccharides) do osmoregulation, which controls what enters and leaves"]], noFolders:true, widths:[28, 72], pad:"snug"},
    {t:"prose", text:"Always find out if an infection is gram-positive or gram-negative. {OT} A **diabetic foot** or a nonhealing wound may be **polymicrobial** if it turns **blue** or has a **foul smell**. The lecturer adds that it is better to overtreat than to undertreat."},
    {t:"head", text:"Walls that break the rule", lvl:1},
    {t:"table", title:"Exceptions", head:["Group", "Wall"], rows:[["***Mycobacterium tuberculosis***", "Large amount of **waxes** (**mycolic acid**). Resists harsh chemicals. **Acid-fast**"], ["***Mycoplasma***", "**No wall**. Membrane is stiffened by **sterols** (cholesterol)"], ["**Archaebacteria**", "Wall **without peptidoglycan**"]], noFolders:true, widths:[38, 62], pad:"snug"},
    {t:"prose", text:"**Acid-fast** means that a dye, put into the cell by **heating** or **detergent**, cannot be removed by **dilute hydrochloric acid (HCl)**."},
    {t:"note", label:"Corrected · Jawetz", text:"The trans says wall-less bacteria arise by mutation under antibiotics. That describes **L forms**, which lose their wall. ***Mycoplasma*** naturally lacks a wall. The trans also prints \"mycotic acids\" once: the right term is **mycolic acids**."},
    {t:"case", label:"Question", prompt:"Penicillin fails in a pneumonia caused by Mycoplasma. Why?", answer:"There is no cell wall", rationale:"Penicillin has no target in this organism."},
    {t:"case", label:"Why?", prompt:"1. Why does gram-negative sepsis cause shock? 2. Why are gram-negatives harder to reach with drugs?", answer:"1. Lipid A of LPS is an endotoxin. When bacteria die it is released and triggers a strong inflammatory response. 2. The outer membrane blocks large and hydrophobic drugs. Entry depends on porins."}
  ]},
  { id:"m5-s5", title:"V. Capsule", blocks:[
    {t:"prose", text:"The **capsule** or **glycocalyx** is a **thick, irregular, slimy coating**. It is **not found in all bacteria**. It is usually a **polysaccharide** but may be a **protein**. If it is **loosely** attached to the wall and does not exclude particles, it is a **slime layer**."},
    {t:"list", items:["Protects bacteria from **drying** and from **being eaten** (phagocytosis).", "Lets bacteria **stick to surfaces** and collect nutrients."]},
    {t:"table", title:"Nature of capsular substances", head:["Organism", "Capsular substance"], rows:[["## Gram-positive"], ["***Streptococcus pneumoniae***", "**Polysaccharides**. Type III has glucose and glucuronic acid (cellobiuronic acid). Other types have various sugars and amino acids"], ["***Streptococcus*** species", "Polysaccharides. **Hyaluronic acid** in **group A**. Others have amino sugars and uronic acids"], ["***Bacillus anthracis***", "**Gamma-glutamyl polypeptide**"], ["## Gram-negative"], ["***Haemophilus influenzae***", "**Polyribosephosphate**"], ["***Klebsiella*** species", "Polysaccharides: sugars such as hexoses, fucose and uronic acids"], ["***Neisseria meningitidis***", "Polysaccharides. N-acetylmannosamine phosphate polymer in **group A**. **Sialic acid** polymers in groups B and C"]], noFolders:true, widths:[36, 64], pad:"snug", caption:"Table No. 1 of the trans. Bacillus anthracis is the only protein capsule in the list."},
    {t:"case", label:"Question", prompt:"A capsule is digested by a protease but not by enzymes that cut sugars. Which organism is likely?", answer:"Bacillus anthracis", rationale:"Its capsule is a polypeptide."},
    {t:"case", label:"Why?", prompt:"1. Why does a capsule raise virulence? 2. Why can group A Streptococcus hide from immunity?", answer:"1. It is slippery and hides the wall, so phagocytes cannot attach well. 2. Its hyaluronic acid capsule looks like human connective tissue."}
  ]},
  { id:"m5-s6", title:"VI. Cell Membrane", blocks:[
    {t:"figure", slot:"m5-f4", label:"Figure No. 4", caption:"Cytoplasmic membrane", describes:"A phospholipid bilayer with integral, peripheral and surface proteins."},
    {t:"prose", text:"The **cell membrane** is a semipermeable barrier made of **protein and lipid**. It is a **unit membrane**: a **phospholipid bilayer** that is **hydrophobic inside** (fatty acid tails) and **hydrophilic outside** (phosphate heads)."},
    {t:"figure", slot:"m5-f5", label:"Figure No. 5", caption:"Phospholipid bilayer", describes:"Hydrophilic layers face out on both sides. The hydrophobic layer lies between them."},
    {t:"note", label:"Source note", text:"The trans gives protein 70% and lipid 40%, which adds to more than 100%. Take the point as more protein than lipid."},
    {t:"prose", text:"The wall and membrane are **metabolically active**, not inert. This is why they are **targets of antimicrobials**."},
    {t:"table", title:"Membrane proteins", head:["Type", "Location"], rows:[["**Integral**", "**Cross** the whole membrane"], ["**Peripheral**", "Only on the **outside** of the membrane"]], noFolders:true, widths:[30, 70], pad:"snug", caption:"Both make channels, pumps and energy. A common human pump is the Na-K ATPase."},
    {t:"table", title:"Membrane transport", head:["Type", "Direction", "Energy"], rows:[["**Passive**", "Higher to lower concentration", "None"], ["**Active**", "Lower to higher concentration", "Required"], ["**Group translocation**", "Uses certain channels {OT}. Example: **phosphotransferase** for the net uptake of certain **sugars**", "Required"]], noFolders:true, widths:[28, 50, 22], pad:"snug"},
    {t:"head", text:"Functions", lvl:1},
    {t:"checks", label:"Diagram 1", title:"Functions of the cell membrane", items:[{t:"**Transport**", sub:"Selective permeability to solutes and solvents. Solvents usually pass more often {OT}"}, {t:"**Energy**", sub:"Electron transport and oxidative phosphorylation in aerobes"}, {t:"**Excretion**", sub:"Hydrolytic exoenzymes"}, {t:"**Biosynthesis**", sub:"Carries enzymes and carrier molecules"}, {t:"**Sensing**", sub:"Receptors for chemotaxis and signal transduction. Chemotaxis is attraction to chemicals {OT}"}]},
    {t:"case", label:"Question", prompt:"A sugar enters the bacterium and is phosphorylated on the way in. Which transport is this?", answer:"Group translocation", rationale:"The phosphotransferase system changes the sugar during uptake."},
    {t:"case", label:"Why?", prompt:"1. Why does electron transport happen in the bacterial membrane? 2. Why can the membrane not let ions through freely?", answer:"1. Bacteria have no mitochondria. 2. Its center is hydrophobic, so charged particles need channels or pumps."}
  ]},
  { id:"m5-s7", title:"VII. Flagella", blocks:[
    {t:"prose", text:"**Flagella** are the common **organ of locomotion**. They are thread-like and made of **flagellin**, which is highly antigenic. This is the **H antigen**. They are **10–100 μm long** and **less than 0.2 μm wide**, and they are not the same as eukaryotic flagella."},
    {t:"table", title:"Arrangements of flagella", head:["Type", "Arrangement", "Example"], rows:[["**Monotrichous**", "One flagellum", "***Vibrio cholerae***, foodborne, explosive diarrhea"], ["**Lophotrichous**", "A **tuft on one side**", "***Bartonella bacilliformis***"], ["**Amphitrichous**", "Tufts on **both sides**", "***Spirillum serpens***"], ["**Peritrichous**", "**All around** the cell", "***Escherichia coli***"]], fromFig:"Table No. 2", noFolders:true, widths:[27, 33, 40], pad:"snug"},
    {t:"figure", slot:"m5-f6", label:"Figure No. 6", caption:"Flagella under the microscope", describes:"Panels labelled monotrichous, lophotrichous and peritrichous."},
    {t:"figure", slot:"m5-f7", label:"Figure No. 7", caption:"The flagellar apparatus", describes:"Filament, hook and basal body, with rings in the outer membrane, murein and cell membrane. The proton motive force drives the motor."},
    {t:"table", title:"Structure of a flagellum", head:["Part", "Feature"], rows:[["**Filament**", "Protein subunits in a **helical** 3D shape. It rotates"], ["**Hook**", "**Universal joint** that joins the filament to the motor"], ["**Basal body**", "Set of rings: one pair in gram-positive, two pairs in gram-negative. Anchors to the wall and is the motor for rotation"]], noFolders:true, widths:[26, 74], pad:"snug"},
    {t:"prose", text:"**Chemotaxis** is movement **toward a chemoattractant**. It is mostly seen with **lophotrichous** or **peritrichous** flagella. The flagella turn **clockwise** or **counterclockwise**. A posterior bundle forms when they turn together."},
    {t:"note", label:"AI explains", text:"Counterclockwise rotation gathers the flagella into one bundle, so the cell **runs** straight. Clockwise rotation separates them, so the cell **tumbles** and picks a new direction. The trans's \"~11 rotations\" fits the 11 rows of flagellin around the filament."},
    {t:"case", label:"Question", prompt:"A motile gram-negative rod has flagella around its whole surface. What is this arrangement?", answer:"Peritrichous", rationale:"Escherichia coli is the example."},
    {t:"case", label:"Why?", prompt:"1. Why do gram-negatives need two pairs of rings? 2. Why is the H antigen useful?", answer:"1. The flagellum must pass through an extra layer, the outer membrane. 2. Flagellin differs among strains, so antibodies to it can type the bacteria."}
  ]},
  { id:"m5-s8", title:"VIII. Fimbriae and Pili", blocks:[
    {t:"prose", text:"Both are **organs of attachment**."},
    {t:"table", title:"Fimbriae vs pili", head:["Feature", "Fimbriae", "Pili"], rows:[["Function (key)", "**Attachment**", "**Cell-to-cell transfer of DNA** (bacterial sex), recognition"], ["Length", "**Short**", "**Longer**"], ["Number", "**Numerous**", "**Fewer** per cell"], ["Protein", "Adhesins", "Pilin"]], of:"Agent"},
    {t:"prose", text:"**Motility** by pili is called **twitching**. There is **no rotation**, but a basal body is present."},
    {t:"figure", slot:"m5-f8", label:"Figure No. 8", caption:"Bacterial sex", describes:"A: separate cells. B: two cells joined by a pilus."},
    {t:"case", label:"Question", prompt:"Antibiotic resistance passes from one cell to another through a bridge. Which structure is used?", answer:"Sex pilus", rationale:"Pili transfer DNA between cells."},
    {t:"case", label:"Why?", prompt:"1. Why does losing fimbriae lower virulence? 2. Why is a pilus a concern in a hospital?", answer:"1. The bacterium can no longer stick, so it is washed away by urine or mucus. 2. It can pass resistance genes to other bacteria."}
  ]},
  { id:"m5-s9", title:"IX. Cytoplasm, Inclusions, Ribosomes and Nucleoid", blocks:[
    {t:"table", title:"Inside the cell", head:["Structure", "What to know"], rows:[["**Cytoplasm**", "**Soup of protein**. Not a liquid but a partly organized **gel**. Site of **most metabolism**"], ["**Inclusions**", "Chemicals gathered into a **solid** form, usually nonliving. Mostly **storage granules**: **sulfur**, **carbon** (glycogen, starch, poly-β-hydroxybutyrate) and **phosphate** (polyphosphate)"], ["**Ribosomes**", "Protein factory. Turn **mRNA into protein**. Very numerous"], ["**Nucleoid**", "Folded-up **DNA**, the genetic material and the source of the replication template. Most bacteria have **one large circle** of DNA"], ["**Plasmids**", "Several **smaller circles** of DNA that may also be present"]], noFolders:true, widths:[24, 76], pad:"snug"},
    {t:"note", label:"Corrected · Jawetz", text:"The trans gives Malassezia furfur as the example of sulfur inclusions. It is a yeast, not a bacterium. Sulfur granules are typical of bacteria that oxidize hydrogen sulfide."},
    {t:"prose", text:"Vaccine makers need **only a portion** of the genetic material of a bacterium. {OT}"},
    {t:"case", label:"Question", prompt:"A drug blocks bacterial ribosomes. Which process stops first?", answer:"Protein synthesis", rationale:"Ribosomes turn mRNA into protein."},
    {t:"case", label:"Why?", prompt:"1. Why do bacteria store polyphosphate or glycogen? 2. Why can a plasmid be lost without killing the cell?", answer:"1. They are reserves for energy and phosphate when nutrients run low. 2. The genes for basic life are on the chromosome. Plasmids carry extras."}
  ]},
  { id:"m5-s10", title:"X. Endospores", blocks:[
    {t:"prose", text:"An **endospore** is a **protective, dormant form** made **inside the cell**. Bacteria form it when conditions are bad, such as low humidity, dehydration or few nutrients. Spores can lie dormant for a long time, **even centuries**. {OT}"},
    {t:"list", items:["Found in ***Bacillus*** and ***Clostridium***, both **gram-positive** and medically important.", "Resist **heat, cold, desiccation and toxins**."]},
    {t:"figure", slot:"m5-f9", label:"Figure No. 9 and 10", caption:"Parts of an endospore", describes:"Left: electron micrograph. Right: diagram with core, cortex, inner and outer membranes, spore coat and exosporium."},
    {t:"flow", label:"Diagram 1", title:"Layers of the spore, inside to outside", nodes:[{t:"Core", sub:"DNA, ribosomes, some protein, low water"}, {t:"Cortex", sub:"Peptidoglycan with calcium dipicolinate, 10–15% of spore weight"}, {t:"Spore coat", sub:"Protein layer, very resistant"}, {t:"Exosporium", sub:"Outer, more diffuse protein layer, like an armor"}]},
    {t:"table", title:"Spores in real life", head:["Agent", "Lesson"], rows:[["***Bacillus anthracis***", "The **2001 Amerithrax attacks**, one week after 9/11, used its spores for **bioterrorism**. They are durable and easy to spread {OT}"], ["***Clostridium botulinum***", "Enters **canned goods** with deep or sharp **dents**. Without oxygen it makes **neurotoxins** that cause **botulism** {OT}"]], noFolders:true, widths:[34, 66], pad:"snug"},
    {t:"note", label:"AI explains", text:"Jawetz places calcium dipicolinate in the **core**, where it helps keep the DNA dry and stable. The trans lists it under the **cortex**. Expect the lecturer's version in his items."},
    {t:"case", label:"Question", prompt:"A can of food has a deep, sharp dent. Which organism is feared?", answer:"Clostridium botulinum", rationale:"It grows without oxygen and makes a neurotoxin."},
    {t:"case", label:"Why?", prompt:"1. Why do spores survive boiling? 2. Why are spores useful as a weapon?", answer:"1. The core has little water, and the coat and cortex protect it. 2. They are stable, easy to disperse and become active again inside the host."}
  ]},
  { id:"m5-s11", title:"XI. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["**Dark field** for treponemes. **SEM** for 3D images. **TEM** for internal detail.", "**Gram-positive**: thick peptidoglycan, 20–80 nm, teichoic acids. **Gram-negative**: thin, 2 nm, outer membrane with LPS.", "**Lipid A** is part of the endotoxin. **Porins** let small hydrophilic molecules pass.", "***Mycobacterium***: mycolic acid, acid-fast. ***Mycoplasma***: no wall, sterols.", "***Bacillus anthracis*** capsule is a **polypeptide**. Others in the table are polysaccharide or sugar-based.", "**Splenectomy**: vaccinate against encapsulated bacteria.", "Flagella: **mono** one, **lopho** one-sided tuft, **amphi** both sides, **peri** all around.", "**Fimbriae** attach. **Pili** transfer DNA.", "Spores: ***Bacillus*** and ***Clostridium***. Core, cortex, coat, exosporium."]}
  ]}
  ],
  summary: [
    "## I. Seeing Microorganisms: Microscopy",
    "Bright field: contrast with the medium",
    "Phase contrast: phases of light",
    "Dark field: light from the sides, treponemes",
    "Fluorescence: dye lights up",
    "TEM: internal detail. SEM: 3D, lower resolution",
    "## II. Overview of Bacterial Structures",
    "Encapsulated: Neisseria, Haemophilus",
    "Splenectomy: give vaccines",
    "## III. Cell Wall: Function and Peptidoglycan",
    "Shape, protection from osmotic shock, Gram reaction",
    "NAM and NAG backbone, peptide cross-links",
    "Penicillin removes cross-links",
    "Lysozyme makes holes in the wall",
    "## IV. Gram-Positive, Gram-Negative and Special Walls",
    "Gram-positive: 20–80 nm, teichoic and teichuronic acids",
    "Gram-negative: 2 nm, outer membrane, LPS, porins",
    "Lipoprotein stabilizes the outer membrane",
    "Mycobacterium: mycolic acid, acid-fast",
    "Mycoplasma: no wall, sterols",
    "Archaebacteria: no peptidoglycan",
    "## V. Capsule",
    "Usually polysaccharide, may be protein",
    "Loose coat: slime layer",
    "Bacillus anthracis: polypeptide",
    "Group A Streptococcus: hyaluronic acid",
    "## VI. Cell Membrane",
    "Phospholipid bilayer, hydrophobic inside",
    "Passive: high to low. Active: low to high with energy",
    "Group translocation: phosphotransferase for sugars",
    "## VII. Flagella",
    "Flagellin, H antigen",
    "Basal body rings: one pair gram-positive, two pairs gram-negative",
    "## VIII. Fimbriae and Pili",
    "Fimbriae: short, numerous, attachment",
    "Pili: longer, fewer, DNA transfer, twitching",
    "## IX. Cytoplasm, Inclusions, Ribosomes and Nucleoid",
    "Cytoplasm: gel, most metabolism",
    "Inclusions: storage granules",
    "Nucleoid: one large circle of DNA",
    "Plasmids: smaller circles",
    "## X. Endospores",
    "Bacillus and Clostridium",
    "Core, cortex, spore coat, exosporium",
    "Calcium dipicolinate: 10–15% of spore weight"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"Which microscope is usually used for treponemes?", lvl:1, opts:["Dark field", "Bright field", "Scanning electron", "Fluorescence"], a:0, r:"Light reaches the specimen from the sides. (Sec. I)", w:["", "Treponemes are too thin to see well", "It is used for 3D images", "It needs a dye"]},
    {q:"Which microscope gives 3D images?", lvl:1, opts:["TEM", "SEM", "Phase contrast", "Dark field"], a:1, r:"It has lower resolving power than TEM. (Sec. I)", w:["It shows internal detail", "", "It uses phases of light", "It uses side lighting"]},
    {q:"What is the product of an electron microscope called?", lvl:1, opts:["Radiograph", "Sonogram", "Micrograph", "Chromatogram"], a:2, r:"Electrons are used in place of light. (Sec. I)", w:["It is made with X-rays", "It is made with ultrasound", "", "It is made by separating chemicals"]},
    {q:"What makes contrast in a bright field microscope?", lvl:2, opts:["Light from the sides", "A fluorescent dye", "Electrons hitting the surface", "Specimen against its medium"], a:3, r:"Contrast is the difference in light. (Sec. I)", w:["This is dark field", "This is fluorescence", "This is SEM", ""]},
    {q:"Which bacteria need special cover after splenectomy?", lvl:1, opts:["Encapsulated bacteria", "Wall-less bacteria", "Spore-forming bacteria", "Acid-fast bacteria"], a:0, r:"Vaccines against them are given. (Sec. II)", w:["", "They are not the main risk", "They are not linked to the spleen", "They are handled by cell-mediated immunity"]},
    {q:"Which layer gives the cell wall its rigidity?", lvl:1, opts:["Lipopolysaccharide", "Phospholipid", "Peptidoglycan", "Flagellin"], a:2, r:"It is unique to Eubacteria. (Sec. III)", w:["It is in the outer membrane", "It is in the membrane", "", "It is in the flagellum"]},
    {q:"What does penicillin remove from the wall?", lvl:2, opts:["The outer membrane", "Cross-linkages", "Teichoic acids", "The capsule"], a:1, r:"This leaves holes in the wall. (Sec. III)", w:["Penicillin does not act here", "", "They are not the target", "It lies outside the wall"]},
    {q:"Which host enzyme makes holes in the bacterial wall?", lvl:1, opts:["Amylase", "Lipase", "Pepsin", "Lysozyme"], a:3, r:"It is part of immune protection. (Sec. III)", w:["It digests starch", "It digests fat", "It digests protein in the stomach", ""]},
    {q:"What does a rigid wall protect the cell from?", lvl:2, opts:["Mutation", "Osmotic shock", "Loss of plasmids", "Ribosome damage"], a:1, r:"It also gives the shape. (Sec. III)", w:["The wall does not protect DNA", "", "Plasmids are in the cytoplasm", "This is not a wall function"]},
    {q:"How thick is the gram-positive peptidoglycan layer?", lvl:1, opts:["20–80 nm", "2 nm", "200–800 nm", "0.2 nm"], a:0, r:"The gram-negative layer is 2 nm. (Sec. IV)", w:["", "This is gram-negative", "This is far too thick", "This is too thin"]},
    {q:"Which molecule is typical of gram-positive walls?", lvl:1, opts:["Lipid A", "Porin", "Mycolic acid", "Teichoic acid"], a:3, r:"It holds the layers together. (Sec. IV)", w:["It is part of gram-negative LPS", "It is in the outer membrane", "It is in mycobacteria", ""]},
    {q:"Which part of the gram-negative cell is the endotoxin?", lvl:1, opts:["Porin", "Lipoprotein", "LPS", "Flagellin"], a:2, r:"It contains lipid A and core. (Sec. IV)", w:["It is a channel", "It stabilizes the outer membrane", "", "It is the H antigen"]},
    {q:"What passes through porins?", lvl:2, opts:["Large hydrophobic drugs", "Small hydrophilic molecules", "Whole plasmids", "Ribosomes of other bacteria"], a:1, r:"This is passive diffusion. (Sec. IV)", w:["They are blocked", "", "They are too large", "They are too large"]},
    {q:"What stiffens the membrane of Mycoplasma?", lvl:1, opts:["Sterols", "Peptidoglycan", "Teichoic acid", "Mycolic acid"], a:0, r:"It has no wall, so cholesterol gives support. (Sec. IV)", w:["", "It has none", "It is a gram-positive wall molecule", "It is found in Mycobacterium"]},
    {q:"Which acid makes Mycobacterium acid-fast?", lvl:1, opts:["Sialic acid", "Teichoic acid", "Hyaluronic acid", "Mycolic acid"], a:3, r:"It is a waxy substance. (Sec. IV)", w:["It is in a meningococcal capsule", "It is in gram-positive walls", "It is in the group A capsule", ""]},
    {q:"Which organism has a polypeptide capsule?", lvl:1, opts:["Klebsiella species", "Streptococcus pneumoniae", "Bacillus anthracis", "Neisseria meningitidis"], a:2, r:"It is gamma-glutamyl polypeptide. (Sec. V)", w:["It has a polysaccharide capsule", "It has a polysaccharide capsule", "", "It has a polysaccharide capsule"]},
    {q:"What is a capsule called when it is loose and does not exclude particles?", lvl:1, opts:["Spore coat", "Exosporium", "Slime layer", "Periplasm"], a:2, r:"It is loosely attached to the wall. (Sec. V)", w:["It covers a spore", "It is the outermost spore layer", "", "It lies between the two membranes"]},
    {q:"What does the group A Streptococcus capsule contain?", lvl:2, opts:["Hyaluronic acid", "Polyribosephosphate", "Sialic acid", "Gamma-glutamyl polypeptide"], a:0, r:"It resembles host connective tissue. (Sec. V)", w:["", "This is Haemophilus influenzae", "This is meningococcus B and C", "This is Bacillus anthracis"]},
    {q:"Which part of the phospholipid bilayer is hydrophobic?", lvl:1, opts:["Phosphate heads", "Peripheral proteins", "Surface carbohydrates", "Fatty acid tails"], a:3, r:"The tails face the inside. (Sec. VI)", w:["They are hydrophilic", "They lie on the outside", "They face the fluid", ""]},
    {q:"Which transport moves molecules from low to high concentration?", lvl:2, opts:["Passive transport", "Active transport", "Simple diffusion", "Osmosis"], a:1, r:"It needs energy. (Sec. VI)", w:["It moves from high to low", "", "It is passive", "It is passive movement of water"]},
    {q:"Which proteins cross the whole membrane?", lvl:2, opts:["Peripheral", "Adhesins", "Integral", "Flagellins"], a:2, r:"They act as channels and pumps. (Sec. VI)", w:["They are only on the outside", "They are on fimbriae", "", "They form the filament"]},
    {q:"What is the H antigen made of?", lvl:1, opts:["Flagellin", "Lipid A", "Pilin", "Peptidoglycan"], a:0, r:"H stands for the flagellar antigen. (Sec. VII)", w:["", "It is in LPS", "It is in pili", "It is in the wall"]},
    {q:"Which bacterium is monotrichous?", lvl:1, opts:["Escherichia coli", "Vibrio cholerae", "Spirillum serpens", "Bartonella bacilliformis"], a:1, r:"It has one flagellum. (Sec. VII)", w:["It is peritrichous", "", "It is amphitrichous", "It is lophotrichous"]},
    {q:"Which flagellar part is the universal joint?", lvl:1, opts:["Filament", "Basal body", "Cortex", "Hook"], a:3, r:"It joins the filament to the motor. (Sec. VII)", w:["It is the long helical part", "It is the motor and anchor", "It is part of a spore", ""]},
    {q:"What is the main function of fimbriae?", lvl:1, opts:["Swimming", "Attachment", "Storage", "Protein synthesis"], a:1, r:"They carry adhesins. (Sec. VIII)", w:["This is the function of flagella", "", "This is the function of inclusions", "This is the function of ribosomes"]},
    {q:"Where does most bacterial metabolism happen?", lvl:1, opts:["Cytoplasm", "Capsule", "Nucleoid", "Exosporium"], a:0, r:"It is a partly organized gel. (Sec. IX)", w:["", "It is a coating", "It holds the DNA", "It is part of a spore"]},
    {q:"Which genus forms endospores?", lvl:1, opts:["Neisseria", "Escherichia", "Clostridium", "Klebsiella"], a:2, r:"Bacillus is the other genus. (Sec. X)", w:["It does not form spores", "It does not form spores", "", "It does not form spores"]},
    {q:"Which spore layer is made of peptidoglycan?", lvl:2, opts:["Core", "Spore coat", "Exosporium", "Cortex"], a:3, r:"The trans places calcium dipicolinate here. (Sec. X)", w:["It has DNA and ribosomes", "It is made of protein", "It is made of protein", ""]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A 25-year-old had a splenectomy last year and now has fever and shock. Which organism fits best?", lvl:3, opts:["Mycoplasma", "Streptococcus pneumoniae", "Mycobacterium tuberculosis", "Clostridium botulinum"], a:1, r:"It is encapsulated. (Sec. II)", w:["It has no wall and no classic capsule", "", "It causes slow disease", "It causes paralysis, not sepsis"]},
    {q:"A sputum smear stays red after washing with acid. Which wall component explains this?", lvl:3, opts:["Lipopolysaccharide", "Teichoic acid", "Mycolic acid", "Sialic acid"], a:2, r:"The waxy wall holds the dye. (Sec. IV)", w:["It does not hold the dye after acid", "It is linked to Gram-positive walls", "", "It is a capsule component"]},
    {q:"A young adult has pneumonia. No bacteria are seen on Gram stain and penicillin fails. What is the reason?", lvl:3, opts:["The organism has no wall", "The organism has a thick wall", "The organism is a spore", "The organism has two walls"], a:0, r:"Mycoplasma lacks peptidoglycan. (Sec. IV)", w:["", "It would stain purple", "Pneumonia is caused by growing cells", "No such bacterium is described"]},
    {q:"A patient with gram-negative bacteremia worsens after the first antibiotic dose. What was released?", lvl:4, opts:["Flagellin from the filament", "Teichoic acid", "Calcium dipicolinate", "Lipid A"], a:3, r:"Dying cells release endotoxin. (Sec. IV)", w:["It is not the main cause of shock", "It is in gram-positive walls", "It is in spores", ""]},
    {q:"A diabetic foot ulcer turns blue and smells foul. What do you suspect?", lvl:3, opts:["Polymicrobial infection", "Sterile inflammation", "Viral infection", "Normal healing"], a:0, r:"The lecturer advises looking for more than one organism. (Sec. IV)", w:["", "Colour change and odour suggest bacteria", "It does not give this picture", "A foul smell is not normal"]},
    {q:"Two strains of one bacterium are given to mice. Only the smooth, coated strain kills. What did the other strain lose?", lvl:4, opts:["Ribosomes", "Cell membrane", "Chromosome", "Capsule"], a:3, r:"The capsule stops phagocytosis. (Sec. V)", w:["It would not survive without them", "It would not survive without it", "It would not survive without it", ""]},
    {q:"A patient has explosive watery diarrhea after eating seafood. The bacterium has one flagellum. What is it?", lvl:3, opts:["Escherichia coli", "Vibrio cholerae", "Bartonella bacilliformis", "Spirillum serpens"], a:1, r:"Monotrichous. (Sec. VII)", w:["It has flagella all around", "", "It has a tuft on one side", "It has tufts on both sides"]},
    {q:"A strain of E. coli without fimbriae is put into the bladder. What will most likely happen?", lvl:4, opts:["It swims to the kidney", "It forms spores", "It is washed out by urine", "It causes sepsis faster"], a:2, r:"Attachment depends on adhesins. (Sec. VIII)", w:["It must first attach", "E. coli does not form spores", "", "It has lost a virulence factor"]},
    {q:"A sensitive bacterium becomes resistant after contact with a resistant one. What made the bridge?", lvl:4, opts:["Flagellum", "Capsule", "Pilus", "Porin"], a:2, r:"Pili transfer DNA between cells. (Sec. VIII)", w:["It is used to swim", "It protects from phagocytosis", "", "It is a channel in the outer membrane"]},
    {q:"Several mail workers inhale white powder and develop severe illness. Which form of the bacterium was used?", lvl:3, opts:["Endospore", "Biofilm", "Capsule", "L form"], a:0, r:"Bacillus anthracis spores are durable and easy to spread. (Sec. X)", w:["", "It grows on wet surfaces", "It is a coat, not a form that spreads in mail", "It has no wall and is fragile"]},
    {q:"Instruments are boiled for a few minutes, but Clostridium later grows from them. What explains this?", lvl:4, opts:["The bacteria gained a plasmid", "Spores survive heat", "The bacteria lost their wall", "The bacteria are acid-fast"], a:1, r:"The spore core has little water. (Sec. X)", w:["This does not protect from boiling", "", "They would be weaker", "This is about staining"]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why does penicillin not harm human cells?", lvl:2, opts:["They have thicker walls", "They have larger ribosomes", "They have porins", "They have no peptidoglycan"], a:3, r:"Pattern: why item. The drug has no target. (Sec. III)", w:["Human cells have no wall", "Penicillin does not act on ribosomes", "Porins are in gram-negative bacteria", ""]},
    {q:"Why are gram-negatives often harder to treat?", lvl:2, opts:["Their peptidoglycan is thicker", "They have no metabolism", "The outer membrane blocks drugs", "They always form spores"], a:2, r:"Pattern: why item. Drugs must pass through porins. (Sec. IV)", w:["It is thinner, 2 nm", "They are metabolically active", "", "Spore formers here are gram-positive"]},
    {q:"All are found in gram-negative cells EXCEPT", lvl:3, opts:["Teichoic acid", "Porins", "Lipoprotein", "Periplasmic space"], a:0, r:"Pattern: negative stem. Teichoic acid is gram-positive. (Sec. IV)", w:["", "Present in the outer membrane", "Stabilizes the outer membrane", "Holds enzymes and sugars"]},
    {q:"Which pair is correct?", lvl:3, opts:["B. anthracis, sialic acid", "Group A Streptococcus, polypeptide", "N. meningitidis B, hyaluronic acid", "H. influenzae, polyribosephosphate"], a:3, r:"Pattern: series. Know the whole capsule table. (Sec. V)", w:["It is a polypeptide", "It is hyaluronic acid", "It is sialic acid", ""]},
    {q:"Which is NOT a function of the capsule?", lvl:3, opts:["Protection from drying", "Protein synthesis", "Sticking to surfaces", "Protection from being eaten"], a:1, r:"Pattern: negative stem. Ribosomes make protein. (Sec. V)", w:["True", "", "True", "True"]},
    {q:"Why do some bacteria use group translocation?", lvl:2, opts:["To let water leave the cell", "To take up certain sugars", "To rotate the flagella", "To pass DNA to another cell"], a:1, r:"Pattern: function. The phosphotransferase system is the example. (Sec. VI)", w:["Water moves by osmosis", "", "The motor does this", "Pili do this"]},
    {q:"A flagellum has only one pair of rings. What does this tell you?", lvl:3, opts:["The cell is gram-positive", "The cell is gram-negative", "The cell is not motile", "The cell is a eukaryote"], a:0, r:"Pattern: two-step. There is no outer membrane to cross. (Sec. VII)", w:["", "It would have two pairs", "It has a flagellum", "Eukaryotic flagella have no such rings"]},
    {q:"Which statement about pili is false?", lvl:3, opts:["They are longer than fimbriae", "They are fewer per cell", "They allow transfer of DNA", "They move by rotation"], a:3, r:"Pattern: negative stem. Pili move by twitching, with no rotation. (Sec. VIII)", w:["True", "True", "True", ""]},
    {q:"Why is the cytoplasm not simply a liquid?", lvl:2, opts:["It is a solid crystal", "It is made only of DNA", "It is a partly organized gel", "It is filled with air"], a:2, r:"Pattern: definition. It is called a soup of protein. (Sec. IX)", w:["It is not solid", "DNA is in the nucleoid", "", "Gas does not fill it"]},
    {q:"Why does a bacterium form a spore?", lvl:2, opts:["It is ready to multiply", "Conditions are unfavorable", "It is about to conjugate", "It has too many nutrients"], a:1, r:"Pattern: why item. The spore keeps it viable. (Sec. X)", w:["A spore is dormant", "", "Conjugation uses pili", "Low nutrients trigger spores"]},
    {q:"Which order is correct from inside to outside?", lvl:3, opts:["Core, cortex, coat, exosporium", "Cortex, core, coat, exosporium", "Core, coat, cortex, exosporium", "Exosporium, coat, cortex, core"], a:0, r:"Pattern: sequence. (Sec. X)", w:["", "The core is innermost", "The cortex is under the coat", "This is outside to inside"]}
  ]}
  ],
  match: [
    {id:"m5-mt1", title:"Microscope to use", left:"Microscope", right:"Use", pairs:[["Dark field", "Treponemes", "Light from the sides"], ["SEM", "3D surface images", "Lower resolving power"], ["TEM", "Internal detail", "Electron gun"], ["Fluorescence", "Labelled antibody", "Dye lights up"], ["Phase contrast", "Unstained living cells", "Phases of light"]]},
    {id:"m5-mt2", title:"Organism to wall or capsule", left:"Organism", right:"Feature", pairs:[["Mycoplasma", "No wall, sterols", "Penicillin has no target"], ["Mycobacterium", "Mycolic acid", "Acid-fast"], ["Bacillus anthracis", "Polypeptide capsule", "Gamma-glutamyl"], ["Haemophilus influenzae", "Polyribosephosphate", "Capsule"], ["Group A Streptococcus", "Hyaluronic acid", "Capsule"]]},
    {id:"m5-mt3", title:"Structure to function", left:"Structure", right:"Function", pairs:[["Flagella", "Locomotion", "Flagellin"], ["Fimbriae", "Attachment", "Adhesins"], ["Pili", "DNA transfer", "Bacterial sex"], ["Ribosomes", "Protein synthesis", "From mRNA"], ["Inclusions", "Storage", "Granules"], ["Porins", "Passive diffusion", "Small hydrophilic molecules"]], extra:["Photosynthesis"]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|m5", value:{title:"M5 · Introduction to Bacteriology: Bacterial Cell Structure", tables:[
  {title:"Cell walls", head:["Group", "Wall"], rows:[["**Gram-positive**", "Thick, teichoic acids"], ["**Gram-negative**", "Thin, outer membrane, LPS"], ["**Mycobacterium**", "Mycolic acid"], ["**Mycoplasma**", "None, sterols"], ["**Archaebacteria**", "No peptidoglycan"]]},
  {title:"Capsules", head:["Organism", "Substance"], rows:[["**S. pneumoniae**", "Polysaccharide"], ["**Group A Streptococcus**", "Hyaluronic acid"], ["B. anthracis", "Polypeptide"], ["H. influenzae", "Polyribosephosphate"], ["N. meningitidis B and C", "Sialic acid"]]},
  {title:"Flagella", head:["Type", "Example"], rows:[["**Monotrichous**", "Vibrio cholerae"], ["**Lophotrichous**", "Bartonella bacilliformis"], ["**Amphitrichous**", "Spirillum serpens"], ["**Peritrichous**", "Escherichia coli"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
