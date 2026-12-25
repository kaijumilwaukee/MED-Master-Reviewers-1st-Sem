// PHARM20 Midterms M12 Protein Synthesis Inhibitors
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m12", short: "M12 · Protein Synthesis Inhibitors",
  meta: "Module 12 · Dr. Reighner G. Manuel · July 1, 2026",
  look: "vivid",
  sections: [
  { id:"m12-s1", n:"I", title:"Why Protein Synthesis Is an Antibiotic Target", blocks:[
    {t:"note", label:"Source note", text:"Built from the notes of the discussion by Dr. Reighner G. Manuel. The header of the trans carries a placeholder byline reading Dr. John Doe, July 1, 2026, while the reference list names the actual lecturer. The legend maps to pills: brain for Must Know, notepad for Old Transes, book for Book, star for Highlighted. Several figures are labelled AI-Enhanced in the source, meaning the batch redrew them."},
    {t:"prose", text:"A **bacterial cell has multiple potential therapeutic targets**, and antibiotics do not act at only one location. Before the drugs themselves, the lecture walks through every structure a drug can attack, so that protein synthesis can be seen as one target among several."},
    {t:"table", title:"The targets inside a bacterium {MK}", caption:"Structure, its function, and what happens when a drug disrupts it.", head:["Target","Function","Why it is a drug target"], rows:[
      ["**Cell wall**","The **outermost structural layer** of the bacterium. Its major function is to provide structural integrity","If the cell wall is disrupted, the **bacterium loses structural integrity**, which can ultimately lead to bacterial death"],
      ["**Cell membrane**","**Maintains the bacterial internal environment**","Disrupting the cell membrane compromises cellular integrity, producing bacterial death and helping arrest an infection"],
      ["**DNA**","Bacteria **replicate their DNA in order to grow**","**Enzymes involved in DNA synthesis** are another potential antimicrobial target"],
      ["**RNA**","**DNA must be transcribed to RNA**","**RNA synthesis** is another opportunity for antimicrobial inhibition"],
      ["**Folate synthesis**","One of the bacterium's **metabolic pathways**","An example of a **folate synthesis inhibitor** is the **sulfonamides**"],
      ["**Protein synthesis**","Bacteria **need to manufacture proteins**","The **bacterial ribosome** and the **entire process of protein synthesis** are the final target of this module"]
    ]},
    {t:"figure", slot:"m12-f1", caption:"Figure No. 1 Bacterial structures and antibiotics, a labelled bacterium with cell wall synthesis inhibitors, cell membrane disruptors, folate synthesis inhibitors, DNA gyrase inhibitors, RNA synthesis inhibitors and protein synthesis inhibitors each pointing to the structure they attack, with the drug classes listed beside each arrow."},
    {t:"key", label:"The protein synthesis inhibitors named in the figure", items:[
      "**Tetracyclines.**",
      "**Aminoglycosides.**",
      "**Macrolides.**",
      "**Lincosamides.**"
    ]},
    {t:"key", label:"Why protein synthesis is worth attacking {MK}", items:[
      "Proteins are essential for virtually every bacterial function. Bacteria need **enzymes for metabolism**, **structural proteins**, **transport proteins**, and proteins necessary for growth and replication.",
      "If we interfere with the bacterium's ability to produce functional proteins, we can stop its growth or potentially kill the organism. So inhibiting or disrupting protein production may lead to halting bacterial growth or killing the microorganism."
    ]}
  ]},
  { id:"m12-s2", n:"II", title:"Bacterial Protein Synthesis, Step by Step", blocks:[
    {t:"key", label:"From DNA to protein", items:[
      "Protein synthesis begins with genetic information contained in DNA.",
      "The information is **transcribed to messenger RNA**, then mRNA serves as a template, and the **mRNA is translated into protein**.",
      "In short: **DNA to RNA to protein.**"
    ]},
    {t:"key", label:"The bacterial ribosome {MK}", items:[
      "The **bacterial ribosome is a 70S ribosome**, composed of a 30S subunit and a 50S subunit.",
      "The 50S is the larger subunit, while the **30S is the smaller subunit**.",
      "Why is 30S plus 50S not equal to 80S? Because the S refers to the Svedberg unit, which describes how the protein or ribosomal particle behaves when centrifuged. It is **not mathematical**, and **the values should not simply be added**."
    ]},
    {t:"table", title:"What each subunit does {MK}", caption:"Doc calls this an oversimplification, but it is the framework for the whole module.", head:["Subunit","Function"], rows:[
      ["**30S**","Primarily involved in decoding the message found in mRNA. The mRNA **interacts with the 30S subunit**, which helps ensure that the appropriate match is made correctly. In short, **30S reads the message**"],
      ["**50S**","The **larger subunit**, which helps build the protein. In short, **50S manufactures the protein**"]
    ]},
    {t:"figure", slot:"m12-f2", caption:"Figure No. 2 Bacterial protein synthesis, the full cycle from initiation through elongation, translocation, repeats and termination, with a side panel listing the drugs that inhibit the 30S ribosome, namely tetracyclines and their derivatives, aminoglycosides and spectinomycin, and the drugs that inhibit the 50S ribosome, namely macrolides and ketolides, lincosamides, phenicols, oxazolidinones, pleuromutilins and streptogramins."},
    {t:"key", label:"Initiation", items:[
      "The smaller 30S ribosomal subunit associates with the mRNA.",
      "The tRNA recognizes the start codon located on the mRNA.",
      "The 50S subunit joins the mRNA and 30S subunit, and the two subunits come together to form the 70S ribosome, which is then **ready for protein synthesis**.",
      "Linezolid interferes with formation of the initiation complex.",
      "The ribosome reads mRNA in the 5 prime to 3 prime direction and synthesizes the polypeptide from the N-terminus to the C-terminus."
    ]},
    {t:"table", title:"The three sites within the ribosome {MK}", caption:"A then P then E.", head:["Site","Stands for","What happens there"], rows:[
      ["**A site**","**Aminoacyl** or **acceptor**","Where the **incoming charged tRNA enters**. The charged tRNA carries the next amino acid"],
      ["**P site**","**Peptidyl** site","Holds the tRNA that carries the growing peptide chain"],
      ["**E site**","**Exit** site","Where the **empty tRNA leaves the ribosome**"]
    ]},
    {t:"prose", text:"**A to P to E**: the new aminoacyl-tRNA with its new amino acid arrives at A, the **growing peptide is associated with P**, and once the protein has elongated and been formed, the empty tRNA exits through E."},
    {t:"key", label:"Elongation, translocation and termination {MK}", items:[
      "A peptide bond is formed between the growing peptide chain on the P site and the newly arrived amino acid. This is **facilitated via the peptidyl transferase activity**, which is **associated with the 50S subunit**. **Chloramphenicol inhibits this peptidyl transferase.**",
      "Once the peptide bond is formed, the ribosome needs to move along the mRNA so that the next codon can be read. **This process is called translocation.** The **peptidyl tRNA shifts position**, the **empty tRNA moves towards the exit site**, and the A site becomes available for the new aminoacyl-tRNA. Macrolides, meaning azithromycin, erythromycin and clarithromycin, interfere with translocation.",
      "This cycle repeats itself until a stop codon is encountered, at which point translation is terminated and the completed polypeptide is released."
    ]},
    {t:"note", label:"Doc's summary", text:"To summarize normal bacterial protein synthesis there is initiation, elongation, translocation and termination. Almost every drug in this module interferes with some part of this machinery."}
  ]},
  { id:"m12-s3", n:"III", title:"Drugs That Act on the 30S Subunit: the Tetracyclines", blocks:[
    {t:"key", label:"The two 30S groups", items:[
      "There are **2 major groups: tetracycline and aminoglycoside**.",
      "**Mnemonic: TrentA**, for **T**etracycline and **A**minoglycoside.",
      "Both act on the 30S but they actually do very different things."
    ]},
    {t:"key", label:"Tetracycline basics {HL}", items:[
      "The agents are **tetracycline**, **doxycycline**, **minocycline**, **tigecycline** and others, all ending in **-cycline**.",
      "They are **broad-spectrum bacteriostatic inhibitors of protein synthesis**.",
      "They are **characterized by a four-ring tetracyclic structure**.",
      "They are **crystalline amphoteric substances with low solubility**, and are formulated as hydrochloride salts to increase solubility, giving solutions that are **acidic and relatively stable**.",
      "They **chelate divalent cations**: **calcium** written Ca2+, **magnesium** written Mg2+, **iron** in both the ferrous Fe2+ and ferric Fe3+ forms, and **aluminium** written Al3+."
    ]},
    {t:"figure", slot:"m12-f3", caption:"Figure No. 3 Structure of tetracyclines, the numbered four-ring nucleus with a substituent table giving the R7, R6, R5 and R9 groups for tetracycline, demeclocycline, doxycycline, minocycline, tigecycline, eravacycline and omadacycline, and a note that there is no hydroxyl at position 6 on doxycycline and minocycline."},
    {t:"table", title:"The newer derivatives, developed to overcome resistance", caption:"Each is a structural variant of an older tetracycline.", head:["Drug","Class","Derived from"], rows:[
      ["**Tigecycline**","**Glycylcycline**","**Semisynthetically derived from minocycline**"],
      ["**Eravacycline**","**Fluorocycline**","A **structural analog of tigecycline**"],
      ["**Omadacycline**","**Aminomethylcycline**","**Synthetically derived from minocycline**"]
    ]},
    {t:"note", label:"Doc on the new derivatives", text:"A different structure gives not so much a different function as different kinetics and different dynamics for the drug, and mainly the point is to overcome bacterial or antimicrobial resistance, which is why they developed new derivatives."},
    {t:"key", label:"Tetracycline mechanism of action {MK}", items:[
      "They bind the 30S ribosomal subunit to inhibit protein synthesis.",
      "The drug enters the bacterial cell via passive diffusion and energy-dependent active transport: **passive diffusion first**, then the goal is to **reversibly bind the 30S ribosomal subunit**.",
      "Once inside, susceptible bacteria concentrate levels of tetracycline intracellularly before reversibly binding the ribosomal subunit.",
      "Once bound, tetracycline blocks aminoacyl-tRNA from entering the A site or acceptor site of the mRNA-ribosome complex.",
      "If tetracycline blocks this step, the next amino acid cannot be added to the growing peptide chain. Protein synthesis stops, and bacterial growth and replication are inhibited.",
      "This explains why tetracyclines are primarily bacteriostatic rather than bactericidal."
    ]},
    {t:"figure", slot:"m12-f4", caption:"Figure No. 4 Mechanism of action, the 50S and 30S subunits with the nascent polypeptide chain at the P site, the aminoacyl tRNA blocked by a red cross as it tries to enter the A site, tetracycline labelled at that block, and the mRNA template running beneath."},
    {t:"table", title:"Tetracycline antimicrobial activity {MK}", caption:"Good, variable and poor or no activity.", head:["Good activity","Variable","Poor or no activity"], rows:[
      ["**Gram-positive cocci**: **Streptococcus pyogenes**, **Streptococcus pneumoniae**, **MSSA** and **MRSA**","**Enterococci**","**Pseudomonas aeruginosa**"],
      ["**Atypical bacteria**: **Rickettsia**, **Chlamydia**, **Mycoplasma**, **Coxiella**, **Legionella**, **Ureaplasma**","**Gram-negative bacilli**: **Haemophilus influenzae**, **Escherichia coli**, **Klebsiella**","**Proteus** species"],
      ["**Spirochetes**: **Borrelia**, **Treponema**","**Non-fermenters**: **Acinetobacter**, **Burkholderia**, **Stenotrophomonas**","Nothing further listed"],
      ["**Others**: **Brucella**, **Vibrio**, **Yersinia**, **Campylobacter**","**Protozoal**: **Plasmodium**","Nothing further listed"]
    ]},
    {t:"key", label:"Doc's shortcut for the activity table {MK}", items:[
      "Atypical organisms should immediately come to mind when asked what tetracycline inhibits.",
      "**Spirochetes** likewise.",
      "Tetracyclines also have **activity against Gram-positive cocci**, and good activity against Brucella, Vibrio, Yersinia and Campylobacter.",
      "Tetracyclines have poor or no activity against Pseudomonas.",
      "Think of tetracycline as broad spectrum, excellent for atypicals, useful for spirochetes, but not a Pseudomonas drug.",
      "**Exam tip**: do not memorize the middle part of the table. As Doc puts it, pag wala sa good activity or poor, edi variable na.",
      "Why is so much of it only variable? Because **tetracyclines are subject to antimicrobial resistance.**"
    ]}
  ]},
  { id:"m12-s4", n:"IV", title:"Tetracycline Resistance, Clinical Uses and Pharmacokinetics", blocks:[
    {t:"table", title:"Antimicrobial activity and resistance of tetracyclines {MK}", caption:"The full table from the end of the trans.", head:["Resistance mechanism","Event","Key example","Effect","Target drugs","Drugs with retained activity"], rows:[
      ["**Active transport pump**, the **primary mechanism of tetracycline resistance**","**Impaired influx and increased efflux of drug**","**Tet(AE)** in Gram-negative bacteria, **Tet(K)** in staphylococci","Drug is pumped out and prevented from accumulating inside the bacterium","**Tetracycline**","**Tigecycline**, **eravacycline**, **omadacycline**, **doxycycline** to some extent, **minocycline**"],
      ["**Ribosome protection**: the drug gets inside the bacterium but no binding happens","Production of proteins that interfere with tetracycline binding to the ribosome","**Tet(M)** expressed by Gram-positive bacteria","Tetracycline is displaced from the 30S ribosome and tRNA will not be blocked","**Tetracycline**, **doxycycline**, **minocycline**","**Tigecycline**, **eravacycline**, **omadacycline**"],
      ["**Enzymatic inactivation**: even if the drug binds there is no effect","Enzymes are produced to chemically modify or inactivate the drug","Not specified","**Drug loses desired activity**","**Variable**","**Variable**"]
    ]},
    {t:"prose", text:"Tetracycline has to reach a high intracellular concentration before it can bind the 30S ribosome. That is why the **efflux pump** mechanism is so effective against it: the drug never accumulates enough to act."},
    {t:"key", label:"Tetracyclines as drug of choice {MK}", items:[
      "**Treponema pallidum**: **primary and secondary syphilis**.",
      "**Rickettsiae**, meaning Rocky Mountain spotted fever, and **Borrelia** species, meaning **Lyme disease**.",
      "**Vibrio cholerae**, to **stop bacterial shedding**.",
      "**Helicobacter pylori ulcers**, in combination with other drugs.",
      "**Anaplasma** and **Ehrlichia**."
    ]},
    {t:"key", label:"Other tetracycline uses", items:[
      "Plasmodium falciparum malaria prophylaxis, and treatment of **tularemia**, **plague**, **brucellosis** and **bartonellosis**.",
      "**Acne**, **bronchitis**, **pneumonia**, **leptospirosis**, **nontuberculous mycobacterial infections**.",
      "**Treatment of SIADH**, the syndrome of inappropriate antidiuretic hormone secretion, with **demeclocycline**."
    ]},
    {t:"table", title:"Recommended doses", caption:"The three the trans gives.", head:["Drug","Dose"], rows:[
      ["**Doxycycline**","`100 mg` once to twice daily"],
      ["**Minocycline**","`100 mg` twice daily"],
      ["**Omadacycline**","Maintenance `300 mg` once daily"]
    ]},
    {t:"table", title:"The newer tetracyclines in clinical use", caption:"Tigecycline, eravacycline and omadacycline.", head:["Drug","Class and route","Indication and dosing"], rows:[
      ["**Tigecycline**","Glycylcycline derived from minocycline, **intravenous only**. It retains its activity despite resistance mechanisms","**Skin and skin-structure infection**, **abdominal infections**, **community-acquired pneumonia**. `100 mg` loading dose then `50 mg` intravenously every `12 hours`. Reserve for situations where alternative regimens are not suitable"],
      ["**Eravacycline**","**Fluorocycline**, **intravenous use only**","**Complicated intra-abdominal infections** and **multidrug-resistant organisms**. `1 mg/kg` per dose every `12 hours`"],
      ["**Omadacycline**","**Aminomethylcycline**, **both oral and intravenous**","**Community-acquired pneumonia** and **bacterial skin infections**, usually for **multidrug-resistant organisms**. Administered 4 hours after and 2 hours before any food or liquid, because **food interferes with its absorption**"]
    ]},
    {t:"key", label:"Absorption {MK}", items:[
      "Absorbed from the upper part of the small intestine.",
      "**Oral bioavailability**: doxycycline and minocycline `90 to 100%`, greater than tetracycline `60 to 70%`, greater than **omadacycline `33 to 35%`**.",
      "**Tigecycline and eravacycline are poorly absorbed orally.**",
      "Doxycycline and minocycline absorption is generally not significantly affected by food.",
      "Tetracyclines bind and chelate divalent and trivalent cations typically found in **milk and dairy products**, **antacids**, **supplements** and **bismuth-containing preparations**. Food itself, despite chelation, does not significantly impair the absorption of doxycycline and minocycline."
    ]},
    {t:"key", label:"Distribution {MK}", items:[
      "**Widely distributed throughout the body.**",
      "`40 to 80%` bound by serum proteins, except omadacycline, which is only `20%` protein bound.",
      "**CSF concentrations are relatively low**, `10 to 25%` of serum, so tetracycline is not a good central nervous system drug.",
      "It accumulates in bone, dentine and the enamel of developing teeth, primarily because it can bind and chelate calcium. The adverse effect is tooth discoloration and potential effects on developing bone.",
      "It crosses the placenta and is present in breast milk.",
      "Tigecycline and eravacycline are rapidly and extensively distributed but have **relatively lower serum concentration**."
    ]},
    {t:"table", title:"Metabolism and excretion", caption:"Renal versus hepatic and biliary.", head:["Route","Drugs"], rows:[
      ["**Renal elimination**","**Tetracycline**, **demeclocycline** which needs dose adjustment in renal impairment, and **omadacycline** which needs **no major renal adjustment**"],
      ["**Hepatic and biliary metabolism or excretion**","**Minocycline**, excreted after hepatic metabolism, plus **tigecycline** and **eravacycline**, for which **hepatic function affects dosing**. **Omadacycline**, **demeclocycline** and **doxycycline** also appear by this route"]
    ]},
    {t:"table", title:"Dosing and monitoring by half-life {MK}", caption:"Short, intermediate and long acting.", head:["Category","Drugs and half-life"], rows:[
      ["**Short acting**","**Tetracycline**, `6 to 8 hours`"],
      ["**Intermediate acting**","**Demeclocycline**, `12 hours`"],
      ["**Long acting**","**Minocycline** and **doxycycline**, `16 to 18 hours`; **omadacycline**, `16 hours`; **eravacycline**, `20 hours`; **tigecycline**, `36 hours`"]
    ]},
    {t:"key", label:"Drug interactions and monitoring", items:[
      "Drugs that shorten the half-life by `50%`: **carbamazepine**, **phenytoin**, **barbiturates** and **chronic alcohol ingestion**.",
      "Eravacycline is a CYP3A4 substrate. Rifampin and other inducers lower eravacycline levels, while **CYP3A4 inhibitors raise them**.",
      "Routine serum drug level monitoring is generally not required."
    ]},
    {t:"figure", slot:"m12-ftetadv", caption:"Figure, tetracycline adverse reactions by organ system: gastrointestinal effects as the most common, with nausea, vomiting especially with tigecycline, diarrhea, abdominal discomfort, rare esophagitis and esophageal ulceration and hepatotoxicity, and the instruction to take the drug with a full glass of water and remain upright for at least 30 minutes after each dose; bony structures and teeth with fluorescence, discoloration, enamel dysplasia and possible bone growth inhibition, and the warning not to give it to pregnant women or for long periods to children younger than 8 years; renal tubular acidosis and Fanconi syndrome with outdated preparations; and others including photosensitivity and sunburn-like reaction, venous thrombosis, local pain and irritation with intramuscular use, and dizziness, vertigo and ataxia with minocycline."},
    {t:"table", title:"Tetracycline adverse reactions, typed out {MK}", caption:"From the figure above.", head:["Organ system","Effects","Clinical instruction"], rows:[
      ["**Gastrointestinal**, the **most common**","**Nausea**, **vomiting** especially with **tigecycline**, **diarrhea**, abdominal discomfort. **Rare**: **esophagitis** and esophageal ulceration, **hepatotoxicity** and hepatic necrosis","Take with a full glass of water and remain upright for at least `30 minutes` after each dose"],
      ["**Bony structures and teeth**","**Fluorescence**, **discoloration**, **enamel dysplasia**, possible bone growth inhibition. Risk increases with high doses given intravenously, **pregnancy** and **pre-existing liver disease**","Do not give to pregnant women, and not for long periods to children younger than 8 years"],
      ["**Renal**","**Renal tubular acidosis** and **Fanconi syndrome** with **outdated preparations**","Avoid expired preparations"],
      ["**Others**","**Photosensitivity** and a **sunburn-like reaction**, **venous thrombosis** with intravenous use, local pain and irritation with intramuscular use, and **dizziness, vertigo and ataxia** with **minocycline**","Counsel on sun exposure"]
    ]}
  ]},
  { id:"m12-s5", n:"V", title:"Aminoglycosides: Chemistry and Mechanism", blocks:[
    {t:"key", label:"Aminoglycoside basics {HL}", items:[
      "The agents are streptomycin, **amikacin**, **gentamicin** and **tobramycin**, ending in **-micin** or **-mycin**.",
      "They are **bactericidal inhibitors of protein synthesis**.",
      "They are **used mainly against aerobic Gram-negative infection**.",
      "They contain a hexose ring, an aminocyclitol, to which amino sugars are attached by glycosidic linkages.",
      "The hexose ring is either streptidine in streptomycin or 2-deoxystreptamine in the other aminoglycosides {BK}.",
      "They are water soluble, stable in solution and more active in alkaline pH, and are **highly polar**, so they **do not cross lipid membranes easily**."
    ]},
    {t:"figure", slot:"m12-fchem", caption:"Figure, chemical structure of aminoglycosides, the numbered hexose aminocyclitol ring carrying two amino groups with an amino sugar attached at each glycosidic linkage."},
    {t:"table", title:"The suffix tells you the source organism {OT}", caption:"Where each aminoglycoside is derived from.", head:["Source organism","Suffix","Drugs"], rows:[
      ["**Streptomyces**","**-mycin**","**Streptomycin**, **kanamycin**, **neomycin**, **paromomycin**, **tobramycin**"],
      ["**Micromonospora**","**-micin**","**Gentamicin**, **amikacin**, **netilmicin**, **verdamicin**, **astromicin**"]
    ]},
    {t:"figure", slot:"m12-f5", caption:"Figure No. 5 Structure of several aminoglycoside antibiotics, showing the full structures of kanamycin, amikacin, tobramycin, plazomicin and gentamicin, with a substituent table giving the ring one and ring two groups that separate gentamicin C1, C2 and C1a from netilmicin."},
    {t:"key", label:"Used with other agents in drug-resistant organisms", items:[
      "With a beta-lactam antibiotic in serious infections with Gram-negative bacteria.",
      "With a **beta-lactam antibiotic or vancomycin for Gram-positive endocarditis**.",
      "With one or several other agents for treatment of mycobacterial infections such as tuberculosis."
    ]},
    {t:"key", label:"Mechanism of action {HL}", items:[
      "They are **irreversible inhibitors of protein synthesis**.",
      "They start by diffusing through aqueous porin channels in the outer bacterial membrane and **enter the periplasmic space**.",
      "They are then actively transported across the cell membrane, depending on the cell membrane electrical gradient. They are coupled to an electron transport or proton pump chain, which is an oxygen-dependent process.",
      "If the environment is anaerobic, the drug cannot be transported efficiently into the bacterial cell. That is why aminoglycosides have no activity against anaerobes.",
      "The three steps of entry: passive diffusion, then active transport across the cell membrane, then binding to the 30S ribosomal subunit."
    ]},
    {t:"key", label:"Synergistic killing {BK}", items:[
      "Entry is enhanced by combining with a cell wall-active drug, a **beta-lactam or vancomycin**.",
      "**Synergistic killing** means the effect of the drugs in combination is greater than the anticipated effect of each individual drug: the killing effect of the combination is more than additive.",
      "Since aminoglycosides cannot disrupt the cell wall, they are given with cell wall-active antibiotics. Once the cell wall has been disrupted by the beta-lactam, the aminoglycoside **gains entry** without waiting for passive diffusion, **reaches the ribosome and enhances bacterial killing**."
    ]},
    {t:"key", label:"Protein synthesis is inhibited in three ways {HL}", items:[
      "Interference with the initiation complex of peptide formation.",
      "**Misreading of mRNA**, causing incorporation of incorrect amino acids into the peptide, resulting in a **nonfunctional protein**. The ribosome reads the genetic message incorrectly from mRNA, so the wrong amino acid is incorporated into the growing peptide, and the **bacteria produce abnormal and nonfunctional proteins**.",
      "**Breakup of polysomes into nonfunctional monosomes.**"
    ]},
    {t:"figure", slot:"m12-f6", caption:"Figure No. 6 Aminoglycoside protein synthesis inhibition, the growing polypeptide on the ribosome moving along the mRNA in the direction of translation, branching into three outcomes labelled A, B and C: blocking initiation of protein synthesis, blocking further translation and eliciting premature termination, and incorporation of the wrong amino acid."},
    {t:"key", label:"Why aminoglycosides are bactericidal while tetracyclines are bacteriostatic {MK}", items:[
      "The effect on protein synthesis and binding is irreversible, compared with the **reversible binding of tetracyclines**.",
      "Because of that irreversibility, **abnormal proteins are produced through mRNA misreading** and are **incorporated into the bacterial cell membrane**. Once incorporated, this disrupts membrane integrity, which allows more aminoglycosides to enter.",
      "The loop is: more drug entry leads to more abnormal protein, which leads to more membrane dysfunction, which leads to more drug entry, and this **contributes to bacterial cell death**."
    ]}
  ]},
  { id:"m12-s6", n:"VI", title:"Aminoglycoside Coverage, Resistance and Clinical Uses", blocks:[
    {t:"figure", slot:"m12-f7", caption:"Figure No. 7 Antimicrobial activity and resistance, a grid across Gram-negative, Gram-positive, mycobacteria, parasites and anaerobes, grading each from good activity through variable to variable-to-poor, naming gentamicin, tobramycin and amikacin for Gram-negatives, the cell wall-active combinations for Gram-positives, amikacin and streptomycin for mycobacteria, paromomycin for parasites, and recording poor to no activity against anaerobes."},
    {t:"table", title:"The three major territories {MK}", caption:"What aminoglycosides cover.", head:["Territory","Detail"], rows:[
      ["**Aerobic Gram-negative bacilli**, the **primary activity**","**Enterobacter**, **Escherichia coli**, **Klebsiella**. Tobramycin has good activity against Pseudomonas. Amikacin and plazomicin may retain activity against some multidrug-resistant Gram-negative organisms"],
      ["**Selected mycobacteria**","**Streptomycin and amikacin** are used as part of combination regimens for mycobacterial infections including tuberculosis. **They do not treat TB alone**"],
      ["**Intestinal protozoa**","**Paromomycin** is used for intestinal infections such as **amoebiasis**, caused by **Entamoeba histolytica**"]
    ]},
    {t:"key", label:"Two limits on the spectrum {MK}", items:[
      "**Gram-positive organisms**: **aminoglycosides must not be used alone**, since they have **limited activity for Gram-positives**. For serious Gram-positive infections they are combined with cell wall-active antibiotics and beta-lactams.",
      "**No activity against anaerobes**, since **there is no oxygen-dependent transport**.",
      "Even organisms that fall within the spectrum may still develop resistance against aminoglycosides."
    ]},
    {t:"table", title:"The three principal mechanisms of resistance {MK}", caption:"Matching the three panels of the figure.", head:["Mechanism","Detail"], rows:[
      ["Production of transferase enzyme that inactivates the drug","By **adenylylation, acetylation or phosphorylation**. This is the **principal type**, shown in the left part of the figure"],
      ["Impaired entry of the drug into the cell","Due to **mutation or deletion of porin protein**, shown in the middle part of the figure"],
      ["Receptor protein on the 30S subunit may be deleted or altered","Due to **mutation**, shown in the right part of the figure"]
    ]},
    {t:"prose", text:"Amikacin's structure makes it less susceptible to enzyme inactivation, which explains why it remains active when there is resistance to other aminoglycosides."},
    {t:"figure", slot:"m12-f8", caption:"Figure No. 8 The three mechanisms of resistance, panel one enzymatic inactivation of the drug by the aminoglycoside-modifying enzymes AACs, ANTs and APHs, panel two reduced entry or impaired drug uptake through porin loss and anaerobic conditions, panel three alteration of the target site by mutation of the 30S ribosomal subunit, with a key-points strip beneath naming enzymatic inactivation as the most common acquired mechanism and listing the cross-resistance patterns."},
    {t:"key", label:"Clinical uses, in three groups {MK}", items:[
      "**Serious systemic infections**: **tobramycin and gentamicin**, almost always in combination with a beta-lactam or cell wall-active agent. These drugs are potentially toxic and are not casually used for uncomplicated infections; they are used when there is a need for rapid bactericidal activity in a serious infection.",
      "**Synergistic combination**: the penicillin and aminoglycoside combination for enterococcal endocarditis, where penicillin is the cell wall-active agent.",
      "**Mycobacterial infection**: **amikacin and streptomycin** for **tuberculosis**."
    ]},
    {t:"table", title:"Other uses, drug by drug", caption:"Each tied to a pharmacokinetic quirk.", head:["Drug","Use"], rows:[
      ["**Plazomicin**","**Complicated urinary tract infection**"],
      ["**Streptomycin**","**Tularemia** and **plague**"],
      ["**Paromomycin**","**Intestinal protozoal infections**. It is poorly absorbed orally so it stays in the intestinal lumen to treat **amoebiasis**, **cryptosporidiosis**, **giardiasis** and **leishmaniasis**"],
      ["**Tobramycin**","**Recurrent infections in cystic fibrosis**, given by **inhalation**. Patients with **chronic pulmonary colonization with Pseudomonas** are prone to lower respiratory tract infection by Pseudomonas aeruginosa, and inhalation achieves high concentrations directly in the respiratory tract while limiting systemic exposure"],
      ["**Neomycin**","**Bowel preparation** and **hepatic encephalopathy**. It is given orally even though it is poorly absorbed, precisely so that it **stays in the gastrointestinal tract** for bowel decontamination and reduction of intestinal ammonia"]
    ]}
  ]},
  { id:"m12-s7", n:"VII", title:"Aminoglycoside Pharmacokinetics and Dosing", blocks:[
    {t:"key", label:"Absorption {MK}", items:[
      "Aminoglycosides are **highly polar and water-soluble**, which is why they do not cross the lipid membranes of the gastrointestinal tract easily.",
      "Oral: absorbed very poorly from the intact gastrointestinal tract, with less than `1%` of a dose absorbed after oral administration. A systemic infection therefore **cannot be treated with an oral aminoglycoside**, which is why they are given **intravenously or intramuscularly**.",
      "Poor absorption is not always a disadvantage, as paromomycin and neomycin show.",
      "Disruption in the gastrointestinal mucosa increases absorption, as with **ulceration or inflammation** such as **Helicobacter pylori ulceration**.",
      "**Intramuscular: rapidly and well absorbed**, with peak concentration within `30 to 90 minutes`.",
      "**Intravenous: usually administered as an infusion.**",
      "Other routes with limited systemic absorption: **inhaled**, increasingly used for chronic pulmonary infections in patients with cystic fibrosis using **tobramycin and amikacin**, and **topical**, for **large wounds, burns and cutaneous ulcers**."
    ]},
    {t:"key", label:"Distribution {MK}", items:[
      "Once in the circulation their polarity continues to determine where they go: they **remain largely within the extracellular fluids**, since they do not cross the cell membrane easily, and they **penetrate many cells and tissues poorly**.",
      "They **penetrate adipose tissue poorly**, an important consideration when calculating weight-based doses in obese patients.",
      "They have **poor central nervous system penetration**, like tetracycline. Even with inflamed meninges in meningitis the concentrations are relatively low, and raising the dose is not a good solution because toxicity becomes limiting.",
      "Volume of distribution: about `25%` of lean body weight.",
      "Poorly penetrates adipose tissue, the eyes, the central nervous system and most secretions.",
      "High concentrations in the renal cortex and the inner ear, in the **endolymph and perilymph**. These are the two places where aminoglycosides accumulate particularly well, and they are the sites of the expected toxicities: ototoxicity and nephrotoxicity.",
      "Central nervous system penetration increases with inflammation, and the drug can be **given intrathecally or intraventricularly**.",
      "It can cross the placenta, leading to **congenital hearing loss** if given to a pregnant woman, specifically with **streptomycin and tobramycin**."
    ]},
    {t:"prose", text:"**Minimum inhibitory concentration**, abbreviated **MIC**, is the lowest drug concentration that stops the organism growing. Anything above the MIC may kill the microorganism involved, but anything below will not inhibit bacterial growth. Two different drug classes reach that goal in two different shapes."},
    {t:"table", title:"Time-dependent versus concentration-dependent killing {MK}", caption:"The two curves in Figure No. 9.", head:["Pattern","The question it answers","Dosing strategy","Examples"], rows:[
      ["**Time-dependent killing**","How long the drug concentration remains above the MIC. The concentration should be higher than the MIC all the time, giving **repeated smaller peaks**. The goal is not to make the peak very high; the goal is to increase the time above the MIC","**Give smaller doses more frequently**","**Penicillins**, **cephalosporins**, **macrolides**, **clindamycin**, **vancomycin**, **linezolid**"],
      ["**Concentration-dependent killing**","How high the concentration can get above the MIC. The higher the peak relative to the MIC, the greater and faster the bacterial killing","**Give larger doses less frequently**","**Aminoglycosides**, **fluoroquinolones**, **metronidazole**, **daptomycin**"]
    ]},
    {t:"figure", slot:"m12-f9", caption:"Figure No. 9 Time-dependent versus concentration-dependent killing, the green panel plotting several peaks that stay above the MIC line with the goal of keeping the level above the MIC for a set percentage of the dosing interval, and the blue panel plotting one tall peak with the goal of achieving a high peak-to-MIC ratio, each with its key point and dosing strategy beneath."},
    {t:"key", label:"The post-antibiotic effect {MK}", items:[
      "Comparing the two graphs, the green graph displays multiple peaks above the MIC while the **blue graph shows only a single peak**, so the concentration in the blue graph drops below the MIC after a few hours.",
      "**Aminoglycosides exhibit concentration-dependent killing** and have a particular characteristic unique to them, the post-antibiotic effect.",
      "On the blue graph, between hours 4 and 8 the drug concentration drops below the MIC. For aminoglycosides, even though the concentration is below the MIC, bacterial growth remains suppressed. That is the post-antibiotic effect."
    ]},
    {t:"case", label:"Question from the trans", prompt:"If aminoglycosides kill better when we achieve a high peak, how would you dose aminoglycosides?", text:"**Answer: once daily.** Traditionally the aminoglycosides were given in three or two divided doses. With a better understanding of **concentration-dependent killing and the post-antibiotic effect**, it was found that a larger dose given once daily immediately raises the concentration level, increasing the area where antibiotic activity is higher than the MIC. That is why **once-daily or extended-interval dosing** is used."},
    {t:"key", label:"Metabolism and excretion {HL}", items:[
      "They undergo minimal metabolism and circulate largely as unchanged drug.",
      "They are **primarily eliminated through glomerular filtration**. Since they are barely metabolized, they are removed from the body via the kidneys, which is the most clinically important part of aminoglycoside pharmacokinetics.",
      "Half-life `2 to 3 hours`, markedly prolonged in severe renal impairment, where it can reach **`24 hours`, five times the usual figure**.",
      "Repeated standard doses in a patient with **compromised renal function** cause **accumulation**, driving concentration up, which increases the risk of nephrotoxicity, which in turn causes further deterioration of renal elimination.",
      "Renal function must be monitored carefully during therapy, and in renal impairment the options are reducing the dose, extending the dosing interval, or changing the drug entirely.",
      "**Longer half-life in neonates**: `8 to 11 hours` under 2 kilograms and about `5 hours` over 2 kilograms. **Shorter half-life in cystic fibrosis.**"
    ]},
    {t:"key", label:"Dosing and monitoring targets {HL}", items:[
      "Maintain peak levels at `5 to 10 mcg/mL` and trough levels below `2 mcg/mL`, with **below `1 mcg/mL` optimal**.",
      "A trough concentration above `2 mcg/mL` is predictive of toxicity.",
      "Extended-interval dosing requires a creatinine clearance above `60 mL/min`. If creatinine clearance is below `60 mL/min`, reduce the dose or increase the interval.",
      "**Amikacin `15 mg/kg`.**"
    ]},
    {t:"figure", slot:"m12-f10", caption:"Figure No. 10 Traditional versus once-daily dosing, the blue left panel plotting three-times-daily gentamicin at 2 milligrams per kilogram every 8 hours against the green right panel plotting 6 milligrams per kilogram once daily, with a comparison table beneath giving the same total daily dose, a higher peak concentration, longer concentration-dependent killing, a present post-antibiotic effect and lower potential toxicity for the once-daily column."},
    {t:"key", label:"Gentamicin as the model, from Figure No. 10", items:[
      "Both graphs give the same total daily dose of gentamicin over 24 hours.",
      "On the **left, traditional dosing** is three times a day, `2 mg/kg` every `8 hours`. With each dose the **concentration rises and then falls**, and the patient is exposed to measurable gentamicin concentration for most of the 24-hour period: little time between doses, but also little concentration.",
      "On the right, `6 mg/kg` is given at once. A **higher dose gives a higher peak**, the **total daily dose is the same**, but there is a much higher peak with a longer period of declining concentration and a **longer drug-free interval**.",
      "Because **aminoglycosides display the post-antibiotic effect**, the desired effect is still achieved even when levels drop below the MIC, and that drug-free interval with minimal concentrations reduces the risk of nephrotoxicity and ototoxicity.",
      "Traditional three-times-daily dosing is used when the drug is not given as monotherapy, for instance when gentamicin is combined with a cell wall-active agent that disrupts the bacterial wall and enhances aminoglycoside uptake."
    ]}
  ]},
  { id:"m12-s8", n:"VIII", title:"Aminoglycoside Toxicity", blocks:[
    {t:"key", label:"The headline rule {HL}", items:[
      "**All aminoglycosides are ototoxic and nephrotoxic.**",
      "Plazomicin may be associated with lower rates of toxicity compared with older aminoglycosides.",
      "In very high doses they may produce a curare-like effect, a **reversible neuromuscular blockade resulting in respiratory paralysis**."
    ]},
    {t:"key", label:"Nephrotoxicity {HL}", items:[
      "It presents as rising creatinine levels and reduced estimated glomerular filtration rate.",
      "The earliest indication is an increase in serum trough concentration.",
      "Aminoglycosides accumulate in the renal cortex, particularly within the proximal tubular cells, where they produce tubular injury.",
      "Clinically the earliest manifestation is a rising serum creatinine and a decline in renal function.",
      "The good news is that it is often reversible after the drug is discontinued."
    ]},
    {t:"key", label:"Factors that increase toxicity {MK}", items:[
      "**Higher doses of therapy.**",
      "Longer duration of therapy, more than 5 days.",
      "**Older age.**",
      "**Comorbidities, especially renal impairment.**",
      "Concurrent use with loop diuretics and other nephrotoxic drugs such as **vancomycin**, **amphotericin B** and **cyclosporine**."
    ]},
    {t:"table", title:"Ototoxicity: the two systems {HL}", caption:"Accumulation of the drug within the inner ear may affect either.", head:["System affected","Manifestations"], rows:[
      ["**Cochlea**, developing **vestibular dysfunction**","**Vertigo**, **ataxia**, **loss of balance**"],
      ["**Auditory system**","**Tinnitus** and **high-frequency hearing loss**"]
    ]},
    {t:"prose", text:"In comparison to nephrotoxicity, ototoxicity tends to be irreversible. That single contrast is the one most worth carrying: the kidney usually recovers once the drug is stopped, the ear usually does not."},
    {t:"table", title:"Which aminoglycoside causes which toxicity {MK}", caption:"Arranged in order of association in the source table.", head:["Toxicity","Drugs"], rows:[
      ["**Auditory damage**","**Neomycin**, **kanamycin**, **amikacin**"],
      ["**Vestibular damage**","**Streptomycin**, **gentamicin**"],
      ["**Nephrotoxicity**","**Neomycin**, **tobramycin**, **gentamicin**"]
    ]},
    {t:"note", label:"The batch's mnemonic", text:"For vestibular damage the trans gives Sarah Geronimo's Ikot-ikot, the two initials standing for the two drugs and the spinning for the dizziness."}
  ]},
  { id:"m12-s9", n:"IX", title:"The Individual Aminoglycosides", blocks:[
    {t:"key", label:"Gentamicin {MK}", items:[
      "Chemically it is a mixture of three closely related compounds.",
      "**Main role**: serious aerobic Gram-negative infections, usually in combination therapy. It is **not preferred as monotherapy for pneumonia**, because of **poor lung penetration** and reduced activity in low oxygen and low pH.",
      "**Coverage**: Enterobacterales and Pseudomonas aeruginosa, with **no anaerobic activity**, because aminoglycosides are **oxygen transport-dependent**.",
      "**Synergy**: with a **beta-lactam or vancomycin in selected Gram-positive endocarditis**, which **increases bacterial uptake**. Although it has activity against Gram-positives, it must be used concomitantly with cell wall-active antibiotics.",
      "**Resistance pearl**: gentamicin-resistant Gram-negative bacilli may remain susceptible to amikacin.",
      "**Other routes**: **topical and ophthalmic**; **intrathecal use is now largely obsolete**.",
      "**Key toxicities**: **nephrotoxicity, usually reversible**, and ototoxicity, which may be irreversible, with vestibular dysfunction prominent. This is partly genetically determined because of point mutations in mitochondrial DNA, in `1 to 5%` of people."
    ]},
    {t:"key", label:"Streptomycin {HL}", items:[
      "**Relatively old**, **isolated from Streptomyces griseus**.",
      "**Resistance has emerged in most species.** Its activity and mechanisms of resistance are generally similar to those of other aminoglycosides, but it has higher resistance compared with others, limiting its current clinical use.",
      "**Clinical uses**: a second-line agent for the treatment of tuberculosis, at `15 mg/kg` per day to a **maximum of `1 gram` intramuscularly or intravenously**, and not to be used as a single agent. Also **plague**, **tularemia** and **brucellosis**, the last with **oral tetracycline**, and **enterococcal endocarditis with penicillin**.",
      "**Adverse reactions**: the most serious is vestibular toxicity, which is irreversible. In pregnancy it may cause deafness in the newborn, meaning **congenital hearing loss**. Also **hypersensitivity** and **pain at the injection site**."
    ]},
    {t:"key", label:"Tobramycin {HL}", items:[
      "Its antibacterial spectrum and pharmacokinetic properties are identical with gentamicin.",
      "Tobramycin is more active than gentamicin against Pseudomonas aeruginosa, while gentamicin is more active against Serratia than tobramycin.",
      "There is **cross-resistance with gentamicin**.",
      "For serious systemic infections it is given intramuscularly and intravenously like gentamicin. It is used as an inhalation solution for treatment of Pseudomonas lower respiratory tract infection complicating cystic fibrosis, and topically as a `0.3%` ophthalmic ointment for superficial eye infections, where **systemic absorption is less**.",
      "It **can also cause nephrotoxicity and ototoxicity**."
    ]},
    {t:"key", label:"Amikacin {HL}", items:[
      "A **semisynthetic derivative of kanamycin**, which makes it **less toxic**.",
      "It is resistant to the enzymes that inactivate gentamicin and tobramycin.",
      "It is used in multidrug-resistant strains of Mycobacterium tuberculosis, including streptomycin-resistant strains.",
      "It is **cross-resistant with kanamycin**.",
      "It is particularly toxic to the auditory portion of cranial nerve VIII."
    ]},
    {t:"key", label:"Netilmicin", items:[
      "**Structurally related to gentamicin.**",
      "It carries an additional ethyl group at the 1-imino position of the 2-deoxystreptamine ring, which confers protection from enzymatic degradation. The trans marks this as good to know only, with no need to memorize.",
      "It is **active against some gentamicin- and tobramycin-resistant bacteria**, because being newer it is less likely to be degraded by the enzymes that cause resistance."
    ]},
    {t:"table", title:"Neomycin, kanamycin and paromomycin", caption:"All three are active against Gram-negatives, Gram-positives and mycobacteria, with no activity against streptococci or Pseudomonas.", head:["Drug","Detail"], rows:[
      ["**Neomycin**","**Limited to topical and oral use**, because it is the **number one cause of ototoxicity and nephrotoxicity** and so is **generally not used systemically**. It may be **injected into joints, pleural cavities and abscesses**, limited to `15 mg/kg` per day to avoid systemic toxicity. Its **poor oral absorption is clinically useful**: with an **erythromycin base**, oral neomycin is given in preparation for elective bowel surgery to reduce aerobic bowel flora, and in hepatic encephalopathy to suppress coliform flora and reduce ammonia production, a use now **supplanted by lactulose**"],
      ["**Kanamycin**","**Limited to treatment of multidrug-resistant tuberculosis.** In high doses this is the drug that may cause the curare-like neuromuscular blockade if suddenly absorbed after post-operative instillation in the peritoneal cavity. It **may sometimes cause respiratory paralysis**, which **can be reversible**"],
      ["**Paromomycin**","**Effective against protozoal infections**, including **visceral leishmaniasis** and **intestinal Entamoeba histolytica**"]
    ]},
    {t:"key", label:"Plazomicin {HL}", items:[
      "The **newest aminoglycoside to gain FDA approval**.",
      "It is only indicated for treatment of complicated urinary tract infections. Because of toxicity concerns with aminoglycosides in general and with plazomicin, other alternatives for complicated urinary tract infection are given instead.",
      "It is a synthetic molecule derived from sisomicin, which is **no longer available**.",
      "It is structurally modified to resist most aminoglycoside-modifying enzymes, so it **retains activity against many aminoglycoside-resistant Enterobacterales**."
    ]},
    {t:"table", title:"Plazomicin at a glance", caption:"The trans's own summary box.", head:["Field","Detail"], rows:[
      ["**Spectrum**","**Primarily aerobic Gram-negative bacilli**, particularly **Enterobacterales**"],
      ["**Dose**","`15 mg/kg` intravenously once daily, **infused over `30 to 60 minutes`**"],
      ["**Half-life**","`3 to 4 hours`"],
      ["**Clinical evidence**","Noninferior to meropenem for complicated urinary tract infection, including pyelonephritis"],
      ["**Toxicity**","**Still carries aminoglycoside-class toxicity concerns.** Early trials showed limited ototoxicity, while renal adverse effects remain possible"]
    ]},
    {t:"key", label:"Spectinomycin {HL}", items:[
      "An aminocyclitol antibiotic structurally related to aminoglycosides, but it **lacks amino sugars and glycosidic bonds**.",
      "It inhibits bacterial protein synthesis by acting on the 30S ribosomal subunit.",
      "**Spectrum**: active against several Gram-positive and Gram-negative organisms, but clinical use is essentially limited to Neisseria gonorrhoeae.",
      "**Adverse effects**: pain at the injection site is common; fever and nausea are occasional; **nephrotoxicity and anemia are rare**."
    ]},
    {t:"case", label:"Case 1", prompt:"A patient diagnosed with leptospirosis has been prescribed doxycycline, which is indicated for the treatment and prophylaxis of leptospirosis. Which concurrent medication would most interfere with the antibiotic?", text:"**Answer: ferrous sulfate.** Rationale: because of the tetracycline's effect on chelation. Tetracyclines **chelate divalent and trivalent cations**, so iron, calcium, magnesium and aluminium preparations bind the drug in the gut and prevent its absorption."}
  ]},
  { id:"m12-s10", n:"X", title:"Drugs That Act on the 50S Subunit: the Macrolides", blocks:[
    {t:"key", label:"Macrolide basics {MK}", items:[
      "They are primarily bacteriostatic inhibitors of protein synthesis, but may be bactericidal at higher concentrations.",
      "They **bind the 50S ribosomal subunit**.",
      "They are characterized by a macrocyclic lactone ring with attached deoxy sugars.",
      "The **prototype drug is erythromycin**, which contains two sugar moieties, desosamine and cladinose.",
      "**Semisynthetic derivatives**: **clarithromycin** has a methylated hydroxyl group at position 6, and **azithromycin** has a nitrogen inserted into the 15-membered lactone ring."
    ]},
    {t:"figure", slot:"m12-f11", caption:"Figure No. 11 Macrolides, the macrolide ring drawn with its desosamine and cladinose sugars labelled, and the substituent key below showing that erythromycin has R1 as methyl and R2 as hydrogen while clarithromycin has both as methyl."},
    {t:"key", label:"Macrolide mechanism of action {MK}", items:[
      "They reversibly bind the 50S ribosomal subunit near the peptidyltransferase center.",
      "They block translocation of peptidyl-tRNA and subsequent peptide-chain elongation."
    ]},
    {t:"figure", slot:"m12-f12", caption:"Figure No. 12 Macrolides, mechanism of action, the 50S subunit with the nascent polypeptide chain at the P site, the A site and the transferase site marked, macrolides labelled at a red cross blocking translocation, and the tRNA and mRNA template beneath."},
    {t:"key", label:"Resistance to macrolides {MK}", items:[
      "Resistance is **plasmid-encoded** and occurs **via one of three mechanisms**.",
      "**Reduced membrane permeability or active efflux.**",
      "Production, by Enterobacterales, of esterases that may hydrolyze macrolides.",
      "Modification of the binding site, also called ribosomal protection."
    ]},
    {t:"table", title:"Macrolide antimicrobial activity {MK}", caption:"Good, variable and poor or no activity.", head:["Good activity","Variable","Poor or no activity"], rows:[
      ["**Atypical bacteria**: **Mycoplasma**, **Chlamydia** and **Chlamydophila**, **Legionella**","**Staphylococcus aureus**","**Enteric Gram-negative bacilli**: **Escherichia coli**, **Klebsiella** species"],
      ["**Gram-positive cocci**: **Streptococcus** species","**Haemophilus influenzae**","**Most aerobic Gram-negative bacilli**"],
      ["**Gram-positive bacilli**: **Corynebacterium**, **Listeria**, **Clostridium perfringens**","**Neisseria** species, **nontuberculous mycobacteria**","**Most anaerobes**"],
      ["**Others**: **Bordetella pertussis**, **Campylobacter** species, **Helicobacter pylori**","**Rickettsia** species, **Toxoplasma** and selected protozoa","**Pseudomonas**"]
    ]},
    {t:"key", label:"Erythromycin chemistry and stability", items:[
      "It contains two sugar moieties, desosamine and cladinose, attached to a 14-atom lactone ring.",
      "It is poorly soluble in water but dissolves readily in organic solvents.",
      "It is stable at 4 degrees Celsius but loses activity at 20 degrees.",
      "Its activity is enhanced at alkaline pH and lost in acidic pH."
    ]},
    {t:"note", label:"Doc on why erythromycin is formulated the way it is", text:"An oral antibiotic meets its first acidic environment in the stomach, after the mouth and esophagus. Erythromycin was therefore paired with a base so the acid would not destroy it, and several formulations carry an enteric coating so the drug is not degraded by stomach acid before it can act."},
    {t:"key", label:"Erythromycin pharmacokinetics", items:[
      "Destroyed by stomach acid, so it must be enteric coated.",
      "**Food interferes with absorption.**",
      "The **ethylsuccinate and stearate formulations are fairly acid-resistant**.",
      "Half-life about `1.5 hours`, increasing to `5 hours` in patients with anuria.",
      "Excreted in bile; only `5%` is excreted in the urine.",
      "Distributed widely in tissues except the central nervous system, and it **crosses the placenta**."
    ]},
    {t:"key", label:"Erythromycin clinical uses and dose", items:[
      "**Corynebacterial infections**: **diphtheria** and **erythrasma**.",
      "**Chlamydia**: **respiratory, neonatal, ocular and genital** infection.",
      "A substitute for staphylococcal and streptococcal infections among individuals who are allergic to penicillin.",
      "**Off-label use: gastroparesis.**",
      "**Dose**: stearate `0.25 to 0.5 g` every `6 hours`, or `40 mg/kg` per day for children; ethylsuccinate `0.4 to 0.8 g` every `6 hours`."
    ]},
    {t:"key", label:"Erythromycin adverse reactions {MK}", items:[
      "**Gastrointestinal intolerance**: **anorexia**, **nausea**, **vomiting**, **diarrhea**.",
      "**Acute cholestatic hepatitis** with the **older estolate formulation**.",
      "It is an **inhibitor of cytochrome P450 enzymes**, so it increases the concentration of azole antifungals, direct oral anticoagulants, warfarin, cyclosporine and methylprednisolone.",
      "It **increases serum digoxin concentration**."
    ]},
    {t:"key", label:"Clarithromycin {MK}", items:[
      "A **derivative of erythromycin**: the addition of a methyl group improves acid stability and oral absorption. It is **only available as an oral preparation**.",
      "It has a similar spectrum to erythromycin but is more active against Mycobacterium avium complex.",
      "Additional activity: Mycobacterium leprae, **Toxoplasma gondii**, **Haemophilus influenzae**. There is cross-resistance with erythromycin.",
      "**Longer half-life, `6 hours`**, allowing **less frequent dosing**.",
      "It **penetrates most tissue well**, is metabolized in the liver and partially excreted in the urine.",
      "Its major metabolite, 14-hydroxyclarithromycin, has antibacterial activity and is eliminated in the urine, and the drug has a **lower incidence of gastrointestinal intolerance**."
    ]},
    {t:"key", label:"Azithromycin {MK}", items:[
      "A 15-atom lactone macrolide ring compound with the addition of a methylated nitrogen.",
      "**Similar spectrum to clarithromycin**, but less active against staphylococci and streptococci and highly active against Chlamydia species.",
      "**Pharmacokinetics**: **rapidly absorbed and well tolerated orally**. Antacids containing aluminium and magnesium delay absorption and reduce peak serum concentrations. It penetrates most tissues except cerebrospinal fluid, and phagocytic cells. **Elimination half-life about 3 days.**",
      "**Dose**: chlamydial cervicitis and urethritis, `1 gram` as a single dose; community-acquired pneumonia, `500 mg` loading dose then `250 mg` once daily for 4 days.",
      "**Adverse reactions**: **QT interval prolongation**, which can predispose susceptible patients to arrhythmia and torsades de pointes. Importantly, azithromycin **does not inactivate cytochrome P450**."
    ]},
    {t:"table", title:"Ketolides and other macrolides", caption:"Fidaxomicin, telithromycin and solithromycin.", head:["Drug","Detail"], rows:[
      ["**Fidaxomicin**","An **18-ring macrocyclic antibiotic** with activity against Gram-positive aerobes and anaerobes and **no activity against Gram-negative bacteria**. It binds the sigma subunit of RNA polymerase, inhibiting transcription, is **minimally absorbed**, and is **mainly used for Clostridioides difficile infection**"],
      ["**Ketolides in general**","**Telithromycin** and **solithromycin** are **semisynthetic macrolide derivatives** with a 14-membered macrolide ring and a 3-keto group replacing the L-cladinose of erythromycin. They **bind the 50S ribosomal subunit** and are **active against Gram-positive cocci** such as Streptococcus pneumoniae, Streptococcus pyogenes and Staphylococcus aureus, plus **atypical organisms** such as **Mycoplasma** and **Chlamydia**, and **Haemophilus influenzae** and **Helicobacter pylori**"],
      ["**Telithromycin**","Historically approved for treatment of community-acquired pneumonia, but use has become severely limited due to serious hepatotoxicity. **Adverse effects**: **hepatotoxicity**, **QTc prolongation**, and it is **contraindicated in myasthenia gravis**"],
      ["**Solithromycin**","A fluoroketolide investigated for treatment of pneumonia and sexually transmitted infections. **Not FDA approved**"]
    ]}
  ]},
  { id:"m12-s11", n:"XI", title:"Lincosamides: Clindamycin", blocks:[
    {t:"key", label:"Clindamycin basics {MK}", items:[
      "It is a **primarily bacteriostatic inhibitor of protein synthesis**.",
      "Lincomycin is the original naturally occurring agent, and **clindamycin is the chlorine-substituted derivative**.",
      "It binds the 50S ribosomal subunit at a site similar to the erythromycin binding site, and inhibits bacterial protein synthesis by blocking formation of initiation complexes, aminoacyl-tRNA translocation, and peptide-chain elongation."
    ]},
    {t:"figure", slot:"m12-f13", caption:"Figure No. 13 Lincomycin and clindamycin, panel A the lincomycin structure and panel B the clindamycin structure, with dashed circles marking the sugar and proline-like portions and the chlorine substitution that distinguishes clindamycin."},
    {t:"key", label:"Clindamycin activity and resistance {MK}", items:[
      "**Major activity against Gram-positive aerobes and anaerobes.**",
      "**Sensitive**: **streptococci**, **staphylococci**, **pneumococci**, at `0.5 to 5 mcg/mL`.",
      "**Resistant**: **enterococci** and **Gram-negative aerobes**.",
      "There is **cross-reactive resistance with macrolides**.",
      "Resistance is due to mutation of the ribosomal receptor site, modification of the receptor by a constitutively expressed methylase, or enzymatic inactivation."
    ]},
    {t:"key", label:"Clindamycin pharmacokinetics", items:[
      "**`90%` protein-bound.**",
      "It penetrates most tissues well except the brain and cerebrospinal fluid.",
      "It penetrates abscesses and is actively taken up and concentrated by phagocytic cells.",
      "It is metabolized by the liver and excreted in the bile and urine.",
      "Half-life is `3 hours` in adults, increasing to `6 hours` in patients with anuria.",
      "**No renal adjustment is required.**"
    ]},
    {t:"key", label:"Clindamycin clinical uses {MK}", items:[
      "Skin and soft-tissue infections caused by streptococci and staphylococci.",
      "It is **active against MRSA**.",
      "**Toxic shock syndrome or necrotizing fasciitis**, given **with a beta-lactam**.",
      "Penetrating wounds of the abdomen and gut, infections of the female genital tract, **septic abortion**, **pelvic abscesses**, **pelvic inflammatory disease**, and **lung and periodontal abscesses**.",
      "An alternative to co-trimoxazole in moderate to severe Pneumocystis jirovecii pneumonia, given **with primaquine**, and in **toxoplasmosis of the brain**, given **with pyrimethamine**, in **AIDS**."
    ]},
    {t:"key", label:"Clindamycin adverse reactions {MK}", items:[
      "**Diarrhea**, **nausea**, **skin rashes**, **impaired liver function**, **neutropenia**.",
      "**Clostridium difficile associated colitis**, which is the reaction the drug is best known for."
    ]}
  ]},
  { id:"m12-s12", n:"XII", title:"Phenicols: Chloramphenicol", blocks:[
    {t:"key", label:"Phenicol basics {MK}", items:[
      "The agents are **chloramphenicol**, **thiamphenicol** and **florfenicol**.",
      "They are inhibitors of microbial protein synthesis and are **bacteriostatic against most susceptible organisms**.",
      "They reversibly bind the 50S ribosomal subunit, thereby inhibiting peptide bond formation.",
      "Chloramphenicol is a neutral, stable compound, soluble in alcohol but poorly soluble in water.",
      "It is broad-spectrum, active against both aerobic and anaerobic Gram-positive organisms at `1 to 10 mcg/mL` and **Gram-negative organisms** at `0.2 to 5 mcg/mL`, plus **rickettsiae**.",
      "It is bactericidal against Haemophilus influenzae, Neisseria meningitidis and Bacteroides.",
      "Clinically significant resistance is due to production of chloramphenicol acetyltransferase, a plasmid-encoded enzyme that inactivates the drug."
    ]},
    {t:"figure", slot:"m12-f14", caption:"Figure No. 14 Phenicols, the structures of chloramphenicol abbreviated CAP, florfenicol abbreviated FLF, and thiamphenicol abbreviated TAP, drawn side by side so the nitro, sulfone and chlorine substitutions can be compared."},
    {t:"key", label:"Chloramphenicol mechanism of action {MK}", items:[
      "It **enters bacterial cells readily by facilitated diffusion**.",
      "It **binds reversibly to the 50S subunit**.",
      "It blocks binding of aminoacyl-tRNA to the A, or acceptor, site.",
      "It **inhibits peptidyltransferase activity**.",
      "It **prevents peptide-bond formation and polypeptide elongation**.",
      "It also inhibits mitochondrial protein synthesis in mammalian cells, to which erythropoietic cells are particularly sensitive, which is the root of its marrow toxicity."
    ]},
    {t:"table", title:"Antimicrobial activity and resistance of the phenicols {MK}", caption:"Good, variable and poor or no activity.", head:["Good activity","Variable","Poor or no activity"], rows:[
      ["**Gram-negative**: **Neisseria meningitidis**, **Haemophilus influenzae**","**Enterobacterales**: **Escherichia coli**","**Gram-negative bacilli**: **Pseudomonas aeruginosa**"],
      ["**Gram-positive cocci**: **streptococci**, **Streptococcus pneumoniae**, **selected MSSA and MRSA**","Nothing further listed","Nothing further listed"],
      ["**Atypical bacteria**: **Rickettsia**, **Chlamydia**, **Mycoplasma**","Nothing further listed","Nothing further listed"],
      ["**Anaerobes**: **Bacteroides** species","Nothing further listed","Nothing further listed"]
    ]},
    {t:"key", label:"Chloramphenicol pharmacokinetics {MK}", items:[
      "**Available in parenteral and oral form**, and the parenteral form is a prodrug, chloramphenicol succinate.",
      "Dose `50 to 100 mg/kg` per day divided every `6 hours`, with the active form being `10%` of the total dose administered.",
      "Widely distributed to all tissues and body fluids including the central nervous system and cerebrospinal fluid, where the concentration in CSF is equal to serum concentration.",
      "Mostly inactivated by conjugation with glucuronic acid in the liver, or by reduction to inactive aryl amines.",
      "Inactive products are eliminated in the urine; active components are excreted in the bile and feces.",
      "**No renal or hepatic adjustment is needed.**",
      "Newborns less than 1 week old and preterm infants clear chloramphenicol inefficiently, so the dosage should be reduced to `25 mg/kg` per day."
    ]},
    {t:"key", label:"Chloramphenicol clinical uses", items:[
      "Use has decreased through the years due to potential toxicity and the availability of equally effective alternatives.",
      "Treatment of serious rickettsial infections such as typhus and Rocky Mountain spotted fever.",
      "An **alternative to beta-lactams for bacterial meningitis**."
    ]},
    {t:"key", label:"Chloramphenicol adverse effects {MK}", items:[
      "**Gastrointestinal disturbances in adults.**",
      "**Dose-related bone marrow suppression, which is reversible**, at a dose above `50 mg/kg` per day after 1 to 2 weeks.",
      "**Idiosyncratic reaction: aplastic anemia**, in 1 in 24,000 to 40,000 people, which is **irreversible and fatal**.",
      "Gray Baby Syndrome, at a dose above `50 mg/kg` per day: **vomiting**, **flaccidity**, **hypothermia**, **gray color**, **shock** and **vascular collapse**."
    ]}
  ]},
  { id:"m12-s13", n:"XIII", title:"Oxazolidinones and the Other 50S Agents", blocks:[
    {t:"key", label:"Oxazolidinone basics {MK}", items:[
      "The agents are **linezolid** and **tedizolid**, a newer class of synthetic protein synthesis inhibitors.",
      "They inhibit protein synthesis by preventing formation of the ribosome complex that initiates protein synthesis.",
      "They have a unique binding site: the 23S ribosomal RNA of the 50S subunit.",
      "They are **primarily bacteriostatic but bactericidal against streptococci**.",
      "They are active against Gram-positive organisms: **staphylococcus**, **streptococcus**, **enterococcus**, Gram-positive anaerobic cocci, **Gram-positive rods** and **Mycobacterium tuberculosis**.",
      "There is **no cross-resistance with other drug classes**, and resistance is caused by mutation of the linezolid binding site on 23S ribosomal RNA."
    ]},
    {t:"key", label:"Linezolid pharmacokinetics", items:[
      "Dose `600 mg` twice daily, oral or intravenous.",
      "**Well absorbed, `100%` bioavailable after oral administration**, which means the oral and intravenous doses are the same.",
      "**Half-life `4 to 6 hours`.**",
      "`30%` protein bound and well distributed across tissues including the central nervous system.",
      "Metabolized by oxidative metabolism, yielding two inactive metabolites.",
      "CSF concentrations reach `60 to 70%` of the serum level."
    ]},
    {t:"key", label:"Linezolid clinical uses and adverse effects {MK}", items:[
      "Approved for vancomycin-resistant Enterococcus faecium infections, healthcare-associated pneumonia, community-acquired pneumonia, and skin and soft tissue infections.",
      "**Off-label: multidrug-resistant tuberculosis and Nocardia.**",
      "**Adverse effects**: **reversible and mild thrombocytopenia**, in about `3%` when administered for more than 2 weeks, plus **anemia** and **neutropenia**.",
      "Also **optic and peripheral neuropathy**, **lactic acidosis**, and serotonin syndrome when co-administered with serotonergic drugs."
    ]},
    {t:"key", label:"Pleuromutilin: lefamulin", items:[
      "It **binds the 50S ribosome**.",
      "Its unique mechanism causes the binding pocket to close around the drug molecule, preventing bacterial transfer RNA from binding appropriately.",
      "Activity against Streptococcus pneumoniae, Haemophilus influenzae, Legionella, Mycoplasma and Chlamydophila.",
      "It lacks activity against Enterococcus faecalis, Pseudomonas aeruginosa and Acinetobacter baumannii.",
      "**Intravenous and oral**, with **`25%` bioavailability**, optimally absorbed in an unfed state.",
      "**`95 to 97%` protein bound** and excreted primarily through hepatic metabolism via the CYP3A4 enzyme pathway, with an **elimination half-life of `8 hours`**.",
      "Adverse effects: **infusion-site reactions** and **gastrointestinal disturbances** such as nausea and diarrhea."
    ]},
    {t:"key", label:"Streptogramins: quinupristin-dalfopristin", items:[
      "A combination of quinupristin, a streptogramin B, and dalfopristin, a streptogramin A.",
      "They inhibit protein synthesis by binding the 50S subunit.",
      "Approved for the treatment of infections caused by staphylococci or streptococci, and vancomycin-resistant Enterococcus faecium.",
      "**Rapidly bactericidal for most organisms.**",
      "Resistance is due to modification of the binding site, the MLS-B type resistance, enzymatic inactivation of dalfopristin, or efflux.",
      "Rapidly metabolized with half-lives of `0.85` and `0.7 hours`, and **eliminated by the fecal route**.",
      "Adjust doses for renal failure, hemodialysis, peritoneal dialysis and hepatic insufficiency.",
      "They **significantly inhibit CYP3A4**."
    ]}
  ]},
  { id:"m12-s14", n:"XIV", title:"Case in Point", blocks:[
    {t:"case", label:"Case in point", prompt:"A 20-year-old male medical student comes to the outpatient clinic because of one week of fever, headache, malaise and a persistent dry cough. The cough is bothersome but otherwise he does not look very sick. On examination his temperature is 38.2 degrees Celsius, respiratory rate is mildly elevated, and auscultation reveals only minimal crackles. His chest radiograph shows bilateral patchy interstitial infiltrates. Which finding in his history would be most relevant when selecting the antimicrobial? A. History of recurrent kidney stones. B. History of cardiac arrhythmia associated with a prolonged QT interval. C. History of tooth discoloration. D. Regular consumption of dairy products.", text:"The picture is **atypical or walking pneumonia**, where the **radiograph looks worse than the patient**. The agents of choice are a **macrolide** such as **azithromycin** or a **tetracycline** such as **doxycycline**. Each option maps onto one of those choices. B, a history of arrhythmia with a prolonged QT interval, is the finding that would **change the drug**, because azithromycin prolongs the QT interval and can precipitate torsades de pointes. **D, dairy consumption**, matters only to timing of a tetracycline dose, not to drug choice, because chelation can be avoided by separating the dose from the meal. **C, tooth discoloration**, records a past tetracycline effect rather than a present contraindication in an adult. **A, kidney stones**, is not relevant to either class."},
    {t:"note", label:"Source note", text:"The trans gives this case twice, once in shortened form in the middle of the 30S section and once in full at the end, and does not print its answer. The reasoning above follows the drug properties the module itself teaches."}
  ]}
  ],
  summary: [
    "A bacterial cell has multiple drug targets: cell wall, cell membrane, DNA, RNA, folate synthesis and protein synthesis.",
    "An example of a folate synthesis inhibitor is the sulfonamides.",
    "The bacterial ribosome is 70S, made of a 30S and a 50S subunit.",
    "30S plus 50S is not 80S because S is the Svedberg unit, which describes centrifuge behaviour and is not additive.",
    "The 30S subunit decodes the message in mRNA and the 50S subunit builds the protein.",
    "Protein synthesis runs DNA to RNA to protein, and the ribosome reads mRNA 5 prime to 3 prime while building the peptide N-terminus to C-terminus.",
    "The A site is the aminoacyl or acceptor site, the P site is the peptidyl site, and the E site is the exit site.",
    "Linezolid interferes with formation of the initiation complex.",
    "Peptidyl transferase activity sits on the 50S subunit, and chloramphenicol inhibits it.",
    "Macrolides interfere with translocation.",
    "The two 30S groups are tetracyclines and aminoglycosides, remembered as TrentA.",
    "Tetracyclines are broad-spectrum bacteriostatic inhibitors with a four-ring tetracyclic structure.",
    "Tetracyclines chelate divalent and trivalent cations: calcium, magnesium, iron and aluminium.",
    "Tigecycline is a glycylcycline from minocycline, eravacycline a fluorocycline analog of tigecycline, omadacycline an aminomethylcycline from minocycline.",
    "Tetracyclines block aminoacyl-tRNA from entering the A site, which is why they are bacteriostatic.",
    "Tetracyclines bind the 30S subunit reversibly, while aminoglycosides bind irreversibly.",
    "Tetracyclines have good activity against Gram-positive cocci, atypicals, spirochetes, Brucella, Vibrio, Yersinia and Campylobacter.",
    "Tetracyclines have poor or no activity against Pseudomonas and Proteus.",
    "Think of tetracycline as broad spectrum, excellent for atypicals, useful for spirochetes, but not a Pseudomonas drug.",
    "The primary mechanism of tetracycline resistance is the active transport efflux pump, Tet(AE) in Gram-negatives and Tet(K) in staphylococci.",
    "Ribosome protection by Tet(M) displaces tetracycline from the 30S ribosome.",
    "Tigecycline, eravacycline and omadacycline retain activity against both efflux and ribosome protection.",
    "Tetracycline is the drug of choice for primary and secondary syphilis, Rickettsia, Borrelia, Vibrio cholerae shedding, Helicobacter pylori ulcers, Anaplasma and Ehrlichia.",
    "Demeclocycline is used to treat SIADH.",
    "Doxycycline and minocycline have 90 to 100 percent oral bioavailability, tetracycline 60 to 70 percent, omadacycline 33 to 35 percent.",
    "Food does not significantly impair doxycycline and minocycline absorption, but dairy, antacids, supplements and bismuth do through chelation.",
    "Tetracycline CSF concentrations are only 10 to 25 percent of serum, so it is not a good central nervous system drug.",
    "Tetracyclines accumulate in bone, dentine and the enamel of developing teeth, causing tooth discoloration.",
    "Tetracyclines cross the placenta and appear in breast milk, so they are avoided in pregnancy and in children under 8.",
    "Tetracycline is short acting at 6 to 8 hours, demeclocycline intermediate at 12 hours, minocycline and doxycycline long at 16 to 18 hours.",
    "Tigecycline has the longest tetracycline half-life at 36 hours.",
    "Carbamazepine, phenytoin, barbiturates and chronic alcohol shorten the tetracycline half-life by half.",
    "Tetracycline is taken with a full glass of water, sitting upright for at least 30 minutes, to prevent esophagitis.",
    "Minocycline causes dizziness, vertigo and ataxia.",
    "Aminoglycosides are bactericidal inhibitors used mainly against aerobic Gram-negative infection.",
    "The aminoglycoside hexose ring is streptidine in streptomycin and 2-deoxystreptamine in the others.",
    "Drugs from Streptomyces end in -mycin and those from Micromonospora end in -micin.",
    "Aminoglycoside entry is passive diffusion, then oxygen-dependent active transport, then binding to the 30S subunit.",
    "Aminoglycosides have no activity against anaerobes because transport is oxygen-dependent.",
    "Synergistic killing means a beta-lactam or vancomycin breaks the wall so the aminoglycoside gets in faster.",
    "Aminoglycosides inhibit protein synthesis by blocking initiation, causing mRNA misreading, and breaking polysomes into nonfunctional monosomes.",
    "Misread proteins insert into the membrane, letting more drug in, which is why aminoglycosides are bactericidal.",
    "Tobramycin has the best Pseudomonas activity among the aminoglycosides.",
    "Amikacin and plazomicin retain activity against some multidrug-resistant Gram-negatives.",
    "Streptomycin and amikacin are used in combination regimens for tuberculosis.",
    "Paromomycin treats intestinal protozoa including Entamoeba histolytica.",
    "The three aminoglycoside resistance mechanisms are transferase enzyme inactivation, impaired entry through porin loss, and alteration of the 30S receptor.",
    "Transferase enzymes inactivate by adenylylation, acetylation or phosphorylation, and this is the principal type.",
    "Amikacin resists enzyme inactivation, so it works where other aminoglycosides fail.",
    "Gentamicin-resistant Gram-negative bacilli may remain susceptible to amikacin.",
    "Less than 1 percent of an oral aminoglycoside dose is absorbed from the intact gut.",
    "Intramuscular aminoglycoside peaks within 30 to 90 minutes.",
    "Inhaled tobramycin and amikacin treat chronic pulmonary infection in cystic fibrosis.",
    "Aminoglycoside volume of distribution is about 25 percent of lean body weight.",
    "Aminoglycosides concentrate in the renal cortex and the inner ear endolymph and perilymph, which is why they are nephrotoxic and ototoxic.",
    "Streptomycin and tobramycin cross the placenta and cause congenital hearing loss.",
    "Time-dependent killing asks how long the level stays above the MIC.",
    "Concentration-dependent killing asks how high the peak goes above the MIC.",
    "Aminoglycosides exhibit concentration-dependent killing and a post-antibiotic effect.",
    "The post-antibiotic effect means bacterial growth stays suppressed even after the level falls below the MIC.",
    "Once-daily or extended-interval dosing raises the peak and lengthens the drug-free interval, reducing toxicity.",
    "Aminoglycosides undergo minimal metabolism and are eliminated by glomerular filtration.",
    "Aminoglycoside half-life is 2 to 3 hours normally and up to 24 hours in severe renal impairment.",
    "Target aminoglycoside peak is 5 to 10 micrograms per milliliter and trough below 2, ideally below 1.",
    "A trough above 2 micrograms per milliliter predicts toxicity.",
    "Extended-interval dosing needs a creatinine clearance above 60 millilitres per minute.",
    "All aminoglycosides are ototoxic and nephrotoxic, and in very high doses they cause a curare-like reversible neuromuscular blockade.",
    "The earliest indication of aminoglycoside nephrotoxicity is a rising serum trough concentration.",
    "Aminoglycoside nephrotoxicity is often reversible, but ototoxicity tends to be irreversible.",
    "Toxicity rises with higher doses, therapy beyond 5 days, older age, renal impairment, loop diuretics, vancomycin, amphotericin B and cyclosporine.",
    "Cochlear damage gives vertigo, ataxia and loss of balance, while auditory damage gives tinnitus and high-frequency hearing loss.",
    "Auditory damage is linked to neomycin, kanamycin and amikacin.",
    "Vestibular damage is linked to streptomycin and gentamicin.",
    "Nephrotoxicity is linked to neomycin, tobramycin and gentamicin.",
    "Gentamicin is not preferred as monotherapy for pneumonia because of poor lung penetration and reduced activity in low oxygen and low pH.",
    "Gentamicin ototoxicity is partly genetically determined by point mutations in mitochondrial DNA in 1 to 5 percent of people.",
    "Streptomycin is a second-line antituberculosis agent at 15 milligrams per kilogram per day to a maximum of 1 gram.",
    "The most serious streptomycin adverse reaction is irreversible vestibular toxicity.",
    "Gentamicin is more active against Serratia than tobramycin is.",
    "Amikacin is a semisynthetic derivative of kanamycin and is particularly toxic to the auditory portion of cranial nerve eight.",
    "Netilmicin carries an extra ethyl group that protects it from enzymatic degradation.",
    "Neomycin is the number one cause of ototoxicity and nephrotoxicity, so it is limited to topical and oral use.",
    "Oral neomycin with an erythromycin base prepares the bowel for elective surgery.",
    "Kanamycin is the aminoglycoside associated with curare-like neuromuscular blockade after peritoneal instillation.",
    "Plazomicin is derived from sisomicin and is indicated only for complicated urinary tract infection.",
    "Plazomicin was noninferior to meropenem for complicated urinary tract infection including pyelonephritis.",
    "Spectinomycin is an aminocyclitol that lacks amino sugars and glycosidic bonds, used essentially only for Neisseria gonorrhoeae.",
    "Macrolides are bacteriostatic at usual doses and bactericidal at higher concentrations.",
    "Macrolides bind the 50S subunit near the peptidyltransferase center and block translocation.",
    "Erythromycin carries desosamine and cladinose on a 14-atom lactone ring.",
    "Clarithromycin adds a methyl group at position 6 and azithromycin adds a nitrogen to a 15-membered ring.",
    "Macrolide resistance is plasmid-encoded through efflux, esterase hydrolysis, or binding site modification.",
    "Macrolides cover atypicals, Gram-positive cocci and bacilli, Bordetella pertussis, Campylobacter and Helicobacter pylori.",
    "Macrolides have poor activity against enteric Gram-negative bacilli, most aerobic Gram-negatives, most anaerobes and Pseudomonas.",
    "Erythromycin is destroyed by stomach acid and must be enteric coated, and food interferes with its absorption.",
    "Erythromycin is excreted in bile with only 5 percent in urine.",
    "Erythromycin causes acute cholestatic hepatitis with the older estolate formulation.",
    "Erythromycin inhibits cytochrome P450 and raises digoxin, warfarin, cyclosporine and azole antifungal levels.",
    "Clarithromycin is more active against Mycobacterium avium complex and also covers Mycobacterium leprae and Toxoplasma gondii.",
    "The clarithromycin metabolite 14-hydroxyclarithromycin has antibacterial activity.",
    "Azithromycin has an elimination half-life of about 3 days and does not inactivate cytochrome P450.",
    "Azithromycin treats chlamydial cervicitis with a single 1 gram dose.",
    "Azithromycin prolongs the QT interval and can cause torsades de pointes.",
    "Fidaxomicin binds the sigma subunit of RNA polymerase and is used for Clostridioides difficile.",
    "Telithromycin use is severely limited by serious hepatotoxicity and it is contraindicated in myasthenia gravis.",
    "Clindamycin is the chlorine-substituted derivative of lincomycin and binds near the erythromycin site on the 50S subunit.",
    "Clindamycin blocks initiation complexes, aminoacyl-tRNA translocation and peptide-chain elongation.",
    "Clindamycin covers Gram-positive aerobes and anaerobes but not enterococci or Gram-negative aerobes.",
    "Clindamycin is 90 percent protein bound, penetrates abscesses, and needs no renal adjustment.",
    "Clindamycin treats toxic shock syndrome and necrotizing fasciitis with a beta-lactam.",
    "Clindamycin is best known for causing Clostridium difficile associated colitis.",
    "Chloramphenicol binds the 50S subunit reversibly and inhibits peptidyltransferase.",
    "Chloramphenicol also inhibits mitochondrial protein synthesis in mammalian cells, which erythropoietic cells feel most.",
    "Chloramphenicol resistance comes from plasmid-encoded chloramphenicol acetyltransferase.",
    "Chloramphenicol CSF concentration equals serum concentration.",
    "The parenteral form of chloramphenicol is the prodrug chloramphenicol succinate, and only 10 percent of the dose is active.",
    "Chloramphenicol causes dose-related reversible marrow suppression above 50 milligrams per kilogram per day.",
    "Chloramphenicol causes idiosyncratic irreversible fatal aplastic anemia in 1 in 24,000 to 40,000 people.",
    "Gray Baby Syndrome gives vomiting, flaccidity, hypothermia, gray colour, shock and vascular collapse.",
    "Newborns under 1 week and preterm infants need chloramphenicol reduced to 25 milligrams per kilogram per day.",
    "Linezolid and tedizolid bind 23S ribosomal RNA of the 50S subunit, a unique site with no cross-resistance.",
    "Linezolid is 100 percent bioavailable orally, so the oral and intravenous doses are the same at 600 milligrams twice daily.",
    "Linezolid treats vancomycin-resistant Enterococcus faecium, healthcare-associated and community-acquired pneumonia, and skin infections.",
    "Linezolid causes reversible thrombocytopenia after 2 weeks, optic and peripheral neuropathy, lactic acidosis and serotonin syndrome.",
    "Lefamulin closes its binding pocket around itself and blocks transfer RNA binding.",
    "Lefamulin is optimally absorbed in an unfed state and is cleared by CYP3A4 hepatic metabolism.",
    "Quinupristin-dalfopristin binds the 50S subunit, is rapidly bactericidal, and significantly inhibits CYP3A4."
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
  {q:"What is the composition of the bacterial ribosome?", lvl:1, opts:["An 80S ribosome made of a 40S and a 60S subunit as in humans", "A 50S ribosome made of two identical 25S subunits joined", "A 30S ribosome that associates directly with the mRNA alone", "A 70S ribosome made of a 30S and a 50S subunit"], a:3, r:"The bacterial ribosome is 70S, composed of a 30S and a 50S subunit (Sec. II)."},
  {q:"Why does 30S plus 50S not equal 80S?", lvl:1, opts:["The two subunits overlap and share about 10S of common structure", "Ten S units are lost when the two subunits bind one another", "The 70S value is measured in a different solvent from the subunits", "S is the Svedberg unit, which is not mathematical and cannot be added"], a:3, r:"The S refers to the Svedberg unit, which describes centrifuge behaviour (Sec. II)."},
  {q:"Which subunit decodes the message found in mRNA?", lvl:1, opts:["The 50S subunit, which is the larger of the two subunits", "Both subunits equally, each reading alternate codons in turn", "Neither subunit, because decoding is done by the tRNA alone", "The 30S subunit"], a:3, r:"30S reads the message; 50S manufactures the protein (Sec. II)."},
  {q:"What does the A site of the ribosome stand for?", lvl:1, opts:["Anticodon, the matching sequence carried on the transfer RNA", "Activation, where the amino acid is charged onto its tRNA", "Assembly, where the two ribosomal subunits first come together", "Aminoacyl or acceptor"], a:3, r:"The A site is the aminoacyl or acceptor site, where the charged tRNA enters (Sec. II)."},
  {q:"Which site holds the tRNA carrying the growing peptide chain?", lvl:1, opts:["The A site, where the incoming charged tRNA first enters", "The E site, through which the empty transfer RNA departs", "The P site", "The peptidyltransferase center of the 50S subunit itself"], a:2, r:"The P site is the peptidyl site (Sec. II)."},
  {q:"Which drug interferes with formation of the initiation complex?", lvl:1, opts:["Chloramphenicol, which instead inhibits peptidyl transferase", "Azithromycin, which instead interferes with translocation", "Tetracycline, which instead blocks entry into the A site", "Linezolid"], a:3, r:"Linezolid interferes with formation of the initiation complex (Sec. II)."},
  {q:"Which enzyme activity forms the peptide bond, and which subunit carries it?", lvl:1, opts:["Peptidyl transferase, carried on the 30S subunit instead", "Aminoacyl synthetase, carried on the 30S subunit instead", "Translocase, which is carried on the 70S complex as a whole", "Peptidyl transferase, carried on the 50S subunit"], a:3, r:"Peptidyl transferase activity is associated with the 50S subunit (Sec. II)."},
  {q:"Which drug inhibits peptidyl transferase?", lvl:1, opts:["Chloramphenicol", "Linezolid, which instead blocks the initiation complex", "Clarithromycin, which instead interferes with translocation", "Gentamicin, which instead causes misreading of the mRNA"], a:0, r:"**Chloramphenicol inhibits this peptidyl transferase** (Sec. II)."},
  {q:"Which process do the macrolides interfere with?", lvl:1, opts:["Initiation, by preventing the ribosome complex from forming", "Translocation", "Entry of aminoacyl-tRNA into the A site of the complex", "Peptide bond formation at the peptidyltransferase center"], a:1, r:"Macrolides interfere with translocation (Sec. II)."},
  {q:"In which direction does the ribosome read mRNA?", lvl:1, opts:["3 prime to 5 prime, the direction of DNA template reading", "From the middle outward in both directions at the same time", "5 prime to 3 prime", "From the stop codon backward toward the start codon site"], a:2, r:"The ribosome reads mRNA in the 5 prime to 3 prime direction (Sec. II)."},
  {q:"Which two groups act on the 30S subunit?", lvl:1, opts:["Macrolides and lincosamides, which act on the 50S subunit", "Tetracyclines and aminoglycosides", "Phenicols and oxazolidinones, which act on the 50S subunit", "Pleuromutilins and streptogramins, which bind the 50S subunit"], a:1, r:"The 2 major groups are tetracycline and aminoglycoside, remembered as **TrentA** (Sec. III)."},
  {q:"What structure characterizes the tetracyclines?", lvl:1, opts:["A macrocyclic lactone ring with attached deoxy sugars", "A four-ring tetracyclic structure", "A hexose aminocyclitol ring with amino sugars attached", "An oxazolidinone ring binding 23S ribosomal RNA directly"], a:1, r:"They are **characterized by a four-ring tetracyclic structure** (Sec. III)."},
  {q:"Which cations do the tetracyclines chelate?", lvl:1, opts:["Sodium, potassium, chloride and bicarbonate ions in plasma", "Only ferrous iron, which is why dairy products are permitted", "Calcium, magnesium, iron and aluminium", "Only calcium, which is why antacids may be taken with them"], a:2, r:"They chelate divalent cations and aluminium (Sec. III)."},
  {q:"Tigecycline belongs to which tetracycline subclass?", lvl:1, opts:["Glycylcycline", "Fluorocycline, which is the class of eravacycline instead", "Aminomethylcycline, which is the class of omadacycline", "Aminocyclitol, which is the class of spectinomycin instead"], a:0, r:"Tigecycline is a glycylcycline semisynthetically derived from minocycline (Sec. III)."},
  {q:"Eravacycline is a structural analog of which drug?", lvl:1, opts:["Minocycline, from which omadacycline is instead derived", "Doxycycline, the long-acting oral tetracycline preparation", "Tigecycline", "Demeclocycline, the intermediate-acting tetracycline agent"], a:2, r:"Eravacycline is a fluorocycline structural analog of tigecycline (Sec. III)."},
  {q:"Where do tetracyclines block protein synthesis?", lvl:1, opts:["They block aminoacyl-tRNA from entering the A site", "They block the peptidyltransferase center on the 50S subunit", "They block translocation of peptidyl-tRNA along the mRNA", "They block formation of the initiation complex altogether"], a:0, r:"They block aminoacyl-tRNA from entering the A site of the mRNA-ribosome complex (Sec. III)."},
  {q:"Why are tetracyclines bacteriostatic rather than bactericidal?", lvl:1, opts:["They cannot enter the bacterial cell in sufficient quantity", "Their binding to the 30S subunit is reversible", "They act only on the 50S subunit and leave the 30S intact", "They inhibit mitochondrial rather than bacterial ribosomes"], a:1, r:"The binding is **reversible**, unlike the irreversible aminoglycoside binding (Sec. III, V)."},
  {q:"Which organism do tetracyclines have poor or no activity against?", lvl:1, opts:["Streptococcus pneumoniae in a community acquired infection", "Pseudomonas aeruginosa", "Rickettsia species in Rocky Mountain spotted fever cases", "Borrelia burgdorferi in a case of early Lyme disease"], a:1, r:"Tetracyclines have poor or no activity against Pseudomonas (Sec. III)."},
  {q:"Which group should come to mind immediately when asked what tetracycline covers?", lvl:1, opts:["The atypical organisms", "The enteric Gram-negative bacilli such as Escherichia coli", "The anaerobes including the Bacteroides fragilis group", "The non-fermenters such as Acinetobacter and Burkholderia"], a:0, r:"Atypicals and spirochetes are the two highlighted groups (Sec. III)."},
  {q:"What is the primary mechanism of tetracycline resistance?", lvl:1, opts:["Ribosome protection proteins that displace the bound drug", "Enzymatic inactivation that chemically modifies the drug", "An active transport efflux pump that keeps the drug out", "Mutation of the 23S ribosomal RNA binding site on the 50S"], a:2, r:"The **active transport pump** is the primary mechanism (Sec. IV)."},
  {q:"Which gene causes efflux-mediated tetracycline resistance in staphylococci?", lvl:1, opts:["Tet(M), which instead encodes a ribosome protection protein", "Tet(K)", "Tet(AE), which is instead found in Gram-negative bacteria", "The chloramphenicol acetyltransferase gene on a plasmid"], a:1, r:"**Tet(K) in staphylococci**, with **Tet(AE)** in Gram-negatives (Sec. IV)."},
  {q:"Which gene causes ribosome protection in Gram-positive bacteria?", lvl:1, opts:["Tet(K), which instead encodes an efflux pump in staphylococci", "Tet(AE), which instead encodes efflux in Gram-negative bacteria", "The plasmid-encoded esterase that hydrolyzes the macrolides", "Tet(M)"], a:3, r:"**Tet(M) expressed by Gram-positive bacteria** (Sec. IV)."},
  {q:"Which tetracyclines retain activity against both efflux and ribosome protection?", lvl:1, opts:["Tetracycline, doxycycline and minocycline taken together", "Tigecycline, eravacycline and omadacycline", "Demeclocycline alone, because of its SIADH indication", "None of them, because resistance is complete once acquired"], a:1, r:"The three newer derivatives retain activity (Sec. IV)."},
  {q:"Tetracycline is the drug of choice for which spirochete?", lvl:1, opts:["Leptospira interrogans in a case of severe leptospirosis", "Treponema pallidum in primary and secondary syphilis", "Pseudomonas aeruginosa in a ventilated intensive care patient", "Enterococcus faecium in a vancomycin-resistant bloodstream case"], a:1, r:"**Treponema pallidum, primary and secondary syphilis** (Sec. IV)."},
  {q:"Which tetracycline is used to treat SIADH?", lvl:1, opts:["Demeclocycline", "Doxycycline, the usual long-acting oral tetracycline agent", "Tigecycline, which is reserved for resistant organisms", "Omadacycline, the newest aminomethylcycline derivative"], a:0, r:"Treatment of SIADH with demeclocycline (Sec. IV)."},
  {q:"Which tetracyclines have 90 to 100 percent oral bioavailability?", lvl:1, opts:["Doxycycline and minocycline", "Tetracycline and demeclocycline taken on an empty stomach", "Tigecycline and eravacycline, which are given intravenously", "Omadacycline alone, at about one third of the dose absorbed"], a:0, r:"**Doxycycline and minocycline `90 to 100%`** (Sec. IV)."},
  {q:"Why are tigecycline and eravacycline given intravenously?", lvl:1, opts:["They are destroyed by hepatic first-pass metabolism entirely", "They chelate so strongly that no oral formulation is stable", "They are poorly absorbed orally", "They must reach the cerebrospinal fluid, which oral dosing cannot"], a:2, r:"**Tigecycline and eravacycline are poorly absorbed orally** (Sec. IV)."},
  {q:"How is omadacycline taken in relation to food?", lvl:1, opts:["With food, because absorption is improved by a fatty meal", "Immediately before meals to reduce gastric irritation", "4 hours after and 2 hours before any food or liquid", "At any time, because food has no effect on its absorption"], a:2, r:"**Food interferes with its absorption** (Sec. IV)."},
  {q:"What proportion of serum concentration do tetracyclines reach in the CSF?", lvl:1, opts:["`10 to 25%`", "`60 to 70%`, which is the figure for linezolid instead", "Equal to serum concentration, as with chloramphenicol", "`90 to 100%`, which is the oral bioavailability figure"], a:0, r:"CSF concentrations are `10 to 25%` of serum, so it is not a good CNS drug (Sec. IV)."},
  {q:"Why do tetracyclines accumulate in developing teeth and bone?", lvl:1, opts:["They are actively transported by osteoblasts into the matrix", "They are highly lipid soluble and dissolve in the bone marrow", "They bind and chelate calcium", "They are concentrated there by phagocytic cells of the marrow"], a:2, r:"Primarily because they bind and chelate calcium (Sec. IV)."},
  {q:"Which tetracycline has the longest half-life?", lvl:1, opts:["Tetracycline, at `6 to 8 hours` as the short-acting agent", "Demeclocycline, at `12 hours` as the intermediate agent", "Tigecycline, at `36 hours`", "Doxycycline, at `16 to 18 hours` as a long-acting agent"], a:2, r:"**Tigecycline `36 hours`** (Sec. IV)."},
  {q:"Which drugs shorten the tetracycline half-life by 50 percent?", lvl:1, opts:["Antacids, dairy products, iron supplements and bismuth salts", "Rifampin alone, which induces the CYP3A4 enzyme pathway", "Probenecid, which competes for renal tubular secretion", "Carbamazepine, phenytoin, barbiturates and chronic alcohol"], a:3, r:"The four listed **shorten the half-life by `50%`** (Sec. IV)."},
  {q:"What instruction prevents tetracycline-induced esophagitis?", lvl:1, opts:["Take lying down so the tablet passes quickly into the stomach", "Take with a full glass of water and stay upright `30 minutes`", "Take with milk, which coats and protects the esophagus", "Take with an antacid to neutralize the drug's own acidity"], a:1, r:"From the adverse reactions table (Sec. IV)."},
  {q:"Which tetracycline causes dizziness, vertigo and ataxia?", lvl:1, opts:["Tigecycline, which instead causes vomiting most prominently", "Demeclocycline, which instead causes renal tubular acidosis", "Minocycline", "Doxycycline, which instead causes photosensitivity reactions"], a:2, r:"**Dizziness, vertigo and ataxia with minocycline** (Sec. IV)."},
  {q:"Below what age should tetracyclines not be given for long periods?", lvl:1, opts:["2 years, the age at which the deciduous teeth are complete", "18 years, when skeletal growth has usually finished", "1 week of age, the limit that applies to chloramphenicol", "8 years"], a:3, r:"Not for long periods to children younger than 8 years (Sec. IV)."},
  {q:"Are aminoglycosides bactericidal or bacteriostatic?", lvl:1, opts:["Bacteriostatic, in the same way as the tetracyclines are", "Bactericidal", "Bacteriostatic at low dose and bacteriostatic at high dose", "Neither, because they only prevent bacterial adhesion"], a:1, r:"They are **bactericidal inhibitors of protein synthesis** (Sec. V)."},
  {q:"Which hexose ring does streptomycin carry?", lvl:1, opts:["Streptidine", "2-deoxystreptamine, which the other aminoglycosides carry", "A macrocyclic lactone ring with two attached deoxy sugars", "A four-ring tetracyclic nucleus with hydroxyl substitutions"], a:0, r:"**Streptidine in streptomycin, 2-deoxystreptamine in the others** (Sec. V)."},
  {q:"Which suffix marks an aminoglycoside derived from Micromonospora?", lvl:1, opts:["-micin", "-mycin, which instead marks the Streptomyces derivatives", "-cycline, which instead marks the tetracycline family", "-oxacin, which instead marks the fluoroquinolone family"], a:0, r:"Micromonospora gives -micin, as in gentamicin (Sec. V)."},
  {q:"What are the three steps of aminoglycoside entry into a bacterium?", lvl:1, opts:["Active transport, passive diffusion, then binding the 50S subunit", "Facilitated diffusion, chelation, then binding 23S ribosomal RNA", "Passive diffusion, active transport, then binding the 30S subunit", "Endocytosis, lysosomal escape, then binding the peptidyl site"], a:2, r:"Passive diffusion, active transport, then binding the 30S subunit (Sec. V)."},
  {q:"Why do aminoglycosides have no activity against anaerobes?", lvl:1, opts:["Anaerobes lack a 30S ribosomal subunit for the drug to bind", "Anaerobes produce an enzyme that inactivates every aminoglycoside", "Their outer membrane porins are absent in anaerobic organisms", "Their active transport is an oxygen-dependent process"], a:3, r:"Transport is coupled to an electron transport chain, an oxygen-dependent process (Sec. V)."},
  {q:"What does synergistic killing mean for the aminoglycosides?", lvl:1, opts:["Two aminoglycosides given together kill faster than one alone", "The combined effect is greater than the sum of each drug alone", "The drug kills and then prevents regrowth for several hours", "One drug raises the serum level of the other by blocking excretion"], a:1, r:"The killing effect of the combination is more than additive (Sec. V)."},
  {q:"Which drugs are combined with aminoglycosides to enhance entry?", lvl:1, opts:["Macrolides or lincosamides, the other protein synthesis drugs", "Sulfonamides or trimethoprim, the folate pathway inhibitors", "Fluoroquinolones or metronidazole, the DNA-active agents", "Beta-lactams or vancomycin, the cell wall-active agents"], a:3, r:"Entry is enhanced by combining with a cell wall-active drug (Sec. V)."},
  {q:"Which is NOT one of the three ways aminoglycosides inhibit protein synthesis?", lvl:1, opts:["Interference with the initiation complex of peptide formation", "Inhibition of peptidyl transferase on the 50S subunit", "Misreading of mRNA with incorporation of wrong amino acids", "Breakup of polysomes into nonfunctional monosomes"], a:1, r:"Peptidyl transferase inhibition belongs to **chloramphenicol** (Sec. V, XII)."},
  {q:"Why are aminoglycosides bactericidal while tetracyclines are not?", lvl:1, opts:["They reach far higher intracellular concentrations than tetracyclines", "They act on the 50S subunit as well as on the 30S subunit", "Their binding is irreversible, and misread proteins wreck the membrane", "They inhibit cell wall synthesis in addition to protein synthesis"], a:2, r:"Irreversible binding, plus the membrane damage loop (Sec. V)."},
  {q:"Which aminoglycoside has the best Pseudomonas activity?", lvl:1, opts:["Gentamicin, which is instead more active against Serratia", "Streptomycin, which is used mainly for mycobacterial disease", "Paromomycin, which is used for intestinal protozoal infection", "Tobramycin"], a:3, r:"**Tobramycin has good activity against Pseudomonas** (Sec. VI)."},
  {q:"Which aminoglycosides are used in tuberculosis regimens?", lvl:1, opts:["Gentamicin and tobramycin, the serious systemic infection pair", "Streptomycin and amikacin", "Neomycin and paromomycin, the two poorly absorbed agents", "Plazomicin and spectinomycin, the two newest of the group"], a:1, r:"**Streptomycin and amikacin** as part of combination regimens (Sec. VI)."},
  {q:"Which aminoglycoside treats intestinal protozoa?", lvl:1, opts:["Paromomycin", "Amikacin, which is used in multidrug-resistant tuberculosis", "Tobramycin, which is inhaled in cystic fibrosis patients", "Plazomicin, which treats complicated urinary tract infection"], a:0, r:"**Paromomycin** for **Entamoeba histolytica** and others (Sec. VI)."},
  {q:"What is the principal aminoglycoside resistance mechanism?", lvl:1, opts:["Impaired entry through mutation or deletion of porin protein", "Deletion or alteration of the receptor protein on the 30S subunit", "Replacement of the terminal D-alanine of the wall with D-lactate", "Transferase enzymes that adenylylate, acetylate or phosphorylate"], a:3, r:"Transferase enzyme production is the principal type (Sec. VI)."},
  {q:"Why does amikacin work when other aminoglycosides fail?", lvl:1, opts:["It is the only aminoglycoside that can be absorbed orally", "It binds the 50S subunit rather than the 30S subunit", "It is actively transported even under anaerobic conditions", "Its structure makes it less susceptible to enzyme inactivation"], a:3, r:"Amikacin's structure makes it less susceptible to enzyme inactivation (Sec. VI)."},
  {q:"How much of an oral aminoglycoside dose is absorbed from the intact gut?", lvl:1, opts:["About `25%`, roughly the figure for the newest agents", "About `60 to 70%`, the oral bioavailability of tetracycline", "About `100%`, which is the figure for oral linezolid instead", "Less than `1%`"], a:3, r:"Less than `1%` of a dose is absorbed after oral administration (Sec. VII)."},
  {q:"When does an intramuscular aminoglycoside reach peak concentration?", lvl:1, opts:["Within `5 minutes`, as with an intravenous bolus injection", "After `3 days`, matching the azithromycin half-life figure", "Within `30 to 90 minutes`", "After `12 to 24 hours`, as with a depot penicillin injection"], a:2, r:"**Peak concentration within `30 to 90 minutes`** (Sec. VII)."},
  {q:"What is the aminoglycoside volume of distribution?", lvl:1, opts:["About `25%` of total body weight including adipose tissue", "About `25%` of lean body weight", "About `70%` of total body water, as for a lipophilic drug", "About `10%` of lean body weight, confined to plasma alone"], a:1, r:"**About `25%` of lean body weight** (Sec. VII)."},
  {q:"Where do aminoglycosides reach their highest concentrations?", lvl:1, opts:["Adipose tissue and the central nervous system compartment", "The liver and the biliary tree, where they are concentrated", "The cerebrospinal fluid, which equals the serum concentration", "The renal cortex and the inner ear"], a:3, r:"Renal cortex and inner ear endolymph and perilymph, the two toxicity sites (Sec. VII)."},
  {q:"Which killing pattern do the aminoglycosides exhibit?", lvl:1, opts:["Concentration-dependent killing", "Time-dependent killing, as the beta-lactams exhibit instead", "Neither, because they are bacteriostatic at every dose used", "Both equally, which is why the dosing interval does not matter"], a:0, r:"**Aminoglycosides exhibit concentration-dependent killing** (Sec. VII)."},
  {q:"What does the post-antibiotic effect mean?", lvl:1, opts:["The drug keeps killing only while the level stays above the MIC", "The drug continues to be absorbed after the course has ended", "Growth stays suppressed even after the level falls below the MIC", "The organism regrows faster once the antibiotic is stopped"], a:2, r:"Bacterial growth remains suppressed below the MIC (Sec. VII)."},
  {q:"Why is once-daily aminoglycoside dosing preferred?", lvl:1, opts:["A smaller total daily dose reduces the risk of nephrotoxicity", "It keeps the concentration above the MIC for the whole day", "A larger dose raises the peak and gives a safer drug-free interval", "It avoids the need to measure trough concentrations at all"], a:2, r:"Higher peak plus the **post-antibiotic effect**, with reduced toxicity (Sec. VII)."},
  {q:"How are aminoglycosides eliminated?", lvl:1, opts:["Primarily through glomerular filtration, largely unchanged", "By hepatic conjugation with glucuronic acid, then biliary excretion", "By oxidative metabolism to two inactive metabolites", "By the fecal route after rapid hepatic metabolism"], a:0, r:"Minimal metabolism, eliminated through glomerular filtration (Sec. VII)."},
  {q:"What is the aminoglycoside half-life in normal renal function?", lvl:1, opts:["`24 hours`, which is the figure in severe renal impairment", "`2 to 3 hours`", "`4 to 6 hours`, which is the linezolid half-life instead", "About 3 days, which is the azithromycin half-life instead"], a:1, r:"`2 to 3 hours`, markedly prolonged in severe renal impairment (Sec. VII)."},
  {q:"What aminoglycoside trough concentration predicts toxicity?", lvl:1, opts:["Above `10 mcg/mL`, which is the upper peak target instead", "Above `20 mcg/mL`, which is the vancomycin trough ceiling", "Above `0.2 mcg/mL`, which is a benzathine penicillin level", "Above `2 mcg/mL`"], a:3, r:"A trough above `2 mcg/mL` is predictive of toxicity (Sec. VII)."},
  {q:"What creatinine clearance is needed for extended-interval dosing?", lvl:1, opts:["Above `60 mL/min`", "Above `30 mL/min`, below which dialysis becomes necessary", "Above `90 mL/min`, meaning entirely normal renal function", "Any value, because extended-interval dosing is always safer"], a:0, r:"**Creatinine clearance above `60 mL/min`** (Sec. VII)."},
  {q:"Which toxicity do all aminoglycosides share?", lvl:1, opts:["Hepatotoxicity with a cholestatic pattern on liver testing", "Bone marrow suppression progressing to aplastic anemia", "Both ototoxicity and nephrotoxicity", "Clostridioides difficile associated colitis after prolonged use"], a:2, r:"**All aminoglycosides are ototoxic and nephrotoxic** (Sec. VIII)."},
  {q:"What is the earliest indication of aminoglycoside nephrotoxicity?", lvl:1, opts:["An increase in serum trough concentration", "A fall in the measured peak concentration after each dose", "The onset of tinnitus and high-frequency hearing loss", "A rise in the serum aminotransferases and bilirubin"], a:0, r:"Earliest indication: increase in serum trough concentration (Sec. VIII)."},
  {q:"Which aminoglycoside toxicity tends to be irreversible?", lvl:1, opts:["Nephrotoxicity, which never recovers once creatinine has risen", "The curare-like neuromuscular blockade seen at high doses", "Ototoxicity", "Both equally, which is why therapy is limited to 5 days"], a:2, r:"**Ototoxicity tends to be irreversible**, nephrotoxicity is often reversible (Sec. VIII)."},
  {q:"Beyond what duration of therapy does aminoglycoside toxicity risk rise?", lvl:1, opts:["More than 2 weeks, as with linezolid thrombocytopenia", "More than 24 hours of continuous intravenous infusion", "More than 5 days", "More than 3 weeks, matching the benzathine dosing interval"], a:2, r:"Longer duration of therapy, more than 5 days (Sec. VIII)."},
  {q:"Which drugs increase aminoglycoside nephrotoxicity?", lvl:1, opts:["Beta-lactams, which are given with them for synergistic killing", "Loop diuretics, vancomycin, amphotericin B and cyclosporine", "Macrolides, which inhibit cytochrome P450 enzyme activity", "Antacids and iron supplements, through drug chelation"], a:1, r:"The four listed under **factors that increase toxicity** (Sec. VIII)."},
  {q:"Which manifestations follow cochlear and vestibular damage?", lvl:1, opts:["Tinnitus and high-frequency hearing loss, which are auditory", "Vertigo, ataxia and loss of balance", "Rising creatinine and a falling glomerular filtration rate", "Respiratory paralysis from a curare-like neuromuscular block"], a:1, r:"Vestibular: vertigo, ataxia, loss of balance (Sec. VIII)."},
  {q:"Which aminoglycosides are linked to auditory damage?", lvl:1, opts:["Streptomycin and gentamicin, which cause vestibular damage", "Neomycin, kanamycin and amikacin", "Tobramycin and gentamicin, which cause nephrotoxicity", "Plazomicin and spectinomycin, the two newest of the class"], a:1, r:"**Auditory damage: neomycin, kanamycin, amikacin** (Sec. VIII)."},
  {q:"Which aminoglycosides are linked to vestibular damage?", lvl:1, opts:["Neomycin, kanamycin and amikacin, which affect hearing", "Tobramycin and amikacin, the two inhaled preparations", "Paromomycin and neomycin, the two poorly absorbed agents", "Streptomycin and gentamicin"], a:3, r:"Vestibular damage: streptomycin and gentamicin (Sec. VIII)."},
  {q:"Why is gentamicin not preferred as monotherapy for pneumonia?", lvl:1, opts:["It has no activity against any respiratory pathogen at all", "Poor lung penetration and reduced activity in low oxygen and low pH", "It is inactivated by pulmonary surfactant in the alveolar space", "It can only be given orally, and so never reaches the lungs"], a:1, r:"From gentamicin's **main role** (Sec. IX)."},
  {q:"Gentamicin-resistant Gram-negative bacilli may remain susceptible to which drug?", lvl:1, opts:["Tobramycin, which is cross-resistant with gentamicin", "Amikacin", "Neomycin, which is limited to topical and oral use only", "Streptomycin, which has the highest resistance rates of all"], a:1, r:"The **resistance pearl** of gentamicin (Sec. IX)."},
  {q:"What is the most serious streptomycin adverse reaction?", lvl:1, opts:["Nephrotoxicity, which recovers once the drug is stopped", "Aplastic anemia, which is idiosyncratic and usually fatal", "Vestibular toxicity, which is irreversible", "Gray Baby Syndrome in newborns and preterm infants"], a:2, r:"Most serious: vestibular toxicity, irreversible (Sec. IX)."},
  {q:"What does streptomycin cause in pregnancy?", lvl:1, opts:["Tooth discoloration and inhibited bone growth in the fetus", "Deafness in the newborn, meaning congenital hearing loss", "Gray Baby Syndrome with shock and vascular collapse", "Neural tube defects through folate pathway inhibition"], a:1, r:"In pregnancy it may cause deafness in the newborn (Sec. IX)."},
  {q:"Which organism is gentamicin more active against than tobramycin?", lvl:1, opts:["Serratia", "Pseudomonas aeruginosa, against which tobramycin is better", "Mycobacterium tuberculosis, treated by streptomycin instead", "Entamoeba histolytica, treated by paromomycin instead"], a:0, r:"Gentamicin is more active against Serratia than tobramycin (Sec. IX)."},
  {q:"Amikacin is a semisynthetic derivative of which drug?", lvl:1, opts:["Sisomicin, from which plazomicin is instead derived", "Gentamicin, to which netilmicin is instead structurally related", "Streptomycin, the oldest member of the aminoglycoside class", "Kanamycin"], a:3, r:"A semisynthetic derivative of kanamycin, making it less toxic (Sec. IX)."},
  {q:"Which cranial nerve portion is amikacin particularly toxic to?", lvl:1, opts:["The vestibular portion of cranial nerve VIII specifically", "The optic nerve, as with prolonged linezolid treatment", "The auditory portion of cranial nerve VIII", "The facial nerve, causing a lower motor neuron palsy"], a:2, r:"Particularly toxic to the auditory portion of cranial nerve VIII (Sec. IX)."},
  {q:"Why is neomycin limited to topical and oral use?", lvl:1, opts:["It is the number one cause of ototoxicity and nephrotoxicity", "It is completely destroyed by plasma esterases within minutes", "It has no systemic antibacterial activity whatever the route", "It chelates calcium and would stain the developing teeth"], a:0, r:"It is **generally not used systemically** for that reason (Sec. IX)."},
  {q:"Which aminoglycoside may cause curare-like neuromuscular blockade after peritoneal instillation?", lvl:1, opts:["Paromomycin, which is used for intestinal protozoal infection", "Plazomicin, which treats complicated urinary tract infection", "Spectinomycin, which is used only for Neisseria gonorrhoeae", "Kanamycin"], a:3, r:"Kanamycin in high doses, after sudden absorption from the peritoneal cavity (Sec. IX)."},
  {q:"What is plazomicin derived from?", lvl:1, opts:["Sisomicin, which is no longer available", "Kanamycin, from which amikacin is instead derived", "Minocycline, from which tigecycline is instead derived", "Lincomycin, from which clindamycin is instead derived"], a:0, r:"A **synthetic molecule derived from sisomicin** (Sec. IX)."},
  {q:"What is plazomicin's only indication?", lvl:1, opts:["Multidrug-resistant tuberculosis in combination regimens", "Complicated urinary tract infections", "Pseudomonas pneumonia complicating cystic fibrosis", "Intestinal amoebiasis caused by Entamoeba histolytica"], a:1, r:"It is only indicated for complicated urinary tract infections (Sec. IX)."},
  {q:"What distinguishes spectinomycin structurally from the aminoglycosides?", lvl:1, opts:["It lacks amino sugars and glycosidic bonds", "It carries a macrocyclic lactone ring instead of a hexose ring", "It has four fused rings rather than a single hexose ring", "It binds the 50S subunit rather than the 30S subunit"], a:0, r:"An aminocyclitol that lacks amino sugars and glycosidic bonds (Sec. IX)."},
  {q:"What is spectinomycin's clinical use essentially limited to?", lvl:1, opts:["Pseudomonas aeruginosa in hospital acquired pneumonia", "Mycobacterium tuberculosis in resistant disease regimens", "Clostridioides difficile colitis after antibiotic exposure", "Neisseria gonorrhoeae"], a:3, r:"Clinical use is essentially limited to Neisseria gonorrhoeae (Sec. IX)."},
  {q:"Where do macrolides bind?", lvl:1, opts:["The 30S subunit at the acceptor site of the mRNA complex", "The 23S ribosomal RNA at a site unique to this class", "The sigma subunit of bacterial RNA polymerase itself", "The 50S subunit near the peptidyltransferase center"], a:3, r:"They reversibly bind the 50S ribosomal subunit near the peptidyltransferase center (Sec. X)."},
  {q:"What two sugars does erythromycin carry?", lvl:1, opts:["Glucose and galactose joined by a glycosidic linkage", "Desosamine and cladinose", "Streptidine and 2-deoxystreptamine on a hexose ring", "Two amino sugars attached to an aminocyclitol ring"], a:1, r:"**Two sugar moieties, desosamine and cladinose** (Sec. X)."},
  {q:"How does clarithromycin differ structurally from erythromycin?", lvl:1, opts:["A methylated hydroxyl group at position 6", "A nitrogen inserted into a 15-membered lactone ring", "A 3-keto group replacing the L-cladinose of erythromycin", "A chlorine substitution on the proline-like ring portion"], a:0, r:"Clarithromycin: methylated hydroxyl group at position 6 (Sec. X)."},
  {q:"How does azithromycin differ structurally from erythromycin?", lvl:1, opts:["A methylated hydroxyl group added at ring position 6", "A 3-keto group replacing the L-cladinose of erythromycin", "An additional ethyl group at the 1-imino position", "A nitrogen inserted into the 15-membered lactone ring"], a:3, r:"Azithromycin: nitrogen inserted into the 15-membered lactone ring (Sec. X)."},
  {q:"Which is NOT a mechanism of macrolide resistance?", lvl:1, opts:["Replacement of the terminal D-alanine with D-lactate", "Reduced membrane permeability or active drug efflux", "Production by Enterobacterales of hydrolyzing esterases", "Modification of the binding site, or ribosomal protection"], a:0, r:"D-lactate substitution is **vancomycin** resistance (Sec. X)."},
  {q:"Why must erythromycin be enteric coated?", lvl:1, opts:["It causes severe gastric irritation without a protective coat", "It chelates calcium in food unless physically separated", "It must reach the colon intact to treat Clostridioides difficile", "It is destroyed by stomach acid"], a:3, r:"Destroyed by stomach acid, so it must be enteric coated (Sec. X)."},
  {q:"How is erythromycin excreted?", lvl:1, opts:["Entirely by glomerular filtration, like the aminoglycosides", "By oxidative metabolism to two inactive metabolites", "By the fecal route after rapid hepatic metabolism", "In bile, with only `5%` in the urine"], a:3, r:"Excreted in bile; only `5%` is excreted in the urine (Sec. X)."},
  {q:"Which erythromycin formulation causes acute cholestatic hepatitis?", lvl:1, opts:["The ethylsuccinate formulation given every six hours", "The stearate formulation used in children at 40 mg/kg", "The older estolate formulation", "The enteric-coated base formulation taken before meals"], a:2, r:"Acute cholestatic hepatitis with the older estolate formulation (Sec. X)."},
  {q:"What is erythromycin's effect on cytochrome P450?", lvl:1, opts:["It induces P450, lowering levels of warfarin and cyclosporine", "It has no effect on P450, like azithromycin does not", "It is itself a P450 substrate but does not affect the enzyme", "It inhibits P450, raising levels of warfarin and cyclosporine"], a:3, r:"It is an **inhibitor of cytochrome P450 enzymes** (Sec. X)."},
  {q:"Which macrolide is more active against Mycobacterium avium complex?", lvl:1, opts:["Erythromycin, the prototype macrolide of the whole class", "Clarithromycin", "Azithromycin, which is instead highly active against Chlamydia", "Fidaxomicin, which is used only for Clostridioides difficile"], a:1, r:"Clarithromycin is more active against Mycobacterium avium complex (Sec. X)."},
  {q:"What is the azithromycin elimination half-life?", lvl:1, opts:["About 3 days", "About `1.5 hours`, which is the erythromycin figure instead", "About `6 hours`, which is the clarithromycin figure instead", "About `36 hours`, which is the tigecycline figure instead"], a:0, r:"**Elimination half-life about 3 days** (Sec. X)."},
  {q:"What is the azithromycin dose for chlamydial cervicitis?", lvl:1, opts:["`500 mg` loading then `250 mg` daily for 4 days as in pneumonia", "`1 gram` as a single dose", "`600 mg` twice daily, which is the linezolid dose instead", "`0.25 to 0.5 g` every 6 hours, as with erythromycin stearate"], a:1, r:"Chlamydial cervicitis and urethritis: `1 gram` single dose (Sec. X)."},
  {q:"Which macrolide adverse effect is specific to azithromycin among those listed?", lvl:1, opts:["Acute cholestatic hepatitis with the estolate formulation", "QT interval prolongation without inactivating cytochrome P450", "Inhibition of P450 raising azole and warfarin concentrations", "An increase in the serum digoxin concentration"], a:1, r:"QT prolongation, and it **does not inactivate cytochrome P450** (Sec. X)."},
  {q:"What does fidaxomicin bind?", lvl:1, opts:["The 50S ribosomal subunit near the peptidyltransferase center", "The 23S ribosomal RNA, like the oxazolidinones do", "The sigma subunit of RNA polymerase", "The A site of the 30S subunit, like the tetracyclines do"], a:2, r:"It binds the sigma subunit of RNA polymerase, inhibiting transcription (Sec. X)."},
  {q:"Why has telithromycin use become severely limited?", lvl:1, opts:["Irreversible ototoxicity after prolonged treatment courses", "Serious hepatotoxicity", "Aplastic anemia occurring as an idiosyncratic reaction", "Clostridioides difficile colitis in a high proportion of patients"], a:1, r:"Use has become severely limited due to serious hepatotoxicity (Sec. X)."},
  {q:"Clindamycin is which derivative of lincomycin?", lvl:1, opts:["The methylated derivative at ring position 6", "The semisynthetic lipoglycopeptide derivative", "The fluorinated analog of the original molecule", "The chlorine-substituted derivative"], a:3, r:"**Clindamycin is the chlorine-substituted derivative** (Sec. XI)."},
  {q:"Which organisms are resistant to clindamycin?", lvl:1, opts:["Streptococci, staphylococci and pneumococci together", "Gram-positive anaerobes found in abdominal wounds", "Methicillin-resistant Staphylococcus aureus skin isolates", "Enterococci and Gram-negative aerobes"], a:3, r:"**Resistant: enterococci and Gram-negative aerobes** (Sec. XI)."},
  {q:"How much of clindamycin is protein bound?", lvl:1, opts:["`30%`, which is the figure for linezolid instead of this drug", "`40 to 80%`, which is the tetracycline figure instead", "`90%`", "`95 to 97%`, which is the lefamulin figure instead"], a:2, r:"**`90%` protein-bound** (Sec. XI)."},
  {q:"Does clindamycin need renal dose adjustment?", lvl:1, opts:["Yes, the dose is halved once creatinine clearance falls", "No renal adjustment is required", "Yes, the interval must be doubled in any renal impairment", "Only in dialysis patients, where a supplemental dose is given"], a:1, r:"**No renal adjustment is required** (Sec. XI)."},
  {q:"Which adverse reaction is clindamycin best known for?", lvl:1, opts:["Irreversible high-frequency hearing loss and tinnitus", "Gray Baby Syndrome in newborns and preterm infants", "Tooth discoloration and inhibition of bone growth", "Clostridium difficile associated colitis"], a:3, r:"**Clostridium difficile associated colitis** (Sec. XI)."},
  {q:"Clindamycin is combined with which drug for Pneumocystis jirovecii pneumonia?", lvl:1, opts:["Pyrimethamine, which is used for cerebral toxoplasmosis", "Gentamicin, which is used for enterococcal endocarditis", "Primaquine", "Metronidazole, which is used for intra-abdominal anaerobes"], a:2, r:"**With primaquine** for moderate to severe PJP (Sec. XI)."},
  {q:"What does chloramphenicol inhibit at the ribosome?", lvl:1, opts:["Translocation of peptidyl-tRNA along the messenger RNA", "Peptidyltransferase activity, preventing peptide-bond formation", "Formation of the ribosome complex that initiates synthesis", "Entry of aminoacyl-tRNA by blocking the 30S acceptor site"], a:1, r:"It **inhibits peptidyltransferase activity** (Sec. XII)."},
  {q:"How does chloramphenicol enter bacterial cells?", lvl:1, opts:["By oxygen-dependent active transport across the membrane", "By facilitated diffusion", "By passive diffusion followed by intracellular concentration", "Through aqueous porin channels into the periplasmic space"], a:1, r:"It **enters bacterial cells readily by facilitated diffusion** (Sec. XII)."},
  {q:"Why does chloramphenicol suppress the bone marrow?", lvl:1, opts:["It chelates the iron needed for haemoglobin synthesis", "It inhibits mitochondrial protein synthesis in mammalian cells", "It is concentrated in the marrow by phagocytic cells", "It blocks folate synthesis in rapidly dividing precursors"], a:1, r:"**Erythropoietic cells are particularly sensitive** to that effect (Sec. XII)."},
  {q:"What causes clinically significant chloramphenicol resistance?", lvl:1, opts:["Mutation of the 23S ribosomal RNA binding site", "Efflux pumps encoded by the Tet(K) gene in staphylococci", "Plasmid-encoded chloramphenicol acetyltransferase", "Loss of the porin channels in the outer membrane"], a:2, r:"**Chloramphenicol acetyltransferase, a plasmid-encoded enzyme** (Sec. XII)."},
  {q:"What is the chloramphenicol CSF concentration relative to serum?", lvl:1, opts:["Equal to serum concentration", "`10 to 25%` of serum, as with the tetracyclines instead", "`60 to 70%` of serum, as with linezolid instead", "Undetectable, because the drug does not cross the barrier"], a:0, r:"Concentration in CSF is equal to serum concentration (Sec. XII)."},
  {q:"What is the parenteral form of chloramphenicol?", lvl:1, opts:["Chloramphenicol palmitate, the oral suspension ester", "Thiamphenicol, the sulfone-substituted analogue", "Chloramphenicol succinate, a prodrug", "Florfenicol, the fluorinated veterinary analogue"], a:2, r:"The parenteral form is a prodrug, chloramphenicol succinate (Sec. XII)."},
  {q:"Which chloramphenicol reaction is irreversible and fatal?", lvl:1, opts:["Dose-related bone marrow suppression above 50 mg/kg per day", "Gastrointestinal disturbance occurring in treated adults", "Idiosyncratic aplastic anemia", "Gray Baby Syndrome occurring in newborns and preterm infants"], a:2, r:"Aplastic anemia, 1 in 24,000 to 40,000, irreversible and fatal (Sec. XII)."},
  {q:"What are the features of Gray Baby Syndrome?", lvl:1, opts:["Vomiting, flaccidity, hypothermia, gray color, shock, vascular collapse", "Vertigo, ataxia, tinnitus and high-frequency hearing loss", "Tooth discoloration, enamel dysplasia and bone growth inhibition", "Thrombocytopenia, optic neuropathy and lactic acidosis"], a:0, r:"From the chloramphenicol adverse effects (Sec. XII)."},
  {q:"What dose of chloramphenicol is used in newborns under 1 week?", lvl:1, opts:["The usual `50 to 100 mg/kg` per day divided every six hours", "Reduced to `25 mg/kg` per day", "Doubled, because neonates clear the drug more rapidly", "It is contraindicated at any dose in the first month of life"], a:1, r:"**Reduced to `25 mg/kg` per day** (Sec. XII)."},
  {q:"Where does linezolid bind?", lvl:1, opts:["The peptidyltransferase center shared with chloramphenicol", "23S ribosomal RNA of the 50S subunit", "The acceptor site of the 30S subunit, as tetracyclines do", "The sigma subunit of bacterial RNA polymerase, as fidaxomicin does"], a:1, r:"A unique binding site: the 23S ribosomal RNA of the 50S subunit (Sec. XIII)."},
  {q:"What is linezolid's oral bioavailability?", lvl:1, opts:["`25%`, so the intravenous route is strongly preferred", "`60 to 70%`, matching the figure for plain tetracycline", "Less than `1%`, as with the oral aminoglycosides", "`100%`, so the oral and intravenous doses are the same"], a:3, r:"**Well absorbed, `100%` bioavailable after oral administration** (Sec. XIII)."},
  {q:"Against which organisms is linezolid bactericidal?", lvl:1, opts:["Streptococci", "Staphylococci, against which it is only bacteriostatic", "Enterococci, against which it is only bacteriostatic", "Gram-negative bacilli, which it does not cover at all"], a:0, r:"**Primarily bacteriostatic but bactericidal against streptococci** (Sec. XIII)."},
  {q:"Which linezolid adverse effect follows more than 2 weeks of therapy?", lvl:1, opts:["Irreversible high-frequency sensorineural hearing loss", "Acute cholestatic hepatitis with jaundice and pruritus", "Clostridioides difficile associated pseudomembranous colitis", "Reversible and mild thrombocytopenia"], a:3, r:"Thrombocytopenia in about `3%` when given more than 2 weeks (Sec. XIII)."},
  {q:"Which linezolid interaction causes serotonin syndrome?", lvl:1, opts:["Co-administration with any cytochrome P450 inhibitor", "Co-administration with a loop diuretic in renal impairment", "Co-administration with serotonergic drugs", "Co-administration with a beta-lactam for synergistic killing"], a:2, r:"**Serotonin syndrome when co-administered with serotonergic drugs** (Sec. XIII)."},
  {q:"What is lefamulin's unique mechanism?", lvl:1, opts:["It covalently inactivates the peptidyltransferase enzyme site", "It misreads mRNA so nonfunctional proteins are produced", "It binds the sigma subunit of RNA polymerase and halts transcription", "The binding pocket closes around the drug, blocking tRNA binding"], a:3, r:"The binding pocket closes around the drug molecule (Sec. XIII)."},
  {q:"How should lefamulin be taken orally?", lvl:1, opts:["In an unfed state, where absorption is optimal", "With a fatty meal, which markedly improves its uptake", "4 hours after and 2 hours before any food or liquid", "With an antacid, which protects it from gastric acid"], a:0, r:"**Optimally absorbed in an unfed state** (Sec. XIII)."},
  {q:"What is quinupristin-dalfopristin a combination of?", lvl:1, opts:["Two macrolides with complementary binding sites", "A macrolide and a beta-lactamase inhibitor compound", "Streptogramin B and streptogramin A", "An oxazolidinone and a pleuromutilin given together"], a:2, r:"Quinupristin is streptogramin B and dalfopristin is streptogramin A (Sec. XIII)."},
  {q:"How is quinupristin-dalfopristin eliminated?", lvl:1, opts:["By glomerular filtration, largely as unchanged drug", "In bile, with only five percent appearing in the urine", "By oxidative metabolism to two inactive metabolites", "By the fecal route"], a:3, r:"**Eliminated by the fecal route** (Sec. XIII)."},
  {q:"Which enzyme does quinupristin-dalfopristin significantly inhibit?", lvl:1, opts:["CYP3A4", "Peptidyl transferase on the bacterial 50S subunit", "Chloramphenicol acetyltransferase in resistant organisms", "Renal dehydropeptidase in the proximal tubular cells"], a:0, r:"They **significantly inhibit CYP3A4** (Sec. XIII)."},
  {q:"Which drug class does the trans list as an example of a folate synthesis inhibitor?", lvl:1, opts:["Sulfonamides", "Fluoroquinolones, which are DNA gyrase inhibitors instead", "Rifamycins, which are RNA synthesis inhibitors instead", "Glycopeptides, which are cell wall inhibitors instead"], a:0, r:"An example of a folate synthesis inhibitor is the sulfonamides (Sec. I)."},
  {q:"What happens when the bacterial cell wall is disrupted?", lvl:1, opts:["The bacterium loses structural integrity and may die", "The bacterium stops reading mRNA and halts translation", "The bacterium becomes unable to transport aminoglycosides", "The bacterium switches to anaerobic metabolism to survive"], a:0, r:"It ultimately leads to bacterial death (Sec. I)."}
  ]},
  {key:"exam2", label:"Application and Analysis", items:[
  {q:"A patient on doxycycline for leptospirosis also takes ferrous sulfate. Why does the antibiotic fail?", lvl:3, opts:["Iron induces the enzymes that metabolize doxycycline faster", "Iron displaces doxycycline from its binding site on the ribosome", "Iron raises gastric pH so the capsule dissolves too early", "Tetracyclines chelate iron, so the drug is not absorbed"], a:3, r:"**Because of the tetracycline's effect on chelation** (Sec. IX)."},
  {q:"Why can an aminoglycoside not be used to treat a Bacteroides fragilis abscess?", lvl:3, opts:["Bacteroides lacks the 30S ribosomal subunit the drug binds", "Bacteroides produces an esterase that hydrolyzes aminoglycosides", "Transport into the cell is oxygen-dependent and fails in anaerobes", "Aminoglycosides cannot penetrate any abscess cavity at all"], a:2, r:"No activity against anaerobes, since there is no oxygen-dependent transport (Sec. VI)."},
  {q:"Why is an aminoglycoside given with a beta-lactam for enterococcal endocarditis?", lvl:3, opts:["The beta-lactam raises the aminoglycoside serum level directly", "The aminoglycoside protects the beta-lactam from beta-lactamase", "Enterococci are resistant to beta-lactams given on their own", "The beta-lactam breaks the wall so the aminoglycoside gets in"], a:3, r:"**Synergistic killing**: the combination is **more than additive** (Sec. V)."},
  {q:"A patient on gentamicin has a trough of `2.6 mcg/mL`. What does that predict?", lvl:3, opts:["Treatment failure, because the level is below the usual MIC", "Toxicity, because a trough above `2 mcg/mL` predicts it", "Nothing, because only the peak level is clinically relevant", "A need to shorten the dosing interval to raise the trough"], a:1, r:"A trough above `2 mcg/mL` is predictive of toxicity (Sec. VII)."},
  {q:"Why does once-daily gentamicin reduce toxicity compared with three-times-daily dosing?", lvl:3, opts:["The total daily dose is smaller with once-daily administration", "The peak concentration is lower, so less drug reaches the kidney", "The longer drug-free interval lowers renal and inner ear exposure", "The drug is cleared hepatically rather than renally at high doses"], a:2, r:"The drug-free interval with minimal concentrations reduces nephrotoxicity and ototoxicity (Sec. VII)."},
  {q:"Why is weight-based aminoglycoside dosing calculated on lean body weight?", lvl:3, opts:["Adipose tissue metabolizes aminoglycosides unpredictably fast", "Obese patients clear aminoglycosides far more slowly than others", "They penetrate adipose tissue poorly, so fat does not hold drug", "Lean weight correlates with glomerular filtration rate directly"], a:2, r:"**They penetrate adipose tissue poorly**, with a volume of distribution of `25%` of lean body weight (Sec. VII)."},
  {q:"A pregnant woman is given streptomycin for tuberculosis. What is the risk to the fetus?", lvl:3, opts:["Tooth discoloration and inhibited bone growth in the newborn", "Gray Baby Syndrome with hypothermia and vascular collapse", "Neural tube defects from inhibition of folate metabolism", "Congenital hearing loss, because the drug crosses the placenta"], a:3, r:"Streptomycin and tobramycin cross the placenta and cause **congenital hearing loss** (Sec. VII, IX)."},
  {q:"Why does inhaled tobramycin suit a cystic fibrosis patient with Pseudomonas colonization?", lvl:3, opts:["It is the only aminoglycoside absorbed from the lung into blood", "It gives high airway levels while limiting systemic exposure", "It is the only agent with activity against Pseudomonas at all", "Inhalation avoids the oxygen-dependent transport requirement"], a:1, r:"Inhalation achieves high concentrations directly in the respiratory tract while limiting systemic exposure (Sec. VI)."},
  {q:"Why is oral neomycin useful precisely because it is not absorbed?", lvl:3, opts:["It is converted to an active metabolite only in the colon", "Poor absorption prevents the drug from reaching the inner ear", "It stays in the gut to reduce aerobic flora and ammonia production", "It must be unabsorbed to bind the 30S subunit effectively"], a:2, r:"It is used for bowel decontamination and reduction of intestinal ammonia (Sec. VI, IX)."},
  {q:"An isolate resistant to gentamicin and tobramycin remains susceptible to amikacin. Why?", lvl:3, opts:["Amikacin's structure resists the modifying enzymes involved", "Amikacin binds the 50S subunit, which is not altered here", "Amikacin is actively transported by a different porin channel", "Amikacin is bacteriostatic and so escapes the resistance gene"], a:0, r:"Amikacin's structure makes it less susceptible to enzyme inactivation (Sec. VI)."},
  {q:"Why is a beta-lactam described as time-dependent while an aminoglycoside is concentration-dependent?", lvl:3, opts:["One is bactericidal and the other is bacteriostatic in effect", "One depends on time above the MIC, the other on peak over MIC", "One is renally cleared and the other is hepatically cleared", "One binds reversibly and the other binds irreversibly"], a:1, r:"The two killing patterns from **Figure No. 9** (Sec. VII)."},
  {q:"A patient on linezolid for 3 weeks develops a falling platelet count. What is the explanation?", lvl:3, opts:["Irreversible aplastic anemia of the chloramphenicol kind", "Marrow suppression from aminoglycoside accumulation", "Immune thrombocytopenia from the beta-lactam given with it", "Reversible linezolid thrombocytopenia after more than 2 weeks"], a:3, r:"Reversible and mild thrombocytopenia in about `3%` after more than 2 weeks (Sec. XIII)."},
  {q:"Why is azithromycin avoided in a patient with a prolonged QT interval?", lvl:3, opts:["It inhibits cytochrome P450 and raises antiarrhythmic levels", "It is cleared renally and accumulates in cardiac failure", "It is bactericidal and causes rapid endotoxin release", "It prolongs the QT interval and may cause torsades de pointes"], a:3, r:"QT interval prolongation predisposing to torsades de pointes (Sec. X)."},
  {q:"Why does erythromycin raise the serum warfarin level while azithromycin does not?", lvl:3, opts:["Erythromycin is excreted in bile and so competes for clearance", "Erythromycin inhibits cytochrome P450 and azithromycin does not", "Azithromycin is given as a single dose and so cannot interact", "Azithromycin is bound to phagocytic cells and never reaches plasma"], a:1, r:"Erythromycin is a P450 inhibitor; azithromycin does not inactivate cytochrome P450 (Sec. X)."},
  {q:"Why is clindamycin useful in a deep abscess but not in meningitis?", lvl:3, opts:["It is bactericidal in pus but only bacteriostatic in the CSF", "It is inactivated by the cerebrospinal fluid's alkaline pH", "It needs a cell wall-active partner that cannot reach the brain", "It concentrates in abscesses but does not penetrate the CSF"], a:3, r:"It penetrates most tissues well except the brain and cerebrospinal fluid, and **penetrates abscesses** (Sec. XI)."},
  {q:"A patient on clindamycin develops profuse diarrhea and abdominal pain. What is the concern?", lvl:3, opts:["Tetracycline-induced esophagitis from the oral preparation", "Gray Baby Syndrome from accumulation of the drug", "Clostridium difficile associated colitis", "The curare-like neuromuscular blockade of the aminoglycosides"], a:2, r:"**Clostridium difficile associated colitis** (Sec. XI)."},
  {q:"Why does chloramphenicol remain an option for bacterial meningitis despite its toxicity?", lvl:3, opts:["It is the only drug bactericidal against Neisseria meningitidis", "It needs no renal or hepatic dose adjustment in any patient", "Its CSF concentration equals its serum concentration", "It is the only phenicol available in a parenteral preparation"], a:2, r:"Widely distributed including CNS and CSF, with CSF concentration equal to serum (Sec. XII)."},
  {q:"Why must the chloramphenicol dose be halved in a newborn under 1 week?", lvl:3, opts:["Newborns absorb the drug twice as fast from the gastrointestinal tract", "Newborns clear the drug inefficiently, risking Gray Baby Syndrome", "Newborns have a smaller volume of distribution for the drug", "Newborns convert more of the prodrug to its active form"], a:1, r:"Newborns under 1 week and preterm infants clear it inefficiently, so reduce to `25 mg/kg` per day (Sec. XII)."},
  {q:"Why can linezolid be switched from intravenous to oral with no dose change?", lvl:3, opts:["Its half-life is long enough to cover any absorption loss", "It is actively transported across the gut by a carrier protein", "Its oral form is a prodrug that is activated in the liver", "It is `100%` bioavailable after oral administration"], a:3, r:"**Well absorbed, `100%` bioavailable after oral administration** (Sec. XIII)."},
  {q:"Why does tetracycline fail against an organism carrying the Tet(AE) efflux pump?", lvl:3, opts:["The ribosome is altered so the drug no longer fits the A site", "An enzyme chemically modifies the drug before it can act", "The drug is converted to an inactive metabolite in the periplasm", "It never reaches the intracellular concentration needed to bind"], a:3, r:"Tetracycline must reach a high intracellular concentration before it can bind the 30S ribosome (Sec. IV)."},
  {q:"Why does tigecycline work where plain tetracycline fails?", lvl:3, opts:["It binds the 50S subunit instead of the 30S subunit", "It is bactericidal while plain tetracycline is bacteriostatic", "It retains activity against both efflux and ribosome protection", "It is not chelated by the divalent cations found in food"], a:2, r:"From the resistance table's **drugs with retained activity** column (Sec. IV)."},
  {q:"Why would a clinician choose doxycycline over tetracycline for an outpatient?", lvl:3, opts:["It is the only tetracycline active against the atypical organisms", "It is the only tetracycline that does not stain developing teeth", "It is the only tetracycline that penetrates cerebrospinal fluid", "Better bioavailability and absorption not impaired by food"], a:3, r:"`90 to 100%` bioavailability, and food does not significantly impair absorption (Sec. IV)."},
  {q:"A patient on erythromycin for gastroparesis starts simvastatin and develops myalgia. Why?", lvl:3, opts:["Erythromycin inhibits cytochrome P450, raising the statin level", "Erythromycin and the statin compete for biliary excretion", "Erythromycin displaces the statin from its protein binding", "The statin induces erythromycin metabolism, causing failure"], a:0, r:"Erythromycin is a cytochrome P450 inhibitor (Sec. X)."},
  {q:"Why can a macrolide not be relied on for an Escherichia coli urinary infection?", lvl:3, opts:["Macrolides are not excreted in urine in any active form", "Escherichia coli lacks the 50S subunit the macrolide binds", "Macrolides are inactivated by the acidic pH of urine", "Macrolides have poor or no activity against enteric Gram-negatives"], a:3, r:"Poor or no activity against enteric Gram-negative bacilli (Sec. X)."},
  {q:"Why is clarithromycin chosen over erythromycin for Mycobacterium avium complex?", lvl:3, opts:["It is the only macrolide available in a parenteral formulation", "It does not inhibit cytochrome P450, unlike erythromycin", "It penetrates the cerebrospinal fluid, unlike erythromycin", "It is more active against that organism and has a longer half-life"], a:3, r:"**More active against Mycobacterium avium complex**, half-life `6 hours` (Sec. X)."},
  {q:"Why does fidaxomicin's minimal absorption suit Clostridioides difficile?", lvl:3, opts:["The drug stays in the gut lumen where the organism lives", "Systemic absorption would cause irreversible hepatotoxicity", "It must be activated by colonic bacterial enzymes to work", "It would otherwise prolong the QT interval in the blood"], a:0, r:"**Minimally absorbed** and mainly used for Clostridium difficile infection (Sec. X)."},
  {q:"Why is aminoglycoside accumulation in renal failure a self-worsening cycle?", lvl:3, opts:["Accumulation induces the enzymes that inactivate the drug", "Accumulation shifts the drug from renal to biliary clearance", "Accumulation causes nephrotoxicity, which further impairs clearance", "Accumulation raises the MIC of the infecting organism"], a:2, r:"Accumulation increases the risk of nephrotoxicity, which in turn causes further deterioration of renal elimination (Sec. VII)."},
  {q:"Why does raising the aminoglycoside dose not solve poor CNS penetration?", lvl:3, opts:["Toxicity becomes limiting before adequate levels are reached", "The drug is actively pumped back out of the cerebrospinal fluid", "Higher doses shift the drug entirely into adipose tissue", "The blood-brain barrier is impermeable at any concentration"], a:0, r:"Toxicity becomes limiting when you increase the dose (Sec. VII)."},
  {q:"Why is traditional three-times-daily dosing still used in some aminoglycoside regimens?", lvl:3, opts:["When the patient has entirely normal renal function", "When combined with a cell wall-active agent for synergy", "When the organism has an unusually high measured MIC", "When the drug is given by inhalation rather than intravenously"], a:1, r:"Traditional dosing is used when the drug is not given as monotherapy (Sec. VII)."},
  {q:"Why does spectinomycin not share the aminoglycoside toxicity profile closely?", lvl:3, opts:["It binds the 50S subunit rather than the 30S subunit", "It lacks the amino sugars and glycosidic bonds of the class", "It is given orally and so never reaches toxic serum levels", "It is bacteriostatic rather than bactericidal in its action"], a:1, r:"It is an aminocyclitol that lacks amino sugars and glycosidic bonds (Sec. IX)."},
  {q:"A patient allergic to penicillin needs treatment for a streptococcal skin infection. Which macrolide role applies?", lvl:3, opts:["Azithromycin as the only macrolide with Gram-positive activity", "Erythromycin as a substitute in penicillin-allergic individuals", "Fidaxomicin, because it covers Gram-positive aerobes", "Telithromycin, which is approved for skin infections"], a:1, r:"Erythromycin is a substitute for staphylococcal and streptococcal infections in penicillin allergy (Sec. X)."},
  {q:"Why is amikacin preferred to streptomycin in modern tuberculosis regimens?", lvl:3, opts:["Streptomycin has higher resistance rates, limiting its use", "Amikacin has no ototoxicity, unlike streptomycin", "Streptomycin cannot be given parenterally in adults", "Amikacin can be used as a single agent, unlike streptomycin"], a:0, r:"Streptomycin has higher resistance compared with others, limiting its current clinical use (Sec. IX)."},
  {q:"Why does tetracycline carry a photosensitivity warning?", lvl:3, opts:["It is deposited in the skin and fluoresces under daylight", "It causes a sunburn-like reaction on exposed skin", "It chelates calcium in the dermal layers of exposed skin", "It inhibits the mitochondrial repair of ultraviolet damage"], a:1, r:"**Photosensitivity and sunburn-like reaction** from the adverse reactions table (Sec. IV)."},
  {q:"Why can an aminoglycoside peak of `9 mcg/mL` be acceptable while a trough of `3 mcg/mL` is not?", lvl:3, opts:["Peaks are not measured, so only the trough can be interpreted", "Killing depends on the peak, while toxicity tracks the trough", "The peak reflects renal function and the trough reflects dose", "Both numbers are abnormal and both indicate under-dosing"], a:1, r:"Peak `5 to 10 mcg/mL`, trough below `2 mcg/mL`, with the trough predicting toxicity (Sec. VII)."},
  {q:"Why does omadacycline need such careful timing around meals?", lvl:3, opts:["Food interferes with its absorption", "It causes severe nausea unless taken on a full stomach", "Its chelation is reversed by the acidity of a meal", "It is destroyed by bile released in response to food"], a:0, r:"Administered 4 hours after and 2 hours before any food or liquid (Sec. IV)."},
  {q:"Why is tigecycline reserved rather than used first line?", lvl:3, opts:["It is the only tetracycline with no activity against atypicals", "It is reserved for situations where alternatives are not suitable", "It must be given with a cell wall-active agent to work", "It cannot be given to anyone with normal renal function"], a:1, r:"Reserve for situations where alternative regimens are not suitable (Sec. IV)."},
  {q:"Why do misread proteins make aminoglycosides bactericidal?", lvl:3, opts:["They are toxic enzymes that digest the bacterium from inside", "They block the ribosome permanently so no protein is made", "They insert into the membrane, letting still more drug enter", "They trigger the bacterium's own programmed cell death pathway"], a:2, r:"More drug entry leads to more abnormal protein and more membrane dysfunction (Sec. V)."},
  {q:"Why does an abscess with low oxygen and low pH blunt gentamicin?", lvl:3, opts:["The drug is chelated by the calcium released in pus", "Phagocytic cells take up and sequester all the drug present", "Transport needs oxygen, and activity falls at low pH", "The acidic pH converts the drug to an inactive metabolite"], a:2, r:"Gentamicin has reduced activity in low oxygen and low pH (Sec. IX)."},
  {q:"A culture grows vancomycin-resistant Enterococcus faecium. Which protein synthesis inhibitors are approved?", lvl:3, opts:["Gentamicin and tobramycin given in combination therapy", "Clindamycin, which covers Gram-positive aerobes well", "Linezolid and quinupristin-dalfopristin", "Erythromycin, which covers the Gram-positive cocci"], a:2, r:"Both are **approved for vancomycin-resistant Enterococcus faecium** (Sec. XIII)."},
  {q:"Why is chloramphenicol's dose-related marrow suppression less feared than its aplastic anemia?", lvl:3, opts:["The first is reversible while the second is irreversible and fatal", "The first occurs only in newborns and the second only in adults", "The first requires a dose above 100 mg/kg per day to occur", "The second is predictable from the serum level and avoidable"], a:0, r:"Dose-related suppression is reversible; aplastic anemia is irreversible and fatal (Sec. XII)."},
  {q:"Why does clindamycin need no renal dose adjustment?", lvl:3, opts:["It is metabolized by the liver and excreted in bile and urine", "It is not absorbed systemically from the gastrointestinal tract", "Its half-life is too short for accumulation to be a problem", "It is removed entirely by dialysis in renal failure patients"], a:0, r:"Metabolized by the liver and excreted in the bile and urine, so **no renal adjustment is required** (Sec. XI)."},
  {q:"Why is a 20-year-old with a dry cough and patchy interstitial infiltrates treated with a macrolide or a tetracycline?", lvl:3, opts:["Both are bactericidal against Streptococcus pneumoniae", "Both penetrate the cerebrospinal fluid in equal measure", "Both cover the atypical organisms that cause this picture", "Both are cleared renally and so suit a young healthy patient"], a:2, r:"**Atypical bacteria** are in the good-activity column of both classes (Sec. III, X, XIV)."},
  {q:"Why does the trans warn that even susceptible organisms may develop aminoglycoside resistance?", lvl:3, opts:["Transferase enzymes can be acquired on plasmids during therapy", "The organism's ribosome mutates within hours of first exposure", "Aminoglycosides lose activity as soon as the pH falls", "Resistance is intrinsic and present before treatment begins"], a:0, r:"Resistance can emerge despite falling within the spectrum (Sec. VI)."},
  {q:"Why is lefamulin unsuitable for a Pseudomonas infection?", lvl:3, opts:["It cannot be given intravenously in a septic patient", "Its 8-hour half-life is too short for a serious infection", "It is `95 to 97%` protein bound and so is largely inactive", "It lacks activity against Pseudomonas aeruginosa entirely"], a:3, r:"It lacks activity against Enterococcus faecalis, Pseudomonas aeruginosa and Acinetobacter baumannii (Sec. XIII)."},
  {q:"Why does quinupristin-dalfopristin require dose adjustment in hepatic insufficiency?", lvl:3, opts:["It is rapidly metabolized and eliminated by the fecal route", "It is cleared entirely by glomerular filtration in the kidney", "It inhibits its own metabolism through CYP3A4 blockade", "It is a prodrug activated only by hepatic esterase enzymes"], a:0, r:"Adjust doses for renal failure, dialysis and hepatic insufficiency (Sec. XIII)."},
  {q:"Why does the module teach the ribosome cycle before any drug?", lvl:3, opts:["The ribosome is the only target shared by all antibiotic classes", "The examination asks only about the cycle and not the drugs", "Protein synthesis is the first step in bacterial cell wall building", "Almost every drug in the module interferes with part of that machinery"], a:3, r:"Doc's own summary at the end of the cycle (Sec. II)."},
  {q:"Why does tetracycline have only variable activity against many organisms?", lvl:3, opts:["Because the drug is bacteriostatic and so never fully clears them", "Because its absorption varies too much to predict the tissue level", "Because tetracyclines are subject to antimicrobial resistance", "Because those organisms are anaerobes with no oxygen transport"], a:2, r:"This is because tetracyclines are subject to antimicrobial resistance (Sec. III)."},
  {q:"Why is netilmicin active against some gentamicin-resistant bacteria?", lvl:3, opts:["It binds a different ribosomal subunit from gentamicin", "An extra ethyl group protects it from enzymatic degradation", "It is transported by passive diffusion alone, needing no oxygen", "It is a semisynthetic derivative of kanamycin rather than gentamicin"], a:1, r:"The additional ethyl group at the 1-imino position confers protection from enzymatic degradation (Sec. IX)."},
  {q:"Why is plazomicin not used first line despite its resistance profile?", lvl:3, opts:["Toxicity concerns mean other options for complicated UTI are preferred", "It has no activity against the Enterobacterales that cause UTI", "It was inferior to meropenem in the complicated UTI trials", "It can only be given orally and so cannot treat pyelonephritis"], a:0, r:"Because of toxicity concerns, other alternatives for complicated UTI are given instead (Sec. IX)."},
  {q:"Why does the module group spectinomycin with the 30S drugs?", lvl:3, opts:["It inhibits protein synthesis by acting on the 30S subunit", "It is chemically identical to the other aminoglycosides", "It is derived from the same Streptomyces species as neomycin", "It shares the oxygen-dependent transport of the aminoglycosides"], a:0, r:"It inhibits bacterial protein synthesis by acting on the 30S ribosomal subunit (Sec. IX)."}
  ]},
  {key:"cases", label:"Clinical Integration", items:[
  {q:"A patient with leptospirosis on doxycycline is also taking ferrous sulfate. What should be changed?", lvl:4, opts:["Stop the doxycycline and switch to an aminoglycoside instead", "Double the doxycycline dose to overcome the lost absorption", "Add an antacid to improve the drug's gastric dissolution", "Separate the iron from the doxycycline dose, because of chelation"], a:3, r:"**Tetracyclines chelate divalent and trivalent cations** including iron (Sec. IX)."},
  {q:"A 20-year-old with a week of fever, dry cough and bilateral patchy interstitial infiltrates has a history of arrhythmia with a prolonged QT interval. Which drug is avoided?", lvl:4, opts:["Azithromycin, which prolongs the QT interval further", "Doxycycline, which causes a photosensitivity reaction", "Clindamycin, which causes Clostridium difficile colitis", "Linezolid, which causes a reversible thrombocytopenia"], a:0, r:"QT prolongation predisposing to torsades de pointes (Sec. X, XIV)."},
  {q:"A septic patient with Pseudomonas bacteremia is started on tobramycin alone. What is wrong?", lvl:4, opts:["Aminoglycosides are given with a cell wall-active agent for synergy", "Tobramycin has no activity against Pseudomonas aeruginosa", "Tobramycin cannot be given intravenously for a bacteremia", "Tobramycin is bacteriostatic and cannot clear a bloodstream infection"], a:0, r:"Tobramycin and gentamicin are almost always in combination with a beta-lactam or cell wall-active agent (Sec. VI)."},
  {q:"A cystic fibrosis patient with recurrent Pseudomonas lower respiratory infection needs suppression. What is used and how?", lvl:4, opts:["Oral tobramycin, because the drug is well absorbed from the gut", "Intrathecal gentamicin, which is the standard route in this disease", "Topical neomycin applied to the chest wall over the affected lobe", "Inhaled tobramycin, to reach the airway while limiting systemic exposure"], a:3, r:"Inhaled tobramycin in cystic fibrosis (Sec. VI)."},
  {q:"A patient with hepatic encephalopathy is given oral neomycin. What is the rationale?", lvl:4, opts:["It is absorbed and clears circulating ammonia through the kidney", "It suppresses coliform flora and reduces ammonia production", "It treats the underlying cirrhosis by reducing portal pressure", "It prevents the aspiration pneumonia that complicates coma"], a:1, r:"Used to **suppress coliform flora and reduce ammonia production**, now largely supplanted by lactulose (Sec. IX)."},
  {q:"A patient on gentamicin for 7 days develops a rising creatinine. What is the first abnormality that would have been seen?", lvl:4, opts:["A fall in the measured peak concentration after each dose", "The onset of tinnitus and high-frequency hearing loss", "An increase in the serum trough concentration", "A fall in the platelet count on the complete blood count"], a:2, r:"Earliest indication: increase in serum trough concentration (Sec. VIII)."},
  {q:"A patient on an aminoglycoside and vancomycin together is at increased risk of what?", lvl:4, opts:["Nephrotoxicity and ototoxicity, because the risks are additive", "Serotonin syndrome from a shared serotonergic mechanism", "Clostridioides difficile colitis from combined gut suppression", "QT interval prolongation leading to torsades de pointes"], a:0, r:"Concurrent nephrotoxic drugs including vancomycin increase toxicity (Sec. VIII)."},
  {q:"A patient recovering from aminoglycoside therapy has persistent vertigo and imbalance months later. What does this reflect?", lvl:4, opts:["Nephrotoxicity, which is still resolving as creatinine falls", "A curare-like neuromuscular block that has not yet reversed", "Cerebellar damage from the drug crossing the blood-brain barrier", "Vestibular ototoxicity, which tends to be irreversible"], a:3, r:"**Ototoxicity tends to be irreversible**, unlike nephrotoxicity (Sec. VIII)."},
  {q:"A woman in the second trimester needs treatment for a tick-borne illness. Why is doxycycline problematic?", lvl:4, opts:["It is inactivated by the physiological alkalosis of pregnancy", "It cannot be absorbed because of pregnancy-related gastric stasis", "It crosses the placenta and affects fetal teeth and bone", "It causes congenital hearing loss, as streptomycin does"], a:2, r:"Tetracyclines **cross the placenta** and accumulate in bone and developing teeth (Sec. IV)."},
  {q:"A patient with vancomycin-resistant Enterococcus faecium bacteremia needs an oral step-down. Which drug suits?", lvl:4, opts:["Gentamicin, which may be given orally at a reduced dose", "Vancomycin, which is given orally for luminal infections", "Linezolid, which is `100%` bioavailable orally", "Chloramphenicol, which is well absorbed by the oral route"], a:2, r:"Linezolid is approved for VRE faecium and is `100%` bioavailable orally (Sec. XIII)."},
  {q:"A patient on linezolid also takes a selective serotonin reuptake inhibitor. What is the risk?", lvl:4, opts:["Reversible thrombocytopenia developing within 48 hours", "Serotonin syndrome", "Torsades de pointes from an additive QT interval effect", "Aplastic anemia from combined bone marrow suppression"], a:1, r:"**Serotonin syndrome when co-administered with serotonergic drugs** (Sec. XIII)."},
  {q:"A patient with necrotizing fasciitis is started on a beta-lactam. Which second drug is added, and why?", lvl:4, opts:["Gentamicin, which adds Gram-negative cover to the regimen", "Azithromycin, which adds atypical cover to the regimen", "Chloramphenicol, which is bactericidal against streptococci", "Clindamycin, which is used with a beta-lactam in this setting"], a:3, r:"Toxic shock syndrome or necrotizing fasciitis, with a beta-lactam (Sec. XI)."},
  {q:"A patient with AIDS and cerebral toxoplasmosis who cannot take sulfonamides is given clindamycin. What is it combined with?", lvl:4, opts:["Primaquine, which is instead used for Pneumocystis pneumonia", "Pyrimethamine", "Gentamicin, which is used for enterococcal endocarditis", "Rifampin, which is used in mycobacterial regimens"], a:1, r:"Toxoplasmosis of the brain, with pyrimethamine (Sec. XI)."},
  {q:"A child on chloramphenicol develops vomiting, flaccidity, hypothermia and a gray colour. What is this?", lvl:4, opts:["Idiosyncratic aplastic anemia from the same drug", "Dose-related reversible bone marrow suppression", "A disulfiram-like reaction to an alcohol-containing vehicle", "Gray Baby Syndrome from a dose above `50 mg/kg` per day"], a:3, r:"**Gray Baby Syndrome**: vomiting, flaccidity, hypothermia, gray color, shock, vascular collapse (Sec. XII)."},
  {q:"A patient on chloramphenicol for 3 weeks develops pancytopenia that does not recover after stopping. What is it?", lvl:4, opts:["Dose-related marrow suppression, which recovers over weeks", "Linezolid-type thrombocytopenia from prolonged treatment", "Idiosyncratic aplastic anemia, which is irreversible and fatal", "Aminoglycoside-induced marrow toxicity from co-therapy"], a:2, r:"Aplastic anemia, 1 in 24,000 to 40,000, irreversible and fatal (Sec. XII)."},
  {q:"A patient with Rocky Mountain spotted fever cannot take doxycycline. What alternative does the trans give?", lvl:4, opts:["Gentamicin, which covers the aerobic Gram-negative rods", "Clindamycin, which covers Gram-positive aerobes and anaerobes", "Chloramphenicol, used for serious rickettsial infections", "Linezolid, which covers the Gram-positive organisms broadly"], a:2, r:"Treatment of serious rickettsial infections such as typhus and Rocky Mountain spotted fever (Sec. XII)."},
  {q:"A patient with a complicated urinary tract infection caused by an aminoglycoside-resistant Enterobacterales isolate is offered plazomicin. Why?", lvl:4, opts:["It is the only aminoglycoside that can be taken orally", "It resists most aminoglycoside-modifying enzymes", "It is free of the class ototoxicity and nephrotoxicity", "It is bactericidal where the older agents are bacteriostatic"], a:1, r:"**Structurally modified to resist most aminoglycoside-modifying enzymes** (Sec. IX)."},
  {q:"An obese patient needs gentamicin. On what weight is the dose calculated?", lvl:4, opts:["Lean body weight, because the drug penetrates adipose poorly", "Total body weight, because distribution follows body mass", "Ideal body weight plus the whole of the excess adipose mass", "Body surface area, as with the cancer chemotherapy agents"], a:0, r:"Volume of distribution about `25%` of lean body weight, and poor adipose penetration (Sec. VII)."},
  {q:"A patient with Neisseria gonorrhoeae infection who cannot take a cephalosporin is given spectinomycin. Why is this its only real use?", lvl:4, opts:["It has no activity against any other bacterial species", "It is the only agent that reaches the genital tract tissue", "It is the only aminocyclitol licensed for human use at all", "Its clinical use is essentially limited to that organism"], a:3, r:"Clinical use is essentially limited to Neisseria gonorrhoeae (Sec. IX)."},
  {q:"A patient on erythromycin develops jaundice with a cholestatic picture. Which formulation is implicated?", lvl:4, opts:["The ethylsuccinate formulation given every six hours", "The older estolate formulation", "The stearate formulation used in paediatric dosing", "The enteric-coated base taken before meals"], a:1, r:"Acute cholestatic hepatitis with the older estolate formulation (Sec. X)."},
  {q:"A patient on erythromycin is also on digoxin. What is monitored?", lvl:4, opts:["The serum erythromycin concentration, which digoxin increases", "The serum digoxin concentration, which erythromycin increases", "The QT interval, because digoxin and erythromycin both prolong it", "The platelet count, because the combination suppresses marrow"], a:1, r:"Erythromycin **increases serum digoxin concentration** (Sec. X)."},
  {q:"A patient with recurrent Clostridioides difficile infection is offered fidaxomicin. What is its mechanism?", lvl:4, opts:["It binds the 50S subunit and blocks peptide-chain translocation", "It binds the 30S subunit and prevents aminoacyl-tRNA entry", "It binds the sigma subunit of RNA polymerase and blocks transcription", "It binds 23S ribosomal RNA and blocks the initiation complex"], a:2, r:"Fidaxomicin binds the sigma subunit of RNA polymerase (Sec. X)."},
  {q:"A patient on gentamicin with creatinine clearance of `45 mL/min` is prescribed once-daily extended-interval dosing. What should be done?", lvl:4, opts:["Proceed unchanged, because extended-interval dosing is always safer", "Reduce the dose or increase the interval, since clearance is under 60", "Switch to three-times-daily dosing at the same total daily dose", "Add a loop diuretic to improve the renal clearance of the drug"], a:1, r:"If creatinine clearance is below `60 mL/min`, reduce the dose or increase the interval (Sec. VII)."},
  {q:"A post-operative patient has kanamycin instilled into the peritoneal cavity and then becomes apneic. What has happened?", lvl:4, opts:["Curare-like neuromuscular blockade after sudden absorption", "An anaphylactic reaction to the aminoglycoside molecule", "Acute vestibular toxicity causing loss of postural control", "Nephrotoxicity with uremia depressing the respiratory drive"], a:0, r:"Kanamycin in high doses may cause curare-like neuromuscular blockade, which **can be reversible** (Sec. IX)."},
  {q:"A patient with amoebic colitis is given paromomycin orally. Why does poor absorption help?", lvl:4, opts:["The drug is activated by intestinal bacterial enzymes there", "Poor absorption prevents the drug from reaching the inner ear", "Poor absorption allows a far higher total dose to be given", "The drug stays in the intestinal lumen where the parasite is"], a:3, r:"It is poorly absorbed orally so it stays in the intestinal lumen (Sec. VI)."},
  {q:"A patient with Mycobacterium avium complex infection needs a macrolide. Which is chosen?", lvl:4, opts:["Erythromycin, the prototype macrolide of the whole class", "Clarithromycin, which is more active against that organism", "Fidaxomicin, which covers Gram-positive aerobes and anaerobes", "Telithromycin, which was approved for respiratory infection"], a:1, r:"Clarithromycin is more active against Mycobacterium avium complex (Sec. X)."},
  {q:"A patient on an aminoglycoside for a serious Gram-negative infection asks why the drug is given once a day. What is the explanation?", lvl:4, opts:["The drug accumulates to toxic levels if given more than once daily", "Once-daily dosing keeps the level above the MIC for the whole day", "The drug has a half-life of more than 24 hours in most patients", "Killing depends on peak height, and the post-antibiotic effect covers the gap"], a:3, r:"**Concentration-dependent killing plus the post-antibiotic effect** (Sec. VII)."},
  {q:"A patient with community-acquired pneumonia is given lefamulin orally and takes it with a large meal. What is the problem?", lvl:4, opts:["It is optimally absorbed in an unfed state", "Food chelates the drug and prevents its absorption entirely", "Food induces the CYP3A4 enzymes that clear the drug", "Food raises gastric pH and destroys the drug before absorption"], a:0, r:"**Optimally absorbed in an unfed state** (Sec. XIII)."},
  {q:"A patient on tetracycline reports burning retrosternal pain after each dose. What instruction was missed?", lvl:4, opts:["Take with milk to coat and protect the esophageal mucosa", "Take lying down so the tablet passes quickly through", "Take with an antacid to neutralize the acidic solution", "Take with a full glass of water and stay upright `30 minutes`"], a:3, r:"**Esophagitis and esophageal ulceration** are prevented by that instruction (Sec. IV)."},
  {q:"A patient has an infection that needs a bactericidal drug in an anaerobic abscess. Why is an aminoglycoside the wrong choice?", lvl:4, opts:["Its transport into the cell requires oxygen, so it cannot enter", "Aminoglycosides are bacteriostatic and so cannot sterilize pus", "Aminoglycosides cannot be given with a cell wall-active agent", "Aminoglycosides are inactivated by the enzymes anaerobes produce"], a:0, r:"No activity against anaerobes, since there is no oxygen-dependent transport (Sec. V, VI)."}
  ]}
  ],
  match: [
   {key:"m1", label:"Ribosome site to function", pairs:[["A site","Where the incoming charged tRNA enters"],["P site","Holds the growing peptide chain"],["E site","Where the empty tRNA leaves"],["30S subunit","Decodes the message in mRNA"],["50S subunit","Builds the protein"]]},
   {key:"m2", label:"Drug to the step it blocks", pairs:[["Tetracycline","Entry of aminoacyl-tRNA into the A site"],["Chloramphenicol","Peptidyl transferase activity"],["Macrolides","Translocation"],["Linezolid","Formation of the initiation complex"],["Aminoglycosides","Initiation, mRNA reading and polysome structure"]]},
   {key:"m3", label:"Tetracycline derivative to its class", pairs:[["Tigecycline","Glycylcycline"],["Eravacycline","Fluorocycline"],["Omadacycline","Aminomethylcycline"],["Demeclocycline","Intermediate-acting tetracycline"],["Doxycycline","Long-acting tetracycline"]]},
   {key:"m4", label:"Aminoglycoside to its defining use", pairs:[["Tobramycin","Inhaled in cystic fibrosis"],["Paromomycin","Intestinal protozoa"],["Neomycin","Bowel preparation"],["Plazomicin","Complicated urinary tract infection"],["Streptomycin","Second-line antituberculosis agent"],["Spectinomycin","Neisseria gonorrhoeae"]]},
   {key:"m5", label:"Aminoglycoside toxicity to drug", pairs:[["Auditory damage","Neomycin, kanamycin, amikacin"],["Vestibular damage","Streptomycin, gentamicin"],["Nephrotoxicity","Neomycin, tobramycin, gentamicin"],["Neuromuscular blockade","Kanamycin"],["Congenital hearing loss","Streptomycin and tobramycin"]]},
   {key:"m6", label:"Macrolide to its distinguishing feature", pairs:[["Erythromycin","Inhibits cytochrome P450"],["Clarithromycin","Active against Mycobacterium avium complex"],["Azithromycin","Half-life of about 3 days"],["Fidaxomicin","Binds RNA polymerase for Clostridioides difficile"],["Telithromycin","Limited by serious hepatotoxicity"]]},
   {key:"m7", label:"50S drug to its adverse effect", pairs:[["Clindamycin","Clostridium difficile colitis"],["Chloramphenicol","Aplastic anemia and Gray Baby Syndrome"],["Linezolid","Thrombocytopenia and serotonin syndrome"],["Azithromycin","QT interval prolongation"],["Lefamulin","Infusion-site reactions"]]},
   {key:"m8", label:"Killing pattern to drug class", pairs:[["Concentration-dependent killing","Aminoglycosides"],["Time-dependent killing","Beta-lactams and macrolides"],["Post-antibiotic effect","Aminoglycosides"],["Reversible 30S binding","Tetracyclines"],["Irreversible 30S binding","Aminoglycosides"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m12", value:{title:"M12 Summary Tables", tables:[
 {title:"Drug targets inside a bacterium", head:["Target","Example class"], rows:[
  ["**Cell wall**","**Beta-lactams**, glycopeptides"],
  ["**Cell membrane**","Lipopeptides, polymyxins"],
  ["**DNA**","**Fluoroquinolones**"],
  ["**RNA**","Rifamycins"],
  ["**Folate synthesis**","**Sulfonamides**"],
  ["**Protein synthesis**","**Tetracyclines**, **aminoglycosides**, **macrolides**, **lincosamides**"]]},
 {title:"The ribosome", head:["Item","Detail"], rows:[
  ["Whole ribosome","**70S**, made of **30S** and **50S**"],
  ["**30S**","Decodes the message in mRNA"],
  ["**50S**","Builds the protein"],
  ["Why not 80S","S is the Svedberg unit, a centrifuge measure, not additive"],
  ["**A site**","**Aminoacyl or acceptor**: incoming charged tRNA"],
  ["**P site**","**Peptidyl**: holds the growing chain"],
  ["**E site**","**Exit**: empty tRNA leaves"]]},
 {title:"Drug to step blocked", head:["Step","Drug"], rows:[
  ["**Initiation complex**","**Linezolid**"],
  ["Entry into the A site","**Tetracyclines**"],
  ["**Peptidyl transferase**","**Chloramphenicol**"],
  ["**Translocation**","**Macrolides**"],
  ["Initiation, misreading and polysome breakup","**Aminoglycosides**"]]},
 {title:"30S drugs", head:["Group","Mnemonic letter","Effect"], rows:[
  ["**Tetracyclines**","**Tr**","**Bacteriostatic**, reversible binding"],
  ["**Aminoglycosides**","**A**","**Bactericidal**, irreversible binding"]]},
 {title:"Tetracycline derivatives", head:["Drug","Class","Derived from"], rows:[
  ["**Tigecycline**","**Glycylcycline**","**Minocycline**"],
  ["**Eravacycline**","**Fluorocycline**","Analog of **tigecycline**"],
  ["**Omadacycline**","**Aminomethylcycline**","**Minocycline**"]]},
 {title:"Tetracycline activity", head:["Good","Variable","Poor or none"], rows:[
  ["**Gram-positive cocci**, **atypicals**, **spirochetes**, **Brucella**, **Vibrio**, **Yersinia**, **Campylobacter**","**Enterococci**, **Haemophilus**, **Escherichia coli**, **Klebsiella**, **non-fermenters**, **Plasmodium**","**Pseudomonas aeruginosa**, **Proteus**"]]},
 {title:"Tetracycline resistance", head:["Mechanism","Key gene","Retained activity"], rows:[
  ["Active transport efflux, the **primary mechanism**","**Tet(AE)**, **Tet(K)**","**Tigecycline**, **eravacycline**, **omadacycline**, **minocycline**"],
  ["**Ribosome protection**","**Tet(M)**","**Tigecycline**, **eravacycline**, **omadacycline**"],
  ["**Enzymatic inactivation**","Not specified","**Variable**"]]},
 {title:"Tetracycline drug of choice", head:["Organism or condition","Note"], rows:[
  ["**Treponema pallidum**","Primary and secondary **syphilis**"],
  ["**Rickettsiae**","**Rocky Mountain spotted fever**"],
  ["**Borrelia**","**Lyme disease**"],
  ["**Vibrio cholerae**","To **stop bacterial shedding**"],
  ["**Helicobacter pylori**","In combination with other drugs"],
  ["**Anaplasma** and **Ehrlichia**","Tick-borne illness"],
  ["**SIADH**","**Demeclocycline**"]]},
 {title:"Tetracycline half-lives", head:["Category","Drugs"], rows:[
  ["**Short acting**","**Tetracycline**, `6 to 8 hours`"],
  ["**Intermediate**","**Demeclocycline**, `12 hours`"],
  ["**Long acting**","**Minocycline** and **doxycycline** `16 to 18 hours`, **omadacycline** `16 hours`, **eravacycline** `20 hours`, **tigecycline** `36 hours`"]]},
 {title:"Tetracycline adverse reactions", head:["System","Effect"], rows:[
  ["**Gastrointestinal**","**Nausea**, **vomiting**, **diarrhea**, **esophagitis**; take with **water** and stay upright `30 minutes`"],
  ["Teeth and bone","**Discoloration**, **enamel dysplasia**; avoid in **pregnancy** and under `8 years`"],
  ["**Renal**","**Fanconi syndrome** with outdated preparations"],
  ["**Other**","**Photosensitivity**, **vertigo and ataxia with minocycline**"]]},
 {title:"Aminoglycoside chemistry", head:["Item","Detail"], rows:[
  ["Core","**Hexose aminocyclitol ring** with **amino sugars** by **glycosidic linkage**"],
  ["Streptomycin ring","**Streptidine**"],
  ["Other agents' ring","**2-deoxystreptamine**"],
  ["**-mycin**","From **Streptomyces**"],
  ["**-micin**","From **Micromonospora**"]]},
 {title:"Aminoglycoside entry and action", head:["Step","Detail"], rows:[
  ["**1**","**Passive diffusion** through porins into the **periplasmic space**"],
  ["**2**","Oxygen-dependent active transport across the membrane"],
  ["**3**","Binds the 30S subunit, irreversibly"],
  ["Three effects","Blocks initiation, causes **mRNA misreading**, breaks polysomes into monosomes"]]},
 {title:"Aminoglycoside coverage", head:["Territory","Detail"], rows:[
  ["**Aerobic Gram-negative bacilli**","Primary activity. **Tobramycin** best for **Pseudomonas**"],
  ["**Mycobacteria**","**Streptomycin** and **amikacin**, in combination"],
  ["**Intestinal protozoa**","**Paromomycin**"],
  ["**Gram-positives**","Only **with a cell wall-active agent**"],
  ["**Anaerobes**","**No activity**"]]},
 {title:"Aminoglycoside resistance", head:["Mechanism","Note"], rows:[
  ["Transferase enzymes","Adenylylation, acetylation, phosphorylation. The **principal type**"],
  ["**Impaired entry**","Porin mutation or deletion"],
  ["Altered 30S receptor","**Mutation**"],
  ["**Amikacin**","**Less susceptible to enzyme inactivation**"]]},
 {title:"Aminoglycoside pharmacokinetics", head:["Item","Value"], rows:[
  ["**Oral absorption**","**Less than `1%`**"],
  ["Intramuscular peak","`30 to 90 minutes`"],
  ["**Volume of distribution**","**`25%` of lean body weight**"],
  ["Accumulation sites","**Renal cortex**, **inner ear**"],
  ["**Half-life**","`2 to 3 hours`, up to `24 hours` in renal failure"],
  ["**Elimination**","**Glomerular filtration**, minimal metabolism"]]},
 {title:"Time-dependent versus concentration-dependent killing", head:["Pattern","Question","Strategy","Examples"], rows:[
  ["**Time-dependent**","How long above the MIC","Smaller doses, more often","**Penicillins**, **cephalosporins**, **macrolides**, **clindamycin**, **vancomycin**, **linezolid**"],
  ["**Concentration-dependent**","How high above the MIC","Larger doses, less often","**Aminoglycosides**, **fluoroquinolones**, **metronidazole**, **daptomycin**"]]},
 {title:"Aminoglycoside monitoring", head:["Target","Value"], rows:[
  ["**Peak**","`5 to 10 mcg/mL`"],
  ["**Trough**","**Below `2 mcg/mL`**, ideally below `1`"],
  ["Toxic trough","**Above `2 mcg/mL`**"],
  ["**Extended-interval dosing**","Needs **creatinine clearance above `60 mL/min`**"],
  ["Amikacin dose","`15 mg/kg`"]]},
 {title:"Aminoglycoside toxicity", head:["Toxicity","Detail","Drugs"], rows:[
  ["**Nephrotoxicity**","**Often reversible**; earliest sign is a rising trough","**Neomycin**, **tobramycin**, **gentamicin**"],
  ["Auditory ototoxicity","**Tinnitus**, **high-frequency hearing loss**, **irreversible**","**Neomycin**, **kanamycin**, **amikacin**"],
  ["Vestibular ototoxicity","**Vertigo**, **ataxia**, **loss of balance**","**Streptomycin**, **gentamicin**"],
  ["**Neuromuscular blockade**","**Curare-like**, **reversible**","**Kanamycin** at high dose"]]},
 {title:"Factors that increase aminoglycoside toxicity", head:["Factor"], rows:[
  ["**Higher doses**"],["Therapy longer than 5 days"],["**Older age**"],["**Renal impairment**"],
  ["**Loop diuretics**, **vancomycin**, **amphotericin B**, **cyclosporine**"]]},
 {title:"The individual aminoglycosides", head:["Drug","Defining point"], rows:[
  ["**Gentamicin**","Serious Gram-negative infection in combination. Not for pneumonia alone"],
  ["**Streptomycin**","Second-line antituberculosis. Irreversible vestibular toxicity"],
  ["**Tobramycin**","Best **Pseudomonas** activity; inhaled in cystic fibrosis"],
  ["**Amikacin**","From **kanamycin**; resists inactivating enzymes; auditory CN VIII toxicity"],
  ["**Netilmicin**","Extra **ethyl group** protects from enzymes"],
  ["**Neomycin**","Topical and oral only; number one cause of oto- and nephrotoxicity"],
  ["**Kanamycin**","MDR tuberculosis; curare-like blockade"],
  ["**Paromomycin**","**Intestinal protozoa**"],
  ["**Plazomicin**","From **sisomicin**; complicated UTI only"],
  ["**Spectinomycin**","**Aminocyclitol**; **Neisseria gonorrhoeae** only"]]},
 {title:"Macrolides", head:["Drug","Structure","Key point"], rows:[
  ["**Erythromycin**","**14-atom lactone ring**, **desosamine** and **cladinose**","**Destroyed by stomach acid**; inhibits CYP450; estolate causes cholestatic hepatitis"],
  ["**Clarithromycin**","Methyl group at position 6","**Mycobacterium avium complex**; half-life `6 hours`"],
  ["**Azithromycin**","Nitrogen in a 15-membered ring","Half-life about `3 days`; QT prolongation; no CYP450 effect"]]},
 {title:"Macrolide activity", head:["Good","Variable","Poor or none"], rows:[
  ["**Atypicals**, **Streptococcus**, **Corynebacterium**, **Listeria**, **Clostridium perfringens**, **Bordetella pertussis**, **Campylobacter**, **Helicobacter pylori**","**Staphylococcus aureus**, **Haemophilus influenzae**, **Neisseria**, **nontuberculous mycobacteria**, **Rickettsia**, **Toxoplasma**","**Enteric Gram-negative bacilli**, most aerobic Gram-negatives, **most anaerobes**, **Pseudomonas**"]]},
 {title:"Macrolide resistance", head:["Mechanism"], rows:[
  ["Reduced permeability or active efflux"],
  ["Esterases from Enterobacterales that hydrolyze macrolides"],
  ["Modification of the binding site, or ribosomal protection"]]},
 {title:"Ketolides and other macrolides", head:["Drug","Point"], rows:[
  ["**Fidaxomicin**","18-ring macrocycle; binds RNA polymerase sigma subunit; for **Clostridioides difficile**"],
  ["**Telithromycin**","Limited by **serious hepatotoxicity**; **contraindicated in myasthenia gravis**"],
  ["**Solithromycin**","**Fluoroketolide**, **not FDA approved**"]]},
 {title:"Clindamycin", head:["Item","Detail"], rows:[
  ["**Origin**","Chlorine-substituted derivative of lincomycin"],
  ["**Binding**","**50S subunit**, near the erythromycin site"],
  ["**Blocks**","**Initiation complexes**, **aminoacyl-tRNA translocation**, **peptide-chain elongation**"],
  ["**Sensitive**","**Streptococci**, **staphylococci**, **pneumococci**, **MRSA**, **anaerobes**"],
  ["**Resistant**","**Enterococci**, **Gram-negative aerobes**"],
  ["**Kinetics**","**`90%` protein-bound**, **no renal adjustment**, half-life `3 hours`"],
  ["Signature toxicity","**Clostridium difficile associated colitis**"]]},
 {title:"Chloramphenicol", head:["Item","Detail"], rows:[
  ["**Binding**","Reversible, 50S subunit"],
  ["**Blocks**","Aminoacyl-tRNA at the A site and **peptidyl transferase**"],
  ["**Entry**","**Facilitated diffusion**"],
  ["**Resistance**","**Chloramphenicol acetyltransferase**, plasmid-encoded"],
  ["**CSF**","**Equal to serum concentration**"],
  ["**Parenteral form**","**Chloramphenicol succinate**, a prodrug; `10%` of dose is active"],
  ["**Adverse effects**","Reversible marrow suppression, irreversible aplastic anemia, **Gray Baby Syndrome**"]]},
 {title:"Oxazolidinones", head:["Item","Detail"], rows:[
  ["**Agents**","**Linezolid**, **tedizolid**"],
  ["**Binding site**","**23S ribosomal RNA of the 50S subunit**, unique, **no cross-resistance**"],
  ["**Effect**","**Bacteriostatic**, but **bactericidal against streptococci**"],
  ["**Dose**","`600 mg` twice daily, `100%` oral bioavailability"],
  ["**CSF**","`60 to 70%` of serum"],
  ["**Adverse effects**","Thrombocytopenia after 2 weeks, optic and peripheral neuropathy, **lactic acidosis**, **serotonin syndrome**"]]},
 {title:"Lefamulin and quinupristin-dalfopristin", head:["Drug","Detail"], rows:[
  ["**Lefamulin**","**Pleuromutilin**; the binding pocket closes around the drug; covers **Streptococcus pneumoniae**, **Haemophilus**, **Legionella**, **Mycoplasma**, **Chlamydophila**; absorbed best unfed; **CYP3A4** clearance"],
  ["**Quinupristin-dalfopristin**","Streptogramin B plus A; 50S binding; rapidly bactericidal; for VRE faecium; eliminated fecally; inhibits CYP3A4"]]},
 {title:"Source slips in this trans", head:["Item","Detail"], rows:[
  ["Byline","The header reads Dr. John Doe, July 1, 2026, a placeholder; the reference list names Dr. Reighner G. Manuel"],
  ["Figure numbering","One aminoglycoside structure figure carries no number, and the drugs-and-adverse-effects table is unnumbered"],
  ["**Case in point**","Printed twice, in short and full form, with no answer given"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
