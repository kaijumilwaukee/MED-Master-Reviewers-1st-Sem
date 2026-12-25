// PHARM20 Midterms M16 - Sulfonamides, Trimethoprim, Fluoroquinolones (part 1)
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m16", short: "M16 · Sulfonamides, Trimethoprim, Fluoroquinolones",
  meta: "Module 16 · Dr. Aileen Icban · August 25, 2026",
  look: "vivid", sections: [
  {id:"m16-s1", num:"I", title:"Overview of the Lecture", look:"plain", blocks:[
    {t:"note", label:"Source note", text:"The reference list reads: notes from the discussion by Dr. Icban, Katzung 16th edition and Goodman and Gilman 14th edition. The trans legend maps the brain icon to Must Know {MK}, the notepad icon to Old Transes {OT}, the book icon to Book {BK}, and the star to Highlighted {HL}."},
    {t:"prose", text:"This module covers three antibacterial families that are grouped together because the first two attack the same metabolic pathway and the third attacks the bacterial chromosome directly. The sulfonamides and the dihydrofolate reductase inhibitors block **folate synthesis**, the pathway bacteria use to make the purines and thymidine needed for DNA. The fluoroquinolones block the **type II topoisomerases**, the enzymes that keep bacterial DNA wound and unwound correctly during replication."},
    {t:"figure", slot:"m16-f1", caption:"Figure No. 1 Sulfonamides, trimethoprim, and fluoroquinolones", note:"The trans's own overview tree: the antimetabolites split into sulfonamides, trimethoprim and the TMP-SMX combination, while the fluoroquinolones split into the narrow-spectrum 1st generation and the wide-spectrum 2nd and 3rd generation agents."},
    {t:"key", label:"The three families in one line each", items:[
      "**Sulfonamides** are structural analogs of **para-aminobenzoic acid (PABA)**, the natural substrate of the first enzyme of folate synthesis, and they block **dihydropteroate synthase**.",
      "**Dihydrofolate reductase (DHFR) inhibitors**, namely trimethoprim, pyrimethamine and iclaprim, block the next enzyme down the same pathway.",
      "**Fluoroquinolones**, nicknamed the DNA disruptors, inhibit **DNA gyrase**, which is topoisomerase II, and **topoisomerase IV**."
    ]},
    {t:"table", title:"Abbreviations Used in This Module", head:["Abbreviation","What it stands for"], rows:[
      ["PABA","Para-aminobenzoic acid"],
      ["DHFR","Dihydrofolate reductase"],
      ["DHF and THF","Dihydrofolic acid and tetrahydrofolic acid"],
      ["TMP-SMX","Trimethoprim-sulfamethoxazole, also written TMP-SMZ or co-trimoxazole"],
      ["MTX","Methotrexate"],
      ["UTI","Urinary tract infection"],
      ["RTI","Respiratory tract infection"],
      ["GIT","Gastrointestinal tract"],
      ["BID, TID, QID","Twice daily, three times daily, four times daily"],
      ["Vd","Volume of distribution"],
      ["GFR","Glomerular filtration rate"],
      ["CSF","Cerebrospinal fluid"],
      ["IBD","Inflammatory bowel disease"],
      ["MSSA and MRSA","Methicillin-susceptible and methicillin-resistant Staphylococcus aureus"],
      ["VISA and VRSA","Vancomycin-intermediate and vancomycin-resistant Staphylococcus aureus"],
      ["G6PD","Glucose-6-phosphate dehydrogenase"],
      ["MDR-TB","Multidrug-resistant tuberculosis"],
      ["CAP","Community-acquired pneumonia"],
      ["INR","International normalized ratio"],
      ["HPN","Hypertension"]
    ]},
    {t:"note", label:"Spelling in the trans", text:"The trans uses the British spellings **gonorrhoea** and **tularaemia**, writes **Perfloxacin** for pefloxacin, **Delagloxacin** for delafloxacin, **Capacitabine** for capecitabine and **Gillman** for Gilman. The corrected spellings are used in the explanations here. Trimethoprim's effect on the distal tubule is described in the trans as **amiloride-like**."},
    {t:"case", label:"Question", prompt:"A 42-year-old man with advanced HIV infection and acute Pneumocystis jirovecii pneumonia is started on high-dose antimicrobial therapy. Laboratory monitoring on day 4 reveals a serum potassium rise from 4.2 mEq/L to 5.8 mEq/L. Which specific drug in his regimen is responsible for this hyperkalemia by blocking renal sodium channels in the distal tubule? A. Sulfamethoxazole, B. Trimethoprim, C. Pyrimethamine, D. Sulfadiazine.", answer:"**Trimethoprim.** Trimethoprim blocks the **epithelial sodium channel** in the distal tubule, acting much like the potassium-sparing diuretic **amiloride**. Blocking sodium reabsorption there removes the electrical driving force for potassium secretion, so potassium is retained and the serum level rises. This is a predictable effect of the high doses used for Pneumocystis, not an allergy."}
  ]},
  {id:"m16-s2", num:"II", title:"Sulfonamides: Structure and General Properties", look:"plain", blocks:[
    {t:"prose", text:"The sulfonamides are the oldest class here, and nearly everything about them, from how they work to how they harm, follows from one fact: they look like **PABA**, the building block bacteria use to make folate."},
    {t:"figure", slot:"m16-f2", caption:"Figure No. 2 Structure analogs of para-aminobenzoic acid (PABA)", note:"Sulfanilamide, sulfadiazine, sulfamethoxazole, sulfisoxazole and sulfacetamide shown beside PABA itself. The shared benzene ring with an amino group at one end is what the bacterial enzyme mistakes for PABA."},
    {t:"key", label:"Physical and chemical properties from the trans", items:[
      "**Most are insoluble in water.** This is why they can come out of solution inside the renal tubules.",
      "They have the same structure, that is they are structural analogs, as para-aminobenzoic acid (PABA).",
      "PABA is a precursor required for bacterial folic acid synthesis, which in turn is necessary for **purine and thymidine production**, that is for DNA synthesis.",
      "**Sulfanilamide is the main structure** from which all the others are built.",
      "Any modification in the amide NH2 group, called the N1 position, determines the **efficacy and potency** of the different sulfonamides.",
      "Heterocyclic aromatic nuclei at N1 yield highly potent compounds. A heterocyclic ring is a ring containing an atom other than carbon, such as nitrogen or sulfur.",
      "They are more soluble in alkaline urine than in acidic urine, so some of them cause **crystalluria**, meaning drug crystals forming in the urine.",
      "To improve their excretion, **alkalinize the urine by adding sodium bicarbonate**."
    ]},
    {t:"note", label:"Source note", text:"The trans writes \"alkalinise the threonine by adding sodium bicarbonate\" in this line. The sense required by the surrounding text, and by standard pharmacology, is alkalinizing the urine; threonine is an amino acid and plays no part here."},
    {t:"key", label:"Bacteriostatic alone, bactericidal in combination", items:[
      "Sulfonamides are **bacteriostatic**, meaning they halt bacterial growth rather than killing the organism outright.",
      "When combined with trimethoprim, which inhibits dihydrofolate reductase, they produce a sequential blockade of folate synthesis and become bactericidal, meaning they now kill.",
      "The combination **has a higher efficacy** than either drug alone."
    ]}
  ]},
  {id:"m16-s3", num:"III", title:"Sulfonamides: Mechanism of Action", look:"plain", blocks:[
    {t:"figure", slot:"m16-f3", caption:"Figure No. 3 Actions of sulfonamide and trimethoprim", note:"The two drugs block two consecutive enzymes of the same pathway."},
    {t:"figure", slot:"m16-f10", caption:"Figure No. 10 Synergistic Effect of Sulfonamide and DHFR inhibitor", note:"The pathway drawn out: pteridine plus PABA, then dihydropteroate synthase, then dihydropteroic acid, then dihydrofolic acid, then dihydrofolate reductase, then tetrahydrofolic acid, then purines, then DNA."},
    {t:"flow", title:"The bacterial folate pathway, step by step", nodes:[
      {t:"PABA plus pteridine", sub:"The two raw materials the bacterium starts with."},
      {t:"Dihydropteroate synthase", sub:"The enzyme that joins them. **This is the sulfonamide target.**"},
      {t:"Dihydropteroic acid", sub:"The first product, which goes on to become folic acid."},
      {t:"Dihydrofolic acid (DHF)", sub:"Formed after glutamate is added."},
      {t:"Dihydrofolate reductase", sub:"The enzyme that reduces DHF. **This is the trimethoprim target.**"},
      {t:"Tetrahydrofolic acid (THF)", sub:"The active folate that enters the one-carbon cycle."},
      {t:"Purines and thymidine", sub:"The DNA letters built using THF."},
      {t:"DNA synthesis and bacterial replication", sub:"The end point that both drugs are trying to stop."}
    ]},
    {t:"key", label:"Folate synthesis inhibition, in the trans's own words", items:[
      "How is folate synthesis inhibited? By inhibiting the enzyme dihydropteroate synthase.",
      "When dihydropteroate synthase is inhibited, less dihydropteroic acid is made, and dihydropteroic acid is necessary for folic acid synthesis.",
      "This folic acid is involved in DNA synthesis, and this DNA synthesis is involved in bacterial replication.",
      "If dihydrofolate reductase is inhibited, less tetrahydrofolic acid is formed, leading to less bacterial DNA synthesis and growth.",
      "Sulfonamides inhibit the synthesis of folate, which is crucial for bacterial growth and survival."
    ]},
    {t:"case", label:"Question", prompt:"Question #1 from the trans: how would you inhibit bacterial synthesis with sulfonamides?", answer:"**By inhibiting the enzymes.** Less dihydrofolic acid means less bacterial replication."},
    {t:"key", label:"Mimicking PABA", items:[
      "Sulfonamides resemble or mimic p-aminobenzoic acid (PABA), which is essential for folate production in bacteria.",
      "Because the drug mimics PABA, dihydropteroic acid and dihydrofolic acid synthesis do not proceed normally. Instead of PABA, the **sulfonamide is added to the pteridine**, so there is a decrease in DNA synthesis.",
      "The drug inhibits dihydropteroate synthase by combining with pteridine to form an inactive, dead-end product, completely halting the production of dihydrofolic acid."
    ]},
    {t:"key", label:"Synergism", items:[
      "Definition: when two drugs are combined, the efficacy is greater than when either is given alone.",
      "**Example:** if you give a sulfonamide, dihydropteroate synthase is inhibited; if you also give trimethoprim, you inhibit another enzyme, **further reducing the synthesis of tetrahydrofolic acid**.",
      "This is called sequential blockade because the two drugs inhibit two consecutive steps in the same folate synthesis pathway. Sulfonamides inhibit dihydropteroate synthase, while trimethoprim inhibits dihydrofolate reductase. By blocking the pathway at two different points, the combination produces a much greater reduction in active folate and therefore a greater antibacterial effect than either drug alone.",
      "While individually they are only bacteriostatic due to residual tetrahydrofolic acid synthesis from abundant PABA, combining the two drugs completely blocks the pathway to achieve a synergistic, bactericidal effect."
    ]},
    {t:"checks", title:"Mnemonic: which drug hits which enzyme", items:[
      {k:"SS", v:"**Sulfonamide - Synthase.** Sulfonamide inhibits dihydropteroate **synthase**."},
      {k:"TR", v:"**Trimethoprim - Reductase.** Trimethoprim inhibits dihydrofolate **reductase**."}
    ]},
    {t:"ai", title:"See AI explanation", items:[
      {p:"The trans states that humans are spared by these drugs but does not spell out why. This explanation is Claude's, built on the pathway the trans itself draws."},
      {h:"Why the sulfonamides do not poison human cells"},
      {why:[{icon:"shield", tone:"teal", title:"Humans have no dihydropteroate synthase", text:"Sulfonamides are essentially non-toxic to the folate pathway of human cells.", why:"Bacteria must **synthesize** folate from PABA because they cannot take folate up from outside. Humans do the opposite: we cannot make folate at all and must absorb **preformed dietary folate** through a carrier in the gut. Because we never run the dihydropteroate synthase step, a drug that blocks it has no human target to hit. This is called **selective toxicity**."},
      {icon:"alert", tone:"orange", title:"But trimethoprim's target does exist in humans", text:"Trimethoprim is a weak inhibitor of the human enzyme, not a non-inhibitor.", why:"Human cells **do** have dihydrofolate reductase. Trimethoprim is selective only because it binds the bacterial enzyme roughly ten thousand times more tightly than the human one. That margin is wide but not infinite, which is why high-dose or prolonged TMP-SMX produces the antifolate blood picture, that is **megaloblastic anemia, leukopenia and thrombocytopenia**, in people whose folate stores are already low."}]}
    ]}
  ]},
  {id:"m16-s4", num:"IV", title:"Sulfonamides: Resistance", look:"plain", blocks:[
    {t:"prose", text:"Knowing the mechanism of action of sulfonamides, we can understand the mechanisms of resistance. Each mechanism undoes one requirement of the drug's action: the drug must outcompete PABA, it must bind the enzyme, and it must get inside the cell."},
    {t:"figure", slot:"m16-f4", caption:"Figure No. 4 Resistance of sulfonamide and trimethoprim", note:"Impaired permeability to the sulfonamides, and an altered dihydropteroate synthase, both shown blocking the drug's effect on the pathway."},
    {t:"key", label:"The three mechanisms", items:[
      "**Increased PABA production.** Since sulfonamides are PABA analogs and normally compete with PABA for dihydropteroate synthase, an overproduction of PABA allows PABA to outcompete the sulfonamide. Because more PABA is available, folate synthesis can continue despite the presence of the drug.",
      "Decreased affinity of dihydropteroate synthase for sulfonamides. A change in the target enzyme causes it to **have decreased affinity for sulfonamides**, so the sulfonamide can no longer bind effectively, **while the enzyme can still utilize PABA**. Therefore folate synthesis continues.",
      "**Decreased permeability of sulfonamides.** Resistance can occur through decreased permeability or reduced uptake of the sulfonamide into the bacterial cell. If less drug enters, there is less sulfonamide available to inhibit dihydropteroate synthase."
    ]},
    {t:"checks", title:"Mnemonic: PAP equals sulfonamide resistance", items:[
      {k:"P", v:"**PABA up.** Increased PABA production outcompetes the drug."},
      {k:"A", v:"**Affinity down.** The target enzyme no longer binds the drug well."},
      {k:"P", v:"**Permeability down.** Less drug gets into the cell."}
    ]}
  ]},
  {id:"m16-s5", num:"V", title:"Sulfonamides: Antimicrobial Coverage", look:"plain", blocks:[
    {t:"case", label:"Question", prompt:"Question #2 from the trans: are sulfonamides considered a broad spectrum or a narrow spectrum antibiotic?", answer:"They are considered broad-spectrum antibiotics because they have antimicrobial activity against a wide range of organisms, including both Gram-positive and Gram-negative bacteria. They also have activity against some other organisms, such as **Nocardia** and certain **protozoa**. Because of this relatively broad antimicrobial coverage, we classify sulfonamides as broad-spectrum agents."},
    {t:"figure", slot:"m16-f5", caption:"Figure No. 5 Antimicrobial Coverage", note:"The coverage grid as the trans draws it, with the three columns of organisms covered and the three categories at the bottom that are not."},
    {t:"table", title:"Organisms Covered by Sulfonamides", head:["Gram positive","Gram negative","Others"], rows:[
      ["Staphylococcus aureus","Klebsiella","Nocardia"],
      ["Streptococcus pyogenes","Escherichia coli","Chlamydia"],
      ["Streptococcus pneumoniae","Enterobacter","Protozoa, as in malaria"],
      ["","Salmonella","Toxoplasma"],
      ["","Shigella","Pneumocystis jirovecii"],
      ["","Moraxella catarrhalis",""],
      ["","Proteus mirabilis",""],
      ["","Burkholderia cepacia",""],
      ["","Stenotrophomonas maltophilia",""]
    ]},
    {t:"table", title:"Important Organisms NOT Covered by Sulfonamides", head:["Organism","What happens","Why it matters"], rows:[
      ["Anaerobes","**Poor activity**","They should not be relied upon for infections involving significant anaerobic organisms, such as intra-abdominal infections following a ruptured appendix"],
      ["Rickettsia","**May stimulate growth**","Sulfonamides are not effective against Rickettsia and may in fact stimulate its growth, so they should be avoided in suspected rickettsial infections such as Rocky Mountain spotted fever"],
      ["Pseudomonas aeruginosa","**Intrinsically resistant**","Sulfonamides have no useful activity because this organism is resistant from the outset, not through acquired change"]
    ]},
    {t:"note", label:"Key limitation", text:"Sulfonamides are broad-spectrum but are not used as first-line drugs because of increasing resistance. The trans names increasing resistance in Shigella, Escherichia coli and Neisseria meningitidis, and notes that resistance is now widespread among pneumococci, meningococci, streptococci, staphylococci and gonococci, so sulfonamides are rarely used as single agents."}
  ]},
  {id:"m16-s6", num:"VI", title:"Important Drug Combinations", look:"plain", blocks:[
    {t:"prose", text:"Because a sulfonamide alone is only bacteriostatic and resistance is common, the clinically useful preparations are nearly all **fixed combinations with a dihydrofolate reductase inhibitor**, exploiting the sequential blockade described above."},
    {t:"table", title:"The Three Classic Combinations", head:["Combination","Trade or common name","Used for"], rows:[
      ["Sulfadoxine plus pyrimethamine","**Fansidar**","Malaria; works by blocking two sequential steps in folate synthesis"],
      ["Sulfadiazine plus pyrimethamine plus folinic acid","No single trade name","Toxoplasmosis; folinic acid is added to protect the patient's own marrow"],
      ["Trimethoprim plus sulfamethoxazole","**TMP-SMX or co-trimoxazole**","The general-purpose antibacterial combination, with synergistic activity from sequential inhibition"]
    ]},
    {t:"key", label:"Toxoplasmosis, explained", items:[
      "Toxoplasmosis is an infection caused by the protozoan parasite Toxoplasma gondii.",
      "One important route of transmission is through cat feces, particularly by way of contaminated soil, food or water.",
      "It can also be acquired by **eating undercooked meat containing tissue cysts**, and it **can be transmitted congenitally**, meaning from mother to fetus."
    ]},
    {t:"key", label:"The five pathogens for which TMP-SMX is the first-line drug of choice", items:[
      "**P - Pneumocystis jirovecii**",
      "**P - Proteus**",
      "**N - Nocardia**",
      "**T - Toxoplasma**",
      "**M - Moraxella**",
      "**B - Burkholderia cepacia**"
    ]},
    {t:"note", label:"Trans mnemonic", text:"The trans gives this list the letters **P-N-T-M-B** and the memory phrase \"Pinger-Pinger-nails-toes-money-b\". Note that the trans calls it five specific pathogens while listing six entries, because the two P organisms, Pneumocystis and Proteus, are counted together."},
    {t:"figure", slot:"m16-f11", caption:"Figure No. 11 Therapeutic applications of cotrimoxazole (combination of sulfamethoxazole and trimethoprim)", note:"The textbook panel grouping co-trimoxazole's uses by site: MRSA skin and soft tissue, respiratory, prostate and urinary tract, gastrointestinal, listeriosis and Pneumocystis pneumonia."}
  ]},
  {id:"m16-s7", num:"VII", title:"Sulfonamides: Clinical Uses", look:"plain", blocks:[
    {t:"figure", slot:"m16-f6", caption:"Figure No. 6 Clinical Uses of Sulfonamide", note:"The four clinical blocks the trans highlights: urinary tract infection, nocardiosis, toxoplasmosis and prophylaxis."},
    {t:"table", title:"Table No. 1 Clinical Uses of Sulfonamides", head:["Indication","Description"], rows:[
      ["**Urinary tract infection**","**TMP-SMX is first-line.** Doc notes that because of its adverse effects it is now rarely used as the first-line agent in practice. **Sulfisoxazole** `2 to 4 g` initially, then `1 to 2 g` orally four times a day for `5 to 10 days`"],
      ["**Nocardiosis**","**Drug of choice: TMP-SMX.** Alternatively **sulfisoxazole or sulfadiazine** `6 to 8 g` per day until manifestations resolve, combined with ampicillin, erythromycin or streptomycin"],
      ["**Toxoplasmosis**","**Pyrimethamine plus sulfadiazine.** Maintain a `2 L` fluid intake daily to prevent crystalluria"],
      ["**Prophylaxis**","Especially for **Pneumocystis jirovecii**. Also for streptococcal infection and rheumatic fever, though **not the first choice**. The white blood cell count is checked weekly during the first 8 weeks"]
    ]},
    {t:"note", label:"Resistance note", text:"The trans flags that there is increasing resistance to sulfonamides among **Shigella, Escherichia coli and Neisseria meningitidis**, and that sulfonamides are rarely used as single agents because resistance is now widespread among **pneumococci, meningococci, streptococci, staphylococci and gonococci**."},
    {t:"case", label:"Question", prompt:"Name a drug that can be used in the management of meningitis that crosses the blood brain barrier.", answer:"**Ceftriaxone.** Among the sulfonamides themselves, **sulfadiazine and sulfisoxazole** are the two that reach the cerebrospinal fluid."}
  ]},
  {id:"m16-s8", num:"VIII", title:"Classification of Sulfonamides", look:"plain", blocks:[
    {t:"prose", text:"The trans classifies the sulfonamides two ways: by **route**, which tells you where the drug will act, and by **half-life**, which tells you how often it must be given."},
    {t:"figure", slot:"m16-f7", caption:"Figure No. 7 Sulfonamides: Classification By Route", note:"Oral absorbable, oral non-absorbable and topical agents side by side. The footer reads: oral absorbable agents distribute widely, into tissues, cerebrospinal fluid, the placenta and the fetus."},
    {t:"table", title:"Classification by Route", head:["Group","Members","Where they act"], rows:[
      ["**Oral absorbable**","Sulfamethoxazole, usually combined with trimethoprim as TMP-SMX; sulfadiazine","Distribute widely into tissues, cerebrospinal fluid, the placenta and the fetus"],
      ["**Oral non-absorbable**","**Sulfasalazine**","Stays in the gut lumen, where it acts locally as an anti-inflammatory"],
      ["**Topical**","**Sulfacetamide** for the eye; **silver sulfadiazine** for burns","High aqueous concentrations where applied, with little systemic absorption"]
    ]},
    {t:"key", label:"The three agents the trans singles out", items:[
      "Sulfasalazine has less antibacterial activity compared with its anti-inflammatory effects. Its main indication is treating **inflammatory bowel disease (IBD)** {OT}, and it is also used in rheumatoid arthritis.",
      "**Sulfacetamide is rarely used per orem**, meaning by mouth, because of its adverse effects. It is mainly used topically for the treatment of bacterial conjunctivitis {OT}.",
      "Sulfadiazine is used for the treatment of burns, as silver sulfadiazine {OT}."
    ]},
    {t:"figure", slot:"m16-f8", caption:"Figure No. 8 Sulfonamides: Classification Based on Half-life", note:"Short, intermediate and long half-life agents with their dosing consequences."},
    {t:"table", title:"Classification by Half-life", head:["Group","Half-life","Member","Properties"], rows:[
      ["**Short**","`4 to 6` hours","**Sulfisoxazole**","Prompt oral absorption, peak level at `1 to 4` hours, requires frequent dosing"],
      ["**Intermediate**","`10 to 12` hours","**Sulfamethoxazole** and **sulfadiazine**","Slower oral absorption, peak level at `6 to 8` hours; sulfadiazine peaks at `3 to 6` hours in about `13%`"],
      ["**Long**","`7 to 9` days","**Sulfadoxine**","Intermediate oral absorption, allows weekly dosing, given with pyrimethamine for malaria"]
    ]},
    {t:"key", label:"Two practice points on sulfisoxazole", items:[
      "Sulfisoxazole is mainly used for the management of cystitis.",
      "Sulfisoxazole plus erythromycin, which is NOT a first-line drug, treats **acute otitis media in children**. Amoxicillin is the first-line drug of choice for that condition."
    ]}
  ]},
  {id:"m16-s9", num:"IX", title:"Sulfonamides: Pharmacokinetics", look:"plain", blocks:[
    {t:"table", title:"Table No. 2 Pharmacokinetics of Sulfonamides", head:["ADME step","Description"], rows:[
      ["**Absorption**","Rapid, near-complete absorption from the gastrointestinal tract. Peak blood levels at `2 to 6` hours"],
      ["**Distribution**","`20 to 90%` bound to albumin. Crosses the placenta. Reaches the cerebrospinal fluid, specifically **sulfadiazine and sulfisoxazole**"],
      ["**Metabolism**","Hepatic **N4-acetylation**. The metabolite is inactive but poorly soluble in acidic urine"],
      ["**Excretion**","Renal, mainly by glomerular filtration. Also feces, bile and milk. Lipid-soluble agents are reabsorbed, which makes them longer acting"]
    ]},
    {t:"key", label:"What follows from these kinetics", items:[
      "Reduce the dose in significant renal failure. Acidic urine risks **crystalluria**, so **keep the patient well hydrated**.",
      "Crystalluria is commonly seen with sulfadiazine and sulfamethoxazole. To address it, **administer sodium bicarbonate** to alkalinize the urine.",
      "Sulfonamides are not given to pregnant women as this may lead to adverse effects.",
      "Since they are renally excreted, dose adjustment should be done when renal function is impaired."
    ]},
    {t:"case", label:"Question", prompt:"Since sulfonamides are highly protein bound, name an adverse effect when they are given to neonates.", answer:"**Kernicterus.** The sulfonamides **compete with bilirubin for albumin-binding sites**. Instead of bilirubin remaining bound to albumin, sulfonamides displace it, increasing the amount of unbound, that is free, bilirubin, which can cross the blood-brain barrier. Free bilirubin deposits in the basal ganglia and causes permanent neurological damage. For this reason sulfonamides are contraindicated in children under 2 months of age."},
    {t:"ai", title:"See AI explanation", items:[
      {p:"The trans gives the kernicterus rule and the displacement mechanism. This explanation is Claude's, and sets out why the newborn in particular is at risk."},
      {h:"Why the newborn, and not the adult, develops kernicterus"},
      {why:[{icon:"drop", tone:"orange", title:"Newborn albumin is already saturated", text:"A neonate has little spare albumin binding capacity for bilirubin.", why:"The newborn is breaking down fetal hemoglobin rapidly, so bilirubin production is high, while albumin concentration is low and the binding sites are already heavily occupied. A drug that competes for those sites therefore displaces a much larger fraction of bilirubin than it would in an adult."},
      {icon:"brain", tone:"red", title:"The newborn blood brain barrier is permeable", text:"Free bilirubin that would stay out of an adult brain enters the neonatal brain.", why:"Only **unconjugated, unbound** bilirubin is lipid-soluble enough to cross. The neonatal barrier is more permeable, and the basal ganglia take up the pigment, producing the yellow staining that gives kernicterus its name, along with lasting choreoathetoid cerebral palsy and deafness."},
      {icon:"clock", tone:"orange", title:"Neonatal conjugation is immature", text:"The liver cannot clear the displaced bilirubin quickly.", why:"**UDP-glucuronosyltransferase**, the enzyme that conjugates bilirubin so it can be excreted, does not reach adult activity for several weeks. Displaced bilirubin therefore stays free in the circulation instead of being conjugated away, which is why the cut-off is set at **2 months of age**."}]}
    ]}
  ]},
  {id:"m16-s10", num:"X", title:"Sulfonamides: Adverse Effects", look:"plain", blocks:[
    {t:"prose", text:"The trans organizes the adverse effects by the property of the drug that causes them, which is the most useful way to remember them: the **structural group** causes allergy, **protein binding** causes kernicterus, **renal excretion** causes crystalluria, and the **antifolate action** causes blood problems."},
    {t:"table", title:"Table No. 3 Adverse Effects of Sulfonamides", head:["Drug property","Effects"], rows:[
      ["**Structural group**","Immune complex hypersensitivity response; hypersensitivity reaction and **Stevens-Johnson syndrome**"],
      ["**Protein binding**","Displaces bilirubin from albumin, causing **kernicterus**"],
      ["**Renal excretion**","Precipitation of insoluble metabolites in acidic urine, causing **crystalluria and hematuria**; also allergic nephritis and other renal disorders"],
      ["**Hematologic**","Oxidative stress triggers hemolysis in **G6PD deficiency**, causing **hemolytic anemia**. Bone marrow suppression causes aplastic anemia, granulocytopenia, thrombocytopenia or leukemoid reactions"]
    ]},
    {t:"key", label:"From Batch 2028 {OT}", items:[
      "The hematologic adverse effects of sulfonamides occur mostly when the drug is given for long periods and in high doses.",
      "Administering a sulfonamide for a prolonged period requires monitoring the blood count.",
      "Side effects occur at 6 to 8 weeks of treatment, including acute hemolytic anemia in G6PD-deficient patients.",
      "Since they inhibit DNA synthesis by reducing folic acid synthesis, bone marrow may also be affected in prolonged use, hence the blood-related adverse effects.",
      "**The most common adverse effect is rashes.** Some patients present with a simple hypersensitivity reaction and **urticaria**, meaning hives, while some progress to Stevens-Johnson syndrome, in which mucosal edema is involved."
    ]},
    {t:"key", label:"The prescribing habit the trans teaches", items:[
      "When prescribing a drug, you must ask whether the patient has a history of previous drug intake that caused any adverse reaction.",
      "Aside from hypersensitivity reactions, also ask if the drug previously caused diarrhea or other side effects.",
      "**Suitability:** if the patient had prior exposure to the drug and experienced adverse effects, it should be considered only as a second-line option.",
      "Therefore, you should know why that drug was given, in this order: **efficacy and coverage**, then **safety**, then **suitability**."
    ]}
  ]},
  {id:"m16-s11", num:"XI", title:"Sulfonamides: Drug Interactions and Contraindications", look:"plain", blocks:[
    {t:"key", label:"Drug interactions", items:[
      "**Sulfonamides inhibit CYP2C9**, so drugs metabolized by CYP2C9 may have their metabolism inhibited as well. Examples are **anticoagulants, sulfonylureas and phenytoin**.",
      "Any drug with the same structure as a sulfonylurea or a sulfonamide is at risk for a hypersensitivity reaction, which is why a sulfa allergy is asked about before several unrelated drug classes.",
      "Drug interaction with sulfonamides happens mainly by **inhibiting drug metabolism** and by **competing for protein binding**."
    ]},
    {t:"table", title:"Drugs Whose Effect Sulfonamides Increase", head:["Drug","Result"], rows:[
      ["**Warfarin** and other anticoagulants","Bleeding risk; free drug rises after displacement from albumin"],
      ["**Sulfonylureas**","Hypoglycemia"],
      ["**Phenytoin**","Phenytoin toxicity, with **nystagmus, ataxia and central nervous system toxicity**"],
      ["**Methotrexate**","Serum levels rise after displacement from albumin"]
    ]},
    {t:"key", label:"Contraindications", items:[
      "Avoided in newborns and infants under 2 months of age, because of the **risk of kernicterus**.",
      "**Pregnant women at term.**",
      "**Patients taking methenamine**, because the sulfonamide **crystallizes with formaldehyde**, which methenamine releases in acidic urine.",
      "**Known sulfa hypersensitivity or G6PD deficiency.**"
    ]}
  ]},
  {id:"m16-s12", num:"XII", title:"Dihydrofolate Reductase Inhibitors", look:"plain", blocks:[
    {t:"prose", text:"These drugs **act synergistically with sulfonamides, making them bactericidal**. All three block the same enzyme; what separates them is which organism's enzyme they are best at blocking."},
    {t:"figure", slot:"m16-f9", caption:"Figure No. 9 MOA of DHFR Inhibitors", note:"Sulfonamides block PABA incorporation at the start of the pathway; trimethoprim, pyrimethamine, iclaprim and methotrexate all block dihydrofolate reductase further down."},
    {t:"table", title:"The Three DHFR Inhibitors Compared", head:["Drug","Target organisms","Key points"], rows:[
      ["**Trimethoprim**","Bacteria, both **gram-positive and gram-negative**","Selectively inhibits bacterial DHFR; a far weaker inhibitor of the human enzyme. **Bacteriostatic alone; bactericidal combined with sulfamethoxazole**"],
      ["**Pyrimethamine**","**Protozoa**","**Toxoplasmosis** with sulfadiazine; **malaria** with sulfadoxine, that is Fansidar"],
      ["**Iclaprim**","**Resistant gram-positive bacteria**","**MRSA** and **vancomycin-intermediate or vancomycin-resistant Staphylococcus aureus**; strains resistant to macrolides, quinolones and TMP-SMX; **Streptococcus pneumoniae**, including penicillin-resistant and erythromycin-resistant strains"]
    ]},
    {t:"key", label:"Iclaprim, from Batch 2028 {OT}", items:[
      "A newer drug, not yet included in Katzung; listed in DrugBank.",
      "**Broad-spectrum antibacterial.**",
      "Active against gram-positive bacteria, including **MRSA**, **VISA**, meaning vancomycin-intermediate Staphylococcus aureus, **VRSA**, meaning vancomycin-resistant Staphylococcus aureus, and **Streptococcus pneumoniae**.",
      "Effective against strains resistant to levofloxacin and to trimethoprim-sulfamethoxazole (TMP-SMX)."
    ]},
    {t:"key", label:"Trimethoprim resistance", items:[
      "Acquisition of a plasmid that encodes an altered dihydrofolate reductase. A plasmid is a small circle of DNA that bacteria pass to one another.",
      "**TMP-SMX-resistant Staphylococcus aureus and Enterobacteriaceae** are seen in **AIDS patients**, in whom the drug is used as prophylaxis for Pneumocystis jirovecii.",
      "Resistance also results from reduced or impaired cell permeability and from **decreased affinity to the enzyme**."
    ]},
    {t:"key", label:"Why the combination is synergistic, from the books", items:[
      "**Katzung:** combination of a sulfonamide with an inhibitor of dihydrofolate reductase, trimethoprim or pyrimethamine, provides synergistic activity because of sequential inhibition of folate synthesis {BK}.",
      "**Goodman and Gilman:** coadministration of a sulfonamide and trimethoprim introduces sequential blocks in the biosynthetic pathway for tetrahydrofolate; the combination is much more effective than either agent alone {BK}."
    ]}
  ]},
  {id:"m16-s13", num:"XIII", title:"Trimethoprim-Sulfamethoxazole: Therapeutic Uses", look:"plain", blocks:[
    {t:"table", title:"TMP-SMX by Site of Infection", head:["Site","Indication and detail"], rows:[
      ["**Urinary tract infection**","**TMP-SMX for 3 days**, a three-day course for uncomplicated urinary tract infection. Also **bacterial prostatitis**, since the drug has a **high volume of distribution** in different body fluids"],
      ["**Respiratory tract infection**","**Chronic bronchitis**; **otitis media in children**; **acute maxillary sinusitis in adults**, caused by Haemophilus influenzae and Streptococcus pneumoniae. It covers streptococci, but is not first line because of the increased rate of resistance to co-trimoxazole. It should not be used in streptococcal pharyngitis"],
      ["**Gastrointestinal tract**","An alternative for shigellosis, but resistance is high, so **quinolones are preferred**"],
      ["**Pneumocystis jirovecii**","**The main indication of trimethoprim-sulfamethoxazole.** Treatment: TMP `15 mg/kg/day` plus SMX `100 mg/kg/day`, divided three to four times a day. Prophylaxis: SMX `800 mg` plus TMP `160 mg` daily"],
      ["**MRSA infections**","Adjunctive therapy to incision and drainage of complicated abscesses. It is less effective than standard therapy in invasive MRSA infections, including bacteremia. The drug for MRSA is **vancomycin**"],
      ["**Enterobacter and Burkholderia cepacia**","**TMP-SMX is the first-choice agent** for these infections"]
    ]},
    {t:"note", label:"Check resistance first", text:"Up to `30%` or more of Escherichia coli and pneumococci are resistant. Confirm local resistance rates before using TMP-SMX empirically, meaning before culture results are available."}
  ]},
  {id:"m16-s14", num:"XIV", title:"Trimethoprim-Sulfamethoxazole: Pharmacokinetics", look:"plain", blocks:[
    {t:"figure", slot:"m16-f13", caption:"Figure No. 12 PK of TMP-SMX", note:"The side-by-side pharmacokinetic table from the trans, comparing trimethoprim and sulfamethoxazole on route, lipid solubility, time to peak, half-life, protein binding and urinary excretion."},
    {t:"key", label:"Absorption and dosing", items:[
      "Given **orally or intravenously**.",
      "Trimethoprim is more lipid soluble, with a large volume of distribution. Volume of distribution is the theoretical volume the drug would need if it were spread evenly at the plasma concentration, so a large value means the drug leaves the blood for the tissues.",
      "Trimethoprim is usually given in combination with a sulfonamide in a 1 to 5 ratio.",
      "One part TMP given with five parts SMX produces a peak plasma concentration in a ratio of 1 to 20.",
      "Example preparation: TMP to SMX `80/400 mg` tablet.",
      "In pediatrics: `5 to 8 mg/kg/day` of the trimethoprim component, given twice a day.",
      "In Pneumocystis jirovecii: `10 to 20 mg/kg/day` of the trimethoprim component."
    ]},
    {t:"table", title:"Trimethoprim versus Sulfamethoxazole", head:["Parameter","Trimethoprim","Sulfamethoxazole"], rows:[
      ["Peak plasma concentration","`2` hours","`4` hours"],
      ["Half-life","`11` hours","`10` hours"],
      ["Protein binding","`40%`","`65%`"],
      ["Volume of distribution","**Large**","**Smaller**"],
      ["Lipid solubility","**Higher**","Lower"],
      ["Excretion","Kidney","Kidney, with two thirds unconjugated"]
    ]},
    {t:"key", label:"Distribution and excretion", items:[
      "Trimethoprim is distributed and concentrated rapidly in tissues.",
      "Excreted in the urine within 24 hours, so dose adjustment is needed with renal insufficiency.",
      "**Two thirds of the sulfonamide is unconjugated**, meaning it is excreted unchanged rather than as the acetylated metabolite."
    ]},
    {t:"note", label:"Batch 2028 {OT}", text:"Trimethoprim increases serum creatinine but does NOT reduce true glomerular filtration rate, a picture called **pseudo-renal impairment**. Sulfonamides, by contrast, can cause actual renal injury, affecting creatinine clearance and GFR. Both drugs are excreted by the kidneys."}
  ]},
  {id:"m16-s15", num:"XV", title:"TMP-SMX: Adverse Effects and Key Interactions", look:"plain", blocks:[
    {t:"table", title:"Adverse Effects by System", head:["System","Effects"], rows:[
      ["**Hematologic, from the antifolate action**","**Megaloblastic anemia, leukopenia, thrombocytopenia.** Rarely **agranulocytosis, purpura and sulfhemoglobinemia**"],
      ["**Skin and gastrointestinal**","**Rash, the most frequent reaction**; nausea and vomiting; **glossitis and stomatitis**, meaning inflammation of the tongue and of the mouth"],
      ["**Electrolyte and renal**","**Hyperkalemia**, because trimethoprim blocks the **epithelial sodium channel**, acting like amiloride. **Permanent impairment only in pre-existing renal disease.** Trimethoprim blocks tubular creatinine secretion, so serum creatinine rises without any fall in GFR"],
      ["**Central nervous system and hepatic**","**Headache, depression, hallucinations.** **Transient jaundice leading to allergic cholestatic hepatitis**"]
    ]},
    {t:"key", label:"Pseudorenal insufficiency", items:[
      "**Trimethoprim blocks tubular creatinine secretion.**",
      "Serum creatinine rises without any fall in glomerular filtration rate.",
      "Do not mistake this for sulfonamide nephrotoxicity, which is a real injury to the kidney."
    ]},
    {t:"table", title:"Key Drug Interactions of TMP-SMX", head:["Drug","Mechanism","Result"], rows:[
      ["**Warfarin**","**CYP2C9 inhibition plus displacement from albumin**","Raised INR and bleeding risk"],
      ["**Sulfonylureas and phenytoin**","Same CYP2C9 effect","Hypoglycemia; phenytoin toxicity"],
      ["**Methotrexate**","**Displacement and additive antifolate action**","Risk of **severe myelosuppression**"],
      ["**ACE inhibitors, ARBs, spironolactone, potassium supplements**","**Additive hyperkalemia**","Dangerous rise in serum potassium"]
    ]},
    {t:"key", label:"Why methotrexate is the dangerous one", items:[
      "They have the same mechanism, by inhibiting dihydrofolate reductase.",
      "Patients who are taking methotrexate and pyrimethamine are given folinic acid concomitantly to reduce the effect of the decrease in folic acid.",
      "Folinic acid, that is leucovorin, is preferred over folic acid since it is the reduced form and can easily participate in DNA synthesis."
    ]},
    {t:"case", label:"Case 6", prompt:"A patient on warfarin is given co-trimoxazole and the INR rises sharply. What is the principal mechanism? A. Induction of CYP3A4 by trimethoprim, B. Inhibition of CYP2C9 by sulfamethoxazole reducing warfarin clearance, C. Chelation of warfarin in the gut lumen, D. Displacement of warfarin from tissue binding sites.", answer:"B. Inhibition of CYP2C9 by sulfamethoxazole, reducing warfarin clearance. The trans's rationale: this is a pharmacokinetic drug interaction inhibiting the clearance of warfarin. Warfarin's more active S-enantiomer is cleared by CYP2C9, so inhibiting that enzyme raises warfarin levels and the INR."},
    {t:"case", label:"Case", prompt:"A 40-year-old man presents with periodic diarrhea, lower abdominal cramping and intermittent rectal bleeding. He appears well-nourished with normal blood pressure, but has moderate abdominal pain and tenderness. His only medication is loperamide. Sigmoidoscopy shows mucosal edema, friability and pus. Laboratory results indicate mild anemia and low serum albumin, while stool cultures and biopsies are negative for infection. The most appropriate drug for his condition is: A. Ampicillin, B. Doxycycline, C. Norfloxacin, D. Sulfasalazine, E. Trimethoprim-sulfamethoxazole.", answer:"**D. Sulfasalazine.** The trans's rationale: the patient is suffering from inflammatory bowel disease. Ampicillin is ruled out because it is not a sulfonamide. Doxycycline is a tetracycline. Norfloxacin is a quinolone. Sulfasalazine is the answer because it has an anti-inflammatory effect. The negative cultures and biopsies rule out an infectious colitis, leaving an inflammatory one."}
  ]},
  {id:"m16-s16", num:"XVI", title:"Fluoroquinolones: Mechanism of Action", look:"plain", blocks:[
    {t:"key", label:"The class in brief", items:[
      "Also known as **DNA disruptors**, because they inhibit DNA gyrase and topoisomerase IV.",
      "**Considered bactericidal**, because **DNA replication and cell division stop**.",
      "**Concentration-dependent killing with a post-antibiotic effect.** Concentration-dependent means the higher the peak relative to the organism's minimum inhibitory concentration, the greater the kill, which is why once-daily high doses work well. A post-antibiotic effect means growth stays suppressed even after drug levels fall below the inhibitory concentration.",
      "Fluoroquinolones are classified into generations, which serve as a guide to their coverage. The generations are not included in Katzung, so Doc Icban does not require us to memorize them.",
      "**Quinolones carry the suffix -xacin** {OT}."
    ]},
    {t:"figure", slot:"m16-f12", caption:"Figure No. 12 Action of Type II DNA Topoisomerase", note:"The left half of the circle folds over the right half, the back half of the helix is cleaved, fluoroquinolones block the resealing step, and the front half of the helix passes through the break, which is then resealed."},
    {t:"prose", text:"The mechanism is **dual inhibition of bacterial type II topoisomerases**, namely **DNA gyrase and topoisomerase IV**. A topoisomerase is an enzyme that cuts DNA, passes another strand through the gap, and reseals it, which is how the cell manages the twisting that replication creates."},
    {t:"table", title:"The Two Targets Compared", head:["Enzyme","What it normally does","What inhibition causes","Mainly targets"], rows:[
      ["**DNA gyrase (topoisomerase II)**","Introduces negative supercoils so DNA can fit and unwind for replication. **Responsible for the supercoiling of DNA** {OT}","Blockade halts replication fork progression and is rapidly bactericidal. Inhibition of this enzyme **disrupts bacterial growth**","**Gram-negative bacteria**"],
      ["**Topoisomerase IV**","Separates the two daughter chromosomes after replication. **Responsible for the multiplication** {OT}","Blockade leaves interlinked DNA, and cell division fails. Inhibition of this enzyme **disrupts bacterial reproduction**","**Gram-positive bacteria**"]
    ]},
    {t:"key", label:"Why coverage varies within the class", items:[
      "Depending on their affinity for DNA gyrase or topoisomerase IV, their coverage may vary.",
      "Higher affinity to DNA gyrase means better gram-negative coverage.",
      "Higher affinity to topoisomerase IV means better gram-positive coverage."
    ]},
    {t:"ai", title:"See AI explanation", items:[
      {p:"The trans states that the fluoroquinolones are selectively toxic but does not say why the human equivalent enzyme escapes. This explanation is Claude's."},
      {h:"Why human topoisomerases are spared"},
      {why:[{icon:"shield", tone:"teal", title:"The bacterial and human enzymes are structurally different", text:"Fluoroquinolones bind bacterial gyrase far more tightly than human topoisomerase II.", why:"Human cells do have a type II topoisomerase, but it lacks the **quinolone-binding pocket** formed by the gyrA subunit of the bacterial enzyme. The affinity difference is several orders of magnitude, which is the basis of selective toxicity. Note that the anticancer drug etoposide does hit the human enzyme, showing that the human target is a real one, just not the one these antibiotics reach."},
      {icon:"alert", tone:"orange", title:"But collagen-bearing tissues are not fully spared", text:"Tendon rupture, cartilage injury and aortic dissection are class effects.", why:"These are not topoisomerase effects. Fluoroquinolones **chelate magnesium** and appear to upregulate matrix metalloproteinases, the enzymes that degrade collagen. Tissues with slow collagen turnover and poor blood supply, such as the Achilles tendon, growth-plate cartilage and the aortic media, are the ones that show the damage. This is why the drugs are avoided in children and in patients with aortic disease."}]}
    ]}
  ]},
  {id:"m16-s17", num:"XVII", title:"Fluoroquinolones: Resistance", look:"plain", blocks:[
    {t:"prose", text:"Resistance is now widespread in Escherichia coli, Pseudomonas, Salmonella and gonococci. **Culture and susceptibility testing should guide use.**"},
    {t:"table", title:"Mechanisms of Fluoroquinolone Resistance", head:["Mechanism","How it works"], rows:[
      ["**Target site mutation**","Point mutations in the quinolone-binding region of DNA gyrase (gyrA) or topoisomerase IV (parC) lower drug affinity. Stepwise mutations produce high-level resistance"],
      ["**Reduced drug access**","Loss of outer-membrane porins limits entry, and efflux pumps actively expel the drug. Both reduce intracellular concentrations"],
      ["**Plasmid-mediated protection**","Qnr proteins shield DNA gyrase from the drug; a variant aminoglycoside acetyltransferase, **AAC(6')-Ib-cr**, chemically inactivates ciprofloxacin"]
    ]}
  ]},
  {id:"m16-s18", num:"XVIII", title:"Fluoroquinolones: Pharmacokinetics", look:"plain", blocks:[
    {t:"key", label:"The two practical rules", items:[
      "**Excellent oral bioavailability and deep tissue penetration.** High oral bioavailability means intravenous therapy offers no advantage once the patient can take oral therapy, so switch early.",
      "Give fluoroquinolones 2 hours before or 6 hours after any cation-containing product. **Chelation can abolish absorption entirely.**"
    ]},
    {t:"note", label:"Source note", text:"The PowerPoint states 6 hours, but Doc mentioned 4 hours after. Both figures appear in the trans; the written slide figure is given first here."},
    {t:"table", title:"Table No. 4 Fluoroquinolones: Pharmacokinetics", head:["ADME step","Description"], rows:[
      ["**Absorption**","Rapid and near-complete oral absorption. Bioavailability approaches intravenous levels. Chelated by aluminum, calcium, magnesium, iron and zinc, so separate doses from antacids, dairy and supplements"],
      ["**Distribution**","High tissue penetration: lung, sputum, bone, cartilage, prostate. Concentrates in phagocytes and neutrophils above plasma levels. **Crosses the blood-brain and placental barriers.** Enters breast milk, a precaution in lactating mothers; **rarely used among pediatric patients**"],
      ["**Metabolism**","**Hepatic metabolism.** **Moxifloxacin undergoes the most extensive hepatic handling**"],
      ["**Excretion**","**Renal excretion, largely unchanged**, so adjust the dosage in renal insufficiency. **Urinary levels `10 to 50` times plasma**, which is the basis for urinary tract infection efficacy. Moxifloxacin is cleared by non-renal routes, so no dose adjustment is needed in renal impairment, and it is not used for urinary tract infection since it has decreased effect in the kidney"]
    ]},
    {t:"figure", slot:"m16-t5", caption:"Table No. 5 Pharmacokinetic Properties of some Fluoroquinolones", note:"Half-life, oral bioavailability, peak serum level, usual dose and primary excretion route for ciprofloxacin, delafloxacin, gemifloxacin, levofloxacin, moxifloxacin, norfloxacin and ofloxacin."},
    {t:"key", label:"Half-life and dosing frequency", items:[
      "Fluoroquinolones are classified based on their half-life, as short or long.",
      "Most are given twice a day except for those with a long half-life. The mnemonic is **LGM, read as LaGu Mo**: **Levofloxacin, Gemifloxacin, Moxifloxacin**.",
      "Moxifloxacin has the longest half-life among the three.",
      "LGM are given once a day due to their long half-life.",
      "All are excreted via the renal route except moxifloxacin, which is **cleared non-renally**, needs **no renal dose adjustment**, and has poor urinary levels, so it is not used for urinary tract infection. **Delafloxacin and gemifloxacin** are also named as exceptions."
    ]},
    {t:"figure", slot:"m16-t6", caption:"Table No. 6 Recommended Dosage of Fluoroquinolones", note:"Usual adult dosage and routes for ciprofloxacin, levofloxacin, moxifloxacin, ofloxacin and norfloxacin. Doc: no need to memorize the dosage; memorize only the half-life and the routes of administration."},
    {t:"figure", slot:"m16-t7", caption:"Routes of administration of the fluoroquinolones", note:"The trans's figure of oral and intravenous administration with biliary and urinary elimination, listing ciprofloxacin, levofloxacin, moxifloxacin, norfloxacin and ofloxacin."},
    {t:"key", label:"Routes of administration", items:[
      "**Most are available via the oral route.**",
      "They are available per orem, parenteral and topical, the topical ones being **moxifloxacin and ofloxacin** {OT}.",
      "**Given parenterally are CLOM** {OT}: **Ciprofloxacin, Levofloxacin, Ofloxacin, Moxifloxacin**.",
      "Available in an ophthalmic solution: moxifloxacin and ofloxacin {OT}.",
      "Norfloxacin is commonly used in urinary tract infection {OT}."
    ]}
  ]},
  {id:"m16-s19", num:"XIX", title:"Fluoroquinolones: Spectrum of Activity", look:"plain", blocks:[
    {t:"prose", text:"Considered broad-spectrum drugs, since they have coverage for gram-negative, gram-positive, atypical and anaerobic organisms. Broad spectrum is also the problem: overuse drives resistance and Clostridioides difficile infection, so reserve them for indications where narrower agents fail."},
    {t:"table", title:"Table No. 7 Fluoroquinolones Spectrum of Activity", head:["Organism group","Description"], rows:[
      ["**Gram-negative**","Escherichia coli, Klebsiella, Enterobacter, Salmonella, Shigella, Haemophilus influenzae, Neisseria, Pseudomonas aeruginosa with ciprofloxacin. **Main concern: Pseudomonas aeruginosa.** **Ciprofloxacin** has the highest coverage and is more effective, with **levofloxacin** and **moxifloxacin** also covering Pseudomonas. For Pseudomonas: C is greater than L and M"],
      ["**Gram-positive**","**Streptococcus pneumoniae and MSSA**, best covered by **levofloxacin, moxifloxacin and gemifloxacin**, the **respiratory agents (LGM)**. For Streptococcus pneumoniae: M is greater than L, which is greater than C. Moxifloxacin is not readily available, so the quinolone of choice is levofloxacin"],
      ["**Mycobacterium**","The mnemonic is **CLOM**: **Ciprofloxacin, Levofloxacin, Ofloxacin, Moxifloxacin.** The quinolones are second-line drugs for Mycobacterium"],
      ["**Atypicals**","**Mycoplasma pneumoniae, Chlamydia pneumoniae, Legionella.** This is the basis for their role in community-acquired pneumonia"],
      ["**Anaerobes**","**Bacteroides fragilis** and other anaerobes. Only moxifloxacin and delafloxacin have useful activity"]
    ]},
    {t:"note", label:"Reading the comparisons", text:"The shorthand **C, L, M** stands for **ciprofloxacin, levofloxacin and moxifloxacin**. The two rankings move in opposite directions: ciprofloxacin wins against Pseudomonas, a gram-negative organism, while moxifloxacin wins against Streptococcus pneumoniae, a gram-positive one. This follows directly from which topoisomerase each drug prefers."}
  ]},
  {id:"m16-s20", num:"XX", title:"Fluoroquinolones: Classification by Generation", look:"plain", blocks:[
    {t:"key", label:"The four generations in one line each", items:[
      "**1st Generation: Gram negative.**",
      "**2nd Generation: Gram negative plus Pseudomonas.**",
      "3rd Generation: Gram negative, Pseudomonas, plus Streptococcus pneumoniae and atypicals.",
      "4th Generation: Gram negative, Pseudomonas, Streptococcus pneumoniae, atypicals, plus anaerobes."
    ]},
    {t:"figure", slot:"m16-t8", caption:"Table No. 8 Fluoroquinolones Classification", note:"Nalidixic acid in the first generation; ciprofloxacin, ofloxacin and norfloxacin in the second; levofloxacin, gemifloxacin and moxifloxacin in the third; moxifloxacin, delafloxacin and trovafloxacin in the fourth, with the indication for each tier along the bottom."},
    {t:"table", title:"Table No. 9 First Generation: Nalidixic Acid", head:["Parameter","Description"], rows:[
      ["**Spectrum**","**Aerobic gram-negative bacilli only.** Mainly Enterobacteriaceae: Escherichia coli, Proteus, Klebsiella. No gram-positive, atypical or anaerobic activity"],
      ["**Pharmacokinetics**","**Well absorbed orally but rapidly metabolized.** Serum levels too low for systemic infection. Concentrates in urine, the only useful compartment"],
      ["**Indication**","Uncomplicated urinary tract infection due to susceptible gram-negative organisms. **Multidrug-resistant shigellosis.** Largely replaced by newer agents today"]
    ]},
    {t:"note", label:"Key idea for the first generation", text:"Nalidixic acid is the narrow-spectrum ancestor of the fluoroquinolones. Resistance develops rapidly and serum levels are negligible, so nalidixic acid is a urinary antiseptic, not a systemic antibiotic."},
    {t:"table", title:"Second Generation", head:["Parameter","Description"], rows:[
      ["**Gram-negative**","Excellent against Enterobacteriaceae: Escherichia coli, Klebsiella, Enterobacter. **Salmonella, Shigella, Campylobacter jejuni.** **Haemophilus influenzae, Neisseria meningitidis.** Ciprofloxacin is the most active against Pseudomonas aeruginosa"],
      ["**Gram-positive**","Moderate activity against staphylococci: MSSA susceptible, MRSA usually resistant. **Limited against streptococci and Corynebacterium.** Levofloxacin exceeds ciprofloxacin against Streptococcus pneumoniae"],
      ["**Limits and use**","**No useful anaerobic activity.** Improved intracellular penetration allows systemic therapy. Ciprofloxacin and levofloxacin are the agents used systemically"]
    ]},
    {t:"prose", text:"The third and fourth generations have a broader spectrum and increased coverage against Streptococcus pneumoniae. Because of this, they are considered respiratory quinolones."},
    {t:"table", title:"Third Generation", head:["Parameter","Description"], rows:[
      ["**Spectrum shift**","Broader gram-positive activity, especially Streptococcus pneumoniae and Staphylococcus aureus. Active against atypicals: Mycoplasma, Chlamydia, Legionella. **Weaker against gram-negatives than ciprofloxacin**"],
      ["**Moxifloxacin**","**Adds modest anaerobic activity.** Useful in intra-abdominal and mixed infections. Lacks appreciable activity against Pseudomonas aeruginosa"],
      ["**Delafloxacin**","Pneumococci, beta-hemolytic streptococci, MSSA and MRSA. **Gram-negative activity comparable to ciprofloxacin.** In vitro anaerobic activity, with clinical efficacy unproven"]
    ]},
    {t:"table", title:"Fourth Generation", head:["Parameter","Description"], rows:[
      ["**Spectrum**","**Significant activity against anaerobes.** Retains activity against Pseudomonas species. Broad gram-positive and gram-negative cover"],
      ["**Indications**","All first- to third-generation indications, except complicated urinary tract infection and pyelonephritis. **Intra-abdominal infections.** **Nosocomial pneumonia and pelvic infections**"],
      ["**Safety**","Agents in Goodman and Gilman withdrawn for adverse effects: **trovafloxacin for severe hepatotoxicity**; **clinafloxacin for phototoxicity and hypoglycemia**. Finafloxacin and besifloxacin are topical only"]
    ]},
    {t:"note", label:"Broadest spectrum, shortest lifespan", text:"Several fourth-generation agents were withdrawn for toxicity. Moxifloxacin and delafloxacin are the survivors in systemic use."},
    {t:"note", label:"Doc's notes", text:"Doc said that these fourth-generation drugs are nice to know. Some drugs may be found in the article or in Goodman and Gilman but are not included in Katzung. Only the drugs included in Katzung will be asked."}
  ]},
  {id:"m16-s21", num:"XXI", title:"Fluoroquinolones: Clinical Indications and Therapeutic Uses", look:"plain", blocks:[
    {t:"figure", slot:"m16-t10", caption:"Fluoroquinolones: Clinical Indications", note:"The trans's own crossword-style mnemonic, spelling PROSTATITIS, BRUCELLOSIS, ANTHRAX and CIPRO down and across, with the indication list in red alongside."},
    {t:"table", title:"Clinical Indications by Condition", head:["Clinical use","Fluoroquinolone(s)"], rows:[
      ["**Urinary tract infections**","**Ciprofloxacin**"],
      ["**Traveler's diarrhea**","**Ciprofloxacin, levofloxacin, ofloxacin, norfloxacin**"],
      ["**Typhoid fever**, caused by Salmonella","**Ciprofloxacin**"],
      ["**Intra-abdominal infections**","**Ciprofloxacin and levofloxacin**, used in combination with **metronidazole**"],
      ["**Prostatitis**","**Ciprofloxacin, levofloxacin, ofloxacin, norfloxacin**"],
      ["**Lung and respiratory infections**","Increased activity against Streptococcus pneumoniae: levofloxacin, gemifloxacin, moxifloxacin. For **Pseudomonas aeruginosa**: **ciprofloxacin, levofloxacin**. For multidrug-resistant tuberculosis (MDR-TB): **ciprofloxacin, levofloxacin, moxifloxacin**"],
      ["**Bone and prosthetic joint infections**","**Quinolone plus rifampin**"],
      ["**Skin and soft tissue infections**","**Levofloxacin, moxifloxacin, delafloxacin**"],
      ["**Anthrax**","**Ciprofloxacin, levofloxacin**"],
      ["**Sexually transmitted diseases**","Chlamydial urethritis and cervicitis: **ofloxacin, levofloxacin**"]
    ]},
    {t:"table", title:"Therapeutic Uses by System, with the Detail", head:["System","Points from the trans"], rows:[
      ["**Urinary tract**","**Norfloxacin for uncomplicated urinary tract infection.** All agents except moxifloxacin, which fails to reach urinary levels. Prostatitis: norfloxacin, ciprofloxacin or ofloxacin for `4 to 6` weeks"],
      ["**Gastrointestinal**","Bacterial diarrhea: Shigella, Salmonella, Campylobacter, toxigenic Escherichia coli. **Ciprofloxacin is the usual choice.** Also used in intra-abdominal infections"],
      ["**Respiratory tract**","Respiratory fluoroquinolones: levofloxacin, gemifloxacin, moxifloxacin. Cover Haemophilus influenzae, Moraxella, Staphylococcus aureus, Mycoplasma, Chlamydia pneumoniae. **Legionella pneumophila: ciprofloxacin or levofloxacin**"],
      ["**Bone, joint, soft tissue**","Ciprofloxacin for chronic osteomyelitis and septic arthritis. Diabetic foot infection, where roughly half respond. **Norfloxacin is not suitable: no systemic levels**"],
      ["**Sexually transmitted**","Chlamydial urethritis or cervicitis: ofloxacin or levofloxacin for 7 days. No longer recommended for gonorrhea in the United States, as resistance is now common. **Contraindicated in pregnancy**"],
      ["**Other indications**","Ciprofloxacin for anthrax prophylaxis and treatment, and tularemia. **Second-line agents in multidrug-resistant tuberculosis.** Febrile neutropenia: a quinolone plus an aminoglycoside, or ciprofloxacin with amoxicillin-clavulanate orally in low-risk patients"]
    ]},
    {t:"note", label:"Doc's notes", text:"Caution: avoid in pregnancy and in children, and do not use as first-line therapy for uncomplicated infections. Reserve them where narrower agents will not work."}
  ]},
  {id:"m16-s22", num:"XXII", title:"Fluoroquinolones: Adverse Effects", look:"plain", blocks:[
    {t:"table", title:"Adverse Effects and the Drugs Responsible", head:["Adverse effect","Drug or note"], rows:[
      ["**Nausea and vomiting, diarrhea, skin rash**","**All of the quinolone drugs**"],
      ["**Hepatotoxicity**","**Trovafloxacin**"],
      ["**Immune hemolytic anemia**","**Temafloxacin**"],
      ["**Cardiotoxicity**","**Grepafloxacin**, from Goodman and Gilman"],
      ["**Photosensitivity**","**Lomefloxacin, pefloxacin, sparfloxacin, clinafloxacin**"],
      ["**QTc prolongation**","**Gatifloxacin, levofloxacin, gemifloxacin, moxifloxacin, lomefloxacin, sparfloxacin.** Among the quinolones, the drug with the increased risk of QT prolongation is moxifloxacin"],
      ["**Blood glucose disturbance**","**Gatifloxacin**, in its systemic form: hyperglycemia in diabetic patients, hypoglycemia if the patient is on an oral hypoglycemic agent"],
      ["**Not recommended under 18 years old**","**Quinolones can affect cartilage**"],
      ["**Avoided in pregnancy**","**Aortic dissection or rupture** in patients with hypertension or atherosclerosis; it crosses the placental barrier"],
      ["**Tendinitis**","A commonly tested adverse effect of quinolones, aside from QT prolongation"]
    ]},
    {t:"key", label:"QT prolongation in context", items:[
      "QT prolongation has also been encountered with other drug classes, such as the macrolides.",
      "Therefore quinolones should be avoided or used cautiously in patients with arrhythmias and in patients using antiarrhythmic agents.",
      "The QT interval on the electrocardiogram measures ventricular repolarization; prolonging it raises the risk of **torsades de pointes**, a polymorphic ventricular tachycardia."
    ]},
    {t:"key", label:"Children and tendons", items:[
      "However, in clinical practice, quinolones such as ciprofloxacin may sometimes be given to children if they are strongly indicated. The potential adverse effects should be explained.",
      "The risk of tendinitis is increased in elderly patients, in patients with renal insufficiency, and in patients taking corticosteroids."
    ]}
  ]},
  {id:"m16-s23", num:"XXIII", title:"Fluoroquinolones: Drug Interactions and Contraindications", look:"plain", blocks:[
    {t:"figure", slot:"m16-q1", caption:"Drug Interaction with Ciprofloxacin", note:"Theophylline, warfarin and cyclosporine serum concentrations rise because ciprofloxacin, ofloxacin and enoxacin inhibit the P-450 pathway that would otherwise convert them to metabolites."},
    {t:"table", title:"Drug Interactions", head:["Drug","Details"], rows:[
      ["**Theophylline**","Ciprofloxacin and pefloxacin inhibit the metabolism of theophylline, so theophylline levels rise toward the toxic range"],
      ["**NSAIDs**","May augment displacement of GABA from its receptors by the quinolones, which is the basis of the seizure risk"],
      ["**Divalent and trivalent cations**","**Form complexes with calcium, iron and aluminum**, abolishing absorption"],
      ["**Class III antiarrhythmics, for example amiodarone**","**Risk of QT prolongation**"],
      ["Class IA antiarrhythmics, for example quinidine and procainamide","**Risk of QT prolongation**"]
    ]},
    {t:"note", label:"Note", text:"In giving quinolones, you must also consider the concomitant drug taken by the patient, because they have significant drug interactions. Ciprofloxacin and pefloxacin inhibit the metabolism of theophylline. The trans then asks: which among the quinolones has an increased risk for QT prolongation? **Moxifloxacin.**"},
    {t:"key", label:"Contraindications", items:[
      "**Acute sinusitis, acute bronchitis and uncomplicated cystitis.** Regulators advise reserving quinolones for patients with no alternative, because the risk of serious adverse effects outweighs the benefit in these self-limiting conditions.",
      "**Gonorrhea**, because of **widespread resistance**.",
      "**Moxifloxacin for urinary infection**, because it does not achieve reliable urinary concentrations.",
      "Ciprofloxacin as sole therapy for infections that may involve anaerobes or gram-positive organisms."
    ]}
  ]},
  {id:"m16-s24", num:"XXIV", title:"Case Studies", look:"plain", blocks:[
    {t:"case", label:"Case 1", prompt:"A 32-year-old male presents to an outpatient clinic with a 5-day history of productive cough, purulent sputum and shortness of breath. He is diagnosed with community-acquired pneumonia (CAP). It is noted that this patient has a severe ampicillin allergy, with anaphylaxis. Which of the following would be an acceptable treatment for this patient? a. Levofloxacin, b. Ciprofloxacin, c. Penicillin VK, d. Nitrofurantoin.", answer:"**a. Levofloxacin.** The trans's rationale: the causative agent of community-acquired pneumonia is Streptococcus pneumoniae. The quinolone with the highest activity against Streptococcus pneumoniae is the respiratory quinolone, levofloxacin. Ciprofloxacin has coverage for streptococci but very minimal. Penicillin VK is a beta-lactam and would cross-react with the ampicillin anaphylaxis; nitrofurantoin reaches only the urine."},
    {t:"case", label:"Case 2", prompt:"A 25-year-old woman presents with a 2-day history of dysuria with increased urinary frequency and urgency. A urine culture and urinalysis are done. She is diagnosed with a urinary tract infection caused by Escherichia coli. Which agent should be avoided in the treatment of her urinary tract infection? a. Levofloxacin, b. Cotrimoxazole, c. Moxifloxacin, d. Nitrofurantoin.", answer:"**c. Moxifloxacin.** The trans's rationale: other quinolones are indicated for urinary tract infection except moxifloxacin, because it does not concentrate in the urine, although it has coverage for gram negatives."},
    {t:"key", label:"Batch 2028's way of working Case 2 {OT}", items:[
      "In analyzing the question, we start with classifying the pathogen as gram-positive or gram-negative: Escherichia coli is gram-negative.",
      "What is the drug classification and mechanism of action of levofloxacin? A quinolone, inhibiting DNA gyrase and topoisomerase IV.",
      "Is Escherichia coli within the bacterial coverage of levofloxacin? Yes.",
      "What is the drug classification and mechanism of action of cotrimoxazole? TMP-SMX, inhibiting dihydropteroate synthase with the SMX component and dihydrofolate reductase with the TMP component.",
      "**Answer: moxifloxacin.** All of the quinolones are used to treat urinary tract infection except moxifloxacin, since it is not concentrated in the kidney. Moxifloxacin is avoided in the treatment of urinary tract infections because it does not achieve high concentrations in the urine."
    ]},
    {t:"note", label:"Source note", text:"In working Case 2, the trans writes that moxifloxacin is a \"3rd Generation Quinolone, Inhibiting Dihydropteroate synthase (SMX) and Dihydrofolate reductase (TMP)\". The mechanism given there belongs to cotrimoxazole, not to moxifloxacin; moxifloxacin inhibits DNA gyrase and topoisomerase IV, as the trans itself states in its mechanism section. The trans also places moxifloxacin in the third generation here and in the fourth generation in Table No. 8."},
    {t:"case", label:"Case 3", prompt:"A 31-year-old man has gonorrhea. He has no drug allergies, but a few years ago acute hemolysis followed use of an antimalarial drug. The physician is concerned that the patient has an accompanying urethritis caused by Chlamydia trachomatis, although no cultures or enzyme tests have been performed. Which of the following drugs will be reliably effective against both gonococci and Chlamydia trachomatis and safe to use in this patient? a. Cefixime, b. Ciprofloxacin, c. Spectinomycin, d. Sulfamethoxazole-trimethoprim, e. None of the above.", answer:"**e. None of the above.** The trans's rationale: the patient has G6PD deficiency, so sulfonamides are contraindicated. Cefixime has coverage for gonococci but not for chlamydia. Ciprofloxacin has coverage for both; however, with the antibiogram, high resistance has been noted, so it is not considered the drug of choice. Spectinomycin has coverage for gonococci but not for chlamydia. TMP-SMX is not useful, although it has coverage, because our patient has G6PD deficiency. The history of acute hemolysis after an antimalarial is the clue to G6PD deficiency."},
    {t:"table", title:"Table No. X Drug Coverage for Gonococci and Chlamydia", head:["Drug","Gonococci","Chlamydia"], rows:[
      ["**Cefixime**","Covered","Not covered"],
      ["**Ciprofloxacin**","Covered, but with high resistance","Covered, but with high resistance"],
      ["**Spectinomycin**","Covered","Not covered"],
      ["**TMP-SMX**","Not useful, because of hemolysis in this patient","Not useful, because of hemolysis in this patient"]
    ]},
    {t:"key", label:"Batch 2028 on Case 3 {OT}", items:[
      "First, classify the drugs and check if they have coverage for Neisseria gonorrhoeae and Chlamydia trachomatis.",
      "Cefixime: third-generation cephalosporin, primarily effective against gram-negative bacteria.",
      "Ciprofloxacin: quinolone, has coverage against Neisseria gonorrhoeae, though resistance is a concern.",
      "Spectinomycin: aminoglycoside, effective against Neisseria gonorrhoeae but not Chlamydia trachomatis.",
      "**Sulfamethoxazole-trimethoprim: no coverage for Neisseria gonorrhoeae.**",
      "If you give cefixime, you need to add an agent that has coverage for chlamydia, for example a **tetracycline, azithromycin or clindamycin**."
    ]},
    {t:"case", label:"Case 4", prompt:"Which drug is effective in the treatment of nocardiosis and, in combination with pyrimethamine, is prophylactic against Pneumocystis jirovecii infections in AIDS patients? a. Amoxicillin, b. Erythromycin, c. Levofloxacin, d. Sulfadiazine, e. Trimethoprim.", answer:"**d. Sulfadiazine.** The trans's rationale: trimethoprim is also indicated for Pneumocystis jirovecii, but the question asks for the drug combined with pyrimethamine. Trimethoprim is combined with sulfamethoxazole; pyrimethamine is combined with sulfadiazine. If the question did not mention \"in combination with pyrimethamine\", the possible answers would be sulfadiazine or trimethoprim."},
    {t:"key", label:"Batch 2028 on Case 4 {OT}", items:[
      "Amoxicillin is a beta-lactam, not effective against Nocardia or Pneumocystis.",
      "Erythromycin is a macrolide, not used for nocardiosis or Pneumocystis pneumonia.",
      "Levofloxacin is a quinolone, not first-line for either condition.",
      "**Sulfadiazine is a sulfonamide.**",
      "TMP-SMX is the standard first-line therapy; the active sulfonamide component is responsible for the activity. Sulfadiazine is a sulfonamide and can be used as an alternative.",
      "For **Nocardia species** the trans lists **sulfadiazine and TMP-SMZ** as the drugs, with minocycline, imipenem, amikacin and linezolid as alternatives."
    ]},
    {t:"case", label:"Case 5", prompt:"A 65-year-old woman has returned from a vacation abroad suffering from traveler's diarrhea, and her problem has not responded to antidiarrheal drugs. A pathogenic gram-negative bacillus is suspected. Which drug is most likely to be effective in the treatment of this patient? A. Ampicillin, B. Ofloxacin, C. Trimethoprim, D. Vancomycin.", answer:"**B. Ofloxacin.** The trans's rationale: with ampicillin, it would worsen the patient's diarrhea. Vancomycin is effective only against gram-positive organisms and is not effective for gram-negative bacilli; it is primarily used for MRSA and Clostridioides difficile, which is gram-positive. Trimethoprim is for gram negatives but is not the treatment of choice. Ofloxacin is a fluoroquinolone antibiotic, highly effective against gram-negative enteric organisms, traditionally used for moderate to severe traveler's diarrhea."},
    {t:"note", label:"Source note", text:"The reference list reads: notes from the discussion by Dr. Icban, Katzung 16th edition and Goodman and Gilman 14th edition."}
  ]}
  ],
  summary: [
    "Sulfonamides are structural analogs of PABA and inhibit dihydropteroate synthase.",
    "**Trimethoprim inhibits dihydrofolate reductase.** Mnemonic: **SS** Sulfonamide-Synthase, **TR** Trimethoprim-Reductase.",
    "Sulfanilamide is the main sulfonamide structure. Modification at the N1 amide NH2 group determines efficacy and potency.",
    "Heterocyclic aromatic nuclei at N1 yield highly potent compounds.",
    "Sulfonamides are more soluble in alkaline urine, so acidic urine causes crystalluria.",
    "Alkalinize the urine with sodium bicarbonate to improve excretion.",
    "Sulfonamides alone are bacteriostatic, and with trimethoprim they become bactericidal.",
    "Sequential blockade: two consecutive enzymes in the same pathway are blocked.",
    "Humans absorb preformed folate and have no dihydropteroate synthase, which is why sulfonamides are selective.",
    "Sulfonamide resistance mnemonic PAP: PABA up, Affinity down, Permeability down.",
    "Sulfonamides are broad spectrum, covering gram positives, gram negatives, Nocardia, Chlamydia and protozoa.",
    "Sulfonamides have poor activity against anaerobes.",
    "Sulfonamides may stimulate the growth of Rickettsia, so avoid them in Rocky Mountain spotted fever.",
    "**Pseudomonas aeruginosa is intrinsically resistant to sulfonamides.**",
    "Sulfadoxine plus pyrimethamine is Fansidar, used for malaria.",
    "Sulfadiazine plus pyrimethamine plus folinic acid is used for toxoplasmosis.",
    "Toxoplasma gondii is transmitted through cat feces, undercooked meat and congenitally.",
    "TMP-SMX is first-line drug of choice for Pneumocystis, Proteus, Nocardia, Toxoplasma, Moraxella and Burkholderia cepacia.",
    "TMP-SMX is the drug of choice for nocardiosis.",
    "Toxoplasmosis treatment requires a `2 L` daily fluid intake to prevent crystalluria.",
    "During sulfonamide prophylaxis the white blood cell count is checked weekly for the first 8 weeks.",
    "Sulfasalazine is oral non-absorbable and is used for inflammatory bowel disease.",
    "**Sulfacetamide is used topically for bacterial conjunctivitis.**",
    "Silver sulfadiazine is used topically for burns.",
    "Sulfisoxazole is short acting and is used for cystitis.",
    "Sulfamethoxazole and sulfadiazine are intermediate acting.",
    "Sulfadoxine is long acting with a half-life of `7 to 9` days, allowing weekly dosing.",
    "Amoxicillin is first line for acute otitis media in children, not sulfisoxazole plus erythromycin.",
    "Sulfonamides are `20 to 90%` bound to albumin.",
    "**Sulfadiazine and sulfisoxazole reach the cerebrospinal fluid.**",
    "Sulfonamides are metabolized by hepatic N4-acetylation to an inactive but poorly soluble metabolite.",
    "**Crystalluria is commonest with sulfadiazine and sulfamethoxazole.**",
    "Sulfonamides displace bilirubin from albumin and cause kernicterus in neonates.",
    "Sulfonamides are contraindicated under 2 months of age and in pregnant women at term.",
    "Stevens-Johnson syndrome is the severe hypersensitivity reaction of the sulfonamides.",
    "Rash is the most common adverse effect of sulfonamides.",
    "Sulfonamides cause hemolytic anemia in G6PD deficiency.",
    "Prolonged high-dose sulfonamide causes marrow suppression at `6 to 8` weeks.",
    "Sulfonamides inhibit CYP2C9, raising warfarin, sulfonylurea and phenytoin levels.",
    "Phenytoin toxicity presents with nystagmus, ataxia and central nervous system toxicity.",
    "Sulfonamides are contraindicated with methenamine because they crystallize with formaldehyde.",
    "Prescribing order: efficacy and coverage, then safety, then suitability.",
    "Trimethoprim is a far weaker inhibitor of the human dihydrofolate reductase than the bacterial one.",
    "Pyrimethamine targets protozoa: toxoplasmosis with sulfadiazine, malaria with sulfadoxine.",
    "Iclaprim covers MRSA, VISA and VRSA, and is not yet in Katzung.",
    "Trimethoprim resistance comes from a plasmid encoding an altered dihydrofolate reductase.",
    "TMP-SMX treats uncomplicated urinary tract infection as a 3-day course.",
    "TMP-SMX reaches the prostate because of its high volume of distribution.",
    "TMP-SMX should not be used for streptococcal pharyngitis.",
    "Quinolones are preferred over TMP-SMX for shigellosis because resistance is high.",
    "Pneumocystis jirovecii is the main indication of TMP-SMX.",
    "Pneumocystis treatment is TMP `15 mg/kg/day` plus SMX `100 mg/kg/day`, divided three to four times daily.",
    "Pneumocystis prophylaxis is SMX `800 mg` plus TMP `160 mg` daily.",
    "Vancomycin, not TMP-SMX, is the drug for invasive MRSA.",
    "TMP-SMX is first choice for Enterobacter and Burkholderia cepacia.",
    "Up to `30%` or more of Escherichia coli and pneumococci are resistant to TMP-SMX.",
    "TMP-SMX is given in a 1 to 5 ratio, giving plasma levels in a 1 to 20 ratio.",
    "A standard tablet is TMP to SMX `80/400 mg`.",
    "Trimethoprim peaks at `2` hours with a half-life of `11` hours.",
    "Sulfamethoxazole peaks at `4` hours with a half-life of `10` hours.",
    "Trimethoprim is `40%` protein bound and sulfamethoxazole is `65%`.",
    "Trimethoprim has the larger volume of distribution and higher lipid solubility.",
    "Two thirds of the sulfonamide is excreted unconjugated.",
    "Trimethoprim blocks the epithelial sodium channel like amiloride, causing hyperkalemia.",
    "Trimethoprim blocks tubular creatinine secretion, raising creatinine without lowering GFR.",
    "Pseudorenal insufficiency is trimethoprim's rise in creatinine, while sulfonamides cause true renal injury.",
    "TMP-SMX plus methotrexate risks severe myelosuppression from additive antifolate action.",
    "Folinic acid, that is leucovorin, is the reduced form and is preferred over folic acid.",
    "TMP-SMX plus ACE inhibitors, ARBs, spironolactone or potassium supplements causes additive hyperkalemia.",
    "Fluoroquinolones are DNA disruptors and are bactericidal.",
    "Fluoroquinolones show concentration-dependent killing with a post-antibiotic effect.",
    "DNA gyrase is topoisomerase II, introduces negative supercoils, and is the gram-negative target.",
    "Topoisomerase IV separates daughter chromosomes and is the gram-positive target.",
    "**Quinolones carry the suffix -xacin.**",
    "Fluoroquinolone resistance comes from gyrA or parC point mutations, porin loss with efflux, and Qnr proteins.",
    "**AAC(6')-Ib-cr chemically inactivates ciprofloxacin.**",
    "Give fluoroquinolones 2 hours before or 6 hours after cation-containing products.",
    "Fluoroquinolones are chelated by aluminum, calcium, magnesium, iron and zinc.",
    "Fluoroquinolone urinary levels are `10 to 50` times plasma levels.",
    "Moxifloxacin is cleared non-renally, needs no renal dose adjustment, and is not used for urinary tract infection.",
    "The long half-life agents are LGM: levofloxacin, gemifloxacin, moxifloxacin, given once daily.",
    "Moxifloxacin has the longest half-life of the three.",
    "CLOM are given parenterally: ciprofloxacin, levofloxacin, ofloxacin, moxifloxacin.",
    "Moxifloxacin and ofloxacin are available as ophthalmic solutions.",
    "Norfloxacin is commonly used in urinary tract infection and has no systemic levels.",
    "For Pseudomonas, ciprofloxacin is better than levofloxacin and moxifloxacin.",
    "For Streptococcus pneumoniae, moxifloxacin is better than levofloxacin, which is better than ciprofloxacin.",
    "Levofloxacin is the practical quinolone of choice for pneumococcus since moxifloxacin is not readily available.",
    "Only moxifloxacin and delafloxacin have useful anaerobic activity.",
    "Atypical coverage of Mycoplasma, Chlamydia and Legionella is the basis for use in community-acquired pneumonia.",
    "First generation is gram negative only, second adds Pseudomonas, third adds pneumococcus and atypicals, and fourth adds anaerobes.",
    "Nalidixic acid is a urinary antiseptic, not a systemic antibiotic.",
    "Ciprofloxacin is the most active second-generation agent against Pseudomonas aeruginosa.",
    "**Levofloxacin exceeds ciprofloxacin against Streptococcus pneumoniae.**",
    "Trovafloxacin was withdrawn for severe hepatotoxicity.",
    "**Clinafloxacin was withdrawn for phototoxicity and hypoglycemia.**",
    "**Finafloxacin and besifloxacin are topical only.**",
    "Ciprofloxacin is used for typhoid fever caused by Salmonella.",
    "Intra-abdominal infection uses ciprofloxacin or levofloxacin with metronidazole.",
    "Prostatitis is treated with norfloxacin, ciprofloxacin or ofloxacin for `4 to 6` weeks.",
    "Bone and prosthetic joint infection uses a quinolone plus rifampin.",
    "Ciprofloxacin is used for anthrax prophylaxis and treatment, and for tularemia.",
    "Chlamydial urethritis or cervicitis is treated with ofloxacin or levofloxacin for 7 days.",
    "Quinolones are no longer recommended for gonorrhea because resistance is common.",
    "Febrile neutropenia uses a quinolone plus an aminoglycoside, or oral ciprofloxacin with amoxicillin-clavulanate in low-risk patients.",
    "Moxifloxacin carries the highest risk of QT prolongation among the quinolones.",
    "Gatifloxacin causes hyperglycemia in diabetics and hypoglycemia with oral hypoglycemic agents.",
    "Trovafloxacin is hepatotoxic, temafloxacin causes immune hemolytic anemia, grepafloxacin is cardiotoxic.",
    "**Lomefloxacin, pefloxacin, sparfloxacin and clinafloxacin cause photosensitivity.**",
    "Quinolones are not recommended under 18 years old because they affect cartilage.",
    "Quinolones cause tendinitis, with risk raised in the elderly, in renal insufficiency and with corticosteroids.",
    "Quinolones cause aortic dissection or rupture in patients with hypertension or atherosclerosis.",
    "Ciprofloxacin and pefloxacin inhibit the metabolism of theophylline.",
    "NSAIDs augment displacement of GABA from its receptors by the quinolones.",
    "Quinolones are contraindicated for acute sinusitis, acute bronchitis and uncomplicated cystitis where alternatives exist.",
    "Ciprofloxacin should not be sole therapy where anaerobes or gram positives may be involved.",
    "Levofloxacin is the answer for community-acquired pneumonia in a patient with beta-lactam anaphylaxis.",
    "Ofloxacin is the answer for traveler's diarrhea from a gram-negative bacillus.",
    "Sulfadiazine is the sulfonamide combined with pyrimethamine for Pneumocystis prophylaxis."
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
  {q:"Which enzyme do the sulfonamides inhibit?", lvl:1, opts:["Dihydrofolate reductase, the trimethoprim target", "DNA gyrase, also called topoisomerase II", "Topoisomerase IV, which separates chromosomes", "Dihydropteroate synthase"], a:3, r:"How is folate synthesis inhibited? By inhibiting the enzyme dihydropteroate synthase (Sec. III)."},
  {q:"Which enzyme does trimethoprim inhibit?", lvl:1, opts:["Dihydropteroate synthase, the sulfonamide target", "DNA gyrase, which supercoils bacterial DNA", "Topoisomerase IV, which unlinks daughter cells", "Dihydrofolate reductase"], a:3, r:"TR, that is Trimethoprim-Reductase: trimethoprim inhibits dihydrofolate reductase (Sec. III)."},
  {q:"What molecule do the sulfonamides structurally mimic?", lvl:1, opts:["Tetrahydrofolic acid, the active folate", "Pteridine, the other raw material", "Glutamate, added later in the pathway", "Para-aminobenzoic acid"], a:3, r:"Sulfonamides resemble or mimic p-aminobenzoic acid (PABA), essential for folate production in bacteria (Sec. III)."},
  {q:"Which sulfonamide structure is the parent of the class?", lvl:1, opts:["Sulfanilamide", "Sulfamethoxazole, used in co-trimoxazole", "Sulfadiazine, used in toxoplasmosis", "Sulfadoxine, used in Fansidar"], a:0, r:"Sulfanilamide: main structure (Sec. II)."},
  {q:"Which position on the sulfonamide molecule determines efficacy and potency?", lvl:1, opts:["The benzene ring carbon at position 4", "The sulfur atom of the sulfonyl group", "The carboxyl group at the other end", "The amide NH2 group, called N1"], a:3, r:"Any modification in the amide NH2 group (N1) would determine the efficacy, potency of the different sulfonamides (Sec. II)."},
  {q:"In which urine are the sulfonamides more soluble?", lvl:1, opts:["Acidic urine, which is why they crystallize", "Concentrated urine of high specific gravity", "Urine containing a high chloride load", "Alkaline urine"], a:3, r:"Soluble in alkaline urine than acidic urine, so some of them would cause crystalluria (Sec. II)."},
  {q:"What is given to alkalinize the urine and improve sulfonamide excretion?", lvl:1, opts:["Ammonium chloride, which acidifies instead", "Sodium bicarbonate", "Acetazolamide, a carbonic anhydrase blocker", "Normal saline given at a high rate"], a:1, r:"If you want to improve their excretion, alkalinise the urine by adding sodium bicarbonate (Sec. II)."},
  {q:"Are sulfonamides bacteriostatic or bactericidal on their own?", lvl:1, opts:["Bactericidal at every dose level used", "Bactericidal only against gram positives", "Bacteriostatic", "Neither, since they have no effect alone"], a:2, r:"BACTERIOSTATIC. When combined with trimethoprim, they produce a sequential blockade of folate synthesis and become bactericidal (Sec. II)."},
  {q:"What is the term for two drugs blocking consecutive steps of one pathway?", lvl:1, opts:["Competitive antagonism of one enzyme", "Sequential blockade", "Post-antibiotic effect of the combination", "Concentration-dependent killing of the cell"], a:1, r:"This is called sequential blockade because the two drugs inhibit two consecutive steps in the same folate synthesis pathway (Sec. III)."},
  {q:"What does synergism mean?", lvl:1, opts:["Combined efficacy equals the sum of the two drugs", "One drug cancels the toxic effect of the other", "Combined efficacy is greater than either drug alone", "Two drugs share the same mechanism of action"], a:2, r:"Definition: When two drugs are combined, the efficacy is greater than when given alone (Sec. III)."},
  {q:"What are the three mechanisms of sulfonamide resistance, by mnemonic?", lvl:1, opts:["Porin loss, acetylation, pump expression", "Plasmid transfer, amidase, phosphorylation", "PABA up, affinity down, permeability down", "PABA down, affinity up, permeability up"], a:2, r:"PAP = Sulfonamide Resistance. P = PABA up, A = Affinity down, P = Permeability down (Sec. IV)."},
  {q:"Are sulfonamides broad spectrum or narrow spectrum?", lvl:1, opts:["Narrow spectrum, limited to gram negatives", "Narrow spectrum, limited to gram positives", "Narrow spectrum, limited to the protozoa", "Broad spectrum"], a:3, r:"Considered broad-spectrum antibiotics because they have antimicrobial activity against a wide range of organisms (Sec. V)."},
  {q:"Which organism's growth may sulfonamides stimulate?", lvl:1, opts:["Pseudomonas aeruginosa, which resists them", "Bacteroides fragilis, an anaerobe", "Rickettsia", "Nocardia, which they normally cover"], a:2, r:"Rickettsia: may stimulate growth. In fact, they may stimulate the growth of Rickettsia, so sulfonamides should be avoided in suspected rickettsial infections (Sec. V)."},
  {q:"Which organism is intrinsically resistant to the sulfonamides?", lvl:1, opts:["Burkholderia cepacia, which they cover", "Pseudomonas aeruginosa", "Stenotrophomonas maltophilia, also covered", "Moraxella catarrhalis, which they cover"], a:1, r:"Pseudomonas aeruginosa: intrinsically resistant. Sulfonamides have no useful activity against it (Sec. V)."},
  {q:"What is the trade name of sulfadoxine plus pyrimethamine?", lvl:1, opts:["Fansidar", "Bactrim, the TMP-SMX preparation", "Septra, another TMP-SMX preparation", "Co-trimoxazole, the generic combination"], a:0, r:"Sulfadoxine + Pyrimethamine goes to Fansidar, used for malaria (Sec. VI)."},
  {q:"Which combination is used for toxoplasmosis?", lvl:1, opts:["Sulfadoxine plus pyrimethamine, that is Fansidar", "Sulfadiazine plus pyrimethamine plus folinic acid", "Sulfisoxazole plus erythromycin for children", "Sulfacetamide plus silver for topical use"], a:1, r:"Sulfadiazine + Pyrimethamine + Folinic acid is used for toxoplasmosis (Sec. VI)."},
  {q:"Which parasite causes toxoplasmosis?", lvl:1, opts:["Toxoplasma gondii", "Plasmodium falciparum, the malaria parasite", "Pneumocystis jirovecii, a fungal pathogen", "Nocardia asteroides, a branching bacterium"], a:0, r:"Toxoplasmosis is an infection caused by the protozoan parasite Toxoplasma gondii (Sec. VI)."},
  {q:"Which route of toxoplasmosis transmission does the trans highlight?", lvl:1, opts:["Mosquito bite, as with the malaria parasite", "Inhalation of spores from decaying vegetation", "Cat feces, through contaminated soil, food or water", "Direct person-to-person respiratory droplets"], a:2, r:"One important route of transmission is through cat feces, particularly contaminated soil, food, or water (Sec. VI)."},
  {q:"TMP-SMX is first-line drug of choice for which five pathogen groups?", lvl:1, opts:["Pseudomonas, Proteus, Neisseria, Treponema, Mycoplasma", "Pneumococcus, Proteus, Neisseria, Toxoplasma, Mycobacterium", "Pneumocystis, Pseudomonas, Nocardia, Treponema, Moraxella", "Pneumocystis, Proteus, Nocardia, Toxoplasma, Moraxella, Burkholderia"], a:3, r:"P-N-T-M-B: P Pneumocystis jirovecii, P Proteus, N Nocardia, T Toxoplasma, M Moraxella, B Burkholderia cepacia (Sec. VI)."},
  {q:"Which agent is the drug of choice for nocardiosis?", lvl:1, opts:["Amoxicillin, a beta-lactam antibiotic", "TMP-SMX", "Erythromycin, a macrolide antibiotic", "Levofloxacin, a respiratory quinolone"], a:1, r:"Nocardiosis: drug of choice is TMP-SMX (Sec. VII)."},
  {q:"What daily fluid intake is maintained during toxoplasmosis treatment?", lvl:1, opts:["5 liters taken through the day", "2 liters", "Half a liter in divided amounts", "Fluid is restricted rather than increased"], a:1, r:"Pyrimethamine + Sulfadiazine. Maintain `2 L` fluid intake daily to prevent crystalluria (Sec. VII)."},
  {q:"How often is the white blood cell count checked during sulfonamide prophylaxis?", lvl:1, opts:["Monthly for the first 6 months of therapy", "Once at the start and once at the end", "Weekly during the first 8 weeks", "Daily for the first two weeks of therapy"], a:2, r:"WBC checked weekly during the first `8` weeks (Sec. VII)."},
  {q:"Which sulfonamide is used for inflammatory bowel disease?", lvl:1, opts:["Sulfacetamide, used in the eye", "Sulfadiazine, used for toxoplasmosis", "Sulfisoxazole, used for cystitis", "Sulfasalazine"], a:3, r:"Main indication of Sulfasalazine is treating Inflammatory Bowel Disease (IBD) {OT} (Sec. VIII)."},
  {q:"Which sulfonamide is used topically for bacterial conjunctivitis?", lvl:1, opts:["Sulfacetamide", "Silver sulfadiazine, used for burns", "Sulfasalazine, used for bowel disease", "Sulfamethoxazole, used systemically"], a:0, r:"Sulfacetamide is mainly used topically for the treatment of bacterial conjunctivitis {OT} (Sec. VIII)."},
  {q:"Which sulfonamide preparation is used for burns?", lvl:1, opts:["Sulfacetamide ointment applied daily", "Sulfasalazine given by mouth", "Sulfadoxine given once weekly", "Silver sulfadiazine"], a:3, r:"Sulfadiazine for treatment of burns (Silver Sulfadiazine) {OT} (Sec. VIII)."},
  {q:"Which sulfonamide has the longest half-life?", lvl:1, opts:["Sulfisoxazole, the short-acting agent", "Sulfamethoxazole, intermediate acting", "Sulfadoxine", "Sulfadiazine, also intermediate acting"], a:2, r:"Long half-life `7 to 9` days: Sulfadoxine, which allows weekly dosing and is given with pyrimethamine for malaria (Sec. VIII)."},
  {q:"Which sulfonamide is mainly used for the management of cystitis?", lvl:1, opts:["Sulfisoxazole", "Sulfadoxine, given weekly for malaria", "Sulfasalazine, kept in the gut lumen", "Sulfacetamide, applied to the eye"], a:0, r:"Sulfisoxazole is mainly used for the management of cystitis (Sec. VIII)."},
  {q:"What is the first-line drug of choice for acute otitis media in children?", lvl:1, opts:["Sulfisoxazole plus erythromycin together", "Amoxicillin", "Sulfamethoxazole given as a single agent", "Ciprofloxacin given as an oral suspension"], a:1, r:"Sulfisoxazole + Erythromycin is NOT a 1st-line drug for acute otitis media in children. AMOXICILLIN is the first-line drug of choice (Sec. VIII)."},
  {q:"What proportion of sulfonamide is bound to albumin?", lvl:1, opts:["5 to 15 percent of the circulating drug", "20 to 90 percent", "Essentially none of the circulating drug", "Always exactly 50 percent of the drug"], a:1, r:"**Distribution: `20 to 90%` bound to albumin** (Sec. IX)."},
  {q:"Which two sulfonamides reach the cerebrospinal fluid?", lvl:1, opts:["Sulfadiazine and sulfisoxazole", "Sulfasalazine and sulfacetamide, locally acting", "Sulfadoxine and sulfamethoxazole, long acting", "Silver sulfadiazine and sulfacetamide, topical"], a:0, r:"Reaches the CSF: sulfadiazine, sulfisoxazole (Sec. IX)."},
  {q:"How are the sulfonamides metabolized in the liver?", lvl:1, opts:["Hepatic N4-acetylation", "Hepatic glucuronidation to a soluble form", "Oxidation by cytochrome P450 3A4 alone", "Hydrolysis by plasma and liver esterases"], a:0, r:"Metabolism: hepatic N4-acetylation. Metabolite is inactive but poorly soluble in acidic urine (Sec. IX)."},
  {q:"Which adverse effect follows displacement of bilirubin from albumin?", lvl:1, opts:["Crystalluria with hematuria in the urine", "Kernicterus", "Stevens-Johnson syndrome of the mucosa", "Aplastic anemia with pancytopenia"], a:1, r:"Protein binding: displace bilirubin from albumin, leading to kernicterus (Sec. X)."},
  {q:"Below what age are sulfonamides contraindicated?", lvl:1, opts:["2 months", "2 years of age in every circumstance", "6 months, when weaning usually begins", "18 years, as with the quinolones"], a:0, r:"Sulfonamides are contraindicated to children under 2 months (Sec. IX)."},
  {q:"What is the most common adverse effect of the sulfonamides?", lvl:1, opts:["Rashes", "Crystalluria with flank pain and hematuria", "Megaloblastic anemia with a raised MCV", "Hyperkalemia with electrocardiogram change"], a:0, r:"The most common AE: Rashes (Sec. X)."},
  {q:"Which severe skin reaction involves mucosal edema?", lvl:1, opts:["Simple urticaria without systemic signs", "Stevens-Johnson syndrome", "Photosensitivity from sunlight exposure", "Acneiform rash of the face and trunk"], a:1, r:"While some could lead to Stevens-Johnson syndrome, wherein mucosal edema is involved (Sec. X)."},
  {q:"In which enzyme deficiency do sulfonamides cause hemolysis?", lvl:1, opts:["TPMT deficiency affecting the thiopurines", "DPD deficiency affecting fluorouracil", "G6PD deficiency", "Pseudocholinesterase deficiency"], a:2, r:"Hematologic: oxidative stress triggers hemolysis in G6PD deficiency, leading to hemolytic anemia (Sec. X)."},
  {q:"Which cytochrome enzyme do the sulfonamides inhibit?", lvl:1, opts:["CYP2C9", "CYP3A4, the commonest drug-metabolizing one", "CYP2D6, which handles the beta blockers", "CYP1A2, which handles theophylline"], a:0, r:"Sulfonamides inhibit CYP2C9, so drugs metabolized by CYP2C9 may be inhibited as well (Sec. XI)."},
  {q:"Which drug crystallizes with formaldehyde if given with a sulfonamide?", lvl:1, opts:["Metformin taken for diabetes mellitus", "Methenamine", "Methotrexate given for malignancy", "Methyldopa taken for hypertension"], a:1, r:"Patients taking methenamine: the sulfonamide crystallizes with formaldehyde (Sec. XI)."},
  {q:"Which DHFR inhibitor targets protozoa?", lvl:1, opts:["Trimethoprim, which targets bacteria", "Iclaprim, which targets resistant cocci", "Methotrexate, which targets human cells", "Pyrimethamine"], a:3, r:"Pyrimethamine: protozoa. Toxoplasmosis with sulfadiazine, malaria with sulfadoxine (Fansidar) (Sec. XII)."},
  {q:"Which DHFR inhibitor is active against MRSA and VRSA?", lvl:1, opts:["Iclaprim", "Pyrimethamine, used for the protozoa", "Trimethoprim, used with sulfamethoxazole", "Methotrexate, used in malignancy"], a:0, r:"Iclaprim: resistant gram-positive bacteria, MRSA and vancomycin-intermediate or -resistant S. aureus (Sec. XII)."},
  {q:"What is the main indication of trimethoprim-sulfamethoxazole?", lvl:1, opts:["Streptococcal pharyngitis in the young", "Uncomplicated gonococcal urethritis", "Pneumocystis jirovecii infection", "Rickettsial infection with high fever"], a:2, r:"**Pneumocystis jiroveci: main indication of trimethoprim/sulfamethoxazole** (Sec. XIII)."},
  {q:"In what ratio is trimethoprim given with sulfamethoxazole?", lvl:1, opts:["1 to 20 by weight of the two drugs", "5 to 1 in favour of trimethoprim", "1 to 5", "1 to 1, that is equal amounts"], a:2, r:"Trimethoprim is usually given in combination with Sulfonamide (1:5 ratio) (Sec. XIV)."},
  {q:"What plasma concentration ratio results from the 1 to 5 dosing ratio?", lvl:1, opts:["1 to 5, the same as the dose ratio", "1 to 2, close to equal levels", "1 to 20", "20 to 1 in favour of trimethoprim"], a:2, r:"1 part TMP given with 5 parts SMX gives a peak plasma concentration in a ratio of `1:20` (Sec. XIV)."},
  {q:"Which drug blocks the epithelial sodium channel like amiloride?", lvl:1, opts:["Trimethoprim", "Sulfamethoxazole, the sulfonamide partner", "Pyrimethamine, the antiprotozoal agent", "Ciprofloxacin, a second-generation quinolone"], a:0, r:"Hyperkalemia: TMP blocks the epithelial sodium channel, in an amiloride-like way (Sec. XV)."},
  {q:"What are the fluoroquinolones nicknamed?", lvl:1, opts:["DNA disruptors", "Folate blockers of the bacterial pathway", "Cell wall breakers of the peptidoglycan", "Ribosome binders of the 30S subunit"], a:0, r:"Fluoroquinolones, also known as DNA disruptors, inhibit DNA gyrase and topoisomerase IV (Sec. XVI)."},
  {q:"Which suffix identifies a quinolone?", lvl:1, opts:["-mycin, as in the aminoglycosides", "-cycline, as in the tetracyclines", "-cillin, as in the penicillins", "-xacin"], a:3, r:"Quinolone: suffix -xacin {OT} (Sec. XVI)."},
  {q:"DNA gyrase is also known as which topoisomerase?", lvl:1, opts:["Topoisomerase I, which cuts one strand", "Topoisomerase III, a type I enzyme", "Topoisomerase II", "Topoisomerase IV, which unlinks chromosomes"], a:2, r:"DNA GYRASE (TOPOISOMERASE II) introduces negative supercoils so DNA can fit and unwind for replication (Sec. XVI)."},
  {q:"Which topoisomerase separates the two daughter chromosomes?", lvl:1, opts:["DNA gyrase, which is topoisomerase II", "Topoisomerase I, a single-strand enzyme", "Topoisomerase III, also single-stranded", "Topoisomerase IV"], a:3, r:"TOPOISOMERASE IV separates the two daughter chromosomes. Blockade leaves interlinked DNA, and cell division fails (Sec. XVI)."},
  {q:"Which quinolone has the highest risk of QT prolongation?", lvl:1, opts:["Ciprofloxacin, the antipseudomonal agent", "Norfloxacin, used only in the urinary tract", "Moxifloxacin", "Nalidixic acid, the first-generation agent"], a:2, r:"Among the quinolones, the drug with an increased risk of QT prolongation is moxifloxacin (Sec. XXII)."},
  {q:"Below what age are the quinolones not recommended?", lvl:1, opts:["18 years", "2 months, as with the sulfonamides", "6 years, when permanent teeth erupt", "12 years, at the start of puberty"], a:0, r:"Quinolones are generally not recommended in patients less than `18` years old because they can affect cartilage (Sec. XXII)."}
  ]},
  { key:"exam2", label:"Application and Analysis", items:[
  {q:"Why are the sulfonamides selectively toxic to bacteria?", lvl:3, opts:["Bacteria lack dihydrofolate reductase, while humans possess it", "Bacteria concentrate the drug by an active uptake pump", "Bacteria have a thicker wall that traps the drug inside", "Bacteria must synthesize folate, while humans absorb it preformed"], a:3, r:"PABA is a precursor required for bacterial folic acid synthesis. Humans take up preformed dietary folate and never run the dihydropteroate synthase step (Sec. III)."},
  {q:"What inactive product forms when a sulfonamide combines with pteridine?", lvl:3, opts:["A reactive intermediate that alkylates bacterial DNA", "An active folate analog that the bacterium can still use", "A soluble complex that is excreted harmlessly in bile", "A dead-end product that halts dihydrofolic acid production"], a:3, r:"It inhibits dihydropteroate synthase by combining with pteridine to form an inactive, dead-end product, completely halting the production of dihydrofolic acid (Sec. III)."},
  {q:"Why is each drug alone only bacteriostatic?", lvl:3, opts:["The drug is cleared before it can reach a killing level", "Residual tetrahydrofolic acid is still made from abundant PABA", "Bacteria have a second folate pathway in reserve", "The drug cannot reach the bacterial cytoplasm alone"], a:1, r:"While individually they are only bacteriostatic due to residual tetrahydrofolic acid synthesis from abundant PABA, combining the two drugs completely blocks the pathway (Sec. III)."},
  {q:"Which sulfonamide resistance mechanism lets the enzyme still use PABA?", lvl:3, opts:["Decreased affinity of dihydropteroate synthase for the drug", "Increased production of para-aminobenzoic acid by the cell", "Decreased permeability of the cell to the sulfonamide", "A plasmid encoding an altered dihydrofolate reductase"], a:0, r:"The sulfonamide can no longer bind effectively to the enzyme, while the enzyme can still utilize PABA. Therefore, folate synthesis continues (Sec. IV)."},
  {q:"Why is overproduction of PABA an effective resistance mechanism?", lvl:3, opts:["PABA outcompetes the sulfonamide for dihydropteroate synthase", "PABA chemically destroys the sulfonamide in the cytoplasm", "PABA pumps the sulfonamide back out of the bacterial cell", "PABA blocks the entry of the sulfonamide at the membrane"], a:0, r:"Since sulfonamides are PABA analogs and normally compete with PABA for dihydropteroate synthase, an overproduction of PABA allows PABA to outcompete the sulfonamide (Sec. IV)."},
  {q:"Why must sulfonamides be avoided in intra-abdominal infection after a ruptured appendix?", lvl:3, opts:["They are intrinsically inactive against Escherichia coli", "They have poor activity against the anaerobes involved", "They cannot reach therapeutic levels in peritoneal fluid", "They are inactivated by the low pH of the abdomen"], a:1, r:"Anaerobes: poor activity. They should not be relied upon for infections involving significant anaerobic organisms, such as intra-abdominal infections following a ruptured appendix (Sec. V)."},
  {q:"Why is TMP-SMX not used for streptococcal pharyngitis?", lvl:3, opts:["It should not be used despite covering streptococci", "It has no activity whatever against Streptococcus pyogenes", "It cannot reach adequate levels in the pharyngeal mucosa", "It is too toxic for use in any pediatric infection"], a:0, r:"It has a coverage of strep, but it is not considered first line because of the increased resistance rate to cotrimoxazole. Not be used in strep pharyngitis (Sec. XIII)."},
  {q:"Why are quinolones preferred over TMP-SMX for shigellosis?", lvl:3, opts:["TMP-SMX has no coverage for Shigella at all", "TMP-SMX cannot be absorbed when diarrhea is present", "Quinolones are the only drugs active in the gut lumen", "Resistance to TMP-SMX is high in Shigella"], a:3, r:"GIT: alternative for shigellosis, but resistance is high, so quinolones are preferred (Sec. XIII)."},
  {q:"Why does TMP-SMX reach the prostate well?", lvl:3, opts:["It is actively transported into prostatic tissue", "It is concentrated by binding to prostatic albumin", "It has a high volume of distribution in different body fluids", "It is excreted directly into the prostatic ducts"], a:2, r:"Bacterial prostatitis: since it has high Vd in different body fluids (Sec. XIII)."},
  {q:"Why is TMP-SMX less suitable for invasive MRSA bacteremia?", lvl:3, opts:["It has no activity against Staphylococcus aureus at all", "It is less effective than standard therapy for invasive disease", "It cannot be given by the intravenous route", "It is inactivated by staphylococcal beta-lactamase"], a:1, r:"It is less effective than standard therapy in the treatment of invasive methicillin-resistant S. aureus infections, including bacteremia. Drug for MRSA: Vancomycin (Sec. XIII)."},
  {q:"What resistance rate should prompt caution before using TMP-SMX empirically?", lvl:3, opts:["Up to 30 percent or more of E. coli and pneumococci", "Under 5 percent of the isolates in that locality", "Exactly 50 percent of all gram-negative isolates", "Resistance rates are not relevant to empiric choice"], a:0, r:"Check resistance first: up to `30%` or more of E. coli and pneumococci are resistant, so confirm local rates before empiric use (Sec. XIII)."},
  {q:"Why does a sulfonamide raise free phenytoin and warfarin levels?", lvl:3, opts:["It induces CYP3A4 and speeds their elimination", "It inhibits CYP2C9 and competes for protein binding", "It chelates them within the intestinal lumen", "It blocks their renal tubular secretion directly"], a:1, r:"Drug interaction with Sulfonamide mainly by inhibiting the drug metabolism and competing with protein binding (Sec. XI)."},
  {q:"Why is a sulfa allergy asked about before prescribing a sulfonylurea?", lvl:3, opts:["Drugs sharing the sulfonamide structure risk hypersensitivity", "Sulfonylureas are metabolized to a sulfonamide in the liver", "Sulfonylureas contain a sulfonamide as an excipient", "Sulfonylureas displace sulfonamides from albumin"], a:0, r:"Any drug with the same structure as sulfonylurea, sulfonamide, etc. are at risk for hypersensitivity reaction (Sec. XI)."},
  {q:"What order does the trans give for justifying a drug choice?", lvl:3, opts:["Cost, then availability, then the patient's preference", "Efficacy and coverage, then safety, then suitability", "Safety, then efficacy, then the route of administration", "Suitability, then coverage, then the duration of use"], a:1, r:"You should know why was that drug given, in order: Efficacy/Coverage, Safety, Suitability (Sec. X)."},
  {q:"Why does trimethoprim spare human cells?", lvl:3, opts:["Human cells have no dihydrofolate reductase at all", "Human cells pump the drug out as fast as it enters", "Human cells use a different folate entirely", "It is a far weaker inhibitor of the human enzyme"], a:3, r:"Selectively inhibits bacterial DHFR; a far weaker inhibitor of the human enzyme (Sec. XII)."},
  {q:"How does trimethoprim resistance usually arise?", lvl:3, opts:["A plasmid encoding an altered dihydrofolate reductase", "Overproduction of para-aminobenzoic acid by the cell", "Mutation in the quinolone-binding region of gyrA", "Production of an enzyme that acetylates the drug"], a:0, r:"Acquisition of a plasmid that encodes an altered dihydrofolate reductase (Sec. XII)."},
  {q:"Why is folinic acid preferred over folic acid as a rescue agent?", lvl:3, opts:["It is cheaper and more widely available in hospitals", "It is absorbed faster from the gastrointestinal tract", "It is the reduced form and can enter DNA synthesis directly", "It has a longer half-life in the circulating blood"], a:2, r:"Folinic acid (leucovorin) is preferred than folic acid since it is the reduced form and can easily participate in the DNA synthesis (Sec. XV)."},
  {q:"Why does trimethoprim raise serum creatinine without harming the kidney?", lvl:3, opts:["It increases creatinine production in skeletal muscle", "It blocks tubular creatinine secretion while GFR is unchanged", "It causes a reversible acute tubular necrosis", "It displaces creatinine from its plasma protein binding"], a:1, r:"Trimethoprim blocks tubular creatinine secretion, so serum creatinine rises without any fall in GFR. Do not mistake this for sulfonamide nephrotoxicity (Sec. XV)."},
  {q:"Which drug combination with TMP-SMX risks severe myelosuppression?", lvl:3, opts:["Amiodarone, through additive QT prolongation", "Theophylline, through inhibited metabolism", "Methotrexate, through additive antifolate action", "Warfarin, through displacement from albumin"], a:2, r:"Methotrexate: displacement and additive antifolate action, giving risk of severe myelosuppression (Sec. XV)."},
  {q:"Why does TMP-SMX plus spironolactone endanger the patient?", lvl:3, opts:["Additive nephrotoxicity from two tubular toxins", "Additive QT prolongation with torsades risk", "Additive hyperkalemia from two potassium-sparing actions", "Additive marrow suppression from two antifolates"], a:2, r:"ACE inhibitors, ARBs, spironolactone, potassium supplements give additive hyperkalemia (Sec. XV)."},
  {q:"What does concentration-dependent killing mean for the quinolones?", lvl:3, opts:["The drug kills only while its level stays above the MIC", "The drug kills a constant number of organisms per hour", "A higher peak relative to the MIC gives a greater kill", "Killing is independent of the dose that is given"], a:2, r:"**Concentration-dependent killing with a post-antibiotic effect** (Sec. XVI)."},
  {q:"What is a post-antibiotic effect?", lvl:3, opts:["The drug keeps killing for as long as it is detectable", "Resistance emerges once the drug is discontinued", "Growth stays suppressed after levels fall below the MIC", "The drug accumulates in tissue after the course ends"], a:2, r:"**Concentration-dependent killing with a post-antibiotic effect** (Sec. XVI)."},
  {q:"Why do some quinolones cover gram negatives better than others?", lvl:3, opts:["They have a higher affinity for topoisomerase IV", "They are more lipid soluble at the cell membrane", "They have a higher affinity for DNA gyrase", "They escape the gram-negative efflux pumps entirely"], a:2, r:"Higher affinity to DNA Gyrase means Gram-negative; higher affinity to Topoisomerase IV means Gram-positive (Sec. XVI)."},
  {q:"Which resistance mechanism shields DNA gyrase from the quinolone?", lvl:3, opts:["Point mutation in the parC gene of the cell", "Loss of the outer-membrane porin channels", "Acetylation of the drug by a modified enzyme", "Qnr proteins acquired on a plasmid"], a:3, r:"Plasmid mediated protection: Qnr proteins shield DNA gyrase from the drug (Sec. XVII)."},
  {q:"Which enzyme chemically inactivates ciprofloxacin?", lvl:3, opts:["A plasmid-encoded beta-lactamase enzyme", "A bacterial dihydropteroate synthase variant", "A variant aminoglycoside acetyltransferase", "A chloramphenicol acetyltransferase variant"], a:2, r:"A variant aminoglycoside acetyltransferase [AAC(6')-Ib-cr] chemically inactivates ciprofloxacin (Sec. XVII)."},
  {q:"How much earlier or later than a cation product should a quinolone be given?", lvl:3, opts:["1 hour before or 1 hour after the product", "12 hours before or 12 hours after it", "It does not matter when the two are taken", "2 hours before or 6 hours after the product"], a:3, r:"Give fluoroquinolones 2 hours before or 6 hours after any cation-containing products. Chelation can abolish absorption entirely (Sec. XVIII)."},
  {q:"Why does high oral bioavailability change quinolone practice?", lvl:3, opts:["Oral therapy must always be doubled to match intravenous", "Intravenous therapy offers no advantage once oral is possible", "The oral route is reserved for mild infections only", "The drug must still be loaded intravenously first"], a:1, r:"High oral bioavailability means IV offers no advantage once the patient can take oral therapy, so switch early (Sec. XVIII)."},
  {q:"Why are the quinolones effective in urinary tract infection?", lvl:3, opts:["Urinary levels are 10 to 50 times plasma levels", "They are secreted into the bladder wall directly", "They remain active only at an acidic urinary pH", "They are concentrated by the prostatic tissue"], a:0, r:"Urinary levels `10 to 50x` plasma, which is the basis for UTI efficacy (Sec. XVIII)."},
  {q:"Why is moxifloxacin unsuitable for urinary tract infection?", lvl:3, opts:["It has no coverage of gram-negative urinary pathogens", "It is cleared non-renally and reaches poor urinary levels", "It is inactivated by the acidic pH of bladder urine", "It requires a renal dose adjustment that limits its use"], a:1, r:"Moxifloxacin cleared by non-renal routes: no dose adjustment in renal impairment. Not used for the management of UTI since it has decreased effect in the kidney (Sec. XVIII)."},
  {q:"Which agents make up the once-daily LGM group?", lvl:3, opts:["Levofloxacin, gatifloxacin and norfloxacin", "Levofloxacin, gemifloxacin and moxifloxacin", "Lomefloxacin, gemifloxacin and moxifloxacin", "Levofloxacin, grepafloxacin and ofloxacin"], a:1, r:"Most are given twice a day except for those with long half-life (LGM: LaGu Mo): Levofloxacin, Gemifloxacin, Moxifloxacin (Sec. XVIII)."},
  {q:"Which quinolones are given parenterally, by the CLOM mnemonic?", lvl:3, opts:["Ciprofloxacin, lomefloxacin, ofloxacin, norfloxacin", "Clinafloxacin, levofloxacin, ofloxacin, moxifloxacin", "Ciprofloxacin, levofloxacin, oxacillin, moxifloxacin", "Ciprofloxacin, levofloxacin, ofloxacin, moxifloxacin"], a:3, r:"Given parenterally are CLOM: Ciprofloxacin, Levofloxacin, Ofloxacin, Moxifloxacin {OT} (Sec. XVIII)."},
  {q:"Which two quinolones come as an ophthalmic solution?", lvl:3, opts:["Moxifloxacin and ofloxacin", "Ciprofloxacin and norfloxacin for the eye", "Levofloxacin and gemifloxacin for the eye", "Nalidixic acid and lomefloxacin for the eye"], a:0, r:"Available in an ophthalmic solution: Moxifloxacin, Ofloxacin {OT} (Sec. XVIII)."},
  {q:"Which quinolone is most active against Pseudomonas aeruginosa?", lvl:3, opts:["Ciprofloxacin", "Moxifloxacin, which lacks useful activity", "Gemifloxacin, a respiratory quinolone", "Norfloxacin, used only in the urinary tract"], a:0, r:"Pseudomonas: C is greater than L and M. Ciprofloxacin has better coverage of Pseudomonas than Levofloxacin and Moxifloxacin (Sec. XIX)."},
  {q:"Which quinolone has the best coverage of Streptococcus pneumoniae?", lvl:3, opts:["Moxifloxacin", "Ciprofloxacin, best against gram negatives", "Norfloxacin, used only in the urinary tract", "Nalidixic acid, the first-generation agent"], a:0, r:"Streptococcus pneumoniae: M is greater than L, which is greater than C (Sec. XIX)."},
  {q:"Why is levofloxacin the practical quinolone of choice for pneumococcus?", lvl:3, opts:["Moxifloxacin is not readily available in practice", "Levofloxacin covers pneumococcus better than moxifloxacin", "Moxifloxacin lacks any pneumococcal coverage at all", "Levofloxacin is the only one given once a day"], a:0, r:"Moxifloxacin is not readily available; thus, the quinolone of choice would be Levofloxacin (Sec. XIX)."},
  {q:"Which two quinolones have useful anaerobic activity?", lvl:3, opts:["Ciprofloxacin and levofloxacin together", "Moxifloxacin and delafloxacin", "Norfloxacin and nalidixic acid together", "Gemifloxacin and ofloxacin together"], a:1, r:"Anaerobes: Bacteroides fragilis and other anaerobes. Only moxifloxacin and delafloxacin have useful activity (Sec. XIX)."},
  {q:"Why are the respiratory quinolones useful in community-acquired pneumonia?", lvl:3, opts:["They are the only quinolones that reach lung tissue", "They are the only agents active against Pseudomonas", "They cover the atypicals Mycoplasma, Chlamydia and Legionella", "They are the only quinolones given once a day"], a:2, r:"Atypicals: Mycoplasma pneumoniae, Chlamydia pneumoniae, Legionella. The basis for their role in community-acquired pneumonia (Sec. XIX)."},
  {q:"Which quinolone mnemonic covers the antimycobacterial agents?", lvl:3, opts:["LGM: levofloxacin, gemifloxacin, moxifloxacin", "CLOM: ciprofloxacin, levofloxacin, ofloxacin, moxifloxacin", "PAP: PABA, affinity, permeability", "SS and TR for synthase and reductase"], a:1, r:"Mycobacterium: CLOM, that is Ciprofloxacin, Levofloxacin, Ofloxacin, Moxifloxacin. The quinolones are 2nd-line drugs for Mycobacterium (Sec. XIX)."},
  {q:"What does each quinolone generation add to the one before?", lvl:3, opts:["Anaerobes, then pneumococcus, then Pseudomonas coverage", "Gram positives, then gram negatives, then atypical cover", "Pseudomonas, then pneumococcus and atypicals, then anaerobes", "Nothing is added; the generations differ only in half-life"], a:2, r:"1st: Gram Negative. 2nd: adds Pseudomonas. 3rd: adds S. pneumoniae and Atypicals. 4th: adds Anaerobes (Sec. XX)."},
  {q:"Why is nalidixic acid called a urinary antiseptic rather than an antibiotic?", lvl:3, opts:["It kills no organisms and only prevents their attachment", "It is applied topically to the urethra rather than taken", "It is active only against gram-positive urinary flora", "Serum levels are negligible and it concentrates only in urine"], a:3, r:"Key idea: resistance develops rapidly, and serum levels are negligible. Nalidixic acid is a urinary antiseptic, not a systemic antibiotic (Sec. XX)."},
  {q:"Which second-generation agent exceeds ciprofloxacin against pneumococcus?", lvl:3, opts:["Norfloxacin, limited to the urinary tract", "Levofloxacin", "Ofloxacin, used for chlamydial infection", "Nalidixic acid, the first-generation agent"], a:1, r:"Levofloxacin exceeds ciprofloxacin against S. pneumoniae (Sec. XX)."},
  {q:"Why was trovafloxacin withdrawn?", lvl:3, opts:["Phototoxicity and hypoglycemia in use", "Immune hemolytic anemia in treated patients", "Cardiotoxicity with fatal arrhythmias", "Severe hepatotoxicity"], a:3, r:"Trovafloxacin withdrawn for severe hepatotoxicity (Sec. XX)."},
  {q:"Why was clinafloxacin withdrawn?", lvl:3, opts:["Phototoxicity and hypoglycemia", "Severe hepatotoxicity leading to liver failure", "Immune hemolytic anemia in treated patients", "Aortic dissection in hypertensive patients"], a:0, r:"Clinafloxacin withdrawn for phototoxicity and hypoglycaemia (Sec. XX)."},
  {q:"Which drug's metabolism do ciprofloxacin and pefloxacin inhibit?", lvl:3, opts:["Warfarin, through CYP2C9 inhibition", "Phenytoin, through CYP2C9 inhibition", "Theophylline", "Methotrexate, through tubular secretion"], a:2, r:"Ciprofloxacin and Perfloxacin inhibit the metabolism of Theophylline (Sec. XXIII)."},
  {q:"How do NSAIDs raise the seizure risk with quinolones?", lvl:3, opts:["They inhibit the renal clearance of the quinolone", "They lower the seizure threshold independently", "They chelate the quinolone within the gut lumen", "They augment displacement of GABA from its receptors"], a:3, r:"NSAIDs may augment displacement of GABA from its receptors by the quinolones (Sec. XXIII)."},
  {q:"Which antiarrhythmic classes raise the QT risk with quinolones?", lvl:3, opts:["Class III such as amiodarone and class IA such as quinidine", "Class II such as metoprolol and class IV such as diltiazem", "Class IB such as lidocaine and class II such as atenolol", "Class IV such as verapamil alone among the classes"], a:0, r:"Class III (amiodarone) and class IA (quinidine, procainamide) antiarrhythmics carry risk for QT prolongation (Sec. XXIII)."},
  {q:"Which quinolone causes hyperglycemia in diabetics and hypoglycemia with oral agents?", lvl:3, opts:["Moxifloxacin in its systemic form", "Gatifloxacin in its systemic form", "Ciprofloxacin in its systemic form", "Norfloxacin in its systemic form"], a:1, r:"Blood glucose level: hyperglycemia in DM patients and hypoglycemia if with oral hypoglycemic agent. Gatifloxacin (systemic form) (Sec. XXII)."},
  {q:"Which patients are at raised risk of quinolone tendinitis?", lvl:3, opts:["Children under 18 and pregnant women only", "Patients with diabetes mellitus and obesity", "Patients who are taking NSAIDs or antacid preparations regularly", "The elderly, those with renal insufficiency, those on steroids"], a:3, r:"The risk of tendinitis is increased in: elderly patients, patients with renal insufficiency, patients taking corticosteroids (Sec. XXII)."},
  {q:"In which patients do quinolones cause aortic dissection or rupture?", lvl:3, opts:["Those with diabetes mellitus or obesity", "Those with chronic kidney disease only", "Those with hypertension or atherosclerosis", "Those with a history of rheumatic fever"], a:2, r:"Aortic dissection or rupture in patients with HPN or atherosclerosis (Sec. XXII)."},
  {q:"Why are quinolones no longer recommended for gonorrhea?", lvl:3, opts:["They were never active against Neisseria gonorrhoeae", "They cannot reach the urethral mucosa in adequate amounts", "They are contraindicated in all sexually active adults", "Resistance is now widespread in the gonococcus"], a:3, r:"No longer recommended for gonorrhoea in the US, as resistance is now common (Sec. XXI)."},
  {q:"Why are quinolones discouraged for acute sinusitis and acute bronchitis?", lvl:3, opts:["They have no coverage of the usual respiratory pathogens", "They cannot reach the sinuses or the bronchial mucosa", "They are only available by the intravenous route", "The risk of serious adverse effects outweighs the benefit"], a:3, r:"Regulators advise reserving quinolones for patients with no alternative, because the risk of serious adverse effects outweighs the benefit in these self-limiting conditions (Sec. XXIII)."},
  {q:"Why should ciprofloxacin not be sole therapy for a mixed infection?", lvl:3, opts:["It cannot be combined with any other antibiotic", "It is inactivated by the pus of an abscess", "It covers anaerobes and gram positives poorly", "It carries the highest risk of QT prolongation"], a:2, r:"Ciprofloxacin as sole therapy for infections that may involve anaerobes or Gram-positive organisms is contraindicated (Sec. XXIII)."}
  ]},
  { key:"exam3", label:"Drugs, Doses and Details", items:[
  {q:"What peak blood level time do the sulfonamides have after an oral dose?", lvl:3, opts:["12 to 18 hours after the dose is taken", "2 to 6 hours", "Within 15 minutes of swallowing the tablet", "Only after 24 hours of repeated dosing"], a:1, r:"Absorption: rapid, near-complete absorption from the GI tract. Peak blood levels at `2 to 6` hours (Sec. IX)."},
  {q:"What half-life does sulfisoxazole have?", lvl:3, opts:["10 to 12 hours, like sulfamethoxazole", "7 to 9 days, like sulfadoxine", "Under one hour after an oral dose", "4 to 6 hours"], a:3, r:"Short half-life `4 to 6` hours: Sulfisoxazole, with prompt oral absorption and peak level at `1 to 4` hours (Sec. VIII)."},
  {q:"What half-life do sulfamethoxazole and sulfadiazine have?", lvl:3, opts:["4 to 6 hours, like sulfisoxazole", "10 to 12 hours", "7 to 9 days, like sulfadoxine", "24 hours in every patient treated"], a:1, r:"Intermediate `10 to 12` hours: Sulfamethoxazole and Sulfadiazine, with slower oral absorption and peak level at `6 to 8` hours (Sec. VIII)."},
  {q:"What sulfisoxazole regimen does the trans give for urinary tract infection?", lvl:3, opts:["6 to 8 g per day until manifestations have resolved", "800 mg with trimethoprim 160 mg once every day", "2 to 4 g initially, then 1 to 2 g orally four times daily", "A single 2 g dose given once and then stopped"], a:2, r:"UTI: Sulfisoxazole `2-4 g` initially, then `1-2 g` orally QID x `5-10` days (Sec. VII)."},
  {q:"What sulfisoxazole or sulfadiazine dose is given for nocardiosis?", lvl:3, opts:["6 to 8 g per day until manifestations resolve", "2 to 4 g initially, then 1 to 2 g four times daily", "160 mg of trimethoprim with 800 mg of the sulfa", "A single weekly dose as for malaria prophylaxis"], a:0, r:"Nocardiosis: Sulfisoxazole or Sulfadiazine `6-8 g/day` until manifestations resolved, plus ampicillin, erythromycin, streptomycin (Sec. VII)."},
  {q:"Which three antibiotics may be added to the sulfonamide for nocardiosis?", lvl:3, opts:["Ampicillin, erythromycin and streptomycin", "Vancomycin, gentamicin and rifampin", "Ceftriaxone, azithromycin and doxycycline", "Imipenem, amikacin and linezolid only"], a:0, r:"Nocardiosis: plus ampicillin, erythromycin, streptomycin (Sec. VII)."},
  {q:"What TMP-SMX regimen treats Pneumocystis jirovecii pneumonia?", lvl:3, opts:["TMP 160 mg plus SMX 800 mg once every day", "TMP 5 to 8 mg/kg/day given twice a day", "TMP 80 mg plus SMX 400 mg twice every day", "TMP 15 mg/kg/day plus SMX 100 mg/kg/day, divided"], a:3, r:"Treatment: TMP `15 mg/kg/day` + SMX `100 mg/kg/day`, divided TID to QID (Sec. XIII)."},
  {q:"What TMP-SMX regimen is used for Pneumocystis prophylaxis?", lvl:3, opts:["SMX 400 mg plus TMP 80 mg twice daily", "TMP 15 mg/kg/day in divided doses", "SMX 800 mg plus TMP 160 mg daily", "TMP 10 to 20 mg/kg/day in divided doses"], a:2, r:"Prophylaxis: SMX `800 mg` + TMP `160 mg` daily (Sec. XIII)."},
  {q:"What pediatric TMP dose does the trans give for ordinary infections?", lvl:3, opts:["10 to 20 mg/kg/day given four times daily", "5 to 8 mg/kg/day given twice daily", "15 mg/kg/day given three times daily", "160 mg daily regardless of the child's weight"], a:1, r:"In pediatric: `5-8 mg/kg/day` (TMP component) given BID (Sec. XIV)."},
  {q:"What TMP dose is used for Pneumocystis in the pediatric setting?", lvl:3, opts:["5 to 8 mg/kg/day given twice daily", "10 to 20 mg/kg/day", "160 mg once daily by mouth", "100 mg/kg/day of the TMP component"], a:1, r:"In P. jirovecii: `10-20 mg/kg/day` (TMP component) (Sec. XIV)."},
  {q:"What is the standard TMP to SMX tablet strength?", lvl:3, opts:["160 mg to 800 mg in every preparation", "400 mg to 80 mg in favour of TMP", "80 mg to 400 mg", "100 mg to 500 mg in a fixed ratio"], a:2, r:"Ex: TMP:SMX preparation `80/400 mg` tablet (Sec. XIV)."},
  {q:"How long is the TMP-SMX course for uncomplicated urinary tract infection?", lvl:3, opts:["3 days", "10 days in every adult patient", "4 to 6 weeks as for prostatitis", "A single dose taken once only"], a:0, r:"Urinary Tract Infections: TMP-SMX 3 days, a three-day course for uncomplicated UTI (Sec. XIII)."},
  {q:"How long is quinolone therapy for prostatitis?", lvl:3, opts:["3 days, as for simple cystitis", "4 to 6 weeks", "7 days, as for chlamydial infection", "6 months, as for osteomyelitis"], a:1, r:"Prostatitis: norfloxacin, ciprofloxacin or ofloxacin for `4-6` weeks (Sec. XXI)."},
  {q:"How long is ofloxacin or levofloxacin given for chlamydial urethritis?", lvl:3, opts:["3 days, as for urinary infection", "7 days", "4 to 6 weeks, as for prostatitis", "A single dose taken once only"], a:1, r:"Chlamydial urethritis or cervicitis: ofloxacin or levofloxacin for 7 days (Sec. XXI)."},
  {q:"What is trimethoprim's peak plasma time?", lvl:3, opts:["4 hours, like sulfamethoxazole", "11 hours, which is its half-life", "2 hours", "24 hours after the first dose"], a:2, r:"Peak plasma concentration: TMP `2` hrs, SMX `4` hrs (Sec. XIV)."},
  {q:"What is trimethoprim's half-life?", lvl:3, opts:["10 hours, like sulfamethoxazole", "11 hours", "2 hours, which is its peak time", "7 to 9 days, like sulfadoxine"], a:1, r:"Half-life: TMP `11` hrs, SMX `10` hrs (Sec. XIV)."},
  {q:"What proportion of trimethoprim is protein bound?", lvl:3, opts:["65 percent, like sulfamethoxazole", "90 percent of the circulating drug", "None of the circulating drug at all", "40 percent"], a:3, r:"`40%` TMP protein-bound, `65%` SMX protein-bound (Sec. XIV)."},
  {q:"What proportion of the sulfonamide is excreted unconjugated?", lvl:3, opts:["One tenth of the given dose", "All of it, with no conjugation at all", "Two thirds", "None of it, since all is acetylated"], a:2, r:"**Two thirds of the sulfonamide is unconjugated** (Sec. XIV)."},
  {q:"Which sulfonamide adverse effect follows renal excretion of the metabolite?", lvl:3, opts:["Kernicterus from displaced bilirubin", "Stevens-Johnson syndrome of the mucosa", "Crystalluria and hematuria in acidic urine", "Megaloblastic anemia from the antifolate"], a:2, r:"Renal excretion: precipitation of insoluble metabolites in acidic urine, giving crystalluria and hematuria (Sec. X)."},
  {q:"At what point in a sulfonamide course do the hematologic effects appear?", lvl:3, opts:["Within the first 48 hours of the first dose", "At 6 to 8 weeks of treatment", "Only after one full year of continuous use", "They appear only after the drug is stopped"], a:1, r:"Side effects occur for `6-8` weeks of treatment, including acute hemolytic anemia in G6PD-deficient patients {OT} (Sec. X)."},
  {q:"Which marrow problems do the sulfonamides cause?", lvl:3, opts:["Aplastic anemia, granulocytopenia, thrombocytopenia, leukemoid reactions", "Polycythemia, thrombocytosis and a persistently raised white count", "Iron deficiency anemia with a low ferritin level", "Sideroblastic anemia with ringed sideroblasts"], a:0, r:"Bone marrow suppression gives aplastic anemia, granulocytopenia, thrombocytopenia or leukemoid reactions (Sec. X)."},
  {q:"Which hematologic picture does TMP-SMX give from its antifolate action?", lvl:3, opts:["Microcytic anemia with a low serum iron", "Megaloblastic anemia, leukopenia, thrombocytopenia", "Hemolytic anemia with spherocytes on film", "Polycythemia with a raised hematocrit"], a:1, r:"Hematologic, antifolate: megaloblastic anemia, leukopenia, thrombocytopenia. Rarely agranulocytosis, purpura, sulfhemoglobinemia (Sec. XV)."},
  {q:"Which mouth and tongue findings does TMP-SMX cause?", lvl:3, opts:["Oral candidiasis with white plaques", "Gingival hyperplasia of the gums", "Glossitis and stomatitis", "Leukoplakia of the buccal mucosa"], a:2, r:"Skin and GI: rash, the most frequent reaction; nausea and vomiting; glossitis and stomatitis (Sec. XV)."},
  {q:"Which central nervous system effects does TMP-SMX cause?", lvl:3, opts:["Seizures, tremor and peripheral neuropathy", "Headache, depression and hallucinations", "Nystagmus, ataxia and dysarthria", "Deafness, tinnitus and vertigo together"], a:1, r:"CNS and hepatic: headache, depression, hallucinations. Transient jaundice leading to allergic cholestatic hepatitis (Sec. XV)."},
  {q:"Which liver problem follows transient jaundice with TMP-SMX?", lvl:3, opts:["Fulminant hepatic necrosis with failure", "Fatty liver with raised transaminases", "Allergic cholestatic hepatitis", "Hepatic fibrosis after prolonged use"], a:2, r:"**Transient jaundice leading to allergic cholestatic hepatitis** (Sec. XV)."},
  {q:"When does trimethoprim cause permanent renal impairment?", lvl:3, opts:["In every patient receiving a high dose", "Only in patients over 65 years of age", "Only when given with a sulfonamide", "Only in pre-existing renal disease"], a:3, r:"**Permanent impairment only in pre-existing renal disease** (Sec. XV)."},
  {q:"Which cations chelate the fluoroquinolones?", lvl:3, opts:["Sodium, potassium, chloride and bicarbonate", "Lithium, cesium, rubidium and strontium", "Copper, selenium, iodine and fluoride", "Aluminum, calcium, magnesium, iron and zinc"], a:3, r:"Chelated by Al, Ca, Mg, Fe and zinc, so separate doses from antacids, dairy and supplements (Sec. XVIII)."},
  {q:"Which tissues do the fluoroquinolones penetrate well?", lvl:3, opts:["Only the urinary tract and the bladder wall", "Only the gastrointestinal lumen and its mucosa", "Lung, sputum, bone, cartilage and prostate", "Only the skin and the subcutaneous tissue"], a:2, r:"Distribution: high tissue penetration, lung, sputum, bone, cartilage, prostate (Sec. XVIII)."},
  {q:"Which cells concentrate the fluoroquinolones above plasma levels?", lvl:3, opts:["Erythrocytes and the platelets", "Hepatocytes and the bile ducts", "Phagocytes and neutrophils", "Renal tubular cells alone"], a:2, r:"Concentrates in phagocytes and neutrophils above plasma levels (Sec. XVIII)."},
  {q:"Which quinolone undergoes the most extensive hepatic handling?", lvl:3, opts:["Moxifloxacin", "Ciprofloxacin, cleared mainly by the kidney", "Norfloxacin, which has no systemic levels", "Nalidixic acid, the first-generation agent"], a:0, r:"Metabolism: hepatic. Moxifloxacin undergoes the most extensive hepatic handling (Sec. XVIII)."},
  {q:"Which first-generation agent is the ancestor of the fluoroquinolones?", lvl:3, opts:["Norfloxacin, the urinary tract agent", "Ciprofloxacin, the antipseudomonal agent", "Ofloxacin, used for chlamydial disease", "Nalidixic acid"], a:3, r:"Nalidixic Acid is the narrow-spectrum ancestor of the fluoroquinolones (Sec. XX)."},
  {q:"Which organisms does nalidixic acid cover?", lvl:3, opts:["Gram positives and gram negatives alike", "Anaerobes and the atypical organisms", "Mycobacteria and the protozoa", "Aerobic gram-negative bacilli only"], a:3, r:"Spectrum: aerobic gram-negative bacilli only. Mainly Enterobacteriaceae: E. coli, Proteus, Klebsiella (Sec. XX)."},
  {q:"What are the two indications for nalidixic acid?", lvl:3, opts:["Uncomplicated urinary tract infection and resistant shigellosis", "Community-acquired pneumonia and acute bacterial bronchitis", "Gonorrhea and chlamydial cervicitis", "Intra-abdominal and pelvic infection"], a:0, r:"Indication: uncomplicated UTI due to susceptible gram-negative organisms, and multidrug-resistant shigellosis (Sec. XX)."},
  {q:"Which second-generation finding describes its gram-positive activity?", lvl:3, opts:["Excellent against all streptococci and staphylococci", "No gram-positive activity whatever is present", "Better than the third generation against pneumococcus", "Moderate against staphylococci, with MSSA susceptible"], a:3, r:"Gram-positive: moderate activity against staphylococci, MSSA susceptible, MRSA usually resistant. Limited against streptococci and Corynebacterium (Sec. XX)."},
  {q:"What does moxifloxacin lack that limits its use?", lvl:3, opts:["Appreciable activity against Pseudomonas aeruginosa", "Any activity against Streptococcus pneumoniae", "Oral bioavailability, so it must be given by vein", "Anaerobic activity against Bacteroides fragilis"], a:0, r:"**Moxifloxacin lacks appreciable activity against P. aeruginosa** (Sec. XX)."},
  {q:"Which organisms does delafloxacin cover that ciprofloxacin does not?", lvl:3, opts:["Pseudomonas aeruginosa and the Enterobacteriaceae", "Mycobacterium tuberculosis and the atypical mycobacteria", "Pneumococci, beta-hemolytic streptococci, MSSA and MRSA", "Toxoplasma gondii and Pneumocystis jirovecii"], a:2, r:"Delafloxacin: pneumococci, beta-hemolytic streptococci, MSSA and MRSA. Gram-negative activity comparable to ciprofloxacin (Sec. XX)."},
  {q:"Which two quinolones are topical only?", lvl:3, opts:["Trovafloxacin and clinafloxacin", "Moxifloxacin and delafloxacin", "Gemifloxacin and levofloxacin", "Finafloxacin and besifloxacin"], a:3, r:"**Finafloxacin and besifloxacin are topical only** (Sec. XX)."},
  {q:"Which fourth-generation indications are excluded from its list?", lvl:3, opts:["Intra-abdominal infection and pelvic infection", "Nosocomial pneumonia and skin infection", "Anthrax prophylaxis and tularemia treatment", "Complicated urinary tract infection and pyelonephritis"], a:3, r:"Indications: all first- to third-generation indications, except complicated UTI and pyelonephritis (Sec. XX)."},
  {q:"Which drug is combined with a quinolone for intra-abdominal infection?", lvl:3, opts:["Rifampin, as in bone infection", "Metronidazole", "Vancomycin, as for MRSA bacteremia", "Amikacin, as in resistant gram negatives"], a:1, r:"Intra-abdominal infections: ciprofloxacin and levofloxacin may be used in combination with metronidazole (Sec. XXI)."},
  {q:"Which drug is combined with a quinolone for bone and prosthetic joint infection?", lvl:3, opts:["Metronidazole, as in abdominal infection", "Amoxicillin-clavulanate for oral therapy", "An aminoglycoside such as gentamicin", "Rifampin"], a:3, r:"Bone and Prosthetic Joint Infections: quinolone plus rifampin (Sec. XXI)."},
  {q:"Which quinolone is used for typhoid fever?", lvl:3, opts:["Ciprofloxacin", "Moxifloxacin, the fourth-generation agent", "Norfloxacin, used only in the urinary tract", "Nalidixic acid, the first-generation agent"], a:0, r:"For typhoid fever caused by Salmonella: Ciprofloxacin (Sec. XXI)."},
  {q:"Which quinolone is used for anthrax prophylaxis and tularemia?", lvl:3, opts:["Gemifloxacin, a respiratory quinolone", "Norfloxacin, limited to the urinary tract", "Ciprofloxacin", "Delafloxacin, the newer agent for skin"], a:2, r:"Other indications: ciprofloxacin for anthrax prophylaxis and treatment, and tularaemia (Sec. XXI)."},
  {q:"Which quinolone covers Legionella pneumophila?", lvl:3, opts:["Norfloxacin or nalidixic acid", "Delafloxacin or besifloxacin", "Trovafloxacin or clinafloxacin", "Ciprofloxacin or levofloxacin"], a:3, r:"**Legionella pneumophila: ciprofloxacin or levofloxacin** (Sec. XXI)."},
  {q:"What proportion of diabetic foot infections respond to ciprofloxacin?", lvl:3, opts:["Essentially all patients who are treated", "Under one in twenty patients treated", "Roughly half of the patients treated", "None, since the drug has no role here"], a:2, r:"Diabetic foot infection: roughly half respond (Sec. XXI)."},
  {q:"What regimen is used in low-risk febrile neutropenia?", lvl:3, opts:["Intravenous vancomycin with an aminoglycoside", "Oral ciprofloxacin with amoxicillin-clavulanate", "Oral moxifloxacin given as a single agent", "Oral TMP-SMX with oral metronidazole"], a:1, r:"Febrile neutropenia: quinolone plus an aminoglycoside, or ciprofloxacin with amoxicillin-clavulanate orally in low-risk patients (Sec. XXI)."},
  {q:"Which quinolone causes immune hemolytic anemia?", lvl:3, opts:["Trovafloxacin, which is hepatotoxic", "Grepafloxacin, which is cardiotoxic", "Temafloxacin", "Gatifloxacin, which alters blood glucose"], a:2, r:"**Immune hemolytic anemia: Temafloxacin** (Sec. XXII)."},
  {q:"Which quinolone is listed as cardiotoxic in Goodman and Gilman?", lvl:3, opts:["Temafloxacin, which causes hemolysis", "Trovafloxacin, which is hepatotoxic", "Clinafloxacin, which is phototoxic", "Grepafloxacin"], a:3, r:"Cardiotoxicity: Grepafloxacin (Goodman and Gilman) (Sec. XXII)."},
  {q:"Which four quinolones cause photosensitivity?", lvl:3, opts:["Ciprofloxacin, levofloxacin, ofloxacin and norfloxacin", "Moxifloxacin, gemifloxacin, delafloxacin and besifloxacin", "Nalidixic acid, trovafloxacin, temafloxacin and gatifloxacin", "Lomefloxacin, pefloxacin, sparfloxacin and clinafloxacin"], a:3, r:"**Photosensitivity: Lomefloxacin, Perfloxacin, Sparfloxacin, Clinafloxacin** (Sec. XXII)."}
  ]},
  { key:"cases", label:"Clinical Integration", items:[
  {q:"A patient with HIV on high-dose therapy for Pneumocystis pneumonia develops a potassium of 5.8 mEq/L on day 4. Which drug is responsible and how?", lvl:4, opts:["Sulfamethoxazole, by causing an acute interstitial nephritis", "Trimethoprim, by blocking the epithelial sodium channel like amiloride", "Pyrimethamine, by blocking aldosterone at its receptor", "Sulfadiazine, by precipitating crystals in the renal tubule"], a:1, r:"Hyperkalemia: TMP blocks the epithelial sodium channel in an amiloride-like way. Blocking distal sodium reabsorption removes the gradient that drives potassium secretion (Sec. I and XV)."},
  {q:"A neonate of 6 weeks is prescribed a sulfonamide. What is the danger?", lvl:4, opts:["Kernicterus, since the drug displaces bilirubin from albumin", "Crystalluria, since neonatal urine is strongly alkaline", "Aplastic anemia, since neonatal marrow is most sensitive", "Cartilage injury, since the growth plates are still open"], a:0, r:"Sulfonamides compete with bilirubin for albumin-binding sites, increasing unbound bilirubin, which can cross the blood-brain barrier. Sulfonamides are contraindicated in children under 2 months (Sec. IX)."},
  {q:"A man with a history of hemolysis after an antimalarial needs treatment for gonorrhea and possible chlamydia. Why is TMP-SMX unsuitable?", lvl:4, opts:["It has no coverage of Neisseria gonorrhoeae whatever", "It cannot reach the urethral mucosa in adequate amounts", "It is contraindicated in every sexually transmitted disease", "He has G6PD deficiency, in which sulfonamides cause hemolysis"], a:3, r:"The patient has G6PD deficiency, so sulfonamides are contraindicated. TMP-SMX is not useful, although it has coverage, because our patient has G6PD deficiency (Sec. XXIV, Case 3)."},
  {q:"In the same patient, why is ciprofloxacin not the drug of choice despite covering both organisms?", lvl:4, opts:["It has no activity against Chlamydia trachomatis", "It would also cause hemolysis in G6PD deficiency", "The antibiogram shows high resistance in both organisms", "It cannot be given to a man of reproductive age"], a:2, r:"Ciprofloxacin has coverage for both, however with the antibiogram, high resistance has been noted hence it is not considered the drug of choice (Sec. XXIV, Case 3)."},
  {q:"A patient treated with cefixime for gonorrhea also needs chlamydial cover. What should be added?", lvl:4, opts:["A tetracycline, azithromycin or clindamycin", "A second cephalosporin at a higher dose", "Spectinomycin, which covers chlamydia well", "Sulfamethoxazole-trimethoprim by mouth"], a:0, r:"If you would give Cefixime, you need to add an agent that has coverage for chlamydia, for example tetracycline, azithromycin or clindamycin {OT} (Sec. XXIV, Case 3)."},
  {q:"A 32-year-old with community-acquired pneumonia has an ampicillin anaphylaxis. Which quinolone is acceptable?", lvl:4, opts:["Ciprofloxacin, which has strong pneumococcal activity", "Levofloxacin, the respiratory quinolone for pneumococcus", "Norfloxacin, which achieves good systemic levels", "Nalidixic acid, which covers gram negatives well"], a:1, r:"CAP causative agent is Strep pneumoniae. The quinolone with the highest activity to S. pneumoniae, the respiratory quinolone, is Levofloxacin. Ciprofloxacin has coverage for strep but very minimal (Sec. XXIV, Case 1)."},
  {q:"A 25-year-old woman has an E. coli urinary tract infection. Which agent should be avoided?", lvl:4, opts:["Levofloxacin, since it lacks gram-negative coverage", "Moxifloxacin, since it does not concentrate in the urine", "Cotrimoxazole, since E. coli is always resistant", "Nitrofurantoin, since it cannot reach the bladder"], a:1, r:"Other quinolones are indicated for UTI except Moxifloxacin, because it does not concentrate in the urine, although it has coverage for gram negative (Sec. XXIV, Case 2)."},
  {q:"A 65-year-old with traveler's diarrhea from a gram-negative bacillus has failed antidiarrheals. Which drug is chosen?", lvl:4, opts:["Vancomycin, which is said to cover the gram-negative bacilli", "Ofloxacin, highly effective against gram-negative enteric organisms", "Ampicillin, which would also settle the diarrhea", "Trimethoprim alone, the treatment of choice here"], a:1, r:"Ofloxacin is a fluoroquinolone antibiotic, highly effective against Gram-negative enteric organisms, traditionally used for moderate to severe traveler's diarrhea (Sec. XXIV, Case 5)."},
  {q:"A man with chronic diarrhea, rectal bleeding and a friable sigmoid mucosa has negative cultures. Which drug fits?", lvl:4, opts:["Doxycycline, for its coverage of enteric pathogens", "Sulfasalazine, for its anti-inflammatory effect in bowel disease", "Norfloxacin, for its action within the gut lumen", "Ampicillin, for the suspected bacterial colitis"], a:1, r:"The patient is suffering from Inflammatory Bowel Disease. Sulfasalazine is the answer because it has an anti-inflammatory effect (Sec. XV)."},
  {q:"Which drug treats nocardiosis and, combined with pyrimethamine, prevents Pneumocystis in AIDS?", lvl:4, opts:["Trimethoprim, which is partnered with sulfamethoxazole", "Erythromycin, a macrolide used for both conditions", "Sulfadiazine, the sulfonamide partner of pyrimethamine", "Levofloxacin, a quinolone used first line for both"], a:2, r:"Trimethoprim is combined with Sulfamethoxazole; pyrimethamine is combined with Sulfadiazine (Sec. XXIV, Case 4)."},
  {q:"A patient on warfarin is started on co-trimoxazole and the INR rises sharply. Why?", lvl:4, opts:["Trimethoprim induces CYP3A4, raising warfarin levels", "Sulfamethoxazole inhibits CYP2C9, reducing warfarin clearance", "The two drugs form a chelate in the gut lumen", "Warfarin is displaced from tissue binding sites"], a:1, r:"Pharmacokinetic drug interaction inhibiting the clearance of warfarin. Warfarin's more active S-enantiomer is cleared by CYP2C9 (Sec. XV, Case 6)."},
  {q:"A diabetic on glipizide is given TMP-SMX and becomes hypoglycemic. What is the mechanism?", lvl:4, opts:["CYP2C9 inhibition raises the sulfonylurea level", "The sulfonamide itself acts as an insulin secretagogue", "The sulfonamide damages the pancreatic beta cells", "The infection alone explains the low blood sugar"], a:0, r:"Sulfonamides inhibit CYP2C9, so drugs metabolized by CYP2C9 may be inhibited as well. Sulfonylureas give hypoglycemia (Sec. XI)."},
  {q:"A patient on phenytoin starts TMP-SMX and develops nystagmus and ataxia. What happened?", lvl:4, opts:["A new cerebellar stroke unrelated to the drugs", "An acute vestibular neuritis from the infection", "Phenytoin toxicity from CYP2C9 inhibition and displacement", "Hypoglycemia from the sulfonamide component"], a:2, r:"Phenytoin gives phenytoin toxicity with nystagmus, ataxia and CNS toxicity (Sec. XI)."},
  {q:"A patient on methotrexate for rheumatoid arthritis is given TMP-SMX. What is the risk?", lvl:4, opts:["Acute renal failure from additive tubular toxicity", "Severe hepatitis from additive hepatic injury", "Severe myelosuppression from additive antifolate action", "Torsades de pointes from additive QT effect"], a:2, r:"Methotrexate: displacement and additive antifolate action, risk of severe myelosuppression. They have the same mechanism, by inhibiting the dihydrofolate reductase (Sec. XV)."},
  {q:"A patient on theophylline for asthma is given ciprofloxacin and becomes tremulous and tachycardic. Why?", lvl:4, opts:["Ciprofloxacin inhibits the metabolism of theophylline", "Ciprofloxacin displaces theophylline from albumin", "Ciprofloxacin blocks theophylline's renal excretion", "Ciprofloxacin is itself a bronchodilator stimulant"], a:0, r:"Ciprofloxacin and Perfloxacin inhibit the metabolism of Theophylline (Sec. XXIII)."},
  {q:"An elderly patient on prednisone with chronic kidney disease is given levofloxacin. Which risk is highest?", lvl:4, opts:["Hemorrhagic cystitis of the bladder", "Tendinitis and tendon rupture", "Kernicterus from bilirubin displacement", "Crystalluria from the acidic urine"], a:1, r:"The risk of tendinitis is increased in elderly patients, patients with renal insufficiency, and patients taking corticosteroids (Sec. XXII)."},
  {q:"A hypertensive patient with known atherosclerosis is to receive a quinolone. Which catastrophe is described?", lvl:4, opts:["Aortic dissection or rupture", "Myocardial infarction from coronary spasm", "Hemorrhagic stroke from a raised blood pressure", "Renal artery stenosis with acute kidney injury"], a:0, r:"Aortic dissection or rupture in patients with HPN or atherosclerosis (Sec. XXII)."},
  {q:"A patient on amiodarone needs a quinolone. Which agent is most hazardous and why?", lvl:4, opts:["Ciprofloxacin, which has no QT effect at all", "Norfloxacin, which cannot be given with any drug", "Moxifloxacin, which carries the greatest QT risk", "Nalidixic acid, which has the longest half-life"], a:2, r:"Among the quinolones, the drug with an increased risk of QT prolongation is moxifloxacin, and class III antiarrhythmics such as amiodarone carry a risk for QT prolongation (Sec. XXII and XXIII)."},
  {q:"A patient takes a quinolone with a calcium-containing antacid and fails to improve. What happened?", lvl:4, opts:["The antacid raised gastric pH and destroyed the drug", "The antacid induced hepatic metabolism of the drug", "The organism was resistant from the beginning", "Chelation abolished the absorption of the quinolone"], a:3, r:"Give fluoroquinolones 2 hours before or 6 hours after any cation-containing products. Chelation can abolish absorption entirely (Sec. XVIII)."},
  {q:"A patient on sulfonamides for a prolonged course should have what monitored?", lvl:4, opts:["The electrocardiogram, since QT prolongation develops", "The blood count, since marrow suppression develops", "The serum potassium, since hyperkalemia develops", "The thyroid function, since hypothyroidism develops"], a:1, r:"Administering sulfonamide for a prolonged period requires monitoring the blood count {OT} (Sec. X)."},
  {q:"A patient on sulfadiazine for toxoplasmosis develops flank pain and hematuria. What is the cause and the fix?", lvl:4, opts:["Crystalluria; give sodium bicarbonate and hydrate well", "Allergic nephritis; stop all drugs and give steroids", "Papillary necrosis; stop the drug and give analgesia", "Hemolysis; transfuse and screen for G6PD deficiency"], a:0, r:"Crystalluria is commonly seen in sulfadiazine and sulfamethoxazole. To address, administer sodium bicarbonate, and maintain `2 L` fluid intake daily to prevent crystalluria (Sec. VII and IX)."},
  {q:"A patient on methenamine for urinary prophylaxis is prescribed a sulfonamide. Why is this refused?", lvl:4, opts:["The two drugs compete for the same renal transporter", "The sulfonamide crystallizes with the formaldehyde released", "The sulfonamide inactivates methenamine in the stomach", "Methenamine displaces the sulfonamide from albumin"], a:1, r:"**Patients taking methenamine: sulfonamide crystallizes with formaldehyde** (Sec. XI)."},
  {q:"A child with acute otitis media is brought in. Which agent is first line, and which is not?", lvl:4, opts:["Sulfisoxazole first line; amoxicillin is reserved for failure", "Ciprofloxacin first line; amoxicillin is reserved for failure", "Amoxicillin first line; sulfisoxazole with erythromycin is not", "TMP-SMX first line; amoxicillin is reserved for failure"], a:2, r:"Sulfisoxazole + Erythromycin (NOT 1ST-LINE DRUG) treats acute otitis media in children. AMOXICILLIN is the first-line drug of choice (Sec. VIII)."},
  {q:"A patient with suspected Rocky Mountain spotted fever is offered a sulfonamide. Why is this wrong?", lvl:4, opts:["Sulfonamides cannot reach the vascular endothelium", "Sulfonamides are inactivated by the high fever present", "Sulfonamides cover Rickettsia but cause severe rash", "Sulfonamides may stimulate the growth of Rickettsia"], a:3, r:"Rickettsia: may stimulate growth. Sulfonamides should be avoided in suspected rickettsial infections (Sec. V)."},
  {q:"A patient with a Burkholderia cepacia infection is admitted. Which agent is first choice?", lvl:4, opts:["TMP-SMX, the first-choice agent for this organism", "Vancomycin, which covers resistant organisms", "Ciprofloxacin, the antipseudomonal quinolone", "Amoxicillin, a broad-spectrum beta-lactam"], a:0, r:"TMP-SMX is the first-choice agent for Enterobacter and Burkholderia cepacia infections (Sec. XIII)."},
  {q:"A patient with multidrug-resistant tuberculosis needs a second-line agent. Which quinolones are named?", lvl:4, opts:["Ciprofloxacin, levofloxacin and moxifloxacin", "Norfloxacin, nalidixic acid and ofloxacin", "Gemifloxacin, delafloxacin and besifloxacin", "Trovafloxacin, temafloxacin and grepafloxacin"], a:0, r:"For multidrug-resistant tuberculosis (MDR-TB): Ciprofloxacin, Levofloxacin, Moxifloxacin. **The quinolones are second-line drugs for Mycobacterium** (Sec. XXI and XIX)."},
  {q:"A patient with chronic osteomyelitis needs oral therapy. Which agent is used, and which is not suitable?", lvl:4, opts:["Norfloxacin is used; ciprofloxacin has no bone penetration", "Nalidixic acid is used; ciprofloxacin is reserved for sepsis", "Moxifloxacin is used; ciprofloxacin cannot reach the bone", "Ciprofloxacin is used; norfloxacin has no systemic levels"], a:3, r:"Ciprofloxacin for chronic osteomyelitis and septic arthritis. **Norfloxacin is not suitable: no systemic levels** (Sec. XXI)."},
  {q:"A patient with a mixed intra-abdominal infection is given ciprofloxacin alone. What is wrong?", lvl:4, opts:["Anaerobes and gram positives are not reliably covered", "Ciprofloxacin cannot penetrate the peritoneal cavity", "Ciprofloxacin is contraindicated in abdominal disease", "Ciprofloxacin needs a renal dose adjustment first"], a:0, r:"Ciprofloxacin as sole therapy for infections that may involve anaerobes or Gram-positive organisms is contraindicated; only moxifloxacin and delafloxacin have useful anaerobic activity (Sec. XXIII and XIX)."},
  {q:"A patient's creatinine rises after starting TMP-SMX but the urine output and GFR are unchanged. What is this?", lvl:4, opts:["Acute tubular necrosis from the sulfonamide component", "Crystalluria obstructing the distal renal tubules", "Allergic interstitial nephritis from the sulfonamide", "Pseudorenal insufficiency from blocked creatinine secretion"], a:3, r:"Trimethoprim blocks tubular creatinine secretion. Serum creatinine rises without any fall in GFR. Do not mistake this for sulfonamide nephrotoxicity (Sec. XV)."},
  {q:"A pregnant woman at term is offered a sulfonamide for a urinary infection. Why is this refused?", lvl:4, opts:["The drug has no activity against urinary pathogens", "The drug causes cartilage injury in the fetus", "The drug crosses the placenta and risks neonatal kernicterus", "The drug cannot be absorbed during pregnancy"], a:2, r:"**Crosses the placenta.** Avoided in newborns and infants under 2 months of age, risk of kernicterus; pregnant women at term (Sec. IX and XI)."},
  {q:"A pregnant woman is offered a quinolone for chlamydial cervicitis. Why is this refused?", lvl:4, opts:["Quinolones have no activity against Chlamydia trachomatis", "Quinolones are contraindicated in pregnancy and cross the placenta", "Quinolones cannot be absorbed during pregnancy", "Quinolones cause kernicterus in the newborn infant"], a:1, r:"**Contraindicated in pregnancy.** Avoided in pregnancy: it crosses the placental barrier (Sec. XXI and XXII)."},
  {q:"A child with a severe infection has no alternative to ciprofloxacin. What does the trans advise?", lvl:4, opts:["It may be given when strongly indicated, with the risks explained", "It must never be given to a patient under 18 years", "It may be given only in a halved dose for safety", "It may be given only by the intravenous route"], a:0, r:"However, in clinical practice, quinolones such as ciprofloxacin may sometimes be given to children if they are strongly indicated. The potential adverse effects should be explained (Sec. XXII)."}
  ]}
  ],
  match: [
  { key:"m1", label:"Enzymes and Targets", pairs:[
    ["Inhibited by the sulfonamides","Dihydropteroate synthase"],
    ["Inhibited by trimethoprim and pyrimethamine","Dihydrofolate reductase"],
    ["Introduces negative supercoils into bacterial DNA","DNA gyrase, topoisomerase II"],
    ["Separates the two daughter chromosomes","Topoisomerase IV"],
    ["The natural substrate the sulfonamides mimic","Para-aminobenzoic acid"],
    ["The active folate that enters the one-carbon cycle","Tetrahydrofolic acid"],
    ["The ring compound joined to PABA at the first step","Pteridine"],
    ["The parent structure of all the sulfonamides","Sulfanilamide"]
  ]},
  { key:"m2", label:"Sulfonamide Resistance and Coverage", pairs:[
    ["Outcompetes the drug for the target enzyme","Increased PABA production"],
    ["Target enzyme no longer binds the drug but still uses PABA","Decreased enzyme affinity"],
    ["Less drug reaches the bacterial cytoplasm","Decreased permeability"],
    ["Growth may actually be stimulated by sulfonamides","Rickettsia"],
    ["Intrinsically resistant to the sulfonamides","Pseudomonas aeruginosa"],
    ["Poor sulfonamide activity, as after a ruptured appendix","Anaerobes"],
    ["A branching organism for which TMP-SMX is the drug of choice","Nocardia"],
    ["The protozoan treated with pyrimethamine and sulfadiazine","Toxoplasma gondii"]
  ]},
  { key:"m3", label:"Sulfonamides by Use", pairs:[
    ["Oral non-absorbable agent for inflammatory bowel disease","Sulfasalazine"],
    ["Topical agent for bacterial conjunctivitis","Sulfacetamide"],
    ["Topical agent for burns","Silver sulfadiazine"],
    ["Short-acting agent used for cystitis","Sulfisoxazole"],
    ["Long-acting agent given weekly with pyrimethamine for malaria","Sulfadoxine"],
    ["Intermediate agent combined with trimethoprim","Sulfamethoxazole"],
    ["Reaches the cerebrospinal fluid and treats toxoplasmosis","Sulfadiazine"],
    ["First-line drug of choice for acute otitis media in children","Amoxicillin"]
  ]},
  { key:"m4", label:"Adverse Effects and the Property Behind Them", pairs:[
    ["Immune complex reaction and Stevens-Johnson syndrome","The shared structural group"],
    ["Kernicterus in the neonate","High albumin binding"],
    ["Crystalluria and hematuria in acidic urine","Renal excretion of the metabolite"],
    ["Hemolytic anemia after oxidative stress","G6PD deficiency"],
    ["Megaloblastic anemia, leukopenia, thrombocytopenia","The antifolate action"],
    ["Hyperkalemia resembling amiloride","Epithelial sodium channel block"],
    ["Raised creatinine with an unchanged GFR","Blocked tubular creatinine secretion"],
    ["Rash, the most frequent reaction of all","Hypersensitivity to the sulfa group"]
  ]},
  { key:"m5", label:"TMP-SMX Pharmacokinetics", pairs:[
    ["Peak plasma concentration of trimethoprim","2 hours"],
    ["Peak plasma concentration of sulfamethoxazole","4 hours"],
    ["Half-life of trimethoprim","11 hours"],
    ["Half-life of sulfamethoxazole","10 hours"],
    ["Protein binding of trimethoprim","40 percent"],
    ["Protein binding of sulfamethoxazole","65 percent"],
    ["Dosing ratio of trimethoprim to sulfamethoxazole","1 to 5"],
    ["Resulting plasma concentration ratio","1 to 20"]
  ]},
  { key:"m6", label:"Fluoroquinolone Generations", pairs:[
    ["Gram negative only; a urinary antiseptic","Nalidixic acid, 1st generation"],
    ["Adds Pseudomonas; the most antipseudomonal agent","Ciprofloxacin, 2nd generation"],
    ["Adds pneumococcus and atypicals; a respiratory quinolone","Levofloxacin, 3rd generation"],
    ["Adds anaerobes; the longest half-life of the LGM group","Moxifloxacin"],
    ["Covers MRSA as well as gram negatives","Delafloxacin"],
    ["Used only for urinary tract infection, with no systemic levels","Norfloxacin"],
    ["Used for chlamydial urethritis and available as eye drops","Ofloxacin"],
    ["A respiratory quinolone with a long half-life","Gemifloxacin"]
  ]},
  { key:"m7", label:"Quinolone Adverse Effects by Drug", pairs:[
    ["Withdrawn for severe hepatotoxicity","Trovafloxacin"],
    ["Withdrawn for phototoxicity and hypoglycemia","Clinafloxacin"],
    ["Causes immune hemolytic anemia","Temafloxacin"],
    ["Listed as cardiotoxic in Goodman and Gilman","Grepafloxacin"],
    ["Causes hyperglycemia in diabetics and hypoglycemia with oral agents","Gatifloxacin"],
    ["Carries the greatest risk of QT prolongation","Moxifloxacin"],
    ["Affects cartilage, so avoided under 18 years","All the quinolones"],
    ["Topical use only, never systemic","Finafloxacin and besifloxacin"]
  ]},
  { key:"m8", label:"Clinical Indications", pairs:[
    ["Typhoid fever caused by Salmonella","Ciprofloxacin"],
    ["Intra-abdominal infection, added to a quinolone","Metronidazole"],
    ["Bone and prosthetic joint infection, added to a quinolone","Rifampin"],
    ["Anthrax prophylaxis and tularemia","Ciprofloxacin"],
    ["Pneumocystis jirovecii pneumonia","TMP-SMX"],
    ["Invasive MRSA bacteremia","Vancomycin"],
    ["Meningitis, crossing the blood brain barrier","Ceftriaxone"],
    ["Legionella pneumophila pneumonia","Ciprofloxacin or levofloxacin"]
  ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m16", value:{title:"M16 Summary Tables", tables:[
 {title:"The Folate Pathway and Its Blockers", head:["Step","Enzyme","Blocked by"], rows:[
  ["PABA plus pteridine to dihydropteroic acid","**Dihydropteroate synthase**","**Sulfonamides**"],
  ["Dihydropteroic acid to dihydrofolic acid","Addition of glutamate","Not a drug target here"],
  ["Dihydrofolic acid to tetrahydrofolic acid","**Dihydrofolate reductase**","Trimethoprim, pyrimethamine, iclaprim, methotrexate"],
  ["Tetrahydrofolic acid to purines and thymidine","The one-carbon cycle","Blocked indirectly by both classes"]
 ]},
 {title:"Sulfonamide Coverage at a Glance", head:["Category","Organisms"], rows:[
  ["**Gram positive**","Staphylococcus aureus, Streptococcus pyogenes, Streptococcus pneumoniae"],
  ["**Gram negative**","Klebsiella, Escherichia coli, Enterobacter, Salmonella, Shigella, Moraxella catarrhalis, Proteus mirabilis, Burkholderia cepacia, Stenotrophomonas maltophilia"],
  ["**Others**","Nocardia, Chlamydia, protozoa including malaria, Toxoplasma, Pneumocystis jirovecii"],
  ["Growth stimulated","Rickettsiae, as in Rocky Mountain spotted fever"],
  ["**Poor activity**","Anaerobes"],
  ["**Intrinsically resistant**","Pseudomonas aeruginosa"]
 ]},
 {title:"Sulfonamide Classification", head:["Basis","Group","Members"], rows:[
  ["By route","**Oral absorbable**","Sulfamethoxazole, sulfadiazine"],
  ["By route","**Oral non-absorbable**","Sulfasalazine, for inflammatory bowel disease"],
  ["By route","**Topical**","Sulfacetamide for the eye, silver sulfadiazine for burns"],
  ["By half-life","**Short, `4 to 6` hours**","Sulfisoxazole"],
  ["By half-life","**Intermediate, `10 to 12` hours**","Sulfamethoxazole, sulfadiazine"],
  ["By half-life","**Long, `7 to 9` days**","Sulfadoxine"]
 ]},
 {title:"Sulfonamide Adverse Effects by Drug Property", head:["Property","Effect"], rows:[
  ["**Structural group**","Immune complex hypersensitivity; Stevens-Johnson syndrome"],
  ["**Protein binding**","Bilirubin displacement causing kernicterus"],
  ["**Renal excretion**","Crystalluria, hematuria, allergic nephritis"],
  ["**Hematologic**","Hemolysis in G6PD deficiency; marrow suppression at `6 to 8` weeks"]
 ]},
 {title:"Sulfonamide Drug Interactions", head:["Drug affected","Mechanism","Clinical result"], rows:[
  ["**Warfarin**","CYP2C9 inhibition plus albumin displacement","Bleeding risk"],
  ["**Sulfonylureas**","CYP2C9 inhibition","Hypoglycemia"],
  ["**Phenytoin**","CYP2C9 inhibition","Nystagmus, ataxia, CNS toxicity"],
  ["**Methotrexate**","Albumin displacement plus additive antifolate","Severe myelosuppression"],
  ["**Methenamine**","Crystallization with formaldehyde","Contraindicated together"]
 ]},
 {title:"The Three DHFR Inhibitors", head:["Drug","Target","Use"], rows:[
  ["**Trimethoprim**","Bacterial DHFR, gram positive and gram negative","Combined with sulfamethoxazole as TMP-SMX"],
  ["**Pyrimethamine**","Protozoal DHFR","Toxoplasmosis with sulfadiazine; malaria with sulfadoxine"],
  ["**Iclaprim**","DHFR of resistant gram positives","MRSA, VISA, VRSA, resistant pneumococci"]
 ]},
 {title:"TMP-SMX versus Its Two Components", head:["Parameter","Trimethoprim","Sulfamethoxazole"], rows:[
  ["Peak plasma time","`2` hours","`4` hours"],
  ["Half-life","`11` hours","`10` hours"],
  ["Protein binding","`40%`","`65%`"],
  ["Volume of distribution","Large","Smaller"],
  ["Lipid solubility","Higher","Lower"],
  ["Target enzyme","Dihydrofolate reductase","Dihydropteroate synthase"],
  ["Signature toxicity","Hyperkalemia and raised creatinine","Rash, crystalluria, hemolysis in G6PD deficiency"]
 ]},
 {title:"TMP-SMX Indications and Doses", head:["Indication","Regimen or note"], rows:[
  ["Uncomplicated urinary tract infection","`3`-day course"],
  ["Bacterial prostatitis","High volume of distribution reaches the gland"],
  ["Pneumocystis treatment","TMP `15 mg/kg/day` plus SMX `100 mg/kg/day`, divided three to four times daily"],
  ["Pneumocystis prophylaxis","SMX `800 mg` plus TMP `160 mg` daily"],
  ["Pediatric dosing","TMP `5 to 8 mg/kg/day` twice daily; `10 to 20 mg/kg/day` for Pneumocystis"],
  ["MRSA abscess","Adjunct to incision and drainage; vancomycin for invasive disease"],
  ["Enterobacter and Burkholderia cepacia","First-choice agent"],
  ["Not to be used","Streptococcal pharyngitis"]
 ]},
 {title:"Fluoroquinolone Targets and Coverage", head:["Enzyme","Function","Blockade causes","Organism bias"], rows:[
  ["**DNA gyrase, topoisomerase II**","Introduces negative supercoils","Replication fork arrest, rapid killing","**Gram negative**"],
  ["**Topoisomerase IV**","Separates daughter chromosomes","Interlinked DNA, failed cell division","**Gram positive**"]
 ]},
 {title:"Fluoroquinolone Generations", head:["Generation","Adds","Members"], rows:[
  ["**1st**","Gram negative only","Nalidixic acid"],
  ["**2nd**","Pseudomonas","Ciprofloxacin, ofloxacin, norfloxacin"],
  ["**3rd**","Streptococcus pneumoniae and atypicals","Levofloxacin, gemifloxacin, moxifloxacin"],
  ["**4th**","Anaerobes","Moxifloxacin, delafloxacin, trovafloxacin"]
 ]},
 {title:"Fluoroquinolone Mnemonics and Rankings", head:["Shorthand","Meaning"], rows:[
  ["**LGM**","Levofloxacin, gemifloxacin, moxifloxacin: long half-life, once daily, respiratory agents"],
  ["**CLOM**","Ciprofloxacin, levofloxacin, ofloxacin, moxifloxacin: given parenterally, and the antimycobacterial quinolones"],
  ["Pseudomonas: C greater than L and M","Ciprofloxacin beats levofloxacin and moxifloxacin"],
  ["Pneumococcus: M greater than L greater than C","Moxifloxacin beats levofloxacin, which beats ciprofloxacin"],
  ["**Anaerobes**","Only moxifloxacin and delafloxacin"],
  ["Eye drops","Moxifloxacin and ofloxacin"]
 ]},
 {title:"Fluoroquinolone Adverse Effects by Drug", head:["Effect","Drug"], rows:[
  ["Nausea, vomiting, diarrhea, rash","All quinolones"],
  ["Hepatotoxicity","Trovafloxacin"],
  ["Immune hemolytic anemia","Temafloxacin"],
  ["Cardiotoxicity","Grepafloxacin"],
  ["Photosensitivity","Lomefloxacin, pefloxacin, sparfloxacin, clinafloxacin"],
  ["QTc prolongation","Gatifloxacin, levofloxacin, gemifloxacin, moxifloxacin, lomefloxacin, sparfloxacin; moxifloxacin highest"],
  ["Blood glucose disturbance","Gatifloxacin"],
  ["Cartilage injury","All quinolones, hence avoided under `18` years"],
  ["Tendinitis","All quinolones; worse in the elderly, renal insufficiency, corticosteroid use"],
  ["Aortic dissection or rupture","All quinolones, in hypertension or atherosclerosis"]
 ]},
 {title:"Fluoroquinolone Contraindications", head:["Situation","Reason"], rows:[
  ["Acute sinusitis, acute bronchitis, uncomplicated cystitis","Risk of serious adverse effects outweighs benefit in self-limiting disease"],
  ["Gonorrhea","Widespread resistance"],
  ["Moxifloxacin for urinary infection","No reliable urinary concentrations"],
  ["Ciprofloxacin alone for mixed infection","Poor anaerobic and gram-positive cover"],
  ["Pregnancy and children","Crosses the placenta; affects cartilage"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
