// PED20 M12 · Allergic Disorders
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m12", short: "M12 · Allergic Disorders", meta: "Module 12 · Dr. Maria Rowena B. Valerio · October 1, 2026", look: "vivid", sections: [
  {id: "m12-s1", title: "I. Hypersensitivity: Meaning and Allergens", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Maria Rowena B. Valerio, with notes from Batch 2028. Tables pasted as pictures were typed out. Decorative cell pictures, the photo of Behçet disease and stock slides were not kept."},
    {t: "prose", text: "**Hypersensitivity** is a **disorder caused by an immune response**. The response is inadequately controlled, wrongly targeted to host tissue, or triggered by commensal microbes or environmental allergens."},
    {t: "list", items: ["**Autoimmunity**: against self.", "**Reaction against microbes.**", "**Reaction against environmental antigens**: allergy."]},
    {t: "prose", text: "An **allergen** is an antigen that triggers an ~~IgE~~ response in **genetically predisposed** persons."},
    {t: "flow", title: "How an allergy begins", nodes: [
      {t: "Allergen enters", sub: "Skin, airway or gut"},
      {t: "Antigen-presenting cell", sub: "Carries it to the lymph node"},
      {t: "Naive T cell becomes TH2", sub: "With IL-4"},
      {t: "B cell becomes plasma cell", sub: "Makes IgE"},
      {t: "IgE sits on mast cells", sub: "Sensitized"},
      {t: "Second exposure", sub: "Mediators released"}
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What is the difference between an antigen and an allergen? 2. Why does the first exposure cause no symptoms?", answer: "1. All allergens are antigens. An antigen is called an allergen only when it causes an IgE response in a predisposed person. 2. IgE has to be made first, and must settle on mast cells."}
  ]},
  {id: "m12-s2", title: "II. Antigen-Presenting Cells", blocks: [
    {t: "prose", text: "**Antigen-presenting cells (APCs)** carry information from the periphery to lymphoid organs, where they activate naive T cells. **Dendritic cells (DCs)** may be mature or immature."},
    {t: "table", title: "Macrophages by organ", head: ["Name", "Organ", "Role"], rows: [
      ["Alveolar macrophage", "Lung", "Clears inhaled particles"],
      ["**Kupffer cell**", "**Liver**", "Scavenges pathogens in the bloodstream coming from the gut"],
      ["**Microglia**", "**Brain**", "Neuroprotective"],
      ["Splenic macrophage", "Spleen", "Filters blood"],
      ["Osteoclast, osteomac, erythroblastic island macrophage", "Bone marrow", "Red cell formation and clearance"],
      ["Kidney-resident macrophage", "Kidney", "Cleans up debris"]
    ], noFolders: true, widths: [40, 22, 38], pad: "snug"},
    {t: "prose", text: "**Functions**: remove debris, present antigens to the adaptive system, and maintain organ homeostasis. Macrophages are **M1** or **M2**, depending on whether they increase or decrease inflammation."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Which type is M1? 2. Why does a naive T cell need a dendritic cell?", answer: "1. The inflammatory one, driven by interferon-gamma. M2 is driven by IL-4 and repairs tissue. 2. It needs both the antigen on MHC and a costimulatory signal, which the mature dendritic cell supplies."}
  ]},
  {id: "m12-s3", title: "III. T Cells", blocks: [
    {t: "prose", text: "**TH0 cells** are naive, undifferentiated **CD4** cells. The cytokines around them decide their lineage."},
    {t: "table", title: "Helper T-cell subsets", head: ["Subset", "Cytokine that induces it", "Main product", "Role"], rows: [
      ["**TH1**", "IL-12", "**IFN-gamma**", "Intracellular pathogens. Activates phagocytes, promotes opsonizing and complement-fixing antibodies"],
      ["**TH2**", "IL-4", "**IL-4, IL-5, IL-6, IL-10, IL-13**", "Parasitic worms, **asthma, allergy**. Helps most B cells"],
      ["**TH17**", "TGF-beta 1, IL-6, IL-23", "**IL-17, IL-22**", "Extracellular bacteria, autoimmunity, cancer"],
      ["**Treg**", "TGF-beta 1", "**TGF-beta**", "Immunosuppression"]
    ], noFolders: true, widths: [12, 24, 26, 38], pad: "snug", minW: 560},
    {t: "figure", slot: "m12-f1", label: "Figure No. 1", caption: "Differentiation of T helper cells.", describes: "Each subset has its own transcription factors: GATA-3 and STAT-6 for TH2, T-bet and STAT-4 for TH1, STAT-3 for TH17, Foxp3 for Treg."},
    {t: "prose", text: "**TH17** cells are the newest member of the family. They are associated with allergic contact dermatitis, atopic dermatitis and asthma."},
    {t: "prose", text: "**Regulatory T cells (Treg)** suppress TH1 or TH2 cells and so balance them. They induce **oral tolerance**. In desensitization, Treg cells are responsible for the **shift from TH2 to TH1**."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Which cytokine switches B cells to IgE? 2. What happens if Foxp3 is missing?", answer: "1. IL-4, with IL-13. IL-5 recruits eosinophils. 2. No Treg cells form, and a severe autoimmune disease with eczema and diarrhea results (IPEX syndrome)."}
  ]},
  {id: "m12-s4", title: "IV. B Cells and IgE", blocks: [
    {t: "prose", text: "**IgE** has a **Fab region** (binds antigen) and an **Fc region** (binds the cell), joined by disulfide bonds. It binds mast cells and basophils with high affinity and for a long time."},
    {t: "table", title: "Control of IgE synthesis", head: ["Effect", "Cytokines"], rows: [
      ["**Stimulate**", "**IL-4, IL-13**"],
      ["**Inhibit**", "**IL-12, IFN-alpha, IFN-gamma**"]
    ], noFolders: true, widths: [40, 60], pad: "snug"},
    {t: "table", title: "Low-affinity vs high-affinity IgE receptor", head: ["Feature", "Low affinity", "High affinity"], rows: [
      ["Name (key)", "**FcεRII (CD23)**", "**FcεRI**"],
      ["Cells", "B cells", "**Mast cells and basophils**"]
    ]},
    {t: "figure", slot: "m12-f3t", label: "Table No. 3, diagram", caption: "Structure of an antibody.", describes: "Two heavy and two light chains. The Fab arms bind antigen."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is serum IgE low even in an allergic child? 2. Which part of IgE does omalizumab hold?", answer: "1. Most IgE is already bound to mast cells and basophils in tissue. 2. The Fc region, so that IgE can no longer dock on the mast cell."}
  ]},
  {id: "m12-s5", title: "V. Eosinophils, Mast Cells and Basophils", blocks: [
    {t: "prose", text: "**Eosinophils** are granulocytes that stain with acid aniline dyes such as eosin. **IL-5** drives the differentiation and proliferation of their precursors."},
    {t: "table", title: "Contents of eosinophil granules", head: ["Protein", "Action"], rows: [
      ["**Major basic protein (MBP)**", "Kills parasites, especially **helminths**. Damages airway epithelium"],
      ["Eosinophil cationic protein (ECP)", "Toxic to parasites and some microbes, and to host epithelium"],
      ["Eosinophil peroxidase (EPO)", "Uses hydrogen peroxide and halides to make reactive oxidants"],
      ["Eosinophil-derived neurotoxin (EDN)", "**Ribonuclease**: antiviral and antimicrobial"]
    ], noFolders: true, widths: [42, 58], pad: "snug"},
    {t: "prose", text: "**Mast cells** are tissue-based cells that carry IgE and respond to danger signals with immediate and delayed release of mediators."},
    {t: "columns", head: ["Mediators of mast cells"], cols: [
      ["**Preformed**: histamine, proteases, acid hydrolases, proteoglycans", "**Newly synthesized lipids**: leukotrienes, prostaglandins, platelet-activating factor (PAF)", "**Cytokines**: IL-4, IL-5, TNF, MIP, GM-CSF"]
    ]},
    {t: "prose", text: "**Basophils** have granules that stain with basophilic dyes. Like eosinophils, they are recruited to allergic sites and activated after IgE binding. Their number in blood is modestly elevated in allergic asthma."},
    {t: "table", title: "Mast cell vs basophil", head: ["Feature", "Mast cell", "Basophil"], rows: [
      ["Location (key)", "**Tissue**", "**Blood**, recruited to tissue"],
      ["IgE receptor", "FcεRI", "FcεRI"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does blocking IL-5 help some asthmatics? 2. Which laboratory test proves that mast cells released their contents?", answer: "1. It starves the eosinophils that keep the airway inflamed. 2. Serum tryptase, best drawn 1 to 2 hours after an anaphylactic reaction."}
  ]},
  {id: "m12-s6", title: "VI. Classification of Hypersensitivity", blocks: [
    {t: "prose", text: "Types I to III are antibody-mediated. Type IV is evoked by T-cell cytokines. The old Gell and Coombs classification came before T-cell subsets were known, so type IV is now divided into **IVa to IVd**. What separates them is the **effector cell**."},
    {t: "table", title: "Types I to III", head: ["Item", "Type I", "Type II", "Type III"], rows: [
      ["Reactant", "**IgE**", "**IgG** (or IgM)", "**IgG**"],
      ["Antigen", "Soluble", "**Cell- or matrix-associated**", "**Soluble**"],
      ["Effector", "Mast cell", "FcR+ cells: phagocytes, NK cells", "FcR+ cells, complement"],
      ["Example", "Allergic rhinitis, asthma, anaphylaxis", "Hemolytic anemia, thrombocytopenia (penicillin)", "Serum sickness, Arthus reaction"]
    ], noFolders: true, widths: [15, 27, 31, 27], pad: "snug", minW: 560, fromFig: "Figure No. 2"},
    {t: "table", title: "Types IVa to IVd", head: ["Item", "IVa", "IVb", "IVc", "IVd"], rows: [
      ["Reactant", "IFN-gamma, TNF-alpha (**TH1**)", "IL-4, IL-5, IL-13 (**TH2**)", "Perforin, granzyme B (**CTL**)", "CXCL8, GM-CSF (T cells)"],
      ["Antigen", "Presented by cells, or direct T-cell stimulation", "Presented by cells, or direct T-cell stimulation", "Cell-associated, or direct T-cell stimulation", "Soluble, presented by cells, or direct T-cell stimulation"],
      ["Effector", "**Macrophage**", "**Eosinophil**", "**T cell**", "**Neutrophil**"],
      ["Example", "Tuberculin reaction, contact dermatitis (with IVc)", "Chronic asthma, chronic allergic rhinitis, maculopapular exanthem with eosinophilia", "Contact dermatitis, maculopapular and bullous exanthem, hepatitis", "AGEP, Behçet disease, pustular psoriasis"]
    ], noFolders: true, widths: [12, 22, 24, 21, 21], pad: "snug", minW: 700, fromFig: "Figures No. 2 and 22"},
    {t: "table", title: "Mechanisms of tissue injury", head: ["Type", "Mechanism"], rows: [
      ["**I, immediate**", "IgE and TH2. Mast cells, eosinophils and mediators (vasoactive amines, lipids, cytokines)"],
      ["**II, antibody-mediated**", "Opsonization and phagocytosis. Complement and Fc receptor recruitment of leukocytes. **Abnormal cell function**: hormone receptor signaling, neurotransmitter receptor blockade"],
      ["**III, immune complex**", "Complexes deposit in vessels, and complement brings neutrophils"],
      ["**IV, T cell**", "Cytokine-mediated inflammation, or direct killing"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "note", label: "AI explains", text: "Two memory aids. **ACID**: Allergic, Cytotoxic, Immune complex, Delayed, for I to IV. For IVa to IVd, remember the effectors **M, E, T, N**: macrophage, eosinophil, T cell, neutrophil."},
    {t: "prose", text: "Order to memorize: **ACID** (Allergic, Cytotoxic, Immune complex, Delayed), then **M, E, T, N** for the four subtypes."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What separates type II from type III? 2. Can one drug cause several types?", answer: "1. The antigen. In type II it is fixed on a cell or matrix. In type III it floats and forms complexes. 2. Yes. Penicillin may cause anaphylaxis (I), hemolytic anemia (II), serum sickness (III) and rash (IV)."}
  ]},
  {id: "m12-s7", title: "VII. Type I: Immediate Hypersensitivity", blocks: [
    {t: "prose", text: "Caused by **IgE against an innocuous antigen**. IgE is made by plasma cells in lymph nodes and at the site of reaction, and is bound to **FcεRI on mast cells**. It is the **most prevalent** type. **Allergy** is an IgE-mediated response to non-self antigens. **Atopy** is a **genetic predisposition** to make IgE on allergen exposure."},
    {t: "table", title: "Risk of asthma by family history", head: ["Risk", "Family", "Estimated risk"], rows: [
      ["**High**", "Both parents atopic, same manifestation", "**50 to 80%**"],
      ["High", "Both parents atopic", "40 to 60%"],
      ["Moderate", "Either parent atopic", "20 to 40%"],
      ["Moderate", "One sibling atopic", "25 to 35%"],
      ["**Low**", "Neither parent atopic", "**5 to 15%**"]
    ], noFolders: true, widths: [20, 50, 30], pad: "snug", fromFig: "Figure No. 3"},
    {t: "head", text: "Phases", lvl: 1},
    {t: "table", title: "Sensitization vs elicitation", head: ["Feature", "Sensitization", "Elicitation"], rows: [
      ["When (key)", "**First exposure**", "**Re-exposure**"],
      ["Event", "IgE is made and coats mast cells", "Allergen **cross-links 2 IgE molecules**, and the mast cell degranulates"],
      ["Symptoms", "None", "Present"],
      ["Skin prick test", "Becomes positive", "Positive"]
    ]},
    {t: "prose", text: "Example: ~~Dermatophagoides pteronyssinus~~, the **house dust mite**, is inhaled and met by the APC. It is presented to a T cell, which multiplies and releases ~~IL-4~~. B cells become plasma cells that make IgE."},
    {t: "figure", slot: "m12-f5", label: "Figure No. 5", caption: "Sensitization and elicitation.", describes: "Left: allergen, APC, T cell, B cell, IgE on the mast cell. Right: cross-linking and the two sets of mediators."},
    {t: "table", title: "Categories of the elicitation phase", head: ["Reaction", "Timing", "Features"], rows: [
      ["**Early**", "**Within minutes**", "Preformed mediators (**histamine**: sneezing, itching). Vasodilation, vascular permeability, bronchospasm, mucus, edema"],
      ["**Late**", "Slower", "Newly formed mediators and cytokines. **Neutrophils, macrophages, eosinophils**"],
      ["**Chronic**", "Repeated exposure", "**Tissue remodeling**: rigid bronchi and impaired airflow in chronic asthma"]
    ], noFolders: true, widths: [16, 22, 62], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The trans describes remodeling as cartilage turning into osteocytes. In asthma, remodeling means subepithelial fibrosis, smooth muscle hypertrophy, goblet cell increase and new vessels."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does an asthmatic worsen again 6 hours after an attack? 2. Why is one IgE molecule not enough?", answer: "1. This is the late phase, caused by arriving eosinophils. Steroids prevent it, bronchodilators do not. 2. The signal starts only when two receptors are pulled together by one allergen."}
  ]},
  {id: "m12-s8", title: "VIII. Mediators and Allergic Diseases", blocks: [
    {t: "table", title: "Effects of mediators", head: ["Mediator", "Effect", "Result"], rows: [
      ["**Biogenic amines** (histamine)", "Vasodilation, vascular leak", "Wheal, edema"],
      ["**Lipid mediators** (PAF, PGD2, LTC4)", "**Bronchoconstriction**, intestinal hypermotility", "Wheezing, vomiting, diarrhea"],
      ["**Cytokines** (TNF)", "Inflammation", "Late phase"],
      ["**Enzymes** (tryptase)", "Tissue damage", "Remodeling"]
    ], noFolders: true, widths: [36, 36, 28], pad: "snug"},
    {t: "table", title: "IgE-mediated allergic reactions", head: ["Disease", "Common allergens", "Route", "Response"], rows: [
      ["**Systemic anaphylaxis**", "Drugs, venoms, food", "IV, oral", "Edema, vascular permeability, laryngeal edema, **circulatory collapse, death**"],
      ["**Acute urticaria**", "Animal hair, insect bites, allergy testing", "Skin, systemic", "Local blood flow and permeability, edema"],
      ["**Rhinoconjunctivitis**", "Pollens, trees, dust mite", "Conjunctiva, nasal mucosa", "Edema of mucosa, sneezing"],
      ["**Asthma**", "Danders, pollens, dust mite", "Inhalation", "Bronchial constriction, mucus, airway inflammation"],
      ["**Food allergy**", "Peanuts, shellfish, milk, soy, tree nuts, fish, eggs, wheat", "Oral", "Vomiting, diarrhea, pruritus, urticaria, anaphylaxis"]
    ], noFolders: true, widths: [21, 29, 18, 32], pad: "snug", minW: 600},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What is given first in anaphylaxis? 2. Why do antihistamines not stop asthma?", answer: "1. **Epinephrine** 0.01 mg/kg IM in the thigh, maximum 0.3 mg in a child. Antihistamines do not open the airway. 2. Leukotrienes, not histamine, are the main cause of bronchoconstriction."},
    {t: "prose", text: "For anaphylaxis, **epinephrine** IM is the first treatment."}
  ]},
  {id: "m12-s9", title: "IX. Skin Prick Test", blocks: [
    {t: "test", kind: "Test", name: "Skin prick test", subtitle: "Detects sensitization to an allergen", rows: [
      ["Site", "**Volar surface of the forearm**", "plain"],
      ["Method", "Drop of extract on the skin, then a needle through it gently lifts the epidermis **without bleeding**", "plain"],
      ["Positive control", "**Histamine**", "plain"],
      ["Negative control", "**Saline**. Also check for dermatographism", "plain"],
      ["Read", "After **15 to 20 minutes**. Measure the wheal", "plain"],
      ["Positive", "Wheal **3 mm or more** larger than the negative control", "plain"]
    ]},
    {t: "table", title: "Wheal vs flare", head: ["Feature", "Wheal", "Flare"], rows: [
      ["Look (key)", "**Central raised area**", "**Surrounding redness**"],
      ["Cause", "Fluid leakage", "Vasodilation"]
    ]},
    {t: "flow", title: "Wheal and flare", nodes: [
      {t: "Antigen", sub: "Cross-links IgE"},
      {t: "Mast cell activated", sub: "Mediators released"},
      {t: "Vasodilation and congestion", sub: "Redness"},
      {t: "Leakage of fluid and protein", sub: "Swelling"},
      {t: "Wheal and flare", sub: "15 to 20 minutes"}
    ]},
    {t: "figure", slot: "m12-f8", label: "Figure No. 8, step 5", caption: "The completed wheal and flare.", describes: "Leaked fluid lifts the skin at the center. Dilated vessels redden the skin around it."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. A child took cetirizine yesterday. Is the test valid? 2. Does a positive test prove allergy? 3. What if saline also produces a wheal?", answer: "1. No. Antihistamines suppress the wheal and must be stopped about 5 to 7 days before. The histamine control will be small or absent. 2. It proves sensitization. Allergy needs matching symptoms. 3. The child has dermatographism, so the test cannot be read. Use serum specific IgE."}
  ]},
  {id: "m12-s10", title: "X. Treatment of Allergic Disease by Target", blocks: [
    {t: "table", title: "Treatments for allergic disease", head: ["Target", "Mechanism", "Approach"], rows: [
      ["Mediator action", "Block receptors", "**Antihistamines**"],
      ["", "Inhibit synthesis", "Lipoxygenase inhibitors"],
      ["Lipid mediators", "Block LTC4", "**Anti-leukotrienes**, relieve bronchoconstriction"],
      ["Chronic inflammation", "General anti-inflammatory, inhibit cytokine synthesis", "**Corticosteroids**"],
      ["TH2 response", "Induce regulatory T cells", "**Desensitization** by injections of specific antigen"],
      ["IgE binding to mast cell", "Binds the Fc region of IgE", "**Omalizumab** (anti-IgE)"]
    ], noFolders: true, widths: [26, 38, 36], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The trans table lists a beta blocker among drugs acting on receptors. A **beta-2 agonist** is meant. Beta blockers worsen bronchospasm and make epinephrine less effective in anaphylaxis."},
    {t: "figure", slot: "m12-f10", label: "Figure No. 10", caption: "Where each drug acts.", describes: "Crosses show what is blocked: amines by antihistamines, lipids by anti-leukotrienes, cytokines by corticosteroids. Omalizumab acts at the mast cell."},
    {t: "prose", text: "Mast cell-derived **cytokines** are the major mediators of sustained airway inflammation. A **beta-2 agonist** relaxes the bronchi."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do steroids take hours to work? 2. Which drug here changes the course of the disease?", answer: "1. They act on gene transcription. Give them early in an attack, together with the bronchodilator. 2. Desensitization, since it retrains the T cells. The rest only control symptoms while taken."}
  ]},
  {id: "m12-s11", title: "XI. Type II Hypersensitivity", blocks: [
    {t: "prose", text: "IgG or IgM against cell surface or matrix antigens. Binding activates complement and may lyse the cell. These diseases are often **not systemic**, since they stay where the antigen is."},
    {t: "table", title: "Three effector mechanisms", head: ["Mechanism", "What happens", "Examples"], rows: [
      ["**Opsonization and phagocytosis**", "C3b and antibody coat the cell, and phagocytes eat it", "Autoimmune hemolytic anemia, thrombocytopenic purpura, transfusion reaction"],
      ["**Complement and Fc receptor inflammation**", "Neutrophils and macrophages release **reactive oxygen species**. C5a and C3a attract more", "Antibody-mediated glomerulonephritis"],
      ["**Abnormal physiologic response, no cell injury**", "Antibody stimulates or blocks a receptor", "**Graves disease** (stimulates), **myasthenia gravis** (blocks)"]
    ], noFolders: true, widths: [30, 38, 32], pad: "snug", minW: 520},
    {t: "figure", slot: "m12-f12", label: "Figure No. 12", caption: "Opsonization and phagocytosis.", describes: "The phagocyte grips C3b on the coated cell and engulfs it."},
    {t: "figure", slot: "m12-f14", label: "Figure No. 14", caption: "Receptor diseases.", describes: "Left: antibody turns on the TSH receptor without the hormone. Right: antibody blocks the acetylcholine receptor."},
    {t: "table", title: "Graves disease vs myasthenia gravis", head: ["Feature", "Graves disease", "Myasthenia gravis"], rows: [
      ["Antibody effect (key)", "**Stimulates** the receptor without the ligand", "**Blocks** the ligand"],
      ["Target", "TSH receptor", "Nicotinic acetylcholine receptor"],
      ["Result", "Excess thyroid hormone", "Muscle weakness"]
    ]},
    {t: "table", title: "Diseases caused by cell- or tissue-specific antibodies", head: ["Disease", "Target antigen", "Mechanism", "Manifestation"], rows: [
      ["Autoimmune hemolytic anemia", "Red cell membrane proteins", "Opsonization, complement-mediated lysis", "Hemolysis, anemia"],
      ["Autoimmune thrombocytopenic purpura", "Platelet **GPIIb/IIIa** integrin", "Opsonization", "Bleeding"],
      ["**Pemphigus vulgaris**", "**Desmoglein** in epidermal junctions", "Activation of proteases, loss of adhesion", "Skin vesicles (bullae)"],
      ["Graves disease", "TSH receptor", "Stimulation", "Hyperthyroidism"],
      ["**Goodpasture syndrome**", "NC1 protein of **basement membrane**, glomeruli and lung", "Complement and Fc receptor inflammation", "Nephritis, **lung hemorrhage**"],
      ["**Acute rheumatic fever**", "Streptococcal cell wall antigen. Antibody reacts with myocardium", "Inflammation, macrophage activation", "Myocarditis, arthritis"]
    ], noFolders: true, widths: [23, 26, 28, 23], pad: "snug", minW: 640, caption: "Table No. 7."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is rheumatic fever a type II reaction and post-streptococcal nephritis type III? 2. Why does removing the spleen help some type II diseases?", answer: "1. In the first, antibody cross-reacts with heart tissue. In the second, complexes land in the glomerulus. 2. The spleen is where opsonized cells are eaten."}
  ]},
  {id: "m12-s12", title: "XII. Blood Groups and Transfusion", blocks: [
    {t: "prose", text: "A **mismatched transfusion** is a type II reaction."},
    {t: "table", title: "ABO blood groups", head: ["Type", "Antigen", "Antibody", "Can receive red cells from"], rows: [
      ["A", "A", "Anti-B", "A, O"],
      ["B", "B", "Anti-A", "B, O"],
      ["**AB**", "A and B", "**None**", "**All: universal recipient**"],
      ["**O**", "**None**", "Anti-A and anti-B", "O only. **Universal donor**"]
    ], noFolders: true, widths: [14, 20, 26, 40], pad: "snug", fromFig: "Figures No. 15 to 17"},
    {t: "figure", slot: "m12-f18", label: "Figure No. 18", caption: "Type A recipient given type B blood.", describes: "Anti-B antibodies of the recipient bind and destroy the donor cells."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What must be done first if fever and back pain begin during transfusion? 2. Is type O plasma also universal?", answer: "1. Stop the transfusion, keep the line open with saline, and recheck the identity of patient and bag. 2. No. It contains anti-A and anti-B. For plasma, AB is the universal donor."},
    {t: "prose", text: "The red cells of type O have no antigen to attack. Rh type must also match."}
  ]},
  {id: "m12-s13", title: "XIII. Type III Hypersensitivity", blocks: [
    {t: "prose", text: "**Soluble antigen-antibody complexes** deposit on organ surfaces such as the kidney, lung and synovium."},
    {t: "flow", title: "Immune complex disease", nodes: [
      {t: "Complexes form", sub: "Normal in small amounts"},
      {t: "Too many, poorly cleared", sub: "Macrophages overwhelmed"},
      {t: "Deposit in vessel walls", sub: "Kidney, joint, lung"},
      {t: "Complement activated", sub: "Neutrophils arrive"},
      {t: "Enzymes and oxygen radicals", sub: "Vasculitis, ischemia"}
    ]},
    {t: "figure", slot: "m12-f19", label: "Figure No. 19", caption: "Immune complex-mediated tissue injury.", describes: "Circulating complexes settle in the vessel wall and draw neutrophils: vasculitis."},
    {t: "prose", text: "The amount deposited depends on the **nature of the complex** and the **characteristics of the vessel**. Large complexes are engulfed by phagocytes."},
    {t: "table", title: "Human immune complex diseases", head: ["Disease", "Antigen", "Manifestation"], rows: [
      ["**Systemic lupus erythematosus**", "DNA, nucleoproteins", "Nephritis, arthritis, vasculitis"],
      ["**Polyarteritis nodosa**", "**Hepatitis B** surface antigen, in some", "Vasculitis"],
      ["**Post-streptococcal glomerulonephritis**", "Streptococcal cell wall antigens", "Nephritis"],
      ["**Serum sickness**", "Various proteins", "Arthritis, vasculitis, nephritis"]
    ], noFolders: true, widths: [38, 32, 30], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is complement C3 low in post-streptococcal nephritis? 2. Why are small complexes more harmful than large ones?", answer: "1. It is consumed by the complexes. It should return to normal in 6 to 8 weeks. 2. Large ones are quickly eaten. Small and medium ones circulate until they lodge in a vessel."}
  ]},
  {id: "m12-s14", title: "XIV. Type IV Hypersensitivity", blocks: [
    {t: "prose", text: "Caused by antigen-specific effector T cells, and takes time to develop. Three syndromes differ in **how the antigen enters**."},
    {t: "table", title: "Three syndromes by route", head: ["Syndrome", "Route", "Antigen", "Consequence"], rows: [
      ["**Delayed type**", "**Injected** through skin", "Insect venom, mycobacterial proteins (tuberculin, lepromin)", "Local swelling, erythema, **induration**, cellular infiltrate, dermatitis"],
      ["**Contact**", "**Absorbed** in skin", "Haptens: poison ivy. Small metal ions: **nickel**, chromate", "Epidermal reaction: erythema, infiltrate, **vesicles**"],
      ["**Gluten-sensitive enteropathy (celiac)**", "**Ingested**", "**Gliadin**", "Villous atrophy of small bowel, malabsorption"]
    ], noFolders: true, widths: [24, 18, 28, 30], pad: "snug", minW: 580},
    {t: "table", title: "Two mechanisms of T-cell disease", head: ["Feature", "Cytokine-mediated", "Cytotoxic"], rows: [
      ["Cell (key)", "**CD4+**", "**CD8+**"],
      ["Action", "Releases cytokines that activate neutrophils and phagocytes", "Kills tissue cells directly"]
    ]},
    {t: "head", text: "Subtypes IVa to IVd", lvl: 1},
    {t: "list", items: ["**IVa**: TH1 cells secrete large amounts of **IFN-gamma**, which activates **macrophages**. Tuberculin reaction, contact dermatitis.", "**IVb**: TH2 response with high IL-4, IL-5 and IL-13, and **eosinophils**. Often associated with an IgE-mediated type I reaction. Chronic asthma, chronic allergic rhinitis. {OT}", "**IVc**: **cytotoxic T cells** with perforin and granzyme B. Contact dermatitis, maculopapular or bullous exanthem, hepatitis.", "**IVd**: T cells recruit **neutrophils** by CXCL8 and GM-CSF. **Sterile** inflammation, unlike the rapid influx of neutrophils in bacterial infection. {OT}"]},
    {t: "prose", text: "The **tuberculin reaction** shows prior exposure to ~~Mycobacterium tuberculosis~~ by **induration** with redness."},
    {t: "note", label: "AI suggests", text: "The trans gives 24 to 28 hours for the tuberculin reaction. It is read at **48 to 72 hours**. The trans also prints TH1 for type IVb, although its text and figure say TH2."},
    {t: "prose", text: "Read the tuberculin test at **48 to 72 hours**."},
    {t: "figure", slot: "m12-f26", label: "Figure No. 26", caption: "Type IVc reactions.", describes: "Left: contact dermatitis with vesicles in the shape of the contact. Right: maculopapular exanthem."},
    {t: "figure", slot: "m12-f28", label: "Figure No. 28", caption: "Acute generalized exanthematous pustulosis (AGEP).", describes: "Small sterile pustules on red skin."},
    {t: "prose", text: "**AGEP** has an erythematous background with small pustules all over the body. Some triggers are **drugs**. {OT} **Behçet disease** is marked by recurrent **oral ulcers, genital ulcers** and skin lesions."},
    {t: "table", title: "T cell-mediated diseases", head: ["Disease", "Target of T cells", "Mechanism"], rows: [
      ["Rheumatoid arthritis", "Collagen, **citrullinated** self proteins", "TH1 and TH17 cytokines, with antibodies and complexes"],
      ["Multiple sclerosis", "**Myelin** basic protein", "TH1 and TH17, myelin destroyed by macrophages"],
      ["**Type 1 diabetes mellitus**", "Islet beta cells: insulin, glutamic acid decarboxylase", "T-cell inflammation, killing by **CTLs**"],
      ["Inflammatory bowel disease", "Enteric bacteria, self antigens", "TH1 and TH17"],
      ["Psoriasis", "Unknown skin antigens", "T cell-derived cytokines"]
    ], noFolders: true, widths: [28, 36, 36], pad: "snug", minW: 520},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the tuberculin test take two days? 2. Why may the tuberculin test be negative in severe tuberculosis or malnutrition? 3. What is a hapten?", answer: "1. Memory T cells must travel to the skin and recruit macrophages. 2. T cells are too weak to respond. This is anergy. 3. A small molecule that triggers immunity only after it binds a body protein."}
  ]},
  {id: "m12-s15", title: "XV. Natural History, Hygiene and Microbiome", blocks: [
    {t: "prose", text: "**Atopy** comes from the Greek atopia, out of place: an inherited tendency to produce IgE to small amounts of protein such as pollen or dust mites."},
    {t: "prose", text: "Fetal IgE can be measured early in gestation, but there is no sensitization yet to food or aeroallergens. Strong IgE responses to food in infancy are a marker of atopy and predict later sensitization to aeroallergens."},
    {t: "note", label: "AI suggests", text: "The trans says IgE is measurable at 11 months of gestation. The original source says the 11th week."},
    {t: "head", text: "Hygiene hypothesis", lvl: 1},
    {t: "prose", text: "Fewer infections go with more allergic and autoimmune disease. Exposure to toll-like receptor (TLR) ligands protects. A greater microbial burden and diversity protects against allergic sensitization. Outcome depends on **dosage, timing and genetic variation**."},
    {t: "head", text: "Microbiome", lvl: 1},
    {t: "table", title: "Terms", head: ["Term", "Meaning"], rows: [
      ["Human genome", "Complete nucleic acid sequence of humans"],
      ["Microbial metagenome", "Genome of the trillions of microorganisms that inhabit humans. Highly specific to the person"],
      ["**Microbiome**", "The habitat as a whole: microorganisms, their genes, and environmental conditions"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "list", items: ["Gut microbes from obese donors made mice grow bigger. Those from lean donors did not.", "**Stool bank**: flora from healthy donors is given by nasogastric tube to promote good bacteria.", "**Probiotics** (pro, promoting, and biotic, life) are live bacteria and yeast, as in fermented food.", "**Ilya Metchnikov** is the father of probiotics and of innate immunity. He discovered macrophages and proposed that bacteria of sour milk improve health and delay senility."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do children with older siblings or farm exposure have less allergy? 2. Does the hygiene hypothesis mean avoiding vaccines or handwashing?", answer: "1. More early microbial exposure pushes the immune system toward TH1 and Treg. 2. No. Vaccines do not raise allergy risk. The useful exposure is to harmless microbes."}
  ]},
  {id: "m12-s16", title: "XVI. Epithelial Barrier and the Atopic March", blocks: [
    {t: "prose", text: "**One epithelium, one disease** was proposed by Dr. Akdis: a breach in the epithelium opens the way to **atopic, autoimmune, metabolic and neuropsychiatric** disease."},
    {t: "flow", title: "From pollutant to breach", nodes: [
      {t: "Pollutants", sub: "Downregulate claudin and cadherin"},
      {t: "More cholesterol, less squalene", sub: "Filaggrin falls"},
      {t: "Barrier fails", sub: "Brick and mortar of the stratum corneum"},
      {t: "Oxidative stress, cytokines, immune dysregulation", sub: "Mitochondrial dysfunction"},
      {t: "Microbial dysbiosis", sub: "Breached tight junction"}
    ]},
    {t: "figure", slot: "m12-f31", label: "Figure No. 31", caption: "Downregulation of filaggrin.", describes: "Left: intact stratum corneum. Right: thin, gapped layer through which allergens enter."},
    {t: "list", items: ["Mitochondrial dysfunction speeds aging.", "The ACE-2 receptor is also upregulated. Its number varies among persons and affects COVID-19.", "Children are **mouth-breathers**, which bypasses filtration in the nose. PM10 lodges in the trachea, PM2.5 in the alveoli."]},
    {t: "head", text: "Atopic march", lvl: 1},
    {t: "prose", text: "The **atopic (allergic) march** is the natural history of atopy: **atopic dermatitis** or sensitization, then food and aeroallergens in early childhood, then **asthma and allergic rhinitis** later."},
    {t: "flow", title: "Atopic march", nodes: [
      {t: "Atopic dermatitis", sub: "First 3 months"},
      {t: "Food allergy", sub: "Early childhood"},
      {t: "Asthma", sub: "Childhood"},
      {t: "Allergic rhinitis", sub: "Later childhood, adult"}
    ]},
    {t: "figure", slot: "m12-f32", label: "Figure No. 32", caption: "Incidence by age.", describes: "Eczema peaks first, then food allergy and asthma. Rhinitis rises last and stays."},
    {t: "prose", text: "Atopic dermatitis has the highest incidence in the first 3 months and the highest **prevalence in the first 3 years**. Damaged skin lets allergens in, so **treating the skin barrier** in infants may halt the march."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why would a moisturizer matter in preventing asthma? 2. Which disease does not fade with age?", answer: "1. It closes the entrance through which the immune system meets allergens in a dangerous context. Trials of routine emollients for all infants have had mixed results. 2. Allergic rhinitis."}
  ]},
  {id: "m12-s17", title: "XVII. Risk Factors: Genes and Early Life", blocks: [
    {t: "table", title: "Risk by atopic parent", head: ["Parents", "Risk of atopy"], rows: [
      ["One atopic", "20 to 40%"],
      ["Both atopic", "**50 to 80%**"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "table", title: "Filaggrin and eczema", head: ["Filaggrin expression", "Eczema risk"], rows: [
      ["90 to 110%", "0.6 to 1.7 times"],
      ["50%", "**8 times**"],
      ["0%", "**150 times**"]
    ], noFolders: true, widths: [50, 50], pad: "snug", fromFig: "Figure No. 33"},
    {t: "prose", text: "**Filaggrin** builds and hydrates the skin barrier. Its mutation predisposes to atopic dermatitis and later asthma."},
    {t: "table", title: "Early life risk factors", head: ["Factor", "Reason"], rows: [
      ["**Cesarean section**", "Skin bacteria that promote allergy replace the vaginal and gut flora that prevent it. More neonatal respiratory distress. Risk of **asthma**"],
      ["**Paracetamol**, especially in pregnancy", "Depletes **glutathione** in alveolar cells, so oxidative stress is not controlled"],
      ["**Tobacco**", "Maternal smoking in pregnancy and parental smoking in the first year raise asthma risk. A German study found more sensitization if the mother smoked to the end of pregnancy and after"],
      ["**Severe respiratory virus infection**", "RSV, human metapneumovirus and rhinovirus in the first year. About 50% develop asthma after a severe one"],
      ["**Obesity**", "Uncontrolled asthma, **poor response to inhaled steroid**"],
      ["**Occupation**", "Organic and inorganic dust, salts, medicines, plastics. Mostly **adult-onset** asthma"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The paracetamol link comes from observational studies, and children who take it are those with infections. It remains the safest drug for fever in pregnancy and childhood, used at the right dose. The trans says severe bronchitis, but the evidence concerns **bronchiolitis**."},
    {t: "prose", text: "**First-hand smoke** is inhaled by the smoker, **second-hand** by those around, and **third-hand** stays on surfaces."},
    {t: "prose", text: "Severe viral infection such as **bronchiolitis** is a **marker of asthmatic predisposition** rather than a direct cause."},
    {t: "table", title: "Infections and asthma", head: ["Stage", "Agents"], rows: [
      ["**New onset**", "RSV, rhinovirus, parainfluenza, metapneumovirus"],
      ["**Exacerbation**", "**Rhinovirus**, RSV, influenza, parainfluenza, coronavirus"],
      ["**Persistence**", "Adenovirus, Chlamydia, Mycoplasma"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What can parents change? 2. Why is a non-smoking room not enough?", answer: "1. Smoke, weight, and skin care. Genes and family history cannot be changed. 2. Third-hand smoke stays on clothes and furniture."}
  ]},
  {id: "m12-s18", title: "XVIII. Air Pollution and Climate", blocks: [
    {t: "prose", text: "Pollution **exacerbates** existing asthma and induces inflammation and sensitization through **reactive oxygen species**. The lecture gave 20 ug per normal cubic meter as the recommended **PM10**, and most of the Philippines exceeds it. It fell below that only during the pandemic."},
    {t: "note", label: "AI suggests", text: "The 2021 World Health Organization guideline lowered the yearly PM10 limit to 15 ug/m³ and PM2.5 to 5 ug/m³."},
    {t: "table", title: "Components of air", head: ["Kind", "Examples"], rows: [
      ["**Abiotic**: gases", "Ozone, volatile organic compounds, carbon monoxide, carbon dioxide"],
      ["Abiotic: particles", "**PM10** (trachea), **PM2.5** (alveoli), ultrafine particles, microplastics, nanoplastics (endocrine disruptors)"],
      ["**Biotic**", "Pollen, mixed molds, bacteria, viruses"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "prose", text: "**Particulate matter** is a mixture of solids and liquids: metals (iron, nickel), elemental carbon from incomplete combustion, organic carbon, sulfates and nitrates. **Primary** sources are fuel combustion, road wear, brake dust and crustal dust. **Secondary** particles form by photochemical reactions of gases with ammonia."},
    {t: "head", text: "Household air pollution (HAP)", lvl: 1},
    {t: "prose", text: "About 2.4 billion people use solid fuel. HAP causes **2.9 million deaths**."},
    {t: "table", title: "Deaths from household air pollution", head: ["Cause", "Share"], rows: [
      ["Ischemic heart disease", "32%"],
      ["Stroke", "23%"],
      ["**Pneumonia**", "21% (44% of the pneumonia deaths in children below 5 years)"],
      ["Chronic obstructive pulmonary disease", "19%"],
      ["Lung cancer", "The rest"]
    ], noFolders: true, widths: [50, 50], pad: "snug", fromFig: "Figure No. 34", caption: "World Health Organization, December 16, 2025."},
    {t: "note", label: "AI explains", text: "The slide places 44% in children below 5 years beside pneumonia. The World Health Organization states that household air pollution accounts for about 44% of all pneumonia deaths in children below 5."},
    {t: "list", items: ["Cigarettes and e-cigarettes. **EVALI** is e-cigarette or vaping use-associated lung injury: shortness of breath, fever, chills, cough, vomiting, diarrhea, rapid heart rate, chest pain. The lecturer compared 1 puff of vape to 10 cigarettes.", "**Volatile organic compounds**: paints, adhesives, cleaning agents. Respiratory irritation.", "House dust mites, molds, pet dander, cockroach."]},
    {t: "head", text: "Plastics, pollen and storms", lvl: 1},
    {t: "table", title: "Microplastics vs nanoplastics", head: ["Feature", "Microplastics", "Nanoplastics"], rows: [
      ["Size (key)", "Below 5 mm", "Below **1 um**"],
      ["Danger", "Lesser", "**Cross membranes and enter cells**"],
      ["Examples", "Polyamide 66, polyethylene, polyvinyl chloride, polystyrene", "The same materials"]
    ]},
    {t: "list", items: ["**Pollen** comes from the anther of the stamen. Warmer weather brings a **longer season** and stronger pollen. High carbon dioxide increases plant growth and pollen, with new allergenic species.", "**Thunderstorm asthma**: lightning, osmotic shock and wind friction break up and spread pollen."]},
    {t: "figure", slot: "m12-f35", label: "Figure No. 35", caption: "Triple burden of air pollution.", describes: "Plastics attach to pollen, which reaches the developing lungs of children."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does a thunderstorm cause asthma when whole pollen does not? 2. Why are children hit harder by polluted air?", answer: "1. Whole grains stop in the nose. Ruptured grains release tiny particles that reach the lower airway. 2. They breathe more air per kilogram, through the mouth, closer to the ground, with lungs that are still growing."}
  ]},
  {id: "m12-s19", title: "XIX. Diet, Home and Tolerance", blocks: [
    {t: "table", title: "Mediterranean vs Western diet", head: ["Feature", "Mediterranean", "Western"], rows: [
      ["Content (key)", "**High fiber**, whole natural foods, olive oil, legumes, fruits, vegetables, unrefined cereals", "**Processed**, low fiber, meat"],
      ["Fat", "Antioxidants and **n-3** PUFA", "**n-6** PUFA"],
      ["Microbiota", "Symbiosis", "**Dysbiosis**"]
    ]},
    {t: "prose", text: "PUFA is polyunsaturated fatty acid."},
    {t: "list", items: ["Indoor allergen exposure is by far the strongest environmental factor for asthma (meta-analysis of Peat and Li).", "A German study showed a dose-response relation between dust mite and cat allergen in the first year of life and sensitization.", "**Older siblings** lower the risk of sensitization and asthma at school age, possibly because infections cause a switch to **TH1**.", "Estonian infants have more ~~lactobacilli~~ and fewer ~~clostridia~~ than Swedish infants, and less atopic disease.", "Infants with milk allergy and atopic dermatitis had milder symptoms with formula fortified with lactobacilli."]},
    {t: "head", text: "Dual allergen exposure hypothesis", lvl: 1},
    {t: "table", title: "Skin and airway vs gut", head: ["Feature", "Skin or airway", "Gut"], rows: [
      ["Response (key)", "TH2 cells and **IgE**", "Treg cells"],
      ["Result", "**Sensitization**", "**Oral tolerance**"]
    ]},
    {t: "figure", slot: "m12-f37", label: "Figure No. 37", caption: "Dual allergen exposure hypothesis.", describes: "Peanut through inflamed skin or airway leads to IgE. Peanut through the gut leads to Treg cells and tolerance."},
    {t: "prose", text: "So food is introduced at **4 to 6 months**, the **golden window** for preventing allergy."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does early peanut feeding prevent peanut allergy? 2. Should a mother delay eggs until 1 year to be safe?", answer: "1. The gut meets the protein before broken skin does. The LEAP trial showed about an 80% reduction in high-risk infants. 2. No. Delay raises the risk. Start allergenic foods with complementary feeding, in safe textures."}
  ]},
  {id: "m12-s20", title: "XX. Allergen Immunotherapy", blocks: [
    {t: "prose", text: "**Drugs for allergic disease**: corticosteroids, beta-2 agonists, antihistamines, leukotriene receptor antagonists, phosphodiesterase inhibitors, mast cell stabilizers, macrolides (immunomodulator), allergen-specific immunotherapy and biologics. **Non-drug**: environmental control."},
    {t: "prose", text: "**Allergen immunotherapy** (allergy shots, desensitization) is the **disease-modifying** treatment for IgE-mediated disease. Increasing amounts of allergen induce **tolerance**. **Leonard Noon** began it in 1911 with grass pollen at 7 to 14-day intervals, using conjunctival redness as a guide."},
    {t: "flow", title: "How immunotherapy works", nodes: [
      {t: "Rising allergen dose", sub: "Weeks to months"},
      {t: "TH2 shifts to TH1", sub: "Then Treg cells"},
      {t: "IL-10, IL-35, TGF-beta rise", sub: "IgG4 blocks IgE"},
      {t: "Eosinophils, basophils, mast cells fall", sub: "Less inflammation"}
    ]},
    {t: "note", label: "AI suggests", text: "The trans lists T-reg among the cells that decrease, but also says that it increases. **Treg increases**. The TH2 cells decrease."},
    {t: "prose", text: "In immunotherapy, **Treg increases**."},
    {t: "table", title: "Indications and benefits", head: ["Indications", "Benefits"], rows: [
      ["Persistent asthma", "Fewer symptoms"],
      ["Persistent allergic rhinitis", "Less need for drugs"],
      ["Atopic dermatitis with aeroallergen sensitization", "Better quality of life"],
      ["**Insect venom allergy**", "Prevents new sensitization"],
      ["Food allergy", "**Lasts for years** after stopping, up to 10"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "head", text: "Subcutaneous and sublingual", lvl: 1},
    {t: "table", title: "Subcutaneous (SCIT) vs sublingual (SLIT)", head: ["Feature", "SCIT", "SLIT"], rows: [
      ["Efficacy (key)", "**+++**, better in the first year", "++"],
      ["Safety", "+, more risk of **anaphylaxis**, especially venom", "**++**"],
      ["Convenience", "+", "**++**, at home, no injections"],
      ["Compliance", "**++**", "+, daily"],
      ["Cost", "++", "**+++**, more costly"],
      ["Mixing of allergens", "**Possible**", "Not possible"],
      ["Side effects", "Severe hypersensitivity", "Itchy mouth, swollen tongue, upset stomach"]
    ]},
    {t: "table", title: "Schedules", head: ["Product", "Build-up", "Then"], rows: [
      ["SCIT, aqueous (old)", "Twice a week for 6 months (24 weeks)", "Maintenance"],
      ["SCIT, allergoid (new)", "**Once a week for 4 weeks**", "Monthly"],
      ["SLIT tablet or spray", "10 to 15 days to a few weeks. Longer with several allergens", "Daily"]
    ], noFolders: true, widths: [32, 42, 26], pad: "snug", caption: "Allergen immunotherapy is given for 3 to 5 years. The allergoid is safer and more expensive."},
    {t: "note", label: "Source note", text: "The trans spells allergoid as Alxoid."},
    {t: "head", text: "Other routes", lvl: 1},
    {t: "table", title: "Alternative routes", head: ["Route", "Points"], rows: [
      ["**Oral, for food**", "Aim: **tolerate accidental exposure**, as to peanut. Raises the threshold. Not a cure, not for daily eating of peanut. Strict supervision. Egg may resolve completely"],
      ["**Epicutaneous (EPIT)**", "Patch for several hours. Activates keratinocytes. **Intact skin promotes tolerance** by Treg cells. Damaged skin leads to sensitization"],
      ["**Intralymphatic (ILIT)**", "Into inguinal lymph nodes. IgG4 rises in 2 weeks at a **100-fold lower dose**"],
      ["**Passive**", "Antibodies are given. One dose protects against nasal challenge for 3 months. Under investigation"]
    ], noFolders: true, widths: [26, 74], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why must a patient wait 30 minutes after an allergy shot? 2. When is immunotherapy unsafe? 3. Why is it called disease-modifying?", answer: "1. Most serious reactions begin within that time. Epinephrine must be at hand. 2. In uncontrolled asthma, or with a beta blocker, since anaphylaxis is then more severe and harder to treat. 3. The effect persists after stopping, unlike antihistamines."}
  ]},
  {id: "m12-s21", title: "XXI. Biologics and Monoclonal Antibodies", blocks: [
    {t: "prose", text: "**Biologics** come from living systems: vaccines, cells, tissues, recombinant proteins, DNA or RNA. A **monoclonal antibody** is made of exact copies of one antibody from a **single clone** of B cells."},
    {t: "prose", text: "**Name**: first part chosen by the company, **middle part tells the target**, and the letters before mab tell the **source**."},
    {t: "table", title: "Middle part: target", head: ["Letter", "Target", "Example"], rows: [
      ["c", "Cardiovascular", "Not stated"],
      ["**l (i)**", "**Immunomodulating**", "Oma**li**zumab"],
      ["k", "Interleukin", "Not stated"],
      ["o (s)", "Bone", "Denosumab"],
      ["t (u)", "Tumor", "Trastuzumab"]
    ], noFolders: true, widths: [20, 42, 38], pad: "snug", fromFig: "Monoclonal Antibody, Middle slide"},
    {t: "table", title: "Last part: source", head: ["Letters", "Source", "Example"], rows: [
      ["-o-", "Murine (mouse)", "Not stated"],
      ["-xi-", "Chimeric", "Ritu**xi**mab"],
      ["**-zu-**", "**Humanized**", "Omali**zu**mab"],
      ["**-u-**", "**Human**", "Dupil**u**mab"]
    ], noFolders: true, widths: [20, 42, 38], pad: "snug", fromFig: "Monoclonal Antibody, Last slide"},
    {t: "head", text: "When to consider a biologic", lvl: 1},
    {t: "list", items: ["Failure of conventional treatment.", "Persistent or uncontrolled inflammation.", "Intolerance or side effects.", "A specific disease pathway.", "To prevent long-term harm."]},
    {t: "head", text: "Biologics by target", lvl: 1},
    {t: "table", title: "Biologics and immunosuppressive drugs", head: ["Target", "Drug"], rows: [
      ["## Innate immunity"],
      ["TNF", "Anti-TNF"],
      ["IL-1", "Anti-IL-1"],
      ["IL-6", "Tocilizumab"],
      ["Complement (C5)", "**Eculizumab**"],
      ["## Adaptive immunity"],
      ["B cell, **CD20**", "**Rituximab**"],
      ["B-cell growth", "Belimumab"],
      ["T cell", "Cyclosporine"],
      ["T-cell costimulation", "Abatacept"],
      ["## Cytokines {OT}"],
      ["IL-17", "Brodalumab"],
      ["IL-23", "Guselkumab"],
      ["IL-12 and IL-23", "Ustekinumab"],
      ["**IL-5**", "**Mepolizumab, benralizumab**"],
      ["**IL-4 and IL-13**", "**Dupilumab**"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The trans lists eculizumab and afelimomab under anti-IL-17. Eculizumab blocks complement C5, and afelimomab blocks TNF. The usual anti-IL-17 drugs are secukinumab and ixekizumab, while brodalumab blocks its receptor. Benralizumab blocks the IL-5 receptor."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do murine antibodies fail with repeated use? 2. Why screen for tuberculosis before an anti-TNF drug?", answer: "1. The patient makes antibodies against mouse protein. Humanizing reduces this. 2. TNF keeps granulomas closed. Blocking it lets latent tuberculosis spread."}
  ]},
  {id: "m12-s22", title: "XXII. Omalizumab", blocks: [
    {t: "prose", text: "**Omalizumab** is the **first humanized monoclonal anti-IgE antibody**, about 150 kDa. It is an IgG framework with the antigen-binding part of a mouse antibody. Mouse residues are **below 5%**, which limits the immune response against it. {OT}"},
    {t: "flow", title: "Mechanism of omalizumab", nodes: [
      {t: "Binds free IgE", sub: "At the epsilon 3 domain of the Fc region"},
      {t: "Complexes form", sub: "Trimers or hexamers"},
      {t: "IgE cannot dock", sub: "FcεRI and FcεRII"},
      {t: "Receptors fall", sub: "By about 97% on basophils"},
      {t: "Fewer mediators", sub: "Fewer exacerbations"}
    ]},
    {t: "figure", slot: "m12-f39", label: "Figure No. 39", caption: "Mechanism of omalizumab.", describes: "It binds the C epsilon 3 region of IgE. Free IgE and high-affinity receptors both fall."},
    {t: "prose", text: "One IgE molecule can bind two omalizumab molecules, and one omalizumab can bind two IgE molecules. It may also suppress new IgE production by blocking FcεRII. {OT}"},
    {t: "table", title: "Effects of omalizumab", head: ["Condition", "Effect"], rows: [
      ["Cells and mediators", "Lower free IgE, FcεRI on mast cells, basophils, dendritic cells and monocytes, eosinophils, B lymphocytes, IL-13"],
      ["**Asthma**", "Fewer exacerbations, less inhaled steroid and rescue drug, fewer emergency visits and admissions. Better lung function and quality of life"],
      ["**Allergic rhinitis**", "Fewer daily symptoms and rescue drugs, fewer missed school or work days"],
      ["**Chronic urticaria**", "It is given for this"],
      ["**Food allergy**", "High dose raised the amount of allergen tolerated. Strict avoidance remains the basis. Accidental peanut ingestion kills 50 to 100 per year in the US"],
      ["**Atopic dermatitis**", "Helps some. Probably not if IgE is extremely high. The disease affects 10 to 20% of children and 1 to 3% of adults"]
    ], noFolders: true, widths: [26, 74], pad: "snug"},
    {t: "note", label: "AI suggests", text: "In February 2024 the US Food and Drug Administration approved omalizumab to reduce reactions to accidental food exposure from 1 year of age. Avoidance must continue."},
    {t: "table", title: "Safety", head: ["Reaction", "Details"], rows: [
      ["Local", "Burning, pruritus, hives, pain, redness, induration, swelling, warmth, bruising"],
      ["**Anaphylaxis**", "0.1%, about 1 in 1,000, in 39,500 patients"],
      ["Thrombocytopenia", "1 patient"],
      ["**Helminth infection**", "1 of 69 in a study in Brazil. **Deworm before treatment**"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why deworm before omalizumab? 2. Can omalizumab treat an acute attack? 3. Why does total serum IgE rise after starting it?", answer: "1. IgE defends against helminths. Lowering it may let them multiply. 2. No. It prevents. The IgE already on mast cells takes weeks to fall. 3. The test counts IgE bound in complexes, which clear slowly. It should not be used to follow the dose."}
  ]},
  {id: "m12-final", title: "XXIII. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["Type I IgE, II antibody on cell, III immune complex, IV T cell.", "IVa macrophage, IVb eosinophil, IVc cytotoxic T cell, IVd neutrophil.", "TH2: IL-4 for IgE, IL-5 for eosinophils.", "Skin prick: histamine and saline controls, 15 to 20 minutes, wheal 3 mm.", "Graves stimulates, myasthenia blocks.", "Atopic march: dermatitis, food allergy, asthma, rhinitis.", "Introduce food at 4 to 6 months; gut gives tolerance, skin gives IgE.", "SCIT is stronger, SLIT is safer; both given 3 to 5 years.", "Omalizumab binds Fc of IgE; watch anaphylaxis and worms."]}
  ]}
], summary: ["## I. Meaning", "Allergen → IgE in a predisposed person", "## II. APC", "Kupffer → liver, microglia → brain", "## III. T cells", "TH1 IFN-gamma, TH2 IL-4, TH17 IL-17", "Treg → oral tolerance", "## IV. IgE", "IL-4 and IL-13 raise it", "FcεRI mast cell, CD23 B cell", "## V. Cells", "IL-5 → eosinophil", "MBP → helminths", "Histamine is preformed", "## VI. Types", "ACID → I to IV", "M E T N → IVa to IVd", "## VII. Type I", "Two IgE cross-linked", "Early → histamine, late → eosinophils", "## VIII. Mediators", "Leukotrienes → bronchoconstriction", "Anaphylaxis → epinephrine IM", "## IX. Prick test", "Volar forearm", "15 to 20 minutes, 3 mm", "## X. Treatment", "Steroid → cytokines", "Desensitization → Treg", "## XI. Type II", "Desmoglein → pemphigus", "Basement membrane → Goodpasture", "GPIIb/IIIa → thrombocytopenia", "## XII. Blood", "O gives to all, AB receives from all", "## XIII. Type III", "Lupus, serum sickness, post-streptococcal nephritis", "Hepatitis B → polyarteritis nodosa", "## XIV. Type IV", "Tuberculin → 48 to 72 hours", "Nickel → contact, gliadin → celiac", "AGEP → sterile pustules", "## XV. Hygiene", "Fewer infections → more allergy", "Metchnikov → probiotics", "## XVI. March", "Filaggrin low → barrier breaks", "Dermatitis comes first", "## XVII. Risk", "Both parents → 50 to 80%", "No filaggrin → 150 times", "## XVIII. Air", "PM10 trachea, PM2.5 alveoli", "Nanoplastics enter cells", "## XIX. Diet", "4 to 6 months → golden window", "Indoor allergen → strongest factor", "## XX. Immunotherapy", "Noon 1911", "SCIT strong, SLIT safe", "## XXI. Biologics", "zu humanized, xi chimeric, u human", "IL-5 → mepolizumab, IL-4 and IL-13 → dupilumab", "## XXII. Omalizumab", "Anti-IgE, prevents only", "Deworm first", "## Commonly confused", "Sensitized is not the same as allergic", "Rheumatic fever type II, post-streptococcal nephritis type III", "IVb has eosinophils, IVd has neutrophils"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "What is an allergen?", lvl: 1, opts: ["Antigen that triggers IgE", "Antibody that binds mast cells", "Cell that presents antigen", "Mediator released by mast cells"], a: 0, r: "In a **predisposed** person. (Sec. I)", w: ["", "That is IgE.", "That is an APC.", "Such as histamine."]},
    {q: "What are the resident macrophages of the liver?", lvl: 1, opts: ["Microglia", "Osteoclasts", "Alveolar macrophages", "Kupffer cells"], a: 3, r: "They clear blood from the **gut**. (Sec. II)", w: ["Brain.", "Bone.", "Lung.", ""]},
    {q: "Which cytokine is typical of TH1 cells?", lvl: 1, opts: ["IL-4 and IL-13", "IL-17 and IL-22", "TGF-beta", "IFN-gamma"], a: 3, r: "Against **intracellular** pathogens. (Sec. III)", w: ["TH2.", "TH17.", "Treg.", ""]},
    {q: "Which cytokine inhibits IgE synthesis?", lvl: 2, opts: ["IL-4", "IFN-gamma", "IL-13", "IL-5"], a: 1, r: "With **IL-12** and IFN-alpha. (Sec. IV)", w: ["Stimulates.", "", "Stimulates.", "Acts on eosinophils."]},
    {q: "Which eosinophil protein is most toxic to helminths?", lvl: 2, opts: ["Eosinophil-derived neurotoxin", "Major basic protein", "Tryptase of the mast cell", "Leukotriene B4 and C4"], a: 1, r: "It also harms **airway** epithelium. (Sec. V)", w: ["A ribonuclease.", "", "Not from eosinophils.", "Lipid mediators."]},
    {q: "Which cell is the effector of type IVd?", lvl: 2, opts: ["Macrophage", "Eosinophil", "Cytotoxic T cell", "Neutrophil"], a: 3, r: "Recruited by **CXCL8**. (Sec. VI)", w: ["IVa.", "IVb.", "IVc.", ""]},
    {q: "What must happen for a mast cell to degranulate?", lvl: 1, opts: ["Binding of a single free IgE", "Binding of IgG to platelets", "Cross-linking of 2 IgE", "Release of IFN-gamma by TH1"], a: 2, r: "By the allergen on **re-exposure**. (Sec. VII)", w: ["This is sensitization.", "Type II.", "", "Type IVa."]},
    {q: "Which mediators cause bronchoconstriction?", lvl: 1, opts: ["Tryptase, chymase", "TNF, IL-5", "PAF, PGD2, LTC4", "Fibrin, D-dimer"], a: 2, r: "**Lipid** mediators. (Sec. VIII)", w: ["Enzymes.", "Cytokines.", "", "Coagulation."]},
    {q: "What is the positive control in a skin prick test?", lvl: 1, opts: ["Histamine", "Epinephrine", "Normal saline", "Diphenhydramine"], a: 0, r: "The negative control is **saline**. (Sec. IX)", w: ["", "Would blanch the skin.", "Negative control.", "Blocks the wheal."]},
    {q: "What wheal is positive?", lvl: 1, opts: ["3 mm above the negative control", "1 mm above the negative control", "10 mm of induration at 48 hours", "Any redness around the needle mark"], a: 0, r: "Read at **15 to 20 minutes**. (Sec. IX)", w: ["", "Too small.", "Tuberculin test.", "Flare alone is not enough."]},
    {q: "What do corticosteroids mainly inhibit in allergy?", lvl: 1, opts: ["Histamine receptors", "IgE docking on mast cells", "Leukotriene receptors", "Cytokine synthesis"], a: 3, r: "This limits the **late** phase. (Sec. X)", w: ["Antihistamines.", "Omalizumab.", "Anti-leukotrienes.", ""]},
    {q: "Which antigen is attacked in pemphigus vulgaris?", lvl: 2, opts: ["Basement membrane NC1", "Desmoglein", "GPIIb/IIIa", "TSH receptor"], a: 1, r: "Loss of **adhesion** gives bullae. (Sec. XI)", w: ["Goodpasture.", "", "Thrombocytopenic purpura.", "Graves disease."]},
    {q: "Which blood type is the universal red cell donor?", lvl: 1, opts: ["O", "AB", "A", "B"], a: 0, r: "No **antigen** on the cell. (Sec. XII)", w: ["", "Universal recipient.", "Has A antigen.", "Has B antigen."]},
    {q: "Which disease is caused by immune complexes?", lvl: 1, opts: ["Serum sickness", "Myasthenia gravis", "Allergic rhinitis", "Tuberculin reaction"], a: 0, r: "**Type III**. (Sec. XIII)", w: ["", "Type II.", "Type I.", "Type IV."]},
    {q: "Which agent commonly causes contact sensitivity?", lvl: 1, opts: ["Gliadin", "Lepromin", "Peanut protein", "Nickel"], a: 3, r: "A small **metal** ion. (Sec. XIV)", w: ["Celiac disease.", "Delayed type, injected.", "Type I.", ""]},
    {q: "What does the hygiene hypothesis state?", lvl: 1, opts: ["More infections, more allergy", "Fewer infections, more allergy", "More vaccines, more allergy", "Fewer allergens, more infection"], a: 1, r: "Microbial **diversity** protects. (Sec. XV)", w: ["The reverse.", "", "Not supported.", "Not the claim."]},
    {q: "Which disease begins the atopic march?", lvl: 1, opts: ["Allergic rhinitis", "Atopic dermatitis", "Asthma of childhood", "Peanut and egg allergy"], a: 1, r: "Peak incidence in the first **3 months**. (Sec. XVI)", w: ["Last.", "", "Later.", "Follows the skin disease."]},
    {q: "What is the risk of atopy if both parents are atopic?", lvl: 1, opts: ["50 to 80%", "5 to 15%", "20 to 40%", "95 to 100%"], a: 0, r: "One parent: **20 to 40%**. (Sec. XVII)", w: ["", "Neither parent.", "One parent.", "Not certain."]},
    {q: "Where does PM2.5 lodge?", lvl: 1, opts: ["Nose", "Trachea", "Alveoli", "Stomach"], a: 2, r: "**PM10** stops at the trachea. (Sec. XVIII)", w: ["Larger particles.", "PM10.", "", "Not by inhalation."]},
    {q: "What is the golden window for introducing food?", lvl: 1, opts: ["1 to 2 months", "9 to 12 months", "4 to 6 months", "After 2 years"], a: 2, r: "For **oral tolerance**. (Sec. XIX)", w: ["The infant is not ready.", "Too late.", "", "Raises the risk."]},
    {q: "What is the main advantage of sublingual over subcutaneous immunotherapy?", lvl: 2, opts: ["Safety", "Efficacy", "Lower cost", "Mixing of allergens"], a: 0, r: "**Home** use, without injections. (Sec. XX)", w: ["", "SCIT is better.", "SLIT costs more.", "Only in SCIT."]},
    {q: "What does -zu- mean in a monoclonal antibody name?", lvl: 2, opts: ["Chimeric", "Fully human", "Murine", "Humanized"], a: 3, r: "As in **omalizumab**. (Sec. XXI)", w: ["-xi-", "-u-", "-o-", ""]},
    {q: "What does omalizumab bind?", lvl: 1, opts: ["Fab region of IgE", "Histamine receptor", "Fc region of IgE", "IL-5 receptor"], a: 2, r: "So IgE cannot dock on **FcεRI**. (Sec. XXII)", w: ["Binds the allergen.", "Antihistamine.", "", "Benralizumab."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A 6-year-old wheezes within 5 minutes of entering a dusty room, improves with salbutamol, then wheezes again after 6 hours. What causes the second episode?", lvl: 3, opts: ["Release of stored histamine", "Immune complexes in the airway", "Late-phase eosinophil influx", "Antibody against airway cells"], a: 2, r: "Cytokines and **newly formed** mediators. (Sec. VII)", w: ["The early phase.", "Type III.", "", "Type II."]},
    {q: "In a skin prick test, dust mite gives 5 mm, histamine 6 mm and saline 4 mm. How do you read the dust mite result?", lvl: 3, opts: ["Not positive", "Positive, since it is above 3 mm", "Positive, near the histamine size", "Invalid, histamine must be 0"], a: 0, r: "Only 1 mm above the negative control. (Sec. IX)", w: ["", "Must be compared with saline.", "Not the criterion.", "Histamine should react."]},
    {q: "A 15-year-old has coughing of blood and nephritis. Biopsy shows linear IgG on the glomerular basement membrane. Which type is this?", lvl: 3, opts: ["Type I", "Type III", "Type IV", "Type II"], a: 3, r: "**Goodpasture syndrome**: a fixed antigen. (Sec. XI)", w: ["IgE.", "Granular deposits of complexes.", "T cells.", ""]},
    {q: "Ten days after antivenom from horse serum, a child has fever, joint pain, urticaria and proteinuria. What is the mechanism?", lvl: 3, opts: ["IgE on mast cells", "Antibody on red cells", "Immune complex deposition", "CD8+ T-cell killing"], a: 2, r: "**Serum sickness**. (Sec. XIII)", w: ["Within minutes.", "Hemolysis.", "", "Delayed, no complexes."]},
    {q: "A teen has an itchy rash with vesicles exactly under a new metal belt buckle, 2 days after wearing it. What type is it?", lvl: 3, opts: ["Type I", "Type II", "Type IV", "Type III"], a: 2, r: "**Contact dermatitis** to nickel. (Sec. XIV)", w: ["Would appear in minutes.", "No cell antibody.", "", "Not localized to contact."]},
    {q: "Two days after starting an antibiotic, a patient has fever and hundreds of small pustules on red skin. Pus culture is sterile. Which subtype is it?", lvl: 4, opts: ["Type IVd", "Type IVa", "Type IVb", "Type IVc"], a: 0, r: "**AGEP**, with neutrophils. (Sec. XIV)", w: ["", "Macrophages.", "Eosinophils.", "Cytotoxic T cells."]},
    {q: "A 4-month-old with severe eczema has parents with asthma. What measure may slow the atopic march?", lvl: 3, opts: ["Repair of the skin barrier", "Delay of all allergenic food", "Daily oral antibiotics", "Daily oral prednisone"], a: 0, r: "Allergens enter through **broken skin**. (Sec. XVI)", w: ["", "Raises the risk.", "Harms the microbiome.", "Not for prevention."]},
    {q: "A seafarer with perennial mite rhinitis wants immunotherapy but cannot visit a clinic. What suits this patient?", lvl: 3, opts: ["Subcutaneous shots", "Intralymphatic injection", "Sublingual tablets", "Oral peanut immunotherapy"], a: 2, r: "**Home** use, but daily. (Sec. XX)", w: ["Need a clinic.", "Needs a specialist.", "", "For food allergy."]},
    {q: "A 12-year-old with severe allergic asthma will start omalizumab. What should be done first?", lvl: 3, opts: ["Give BCG again", "Do a splenectomy", "Deworm the child", "Stop inhaled steroid"], a: 2, r: "IgE defends against **helminths**. (Sec. XXII)", w: ["Not required.", "No role.", "", "Continue and taper later."]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "Which pair is wrong?", lvl: 3, opts: ["TH17 and IL-4", "TH1 and IFN-gamma", "Treg and TGF-beta", "TH2 and IL-5"], a: 0, r: "Pattern: NOT item. **IL-4** belongs to TH2. (Sec. III)", w: ["", "Correct.", "Correct.", "Correct."]},
    {q: "Penicillin coats red cells, IgG binds and the cells lyse. Which type is it?", lvl: 4, opts: ["Type II", "Type I", "Type III", "Type IVc"], a: 0, r: "Pattern: one drug, many types. The antigen is on a **cell**. (Sec. VI)", w: ["", "IgE and anaphylaxis.", "Soluble complexes.", "T-cell killing."]},
    {q: "Which pair differs from the rest in having no cell injury?", lvl: 4, opts: ["Hemolytic anemia and purpura", "Goodpasture and pemphigus", "Rheumatic fever and hemolysis", "Graves and myasthenia"], a: 3, r: "Pattern: mechanism. **Receptor** function changes. (Sec. XI)", w: ["Cells are eaten.", "Tissue is damaged.", "Tissue is damaged.", ""]},
    {q: "A type B patient may receive red cells from:", lvl: 3, opts: ["A and O", "AB and B", "B and O", "All types"], a: 2, r: "Pattern: series item. The plasma has **anti-A**. (Sec. XII)", w: ["Anti-A attacks type A.", "AB has A antigen.", "", "Only AB can."]},
    {q: "All are linked to new-onset asthma EXCEPT:", lvl: 3, opts: ["Rhinovirus", "Mycoplasma", "Metapneumovirus", "Respiratory syncytial virus"], a: 1, r: "Pattern: NOT item. Linked to **persistence**. (Sec. XVII)", w: ["New onset.", "", "New onset.", "New onset."]},
    {q: "Serial patient: Mia, 5 months old, has mild eczema. When should she first eat egg?", lvl: 4, opts: ["At 12 months", "At 3 years", "Only after a skin test", "Now, with other solids"], a: 3, r: "Pattern: guideline age. **4 to 6 months**. (Sec. XIX)", w: ["Older advice.", "Older advice.", "Not needed in mild eczema.", ""]},
    {q: "Mia, now 9, starts allergoid shots: weekly for 4 weeks, then monthly. How many shots in the first 12 months, taking 11 monthly doses after the build-up?", lvl: 3, opts: ["11", "48", "15", "52"], a: 2, r: "Pattern: calculation. 4 + 11. (Sec. XX)", w: ["Omits the build-up.", "Weekly for a year.", "", "Weekly for a year."]},
    {q: "Which finding shows that immunotherapy is working?", lvl: 4, opts: ["Rise in TH2 and IL-4", "Rise in mast cells", "Rise in Treg and IgG4", "Fall in IL-10 and TGF-beta"], a: 2, r: "Pattern: mechanism. **IL-10** also rises. (Sec. XX)", w: ["The allergic pattern.", "These fall.", "", "These rise."]},
    {q: "A teen has eosinophilic asthma. Which biologic removes the growth signal of eosinophils?", lvl: 4, opts: ["Omalizumab", "Mepolizumab", "Tocilizumab", "Rituximab"], a: 1, r: "Pattern: cytokine to drug. **IL-5**. (Sec. XXI)", w: ["IgE.", "", "IL-6.", "CD20."]}
  ]}
], match: [
  {id: "m12-match1", title: "Disease and antigen", left: "Disease", right: "Target", pairs: [
    ["Pemphigus vulgaris", "Desmoglein"],
    ["Goodpasture syndrome", "Basement membrane NC1"],
    ["Graves disease", "TSH receptor"],
    ["Myasthenia gravis", "Acetylcholine receptor"],
    ["Celiac disease", "Gliadin"]
  ], extra: ["Myelin basic protein"]},
  {id: "m12-match2", title: "Drug and target", left: "Drug", right: "Target", pairs: [
    ["Omalizumab", "Fc of IgE"],
    ["Dupilumab", "IL-4 and IL-13"],
    ["Mepolizumab", "IL-5"],
    ["Guselkumab", "IL-23"],
    ["Rituximab", "CD20"]
  ], extra: ["IL-6"]},
  {id: "m12-match3", title: "Eosinophil or mast cell product", left: "Product", right: "Role", pairs: [
    ["Major basic protein", "Kills helminths"],
    ["Eosinophil-derived neurotoxin", "Ribonuclease"],
    ["Histamine", "Preformed amine"],
    ["Leukotriene C4", "Bronchoconstriction"],
    ["Tryptase", "Tissue-damaging enzyme"]
  ], extra: ["Opsonin"]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m12", value: {title: "M12 · Allergic Disorders", tables: [
  {title: "Hypersensitivity types", head: ["Type", "Reactant", "Example"], rows: [
    ["I", "IgE", "Anaphylaxis"],
    ["II", "IgG on cell", "Hemolytic anemia"],
    ["III", "Complexes", "Lupus"],
    ["IV", "T cell", "Tuberculin"]
  ]},
  {title: "Type IV subtypes", head: ["Subtype", "Cytokine", "Effector"], rows: [
    ["IVa", "IFN-gamma", "Macrophage"],
    ["IVb", "IL-4, IL-5", "Eosinophil"],
    ["IVc", "Perforin", "CTL"],
    ["IVd", "CXCL8", "Neutrophil"]
  ]},
  {title: "T-cell subsets", head: ["Cell", "Induced by", "Makes"], rows: [
    ["TH1", "IL-12", "IFN-gamma"],
    ["TH2", "IL-4", "IL-4, IL-5, IL-13"],
    ["TH17", "TGF-beta 1, IL-6", "IL-17"],
    ["Treg", "TGF-beta 1", "TGF-beta"]
  ]},
  {title: "SCIT and SLIT", head: ["Item", "SCIT", "SLIT"], rows: [
    ["Efficacy", "+++", "++"],
    ["Safety", "+", "++"],
    ["Cost", "++", "+++"],
    ["Place", "Clinic", "Home"]
  ]},
  {title: "Biologics", head: ["Drug", "Target"], rows: [
    ["Omalizumab", "IgE"],
    ["Mepolizumab", "IL-5"],
    ["Dupilumab", "IL-4, IL-13"],
    ["Rituximab", "CD20"],
    ["Eculizumab", "Complement"],
    ["Tocilizumab", "IL-6"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
