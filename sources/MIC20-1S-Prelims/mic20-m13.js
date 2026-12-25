// MIC20 1st Sem M13 Hypersensitivity, Tolerance, GVHD, Autoimmunity and Immunodeficiency
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MIC20", module:
{ id: "m13", short: "M13 · Hypersensitivity, Tolerance, GVHD, Autoimmunity and Immunodeficiency",
  meta: "Module 13 · Dr. Ma. Charissa Allanigue · July 1, 2026",
  look: "vivid",
  sections: [
  { id:"m13-s1", title:"I. The Immune System and Its Balance", blocks:[
    {t:"note", label:"Source note", text:"Built from Module 13 of the trans, based on the discussion of Dr. Allanigue (July 1, 2026). Reference cited: Jawetz, Melnick and Adelberg's Medical Microbiology, 29th edition (Riedel and Morse, 2026). GVHD is graft-versus-host disease."},
    {t:"prose", text:"The immune system has two essential jobs: **protect against pathogens** and prevent immune-mediated injury to yourself. It must know **when to stop**."},
    {t:"checks", label:"Diagram 1", title:"An effective immune system must", items:[{t:"**Recognize** foreign antigens"}, {t:"**Eliminate** infectious agents"}, {t:"**Avoid** attacking normal tissues"}]},
    {t:"prose", text:"When the balance fails, the result is chronic inflammation, hypersensitivity, autoimmunity or **transplant rejection**."},
    {t:"flow", label:"Diagram 1", title:"How the body responds to a pathogen", nodes:[{t:"Pathogen enters"}, {t:"Innate immunity", sub:"Skin, macrophages, neutrophils, dendritic cells, NK cells"}, {t:"Antigen presentation", sub:"To naive lymphocytes"}, {t:"Adaptive immunity", sub:"B cells, T cells, regulatory T cells, cytokines"}, {t:"Effector response"}, {t:"Pathogen elimination"}, {t:"Immune regulation"}, {t:"Memory cells remain"}]},
    {t:"case", label:"Question", prompt:"A pneumonia is cleared but inflammation goes on and scars the lung. Which job failed?", answer:"Knowing when to stop", rationale:"Regulation of the immune response failed."},
    {t:"case", label:"Why?", prompt:"1. Why is immune regulation a separate step? 2. Why does innate immunity come first?", answer:"1. Without it, the effector cells would keep damaging tissue after the pathogen is gone. 2. It is ready at once. Adaptive cells must first be shown the antigen."}
  ]},
  { id:"m13-s2", title:"II. Immunologic Tolerance", blocks:[
    {t:"prose", text:"**Immunologic tolerance** is the ability to ignore harmless substances and the body's own tissues while still fighting pathogens. It is **antigen specific, actively maintained** and **essential for survival**."},
    {t:"table", title:"Central vs peripheral tolerance", head:["Feature", "Central", "Peripheral"], rows:[["When (key)", "During lymphocyte **development**", "After release. Controls cells that **escaped**"], ["Where", "**Thymus** for T cells, **bone marrow** for B cells", "**Lymph nodes, spleen, peripheral tissues**"], ["How", "**Destroys** self-reactive lymphocytes before they circulate", "**Anergy, deletion, suppression**"]], of:"Agent"},
    {t:"table", title:"Mechanisms of peripheral tolerance", head:["Mechanism", "What happens"], rows:[["**Anergy**", "**Functional inactivation**. Antigen is recognized **without co-stimulation**"], ["**Deletion**", "**Persistent** self-antigen leads to **activation-induced apoptosis**"], ["**Suppression**", "By **regulatory T cells**"]], noFolders:true, widths:[28, 72], pad:"snug"},
    {t:"case", label:"Question", prompt:"A T cell sees its antigen but gets no co-stimulation. What happens to it?", answer:"It becomes anergic", rationale:"It is alive but does not respond."},
    {t:"case", label:"Why?", prompt:"1. Why is central tolerance not enough? 2. Why is a second signal useful?", answer:"1. Some self-reactive cells escape, and not every self antigen is shown in the thymus. 2. Healthy tissue gives the antigen without co-stimulation, so T cells learn not to attack it."}
  ]},
  { id:"m13-s3", title:"III. Hypersensitivity: Overview", blocks:[
    {t:"prose", text:"**Hypersensitivity** is an exaggerated or inappropriate immune response that causes **tissue injury** after exposure to an antigen. The **Gell and Coombs** classification has **four types**."},
    {t:"table", title:"Types of hypersensitivity", head:["Type", "Mechanism", "Main mediator", "Time"], rows:[["**I**", "**Immediate**", "**IgE**", "**Minutes**"], ["**II**", "**Antibody-mediated**, cytotoxic", "**IgG, IgM**", "**Hours**"], ["**III**", "**Immune complex**", "**IgG**", "**Hours to days**"], ["**IV**", "**Cell-mediated**, delayed", "**T cells**", "**48–72 hours**"]], noFolders:true, widths:[12, 40, 26, 22], pad:"snug", align:["center", "left", "left", "left"], caption:"Memory aid ACID: Anaphylactic, Cytotoxic, Immune complex, Delayed."},
    {t:"case", label:"Question", prompt:"A skin reaction to a new watch appears after 2 days. Which type is most likely?", answer:"Type IV", rationale:"The delay of 48–72 hours points to T cells."},
    {t:"case", label:"Why?", prompt:"1. Why is type IV slow? 2. Why does the first exposure in type I cause no symptoms?", answer:"1. T cells must be recruited, activated and then call macrophages. Types I to III use antibody already made. 2. It only makes IgE. The reaction needs a re-exposure."}
  ]},
  { id:"m13-s4", title:"IV. Type I: Immediate, IgE-Mediated", blocks:[
    {t:"flow", label:"Diagram 1", title:"From allergen to symptoms", nodes:[{t:"Allergen exposure"}, {t:"IgE is produced"}, {t:"IgE binds mast cells", sub:"Sensitized"}, {t:"Re-exposure"}, {t:"Mast cells degranulate", sub:"Histamine is released"}]},
    {t:"figure", slot:"m13-f1", label:"Figure No. 1", caption:"Type I hypersensitivity", describes:"The allergen links IgE on a mast cell, which degranulates."},
    {t:"table", title:"Mediators {BK}", head:["Mediator", "Effect"], rows:[["**Histamine**", "Vasodilation, higher capillary permeability, smooth muscle contraction (**bronchospasm**)"], ["**Prostaglandins**", "Edema and bronchoconstriction"], ["**Leukotriene B4**", "**Chemoattractant** for leukocytes"], ["**Leukotriene C4 and D4**", "Vasodilation and vascular permeability"], ["**Cytokines**", "Add to the inflammation"]], noFolders:true, widths:[32, 68], pad:"snug"},
    {t:"entity", kind:"Condition", name:"Type I", subtitle:"Immediate hypersensitivity", rows:[["Mediator", "**IgE**, mast cells"], ["Time", "**Minutes**"], ["Examples", "**Anaphylaxis, allergic rhinitis, asthma, urticaria**"], ["Tests", "Total IgE, specific IgE, serum tryptase, skin prick test, eosinophil count"]]},
    {t:"prose", text:"An absolute rise in eosinophils and basophils points to **allergy** or **parasitic infection**."},
    {t:"case", label:"Question", prompt:"Ten minutes after a peanut snack, a child has hives, wheeze and low blood pressure. Name the type and the antibody.", answer:"Type I, IgE", rationale:"This is anaphylaxis."},
    {t:"case", label:"Why?", prompt:"1. Why does histamine lower blood pressure? 2. Why is serum tryptase measured?", answer:"1. Vessels dilate and leak, so less blood returns to the heart. 2. It is released by mast cells, so a high value proves that they degranulated."}
  ]},
  { id:"m13-s5", title:"V. Type II: Antibody-Mediated Cytotoxic", blocks:[
    {t:"flow", label:"Diagram 1", title:"From antibody to cell death", nodes:[{t:"IgG or IgM binds a cell surface antigen"}, {t:"Complement is activated"}, {t:"The cell is destroyed"}]},
    {t:"figure", slot:"m13-f2", label:"Figure No. 2", caption:"Type II hypersensitivity", describes:"Top: antibody-dependent cellular cytotoxicity. Bottom: complement activation on the target cell."},
    {t:"entity", kind:"Condition", name:"Type II", subtitle:"Antibody-mediated cytotoxic", rows:[["Mediator", "**IgG, IgM** on a **cell surface**"], ["Time", "**Hours**"], ["Examples", "Autoimmune hemolytic anemia, hemolytic disease of the newborn, Goodpasture syndrome, myasthenia gravis, Graves disease"], ["Tests", "Direct and indirect Coombs, complement levels, autoantibodies"]]},
    {t:"prose", text:"These tests are used in **cross-matching** to avoid incompatible blood."},
    {t:"table", title:"Direct vs indirect Coombs test", head:["Feature", "Direct", "Indirect"], rows:[["Finds antibody (key)", "**On red cells**", "**Free in serum**"], ["Use", "Hemolytic anemia, newborn", "Cross-matching, maternal screening"]], of:"Test"},
    {t:"case", label:"Question", prompt:"A jaundiced newborn of an Rh-negative mother has a positive direct Coombs test. Which type is this?", answer:"Type II", rationale:"Maternal IgG binds the red cells of the baby."},
    {t:"case", label:"Why?", prompt:"1. Why does hemolytic disease of the newborn usually spare the first baby? 2. Why does the target decide the disease?", answer:"1. The mother is sensitized at the first delivery. In the next pregnancy, her IgG crosses the placenta. 2. The antibody binds one cell type. Red cells give anemia, basement membrane gives Goodpasture syndrome."}
  ]},
  { id:"m13-s6", title:"VI. Type III: Immune Complex Mediated", blocks:[
    {t:"flow", label:"Diagram 1", title:"From complex to inflammation", nodes:[{t:"Immune complexes form"}, {t:"They deposit in tissue"}, {t:"Complement is activated"}, {t:"Neutrophils are recruited"}, {t:"Inflammation"}]},
    {t:"figure", slot:"m13-f3", label:"Figure No. 3", caption:"Type III hypersensitivity", describes:"Free-floating immune complexes activate complement and draw neutrophils from the vessel."},
    {t:"entity", kind:"Condition", name:"Type III", subtitle:"Immune complex mediated", rows:[["Mediator", "**IgG** in free complexes"], ["Time", "**Hours to days**"], ["Examples", "**SLE** (systemic lupus erythematosus), **post-streptococcal glomerulonephritis, serum sickness, Arthus reaction**"], ["Tests", "Low C3 and C4, ANA, anti-dsDNA, urinalysis, immunofluorescence"]]},
    {t:"prose", text:"The **initial** test is **ANA** (antinuclear antibodies). **Anti-dsDNA** is antibody to double-stranded DNA."},
    {t:"table", title:"Type II vs type III hypersensitivity", head:["Feature", "Type II", "Type III"], rows:[["Antigen (key)", "**Fixed on a cell**", "**Free, soluble**"], ["Damage", "At the target cell", "Where complexes **deposit**: kidney, joints, vessels"]], of:"Condition"},
    {t:"case", label:"Question", prompt:"A boy has dark urine 2 weeks after a sore throat. C3 is low. Which type is this?", answer:"Type III", rationale:"Post-streptococcal glomerulonephritis is caused by immune complexes."},
    {t:"case", label:"Why?", prompt:"1. Why is C3 low in active lupus? 2. Why are the kidney and joints often affected?", answer:"1. Immune complexes keep activating complement, so C3 is used up. 2. They filter plasma under pressure, so complexes get trapped there."}
  ]},
  { id:"m13-s7", title:"VII. Type IV: Delayed, T-Cell Mediated", blocks:[
    {t:"flow", label:"Diagram 1", title:"From antigen to delayed inflammation", nodes:[{t:"Antigen meets a sensitized Th1 cell"}, {t:"Cytokines are released"}, {t:"Macrophages and cytotoxic T cells are activated"}, {t:"Inflammation after 48–72 hours"}]},
    {t:"figure", slot:"m13-f4", label:"Figure No. 4", caption:"Type IV hypersensitivity", describes:"A sensitized Th1 cell releases cytokines that activate a macrophage and a cytotoxic T cell."},
    {t:"entity", kind:"Condition", name:"Type IV", subtitle:"Delayed, T-cell mediated", rows:[["Mediator", "**T lymphocytes**, macrophages. **No antibody**"], ["Time", "**48–72 hours**"], ["Examples", "Tuberculin skin test, contact dermatitis, tuberculosis granuloma, type 1 diabetes mellitus"], ["Tests", "**Tuberculin skin test, IGRA** (interferon-gamma release assay), **skin patch testing, histopathology**"]]},
    {t:"case", label:"Question", prompt:"Why is a tuberculin skin test read after 48–72 hours and not after 20 minutes?", answer:"It is a type IV reaction", rationale:"T cells and macrophages need time to gather."},
    {t:"case", label:"Why?", prompt:"1. Why can a patient with advanced HIV have a negative tuberculin test despite tuberculosis? 2. Why does tuberculosis form granulomas?", answer:"1. CD4 T cells are too few to produce the reaction. 2. T cells keep activating macrophages around bacteria that cannot be fully killed."}
  ]},
  { id:"m13-s8", title:"VIII. Type V: Stimulatory or Inhibitory Antibody", blocks:[
    {t:"prose", text:"**Type V** is **not part of Gell and Coombs** and is not commonly used. It is a functional variant of type II, since the antibody binds a **cell surface antigen**. It **changes the function** of the receptor and does not kill the cell."},
    {t:"table", title:"Stimulating vs blocking antibody", head:["Feature", "Stimulating", "Blocking"], rows:[["Action (key)", "Antibody **mimics the ligand**", "Antibody **stops the ligand** from binding"], ["Disease", "**Graves disease** {MK}", "**Myasthenia gravis** {MK}"], ["Effect", "Receptor for TSH (thyroid-stimulating hormone) is always on, **hyperthyroidism**", "Acetylcholine cannot act, **muscle weakness**"]], of:"Condition"},
    {t:"case", label:"Question", prompt:"A woman has hyperthyroidism but very low TSH. What drives the thyroid?", answer:"Antibody that stimulates the TSH receptor", rationale:"This is Graves disease."},
    {t:"case", label:"Why?", prompt:"1. Why is TSH low in Graves disease? 2. Why does a baby of a mother with myasthenia have brief weakness?", answer:"1. High thyroid hormone turns off the pituitary. The antibody does not obey this feedback. 2. Maternal IgG crosses the placenta and fades within weeks."}
  ]},
  { id:"m13-s9", title:"IX. Picture Review", blocks:[
    {t:"case", label:"Picture Diagnostics", prompt:"A red rash covers both cheeks and the bridge of the nose. Name the type of hypersensitivity.", answer:"Type III", rationale:"Butterfly or malar rash of systemic lupus erythematosus.", fig:"m13-n1", figAt:"q"},
    {t:"case", label:"Picture Diagnostics", prompt:"Raised, itchy wheals appear on the back within minutes. Name the type of hypersensitivity.", answer:"Type I", rationale:"Urticaria.", fig:"m13-n2", figAt:"q"},
    {t:"case", label:"Picture Diagnostics", prompt:"This newborn is swollen and unwell because of maternal antibody. Name the type of hypersensitivity.", answer:"Type II", rationale:"Hemolytic disease of the newborn.", fig:"m13-n3", figAt:"q"},
    {t:"case", label:"Picture Diagnostics", prompt:"A skin lesion follows contact with a plant. Name the type of hypersensitivity.", answer:"Type IV", rationale:"Contact dermatitis from poison ivy.", fig:"m13-n4", figAt:"q"},
    {t:"table", title:"How to tell them apart", head:["Clue", "Type"], rows:[["**Minutes**, wheals, wheeze", "**Type I**, urticaria"], ["Antibody on **red cells** or one organ", "**Type II**, hemolytic disease of the newborn"], ["**Several organs**, low complement", "**Type III**, malar rash in lupus"], ["**Two to three days**, contact", "**Type IV**, poison ivy contact dermatitis"]], noFolders:true, widths:[50, 50], pad:"snug"},
    {t:"case", label:"Why?", prompt:"1. Why is the time of onset the fastest clue? 2. Why does lupus affect many organs?", answer:"1. Each mechanism has its own speed, from preformed mast cell granules to T cells that must gather. 2. Its complexes travel in the blood and settle in many vessels."}
  ]},
  { id:"m13-s10", title:"X. Graft-Versus-Host Disease", blocks:[
    {t:"prose", text:"**Graft-versus-host disease (GVHD)** occurs when donor T lymphocytes attack the recipient's tissues after transplantation."},
    {t:"checks", label:"Diagram 1", title:"Requirements", items:[{t:"**Immunocompetent donor cells**"}, {t:"A recipient who **cannot reject** the graft"}, {t:"**HLA mismatch**", sub:"HLA is human leukocyte antigen"}]},
    {t:"note", label:"Corrected · Jawetz", text:"The trans lists an immunocompetent recipient. The recipient must be immunocompromised. A normal recipient would destroy the donor T cells before they could attack."},
    {t:"table", title:"Acute vs chronic GVHD", head:["Feature", "Acute", "Chronic"], rows:[["Time (key)", "**Within 100 days**", "**After 100 days**"], ["Organs in the lecture", "**Skin, GI tract, liver**", "Not listed"]], of:"Condition"},
    {t:"prose", text:"**Diagnosis** is by **biopsy**."},
    {t:"table", title:"Treatment", head:["Drug", "Point"], rows:[["**Corticosteroids**", "Strong immunosuppressants that calm the donor cells. The patient becomes **open to infection**"], ["**Calcineurin inhibitors**", "Block T-cell activation"], ["**JAK inhibitors**", "Block cytokine signals. JAK is Janus kinase"], ["**Supportive care**", "Fluids, nutrition, infection control"]], noFolders:true, widths:[34, 66], pad:"snug"},
    {t:"table", title:"Graft-versus-host disease vs graft rejection", head:["Feature", "GVHD", "Graft rejection"], rows:[["Attacker (key)", "**Donor** T cells", "**Recipient** immune cells"], ["Target", "**Recipient** tissues", "**Donor** organ"], ["Typical setting", "Bone marrow transplant", "Kidney transplant"]], of:"Condition"},
    {t:"case", label:"Question", prompt:"Thirty days after a bone marrow transplant, a patient has rash, diarrhea and jaundice. What is it?", answer:"Acute graft-versus-host disease", rationale:"Skin, gut and liver are involved within 100 days."},
    {t:"case", label:"Why?", prompt:"1. Why does GVHD follow bone marrow transplant more than kidney transplant? 2. Why does treatment raise the risk of infection?", answer:"1. Marrow carries many mature T cells, and the recipient's own immunity was removed before transplant. 2. It suppresses the only working immune cells the patient has."}
  ]},
  { id:"m13-s11", title:"XI. Autoimmunity", blocks:[
    {t:"prose", text:"**Autoimmunity** is an immune response against **self-antigens**."},
    {t:"table", title:"Mechanisms", head:["Mechanism", "Meaning"], rows:[["**Genetic predisposition**", "Some genes, such as certain HLA types, raise the risk"], ["**Molecular mimicry**", "A microbe looks like self, so antibodies cross-react"], ["**Epitope spreading**", "Damage exposes new self epitopes, and the response widens"], ["**Defective regulatory T cells**", "Suppression fails"], ["**Loss of tolerance**", "Self-reactive cells are no longer controlled"]], noFolders:true, widths:[35, 65], pad:"snug"},
    {t:"table", title:"Organ-specific vs systemic autoimmunity", head:["Feature", "Organ-specific", "Systemic"], rows:[["Target (key)", "**One organ**", "**Many organs**"], ["Examples", "Graves disease, Hashimoto thyroiditis, myasthenia gravis, type 1 diabetes mellitus", "Systemic lupus erythematosus, rheumatoid arthritis, systemic sclerosis"]], of:"Condition"},
    {t:"case", label:"Question", prompt:"After a streptococcal throat infection, antibodies attack heart tissue. Which mechanism is this?", answer:"Molecular mimicry", rationale:"The bacterial antigen resembles heart tissue."},
    {t:"case", label:"Why?", prompt:"1. Why does autoimmune disease often widen over time? 2. Why do autoimmune diseases run in families but not in every member?", answer:"1. Tissue damage releases hidden self antigens. This is epitope spreading. 2. Genes give the risk. A trigger and loss of tolerance are also needed."}
  ]},
  { id:"m13-s12", title:"XII. Immune Deficiency", blocks:[
    {t:"prose", text:"**Immune deficiency** is a state in which one or more parts of the immune system are **absent, reduced or impaired**. Infections are **recurrent, persistent, unusually severe** or **opportunistic**."},
    {t:"table", title:"Antibody deficiency vs T-cell deficiency", head:["Feature", "Antibody deficiency", "T-cell deficiency"], rows:[["Typical infection (key)", "**Encapsulated bacteria**, recurrent", "**Viruses, fungi, intracellular** pathogens"]], of:"Condition"},
    {t:"table", title:"Primary vs secondary immunodeficiency", head:["Feature", "Primary", "Secondary"], rows:[["Origin (key)", "**Congenital or inherited**. Also called **inborn errors of immunity**", "**Acquired**"], ["Frequency", "Less common", "**More common**"], ["Cause", "**Genetic defects** in immune cells or proteins", "HIV, malnutrition, malignancy, chemotherapy, immunosuppressive drugs, metabolic disease, aging"]], of:"Condition"},
    {t:"case", label:"Question", prompt:"A 1-year-old boy has had six bouts of pneumococcal and Haemophilus infection. Which part is missing?", answer:"Antibody", rationale:"Encapsulated bacteria point to an antibody defect."},
    {t:"case", label:"Why?", prompt:"1. Why do primary defects of antibody show after 6 months of age? 2. Why is malnutrition a common cause worldwide?", answer:"1. Maternal IgG protects the infant at first and then fades. 2. Immune cells and antibodies need protein and micronutrients."}
  ]},
  { id:"m13-s13", title:"XIII. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["**Central tolerance**: thymus and bone marrow. **Peripheral**: anergy, deletion, regulatory T cells.", "**Type I** IgE, minutes. **Type II** IgG or IgM on cells, hours. **Type III** complexes, hours to days. **Type IV** T cells, 48–72 hours.", "Type I tests: tryptase, IgE, skin prick. Type II: **Coombs**. Type III: **ANA, low C3 and C4**. Type IV: tuberculin, IGRA, patch test.", "**Graves** stimulates. **Myasthenia gravis** blocks.", "**GVHD**: donor T cells attack the host. Acute is within 100 days.", "**Antibody deficiency**: encapsulated bacteria. **T-cell deficiency**: viruses, fungi, intracellular pathogens.", "**Secondary immunodeficiency** is more common than primary."]}
  ]}
  ],
  summary: [
    "## I. The Immune System and Its Balance",
    "Protect against pathogens, prevent self-injury",
    "Loss of balance: chronic inflammation, hypersensitivity, autoimmunity, rejection",
    "## II. Immunologic Tolerance",
    "Central: thymus and bone marrow",
    "Peripheral: lymph nodes, spleen, tissues",
    "Anergy: antigen without co-stimulation",
    "Deletion: apoptosis from persistent self-antigen",
    "## III. Hypersensitivity: Overview",
    "ACID: anaphylactic, cytotoxic, immune complex, delayed",
    "## IV. Type I: Immediate, IgE-Mediated",
    "IgE on mast cells, histamine on re-exposure",
    "Anaphylaxis, allergic rhinitis, asthma, urticaria",
    "Leukotriene B4: chemoattractant",
    "## V. Type II: Antibody-Mediated Cytotoxic",
    "IgG or IgM on a cell surface",
    "Hemolytic anemia, Goodpasture syndrome",
    "Coombs test",
    "## VI. Type III: Immune Complex Mediated",
    "Lupus, post-streptococcal glomerulonephritis, serum sickness, Arthus reaction",
    "ANA first, low C3 and C4",
    "## VII. Type IV: Delayed, T-Cell Mediated",
    "Tuberculin test, contact dermatitis, granuloma, type 1 diabetes",
    "48–72 hours",
    "## VIII. Type V: Stimulatory or Inhibitory Antibody",
    "Variant of type II",
    "Graves disease: stimulates. Myasthenia gravis: blocks",
    "## IX. Picture Review",
    "Malar rash: type III. Urticaria: type I",
    "Hemolytic disease of the newborn: type II. Poison ivy: type IV",
    "## X. Graft-Versus-Host Disease",
    "Donor T cells attack the host",
    "Acute: within 100 days, skin, gut, liver",
    "Diagnosis: biopsy",
    "## XI. Autoimmunity",
    "Mimicry, epitope spreading, loss of tolerance",
    "Organ-specific: Graves, Hashimoto",
    "Systemic: lupus, rheumatoid arthritis, systemic sclerosis",
    "## XII. Immune Deficiency",
    "Primary: inherited. Secondary: acquired, more common",
    "Antibody defect: encapsulated bacteria",
    "T-cell defect: viruses, fungi"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"Which is a result of lost immune balance?", lvl:1, opts:["Faster memory response", "Normal wound healing", "Autoimmunity", "Recognition of foreign antigen"], a:2, r:"Hypersensitivity and rejection are others. (Sec. I)", w:["This is normal", "This is normal", "", "This is normal"]},
    {q:"What remains after a pathogen is eliminated?", lvl:2, opts:["Antigen in high amounts", "Active neutrophils for life", "Naive cells only", "Memory cells"], a:3, r:"This is the last step. (Sec. I)", w:["It is removed", "They die quickly", "Memory cells form", ""]},
    {q:"Where does central tolerance of T cells occur?", lvl:1, opts:["Thymus", "Spleen", "Lymph node", "Bone marrow"], a:0, r:"Self-reactive cells are destroyed there. (Sec. II)", w:["", "This is peripheral", "This is peripheral", "This is for B cells"]},
    {q:"What is anergy?", lvl:1, opts:["Programmed cell death", "Functional inactivation", "Rapid cell division", "Release of histamine"], a:1, r:"It follows recognition without co-stimulation. (Sec. II)", w:["This is deletion", "", "This is activation", "This is type I"]},
    {q:"What causes clonal deletion in the periphery?", lvl:2, opts:["Lack of any antigen", "High histamine", "A viral vaccine", "Persistent self-antigen"], a:3, r:"It leads to activation-induced apoptosis. (Sec. II)", w:["The antigen is needed", "This is type I", "This gives memory", ""]},
    {q:"Which antibody mediates type I?", lvl:1, opts:["IgE", "IgG", "IgM", "IgA"], a:0, r:"The reaction takes minutes. (Sec. III)", w:["", "It is in types II and III", "It is in type II", "It protects mucosa"]},
    {q:"Which type has no antibody as main mediator?", lvl:1, opts:["Type I", "Type IV", "Type II", "Type III"], a:1, r:"T cells mediate it. (Sec. III)", w:["It uses IgE", "", "It uses IgG and IgM", "It uses IgG"]},
    {q:"When does a type IV reaction peak?", lvl:1, opts:["Within minutes", "After 100 days", "48–72 hours", "After 5–6 hours"], a:2, r:"It is called delayed. (Sec. III)", w:["This is type I", "This is chronic GVHD", "", "This is too early"]},
    {q:"Which cell releases histamine in type I?", lvl:1, opts:["Mast cell", "Plasma cell", "T lymphocyte", "Neutrophil"], a:0, r:"IgE sits on its surface. (Sec. IV)", w:["", "It makes antibody", "It acts in type IV", "It acts in type III"]},
    {q:"Which mediator is a chemoattractant for leukocytes?", lvl:2, opts:["Histamine", "Leukotriene D4", "Leukotriene B4", "Prostaglandin"], a:2, r:"This is a book addition in the trans. (Sec. IV)", w:["It dilates vessels", "It raises permeability", "", "It causes edema"]},
    {q:"Which is a type I disease?", lvl:1, opts:["Serum sickness", "Allergic rhinitis", "Contact dermatitis", "Goodpasture syndrome"], a:1, r:"Asthma, urticaria and anaphylaxis are others. (Sec. IV)", w:["It is type III", "", "It is type IV", "It is type II"]},
    {q:"What besides allergy raises eosinophils?", lvl:2, opts:["Iron deficiency", "Viral hepatitis", "Vitamin C lack", "Parasitic infection"], a:3, r:"Both should be considered. (Sec. IV)", w:["It affects red cells", "It raises lymphocytes", "It affects collagen", ""]},
    {q:"Which test is used for type II?", lvl:1, opts:["Patch test", "Skin prick test", "IGRA", "Coombs test"], a:3, r:"It finds antibody on red cells or in serum. (Sec. V)", w:["It is for type IV", "It is for type I", "It is for type IV", ""]},
    {q:"Which is a type II disease?", lvl:1, opts:["Arthus reaction", "Urticaria", "Autoimmune hemolytic anemia", "Tuberculosis granuloma"], a:2, r:"Antibody binds red cells. (Sec. V)", w:["It is type III", "It is type I", "", "It is type IV"]},
    {q:"Which test is first in suspected type III disease?", lvl:1, opts:["ANA", "IGRA", "Skin prick", "Tryptase"], a:0, r:"Anti-dsDNA and C3 follow. (Sec. VI)", w:["", "It is for tuberculosis", "It is for allergy", "It is for anaphylaxis"]},
    {q:"Why are C3 and C4 low in type III?", lvl:2, opts:["They are not made in the liver", "They are consumed", "They leak into urine only", "They turn into IgG"], a:1, r:"Complexes activate complement. (Sec. VI)", w:["They are made", "", "This is not the main reason", "They do not"]},
    {q:"Which is a type III disease?", lvl:1, opts:["Asthma", "Serum sickness", "Type 1 diabetes", "Hemolytic disease of the newborn"], a:1, r:"Complexes deposit in tissue. (Sec. VI)", w:["It is type I", "", "It is type IV", "It is type II"]},
    {q:"Which skin test is type IV?", lvl:1, opts:["Skin prick", "Schick test", "Tuberculin", "Allergen scratch"], a:2, r:"It is read after 48–72 hours. (Sec. VII)", w:["It is type I", "It tests for toxin immunity", "", "It is type I"]},
    {q:"Which cell starts type IV inflammation?", lvl:2, opts:["Sensitized Th1 cell", "Plasma cell", "Basophil", "Platelet"], a:0, r:"It releases cytokines for macrophages. (Sec. VII)", w:["", "It makes antibody", "It acts in type I", "It helps clotting"]},
    {q:"Which disease has antibody that stimulates a receptor?", lvl:1, opts:["Myasthenia gravis", "Goodpasture syndrome", "Serum sickness", "Graves disease"], a:3, r:"The TSH receptor is turned on. (Sec. VIII)", w:["The antibody blocks", "The antibody destroys", "It has complexes", ""]},
    {q:"Type V is a variant of which type?", lvl:2, opts:["Type I", "Type III", "Type IV", "Type II"], a:3, r:"Antibody binds a cell surface antigen. (Sec. VIII)", w:["It uses IgE", "It uses soluble complexes", "It uses T cells", ""]},
    {q:"Which type causes the malar rash of lupus?", lvl:1, opts:["Type I", "Type III", "Type II", "Type IV"], a:1, r:"Immune complexes deposit. (Sec. IX)", w:["It causes urticaria", "", "It causes hemolytic disease", "It causes contact dermatitis"]},
    {q:"Which cells attack in GVHD?", lvl:1, opts:["Donor T cells", "Recipient T cells", "Donor red cells", "Recipient platelets"], a:0, r:"The target is the recipient. (Sec. X)", w:["", "This is rejection", "They do not attack", "They help clotting"]},
    {q:"When is GVHD called acute?", lvl:1, opts:["After 100 days", "Within 10 minutes", "Within 100 days", "After 10 years"], a:2, r:"Skin, gut and liver are involved. (Sec. X)", w:["This is chronic", "This is type I", "", "This is chronic"]},
    {q:"How is GVHD diagnosed?", lvl:2, opts:["Coombs test", "Skin prick test", "Biopsy", "Blood typing"], a:2, r:"Tissue shows the damage. (Sec. X)", w:["It is for type II", "It is for type I", "", "It is for transfusion"]},
    {q:"Which autoimmune disease is systemic?", lvl:1, opts:["Rheumatoid arthritis", "Hashimoto thyroiditis", "Graves disease", "Type 1 diabetes"], a:0, r:"Lupus and systemic sclerosis are others. (Sec. XI)", w:["", "It is organ-specific", "It is organ-specific", "It is organ-specific"]},
    {q:"What is epitope spreading?", lvl:2, opts:["Movement of bacteria in blood", "Transfer of plasmids", "Spread of a rash", "Response to new self epitopes"], a:3, r:"Tissue damage exposes them. (Sec. XI)", w:["This is bacteremia", "This is conjugation", "This is a sign", ""]},
    {q:"Which immunodeficiency is more common?", lvl:1, opts:["Primary", "Secondary", "Both equal", "Neither occurs"], a:1, r:"HIV and malnutrition are causes. (Sec. XII)", w:["It is less common", "", "They are not", "Both occur"]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A nurse puts on latex gloves and has hives and wheeze in 5 minutes. She had used them many times. Which test proves mast cell degranulation?", lvl:3, opts:["Serum tryptase", "ANA", "Direct Coombs", "Tuberculin test"], a:0, r:"This is type I hypersensitivity. (Sec. IV)", w:["", "It is for lupus", "It is for type II", "It is for type IV"]},
    {q:"A man coughs blood and has kidney failure. Antibody lies in a line on the basement membrane. Which type is this?", lvl:3, opts:["Type I", "Type III", "Type IV", "Type II"], a:3, r:"This is Goodpasture syndrome. (Sec. V)", w:["There is no IgE", "Deposits would be lumpy", "There is antibody", ""]},
    {q:"An Rh-negative mother has a second Rh-positive baby with severe anemia. Which test on the baby's red cells is positive?", lvl:4, opts:["Indirect Coombs", "Direct Coombs", "ANA", "IGRA"], a:1, r:"Antibody is already on the red cells. (Sec. V)", w:["It tests serum", "", "It tests for lupus", "It tests for tuberculosis"]},
    {q:"A patient has fever, rash and joint pain 9 days after antivenom from a horse. What is the mechanism?", lvl:3, opts:["IgE on mast cells", "T cells against skin", "Immune complex deposition", "Blocking of a receptor"], a:2, r:"This is serum sickness. (Sec. VI)", w:["It would act in minutes", "Many organs are involved", "", "There is no such sign"]},
    {q:"A woman has malar rash, joint pain, protein in the urine and low C3. ANA is positive. Which next test supports lupus?", lvl:4, opts:["Skin prick test", "Tryptase", "Anti-dsDNA", "Patch test"], a:2, r:"It is listed among type III tests. (Sec. VI)", w:["It is for allergy", "It is for anaphylaxis", "", "It is for contact dermatitis"]},
    {q:"A woman has an itchy rash under a new necklace after 2 days. Which test finds the cause?", lvl:3, opts:["Skin prick test", "Coombs test", "C3 level", "Patch test"], a:3, r:"Contact dermatitis is type IV. (Sec. VII)", w:["It is for type I", "It is for type II", "It is for type III", ""]},
    {q:"A woman has drooping eyelids that worsen by evening. Antibody sits on the acetylcholine receptor. What does the antibody do?", lvl:4, opts:["Stimulates the receptor", "Blocks the receptor", "Forms free complexes", "Releases histamine"], a:1, r:"This is myasthenia gravis. (Sec. VIII)", w:["This is Graves disease", "", "This is type III", "This is type I"]},
    {q:"On day 40 after marrow transplant a patient has rash, watery stool and jaundice. What is first in the treatment list?", lvl:3, opts:["Corticosteroids", "Antihistamine", "Penicillin", "Insulin"], a:0, r:"This is acute GVHD. (Sec. X)", w:["", "This is not allergy", "This is not a bacterial infection", "This is not diabetes"]},
    {q:"A child with severe combined immunodeficiency gets blood that was not irradiated. Two weeks later there is rash and liver failure. What happened?", lvl:4, opts:["The child rejected the blood", "An IgE reaction", "Immune complexes formed", "Donor T cells attacked"], a:3, r:"This is GVHD after transfusion. (Sec. X)", w:["The child cannot reject", "It would occur in minutes", "The child makes no antibody", ""]},
    {q:"A man on chemotherapy has Candida in the mouth and shingles. Which defense is most impaired?", lvl:3, opts:["T cells", "Antibody alone", "Skin barrier alone", "Complement C9"], a:0, r:"This is a secondary immunodeficiency. (Sec. XII)", w:["", "Encapsulated bacteria would be typical", "This does not explain shingles", "This gives few problems"]},
    {q:"A drug blocks co-stimulation in a patient with a kidney graft. What happens to T cells that see the graft?", lvl:4, opts:["They release IgE", "They turn into B cells", "They become anergic", "They attack faster"], a:2, r:"Recognition without the second signal inactivates them. (Sec. II)", w:["T cells make no antibody", "They cannot", "", "They need co-stimulation"]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Why is peripheral tolerance needed?", lvl:2, opts:["The thymus makes antibody", "Some self-reactive cells escape", "Memory cells need killing", "Mast cells must be trained"], a:1, r:"Pattern: why item. Central tolerance is not perfect. (Sec. II)", w:["It does not", "", "They are kept", "They are innate cells"]},
    {q:"Why does the first bee sting rarely cause anaphylaxis?", lvl:2, opts:["The first sting has no venom", "IgE must first be made", "Mast cells form later", "Histamine is absent in children"], a:1, r:"Pattern: why item. Sensitization comes first. (Sec. IV)", w:["It has venom", "", "They are present", "It is present"]},
    {q:"Which pair is correct?", lvl:3, opts:["Type I, Arthus reaction", "Type III, contact dermatitis", "Type IV, urticaria", "Type II, Goodpasture syndrome"], a:3, r:"Pattern: series. Learn examples for all four types. (Sec. III)", w:["It is type III", "It is type IV", "It is type I", ""]},
    {q:"All are type III EXCEPT", lvl:3, opts:["Myasthenia gravis", "Serum sickness", "Lupus", "Arthus reaction"], a:0, r:"Pattern: negative stem. It is type II, or type V as a variant. (Sec. VI)", w:["", "Type III", "Type III", "Type III"]},
    {q:"Which test does NOT belong to type IV?", lvl:3, opts:["IGRA", "Patch test", "Direct Coombs", "Histopathology"], a:2, r:"Pattern: negative stem. Coombs is type II. (Sec. VII)", w:["Type IV", "Type IV", "", "Listed under type IV"]},
    {q:"Why is there no use for antihistamine in a tuberculin reaction?", lvl:2, opts:["The reaction is too mild", "Histamine is not the mediator", "IgE would rise", "It would kill the bacteria"], a:1, r:"Pattern: why item. T cells and macrophages cause it. (Sec. VII)", w:["Severity is not the reason", "", "IgE is not involved", "It has no such effect"]},
    {q:"Which is NOT needed for GVHD?", lvl:3, opts:["HLA match", "Donor T cells", "Weak recipient immunity", "Transplanted immune cells"], a:0, r:"Pattern: negative stem. HLA mismatch is needed. (Sec. X)", w:["", "Needed", "Needed", "Needed"]},
    {q:"How does GVHD differ from graft rejection?", lvl:3, opts:["The host attacks the graft", "Only antibodies are involved", "The graft attacks the host", "It happens before transplant"], a:2, r:"Pattern: reversed direction. (Sec. X)", w:["This is rejection", "T cells are the main cells", "", "It happens after"]},
    {q:"Why can an infection start an autoimmune disease?", lvl:2, opts:["Microbe becomes a host cell", "Fever destroys the thymus", "Antibiotics act as antigens only", "Microbe resembles self"], a:3, r:"Pattern: why item. This is molecular mimicry. (Sec. XI)", w:["It does not", "It does not", "This is not the main reason", ""]},
    {q:"Which infection points to an ANTIBODY defect?", lvl:3, opts:["Oral and esophageal candidiasis", "Severe varicella with pneumonia", "Tuberculosis", "Recurrent pneumococcal pneumonia"], a:3, r:"Pattern: one discriminator. Encapsulated bacteria need antibody. (Sec. XII)", w:["T-cell defect", "T-cell defect", "T-cell defect", ""]},
    {q:"All cause secondary immunodeficiency EXCEPT", lvl:3, opts:["Inborn gene defect", "Aging", "Malnutrition", "HIV infection"], a:0, r:"Pattern: classification. Gene defects are primary. (Sec. XII)", w:["", "Secondary", "Secondary", "Secondary"]}
  ]}
  ],
  match: [
    {id:"m13-mt1", title:"Disease to type", left:"Disease", right:"Type", pairs:[["Anaphylaxis", "Type I", "IgE"], ["Hemolytic disease of the newborn", "Type II", "IgG on red cells"], ["Post-streptococcal glomerulonephritis", "Type III", "Immune complexes"], ["Contact dermatitis", "Type IV", "T cells"]]},
    {id:"m13-mt2", title:"Test to use", left:"Test", right:"Use", pairs:[["Serum tryptase", "Anaphylaxis", "Mast cells"], ["Direct Coombs", "Hemolytic anemia", "Antibody on red cells"], ["ANA", "Lupus", "First test"], ["IGRA", "Tuberculosis", "T-cell response"], ["Patch test", "Contact dermatitis", "Delayed reaction"]]},
    {id:"m13-mt3", title:"Term to meaning", left:"Term", right:"Meaning", pairs:[["Anergy", "Alive but inactive lymphocyte", "No co-stimulation"], ["Molecular mimicry", "Microbe looks like self", "Cross-reaction"], ["Epitope spreading", "Response widens to new self parts", "After damage"], ["Central tolerance", "Self-reactive cells removed early", "Thymus, marrow"], ["GVHD", "Donor T cells attack the host", "After transplant"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MIC20|m13", value:{title:"M13 · Hypersensitivity, Tolerance, GVHD, Autoimmunity and Immunodeficiency", tables:[
  {title:"Hypersensitivity types", head:["Type", "Mediator", "Time"], rows:[["**I**", "IgE", "Minutes"], ["**II**", "IgG, IgM", "Hours"], ["**III**", "IgG complexes", "Hours to days"], ["**IV**", "T cells", "48–72 hours"]]},
  {title:"Tests by type", head:["Type", "Test"], rows:[["**I**", "Tryptase, skin prick"], ["**II**", "Coombs"], ["**III**", "ANA, C3, C4"], ["**IV**", "Tuberculin, IGRA, patch"]]},
  {title:"Tolerance", head:["Kind", "Site", "Mechanism"], rows:[["**Central**", "Thymus, bone marrow", "Destroys self-reactive cells"], ["**Peripheral**", "Lymph nodes, spleen, tissues", "Anergy, deletion, suppression"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
