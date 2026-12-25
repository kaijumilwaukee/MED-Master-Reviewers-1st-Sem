// PED20 M13 · Immunodeficiencies
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m13", short: "M13 · Immunodeficiencies", meta: "Module 13 · Dr. Henry Lay · October 8, 2026", look: "vivid", sections: [
  {id: "m13-s1", title: "I. Overview of Immunodeficiencies", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Henry Lay. Tables pasted as pictures were typed out. Photos that show the whole body or face of patients were not kept, and their findings are described in words. The trans uses Figure No. 5 twice."},
    {t: "list", items: ["**Affecting multiple cell types**: severe combined immunodeficiency (SCID). Combined immunodeficiency: cartilage-hair hypoplasia, Wiskott-Aldrich syndrome, ataxia-telangiectasia, hyper-IgE syndrome.", "**Phagocyte dysfunction**: leukocyte adhesion deficiency, chronic granulomatous disease, Chédiak-Higashi syndrome.", "**Leukocytosis and leukopenia.**", "**Complement disorders.**"]},
    {t: "prose", text: "They commonly present with **severe, recurrent, unusual or opportunistic infections**, and with **autoimmunity**, since innate immunity and immune regulation may also be affected."},
    {t: "table", title: "Classification of immunodeficiency", head: ["Group", "Infections", "Examples"], rows: [
      ["**B cell**", "Recurrent bacterial", "Bruton agammaglobulinemia: B-cell development. Common variable: plasma cell differentiation. Hyper-IgM: class switching"],
      ["**T cell**", "Severe viral, fungal, protozoal", "Bare lymphocyte syndrome: no MHC class II. Omenn syndrome: T-cell receptor gene rearrangement. DiGeorge syndrome: thymic aplasia"],
      ["**B and T cell**", "All", "Severe combined immunodeficiency"],
      ["**Phagocyte**", "Recurrent bacterial", "Chronic granulomatous disease: no respiratory burst. Leukocyte adhesion deficiency: no extravasation. Chédiak-Higashi: microtubule function and giant lysosomes"],
      ["**Complement**", "Recurrent bacterial, poor clearance of immune complexes", "C1, C2, C4: immune complex clearance. C3, C5: block of both pathways. C6 to C9: membrane attack complex"]
    ], noFolders: true, widths: [16, 26, 58], pad: "snug", minW: 540, fromFig: "Figure No. 15"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do patients with weak immunity also get autoimmune disease? 2. Which group presents earliest?", answer: "1. The same cells that fight infection also remove self-reactive cells and debris. 2. T-cell and combined defects, within the first months. Terminal complement defects may wait until the teens."}
  ]},
  {id: "m13-s2", title: "II. Severe Combined Immunodeficiency: Genetics", blocks: [
    {t: "prose", text: "**Severe combined immunodeficiency (SCID)** is the **most profound** immunodeficiency. Severe mutations lead to the absence of T- and B-cell function."},
    {t: "list", items: ["**Very small thymus** without thymocytes.", "Absent or underdeveloped lymph nodes, tonsils, adenoids and Peyer patches."]},
    {t: "prose", text: "**Newborn screening** for SCID is done in the United States and has dramatically improved survival. It is not yet done in the Philippines. A few genetic types are missed."},
    {t: "prose", text: "**Most common types**: X-linked (CD132, common gamma chain), adenosine deaminase (ADA) deficiency, and autosomal recessive RAG1 and RAG2 deficiency."},
    {t: "table", title: "Genetic types among 216 patients", head: ["Type", "Patients", "Share"], rows: [
      ["**Common gamma chain**", "99", "45.8%"],
      ["**Adenosine deaminase**", "34", "15.7%"],
      ["IL-7 receptor alpha", "26", "12%"],
      ["Jak3", "13", "6%"],
      ["Other autosomal recessive", "13", "6%"],
      ["RAG", "10", "4.6%"],
      ["Unknown", "9", "4.2%"],
      ["Artemis", "7", "3.2%"],
      ["CD3 delta", "2", "0.9%"],
      ["CD3 epsilon, CD3 zeta, CD45", "1 each", "0.5% each"]
    ], noFolders: true, widths: [50, 25, 25], pad: "tight", fromFig: "Figure No. 1"},
    {t: "table", title: "Genetic basis of SCID", head: ["Disease", "Inheritance", "Pathogenesis", "Additional features", "Treatment"], rows: [
      ["## T-negative, B-negative SCID"],
      ["Reticular dysgenesis (adenylate kinase 2)", "AR", "Impaired mitochondrial energy metabolism and leukocyte differentiation", "**Severe neutropenia, deafness**", "GCSF, HSCT"],
      ["Reticular dysgenesis (RAC2)", "AD", "Impaired hematopoiesis", "Severe neutropenia, no deafness", "HSCT"],
      ["**Adenosine deaminase deficiency**", "AR", "**Toxic purine nucleosides accumulate**", "Neurologic, hepatic, renal, lung, skeletal, marrow abnormalities", "HSCT, **PEG-ADA**, gene therapy"],
      ["RAG1 and RAG2 deficiency", "AR", "Defective V(D)J recombination", "None", "HSCT"],
      ["Artemis deficiency", "AR", "Defective V(D)J recombination, radiation sensitivity", "DCLRE1C variants", "HSCT"],
      ["DNA-PK deficiency", "AR", "Defective V(D)J recombination", "None", "HSCT"],
      ["DNA ligase IV deficiency", "AR", "Defective V(D)J recombination, radiation sensitivity", "Growth delay, microcephaly, marrow abnormalities, lymphoid malignancy", "HSCT"],
      ["Cernunnos-XLF", "AR", "Defective V(D)J recombination, radiation sensitivity", "Growth delay, microcephaly, birdlike facies, bone defects", "HSCT"],
      ["## T-negative, B-positive SCID"],
      ["**Common gamma chain (CD132)**", "**XL**", "Abnormal signaling of IL-2, 4, 7, 9, 15, 21 receptors", "None", "HSCT, gene therapy"],
      ["Jak3 deficiency", "AR", "Signaling downstream of the gamma chain", "None", "HSCT"],
      ["IL-7R alpha deficiency", "AR", "Abnormal IL-7 receptor signaling", "Thymus absent", "HSCT"],
      ["CD45 deficiency", "AR", "Not stated", "None", "HSCT"],
      ["CD3 delta deficiency", "AR", "Thymocytes arrest at CD4-CD8- stage", "Thymus size may be normal", "HSCT"],
      ["CD3 epsilon deficiency", "AR", "Thymocytes arrest at CD4-CD8- stage", "Gamma-delta T cells absent", "HSCT"],
      ["CD3 zeta deficiency", "AR", "Abnormal signaling", "None", "HSCT"],
      ["Coronin-1A deficiency", "AR", "Abnormal T-cell egress from thymus and lymph nodes", "Normal thymus size, attention deficit disorder", "HSCT"],
      ["LAT deficiency", "AR", "Defective T-cell development in thymus", "Autoimmune disease", "HSCT"],
      ["SLP76", "AR", "Abnormal signaling", "Neutrophil defect, skin abscesses, rash, autoimmunity", "HSCT attempted"]
    ], noFolders: true, widths: [22, 11, 28, 25, 14], pad: "tight", paper: "slate", bookLabel: "Table 165.1", bookTitle: "Genetic Basis of Severe Combined Immunodeficiency and SCID Variants", minW: 820, fromFig: "Figure No. 2", caption: "AR, autosomal recessive. AD, autosomal dominant. XL, X-linked. GCSF, granulocyte colony-stimulating factor. HSCT, hematopoietic stem cell transplantation. PEG-ADA, polyethylene glycol-modified adenosine deaminase."},
    {t: "prose", text: "The lecturer said that only the **most common types** need to be known."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does losing one chain, CD132, stop so many cells? 2. Why is ADA deficiency so toxic to lymphocytes?", answer: "1. Six interleukin receptors share it. Without IL-7, T cells do not grow. Without IL-15, natural killer cells do not grow. 2. Deoxyadenosine builds up and blocks DNA synthesis, which lymphocytes need most."}
  ]},
  {id: "m13-s3", title: "III. SCID: Diagnosis and Treatment", blocks: [
    {t: "prose", text: "Without newborn screening, the best way to recognize SCID is a **high index of suspicion**: an infant admitted month after month for a bad infection."},
    {t: "table", title: "Presentations of SCID", head: ["Presentation", "Details"], rows: [
      ["**Infection**", "Diarrhea, pneumonia, otitis media, sepsis, skin abscess. Opportunistic organisms by exposure or by **live vaccines (MMR, BCG)**"],
      ["**Graft-versus-host disease (GVHD)**", "The infant cannot reject foreign cells. Allogeneic cells expand: rash, hepatosplenomegaly, diarrhea. Severe or fatal"],
      ["**Omenn syndrome**", "Inappropriately activated T cells attack the body: **red peeling skin, hair loss**, edema, large nodes, liver or spleen"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "table", title: "Atypical features by gene", head: ["Gene", "Clue"], rows: [
      ["**ADA deficiency**", "Pulmonary alveolar proteinosis, chondro-osseous dysplasia"],
      ["**Adenylate kinase 2 (AK2)**", "Reticular dysgenesis: low neutrophils, myeloid cells and lymphocytes, **with deafness**"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "prose", text: "Key feature: a low lymphocyte count in almost all. A few have a normal count from B cells or natural killer cells. Opportunistic infection is prominent."},
    {t: "table", title: "Tests in SCID", head: ["Test", "Use"], rows: [
      ["**Gene sequencing**", "Confirms. SCID panel or a wider primary immunodeficiency panel"],
      ["**Flow cytometry**", "Counts T, B and NK cells"],
      ["**CD45RA and CD45RO**", "Tells maternal engraftment from Omenn syndrome"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "prose", text: "SCID is a **true pediatric immunologic emergency**."},
    {t: "list", items: ["Hematopoietic stem cell transplantation (HSCT) or gene therapy is the only definitive treatment. Without it, death comes in the first or second year. **Done before infection, survival is 95%.**", "**Enzyme replacement** for ADA-SCID.", "Avoid breastfeeding if the mother is positive for cytomegalovirus (CMV) or Epstein-Barr virus (EBV), which pass through milk."]},
    {t: "note", label: "AI explains", text: "While waiting: isolate the infant, give no live vaccine (BCG, rotavirus, MMR, oral polio), use only irradiated, CMV-negative, leukocyte-reduced blood, and start immunoglobulin and Pneumocystis prophylaxis."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is BCG at birth a problem for the Philippines? 2. Where do the foreign T cells in a SCID baby come from? 3. Why does a normal lymphocyte count not exclude SCID?", answer: "1. It is given before SCID can be recognized, so disseminated BCG may be the first sign. Ask for a family history of infant deaths first. 2. From the mother across the placenta, or from a transfusion that was not irradiated. 3. B cells, NK cells or maternal T cells may fill the count. Order CD3 and naive CD45RA cells."}
  ]},
  {id: "m13-s4", title: "IV. Combined Immunodeficiency", blocks: [
    {t: "prose", text: "**Combined immunodeficiency** has **low but not absent T-cell function**. These children survive infancy but fail to thrive, and often die before adulthood."},
    {t: "table", title: "SCID vs combined immunodeficiency", head: ["Feature", "SCID", "Combined immunodeficiency"], rows: [
      ["T-cell function (key)", "**Absent**", "**Low, not absent**"],
      ["Course", "Death by 1 to 2 years without HSCT", "Survives infancy, fails to thrive"]
    ]},
    {t: "list", items: ["Recurrent or chronic pulmonary or opportunistic infection.", "Failure to thrive, chronic diarrhea.", "Oral or cutaneous candidiasis, recurrent skin infection.", "Urinary tract infection, gram-negative sepsis.", "**Severe varicella in infancy.**"]},
    {t: "table", title: "Laboratory findings", head: ["Finding", "Detail"], rows: [
      ["**Neutropenia, eosinophilia**", "Common"],
      ["**Lymphopenia**", "Few T cells, poor proliferative response to antigens"],
      ["**Immunoglobulins**", "Normal or elevated. Selective IgA deficiency, very high IgE or high IgM in some"],
      ["**Thymus**", "Small, few thymocytes, **no Hassall corpuscles**"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why check varicella history? 2. Why may immunoglobulins be normal but useless?", answer: "1. A child with a T-cell defect may die of a virus that is mild in others. 2. B cells make antibody without T-cell help, but not against the right targets."}
  ]},
  {id: "m13-s5", title: "V. Cartilage-Hair Hypoplasia", blocks: [
    {t: "prose", text: "Cartilage-hair hypoplasia (CHH) is an unusual metaphyseal dysplasia: **short-limbed dwarfism** with frequent, severe infections. **Autosomal recessive**, common among the **Amish and Finnish**."},
    {t: "entity", kind: "Disease", name: "Cartilage-hair hypoplasia", subtitle: "RMRP gene, an untranslated RNA of RNase MRP", rows: [
      ["T cells", "Low, with defective proliferation"],
      ["NK cells", "**High**"],
      ["Hands", "Short, pudgy, redundant skin"],
      ["Joints", "Hyperextensible hands and feet, but **elbows cannot extend fully**"],
      ["Hair", "Fine, sparse, light hair and eyebrows"],
      ["Infection", "Mild to severe"],
      ["Associated", "Deficient erythropoiesis (anemia), **Hirschsprung disease**, malignancy"]
    ]},
    {t: "prose", text: "**Diagnosis**: skeletal dysplasia, immune deficiency and laboratory findings. Homozygous or compound heterozygous variants of **RMRP** confirm it. **Treatment is supportive.** Some have received HSCT."},
    {t: "note", label: "Source note", text: "The trans places prolonged bleeding from the circumcision site, bloody diarrhea, atopic dermatitis and infection by encapsulated bacteria under CHH. These are features of Wiskott-Aldrich syndrome and were moved there."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What separates CHH from achondroplasia? 2. Why the anemia?", answer: "1. Sparse hair, lax hands and infections. In achondroplasia, immunity is normal and the head is large. 2. The gene supports ribosome production, which dividing marrow cells need."}
  ]},
  {id: "m13-s6", title: "VI. Wiskott-Aldrich Syndrome", blocks: [
    {t: "prose", text: "**Wiskott-Aldrich syndrome (WAS)** is **X-linked recessive**. Triad: atopic dermatitis, thrombocytopenic purpura, susceptibility to infection."},
    {t: "flow", title: "Mechanism of Wiskott-Aldrich syndrome", nodes: [
      {t: "WAS gene variant", sub: "On the X chromosome"},
      {t: "WAS protein faulty", sub: "It binds CDC42"},
      {t: "Actin filaments not assembled", sub: "Poor migration and cell contact"},
      {t: "Weak immune cells, small platelets", sub: "Infection, bleeding"}
    ]},
    {t: "list", items: ["**Early signs**: prolonged bleeding from the **circumcision** site, bloody diarrhea in infancy.", "Bacteria with a **polysaccharide capsule**, such as ~~Streptococcus pneumoniae~~: otitis media, pneumonia, sepsis, meningitis. Antibody response to polysaccharide is poor.", "Later, ~~Pneumocystis jirovecii~~ and herpesviruses.", "**Causes of death**: infection, bleeding, **EBV-associated malignancy**."]},
    {t: "table", title: "Laboratory findings in Wiskott-Aldrich syndrome", head: ["Test", "Result"], rows: [
      ["**Platelets**", "**Low and small.** Megakaryocytes look normal"],
      ["**IgM**", "**Low**"],
      ["IgG", "Normal or slightly low"],
      ["**IgA, IgE**", "**High**"],
      ["T cells", "Moderately reduced"]
    ], noFolders: true, widths: [40, 60], pad: "snug"},
    {t: "prose", text: "**Treatment of choice: HSCT.** Gene therapy is another option. Supportive: nutrition, immunoglobulin replacement, killed vaccines, aggressive care of eczema."},
    {t: "note", label: "Source note", text: "The trans prints CDC4H2. The protein is CDC42."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. How does a smear separate WAS from immune thrombocytopenia? 2. Why only killed vaccines?", answer: "1. Platelets are small in WAS and large in immune thrombocytopenia. 2. T cells are weak, so a live vaccine may cause the disease."}
  ]},
  {id: "m13-s7", title: "VII. Ataxia-Telangiectasia", blocks: [
    {t: "prose", text: "**Ataxia** is a gait or balance problem. **Telangiectasia** is dilated small blood vessels. **Ataxia-telangiectasia** has immunologic, neurologic, endocrinologic, hepatic and cutaneous abnormalities."},
    {t: "prose", text: "The **ataxia telangiectasia mutated (ATM) gene** encodes a protein needed for the response to **DNA damage**. Cells are very sensitive to **ionizing radiation**, with frequent chromosomal abnormalities. The thymus is very hypoplastic, poorly organized and without Hassall corpuscles. Lymphocyte function is moderately depressed."},
    {t: "flow", title: "Order of appearance", nodes: [
      {t: "First year", sub: "Only recurrent infections"},
      {t: "About 1 year", sub: "Cerebellar ataxia, seen when walking begins"},
      {t: "3 to 6 years", sub: "Oculocutaneous telangiectasia"},
      {t: "10 to 12 years", sub: "Ataxia severe"},
      {t: "Any age", sub: "Malignancy"}
    ]},
    {t: "case", label: "Question", prompt: "Which feature appears first, the ataxia or the telangiectasia?", answer: "**Cerebellar ataxia**, at about 1 year.", rationale: "Children begin to walk then. Telangiectasia follows at 3 to 6 years."},
    {t: "figure", slot: "m13-f5", label: "Figure No. 5", caption: "Conjunctival telangiectasia.", describes: "Tortuous, dilated vessels on the white of the eye."},
    {t: "prose", text: "**Chronic sinopulmonary disease** occurs in 80% and is the most common infection."},
    {t: "table", title: "Laboratory findings", head: ["Test", "Result"], rows: [
      ["**Alpha-fetoprotein**", "**High**"],
      ["**IgA**", "**Selectively absent in 50 to 80%**, the most frequent humoral defect"],
      ["IgE, IgG2, total IgG", "Low or absent"],
      ["IgM", "High in some"],
      ["**ATM gene**", "Homozygous or compound heterozygous variants **confirm**"]
    ], noFolders: true, widths: [38, 62], pad: "snug"},
    {t: "prose", text: "Treatment is supportive: IVIG, and **avoid ionizing radiation** unless necessary. HSCT is NOT used."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why use ultrasound or MRI and not CT in these children? 2. Why is HSCT not useful?", answer: "1. Radiation breaks DNA that they cannot repair, and cancer may follow. 2. It cannot repair the cerebellum, and the conditioning drugs and radiation are too toxic for their cells."}
  ]},
  {id: "m13-s8", title: "VIII. Hyper-IgE Syndrome", blocks: [
    {t: "prose", text: "**Hyperimmunoglobulin E syndrome (HIES, Job syndrome)** has early atopy with recurrent skin and lung infections, from heterozygous mutations of **STAT3** (signal transducer and activator of transcription 3)."},
    {t: "entity", kind: "Disease", name: "Hyper-IgE syndrome", subtitle: "Job syndrome, STAT3", rows: [
      ["Skin, lung, joints", "**Staphylococcal abscesses** from infancy"],
      ["Lungs", "**Persistent pneumatoceles** after pneumonia: an X-ray full of holes"],
      ["Face", "Prominent forehead, deep-set wide-spaced eyes, asymmetry"],
      ["Serum IgE", "**Above 2,000 IU**, confirmatory. May fall in adulthood"],
      ["Eosinophils", "Very high in blood, sputum, nodes, spleen, lung cysts"],
      ["IgG, IgA, IgM", "Normal"],
      ["Thymus", "Normal architecture and Hassall corpuscles"],
      ["Treatment", "Antibiotics and antifungals to prevent infection, immunoglobulin"]
    ]},
    {t: "table", title: "Combined immunodeficiency syndromes", head: ["Item", "CHH", "WAS", "Ataxia-telangiectasia", "Hyper-IgE"], rows: [
      ["Gene", "RMRP", "WAS", "ATM", "STAT3"],
      ["Inheritance", "AR", "**X-linked**", "AR", "AD (heterozygous)"],
      ["Clue", "Short limbs, sparse hair", "Eczema, small platelets", "Ataxia, high alpha-fetoprotein", "Abscess, pneumatocele"],
      ["Antibody", "Varies", "Low IgM, high IgA and IgE", "Absent IgA", "IgE above 2,000"],
      ["HSCT", "Some", "**Of choice**", "**Not used**", "Not stated"]
    ], noFolders: true, widths: [14, 20, 22, 24, 20], pad: "snug", minW: 640},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are the abscesses of Job syndrome called cold? 2. How do you tell it from severe atopic dermatitis with high IgE?", answer: "1. They lack redness and heat. STAT3 is needed to make TH17 cells, which call neutrophils to the skin. 2. By pneumatoceles, deep abscesses, coarse face, retained primary teeth and fractures."}
  ]},
  {id: "m13-s9", title: "IX. Phagocyte Dysfunction and Adhesion Deficiency", blocks: [
    {t: "prose", text: "**Neutrophils** are the first line of defense and must reach the site within the critical **2 to 4 hours** after invasion. Phagocyte disorders are **20% of all immunodeficiencies**, either of function or of production. They begin early with unusual organisms, respond poorly to treatment, and cause deep tissue infection, pneumonia, adenitis or osteomyelitis."},
    {t: "flow", title: "What each disease breaks", nodes: [
      {t: "Adhesion and migration", sub: "Leukocyte adhesion deficiency"},
      {t: "Ingestion", sub: "Phagocytosis"},
      {t: "Degranulation", sub: "Chédiak-Higashi syndrome"},
      {t: "Killing by oxygen radicals", sub: "Chronic granulomatous disease"}
    ]},
    {t: "prose", text: "Leukocyte adhesion deficiency (LAD) is a rare **autosomal recessive** disorder with recurrent bacterial and fungal infections and **poor wound healing**."},
    {t: "table", title: "Types of leukocyte adhesion deficiency", head: ["Item", "LAD-1", "LAD-2", "LAD-3"], rows: [
      ["Defect", "**CD11/CD18** integrin, chromosome 21q22.3", "Glycosylation (type IIc). CD11/CD18 normal. **Sialyl Lewis X (CD15)** absent", "Beta-1 and beta-2 integrins cannot be activated"],
      ["Unique features", "Impaired monocytes too", "Neurologic defects, craniofacial dysmorphism, **Bombay phenotype** (no ABO antigen)", "**Bleeding like Glanzmann thrombasthenia**"],
      ["Infection", "Severe", "**Milder**", "Severe"],
      ["Test", "Flow cytometry of **CD11b/CD18**", "Flow cytometry of **CD15**", "Not stated"]
    ], noFolders: true, widths: [15, 28, 31, 26], pad: "snug", minW: 600},
    {t: "prose", text: "Classic exam clue: a baby of 3 to 4 weeks with the umbilical cord still attached (delayed separation)."},
    {t: "list", items: ["**No pus forms**, and signs of inflammation may be absent, since neutrophils cannot leave the vessel.", "Pathogens: ~~Staphylococcus aureus~~, ~~Escherichia coli~~ and other gram-negatives, ~~Candida~~, ~~Aspergillus~~.", "**Gingivitis and severe periodontitis** are hallmarks."]},
    {t: "figrow", figs: [
      {slot: "m13-f5a", label: "Figure No. 5 (second)", caption: "Skin infection in LAD-1.", describes: "Dark crusts with little inflammation and no pus."},
      {slot: "m13-f5b", label: "Figure No. 5 (second)", caption: "Mouth in LAD-1.", describes: "Red, receding gums from periodontitis."}
    ]},
    {t: "prose", text: "**Treatment**: early allogeneic HSCT for severe LAD-1 and LAD-3. Prophylactic trimethoprim-sulfamethoxazole (TMP-SMX). The prognosis is poor, and severe cases may die in infancy."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is the white cell count very high in LAD? 2. Why does the cord stay on?", answer: "1. Neutrophils cannot leave the blood, so they pile up there. 2. Neutrophils are needed to dissolve the tissue at its base. It normally falls off in 1 to 2 weeks."}
  ]},
  {id: "m13-s10", title: "X. Chronic Granulomatous Disease", blocks: [
    {t: "prose", text: "In **chronic granulomatous disease (CGD)**, neutrophils and monocytes have normal chemotaxis, ingestion and degranulation, but **cannot kill catalase-positive microorganisms**. They reach the site but cannot make the oxygen metabolites that kill."},
    {t: "flow", title: "Defect in CGD", nodes: [
      {t: "Microbe ingested", sub: "Normal"},
      {t: "NADPH oxidase fails", sub: "No superoxide, no hydrogen peroxide"},
      {t: "Catalase-positive microbe", sub: "Destroys its own hydrogen peroxide"},
      {t: "Survives inside the cell", sub: "Chronic inflammation"},
      {t: "Granuloma", sub: "Hallmark"}
    ]},
    {t: "list", items: ["Rare: 4 to 5 per million. Four genes: **one X-linked, three autosomal recessive**.", "Onset in early infancy: recurrent pneumonia, lymphadenitis, abscesses, osteomyelitis at multiple sites.", "**Most common pathogen: Staphylococcus aureus.** Others: Serratia, Aspergillus, Candida, Nocardia, Salmonella.", "More than 80% have positive serology for Crohn disease.", "The X-linked **carrier state** is usually found in the mother by flow cytometry."]},
    {t: "figure", slot: "m13-f7", label: "Figure No. 7", caption: "Chronic granulomatous disease.", describes: "Top: draining nodules on the neck. Bottom: granulomas in tissue."},
    {t: "table", title: "Treatment", head: ["Treatment", "Role"], rows: [
      ["**HSCT**", "The only known cure"],
      ["Gene therapy", "Under research"],
      ["**Daily oral TMP-SMX**", "Fewer bacterial infections"],
      ["Corticosteroids", "Antral or urethral obstruction, severe granulomatous colitis"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "prose", text: "Mortality is about 2 deaths per year per 100 cases."},
    {t: "note", label: "AI explains", text: "The diagnostic test is the dihydrorhodamine (DHR) flow cytometry, which replaced the nitroblue tetrazolium test. Itraconazole and interferon-gamma are often added to TMP-SMX."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are streptococci not a problem in CGD? 2. Why suspect CGD in a child with a liver abscess? 3. Why is CGD confused with tuberculosis here?", answer: "1. They lack catalase, so the hydrogen peroxide they make is used by the neutrophil to kill them. 2. Staphylococcal liver abscess is rare in normal children. 3. Both give nodes, granulomas and chronic pneumonia, and BCG may cause disease in both settings."}
  ]},
  {id: "m13-s11", title: "XI. Chédiak-Higashi Syndrome", blocks: [
    {t: "prose", text: "**Chédiak-Higashi syndrome (CHS)** is a rare **autosomal recessive** disorder of generalized cell dysfunction with fusion of cytoplasmic granules into giant granules."},
    {t: "checks", title: "Five features", items: [
      {ic: "1", t: "Infection", sub: "Defective degranulation"},
      {ic: "2", t: "Mild bleeding", sub: "Platelet granules"},
      {ic: "3", t: "Partial oculocutaneous albinism", sub: "Light skin, silvery hair, photophobia"},
      {ic: "4", t: "Progressive peripheral neuropathy", sub: ""},
      {ic: "5", t: "Hemophagocytic lymphohistiocytosis", sub: "Life-threatening"}
    ], tone: "accent"},
    {t: "prose", text: "**Pigment is diluted** because melanosomes aggregate. {OT} Frequent infection and neuropathy are hallmarks. {OT}"},
    {t: "prose", text: "**Most life-threatening complications**: pancytopenia, and lymphohistiocytic infiltration of liver, spleen and nodes (**accelerated phase**)."},
    {t: "prose", text: "**Gold standard: Wright-stained blood film** showing large inclusions in all nucleated cells."},
    {t: "figure", slot: "m13-f9", label: "Figure No. 9", caption: "Giant inclusions in Chédiak-Higashi syndrome.", describes: "Large purple granules inside white cells and their precursors."},
    {t: "prose", text: "**Treatment**: high-dose **ascorbic acid**, 200 mg/day for infants and 2,000 mg/day for adults, restores chemotaxis, degranulation and killing. **HSCT is the only curative therapy**: it corrects the NK-cell deficiency and prevents the accelerated phase."},
    {t: "table", title: "Phagocyte disorders", head: ["Item", "LAD", "CGD", "Chédiak-Higashi"], rows: [
      ["Step that fails", "Adhesion", "**Killing**", "Degranulation"],
      ["Clue", "**Late cord separation, no pus**", "Granuloma, catalase-positive organisms", "**Silvery hair**, giant granules"],
      ["Test", "CD11b/CD18, CD15", "DHR", "Blood film"],
      ["Cure", "HSCT", "HSCT", "HSCT"]
    ], noFolders: true, widths: [18, 28, 28, 26], pad: "snug", minW: 520},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Does HSCT cure the neuropathy? 2. Why does the child bleed with a normal platelet count?", answer: "1. No. It corrects blood cells only, so neurologic decline may continue. 2. Platelet dense granules are missing, so platelets aggregate poorly."}
  ]},
  {id: "m13-s12", title: "XII. Clues to a Phagocyte Disorder", blocks: [
    {t: "table", title: "Infections and white blood cell defects", head: ["Clue", "Consider"], rows: [
      ["## Severe infection"],
      ["Cellulitis", "Neutropenia, LAD, CGD, HIES"],
      ["Colitis", "Neutropenia, CGD"],
      ["Osteomyelitis", "CGD, MSMD pathway defects"],
      ["## Recurrent infection by site"],
      ["Cutaneous", "Neutropenia, CGD, LAD, HIES"],
      ["Gums", "LAD, neutrophil motility disorders"],
      ["Upper and lower respiratory tract", "Neutropenia, HIES, functional neutrophil disorders"],
      ["Gastrointestinal tract", "CGD, MSMD pathway defects (Salmonella)"],
      ["Lymph nodes", "CGD, MSMD pathway defects (mycobacteria)"],
      ["Osteomyelitis", "CGD, MSMD"],
      ["## Specific organism"],
      ["Staphylococcus epidermidis", "Neutropenia, LAD"],
      ["Serratia marcescens, Nocardia, Burkholderia cepacia", "**CGD**"],
      ["Aspergillus", "Neutropenia, CGD, HIES"],
      ["Nontuberculous mycobacteria, BCG", "MSMD pathway defects, SCID, CGD"],
      ["Candida", "Neutropenia, CGD, MPO"],
      ["## Unusual location"],
      ["**Umbilical cord**", "**LAD**"],
      ["**Liver abscess**", "**CGD**"],
      ["Gums", "LAD, neutrophil motility disorders"]
    ], noFolders: true, widths: [46, 54], pad: "snug", paper: "slate", bookLabel: "Table 170.1", bookTitle: "Infections and White Blood Cell Defects: Features That Can Be Seen in Phagocyte Disorders", fromFig: "Figure No. 10", caption: "MSMD, mendelian susceptibility to mycobacterial disease. MPO, myeloperoxidase deficiency. The lecturer skipped this table."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What is MSMD? 2. Which organism almost names CGD by itself?", answer: "1. Defects of the interferon-gamma and IL-12 pathway. Macrophages cannot kill intracellular bacteria such as BCG and Salmonella. 2. Burkholderia cepacia or Serratia in a child without cystic fibrosis."}
  ]},
  {id: "m13-s13", title: "XIII. Leukopenia and Neutropenia", blocks: [
    {t: "prose", text: "**Leukopenia** is a low number of white cells, from few lymphocytes, granulocytes or both. Always use the normal range for age, not the range printed by the laboratory. Evaluate by history, physical examination and at least one confirmatory CBC with differential."},
    {t: "prose", text: "**Neutropenia** is a decrease in circulating segmented neutrophils and bands."},
    {t: "table", title: "Neutrophils by age", head: ["Age", "Share of white cells"], rows: [
      ["Birth", "**Predominate**, then fall rapidly in the first days"],
      ["Infancy", "20 to 30%"],
      ["5 years", "Near equal to lymphocytes"],
      ["Puberty", "70%, as in adults"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "prose", text: "Absolute neutrophil count (ANC) = total WBC x (% neutrophils + % bands), in cells/uL."},
    {t: "table", title: "Severity of neutropenia", head: ["Grade", "ANC (cells/uL)"], rows: [
      ["Mild", "1,000 to 1,500"],
      ["Moderate", "500 to 1,000"],
      ["**Severe**", "**Below 500**"],
      ["Agranulocytosis", "Below 200"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "case", label: "Question", prompt: "A child on chemotherapy has WBC of 2,000/uL, 15% neutrophils and 5% bands. What is the ANC, and what does fever mean?", answer: "ANC is 400/uL, severe neutropenia. With fever, this is **febrile neutropenia, a medical emergency**.", rationale: "2,000 x 0.20 = 400. Treat at once with broad-spectrum IV antibiotics after cultures."},
    {t: "prose", text: "Severity predicts the risk of **pyogenic infection**. Risk is low in mild to moderate neutropenia."},
    {t: "list", items: ["**Signs**: fever, aphthous stomatitis, gingivitis, cellulitis, furunculosis, colitis, sinusitis, otitis media, pneumonia, deep abscess, sepsis.", "**Pathogens**: ~~Staphylococcus aureus~~ and gram-negative bacteria.", "**Tests**: CBC with differential, marrow aspiration and biopsy for cellularity and myeloid maturation."]},
    {t: "note", label: "Source note", text: "The trans multiplies by 1,000, which applies when WBC is reported in thousands. It also says neutrophils equal leukocytes at 5 years, where lymphocytes are meant."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why may a neutropenic child have pneumonia with a clear X-ray? 2. Why never give a rectal suppository or enema in severe neutropenia?", answer: "1. Infiltrate and pus are made of neutrophils. Signs appear as counts recover. 2. It may tear mucosa and seed gut bacteria into the blood."}
  ]},
  {id: "m13-s14", title: "XIV. Neutropenia: Causes and Treatment", blocks: [
    {t: "table", title: "Acute vs chronic neutropenia", head: ["Feature", "Acute", "Chronic"], rows: [
      ["Duration (key)", "A few days", "**More than 3 months**"],
      ["Mechanism", "Rapid use of neutrophils with compromised production", "Reduced production, increased destruction, splenic sequestration"],
      ["Usual cause", "**Viruses**: influenza A and B, adenovirus, respiratory syncytial virus, enterovirus, HHV-6, measles, rubella, varicella", "Autoimmune, congenital, marrow failure"]
    ]},
    {t: "prose", text: "Infection is the most common cause. Causes are **acquired (extrinsic)** or **inherited (intrinsic)**."},
    {t: "table", title: "Acquired causes of neutropenia", head: ["Cause", "Agents or mechanism", "Associated findings"], rows: [
      ["**Infection**", "Viruses, bacteria, protozoa, rickettsia, fungi", "Redistribution to marginating pools, impaired production, accelerated destruction"],
      ["Drug-induced", "Phenothiazines, sulfonamides, anticonvulsants, penicillins, aminopyrine", "Hypersensitivity (fever, rash, nodes, hepatitis, nephritis, pneumonitis, aplastic anemia), antineutrophil antibodies"],
      ["Immune", "Alloimmune, autoimmune", "Variable arrest from metamyelocyte to segmented neutrophil"],
      ["Reticuloendothelial sequestration", "Hypersplenism", "Anemia, thrombocytopenia, neutropenia"],
      ["Marrow replacement", "Lymphoma, metastatic solid tumor", "Immature myeloid and erythroid precursors in blood"],
      ["Chemotherapy, radiation", "Suppressed myeloid production", "Marrow hypoplasia, anemia, thrombocytopenia"],
      ["Aplastic anemia", "Stem cell destruction", "Pancytopenia"],
      ["Vitamin B12 or folate deficiency", "Malnutrition, congenital deficiency", "Megaloblastic anemia, hypersegmented neutrophils"],
      ["Acute leukemia, chronic myelogenous leukemia", "Marrow replaced by malignant cells", "Pancytopenia, leukocytosis"],
      ["Myelodysplasia", "Dysplastic maturation", "Marrow hypoplasia, megaloblastoid red cell precursors, thrombocytopenia"],
      ["Prematurity below 2 kg", "Impaired myeloid proliferation, small postmitotic pool", "Maternal preeclampsia"],
      ["Chronic idiopathic", "Impaired proliferation or maturation", "None"],
      ["Paroxysmal nocturnal hemoglobinuria", "PIG-A mutation", "Pancytopenia, thrombosis"]
    ], noFolders: true, widths: [27, 35, 38], pad: "snug", minW: 620, fromFig: "Figure No. 11", caption: "From Nelson, 19th edition, 2011."},
    {t: "note", label: "Source note", text: "The trans prints HPV6, which should be human herpesvirus 6 (HHV-6). The picture lists thrombocytosis with chemotherapy, where thrombocytopenia is expected."},
    {t: "table", title: "Treatment of neutropenia", head: ["Situation", "Treatment"], rows: [
      ["Benign, no infection", "None"],
      ["Mild to moderate", "Oral antibiotics"],
      ["**Severe, or invasive or life-threatening infection**", "**Broad-spectrum IV antibiotics**"],
      ["Severe chronic", "Dictated by clinical picture"],
      ["**Granulocyte colony-stimulating factor (G-CSF)** SC", "2 to 5 mcg/kg/day for idiopathic or autoimmune. 5 to 100 mcg/kg/day for severe congenital neutropenia"]
    ], noFolders: true, widths: [44, 56], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is a mild neutropenia in a well child with a cold usually ignored? 2. What inherited pattern gives fever and mouth ulcers every 21 days?", answer: "1. Viral neutropenia recovers in 1 to 2 weeks. Repeat the CBC. 2. Cyclic neutropenia. Test the CBC two to three times a week for 6 weeks."}
  ]},
  {id: "m13-s15", title: "XV. Lymphopenia", blocks: [
    {t: "prose", text: "Absolute lymphocyte count (ALC) = total WBC x % lymphocytes."},
    {t: "table", title: "Definition of lymphopenia", head: ["Age", "ALC"], rows: [
      ["**Below 12 months**", "**Below 3,000 cells/uL**"],
      ["Older children and adults", "Below 1,000 cells/uL"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "table", title: "Causes of lymphocytopenia", head: ["Group", "Causes"], rows: [
      ["## Acquired"],
      ["Infectious diseases", "AIDS, hepatitis, influenza, sepsis, tuberculosis, typhoid"],
      ["Iatrogenic", "Corticosteroids, cytotoxic chemotherapy, high-dose PUVA, immunosuppressive therapy, radiation, thoracic duct drainage"],
      ["Systemic diseases", "Hodgkin disease, lupus erythematosus, myasthenia gravis, protein-losing enteropathy, renal failure, sarcoidosis"],
      ["Other", "Aplastic anemia, dietary deficiencies, thermal injury"],
      ["## Inherited"],
      ["Aplasia of lymphopoietic stem cells", "Cartilage-hair hypoplasia, ataxia-telangiectasia, SCID, thymoma, Wiskott-Aldrich syndrome"]
    ], noFolders: true, widths: [34, 66], pad: "snug", paper: "slate", bookLabel: "Table 157.7", bookTitle: "Causes of Lymphocytopenia", fromFig: "Figure No. 12", caption: "PUVA, psoralen and ultraviolet A irradiation."},
    {t: "note", label: "AI explains", text: "M11 used 2,500 cells/uL as the red flag in infants, and this lecture uses 3,000. Both are screening cutoffs from different references, so follow the number of the lecture being tested."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does a steroid dose lower lymphocytes in hours? 2. Infant ALC is 2,800 with thrush. What next?", answer: "1. They move from blood to tissue and marrow, and some undergo apoptosis. 2. It is low for age. Request CD3, CD4, CD8, CD19 and NK counts."}
  ]},
  {id: "m13-s16", title: "XVI. Leukocytosis", blocks: [
    {t: "prose", text: "**Leukocytosis** is a total WBC more than 2 SD above the mean for age. Take the mean and SD from the Harriet Lane Handbook, multiply the SD by 2 and add it to the mean. It is most often due to neutrophils. Malignancy (leukemia, lymphoma) is the primary concern."},
    {t: "table", title: "Leukemoid reaction vs leukemia", head: ["Feature", "Leukemoid reaction", "Leukemia"], rows: [
      ["Cause (key)", "**Not malignant**: sepsis, severe bacterial infection", "Malignant clone"],
      ["WBC", "**Above 50,000 cells/uL**", "Low, normal or high"],
      ["Cells", "Mature neutrophils, left shift", "**Blasts**"]
    ]},
    {t: "table", title: "High counts by cell", head: ["Cell", "Cutoff", "Causes"], rows: [
      ["**Neutrophilia**", "2 SD above mean for age", "**Acute**: bacterial infection, surgery, stress, drugs (epinephrine, corticosteroids, growth factors). **Chronic**: inflammation, tuberculosis, stress, drugs. **Lifelong**: congenital asplenia, hereditary"],
      ["**Lymphocytosis**", "Age-based", "**Acute viral illness** (viral hepatitis, cytomegalovirus). Sustained: tuberculosis, brucellosis. **Atypical** (large, vacuolated): **infectious mononucleosis**, cytomegalovirus, hepatitis"],
      ["**Eosinophilia**", "**Above 1,500 cells/uL**", "Mostly reactive: **parasites**, allergy, connective tissue, lung and skin disease. Persistent: may herald malignancy"],
      ["**Basophilia**", "**Above 120 cells/uL**", "Hypersensitivity. **Chronic myeloid leukemia**"]
    ], noFolders: true, widths: [19, 22, 59], pad: "snug", minW: 560},
    {t: "prose", text: "Neutrophilia comes from changes in marrow production, migration into the circulation, or destruction."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does epinephrine raise the neutrophil count in minutes? 2. What one count should follow persistent eosinophilia in the Philippines?", answer: "1. It frees neutrophils that were stuck to vessel walls (demargination). 2. Stool examination for ova, since soil-transmitted helminths are common. Then look further if treatment fails."}
  ]},
  {id: "m13-s17", title: "XVII. Complement: Pathways and Classical Defects", blocks: [
    {t: "figure", slot: "m13-f13", label: "Figure No. 13", caption: "The complement system.", describes: "Classical, lectin and alternative pathways meet at C3 and end in C5b-9."},
    {t: "table", title: "Complement pathways", head: ["Pathway", "Components", "Defects"], rows: [
      ["**Classical**", "C1, C4, C2, C3", "C1q, C3 deficiency"],
      ["**Alternative**", "Factors B, D, properdin (P)", "Properdin, factor D, factor B"],
      ["**Terminal**", "C5 to C9: **membrane attack complex (MAC)**", "C5 to C9"],
      ["**Regulation**", "C1 inhibitor", "**Hereditary angioedema**"]
    ], noFolders: true, widths: [22, 40, 38], pad: "snug"},
    {t: "table", title: "Naming of complement", head: ["Rule", "Example"], rows: [
      ["Classical: C and a number", "C1, C2, C4"],
      ["Alternative: letters", "B, P, D"],
      ["Factors", "Factor B, factor D"],
      ["Activated: a bar over the name", "C4bC2a"],
      ["Cleavage fragment: small letter", "C3a, C3b"],
      ["Cell membrane receptor", "CR1, CR2, CR3, CR4"]
    ], noFolders: true, widths: [56, 44], pad: "snug"},
    {t: "table", title: "C1q vs C3 deficiency", head: ["Feature", "C1q", "C3"], rows: [
      ["Main disease (key)", "**Systemic lupus erythematosus (SLE)**", "**Severe early pyogenic infection**"],
      ["Mechanism", "Poor clearance of apoptotic debris, impaired B-cell tolerance", "No opsonization, immune complexes not solubilized"],
      ["Others", "SLE-like syndrome without typical serology, chronic rash with vasculitis, membranoproliferative glomerulonephritis (MPGN), septicemia, meningitis", "Pneumonia, meningitis, osteomyelitis, bacteremia by ~~H. influenzae~~ and ~~N. meningitidis~~. MPGN in 30%. Vasculitic rash during infection, transient serum sickness-like symptoms"]
    ]},
    {t: "prose", text: "C1q and C3 deficiencies are the most common according to the lecture."},
    {t: "note", label: "AI suggests", text: "Most references name C2 deficiency as the most common inherited classical defect in people of European descent."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does losing C1q cause lupus? 2. Why is C3 deficiency the worst?", answer: "1. Dying cells are not cleared, so their DNA and nuclear proteins stay long enough to be attacked. 2. All pathways meet at C3, so opsonization, inflammation and the MAC are all lost."}
  ]},
  {id: "m13-s18", title: "XVIII. Terminal, Alternative and Regulatory Defects", blocks: [
    {t: "prose", text: "**Terminal components (C5 to C9)** form the MAC. Deficiency markedly raises **meningococcal sepsis or meningitis**, with onset at about 17 years. Disseminated ~~Neisseria gonorrhoeae~~ infection also occurs. SLE is rare. Early vaccination may change the serotypes seen."},
    {t: "table", title: "Alternative pathway defects", head: ["Defect", "Points"], rows: [
      ["**Properdin**", "**The only X-linked complement deficiency.** Properdin stabilizes the alternative pathway convertases. Neisseria infection, **high fatality** in meningococcal disease"],
      ["**Factor D and factor B**", "Neisseria and systemic streptococcal infection. Gain of function in factor B: atypical hemolytic uremic syndrome (aHUS)"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "head", text: "Hereditary angioedema", lvl: 1},
    {t: "prose", text: "**Recurrent angioedema without wheals.** **Autosomal dominant** deficiency of C1 esterase inhibitor (C1 INH), in 1 in 50,000."},
    {t: "flow", title: "Hereditary angioedema", nodes: [
      {t: "C1 INH deficient", sub: "Kallikrein uncontrolled"},
      {t: "Bradykinin rises", sub: "After trauma"},
      {t: "Vessels leak", sub: "No histamine"},
      {t: "Swelling without wheals", sub: "Face, gut, larynx"}
    ]},
    {t: "prose", text: "**Treatment**: avoid triggers, usually **trauma**. Infusion of **C1 INH** blocks bradykinin production."},
    {t: "table", title: "Allergic vs hereditary angioedema", head: ["Feature", "Allergic", "Hereditary"], rows: [
      ["Mediator (key)", "**Histamine**", "**Bradykinin**"],
      ["Wheals", "Present", "**Absent**"],
      ["Response to epinephrine, antihistamine", "Good", "**Poor**"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What screening test is used for hereditary angioedema? 2. Why ask about dental work in hereditary angioedema?", answer: "1. C4, which is low even between attacks. C1 INH level and function confirm. 2. Minor trauma may cause laryngeal swelling. Give C1 INH before the procedure."}
  ]},
  {id: "m13-s19", title: "XIX. Complement: Evaluation and Treatment", blocks: [
    {t: "prose", text: "Suspect an inherited complement deficiency with recurrent pyogenic infection, early autoimmune disease, disseminated Neisseria infection, or a family history."},
    {t: "prose", text: "**CH50 (total hemolytic complement)** screens the classical pathway. It depends on all 11 components of the classical pathway and MAC, which lyse antibody-coated **sheep red cells**. **AH50** screens the alternative pathway."},
    {t: "table", title: "Reading CH50 and AH50", head: ["CH50", "AH50", "Suspect"], rows: [
      ["Normal", "Normal", "No deficiency, or lectin pathway: MBL or MASP"],
      ["**Normal**", "**Below 5%**", "**Factor B, D or P (properdin)**"],
      ["**Below 5%**", "**Normal**", "**C1q, C1r, C1s, C2 or C4**"],
      ["**Below 5%**", "**Below 5%**", "C3, C5, C6, C7, C8, factor H or I"]
    ], noFolders: true, widths: [22, 22, 56], pad: "snug", fromFig: "Figure No. 14"},
    {t: "prose", text: "MBL is mannose-binding lectin, and MASP is MBL-associated serine protease. In deficiency of **C1 to C8, CH50 is 0**. In **C9** deficiency, CH50 is about **half of normal**."},
    {t: "note", label: "Source note", text: "The footnote of Figure No. 14 gives up to 30% of normal CH50 for C9 deficiency, while the text says half."},
    {t: "prose", text: "**Treatment**: no specific therapy. Protect from complications. **Immunize the patient and close contacts** against H. influenzae, S. pneumoniae and N. meningitidis."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does an improperly handled sample give a low CH50? 2. Both CH50 and AH50 are low in a girl with nephritis. Must it be inherited?", answer: "1. Complement breaks down at room temperature. Repeat with a sample kept on ice before labeling a child. 2. No. Active lupus or post-streptococcal nephritis consumes C3. Repeat after recovery."}
  ]},
  {id: "m13-final", title: "XX. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["SCID: no T or B function, low lymphocytes, no thymus; HSCT before infection gives 95% survival.", "CD132 is X-linked and most common; ADA is next.", "Wiskott-Aldrich: eczema, small platelets, infection, low IgM; HSCT.", "Ataxia-telangiectasia: ataxia first, high alpha-fetoprotein, no IgA, no radiation, no HSCT.", "Hyper-IgE: STAT3, abscesses, pneumatoceles, IgE above 2,000.", "LAD: late cord, no pus. CGD: catalase-positive, granuloma. Chédiak-Higashi: silvery hair, giant granules.", "ANC below 500 is severe; fever makes it an emergency.", "C1q gives lupus, C3 pyogenic infection, C5 to C9 Neisseria.", "CH50 classical, AH50 alternative, both low means C3 or terminal."]}
  ]}
], summary: ["## I. Overview", "Severe, recurrent, unusual, opportunistic", "## II. SCID genes", "CD132 → X-linked, 45.8%", "ADA → 15.7%, toxic purines", "## III. SCID care", "Emergency", "Live vaccine, plain blood → danger", "AK2 → deaf", "## IV. Combined", "T function low, not absent", "Severe varicella", "## V. CHH", "Amish, Finnish → RMRP", "Short limbs, sparse hair, Hirschsprung", "## VI. WAS", "Eczema, purpura, infection", "IgM low, IgA and IgE high", "## VII. Ataxia-telangiectasia", "ATM → DNA repair", "Ataxia at 1 year, vessels at 3 to 6", "No HSCT", "## VIII. Hyper-IgE", "Job → STAT3", "Lungs full of holes", "## IX. LAD", "1 → CD18, 2 → CD15, 3 → bleeds", "Cord still on at 3 to 4 weeks", "## X. CGD", "NADPH oxidase → no killing", "S. aureus most common", "## XI. CHS", "Vitamin C 200 mg infants, 2,000 mg adults", "Wright stain → giant inclusions", "## XII. Clues", "Liver abscess → CGD", "Umbilical cord → LAD", "## XIII. Neutropenia", "Severe → below 500", "Equal to lymphocytes at 5 years", "## XIV. Causes", "Infection → most common", "Chronic → over 3 months", "## XV. Lymphopenia", "Infant below 3,000", "Older below 1,000", "## XVI. Leukocytosis", "Leukemoid → above 50,000", "Eosinophil 1,500, basophil 120", "## XVII. Classical", "C1q → lupus", "C3 → pyogenic", "## XVIII. Others", "Properdin → X-linked", "C1 INH → angioedema without wheals", "## XIX. Tests", "CH50 zero → C1 to C8", "Vaccinate patient and contacts", "## Commonly confused", "WAS platelets are small, ITP platelets are large", "LAD has no pus, CGD has abscess and granuloma", "SCID lacks T function, combined type has some"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "Which defect underlies hyper-IgM syndrome?", lvl: 1, opts: ["Respiratory burst", "Class switching", "Leukocyte extravasation", "Membrane attack complex"], a: 1, r: "A **B-cell** defect. (Sec. I)", w: ["Chronic granulomatous disease.", "", "LAD.", "C5 to C9."]},
    {q: "What is the most common genetic type of SCID?", lvl: 1, opts: ["Common gamma chain defect", "Adenosine deaminase deficiency", "RAG1 or RAG2 deficiency", "Adenylate kinase 2 deficiency"], a: 0, r: "**X-linked**, 45.8%. (Sec. II)", w: ["", "Second, 15.7%.", "4.6%.", "Rare, with deafness."]},
    {q: "What is the survival of SCID if HSCT is done before infection?", lvl: 1, opts: ["20%", "50%", "95%", "70%"], a: 2, r: "So **early** diagnosis matters. (Sec. III)", w: ["Too low.", "Too low.", "", "Too low."]},
    {q: "Which clue suggests adenylate kinase 2 deficiency?", lvl: 2, opts: ["Sparse hair", "Deafness", "Conotruncal defect", "Red peeling skin"], a: 1, r: "With **reticular dysgenesis**. (Sec. III)", w: ["CHH.", "", "DiGeorge syndrome.", "Omenn syndrome."]},
    {q: "How does combined immunodeficiency differ from SCID?", lvl: 1, opts: ["B cells are always normal", "T-cell function is low", "It appears only in adults", "The thymus is always enlarged"], a: 1, r: "It is not **absent**. (Sec. IV)", w: ["Not required.", "", "It begins in childhood.", "It is small."]},
    {q: "Which disorder is associated with cartilage-hair hypoplasia?", lvl: 2, opts: ["Hirschsprung disease", "Meckel diverticulum", "Pyloric stenosis", "Intussusception"], a: 0, r: "Also **anemia** and malignancy. (Sec. V)", w: ["", "Not linked.", "Not linked.", "Not linked."]},
    {q: "Which immunoglobulin is low in Wiskott-Aldrich syndrome?", lvl: 1, opts: ["IgA", "IgE", "IgG", "IgM"], a: 3, r: "**IgA and IgE** are high. (Sec. VI)", w: ["High.", "High.", "Normal or slightly low.", ""]},
    {q: "Which test is elevated in ataxia-telangiectasia?", lvl: 1, opts: ["Serum tryptase", "Total hemolytic complement", "Alpha-fetoprotein", "Serum IgA and IgE"], a: 2, r: "**IgA** is often absent. (Sec. VII)", w: ["Mast cell release.", "Not related.", "", "These are low."]},
    {q: "Which gene is mutated in Job syndrome?", lvl: 1, opts: ["STAT3", "ATM", "RMRP", "CD132"], a: 0, r: "With IgE above **2,000 IU**. (Sec. VIII)", w: ["", "Ataxia-telangiectasia.", "CHH.", "X-linked SCID."]},
    {q: "Which marker is absent in LAD-2?", lvl: 2, opts: ["CD11b/CD18", "GPIIb/IIIa on platelets", "CD19 and CD20", "Sialyl Lewis X (CD15)"], a: 3, r: "**CD11/CD18** is normal. (Sec. IX)", w: ["LAD-1.", "Glanzmann thrombasthenia.", "B-cell markers.", ""]},
    {q: "Which organisms escape killing in chronic granulomatous disease?", lvl: 1, opts: ["Catalase-negative", "Encapsulated only", "Catalase-positive", "Only viruses"], a: 2, r: "Such as **S. aureus**. (Sec. X)", w: ["They supply hydrogen peroxide.", "Antibody or complement defect.", "", "T-cell defect."]},
    {q: "What is the gold standard for Chédiak-Higashi syndrome?", lvl: 1, opts: ["Dihydrorhodamine flow cytometry", "CD18 flow cytometry", "Wright-stained blood film", "Serum immunoglobulin levels"], a: 2, r: "Shows **giant inclusions**. (Sec. XI)", w: ["CGD.", "LAD-1.", "", "Not diagnostic."]},
    {q: "Which infection site points to LAD?", lvl: 2, opts: ["Umbilical cord", "Liver", "Bone", "Colon"], a: 0, r: "With **delayed separation**. (Sec. XII)", w: ["", "CGD.", "CGD, MSMD.", "Neutropenia, CGD."]},
    {q: "Which ANC is severe neutropenia?", lvl: 1, opts: ["Below 500/uL", "Below 1,000/uL", "Below 1,500/uL", "Below 2,500/uL"], a: 0, r: "**Agranulocytosis** is below 200. (Sec. XIII)", w: ["", "Moderate starts here.", "Mild.", "Not neutropenia."]},
    {q: "What is the most common cause of acquired neutropenia?", lvl: 1, opts: ["Leukemia", "Vitamin B12 deficiency", "Infection", "Hypersplenism"], a: 2, r: "Mostly **viral** in children. (Sec. XIV)", w: ["Less common.", "Less common.", "", "Less common."]},
    {q: "What ALC defines lymphopenia in an infant?", lvl: 1, opts: ["Below 500/uL", "Below 3,000/uL", "Below 1,000/uL", "Below 8,000/uL"], a: 1, r: "In older children, below 1,000. (Sec. XV)", w: ["ANC cutoff.", "", "Older children and adults.", "Would include normal infants."]},
    {q: "Which leukemia is typical with basophilia?", lvl: 1, opts: ["Acute lymphoblastic leukemia", "Chronic myeloid leukemia", "Juvenile myelomonocytic leukemia", "Acute promyelocytic leukemia"], a: 1, r: "Cutoff is 120 cells/uL. (Sec. XVI)", w: ["Not typical.", "", "Monocytes.", "DIC."]},
    {q: "Which disease is typical of C1q deficiency?", lvl: 1, opts: ["Lupus", "Gonococcal arthritis", "Angioedema", "Atypical HUS"], a: 0, r: "**Apoptotic debris** is not cleared. (Sec. XVII)", w: ["", "Terminal components.", "C1 inhibitor.", "Factor B."]},
    {q: "Which complement deficiency is X-linked?", lvl: 2, opts: ["Factor D", "C1 inhibitor", "Properdin", "C3"], a: 2, r: "**High fatality** in meningococcal disease. (Sec. XVIII)", w: ["Not X-linked.", "Autosomal dominant.", "", "Autosomal recessive."]},
    {q: "What is CH50 in C9 deficiency?", lvl: 2, opts: ["Zero", "Twice the normal value", "About half normal", "Exactly normal"], a: 2, r: "In **C1 to C8** deficiency it is 0. (Sec. XIX)", w: ["C1 to C8.", "Not in deficiency.", "", "It is reduced."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A 4-month-old has had pneumonia monthly, thrush and disseminated BCG disease. Two brothers died in infancy. Lymphocytes are 700. What is the definitive treatment?", lvl: 3, opts: ["Stem cell transplantation", "Monthly immunoglobulin only", "Long-term cotrimoxazole only", "Thymic tissue transplantation"], a: 0, r: "**SCID**, probably X-linked. (Sec. III)", w: ["", "Supportive.", "Supportive.", "For complete DiGeorge syndrome."]},
    {q: "This infant needs a transfusion. Which red cells are safe?", lvl: 4, opts: ["Fresh, from the mother", "Washed only, not irradiated", "Any type O whole blood", "Irradiated, CMV-negative"], a: 3, r: "Prevents **graft-versus-host disease** and CMV. (Sec. III)", w: ["Living lymphocytes.", "Lymphocytes remain.", "Living lymphocytes.", ""]},
    {q: "A 9-month-old boy bled for days after circumcision and has eczema and pneumococcal otitis. Platelets are 25,000 and small. What is the treatment of choice?", lvl: 3, opts: ["High-dose IVIG", "Splenectomy at once", "Stem cell transplantation", "Oral prednisone"], a: 2, r: "**Wiskott-Aldrich syndrome**. (Sec. VI)", w: ["For immune thrombocytopenia.", "Raises the risk of sepsis.", "", "Does not correct the gene."]},
    {q: "A 4-year-old has an unsteady gait since learning to walk, sinusitis and dilated vessels on the conjunctivae. Which imaging should be avoided?", lvl: 3, opts: ["Ultrasound", "CT scan", "MRI of the brain", "Echocardiography"], a: 1, r: "Cells cannot repair **radiation** damage. (Sec. VII)", w: ["No radiation.", "", "No radiation.", "No radiation."]},
    {q: "A 7-year-old has boils since infancy, a coarse face and a chest X-ray full of cysts. Which result do you expect?", lvl: 3, opts: ["Absent IgA and IgG2", "IgE above 2,000 IU", "Low IgM, small platelets", "Giant granules in neutrophils"], a: 1, r: "**Hyper-IgE syndrome**. (Sec. VIII)", w: ["Ataxia-telangiectasia.", "", "Wiskott-Aldrich.", "Chédiak-Higashi."]},
    {q: "A 4-week-old still has the cord attached, with redness but no pus. WBC is 60,000, mostly neutrophils. What test confirms?", lvl: 3, opts: ["CD11b/CD18 flow cytometry", "CD19 enumeration", "Dihydrorhodamine test", "Bone marrow karyotype"], a: 0, r: "**LAD-1**. (Sec. IX)", w: ["", "B cells.", "CGD.", "Leukemia."]},
    {q: "A 3-year-old boy has a staphylococcal liver abscess, draining neck nodes and past Serratia osteomyelitis. Which step fails?", lvl: 3, opts: ["Adhesion to endothelium", "Fusion of normal granules", "Respiratory burst", "Antibody production"], a: 2, r: "NADPH oxidase defect. (Sec. X)", w: ["LAD.", "Chédiak-Higashi.", "", "B-cell defect."]},
    {q: "A 6-year-old on chemotherapy has 38.8°C and looks well. WBC is 1,000/uL with 20% neutrophils and 10% bands. What do you do?", lvl: 4, opts: ["Send home on paracetamol", "Give oral amoxicillin at home", "Admit, start IV antibiotics", "Wait for the culture result"], a: 2, r: "ANC is 300: febrile neutropenia. (Sec. XIII)", w: ["Dangerous.", "For mild neutropenia.", "", "Do not delay treatment."]},
    {q: "A 17-year-old has a second episode of meningococcal meningitis. C3 is normal. Which component is likely deficient?", lvl: 3, opts: ["C1q", "C5 to C9", "C1 inhibitor", "C2 or C4"], a: 1, r: "The **membrane attack complex**. (Sec. XVIII)", w: ["Lupus.", "", "Angioedema.", "Autoimmune disease."]},
    {q: "A teen has recurrent swelling of the lips and hands after minor trauma, without itch or wheals. Epinephrine does not help. Which mediator is at work?", lvl: 3, opts: ["Histamine", "Leukotriene C4", "Tryptase", "Bradykinin"], a: 3, r: "**C1 INH** deficiency. (Sec. XVIII)", w: ["Would give wheals.", "Bronchospasm.", "Mast cell marker.", ""]},
    {q: "A 2-year-old with short limbs, fine sparse hair and hands that bend back has severe varicella and had a colectomy for aganglionosis. Which gene is affected?", lvl: 3, opts: ["FGFR3", "STAT3", "WAS", "RMRP"], a: 3, r: "**Cartilage-hair hypoplasia**. (Sec. V)", w: ["Achondroplasia, with normal immunity.", "Hyper-IgE syndrome.", "Eczema and small platelets.", ""]},
    {q: "A 3-year-old with silvery hair and past skin infections now has fever, pancytopenia and a large liver and spleen. What is happening?", lvl: 3, opts: ["Graft-versus-host disease", "Omenn syndrome", "Acute febrile neutropenia alone", "Accelerated phase"], a: 3, r: "Lymphohistiocytic infiltration in **Chédiak-Higashi syndrome**. (Sec. XI)", w: ["No transplant or transfusion.", "Red peeling skin in infancy.", "Does not explain the organomegaly.", ""]},
    {q: "A 5-year-old with sepsis has WBC of 58,000 with mature neutrophils and bands. The smear shows no blasts. What is this?", lvl: 3, opts: ["Chronic myeloid leukemia", "Acute lymphoblastic leukemia", "Leukemoid reaction", "Leukocyte adhesion deficiency"], a: 2, r: "Above 50,000 without malignancy. (Sec. XVI)", w: ["Basophilia is expected.", "Blasts are expected.", "", "Would begin in infancy."]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "Why does CD132 deficiency spare B-cell numbers?", lvl: 3, opts: ["The mother supplies the B cells", "B cells carry a second CD132 gene", "B cells mature without IL-7", "CD132 is found only in the thymus"], a: 2, r: "Pattern: mechanism. T-negative, **B-positive** SCID. (Sec. II)", w: ["T cells may be maternal.", "Not so.", "", "It is on many cells."]},
    {q: "In which disease is HSCT NOT used?", lvl: 3, opts: ["Chédiak-Higashi syndrome", "Wiskott-Aldrich syndrome", "Ataxia-telangiectasia", "Chronic granulomatous disease"], a: 2, r: "Pattern: NOT item. **Cerebellum** is not repaired. (Sec. VII)", w: ["The only cure.", "Of choice.", "", "The only cure."]},
    {q: "What daily dose of ascorbic acid is given to an infant with Chédiak-Higashi syndrome?", lvl: 3, opts: ["200 mg", "20 mg", "500 mg", "2,000 mg"], a: 0, r: "Pattern: guideline number. Adults: 2,000 mg. (Sec. XI)", w: ["", "Too low.", "Not the stated dose.", "Adult dose."]},
    {q: "A 5-month-old has WBC of 7,000/uL with 30% lymphocytes. Compute the ALC and interpret.", lvl: 3, opts: ["2,100, low", "2,100, normal", "4,900, normal", "210, very low"], a: 0, r: "Pattern: calculation. Below 3,000 in infants. (Sec. XV)", w: ["", "Normal only in older children.", "Used the other 70%.", "Decimal error."]},
    {q: "Mean WBC for age is 10,000 with an SD of 2,500. Above which value is leukocytosis?", lvl: 3, opts: ["12,500", "17,500", "50,000", "15,000"], a: 3, r: "Pattern: calculation. Mean plus **2 SD**. (Sec. XVI)", w: ["1 SD.", "3 SD.", "Leukemoid reaction.", ""]},
    {q: "CH50 is normal and AH50 is below 5% in a boy with fulminant meningococcemia. What is deficient?", lvl: 4, opts: ["C2", "Properdin", "C3", "C7"], a: 1, r: "Pattern: test pair. **Alternative** pathway. (Sec. XIX)", w: ["Low CH50, normal AH50.", "", "Both low.", "Both low."]},
    {q: "Serial patient: his healthy brother and housemates ask what they should receive. What is best?", lvl: 4, opts: ["Weekly fresh frozen plasma", "Meningococcal vaccination", "Lifelong oral prednisone", "Stem cell transplantation"], a: 1, r: "Pattern: contacts too. Also **H. influenzae** and pneumococcus. (Sec. XIX)", w: ["Not indicated.", "", "Not indicated.", "Not for complement defects."]},
    {q: "All are true of LAD EXCEPT:", lvl: 4, opts: ["Abundant pus at infected sites", "Severe periodontitis in survivors", "Delayed separation of the umbilical cord", "High white cell count in the blood"], a: 0, r: "Pattern: NOT item. **No pus** forms. (Sec. IX)", w: ["", "A hallmark.", "A classic clue.", "Neutrophils cannot leave."]},
    {q: "A 10-kg child with severe congenital neutropenia starts G-CSF at 5 mcg/kg/day. What is the daily dose?", lvl: 3, opts: ["5 mcg", "20 mcg", "1,000 mcg", "50 mcg"], a: 3, r: "Pattern: calculation. 5 x 10. (Sec. XIV)", w: ["Forgot the weight.", "Used 2 mcg/kg.", "Used the maximum of 100 mcg/kg.", ""]}
  ]}
], match: [
  {id: "m13-match1", title: "Syndrome and gene", left: "Syndrome", right: "Gene", pairs: [
    ["Hyper-IgE syndrome", "STAT3"],
    ["Ataxia-telangiectasia", "ATM"],
    ["Cartilage-hair hypoplasia", "RMRP"],
    ["X-linked SCID", "CD132"],
    ["Wiskott-Aldrich syndrome", "WAS"]
  ], extra: ["RAG1"]},
  {id: "m13-match2", title: "Disease and clue", left: "Disease", right: "Clue", pairs: [
    ["LAD-2", "Bombay phenotype"],
    ["LAD-3", "Bleeding like Glanzmann"],
    ["AK2 deficiency", "Deafness"],
    ["ADA deficiency", "Pulmonary alveolar proteinosis"],
    ["Chédiak-Higashi", "Giant granules"]
  ], extra: ["Hirschsprung disease"]},
  {id: "m13-match3", title: "Complement defect and disease", left: "Defect", right: "Disease", pairs: [
    ["C1q", "Lupus"],
    ["C3", "Early pyogenic infection"],
    ["C5 to C9", "Meningococcal sepsis at 17 years"],
    ["C1 inhibitor", "Angioedema without wheals"],
    ["Factor B, gain of function", "Atypical hemolytic uremic syndrome"]
  ], extra: ["Chronic granulomatous disease"]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m13", value: {title: "M13 · Immunodeficiencies", tables: [
  {title: "Syndrome and gene", head: ["Syndrome", "Gene", "Clue"], rows: [
    ["X-linked SCID", "CD132", "No T cells"],
    ["CHH", "RMRP", "Short limbs"],
    ["WAS", "WAS", "Small platelets"],
    ["Ataxia-telangiectasia", "ATM", "Alpha-fetoprotein"],
    ["Hyper-IgE", "STAT3", "Pneumatocele"]
  ]},
  {title: "Phagocyte defects", head: ["Disease", "Fails", "Clue"], rows: [
    ["LAD", "Adhesion", "Late cord"],
    ["CGD", "Killing", "Granuloma"],
    ["Chédiak-Higashi", "Degranulation", "Silvery hair"]
  ]},
  {title: "ANC", head: ["Grade", "Cells/uL"], rows: [
    ["Mild", "1,000 to 1,500"],
    ["Moderate", "500 to 1,000"],
    ["Severe", "Below 500"],
    ["Agranulocytosis", "Below 200"]
  ]},
  {title: "CH50 and AH50", head: ["CH50", "AH50", "Suspect"], rows: [
    ["Normal", "Low", "B, D, P"],
    ["Low", "Normal", "C1, C2, C4"],
    ["Low", "Low", "C3, C5 to C8"]
  ]},
  {title: "Role of HSCT", head: ["Disease", "HSCT"], rows: [
    ["SCID", "Only definitive treatment"],
    ["WAS", "Of choice"],
    ["LAD-1, LAD-3", "Of choice if severe"],
    ["CGD", "Only cure"],
    ["Chédiak-Higashi", "Only cure"],
    ["Ataxia-telangiectasia", "Not used"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
