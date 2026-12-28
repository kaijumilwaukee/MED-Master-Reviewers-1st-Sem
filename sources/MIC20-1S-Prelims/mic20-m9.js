// MIC20 1st Sem M9 Review of the Immune System
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "m9", short: "M9 · Review of the Immune System",
  meta: "Module 9 · Dr. Olivia Victoria Bondoc · July 1, 2026",
  look: "vivid",
  sections: [
  { id:"m9-s1", title:"I. Introduction to Immunity", blocks:[
    {t:"note", label:"Source note", text:"Built from Module 9 of the trans, based on the discussion of Dr. Bondoc (July 1, 2026). It includes notes of Batch 2027, tagged {OT}. Page 3 of the trans is headed Module 1. Corrections are checked against Jawetz, Melnick and Adelberg's Medical Microbiology."},
    {t:"prose", text:"**Immunity** is the ability to **ward off disease** caused by microbes or their products and to protect against environmental agents. {OT}"},
    {t:"list", items:["The immune system **recognizes, responds to and destroys** invading microorganisms: bacteria, viruses, fungi and parasites.", "In short, it **searches for foreign (nonself) antigens** and destroys them.", "It uses **tissues** such as epithelium, not only cells.", "It keeps **surveillance** for new antigens on **tumor cells** and leaves **normal (self)** antigens on healthy cells unharmed."]},
    {t:"table", title:"Antigen and antibody", head:["Term", "Meaning"], rows:[["**Antigen**", "A substance that **induces the production of antibodies**"], ["**Antibody**", "A **protein** made in response to a particular pathogen"]], noFolders:true, widths:[25, 75], pad:"snug"},
    {t:"prose", text:"There are **two mechanisms**: **innate** and **adaptive** immunity. {OT}"},
    {t:"case", label:"Question", prompt:"The immune system attacks a tumor but spares nearby normal cells. What does it recognize?", answer:"New or foreign antigens on the tumor cells", rationale:"Self antigens on healthy cells are left alone."},
    {t:"case", label:"Why?", prompt:"1. Why do immunosuppressed patients have more cancers? 2. Why is telling self from nonself vital?", answer:"1. Immune surveillance is weaker, so abnormal cells are not removed. 2. If the system attacks self antigens, autoimmune disease follows."}
  ]},
  { id:"m9-s2", title:"II. Origin of the Immune Cells", blocks:[
    {t:"prose", text:"Most blood cells come from **hematopoietic stem cells (HSC)**. These become **multipotent progenitors (MPP)**, which follow one of two lines."},
    {t:"figure", slot:"m9-f1", label:"Figure No. 1", caption:"Origin of blood cells", describes:"The common myeloid progenitor and the common lymphoid progenitor with their daughter cells."},
    {t:"table", title:"Common myeloid vs common lymphoid progenitor", head:["Feature", "Common myeloid progenitor (CMP)", "Common lymphoid progenitor (CLP)"], rows:[["Makes (key)", "**Granulocytes, erythrocytes, platelets**", "B and T cells, NK cells, dendritic cells"], ["Also in the figure", "Megakaryocyte, mast cell, monocyte and macrophage", "Plasma cell from the B cell"]], of:"Agent"},
    {t:"list", items:["**Natural killer (NK) cells** are lymphoid cells, but they work in **innate** immunity.", "**Dendritic cells** sit in **mucous membranes** and **under the epithelium**, so they can detect what enters the body."]},
    {t:"note", label:"AI explains", text:"Dendritic cells can come from **both** lines. Jawetz and most texts derive many of them from the myeloid line. The lecture places them under the lymphoid line, so use this for the items of the lecturer."},
    {t:"case", label:"Question", prompt:"Which lymphoid cell belongs to innate immunity?", answer:"NK cell", rationale:"It does not need prior exposure."},
    {t:"case", label:"Why?", prompt:"1. Why does chemotherapy lower all blood counts? 2. Why are dendritic cells placed under the epithelium?", answer:"1. It harms dividing progenitors in the marrow, which are the source of every line. 2. This is where microbes first enter, so they can sample them at once."}
  ]},
  { id:"m9-s3", title:"III. Innate Immunity", blocks:[
    {t:"prose", text:"**Innate immunity** responds **rapidly** to any offending agent. It is the early warning system and is **present at birth**. {OT}"},
    {t:"figure", slot:"m9-f2", label:"Figure No. 2", caption:"Innate and adaptive immunity", describes:"Innate immunity acts within hours, 0 to 12. Adaptive immunity acts over days, 1 to 7."},
    {t:"checks", label:"Diagram 1", title:"Features of innate immunity", items:[{t:"**Always available**", sub:"Ready to attack at once"}, {t:"**Nonspecific**", sub:"Does not recognize specific microbes"}, {t:"**No memory**"}, {t:"**Prevents entry**", sub:"And removes microbes that get in. Example: epithelium"}], caption:"From the notes of Batch 2027."},
    {t:"table", title:"Parts of innate immunity", head:["Part", "Role"], rows:[["**Epithelial barrier**", "Lining of the **skin, GI tract and mucous membranes**. Initial barrier"], ["**Phagocytes**", "**Neutrophils, macrophages, monocytes, dendritic cells**. Mostly neutrophils and monocytes. They **engulf** and destroy with enzymes in the **phagolysosome**"], ["**Dendritic cells**", "Phagocytes and **antigen-presenting cells (APCs)**"], ["**Complement**", "**Plasma proteins** of the complement system"], ["**NK cells**", "Once called **null cells**. Lyse foreign targets. Protect against viruses and tumor cells"]], noFolders:true, widths:[27, 73], pad:"snug"},
    {t:"head", text:"Toll-like receptors and cytokines", lvl:1},
    {t:"flow", label:"Diagram 1", title:"How innate cells are activated", nodes:[{t:"PAMP on a microbe", sub:"LPS, flagellin, peptidoglycan, DNA, RNA of viruses"}, {t:"Toll-like receptor binds it", sub:"TLR in the plasma membrane or cytoplasm of a defensive cell"}, {t:"Cytokines are released", sub:"Chemical messengers"}, {t:"Macrophages and dendritic cells are recruited", sub:"Microbes are isolated and destroyed"}, {t:"T and B cells are activated", sub:"Adaptive immunity begins"}]},
    {t:"prose", text:"**PAMPs** are pathogen-associated molecular patterns. They act as **warning flags** that the host recognizes with **toll-like receptors (TLRs)**."},
    {t:"prose", text:"**Cytokines** are proteins that regulate the **intensity and duration** of the immune response. They can activate cells or **inhibit** a response. Their main role is **communication and regulation**."},
    {t:"case", label:"Question", prompt:"A receptor on a macrophage binds LPS. Name the receptor type and the LPS category.", answer:"Toll-like receptor, and PAMP", rationale:"Binding triggers cytokine release."},
    {t:"case", label:"Why?", prompt:"1. Why does gram-negative infection cause fever quickly? 2. Why can NK cells kill cells that hide from T cells?", answer:"1. LPS binds toll-like receptors, and the cytokines released raise body temperature. 2. They attack cells that have lost normal surface MHC, which many tumors and virus-infected cells do."}
  ]},
  { id:"m9-s4", title:"IV. Adaptive Immunity", blocks:[
    {t:"prose", text:"When innate immunity **cannot control** the infection, **adaptive immunity** takes over. It is slower but stronger."},
    {t:"flow", label:"Diagram 1", title:"From innate to adaptive", nodes:[{t:"Microbe crosses the barrier"}, {t:"Dendritic cell engulfs it", sub:"Acts as an APC"}, {t:"It presents protein pieces to T cells"}, {t:"T and B cells respond", sub:"Specific, with memory"}]},
    {t:"checks", label:"Diagram 1", title:"Features of adaptive immunity", items:[{t:"**Specific**", sub:"Adjusts to one particular microbe"}, {t:"**Slower**", sub:"It needs previous exposure and several steps"}, {t:"**Memory**", sub:"On the next exposure it already knows how to attack"}], caption:"From the notes of Batch 2027."},
    {t:"table", title:"B lymphocytes vs T lymphocytes", head:["Feature", "B lymphocytes", "T lymphocytes"], rows:[["Mature in (key)", "**Bone marrow**", "**Thymus**"], ["Number", "Fewer", "**More numerous**"], ["Function", "Become **plasma cells** that make antibodies", "Become effector T cells"]], of:"Agent"},
    {t:"prose", text:"In the **thymus**, T cells that are **self-reactive** are **eliminated**. Those that can recognize **MHC** are **retained**."},
    {t:"table", title:"Innate vs adaptive immunity", head:["Feature", "Innate", "Adaptive"], rows:[["Memory (key)", "**None**", "**Present**"], ["Specificity", "Nonspecific", "**Specific**"], ["Speed", "**Hours**", "**Days**"], ["Cells", "Phagocytes, NK cells, dendritic cells", "B and T lymphocytes"]], of:"Agent"},
    {t:"case", label:"Question", prompt:"A child had chickenpox and does not get it again after exposure. Which feature explains this?", answer:"Memory of adaptive immunity", rationale:"Memory cells respond at once."},
    {t:"case", label:"Why?", prompt:"1. Why are self-reactive T cells removed? 2. Why does a first infection make you sicker than the second?", answer:"1. If they leave the thymus they can attack the body and cause autoimmune disease. 2. The first adaptive response takes days. The second starts from memory cells."}
  ]},
  { id:"m9-s5", title:"V. Antigen, Epitope and Hapten", blocks:[
    {t:"table", title:"Sources of antigens", head:["Group", "Examples"], rows:[["**Microbial**", "Capsules, cell walls, flagella, fimbriae, bacterial **toxins**, viral coats"], ["**Nonmicrobial**", "**Pollen, egg white**, blood cell surface molecules, molecules on **transplanted** tissues and organs"]], noFolders:true, widths:[27, 73], pad:"snug"},
    {t:"prose", text:"**Epitopes** are the parts of an antigen to which **specific antibodies bind**. One antigen can have many."},
    {t:"figure", slot:"m9-f3", label:"Figure No. 3", caption:"Antigen structure", describes:"Antibody A and antibody B bind different epitopes on one bacterial cell."},
    {t:"prose", text:"A **hapten** is a molecule **too small** to stimulate antibody formation by itself. It needs a **carrier protein** (a serum protein)."},
    {t:"figure", slot:"m9-f4", label:"Figure No. 4", caption:"Hapten", describes:"Hapten molecules plus a carrier molecule form a hapten-carrier conjugate."},
    {t:"case", label:"Question", prompt:"Penicillin is a small molecule, but it can cause allergy after it binds serum protein. What is penicillin here?", answer:"A hapten", rationale:"The serum protein is the carrier."},
    {t:"case", label:"Why?", prompt:"1. Why can one bacterium trigger many antibodies? 2. Why does a hapten need a carrier?", answer:"1. Each of its antigens has several epitopes, and each epitope fits a different antibody. 2. It is too small to be presented to T cells, so B cells get no help."}
  ]},
  { id:"m9-s6", title:"VI. Antibody Structure", blocks:[
    {t:"list", items:["**Antibodies** are compact, relatively **soluble proteins**.", "Each recognizes and binds a **specific antigen**.", "They are **secreted by plasma cells** or attached to the membrane of a B cell.", "Each has **at least two identical antigen-binding sites**.", "Each monomer has two heavy chains and two light chains."]},
    {t:"figure", slot:"m9-f5", label:"Figure No. 5", caption:"Antibody monomer, the simplest structure", describes:"(a) Heavy and light chains with variable (V) and constant (C) regions, hinge and Fc stem. (b) A binding site on an epitope. (c) Antibodies by atomic force microscopy."},
    {t:"table", title:"Parts of the monomer", head:["Part", "Role"], rows:[["**Variable region (V)**", "Forms the **antigen-binding site** at the tips"], ["**Constant region (C)**", "Same within a class"], ["**Hinge region**", "Lets the arms move"], ["**Fc (stem) region**", "The stem, which binds cells and complement"]], noFolders:true, widths:[32, 68], pad:"snug"},
    {t:"case", label:"Question", prompt:"An enzyme cuts off the tips of an antibody. What can it no longer do?", answer:"Bind antigen", rationale:"The binding sites are in the variable regions at the tips."},
    {t:"case", label:"Why?", prompt:"1. Why does having two binding sites help? 2. Why can antibodies of one class act the same way against many microbes?", answer:"1. One antibody can link two microbes, so they clump and are cleared more easily. 2. They share the same constant region, which does the work after binding."}
  ]},
  { id:"m9-s7", title:"VII. Immunoglobulin Classes", blocks:[
    {t:"table", title:"Summary of immunoglobulin classes", head:["Feature", "IgG", "IgM", "IgA", "IgD", "IgE"], rows:[["**Structure**", "Monomer", "**Pentamer**", "**Dimer** with secretory component", "Monomer", "Monomer"], ["**Share of serum antibody**", "80%", "5–10%", "10–15%", "0.2%", "0.002%"], ["**Location**", "Blood, lymph, intestine", "Blood, lymph, B cell surface as monomer", "**Secretions**: tears, saliva, mucus, intestine, milk. Blood, lymph", "B cell surface, blood, lymph", "Bound to **mast and basophil** cells, blood"], ["**Molecular weight**", "150,000", "970,000", "405,000", "175,000", "190,000"], ["**Half-life in serum**", "23 days", "5 days", "6 days", "3 days", "2 days"], ["**Complement fixation**", "**Yes**", "**Yes**", "No, may be yes by the alternative pathway", "No", "No"], ["**Placental transfer**", "**Yes**", "No", "No", "No", "No"], ["**Known functions**", "Enhances phagocytosis, neutralizes toxins and viruses, protects **fetus and newborn**", "Effective against microorganisms and agglutinating antigens. **First antibody** in initial infection", "**Mucosal** protection", "Serum function not known. On B cells it helps start the response", "**Allergic reactions**, possibly lysis of **parasitic worms**"]], fromFig:"Table No. 1", noFolders:true, widths:[16, 17, 17, 18, 16, 16], pad:"tight", minW:860, caption:"IgG is the only class that crosses the placenta. IgA percentage is much higher if secretions are counted."},
    {t:"note", label:"Source note", text:"Table No. 1 of the trans is a picture of a textbook table labelled Table 17.1. It is typed out here in our usual design."},
    {t:"case", label:"Question", prompt:"A newborn has IgM against rubella. Is this from the mother?", answer:"No, the baby made it", rationale:"IgM does not cross the placenta, so it means infection of the baby."},
    {t:"case", label:"Why?", prompt:"1. Why does a high IgM suggest a recent infection? 2. Why is IgM so good at agglutination?", answer:"1. It is the first antibody made in response to an initial infection. 2. It is a pentamer with ten binding sites, so it links many particles."}
  ]},
  { id:"m9-s8", title:"VIII. Major Histocompatibility Complex", blocks:[
    {t:"prose", text:"The major histocompatibility complex (MHC) is also called the **human leukocyte antigen (HLA) complex**. It lies on **chromosome 6**."},
    {t:"list", items:["It was first found as a genetic locus that coded antigens responsible for the **rejection of tumor grafts**.", "Its gene products are the major antigens in **transplant rejection** and **immune tolerance**.", "MHC molecules **bind peptide antigens** and **present them to T cells**.", "The **T-cell receptor (TCR)** recognizes only peptide antigens presented by MHC. This is **MHC restriction**."]},
    {t:"table", title:"MHC class I vs class II", head:["Feature", "Class I", "Class II"], rows:[["Presents to (key)", "**CD8** T cells", "**CD4** T cells"], ["Loci", "**HLA-A, B, C**", "**HLA-DP, DQ, DR**"], ["Polypeptides", "Chain of 45,000 with **β2-microglobulin** of 12,000", "**α** 33,000, **β** 29,000, **Ii** 30,000"], ["Found on", "**Most nucleated somatic cells**, except brain and retina", "**APCs**: macrophages, dendritic cells, B cells. Also IFN-γ-activated cells"], ["Peptide size", "8–10 residues", "10–30 or more residues"]], of:"Agent"},
    {t:"note", label:"AI explains", text:"Memory aid: the product is always 8. Class I with CD8 is 1 × 8. Class II with CD4 is 2 × 4."},
    {t:"case", label:"Question", prompt:"A liver cell infected with hepatitis B virus shows viral peptide on class I. Which cell responds?", answer:"CD8 cytotoxic T cell", rationale:"Class I presents to CD8."},
    {t:"case", label:"Why?", prompt:"1. Why do red blood cells lack class I? 2. Why is HLA matched before a kidney transplant?", answer:"1. They have no nucleus. Class I is on nucleated cells. 2. HLA molecules are the main targets in rejection."}
  ]},
  { id:"m9-s9", title:"IX. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["**CMP**: granulocytes, erythrocytes, platelets. **CLP**: B, T, NK and dendritic cells in the lecture.", "**Innate**: hours, nonspecific, no memory. **Adaptive**: days, specific, memory.", "**TLRs** recognize **PAMPs**, then **cytokines** are released.", "**B cells** mature in bone marrow, **T cells** in the thymus.", "**Epitope** is the binding part. **Hapten** needs a carrier protein.", "**IgG**: 80%, crosses the placenta. **IgM**: pentamer, first. **IgA**: secretions. **IgE**: allergy, worms.", "**Class I**: HLA-A, B, C, CD8. **Class II**: HLA-DP, DQ, DR, CD4.", "MHC is on **chromosome 6**."]}
  ]}
  ],
  summary: [
    "## I. Introduction to Immunity",
    "Search for nonself antigens and destroy them",
    "Antigen: induces antibody",
    "Antibody: protein made against it",
    "## II. Origin of the Immune Cells",
    "HSC to MPP, then CMP or CLP",
    "CMP: granulocytes, erythrocytes, platelets",
    "CLP: B cells, T cells, NK cells, dendritic cells",
    "## III. Innate Immunity",
    "Present at birth, rapid, nonspecific, no memory",
    "Epithelium, phagocytes, complement, NK cells",
    "TLRs bind PAMPs, then cytokines are released",
    "NK cells: viruses and tumor cells",
    "## IV. Adaptive Immunity",
    "Specific, slower, stronger, memory",
    "B cells mature in the bone marrow",
    "T cells mature in the thymus",
    "Self-reactive T cells are eliminated",
    "## V. Antigen, Epitope and Hapten",
    "Epitope: antibody binding part",
    "Hapten: too small, needs a carrier protein",
    "## VI. Antibody Structure",
    "Two heavy chains and two light chains",
    "At least two identical binding sites",
    "Variable region binds antigen",
    "## VII. Immunoglobulin Classes",
    "IgG: 80%, half-life 23 days, crosses the placenta",
    "IgM: pentamer, first antibody",
    "IgA: dimer in secretions",
    "IgD: on B cells",
    "IgE: mast cells and basophils, allergy",
    "## VIII. Major Histocompatibility Complex",
    "HLA complex on chromosome 6",
    "Class I: HLA-A, B, C on nucleated cells, CD8",
    "Class II: HLA-DP, DQ, DR on APCs, CD4",
    "TCR sees only peptide on MHC"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"What is a substance that induces antibody production?", lvl:1, opts:["Antigen", "Cytokine", "Complement", "Lysozyme"], a:0, r:"Foreign antigens are the main target. (Sec. I)", w:["", "It is a messenger protein", "It is a group of plasma proteins", "It is an enzyme"]},
    {q:"What is an antibody made of?", lvl:1, opts:["Lipid", "DNA", "Protein", "Starch"], a:2, r:"It is made in response to a pathogen. (Sec. I)", w:["It is not a lipid", "It is not a nucleic acid", "", "It is not a carbohydrate"]},
    {q:"What does immune surveillance look for on tumor cells?", lvl:2, opts:["Normal self antigens", "New antigens", "Extra ribosomes", "Thicker cell walls"], a:1, r:"These are foreign to the body. (Sec. I)", w:["These are spared", "", "They are not detected", "Human cells have none"]},
    {q:"Which progenitor makes platelets?", lvl:1, opts:["Common lymphoid", "Plasma cell", "Dendritic cell", "Common myeloid"], a:3, r:"It also makes granulocytes and erythrocytes. (Sec. II)", w:["It makes B, T and NK cells", "It makes antibody", "It is a mature cell", ""]},
    {q:"Which cell comes from the common lymphoid progenitor?", lvl:1, opts:["Neutrophil", "Erythrocyte", "Megakaryocyte", "T cell"], a:3, r:"B cells and NK cells do as well. (Sec. II)", w:["It is a granulocyte", "It is myeloid", "It is myeloid", ""]},
    {q:"Where are dendritic cells usually found?", lvl:2, opts:["Inside red blood cells", "Under the epithelium", "Only in the thymus", "Only in the urine"], a:1, r:"They detect what enters the body. (Sec. II)", w:["This is not a location of cells", "", "They are in many tissues", "This is not their site"]},
    {q:"Which cell was once called a null cell?", lvl:1, opts:["B cell", "Plasma cell", "NK cell", "Monocyte"], a:2, r:"It differs from B and T cells. (Sec. III)", w:["It makes antibody", "It secretes antibody", "", "It is a phagocyte"]},
    {q:"What do toll-like receptors recognize?", lvl:1, opts:["PAMPs", "Self antigens", "Haptens", "Antibodies"], a:0, r:"LPS and flagellin are examples. (Sec. III)", w:["", "They look for microbial patterns", "These need a carrier", "Fc receptors bind these"]},
    {q:"Which proteins regulate the intensity and duration of the response?", lvl:1, opts:["Epitopes", "Porins", "Cytokines", "Haptens"], a:2, r:"They are chemical messengers. (Sec. III)", w:["They are parts of antigens", "They are bacterial channels", "", "They are small molecules"]},
    {q:"Where are engulfed microbes destroyed?", lvl:2, opts:["Nucleus", "Phagolysosome", "Ribosome", "Golgi apparatus"], a:1, r:"Enzymes are released there. (Sec. III)", w:["It holds the DNA", "", "It makes protein", "It packs proteins"]},
    {q:"Which is a PAMP?", lvl:2, opts:["IgG", "HLA-A", "Interferon", "Flagellin"], a:3, r:"It is part of the bacterial flagellum. (Sec. III)", w:["It is an antibody", "It is a self molecule", "It is a cytokine", ""]},
    {q:"Where do T cells mature?", lvl:1, opts:["Thymus", "Bone marrow", "Spleen", "Lymph node"], a:0, r:"T stands for thymus. (Sec. IV)", w:["", "B cells mature here", "It filters the blood", "It is where they meet antigen"]},
    {q:"What happens to self-reactive T cells?", lvl:2, opts:["They are eliminated", "They become B cells", "They become plasma cells", "They are released first"], a:0, r:"This happens in the thymus. (Sec. IV)", w:["", "They do not change line", "These come from B cells", "This would cause autoimmunity"]},
    {q:"Which feature belongs to adaptive immunity?", lvl:1, opts:["Presence at birth", "Memory", "Action within minutes", "Lack of specificity"], a:1, r:"It is also specific. (Sec. IV)", w:["This is innate", "", "This is innate", "This is innate"]},
    {q:"Which cell links innate and adaptive immunity?", lvl:2, opts:["Circulating erythrocyte", "Platelet", "Dendritic cell", "Mast cell"], a:2, r:"It presents antigen to T cells. (Sec. IV)", w:["It carries oxygen", "It helps clotting", "", "It is linked to allergy"]},
    {q:"What is the part of the antigen where the antibody binds?", lvl:1, opts:["Hapten", "Hinge", "Carrier", "Epitope"], a:3, r:"One antigen can have many. (Sec. V)", w:["It is a small molecule", "It is part of the antibody", "It is a protein joined to a hapten", ""]},
    {q:"What does a hapten need to start an immune response?", lvl:1, opts:["Second hapten", "Antibiotic", "Carrier protein", "Red blood cell lysis"], a:2, r:"It is too small by itself. (Sec. V)", w:["This is still too small", "It is not a carrier", "", "It is not needed"]},
    {q:"How many heavy chains does an antibody monomer have?", lvl:1, opts:["Two", "One", "Four", "Five"], a:0, r:"It also has two light chains. (Sec. VI)", w:["", "There are two", "This is the total number of chains", "IgM has five monomers"]},
    {q:"Which cell secretes antibody?", lvl:2, opts:["T cell", "Macrophage", "NK cell", "Plasma cell"], a:3, r:"It comes from the B cell. (Sec. VI)", w:["It does not make antibody", "It engulfs microbes", "It kills target cells", ""]},
    {q:"Which immunoglobulin is a pentamer?", lvl:1, opts:["IgG", "IgM", "IgD", "IgE"], a:1, r:"It has the highest molecular weight. (Sec. VII)", w:["It is a monomer", "", "It is a monomer", "It is a monomer"]},
    {q:"Which immunoglobulin makes up 80% of serum antibody?", lvl:1, opts:["IgA", "IgM", "IgG", "IgE"], a:2, r:"It has a half-life of 23 days. (Sec. VII)", w:["It is 10–15%", "It is 5–10%", "", "It is 0.002%"]},
    {q:"Which immunoglobulin is bound to mast cells?", lvl:1, opts:["IgE", "IgM", "IgA", "IgG"], a:0, r:"It causes allergic reactions. (Sec. VII)", w:["", "It is in blood and on B cells", "It is in secretions", "It is in blood and lymph"]},
    {q:"Which immunoglobulin is found in breast milk as a dimer?", lvl:2, opts:["IgD", "IgA", "IgE", "IgM"], a:1, r:"It has a secretory component. (Sec. VII)", w:["It is on the B cell surface", "", "It is bound to mast cells", "It is a pentamer"]},
    {q:"Which two classes fix complement?", lvl:2, opts:["IgD and IgE", "IgA and IgD", "IgE and IgA", "IgG and IgM"], a:3, r:"This is in the summary table. (Sec. VII)", w:["They do not", "They do not by the classical path", "They do not by the classical path", ""]},
    {q:"On which chromosome is the MHC?", lvl:1, opts:["9", "11", "21", "6"], a:3, r:"It is also called the HLA complex. (Sec. VIII)", w:["The ABO gene is here", "The beta globin gene is here", "It is linked to Down syndrome", ""]},
    {q:"Which loci are class II?", lvl:1, opts:["HLA-A, B, C", "HLA-DP, DQ, DR", "HLA-A and DR only", "HLA-B and DQ only"], a:1, r:"They are found on APCs. (Sec. VIII)", w:["These are class I", "", "This mixes the classes", "This mixes the classes"]},
    {q:"Class I MHC presents peptide to which cell?", lvl:2, opts:["CD4 T cell", "B cell", "CD8 T cell", "Neutrophil"], a:2, r:"The peptide has 8–10 residues. (Sec. VIII)", w:["This is class II", "It binds free antigen", "", "It has no T-cell receptor"]},
    {q:"What is MHC restriction?", lvl:2, opts:["TCR sees peptide only on MHC", "MHC is found on one cell type only", "B cells need MHC to bind antigen", "MHC limits the size of the thymus"], a:0, r:"It is a rule of T-cell recognition. (Sec. VIII)", w:["", "Class I is on most cells", "They bind free antigen", "It does not"]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A newborn has IgM against Toxoplasma. What does this mean?", lvl:3, opts:["The baby is infected", "The mother passed it", "The baby was vaccinated", "The baby is allergic"], a:0, r:"The baby made the antibody. (Sec. VII)", w:["", "IgM does not cross the placenta", "There is no such routine vaccine", "This is IgE"]},
    {q:"A farmer has intestinal worms and wheezing. Which antibody is likely high?", lvl:3, opts:["IgD", "IgM", "IgE", "IgG"], a:2, r:"IgE is linked to worms and allergy. (Sec. VII)", w:["It is on B cells", "It is the first antibody in new infection", "", "It is not the typical one here"]},
    {q:"A patient lacks one antibody class and has repeated sinus, lung and gut infections. Which class is missing?", lvl:4, opts:["IgE", "IgA", "IgD", "IgM on mast cells"], a:1, r:"IgA protects mucosal surfaces. (Sec. VII)", w:["Its lack does not cause this", "", "Its lack causes little disease", "IgE is the one bound there"]},
    {q:"Two people have antibody to hepatitis A. One has only IgM, the other only IgG. Who has the recent infection?", lvl:4, opts:["The one with IgG", "Both of them", "Neither of them", "The one with IgM"], a:3, r:"IgM is made first. (Sec. VII)", w:["This points to past infection or vaccination", "The classes differ in timing", "IgM suggests recent infection", ""]},
    {q:"A patient has a rash after a small-molecule drug binds to serum albumin. What is albumin here?", lvl:3, opts:["The hapten", "The carrier", "The epitope", "The antibody"], a:1, r:"The drug is the hapten. (Sec. V)", w:["This is the drug", "", "This is a part of the antigen", "Albumin is not an antibody"]},
    {q:"A baby is born without a thymus. Which cells will be most affected?", lvl:4, opts:["T cells", "B cells", "Neutrophils", "Platelets"], a:0, r:"T cells mature in the thymus. (Sec. IV)", w:["", "They mature in the bone marrow", "They mature in the bone marrow", "They come from megakaryocytes"]},
    {q:"A mouse lacks all toll-like receptors. What happens after bacteria enter?", lvl:4, opts:["Antibodies form within minutes", "The skin barrier disappears", "Cytokine release is weak", "Memory cells respond at once"], a:2, r:"TLRs start the innate response. (Sec. III)", w:["They need days", "It is still there", "", "There was no previous exposure"]},
    {q:"On day 1 of a new infection, which cells do most of the work?", lvl:3, opts:["Memory B cells", "Plasma cells", "Effector T cells", "Neutrophils"], a:3, r:"Innate cells act within hours. (Sec. III)", w:["There was no previous exposure", "They need days to develop", "They need days to develop", ""]},
    {q:"A virus stops infected cells from showing class I. Which cell can no longer find them?", lvl:4, opts:["NK cell", "B cell", "CD8 T cell", "Neutrophil"], a:2, r:"Class I presents to CD8. (Sec. VIII)", w:["It attacks cells without class I", "It does not need MHC to bind antigen", "", "It does not read MHC"]},
    {q:"A patient rejects a kidney from an unmatched donor. Which molecules are the main targets?", lvl:3, opts:["Toll-like receptors", "Complement proteins", "Flagellins", "HLA molecules"], a:3, r:"HLA is the human MHC. (Sec. VIII)", w:["They sense microbes", "They are not the graft antigens", "They are bacterial", ""]},
    {q:"A vaccinated nurse is exposed to hepatitis B and does not get sick. Which feature protected the nurse?", lvl:3, opts:["Immunologic memory", "Epithelial barrier alone", "Lack of exposure", "Passive transfer"], a:0, r:"Memory cells respond quickly. (Sec. IV)", w:["", "Exposure passed this barrier", "The nurse was exposed", "The nurse made the antibody"]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why is the NK cell unusual?", lvl:2, opts:["Myeloid but adaptive", "Lymphoid but innate", "It makes antibody", "It matures into a platelet"], a:1, r:"Pattern: why item. Line and function differ. (Sec. II)", w:["It is lymphoid", "", "B cells do this", "Platelets come from megakaryocytes"]},
    {q:"Why does innate immunity treat every microbe the same way?", lvl:2, opts:["It has too many memory cells", "It uses only antibodies", "It has no specific recognition", "It acts after 7 days"], a:2, r:"Pattern: why item. It detects shared patterns. (Sec. III)", w:["It has none", "These are adaptive", "", "It acts within hours"]},
    {q:"All are phagocytes EXCEPT", lvl:3, opts:["Monocyte", "T lymphocyte", "Neutrophil", "Dendritic cell"], a:1, r:"Pattern: negative stem. T cells do not engulf microbes. (Sec. III)", w:["Phagocyte", "", "Phagocyte", "Phagocyte"]},
    {q:"Which is NOT a PAMP?", lvl:3, opts:["LPS", "Peptidoglycan", "Viral RNA", "Serum albumin"], a:3, r:"Pattern: negative stem. Albumin is a self protein. (Sec. III)", w:["On gram-negative bacteria", "In bacterial walls", "Sensed by TLRs", ""]},
    {q:"Which pair is correct?", lvl:3, opts:["B cell, bone marrow", "T cell, spleen", "NK cell, thymus", "Platelet, thymus"], a:0, r:"Pattern: series. Match the cell and its place. (Sec. IV)", w:["", "It matures in the thymus", "It does not mature there", "It comes from the marrow"]},
    {q:"Why can egg white cause an immune reaction?", lvl:2, opts:["It contains bacteria", "It is a cytokine", "It is a hapten", "It is a nonself protein"], a:3, r:"Pattern: why item. Antigens can be nonmicrobial. (Sec. V)", w:["It is a nonmicrobial antigen", "It is a food protein", "It is large enough by itself", ""]},
    {q:"Why does a newborn have antibody without infection?", lvl:2, opts:["IgM crossed the placenta", "IgG crossed the placenta", "IgE crossed the placenta", "The baby had memory cells"], a:1, r:"Pattern: why item. Only IgG crosses. (Sec. VII)", w:["It does not cross", "", "It does not cross", "It had no exposure"]},
    {q:"Which statement about IgE is false?", lvl:3, opts:["It is a monomer", "Its half-life is 2 days", "It fixes complement", "It binds basophils"], a:2, r:"Pattern: negative stem. Only IgG and IgM are listed as yes. (Sec. VII)", w:["True", "True", "", "True"]},
    {q:"Which list goes from most to least in serum?", lvl:3, opts:["IgG, IgA, IgM, IgD, IgE", "IgM, IgG, IgA, IgE, IgD", "IgA, IgG, IgD, IgM, IgE", "IgG, IgE, IgM, IgA, IgD"], a:0, r:"Pattern: sequence. Recall 80%, 10–15%, 5–10%, 0.2%, 0.002%. (Sec. VII)", w:["", "IgG is the most abundant", "IgG is the most abundant", "IgE is the least"]},
    {q:"Which cell has class II MHC?", lvl:3, opts:["Neuron", "Red blood cell", "Skeletal muscle cell", "Macrophage"], a:3, r:"Pattern: one discriminator. Class II is on antigen-presenting cells. (Sec. VIII)", w:["It lacks even class I in this table", "It has no nucleus", "It has class I", ""]},
    {q:"Which pair is mismatched?", lvl:3, opts:["Class II, 8–10 residues", "Class I, HLA-B", "Class II, HLA-DR", "Class I, β2-microglobulin"], a:0, r:"Pattern: negative stem. Class II binds 10–30 or more. (Sec. VIII)", w:["", "Correct", "Correct", "Correct"]}
  ]}
  ],
  match: [
    {id:"m9-mt1", title:"Immunoglobulin to feature", left:"Class", right:"Feature", pairs:[["IgG", "Crosses the placenta", "80% of serum antibody"], ["IgM", "Pentamer", "First antibody"], ["IgA", "Dimer in secretions", "Mucosa"], ["IgE", "Bound to mast cells", "Allergy"], ["IgD", "On B cells, function unclear", "0.2%"]]},
    {id:"m9-mt2", title:"Term to meaning", left:"Term", right:"Meaning", pairs:[["Epitope", "Antibody binding site on an antigen", "Antigenic determinant"], ["Hapten", "Too small to act alone", "Needs a carrier"], ["PAMP", "Microbial warning flag", "LPS, flagellin"], ["TLR", "Receptor for microbial patterns", "On defensive cells"], ["Cytokine", "Chemical messenger", "Regulates the response"]]},
    {id:"m9-mt3", title:"Cell to role", left:"Cell", right:"Role", pairs:[["Plasma cell", "Secretes antibody", "From the B cell"], ["NK cell", "Kills virus-infected and tumor cells", "Innate lymphoid cell"], ["Dendritic cell", "Presents antigen", "Links both systems"], ["CD8 T cell", "Reads class I MHC", "Cytotoxic"], ["CD4 T cell", "Reads class II MHC", "Helper"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|m9", value:{title:"M9 · Review of the Immune System", tables:[
  {title:"Immunoglobulins", head:["Class", "Key point"], rows:[["**IgG**", "Crosses the placenta"], ["**IgM**", "First, pentamer"], ["**IgA**", "Secretions"], ["**IgD**", "B cell surface"], ["**IgE**", "Allergy, worms"]]},
  {title:"MHC", head:["Class", "Loci", "T cell"], rows:[["**I**", "HLA-A, B, C", "CD8"], ["**II**", "HLA-DP, DQ, DR", "CD4"]]},
  {title:"Innate and adaptive", head:["Feature", "Innate", "Adaptive"], rows:[["Time", "Hours", "Days"], ["**Specific**", "No", "Yes"], ["**Memory**", "No", "Yes"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
