// MIC20 1st Sem M10 Immune Response
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "m10", short: "M10 · Immune Response",
  meta: "Module 10 · Dr. Kimmy Valentin · July 10, 2026",
  look: "vivid",
  sections: [
  { id:"m10-s1", title:"I. What an Immune Response Is", blocks:[
    {t:"note", label:"Source note", text:"Built from Module 10 of the trans, based on the discussion of Dr. Valentin (July 10, 2026). Notes from older batches are tagged {OT}. Corrections are checked against Jawetz, Melnick and Adelberg's Medical Microbiology."},
    {t:"prose", text:"The **immune response** is the body's **coordinated defense** against foreign substances called **antigens**."},
    {t:"flow", label:"Diagram 1", title:"Steps of an immune response", nodes:[{t:"Recognition", sub:"Antigen-presenting cells find and show the antigen"}, {t:"Activation", sub:"B cells and T cells"}, {t:"Elimination", sub:"The antigen is removed"}, {t:"Memory", sub:"Immunologic memory develops"}]},
    {t:"checks", label:"Diagram 1", title:"Four features of the adaptive response", items:[{t:"**Specificity**", sub:"One response for one antigen"}, {t:"**Diversity**", sub:"Many antigens can be recognized"}, {t:"**Memory**", sub:"A faster response the next time"}, {t:"**Self-tolerance**", sub:"Self is not attacked"}]},
    {t:"case", label:"Question", prompt:"A person has autoimmune thyroid disease. Which feature of the adaptive response failed?", answer:"Self-tolerance", rationale:"The immune system attacked self cells."},
    {t:"case", label:"Why?", prompt:"1. Why does the body need diversity? 2. Why does memory matter for vaccines?", answer:"1. It cannot predict which microbe will come, so it must have many different receptors ready. 2. The vaccine leaves memory cells, so the real infection meets a fast response."}
  ]},
  { id:"m10-s2", title:"II. Antigen-Presenting Cells", blocks:[
    {t:"prose", text:"**Antigen-presenting cells (APCs)** process antigens and present **antigenic peptides** to **T lymphocytes** through major histocompatibility complex (MHC) molecules."},
    {t:"flow", label:"Diagram 1", title:"What an APC does", nodes:[{t:"Capture the antigen"}, {t:"Process it into peptides"}, {t:"Present on MHC"}, {t:"Activate T cells"}, {t:"Start adaptive immunity"}]},
    {t:"checks", label:"Diagram 1", title:"The three APCs", items:[{t:"**Dendritic cells**", sub:"**Most potent**"}, {t:"**Macrophages**"}, {t:"**B lymphocytes**"}]},
    {t:"case", label:"Question", prompt:"Which APC is the most potent?", answer:"Dendritic cell", rationale:"It is the best at activating T cells."},
    {t:"case", label:"Why?", prompt:"1. Why can T cells not respond without APCs? 2. Why is the B cell also an APC?", answer:"1. T cells do not bind free antigen. Their receptor reads peptide on MHC. 2. It takes in the antigen it binds and shows its peptides on MHC class II to helper T cells."}
  ]},
  { id:"m10-s3", title:"III. Adaptive Immunity: A Dual System", blocks:[
    {t:"list", items:["It targets **specific pathogens after exposure**. {OT}", "It comes into play **only when innate defenses fail**. {OT}", "It can tell **self from nonself**. {OT}", "It adapts its fight to specific pathogens, toxins and other substances. {OT}", "**Vaccination** harnesses this response. {OT}"]},
    {t:"prose", text:"Adaptive immunity is a **dual system** with **humoral** and **cellular** parts. The cells come from **pluripotent stem cells** in the **bone marrow** or **fetal liver**, and are found mainly in blood and lymphoid organs. {OT}"},
    {t:"table", title:"Humoral vs cell-mediated immunity", head:["Feature", "Humoral", "Cell-mediated"], rows:[["Mediated by (key)", "**B lymphocytes**", "**T lymphocytes**"], ["Product", "**Antibodies**", "**Activated T cells**"], ["Best against", "**Extracellular** microbes", "**Intracellular** microbes"]], of:"Agent"},
    {t:"case", label:"Question", prompt:"A bacterium lives inside macrophages. Which arm of adaptive immunity is needed?", answer:"Cell-mediated", rationale:"Antibodies cannot reach inside cells."},
    {t:"case", label:"Why?", prompt:"1. Why does a patient with few B cells get repeated pneumococcal infection? 2. Why does the body need both arms?", answer:"1. Pneumococcus is extracellular, and antibodies are the main defense. 2. Some microbes stay outside cells and others hide inside."}
  ]},
  { id:"m10-s4", title:"IV. Humoral Immune Response", blocks:[
    {t:"prose", text:"The **humoral immune response (HIR)** is the **antibody-mediated** response against **extracellular microorganisms and toxins**. The cells involved are B lymphocytes, plasma cells, helper T cells and APCs."},
    {t:"list", items:["Lymphocytes are first made in the **fetal liver**. By the **3rd month** of fetal life, B cells are made and mature in the **red bone marrow**. {OT}", "**Immunoglobulins** for one specific antigen coat the surface of each B cell. An activated B cell secretes the **same** immunoglobulin. {OT}"]},
    {t:"figure", slot:"m10-f1", label:"Figure No. 1", caption:"Humoral immune response", describes:"A B cell binds antigen, engulfs it, shows fragments on MHC, gets help from a T cell and becomes antibody-producing plasma cells."},
    {t:"flow", label:"Diagram 1", title:"From antigen to antibody", nodes:[{t:"Antigen triggers the B cell"}, {t:"B cell engulfs and digests it", sub:"Antigenic fragments form"}, {t:"Fragments bind MHC", sub:"A helper T cell is attracted"}, {t:"Helper T cell releases cytokines"}, {t:"B cell matures into plasma cells"}, {t:"Plasma cells secrete antibodies"}]},
    {t:"head", text:"Effectors of humoral immunity", lvl:1},
    {t:"prose", text:"**Effectors** do the final action that destroys or removes the infectious agent. Here they are **plasma cells** and **antibodies**."},
    {t:"table", title:"What antibodies do", head:["Action", "How"], rows:[["**Neutralization**", "Binds surface proteins and **blocks attachment** to host cells"], ["**Agglutination**", "Binds several pathogens at once and forms **clumps**, which move less and are filtered easily"], ["**Opsonization**", "**Coats** the pathogen so phagocytes engulf it"], ["**Complement activation**", "Starts the complement cascade"], ["**Immune memory**", "Protects on the next exposure"]], noFolders:true, widths:[30, 70], pad:"snug"},
    {t:"case", label:"Question", prompt:"Antitoxin keeps tetanus toxin from binding to nerve cells. Which antibody action is this?", answer:"Neutralization", rationale:"The antibody blocks attachment."},
    {t:"case", label:"Why?", prompt:"1. Why do B cells need helper T cells? 2. Why does humoral immunity fail against a virus already in a cell?", answer:"1. The cytokines of helper T cells drive B cells to become plasma cells and memory cells. 2. Antibodies do not enter cells. They act before entry."}
  ]},
  { id:"m10-s5", title:"V. Antibodies and Immunoglobulin Classes", blocks:[
    {t:"prose", text:"**Antibodies** are compact, soluble proteins made for a specific antigen. They are **secreted by plasma cells** or **attached to B cells**. {OT}"},
    {t:"list", items:["**Valence** is the **number of antigen-binding sites**. Most human antibodies have two, so they are **bivalent**. {OT}", "The simplest structure is the **monomer**. {OT}"]},
    {t:"note", label:"Corrected · Jawetz", text:"The notes list IgM and IgG on the B cell surface. Mature naive B cells carry **IgM and IgD**, which agrees with the IgD row below."},
    {t:"prose", text:"Mature naive B cells carry IgM and IgD."},
    {t:"table", title:"Immunoglobulin classes", head:["Class", "Serum share", "Key facts"], rows:[["**IgG**", "80%", "Crosses vessel walls into tissue fluid. Protects against circulating bacteria and viruses, **neutralizes toxins**, triggers complement, helps phagocytes"], ["**IgM**", "6%", "**Pentamer** of 5 monomers held by the **J (joining) chain**. Too large to leave vessels or cross the placenta. Main antibody to **ABO** antigens. Good at **clumping** and complement. **Appears first**"], ["**IgA**", "13%", "**Most abundant in secretions**. **Secretory IgA** is a **dimer** from plasma cells in mucosa. Prevents attachment. Short-lived immunity"], ["**IgD**", "0.02%", "Resembles IgG. In blood, lymph and on **B cells**. No well-defined function"], ["**IgE**", "0.002%", "Slightly larger than IgG. Fc binds **mast cells and basophils**. Releases mediators in **allergy**. Useful against **parasitic worms**"]], noFolders:true, widths:[14, 16, 70], pad:"snug", caption:"From the notes of Batch 2027. Module 9 gives IgM 5–10%, IgA 10–15% and IgD 0.2%."},
    {t:"prose", text:"In a **serologic test**, a positive **IgM** suggests **acute primary infection**. A positive **IgG** suggests secondary infection or memory. {OT}"},
    {t:"prose", text:"Antibodies come in different **sizes and arrangements**. IgG also enhances the work of phagocytic cells. IgE is a potent inducer of **erythema**, or redness. {OT}"},
    {t:"case", label:"Question", prompt:"A patient is dengue IgG positive and IgM negative. What does this suggest?", answer:"Past exposure", rationale:"IgM would be positive in an acute primary infection."},
    {t:"case", label:"Why?", prompt:"1. Why does an ABO mismatch cause a severe reaction at once? 2. Why does IgE cause symptoms within minutes?", answer:"1. IgM against ABO antigens is already present, clumps red cells and activates complement. 2. It is already bound to mast cells. The antigen links the IgE and the mediators are released."}
  ]},
  { id:"m10-s6", title:"VI. Cell-Mediated Immune Response", blocks:[
    {t:"prose", text:"The cell-mediated immune response (CMIR) is mediated by **T lymphocytes**. It removes **intracellular pathogens** and **abnormal cells**."},
    {t:"list", items:["T cells **do not bind antigen directly**. APCs process it and show the peptide. {OT}", "**T-cell receptors (TCRs)** recognize the peptide. {OT}", "T cells mature in the **thymus**, then live in blood and lymphoid organs. {OT}", "It is best against **viruses** and some **intracellular bacteria**, such as ***Listeria monocytogenes*** and ***Mycobacterium leprae***. {OT}"]},
    {t:"figure", slot:"m10-f2", label:"Figure No. 2", caption:"Cell-mediated immune response", describes:"An APC shows antigen on MHC, the T cell secretes cytokines, and helper and cytotoxic T cells form."},
    {t:"flow", label:"Diagram 1", title:"From antigen to killing", nodes:[{t:"APC presents peptide on MHC"}, {t:"CD4 helper T cell is activated"}, {t:"Cytokines are released"}, {t:"CD8 cells, macrophages and neutrophils respond"}, {t:"Infected cells and pathogens are destroyed"}]},
    {t:"table", title:"Effectors of cell-mediated immunity", head:["Cell", "Role"], rows:[["**Cytotoxic T lymphocyte (CD8)**", "**Direct killer**. Releases **granzyme** and signals **apoptosis**"], ["**Helper T lymphocyte (CD4)**", "**Coordinator**. Kills indirectly by releasing **cytokines**"], ["**Activated macrophage**", "Kills intracellular pathogens such as ***Mycobacterium tuberculosis***"], ["**Natural killer cell**", "Works beside CD8 cells. Destroys infected cells that **evade** the immune system"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"head", text:"CD4 helper T cell subsets", lvl:1},
    {t:"table", title:"CD4 subsets", head:["Subset", "Action", "Target"], rows:[["**Th1**", "Activates **macrophages**. Makes **IFN-γ** (interferon gamma)", "**Intracellular bacteria**"], ["**Th2**", "Activates **mast cells and eosinophils**", "**Parasites**"], ["**Th17**", "**Neutrophil** recruitment", "**Fungi**"], ["**Treg**", "**Suppresses** excess response", "Maintains **tolerance**"]], noFolders:true, widths:[18, 50, 32], pad:"snug"},
    {t:"case", label:"Question", prompt:"A patient cannot make IFN-γ. Which infection is the biggest worry?", answer:"Mycobacterial infection", rationale:"Macrophages are not activated to kill it."},
    {t:"case", label:"Why?", prompt:"1. Why does losing CD4 cells weaken both arms? 2. Why does a lack of Treg cells cause autoimmunity?", answer:"1. CD4 cytokines help B cells make antibody and help CD8 cells and macrophages kill. 2. Nothing suppresses the excessive response, so tolerance is lost."}
  ]},
  { id:"m10-s7", title:"VII. Clinical Conditions by Type of Immunity", blocks:[
    {t:"table", title:"Predominantly humoral", head:["Setting", "Examples"], rows:[["**Extracellular bacteria**", "***Streptococcus pneumoniae***, ***Haemophilus influenzae***, ***Neisseria meningitidis***"], ["**Toxin neutralization**", "***Clostridium tetani***, ***Corynebacterium diphtheriae***"], ["**Viral neutralization before entry**", "Influenza virus, SARS-CoV-2"], ["**Vaccination**", "Hepatitis B vaccine, tetanus toxoid, pneumococcal vaccine"]], noFolders:true, widths:[38, 62], pad:"snug"},
    {t:"table", title:"Predominantly cell-mediated", head:["Setting", "Examples"], rows:[["**Intracellular bacteria**", "***Mycobacterium tuberculosis***, ***Listeria monocytogenes***"], ["**Viral infections**", "Hepatitis B virus, measles virus, varicella-zoster virus"], ["**Fungal infections**", "***Histoplasma capsulatum***, ***Candida***"], ["**Protozoal infections**", "***Toxoplasma gondii***, ***Leishmania***"], ["**Tumor surveillance**", "Removal of virus-infected and malignant cells"], ["**Transplant rejection**", "**Allograft rejection** by T lymphocytes"]], noFolders:true, widths:[38, 62], pad:"snug"},
    {t:"case", label:"Question", prompt:"Hepatitis B appears in both lists. Why?", answer:"The vaccine works by antibody, the infection is cleared by T cells", rationale:"Antibody blocks entry. T cells kill infected liver cells."},
    {t:"case", label:"Why?", prompt:"1. Why do drugs against T cells prevent transplant rejection? 2. Why do these same patients get fungal and viral infections?", answer:"1. Allograft rejection is mediated by T lymphocytes. 2. The drugs weaken cell-mediated immunity, which controls these microbes."}
  ]},
  { id:"m10-s8", title:"VIII. Immunologic Memory", blocks:[
    {t:"prose", text:"**Memory cells** persist for years or even decades after infection or vaccination."},
    {t:"table", title:"Memory B cells vs memory T cells", head:["Feature", "Memory B cells", "Memory T cells"], rows:[["On re-exposure (key)", "Become **plasma cells** rapidly", "**Activate** rapidly"], ["Quality", "**High-affinity** antibody", "Stronger **cytotoxic and helper** functions"], ["Result", "Faster secondary **humoral** response", "Stronger secondary **cellular** response"]], of:"Agent"},
    {t:"checks", label:"Diagram 1", title:"Clinical significance", items:[{t:"Basis of **booster immunization**"}, {t:"**Long-term protection** after infection or vaccination"}, {t:"**Less severe disease** upon re-exposure"}]},
    {t:"case", label:"Question", prompt:"A tetanus booster is given 10 years after the last dose. Which cells respond?", answer:"Memory B cells", rationale:"They quickly become plasma cells."},
    {t:"case", label:"Why?", prompt:"1. Why can a vaccinated person still catch a mild infection? 2. Why do vaccines come in several doses?", answer:"1. Memory speeds up the response. It reduces severity even if it does not stop every infection. 2. Each new exposure calls memory cells back and gives more antibody of higher affinity."}
  ]},
  { id:"m10-s9", title:"IX. Primary and Secondary Responses", blocks:[
    {t:"prose", text:"The **primary response** follows the **first** exposure to an antigen. The **secondary response** follows **later** exposure to the **same** antigen. The **lag phase** is the time from exposure until antibodies can be detected in the blood."},
    {t:"figure", slot:"m10-f3", label:"Figure No. 3", caption:"Primary and secondary immune responses", describes:"Antibody concentration over time. The second peak is faster and higher."},
    {t:"table", title:"Primary vs secondary immune response", head:["Feature", "Primary", "Secondary"], rows:[["Predominant antibody (key)", "**IgM**, followed by IgG", "**IgG**"], ["Lag phase", "**Long, 5–10 days**", "**Short, 1–3 days**"], ["Antibody level", "**Low**", "**Very high**"], ["Decline", "**Rapid**", "**Slow**, prolonged persistence"], ["Memory cells", "**Formed**", "**Rapidly activated**"], ["Affinity", "**Low**", "**High**"], ["Plasma cells", "Short-lived", "Long-lived in the bone marrow"], ["Seen in", "First infection", "Reinfection, vaccine booster"]], of:"Agent"},
    {t:"case", label:"Question", prompt:"Antibody rises on day 2 after exposure, is very high and is mostly IgG. Which response is this?", answer:"Secondary response", rationale:"The short lag and IgG give it away."},
    {t:"case", label:"Why?", prompt:"1. Why is the first response slow? 2. Why does affinity rise in the second response?", answer:"1. The few naive cells that fit the antigen must first be activated, multiply and mature. 2. Memory B cells were already selected for the best fit to the antigen."}
  ]},
  { id:"m10-s10", title:"X. Models of T and B Cell Cooperation", blocks:[
    {t:"table", title:"Antigen bridge vs linked recognition model", head:["Feature", "Antigen bridge", "Linked recognition"], rows:[["Status (key)", "**Older, historical**", "**More accepted**"], ["Idea", "The **antigen** is a physical **bridge** between the T cell and the B cell", "The **B cell** recognizes the **antigen**. The **helper T cell** recognizes a carrier protein peptide shown by the B cell"], ["MHC and processing", "**Not present**", "**MHC class II**"]], of:"Agent"},
    {t:"case", label:"Question", prompt:"A vaccine joins a bacterial sugar to a protein. Which model explains why the protein helps?", answer:"Linked recognition", rationale:"The B cell binds the sugar, and the T cell reads a peptide of the protein."},
    {t:"case", label:"Why?", prompt:"1. Why was the bridge model replaced? 2. Why do conjugate vaccines work better in infants?", answer:"1. It did not include antigen processing and MHC, which T cells need. 2. The carrier protein brings T-cell help, which a sugar alone cannot do."}
  ]},
  { id:"m10-s11", title:"XI. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["Features: **specificity, diversity, memory, self-tolerance**.", "**Dendritic cell** is the most potent APC.", "**Humoral**: B cells, antibody, extracellular. **Cell-mediated**: T cells, intracellular.", "**CD8** kills by granzyme and apoptosis. **CD4** coordinates by cytokines.", "**Th1** macrophages and IFN-γ. **Th2** parasites. **Th17** fungi. **Treg** tolerance.", "**Primary**: IgM, 5–10 days, low affinity. **Secondary**: IgG, 1–3 days, high affinity.", "**Linked recognition** uses MHC class II and is the accepted model."]}
  ]}
  ],
  summary: [
    "## I. What an Immune Response Is",
    "Recognition, activation, elimination, memory",
    "Specificity, diversity, memory, self-tolerance",
    "## II. Antigen-Presenting Cells",
    "Dendritic cells: most potent",
    "Macrophages and B lymphocytes",
    "Peptide is shown on MHC",
    "## III. Adaptive Immunity: A Dual System",
    "Humoral: B cells, extracellular",
    "Cell-mediated: T cells, intracellular",
    "## IV. Humoral Immune Response",
    "B cell, helper T cell, cytokines, plasma cell, antibody",
    "Neutralization: blocks attachment",
    "Agglutination: clumps",
    "Opsonization: coats for phagocytosis",
    "## V. Antibodies and Immunoglobulin Classes",
    "Valence: number of binding sites",
    "IgG: 80%, tissue fluid",
    "IgM: pentamer with J chain, first",
    "IgA: secretions, dimer",
    "IgE: mast cells, basophils, worms",
    "IgM positive: acute primary infection",
    "## VI. Cell-Mediated Immune Response",
    "CD8: granzyme, apoptosis",
    "CD4: cytokines",
    "Th1: macrophages, IFN-γ",
    "Th2: mast cells, eosinophils, parasites",
    "Th17: neutrophils, fungi",
    "Treg: tolerance",
    "## VII. Clinical Conditions by Type of Immunity",
    "Humoral: pneumococcus, tetanus toxin, vaccines",
    "Cell-mediated: tuberculosis, fungi, protozoa, graft rejection",
    "## VIII. Immunologic Memory",
    "Lasts years to decades",
    "Basis of boosters",
    "## IX. Primary and Secondary Responses",
    "Primary: lag 5–10 days, IgM, low affinity",
    "Secondary: lag 1–3 days, IgG, high affinity",
    "## X. Models of T and B Cell Cooperation",
    "Antigen bridge: older, no MHC",
    "Linked recognition: accepted, MHC class II"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"What are foreign substances that trigger the immune response called?", lvl:1, opts:["Antibodies", "Cytokines", "Granzymes", "Antigens"], a:3, r:"The response is against them. (Sec. I)", w:["They are the response", "They are messengers", "They are released by CD8 cells", ""]},
    {q:"Which feature prevents an attack on the body's own cells?", lvl:1, opts:["Antigen diversity", "Self-tolerance", "Specificity", "Memory"], a:1, r:"Its loss causes autoimmunity. (Sec. I)", w:["It covers many antigens", "", "It is about one antigen", "It is about re-exposure"]},
    {q:"Which APC is the most potent?", lvl:1, opts:["Tissue macrophage", "B lymphocyte", "Dendritic cell", "Neutrophil"], a:2, r:"It activates T cells best. (Sec. II)", w:["It is an APC but not the most potent", "It is an APC but not the most potent", "", "It is not in the list of APCs"]},
    {q:"Which molecule holds the peptide for T cells?", lvl:1, opts:["MHC", "IgG", "Granzyme", "J chain"], a:0, r:"T cells read peptide on MHC. (Sec. II)", w:["", "It is an antibody", "It kills target cells", "It joins IgM units"]},
    {q:"What is the correct order of APC work?", lvl:2, opts:["Present, capture, process", "Process, present, capture", "Capture, process, present", "Capture, present, process"], a:2, r:"T cell activation follows. (Sec. II)", w:["The antigen must first be caught", "The antigen must first be caught", "", "It must be cut before it is shown"]},
    {q:"Humoral immunity is best against which microbes?", lvl:1, opts:["Intracellular", "Microbes in the nucleus", "Only parasites", "Extracellular"], a:3, r:"Antibody works outside cells. (Sec. III)", w:["This is cell-mediated", "Antibody cannot reach them", "It covers more", ""]},
    {q:"Which procedure harnesses the adaptive response?", lvl:1, opts:["Vaccination", "Hand washing", "Isolation", "Sterilization"], a:0, r:"It is among the most important developments in medicine. (Sec. III)", w:["", "It removes microbes", "It limits contact", "It kills microbes on objects"]},
    {q:"Which cell secretes antibodies?", lvl:1, opts:["Helper T cell", "Plasma cell", "Macrophage", "Cytotoxic T cell"], a:1, r:"It comes from the B cell. (Sec. IV)", w:["It secretes cytokines", "", "It engulfs microbes", "It kills infected cells"]},
    {q:"What makes a B cell mature into a plasma cell?", lvl:2, opts:["Granzyme released from CD8 cells", "IgE from mast cells", "Cytokines from helper T cells", "Antigen in the thymus"], a:2, r:"T cell help is needed. (Sec. IV)", w:["It kills cells", "It is not a signal for this", "", "B cells mature in the marrow"]},
    {q:"What is the coating of a pathogen for easier phagocytosis?", lvl:1, opts:["Agglutination", "Opsonization", "Neutralization", "Apoptosis"], a:1, r:"Antibodies are opsonins. (Sec. IV)", w:["It is clumping", "", "It blocks attachment", "It is programmed cell death"]},
    {q:"What is the clumping of pathogens by antibodies?", lvl:1, opts:["Opsonization", "Neutralization", "Presentation", "Agglutination"], a:3, r:"Clumps are easier to filter. (Sec. IV)", w:["It is coating", "It blocks attachment", "This is done by APCs", ""]},
    {q:"What does the J chain do?", lvl:1, opts:["Joins the monomers of IgM", "Binds IgE to mast cells", "Carries IgG over the placenta", "Cuts the antigen into peptides"], a:0, r:"IgM is a pentamer. (Sec. V)", w:["", "The Fc region does this", "This is not its role", "This happens in APCs"]},
    {q:"Which class is most abundant in secretions?", lvl:1, opts:["IgG", "IgD", "IgA", "IgM"], a:2, r:"Secretory IgA is a dimer. (Sec. V)", w:["It is most abundant in serum", "It is on B cells", "", "It stays in vessels"]},
    {q:"A positive IgM test suggests what?", lvl:2, opts:["Old infection that has healed", "Allergy", "Past vaccination only", "Acute primary infection"], a:3, r:"IgM appears first. (Sec. V)", w:["This is IgG", "This is IgE", "This is mostly IgG", ""]},
    {q:"Why does IgM remain in the blood vessels?", lvl:2, opts:["It is too large", "It has no Fc region", "It binds to albumin", "It is destroyed in tissue"], a:0, r:"It has five monomers. (Sec. V)", w:["", "It has one", "This is not the reason", "This is not the reason"]},
    {q:"What does valence mean?", lvl:1, opts:["Speed of antigen binding", "Number of binding sites", "Weight of the antibody", "Number of heavy chains"], a:1, r:"Most human antibodies are bivalent. (Sec. V)", w:["This is not valence", "", "This is molecular weight", "This is structure"]},
    {q:"Which cell is the direct killer?", lvl:1, opts:["Helper T cell", "B cell", "Mast cell", "CD8 T cell"], a:3, r:"It uses granzyme. (Sec. VI)", w:["It coordinates", "It makes antibody", "It releases mediators", ""]},
    {q:"Which subset makes IFN-γ?", lvl:1, opts:["Th2", "Th1", "Th17", "Treg"], a:1, r:"It activates macrophages. (Sec. VI)", w:["It acts on mast cells and eosinophils", "", "It recruits neutrophils", "It suppresses"]},
    {q:"Which subset acts against parasites?", lvl:1, opts:["Th1", "Th17", "Th2", "Treg"], a:2, r:"It activates mast cells and eosinophils. (Sec. VI)", w:["It acts against intracellular bacteria", "It acts against fungi", "", "It maintains tolerance"]},
    {q:"Which subset maintains tolerance?", lvl:2, opts:["Treg", "Th1", "Th2", "Th17"], a:0, r:"It suppresses excess response. (Sec. VI)", w:["", "It promotes a response", "It promotes a response", "It promotes a response"]},
    {q:"Which cell attacks infected cells that evade the immune system?", lvl:2, opts:["Plasma cell", "Eosinophil", "NK cell", "Erythrocyte"], a:2, r:"It works beside CD8 cells. (Sec. VI)", w:["It secretes antibody", "It acts on parasites", "", "It carries oxygen"]},
    {q:"Which condition is mainly controlled by cell-mediated immunity?", lvl:1, opts:["Tetanus", "Tuberculosis", "Diphtheria", "Pneumococcal pneumonia"], a:1, r:"The bacterium lives inside macrophages. (Sec. VII)", w:["Antibody neutralizes the toxin", "", "Antibody neutralizes the toxin", "It is extracellular"]},
    {q:"Which cells mediate allograft rejection?", lvl:2, opts:["T lymphocytes", "Erythrocytes", "Platelets", "Basophils"], a:0, r:"This is a cell-mediated process. (Sec. VII)", w:["", "They carry oxygen", "They help clotting", "They are linked to allergy"]},
    {q:"How long can memory cells persist?", lvl:1, opts:["Hours", "Two to three days", "One month at most", "Years to decades"], a:3, r:"This is the basis of boosters. (Sec. VIII)", w:["This is too short", "This is too short", "This is too short", ""]},
    {q:"Which antibody dominates the secondary response?", lvl:1, opts:["IgM", "IgD", "IgE", "IgG"], a:3, r:"It has high affinity. (Sec. IX)", w:["It dominates the primary response", "It is on B cells", "It is linked to allergy", ""]},
    {q:"How long is the lag phase of the primary response?", lvl:1, opts:["1–3 days", "1–3 hours", "5–10 days", "5–10 weeks"], a:2, r:"Naive cells need time. (Sec. IX)", w:["This is secondary", "This is too short", "", "This is too long"]},
    {q:"What is the lag phase?", lvl:2, opts:["Exposure to detectable antibody", "Peak to decline of the antibody level", "First dose to booster", "Fever to recovery"], a:0, r:"It is short in the secondary response. (Sec. IX)", w:["", "This is the decline", "This is the dosing interval", "This is the illness"]},
    {q:"Which model is the more accepted one?", lvl:1, opts:["Older antigen bridge", "Linked recognition", "Lock and key", "Fluid mosaic"], a:1, r:"It uses MHC class II. (Sec. X)", w:["It is historical", "", "It describes enzymes", "It describes membranes"]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A pregnant woman has IgM and IgG against rubella. The fetus has only IgG. What is true of the fetus?", lvl:3, opts:["It made all of its own antibody", "It has acute infection", "It received maternal antibody", "It has an allergy"], a:2, r:"IgG crosses the placenta. IgM does not. (Sec. V)", w:["IgM would be present", "IgM would be present", "", "IgE would be present"]},
    {q:"An HIV patient with a very low CD4 count has oral Candida and tuberculosis. Which function is lost?", lvl:3, opts:["Coordination by cytokines", "Direct killing by granzyme", "Release of histamine", "Clotting of blood"], a:0, r:"CD4 cells direct the response. (Sec. VI)", w:["", "This belongs to CD8 cells", "This belongs to mast cells", "This belongs to platelets"]},
    {q:"A drug blocks IL-17 in a patient with psoriasis. Which infection should you watch for?", lvl:4, opts:["Ascariasis", "Candidiasis", "Tetanus", "Tuberculosis from loss of IFN-γ"], a:1, r:"Th17 recruits neutrophils against fungi. (Sec. VI)", w:["Th2 acts against worms", "", "Antibody neutralizes the toxin", "Th1 makes IFN-γ"]},
    {q:"A farmer's child with worms has many eosinophils. Which subset is active?", lvl:3, opts:["Th1", "Th17", "Treg", "Th2"], a:3, r:"Th2 activates mast cells and eosinophils. (Sec. VI)", w:["It activates macrophages", "It recruits neutrophils", "It suppresses", ""]},
    {q:"A boy has repeated pneumococcal pneumonia but clears viral infections well. Which cell is most likely defective?", lvl:4, opts:["Cytotoxic T cell", "Th1 cell", "B lymphocyte", "NK cell"], a:2, r:"Antibody protects against extracellular bacteria. (Sec. VII)", w:["He would have viral infections", "He would have intracellular infections", "", "He would have viral infections"]},
    {q:"A kidney graft fails two weeks after transplant, with many lymphocytes in the tissue. What is the mechanism?", lvl:3, opts:["Toxin neutralization", "T cell-mediated rejection", "IgE-mediated allergy", "Failure of innate barriers"], a:1, r:"T lymphocytes mediate allograft rejection. (Sec. VII)", w:["This is antibody action", "", "It acts in minutes", "The graft is inside the body"]},
    {q:"Two patients get hepatitis B vaccine. One has high IgG on day 3, the other has only a little IgM on day 8. What explains the first?", lvl:4, opts:["Earlier exposure to the antigen", "A much weaker immune system", "An allergy to the vaccine", "Lack of B cells"], a:0, r:"A short lag and IgG show a secondary response. (Sec. IX)", w:["", "The response is stronger", "IgE would be involved", "No IgG would form"]},
    {q:"A child exposed to measles after two vaccine doses has no symptoms. Which cells protected the child?", lvl:3, opts:["Naive cells", "Red blood cells", "Stem cells", "Memory cells"], a:3, r:"Memory gives a fast response. (Sec. VIII)", w:["They respond slowly", "They have no immune role here", "They make new blood cells", ""]},
    {q:"A drug blocks MHC class II on B cells. What happens to the antibody response?", lvl:4, opts:["T cell help is lost", "Antigen can no longer bind the B cell", "Antibody rises quickly", "CD8 cells make the antibody"], a:0, r:"The helper T cell reads peptide on class II. (Sec. IV)", w:["", "Surface immunoglobulin still binds it", "It would fall", "They cannot"]},
    {q:"A sugar from a bacterium gives a weak response in infants. After it is joined to a protein, IgG rises. What does the protein provide?", lvl:3, opts:["More sugar for B cells", "Direct killing of bacteria", "Extra complement", "Peptides for helper T cells"], a:3, r:"This is linked recognition. (Sec. X)", w:["It adds protein", "A vaccine protein does not kill", "It does not", ""]},
    {q:"A tourist has sudden wheeze after eating shrimp again. Which antibody was already on the mast cells?", lvl:3, opts:["IgM", "IgE", "IgA", "IgD"], a:1, r:"IgE binds mast cells by its Fc region. (Sec. V)", w:["It is in blood vessels", "", "It is in secretions", "It is on B cells"]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why must antigen be processed before T cells see it?", lvl:2, opts:["T cells engulf whole bacteria", "MHC binds whole viruses", "TCR reads peptide on MHC", "Antibody must cut it first"], a:2, r:"Pattern: why item. T cells do not bind free antigen. (Sec. II)", w:["They do not", "It binds peptides", "", "Antibodies do not cut"]},
    {q:"Why is adaptive immunity called a dual system?", lvl:2, opts:["It works twice after each infection", "It has humoral and cellular arms", "It needs two microbes", "It uses two organs only"], a:1, r:"Pattern: definition. B cells and T cells lead the two arms. (Sec. III)", w:["This has no meaning here", "", "One is enough", "It uses many"]},
    {q:"All are actions of antibodies EXCEPT", lvl:3, opts:["Neutralization of toxins", "Opsonization", "Release of granzyme", "Agglutination"], a:2, r:"Pattern: negative stem. Granzyme is from CD8 cells. (Sec. IV)", w:["True action", "True action", "", "True action"]},
    {q:"Which pair is correct?", lvl:3, opts:["Th17, neutrophils", "Th1, eosinophils", "Th2, macrophages", "Treg, mast cells"], a:0, r:"Pattern: series. Learn all four subsets. (Sec. VI)", w:["", "Th1 acts on macrophages", "Th2 acts on mast cells and eosinophils", "Treg suppresses"]},
    {q:"Which is NOT mainly cell-mediated?", lvl:3, opts:["Killing of Histoplasma in tissue", "Leishmaniasis", "Listeriosis", "Tetanus toxin neutralization"], a:3, r:"Pattern: negative stem. Antibody neutralizes toxins. (Sec. VII)", w:["Fungal, cell-mediated", "Protozoal, cell-mediated", "Intracellular bacteria", ""]},
    {q:"Why is a booster dose given?", lvl:2, opts:["To produce the first IgM", "To activate memory cells", "To treat an infection", "To remove old antibody"], a:1, r:"Pattern: why item. Memory is the basis of boosters. (Sec. VIII)", w:["This is the first dose", "", "It prevents infection", "It adds antibody"]},
    {q:"Which statement on the primary response is false?", lvl:3, opts:["Affinity is high", "IgM is predominant", "Decline is rapid", "Memory cells are formed"], a:0, r:"Pattern: negative stem. Affinity is low at first. (Sec. IX)", w:["", "True", "True", "True"]},
    {q:"A chart shows a second antibody peak that is higher and falls slowly. What is the main antibody at this peak?", lvl:3, opts:["IgM", "IgA", "IgE", "IgG"], a:3, r:"Pattern: graph reading. This is the secondary response. (Sec. IX)", w:["It is the first peak", "It is in secretions", "It is low in serum", ""]},
    {q:"Why was the antigen bridge model abandoned?", lvl:2, opts:["It uses class II", "It has no antigen", "It ignores MHC", "It has no T cell"], a:2, r:"Pattern: why item. It also lacks antigen processing. (Sec. X)", w:["This is the accepted model", "The antigen is the bridge", "", "It has one"]},
    {q:"Why does IgA protect the gut better than IgG?", lvl:2, opts:["It is a pentamer", "It is secreted on mucosa", "It crosses the placenta", "It binds mast cells"], a:1, r:"Pattern: why item. It prevents attachment. (Sec. V)", w:["This is IgM", "", "This is IgG", "This is IgE"]},
    {q:"Which class has the wrong description?", lvl:3, opts:["IgE, binds basophils", "IgM, response to ABO antigens", "IgG, enters tissue fluids", "IgD, first in primary infection"], a:3, r:"Pattern: negative stem. IgM appears first. (Sec. V)", w:["Correct", "Correct", "Correct", ""]}
  ]}
  ],
  match: [
    {id:"m10-mt1", title:"Cell to action", left:"Cell", right:"Action", pairs:[["CD8 T cell", "Releases granzyme", "Direct killer"], ["CD4 T cell", "Releases cytokines", "Coordinator"], ["Plasma cell", "Secretes antibody", "Humoral effector"], ["Dendritic cell", "Presents antigen best", "Most potent APC"]]},
    {id:"m10-mt2", title:"Subset to target", left:"Subset", right:"Target", pairs:[["Th1", "Intracellular bacteria", "IFN-γ"], ["Th2", "Parasites", "Eosinophils"], ["Th17", "Fungi", "Neutrophils"], ["Treg", "Excess response", "Tolerance"]]},
    {id:"m10-mt3", title:"Microbe to main defense", left:"Microbe", right:"Defense", pairs:[["Neisseria meningitidis", "Antibody", "Extracellular"], ["Leishmania", "T lymphocytes", "Intracellular protozoa"], ["Clostridium tetani", "Toxin neutralization", "Antitoxin"]], extra:["Granzyme from B cells"]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|m10", value:{title:"M10 · Immune Response", tables:[
  {title:"CD4 subsets", head:["Subset", "Action"], rows:[["**Th1**", "Macrophages, IFN-γ"], ["**Th2**", "Mast cells, eosinophils"], ["**Th17**", "Neutrophils"], ["**Treg**", "Tolerance"]]},
  {title:"Two responses", head:["Feature", "Primary", "Secondary"], rows:[["**Lag**", "5–10 days", "1–3 days"], ["**Antibody**", "IgM", "IgG"], ["**Affinity**", "Low", "High"], ["**Decline**", "Rapid", "Slow"]]},
  {title:"Antibody actions", head:["Action", "Effect"], rows:[["**Neutralization**", "Blocks attachment"], ["**Agglutination**", "Clumps"], ["**Opsonization**", "Helps phagocytosis"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
