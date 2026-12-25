// PHARM20 Midterms M11 Beta-Lactam and other Cell Wall and Membrane Active Antibiotics
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m11", short: "M11 · Beta-Lactams and Cell Wall Agents",
  meta: "Module 11 · Dr. Armin S. Masbang · August 13, 2026",
  look: "vivid",
  sections: [
  { id:"m11-s1", n:"I", title:"Study Tips and the Suffix Rules for Classifying Antibiotics", blocks:[
    {t:"note", label:"Source note", text:"This module is built from the notes of the discussion by Dr. Armin Masbang. The trans uses four legend icons, carried here as pills: brain for Must Know, notepad for Old Transes, book for Book, and a star for Highlighted. It also uses its own colour code: blue for must-know items, green for drugs available in the Philippines, and red for must-know dosing."},
    {t:"key", label:"Dr. Masbang's study tips", items:[
      "**Classify antibiotics** before anything else.",
      "**Master the basic antibiotic coverage.**",
      "**Know the generalizations and the exceptions.**",
      "There is no need to memorize the dose, except where the trans marks a dose in red."
    ]},
    {t:"prose", text:"The fastest way into this module is the **suffix**. Almost every agent announces its class in its name, so a drug you have never seen can still be placed in the right family and given the right coverage."},
    {t:"table", title:"Suffix rules {MK}", caption:"The generalization the whole module is built on.", head:["Class","Suffix","Example"], rows:[
      ["**Penicillin**","**-cillin**","**Amoxicillin**"],
      ["**Cephalosporin**","**Cef-** or **Ceph-**","**Cefazolin**, **cephalexin**"],
      ["**Carbapenem**","**-penem**","**Meropenem**"],
      ["**Monobactam**","**-am**","**Aztreonam**"],
      ["**Glycopeptide**","**-cin** or **-nin**","**Vancomycin**, **teicoplanin**"],
      ["**Lipopeptide**","**-cin**","**Daptomycin**"]
    ]},
    {t:"key", label:"The three coverages to carry into every slide {MK}", items:[
      "**Vancomycin and linezolid: Gram-positive.**",
      "**Aztreonam: Gram-negative.**",
      "**Penicillins: Gram-positive and Gram-negative.**"
    ]},
    {t:"figure", slot:"m11-f1", caption:"Figure No. 1 Guide tables, the colour-coded coverage chart laid out by VRE, MRSA, Gram-positives, Gram-negatives, Pseudomonas, anaerobes and atypicals, with each drug class drawn as a bar across the organisms it reaches."},
    {t:"figure", slot:"m11-f2", caption:"Figure No. 2 Guide tables, the antibiotic susceptibilities in intensive care chart, split into a Gram-positive half with cocci and a Gram-negative half with the Enterobacteriaceae, non-fermenters and anaerobes, and each agent drawn as a bar across its coverage."}
  ]},
  { id:"m11-s2", n:"II", title:"Beta-Lactam Antibiotics: the Ring, the Mechanism and Resistance", blocks:[
    {t:"key", label:"What makes a beta-lactam {MK}", items:[
      "It **contains a beta-lactam ring**.",
      "These are the **most commonly used antibiotics** in the clinical and hospital settings.",
      "They are classified into **penicillin**, **monobactam**, **cephalosporins** and **carbapenems**."
    ]},
    {t:"figure", slot:"m11-f3", caption:"Figure No. 3 Beta-lactam chemistries, showing the penicillin nucleus with its fused thiazolidine ring, the monocyclic ring of the monobactam aztreonam, the cephalosporin nucleus and the carbapenem nucleus, with the beta-lactam ring highlighted in each."},
    {t:"key", label:"Penicillin structure {MK}", items:[
      "**Thiazolidine ring.**",
      "**Beta-lactam ring.**",
      "**Secondary amino group**, written RNH.",
      "**Carboxyl acid side chain.**",
      "The structural integrity of the 6-aminopenicillanic acid nucleus is **essential for the biologic activity** of these compounds."
    ]},
    {t:"figure", slot:"m11-f4", caption:"Figure No. 4 Structure of penicillin, with the acylamino side chain, the thiazolidine ring, the beta-lactam ring and the carboxylic acid side chain labelled around the numbered 6-aminopenicillanic acid nucleus."},
    {t:"key", label:"Mechanism of action {MK}", items:[
      "Beta-lactams inhibit bacterial growth by interfering with the transpeptidation reaction of bacterial cell wall synthesis.",
      "This holds **for penicillin and for the other beta-lactams**."
    ]},
    {t:"table", title:"The four mechanisms of beta-lactam resistance {MK}", caption:"A common problem due to the overuse of antibiotics.", head:["Number","Mechanism"], rows:[
      ["**1**","**Inactivation of the antibiotic by beta-lactamase**"],
      ["**2**","**Modification of the target PBPs**, that is the penicillin-binding proteins"],
      ["**3**","Impaired penetration of the drug to the target PBPs"],
      ["**4**","**Antibiotic efflux**"]
    ]},
    {t:"key", label:"Enzyme subclassifications, the substances that cause resistance {MK}", items:[
      "**AmpC beta-lactamase.**",
      "**Extended-spectrum beta-lactamases**, abbreviated **ESBLs**.",
      "**Carbapenemase.** **Carbapenems are hydrolyzed by metallo-beta-lactamase.**"
    ]}
  ]},
  { id:"m11-s3", n:"III", title:"Penicillin Classification and Formulations", blocks:[
    {t:"table", title:"The four penicillin groups {MK}", caption:"Group and the agents under it.", head:["Group","Agents"], rows:[
      ["**Penicillins**","**Penicillin G**, **penicillin V**. Penicillin V is oral but not available in the Philippines"],
      ["**Antistaphylococcal penicillins**","**Cloxacillin**, **dicloxacillin**, **nafcillin**, **oxacillin**"],
      ["**Extended-spectrum penicillins**","The **aminopenicillins** and the **antipseudomonal penicillins**: **amoxicillin**, **ampicillin**, **piperacillin**, **ticarcillin**"]
    ]},
    {t:"figure", slot:"m11-f5", caption:"Figure No. 5 Penicillin classification tree, branching penicillins into natural penicillins with penicillin G and penicillin V, antistaphylococcal penicillins with cloxacillin, dicloxacillin, nafcillin and oxacillin, extended-spectrum aminopenicillins with amoxicillin and ampicillin, and extended-spectrum antipseudomonal penicillins with piperacillin, ticarcillin and carbenicillin which is historical."},
    {t:"key", label:"Why the antipseudomonals matter", items:[
      "According to Doc, the **antipseudomonals are very important**, because Pseudomonas aeruginosa is a notorious causative agent for healthcare associated infections.",
      "Particularly hospital acquired pneumonia, ventilator associated pneumonia, and sometimes even **catheter related infection**."
    ]},
    {t:"key", label:"Penicillin units and formulations {MK}", items:[
      "The activity of penicillin G was originally defined in units.",
      "Crystalline sodium penicillin G contains approximately `1600 units/mg`.",
      "The conversion: **`1 unit` is `0.6 mcg`**, and `1 million units` of penicillin is `0.6 g`."
    ]}
  ]},
  { id:"m11-s4", n:"IV", title:"Penicillin Pharmacokinetics, Dosing and Excretion", blocks:[
    {t:"key", label:"Absorption and route {MK}", items:[
      "The two properties that govern it are **acid stability** and **protein binding**.",
      "Absorption of most oral penicillins is impaired by food, so they are taken at least `1 to 2 hours` before a meal.",
      "**Amoxicillin is the exception**, and can be taken with food.",
      "Intravenous administration of penicillin G is preferred to the intramuscular route, because intramuscular administration causes **irritation and local pain at large doses**. **Lidocaine is sometimes incorporated** when it is given intramuscularly, and with large doses the injection is done at large muscle groups.",
      "Benzathine and procaine penicillins are formulated to delay absorption, resulting in **prolonged blood and tissue concentrations**."
    ]},
    {t:"table", title:"Depot penicillin dosing {HL}", caption:"The doses the trans marks in red.", head:["Preparation","Dose and route","Effect"], rows:[
      ["**Procaine penicillin**","`600,000 units` as a single intramuscular injection","Concentrations maintained for `12 to 24 hours`"],
      ["**Benzathine penicillin**","`1.2 million units` as a single intramuscular injection","Maintains serum levels above `0.2 mcg/mL` for `10 days`. Sufficient to treat beta-hemolytic streptococcal infection. Given intramuscularly once every 3 to 4 weeks to prevent infection"],
      ["**Benzathine penicillin**","`2.4 million units` intramuscularly, once a week for 1 to 3 weeks","Effective in the treatment of **syphilis**. A **single dose** for primary, secondary and early latent syphilis. **Once a week for 3 weeks** for late latent syphilis"]
    ]},
    {t:"key", label:"Excretion: the standard and the exceptions {MK}", items:[
      "Renal excretion is the standard. Penicillins are **rapidly excreted by the kidneys**.",
      "Half-life with **normal renal function: approximately `30 minutes`**.",
      "Half-life in renal failure: may be as long as `10 hours`.",
      "**Biliary clearance is the exception.** Nafcillin is primarily cleared by biliary excretion.",
      "Oxacillin, dicloxacillin and cloxacillin are eliminated by both the kidney and biliary excretion, so no dosage adjustment is required for these drugs in renal failure."
    ]}
  ]},
  { id:"m11-s5", n:"V", title:"Penicillin Drug Profiles: Natural, Antistaphylococcal and Extended-Spectrum", blocks:[
    {t:"table", title:"Table No. 1 Penicillin G and penicillin V", caption:"The natural penicillins.", head:["Field","Penicillin G","Penicillin V"], rows:[
      ["**Coverage**","**Streptococci**, **meningococci**, **enterococci**, **penicillin-susceptible pneumococci**, staphylococci that do not produce beta-lactamase, **Treponema pallidum** and many other **spirochetes**, **Clostridium species**, **Actinomyces** and other **Gram-positive rods**, and non-beta-lactamase-producing Gram-negative anaerobic organisms","Same spectrum, but **less active** than penicillin G"],
      ["**Route**","**Intravenous** and **intramuscular**","**Oral**. **Not available in the Philippines**"],
      ["**Clinical use**","The **drug of choice** for the organisms above when they remain susceptible","**Minor infections**, because of its lower activity and the need for larger oral doses"]
    ]},
    {t:"key", label:"Resistance in the natural penicillins", items:[
      "Most staphylococci are now resistant to penicillin G, because they **produce beta-lactamase**.",
      "Penicillin V is less active than penicillin G against **Neisseria species** and **anaerobes**."
    ]},
    {t:"table", title:"Table No. 2 Antistaphylococcal penicillins", caption:"Methicillin, nafcillin, oxacillin, cloxacillin and dicloxacillin.", head:["Field","Detail"], rows:[
      ["**Agents**","**Methicillin** (historical), **nafcillin**, **oxacillin**, **cloxacillin**, **dicloxacillin**"],
      ["**Why they exist**","They are **resistant to staphylococcal beta-lactamases**, which is what destroys penicillin G"],
      ["**Coverage**","**Staphylococci** and **streptococci**. They are not active against enterococci, **anaerobic bacteria** or Gram-negative cocci and rods"],
      ["**Clinical use**","Infections caused by **beta-lactamase-producing staphylococci**, which means methicillin-sensitive Staphylococcus aureus or **MSSA**"],
      ["**Resistance**","**MRSA**, methicillin-resistant Staphylococcus aureus, is resistant to this whole group through an **altered PBP**, not through beta-lactamase"]
    ]},
    {t:"table", title:"Table No. 3 Aminopenicillins", caption:"Ampicillin and amoxicillin.", head:["Field","Detail"], rows:[
      ["**Agents**","**Ampicillin**, **amoxicillin**"],
      ["**Coverage**","The spectrum of penicillin G **plus** some Gram-negative organisms: Haemophilus influenzae, **Escherichia coli**, **Proteus mirabilis**, **Listeria monocytogenes** and **enterococci**"],
      ["**Beta-lactamase**","They are **destroyed by beta-lactamases**, so they are commonly combined with a beta-lactamase inhibitor such as **clavulanic acid** or **sulbactam**"],
      ["**Clinical use**","Upper respiratory tract infection, **otitis media**, **sinusitis**, urinary tract infection, **listeriosis**, and **Helicobacter pylori** regimens"],
      ["**Pharmacokinetic note**","Amoxicillin is better absorbed orally than ampicillin, and amoxicillin absorption is not impaired by food"]
    ]},
    {t:"table", title:"Table No. 4 Antipseudomonal penicillins", caption:"Piperacillin, ticarcillin and the historical carbenicillin.", head:["Field","Detail"], rows:[
      ["**Agents**","**Piperacillin**, **ticarcillin**, and **carbenicillin** which is now historical"],
      ["**Coverage**","The aminopenicillin spectrum **plus Pseudomonas aeruginosa**, **Enterobacter**, **Klebsiella** when combined with an inhibitor, and many **Gram-negative rods**"],
      ["**Combinations**","**Piperacillin-tazobactam** and **ticarcillin-clavulanate**, which add **beta-lactamase-producing staphylococci** and **Bacteroides fragilis**"],
      ["**Clinical use**","**Healthcare-associated infections**, especially hospital acquired pneumonia, ventilator associated pneumonia, **intra-abdominal infection** and **febrile neutropenia**"]
    ]},
    {t:"note", label:"Doc's point on the antipseudomonals", text:"Doc returns to this group often, because the organism they cover is the one that keeps turning up in ventilated and catheterized patients in the wards."}
  ]},
  { id:"m11-s6", n:"VI", title:"Penicillin Toxicity and Hypersensitivity", blocks:[
    {t:"prose", text:"**Penicillins are remarkably non-toxic.** Most of their serious adverse effects are **hypersensitivity reactions**, not direct organ poisoning, and the few organ-specific effects belong to named members of the class."},
    {t:"figure", slot:"m11-f6", caption:"Figure No. 6 Safety profile and organ-specific toxicity map, a body outline linking seizures at the brain, GI upset at the gut, hepatitis at the liver, neutropenia at the marrow, interstitial nephritis at the kidney, and systemic anaphylaxis as a whole-body reaction."},
    {t:"table", title:"Organ-specific penicillin toxicities {MK}", caption:"Which member of the class causes which problem.", head:["Toxicity","Drug and detail"], rows:[
      ["**Seizures**","Caused by **high doses of penicillin** in patients with **renal failure**"],
      ["**Gastrointestinal upset**","**Nausea**, **vomiting** and **diarrhea** caused by **large doses of oral penicillins**"],
      ["**Hepatitis**","Linked specifically to **oxacillin**"],
      ["**Neutropenia**","Linked specifically to **nafcillin**"],
      ["**Interstitial nephritis**","Linked to **methicillin**, which is why that drug was discontinued"],
      ["**Systemic anaphylaxis**","Very rare, about `0.05%` of recipients. A general history of reaction is unreliable"]
    ]},
    {t:"key", label:"Hypersensitivity figures {MK}", items:[
      "`5 to 8%` of people claim a history of penicillin allergy.",
      "**Anaphylaxis occurs in about `0.05%` of recipients.**",
      "Reactions range from **urticarial skin rash** to **angioedema** and **full anaphylaxis**.",
      "Allergy to one penicillin means allergy to all of them, because the reaction is to the shared nucleus and its degradation products."
    ]},
    {t:"table", title:"Table No. 8 Drugs of choice for common organisms", caption:"The trans's summary of which penicillin goes with which organism.", head:["Organism or setting","Drug of choice"], rows:[
      ["**Streptococcus pyogenes**, **Streptococcus pneumoniae** if susceptible","**Penicillin G**"],
      ["**Treponema pallidum**, meaning syphilis","**Benzathine penicillin G**"],
      ["**Methicillin-sensitive Staphylococcus aureus**","**Oxacillin**, **nafcillin**, **cloxacillin** or **dicloxacillin**"],
      ["**Listeria monocytogenes**","**Ampicillin**, usually with gentamicin"],
      ["**Enterococcus faecalis**","**Ampicillin**, usually with gentamicin"],
      ["**Haemophilus influenzae**, **Escherichia coli** in community infection","**Amoxicillin** or **amoxicillin-clavulanate**"],
      ["**Pseudomonas aeruginosa**","**Piperacillin-tazobactam**"],
      ["**Bacteroides fragilis** and mixed intra-abdominal infection","**Piperacillin-tazobactam**"]
    ]}
  ]},
  { id:"m11-s7", n:"VII", title:"Cephalosporins: Structure and the Generational Spectrum Shift", blocks:[
    {t:"key", label:"Cephalosporin basics {MK}", items:[
      "Cephalosporins are **similar to penicillins**, but they are more stable to many bacterial beta-lactamases and therefore have a **broader spectrum of activity**.",
      "The nucleus is **7-aminocephalosporanic acid**, which closely resembles the 6-aminopenicillanic acid of the penicillins.",
      "Cephalosporins are inactive against enterococci and Listeria monocytogenes, whatever the generation."
    ]},
    {t:"figure", slot:"m11-f8", caption:"Figure No. 8 The two nuclei side by side, the penicillin nucleus or 6-APA with its thiazolidine and beta-lactam rings, and the cephalosporin nucleus with its dihydrothiazine and beta-lactam rings."},
    {t:"prose", text:"The **generational spectrum shift** is the single idea that organizes the whole class. As the generation number rises, **Gram-positive activity falls and Gram-negative activity rises**, until the fifth generation turns the curve back toward the Gram-positives by adding **MRSA** coverage."},
    {t:"figure", slot:"m11-f7", caption:"Figure No. 7 Cephalosporins, an arrow across the five generations showing Gram-positive beta-lactamase resistance falling to the left, Gram-negative beta-lactamase resistance rising to the right, and the fifth generation covering both."},
    {t:"figure", slot:"m11-f9", caption:"Figure No. 9 The generational spectrum shift of cephalosporins, a spectrum slider from Gram-positive through Gram-negative to broad or resistant including MRSA, with a grid scoring each generation for Gram-positive activity, Gram-negative activity and beta-lactamase stability."},
    {t:"table", title:"Spectrum and stability by generation {MK}", caption:"Read the Gram-positive column falling and the Gram-negative column rising.", head:["Generation","Gram-positive","Gram-negative","Beta-lactamase stability"], rows:[
      ["**1st generation**","`+++`","`+/-`","**Easily hydrolyzed**"],
      ["**2nd generation**","`++`","`+`","`+`"],
      ["**3rd generation**","`+/-`","`++`","`++`"],
      ["**4th generation**","`+/-`","`+++`","`+++`"],
      ["**5th generation**","`+/-`, plus **MRSA**","`+++`","`+++`"]
    ]}
  ]},
  { id:"m11-s5b", n:"V-B", title:"The Full Drug Profile Tables", blocks:[
    {t:"table", title:"Table No. 1 Natural penicillins, in full", caption:"Antibiotic, bacterial coverage and clinical indication as the trans gives them.", head:["Antibiotic and route","Bacterial coverage","Clinical indication"], rows:[
      ["**Penicillin G**, intramuscular or intravenous","**Gram-positive**: streptococci, meningococci, some enterococci, non-beta-lactamase staphylococci, **Actinomyces**, **Clostridium** species. **Gram-negative**: meningococci, non-beta-lactamase anaerobes. **Spirochetes**: Treponema pallidum, **Leptospira interrogans**","Infections by these organisms: **streptococcal infection**, **pharyngitis**, **syphilis**, **leptospirosis**"],
      ["**Penicillin V**, oral","The same organisms, with lower activity","**Indicated only in minor infections**"]
    ]},
    {t:"case", label:"Question from the trans", prompt:"What illness is caused by Treponema pallidum?", text:"**Syphilis.** Penicillin has **strong antimicrobial activity against spirochetes**, which is why a depot penicillin remains the treatment of choice."},
    {t:"table", title:"Table No. 2 Antistaphylococcal penicillins, in full", caption:"The isoxazolyl penicillins and the intravenous agents.", head:["Drug and route","Bacterial coverage","Clinical indication"], rows:[
      ["**Isoxazolyl penicillins**, oral: **cloxacillin**, **dicloxacillin**","**Beta-lactamase-producing staphylococci**; **penicillin-susceptible strains** of streptococci and pneumococci","**Oral cloxacillin or dicloxacillin**: mild to moderate **localized staphylococcal infections**"],
      ["**Intravenous**: **methicillin** (the first antistaphylococcal penicillin), **oxacillin**, **nafcillin**","The same coverage by the parenteral route","**Intravenous oxacillin or nafcillin**: serious **systemic staphylococcal infections**"]
    ]},
    {t:"note", label:"Methicillin's place", text:"Methicillin was the **first antistaphylococcal penicillin** and is **not used anymore because of toxicity**, specifically interstitial nephritis. Its name survives only in the term methicillin-resistant Staphylococcus aureus."},
    {t:"table", title:"Table No. 3 Aminopenicillins, in full", caption:"Amoxicillin and ampicillin compared.", head:["Antibiotic and route","Bacterial coverage","Clinical indication"], rows:[
      ["**Amoxicillin**, oral","**Gram-positive and Gram-negative bacteria**, **pneumococci**","**Any mild infection** caused by these organisms"],
      ["**Ampicillin**, intravenous","Gram-positive and Gram-negative bacteria, **pneumococci**, **enterococci**, **Listeria monocytogenes**, **beta-lactamase-negative strains** of Gram-negative cocci and bacilli, **Shigella** and **anaerobes**","**Any mild infection** caused by these organisms, plus **shigellosis** and **listeriosis**"]
    ]},
    {t:"table", title:"Table No. 4 Antipseudomonal penicillins, in full", caption:"The two chemical subgroups and the must-know rules.", head:["Subgroup and drugs","Bacterial coverage","Must-know rules"], rows:[
      ["**Carboxypenicillins**: **carbenicillin**, **ticarcillin**","Broadest spectrum, including **pneumococci**, **Shigella**, anaerobes, Listeria monocytogenes, Escherichia coli, **Klebsiella pneumoniae** and crucially **Pseudomonas aeruginosa**","Carbenicillin is no longer used in the USA"],
      ["**Ureidopenicillins**: **piperacillin**, **mezlocillin**, **azlocillin**","The same broad spectrum, with **Pseudomonas aeruginosa** coverage","Antipseudomonal penicillin is frequently used in combination with an aminoglycoside or a fluoroquinolone for pseudomonal infections **outside the urinary tract**"]
    ]},
    {t:"table", title:"Table No. 5 Carboxypenicillins, in detail", caption:"Carbenicillin and ticarcillin.", head:["Antibiotic","Bacterial coverage","Clinical indication"], rows:[
      ["**Carbenicillin**, the first antipseudomonal carboxypenicillin","**Pneumococci**, Gram-positive and Gram-negative bacteria, **Shigella** and anaerobes, **Listeria monocytogenes**, and beta-lactamase-negative strains of Gram-negative cocci and bacilli such as **Escherichia coli** and **Pseudomonas aeruginosa**. **Less enterococcal activity**","**No longer used in the USA**"],
      ["**Ticarcillin**","The same spectrum","Any **serious infection** caused by these organisms. Frequently combined with an **aminoglycoside or fluoroquinolone** outside the urinary tract"]
    ]},
    {t:"table", title:"Table No. 6 Ureidopenicillins, in detail", caption:"Piperacillin, mezlocillin and azlocillin.", head:["Antibiotic","Bacterial coverage","Clinical indication"], rows:[
      ["**Piperacillin**, **mezlocillin**, **azlocillin**","**Pneumococci**, Gram-positive and Gram-negative bacteria, **Shigella** and anaerobes, **Listeria monocytogenes**, beta-lactamase-negative strains of Gram-negative cocci and bacilli such as **Escherichia coli** and **Klebsiella pneumoniae**, and **Pseudomonas aeruginosa**","Any **serious infection** caused by these organisms, frequently with an **aminoglycoside or fluoroquinolone** outside the urinary tract"]
    ]},
    {t:"table", title:"Table No. 7 The pathogen coverage master map", caption:"A tick marks coverage. Read across each penicillin group.", head:["Group","Gram-positive cocci (Strep, Entero)","Staph (MSSA)","Gram-negative bacilli (Escherichia coli, Shigella)","Pseudomonas","Anaerobes"], rows:[
      ["**Natural penicillins**","Yes","No","No","No","Yes"],
      ["**Antistaphylococcal penicillins**","No","Yes","No","No","No"],
      ["**Aminopenicillins**","Yes","No","Yes","No","Yes"],
      ["**Antipseudomonal penicillins**","Yes","Yes","Yes","Yes","Yes"]
    ]},
    {t:"key", label:"Penicillin safety, as the trans words it", items:[
      "**Penicillins are generally well-tolerated.**",
      "Most of the serious adverse effects are due to hypersensitivity.",
      "A history of penicillin reaction is not reliable: about `5 to 8%` claim such a history, but only a small number will have an allergic reaction when given penicillin.",
      "Allergic reactions include anaphylactic shock, which is **very rare**, about `0.05%` of recipients."
    ]},
    {t:"table", title:"Table No. 8 Drugs of choice for each clinical condition", caption:"The trans's own summary table.", head:["Clinical condition","First-line drug of choice"], rows:[
      ["**Syphilis**","**Benzathine penicillin G**, intramuscular depot"],
      ["**Severe systemic staphylococcal infection**","**Oxacillin** or **nafcillin**, intravenously"],
      ["**Mild staphylococcal infection**","**Cloxacillin** or **dicloxacillin**"],
      ["**Listeriosis** or **shigellosis**","**Ampicillin**"],
      ["**Serious Pseudomonas infection**","**Piperacillin** or **ticarcillin** plus an **aminoglycoside** or a **fluoroquinolone**"]
    ]}
  ]},
  { id:"m11-s8", n:"VIII", title:"Cephalosporins by Generation", blocks:[
    {t:"table", title:"Table No. 5 First generation cephalosporins {MK}", caption:"Agents, coverage and use.", head:["Field","Detail"], rows:[
      ["**Oral agents**","**Cefadroxil**, **cephalexin**, **cephalothin**, **cephapirin**, **cefradine**"],
      ["**Intravenous agent**","**Cefazolin**"],
      ["**Coverage**","Gram-positive cocci, meaning **streptococci** and methicillin-sensitive staphylococci, plus the three Gram-negatives remembered as **PEcK**: **Proteus mirabilis**, **Escherichia coli** and **Klebsiella pneumoniae**"],
      ["**Clinical use**","**Surgical prophylaxis** and **skin and soft tissue infections**"]
    ]},
    {t:"figure", slot:"m11-f10", caption:"Figure No. 10 First generation cephalosporins, a two-column table listing the oral agents cefadroxil, cephalexin, cephalothin, cephapirin and cefradine against the single intravenous agent cefazolin."},
    {t:"note", label:"Why cefazolin for surgery", text:"Cefazolin is the standard surgical prophylaxis agent because it covers the skin flora that contaminate a clean wound, it is given intravenously, and its half-life lets a single pre-incision dose carry most operations."},
    {t:"table", title:"Table No. 6 Second generation cephalosporins {MK}", caption:"Agents, coverage and use.", head:["Field","Detail"], rows:[
      ["**Oral agents**","**Cefaclor**, **cefuroxime axetil**, **cefprozil**"],
      ["**Intravenous agents**","**Cefoxitin**, **cefuroxime**, **cefotetan**"],
      ["**Coverage**","First generation coverage plus Haemophilus influenzae, **Moraxella catarrhalis**, **Neisseria** species, and for the **cephamycins** cefoxitin and cefotetan, **anaerobes** including **Bacteroides fragilis**"],
      ["**Clinical use**","**Respiratory tract infections** and, for the cephamycins, anaerobic and intra-abdominal or pelvic infection"]
    ]},
    {t:"figure", slot:"m11-f11", caption:"Figure No. 11 Second generation cephalosporins, the oral column with cefaclor, cefuroxime and cefprozil beside the intravenous column with cefoxitin, cefuroxime and cefotetan."},
    {t:"table", title:"Table No. 7 Third generation cephalosporins {MK}", caption:"Agents, coverage and use.", head:["Field","Detail"], rows:[
      ["**Oral agents**","**Cefixime**, **cefdinir**, **ceftibuten**, **cefpodoxime**, **cefditoren**"],
      ["**Intravenous agents**","**Cefoperazone**, **cefotaxime**, **ceftazidime**, **ceftizoxime**, **ceftriaxone**"],
      ["**Coverage**","**Broad Gram-negative coverage** including the **Enterobacteriaceae**, **Neisseria gonorrhoeae** and **Neisseria meningitidis**. Ceftazidime and cefoperazone cover Pseudomonas aeruginosa; the others do not"],
      ["**Clinical use**","**Meningitis**, because they cross the blood-brain barrier, **community acquired pneumonia**, **gonorrhea**, **enteric fever** and serious systemic Gram-negative infection"]
    ]},
    {t:"figure", slot:"m11-f12", caption:"Figure No. 12 Third generation cephalosporins, the oral column with cefixime, cefdinir, ceftibuten, cefpodoxime and cefditoren beside the intravenous column with cefoperazone, cefotaxime, ceftazidime, ceftizoxime, ceftriaxone and cefditoren."},
    {t:"key", label:"Fourth and fifth generation {MK}", items:[
      "**Fourth generation: cefepime.** It has enhanced activity against Enterobacter and Citrobacter species, which are **resistant to third generation cephalosporins**, and it covers **Pseudomonas aeruginosa**, **Streptococcus pneumoniae**, **Haemophilus influenzae** and **Neisseria**. It is the agent for the **ESCHAPPM** organisms.",
      "**Fifth generation: ceftaroline.** It is the **only beta-lactam with MRSA coverage**, because it binds **PBP2a**, the altered penicillin-binding protein that makes Staphylococcus aureus methicillin-resistant. It also covers **broad systemic Gram-negative organisms** and MRSA skin and soft tissue infection."
    ]},
    {t:"checks", title:"ESCHAPPM, the organisms with inducible AmpC beta-lactamase {MK}", items:[
      {l:"E", t:"Enterobacter"},
      {l:"S", t:"Serratia"},
      {l:"C", t:"Citrobacter"},
      {l:"H", t:"Hafnia"},
      {l:"A", t:"Acinetobacter and Aeromonas"},
      {l:"P", t:"Proteus, the indole-positive species"},
      {l:"P", t:"Providencia"},
      {l:"M", t:"Morganella"}
    ]},
    {t:"prose", text:"The **ESCHAPPM** organisms carry an **inducible AmpC beta-lactamase**. Exposure to a third generation cephalosporin can **de-repress** the enzyme, so an isolate that tested susceptible can become resistant during treatment. This is why **cefepime**, which is stable to AmpC, is the preferred agent for them."},
    {t:"figure", slot:"m11-f15", caption:"Figure No. 15 The cephalosporin synthesis matrix, a table giving for each of the five generations the key oral and intravenous agents, the spectrum on a violet to pink scale, the beta-lactamase stability score, and the primary clinical benchmark from surgical prophylaxis through respiratory, meningitis and ESCHAPPM cover to MRSA skin and soft tissue infection."}
  ]},
  { id:"m11-s9", n:"IX", title:"Cephalosporin Toxicity: the MTT Group and Cross-Allergenicity", blocks:[
    {t:"key", label:"The MTT side chain {MK}", items:[
      "Some cephalosporins contain a **methylthiotetrazole group**, abbreviated **MTT**.",
      "The agents that carry it are **cefamandole**, **cefmetazole**, **cefotetan** and **cefoperazone**.",
      "**Effect one: hypoprothrombinemia and bleeding disorders.** The MTT group interferes with vitamin K-dependent clotting factor synthesis. The clinical solution is oral administration of vitamin K1, `10 mg` twice weekly.",
      "**Effect two: severe disulfiram-like reactions.** The clinical solution is to avoid alcohol consumption while on the drug and for several days after."
    ]},
    {t:"figure", slot:"m11-f14", caption:"Figure No. 14 Toxicity, the MTT group pathway, with the trigger box listing the MTT-containing cephalosporins, branching to the two effects of hypoprothrombinemia with bleeding and severe disulfiram-like reactions, each leading to its clinical solution of vitamin K1 10 mg twice weekly or avoiding alcohol."},
    {t:"key", label:"Cross-allergenicity with penicillins {MK}", items:[
      "The **structural similarity drives cross-reactivity**: both classes carry a **beta-lactam ring** and an **R1 side chain** at the same position.",
      "**Cross-allergenicity is about `1%`.** It is driven by shared R1 side chains, not by the beta-lactam ring itself.",
      "So a true penicillin allergy does not automatically forbid every cephalosporin: the ones with a different R1 side chain are usually tolerated."
    ]},
    {t:"figure", slot:"m11-f13", caption:"Figure No. 13 Structural similarity drives cross-reactivity, the penicillin and cephalosporin nuclei drawn side by side with the shared R1 side chain marked on each by a dashed arrow."}
  ]},
  { id:"m11-s10", n:"X", title:"Cephalosporin Clearance and the Modern Innovations", blocks:[
    {t:"key", label:"Clearance rules {MK}", items:[
      "Ninety percent of the drug is excreted by glomerular filtration, and that is the rule for the class.",
      "**Probenecid** slows renal excretion, because it competes for tubular secretion. In the presence of renal insufficiency, **striking accumulation may occur**.",
      "Cefoperazone and ceftriaxone are the exceptions: they are **excreted mainly in the bile**, so no dosage adjustment is required in renal failure.",
      "**Penetration**: cerebrospinal fluid levels reach `10 to 20%` of serum levels for the agents that cross, which is what makes the third generation useful in **meningitis**."
    ]},
    {t:"table", title:"Modern innovations: the new beta-lactam and inhibitor combinations", caption:"Agents built for multidrug-resistant Gram-negative organisms.", head:["Agent","What it adds"], rows:[
      ["**Ceftolozane-tazobactam**","Strong **antipseudomonal** activity, including many **drug-resistant Pseudomonas aeruginosa** isolates, plus the anaerobic cover tazobactam gives"],
      ["**Ceftazidime-avibactam**","Avibactam inhibits a wider range of beta-lactamases, including **AmpC** and some **carbapenemases**, restoring ceftazidime against **carbapenem-resistant Enterobacteriaceae**"],
      ["**Cefiderocol**","A **siderophore cephalosporin**. Doc calls it the **Trojan horse**: it binds iron and is carried into the bacterium through the **iron transport system**, reaching organisms that keep other beta-lactams out"]
    ]},
    {t:"prose", text:"A **siderophore** is an iron-scavenging molecule that bacteria secrete and then re-import. **Cefiderocol** attaches itself to iron, so the bacterium's own iron uptake pumps the antibiotic across the outer membrane. This defeats the **impaired penetration** mechanism of resistance that blocks other agents."},
    {t:"figure", slot:"m11-f29", caption:"Figure No. 29 New beta-lactams in the fight against antimicrobial resistance, a grid of the newer carbapenems and penems beside the beta-lactam and beta-lactamase inhibitor combinations, scoring each against ESBL producers, AmpC producers, carbapenem-resistant Enterobacteriaceae and Pseudomonas, with the clinical indication for each."}
  ]},
  { id:"m11-s8b", n:"VIII-B", title:"Each Cephalosporin Generation in Detail", blocks:[
    {t:"key", label:"First generation: target, weakness and the cefazolin exception", items:[
      "**Target**: **Gram-positive cocci**, meaning **streptococci** and **staphylococci** of the **MSSA** kind.",
      "**Spectrum weakness**: **poor against Pseudomonas aeruginosa and Enterobacter**.",
      "**Primary indications**: **urinary tract infection**, **cellulitis**, **soft tissue abscess**.",
      "**The cefazolin exception**: most first generation drugs are not used for serious illnesses, but cefazolin is the drug of choice for surgical prophylaxis and for serious staphylococcal or streptococcal infections in patients with penicillin allergies."
    ]},
    {t:"key", label:"Second generation: core coverage and the cephamycins", items:[
      "**Core coverage**: it retains the first generation targets and extends to Gram-negatives, specifically beta-lactamase-producing **Haemophilus influenzae**, **Moraxella catarrhalis** and **Klebsiella**.",
      "**Primary indications**: **sinusitis**, **otitis**, lower respiratory tract infections and community acquired pneumonia.",
      "**Cephamycins**: **cefoxitin**, **cefmetazole** and **cefotetan** specifically add activity against anaerobes, and are indicated for **peritonitis**, **diverticulitis** and **pelvic inflammatory disease**."
    ]},
    {t:"key", label:"Third generation: pharmacokinetics and target mapping", items:[
      "**Pharmacokinetics**: this generation **unlocks the blood-brain barrier**. It penetrates cerebrospinal fluid in levels sufficient to inhibit most susceptible pathogens, with the **exceptions of cefoperazone and the oral agents**.",
      "**Ceftriaxone and cefotaxime**: **bacterial meningitis**. Ceftriaxone `1 gram` daily for most infections, `2 grams` every `12 hours` for meningitis.",
      "**Cefoperazone and ceftazidime**: these **add Pseudomonas coverage**, and ceftazidime is used for febrile neutropenia.",
      "**Ceftizoxime and moxalactam**: these **add Bacteroides fragilis coverage**."
    ]},
    {t:"key", label:"Fourth generation: cefepime and cefpirome", items:[
      "**Intravenous only.**",
      "**Coverage profile**: high activity against Pseudomonas aeruginosa, Enterobacteriaceae, Haemophilus and Neisseria species, plus **Staphylococcus aureus** and **Streptococcus pneumoniae**.",
      "**Clinical use**: serious infections caused by organisms resistant to most other drugs, including **Enterobacter infections**, which is the **ESCHAPPM gap** being solved.",
      "**Pharmacokinetics**: **cleared by the kidneys** and penetrates well into the cerebrospinal fluid."
    ]},
    {t:"key", label:"Fifth generation: ceftaroline, the MRSA breakthrough", items:[
      "**Intravenous only.**",
      "**Coverage profile**: **active against MRSA**, **some enterococci**, and it maintains a broad Gram-negative spectrum similar to ceftriaxone.",
      "**No coverage of Pseudomonas.**",
      "It is the **first beta-lactam approved for MRSA**.",
      "**Indications**: **skin and soft tissue infections** and **community acquired pneumonia**."
    ]},
    {t:"table", title:"ESCHAPPM in the trans's own spelling", caption:"The organisms and why they matter.", head:["Letter","Organism"], rows:[
      ["**E**","**Enterobacter** species"],
      ["**S**","**Serratia** species"],
      ["**C**","**Citrobacter** species"],
      ["**H**","**Hafnia** species"],
      ["**A**","**Aeromonas** species"],
      ["**P**","**Proteus** species, specifically **Proteus vulgaris**"],
      ["**P**","**Providencia** species"],
      ["**M**","**Morganella morganii**"]
    ]},
    {t:"prose", text:"The trans states the danger plainly: third generation cephalosporins should be avoided in the treatment of Enterobacter infections, even if the isolate appears susceptible in vitro, because of the emergence of resistance. These organisms produce constitutively expressed, chromosomally encoded AmpC beta-lactamases that rapidly hydrolyze third-generation drugs."},
    {t:"key", label:"Cephalosporin clearance, in the trans's wording", items:[
      "**Central rule**: the default pathway is glomerular filtration and tubular secretion into the urine.",
      "**Probenecid blocks tubular secretion, increasing serum levels.**",
      "**Clinical action**: dosage reduction is required in patients with impaired renal function.",
      "**Exception**: cefoperazone and ceftriaxone do not strictly require dosage adjustment in renal insufficiency."
    ]},
    {t:"key", label:"Allergy and cross-reactivity, in four points", items:[
      "**The statistic**: the overall frequency of cross-allergenicity between penicillins and cephalosporins is low, about `1%`.",
      "**The mechanism**: cross-reactivity is driven by the structural similarity of the R1 side chains and not the core beta-lactam ring.",
      "**The risk**: patients with documented penicillin anaphylaxis have an increased risk of reacting.",
      "The symptom profile: **anaphylaxis**, **fever**, **skin rashes**, **nephritis**, **granulocytopenia** and **hemolytic anemia**. Anaphylaxis is an allergy, but a severe form of reaction."
    ]},
    {t:"key", label:"Modern innovations, in the trans's words", items:[
      "**Combined with beta-lactamase inhibitors**: **ceftolozane-tazobactam** and **ceftazidime-avibactam**.",
      "**Uses**: **complicated intra-abdominal infection**, combined with **metronidazole**, and **urinary tract infection**. They are active against Pseudomonas aeruginosa and AmpC- and ESBL-producing Enterobacteriaceae.",
      "**Avibactam provides an option for carbapenemase-producing organisms.**",
      "**Cefiderocol**, the Trojan horse siderophore cephalosporin, is highly stable against metallo-beta-lactamases and **targets multidrug-resistant Gram-negatives** such as **Acinetobacter baumannii** and **Pseudomonas**."
    ]}
  ]},
  { id:"m11-s11", n:"XI", title:"Monobactams and the Beta-Lactamase Inhibitors", blocks:[
    {t:"key", label:"Aztreonam, the monobactam {MK}", items:[
      "It has a **monocyclic beta-lactam ring**, meaning the ring stands alone with no second fused ring.",
      "It is **resistant to many beta-lactamases**.",
      "**Coverage: Gram-negative rods only**, including **Pseudomonas aeruginosa**. It has no activity against Gram-positive bacteria or anaerobes.",
      "**There is no cross-allergenicity with penicillins**, so aztreonam is the beta-lactam for a patient with severe penicillin allergy who needs Gram-negative cover.",
      "**Adverse effects: skin rash** and **occasional elevations of serum aminotransferases**."
    ]},
    {t:"figure", slot:"m11-f16", caption:"Figure No. 16 Aztreonam, the ball-and-stick structure of the monobactam showing its single beta-lactam ring with the sulfonate group and the aminothiazole oxime side chain."},
    {t:"prose", text:"A **beta-lactamase inhibitor** has little antibacterial activity of its own. It **binds and inactivates the bacterial beta-lactamase enzyme**, so the companion beta-lactam reaches its target intact. Doc gives this as the **shield metaphor**: the inhibitor takes the hit meant for the penicillin."},
    {t:"figure", slot:"m11-f17", caption:"Figure No. 17 The shield metaphor, a chain from the penicillin through the bacterial beta-lactamase enzyme that would destroy it, to the beta-lactamase inhibitor that binds and neutralizes the enzyme, so the companion penicillin safely reaches its target and clinical efficacy follows."},
    {t:"table", title:"Figure No. 18 The inhibitors and their companions {MK}", caption:"Typed out from the figure.", head:["Beta-lactamase inhibitor","Companion drug"], rows:[
      ["**Clavulanic acid**","**Amoxicillin**"],
      ["**Sulbactam**","**Ampicillin**"],
      ["**Tazobactam**","**Piperacillin**"],
      ["**Avibactam**","**Ceftazidime**"],
      ["**Vaborbactam**","**Meropenem**"],
      ["**Relebactam**","**Imipenem**"]
    ]},
    {t:"figure", slot:"m11-f18", caption:"Figure No. 18 Beta-lactamase inhibitors and their companion drugs, pairing clavulanic acid with amoxicillin, sulbactam with ampicillin, tazobactam with piperacillin, avibactam with ceftazidime, vaborbactam with meropenem and relebactam with imipenem, with the clinical indications panel listing empiric therapy for immunocompromised or immunocompetent patients and treatment of mixed aerobic and anaerobic infections such as intra-abdominal infections."},
    {t:"key", label:"Ambler classes: the target and the blind spot {MK}", items:[
      "**Class A beta-lactamases are the target.** These are the enzymes the classical inhibitors were built to neutralize, and they include the **ESBLs**.",
      "Class C beta-lactamases are the blind spot. These are the **AmpC** enzymes, and the classical inhibitors clavulanate, sulbactam and tazobactam **do not reliably inhibit them**.",
      "That blind spot is why **avibactam**, **vaborbactam** and **relebactam** were developed: they extend inhibition into **class C** and, for some, **class A carbapenemases**."
    ]},
    {t:"note", label:"Clinical indications from the figure", text:"The figure lists empiric therapy for immunocompromised and immunocompetent patients, and treatment of mixed aerobic and anaerobic infections such as intra-abdominal infections."}
  ]},
  { id:"m11-s12", n:"XII", title:"Carbapenems", blocks:[
    {t:"key", label:"Carbapenem basics {MK}", items:[
      "The agents are **imipenem**, **meropenem**, **doripenem** and **ertapenem**.",
      "They have the broadest spectrum of all the beta-lactams: **Gram-positive cocci**, **Gram-negative rods** and **anaerobes**.",
      "**Ertapenem is the exception**: it does not cover Pseudomonas aeruginosa, Acinetobacter or Enterococcus, but its **long half-life allows once-daily dosing**, which suits outpatient parenteral therapy.",
      "They are the drug of choice for infections caused by ESBL-producing organisms.",
      "**Resistance** comes from **carbapenemases**, including the **metallo-beta-lactamases**."
    ]},
    {t:"table", title:"Table No. 9 Carbapenem clinical matrix {MK}", caption:"Which carbapenem for which clinical situation.", head:["Clinical situation","Carbapenem"], rows:[
      ["**Penicillin-allergic patient with severe Gram-negative infection**","**Aztreonam**, the monobactam, rather than a carbapenem"],
      ["**Mixed aerobic and anaerobic empiric therapy**, for example intra-abdominal","**Beta-lactamase inhibitor combinations** or a carbapenem"],
      ["**ESBL infections or multidrug-resistant pathogens**","**Carbapenems**: meropenem, doripenem, imipenem"],
      ["**Once-daily outpatient therapy**","**Ertapenem**, the exception"]
    ]},
    {t:"figure", slot:"m11-f20", caption:"Figure No. 20 The clinical decision map, matching penicillin-allergic patients with severe Gram-negative infection to the monobactam aztreonam, mixed aerobic and anaerobic empiric therapy to the beta-lactamase inhibitor combinations, ESBL and multidrug-resistant pathogens to the carbapenems meropenem, doripenem and imipenem, and once-daily outpatient therapy to ertapenem as the exception."},
    {t:"key", label:"Imipenem-cilastatin {MK}", items:[
      "Imipenem is inactivated by renal dehydropeptidase I in the proximal tubule, which both **destroys the drug** and **generates a nephrotoxic metabolite**.",
      "**Cilastatin is a dehydropeptidase inhibitor.** It has no antibacterial activity of its own.",
      "Giving the two together **blocks the enzyme**, which **protects the drug from inactivation** and gives a **high urinary concentration**, making the combination useful in urinary tract infection."
    ]},
    {t:"figure", slot:"m11-f19", caption:"Figure No. 19 Imipenem and cilastatin, the upper path showing renal dehydropeptidase inactivating imipenem and the lower path showing cilastatin blocking the enzyme so the drug stays characteristically active and reaches a high urinary concentration, with the combined vial pictured."},
    {t:"key", label:"Carbapenem adverse effects", items:[
      "**Nausea**, **vomiting** and **diarrhea**.",
      "**Skin rash** and **reactions at the infusion site**.",
      "**Seizures**, most often with **imipenem** at excessive doses in patients with renal failure.",
      "Meropenem is less likely to cause seizures than imipenem, which is why it is preferred in central nervous system infection."
    ]}
  ]},
  { id:"m11-s13", n:"XIII", title:"Glycopeptides: Vancomycin and the Next Generation", blocks:[
    {t:"key", label:"Vancomycin {MK}", items:[
      "**Mechanism**: it binds firmly to the D-Ala-D-Ala terminus of the nascent peptidoglycan pentapeptide, which **inhibits the transglycosylase** and prevents further elongation of the cell wall.",
      "Coverage: Gram-positive organisms only, especially **MRSA**, **methicillin-resistant coagulase-negative staphylococci**, **enterococci** and **Clostridioides difficile** when given orally.",
      "**Resistance**: in enterococci it is due to modification of the D-Ala-D-Ala binding site, where the **terminal D-Ala is replaced by D-lactate**. The antibiotic then no longer fits, which is the **lock-and-key failure**."
    ]},
    {t:"figure", slot:"m11-f22", caption:"Figure No. 22 Vancomycin, the glycopeptide vial beside a schematic of the drug binding firmly to the D-Ala-D-Ala terminus of the pentapeptide and thereby inhibiting the transglycosylase, preventing further elongation of the cell wall."},
    {t:"figure", slot:"m11-f23", caption:"Figure No. 23 Lock and key, the susceptible panel showing the vancomycin molecule as a key fitting the D-Ala-D-Ala binding site, and the resistant panel showing the terminal D-Ala replaced by D-lactate so the key no longer fits."},
    {t:"key", label:"Vancomycin monitoring {HL}", items:[
      "Serum trough level is the value that is monitored, taken just before the next dose. The **serum peak level is not routinely measured**.",
      "**Trough `10 to 15 mcg/mL`** for mild to moderate infections such as cellulitis.",
      "Trough `15 to 20 mcg/mL` for more serious infections, such as **bacteremia**, **endocarditis**, **osteomyelitis**, **meningitis** and **hospital acquired pneumonia**."
    ]},
    {t:"figure", slot:"m11-f24", caption:"Figure No. 24 The vancomycin serum concentration curve across four doses to steady state, marking the serum peak level which is not routinely measured and the serum trough level which is, with the recommended trough concentrations and the excretion and penetration notes beneath it."},
    {t:"table", title:"Vancomycin adverse effects {MK}", caption:"Four to carry.", head:["Effect","Detail"], rows:[
      ["**Ototoxicity**","**Hearing loss**, which may be **irreversible**. The risk rises with high serum concentrations and with **concurrent aminoglycosides**"],
      ["**Nephrotoxicity**","**Acute kidney injury**, again worse with **high troughs** and **concurrent nephrotoxins**"],
      ["**Phlebitis**","**Irritation at the infusion site**, because the drug is irritating to veins"],
      ["**Red Man Syndrome**","Flushing of the face, neck and upper torso caused by **rapid infusion**. It is an **anaphylactoid**, **histamine-mediated** reaction, **not a true allergy**. It is prevented by slowing the infusion to at least `60 minutes` and by **pretreatment with an antihistamine**"]
    ]},
    {t:"figure", slot:"m11-f25", caption:"Figure No. 25 Red Man Syndrome, two clinical photographs showing the confluent erythematous flushing over the neck, upper chest and face that follows a rapid vancomycin infusion."},
    {t:"table", title:"Next generation glycopeptides and lipoglycopeptides {MK}", caption:"Each is defined by what it adds to vancomycin.", head:["Agent","Key feature"], rows:[
      ["**Teicoplanin**","Half-life `45 to 70 hours`, which allows **once-daily dosing** and **intramuscular administration**"],
      ["**Telavancin**","A **lipoglycopeptide** with a **dual mechanism**: it blocks cell wall synthesis **and disrupts the bacterial membrane potential**. It is **teratogenic**, so pregnancy must be excluded"],
      ["**Dalbavancin**","**Half-life over `10 days`**, so a single dose or two doses a week apart can treat an entire skin and soft tissue infection"],
      ["**Oritavancin**","Also very long-acting, given as a **single dose**"]
    ]}
  ]},
  { id:"m11-s12b", n:"XII-B", title:"Carbapenems in Detail and the Newer Agents", blocks:[
    {t:"key", label:"Aztreonam, the extra points from the trans", items:[
      "It **shares structural similarities to ceftazidime**, and so if a patient is allergic to ceftazidime, aztreonam cannot be used.",
      "It is the **only monobactam available in the USA**.",
      "Its Gram-negative spectrum is similar to that of the third generation cephalosporins.",
      "Clinical indications: **serious infections** such as **pneumonia**, **meningitis** and **sepsis**. Intravenous administration only.",
      "**Adverse effects**: it is **highly tolerated**, with **occasional skin rashes** and transient elevations in serum aminotransferases."
    ]},
    {t:"key", label:"The core principles of beta-lactamase inhibitors", items:[
      "They are **defensive adjuncts**, available only in fixed combinations with specific penicillins.",
      "**The spectrum rule**: the antibacterial spectrum is determined entirely by the companion penicillin, not the inhibitor. Adding tazobactam to piperacillin keeps the same coverage but **inhibits some enzymes** that would otherwise destroy it.",
      "**Function**: they are potent inhibitors of many bacterial beta-lactamases, **protecting hydrolyzable penicillins from inactivation**.",
      "Inhibitors extend the penicillin's spectrum only if the resistance is due to a susceptible beta-lactamase enzyme."
    ]},
    {t:"table", title:"Ambler classification, in detail", caption:"Target versus blind spot.", head:["Role","Class","Active site","Enzymes"], rows:[
      ["**Target**","**Ambler class A**","**Serine active site**","**TEM**, **SHV**, **CTX-M**, **KPC**. The inhibitors are most active against this class"],
      ["**Blind spot**","**Ambler class C**","**Serine active site**","**AmpC**, **CMY**. The inhibitors are **not good inhibitors of this class**"]
    ]},
    {t:"note", label:"KPC", text:"The trans notes that KPC, written PPC in one line of the source, is the **world's most prevalent class A carbapenemase**, and that it **hydrolyzes clavulanic acid and tazobactam**."},
    {t:"key", label:"Carbapenems, the broad-spectrum heavyweights", items:[
      "**Spectrum dashboard**: **Gram-positive** organisms, **MRSA** (though they were initially ineffective against MRSA infection), Gram-negatives including ESBL producers, and **anaerobes**.",
      "**Mechanism of action**: **inhibition of bacterial cell wall synthesis**.",
      "**Pharmacokinetics**: excellent penetration into body tissues, fluids and cerebrospinal fluid, specifically **meropenem**. The trans gives **double dosing for meropenem**: the usual `1 gram` every `8 hours`, raised to **`2 grams` intravenously every `8 hours`** for central nervous system infection.",
      "**Clearance**: **all are cleared renally**, with mandatory dose reduction in renal insufficiency.",
      "**Adverse effects**: **nausea**, **vomiting**, **diarrhea**, **rashes** and infusion site reactions, with low cross-reactivity with penicillin allergies.",
      "**Seizure risk**: lowest with meropenem, doripenem and ertapenem, and **highest with imipenem**, especially in **renal failure**."
    ]},
    {t:"table", title:"Table No. 9 The carbapenem clinical matrix, in full", caption:"The trans's four-column comparison, typed out.", head:["Field","Meropenem","Ertapenem","Imipenem-cilastatin","Doripenem"], rows:[
      ["**Spectrum notes**","**Slightly greater Gram-aerobe activity**, slightly **less Gram-positive** than imipenem","**Not active against Pseudomonas, Enterococcus or Acinetobacter**","Reference agent for comparison","**Slightly greater Gram-aerobe activity**, slightly **less Gram-positive** than imipenem"],
      ["**Dosing and half-life**","Standard every `8 hours`","**Unique long half-life**: `1 gram` intravenously or intramuscularly **once daily**","Standard, several times daily","Standard, with an extended infusion"],
      ["**Adverse effects**","**Decrease in platelets**, **drug fever**","**Drug fever**","**Seizures**","**Decrease in platelets**, **drug fever**"],
      ["**Common use or exclusion**","**Meningitis**","**Intra-abdominal and mixed infection**; **excluded from febrile neutropenia**","**Nocardia**","**Not for pneumonia**"]
    ]},
    {t:"key", label:"Imipenem and cilastatin, in the trans's wording", items:[
      "**Problem**: imipenem is inactivated by dehydropeptidases in the renal tubules, yielding low urinary concentrations.",
      "**Solution**: co-administration with cilastatin, a renal dehydropeptidase inhibitor, giving the combination **imipenem-cilastatin** and a **high urinary concentration**."
    ]},
    {t:"table", title:"Table No. 12 Newer carbapenems and penems", caption:"Drug, the easy way to remember it, and the main point.", head:["Drug","Easy way to remember","Main point"], rows:[
      ["**Tebipenem pivoxil**","**Oral carbapenem**","The **first oral carbapenem**, active against many **resistant respiratory pathogens**"],
      ["**Sulopenem etzadroil with probenecid**","**Oral penem**","An **oral penem**; probenecid helps maintain drug levels by blocking tubular secretion"],
      ["**Meropenem-vaborbactam**","**Mero plus a beta-lactamase inhibitor**","**Meropenem protected from certain beta-lactamases**"],
      ["**Imipenem-cilastatin-relebactam**","**Imipenem plus two protectors**","**Relebactam inhibits certain beta-lactamases** while **cilastatin prevents renal degradation of imipenem**"]
    ]},
    {t:"table", title:"Table No. 13 Beta-lactam plus beta-lactamase inhibitor combinations", caption:"Main coverage and the memory hook for each.", head:["Combination","Main coverage or use","Remember"], rows:[
      ["**Ceftazidime-avibactam**","**Resistant Gram-negative organisms**, including many ESBL and AmpC producers and **some carbapenemases**","**Important for resistant Gram-negatives**"],
      ["**Ceftolozane-tazobactam**","**Strong Pseudomonas activity** plus **resistant Gram-negatives**","**Think Pseudomonas**"],
      ["**Meropenem-vaborbactam**","**Resistant Gram-negatives**, especially **certain KPC producers**","**Think KPC**"],
      ["**Imipenem-relebactam**","**Resistant Gram-negatives** including **some KPC and AmpC organisms**","**Think KPC and AmpC**"],
      ["**Amoxicillin-clavulanate**","**Broad community pathogens**","The **common oral combination**"],
      ["**Ampicillin-sulbactam**","**Gram-positive, Gram-negative and anaerobic coverage**","A **common beta-lactam with inhibitor**"],
      ["**Piperacillin-tazobactam**","**Broad Gram-negative, Gram-positive and anaerobic coverage** plus **Pseudomonas**","**Think Pseudomonas plus anaerobes**"]
    ]}
  ]},
  { id:"m11-s13b", n:"XIII-B", title:"Vancomycin Deployment, the Glycopeptides and Daptomycin in Detail", blocks:[
    {t:"prose", text:"**Therapeutic drug monitoring** means measuring the drug's concentration in blood to keep it between the level that works and the level that harms. Some antibiotics, such as the penicillins, are **generally safe and time-dependent** and need no monitoring. **Vancomycin is the opposite**: its **serum trough determination is monitored**, and as Doc puts it, hindi dapat lalampas sa trough for safety purposes. If the trough is higher than the recommendation, it could result in nephrotoxicity."},
    {t:"table", title:"Table No. 10 Vancomycin by route of administration", caption:"Clinical deployment hinges on the route.", head:["Antibiotic and route","Bacterial coverage","Clinical indication"], rows:[
      ["**Vancomycin, intravenous deployment**","**Gram-positive anaerobes** and **Gram-positive bacteria**, including **Clostridioides difficile**","**Bloodstream infections and endocarditis caused by MRSA**. **In combination with gentamicin** it is an alternative regimen for enterococcal endocarditis in a patient with serious penicillin allergy. **Treatment of meningitis** suspected or known to be caused by a **penicillin-resistant strain of pneumococcus**"],
      ["**Vancomycin, oral deployment**","The same organisms, acting in the gut lumen only","**Not systemically absorbed, just luminal.** The luminal form is first-line treatment for severe Clostridioides difficile infection, or for cases that **fail to respond to metronidazole**"]
    ]},
    {t:"key", label:"Vancomycin toxicity reactions, point by point", items:[
      "**Ototoxicity**: administration with another ototoxic or nephrotoxic drug, such as an aminoglycoside, increases the risk.",
      "**Nephrotoxicity**: striking accumulation may occur in the presence of renal insufficiency.",
      "**Tissue irritation**: it is irritating to tissue, resulting in phlebitis at the site of injection, with **chills and fever**.",
      "**Red Man Syndrome**: the **more common reaction**. Infusion-related flushing is caused by release of histamine, and it can be largely prevented by prolonging the infusion period to `1 to 2 hours` or by pretreatment with an antihistamine such as diphenhydramine."
    ]},
    {t:"table", title:"The next-generation glycopeptides, in full", caption:"Origin, dosing and the key clinical advantage of each.", head:["Agent","Origin","Dosing, route and frequency","Key clinical advantage"], rows:[
      ["**Teicoplanin**","A **natural derivative**","**Intramuscular or intravenous**, permitting **once-daily dosing**. Long half-life, `45 to 70 hours`","**Very similar to vancomycin** in mechanism of action and antibacterial spectrum"],
      ["**Telavancin**","A **semisynthetic lipoglycopeptide derived from vancomycin**","**Intravenous administration**","Approved for **complicated skin and soft tissue infections** and **hospital-acquired pneumonia**. Monitoring of serum telavancin levels is not required"],
      ["**Dalbavancin**","A **semisynthetic lipoglycopeptide derived from teicoplanin**","Allows **once-weekly intravenous administration**. **Long half-life, over `10 days`**","Improved activity against many Gram-positive bacteria, including **methicillin-resistant** and **vancomycin-intermediate Staphylococcus aureus**"]
    ]},
    {t:"key", label:"Daptomycin, in full", items:[
      "**Origin**: a novel cyclic lipopeptide fermentation product of Streptomyces roseosporus.",
      "It **provides calcium-dependent membrane disruption for resistant strains**.",
      "**Bacterial coverage**: **similar to vancomycin**, except that it may be active against vancomycin-resistant strains of enterococci and Staphylococcus aureus, for which **daptomycin is the drug of choice**.",
      "**Mechanism of action**: it binds to the cell membrane via calcium-dependent insertion of its lipid tail.",
      "**Clearance is renal.**",
      "**Clinical use**: **skin and soft tissue infections**, **bacteremia** and **endocarditis**.",
      "**Pneumonia contraindication**: pulmonary surfactant antagonizes daptomycin, and it should not be used to treat pneumonia.",
      "**Toxicity**: **myopathy**, with **phosphokinase levels monitored weekly**, and allergic pneumonitis in patients receiving prolonged therapy of more than 2 weeks."
    ]},
    {t:"key", label:"Fosfomycin, in full", items:[
      "It is an **analog of phosphoenolpyruvate** and is structurally unrelated to any other antimicrobial agent.",
      "**Mechanism**: it inhibits the cytoplasmic enzyme enolpyruvate transferase by covalently binding to the cysteine residue of the active site, **blocking the addition of phosphoenolpyruvate to UDP-N-acetylglucosamine**.",
      "**Bacterial coverage**: **both Gram-positive and Gram-negative organisms**.",
      "The active drug is excreted by the kidney, and **intravenous fosfomycin is used for drug-resistant organisms**.",
      "Approved as a single `3 gram` dose for uncomplicated lower urinary tract infections in women, and it can be given every 3 days for 3 doses to treat multidrug-resistant organisms."
    ]},
    {t:"key", label:"Bacitracin and cycloserine, in full", items:[
      "**Bacitracin** is **only used topically** and is **highly nephrotoxic when administered systemically**. Its mechanism is inhibition of cell wall formation by interfering with dephosphorylation in the cycling of the lipid carrier that transfers peptidoglycan subunits to the growing cell wall. It is used for suppression of mixed bacterial flora in surface lesions of the skin, in wounds, or on mucous membranes.",
      "**Cycloserine** is a **structural analog of D-alanine**. It inhibits the incorporation of D-alanine into the peptidoglycan pentapeptide by inhibiting alanine racemase, which converts L-alanine to D-alanine, and D-alanyl-D-alanine ligase.",
      "Cycloserine inhibits many Gram-positive and Gram-negative organisms, but it is used almost exclusively to treat tuberculosis caused by strains of Mycobacterium tuberculosis resistant to first-line agents. It is a **second-line agent for PTB**, meaning pulmonary tuberculosis."
    ]},
    {t:"table", title:"Table No. 11 Summary of the non-glycopeptide interventions", caption:"Target pathway, indication and the key excretion or toxicity note.", head:["Drug","Target pathway and mechanism","Primary clinical indication","Key excretion or toxicity note"], rows:[
      ["**Daptomycin**","**Cell membrane**, by **calcium-dependent lipid tail insertion**","**VRE and MRSA bacteremia** and **skin infections**","**Myopathy**, monitor **CPK** weekly. **Antagonized by pulmonary surfactant**, so do not use for pneumonia"],
      ["**Fosfomycin**","**Precursor synthesis**, by inhibiting **enolpyruvate transferase**","**Female uncomplicated lower urinary tract infections**","**Renal excretion**; administered as a **single `3 gram` dose**"],
      ["**Bacitracin**","**Lipid carrier dephosphorylation**","**Topical surface lesions**, **wounds**, **mucous membranes**","**Highly nephrotoxic systemically**"],
      ["**Cycloserine**","**Precursor synthesis**, by inhibiting **alanine racemase** and the **ligase**","**Resistant Mycobacterium tuberculosis**","A **structural analog of D-alanine**"]
    ]}
  ]},
  { id:"m11-s14", n:"XIV", title:"Lipopeptides, Fosfomycin, Bacitracin and Cycloserine", blocks:[
    {t:"prose", text:"These four agents are grouped together because each acts on the **cell wall or the cell membrane** at a point other than transpeptidation, and each is defined by one memorable restriction."},
    {t:"figure", slot:"m11-f21", caption:"Figure No. 21 Target of the different drugs, mapping fosfomycin and cycloserine to cytoplasmic precursor synthesis, bacitracin to transport across the cytoplasmic membrane, and vancomycin and the beta-lactams to cross-linking in the periplasmic space."},
    {t:"table", title:"Where each agent acts {MK}", caption:"Read with the figure above.", head:["Stage","Compartment","Drugs"], rows:[
      ["**Precursor synthesis**","**Cytoplasm**","**Fosfomycin**, **cycloserine**"],
      ["**Transport**","**Cytoplasmic membrane**","**Bacitracin**"],
      ["**Cross-linking**","**Periplasmic space**","**Vancomycin**, the **beta-lactams**"]
    ]},
    {t:"key", label:"Daptomycin, the lipopeptide {MK}", items:[
      "**Mechanism**: it inserts into the bacterial cell membrane and causes **rapid depolarization**, which kills the organism without lysing it.",
      "**Coverage: Gram-positive organisms only**, including **MRSA** and **vancomycin-resistant enterococci**.",
      "Daptomycin must never be used for pneumonia. **Pulmonary surfactant antagonizes and inactivates the drug**, so it cannot work in the alveoli.",
      "**Toxicity: myopathy.** **Creatine phosphokinase, CPK, is monitored weekly**, and the drug is stopped if the level rises with muscle symptoms."
    ]},
    {t:"key", label:"Fosfomycin {MK}", items:[
      "**Mechanism**: it **inhibits enolpyruvate transferase**, the very first committed step of peptidoglycan synthesis in the **cytoplasm**.",
      "**Use**: **uncomplicated urinary tract infection**, given as a single `3 gram` oral dose.",
      "It keeps activity against many **multidrug-resistant urinary isolates**, including some **ESBL producers**."
    ]},
    {t:"figure", slot:"m11-f26", caption:"Figure No. 26 The cytoplasmic stage of peptidoglycan synthesis, tracing UDP-N-acetylglucosamine through the pentapeptide assembly to UDP-N-acetylmuramyl-pentapeptide, with step one marked where fosfomycin blocks enolpyruvate transferase."},
    {t:"key", label:"Bacitracin {MK}", items:[
      "**Mechanism**: it interferes with the dephosphorylation of the lipid carrier, the bactoprenol that ferries peptidoglycan subunits across the membrane. Without recycling, transport stops.",
      "**Coverage: Gram-positive organisms.**",
      "Bacitracin is markedly nephrotoxic when given systemically, so it is **restricted to topical use** on skin and in the eye."
    ]},
    {t:"figure", slot:"m11-f27", caption:"Figure No. 27 The membrane transport stage, showing the bactoprenol lipid carrier cycling across the cytoplasmic membrane and the dephosphorylation step marked where bacitracin acts."},
    {t:"key", label:"Cycloserine {MK}", items:[
      "**Mechanism**: it is a **structural analogue of D-alanine**, so it inhibits alanine racemase and D-alanyl-D-alanine synthetase and blocks the formation of the D-Ala-D-Ala terminus.",
      "**Use**: a **second-line drug for pulmonary tuberculosis**, used in multidrug-resistant disease.",
      "Toxicity is neurologic: **peripheral neuropathy**, **psychosis**, **depression** and **seizures**. **Pyridoxine** is given with it."
    ]},
    {t:"figure", slot:"m11-f28", caption:"Figure No. 28 The D-alanine steps, showing L-Ala converted to D-Ala and two D-Ala molecules joined to D-Ala-D-Ala, with step two marked twice where cycloserine blocks the racemase and the synthetase."}
  ]},
  { id:"m11-s15", n:"XV", title:"Summary Tables and the Quick Guide", blocks:[
    {t:"table", title:"Table No. 11 Mechanism summary {MK}", caption:"One line per class.", head:["Class","Mechanism"], rows:[
      ["**Penicillins, cephalosporins, carbapenems, monobactams**","**Inhibit transpeptidation**, the final cross-linking step, by binding the **penicillin-binding proteins**"],
      ["**Glycopeptides**","**Bind the D-Ala-D-Ala terminus** and block the transglycosylase"],
      ["**Lipopeptide, daptomycin**","**Depolarizes the cell membrane**"],
      ["**Fosfomycin**","**Inhibits enolpyruvate transferase**, the first cytoplasmic step"],
      ["**Bacitracin**","**Blocks dephosphorylation of the lipid carrier**"],
      ["**Cycloserine**","**Inhibits alanine racemase and D-Ala-D-Ala synthetase**"]
    ]},
    {t:"table", title:"Table No. 12 Resistance summary {MK}", caption:"How each class is defeated.", head:["Class","Resistance mechanism"], rows:[
      ["**Penicillins**","**Beta-lactamase** production"],
      ["**Antistaphylococcal penicillins**","**Altered PBP2a**, which is MRSA"],
      ["**Cephalosporins**","**ESBLs** and **AmpC beta-lactamases**"],
      ["**Carbapenems**","**Carbapenemases**, including the **metallo-beta-lactamases**"],
      ["**Vancomycin**","**D-Ala-D-Ala replaced by D-lactate**, which is VRE"]
    ]},
    {t:"table", title:"Table No. 13 The one-line exceptions {MK}", caption:"The facts most likely to be asked as exceptions.", head:["Rule","The exception"], rows:[
      ["Oral penicillin absorption is impaired by food","**Amoxicillin** can be taken with food"],
      ["Penicillins are cleared by the kidney","**Nafcillin** is cleared by the **bile**, and oxacillin, cloxacillin and dicloxacillin by both"],
      ["Cephalosporins are cleared by the kidney","**Cefoperazone** and **ceftriaxone** are cleared by the **bile**"],
      ["Carbapenems cover Pseudomonas","**Ertapenem** does not"],
      ["No beta-lactam covers MRSA","**Ceftaroline** does"],
      ["Beta-lactams cross-react in penicillin allergy","**Aztreonam** does not"],
      ["Broad agents treat pneumonia","**Daptomycin** cannot, because surfactant inactivates it"],
      ["Cephalosporins are broad","**None** covers **enterococci** or **Listeria**"]
    ]},
    {t:"figure", slot:"m11-f30", caption:"Figure No. 30 The quick summary guide, a rapid-fire toxicity matching panel, a clinical mastery panel of rules and exceptions covering renal adjustments, pharmacokinetics and food, and a pharmacology framework column tying the rules back to the clinical setting."},
    {t:"note", label:"Source note", text:"Built from the notes of the discussion by Dr. Armin Masbang, August 13, 2026. The trans numbers its figures from 1 to 30 and its tables from 1 to 13. Tables 2 to 5 and Table 13 are typed-out text tables in the source rather than images, so they appear here as tables without a figure crop."}
  ]},
  { id:"m11-s16", n:"XVI", title:"The Eight Cases from the Trans", blocks:[
    {t:"case", label:"Case 1", prompt:"A patient presents to the clinic and is diagnosed with primary syphilis. They have no history of drug allergies. What is the most appropriate antibiotic and what is the specific dosage required?", text:"**Answer: benzathine penicillin G.** Rationale: `2.4 million units` intramuscularly, once a week for 1 to 3 weeks. Key takeaway: it is formulated to delay absorption, resulting in prolonged tissue concentrations. For primary disease a single dose suffices; late latent disease takes the weekly course."},
    {t:"case", label:"Case 2", prompt:"A patient is admitted with a severe Enterobacter infection. The preliminary lab report shows that the isolate appears susceptible to third generation cephalosporins. Should you initiate therapy with ceftriaxone? Why or why not?", text:"**Answer: no.** Rationale: avoid third generation cephalosporins for ESCHAPPM organisms. Key takeaway: even if they appear susceptible in vitro, resistance emerges rapidly because of constitutively produced AmpC beta-lactamase. Consider cefepime or carbapenems instead."},
    {t:"case", label:"Case 3", prompt:"A 45-year-old patient is scheduled for an elective cholecystectomy in one hour. You need to order an antibiotic to prevent surgical site infection. Which drug is considered the absolute standard of choice for surgical prophylaxis?", text:"**Answer: cefazolin.** Rationale: it is a first generation intravenous cephalosporin. Key takeaway: it provides excellent coverage for the Gram-positive cocci, Staphylococcus and Streptococcus, commonly found on the skin."},
    {t:"case", label:"Case 4", prompt:"A patient is rushed to the emergency room with a stiff neck, high fever and altered mental status. Bacterial meningitis is suspected and you decide to use a third generation cephalosporin that penetrates the CSF well. Which drug do you select, and what is the exact dosage?", text:"**Answer: ceftriaxone.** **Rationale: `2 grams` every `12 hours`.** Key takeaway: it is excreted mainly through the biliary tract, meaning it does not require a renal dosage adjustment."},
    {t:"case", label:"Case 5", prompt:"An ICU patient develops hospital-acquired pneumonia. Sputum culture grows MRSA. The junior resident suggests starting daptomycin because it covers MRSA and VRE. Do you approve the resident's order? Explain the pharmacology behind your decision.", text:"**Answer: do not approve.** **Rationale: pulmonary surfactant antagonizes daptomycin.** Key takeaway: daptomycin should never be used to treat pneumonia. Switch to vancomycin, teicoplanin or linezolid."},
    {t:"case", label:"Case 6", prompt:"An elderly patient with advanced renal failure is being treated for a severe mixed aerobic and anaerobic infection with a broad spectrum beta-lactam. On day 3 the patient has a seizure. Which specific carbapenem is most likely responsible?", text:"**Answer: imipenem.** Rationale: excessive levels of imipenem in patients with renal failure can cause seizures. Key takeaway: imipenem must be administered with cilastatin, and meropenem, doripenem and ertapenem are much less likely to cause seizures."},
    {t:"case", label:"Case 7", prompt:"A 28-year-old healthy woman presents to the outpatient clinic with dysuria and frequency and is diagnosed with an uncomplicated lower urinary tract infection. She asks for the most convenient treatment possible. What is a highly effective single-dose option?", text:"**Answer: fosfomycin.** **Rationale: a single `3 gram` dose.** Key takeaway: it inhibits the cytoplasmic enzyme enolpyruvate transferase and is structurally unrelated to any other antimicrobial agent."},
    {t:"case", label:"Case 8", prompt:"You order intravenous vancomycin for a patient with MRSA bacteremia. Ten minutes into the infusion the nurse calls to report severe flushing of the face and upper body. What is this syndrome, what causes it, and how is it managed?", text:"**Answer: Red Man Syndrome.** Rationale: it is caused by a rapid infusion-related release of histamine. Key takeaway: prevent it by prolonging the infusion period to `1 to 2 hours` or by pretreatment with an antihistamine such as diphenhydramine."}
  ]}
  ],
  summary: [
    "Suffix rules: -cillin is a penicillin, Cef- or Ceph- a cephalosporin, -penem a carbapenem, -am a monobactam, -cin or -nin a glycopeptide, and -cin also daptomycin the lipopeptide.",
    "Vancomycin and linezolid cover Gram-positives, aztreonam covers Gram-negatives, penicillins cover both.",
    "A beta-lactam is any antibiotic containing a beta-lactam ring: penicillins, cephalosporins, carbapenems, monobactams.",
    "All beta-lactams inhibit the transpeptidation reaction of bacterial cell wall synthesis.",
    "Penicillin structure: thiazolidine ring, beta-lactam ring, secondary amino group, carboxyl acid side chain, built on the 6-aminopenicillanic acid nucleus.",
    "The integrity of the 6-aminopenicillanic acid nucleus is essential for biologic activity.",
    "Four resistance mechanisms: inactivation by beta-lactamase, modification of target PBPs, impaired penetration to the PBPs, and antibiotic efflux.",
    "Enzyme subclasses that drive resistance: AmpC beta-lactamase, extended-spectrum beta-lactamases, carbapenemase.",
    "Carbapenems are hydrolyzed by metallo-beta-lactamase.",
    "Four penicillin groups: natural penicillins, antistaphylococcal penicillins, aminopenicillins, antipseudomonal penicillins.",
    "Penicillin V is oral but is not available in the Philippines.",
    "Antipseudomonal penicillins matter because Pseudomonas aeruginosa causes hospital acquired pneumonia, ventilator associated pneumonia and catheter related infection.",
    "Crystalline sodium penicillin G contains about 1600 units per milligram.",
    "One unit of penicillin is 0.6 micrograms, so 1 million units is 0.6 grams.",
    "Absorption of most oral penicillins is impaired by food, so they are taken 1 to 2 hours before a meal.",
    "Amoxicillin is the exception and may be taken with food.",
    "Intravenous administration of penicillin G is preferred to intramuscular because large intramuscular doses cause irritation and local pain.",
    "Lidocaine is sometimes incorporated for intramuscular penicillin, and large doses go into large muscle groups.",
    "Benzathine and procaine penicillins are formulated to delay absorption and prolong blood and tissue concentrations.",
    "Procaine penicillin 600,000 units intramuscularly maintains concentrations for 12 to 24 hours.",
    "Benzathine penicillin 1.2 million units keeps serum levels above 0.2 micrograms per milliliter for 10 days.",
    "Benzathine penicillin is given once every 3 to 4 weeks to prevent beta-hemolytic streptococcal infection.",
    "Benzathine penicillin 2.4 million units is a single dose for primary, secondary and early latent syphilis.",
    "For late latent syphilis benzathine penicillin 2.4 million units is given once a week for 3 weeks.",
    "Penicillin half-life is about 30 minutes with normal renal function and up to 10 hours in renal failure.",
    "Nafcillin is primarily cleared by biliary excretion.",
    "Oxacillin, dicloxacillin and cloxacillin are eliminated by both kidney and bile, so no dose adjustment is needed in renal failure.",
    "Penicillin G covers streptococci, meningococci, enterococci, susceptible pneumococci, non-beta-lactamase-producing staphylococci, Treponema pallidum, Clostridium and Actinomyces.",
    "Most staphylococci are now resistant to penicillin G because they produce beta-lactamase.",
    "Penicillin V is less active than penicillin G against Neisseria species and anaerobes.",
    "Antistaphylococcal penicillins are cloxacillin, dicloxacillin, nafcillin, oxacillin and the historical methicillin.",
    "The antistaphylococcal penicillins are resistant to staphylococcal beta-lactamases and treat MSSA.",
    "The antistaphylococcal penicillins have no activity against enterococci, anaerobes or Gram-negative organisms.",
    "MRSA resists the antistaphylococcal penicillins through an altered PBP, not through beta-lactamase.",
    "Aminopenicillins are ampicillin and amoxicillin, adding Haemophilus influenzae, Escherichia coli, Proteus mirabilis, Listeria monocytogenes and enterococci.",
    "Aminopenicillins are destroyed by beta-lactamases, so they are paired with clavulanic acid or sulbactam.",
    "Amoxicillin is better absorbed orally than ampicillin.",
    "Antipseudomonal penicillins are piperacillin and ticarcillin, with carbenicillin now historical.",
    "Piperacillin-tazobactam covers Pseudomonas aeruginosa and Bacteroides fragilis and is used in hospital acquired infection.",
    "Penicillins are remarkably non-toxic, and most serious adverse effects are hypersensitivity reactions.",
    "Seizures follow high-dose penicillin in renal failure.",
    "Oxacillin causes hepatitis, nafcillin causes neutropenia, methicillin caused interstitial nephritis.",
    "About 5 to 8 percent of people claim a penicillin allergy, and anaphylaxis occurs in about 0.05 percent of recipients.",
    "Allergy to one penicillin means allergy to all of them.",
    "Cephalosporins are built on 7-aminocephalosporanic acid and are more stable to beta-lactamases than penicillins.",
    "No cephalosporin of any generation covers enterococci or Listeria monocytogenes.",
    "As the cephalosporin generation rises, Gram-positive activity falls and Gram-negative activity rises.",
    "First generation cephalosporins are cefazolin intravenously and cephalexin, cefadroxil, cephalothin, cephapirin and cefradine orally.",
    "First generation cephalosporins cover Gram-positive cocci plus Proteus mirabilis, Escherichia coli and Klebsiella pneumoniae, remembered as PEcK.",
    "Cefazolin is the standard agent for surgical prophylaxis.",
    "Second generation cephalosporins are cefaclor, cefuroxime and cefprozil orally and cefoxitin, cefuroxime and cefotetan intravenously.",
    "Cefoxitin and cefotetan are cephamycins and cover anaerobes including Bacteroides fragilis.",
    "Third generation cephalosporins are cefixime, cefdinir, ceftibuten, cefpodoxime and cefditoren orally and cefoperazone, cefotaxime, ceftazidime, ceftizoxime and ceftriaxone intravenously.",
    "Among the third generation, only ceftazidime and cefoperazone cover Pseudomonas aeruginosa.",
    "Third generation cephalosporins cross the blood-brain barrier and are used in meningitis.",
    "Cefepime is the fourth generation agent, covering Enterobacter and Citrobacter which resist the third generation, plus Pseudomonas aeruginosa.",
    "Ceftaroline is the fifth generation agent and the only beta-lactam with MRSA coverage, binding PBP2a.",
    "ESCHAPPM stands for Enterobacter, Serratia, Citrobacter, Hafnia, Acinetobacter, indole-positive Proteus, Providencia and Morganella.",
    "The ESCHAPPM organisms carry an inducible AmpC beta-lactamase that can be de-repressed by third generation cephalosporin exposure.",
    "The methylthiotetrazole or MTT group is carried by cefamandole, cefmetazole, cefotetan and cefoperazone.",
    "The MTT group causes hypoprothrombinemia and bleeding, treated with oral vitamin K1 10 mg twice weekly.",
    "The MTT group also causes severe disulfiram-like reactions, so alcohol must be avoided.",
    "Cross-allergenicity between penicillins and cephalosporins is about 1 percent and is driven by shared R1 side chains.",
    "Ninety percent of cephalosporin is excreted by glomerular filtration, and probenecid slows that excretion.",
    "Cefoperazone and ceftriaxone are excreted mainly in bile and need no renal dose adjustment.",
    "Cerebrospinal fluid levels of the penetrating cephalosporins reach 10 to 20 percent of serum levels.",
    "Ceftolozane-tazobactam adds strong antipseudomonal activity against drug-resistant isolates.",
    "Ceftazidime-avibactam works because avibactam inhibits AmpC and some carbapenemases.",
    "Cefiderocol is a siderophore cephalosporin, the Trojan horse carried in by the bacterial iron transport system.",
    "Aztreonam is a monocyclic beta-lactam covering Gram-negative rods including Pseudomonas, with no Gram-positive or anaerobic activity.",
    "Aztreonam has no cross-allergenicity with penicillins and is the beta-lactam for severe penicillin allergy.",
    "Aztreonam causes skin rash and occasional elevations of serum aminotransferases.",
    "Beta-lactamase inhibitors have little antibacterial activity of their own and bind the bacterial enzyme instead.",
    "The pairs are clavulanic acid with amoxicillin, sulbactam with ampicillin, tazobactam with piperacillin, avibactam with ceftazidime, vaborbactam with meropenem and relebactam with imipenem.",
    "Ambler class A beta-lactamases are the target of the classical inhibitors and include the ESBLs.",
    "Ambler class C beta-lactamases are AmpC and are the blind spot of clavulanate, sulbactam and tazobactam.",
    "Carbapenems are imipenem, meropenem, doripenem and ertapenem and have the broadest beta-lactam spectrum.",
    "Ertapenem does not cover Pseudomonas aeruginosa, Acinetobacter or Enterococcus but allows once-daily dosing.",
    "Carbapenems are the drug of choice for ESBL-producing organisms.",
    "Imipenem is inactivated by renal dehydropeptidase I, which also generates a nephrotoxic metabolite.",
    "Cilastatin inhibits dehydropeptidase, has no antibacterial activity, and gives a high urinary concentration of imipenem.",
    "Seizures occur most often with imipenem at excessive doses in renal failure, and meropenem is less likely to cause them.",
    "Vancomycin binds the D-Ala-D-Ala terminus of the nascent pentapeptide and inhibits the transglycosylase.",
    "Vancomycin covers Gram-positives only, including MRSA, resistant coagulase-negative staphylococci, enterococci and oral treatment of Clostridioides difficile.",
    "Vancomycin resistance in enterococci replaces the terminal D-Ala with D-lactate so the drug no longer binds.",
    "Vancomycin is monitored by serum trough level, and the peak is not routinely measured.",
    "The vancomycin trough target is 10 to 15 micrograms per milliliter for mild to moderate infections such as cellulitis.",
    "The vancomycin trough target is 15 to 20 micrograms per milliliter for bacteremia, endocarditis, osteomyelitis, meningitis and hospital acquired pneumonia.",
    "Vancomycin causes ototoxicity, nephrotoxicity, phlebitis and Red Man Syndrome.",
    "Red Man Syndrome is an anaphylactoid histamine-mediated reaction to rapid infusion, not a true allergy.",
    "Red Man Syndrome is prevented by slowing the infusion to at least 60 minutes and pretreating with an antihistamine.",
    "Teicoplanin has a half-life of 45 to 70 hours and can be given intramuscularly once daily.",
    "Telavancin is a lipoglycopeptide with a dual mechanism and is teratogenic.",
    "Dalbavancin has a half-life over 10 days, so one or two doses treat a whole skin infection.",
    "Daptomycin inserts into the cell membrane and causes rapid depolarization, covering Gram-positives including MRSA and VRE.",
    "Daptomycin must never be used for pneumonia because pulmonary surfactant antagonizes it.",
    "Daptomycin causes myopathy, so creatine phosphokinase is monitored weekly.",
    "Fosfomycin inhibits enolpyruvate transferase, the first cytoplasmic step, and treats uncomplicated urinary tract infection as a single 3 gram oral dose.",
    "Bacitracin interferes with dephosphorylation of the lipid carrier, covers Gram-positives, and is restricted to topical use because it is markedly nephrotoxic.",
    "Cycloserine is a D-alanine analogue inhibiting alanine racemase and D-Ala-D-Ala synthetase, used as a second-line antituberculosis drug.",
    "Cycloserine toxicity is neurologic: peripheral neuropathy, psychosis, depression and seizures.",
    "Fosfomycin and cycloserine act in the cytoplasm, bacitracin at the cytoplasmic membrane, vancomycin and beta-lactams in the periplasmic space."
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
  {q:"Which suffix identifies a carbapenem?", lvl:1, opts:["A name beginning with Cef- or Ceph-, as in cefazolin", "-cillin, the ending shared by every penicillin", "-penem", "-nin, the ending seen in teicoplanin"], a:2, r:"**-penem** marks the carbapenems, as in **meropenem** (Sec. I)."},
  {q:"Which suffix identifies a monobactam?", lvl:1, opts:["-penem, the ending shared by imipenem and meropenem", "-am", "-cillin, the ending that marks the penicillin family", "Cef- at the start of the name, as in cefepime"], a:1, r:"**-am** marks the monobactams, as in **aztreonam** (Sec. I)."},
  {q:"Teicoplanin belongs to which class on the suffix rule?", lvl:1, opts:["Glycopeptide", "Carbapenem, the broadest-spectrum beta-lactam group", "Monobactam, the single-ring beta-lactam class", "Antistaphylococcal penicillin, like nafcillin"], a:0, r:"**-cin or -nin** marks the **glycopeptides**, vancomycin and teicoplanin (Sec. I)."},
  {q:"Daptomycin is classified as which of the following?", lvl:1, opts:["Lipopeptide", "Glycopeptide, in the same family as vancomycin", "Cephalosporin of the fifth generation", "Beta-lactamase inhibitor given with a companion drug"], a:0, r:"**Daptomycin** is the **lipopeptide**, despite its -cin ending (Sec. I)."},
  {q:"Which pair of drugs covers Gram-positive organisms, in the generalization Doc gives?", lvl:1, opts:["Aztreonam and ceftazidime, the antipseudomonal agents", "Ampicillin and gentamicin, the Listeria combination", "Fosfomycin and cycloserine, the cytoplasmic blockers", "Vancomycin and linezolid"], a:3, r:"**Vancomycin and linezolid: Gram-positive** (Sec. I)."},
  {q:"Which drug is the Gram-negative agent in Doc's three-coverage generalization?", lvl:1, opts:["Aztreonam", "Vancomycin, which is given for MRSA bacteremia", "Linezolid, the oxazolidinone used in resistant infections", "Daptomycin, the membrane-depolarizing lipopeptide"], a:0, r:"**Aztreonam: Gram-negative** (Sec. I)."},
  {q:"What structural feature defines a beta-lactam antibiotic?", lvl:1, opts:["A fused dihydrothiazine ring present in every member", "A methylthiotetrazole side chain at position three", "A monocyclic sulfonate group attached to the nucleus", "A beta-lactam ring"], a:3, r:"A beta-lactam **contains a beta-lactam ring** (Sec. II)."},
  {q:"Which four groups make up the beta-lactams?", lvl:1, opts:["Penicillins, glycopeptides, lipopeptides and the cephamycins", "Cephalosporins, carbapenems, oxazolidinones and monobactams", "Penicillins, cephalosporins, aminoglycosides and carbapenems", "Penicillins, monobactams, cephalosporins, carbapenems"], a:3, r:"The four are **penicillin, monobactam, cephalosporins and carbapenems** (Sec. II)."},
  {q:"How do beta-lactams inhibit bacterial growth?", lvl:1, opts:["By binding the thirty S ribosomal subunit and misreading messenger RNA", "By depolarizing the bacterial cytoplasmic membrane very rapidly", "By interfering with the transpeptidation reaction of cell wall synthesis", "By inhibiting dihydrofolate reductase in the folate pathway"], a:2, r:"They interfere with the transpeptidation reaction of bacterial cell wall synthesis (Sec. II)."},
  {q:"Which ring, besides the beta-lactam ring, is part of the penicillin nucleus?", lvl:1, opts:["Thiazolidine ring", "Dihydrothiazine ring, which is found in the cephalosporins", "Methylthiotetrazole ring carried by cefotetan and cefoperazone", "Aminothiazole oxime ring carried by the monobactams"], a:0, r:"Penicillin has a **thiazolidine ring** fused to the beta-lactam ring (Sec. II)."},
  {q:"The structural integrity of which nucleus is essential for penicillin activity?", lvl:1, opts:["7-aminocephalosporanic acid, the cephalosporin core structure", "6-aminopenicillanic acid", "The monocyclic sulfonated ring found in aztreonam", "The bactoprenol lipid carrier of the bacterial membrane"], a:1, r:"The **6-aminopenicillanic acid nucleus** must be intact (Sec. II)."},
  {q:"Which of the following is NOT one of the four mechanisms of beta-lactam resistance?", lvl:1, opts:["Inactivation of the antibiotic by beta-lactamase enzymes", "Modification of the target penicillin-binding proteins", "Impaired penetration of the drug to the target PBPs", "Ribosomal methylation of the fifty S subunit"], a:3, r:"The four are beta-lactamase inactivation, modified PBPs, impaired penetration and efflux (Sec. II)."},
  {q:"Carbapenems are hydrolyzed by which enzyme?", lvl:1, opts:["Metallo-beta-lactamase", "Dehydropeptidase I located in the renal proximal tubule", "Alanine racemase in the bacterial cytoplasmic compartment", "Transglycosylase acting during cell wall elongation"], a:0, r:"**Carbapenems are hydrolyzed by metallo-beta-lactamase** (Sec. II)."},
  {q:"Which penicillin is oral but unavailable in the Philippines?", lvl:1, opts:["Amoxicillin, the better-absorbed of the aminopenicillins", "Cloxacillin, one of the antistaphylococcal penicillins", "Piperacillin, which is paired with tazobactam", "Penicillin V"], a:3, r:"**Penicillin V** is oral but not available in the Philippines (Sec. III)."},
  {q:"Which group do cloxacillin, dicloxacillin, nafcillin and oxacillin belong to?", lvl:1, opts:["Extended-spectrum aminopenicillins such as ampicillin", "Antipseudomonal penicillins such as piperacillin", "Antistaphylococcal penicillins", "Natural penicillins, meaning penicillin G and penicillin V"], a:2, r:"These four are the **antistaphylococcal penicillins** (Sec. III)."},
  {q:"Why does Doc stress the antipseudomonal penicillins?", lvl:1, opts:["They are the only penicillins that can be taken together with food", "They are the only penicillins cleared entirely by biliary excretion", "They are the only beta-lactams with reliable MRSA coverage", "Pseudomonas aeruginosa is a notorious cause of healthcare associated infections"], a:3, r:"**Pseudomonas aeruginosa** causes hospital acquired and ventilator associated pneumonia (Sec. III)."},
  {q:"Crystalline sodium penicillin G contains approximately how many units per milligram?", lvl:1, opts:["About `600 units/mg`, which is the standard conversion figure", "About `100,000 units/mg`, as used for depot preparations", "`1600 units/mg`", "About `2.4 units/mg`, matching the syphilis dose in millions"], a:2, r:"**Approximately `1600 units/mg`** (Sec. III)."},
  {q:"One unit of penicillin equals how many micrograms?", lvl:1, opts:["`1.6 mcg`, derived from the units per milligram figure", "`6 mcg`, the figure used for intramuscular dosing", "`0.06 mcg`, the figure used for intrathecal dosing", "`0.6 mcg`"], a:3, r:"**`1 unit` is `0.6 mcg`**, so `1 million units` is `0.6 g` (Sec. III)."},
  {q:"Which penicillin's absorption is NOT impaired by food?", lvl:1, opts:["Ampicillin, the other member of the aminopenicillin group", "Amoxicillin", "Penicillin V, the oral natural penicillin preparation", "Dicloxacillin, one of the antistaphylococcal penicillins"], a:1, r:"**Amoxicillin is the exception** and can be taken with food (Sec. IV)."},
  {q:"How long before a meal are most oral penicillins taken?", lvl:1, opts:["At least `6 hours`, to allow complete gastric emptying first", "At least `1 to 2 hours`", "Within `30 minutes` after the meal has been finished", "At any time, because food has no effect on their absorption"], a:1, r:"At least `1 to 2 hours` before a meal (Sec. IV)."},
  {q:"Why is intravenous penicillin G preferred to the intramuscular route?", lvl:1, opts:["Intramuscular administration causes irritation and local pain at large doses", "Intramuscular administration destroys the beta-lactam ring on contact", "Intramuscular administration cannot achieve therapeutic serum levels", "Intramuscular administration causes irreversible interstitial nephritis"], a:0, r:"Intramuscular penicillin causes irritation and local pain at large doses (Sec. IV)."},
  {q:"What is sometimes incorporated into intramuscular penicillin preparations?", lvl:1, opts:["Cilastatin, which protects the drug from renal dehydropeptidase", "Probenecid, which slows the renal excretion of the penicillin", "Clavulanic acid, which protects it from bacterial beta-lactamase", "Lidocaine"], a:3, r:"**Lidocaine is sometimes incorporated** for intramuscular administration (Sec. IV)."},
  {q:"Procaine penicillin `600,000 units` maintains concentrations for how long?", lvl:1, opts:["`10 days`, which is the benzathine penicillin figure instead", "`3 to 4 weeks`, the interval for rheumatic fever prophylaxis", "`12 to 24 hours`", "`30 minutes`, matching the normal penicillin half-life"], a:2, r:"Procaine penicillin maintains concentrations for **`12 to 24 hours`** (Sec. IV)."},
  {q:"Benzathine penicillin `1.2 million units` keeps serum levels above what value, and for how long?", lvl:1, opts:["Above `2 mcg/mL` for `24 hours` after a single injection", "Above `0.2 mcg/mL` for `3 to 4 weeks` after one injection", "Above `0.2 mcg/mL` for `10 days`", "Above `15 mcg/mL` for `10 days` after a single injection"], a:2, r:"**Above `0.2 mcg/mL` for `10 days`** (Sec. IV)."},
  {q:"How often is benzathine penicillin given to prevent beta-hemolytic streptococcal infection?", lvl:1, opts:["Once every `12 to 24 hours`, as with procaine penicillin", "Once a week for 3 weeks, as in late latent syphilis", "Once every `3 to 4 weeks`", "Once daily, as with the long-acting oral penicillins"], a:2, r:"**Once every 3 to 4 weeks** intramuscularly (Sec. IV)."},
  {q:"What dose of benzathine penicillin treats primary syphilis?", lvl:1, opts:["`1.2 million units` intramuscularly as a single injection", "`2.4 million units` intramuscularly as a single dose", "`600,000 units` intramuscularly once every twenty-four hours", "`2.4 million units` intravenously over at least sixty minutes"], a:1, r:"`2.4 million units` as a single intramuscular dose (Sec. IV)."},
  {q:"What is the penicillin half-life in normal renal function?", lvl:1, opts:["About `10 hours`, which is the figure seen in renal failure", "About `45 to 70 hours`, as with the glycopeptide teicoplanin", "Over `10 days`, as with the lipoglycopeptide dalbavancin", "About `30 minutes`"], a:3, r:"**Approximately `30 minutes`**, rising to `10 hours` in renal failure (Sec. IV)."},
  {q:"Which penicillin is primarily cleared by biliary excretion?", lvl:1, opts:["Penicillin G, the natural intravenous penicillin preparation", "Ampicillin, which is combined with sulbactam clinically", "Piperacillin, the antipseudomonal penicillin of choice", "Nafcillin"], a:3, r:"**Nafcillin is primarily cleared by biliary excretion** (Sec. IV)."},
  {q:"Which penicillins need no dose adjustment in renal failure?", lvl:1, opts:["Penicillin G and penicillin V, the two natural penicillins", "Ampicillin and amoxicillin, the aminopenicillin group members", "Oxacillin, dicloxacillin and cloxacillin", "Piperacillin and ticarcillin, the antipseudomonal penicillins"], a:2, r:"They are eliminated by both kidney and bile, so no adjustment is required (Sec. IV)."},
  {q:"Which organism is penicillin G the drug of choice for?", lvl:1, opts:["Treponema pallidum", "Pseudomonas aeruginosa in ventilator associated pneumonia", "Methicillin-resistant Staphylococcus aureus in bacteremia", "Enterobacter cloacae in a catheter related bloodstream infection"], a:0, r:"**Treponema pallidum** and the other spirochetes (Sec. V)."},
  {q:"Why are most staphylococci now resistant to penicillin G?", lvl:1, opts:["They have replaced the terminal D-Ala of the wall with D-lactate", "They actively pump the drug out through an efflux transporter", "They have lost the porins needed for the drug to enter the cell", "They produce beta-lactamase"], a:3, r:"Most staphylococci produce beta-lactamase (Sec. V)."},
  {q:"Penicillin V is less active than penicillin G against which organisms?", lvl:1, opts:["Streptococcus pyogenes and the viridans group streptococci", "Treponema pallidum and the other pathogenic spirochetes", "Neisseria species and anaerobes", "Clostridium species and the Gram-positive rod Actinomyces"], a:2, r:"Less active against Neisseria species and anaerobes (Sec. V)."},
  {q:"Which organisms do the antistaphylococcal penicillins NOT cover?", lvl:1, opts:["Enterococci, anaerobes and Gram-negative organisms", "Streptococci and beta-lactamase-producing staphylococci", "Methicillin-sensitive Staphylococcus aureus in soft tissue", "Coagulase-negative staphylococci that make beta-lactamase"], a:0, r:"They are not active against enterococci, anaerobes or Gram-negative cocci and rods (Sec. V)."},
  {q:"How does MRSA resist the antistaphylococcal penicillins?", lvl:1, opts:["Through production of an extended-spectrum beta-lactamase enzyme", "Through replacement of its terminal D-alanine with D-lactate", "Through an altered penicillin-binding protein", "Through active efflux of the drug across the outer membrane"], a:2, r:"MRSA resists through an **altered PBP**, not beta-lactamase (Sec. V)."},
  {q:"Which Gram-negative organisms do the aminopenicillins add?", lvl:1, opts:["Pseudomonas aeruginosa, Acinetobacter baumannii and Serratia", "Haemophilus influenzae, Escherichia coli and Proteus mirabilis", "Enterobacter cloacae, Citrobacter freundii and Morganella", "Bacteroides fragilis and the other Gram-negative anaerobes"], a:1, r:"Plus **Listeria monocytogenes** and **enterococci** (Sec. V)."},
  {q:"Which inhibitor is paired with amoxicillin?", lvl:1, opts:["Clavulanic acid", "Sulbactam, which is instead the partner given with ampicillin", "Tazobactam, which is instead the partner with piperacillin", "Avibactam, which is instead the partner with ceftazidime"], a:0, r:"**Clavulanic acid** pairs with **amoxicillin** (Sec. XI)."},
  {q:"Which inhibitor is paired with piperacillin?", lvl:1, opts:["Tazobactam", "Clavulanic acid, which is instead combined with amoxicillin", "Vaborbactam, which is instead combined with meropenem", "Relebactam, which is instead combined with imipenem"], a:0, r:"**Tazobactam** pairs with **piperacillin** (Sec. XI)."},
  {q:"Seizures from penicillin occur in which setting?", lvl:1, opts:["High doses in patients with renal failure", "Rapid intravenous infusion over less than sixty minutes", "Concurrent administration with any aminoglycoside antibiotic", "Oral administration together with a large fatty meal"], a:0, r:"High doses of penicillin in renal failure (Sec. VI)."},
  {q:"Hepatitis is linked specifically to which penicillin?", lvl:1, opts:["Nafcillin, which is instead associated with neutropenia", "Oxacillin", "Methicillin, which is instead linked to interstitial nephritis", "Piperacillin, which is instead linked to hypokalemia"], a:1, r:"Hepatitis is linked specifically to oxacillin (Sec. VI)."},
  {q:"Neutropenia is linked specifically to which penicillin?", lvl:1, opts:["Nafcillin", "Oxacillin, which is instead the one associated with hepatitis", "Cloxacillin, which needs no renal dosage adjustment at all", "Amoxicillin, which can be taken together with a meal"], a:0, r:"Neutropenia is linked to nafcillin (Sec. VI)."},
  {q:"Which penicillin was discontinued because of interstitial nephritis?", lvl:1, opts:["Nafcillin, which remains in use despite causing neutropenia", "Oxacillin, which remains in use despite causing hepatitis", "Carbenicillin, which was withdrawn for other reasons entirely", "Methicillin"], a:3, r:"Interstitial nephritis is linked to methicillin, which was discontinued (Sec. VI)."},
  {q:"What proportion of people claim a history of penicillin allergy?", lvl:1, opts:["`0.05%`, which is instead the figure for true anaphylaxis", "About `1%`, the figure for cephalosporin cross-allergenicity", "`5 to 8%`", "About `90%`, the proportion cleared by glomerular filtration"], a:2, r:"`5 to 8%` claim an allergy, but anaphylaxis occurs in `0.05%` (Sec. VI)."},
  {q:"How often does systemic anaphylaxis occur with penicillin?", lvl:1, opts:["About `0.05%` of recipients", "About `5 to 8%` of recipients, matching the claimed-allergy rate", "About `1%` of recipients, matching the cross-allergenicity rate", "About `10 to 20%` of recipients given an intravenous dose"], a:0, r:"Approximately `0.05%` of recipients (Sec. VI)."},
  {q:"On which nucleus are the cephalosporins built?", lvl:1, opts:["7-aminocephalosporanic acid", "6-aminopenicillanic acid, which is the penicillin core instead", "The methylthiotetrazole ring carried by some members", "The monocyclic sulfonated ring found in the monobactams"], a:0, r:"Cephalosporins are built on **7-aminocephalosporanic acid** (Sec. VII)."},
  {q:"Which organisms are cephalosporins of every generation inactive against?", lvl:1, opts:["Enterococci and Listeria monocytogenes", "Streptococcus pneumoniae and Haemophilus influenzae isolates", "Escherichia coli and Klebsiella pneumoniae urinary isolates", "Neisseria gonorrhoeae and Neisseria meningitidis strains"], a:0, r:"**Cephalosporins are inactive against enterococci and Listeria** (Sec. VII)."},
  {q:"As the cephalosporin generation rises, what happens to the spectrum?", lvl:1, opts:["Gram-positive activity falls and Gram-negative activity rises", "Gram-positive activity rises and Gram-negative activity falls", "Both Gram-positive and Gram-negative activity fall together", "Anaerobic coverage rises steadily across all five generations"], a:0, r:"That is the **generational spectrum shift** (Sec. VII)."},
  {q:"Which first generation cephalosporin is given intravenously?", lvl:1, opts:["Cephalexin, which is instead one of the oral preparations", "Cefadroxil, which is instead taken by the oral route only", "Cefazolin", "Cefuroxime, which belongs to the second generation group"], a:2, r:"**Cefazolin** is the intravenous first generation agent (Sec. VIII)."},
  {q:"What does PEcK stand for in first generation cephalosporin coverage?", lvl:1, opts:["Proteus mirabilis, Escherichia coli and Klebsiella pneumoniae", "Pseudomonas, Enterobacter, Citrobacter and Klebsiella species", "Proteus, Enterococcus, Clostridium and Klebsiella organisms", "Providencia, Escherichia, Citrobacter and Klebsiella species"], a:0, r:"**PEcK** is the Gram-negative cover of the first generation (Sec. VIII)."},
  {q:"What is the main clinical use of cefazolin?", lvl:1, opts:["Bacterial meningitis caused by Streptococcus pneumoniae", "Hospital acquired pneumonia caused by Pseudomonas species", "Intra-abdominal infection caused by Bacteroides fragilis", "Surgical prophylaxis"], a:3, r:"**Surgical prophylaxis** and skin and soft tissue infection (Sec. VIII)."},
  {q:"Which second generation cephalosporins are cephamycins with anaerobic cover?", lvl:1, opts:["Cefoxitin and cefotetan", "Cefaclor and cefprozil, the oral second generation agents", "Cefuroxime and cefuroxime axetil, the same drug by two routes", "Cefixime and cefdinir, which belong to the third generation"], a:0, r:"The **cephamycins cefoxitin and cefotetan** cover **Bacteroides fragilis** (Sec. VIII)."},
  {q:"Which third generation cephalosporins cover Pseudomonas aeruginosa?", lvl:1, opts:["Ceftriaxone and cefotaxime, the meningitis agents of this group", "Cefixime and cefpodoxime, the oral third generation members", "Ceftizoxime and ceftibuten, which have no antipseudomonal activity", "Ceftazidime and cefoperazone"], a:3, r:"Only ceftazidime and cefoperazone among the third generation (Sec. VIII)."},
  {q:"Why are third generation cephalosporins used in meningitis?", lvl:1, opts:["They are the only beta-lactams that can be given intrathecally", "They cross the blood-brain barrier", "They are cleared entirely in bile and so accumulate in the brain", "They are resistant to every known metallo-beta-lactamase enzyme"], a:1, r:"They cross into cerebrospinal fluid, reaching `10 to 20%` of serum levels (Sec. VIII)."},
  {q:"Which cephalosporin generation does cefepime belong to?", lvl:1, opts:["Third, alongside ceftriaxone, cefotaxime and ceftazidime", "Fourth", "Fifth, alongside ceftaroline which covers resistant staphylococci", "Second, alongside cefuroxime and the cephamycin cefoxitin"], a:1, r:"**Cefepime** is the **fourth generation** agent (Sec. VIII)."},
  {q:"Which beta-lactam covers MRSA?", lvl:1, opts:["Cefepime, the fourth generation antipseudomonal cephalosporin", "Ceftaroline", "Meropenem, which has the broadest carbapenem spectrum", "Piperacillin-tazobactam, the broad antipseudomonal penicillin"], a:1, r:"Ceftaroline is the only beta-lactam with MRSA coverage, binding **PBP2a** (Sec. VIII)."},
  {q:"Which penicillin-binding protein does ceftaroline bind to reach MRSA?", lvl:1, opts:["PBP3, the target of the monobactam aztreonam in Gram-negatives", "The D-Ala-D-Ala terminus of the nascent wall pentapeptide", "PBP2a", "Dehydropeptidase I in the renal proximal tubular cells"], a:2, r:"Ceftaroline binds PBP2a, the altered protein of MRSA (Sec. VIII)."},
  {q:"Which organism group does ESCHAPPM describe?", lvl:1, opts:["Organisms that carry a metallo-beta-lactamase carbapenemase", "Gram-positive organisms with an altered penicillin-binding protein", "Anaerobes covered only by the cephamycin subgroup of cephalosporins", "Organisms with an inducible AmpC beta-lactamase"], a:3, r:"**ESCHAPPM** organisms carry an **inducible AmpC beta-lactamase** (Sec. VIII)."},
  {q:"Which cephalosporins carry the methylthiotetrazole group?", lvl:1, opts:["Cefamandole, cefmetazole, cefotetan and cefoperazone", "Cefazolin, cephalexin, cefadroxil and cephalothin together", "Ceftriaxone, cefotaxime, ceftazidime and ceftizoxime", "Cefepime, ceftaroline, ceftolozane and cefiderocol"], a:0, r:"These four carry the **MTT group** (Sec. IX)."},
  {q:"What haematologic effect does the MTT group cause?", lvl:1, opts:["Neutropenia, which is instead a known nafcillin adverse effect", "Hemolytic anemia mediated by an IgE antibody response", "Thrombocytosis with an increased risk of arterial thrombosis", "Hypoprothrombinemia with bleeding disorders"], a:3, r:"**Hypoprothrombinemia and bleeding disorders** (Sec. IX)."},
  {q:"What is the clinical solution for MTT-induced hypoprothrombinemia?", lvl:1, opts:["Fresh frozen plasma given before every antibiotic dose", "Oral vitamin K1 `10 mg` twice weekly", "Weekly monitoring of the creatine phosphokinase level", "Slowing the infusion to at least sixty minutes each time"], a:1, r:"Oral administration of vitamin K1 `10 mg` twice weekly (Sec. IX)."},
  {q:"What other reaction does the MTT group cause?", lvl:1, opts:["Severe disulfiram-like reactions", "Red Man Syndrome on rapid intravenous administration", "Interstitial nephritis requiring the drug to be stopped", "Myopathy with a rising creatine phosphokinase level"], a:0, r:"**Severe disulfiram-like reactions**, so alcohol must be avoided (Sec. IX)."},
  {q:"What is the approximate cross-allergenicity between penicillins and cephalosporins?", lvl:1, opts:["About `10%`, the figure traditionally quoted in older teaching", "About `1%`", "About `5 to 8%`, which is the claimed penicillin allergy rate", "About `0.05%`, which is the penicillin anaphylaxis rate instead"], a:1, r:"**About `1%`**, driven by shared **R1 side chains** (Sec. IX)."},
  {q:"What drives cephalosporin cross-reactivity with penicillins?", lvl:1, opts:["The beta-lactam ring itself, which is identical in both classes", "The methylthiotetrazole group carried by some cephalosporins", "Shared R1 side chains", "The dihydrothiazine ring unique to the cephalosporin nucleus"], a:2, r:"It is **driven by shared R1 side chains**, not the beta-lactam ring (Sec. IX)."},
  {q:"What proportion of a cephalosporin dose is excreted by glomerular filtration?", lvl:1, opts:["About `10 to 20%`, matching the cerebrospinal fluid penetration", "About `50%`, with the remainder cleared in the bile instead", "About `90%`", "About `1%`, with the rest metabolized entirely by the liver"], a:2, r:"Ninety percent is excreted by glomerular filtration (Sec. X)."},
  {q:"Which drug slows the renal excretion of cephalosporins?", lvl:1, opts:["Cilastatin, which instead blocks renal dehydropeptidase I", "Clavulanic acid, which instead inhibits bacterial beta-lactamase", "Pyridoxine, which is instead given alongside cycloserine", "Probenecid"], a:3, r:"**Probenecid** slows renal excretion by competing for tubular secretion (Sec. X)."},
  {q:"Which two cephalosporins are excreted mainly in bile?", lvl:1, opts:["Cefazolin and cephalexin, the first generation representatives", "Cefepime and ceftaroline, the newest generation representatives", "Cefoxitin and cefotetan, the two cephamycin representatives", "Cefoperazone and ceftriaxone"], a:3, r:"**Cefoperazone and ceftriaxone**, so no renal adjustment is needed (Sec. X)."},
  {q:"Cerebrospinal fluid levels of penetrating cephalosporins reach what fraction of serum levels?", lvl:1, opts:["`10 to 20%`", "`90%`, matching the proportion cleared by glomerular filtration", "`1%`, matching the penicillin cross-allergenicity rate instead", "`45 to 70%`, matching the teicoplanin half-life figure"], a:0, r:"**`10 to 20%` of serum levels** (Sec. X)."},
  {q:"What does avibactam add to ceftazidime?", lvl:1, opts:["Inhibition of AmpC and some carbapenemases", "Coverage of methicillin-resistant Staphylococcus aureus strains", "An iron-binding siderophore that carries the drug into the cell", "Protection of the drug from renal dehydropeptidase breakdown"], a:0, r:"**Avibactam inhibits a wider range of beta-lactamases**, including AmpC (Sec. X)."},
  {q:"What is cefiderocol's distinguishing mechanism?", lvl:1, opts:["It depolarizes the bacterial cytoplasmic membrane within minutes", "It binds iron and enters through the bacterial iron transport system", "It inhibits the bacterial beta-lactamase instead of the cell wall", "It blocks dephosphorylation of the bactoprenol lipid carrier"], a:1, r:"**Cefiderocol** is the **siderophore cephalosporin**, Doc's Trojan horse (Sec. X)."},
  {q:"What is the ring structure of aztreonam?", lvl:1, opts:["A monocyclic beta-lactam ring", "A beta-lactam ring fused to a thiazolidine ring structure", "A beta-lactam ring fused to a dihydrothiazine ring structure", "A macrocyclic glycopeptide with two sugar side chains attached"], a:0, r:"Aztreonam has a **monocyclic beta-lactam ring** (Sec. XI)."},
  {q:"What does aztreonam cover?", lvl:1, opts:["Gram-positive cocci only, including the resistant staphylococci", "Gram-negative rods only, including Pseudomonas aeruginosa", "Both Gram-positives and Gram-negatives but not the anaerobes", "Anaerobes only, in the same way as the cephamycin subgroup"], a:1, r:"**Gram-negative rods only**, with no Gram-positive or anaerobic activity (Sec. XI)."},
  {q:"Why is aztreonam useful in severe penicillin allergy?", lvl:1, opts:["It is given orally and so avoids an anaphylactic reaction", "It is cleared entirely in bile and avoids renal accumulation", "There is no cross-allergenicity with the penicillins", "It has no beta-lactam ring and so cannot provoke a reaction"], a:2, r:"**No cross-allergenicity with penicillins** (Sec. XI)."},
  {q:"What are the adverse effects of aztreonam?", lvl:1, opts:["Ototoxicity and nephrotoxicity with a high measured trough level", "Skin rash and occasional elevations of serum aminotransferases", "Hypoprothrombinemia and a severe disulfiram-like alcohol reaction", "Myopathy with a rising weekly creatine phosphokinase level"], a:1, r:"**Skin rash** and **occasional elevations of serum aminotransferases** (Sec. XI)."},
  {q:"Which inhibitor is paired with meropenem?", lvl:1, opts:["Relebactam, which is instead the partner given with imipenem", "Tazobactam, which is instead the partner with piperacillin", "Clavulanic acid, which is instead the partner with amoxicillin", "Vaborbactam"], a:3, r:"**Vaborbactam** pairs with **meropenem** (Sec. XI)."},
  {q:"Which inhibitor is paired with imipenem?", lvl:1, opts:["Vaborbactam, which is instead the partner given with meropenem", "Avibactam, which is instead the partner with ceftazidime", "Sulbactam, which is instead the partner given with ampicillin", "Relebactam"], a:3, r:"**Relebactam** pairs with **imipenem** (Sec. XI)."},
  {q:"Which Ambler class is the target of the classical beta-lactamase inhibitors?", lvl:1, opts:["Class C, which is instead the blind spot of those inhibitors", "Class B, the metallo-beta-lactamases hydrolyzing carbapenems", "Class D, the oxacillinases of Acinetobacter baumannii", "Class A"], a:3, r:"Class A beta-lactamases are the target, and they include the ESBLs (Sec. XI)."},
  {q:"Which Ambler class is the blind spot of clavulanate, sulbactam and tazobactam?", lvl:1, opts:["Class C", "Class A, which those inhibitors were specifically designed against", "Class B, which is instead blocked by the newer inhibitors", "Class D, which they inhibit as effectively as the ESBLs"], a:0, r:"**Class C**, the **AmpC** enzymes, are the blind spot (Sec. XI)."},
  {q:"Which carbapenem does NOT cover Pseudomonas aeruginosa?", lvl:1, opts:["Meropenem, which is preferred in central nervous system infection", "Imipenem, which is given together with the inhibitor cilastatin", "Ertapenem", "Doripenem, which covers the same organisms as meropenem does"], a:2, r:"**Ertapenem** misses Pseudomonas, Acinetobacter and Enterococcus (Sec. XII)."},
  {q:"What advantage does ertapenem's long half-life give?", lvl:1, opts:["Coverage of Pseudomonas aeruginosa in ventilated patients", "A reduced risk of seizures compared with every other carbapenem", "Once-daily dosing suited to outpatient parenteral therapy", "Reliable penetration into cerebrospinal fluid during meningitis"], a:2, r:"**Its long half-life allows once-daily dosing** (Sec. XII)."},
  {q:"Carbapenems are the drug of choice for which resistant organisms?", lvl:1, opts:["Methicillin-resistant Staphylococcus aureus in a bacteremia", "ESBL-producing organisms", "Vancomycin-resistant enterococci in a urinary tract infection", "Organisms producing a metallo-beta-lactamase carbapenemase"], a:1, r:"Carbapenems are the drug of choice for ESBL producers (Sec. XII)."},
  {q:"Which enzyme inactivates imipenem?", lvl:1, opts:["Renal dehydropeptidase I", "Metallo-beta-lactamase produced by resistant Gram-negatives", "Alanine racemase inside the bacterial cytoplasmic compartment", "Transglycosylase acting during bacterial cell wall elongation"], a:0, r:"**Renal dehydropeptidase I**, which also makes a nephrotoxic metabolite (Sec. XII)."},
  {q:"What is cilastatin?", lvl:1, opts:["A beta-lactamase inhibitor active against the class A enzymes", "A dehydropeptidase inhibitor with no antibacterial activity", "A siderophore that carries the antibiotic in on bound iron", "A renal tubular blocker that competes for anionic secretion"], a:1, r:"**Cilastatin is a dehydropeptidase inhibitor** with no antibacterial activity (Sec. XII)."},
  {q:"Which carbapenem is most associated with seizures?", lvl:1, opts:["Meropenem, which is the less epileptogenic of the two instead", "Ertapenem, because of its unusually long elimination half-life", "Doripenem, which carries no reported central nervous system risk", "Imipenem"], a:3, r:"**Imipenem**, at excessive doses in renal failure (Sec. XII)."},
  {q:"What does vancomycin bind to?", lvl:1, opts:["The D-Ala-D-Ala terminus of the nascent pentapeptide", "The penicillin-binding proteins that carry out transpeptidation", "Enolpyruvate transferase at the first cytoplasmic synthesis step", "The bactoprenol lipid carrier within the cytoplasmic membrane"], a:0, r:"It binds the D-Ala-D-Ala terminus and inhibits the transglycosylase (Sec. XIII)."},
  {q:"Which enzyme does vancomycin inhibit once bound?", lvl:1, opts:["Transpeptidase, which is the target of every beta-lactam agent", "Transglycosylase", "Alanine racemase, which is instead blocked by cycloserine", "Dehydropeptidase I, which is instead blocked by cilastatin"], a:1, r:"It **inhibits the transglycosylase**, preventing elongation (Sec. XIII)."},
  {q:"How do enterococci become resistant to vancomycin?", lvl:1, opts:["The terminal D-Ala is replaced by D-lactate", "They produce an extended-spectrum beta-lactamase enzyme", "They acquire an altered penicillin-binding protein called PBP2a", "They pump the drug out using an energy-dependent efflux system"], a:0, r:"The terminal D-Ala is replaced by D-lactate, so the drug no longer fits (Sec. XIII)."},
  {q:"Which vancomycin level is routinely monitored?", lvl:1, opts:["The serum peak level, taken thirty minutes after the infusion", "The serum trough level", "Both peak and trough levels at every dosing interval equally", "The urinary concentration measured over twenty-four hours"], a:1, r:"The serum trough level; the peak is **not routinely measured** (Sec. XIII)."},
  {q:"What vancomycin trough is targeted for cellulitis?", lvl:1, opts:["`15 to 20 mcg/mL`, which is the serious-infection target instead", "`0.2 mcg/mL`, which is the benzathine penicillin target level", "`45 to 70 mcg/mL`, which matches the teicoplanin half-life", "`10 to 15 mcg/mL`"], a:3, r:"`10 to 15 mcg/mL` for mild to moderate infections such as cellulitis (Sec. XIII)."},
  {q:"What vancomycin trough is targeted for endocarditis and meningitis?", lvl:1, opts:["`10 to 15 mcg/mL`, which is the cellulitis target level instead", "`15 to 20 mcg/mL`", "`1 to 2 mcg/mL`, which is below the minimum effective level", "`100 mcg/mL`, which would be strongly ototoxic and nephrotoxic"], a:1, r:"`15 to 20 mcg/mL` for serious infections (Sec. XIII)."},
  {q:"Which vancomycin toxicity may be irreversible?", lvl:1, opts:["Ototoxicity with hearing loss", "Phlebitis at the peripheral intravenous infusion site used", "Red Man Syndrome following an unusually rapid infusion", "Nephrotoxicity, which always recovers once the drug is stopped"], a:0, r:"Hearing loss may be irreversible (Sec. XIII)."},
  {q:"Red Man Syndrome is best described as which kind of reaction?", lvl:1, opts:["An anaphylactoid, histamine-mediated reaction to rapid infusion", "A true IgE-mediated allergy requiring lifelong drug avoidance", "A type four delayed cell-mediated hypersensitivity reaction", "A direct toxic effect of the drug on the dermal capillaries"], a:0, r:"It is anaphylactoid and histamine-mediated, **not a true allergy** (Sec. XIII)."},
  {q:"How is Red Man Syndrome prevented?", lvl:1, opts:["Slowing the infusion to at least `60 minutes` and pretreating with an antihistamine", "Permanently discontinuing vancomycin and switching to daptomycin", "Giving oral vitamin K1 `10 mg` twice weekly during treatment", "Monitoring the creatine phosphokinase level once every week"], a:0, r:"Slow the infusion to at least `60 minutes` and pretreat with an antihistamine (Sec. XIII)."},
  {q:"What is the half-life of teicoplanin?", lvl:1, opts:["About `30 minutes`, matching the penicillin half-life figure", "Over `10 days`, which matches dalbavancin rather than this drug", "About `12 to 24 hours`, matching the procaine penicillin depot", "`45 to 70 hours`"], a:3, r:"**`45 to 70 hours`**, allowing once-daily and intramuscular dosing (Sec. XIII)."},
  {q:"Which next-generation glycopeptide is teratogenic?", lvl:1, opts:["Telavancin", "Teicoplanin, which may be given by the intramuscular route", "Dalbavancin, which has a half-life of more than ten days", "Oritavancin, which is given as one single intravenous dose"], a:0, r:"Telavancin is teratogenic, so pregnancy must be excluded (Sec. XIII)."},
  {q:"Which agent has a half-life of over `10 days`?", lvl:1, opts:["Dalbavancin", "Teicoplanin, whose half-life is instead 45 to 70 hours only", "Vancomycin, which requires trough monitoring at every dose", "Ertapenem, whose long half-life allows once-daily dosing"], a:0, r:"**Dalbavancin**, so one or two doses treat a whole infection (Sec. XIII)."},
  {q:"What is daptomycin's mechanism?", lvl:1, opts:["It binds the D-Ala-D-Ala terminus and blocks the transglycosylase", "It inserts into the membrane and causes rapid depolarization", "It inhibits the transpeptidation step of cell wall cross-linking", "It inhibits enolpyruvate transferase in the bacterial cytoplasm"], a:1, r:"Daptomycin depolarizes the bacterial cell membrane (Sec. XIV)."},
  {q:"Why can daptomycin not be used for pneumonia?", lvl:1, opts:["Pulmonary surfactant antagonizes and inactivates the drug", "It cannot reach therapeutic concentrations in lung tissue", "It is only available as an oral preparation with poor uptake", "It has no activity against any Gram-positive respiratory pathogen"], a:0, r:"**Pulmonary surfactant antagonizes daptomycin** (Sec. XIV)."},
  {q:"Which laboratory value is monitored weekly on daptomycin?", lvl:1, opts:["The serum trough level drawn before the next scheduled dose", "The prothrombin time and the international normalized ratio", "The serum aminotransferases and the total bilirubin level", "Creatine phosphokinase"], a:3, r:"**CPK is monitored weekly** because of **myopathy** (Sec. XIV)."},
  {q:"What enzyme does fosfomycin inhibit?", lvl:1, opts:["Alanine racemase, which is instead the target of cycloserine", "Transglycosylase, which is instead blocked by the glycopeptides", "Enolpyruvate transferase", "Dehydropeptidase I, which is instead blocked by cilastatin"], a:2, r:"**Enolpyruvate transferase**, the first committed cytoplasmic step (Sec. XIV)."},
  {q:"What is the standard fosfomycin regimen for uncomplicated cystitis?", lvl:1, opts:["A `3 gram` intravenous dose given once every eight hours", "`600,000 units` intramuscularly once every twelve to twenty-four hours", "A single `3 gram` oral dose", "`2.4 million units` intramuscularly once weekly for three weeks"], a:2, r:"**A single `3 gram` oral dose** (Sec. XIV)."},
  {q:"Why is bacitracin restricted to topical use?", lvl:1, opts:["It is completely destroyed by gastric acid before absorption", "It causes irreversible ototoxicity at any systemic dose given", "It is markedly nephrotoxic when given systemically", "It is inactivated by pulmonary surfactant in the alveolar space"], a:2, r:"Bacitracin is markedly nephrotoxic systemically (Sec. XIV)."},
  {q:"What does bacitracin interfere with?", lvl:1, opts:["Transpeptidation of the growing peptidoglycan cross-links", "Dephosphorylation of the lipid carrier", "The D-Ala-D-Ala terminus of the nascent wall pentapeptide", "Enolpyruvate transferase in the cytoplasmic synthesis stage"], a:1, r:"It blocks **dephosphorylation of the lipid carrier**, the bactoprenol (Sec. XIV)."},
  {q:"Cycloserine is a structural analogue of which amino acid?", lvl:1, opts:["L-lysine, which anchors the pentapeptide cross-bridge structure", "D-alanine", "D-glutamate, the second residue of the wall pentapeptide chain", "L-methionine, the residue that initiates protein translation"], a:1, r:"Cycloserine is a D-alanine analogue (Sec. XIV)."},
  {q:"Which enzymes does cycloserine inhibit?", lvl:1, opts:["Transpeptidase and transglycosylase in the periplasmic space", "Enolpyruvate transferase and the bactoprenol phosphatase", "Alanine racemase and D-alanyl-D-alanine synthetase", "Dehydropeptidase I and the renal anion transport system"], a:2, r:"It blocks formation of the **D-Ala-D-Ala terminus** (Sec. XIV)."},
  {q:"What kind of toxicity does cycloserine cause?", lvl:1, opts:["Renal: interstitial nephritis progressing to acute kidney injury", "Hematologic: hypoprothrombinemia with a prolonged bleeding time", "Neurologic: peripheral neuropathy, psychosis, depression, seizures", "Muscular: myopathy with a rising creatine phosphokinase level"], a:2, r:"Cycloserine toxicity is neurologic, and **pyridoxine** is given with it (Sec. XIV)."},
  {q:"Which drugs act at the cytoplasmic precursor synthesis stage?", lvl:1, opts:["Vancomycin and the beta-lactams at the cross-linking stage", "Bacitracin acting on the membrane transport stage instead", "Daptomycin and telavancin acting on the membrane potential", "Fosfomycin and cycloserine"], a:3, r:"Fosfomycin and cycloserine act in the cytoplasm (Sec. XIV)."},
  {q:"Which drug acts at the cytoplasmic membrane transport stage?", lvl:1, opts:["Bacitracin", "Fosfomycin, which acts in the cytoplasm at the first step", "Vancomycin, which acts in the periplasmic space instead", "Cycloserine, which acts on the cytoplasmic D-alanine steps"], a:0, r:"**Bacitracin** blocks the lipid carrier at the membrane (Sec. XIV)."},
  {q:"Which drugs act at the periplasmic cross-linking stage?", lvl:1, opts:["Fosfomycin and cycloserine in the cytoplasmic compartment", "Bacitracin alone at the cytoplasmic membrane transport step", "Daptomycin alone by depolarizing the bacterial cell membrane", "Vancomycin and the beta-lactams"], a:3, r:"Vancomycin and the beta-lactams act on cross-linking (Sec. XIV)."},
  {q:"Which inhibitor is paired with ampicillin?", lvl:1, opts:["Clavulanic acid, which is instead the partner with amoxicillin", "Sulbactam", "Tazobactam, which is instead the partner with piperacillin", "Vaborbactam, which is instead the partner with meropenem"], a:1, r:"**Sulbactam** pairs with **ampicillin** (Sec. XI)."},
  {q:"Which inhibitor is paired with ceftazidime?", lvl:1, opts:["Tazobactam, which is instead the partner with piperacillin", "Relebactam, which is instead the partner given with imipenem", "Avibactam", "Sulbactam, which is instead the partner given with ampicillin"], a:2, r:"**Avibactam** pairs with **ceftazidime** (Sec. XI)."},
  {q:"Which organisms does ceftolozane-tazobactam target especially?", lvl:1, opts:["Methicillin-resistant Staphylococcus aureus in deep abscesses", "Vancomycin-resistant enterococci in bloodstream infections", "Listeria monocytogenes in a case of neonatal meningitis", "Drug-resistant Pseudomonas aeruginosa isolates"], a:3, r:"**Ceftolozane-tazobactam** has strong **antipseudomonal** activity (Sec. X)."},
  {q:"Which second generation cephalosporins are given orally?", lvl:1, opts:["Cefoxitin, cefuroxime and cefotetan given intravenously", "Cefaclor, cefuroxime axetil and cefprozil", "Cefixime, cefdinir, ceftibuten and cefpodoxime orally", "Cefadroxil, cephalexin, cephalothin and cephapirin orally"], a:1, r:"The oral second generation agents (Sec. VIII)."},
  {q:"Which organisms do second generation cephalosporins add over the first?", lvl:1, opts:["Pseudomonas aeruginosa and the multidrug-resistant Acinetobacter", "Enterococcus faecalis and the intracellular Listeria monocytogenes", "Haemophilus influenzae, Moraxella catarrhalis and Neisseria", "Methicillin-resistant Staphylococcus aureus in soft tissue infection"], a:2, r:"Plus **anaerobes** for the cephamycins (Sec. VIII)."},
  {q:"What is the main clinical use of the second generation cephalosporins?", lvl:1, opts:["Respiratory tract infections", "Bacterial meningitis caused by Neisseria meningitidis strains", "Hospital acquired pneumonia caused by Pseudomonas aeruginosa", "Methicillin-resistant Staphylococcus aureus skin infections"], a:0, r:"**Respiratory tract infections**, with the cephamycins for anaerobes (Sec. VIII)."},
  {q:"Which organisms resistant to third generation cephalosporins does cefepime cover?", lvl:1, opts:["Enterobacter and Citrobacter species", "Enterococcus faecalis and Enterococcus faecium bloodstream isolates", "Methicillin-resistant Staphylococcus aureus in a deep abscess", "Bacteroides fragilis in a complicated intra-abdominal infection"], a:0, r:"**Cefepime** has **enhanced activity against Enterobacter and Citrobacter** (Sec. VIII)."},
  {q:"What does the E in ESCHAPPM stand for?", lvl:1, opts:["Enterococcus, which no cephalosporin of any generation covers", "Enterobacter", "Escherichia, one of the three organisms in the PEcK group", "Eikenella, a member of the HACEK group of endocarditis causes"], a:1, r:"E is Enterobacter (Sec. VIII)."},
  {q:"What does the M in ESCHAPPM stand for?", lvl:1, opts:["Moraxella, which the second generation cephalosporins cover", "Mycobacterium, which is treated by second-line cycloserine", "Morganella", "Micrococcus, a coagulase-negative Gram-positive skin organism"], a:2, r:"M is Morganella (Sec. VIII)."},
  {q:"Which two organisms in ESCHAPPM begin with P?", lvl:1, opts:["Pseudomonas aeruginosa and Proteus mirabilis together", "Indole-positive Proteus and Providencia", "Providencia and Pseudomonas aeruginosa taken together", "Proteus mirabilis and Peptostreptococcus anaerobius"], a:1, r:"Indole-positive Proteus and Providencia (Sec. VIII)."},
  {q:"Which penicillins are combined with tazobactam or clavulanate to add Bacteroides fragilis?", lvl:1, opts:["Penicillin G and penicillin V, the two natural penicillins", "Oxacillin and nafcillin, the antistaphylococcal penicillins", "Cefoxitin and cefotetan, which are cephamycins not penicillins", "Piperacillin and ticarcillin"], a:3, r:"**Piperacillin-tazobactam** and **ticarcillin-clavulanate** (Sec. V)."},
  {q:"Which penicillin is better absorbed orally, ampicillin or amoxicillin?", lvl:1, opts:["Ampicillin, which also has better tissue penetration than the other", "Both are absorbed identically, so the choice makes no difference", "Neither is absorbed orally, so both must be given parenterally", "Amoxicillin"], a:3, r:"**Amoxicillin is better absorbed orally than ampicillin** (Sec. V)."},
  {q:"Which beta-lactam class has the broadest spectrum?", lvl:1, opts:["Monobactams, which reach Gram-negatives including Pseudomonas", "First generation cephalosporins used for surgical prophylaxis", "Antistaphylococcal penicillins active against the staphylococci", "Carbapenems"], a:3, r:"**Carbapenems** cover Gram-positives, Gram-negatives and anaerobes (Sec. XII)."},
  {q:"Which carbapenem is preferred in central nervous system infection?", lvl:1, opts:["Imipenem, which is the most epileptogenic of the carbapenems", "Ertapenem, which misses Pseudomonas and Acinetobacter species", "Doripenem, which has no activity in the central nervous system", "Meropenem"], a:3, r:"Meropenem is less likely to cause seizures than imipenem (Sec. XII)."},
  {q:"What does cilastatin give imipenem besides protection?", lvl:1, opts:["Coverage of methicillin-resistant Staphylococcus aureus", "Reliable penetration into the cerebrospinal fluid compartment", "Protection against bacterial metallo-beta-lactamase hydrolysis", "A high urinary concentration"], a:3, r:"Blocking the enzyme gives a **high urinary concentration** (Sec. XII)."},
  {q:"Which organism does vancomycin treat when given orally?", lvl:1, opts:["Pseudomonas aeruginosa in ventilator associated pneumonia", "Escherichia coli in an uncomplicated urinary tract infection", "Haemophilus influenzae in a community acquired pneumonia", "Clostridioides difficile"], a:3, r:"Oral vancomycin for Clostridioides difficile (Sec. XIII)."},
  {q:"Which vancomycin adverse effect is an infusion-site problem?", lvl:1, opts:["Ototoxicity, which may be irreversible after prolonged therapy", "Nephrotoxicity, which worsens with concurrent aminoglycosides", "Phlebitis", "Red Man Syndrome, a histamine-mediated anaphylactoid reaction"], a:2, r:"**Phlebitis**, because the drug is irritating to veins (Sec. XIII)."},
  {q:"Which organisms does daptomycin cover?", lvl:1, opts:["Gram-negatives including Pseudomonas aeruginosa and Acinetobacter", "Anaerobes including Bacteroides fragilis and Clostridium species", "Gram-positives including MRSA and vancomycin-resistant enterococci", "Atypicals including Mycoplasma and the Chlamydia species"], a:2, r:"**Gram-positive organisms only**, including MRSA and VRE (Sec. XIV)."},
  {q:"Which drug is a second-line agent for pulmonary tuberculosis in this module?", lvl:1, opts:["Fosfomycin, used as a single oral dose for cystitis instead", "Bacitracin, which is restricted to topical use on skin and eye", "Cycloserine", "Daptomycin, which cannot be used in pneumonia of any cause"], a:2, r:"Cycloserine is a second-line drug for pulmonary tuberculosis (Sec. XIV)."},
  {q:"Which vitamin is given with cycloserine?", lvl:1, opts:["Vitamin K1, which is instead given for the MTT side chain effect", "Thiamine, which is given for Wernicke encephalopathy instead", "Cyanocobalamin, which is given for a megaloblastic anemia", "Pyridoxine"], a:3, r:"**Pyridoxine** is given with cycloserine for its neurologic toxicity (Sec. XIV)."},
  {q:"Which cephalosporin generation is easily hydrolyzed by beta-lactamases?", lvl:1, opts:["Fourth generation, which has the highest stability score given", "Fifth generation, which also adds coverage of resistant cocci", "Third generation, which is stable enough for enteric fever", "First generation"], a:3, r:"The **first generation** is **easily hydrolyzed** (Sec. VII)."},
  {q:"Which penicillin group treats Listeria monocytogenes?", lvl:1, opts:["The antistaphylococcal penicillins such as oxacillin and nafcillin", "The aminopenicillins, meaning ampicillin and amoxicillin", "The antipseudomonal penicillins such as piperacillin and ticarcillin", "The natural penicillins, meaning penicillin G and penicillin V"], a:1, r:"**Ampicillin**, usually with gentamicin (Sec. VI)."},
  {q:"Which drug class do cefoxitin and cefotetan belong to within the cephalosporins?", lvl:1, opts:["Cephamycins", "Carbapenems, which share the broadest beta-lactam spectrum", "Monobactams, which have only a single beta-lactam ring", "Fifth generation agents with activity against resistant cocci"], a:0, r:"The **cephamycins**, which cover **anaerobes** (Sec. VIII)."},
  {q:"Which single feature explains why allergy to one penicillin means allergy to all?", lvl:1, opts:["The reaction is to the shared nucleus and its degradation products", "Each penicillin carries exactly the same R1 side chain as the others", "All penicillins are cleared by the same renal tubular transporter", "All penicillins are destroyed by the same staphylococcal enzyme"], a:0, r:"Allergy is to the shared nucleus and its degradation products (Sec. VI)."},
  {q:"Which drug of choice does the trans give for Pseudomonas aeruginosa?", lvl:1, opts:["Cefazolin, the first generation surgical prophylaxis agent", "Piperacillin-tazobactam", "Benzathine penicillin G given as a single intramuscular dose", "Oxacillin, one of the antistaphylococcal penicillin group"], a:1, r:"**Piperacillin-tazobactam** (Sec. VI)."},
  {q:"Which drug of choice does the trans give for methicillin-sensitive Staphylococcus aureus?", lvl:1, opts:["Oxacillin, nafcillin, cloxacillin or dicloxacillin", "Vancomycin, which is instead reserved for resistant strains", "Ceftaroline, the only beta-lactam that reaches resistant strains", "Ampicillin with gentamicin, which is the Listeria regimen"], a:0, r:"The **antistaphylococcal penicillins** treat **MSSA** (Sec. VI)."},
  {q:"Which drug of choice does the trans give for Enterococcus faecalis?", lvl:1, opts:["Any third generation cephalosporin given intravenously", "Cefazolin given as a single preoperative intravenous dose", "Ampicillin, usually with gentamicin", "Aztreonam, the monobactam used in penicillin allergy"], a:2, r:"Ampicillin with gentamicin; cephalosporins do not cover enterococci (Sec. VI)."},
  {q:"Which beta-lactam ring feature does aztreonam lack compared with penicillins?", lvl:1, opts:["The carboxylic acid side chain found on the penicillin nucleus", "A second fused ring", "Any activity at all against Gram-negative rods such as Pseudomonas", "Stability against the common bacterial beta-lactamase enzymes"], a:1, r:"Aztreonam is **monocyclic**: the ring stands alone (Sec. XI)."},
  {q:"Which penicillin group covers Haemophilus influenzae in community infection?", lvl:1, opts:["Amoxicillin or amoxicillin-clavulanate", "Oxacillin or nafcillin, the antistaphylococcal penicillin group", "Penicillin G given intravenously or intramuscularly as a depot", "Piperacillin-tazobactam, reserved for hospital acquired infection"], a:0, r:"**Amoxicillin or amoxicillin-clavulanate** (Sec. VI)."},
  {q:"What does probenecid do when given with a cephalosporin?", lvl:1, opts:["It blocks the renal dehydropeptidase that would destroy the drug", "It inhibits the bacterial beta-lactamase protecting the antibiotic", "It carries the antibiotic into the bacterium bound to free iron", "It slows renal excretion by competing for tubular secretion"], a:3, r:"Probenecid competes for tubular secretion, slowing excretion (Sec. X)."},
  {q:"Which stage of cell wall synthesis do the beta-lactams block?", lvl:1, opts:["Precursor synthesis in the bacterial cytoplasmic compartment", "Transport of subunits across the cytoplasmic membrane barrier", "Depolarization of the membrane potential across the bilayer", "Cross-linking in the periplasmic space"], a:3, r:"Beta-lactams and vancomycin act on cross-linking (Sec. XIV)."},
  {q:"Which organisms does the first generation cover among the Gram-positives?", lvl:1, opts:["Enterococci and Listeria monocytogenes in deep tissue infection", "Streptococci and methicillin-sensitive staphylococci", "Methicillin-resistant Staphylococcus aureus in skin infection", "Anaerobic Gram-positive rods such as the Clostridium species"], a:1, r:"**Gram-positive cocci**: streptococci and MSSA (Sec. VIII)."},
  {q:"Which drug combination is used empirically for mixed aerobic and anaerobic intra-abdominal infection?", lvl:1, opts:["Aztreonam alone, because it covers Gram-negatives and anaerobes", "A beta-lactamase inhibitor combination or a carbapenem", "Cefazolin alone, as used for routine surgical prophylaxis", "Daptomycin alone, because it reaches MRSA and enterococci"], a:1, r:"From the clinical matrix of Table No. 9 (Sec. XII)."},
  {q:"Which drug is given for once-daily outpatient parenteral therapy among the carbapenems?", lvl:1, opts:["Imipenem-cilastatin, given three or four times daily instead", "Meropenem, given every eight hours by intravenous infusion", "Doripenem, which has the same dosing interval as meropenem", "Ertapenem"], a:3, r:"**Ertapenem, the exception**, allows once-daily dosing (Sec. XII)."},
  {q:"What is the colour code the trans uses for must-know dosing?", lvl:1, opts:["Red", "Blue, which the trans instead uses for general must-know items", "Green, which the trans instead uses for Philippine availability", "Yellow, which the trans does not use anywhere in this module"], a:0, r:"The trans codes red for must-know dosing (Sec. I)."},
  {q:"What does the trans's green colour code mark?", lvl:1, opts:["Doses that must be memorized for the examination itself", "Items repeated from the previous batch's transcription notes", "Content taken directly from the Katzung textbook chapter", "Drugs available in the Philippines"], a:3, r:"Green marks drugs available in the Philippines (Sec. I)."},
  {q:"According to Doc's study tips, what should be done first?", lvl:1, opts:["Classify the antibiotics", "Memorize every dose given anywhere in the lecture material", "Learn the structural chemistry of each beta-lactam nucleus", "Read the Katzung chapter before looking at the trans at all"], a:0, r:"**Classify antibiotics** first (Sec. I)."},
  {q:"Which doses does Doc say must be memorized?", lvl:1, opts:["Every dose mentioned anywhere in the lecture presentation", "None of them, because doses are always looked up in practice", "Only those marked in red in the trans", "Only the intravenous doses, because those cannot be adjusted"], a:2, r:"No need to memorize the dose except where marked in red (Sec. I)."}
  ]},
  {key:"exam2", label:"Application and Analysis", items:[
  {q:"A patient on piperacillin-tazobactam for a hospital acquired pneumonia grows an organism susceptible only to carbapenems. Which resistance enzyme is most likely present?", lvl:3, opts:["A metallo-beta-lactamase that would also destroy the carbapenem", "An altered penicillin-binding protein of the PBP2a kind", "An extended-spectrum beta-lactamase", "A D-lactate substitution at the terminal position of the wall"], a:2, r:"Carbapenems are the drug of choice for ESBL producers (Sec. XII)."},
  {q:"A surgeon asks why cefazolin and not ceftriaxone is used before a clean orthopedic case. What is the best answer?", lvl:3, opts:["Ceftriaxone cannot reach therapeutic levels in bone or joint tissue", "First generation agents cover the skin flora that contaminate the wound", "Ceftriaxone is hydrolyzed by staphylococcal beta-lactamase enzymes", "Cefazolin is the only cephalosporin cleared through biliary excretion"], a:1, r:"Cefazolin is the standard surgical prophylaxis agent (Sec. VIII)."},
  {q:"A patient on nafcillin for 3 weeks develops a white cell count of `1.2`. What has happened?", lvl:3, opts:["Oxacillin-induced hepatitis presenting with systemic symptoms", "Methicillin-induced interstitial nephritis with marrow suppression", "Nafcillin-induced neutropenia", "A delayed hypersensitivity reaction to the beta-lactam nucleus"], a:2, r:"Neutropenia is linked specifically to nafcillin (Sec. VI)."},
  {q:"Why does a patient in renal failure on high-dose penicillin G need dose reduction?", lvl:3, opts:["Biliary clearance takes over and causes accumulation in the liver", "The drug becomes more protein-bound and so more free drug circulates", "Renal failure increases penicillin absorption from the gut lumen", "The half-life rises from `30 minutes` to as long as `10 hours`, risking seizures"], a:3, r:"Half-life may be as long as `10 hours` in renal failure, and **seizures** follow high doses (Sec. IV, VI)."},
  {q:"A patient allergic to penicillin needs treatment for a susceptible Pseudomonas infection. Why is ceftazidime a riskier choice than aztreonam?", lvl:3, opts:["Ceftazidime shares an R1 side chain pattern that can cross-react", "Ceftazidime has no activity against Pseudomonas aeruginosa at all", "Aztreonam is the only drug with any Gram-negative activity available", "Ceftazidime is cleared in bile and so accumulates in liver disease"], a:0, r:"Cross-allergenicity is driven by shared R1 side chains, and aztreonam has none (Sec. IX, XI)."},
  {q:"An isolate of Enterobacter initially susceptible to ceftriaxone becomes resistant on day four of treatment. What is the mechanism?", lvl:3, opts:["Acquisition of a plasmid carrying a metallo-beta-lactamase gene", "Mutation of the penicillin-binding protein to the PBP2a variant", "De-repression of an inducible AmpC beta-lactamase", "Development of an efflux pump that exports every beta-lactam"], a:2, r:"ESCHAPPM organisms carry an inducible AmpC that can be de-repressed (Sec. VIII)."},
  {q:"Why does adding tazobactam not help against an AmpC-producing organism?", lvl:3, opts:["Tazobactam has intrinsic antibacterial activity that selects resistance", "Tazobactam inhibits class A but not class C beta-lactamases", "AmpC is a metallo-enzyme not inhibited by any available compound", "Tazobactam is destroyed by the renal dehydropeptidase before acting"], a:1, r:"Class C is the blind spot of clavulanate, sulbactam and tazobactam (Sec. XI)."},
  {q:"A patient on vancomycin for MRSA osteomyelitis has a trough of `11 mcg/mL`. What should be done?", lvl:3, opts:["Leave the dose, because `10 to 15 mcg/mL` is adequate for any infection", "Stop the drug, because this level indicates imminent nephrotoxicity", "Measure the peak level instead, because the trough is unreliable", "Increase the dose, because serious infection needs `15 to 20 mcg/mL`"], a:3, r:"Osteomyelitis is a **serious infection**, so the target is **`15 to 20 mcg/mL`** (Sec. XIII)."},
  {q:"Why is daptomycin a reasonable choice for MRSA bacteremia but not for MRSA pneumonia?", lvl:3, opts:["It cannot be given intravenously and so cannot reach the lungs", "It covers Gram-negatives in blood but not in the respiratory tract", "Its half-life is too short to maintain alveolar concentrations", "Surfactant inactivates it in the alveoli but not in the bloodstream"], a:3, r:"**Pulmonary surfactant antagonizes daptomycin** (Sec. XIV)."},
  {q:"A patient on cefotetan who drinks alcohol becomes flushed, nauseated and tachycardic. What is this?", lvl:3, opts:["Red Man Syndrome from the rate of the intravenous infusion", "An IgE-mediated anaphylactic reaction to the beta-lactam nucleus", "Direct alcohol toxicity unrelated to the antibiotic being given", "A disulfiram-like reaction caused by the MTT side chain"], a:3, r:"The MTT group causes severe disulfiram-like reactions (Sec. IX)."},
  {q:"A dentist asks whether a patient with a childhood penicillin rash can receive a cephalosporin. What is the evidence-based answer?", lvl:3, opts:["Usually yes, because cross-allergenicity is about `1%` and side-chain driven", "Never, because allergy to one beta-lactam means allergy to all of them", "Only if the patient is first desensitized over several hours in hospital", "Only aztreonam is safe, because it is the sole non-cross-reacting agent"], a:0, r:"Cross-allergenicity is about `1%`, driven by **shared R1 side chains** (Sec. IX)."},
  {q:"Why does giving imipenem without cilastatin risk nephrotoxicity?", lvl:3, opts:["Imipenem is directly toxic to the glomerular basement membrane", "Imipenem accumulates because it cannot be filtered by the glomerulus", "Dehydropeptidase I generates a nephrotoxic metabolite from the drug", "Imipenem precipitates as crystals within the renal collecting ducts"], a:2, r:"**Renal dehydropeptidase I** both inactivates the drug and generates a nephrotoxic metabolite (Sec. XII)."},
  {q:"A patient with vancomycin-resistant Enterococcus faecium needs treatment. Why does vancomycin fail?", lvl:3, opts:["The organism produces an extended-spectrum beta-lactamase enzyme", "The organism has acquired the altered penicillin-binding protein PBP2a", "The terminal D-Ala has been replaced by D-lactate so the drug cannot bind", "The organism's outer membrane porins exclude the glycopeptide entirely"], a:2, r:"**D-Ala replaced by D-lactate** is the lock-and-key failure (Sec. XIII)."},
  {q:"Why can a patient on cefoperazone in renal failure continue the usual dose?", lvl:3, opts:["Cefoperazone is excreted mainly in bile, not by glomerular filtration", "Cefoperazone is not nephrotoxic at any serum concentration reached", "Probenecid is routinely co-administered to prevent accumulation", "Cefoperazone is dialysed off completely between each scheduled dose"], a:0, r:"Cefoperazone and ceftriaxone are excreted mainly in bile (Sec. X)."},
  {q:"Why does ertapenem suit an outpatient with a complicated urinary infection but not an ICU patient on a ventilator?", lvl:3, opts:["It allows once-daily dosing but misses Pseudomonas and Acinetobacter", "It cannot be given intravenously and so needs a hospital admission", "It has a short half-life needing frequent dosing in sicker patients", "It is the only carbapenem hydrolyzed by every known carbapenemase"], a:0, r:"**Ertapenem** misses the ventilator-associated organisms but allows once-daily dosing (Sec. XII)."},
  {q:"A patient develops flushing 10 minutes into a vancomycin infusion. What is the correct next step?", lvl:3, opts:["Stop vancomycin permanently and record a true drug allergy", "Give adrenaline intramuscularly and admit to intensive care", "Slow the infusion and pretreat with an antihistamine, then continue", "Switch immediately to daptomycin regardless of the infection site"], a:2, r:"Red Man Syndrome is anaphylactoid, not allergic, and is managed by **slowing the infusion** (Sec. XIII)."},
  {q:"Why does cefiderocol work against an organism whose resistance is by impaired penetration?", lvl:3, opts:["It is immune to every beta-lactamase the organism can produce", "It depolarizes the outer membrane and so creates its own pores", "It is carried in by the bacterial iron transport system as a siderophore", "It is actively pumped in by the same efflux transporter in reverse"], a:2, r:"**Cefiderocol** is the **siderophore cephalosporin**, Doc's Trojan horse (Sec. X)."},
  {q:"Why is cefazolin preferred to a third generation agent for a simple cellulitis?", lvl:3, opts:["Gram-positive activity falls as the generation number rises", "Third generation agents cannot be given by the intravenous route", "Cefazolin is the only cephalosporin that covers Staphylococcus", "Third generation agents are all hydrolyzed by staphylococcal enzymes"], a:0, r:"The **generational spectrum shift**: Gram-positive activity falls (Sec. VII)."},
  {q:"Why must a patient with suspected Listeria meningitis receive ampicillin rather than ceftriaxone alone?", lvl:3, opts:["Ceftriaxone does not cross the blood-brain barrier adequately", "Cephalosporins of every generation are inactive against Listeria", "Ceftriaxone is cleared in bile and so never reaches the meninges", "Listeria produces an extended-spectrum beta-lactamase enzyme"], a:1, r:"**Cephalosporins are inactive against enterococci and Listeria** (Sec. VII)."},
  {q:"Why is amoxicillin preferred to ampicillin for an outpatient otitis media?", lvl:3, opts:["It is the only aminopenicillin active against Haemophilus influenzae", "It resists staphylococcal beta-lactamase without any added inhibitor", "Its oral absorption is better and is not impaired by food", "It is cleared in bile so it needs no adjustment in renal impairment"], a:2, r:"Amoxicillin is better absorbed and its absorption is not impaired by food (Sec. IV, V)."},
  {q:"A patient on long-term daptomycin reports thigh aching. Which test is checked?", lvl:3, opts:["The vancomycin trough level drawn before the next scheduled dose", "The prothrombin time, because of the methylthiotetrazole side chain", "The serum aminotransferases, because of the risk of hepatitis", "Creatine phosphokinase"], a:3, r:"**Myopathy**, so **CPK is monitored weekly** (Sec. XIV)."},
  {q:"Why is bacitracin not given intravenously for a Gram-positive skin infection?", lvl:3, opts:["It is markedly nephrotoxic by the systemic route", "It has no activity against Gram-positive organisms systemically", "It is destroyed by plasma esterases within minutes of injection", "It cross-reacts with penicillin in a high proportion of patients"], a:0, r:"Bacitracin is markedly nephrotoxic systemically (Sec. XIV)."},
  {q:"A patient on cycloserine for multidrug-resistant tuberculosis becomes paranoid. What is the explanation?", lvl:3, opts:["Cycloserine causes hypoprothrombinemia with cerebral bleeding", "Cycloserine causes nephrotoxicity with a uremic encephalopathy", "Cycloserine causes neurologic toxicity including psychosis", "Cycloserine causes a disulfiram-like reaction with any alcohol"], a:2, r:"Cycloserine toxicity is neurologic: neuropathy, psychosis, depression, seizures (Sec. XIV)."},
  {q:"Why does a single `3 gram` dose of fosfomycin treat a urinary infection?", lvl:3, opts:["It has a half-life of more than ten days in all body compartments", "It is actively secreted by the renal tubule and recycled repeatedly", "It binds irreversibly to the bacterial ribosome for several days", "It concentrates in urine and blocks the first cytoplasmic wall step"], a:3, r:"**Fosfomycin** inhibits **enolpyruvate transferase** and is given as a single `3 gram` dose (Sec. XIV)."},
  {q:"Why does rheumatic fever prophylaxis use benzathine rather than procaine penicillin?", lvl:3, opts:["Procaine penicillin has no activity against Streptococcus pyogenes", "Benzathine penicillin can be given orally while procaine cannot", "Benzathine maintains levels for `10 days`, procaine only `12 to 24 hours`", "Procaine penicillin is not available anywhere in the Philippines"], a:2, r:"Benzathine holds levels **above `0.2 mcg/mL` for `10 days`** (Sec. IV)."},
  {q:"A patient with late latent syphilis is given one dose of benzathine penicillin. What is wrong?", lvl:3, opts:["Late latent syphilis needs procaine penicillin rather than benzathine", "Late latent syphilis needs `1.2 million units` rather than `2.4 million`", "Late latent syphilis needs no antibiotic treatment at all once latent", "Late latent syphilis needs `2.4 million units` weekly for 3 weeks"], a:3, r:"Once a week for 3 weeks for late latent syphilis (Sec. IV)."},
  {q:"Why does ceftaroline reach MRSA when cefepime does not?", lvl:3, opts:["It resists the staphylococcal beta-lactamase that destroys cefepime", "It binds PBP2a, the altered penicillin-binding protein of MRSA", "It is carried into the staphylococcus bound to a siderophore", "It depolarizes the staphylococcal membrane rather than the wall"], a:1, r:"Ceftaroline binds PBP2a (Sec. VIII)."},
  {q:"Why is an MTT-containing cephalosporin a problem in a patient already on warfarin?", lvl:3, opts:["Both are cleared by the same renal tubular secretion transporter", "Both cause a disulfiram-like reaction when alcohol is consumed", "Both lower vitamin K-dependent clotting factors, compounding bleeding", "Both are inactivated by the renal dehydropeptidase enzyme"], a:2, r:"The MTT group causes hypoprothrombinemia, treated with vitamin K1 `10 mg` twice weekly (Sec. IX)."},
  {q:"Why is vancomycin plus gentamicin a riskier combination than vancomycin alone?", lvl:3, opts:["Gentamicin inactivates vancomycin chemically in the same infusion", "Gentamicin raises the vancomycin trough above the toxic threshold", "Gentamicin converts vancomycin into a nephrotoxic metabolite", "Both are ototoxic and nephrotoxic, so the risks are additive"], a:3, r:"Vancomycin ototoxicity and nephrotoxicity are worse with **concurrent aminoglycosides** (Sec. XIII)."},
  {q:"Why is piperacillin-tazobactam a common empiric choice in febrile neutropenia?", lvl:3, opts:["It covers Pseudomonas, Gram-positives and anaerobes in one agent", "It is the only beta-lactam with reliable MRSA coverage available", "It is cleared in bile so it needs no adjustment in renal failure", "It has the longest half-life of any available antipseudomonal agent"], a:0, r:"The combination is used for healthcare-associated infection and febrile neutropenia (Sec. V)."},
  {q:"A urine culture grows Proteus mirabilis susceptible to cephalexin. Which generation covers it?", lvl:3, opts:["Third generation only, because first generation is Gram-positive", "First generation, through the PEcK group of Gram-negatives", "Fourth generation only, because of the AmpC beta-lactamase", "Fifth generation only, because resistance is near universal"], a:1, r:"**PEcK**: Proteus mirabilis, Escherichia coli, Klebsiella pneumoniae (Sec. VIII)."},
  {q:"Why does a patient on oxacillin need no dose change when creatinine rises?", lvl:3, opts:["Oxacillin is eliminated by both kidney and bile", "Oxacillin is not filtered by the glomerulus at any concentration", "Oxacillin is given topically and so is not absorbed systemically", "Oxacillin has a half-life of only thirty minutes in all patients"], a:0, r:"Oxacillin, dicloxacillin and cloxacillin need no adjustment in renal failure (Sec. IV)."},
  {q:"Why is meropenem preferred over imipenem in a patient with a brain abscess?", lvl:3, opts:["Imipenem has no activity against anaerobic brain abscess organisms", "Imipenem cannot cross the blood-brain barrier at any dose given", "Meropenem is less likely to cause seizures than imipenem", "Meropenem is the only carbapenem stable to metallo-enzymes"], a:2, r:"**Meropenem is less likely to cause seizures** (Sec. XII)."},
  {q:"Why would a laboratory report of ESBL production change a patient from ceftriaxone to meropenem?", lvl:3, opts:["ESBLs hydrolyze carbapenems, so a cephalosporin would be preferred", "ESBLs hydrolyze third generation cephalosporins, so carbapenems are used", "ESBL production makes the organism susceptible to penicillin G again", "ESBL production only affects Gram-positive organisms, not the enterics"], a:1, r:"Carbapenems are the drug of choice for ESBL producers (Sec. XII)."},
  {q:"Why does telavancin require a pregnancy test before use?", lvl:3, opts:["It causes irreversible fetal ototoxicity in the third trimester", "It is teratogenic", "It depletes maternal vitamin K and causes neonatal bleeding", "It is excreted in breast milk at a toxic concentration for infants"], a:1, r:"Telavancin is teratogenic (Sec. XIII)."},
  {q:"Why can dalbavancin treat a cellulitis with one or two doses?", lvl:3, opts:["It is given orally and so can be continued at home for weeks", "Its half-life is over `10 days`", "It binds irreversibly to the penicillin-binding proteins of the skin flora", "It is concentrated in skin by an active dermal transport mechanism"], a:1, r:"Dalbavancin half-life is over `10 days` (Sec. XIII)."},
  {q:"Why is a patient told to take dicloxacillin on an empty stomach but amoxicillin with food?", lvl:3, opts:["Food increases dicloxacillin absorption to a toxic concentration", "Amoxicillin is destroyed by gastric acid unless food buffers it", "Food impairs absorption of most oral penicillins but not amoxicillin", "Dicloxacillin is cleared in bile and so is affected by a fatty meal"], a:2, r:"**Amoxicillin is the exception** to the food rule (Sec. IV)."},
  {q:"A urine isolate of ESBL-producing Escherichia coli is susceptible to fosfomycin. Why is this useful?", lvl:3, opts:["It offers a single-dose oral option outside the carbapenem class", "It is the only agent that reaches the renal medulla adequately", "It is the only cell wall agent that is not a beta-lactam at all", "It is the only drug that inhibits the bacterial transglycosylase"], a:0, r:"Fosfomycin keeps activity against multidrug-resistant urinary isolates including ESBL producers (Sec. XIV)."},
  {q:"Why is vancomycin given orally rather than intravenously for Clostridioides difficile?", lvl:3, opts:["Oral vancomycin is better absorbed and gives higher serum levels", "Intravenous vancomycin is inactivated by colonic bacterial enzymes", "The drug must reach the colonic lumen, where the organism lives", "Oral vancomycin avoids Red Man Syndrome, which is dose related"], a:2, r:"Oral vancomycin treats **Clostridioides difficile** in the gut (Sec. XIII)."},
  {q:"Why does the fifth generation break the pattern of the spectrum slider?", lvl:3, opts:["It loses all Gram-negative activity compared with the fourth", "It is the only generation that covers enterococci and Listeria", "It is the only generation hydrolyzed by the AmpC enzymes", "It turns back toward the Gram-positives by adding MRSA coverage"], a:3, r:"The fifth generation adds **MRSA** while keeping broad Gram-negative cover (Sec. VII)."},
  {q:"Why is a beta-lactamase inhibitor useless on its own?", lvl:3, opts:["It is destroyed by the renal dehydropeptidase before reaching tissue", "It has little antibacterial activity of its own", "It cannot penetrate the Gram-negative outer membrane unaided", "It binds the penicillin-binding proteins instead of the enzyme"], a:1, r:"The inhibitor binds the enzyme so the companion drug reaches its target (Sec. XI)."},
  {q:"Why would ampicillin-sulbactam fail against an AmpC-producing Enterobacter?", lvl:3, opts:["Sulbactam is inactivated by the ampicillin in the same preparation", "Ampicillin has no activity against any Enterobacteriaceae species", "Enterobacter is a Gram-positive organism outside the drug's spectrum", "Sulbactam does not reliably inhibit class C beta-lactamases"], a:3, r:"Class C is the blind spot of the classical inhibitors (Sec. XI)."},
  {q:"A patient with an intra-abdominal abscess needs anaerobic cover from a cephalosporin. Which is chosen?", lvl:3, opts:["Cefazolin, the first generation intravenous agent for prophylaxis", "Cefoxitin or cefotetan, the cephamycins", "Ceftriaxone, the third generation agent used in meningitis", "Cefepime, the fourth generation antipseudomonal cephalosporin"], a:1, r:"The **cephamycins** cover **Bacteroides fragilis** (Sec. VIII)."},
  {q:"Why does the trans say an altered PBP, not beta-lactamase, defines MRSA?", lvl:3, opts:["Beta-lactamase production has disappeared from modern staphylococci", "A beta-lactamase-stable drug still fails if the target itself is altered", "Altered PBPs also confer resistance to vancomycin and daptomycin", "Beta-lactamase is only found in Gram-negative organisms clinically"], a:1, r:"MRSA resists the antistaphylococcal penicillins **through an altered PBP** (Sec. V)."},
  {q:"Why is a high urinary concentration of imipenem clinically useful?", lvl:3, opts:["It allows the dose to be halved in every patient treated", "It makes the combination effective in urinary tract infection", "It prevents the formation of the nephrotoxic metabolite entirely", "It permits once-weekly dosing in outpatient parenteral therapy"], a:1, r:"Blocking dehydropeptidase gives a **high urinary concentration** (Sec. XII)."},
  {q:"Why does an aztreonam-treated patient still need separate Gram-positive cover in a mixed infection?", lvl:3, opts:["Aztreonam is inactivated by Gram-positive beta-lactamase enzymes", "Aztreonam only works in the urinary tract and not elsewhere", "Aztreonam has no Gram-positive or anaerobic activity at all", "Aztreonam is bacteriostatic and needs a second bactericidal drug"], a:2, r:"**Gram-negative rods only** (Sec. XI)."},
  {q:"Why does the trans group fosfomycin, bacitracin and cycloserine together with the beta-lactams?", lvl:3, opts:["All contain a beta-lactam ring in their chemical structure", "All are hydrolyzed by the bacterial beta-lactamase enzymes", "All act on the cell wall or membrane, at different stages", "All are restricted to topical use because of nephrotoxicity"], a:2, r:"Each acts on the cell wall or cell membrane at a point other than transpeptidation (Sec. XIV)."},
  {q:"Why would a clinician choose ceftazidime-avibactam over meropenem for a carbapenem-resistant isolate?", lvl:3, opts:["Meropenem has no Gram-negative activity against any Enterobacteriaceae", "Ceftazidime alone is stable to every carbapenemase without the inhibitor", "Avibactam inhibits some carbapenemases, restoring beta-lactam activity", "Avibactam has strong antibacterial activity of its own against the isolate"], a:2, r:"Avibactam inhibits AmpC and some carbapenemases (Sec. X)."},
  {q:"Why does the trans call the inhibitor a shield rather than a second antibiotic?", lvl:3, opts:["It physically coats the bacterial cell and blocks drug entry", "It kills the organism while the beta-lactam prevents regrowth", "It absorbs the enzyme attack meant for the companion beta-lactam", "It prevents the renal dehydropeptidase from destroying the drug"], a:2, r:"The **shield metaphor**: the inhibitor takes the hit (Sec. XI)."},
  {q:"Why is penicillin G still the drug of choice for Streptococcus pyogenes?", lvl:3, opts:["Streptococcus pyogenes produces no cell wall for other drugs to target", "Group A streptococcus has not developed penicillin resistance", "Only penicillin G can be given as a single intramuscular depot dose", "Broader agents are hydrolyzed by streptococcal beta-lactamase enzymes"], a:1, r:"Penicillin G remains the drug of choice for the susceptible organisms listed (Sec. V, XVI)."},
  {q:"Why does the trans warn that a general history of penicillin reaction is unreliable?", lvl:3, opts:["Most true reactions occur without any prior exposure to the drug", "`5 to 8%` claim allergy but true anaphylaxis occurs in only `0.05%`", "A reported rash always means a true IgE-mediated anaphylaxis risk", "Skin testing is never available, so the history is all that exists"], a:1, r:"`5 to 8%` claim a history, but anaphylaxis is `0.05%` (Sec. VI)."}
  ]},
  {key:"cases", label:"Clinical Integration", items:[
  {q:"A 19-year-old with pharyngitis, fever and tender cervical nodes has a positive rapid strep test and no allergies. What is given?", lvl:4, opts:["Benzathine penicillin G `1.2 million units` intramuscularly once", "Benzathine penicillin G `2.4 million units` weekly for three weeks", "Vancomycin intravenously with trough monitoring every third day", "Piperacillin-tazobactam intravenously for at least seven full days"], a:0, r:"One depot dose holds levels **above `0.2 mcg/mL` for `10 days`**, preventing rheumatic fever (Sec. IV, XVI)."},
  {q:"A 34-year-old with a painless genital ulcer has a reactive treponemal test. What is the regimen?", lvl:4, opts:["Procaine penicillin `600,000 units` intramuscularly once every day", "Benzathine penicillin G `1.2 million units` every three to four weeks", "Oral amoxicillin with clavulanic acid for fourteen consecutive days", "Benzathine penicillin G `2.4 million units` intramuscularly, single dose"], a:3, r:"`2.4 million units` single dose for primary, secondary and early latent syphilis (Sec. IV, XVI)."},
  {q:"A patient with documented penicillin anaphylaxis has Pseudomonas bacteremia. Which beta-lactam is safe?", lvl:4, opts:["Ceftazidime, which also covers Pseudomonas aeruginosa well", "Meropenem, which has the broadest beta-lactam spectrum available", "Aztreonam", "Piperacillin-tazobactam, the standard antipseudomonal combination"], a:2, r:"**No cross-allergenicity with penicillins**, and it covers Gram-negative rods (Sec. XI, XVI)."},
  {q:"A ventilated patient grows Enterobacter cloacae reported susceptible to ceftriaxone. What is used?", lvl:4, opts:["Ceftriaxone, because the laboratory has reported it as susceptible", "Cefazolin, because the organism is covered by the PEcK group", "Cefepime, which is stable to the inducible AmpC beta-lactamase", "Ampicillin-sulbactam, because sulbactam inhibits the AmpC enzyme"], a:2, r:"**ESCHAPPM organisms** can de-repress AmpC on third generation exposure (Sec. VIII, XVI)."},
  {q:"A patient on cefotetan develops bruising and a prolonged prothrombin time. What is given?", lvl:4, opts:["Fresh frozen plasma before every single antibiotic dose given", "Oral vitamin K1 `10 mg` twice weekly", "Protamine sulphate by slow intravenous infusion immediately", "Weekly creatine phosphokinase monitoring with dose reduction"], a:1, r:"The **MTT group** causes **hypoprothrombinemia**, treated with vitamin K1 `10 mg` twice weekly (Sec. IX, XVI)."},
  {q:"Fifteen minutes into a vancomycin infusion a patient flushes over face, neck and chest. What is this?", lvl:4, opts:["True IgE-mediated anaphylaxis requiring lifelong drug avoidance", "A disulfiram-like reaction caused by the MTT cephalosporin group", "An interstitial nephritis presenting with a cutaneous drug eruption", "Red Man Syndrome, an anaphylactoid histamine-mediated reaction"], a:3, r:"**Not a true allergy**: slow the infusion and pretreat with an antihistamine (Sec. XIII, XVI)."},
  {q:"A patient has both MRSA bacteremia and MRSA pneumonia and cannot take vancomycin. Why not daptomycin?", lvl:4, opts:["Pulmonary surfactant antagonizes and inactivates daptomycin", "Daptomycin has no activity against Staphylococcus aureus at all", "Daptomycin cannot be given intravenously in a septic patient", "Daptomycin is contraindicated whenever there is a bacteremia"], a:0, r:"**Daptomycin must never be used for pneumonia** (Sec. XIV, XVI)."},
  {q:"A young woman with uncomplicated cystitis from an ESBL-producing Escherichia coli wants a single oral dose. What is given?", lvl:4, opts:["Fosfomycin `3 grams` orally as one single dose", "Meropenem intravenously once daily for five consecutive days", "Nitrofurantoin twice daily for seven days with food each time", "Amoxicillin-clavulanate three times daily for ten full days"], a:0, r:"**A single `3 gram` oral dose**, active against many ESBL urinary isolates (Sec. XIV, XVI)."},
  {q:"A patient on nafcillin for MSSA endocarditis has a creatinine rising to `3.2`. What happens to the dose?", lvl:4, opts:["The dose is halved, because penicillins are all renally cleared", "The drug is stopped, because nafcillin causes interstitial nephritis", "No change is needed, because nafcillin is cleared by biliary excretion", "Probenecid is added to slow excretion and maintain serum levels"], a:2, r:"**Nafcillin is primarily cleared by biliary excretion** (Sec. IV)."},
  {q:"A septic patient with a soft tissue infection and a true penicillin allergy needs MRSA cover. Which beta-lactam could be considered?", lvl:4, opts:["Cefazolin, which covers methicillin-sensitive strains only", "Ceftaroline, though cross-reactivity must be weighed first", "Aztreonam, which covers only Gram-negative rods and nothing else", "Ertapenem, which does not cover any staphylococcal species"], a:1, r:"Ceftaroline is the only beta-lactam with MRSA coverage, binding PBP2a (Sec. VIII)."},
  {q:"A patient receiving imipenem in renal failure develops a generalized seizure. What is the explanation?", lvl:4, opts:["A disulfiram-like reaction caused by the methylthiotetrazole group", "Excessive imipenem dose accumulating because of impaired clearance", "Red Man Syndrome progressing to a central nervous system event", "Hypoprothrombinemia with an intracranial hemorrhage developing"], a:1, r:"Seizures occur most often with imipenem at excessive doses in renal failure (Sec. XII)."},
  {q:"An outpatient needs parenteral therapy for a complicated intra-abdominal infection but visits only once a day. Which carbapenem fits?", lvl:4, opts:["Imipenem-cilastatin, which is given three or four times daily", "Ertapenem, because its long half-life allows once-daily dosing", "Meropenem, which is given every eight hours by infusion", "Doripenem, which requires an extended four-hour infusion"], a:1, r:"**Ertapenem, the exception**, suits outpatient parenteral therapy (Sec. XII)."},
  {q:"A clean orthopedic implant case needs prophylaxis. Which agent and why?", lvl:4, opts:["Ceftriaxone, because it penetrates the blood-brain barrier", "Meropenem, because it has the broadest available spectrum", "Cefazolin, because the first generation covers skin flora", "Vancomycin, because every implant case involves MRSA risk"], a:2, r:"Cefazolin is the standard surgical prophylaxis agent (Sec. VIII)."},
  {q:"A patient on vancomycin for cellulitis has a trough of `12 mcg/mL`. What is done?", lvl:4, opts:["Increase the dose to reach `15 to 20 mcg/mL` in every patient", "Stop the drug, because this level predicts certain nephrotoxicity", "Check a peak level, because the trough is not a reliable measure", "Continue, because `10 to 15 mcg/mL` is the target for cellulitis"], a:3, r:"`10 to 15 mcg/mL` for mild to moderate infections such as cellulitis (Sec. XIII)."},
  {q:"A neonate with meningitis is suspected of Listeria infection. Why is ceftriaxone alone insufficient?", lvl:4, opts:["Cephalosporins of every generation are inactive against Listeria", "Ceftriaxone does not reach the cerebrospinal fluid in neonates", "Listeria produces a metallo-beta-lactamase that destroys the drug", "Ceftriaxone is cleared in bile and so is ineffective systemically"], a:0, r:"Cephalosporins are inactive against enterococci and Listeria; ampicillin is added (Sec. VII)."},
  {q:"A patient on long-term daptomycin for a prosthetic joint infection reports muscle weakness. What is checked and what is done?", lvl:4, opts:["Creatine phosphokinase, and the drug is stopped if it rises with symptoms", "The vancomycin trough, and the dosing interval is then shortened", "The prothrombin time, and oral vitamin K1 is given twice weekly", "The serum aminotransferases, and the drug is continued regardless"], a:0, r:"**Myopathy**, so **CPK is monitored weekly** (Sec. XIV)."},
  {q:"A patient on ampicillin-sulbactam for an intra-abdominal infection fails to improve and grows Enterobacter. What explains the failure?", lvl:4, opts:["Ampicillin is inactivated by the sulbactam in the same vial", "Sulbactam does not reliably inhibit the class C AmpC enzyme", "Enterobacter is an anaerobe outside the drug's whole spectrum", "The organism has substituted D-lactate for its terminal D-alanine"], a:1, r:"Class C is the blind spot of clavulanate, sulbactam and tazobactam (Sec. XI)."},
  {q:"A patient with a carbapenem-resistant Klebsiella infection is offered ceftazidime-avibactam. What is the rationale?", lvl:4, opts:["Avibactam inhibits AmpC and some carbapenemases, restoring activity", "Ceftazidime alone is stable against every known carbapenemase", "Avibactam is itself a potent antibiotic against Klebsiella species", "The combination is carried into the cell by bound ferric iron"], a:0, r:"Avibactam inhibits a wider range of beta-lactamases, including AmpC (Sec. X)."},
  {q:"A patient with a multidrug-resistant Pseudomonas infection resistant by impaired penetration is given cefiderocol. Why does it work?", lvl:4, opts:["It inhibits every beta-lactamase the organism is able to make", "It depolarizes the outer membrane and so opens its own channel", "It is the only cephalosporin cleared entirely by biliary excretion", "The bacterial iron transport system carries the drug inside"], a:3, r:"Cefiderocol is the siderophore cephalosporin, Doc's Trojan horse (Sec. X)."},
  {q:"A patient on cefoperazone drinks beer at a family gathering and becomes violently ill. What has occurred?", lvl:4, opts:["Red Man Syndrome triggered by the alcohol in the beverage", "An IgE-mediated anaphylaxis to the cephalosporin nucleus itself", "A disulfiram-like reaction from the methylthiotetrazole group", "An interstitial nephritis presenting as nausea and vomiting"], a:2, r:"Cefoperazone carries the **MTT group**; alcohol must be avoided (Sec. IX)."},
  {q:"A dialysis patient on ceftriaxone for pneumonia is asked about dose adjustment. What is the answer?", lvl:4, opts:["No adjustment, because ceftriaxone is excreted mainly in the bile", "Halve the dose, because ninety percent is renally filtered", "Add probenecid, which will compensate for the lost clearance", "Switch to cefazolin, which is safer in renal impairment"], a:0, r:"Cefoperazone and ceftriaxone are excreted mainly in bile (Sec. X)."},
  {q:"An outpatient with otitis media is prescribed amoxicillin and asks about food. What is said?", lvl:4, opts:["It must be taken at least one to two hours before every meal", "It must be taken only at bedtime on a completely empty stomach", "It may be taken with food, unlike most other oral penicillins", "Food makes no difference to the absorption of any oral penicillin"], a:2, r:"**Amoxicillin is the exception** to the food rule (Sec. IV)."},
  {q:"A patient with Clostridioides difficile colitis is prescribed vancomycin. Which route?", lvl:4, opts:["Intravenous, because oral vancomycin is not absorbed at all", "Intramuscular, as is done with the long-acting glycopeptides", "Rectal only, because oral vancomycin is destroyed by gastric acid", "Oral, so the drug reaches the colonic lumen where the organism lives"], a:3, r:"Oral vancomycin treats **Clostridioides difficile** (Sec. XIII)."},
  {q:"A patient with multidrug-resistant tuberculosis on cycloserine develops numbness in the feet. What is added?", lvl:4, opts:["Vitamin K1, because of the risk of hypoprothrombinemia", "Pyridoxine, because cycloserine toxicity is neurologic", "Probenecid, to slow the renal excretion of the cycloserine", "An antihistamine, to prevent an infusion-related reaction"], a:1, r:"**Pyridoxine** is given with cycloserine (Sec. XIV)."},
  {q:"A child has an infected abrasion and the parent asks for a bacitracin injection. What is explained?", lvl:4, opts:["Bacitracin injections are painful and need lidocaine added", "Bacitracin has no Gram-positive activity when given topically", "Bacitracin is only effective against Gram-negative organisms", "Bacitracin is restricted to topical use because it is nephrotoxic"], a:3, r:"**Markedly nephrotoxic when given systemically** (Sec. XIV)."},
  {q:"A patient with MSSA bacteremia is on vancomycin and improving slowly. What is the better choice?", lvl:4, opts:["Continue vancomycin, because it covers both MSSA and MRSA", "Switch to oxacillin or nafcillin, which are superior for MSSA", "Add gentamicin to vancomycin to improve the bactericidal effect", "Switch to ceftaroline, because it is the only agent for staphylococci"], a:1, r:"The **antistaphylococcal penicillins** are the drugs of choice for **MSSA** (Sec. VI)."},
  {q:"A patient with a prosthetic valve endocarditis from Enterococcus faecalis is started on ceftriaxone alone. What is wrong?", lvl:4, opts:["Ceftriaxone needs renal dose adjustment that was not given", "Ceftriaxone does not reach cardiac valve tissue adequately", "No cephalosporin covers enterococci, so ampicillin is needed", "Enterococci produce a metallo-beta-lactamase that hydrolyzes it"], a:2, r:"Cephalosporins are inactive against enterococci; ampicillin with gentamicin is used (Sec. VI, VII)."},
  {q:"A patient receiving penicillin G intramuscularly complains of severe injection pain. What does the trans suggest?", lvl:4, opts:["Switch to the oral route, which is equally effective here", "Dilute the drug in a litre of saline and infuse over an hour", "Incorporate lidocaine and inject into a large muscle group", "Give probenecid first, which reduces injection site irritation"], a:2, r:"**Lidocaine is sometimes incorporated**, and large doses go into large muscle groups (Sec. IV)."},
  {q:"A patient with a complicated skin infection who cannot attend daily is offered a glycopeptide. Which one, and why?", lvl:4, opts:["Vancomycin, because trough monitoring guides every dose", "Telavancin, because its dual mechanism works fastest of all", "Teicoplanin, because it must be given daily by injection", "Dalbavancin, because its half-life is over `10 days`"], a:3, r:"**Dalbavancin half-life over `10 days`** (Sec. XIII)."},
  {q:"A patient with mixed aerobic and anaerobic intra-abdominal sepsis and no resistance history is started empirically. What fits the trans's matrix?", lvl:4, opts:["Aztreonam alone, which covers both the aerobes and the anaerobes", "Daptomycin alone, which reaches the Gram-positives and the enterics", "Cefazolin alone, as used in routine clean surgical prophylaxis", "A beta-lactamase inhibitor combination such as piperacillin-tazobactam"], a:3, r:"From **Table No. 9**, mixed aerobic and anaerobic empiric therapy (Sec. XII)."}
  ]}
  ],
  match: [
   {key:"m1", label:"Suffix to class", pairs:[["-cillin","Penicillin"],["Cef- or Ceph-","Cephalosporin"],["-penem","Carbapenem"],["-am","Monobactam"],["-nin","Glycopeptide"],["Daptomycin","Lipopeptide"]]},
   {key:"m2", label:"Penicillin toxicity to drug", pairs:[["Hepatitis","Oxacillin"],["Neutropenia","Nafcillin"],["Interstitial nephritis","Methicillin"],["Seizures in renal failure","High-dose penicillin G"],["Biliary clearance","Nafcillin"]]},
   {key:"m3", label:"Cephalosporin generation to key agent", pairs:[["First generation intravenous","Cefazolin"],["Second generation cephamycin","Cefoxitin"],["Third generation antipseudomonal","Ceftazidime"],["Fourth generation","Cefepime"],["Fifth generation","Ceftaroline"]]},
   {key:"m4", label:"Inhibitor to companion drug", pairs:[["Clavulanic acid","Amoxicillin"],["Sulbactam","Ampicillin"],["Tazobactam","Piperacillin"],["Avibactam","Ceftazidime"],["Vaborbactam","Meropenem"],["Relebactam","Imipenem"]]},
   {key:"m5", label:"Drug to mechanism", pairs:[["Vancomycin","Binds the D-Ala-D-Ala terminus"],["Daptomycin","Depolarizes the cell membrane"],["Fosfomycin","Inhibits enolpyruvate transferase"],["Bacitracin","Blocks lipid carrier dephosphorylation"],["Cycloserine","Inhibits alanine racemase"],["Beta-lactams","Inhibit transpeptidation"]]},
   {key:"m6", label:"Drug to defining restriction", pairs:[["Daptomycin","Never for pneumonia"],["Bacitracin","Topical use only"],["Ertapenem","No Pseudomonas coverage"],["Aztreonam","Gram-negative rods only"],["Telavancin","Teratogenic"],["Cephalosporins","No enterococci or Listeria"]]},
   {key:"m7", label:"Resistance mechanism to class", pairs:[["Beta-lactamase production","Penicillins"],["Altered PBP2a","Antistaphylococcal penicillins"],["ESBL and AmpC","Cephalosporins"],["Metallo-beta-lactamase","Carbapenems"],["D-lactate substitution","Vancomycin"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m11", value:{title:"M11 Summary Tables", tables:[
 {title:"Suffix to class", head:["Suffix","Class","Example"], rows:[
  ["**-cillin**","**Penicillin**","**Amoxicillin**"],
  ["**Cef-** or **Ceph-**","**Cephalosporin**","**Cefazolin**"],
  ["**-penem**","**Carbapenem**","**Meropenem**"],
  ["**-am**","**Monobactam**","**Aztreonam**"],
  ["**-cin** or **-nin**","**Glycopeptide**","**Vancomycin**, **teicoplanin**"],
  ["**-cin**","**Lipopeptide**","**Daptomycin**"]]},
 {title:"The four mechanisms of beta-lactam resistance", head:["Mechanism","Example"], rows:[
  ["Inactivation by beta-lactamase","**ESBL**, **AmpC**, **carbapenemase**"],
  ["Modification of target PBPs","**PBP2a** in **MRSA**"],
  ["**Impaired penetration**","Outer membrane porin loss in **Pseudomonas**"],
  ["**Antibiotic efflux**","Efflux pumps in Gram-negative rods"]]},
 {title:"Penicillin groups and coverage", head:["Group","Agents","Coverage"], rows:[
  ["**Natural**","**Penicillin G**, **penicillin V**","**Streptococci**, **meningococci**, **Treponema pallidum**, **Clostridium**, **Actinomyces**"],
  ["**Antistaphylococcal**","**Cloxacillin**, **dicloxacillin**, **nafcillin**, **oxacillin**","**MSSA** and **streptococci** only"],
  ["**Aminopenicillins**","**Ampicillin**, **amoxicillin**","Adds **Haemophilus influenzae**, **Escherichia coli**, **Proteus mirabilis**, **Listeria**, **enterococci**"],
  ["**Antipseudomonal**","**Piperacillin**, **ticarcillin**","Adds **Pseudomonas aeruginosa** and, with an inhibitor, **Bacteroides fragilis**"]]},
 {title:"Depot penicillin dosing", head:["Preparation","Dose","Duration or use"], rows:[
  ["**Procaine penicillin**","`600,000 units` intramuscularly","Levels held `12 to 24 hours`"],
  ["**Benzathine penicillin**","`1.2 million units` intramuscularly","Above `0.2 mcg/mL` for `10 days`; every 3 to 4 weeks for prophylaxis"],
  ["**Benzathine penicillin**","`2.4 million units` intramuscularly","Single dose for early **syphilis**; weekly for 3 weeks in late latent"]]},
 {title:"Penicillin excretion", head:["Route","Drugs","Renal adjustment"], rows:[
  ["**Renal**","**Penicillin G**, **penicillin V**, **ampicillin**, **amoxicillin**, **piperacillin**","**Required** in renal failure"],
  ["**Biliary**","**Nafcillin**","**Not required**"],
  ["**Both**","**Oxacillin**, **cloxacillin**, **dicloxacillin**","**Not required**"]]},
 {title:"Penicillin organ-specific toxicity", head:["Toxicity","Drug"], rows:[
  ["**Hepatitis**","**Oxacillin**"],
  ["**Neutropenia**","**Nafcillin**"],
  ["**Interstitial nephritis**","**Methicillin**, now discontinued"],
  ["**Seizures**","High doses in **renal failure**"],
  ["**Systemic anaphylaxis**","Any penicillin, about `0.05%`"]]},
 {title:"Cephalosporin generations", head:["Generation","Oral","Intravenous","Key coverage"], rows:[
  ["**1st**","**Cefadroxil**, **cephalexin**, **cephalothin**, **cephapirin**","**Cefazolin**","Gram-positive cocci plus **PEcK**; **surgical prophylaxis**"],
  ["**2nd**","**Cefaclor**, **cefuroxime axetil**, **cefprozil**","**Cefoxitin**, **cefuroxime**, **cefotetan**","Adds **Haemophilus**, **Moraxella**, **Neisseria**; cephamycins add **anaerobes**"],
  ["**3rd**","**Cefixime**, **cefdinir**, **ceftibuten**, **cefpodoxime**, **cefditoren**","**Cefoperazone**, **cefotaxime**, **ceftazidime**, **ceftizoxime**, **ceftriaxone**","Broad Gram-negative; **meningitis**; only **ceftazidime** and **cefoperazone** cover **Pseudomonas**"],
  ["**4th**","None","**Cefepime**","**ESCHAPPM** organisms and **Pseudomonas**"],
  ["**5th**","None","**Ceftaroline**","**MRSA** through **PBP2a**"]]},
 {title:"Spectrum shift by generation", head:["Generation","Gram-positive","Gram-negative","Beta-lactamase stability"], rows:[
  ["**1st**","`+++`","`+/-`","Easily hydrolyzed"],
  ["**2nd**","`++`","`+`","`+`"],
  ["**3rd**","`+/-`","`++`","`++`"],
  ["**4th**","`+/-`","`+++`","`+++`"],
  ["**5th**","`+/-` plus **MRSA**","`+++`","`+++`"]]},
 {title:"ESCHAPPM", head:["Letter","Organism"], rows:[
  ["**E**","**Enterobacter**"],["**S**","**Serratia**"],["**C**","**Citrobacter**"],["**H**","**Hafnia**"],
  ["**A**","**Acinetobacter** and **Aeromonas**"],["**P**","Indole-positive **Proteus**"],["**P**","**Providencia**"],["**M**","**Morganella**"]]},
 {title:"The MTT group", head:["Item","Detail"], rows:[
  ["**Drugs**","**Cefamandole**, **cefmetazole**, **cefotetan**, **cefoperazone**"],
  ["**Effect one**","**Hypoprothrombinemia** and bleeding"],
  ["Solution one","Oral **vitamin K1 `10 mg` twice weekly**"],
  ["**Effect two**","Severe **disulfiram-like reactions**"],
  ["Solution two","**Avoid alcohol**"]]},
 {title:"Cephalosporin clearance", head:["Rule","Detail"], rows:[
  ["**Standard**","Ninety percent by **glomerular filtration**"],
  ["**Probenecid**","Slows excretion by competing for tubular secretion"],
  ["**Exceptions**","**Cefoperazone** and **ceftriaxone** are cleared in **bile**"],
  ["CSF penetration","`10 to 20%` of serum levels"]]},
 {title:"Modern beta-lactam innovations", head:["Agent","What it adds"], rows:[
  ["**Ceftolozane-tazobactam**","Strong **antipseudomonal** activity against resistant isolates"],
  ["**Ceftazidime-avibactam**","**Avibactam** inhibits **AmpC** and some **carbapenemases**"],
  ["**Cefiderocol**","**Siderophore** cephalosporin carried in by **iron transport**"]]},
 {title:"Beta-lactamase inhibitors", head:["Inhibitor","Companion"], rows:[
  ["**Clavulanic acid**","**Amoxicillin**"],["**Sulbactam**","**Ampicillin**"],["**Tazobactam**","**Piperacillin**"],
  ["**Avibactam**","**Ceftazidime**"],["**Vaborbactam**","**Meropenem**"],["**Relebactam**","**Imipenem**"]]},
 {title:"Ambler classes", head:["Class","Meaning"], rows:[
  ["**Class A**","The **target** of the classical inhibitors; includes the **ESBLs**"],
  ["**Class C**","The **blind spot**: **AmpC**, not reliably inhibited by clavulanate, sulbactam or tazobactam"]]},
 {title:"Carbapenems", head:["Agent","Note"], rows:[
  ["**Imipenem**","Given with **cilastatin**; most associated with **seizures**"],
  ["**Meropenem**","**Less likely to cause seizures**; preferred in CNS infection"],
  ["**Doripenem**","Similar spectrum to meropenem"],
  ["**Ertapenem**","No Pseudomonas, Acinetobacter or Enterococcus; **once-daily** dosing"]]},
 {title:"Imipenem-cilastatin", head:["Item","Detail"], rows:[
  ["**Problem**","**Renal dehydropeptidase I** inactivates imipenem and makes a **nephrotoxic metabolite**"],
  ["**Solution**","**Cilastatin**, a dehydropeptidase inhibitor with no antibacterial activity"],
  ["Bonus","**High urinary concentration**, useful in urinary tract infection"]]},
 {title:"Vancomycin", head:["Item","Detail"], rows:[
  ["**Mechanism**","Binds the **D-Ala-D-Ala terminus**, inhibits the **transglycosylase**"],
  ["**Coverage**","Gram-positives: **MRSA**, resistant coagulase-negative staphylococci, **enterococci**, oral **Clostridioides difficile**"],
  ["**Resistance**","Terminal **D-Ala replaced by D-lactate**"],
  ["**Monitoring**","**Trough** only; peak not routinely measured"]]},
 {title:"Vancomycin trough targets", head:["Infection","Trough"], rows:[
  ["**Mild to moderate**, such as **cellulitis**","`10 to 15 mcg/mL`"],
  ["**Bacteremia**, **endocarditis**, **osteomyelitis**, **meningitis**, **hospital acquired pneumonia**","`15 to 20 mcg/mL`"]]},
 {title:"Vancomycin adverse effects", head:["Effect","Detail"], rows:[
  ["**Ototoxicity**","Hearing loss, may be **irreversible**; worse with aminoglycosides"],
  ["**Nephrotoxicity**","Worse with high troughs and other nephrotoxins"],
  ["**Phlebitis**","Infusion-site irritation"],
  ["**Red Man Syndrome**","**Anaphylactoid**, **histamine-mediated**; slow infusion to `60 minutes` and pretreat"]]},
 {title:"Next-generation glycopeptides", head:["Agent","Key feature"], rows:[
  ["**Teicoplanin**","Half-life `45 to 70 hours`; intramuscular possible"],
  ["**Telavancin**","Dual mechanism; **teratogenic**"],
  ["**Dalbavancin**","Half-life over `10 days`"],
  ["**Oritavancin**","Single-dose therapy"]]},
 {title:"Daptomycin", head:["Item","Detail"], rows:[
  ["**Mechanism**","Inserts into the membrane and causes **rapid depolarization**"],
  ["**Coverage**","Gram-positives including **MRSA** and **VRE**"],
  ["**Restriction**","Never for pneumonia: surfactant antagonizes it"],
  ["**Toxicity**","**Myopathy**; **CPK** weekly"]]},
 {title:"Fosfomycin, bacitracin and cycloserine", head:["Drug","Mechanism","Use or restriction"], rows:[
  ["**Fosfomycin**","Inhibits **enolpyruvate transferase**","Single `3 gram` oral dose for cystitis"],
  ["**Bacitracin**","Blocks **lipid carrier dephosphorylation**","Topical only, markedly nephrotoxic"],
  ["**Cycloserine**","Inhibits **alanine racemase** and **D-Ala-D-Ala synthetase**","Second-line **PTB**; neurologic toxicity, give **pyridoxine**"]]},
 {title:"Site of action by compartment", head:["Stage","Compartment","Drugs"], rows:[
  ["**Precursor synthesis**","**Cytoplasm**","**Fosfomycin**, **cycloserine**"],
  ["**Transport**","**Cytoplasmic membrane**","**Bacitracin**"],
  ["**Cross-linking**","**Periplasmic space**","**Vancomycin**, **beta-lactams**"]]},
 {title:"Mechanism summary", head:["Class","Mechanism"], rows:[
  ["**Beta-lactams**","Inhibit **transpeptidation** by binding the **PBPs**"],
  ["**Glycopeptides**","Bind **D-Ala-D-Ala** and block the **transglycosylase**"],
  ["**Lipopeptide**","**Depolarizes** the cell membrane"],
  ["**Fosfomycin**","Inhibits **enolpyruvate transferase**"],
  ["**Bacitracin**","Blocks **dephosphorylation of the lipid carrier**"],
  ["**Cycloserine**","Inhibits **alanine racemase** and **D-Ala-D-Ala synthetase**"]]},
 {title:"Resistance summary", head:["Class","Resistance mechanism"], rows:[
  ["**Penicillins**","**Beta-lactamase**"],
  ["**Antistaphylococcal penicillins**","**Altered PBP2a**, which is **MRSA**"],
  ["**Cephalosporins**","**ESBLs** and **AmpC**"],
  ["**Carbapenems**","**Carbapenemases** including **metallo-beta-lactamases**"],
  ["**Vancomycin**","**D-Ala replaced by D-lactate**, which is **VRE**"]]},
 {title:"The one-line exceptions", head:["Rule","Exception"], rows:[
  ["Food impairs oral penicillin absorption","**Amoxicillin**"],
  ["Penicillins are renally cleared","**Nafcillin** by bile; **oxacillin, cloxacillin, dicloxacillin** by both"],
  ["Cephalosporins are renally cleared","**Cefoperazone** and **ceftriaxone** by bile"],
  ["Carbapenems cover Pseudomonas","**Ertapenem** does not"],
  ["No beta-lactam covers MRSA","**Ceftaroline** does"],
  ["Beta-lactams cross-react in penicillin allergy","**Aztreonam** does not"],
  ["Broad agents treat pneumonia","**Daptomycin** cannot"],
  ["Cephalosporins are broad","None covers **enterococci** or **Listeria**"]]},
 {title:"Drugs of choice from Table No. 8", head:["Organism","Drug"], rows:[
  ["**Streptococcus pyogenes**","**Penicillin G**"],
  ["**Treponema pallidum**","**Benzathine penicillin G**"],
  ["**MSSA**","**Oxacillin**, **nafcillin**, **cloxacillin**, **dicloxacillin**"],
  ["**Listeria monocytogenes**","**Ampicillin** with gentamicin"],
  ["**Enterococcus faecalis**","**Ampicillin** with gentamicin"],
  ["**Haemophilus influenzae**","**Amoxicillin** or **amoxicillin-clavulanate**"],
  ["**Pseudomonas aeruginosa**","**Piperacillin-tazobactam**"],
  ["**Bacteroides fragilis**","**Piperacillin-tazobactam**"]]},
 {title:"Aztreonam", head:["Item","Detail"], rows:[
  ["**Structure**","**Monocyclic** beta-lactam ring"],
  ["**Coverage**","**Gram-negative rods only**, including **Pseudomonas**"],
  ["**Allergy**","**No cross-allergenicity** with penicillins"],
  ["**Adverse effects**","**Skin rash**, raised **serum aminotransferases**"]]},
 {title:"Penicillin unit conversions", head:["Item","Value"], rows:[
  ["Crystalline sodium penicillin G","`1600 units/mg`"],
  ["One unit","`0.6 mcg`"],
  ["One million units","`0.6 g`"]]},
 {title:"Source slips in this trans", head:["Item","Detail"], rows:[
  ["Figure and table numbering","The trans numbers 30 figures and 13 tables; Tables 2 to 5 and Table 13 are typed text tables rather than images"],
  ["Reference","Notes from the discussion by Dr. Masbang, with no textbook chapter cited for this module"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
