// PED20 M11 · Evaluation of Immunodeficiency
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m11", short: "M11 · Evaluation of Immunodeficiency", meta: "Module 11 · Dr. Carla Maja Lizl A. Montaña · September 29, 2026", look: "vivid", sections: [
  {id: "m11-s1", title: "I. Primary Immunodeficiency and Its Warning Signs", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Carla Maja Lizl A. Montaña, with notes from Batch 2028 and the Nelson Textbook of Pediatrics, 22nd edition, 2024. Tables pasted as pictures were typed out. The trans labels the summary of B and T cell defects as Table No. 10, although it comes before Table No. 6."},
    {t: "table", title: "Primary vs secondary immunodeficiency", head: ["Feature", "Primary", "Secondary"], rows: [
      ["Cause (key)", "**Inherited gene defect** in the number or function of immune cells", "**External factors** that compromise immune function"],
      ["Frequency", "Less common", "**More common**"],
      ["Examples", "B-cell defect: poor antibody production. T-cell defect: no protection against intracellular pathogens", "Infection, chronic disease, malignancy, poor nutrition"]
    ]},
    {t: "prose", text: "Primary care physicians need a **high index of suspicion**, so that treatment starts before irreversible damage develops."},
    {t: "prose", text: "The initial evaluation of immunologic function is **clinical assessment, not laboratory testing**: a thorough history, physical examination and family history."},
    {t: "head", text: "The 10 warning signs (Jeffrey Modell Foundation)", lvl: 1},
    {t: "prose", text: "Mnemonic: Jeffrey the Modell has FAATT 4 ears and 2 PADS. {MK}"},
    {t: "checks", title: "FAATT 4 ears and 2 PADS", items: [
      {ic: "F", t: "Family history", sub: "Of primary immunodeficiency"},
      {ic: "A", t: "Antibiotics by IV", sub: "Needed to clear infections"},
      {ic: "A", t: "Abscess", sub: "Recurrent, deep skin or organ"},
      {ic: "T", t: "Thrive", sub: "Failure of an infant to gain weight or grow normally"},
      {ic: "T", t: "Thrush", sub: "Persistent in the mouth, or fungal infection on skin"},
      {ic: "4", t: "Ears", sub: "4 or more new ear infections in 1 year"},
      {ic: "2 P", t: "Pneumonias", sub: "2 or more within 1 year"},
      {ic: "2 A", t: "Antibiotics", sub: "2 or more months with little effect"},
      {ic: "2 D", t: "Deep-seated infections", sub: "2 or more, including septicemia"},
      {ic: "2 S", t: "Sinus infections", sub: "2 or more serious ones within 1 year"}
    ], tone: "accent"},
    {t: "prose", text: "**Two or more signs** should prompt a talk with a physician about possible primary immunodeficiency, which affects about 1 in 500 persons according to the poster."},
    {t: "figure", slot: "m11-f1", label: "Figure No. 1", caption: "10 warning signs in children.", describes: "Poster of the Jeffrey Modell Foundation, one cartoon per sign."},
    {t: "table", title: "Warning signs in adults: what differs", head: ["Children", "Adults"], rows: [
      ["4 or more ear infections in a year", "2 or more"],
      ["2 or more pneumonias in a year", "One pneumonia per year for more than 1 year"],
      ["2 or more serious sinus infections", "2 or more new ones, without allergy"],
      ["Failure to gain weight", "Chronic diarrhea with weight loss"],
      ["2 or more deep-seated infections", "Recurrent viral infections (colds, herpes, warts, condyloma)"],
      ["2 or more months on antibiotics", "Infection with normally harmless tuberculosis-like bacteria"]
    ], noFolders: true, widths: [50, 50], pad: "snug", fromFig: "Figure No. 1, adult poster"},
    {t: "head", text: "Ordinary infections or immunodeficiency?", lvl: 1},
    {t: "prose", text: "Preschool-aged children can normally have 6 to 10 respiratory viral infections per year. Suspect primary immunodeficiency if the infection: {MK}"},
    {t: "list", items: ["Goes beyond the expected **severity, frequency, duration or location** (multiple sites).", "Comes with a strong **family history**.", "Occurs in a child with **poor nutrition**."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are 8 colds in a year not alarming in a preschool child? 2. Why is family history so useful?", answer: "1. Each cold is a new virus met for the first time, it is mild, and the child recovers and grows well between episodes. 2. Primary defects are inherited, and many are X-linked. Ask about male relatives who died in infancy."}
  ]},
  {id: "m11-s2", title: "II. Innate and Adaptive Immunity", blocks: [
    {t: "table", title: "Innate vs adaptive immunity", head: ["Feature", "Innate", "Adaptive"], rows: [
      ["Nickname (key)", "**Front line soldiers**", "**Elite military defense**"],
      ["Speed", "Fast", "Slower the first time"],
      ["Specificity", "Non-specific", "**Specific, with memory**"],
      ["Members", "Granulocytes (BEN: basophils, eosinophils, neutrophils), dendritic cells, macrophages, natural killer (NK) cells", "**Humoral** (B cells, antibodies) and **cellular** (T cells)"]
    ]},
    {t: "figure", slot: "m11-f2", label: "Figure No. 2", caption: "Adaptive vs innate immunity.", describes: "NK cells, gamma-delta T cells and natural killer T cells sit in the overlap of the two."},
    {t: "prose", text: "**Antibodies** are the ammunition of the immune system. They coat bacteria and make them more enticing for phagocytes. **Cytotoxic T cells (CD8+)** destroy infected or abnormal host cells, mainly those with intracellular pathogens such as viruses or parasites."},
    {t: "table", title: "Humoral vs cellular immunity", head: ["Step", "Humoral (B cells)", "Cellular (T cells)"], rows: [
      ["Meeting the antigen", "B cells take up the antigen by receptor-mediated endocytosis", "**Antigen-presenting cells (APCs)** display antigen-derived peptides"],
      ["Presentation", "On **MHC II**", "For T-cell recognition"],
      ["Helper", "**CD4+ T cells** recognize the antigen and MHC II complex and activate the B cell", "CD4+ T cells coordinate B cells and other immune cells"],
      ["Effector", "**Plasma cells** make antibodies, which **opsonize** pathogens for macrophages and other phagocytes", "**CD8+ cells** attack infected or abnormal cells and induce **apoptosis** (programmed cell death)"],
      ["Memory", "Memory B cells give a faster, stronger second response", "See the explanation below"]
    ], noFolders: true, widths: [18, 42, 40], pad: "snug", minW: 540},
    {t: "note", label: "AI explains", text: "T cells also leave memory cells. This is the basis of long protection after BCG or live viral vaccines."},
    {t: "prose", text: "The two arms **are not independent**: B cells need T helper cells before they can release antibodies. The lecture focuses on defects of adaptive immunity."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What is opsonization? 2. Why does one defect cause infections by only some organisms?", answer: "1. Coating a microbe with antibody or complement, so that phagocytes can grip and engulf it. 2. Each arm handles its own class of microbe. Extracellular bacteria need antibody. Viruses and fungi inside cells need T cells."}
  ]},
  {id: "m11-s3", title: "III. Clinical Clues to the Defect", blocks: [
    {t: "prose", text: "The **type of infection reflects the component** of the immune system that is involved. Viral, bacterial and mycobacterial infections each need a distinct arm, so **identifying the microbe** helps define the defect. {MK}"},
    {t: "table", title: "Clinical aids to the diagnosis of immunodeficiency", head: ["Suggestive features"], rows: [
      ["## Suggestive of B-cell defect (humoral immunodeficiency)"],
      ["Recurrent bacterial infections of the upper and lower respiratory tracts"],
      ["Recurrent skin infections, meningitis, osteomyelitis from encapsulated bacteria (Streptococcus pneumoniae, Haemophilus influenzae, Staphylococcus aureus, Neisseria meningitidis)"],
      ["Severe Giardia lamblia infections"],
      ["Paralysis after live attenuated poliovirus vaccine"],
      ["Reduced levels of immunoglobulins"],
      ["## Suggestive of T-cell defect (combined immunodeficiency)"],
      ["Systemic illness after any live virus vaccine or BCG"],
      ["Unusual life-threatening complication of benign viruses (giant cell pneumonia with measles, varicella pneumonia)"],
      ["Chronic oral candidiasis after 6 months of age, chronic mucocutaneous candidiasis"],
      ["Graft versus host disease after blood transfusion"],
      ["Reduced lymphocyte counts for age, low immunoglobulins"],
      ["Absent lymph nodes and tonsils, small thymus"],
      ["Chronic diarrhea, failure to thrive"],
      ["Recurrent infections with opportunistic organisms"],
      ["Generalized, recurrent, recalcitrant warts"],
      ["## Suggestive of macrophage dysfunction"],
      ["Disseminated atypical mycobacterial infection, recurrent Salmonella infection"],
      ["Fatal infection after BCG vaccination"],
      ["## Suggestive of asplenia"],
      ["Heterotaxia, complex congenital heart disease, Howell-Jolly bodies on blood smear, sickle cell anemia"]
    ], noFolders: true, widths: [100], pad: "snug", paper: "slate", bookLabel: "Table 164.6", bookTitle: "Clinical Aids to the Diagnosis of Immunodeficiency", fromFig: "Table No. 2"},
    {t: "table", title: "Congenital syndromes with immunodeficiency", head: ["Syndrome", "Clues"], rows: [
      ["Ataxia-telangiectasia", "Ataxia, telangiectasia"],
      ["Autoimmune polyglandular", "Hypofunction of one or more endocrine organs, chronic mucocutaneous candidiasis"],
      ["Cartilage-hair hypoplasia", "Short-limbed dwarfism, sparse hair, neutropenia"],
      ["**Wiskott-Aldrich**", "**Thrombocytopenia, male, eczema**"],
      ["Chédiak-Higashi", "Oculocutaneous albinism, nystagmus, recurrent bacterial infections, peripheral neuropathies"],
      ["**DiGeorge (22q deletion)**", "**Unusual facies, heart defect, hypocalcemia**"],
      ["CHARGE", "Coloboma, heart defects, atresia choanae, retarded growth, genital hypoplasia, ear anomalies or deafness"],
      ["Short-limb skeletal dysplasia with combined deficiency", "Metaphyseal dysplasia, adenosine deaminase (ADA) deficiency, or Omenn syndrome"],
      ["X-linked agammaglobulinemia with growth hormone deficiency", "Hypogammaglobulinemia, growth hormone deficiency"],
      ["Kabuki", "Long palpebral fissures, prominent eyelashes, congenital heart disease"],
      ["Timothy", "Prolonged QT, congenital heart disease, developmental delay"],
      ["PTEN tumor hamartoma", "Multiple hamartomas, cancer"]
    ], noFolders: true, widths: [38, 62], pad: "snug", paper: "slate", bookLabel: "Table 164.6 (continued)", bookTitle: "Congenital Syndromes with Immunodeficiency", fromFig: "Table No. 2"},
    {t: "note", label: "Source note", text: "This table is from Nelson (Table 164.6, adapted from Nelson Pediatric Symptom-Based Diagnosis, 2nd edition, 2023). It was split in two here."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are Howell-Jolly bodies a sign of asplenia? 2. Why can blood transfusion harm a child with a T-cell defect?", answer: "1. They are nuclear remnants that the spleen normally removes from red cells. 2. Donor lymphocytes in the bag are not rejected and attack the child. Use irradiated blood."}
  ]},
  {id: "m11-s4", title: "IV. B-Cell and T-Cell Defects", blocks: [
    {t: "head", text: "B-cell defect (humoral immunodeficiency)", lvl: 1},
    {t: "prose", text: "Caused by **defects in antibody production**."},
    {t: "list", items: ["**Recurrent sinopulmonary infections**: sinusitis, otitis media, pneumonia. They usually reflect an antibody production defect. {MK}", "Recurrent **skin infections** by pyogenic (pus-forming) bacteria. {OT}", "Common pathogens are **encapsulated bacteria**, such as ~~Streptococcus pneumoniae~~. Invasive and recurrent pneumococcal infection presents as sepsis, septic arthritis or meningitis."]},
    {t: "prose", text: "**Pneumococcus**: its **polysaccharide capsule** lets it evade the immune system. Antibodies bind to it (opsonization), which facilitates phagocytosis and killing."},
    {t: "prose", text: "~~Giardia lamblia~~ is a protozoan that signals an antibody defect, because **IgA is the key immune response** against it. {MK}"},
    {t: "head", text: "T-cell defect (combined immunodeficiency)", lvl: 1},
    {t: "list", items: ["**Opportunistic intracellular pathogens**: viral and fungal infections, especially ~~Candida~~.", "Chronic diarrhea and **failure to thrive**.", "Low immunoglobulins may also signal a T-cell defect.", "Severe or mixed infections (viral, bacterial, fungal, protozoal)."]},
    {t: "prose", text: "Onset before 6 months of age indicates a T-cell defect, since maternal antibodies protect infants for the first 6 to 9 months. T-cell defects appear very early, and are the most severe in symptoms and prognosis. {MK}"},
    {t: "flow", title: "Why a T-cell defect becomes a combined defect", nodes: [
      {t: "T helper cells missing", sub: "Present at birth, severe"},
      {t: "No signal to B cells", sub: "B cells may be present"},
      {t: "No antibodies", sub: "Low immunoglobulins"},
      {t: "Both arms fail", sub: "Cellular and humoral"}
    ]},
    {t: "figure", slot: "m11-f3", label: "Figure No. 3", caption: "B cells vs T cells.", describes: "B cells attack invaders outside the cells. T cells attack infected cells."},
    {t: "table", title: "B-cell vs T-cell defect", head: ["Feature", "B-cell defect", "T-cell defect"], rows: [
      ["Onset (key)", "**After 6 months**, once maternal IgG wanes", "**Before 6 months**"],
      ["Organisms", "Encapsulated bacteria, Giardia", "Viruses, fungi, Pneumocystis, mixed"],
      ["Site", "Sinuses, ears, lungs", "Gut, mouth, disseminated"],
      ["Growth", "Often normal at first", "**Failure to thrive**"],
      ["Live vaccines", "Avoid oral polio", "Avoid BCG, rotavirus and all live vaccines"],
      ["Severity", "Milder", "**Most severe**"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do antibody defects stay silent in the first months? 2. Can a low IgG mean a T-cell problem?", answer: "1. Maternal IgG crosses the placenta and protects the infant for 6 to 9 months. 2. Yes. Without helper T cells, normal B cells do not make enough antibody."}
  ]},
  {id: "m11-s5", title: "V. Screening for B-Cell Defects: Antibody Levels", blocks: [
    {t: "prose", text: "**Immunoglobulin levels** (IgG, IgA, IgM, IgE) are obtained when a B-cell immunodeficiency is suspected. An antibody defect is the most common type of primary immunodeficiency in children."},
    {t: "table", title: "Terms for low antibody", head: ["Term", "Meaning"], rows: [
      ["**Hypogammaglobulinemia**", "Level **2 SD below** normal for age"],
      ["**Agammaglobulinemia**", "Total immunoglobulin **below 100 mg/dL**"],
      ["**Selective absence of IgA**", "**The most common defect**: 1 in 333 to 1 in 18,000 among different races and ethnicities"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "figure", slot: "m11-f4", label: "Figure No. 4", caption: "Structure of antibodies.", describes: "IgG, IgD and IgE are monomers. Secretory IgA is a dimer. IgM is a pentamer. IgA and IgM have a joining chain."},
    {t: "note", label: "AI explains", text: "IgG is the only class that crosses the placenta. IgM is the first made in infection. IgA protects mucosa. IgE acts in allergy and parasites. Always compare results with **normal values for age**, since infants have a physiologic low at about 3 to 6 months."},
    {t: "prose", text: "Compare every level with the **normal values for age**."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does selective IgA deficiency often go unnoticed? 2. Why not measure IgG in the first months to exclude an antibody defect?", answer: "1. IgM can partly take over at the mucosa, so most patients are well. Others have sinopulmonary and gut infections. 2. Most of it is from the mother."}
  ]},
  {id: "m11-s6", title: "VI. Screening for B-Cell Defects: Antibody Function", blocks: [
    {t: "head", text: "Isohemagglutinins", lvl: 1},
    {t: "prose", text: "**Isohemagglutinins** are antibodies of the **IgM** isotype made in response to **polysaccharides of the gut flora**. They cross-react with non-self A and B antigens on red cells."},
    {t: "table", title: "Blood type and isohemagglutinins", head: ["Blood type", "Antigen on red cell", "Isohemagglutinin"], rows: [
      ["A", "A", "Anti-B"],
      ["B", "B", "Anti-A"],
      ["**AB**", "A and B", "**None**"],
      ["O", "None", "Anti-A and anti-B"]
    ], noFolders: true, widths: [26, 36, 38], pad: "snug", fromFig: "Figure No. 5"},
    {t: "list", items: ["They generally appear by **6 months**, but may be absent in the first 2 years.", "They are **low in agammaglobulinemia**.", "They are falsely low below 6 months of age and in blood type AB."]},
    {t: "head", text: "Vaccine response", lvl: 1},
    {t: "prose", text: "Two goals: see if **naive B cells** respond to a new antigen, and if **memory B cells** respond to an antigen seen in the past. Use vaccines commonly given to infants."},
    {t: "table", title: "Protein vs polysaccharide antigen", head: ["Feature", "Protein antigen", "Polysaccharide antigen"], rows: [
      ["Vaccine (key)", "**DPT**: diphtheria, pertussis, tetanus", "**23-valent unconjugated pneumococcal**"],
      ["Measure", "Before and **2 to 8 weeks** after", "Before and **4 to 8 weeks** after"],
      ["Age", "Infants, after the primary series", "**2 years and above**"]
    ]},
    {t: "prose", text: "Specific antibodies are tested against diphtheria, tetanus, ~~Haemophilus influenzae~~ polyribose phosphate and pneumococcal antigens. In hypogammaglobulinemia **there is no rise**, and this is alarming. Many children were also immunized with the conjugated Hib vaccine and the pneumococcal conjugate vaccine (PCV)."},
    {t: "note", label: "AI suggests", text: "The trans calls the test vaccine a 23-valent unconjugated PCV. The 23-valent product is the polysaccharide vaccine (PPSV23). PCV is the conjugate, which acts like a protein antigen."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is type AB always without isohemagglutinins? 2. Why wait until 2 years for the polysaccharide test? 3. Why measure function if levels are normal?", answer: "1. Both A and B are self antigens, so antibodies against them would destroy the person's own cells. 2. Younger children respond poorly to pure polysaccharide, since T cells do not help. A poor result would mean nothing. 3. Some children have normal total IgG but cannot make specific antibody."}
  ]},
  {id: "m11-s7", title: "VII. Advanced B-Cell Tests", blocks: [
    {t: "prose", text: "Advanced tests need expertise, are costly and may not be widely available. Refer to an allergologist and immunologist early. Patients found to be agammaglobulinemic should have their **blood B cells counted**."},
    {t: "prose", text: "**Flow cytometry** uses monoclonal antibodies to identify and count hematopoietic cells by their surface signature, the **cluster of differentiation (CD)**. CD19 and CD20 mark B cells. {MK}"},
    {t: "prose", text: "Mnemonic: **SB19 Gento and Dungka**: Screening for B-cell defect is 19 and 20. {MK}"},
    {t: "table", title: "Tests for B-cell deficiency", head: ["Level", "Tests"], rows: [
      ["**Screening**", "IgG, IgM, IgA and IgE levels. Isohemagglutinin titers. Antibody response to vaccine antigens (tetanus, diphtheria, pneumococci, Haemophilus influenzae)"],
      ["**Advanced**", "**B-cell enumeration (CD19 or CD20)** by flow cytometry. Antibody responses to boosters or to new vaccines"],
      ["**Research or special**", "Advanced B-cell phenotyping. Biopsies (lymph nodes: follicular and atypical hyperplasia, granulomatous inflammation). Antibody responses to special antigens (bacteriophage phiX174). Mutation analysis"]
    ], noFolders: true, widths: [26, 74], pad: "snug"},
    {t: "prose", text: "In short, measure the **antibodies** (number and function), then count **B cells** by flow cytometry. {MK}"},
    {t: "note", label: "Source note", text: "The trans prints cluster designation for CD, and qX174 for the bacteriophage phiX174."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What does a count of zero CD19 cells with very low IgG suggest? 2. Low IgG but normal CD19: what next?", answer: "1. X-linked agammaglobulinemia, in which B cells do not mature. 2. B cells are present but do not make antibody. Think of common variable immunodeficiency, or missing T-cell help."}
  ]},
  {id: "m11-s8", title: "VIII. Initial Testing for T-Cell Defects", blocks: [
    {t: "prose", text: "Defects of T cells underlie the **most severe immunodeficiencies**, since the functions of other cells depend on them. {OT}"},
    {t: "prose", text: "A complete blood count (CBC) with differential and smear is simple and gives valuable information: hemoglobin, hematocrit, platelets, white cells. **Neutropenia is a red flag.** Look at the absolute **lymphocyte** count."},
    {t: "table", title: "Lymphopenia: red flag values", head: ["Age", "Lymphocytes"], rows: [
      ["**Infants**", "**Below 2,500 cells/uL**"],
      ["Adults", "Below 1,500 cells/uL"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "prose", text: "Most circulating lymphocytes are **T cells**, so lymphopenia is seen in most T-cell defects and may be the first sign of cellular immunodeficiency in children. {MK}"},
    {t: "prose", text: "A single low value must be read with **caution**. **Transient lymphopenia** is frequent in common infections, and malignancy can also cause it. Lymphopenia that does not correct quickly should not be ignored. {MK}"},
    {t: "note", label: "Source note", text: "The trans prints absolute leukocyte count where the lymphocyte count is meant."},
    {t: "head", text: "Chest radiograph", lvl: 1},
    {t: "prose", text: "T cells mature in the **thymus**, so look for its shadow. The **thymic sail sign** looks like the sail of a boat."},
    {t: "figure", slot: "m11-f6", label: "Figure No. 6", caption: "Chest radiographs of infants.", describes: "A, normal thymic shadow (arrows). B, no thymic shadow, with a narrow upper mediastinum."},
    {t: "prose", text: "Absence of the thymic shadow should prompt emergency evaluation for severe immunodeficiency. Severe or chronic infection can also shrink the thymus (involution), which returns afterward. An **ultrasound** can double check later. {OT}"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is the infant cutoff higher than that of adults? 2. Why does stress shrink the thymus?", answer: "1. Infants normally have far more lymphocytes. A count of 2,000 looks normal on an adult range but is low for an infant. 2. Cortisol kills immature thymocytes."}
  ]},
  {id: "m11-s9", title: "IX. T-Cell Tests", blocks: [
    {t: "table", title: "Tests for T-cell deficiency", head: ["Level", "Tests"], rows: [
      ["**Screening**", "Lymphocyte count. Chest X-ray for thymic size. TRECs"],
      ["**Advanced**", "T-cell subset enumeration (**CD3, CD4, CD8**). Proliferative responses to mitogens and antigens. 22q11.2 deletion analysis"],
      ["**Research or special**", "Advanced flow cytometry. Enzyme assays: adenosine deaminase (ADA), purine nucleoside phosphorylase (PNP). Mutation analysis. T-cell activation studies"]
    ], noFolders: true, widths: [26, 74], pad: "snug", fromFig: "Table No. 4"},
    {t: "prose", text: "Flow cytometry of T cells: CD3, CD4 and CD8. Do it in all patients with suspected cellular immunodeficiency who have any significant infection and lymphocytes below 1,500 (infants, 2,500). {MK}"},
    {t: "figure", slot: "m11-f7", label: "Figure No. 7", caption: "Flow cytometry of T-cell subsets.", describes: "CD3+ cells are gated from whole blood, then divided into CD4+ and CD8+ cells."},
    {t: "head", text: "T-cell receptor excision circles (TRECs)", lvl: 1},
    {t: "prose", text: "**TRECs** are **non-replicating episomal DNA fragments** in the T-cell nucleus. They are found only in T cells that are still in the thymus or have **left it recently**."},
    {t: "flow", title: "From gene rearrangement to TREC", nodes: [
      {t: "Receptor gene rearranges", sub: "In the thymus"},
      {t: "Excised loop closes", sub: "TREC"},
      {t: "T cell leaves the thymus", sub: "Carries the TREC"},
      {t: "T cell divides", sub: "TREC is not copied, so it is diluted"}
    ]},
    {t: "figure", slot: "m11-f8", label: "Figure No. 8", caption: "Formation of a TREC.", describes: "The delta locus (TRD) is cut out of the alpha locus (TRA) and closes into a circle."},
    {t: "list", items: ["Counted by **polymerase chain reaction (PCR)**, they measure **thymic output**.", "Infants with severe combined immunodeficiency (SCID) have very low or undetectable TRECs.", "Newborn screening for SCID uses TRECs in the US, **not in the Philippines**.", "Normal newborn: about **1 TREC per 10 T cells**. Older child: 1 per 100 or 1 per 1,000."]},
    {t: "head", text: "Mitogens", lvl: 1},
    {t: "prose", text: "Some severe defects have T cells that look normal. A **mitogen** is a peptide or small protein that makes T cells divide: **phytohemagglutinin, concanavalin A, pokeweed mitogen**. Proliferation is measured after **3 to 5 days**. {OT}"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do TRECs reflect the thymus and not the T-cell count? 2. What does a normal CD3 count with a poor mitogen response mean?", answer: "1. They are made only once, at rearrangement. Maternal or expanded T cells may raise the count but carry few TRECs. 2. The T cells are present but do not work."}
  ]},
  {id: "m11-s10", title: "X. DiGeorge Syndrome and Summary of Defects", blocks: [
    {t: "prose", text: "**DiGeorge syndrome (DGS)** is a deletion of chromosome **22q11.2**, with signs from defective development of the **pharyngeal system**. It is one of the most common syndromes with severe T-cell deficiency. {OT}"},
    {t: "checks", title: "CATCH 22", items: [
      {ic: "C", t: "Cardiac abnormalities", sub: "Conotruncal: interrupted aortic arch, truncus arteriosus, tetralogy of Fallot, aberrant right subclavian artery"},
      {ic: "A", t: "Abnormal facies", sub: "Wide-spaced eyes, low-set ears, small chin, short neck, prominent nasal bridge, small mouth"},
      {ic: "T", t: "Thymic absence", sub: "T-cell abnormality"},
      {ic: "C", t: "Cleft palate", sub: ""},
      {ic: "H", t: "Hypocalcemia", sub: "Neonatal seizure or tetany"},
      {ic: "22", t: "Chromosome 22", sub: "Microdeletion"}
    ], tone: "accent"},
    {t: "table", title: "Definitive diagnosis of DiGeorge syndrome", head: ["Request", "Criterion"], rows: [
      ["**T-cell enumeration**", "**Major**: CD3+ T cells below **500/mm³**, in a male or female patient"],
      ["## Plus 2 of the following 3"],
      ["2D echocardiogram", "Conotruncal cardiac defect"],
      ["Serum calcium", "Hypocalcemia for **more than 3 weeks** that requires therapy"],
      ["Karyotyping", "Deletion of 22q11.2"]
    ], noFolders: true, widths: [36, 64], pad: "snug", caption: "Table No. 5."},
    {t: "note", label: "AI suggests", text: "An ordinary karyotype usually misses this small deletion. Fluorescence in situ hybridization (FISH) or chromosomal microarray is the usual test."},
    {t: "list", items: ["**Partial** hypoplasia of the thymus: little trouble with infection, normal growth. It is a spectrum. {OT}", "**Complete** DGS (thymic aplasia): resembles SCID and is life-threatening. Only thymic tissue transplantation corrects it. {OT}"]},
    {t: "head", text: "Summary of immune defects", lvl: 1},
    {t: "table", title: "Infections and tests by arm of the immune system", head: ["Arm", "Clinical clues", "Tests"], rows: [
      ["**B cell**", "Recurrent sinopulmonary infections, diarrheal disease, enteroviral meningoencephalitis, bronchiectasis, recurrent gastroenteritis", "Isohemagglutinins, IgG, IgA, IgM, IgE, vaccine titers, CD19 and CD20"],
      ["**T cell**", "Failure to thrive, severe viral, parasitic and fungal infections, Pneumocystis, Candida, low TRECs", "Lymphocyte count, CD3, CD4, CD8, mitogens, TRECs, chest X-ray, 22q11.2 analysis"],
      ["**Phagocyte**", "Abscesses, adenitis, severe bacterial infections, poor wound healing, periodontal disease", "Neutrophil count, oxidative burst by dihydrorhodamine (DHR)"],
      ["**Complement**", "Neisseria, early-onset lupus, encapsulated bacteria", "CH50, AH50"]
    ], noFolders: true, widths: [16, 44, 40], pad: "snug", paper: "slate", bookLabel: "Fig. 164.1", bookTitle: "Infections and Laboratory Tests by Effector Arm", minW: 560, fromFig: "Table No. 10"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does DiGeorge syndrome cause hypocalcemia? 2. Why does thymic tissue, and not marrow, cure complete DGS? 3. Why are Neisseria infections a clue to complement defects?", answer: "1. The third and fourth pharyngeal pouches form the parathyroid glands and the thymus. Both fail together. 2. The marrow stem cells are normal. What is missing is the place where they mature. 3. Killing of Neisseria depends on the membrane attack complex, C5 to C9."}
  ]},
  {id: "m11-s11", title: "XI. Secondary Immunodeficiency", blocks: [
    {t: "prose", text: "Many acquired immunodeficiencies can be cured by treating the underlying cause. So **work up secondary causes first** before thinking of a primary defect."},
    {t: "table", title: "Causes of secondary immunodeficiency", head: ["Group", "Examples"], rows: [
      ["**Infections**", "**HIV, the most common problem**. Tuberculosis, very endemic in the Philippines"],
      ["**Chronic diseases**", "Burns (skin barrier), kidney disease such as nephrotic syndrome (edema from protein lost in urine), type 1 diabetes mellitus, chronic cardiac disease"],
      ["**Malignancy**", "Leukemia"],
      ["**Autoimmune**", "Systemic lupus erythematosus (SLE)"],
      ["**Nutritional**", "Malnutrition"],
      ["**Medications**", "Chemotherapy, immunosuppressive drugs for autoimmune disease"],
      ["**Prematurity**", "Little maternal IgG was transferred"]
    ], noFolders: true, widths: [26, 74], pad: "snug"},
    {t: "head", text: "Why the child with chronic disease is at risk", lvl: 1},
    {t: "prose", text: "**10% of children with recurrent infections** have a chronic disease other than severe allergy or a primary defect. They have poor growth, a sickly appearance, and signs of the disease itself."},
    {t: "table", title: "Mechanisms in chronic disease", head: ["Mechanism", "Example"], rows: [
      ["**Barrier failure**", "Burns, repeated surgery, Foley catheter, IV lines"],
      ["**Poor clearance of secretions**", "Central nervous system abnormality, hypotonia with aspiration"],
      ["**Proteinuria**", "Nephrotic syndrome. Most components of immunity are proteins"],
      ["**Foreign body**, a nidus of infection", "Central venous line, ventriculoperitoneal shunt for hydrocephalus, artificial heart valve, indwelling catheter"],
      ["**Resistant organisms**", "Nosocomial multidrug-resistant Staphylococcus, Klebsiella, Pseudomonas"],
      ["**Continuous reinfection**", "Frequent hospital exposure"]
    ], noFolders: true, widths: [38, 62], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Which organism classically causes peritonitis in nephrotic syndrome? 2. Why does a shunt keep getting infected?", answer: "1. ~~Streptococcus pneumoniae~~, because IgG and complement factor B are lost in the urine. 2. Bacteria form a biofilm on it, where antibiotics and white cells cannot reach them. Removal is often needed."}
  ]},
  {id: "m11-s12", title: "XII. Children Living with HIV", blocks: [
    {t: "prose", text: "**Human immunodeficiency virus (HIV)** causes acquired immunodeficiency syndrome (AIDS). It binds selectively to cells with the **CD4 molecule**, mainly helper T lymphocytes, in the lymphatics. Untreated, it impairs **T-cell mediated immunity**, so infections resemble those of primary T-cell defects."},
    {t: "prose", text: "**AIDS** is defined by a CD4 count below 200 cells/uL or any AIDS-defining condition. The CD4 count and viral load are independent predictors of progression."},
    {t: "table", title: "HIV infection stage by age-specific CD4 count", head: ["Stage", "Below 1 yr: cells/uL", "%", "1 to 5 yr: cells/uL", "%", "6 yr and above: cells/uL", "%"], rows: [
      ["1", "≥1,500", "≥34", "≥1,000", "≥30", "≥500", "≥26"],
      ["2", "750 to 1,499", "26 to 33", "500 to 999", "22 to 29", "200 to 499", "14 to 25"],
      ["3", "<750", "<26", "<500", "<22", "<200", "<14"]
    ], noFolders: true, widths: [10, 20, 11, 18, 11, 19, 11], pad: "tight", paper: "slate", bookLabel: "Table 322.1", bookTitle: "HIV Infection Stage Based on Age-Specific CD4+ T-Lymphocyte Count or Percentage", minW: 640, fromFig: "Table No. 6", caption: "The count takes precedence. The percentage is used only if the count is missing."},
    {t: "prose", text: "A stage 3-defining opportunistic illness supersedes the CD4 count. This is especially true below 1 year, when the CD4 count may overpredict immune competence: infants have more opportunistic illness and higher mortality even with a higher count."},
    {t: "prose", text: "The best example is ~~Pneumocystis jirovecii~~ (formerly P. carinii) **pneumonia**, the **most common opportunistic infection** in children. Peak incidence is at **3 to 6 months**. Mortality is highest below 1 year, regardless of the CD4 count."},
    {t: "table", title: "Stage 3-defining opportunistic illnesses", head: ["Group", "Illness"], rows: [
      ["**Bacterial**", "Multiple or recurrent bacterial infections (only below 6 years). Recurrent pneumonia (only 6 years and above). Recurrent Salmonella septicemia"],
      ["**Mycobacterial**", "M. tuberculosis of any site, disseminated or extrapulmonary (pulmonary only from 6 years). M. avium complex or M. kansasii, or other species, disseminated or extrapulmonary"],
      ["**Fungal**", "Candidiasis of bronchi, trachea, lungs or **esophagus**. Coccidioidomycosis and histoplasmosis, disseminated or extrapulmonary. Cryptococcosis, extrapulmonary. **Pneumocystis jirovecii pneumonia**"],
      ["**Parasitic**", "Cryptosporidiosis or isosporiasis, chronic intestinal, more than 1 month. Toxoplasmosis of brain, onset after 1 month of age"],
      ["**Viral**", "Cytomegalovirus disease (not liver, spleen or nodes) with onset after 1 month of age, or retinitis with loss of vision. Herpes simplex: ulcers more than 1 month, or bronchitis, pneumonitis, esophagitis with onset after 1 month of age. Progressive multifocal leukoencephalopathy"],
      ["**Malignancy**", "Kaposi sarcoma. Lymphoma: Burkitt, immunoblastic, primary of brain. Invasive cervical cancer (6 years and above)"],
      ["**HIV itself**", "Encephalopathy, wasting syndrome"]
    ], noFolders: true, widths: [20, 80], pad: "snug", paper: "slate", bookLabel: "Table 322.2", bookTitle: "Stage 3-Defining Opportunistic Illnesses in HIV Infection", fromFig: "Table No. 7"},
    {t: "prose", text: "The latest Philippine guidelines for tuberculosis in children recommend **HIV screening, especially in adolescents**. {OT}"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are different CD4 cutoffs used in infants? 2. What should an HIV-exposed infant receive because of the peak at 3 to 6 months?", answer: "1. Their normal lymphocyte count is much higher. A count of 700 is near normal in an adult but stage 3 in an infant. 2. Cotrimoxazole prophylaxis from 4 to 6 weeks of age."}
  ]},
  {id: "m11-s13", title: "XIII. Malnutrition and Immunity", blocks: [
    {t: "prose", text: "**Study by Dr. Montaña and colleagues**: clinical profile, microbiology, management and outcome of pediatric brain abscess at the Philippine General Hospital, 2012 to 2016 (Pediatric Infectious Disease Society of the Philippines Journal, 2019). The question was whether **malnutrition contributes to deep-seated infection**."},
    {t: "table", title: "Nutritional status of children with brain abscess (n = 41)", head: ["Status", "Share"], rows: [
      ["No wasting", "32%"],
      ["Underweight or wasted (z score below -2)", "32%"],
      ["**Severely** underweight or wasted (z score below -3)", "36%"]
    ], noFolders: true, widths: [70, 30], pad: "snug", fromFig: "Figure No. 12"},
    {t: "list", items: ["**68% were malnourished.** Malnutrition was the main contributor. Leukemia and other immunodeficient states were uncommon. {OT}", "74% were 10 years old and below, with no gender predilection.", "Signs: fever 62%, vomiting 50%, headache 50%.", "Top predisposing condition: congenital heart disease (46%), mostly tetralogy of Fallot (33%).", "Methicillin-resistant ~~Staphylococcus aureus~~ was isolated in 38%."]},
    {t: "head", text: "How malnutrition weakens immunity", lvl: 1},
    {t: "flow", title: "The leptin link", nodes: [
      {t: "Protein-energy malnutrition", sub: "Less body fat"},
      {t: "Low leptin", sub: "The hormone linking nutrition and immunity"},
      {t: "Naive and memory T cells less active", sub: "CD69, CD25 and CD71 fall"},
      {t: "Hypothalamic-pituitary-adrenal axis dysregulated", sub: "Glucocorticoids rise"},
      {t: "Macrophages impaired", sub: "Shown in animal studies"}
    ]},
    {t: "prose", text: "~~Leptin~~ is a hormone with a central role in the speculated connection between nutrition and immunity."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does cyanotic heart disease lead to brain abscess? 2. Why do severely malnourished children often have no fever?", answer: "1. Blood from the right side bypasses the lung filter, so bacteria reach the brain directly. 2. Their inflammatory response is weak. The IMCI and WHO approach is to treat for infection even without signs."}
  ]},
  {id: "m11-s14", title: "XIV. Diagnostics for Secondary Immunodeficiency", blocks: [
    {t: "prose", text: "The initial panel depends on the presenting signs and symptoms."},
    {t: "table", title: "Three clinical examples", head: ["Child", "Probable diagnosis", "Request"], rows: [
      ["Chronic kidney disease", "Usually acidotic", "Chemistry panel, arterial blood gas (ABG)"],
      ["Teenager with polyuria, acidotic breathing, hyperglycemia {OT}", "**Type 1 diabetes with ketoacidosis**", "Glucose, BUN, creatinine, electrolytes, ABG"],
      ["Child with hypertension, puffy eyelids, bipedal edema {OT}", "**Nephritic or nephrotic syndrome**", "Urinalysis, BUN, creatinine, electrolytes, liver function"]
    ], noFolders: true, widths: [38, 30, 32], pad: "snug", minW: 500},
    {t: "table", title: "Laboratory tests by suspected condition", head: ["Condition", "Test", "Purpose"], rows: [
      ["Chronic kidney disease", "Blood urea nitrogen (BUN), creatinine", "Kidney function"],
      ["Diabetes mellitus", "Glucose, HbA1c", "Glucose and long-term control"],
      ["Diabetic ketoacidosis", "ABG, electrolytes", "Acidosis, electrolyte abnormalities"],
      ["Nephrotic syndrome", "Serum protein, albumin", "Protein loss, hypoalbuminemia"],
      ["Urinary abnormality", "Urinalysis", "Proteinuria, glucose, others"]
    ], noFolders: true, widths: [32, 34, 34], pad: "snug", caption: "Table No. 8."},
    {t: "prose", text: "**Urinalysis** is simple. **Proteinuria** suggests nephrotic syndrome, **glucosuria** diabetes mellitus, and **casts** renal disease."},
    {t: "table", title: "Reference values: adult laboratory skeletons", head: ["Test", "Value", "Test ", "Value "], rows: [
      ["Hemoglobin", "M 13.5 to 17.5, F 12 to 16", "Sodium", "135 to 145"],
      ["Hematocrit", "M 39 to 49%, F 35 to 45%", "Potassium", "3.5 to 5"],
      ["White cells", "4.5 to 11 x10³/uL", "Chloride", "95 to 105"],
      ["Platelets", "150 to 450 x10³/uL", "Bicarbonate", "22 to 28"],
      ["Calcium", "8.4 to 10.2", "BUN", "7 to 18"],
      ["Protein", "6 to 8", "Creatinine", "0.6 to 1.2"],
      ["Albumin", "4 to 6", "Glucose", "70 to 115"],
      ["AST, ALT", "0 to 35", "pH", "7.35 to 7.45"],
      ["Alkaline phosphatase", "30 to 120", "PaCO2", "35 to 45"],
      ["Bilirubin", "0 to 1", "PaO2", "80 to 100"]
    ], noFolders: true, widths: [24, 30, 22, 24], pad: "tight", minW: 560, fromFig: "Figure No. 13", caption: "Adult values. Use age-specific ranges for children."},
    {t: "head", text: "Tests for infection", lvl: 1},
    {t: "list", items: ["**Erythrocyte sedimentation rate (ESR)**: nonspecific marker of inflammation that may suggest autoimmune disease or chronic infection. Follow with cultures and imaging.", "**C-reactive protein (CRP)**: acute-phase reactant that rises in infection or inflammation.", "**Blood culture**: identifies the causative organism. {OT}"]},
    {t: "figure", slot: "m11-f15", label: "Figure No. 15", caption: "Erythrocyte sedimentation rate.", describes: "The fall of red cells in a Westergren tube is read at 60 minutes, in millimeters."},
    {t: "prose", text: "**Chest X-ray** is requested when pulmonary symptoms are primary. Lungs and sinuses are common sites of chronic infection in immunodeficiency. It may show **bronchiectasis**, hyperinflation, interstitial lung disease, evidence of old infection, or structural anomalies, which are followed by a CT scan. **Miliary tuberculosis**, a severe form in children, has pinpoint opacities throughout the lungs."},
    {t: "figure", slot: "m11-f17", label: "Figure No. 17", caption: "Chest radiographs in immunodeficiency.", describes: "Right: many tiny opacities throughout both lungs (yellow arrows), a miliary pattern."},
    {t: "note", label: "Source note", text: "Figures No. 13 (tube photo), 14 and 16 are stock photos of a tube, a urine dipstick and a culture plate, and were not kept."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is a normal chest X-ray useful in a baby with infections? 2. Why does ESR rise in inflammation?", answer: "1. It answers two questions at once: is there pneumonia, and is there a thymus? 2. Fibrinogen makes red cells stack into rouleaux, which fall faster."}
  ]},
  {id: "m11-s15", title: "XV. HIV Screening and Order of Tests", blocks: [
    {t: "prose", text: "Exclude HIV first before looking for other secondary immunodeficiencies. Tests detect **antibody** or **viral nucleic acid**."},
    {t: "table", title: "HIV screening tools", head: ["Test", "Target", "Days to positivity"], rows: [
      ["## Enzyme-linked immunoassay (ELISA)"],
      ["1st generation", "IgG antibody", "35 to 45"],
      ["2nd generation", "IgG antibody", "25 to 35"],
      ["3rd generation", "IgM and IgG antibody", "20 to 30"],
      ["**4th generation**", "IgM, IgG **and p24 antigen**", "**15 to 20**"],
      ["## Western blot"],
      ["Indeterminate", "IgM and IgG antibody", "35 to 50"],
      ["Positive", "IgM and IgG antibody", "45 to 60"],
      ["## HIV viral load"],
      ["Cutoff 50 copies/mL", "RNA", "10 to 15"],
      ["**Ultrasensitive**, cutoff 1 to 5 copies/mL", "RNA", "5"]
    ], noFolders: true, widths: [42, 34, 24], pad: "snug", caption: "Table No. 9."},
    {t: "prose", text: "Antibody tests take about 3 weeks to turn positive. The **viral load** is faster, 5 to 15 days."},
    {t: "note", label: "AI suggests", text: "In a baby below 18 months, antibody tests may be positive because of **maternal IgG**. Use a nucleic acid test (**HIV PCR**) for diagnosis at this age."},
    {t: "prose", text: "In infants, **maternal IgG** can confuse antibody tests, so a nucleic acid test such as **HIV PCR** is used."},
    {t: "head", text: "Summary of diagnostics", lvl: 1},
    {t: "list", items: ["Begin with a thorough **history and physical examination**.", "**CBC with differential**: looks into both primary and secondary causes.", "**Chemistry panel**: electrolytes, glucose, BUN, creatinine, albumin.", "**Urinalysis.**", "**ESR and/or CRP**, then cultures based on the findings.", "**HIV screening**, for secondary deficiency.", "**Chest X-ray**, for the thymus and respiratory infections.", "**IgG, IgM, IgA and IgE**, if primary immunodeficiency is suspected."], ord: true},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What is the window period? 2. Why is the CBC listed first after the examination?", answer: "1. The time between infection and a positive test. It is shortest for RNA, then p24 antigen, then antibody. 2. One cheap test screens for lymphopenia, neutropenia, small platelets and leukemia."}
  ]},
  {id: "m11-final", title: "XVI. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["Clinical assessment comes before laboratory tests.", "10 warning signs: FAATT 4 ears and 2 PADS; two or more signs prompt evaluation.", "B cell: sinopulmonary infection, encapsulated bacteria, Giardia, after 6 months.", "T cell: viruses, fungi, failure to thrive, before 6 months.", "B tests: antibody levels, isohemagglutinins, vaccine titers, CD19 and CD20.", "T tests: lymphocytes below 2,500 in infants, thymic shadow, CD3, TRECs, mitogens.", "DiGeorge: CATCH 22, CD3 below 500 plus 2 of 3.", "Rule out secondary causes first: HIV, TB, malnutrition, chronic disease.", "HIV: opportunistic illness supersedes CD4; Pneumocystis peaks at 3 to 6 months."]}
  ]}
], summary: ["## I. Warning signs", "Primary → gene, secondary → outside cause", "FAATT 4 ears 2 PADS", "6 to 10 colds a year is normal", "## II. Immunity", "Innate → fast, no memory", "CD4 helps, CD8 kills", "## III. Clues", "Microbe tells the defect", "Eczema, low platelets, male → Wiskott-Aldrich", "Howell-Jolly → asplenia", "## IV. B or T", "Onset before 6 months → T", "Giardia → IgA", "## V. Levels", "Below 2 SD → hypogammaglobulinemia", "Below 100 → agammaglobulinemia", "IgA deficiency → most common", "## VI. Function", "Isohemagglutinin → IgM", "False low: below 6 months, type AB", "DPT 2 to 8 weeks, pneumococcal 4 to 8 weeks", "## VII. Flow", "SB19 Gento and Dungka → CD19, CD20", "## VIII. T screening", "Infant below 2,500 → red flag", "No sail sign → emergency", "## IX. T tests", "CD3, CD4, CD8", "SCID → no TRECs", "Mitogens → 3 to 5 days", "## X. DiGeorge", "CATCH 22", "Complete → thymic transplant", "Neisseria → complement, abscess → phagocyte", "## XI. Secondary", "More common, often curable", "Barrier, secretions, protein loss, foreign body", "## XII. HIV", "Infant stage 3 → below 750", "6 years and up → below 200", "Illness beats CD4 count", "## XIII. Malnutrition", "68% of brain abscess cases", "Low leptin → weak T cells", "## XIV. Diagnostics", "Proteinuria → nephrotic, casts → kidney", "ESR and CRP are nonspecific", "## XV. HIV tests", "4th generation → p24, 15 to 20 days", "Viral load → 5 to 15 days", "## Commonly confused", "B defect starts after 6 months, T defect before", "Conjugate vaccine tests protein response, 23-valent tests polysaccharide", "TREC measures thymic output, mitogen measures function"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "What is the first step in evaluating immune function?", lvl: 1, opts: ["Clinical assessment", "Flow cytometry", "Immunoglobulin levels", "Mutation analysis"], a: 0, r: "History and examination come before tests. (Sec. I)", w: ["", "An advanced test.", "After the assessment.", "A special test."]},
    {q: "What is the most common type of primary immunodeficiency in children?", lvl: 1, opts: ["Antibody defect", "Combined T-cell defect", "Complement defect", "Phagocyte defect"], a: 0, r: "Suspect it in **recurrent sinopulmonary** infection. (Sec. I)", w: ["", "The most severe, not the most common.", "Rare.", "Less common."]},
    {q: "Which finding counts as a warning sign in a child?", lvl: 2, opts: ["1 pneumonia in 1 year", "1 month of antibiotics", "4 new ear infections in 1 year", "8 mild colds in 1 year"], a: 2, r: "The number for **ears** is 4. (Sec. I)", w: ["Needs 2 or more.", "Needs 2 or more.", "", "Normal at preschool age."]},
    {q: "Which cells belong to innate immunity?", lvl: 1, opts: ["CD8+ T cells", "Plasma cells", "Natural killer cells", "Memory B cells"], a: 2, r: "With granulocytes, **macrophages** and dendritic cells. (Sec. II)", w: ["Adaptive, cellular.", "Adaptive, humoral.", "", "Adaptive, humoral."]},
    {q: "Which finding suggests asplenia?", lvl: 2, opts: ["Recalcitrant warts", "Howell-Jolly bodies", "Oculocutaneous albinism", "Severe Giardia infection"], a: 1, r: "With **heterotaxia** and complex heart disease. (Sec. III)", w: ["T-cell defect.", "", "Chédiak-Higashi.", "B-cell defect."]},
    {q: "Which antibody is the key defense against Giardia lamblia?", lvl: 1, opts: ["IgA", "IgE", "IgG4", "IgD"], a: 0, r: "It works at the gut mucosa. (Sec. IV)", w: ["", "Allergy and helminths.", "Not the mucosal defense.", "On naive B cells."]},
    {q: "What is the most common antibody defect?", lvl: 1, opts: ["Agammaglobulinemia", "Selective IgM deficiency", "Selective IgA deficiency", "Transient low IgG of infancy"], a: 2, r: "From 1 in 333 in some **ethnicities**. (Sec. V)", w: ["Rarer.", "Rare.", "", "It resolves by itself."]},
    {q: "In which blood type are isohemagglutinins always absent?", lvl: 2, opts: ["O", "AB", "A", "B"], a: 1, r: "Both antigens are **self**. (Sec. VI)", w: ["Has anti-A and anti-B.", "", "Has anti-B.", "Has anti-A."]},
    {q: "Which markers count B cells?", lvl: 1, opts: ["CD19 and CD20", "CD3 and CD4", "CD4 and CD8", "CD16, CD56 and NKp46"], a: 0, r: "**SB19 Gento and Dungka**. (Sec. VII)", w: ["", "T cells.", "T-cell subsets.", "Natural killer cells."]},
    {q: "Below what lymphocyte count is an infant flagged?", lvl: 1, opts: ["2,500 cells/uL", "500 cells/uL", "1,000 cells/uL", "7,500 cells/uL"], a: 0, r: "For adults it is 1,500. (Sec. VIII)", w: ["", "Far too low a cutoff.", "Too low.", "Normal in infants."]},
    {q: "What does a TREC assay measure?", lvl: 2, opts: ["Antibody quality", "Complement activity", "Thymic output", "Oxidative burst"], a: 2, r: "TRECs are in recent emigrants. (Sec. IX)", w: ["Vaccine titers.", "CH50.", "", "DHR."]},
    {q: "Which is a T-cell mitogen?", lvl: 1, opts: ["Isohemagglutinin", "Phytohemagglutinin", "Dihydrorhodamine", "Diphtheria toxoid"], a: 1, r: "Read after **3 to 5 days**. (Sec. IX)", w: ["An IgM antibody.", "", "For phagocytes.", "A vaccine antigen."]},
    {q: "Which deletion causes DiGeorge syndrome?", lvl: 1, opts: ["22q11.2", "5p15.2", "15q11.2-q13", "7q11.23"], a: 0, r: "With **pharyngeal** maldevelopment. (Sec. X)", w: ["", "Cri du chat.", "Prader-Willi or Angelman.", "Williams syndrome."]},
    {q: "Which is the most common infectious cause of acquired immunodeficiency?", lvl: 1, opts: ["Measles", "Dengue", "Varicella", "HIV"], a: 3, r: "It attacks **CD4** cells. (Sec. XI)", w: ["Transient suppression.", "Not a lasting deficiency.", "A complication, not a cause.", ""]},
    {q: "When does Pneumocystis pneumonia peak in infants with HIV?", lvl: 2, opts: ["First week of life", "12 to 18 months", "3 to 6 months", "After 6 years"], a: 2, r: "Regardless of the **CD4** count. (Sec. XII)", w: ["Too early.", "Too late.", "", "Too late."]},
    {q: "Which hormone links malnutrition and poor immunity?", lvl: 1, opts: ["Insulin", "Thyroxine", "Leptin", "Ghrelin"], a: 2, r: "It falls in protein-energy malnutrition. (Sec. XIII)", w: ["Not the one discussed.", "Not the one discussed.", "", "Drives appetite."]},
    {q: "What does glucosuria suggest?", lvl: 1, opts: ["Diabetes mellitus", "Nephrotic syndrome", "Urinary infection", "Glomerulonephritis"], a: 0, r: "**Casts** suggest renal disease. (Sec. XIV)", w: ["", "Proteinuria.", "White cells and nitrite.", "Red cell casts."]},
    {q: "What does a 4th-generation HIV ELISA add?", lvl: 2, opts: ["Viral RNA", "CD4 count", "IgG antibody", "p24 antigen"], a: 3, r: "Positive in 15 to 20 days. (Sec. XV)", w: ["The viral load test.", "Flow cytometry.", "Already in the 1st generation.", ""]},
    {q: "Which mechanism makes a child with burns prone to infection?", lvl: 2, opts: ["Poor clearance of secretions", "Loss of protein in the urine", "Barrier failure", "Destruction of helper T cells"], a: 2, r: "The **skin** is lost. (Sec. XI)", w: ["Hypotonia.", "Nephrotic syndrome.", "", "HIV."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A 3-year-old boy has eczema, draining ears and nosebleeds with low platelets. Which syndrome fits?", lvl: 3, opts: ["Ataxia-telangiectasia", "Wiskott-Aldrich", "Autoimmune polyglandular", "Cartilage-hair hypoplasia"], a: 1, r: "The triad in a **male**. (Sec. III)", w: ["Ataxia, no eczema.", "", "Endocrine hypofunction.", "Short limbs, sparse hair."]},
    {q: "An infant has disseminated infection weeks after BCG vaccination, with recurrent Salmonella. Which cell is suspected?", lvl: 3, opts: ["Macrophage", "Plasma cell", "Basophil granulocyte", "Neutrophil alone"], a: 0, r: "**Intracellular** bacteria persist inside it. (Sec. III)", w: ["", "Makes antibody.", "Allergy.", "Abscesses are typical."]},
    {q: "A severely wasted 5-year-old has a brain abscess. Family history is negative and CBC is normal. What most likely weakened immunity?", lvl: 3, opts: ["Malnutrition", "Acute leukemia", "Selective IgA deficiency", "Complement C5 deficiency"], a: 0, r: "The main contributor in the **Philippine General Hospital** study. (Sec. XIII)", w: ["", "Uncommon in the study, and CBC is normal.", "Causes mucosal infection.", "Neisseria."]},
    {q: "A 4-year-old has had 7 colds this year, each lasting 5 days. Growth is normal and no infection was severe. What is the best advice?", lvl: 3, opts: ["Measure CD3 and TRECs", "Start monthly IVIG", "Order HIV viral load", "Reassure the family"], a: 3, r: "**6 to 10** viral infections a year are normal. (Sec. I)", w: ["No red flags.", "No deficiency shown.", "No indication.", ""]},
    {q: "A 10-month-old boy, well until 7 months, now has his third pneumonia and pneumococcal meningitis. Growth was normal. Which arm is defective?", lvl: 3, opts: ["T cell", "B cell", "Complement", "Phagocyte"], a: 1, r: "Onset after maternal IgG wanes, encapsulated bacteria. (Sec. IV)", w: ["Earlier, with fungi and viruses.", "", "Mainly Neisseria.", "Abscesses."]},
    {q: "Isohemagglutinins are absent in a 4-month-old with blood type O and one otitis media. How do you interpret this?", lvl: 3, opts: ["Proves agammaglobulinemia", "May be normal for age", "Expected in blood type O", "Shows a T-cell defect"], a: 1, r: "They appear by **6 months**, or later. (Sec. VI)", w: ["Too young to judge.", "", "Type AB lacks them.", "Not what it tests."]},
    {q: "A 2-month-old has thrush, chronic diarrhea and poor weight gain. Lymphocytes are 900 and there is no thymic shadow. What is the next step?", lvl: 3, opts: ["Emergency immune evaluation", "Repeat the X-ray in a year", "Treat thrush and send home", "Give the live rotavirus vaccine"], a: 0, r: "Suspect **severe combined immunodeficiency**. (Sec. VIII)", w: ["", "Dangerous delay.", "Misses the cause.", "Live vaccines are dangerous here."]},
    {q: "An infant with severe infections has normal CD3, CD4 and CD8 counts. Which test comes next?", lvl: 4, opts: ["Repeat isohemagglutinins", "CD19 enumeration", "CH50", "Proliferation to mitogens"], a: 3, r: "The cells may be present but not functional. (Sec. IX)", w: ["A B-cell test.", "Counts B cells.", "Complement.", ""]},
    {q: "A newborn has seizures from low calcium, small chin, low-set ears and truncus arteriosus. Which count confirms the major criterion?", lvl: 3, opts: ["CD19 below 2%", "CD3 below 500/mm³", "Neutrophils below 500", "CD4 below 750/uL"], a: 1, r: "**DiGeorge syndrome**. (Sec. X)", w: ["B-cell defect.", "", "Neutropenia.", "HIV stage 3 in infants."]},
    {q: "A 6-year-old with massive edema and proteinuria has pneumococcal peritonitis. Why is the child prone to infection?", lvl: 3, opts: ["A gene defect of B cells", "Immune proteins are lost in urine", "Destruction of CD4 cells", "Failure of the skin barrier"], a: 1, r: "**Nephrotic syndrome**, a secondary cause. (Sec. XI)", w: ["Not inherited.", "", "HIV.", "Burns."]},
    {q: "A 5-month-old with HIV has a CD4 count of 1,600 and confirmed Pneumocystis pneumonia. What stage is this?", lvl: 4, opts: ["Stage 3", "Stage 1", "Stage 2", "Cannot be staged"], a: 0, r: "The **illness supersedes** the count. (Sec. XII)", w: ["", "By count alone.", "For 750 to 1,499.", "The illness is enough."]},
    {q: "A 14-year-old has polyuria, deep rapid breathing and glucose of 480 mg/dL. Which test assesses the severity of the acute problem?", lvl: 3, opts: ["HbA1c", "Serum albumin", "Blood culture alone", "Arterial blood gas"], a: 3, r: "**Diabetic ketoacidosis** causes acidosis. (Sec. XIV)", w: ["Long-term control.", "Nephrotic syndrome.", "Only for infection.", ""]},
    {q: "A teenager had a high-risk exposure 12 days ago. Which test is most likely to be positive now?", lvl: 4, opts: ["Third generation ELISA", "Viral load", "Western blot", "First generation ELISA"], a: 1, r: "RNA at 10 to 15 days, or 5 if ultrasensitive. (Sec. XV)", w: ["20 to 30 days.", "", "At least 35 days.", "35 to 45 days."]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "All are warning signs of primary immunodeficiency EXCEPT:", lvl: 3, opts: ["2 pneumonias in a year", "6 colds in a year", "Persistent oral thrush", "Need for IV antibiotics to clear infections"], a: 1, r: "Pattern: NOT item. **Normal** in preschool children. (Sec. I)", w: ["A sign.", "", "A sign.", "A sign."]},
    {q: "Why does a T-cell defect also lower antibodies?", lvl: 4, opts: ["Antibodies leak in the urine", "B cells turn into T cells", "The spleen destroys B cells", "B cells lack helper signals"], a: 3, r: "Pattern: mechanism. **CD4+** cells activate B cells. (Sec. IV)", w: ["Nephrotic syndrome.", "Does not happen.", "Not the mechanism.", ""]},
    {q: "A 3-year-old gets the 23-valent pneumococcal vaccine to test polysaccharide response. When do you repeat titers?", lvl: 3, opts: ["3 to 5 days after", "1 week after", "6 to 12 months after", "4 to 8 weeks after"], a: 3, r: "Pattern: series item. **Protein** antigens: 2 to 8 weeks. (Sec. VI)", w: ["Mitogen incubation.", "Too early.", "Too late.", ""]},
    {q: "An infant has a white cell count of 8,000/uL with 25% lymphocytes. What is the absolute count, and is it low?", lvl: 3, opts: ["2,000, normal", "3,200, normal", "2,000, low", "6,000, normal"], a: 2, r: "Pattern: calculation. 25% of 8,000, against 2,500. (Sec. VIII)", w: ["Normal only by the adult cutoff.", "Used 40%.", "", "Used the other 75%."]},
    {q: "A newborn screen shows undetectable TRECs. What must be avoided while waiting for confirmation?", lvl: 4, opts: ["Live vaccines", "Immunoglobulin infusion", "Irradiated blood products", "Cotrimoxazole prophylaxis"], a: 0, r: "Pattern: diagnosis to danger. Suspect **SCID**, so no BCG or rotavirus. (Sec. IX)", w: ["", "Protects the infant.", "These are the safe kind.", "Often given against Pneumocystis."]},
    {q: "A child has CD3 of 300 and tetralogy of Fallot. What else completes the diagnosis of DiGeorge syndrome?", lvl: 3, opts: ["IgA below normal", "Cleft palate on examination", "Absent isohemagglutinins", "Calcium low for over 3 weeks"], a: 3, r: "Pattern: criteria. Major plus 2 of 3. (Sec. X)", w: ["Not a criterion.", "In CATCH 22, but not a criterion here.", "A B-cell test.", ""]},
    {q: "Which defect matches recurrent Neisseria infection and early-onset lupus?", lvl: 4, opts: ["Phagocyte", "T cell", "Complement", "B cell"], a: 2, r: "Pattern: arm to clue. Test **CH50**. (Sec. X)", w: ["Abscess, poor wound healing.", "Virus, fungus.", "", "Sinopulmonary infection."]},
    {q: "Serial patient: Carlo, HIV positive, has a CD4 count of 600 at 8 months. What stage?", lvl: 4, opts: ["Stage 2", "Stage 1", "Stage 3", "AIDS excluded"], a: 2, r: "Pattern: age cutoffs. Below 750 under 1 year. (Sec. XII)", w: ["600 would be stage 2 at 1 to 5 years.", "600 would be stage 1 at 6 years.", "", "Stage 3 is AIDS."]},
    {q: "Carlo is now 3 years old, treated and well. His CD4 count is again 600. What stage would this count be?", lvl: 4, opts: ["Stage 1", "Stage 2", "Stage 3", "Not applicable"], a: 1, r: "Pattern: same number, new age. **500 to 999**. (Sec. XII)", w: ["Needs 1,000 or more.", "", "Below 500.", "The table covers 1 to 5 years."]},
    {q: "In the study, 32% were wasted and 36% severely wasted. How many of the 41 children were malnourished?", lvl: 3, opts: ["About 13", "About 15", "About 34 to 35", "About 28"], a: 3, r: "Pattern: calculation. 68% of 41. (Sec. XIII)", w: ["Only the wasted.", "Only the severe.", "Would be 83%.", ""]}
  ]}
], match: [
  {id: "m11-match1", title: "Syndrome and clue", left: "Syndrome", right: "Clue", pairs: [
    ["Wiskott-Aldrich", "Thrombocytopenia and eczema"],
    ["DiGeorge", "Hypocalcemia and heart defect"],
    ["Chédiak-Higashi", "Oculocutaneous albinism"],
    ["Kabuki", "Long palpebral fissures"],
    ["Timothy", "Prolonged QT"]
  ], extra: ["Multiple hamartomas"]},
  {id: "m11-match2", title: "Test and what it checks", left: "Test", right: "Checks", pairs: [
    ["CD19", "B-cell number"],
    ["CD3", "T-cell number"],
    ["TRECs", "Thymic output"],
    ["Phytohemagglutinin", "T-cell proliferation"],
    ["CH50", "Complement"]
  ], extra: ["Oxidative burst"]},
  {id: "m11-match3", title: "Chronic disease and mechanism", left: "Situation", right: "Mechanism", pairs: [
    ["Burns", "Barrier failure"],
    ["Hypotonia", "Poor clearance of secretions"],
    ["Nephrotic syndrome", "Loss of protein"],
    ["Ventriculoperitoneal shunt", "Foreign body"],
    ["Frequent admissions", "Resistant organisms"]
  ], extra: ["Gene defect"]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m11", value: {title: "M11 · Evaluation of Immunodeficiency", tables: [
  {title: "B vs T defect", head: ["Item", "B cell", "T cell"], rows: [
    ["Onset", "After 6 months", "Before 6 months"],
    ["Organism", "Encapsulated bacteria", "Virus, fungus"],
    ["Marker", "CD19, CD20", "CD3, CD4, CD8"],
    ["Screen", "Antibody levels", "Lymphocytes, thymus"]
  ]},
  {title: "Arm and clue", head: ["Arm", "Clue", "Test"], rows: [
    ["B cell", "Sinopulmonary", "Immunoglobulins"],
    ["T cell", "Candida, Pneumocystis", "CD3, TRECs"],
    ["Phagocyte", "Abscess", "DHR"],
    ["Complement", "Neisseria", "CH50"]
  ]},
  {title: "Stage 3 HIV by CD4", head: ["Age", "Count"], rows: [
    ["Below 1 year", "Below 750"],
    ["1 to 5 years", "Below 500"],
    ["6 years and above", "Below 200"]
  ]},
  {title: "Vaccine response", head: ["Antigen", "Vaccine", "Recheck"], rows: [
    ["Protein", "DPT", "2 to 8 weeks"],
    ["Polysaccharide", "23-valent pneumococcal", "4 to 8 weeks"]
  ]},
  {title: "HIV tests", head: ["Test", "Days"], rows: [
    ["1st generation", "35 to 45"],
    ["2nd generation", "25 to 35"],
    ["3rd generation", "20 to 30"],
    ["4th generation", "15 to 20"],
    ["Viral load", "10 to 15"],
    ["Ultrasensitive", "5"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
