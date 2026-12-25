// PED20 M16.2 · Pediatric Therapeutics 2
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m16.2", short: "M16.2 · Pediatric Therapeutics 2", meta: "Module 16.2 · Dr. Brian Tiopengco · October 15, 2026", look: "vivid", sections: [
  {id: "m16.2-s1", title: "I. Overview of Adverse Drug Reactions", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Tiopengco, NEOFAX 26th edition and the Harriet Lane Handbook, as cited in the trans. Pictures of tables were typed out. The product photos in Figure No. 7 were left out and their strengths were put in a table."},
    {t: "prose", text: "**Adverse drug reactions (ADR)** occur almost daily, harm quality of life and cause considerable morbidity and mortality. They are **under-reported and under-recognized**, since some mimic natural disease."},
    {t: "table", title: "How common are ADRs?", head: ["Measure", "Share"], rows: [
      ["**Hospital admissions caused by an ADR**", "About 5%"],
      ["**Inpatients with at least one ADR**", "**10 to 20%**"],
      ["**Deaths among hospitalized patients**", "**0.1 to 0.3%**"]
    ], noFolders: true, widths: [64, 36], pad: "snug", caption: "From older studies (Pirmohamed 1998, Lazarou 1998, Lundkvist 2004, Kongkaew 2008), with the trend unchanged."},
    {t: "prose", text: "Some are minor and settle on their own: **tremor and palpitation from salbutamol** resolve minutes to hours after nebulization."},
    {t: "flow", title: "A mild sign that turned serious: low-dose methotrexate", nodes: [
      {t: "Itchy scalp", sub: "Shampoo is changed"},
      {t: "Oral mucositis", sub: "Mistaken for singaw"},
      {t: "Skin lesions", sub: "Days later"},
      {t: "Systemic toxicity", sub: "Renal injury, pancytopenia"}
    ]},
    {t: "prose", text: "**Lesson**: ADRs often start mild and are not taken seriously, so the patient comes late."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are ADRs missed? 2. Why does methotrexate hit the mouth first?", answer: "1. A rash, vomiting or fever looks like the disease itself. Ask what drug was started and when. 2. It blocks folate, and the mucosa divides fast."}
  ]},
  {id: "m16.2-s2", title: "II. Adverse Drug Event vs Adverse Drug Reaction", blocks: [
    {t: "list", items: ["**Adverse drug event (ADE)**: any untoward medical occurrence **during treatment** with a drug, which does not necessarily have a causal relationship with it (WHO 2005).", "**Adverse drug reaction (ADR)**: a response that is **noxious and unintended**, at **doses normally used** for prophylaxis, diagnosis, therapy or modification of physiologic function (WHO 2005)."]},
    {t: "table", title: "ADE vs ADR", head: ["Feature", "ADE", "ADR"], rows: [
      ["Cause (key)", "May be unrelated to the drug", "**Directly attributed** to the drug and its properties"],
      ["Dose and use", "May include inappropriate use or **medication error**", "**Appropriate** dose, route and indication"],
      ["Example", "Toothache or athlete's foot 24 hours after salbutamol", "Tachycardia after salbutamol"],
      ["Relationship", "The wider group", "**A type of ADE**"]
    ]},
    {t: "prose", text: "If the reaction follows a dose **greater than recommended**, call it **toxicity**, not an ADR."},
    {t: "prose", text: "A **medication error** (NCC MERP) is any **preventable event** that may cause inappropriate use or patient harm while the drug is in the control of the health professional, patient or consumer."},
    {t: "head", text: "Other definitions", lvl: 1},
    {t: "list", items: ["**ASHP 1995**: an unexpected, unintended, undesired or excessive response that needs the drug **stopped, changed or its dose modified** (beyond minor changes), causes **admission or a longer stay**, needs supportive treatment, complicates diagnosis, worsens prognosis, or causes harm, disability or death.", "**Edwards 2000**: an appreciably harmful or unpleasant reaction that **predicts hazard from future use**, and warrants prevention, treatment, a dose change or withdrawal."]},
    {t: "prose", text: "**Common theme**: the reaction is **undesired and unintended**. Finding, managing and preventing it is an often overlooked goal of therapy."},
    {t: "case", label: "Question", prompt: "A child gets an itchy foot from athlete's foot while on salbutamol. Is this an ADE or an ADR?", answer: "**ADE**", rationale: "It happened during treatment, but salbutamol has no mechanism that causes it."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Every ADR is an ADE. Is every ADE an ADR? 2. Why does the dose matter in the definition?", answer: "1. No. An ADE only needs to happen during treatment. 2. It separates a property of the drug at normal use from poisoning."}
  ]},
  {id: "m16.2-s3", title: "III. Classification of ADRs: Types A to F", blocks: [
    {t: "table", title: "Types of ADR", head: ["Type", "Features", "Management"], rows: [
      ["**A, Augmented**: dose-related", "**Common, predictable**, from the known action of the drug, **low mortality**", "Reduce dose or withhold. Consider other drugs"],
      ["**B, Bizarre**: not dose-related", "**Uncommon, unpredictable**, not from the known action, **high mortality**", "**Withhold and avoid in future**"],
      ["**C, Chronic**: dose and time", "Uncommon, from the **cumulative dose**", "Reduce or withhold. Withdrawal may be prolonged"],
      ["**D, Delayed**: time", "Uncommon, usually dose-related, seen **some time after use**", "Often **intractable**"],
      ["**E, End of use**: withdrawal", "Uncommon, **soon after stopping**", "**Reintroduce and withdraw slowly**"],
      ["**F, Failure** of therapy", "**Common**, dose-related, often from **drug interactions**", "Increase dose. Consider other drugs"]
    ], noFolders: true, widths: [28, 40, 32], pad: "snug", minW: 560, fromFig: "Figure No. 1, Table No. 1, Table No. 17"},
    {t: "checks", title: "Mnemonic", items: [
      {ic: "A", t: "Augmented", sub: "Dose"},
      {ic: "B", t: "Bizarre", sub: "Host"},
      {ic: "C", t: "Chronic", sub: "Dose and time"},
      {ic: "D", t: "Delayed", sub: "Time"},
      {ic: "E", t: "End of use", sub: "Withdrawal"},
      {ic: "F", t: "Failure", sub: "Interaction"}
    ], tone: "accent"},
    {t: "table", title: "Drug classes most often responsible", head: ["Children", "Adults"], rows: [
      ["**Anti-infective drugs**: penicillin and rash", "Adrenal corticosteroids, antibiotics"],
      ["**Respiratory drugs**: tachycardia", "Anticoagulants, cardiovascular drugs"],
      ["**Vaccines**: injection site reaction, fever", "Antineoplastic and immunosuppressive drugs, NSAIDs, opiates"]
    ], noFolders: true, widths: [48, 52], pad: "snug", fromFig: "Table No. 2"},
    {t: "prose", text: "The first system had only two: **type A**, dose-dependent and predictable, and **type B**, uncommon, unpredictable and set by **host factors**."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is type B more deadly though rare? 2. Why are vaccines high on the children's list?", answer: "1. No one expects it, and lowering the dose does not help. Examples are anaphylaxis and Stevens-Johnson syndrome. 2. Children receive many vaccines while well, so mild reactions are noticed."}
  ]},
  {id: "m16.2-s4", title: "IV. Type A: Augmented", blocks: [
    {t: "prose", text: "**About 80% of ADRs** in the hospital or causing admission are type A. They are an **exaggerated pharmacologic response**: a higher dose means a higher risk."},
    {t: "table", title: "Examples of type A", head: ["Drug", "Reaction"], rows: [
      ["**Tricyclic antidepressants (TCAs)**", "Dry mouth"],
      ["**Opioids**", "**Respiratory depression**"],
      ["**Warfarin**", "**Bleeding**"],
      ["**Selective serotonin reuptake inhibitors (SSRIs)**", "**Serotonin syndrome**"],
      ["**Digoxin**", "Digoxin toxicity"],
      ["**Salbutamol**", "Tachycardia and palpitation, even at a low dose"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "flow", title: "Serotonin syndrome", nodes: [
      {t: "SSRI blocks reuptake", sub: "More serotonin in the synapse"},
      {t: "Serotonergic effect rises", sub: "Dose-related"},
      {t: "Mental status changes", sub: "Agitation, drowsy, obtunded"},
      {t: "Autonomic hyperactivity", sub: "Tachycardia, hypertension"}
    ]},
    {t: "prose", text: "**Management**: reduce the dose or withhold, and look at the effect of other drugs taken together."},
    {t: "note", label: "AI explains", text: "Serotonin syndrome also has neuromuscular signs: clonus, tremor and brisk reflexes. Clonus separates it from neuroleptic malignant syndrome, which has rigidity and slow reflexes."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why can warfarin bleeding start after an antibiotic? 2. Why is type A the most preventable?", answer: "1. The antibiotic kills gut bacteria that make vitamin K or blocks CYP2C9, so the same dose acts stronger. 2. It is predictable from pharmacology, so dose, organ function and interactions can be checked first."}
  ]},
  {id: "m16.2-s5", title: "V. Type B: Bizarre", blocks: [
    {t: "table", title: "Examples of type B", head: ["Drug", "Reaction"], rows: [
      ["**Penicillin**", "**Anaphylaxis**"],
      ["**Sulfa drugs, carbamazepine, allopurinol**", "**Stevens-Johnson syndrome**"],
      ["**Phenothiazines, butyrophenones, atypical antipsychotics**", "**Neuroleptic malignant syndrome**"],
      ["**General anesthetics**", "**Malignant hyperthermia**"],
      ["**Low-dose methotrexate**", "Mucositis, pancytopenia, anemia"],
      ["**Chloramphenicol**", "**Gray baby syndrome**"],
      ["**Aspirin, sulfonamides** and others", "**Hemolytic anemia in G6PD deficiency**, an idiosyncratic reaction {OT}"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "prose", text: "**Idiosyncratic reactions** are **genetically determined** abnormal responses. They may depend on dose, yet are unpredictable in most instances. {OT}"},
    {t: "prose", text: "**Management**: withhold and **avoid in the future**."},
    {t: "note", label: "AI suggests", text: "Two entries fit this list loosely. The trans puts the Jarisch-Herxheimer reaction under penicillin anaphylaxis, but it is fever and chills from dying spirochetes, not an allergy, and penicillin is continued. Gray baby syndrome is dose-related and predictable, since newborns cannot conjugate chloramphenicol, so many texts call it type A."},
    {t: "flow", title: "Gray baby syndrome", nodes: [
      {t: "Low glucuronidation", sub: "And low renal excretion"},
      {t: "Chloramphenicol builds up", sub: "Free drug"},
      {t: "Mitochondria are poisoned", sub: "Less ATP"},
      {t: "Collapse", sub: "Ashen gray, hypotonia, shock"}
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why ask for a family history before anesthesia? 2. Why does lowering the dose not prevent anaphylaxis?", answer: "1. Malignant hyperthermia is inherited through the ryanodine receptor gene. Dantrolene treats it. 2. A trace of drug is enough to cross-link IgE on mast cells."}
  ]},
  {id: "m16.2-s6", title: "VI. Types C and D: Chronic and Delayed", blocks: [
    {t: "head", text: "Type C: dose and time", lvl: 1},
    {t: "table", title: "Examples of type C", head: ["Drug", "Reaction"], rows: [
      ["**Corticosteroids**", "**Hypothalamic-pituitary-adrenal (HPA) axis suppression**, a risk after **more than 2 weeks**"],
      ["**Bisphosphonates**", "**Osteonecrosis of the jaw**"],
      ["**Isoniazid**", "Hepatitis {OT}"],
      ["**Ethambutol**", "**Optic neuritis** {OT}"]
    ], noFolders: true, widths: [38, 62], pad: "snug"},
    {t: "prose", text: "**Management**: reduce or withhold, and withdrawal may have to be prolonged."},
    {t: "head", text: "Type D: time", lvl: 1},
    {t: "prose", text: "The exposure may be **acute** (single), **subacute** or **chronic** (at least 90 to 180 days). The effect may come months, years or decades later, without continuous exposure."},
    {t: "table", title: "Examples of type D", head: ["Exposure", "Late effect"], rows: [
      ["Carcinogens", "**Carcinogenesis**"],
      ["Dopamine blockers", "**Tardive dyskinesia**"],
      ["Drug in pregnancy", "**Teratogenesis**, seen at birth"],
      ["**Thalidomide**", "**Phocomelia** {OT}"],
      ["**Diethylstilbestrol (DES)**", "**Vaginal cancer in the daughters** {OT}"],
      ["**Lomustine**", "Leukopenia"],
      ["**PFAS, PFOS, microplastics**", "Endocrine disruption"]
    ], noFolders: true, widths: [44, 56], pad: "snug"},
    {t: "prose", text: "**PFAS** (polyfluorinated alkane sulfonate) and **PFOS** (polyfluorinated octane sulfonate) are found in food and plastic containers, food packaging, cling wrap, styrofoam and coated pans."},
    {t: "prose", text: "**Management**: often **intractable**. Discontinue the drug."},
    {t: "table", title: "Type C vs type D", head: ["Feature", "Type C", "Type D"], rows: [
      ["Timing (key)", "**During** long use", "**After** a delay, even after stopping"],
      ["Driver", "Cumulative dose", "Time"],
      ["Example", "Steroid HPA suppression", "DES and vaginal cancer"],
      ["Reversible", "Often, slowly", "Often not"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why must steroids be tapered? 2. Why test color vision with ethambutol?", answer: "1. The adrenal cortex has shrunk from lack of ACTH. Sudden stopping can cause adrenal crisis. 2. Loss of red-green color is the first sign of optic neuritis. Young children cannot report it."}
  ]},
  {id: "m16.2-s7", title: "VII. Types E and F: End of Use and Failure", blocks: [
    {t: "head", text: "Type E: withdrawal", lvl: 1},
    {t: "prose", text: "Seen **soon after rapid discontinuation** of a drug given for a long time. Ideally **taper** first."},
    {t: "table", title: "Examples of type E", head: ["Drug", "Withdrawal"], rows: [
      ["**Benzodiazepines**", "Agitation, **rebound insomnia**, restlessness, anxiety"],
      ["**Clonidine**", "**Rebound hypertension**"],
      ["**Opioids or opiates**", "Withdrawal syndrome"],
      ["**Alcohol**", "Common in adults, very rare in children"]
    ], noFolders: true, widths: [40, 60], pad: "snug"},
    {t: "prose", text: "**Management**: **reintroduce the drug and withdraw slowly**."},
    {t: "head", text: "Type F: failure of therapy", lvl: 1},
    {t: "list", items: ["**Settings**: substandard drug, toxic excipients, adjuvants or impurities (**metabisulfites, parabens, ethanol**), **tolerance** (sedative effect of benzodiazepines), **antimicrobial resistance**.", "**Classic example**: low dose of an oral contraceptive with an enzyme inducer.", "**Management**: increase the dosage, and consider other drugs taken together."]},
    {t: "checks", title: "When treatment fails, ask", items: [
      {ic: "1", t: "Was the drug right for the case?", sub: "Indication"},
      {ic: "2", t: "Were dose, frequency and duration right?", sub: "Regimen"},
      {ic: "3", t: "Is there tolerance?", sub: "Repeated use is common in pediatrics"},
      {ic: "4", t: "Is there resistance or an interaction?", sub: "Culture, drug list"}
    ], tone: "accent"},
    {t: "prose", text: "**Lecturer's case**: a child with 2 weeks of cough took a 1-week antibiotic, then cotrimoxazole for pneumonia. It is **not first line**, so there was no improvement. Re-evaluate, do not only increase the dose."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does rifampicin make the pill fail? 2. Why does clonidine withdrawal raise blood pressure?", answer: "1. It induces CYP3A4, which clears estrogen faster. 2. Alpha-2 receptors were holding back norepinephrine. When the drug stops, it is released in a surge."}
  ]},
  {id: "m16.2-s8", title: "VIII. ADRs in Children", blocks: [
    {t: "prose", text: "ADRs are **common in pediatrics**, though discussed less. Developmental changes alter both pharmacokinetics and pharmacodynamics."},
    {t: "table", title: "Why children are at more risk", head: ["Reason", "Detail"], rows: [
      ["**Absorption**", "**Gastric emptying is delayed** in neonates and infants, so absorption is prolonged"],
      ["**Distribution**", "Different volume of distribution and protein binding"],
      ["**Metabolism and excretion**", "Immature phase I and II pathways and GFR"],
      ["**Off-label use**", "Drugs are given without pediatric approval"],
      ["**Few studies**", "Practical difficulty, ethical concerns, and a **small market** with little profit"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What does off-label mean? 2. Why are trials in children hard?", answer: "1. Use for an age, dose, route or indication not in the approved label. It is legal and often needed, but evidence is thinner. 2. A child cannot consent, blood volume is small, and each age group needs its own study."}
  ]},
  {id: "m16.2-s9", title: "IX. Teratogens", blocks: [
    {t: "prose", text: "A **teratogen** is a substance or process that disturbs development. To be called one, it should:"},
    {t: "list", items: ["Cause a **characteristic set of malformations**, with selectivity for target organs.", "Act at a **particular stage** of fetal development.", "Show a **dose-dependent** incidence."], ord: true},
    {t: "table", title: "Effects beyond malformation", head: ["Effect", "Example"], rows: [
      ["**Intrauterine growth restriction**", "Cigarette smoking"],
      ["**Miscarriage**", "Alcohol"],
      ["**Stillbirth**", "Cigarette smoke"],
      ["**Neurocognitive delay**", "**Alcohol, valproic acid**, methamphetamine"]
    ], noFolders: true, widths: [48, 52], pad: "snug"},
    {t: "prose", text: "**Methamphetamine** exposure in pregnancy is linked with delayed cognition and difficulty in mathematics and science. Effects may show at **3 to 5 years**, commonly as **ADHD**, not at birth."},
    {t: "head", text: "Spectrum of developmental toxicity", lvl: 1},
    {t: "prose", text: "Growth retardation, embryolethality, structural malformation, and functional impairment (learning, reproduction, breathing). No visible malformation does not exclude a functional problem, so assess both structure and function."},
    {t: "head", text: "Wilson's principles of teratology (skipped by the lecturer)", lvl: 1},
    {t: "list", items: ["Susceptibility depends on the **genotype** of the conceptus and its interaction with the environment.", "It varies with the **developmental stage** at exposure.", "Agents act by **specific mechanisms** on developing cells and tissues.", "Access to the tissue depends on the **nature of the agent**.", "The four outcomes are death, malformation, growth retardation and functional deficit.", "Outcomes rise with **dose**, from no effect to totally lethal."], ord: true},
    {t: "head", text: "Mechanisms (skipped by the lecturer)", lvl: 1},
    {t: "list", items: ["Cell death or mitotic delay beyond recovery.", "Blocked cell migration, differentiation and communication.", "Disturbed histogenesis: cell depletion, necrosis, calcification, scarring.", "Receptor-mediated defects.", "Metabolic inhibition or nutritional deficiency.", "Physical constraint, vascular disruption, inflammatory lesions, amniotic band syndrome."]},
    {t: "prose", text: "**Proof in humans**: controlled epidemiologic studies that consistently show more of a particular malformation in the exposed, and **secular trends** that link its incidence to exposure."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is the first trimester the most dangerous for malformation? 2. Why is a normal newborn examination not enough?", answer: "1. Organs form at 3 to 8 weeks. Before that, the effect is all or none. After it, growth and function suffer. 2. Brain effects show only when language and attention develop."}
  ]},
  {id: "m16.2-s10", title: "X. FDA Pregnancy Categories", blocks: [
    {t: "table", title: "FDA pregnancy categories", head: ["Category", "Evidence", "Use"], rows: [
      ["**A**", "Controlled studies in women show **no risk** in the first or later trimesters", "Safe"],
      ["**B**", "Animal studies show no risk with no controlled human studies, or animal risk **not confirmed** in women", "Be cautious"],
      ["**C**", "**Human studies lacking**, animal studies show risk or are lacking", "Only if **benefit justifies the risk**"],
      ["**D**", "**Positive evidence of human risk**", "Acceptable in a life-threatening or serious disease with no safer drug"],
      ["**X**", "Risk **clearly outweighs** any benefit", "**Contraindicated** in women who are or may become pregnant"]
    ], noFolders: true, widths: [16, 48, 36], pad: "snug", minW: 520, fromFig: "Table No. 3, Table No. 4"},
    {t: "head", text: "Weigh the risk of treatment against the risk of no treatment", lvl: 1},
    {t: "table", title: "Antidotes in pregnancy", head: ["Poison", "Antidote", "Decision"], rows: [
      ["**Paracetamol**", "**N-acetylcysteine (NAC)**", "**Give promptly.** Untreated toxicity causes maternal liver failure and fetal harm"],
      ["**Ferrous sulfate**", "**Deferoxamine**, category C", "**Give.** Iron toxicity is worse than its theoretical risk"]
    ], noFolders: true, widths: [24, 32, 44], pad: "snug"},
    {t: "head", text: "Before prescribing category B or C", lvl: 1},
    {t: "list", items: ["Explain the risks and benefits to the patient.", "**Document** the talk with the patient and relatives.", "Get **informed consent or a waiver**."]},
    {t: "note", label: "AI suggests", text: "The FDA dropped the letter categories for new labels in 2015 and now requires a written risk summary for pregnancy, lactation and reproductive potential. The letters are still used in exams and older references."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Is category B safer than C in every case? 2. Why not wait for delivery to give NAC?", answer: "1. Not always. A category C drug may only lack studies. Look at the data and not the letter alone. 2. It works best within 8 hours, and the fetal liver is also exposed."}
  ]},
  {id: "m16.2-s11", title: "XI. Drugs That Harm the Fetus", blocks: [
    {t: "table", title: "Drugs with significant adverse effects by trimester", head: ["Trimester", "Drugs"], rows: [
      ["**First**", "Aminopterin, carbamazepine, cyclophosphamide, cytarabine, **lithium, methotrexate**, metronidazole, organic solvents, **misoprostol**, penicillamine, **thalidomide**"],
      ["**Second**", "Androgens, cytarabine"],
      ["**Third**", "Androgens, clomipramine"],
      ["**All**", "**ACE inhibitors**, amphetamine, barbiturates, busulfan, chlorpropamide, cocaine, diazepam, etretinate, heroin, iodide, **isotretinoin**, methadone, methylthiouracil, phencyclidine, **phenytoin**, propylthiouracil, smoking, **streptomycin**, tamoxifen, **tetracycline**, trimethadione, **valproic acid**"]
    ], noFolders: true, widths: [18, 82], pad: "snug", fromFig: "Table No. 5"},
    {t: "table", title: "Warfarin by trimester", head: ["Trimester", "Effect"], rows: [
      ["**First** (organogenesis)", "**Hypoplastic nasal bridge, chondrodysplasia**"],
      ["**Second**", "**CNS malformations**"],
      ["**Third**", "**Bleeding**"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "prose", text: "**Proven teratogens in humans**: alcohol, ACE inhibitors, carbamazepine, cocaine, coumarin anticoagulants, **DES**, folic acid antagonists (aminopterin, methotrexate), hydantoins (phenytoin) and trimethadione, **isotretinoin**, lithium, misoprostol, tetracycline, **thalidomide**, valproate."},
    {t: "table", title: "Classic malformations", head: ["Drug", "Typical defect"], rows: [
      ["Lithium", "Ebstein anomaly"],
      ["Valproate", "Neural tube defect"],
      ["ACE inhibitors", "Renal failure, oligohydramnios, skull defects"],
      ["Isotretinoin", "Ear, heart and brain defects"],
      ["Phenytoin", "Fetal hydantoin syndrome: small nails, cleft"]
    ], noFolders: true, widths: [34, 66], pad: "snug", caption: "AI explains: added for the exam, not in the trans."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What replaces warfarin in pregnancy? 2. Why do ACE inhibitors harm in later pregnancy?", answer: "1. Heparin. It is large and charged, so it does not cross the placenta. 2. The fetal kidney needs angiotensin II to filter. Without urine there is no amniotic fluid."}
  ]},
  {id: "m16.2-s12", title: "XII. Antibiotics and Pregnancy", blocks: [
    {t: "prose", text: "**Considered safe**: penicillin G (IV), penicillin V (oral), ampicillin, amoxicillin, **amoxicillin-clavulanic acid**, cloxacillin, **cephalosporins, erythromycin**, isoniazid, ethambutol."},
    {t: "table", title: "May be used in certain circumstances", head: ["Antibiotic", "Notes"], rows: [
      ["**Vancomycin**", "Few data. For staphylococcal sepsis"],
      ["**Trimethoprim**", "Folate antagonist: theoretical risk in the first trimester. Safe in the second and third"],
      ["**Antipseudomonal penicillins** (ticarcillin, piperacillin, azlocillin)", "Few data. For serious ~~Pseudomonas~~ infection with no alternative"],
      ["**Rifampicin**", "Benefit outweighs risk. May cause **hemorrhagic disease of the newborn**, so monitor the neonate"]
    ], noFolders: true, widths: [38, 62], pad: "snug", fromFig: "Table No. 8"},
    {t: "table", title: "Avoid in pregnancy", head: ["Antibiotic", "Effect"], rows: [
      ["**Chloramphenicol**", "Not teratogenic. Builds up in utero {OT}: **gray baby syndrome** and cardiovascular collapse near term"],
      ["**Tetracycline**", "**Tooth discoloration, enamel hypoplasia, bone dysplasia**, maternal liver toxicity"],
      ["**Aminoglycosides**", "**Fetal ototoxicity**. After birth they are standard for neonatal sepsis {OT}"],
      ["**Sulfonamides**", "Near delivery: **neonatal jaundice and hemolytic anemia**"],
      ["**Metronidazole**", "Conflicting data, avoid if possible"],
      ["**Ciprofloxacin**", "**Cartilage damage** in animal studies"]
    ], noFolders: true, widths: [32, 68], pad: "snug", fromFig: "Table No. 9"},
    {t: "note", label: "Source note", text: "Table No. 8 writes trimethaphan. From the note on folate and trimesters it is trimethoprim."},
    {t: "note", label: "AI suggests", text: "Metronidazole is now accepted by the CDC for bacterial vaginosis and trichomoniasis at any stage of pregnancy. Keep to avoid if possible for the lecture's exam."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are beta-lactams so safe? 2. Why does rifampicin cause newborn bleeding?", answer: "1. They attack the bacterial cell wall, which human cells do not have. 2. It induces fetal liver enzymes that break down vitamin K. Give vitamin K to mother and baby."}
  ]},
  {id: "m16.2-s13", title: "XIII. Obstetric Anesthesia and the Newborn", blocks: [
    {t: "prose", text: "**Lipid-soluble, nonionized** drugs cross the placenta fast. **Ionized, poorly lipid-soluble** drugs do not."},
    {t: "table", title: "Effects on the fetus and neonate", head: ["Drug", "Placenta", "Effect on the neonate"], rows: [
      ["## Sedatives and tranquilizers"],
      ["**Barbiturates**", "Highly lipid soluble, rapid", "**Dose-related global depression**"],
      ["**Phenothiazine**", "Rapid", "Beat-to-beat variability. No depression"],
      ["**Benzodiazepine**", "Within minutes of IV dose", "**Hypotonia, hypothermia, respiratory depression**. Diazepam is excreted poorly"],
      ["**Narcotics**", "Lipid soluble, poorly ionized, rapid", "**Dose-related respiratory depression**"],
      ["## General anesthetics"],
      ["**Inhalation agents**", "Nonionized, highly lipid soluble, rapid", "Neonatal anesthesia, flaccidity, **cardiorespiratory depression**"],
      ["## Neuromuscular blockers"],
      ["**Non-depolarizing**", "Highly ionized, poorly lipid soluble: **do not cross** in a significant amount", "None"],
      ["**Depolarizing**", "**Hydrolyzed in maternal blood**", "Usually none"]
    ], noFolders: true, widths: [28, 36, 36], pad: "snug", minW: 560, fromFig: "Table No. 10"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What reverses opioid depression in a newborn? 2. Why is succinylcholine safe for the baby?", answer: "1. Ventilation first. Naloxone is an option, but not if the mother is opioid-dependent, since it can cause seizures. 2. Maternal plasma cholinesterase breaks it down in minutes."}
  ]},
  {id: "m16.2-s14", title: "XIV. Drugs and Breast Milk: Transfer and Risk Category", blocks: [
    {t: "table", title: "What decides the drug level in the infant", head: ["Step", "Factors"], rows: [
      ["**In the mother**", "Dose, frequency, route, clearance rate, plasma protein binding"],
      ["**Transfer to milk**", "Blood flow and pH, metabolism in the breast, molecular weight, ionization, solubility in water and lipid, binding to plasma and milk protein, **pH difference** between plasma and milk"],
      ["**In the infant**", "**Timing**, frequency and duration of feeds, volume of milk, ability to metabolize the drug"]
    ], noFolders: true, widths: [28, 72], pad: "snug", fromFig: "Table No. 11"},
    {t: "table", title: "Lactation risk categories", head: ["Category", "Meaning", "Examples"], rows: [
      ["**L1, safest**", "Taken by many mothers, no increase in effects. Controlled studies show no risk", "**Paracetamol, ibuprofen**, epinephrine"],
      ["**L2, safer**", "Limited number studied, no increase in effects", "Diclofenac, fentanyl, cetirizine, omeprazole, **cephalosporins**"],
      ["**L3, moderately safe**", "No controlled studies, or only mild effects. New drugs with no data go here", "Acarbose, aspirin, indomethacin, codeine, morphine, midazolam, triazolam, acebutolol, dimetindene"],
      ["**L4, possibly hazardous**", "**Positive evidence of risk**. Only for life-threatening or serious disease", "**Lithium, colchicine**, ergonovine, ergotamine"],
      ["**L5, contraindicated**", "Significant documented risk", "ACE inhibitors, as listed in the trans"]
    ], noFolders: true, widths: [24, 42, 34], pad: "snug", minW: 600, fromFig: "Table No. 12, Table No. 13"},
    {t: "prose", text: "**L1 to L3 can be used** in lactation. **L4 is hazardous. L5 is contraindicated.** For an L5 drug, consider donor or pasteurized breast milk until the mother has cleared it."},
    {t: "note", label: "AI suggests", text: "Current references rate captopril and enalapril as compatible with breastfeeding, except in the preterm or very young neonate. ACE inhibitors are contraindicated in pregnancy, which may explain the L5 entry. Codeine is also no longer advised, since mothers who are ultrarapid CYP2D6 metabolizers pass high morphine levels in milk."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do weak bases collect in milk? 2. When is the best time to take a drug?", answer: "1. Milk is more acidic than plasma. A weak base becomes ionized there and is trapped. 2. Right after a feed, so the level falls before the next one."}
  ]},
  {id: "m16.2-s15", title: "XV. Mother's Medicines and Milk Supply", blocks: [
    {t: "table", title: "Breastfeeding and the mother's medicines", head: ["Advice", "Drugs"], rows: [
      ["**Contraindicated**", "**Anticancer drugs, radioactive substances**"],
      ["**Continue, monitor the baby for drowsiness**", "Selected psychiatric drugs and anticonvulsants: carbamazepine, diazepam, clonazepam, magnesium sulfate, phenobarbital, phenytoin, valproic acid, clomipramine"],
      ["**Use an alternative if possible**", "**Chloramphenicol, tetracycline, metronidazole, quinolones** (ciprofloxacin)"],
      ["**Monitor for jaundice**", "**Sulfonamides, dapsone**, cotrimoxazole, sulfadoxine-pyrimethamine"],
      ["**Use an alternative: may inhibit lactation**", "**Estrogen, thiazide diuretics, ergometrine**"],
      ["**Safe in usual dosage**, still monitor", "Short course of paracetamol (L1) and aspirin (L2), ibuprofen, morphine, pethidine, ampicillin, amoxicillin, cloxacillin, erythromycin, anthelminthics, antifungals, bronchodilators, corticosteroids, antihistamines, antacids, diabetes drugs, most antihypertensives, digoxin, iodine, iron, vitamins"]
    ], noFolders: true, widths: [34, 66], pad: "snug", fromFig: "Table No. 14"},
    {t: "table", title: "Drugs that change milk production", head: ["Increase", "Decrease"], rows: [
      ["**Metoclopramide**", "**Bromocriptine**, ergocryptine"],
      ["Phenothiazine, reserpine, methyldopa", "**Levodopa**"],
      ["Clonidine, cimetidine", "MAO inhibitors, sympathomimetics"],
      ["Methysergide, vasodilators", "Nicotine, pyridoxine"]
    ], noFolders: true, widths: [50, 50], pad: "snug", fromFig: "Table No. 15"},
    {t: "flow", title: "Dopamine controls prolactin", nodes: [
      {t: "Dopamine", sub: "Blocks prolactin"},
      {t: "Dopamine blocker", sub: "Metoclopramide, phenothiazine"},
      {t: "Prolactin rises", sub: "More milk"},
      {t: "Dopamine agonist", sub: "Bromocriptine: less milk"}
    ]},
    {t: "note", label: "Source note", text: "The trans rates aspirin L3 in Table No. 13 and L2 in Table No. 14."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why monitor for jaundice with sulfonamides? 2. Why is estrogen in the pill a problem while nursing?", answer: "1. They push bilirubin off albumin, and cause hemolysis in G6PD deficiency. 2. It blocks the action of prolactin on the breast. Progestin-only methods are preferred."}
  ]},
  {id: "m16.2-s16", title: "XVI. Dosing Formulas, Old and Current", blocks: [
    {t: "prose", text: "Many formulas exist, but most are **no longer practiced**. What we follow now is the mg/kg regimen. {MK}"},
    {t: "table", title: "Historical dosing calculations", head: ["Rule", "Formula"], rows: [
      ["**Clark's rule**", "(Weight in **pounds** x adult dose) / 150"],
      ["**Young's formula**", "Age in years / (age + 12) x adult dose"],
      ["**Fried's formula**", "(Age in **months** x adult dose) / 150"],
      ["Salisbury formula", "Below 30 kg: weight x 2 = % of adult dose. Above 30 kg: weight + 30 = % of adult dose"],
      ["**Body surface area (BSA)**", "BSA of the child x adult dose / **1.73 m²**"],
      ["Penna's formula", "Adult dose x child's weight / (child's weight/2 + 30)"],
      ["Dilling's formula", "(Age in years x adult dose) / 20"],
      ["Cowling's rule", "Age at next birthday / 24 x adult dose"],
      ["Bastedo's rule", "(Age + 3) / 30 x adult dose"],
      ["Ander's rule", "Adult dose x (child's weight / adult's weight)"],
      ["Ratio-proportion", "Multiply the means and the extremes, such as 3:4 = x:8"],
      ["**Formula method**", "**D/H x Q = x**. D is the dose desired, H the dose on hand, Q the quantity"]
    ], noFolders: true, widths: [32, 68], pad: "tight", fromFig: "Figure No. 2"},
    {t: "table", title: "Standard references", head: ["Patient", "Reference"], rows: [
      ["**Neonates** (NICU, ER, PICU)", "**NEOFAX**, 26th edition"],
      ["**General pediatrics**", "**The Harriet Lane Handbook**"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "case", label: "Question", prompt: "A 6-year-old needs a drug with an adult dose of 300 mg. What does Young's formula give?", answer: "100 mg", rationale: "6 / (6 + 12) x 300 = 100 mg."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why were these formulas dropped? 2. When is BSA still used?", answer: "1. They assume a child is a small adult. They ignore immature liver and kidney function and body water. 2. For drugs with a narrow margin such as chemotherapy, since it follows metabolic rate."}
  ]},
  {id: "m16.2-s17", title: "XVII. Neonatal Dosing: Ampicillin and Gentamicin", blocks: [
    {t: "prose", text: "**Postmenstrual age (PMA)** is **gestational age plus postnatal age**. It best tracks renal function, so it is the primary determinant of the dosing interval. Postnatal age is the second."},
    {t: "prose", text: "**Ampicillin (NEOFAX)**: **25 to 50 mg/kg/dose** by slow IV push or IM. It is common in neonatal sepsis."},
    {t: "table", title: "Ampicillin interval, NEOFAX", head: ["PMA (weeks)", "Postnatal age (days)", "Interval (hours)"], rows: [
      ["29 or less", "0 to 28", "12"],
      ["29 or less", "Above 28", "8"],
      ["30 to 36", "0 to 14", "12"],
      ["30 to 36", "Above 14", "8"],
      ["**37 to 44**", "**0 to 7**", "12"],
      ["37 to 44", "Above 7", "8"],
      ["45 or more", "All", "6"]
    ], noFolders: true, widths: [34, 36, 30], pad: "tight", fromFig: "Table No. 16, Figure No. 3"},
    {t: "table", title: "Gentamicin standard dosing, NEOFAX", head: ["PMA (weeks)", "Postnatal age (days)", "Dose (mg/kg)", "Interval (hours)"], rows: [
      ["29 or less*", "0 to 7", "5", "48"],
      ["29 or less*", "8 to 28", "4", "36"],
      ["29 or less*", "29 or more", "4", "24"],
      ["30 to 34", "0 to 7", "4.5", "36"],
      ["30 to 34", "8 or more", "4", "24"],
      ["**35 or more**", "**All**", "4", "24"]
    ], noFolders: true, widths: [26, 30, 20, 24], pad: "tight", fromFig: "Figure No. 4", caption: "* Or significant asphyxia, patent ductus arteriosus, or treatment with indomethacin."},
    {t: "list", items: ["**Extended interval gentamicin**: 5 mg/kg/dose every 36 hours, preterm and term.", "**Hypothermia therapy** for hypoxic-ischemic encephalopathy slows clearance, so lengthen the interval and monitor levels."]},
    {t: "table", title: "Ampicillin for bacteremia and group B streptococcus", head: ["Gestational age", "7 days or younger", "Older than 7 days"], rows: [
      ["34 weeks or less", "50 mg/kg every 12 hours", "75 mg/kg every 12 hours"],
      ["Above 34 weeks", "50 mg/kg every 8 hours", "50 mg/kg every 8 hours"]
    ], noFolders: true, widths: [30, 35, 35], pad: "tight", fromFig: "Figure No. 3", caption: "10 days for bacteremia without a focus. Add an aminoglycoside at 7 days or younger, or ceftazidime at 8 to 28 days, for empiric treatment."},
    {t: "prose", text: "**Anthrax, ampicillin 50 mg/kg/dose**: at 32 to 34 weeks every 12 hours in the first week, then every 8 hours. Above 34 weeks every 8 hours, then every 6 hours. Course of 2 to 3 weeks or until stable, with prophylaxis up to 60 days."},
    {t: "case", label: "Case 1", prompt: "A full-term boy, 38 weeks, 3,200 g, APGAR 9 and 9, has a persistent fair suck. Impression: sepsis. Order ampicillin and gentamicin.", answer: "Ampicillin 160 mg slow IV every 12 hours and gentamicin 12.8 mg slow IV every 24 hours, for 7 days", rationale: "Weight 3,200/1,000 = 3.2 kg. Ampicillin 50 mg/kg x 3.2 = 160 mg, PMA 38 weeks at 0 to 7 days, every 12 hours. Gentamicin 4 mg/kg x 3.2 = 12.8 mg, PMA above 35 weeks, every 24 hours."},
    {t: "note", label: "Source note", text: "The trans writes the birth weight as 3,200 mg. It is 3,200 g, or 3.2 kg."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why use PMA and not weight for the interval? 2. Why does indomethacin lengthen the interval?", answer: "1. Kidney maturity follows total time since conception. A 2-kg term baby clears drug better than a 2-kg preterm baby. 2. It lowers renal blood flow by blocking prostaglandins, so gentamicin stays longer."}
  ]},
  {id: "m16.2-s18", title: "XVIII. Ampicillin for Infants and Children", blocks: [
    {t: "table", title: "Ampicillin, Harriet Lane", head: ["Setting", "Dose per 24 hours", "Divided", "Maximum per 24 hours"], rows: [
      ["**Mild to moderate, IM or IV**", "**100 to 200 mg/kg**", "Every 6 hours", "8 g"],
      ["**Mild to moderate, oral**", "**50 to 100 mg/kg**", "Every 6 hours", "2 g"],
      ["**Severe (meningitic)**, IM or IV", "**300 to 400 mg/kg**", "Every 4 to 6 hours", "12 g"],
      ["Pneumonia, fully immunized, susceptible pneumococcus (MIC 2 or less) or ~~H. influenzae~~ without beta-lactamase", "150 to 200 mg/kg", "Every 6 hours", "12 g"],
      ["Pneumonia, pneumococcus MIC 4 or more", "300 to 400 mg/kg", "Every 6 hours", "12 g"]
    ], noFolders: true, widths: [40, 22, 18, 20], pad: "snug", minW: 560, fromFig: "Figure No. 5"},
    {t: "table", title: "Neonate, Harriet Lane", head: ["Gestational and postnatal age", "Dose per 24 hours", "Divided"], rows: [
      ["34 weeks or less, 7 days or less", "100 mg/kg", "Every 12 hours"],
      ["34 weeks or less, 8 to below 28 days", "150 mg/kg", "Every 12 hours"],
      ["Above 34 weeks, 28 days or less", "150 mg/kg", "Every 8 hours"],
      ["Group B streptococcal meningitis, 7 days or less", "300 mg/kg", "Every 8 hours"],
      ["Group B streptococcal meningitis, 8 to below 28 days", "300 mg/kg", "Every 6 hours"]
    ], noFolders: true, widths: [52, 24, 24], pad: "tight", fromFig: "Figure No. 5"},
    {t: "prose", text: "Other entries: adult IM or IV 500 to 3,000 mg every 4 to 6 hours (maximum 14 g), oral 250 to 500 mg every 6 hours. **Endocarditis prophylaxis** when oral is not feasible: child 50 mg/kg once, maximum 2 g, 30 minutes before the procedure. Capsule 500 mg. Pregnancy category B, lactation 1, adjust in kidney disease."},
    {t: "case", label: "Case 2, antibiotic", prompt: "A 3-year-old, 15 kg, has 1 week of cough and fever. HR 105, RR 30, 38.5°C, oxygen saturation 98%, coarse crackles at both bases. Impression: non-severe pneumonia. Order ampicillin IV.", answer: "750 mg IV every 6 hours for 7 days (200 mg/kg/day)", rationale: "200 mg/kg/day x 15 kg = 3,000 mg per day. 24 / 6 = 4 doses. 3,000 / 4 = 750 mg per dose."},
    {t: "note", label: "Source note", text: "The trans writes 200 mg/kg/dose and 3,000 mg/dose in the working. Both are per day."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What is the most common error in this computation? 2. Why check the maximum dose?", answer: "1. Mixing mg/kg/day with mg/kg/dose. If 200 mg/kg were given every 6 hours, the child would get four times the dose. 2. A heavy adolescent can exceed the adult dose when mg/kg is used without a cap."}
  ]},
  {id: "m16.2-s19", title: "XIX. Paracetamol Dosing", blocks: [
    {t: "prose", text: "**Paracetamol (acetaminophen)** is an analgesic and antipyretic: Tylenol, Tempra, Panadol, FeverAll, Anacin Aspirin Free, Mapap, Ofirmev."},
    {t: "table", title: "Doses by route", head: ["Group", "Dose", "Maximum"], rows: [
      ["**Child, oral or rectal**", "10 to 15 mg/kg/dose every 4 to 6 hours", "75 mg/kg/24 hours or 4 g, no more than **5 doses in 24 hours**"],
      ["Term neonate, oral or rectal", "10 to 15 mg/kg/dose every 4 to 6 hours. Some give a loading dose of 20 to 25 mg/kg oral or 30 mg/kg rectal", "75 mg/kg/24 hours"],
      ["Child, rectal loading", "Some give 40 to 45 mg/kg", "Same"],
      ["Adult, oral", "325 to 650 mg/dose", "4 g/24 hours, 5 doses"],
      ["## Intravenous"],
      ["Neonate, 32 weeks or more, 28 days or less", "12.5 mg/kg every 6 hours", "50 mg/kg/24 hours"],
      ["29 days to below 2 years", "15 mg/kg every 6 hours", "60 mg/kg/24 hours"],
      ["**2 years and older**, below 50 kg", "15 mg/kg every 6 hours or 12.5 mg/kg every 4 hours", "75 mg/kg/24 hours up to 3,750 mg, single dose up to 750 mg"],
      ["50 kg or more", "Same", "75 mg/kg/24 hours up to 4,000 mg, single dose up to 1,000 mg"]
    ], noFolders: true, widths: [28, 40, 32], pad: "snug", minW: 600, fromFig: "Figure No. 6"},
    {t: "prose", text: "Choosing the interval: 10 mg/kg/dose every **4 hours**, 15 mg/kg/dose every **6 hours**."},
    {t: "table", title: "Dosing by weight (preferred) or age", head: ["Weight (lb)", "Weight (kg)", "Age", "Dose (mg)"], rows: [
      ["6 to 11", "2.7 to 5", "0 to 3 months", "40"],
      ["12 to 17", "5.1 to 7.7", "4 to 11 months", "80"],
      ["18 to 23", "7.8 to 10.5", "1 to 2 years", "120"],
      ["24 to 35", "10.6 to 15.9", "2 to 3 years", "160"],
      ["36 to 47", "16 to 21.4", "4 to 5 years", "240"],
      ["48 to 59", "21.5 to 26.8", "6 to 8 years", "320 to 325"],
      ["60 to 71", "26.9 to 32.3", "9 to 10 years", "325 to 400"],
      ["72 to 95", "32.4 to 43.2", "11 years", "480 to 500"]
    ], noFolders: true, widths: [24, 26, 28, 22], pad: "tight", fromFig: "Figure No. 6"},
    {t: "table", title: "Forms in the reference", head: ["Form", "Strength"], rows: [
      ["Tablet or capsule", "325, 500 mg. Extended release 650 mg"],
      ["Chewable or dispersible", "80, 160 mg. May contain phenylalanine or sucralose"],
      ["Suspension, liquid, elixir", "**160 mg/5 mL**. May contain sodium benzoate and propylene glycol"],
      ["Suppository", "80, 120, 325, 650 mg"],
      ["Injection", "10 mg/mL, 100 mL, preservative free"]
    ], noFolders: true, widths: [36, 64], pad: "tight"},
    {t: "case", label: "Case 2, fever", prompt: "The same child weighs 15 kg. Order paracetamol at 10 mg/kg/dose.", answer: "150 mg every 4 hours as needed for fever", rationale: "10 x 15 = 150 mg per dose."},
    {t: "note", label: "AI suggests", text: "The trans orders 10 mg/kg every 4 hours for 6 doses, or 60 mg/kg/day. The daily total is within 75 mg/kg, but the reference it quotes allows no more than 5 doses in 24 hours. Write as needed, maximum 5 doses."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why limit all routes together? 2. Why avoid phenylalanine in some children?", answer: "1. A child may get a syrup, a suppository and a cold remedy that all hold paracetamol. The liver sees the sum. 2. It is toxic in phenylketonuria."}
  ]},
  {id: "m16.2-s20", title: "XX. Concentration Errors", blocks: [
    {t: "prose", text: "Paracetamol is sold in different strengths, and the bottle the parent buys may not match the prescription. **Never assume mL = mg.** {MK}"},
    {t: "table", title: "Volume that gives 150 mg", head: ["Preparation", "Volume"], rows: [
      ["**Syrup 250 mg/5 mL**", "3 mL"],
      ["**Syrup 120 mg/5 mL**", "6.25 mL"],
      ["**Drops 100 mg/mL**", "1.5 mL"]
    ], noFolders: true, widths: [60, 40], pad: "snug", fromFig: "Figure No. 7", caption: "Every 4 hours as needed for a temperature of 37.8°C or above, for a 15-kg child."},
    {t: "flow", title: "How a fourfold overdose happens", nodes: [
      {t: "Ordered", sub: "6.25 mL of 120 mg/5 mL"},
      {t: "Parent buys", sub: "Drops, 100 mg/mL"},
      {t: "Same volume given", sub: "6.25 mL x 100 = 625 mg"},
      {t: "Dose received", sub: "625 / 15 = about 41.7 mg/kg"},
      {t: "Overdose", sub: "Four times the 10 mg/kg intended"}
    ]},
    {t: "list", items: ["Check the **prescribed** form against the **purchased** form.", "Explain the dose and the preparation to the parents.", "Write the dose in **mg and mL with the concentration**."]},
    {t: "note", label: "Source note", text: "The trans writes the result as 41.6 mL. The unit is mg/kg."},
    {t: "case", label: "Question", prompt: "How many mL of 160 mg/5 mL syrup give 160 mg?", answer: "5 mL", rationale: "D/H x Q = 160/160 x 5 = 5 mL."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are drops more concentrated than syrup? 2. Why not use a kitchen teaspoon?", answer: "1. An infant can take only a small volume. That makes a mix-up more dangerous. 2. Its volume varies from 3 to 7 mL. Use an oral syringe."}
  ]},
  {id: "m16.2-s21", title: "XXI. Dose Adjustment in Renal Failure", blocks: [
    {t: "prose", text: "If GFR is deranged, as in **acute kidney disease or CKD**, adjust drugs that leave by the kidney. Check the **estimated GFR (eGFR)** and look in **Harriet Lane, Chapter 31**."},
    {t: "table", title: "Antimicrobials requiring adjustment in kidney failure", head: ["Drug", "eGFR (mL/min/1.73 m²)", "Share of usual dose", "Interval"], rows: [
      ["**Acyclovir (IV)**", "**25 to 50**", "100%", "**Every 12 hours**"],
      ["Acyclovir (IV)", "10 to 25", "100%", "Every 24 hours"],
      ["Acyclovir (IV)", "**Below 10**, or dialysis", "50%", "**Every 24 hours**"],
      ["Amantadine", "30 to 50", "50%", "Every 24 hours"],
      ["Amantadine", "15 to 29", "50%", "Every 48 hours"],
      ["Amantadine", "Below 15, or dialysis", "100%", "Every 7 days"],
      ["**Amoxicillin**, amoxicillin-clavulanate", "10 to 29", "50 to 100%", "Every 12 hours"],
      ["Amoxicillin, amoxicillin-clavulanate", "Below 10, or dialysis", "50 to 100%", "Every 24 hours"]
    ], noFolders: true, widths: [34, 28, 20, 18], pad: "tight", minW: 560, fromFig: "Figure No. 8", caption: "From Harriet Lane Table 31.1. Amantadine: normal dose on day 1. Do not give amoxicillin 875 mg immediate-release tablets, or amoxicillin-clavulanate 1,000 mg extended-release, if eGFR is below 30."},
    {t: "prose", text: "**Two tools**: **lower the dose**, **lengthen the interval**, or both."},
    {t: "case", label: "Question", prompt: "A child on acyclovir 200 mg per dose has an eGFR of 8. What is the new order?", answer: "**100 mg every 24 hours**", rationale: "Below 10: 50% of the usual dose, once a day."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is acyclovir dangerous in renal failure? 2. Which drug needs no renal change?", answer: "1. It is excreted unchanged and forms crystals in the tubules, which worsens kidney injury. High levels cause confusion and seizures. 2. One cleared by the liver, such as ceftriaxone, erythromycin or clindamycin."}
  ]},
  {id: "m16.2-final", title: "XXII. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["ADE happens during treatment; ADR is caused by the drug at the usual dose.", "Type A is augmented, common, predictable; type B is bizarre, rare, deadly.", "C is cumulative, D delayed, E withdrawal, F failure.", "Children: anti-infectives, respiratory drugs, vaccines cause most ADRs.", "Teratogen: set malformations, set stage, dose-dependent; X is contraindicated.", "Give NAC and deferoxamine in pregnancy when indicated.", "Beta-lactams and erythromycin are safe in pregnancy; avoid tetracycline, aminoglycosides and chloramphenicol.", "Lactation: L1 to L3 usable, L5 contraindicated.", "Neonate: NEOFAX by postmenstrual age. Child: Harriet Lane by mg/kg.", "Paracetamol 10 to 15 mg/kg, 75 mg/kg/day, 5 doses; never assume mL = mg."]}
  ]}
], summary: ["## I. Overview", "5% of admissions, 10 to 20% of inpatients", "Methotrexate starts as itchy scalp", "## II. ADE and ADR", "ADR needs normal dose and causal link", "Overdose is toxicity", "## III. Types", "Augmented, bizarre, chronic, delayed, end of use, failure", "## IV. Type A", "80% of ADRs, reduce the dose", "Opioid apnea, warfarin bleeding, serotonin syndrome", "## V. Type B", "Anaphylaxis, Stevens-Johnson, malignant hyperthermia", "Avoid for life", "## VI. Types C and D", "Steroid HPA suppression after 2 weeks", "DES vaginal cancer, thalidomide phocomelia", "## VII. Types E and F", "Clonidine rebound hypertension, taper", "Pill failure with an enzyme inducer", "## VIII. Children", "Off-label use, few trials, immature clearance", "## IX. Teratogens", "Stage, dose, target organ", "Function can fail without malformation", "## X. FDA", "A safe, C benefit justifies, D human risk, X never", "## XI. Fetal harm", "Warfarin nasal hypoplasia, CNS, bleeding", "## XII. Antibiotics", "Tetracycline teeth, aminoglycoside ear, sulfonamide jaundice", "## XIII. Anesthesia", "Lipid soluble crosses, ionized does not", "## XIV. Lactation", "L1 paracetamol, L4 lithium", "## XV. Milk supply", "Metoclopramide raises, bromocriptine lowers", "## XVI. Formulas", "Clark pounds over 150, Fried months over 150", "Young age over age plus 12", "## XVII. Neonate", "PMA sets the interval", "Ampicillin 25 to 50 mg/kg, gentamicin 4 mg/kg every 24 hours at 35 weeks or more", "## XVIII. Ampicillin", "100 to 200 mg/kg/day, severe 300 to 400", "## XIX. Paracetamol", "10 mg/kg every 4 hours or 15 every 6 hours", "Maximum 75 mg/kg/day", "## XX. Concentration", "Drops 100 mg/mL, syrup 120 or 250 mg/5 mL", "## XXI. Renal", "Acyclovir below 10 is 50% every 24 hours", "## Commonly confused", "Type C happens during use, type D after", "Clark uses pounds, Fried uses months", "mg/kg/day is not mg/kg/dose", "Neuroleptic malignant syndrome is type B, serotonin syndrome is type A"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "About what share of hospital admissions result from an ADR?", lvl: 1, opts: ["5%", "0.3%", "20%", "80%"], a: 0, r: "**10 to 20%** of inpatients have at least one. (Sec. I)", w: ["", "Upper limit of deaths.", "Upper limit for inpatients.", "Share of ADRs that are type A."]},
    {q: "Which feature makes a reaction an ADR and not only an ADE?", lvl: 1, opts: ["A causal link at the usual dose", "Any symptom felt on the day of the dose", "Harm after a tenfold dosing error", "Illness acquired in the waiting room"], a: 0, r: "An ADR is **attributed to the drug**. (Sec. II)", w: ["", "Enough for an ADE only.", "Toxicity or medication error.", "No link to the drug."]},
    {q: "Which drug class is a leading cause of ADRs in children?", lvl: 1, opts: ["Anticoagulants", "Opiates", "Anti-infective drugs", "Cardiovascular drugs"], a: 2, r: "With respiratory drugs and vaccines. (Sec. III)", w: ["Adults.", "Adults.", "", "Adults."]},
    {q: "Which describes a type A reaction?", lvl: 1, opts: ["Rare with a high mortality", "Seen decades after exposure", "Dose-dependent and predictable", "Appears only when the drug is stopped"], a: 2, r: "80% of ADRs. (Sec. IV)", w: ["Type B.", "Type D.", "", "Type E."]},
    {q: "What is the management of a type B reaction?", lvl: 1, opts: ["Reduce the dose by half and continue", "Withhold and avoid in future", "Reintroduce, then taper slowly", "Increase the dose and watch closely"], a: 1, r: "The reaction is not from the **dose**. (Sec. V)", w: ["Type A.", "", "Type E.", "Type F."]},
    {q: "Adrenal suppression after 3 months of prednisone is which type?", lvl: 2, opts: ["Type A", "Type B", "Type D", "Type C"], a: 3, r: "From the **cumulative dose**. (Sec. VI)", w: ["Not from one dose.", "It is expected.", "It occurs during use, not long after.", ""]},
    {q: "A woman on rifampicin gets pregnant while taking the pill correctly. Which type of ADR is this?", lvl: 2, opts: ["Type B", "Type D", "Type E", "Type F"], a: 3, r: "**Failure** from an enzyme inducer. (Sec. VII)", w: ["No host reaction.", "No delayed toxicity.", "No withdrawal.", ""]},
    {q: "Why are few drug trials done in children?", lvl: 1, opts: ["Children rarely receive any medicines in the hospital", "Adult doses are proven to work in every child", "Ethical and practical limits, small market", "The law forbids any drug study below 18 years"], a: 2, r: "So many drugs are used **off-label**. (Sec. VIII)", w: ["They often do.", "They are not.", "", "Trials are allowed with safeguards."]},
    {q: "Which is a criterion for a teratogen?", lvl: 1, opts: ["Causes random defects at any exposure", "Acts at a particular fetal stage", "Shows effects only at the moment of birth", "Affects every exposed fetus equally"], a: 1, r: "It is also **dose-dependent**. (Sec. IX)", w: ["The set is characteristic.", "", "May appear years later.", "Genotype matters."]},
    {q: "Which FDA category has positive evidence of human risk but may still be used?", lvl: 1, opts: ["A", "B", "X", "D"], a: 3, r: "If the disease is life-threatening and no safer drug exists. (Sec. X)", w: ["No risk.", "No confirmed risk.", "Contraindicated.", ""]},
    {q: "What does warfarin cause when taken in the first trimester?", lvl: 2, opts: ["Bleeding in the newborn brain", "Discolored teeth and enamel", "Sensorineural hearing loss", "Hypoplastic nasal bridge"], a: 3, r: "With **chondrodysplasia**. (Sec. XI)", w: ["Third trimester.", "Tetracycline.", "Aminoglycosides.", ""]},
    {q: "Which antibiotic is considered safe in pregnancy?", lvl: 1, opts: ["Tetracycline with food", "Ciprofloxacin by mouth", "Amoxicillin-clavulanic acid", "Gentamicin once a day in the clinic"], a: 2, r: "As are cephalosporins and erythromycin. (Sec. XII)", w: ["Teeth and bone.", "Cartilage.", "", "Ototoxicity."]},
    {q: "Why do non-depolarizing blockers spare the newborn?", lvl: 2, opts: ["They are highly ionized", "They are highly lipid soluble", "They are destroyed by the fetal liver", "They bind only adult receptors"], a: 0, r: "So they **do not cross** the placenta well. (Sec. XIII)", w: ["", "Would cross fast.", "Little reaches it.", "Not the reason."]},
    {q: "A new drug has no published lactation data. What is its category?", lvl: 1, opts: ["L1", "L2", "L5", "L3"], a: 3, r: "Automatically, however safe it may be. (Sec. XIV)", w: ["Needs wide use.", "Needs limited studies.", "Needs documented risk.", ""]},
    {q: "How does metoclopramide raise milk production?", lvl: 2, opts: ["It stimulates dopamine", "It blocks estrogen", "It releases oxytocin", "It blocks dopamine"], a: 3, r: "So **prolactin** rises. (Sec. XV)", w: ["Lowers prolactin.", "Not its action.", "Lets milk down, not its action.", ""]},
    {q: "Which method is followed today for pediatric dosing?", lvl: 1, opts: ["Clark's rule", "Young's formula", "mg/kg regimen", "Fried's formula"], a: 2, r: "From **standard references**. (Sec. XVI)", w: ["Historical.", "Historical.", "", "Historical."]},
    {q: "What is the primary determinant of the neonatal dosing interval?", lvl: 1, opts: ["Birth weight in grams", "Postmenstrual age", "APGAR score at 5 minutes", "Postnatal age alone"], a: 1, r: "It tracks renal maturity. (Sec. XVII)", w: ["Sets the dose in mg.", "", "Not used for dosing.", "The second qualifier."]},
    {q: "What is the ampicillin dose for severe infection in a child?", lvl: 1, opts: ["300 to 400 mg/kg/day", "25 to 50 mg/kg/day", "50 to 100 mg/kg/day", "100 to 200 mg/kg/day"], a: 0, r: "Every **4 to 6 hours**. (Sec. XVIII)", w: ["", "Neonatal range is per dose.", "Oral, mild to moderate.", "IV, mild to moderate."]},
    {q: "What is the maximum paracetamol per day in a child?", lvl: 1, opts: ["15 mg/kg or 1 g", "40 mg/kg or 2 g", "75 mg/kg or 4 g", "150 mg/kg or 8 g"], a: 2, r: "And no more than **5 doses**. (Sec. XIX)", w: ["Single dose.", "Too low.", "", "Toxic."]},
    {q: "How many mL of 250 mg/5 mL syrup give 150 mg?", lvl: 2, opts: ["1.5 mL", "3 mL", "5 mL", "6.25 mL"], a: 1, r: "150/250 x 5. (Sec. XX)", w: ["For 100 mg/mL drops.", "", "Gives 250 mg.", "For 120 mg/5 mL."]},
    {q: "What acyclovir schedule fits an eGFR of 30?", lvl: 1, opts: ["Full dose every 24 hours", "Full dose every 12 hours", "Half dose every 24 hours", "Half dose every 48 hours"], a: 1, r: "For **25 to 50**. (Sec. XXI)", w: ["For 10 to 25.", "", "Below 10.", "Not listed for acyclovir."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A teenager on fluoxetine took extra tablets and is agitated with HR 140 and high BP. What is the mechanism?", lvl: 3, opts: ["Dopamine receptor blockade in the brain", "Calcium release from muscle stores", "IgE cross-linking on the mast cells", "Excess serotonin in the synapse"], a: 3, r: "**Reuptake** is blocked. (Sec. IV)", w: ["Neuroleptic malignant syndrome.", "Malignant hyperthermia.", "Anaphylaxis.", ""]},
    {q: "A boy on carbamazepine for 2 weeks has fever, mouth erosions and target-like skin lesions. What is the best step?", lvl: 3, opts: ["Lower the dose and add an antihistamine", "Continue and treat the mouth lesions", "Stop it and never give it again", "Taper slowly over the next 4 weeks"], a: 2, r: "**Stevens-Johnson syndrome**, type B. (Sec. V)", w: ["It is not dose-related.", "It may progress.", "", "Exposure must end now."]},
    {q: "A child on clonazepam for 6 months stops suddenly and becomes agitated and sleepless. What should be done?", lvl: 3, opts: ["Avoid all benzodiazepines for life", "Restart it, then taper", "Double the previous dose for a month", "Observe, since it is a new illness"], a: 1, r: "**Type E** reaction. (Sec. VII)", w: ["Type B plan.", "", "No reason to exceed it.", "Timing fits withdrawal."]},
    {q: "A woman at 20 weeks took 15 g of paracetamol. What do you do about N-acetylcysteine?", lvl: 3, opts: ["Give it promptly", "Withhold it until after delivery", "Give it only if she signs for abortion", "Replace it with deferoxamine"], a: 0, r: "The danger is **untreated toxicity**. (Sec. X)", w: ["", "Risk of liver failure.", "No basis.", "For iron."]},
    {q: "A woman at 38 weeks took cotrimoxazole. What should be watched for in the newborn?", lvl: 3, opts: ["Jaundice", "Phocomelia", "Enamel hypoplasia", "Nasal hypoplasia"], a: 0, r: "**Sulfonamides** displace bilirubin and cause hemolysis. (Sec. XII)", w: ["", "Early exposure to thalidomide.", "Tetracycline.", "Warfarin in the first trimester."]},
    {q: "A nursing mother needs treatment for breast cancer with chemotherapy. What is the advice?", lvl: 3, opts: ["Breastfeed and watch for jaundice", "Breastfeed and watch for drowsiness", "Do not breastfeed", "Breastfeed just before each infusion only"], a: 2, r: "**Anticancer drugs** are contraindicated. (Sec. XV)", w: ["For sulfonamides.", "For anticonvulsants.", "", "Drug stays in milk for days."]},
    {q: "A 5-day-old, 38 weeks, 2.8 kg, has sepsis. What is the ampicillin order at 50 mg/kg/dose?", lvl: 3, opts: ["140 mg every 6 hours", "140 mg every 12 hours", "70 mg every 8 hours", "280 mg every 12 hours"], a: 1, r: "PMA **37 to 44**, 0 to 7 days. (Sec. XVII)", w: ["PMA 45 or more.", "", "25 mg/kg, and above 7 days.", "100 mg/kg."]},
    {q: "The same baby is now 10 days old and still on ampicillin. How does the interval change?", lvl: 4, opts: ["Every 12 hours", "Every 8 hours", "Every 6 hours", "Every 24 hours"], a: 1, r: "Postnatal age is above 7 days. (Sec. XVII)", w: ["For 0 to 7 days.", "", "PMA 45 or more.", "Gentamicin."]},
    {q: "A 12-kg child was ordered 5 mL of 120 mg/5 mL syrup. The parent gave 5 mL of 100 mg/mL drops. What dose was received?", lvl: 4, opts: ["About 42 mg/kg", "About 10 mg/kg", "About 20 mg/kg", "About 8 mg/kg"], a: 0, r: "500 mg / 12 kg, four times the order. (Sec. XX)", w: ["", "The intended dose.", "Half of the true value.", "Used 100 mg in total."]},
    {q: "A woman on low-dose methotrexate reports an itchy scalp, then mouth sores. What is the best next step?", lvl: 3, opts: ["Change the shampoo and review after one month", "Advise gargles and careful brushing of the teeth", "Stop the drug and check the blood count", "Double the dose, since the disease is not controlled"], a: 2, r: "Early **mucositis** may precede pancytopenia and renal injury. (Sec. I)", w: ["Misses the drug reaction.", "Treats it as singaw.", "", "Would worsen toxicity."]},
    {q: "A normal-looking newborn was exposed to methamphetamine throughout pregnancy. What should the family be told?", lvl: 3, opts: ["A normal examination excludes any effect of the drug", "Limb defects are likely to appear within the first year", "Development needs long-term follow-up", "Only the mother is affected, since it does not cross"], a: 2, r: "**Functional** effects may show at 3 to 5 years. (Sec. IX)", w: ["Function may still be impaired.", "Malformations are present at birth.", "", "It crosses the placenta."]},
    {q: "A mother received IV diazepam 20 minutes before delivery. What is expected in the newborn?", lvl: 3, opts: ["Hypotonia and poor breathing", "Rigidity and high fever", "Jaundice and hemolysis", "No effect, since it does not cross"], a: 0, r: "With **hypothermia**, since diazepam is excreted poorly. (Sec. XIII)", w: ["", "Not a benzodiazepine effect.", "Sulfonamides.", "It crosses within minutes."]},
    {q: "A child on amoxicillin has an eGFR of 6. Which change fits the table?", lvl: 3, opts: ["Give it every 8 hours at the full dose", "Give it every 12 hours at the full dose", "Give 875 mg tablets once every 7 days", "Give it every 24 hours"], a: 3, r: "At **50 to 100%** of the usual dose. (Sec. XXI)", w: ["For normal function.", "For 10 to 29.", "Not allowed below 30.", ""]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "All pairs are correct EXCEPT:", lvl: 4, opts: ["Phocomelia: type D", "Optic neuritis from ethambutol: type C", "Tardive dyskinesia: type A", "Malignant hyperthermia: type B"], a: 2, r: "Pattern: NOT item. It is **type D**. (Sec. III)", w: ["Correct.", "Correct.", "", "Correct."]},
    {q: "By Clark's rule, what is the dose for a 30-lb child if the adult dose is 500 mg?", lvl: 3, opts: ["45 mg", "150 mg", "100 mg", "250 mg"], a: 2, r: "Pattern: calculation. 30 x 500 / 150. (Sec. XVI)", w: ["Used the weight in kg.", "Used the divisor as the dose.", "", "Halved the adult dose."]},
    {q: "What is the gentamicin dose for a 1-day-old, 36 weeks, 2.5 kg?", lvl: 3, opts: ["10 mg every 12 hours", "10 mg every 24 hours", "11 mg every 36 hours", "12.5 mg every 48 hours"], a: 1, r: "Pattern: table reading. **4 mg/kg** at 35 weeks or more. (Sec. XVII)", w: ["Interval is for ampicillin.", "", "For 30 to 34 weeks.", "For 29 weeks or less."]},
    {q: "A 20-kg child needs ampicillin 100 mg/kg/day every 6 hours. What is each dose?", lvl: 3, opts: ["500 mg", "2,000 mg", "667 mg", "333 mg"], a: 0, r: "Pattern: day vs dose. 2,000 mg / **4 doses**. (Sec. XVIII)", w: ["", "The daily total.", "Divided by 3.", "Divided by 6."]},
    {q: "What is the most paracetamol a 12-kg child may take in 24 hours?", lvl: 3, opts: ["180 mg", "1,080 mg", "900 mg", "4,000 mg"], a: 2, r: "Pattern: calculation. **75 mg/kg** x 12, in no more than 5 doses. (Sec. XIX)", w: ["One dose at 15 mg/kg.", "Six doses of 15 mg/kg, one too many.", "", "The cap for large children and adults."]},
    {q: "Which event is an ADE but NOT an ADR?", lvl: 4, opts: ["Palpitation an hour after nebulized salbutamol", "Rash two days after starting penicillin", "Toothache a day after salbutamol", "Dry mouth on a tricyclic antidepressant"], a: 2, r: "Pattern: definition trap. No causal link. (Sec. II)", w: ["Explained by beta stimulation.", "Attributed to the drug.", "", "Anticholinergic effect."]},
    {q: "Which drug property favors passage into breast milk?", lvl: 4, opts: ["Low protein binding", "High molecular weight", "High ionization in plasma", "Fast maternal clearance"], a: 0, r: "Pattern: apply the factors. **Free drug** passes. (Sec. XIV)", w: ["", "Passes poorly.", "Passes poorly.", "Lowers the level."]}
  ]}
], match: [
  {id: "m16.2-match1", title: "Reaction and ADR type", left: "Reaction", right: "Type", pairs: [
    ["Bleeding with warfarin", "Augmented"],
    ["Anaphylaxis from penicillin", "Bizarre"],
    ["Jaw osteonecrosis with bisphosphonates", "Chronic"],
    ["Vaginal cancer after DES in utero", "Delayed"],
    ["Rebound hypertension from clonidine", "End of use"]
  ], extra: ["Medication error"]},
  {id: "m16.2-match2", title: "Drug and fetal or neonatal harm", left: "Drug", right: "Harm", pairs: [
    ["Thalidomide", "Phocomelia"],
    ["Tetracycline", "Tooth discoloration"],
    ["Streptomycin", "Hearing loss"],
    ["Warfarin", "Hypoplastic nasal bridge"],
    ["Chloramphenicol", "Gray baby syndrome"]
  ], extra: ["Tardive dyskinesia"]},
  {id: "m16.2-match3", title: "Drug and effect while nursing", left: "Drug", right: "Effect or advice", pairs: [
    ["Metoclopramide", "Raises milk production"],
    ["Bromocriptine", "Lowers milk production"],
    ["Dapsone", "Monitor for jaundice"],
    ["Phenobarbital", "Monitor for drowsiness"],
    ["Anticancer drugs", "Contraindicated"]
  ], extra: ["Causes phocomelia"]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m16.2", value: {title: "M16.2 · Pediatric Therapeutics 2", tables: [
  {title: "ADR types", head: ["Type", "Key", "Example"], rows: [
    ["A", "Dose", "Opioid apnea"],
    ["B", "Host", "Anaphylaxis"],
    ["C", "Cumulative dose", "HPA suppression"],
    ["D", "Time", "DES"],
    ["E", "Withdrawal", "Clonidine"],
    ["F", "Failure", "Pill with inducer"]
  ]},
  {title: "FDA categories", head: ["Letter", "Meaning"], rows: [
    ["A", "No risk in women"],
    ["B", "No risk in animals or not confirmed in women"],
    ["C", "Human data lacking"],
    ["D", "Human risk, benefit may justify"],
    ["X", "Contraindicated"]
  ]},
  {title: "Antibiotics to avoid in pregnancy", head: ["Drug", "Harm"], rows: [
    ["Tetracycline", "Teeth and bone"],
    ["Aminoglycosides", "Hearing"],
    ["Sulfonamides", "Jaundice near term"],
    ["Chloramphenicol", "Gray baby"],
    ["Ciprofloxacin", "Cartilage"]
  ]},
  {title: "Lactation", head: ["Category", "Example"], rows: [
    ["L1", "Paracetamol, ibuprofen"],
    ["L2", "Cephalosporins"],
    ["L3", "Morphine"],
    ["L4", "Lithium"],
    ["L5", "Contraindicated"]
  ]},
  {title: "Formulas", head: ["Rule", "Formula"], rows: [
    ["Clark", "Pounds x dose / 150"],
    ["Fried", "Months x dose / 150"],
    ["Young", "Age / (age + 12) x dose"],
    ["BSA", "BSA x dose / 1.73"]
  ]},
  {title: "Doses to know", head: ["Drug", "Dose"], rows: [
    ["Ampicillin, neonate", "25 to 50 mg/kg/dose"],
    ["Gentamicin, 35 weeks or more", "4 mg/kg every 24 hours"],
    ["Ampicillin, child", "100 to 200 mg/kg/day"],
    ["Ampicillin, severe", "300 to 400 mg/kg/day"],
    ["Paracetamol", "10 to 15 mg/kg/dose"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
