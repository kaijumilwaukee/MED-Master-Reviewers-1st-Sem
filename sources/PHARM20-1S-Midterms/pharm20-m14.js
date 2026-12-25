// PHARM20 Midterms M14 Antimycobacterial Agents
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m14", short: "M14 · Antimycobacterial Agents",
  meta: "Module 14 · Dr. Armin S. Masbang · August 20, 2026",
  look: "vivid",
  sections: [
  { id:"m14-s1", n:"I", title:"Mycobacterial Targets and the Foundational Treatment Axioms", blocks:[
    {t:"note", label:"Source note", text:"Built from the notes of the discussion by Dr. Armin Masbang, with Katzung Basic and Clinical Pharmacology 14th edition as the book reference. Legend pills: brain for Must Know, notepad for Old Transes, book for Book, star for Highlighted. Two slides in the trans are both captioned MAC Clinical Pathway in AIDS, Figure No. 10 and Figure No. 12; the second one actually shows the leprosy clinical spectrum."},
    {t:"key", label:"The three mycobacterial targets {MK}", items:[
      "**Mycobacterium tuberculosis**, causing **tuberculosis**.",
      "**Mycobacterium leprae**, causing **leprosy**.",
      "**Non-tuberculous mycobacteria**, abbreviated **NTM**, for example **Mycobacterium avium**, which is clinically significant for human immunodeficiency virus infection, and **Mycobacterium intracellulare**."
    ]},
    {t:"key", label:"Foundational treatment axioms {MK}", items:[
      "**Combination therapy**: at least two active agents must always be used to treat active tuberculosis to prevent the emergence of resistance. This is **in contrast with ordinary antibiotics**; for example Staphylococcus bacteria are treated for 2 weeks if uncomplicated and 4 weeks if complicated, usually on a single drug.",
      "**Treatment phasing**: the initial intensive phase of treatment is strictly recommended for the first 2 months, then **extended to 6 months**.",
      "**Therapeutic efficacy**: administration for 9 months, in the United States based regimen, will cure `95 to 98%` of cases caused by susceptible strains."
    ]},
    {t:"prose", text:"Hold on to the reason behind the first axiom. **Mycobacteria divide slowly and sit inside macrophages**, so a single drug meets a large population over a long course, and the spontaneous mutants resistant to that one drug are selected out. Two drugs make the chance of a double mutant vanishingly small."}
  ]},
  { id:"m14-s2", n:"II", title:"The Primary Anti-TB Drugs and Their Doses", blocks:[
    {t:"key", label:"The four letters {MK}", items:[
      "**H is isoniazid**, the **most active drug for susceptible strains**.",
      "**R is rifampin**, also written **rifampicin**.",
      "**Z is pyrazinamide**.",
      "**E is ethambutol**."
    ]},
    {t:"table", title:"Table 1 Summary of dosage of each drug {MK}", caption:"Daily dose and ceiling for each primary agent.", head:["Drug","Dose","Maximum dose"], rows:[
      ["**Isoniazid**, H","`5 mg/kg/day`","`300 mg/day` **orally**"],
      ["**Rifampin**, R","`10 mg/kg/day`","`600 mg/day` **orally**"],
      ["**Pyrazinamide**, Z","`25 mg/kg/day`","No separate maximum given"],
      ["**Ethambutol**, E","`15 mg/kg/day`","No separate maximum given"],
      ["**Streptomycin**, from Batch 2028","`15 mg/kg/day`","No separate maximum given. Streptomycin was formerly used as part of first-line therapy"]
    ]},
    {t:"key", label:"The most active drugs {OT}", items:[
      "Isoniazid and rifampin are the primary backbone and the most active drugs of anti-tuberculosis medication.",
      "Administered for 9 months in the United States based regimen, they will cure `95 to 98%` of cases of tuberculosis caused by susceptible strains. In the Philippines the course is 6 months.",
      "The initial intensive phase of treatment is recommended for the first 2 months.",
      "At least 2, or more in certain cases, active agents should always be used to treat active tuberculosis to prevent the emergence of resistance during therapy."
    ]}
  ]},
  { id:"m14-s3", n:"III", title:"Treatment Regimens for Drug-Susceptible TB under MOP 2020", blocks:[
    {t:"figure", slot:"m14-f1", caption:"Figure No. 1 Recommended treatment regimen based on the Manual of Procedures 2020, a two-row table giving Regimen 1 as 2HRZE/4HR for pulmonary or extrapulmonary tuberculosis excluding central nervous system, bones and joints, and Regimen 2 as 2HRZE/10HR for extrapulmonary tuberculosis of the central nervous system, bones or joints, each with its Xpert result conditions."},
    {t:"figure", slot:"m14-f1b", caption:"Figure No. 1 continued, the guideline application flow: eligible tuberculosis patients, new or retreatment, with confirmed Xpert MTB that is rifampicin sensitive or indeterminate, or clinically diagnosed and smear positive with Xpert MTB not detected, branching to pulmonary or extrapulmonary tuberculosis excluding central nervous system, bones and joints for Regimen 1, and to extrapulmonary tuberculosis of the central nervous system, bones and joints for Regimen 2."},
    {t:"table", title:"The two MOP 2020 regimens {MK}", caption:"Which regimen for which site of disease.", head:["Regimen","Formula","Indication","Duration"], rows:[
      ["**Regimen 1**","**2HRZE/4HR**","Pulmonary or extrapulmonary tuberculosis except with central nervous system, bones and joints involvement, which **includes lymph node involvement**, **tuberculous adenitis**, **gastrointestinal tuberculosis** and **genitourinary tuberculosis**","**6 months**: HRZE for 2 months, then HR for the succeeding 4 months"],
      ["**Regimen 2**","**2HRZE/10HR**","**Tuberculous meningitis**, **tuberculous osteomyelitis**, **tuberculous arthritis**","Longer maintenance phase of 12 months: **HRZE for the first 2 months**, then HR extended to 10 months instead of 4"]
    ]},
    {t:"note", label:"If Xpert finds rifampicin resistance", text:"Refer the patient to a centre for second-line drugs."},
    {t:"key", label:"The United States preferred regimen {OT}", items:[
      "**Intensive phase: 8 weeks of HRZE.**",
      "Maintenance or continuation phase: a minimum of 18 weeks. In the **Philippine setting the minimum is 4 months**."
    ]},
    {t:"figure", slot:"m14-f2", caption:"Figure No. 2 Recommended treatment for drug-susceptible tuberculosis, a four-row table of regimens in order of preference, each giving the intensive phase drugs and dosing interval and the continuation phase drugs and dosing interval, with comments naming regimen 1 as preferred and flagging caution in patients with human immunodeficiency virus infection or cavitary disease."},
    {t:"table", title:"Management by category {MK}", caption:"The Philippine categories and the regimen each one carries.", head:["Category","Regimen","Who it is for"], rows:[
      ["**Category I**","**2HRZE/4HR**","All types of tuberculosis, pulmonary and extrapulmonary, except meninges, bones or joints. **Strong recommendation, high quality evidence**"],
      ["**Category IA**","**2HRZE/10HR**","Extrapulmonary tuberculosis of the meninges, bones or joints, for example **arthritis**. Strong recommendation, low to high quality evidence. **Treatment is extended for one year**"],
      ["**Category II**","**2HRZES/1HRZE/5HRE**","Retreatment of confirmed rifampicin-sensitive pulmonary and extrapulmonary tuberculosis except meninges, bones or joints, with **rifampicin resistance not detected by Xpert**. **Strong recommendation, moderate quality evidence**"],
      ["**Category IIA**","**2HRZES/1HRZE/9HRE**","Retreatment of confirmed rifampicin-sensitive extrapulmonary tuberculosis of the meninges, bones or joints, with **rifampicin resistance not detected by Xpert**"]
    ]},
    {t:"key", label:"Retreatment and the Manual of Procedures 2020 {MK}", items:[
      "Immediate referral for Xpert MTB/RIF to check rifampicin susceptibility before initiating any tuberculosis treatment. **Strong recommendation, high-quality evidence.**",
      "In cases of central nervous system involvement, bones and joint involvement, the regimen is extended for up to one year.",
      "Gene Xpert MTB/RIF identifies whether the mycobacterium is rifampicin-sensitive or rifampicin-intermediate."
    ]},
    {t:"note", label:"Combination preparations and the free programme", text:"To increase patient adherence and compliance, combination drug preparations are available. HRZE comes as a four-in-one tablet preparation and HR as a two-in-one tablet preparation. These drugs are available for free through TB-DOTS, and that programme also aims to monitor patient compliance."}
  ]},
  { id:"m14-s4", n:"IV", title:"Isoniazid", blocks:[
    {t:"key", label:"What it is {MK}", items:[
      "It is the most active drug for the treatment of tuberculosis caused by susceptible strains.",
      "It is a small molecule of molecular weight `137` and is **highly water-soluble**.",
      "It has a **structure similar to pyridoxine**, which is **vitamin B6**. That similarity is the root of its neuropathy."
    ]},
    {t:"figure", slot:"m14-f3", caption:"Figure No. 3 Chemical structure of isoniazid drawn beside pyridoxine, both built on a pyridine ring, isoniazid carrying a CONHNH2 group and pyridoxine carrying hydroxyl, methyl and hydroxymethyl substituents."},
    {t:"key", label:"Mechanism of action {MK}", items:[
      "It **inhibits synthesis of mycolic acids**, which are essential components of mycobacterial cell walls.",
      "Potency: it inhibits most tubercle bacilli at a concentration of `0.2 mcg/mL`."
    ]},
    {t:"key", label:"Basis of resistance {MK}", items:[
      "**Overexpression of inhA**, which **encodes an NADH-dependent acyl carrier protein reductase**.",
      "**Mutation or deletion of the katG gene.** KatG is the mycobacterial catalase-peroxidase that activates isoniazid, which is a prodrug. Activated isoniazid forms a covalent complex with AcpM and KasA, the beta-ketoacyl carrier protein reductase, blocking mycolic acid synthesis.",
      "**Promoter mutations resulting in overexpression of ahpC**, a gene involved in protection of the cell from oxidative stress.",
      "**Mutations in kasA**, where **KasA is the beta-ketoacyl carrier protein reductase**."
    ]},
    {t:"key", label:"Pharmacokinetics {MK}", items:[
      "**Absorption**: it is readily absorbed from the gastrointestinal tract, optimally on an empty stomach, meaning before breakfast or `3 to 4 hours` after meals. Peak concentrations may be decreased up to `50%` when taken with a fatty meal.",
      "**Distribution**: it diffuses readily into all body fluids and tissues, and there is **no renal adjustment**.",
      "**Metabolism**: **acetylation by liver N-acetyltransferase is genetically determined**.",
      "Rapid acetylators have a half-life under 1 hour. There is no therapeutic consequence when appropriate doses are administered daily, but subtherapeutic concentrations may occur if the drug is administered as a once-weekly dose or if there is malabsorption.",
      "Slow acetylators have a half-life of around 3 hours.",
      "It **inhibits several cytochrome P450 enzymes**, which increases concentrations of phenytoin, carbamazepine and the benzodiazepines. But when given with rifampin, concentrations of these medicines usually decrease, because rifampin's induction wins."
    ]},
    {t:"key", label:"Clinical use {MK}", items:[
      "**Active tuberculosis, as combination therapy.**",
      "**Latent tuberculosis**, where the organism is **dormant**. It is given if there is a chance of reactivation, such as when taking immunologics like rituximab, or when the patient will be undergoing chemotherapy.",
      "In latent tuberculosis it is used as a **single agent**: `300 mg/day`, which is `5 mg/kg`, or `900 mg` twice weekly, for 9 months in the United States. **In the Philippines it is 6 months.**"
    ]},
    {t:"key", label:"Adverse reaction, liver {MK}", items:[
      "Isoniazid-induced hepatitis is the most common major toxic effect.",
      "**Request a baseline AST and ALT** before starting.",
      "Risk factors: increased age, alcohol dependency, and possibly during pregnancy and the post-partum period."
    ]},
    {t:"key", label:"Adverse reaction, nerves {MK}", items:[
      "**Peripheral neuropathy** occurs in `10 to 20%` of patients on more than `5 mg/kg/day`, and is **infrequent at the standard `300 mg` dose**.",
      "Mechanism: relative pyridoxine deficiency, because isoniazid promotes excretion of vitamin B6.",
      "Reversal: administration of pyridoxine in a dosage as low as `10 mg/day`, with **usual dosing `25 to 50 mg/day`**.",
      "Prescribe vitamin B6 to patients with malnutrition, alcoholism, diabetes, acquired immunodeficiency syndrome or uremia."
    ]},
    {t:"key", label:"Adverse reaction, systemic and immunologic {MK}", items:[
      "**Fever and skin rashes.**",
      "**Drug-induced systemic lupus erythematosus has been reported.**"
    ]}
  ]},
  { id:"m14-s5", n:"V", title:"Rifampin", blocks:[
    {t:"key", label:"What it is {MK}", items:[
      "It is a **semisynthetic derivative of rifamycin**, an antibiotic produced by Amycolatopsis rifamycinica, formerly called **Streptomyces mediterranei**.",
      "It is active in vitro, inhibited at under `1 mcg/mL`, against gram-positive organisms, some gram-negative organisms including Neisseria species and Haemophilus species, mycobacteria, and chlamydiae."
    ]},
    {t:"key", label:"Mechanism of action {MK}", items:[
      "It is **bactericidal for mycobacteria**.",
      "It penetrates most tissues and phagocytic cells, so it **kills poorly accessible organisms**.",
      "Core action: it binds to the beta subunit of bacterial DNA-dependent RNA polymerase.",
      "**Result: it directly inhibits RNA synthesis.**"
    ]},
    {t:"key", label:"Resistance {MK}", items:[
      "Resistance results from any one of several possible point mutations in rpoB, the gene for the beta subunit of RNA polymerase, which results in reduced binding of rifampin to the polymerase.",
      "Human RNA polymerase does not bind rifampin and is not inhibited; only mycobacterial RNA polymerase is inhibited. That is the basis of its selectivity.",
      "Sputum TB GeneXpert can detect tuberculosis and rpoB. If rpoB is detected the organism is genetically rifampin resistant, so rifampin cannot be given any more and the patient is referred for multidrug-resistant management."
    ]},
    {t:"key", label:"Pharmacokinetics {MK}", items:[
      "Absorption: well absorbed after oral administration and excreted mainly through the liver into bile.",
      "Distribution: it easily penetrates most tissues and penetrates into phagocytic cells.",
      "No renal or hepatic adjustment is needed, and it is **relatively highly protein-bound**.",
      "Adequate cerebrospinal fluid concentrations are achieved only in the presence of meningeal inflammation.",
      "Metabolism and drug interactions: it strongly induces most cytochrome P450 isoforms, namely CYP1A2, 2C9, 2C19, 2D6 and 3A4, which **increases the elimination of numerous other drugs**.",
      "Those drugs include methadone, anticoagulants, cyclosporine, some anticonvulsants, protease inhibitors, some non-nucleoside reverse transcriptase inhibitors or integrase strand transfer inhibitors, contraceptives and a host of others. A protease inhibitor is an antiretroviral drug for human immunodeficiency virus, a common co-infection of tuberculosis.",
      "Since the elimination of these drugs is increased, their doses should be increased, or somehow doubled."
    ]},
    {t:"key", label:"Clinical use {MK}", items:[
      "**Active tuberculosis in combination.** **Short-course therapy: `600 mg` twice weekly.** In combination with others for atypical mycobacterial infection or leprosy: `600 mg` once daily or twice weekly for 6 months.",
      "**Latent tuberculosis**: as a single agent alternative to isoniazid, `600 mg/day` for 4 months.",
      "Meningococcal carriage elimination: `600 mg` orally twice a day for 2 days.",
      "Haemophilus influenzae type B disease prophylaxis: `600 mg`, which is `20 mg/kg`, once daily for 4 days.",
      "**Staphylococcus aureus carriage elimination.**",
      "Rifampin combination therapy for serious staphylococcal infections such as osteomyelitis, prosthetic joint infection and prosthetic valve endocarditis. The keyword here is prosthetic, meaning rifampin has good activity against biofilm."
    ]},
    {t:"key", label:"Adverse reaction, secretions {MK}", items:[
      "Hallmark sign: it imparts a harmless orange colour to urine, sweat and tears.",
      "**Soft contact lenses may be permanently stained.**",
      "Reassure patients that it is a normal side effect of rifampin."
    ]},
    {t:"key", label:"Adverse reaction, liver and systemic {MK}", items:[
      "**Request a baseline AST and ALT.**",
      "**It may cause cholestatic jaundice** and **occasionally causes hepatitis**.",
      "**Rashes, thrombocytopenia and nephritis.**",
      "**It may cause light-chain proteinuria** and may cause an increase in creatinine."
    ]},
    {t:"table", title:"Table 2 Diagnostic synthesis, isoniazid against rifampin {MK}", caption:"The two backbone drugs set side by side.", head:["Feature","Isoniazid","Rifampin"], rows:[
      ["**Target mechanism**","**Cell wall**, through **mycolic acid synthesis**","**RNA synthesis**, at the **beta subunit of RNA polymerase**"],
      ["**Primary resistance gene**","**katG** and **inhA**","**rpoB**, the **GeneXpert target**"],
      ["**Key pharmacokinetic characteristic**","**Genetic acetylation speed variance**","**Broad cytochrome P450 induction**, which **eliminates co-administered drugs**"],
      ["**Hallmark toxicity**","**Hepatitis** and **peripheral neuropathy from vitamin B6 deficiency**","**Orange secretions** and **cholestatic jaundice**"],
      ["**Latent tuberculosis monotherapy dose**","`300 mg/day` for 9 months","`600 mg/day` for 4 months"]
    ]}
  ]},
  { id:"m14-s6", n:"VI", title:"Ethambutol", blocks:[
    {t:"key", label:"What it is {MK}", items:[
      "It is a **synthetic, water-soluble, heat-stable compound**.",
      "It is the dextro-isomer of the structure shown, dispensed as the dihydrochloride salt.",
      "It is part of the first-line drugs but is now omitted in the maintenance phase."
    ]},
    {t:"figure", slot:"m14-f4", caption:"Figure No. 4 Structure of ethambutol, a symmetrical molecule with two ethyl groups and two hydroxymethyl groups on carbons joined through a two-carbon bridge to two nitrogen atoms."},
    {t:"key", label:"Mechanism of action {MK}", items:[
      "It inhibits mycobacterial arabinosyl transferases, which are encoded by the embCAB operon.",
      "Arabinosyl transferases are involved in the polymerization reaction of arabinoglycan, an essential component of the mycobacterial cell wall.",
      "Arabinoglycan polymerization is halted, leading to a defective mycobacterial cell wall."
    ]},
    {t:"figure", slot:"m14-f5", caption:"Figure No. 5 Mechanism of ethambutol drawn as a four-step flow: the embCAB operon, then arabinosyl transferases as the inhibited target, then arabinoglycan polymerization halted, then a defective mycobacterial cell wall."},
    {t:"key", label:"Resistance {MK}", items:[
      "**Overexpression of emb gene products**, or mutation in the embB structural gene."
    ]},
    {t:"key", label:"Pharmacokinetics {MK}", items:[
      "**Absorption: well absorbed from the gut.**",
      "Distribution: it crosses the blood brain barrier only when the meninges are inflamed.",
      "**It accumulates in renal failure**, which is **crucial**. Reduce the dose to three times weekly if creatinine clearance is under `30 mL/min`.",
      "It is the first drug to be adjusted from the regimen if there is renal insufficiency. For isoniazid and rifampin we do not adjust if there will be a renal problem, but ethambutol and pyrazinamide tend to accumulate."
    ]},
    {t:"key", label:"Clinical use {MK}", items:[
      "**Active tuberculosis**, used in combination during the intensive phase. **Resistance emerges rapidly when used alone**, so use it in combination with H, R and Z. Dose: `15 to 25 mg/kg` once daily.",
      "During the maintenance phase this drug is already eliminated.",
      "**Non-tuberculous mycobacterial infections**: some species require treatment combined with ethambutol, namely Mycobacterium avium complex and Mycobacterium kansasii. **Dose: `15 mg/kg` once daily.**"
    ]},
    {t:"key", label:"Adverse reaction {MK}", items:[
      "Retrobulbar neuritis is the hallmark toxicity. The shortcut is **ethambutol equals eye**.",
      "It results in loss of visual acuity and red-green colour blindness.",
      "Protocol: baseline and monthly visual acuity and colour discrimination testing are required, especially for **high doses or renal impairment**. Ask the patient to always monitor their eyesight, and for the elderly do monthly visual acuity and colour discrimination testing.",
      "This dose-related adverse effect is more likely to occur at dosages of `25 mg/kg/day` continued for several months.",
      "At `15 mg/kg/day` or less, visual disturbances occur in approximately `2%` of patients, typically after at least one month of treatment."
    ]}
  ]},
  { id:"m14-s7", n:"VII", title:"Pyrazinamide", blocks:[
    {t:"key", label:"What it is {MK}", items:[
      "It is a **relative of nicotinamide**.",
      "It is **used only for the treatment of tuberculosis**.",
      "It is taken up by macrophages and exerts its activity against mycobacteria residing within the acidic environment of the lysosome."
    ]},
    {t:"key", label:"Mechanism of action {MK}", items:[
      "It is uptaken by the macrophage, creating an acidic lysosomal environment.",
      "The prodrug pyrazinamide is converted by mycobacterial pyrazinamidase, encoded by pncA, turning into active pyrazinoic acid.",
      "Pyrazinoic acid disrupts mycobacterial cell membrane metabolism and transport functions."
    ]},
    {t:"figure", slot:"m14-f6", caption:"Figure No. 6 Mechanism of pyrazinamide drawn as a five-step flow: macrophage uptake, then the acidic lysosome environment, then the prodrug converted by mycobacterial pyrazinamidase encoded by pncA, then active pyrazinoic acid, then disruption of cell membrane metabolism."},
    {t:"key", label:"Resistance {MK}", items:[
      "**Impaired uptake.**",
      "pncA mutations preventing conversion to the active form, that is **pyrazinamide to pyrazinoic acid**."
    ]},
    {t:"key", label:"Pharmacokinetics {MK}", items:[
      "**Absorption: well absorbed from the gastrointestinal tract.**",
      "Distribution: widely distributed, including in inflamed tissues. Renal dose adjustment is required. **Half-life `8 to 11 hours`.**",
      "Metabolism: the parent compound is metabolized by the liver and the metabolites are cleared by the kidneys. **It may cause hepatotoxicity.**"
    ]},
    {t:"key", label:"Clinical use {MK}", items:[
      "**Active tuberculosis**, **used exclusively**; it does not have any role in latent tuberculosis.",
      "Role: it is the essential sterilizing agent in short-course 6 month regimens against residual intracellular organisms that can prevent relapse."
    ]},
    {t:"key", label:"Adverse reaction {MK}", items:[
      "**Hepatotoxicity in `1 to 5%` of patients.** If the patient has transaminitis, this is the one that is usually eliminated.",
      "**Hyperuricemia**: it **may cause increased uric acid**. Management is also reassurance because it is an expected reaction. Do not discontinue the drug if the patient is asymptomatic, as it is part of it. If the patient is experiencing gout, you have to discontinue it.",
      "Secondary effects: nausea, vomiting, drug fever and photosensitivity."
    ]}
  ]},
  { id:"m14-s8", n:"VIII", title:"Second-Line Agents and Streptomycin", blocks:[
    {t:"figure", slot:"m14-f7", caption:"Figure No. 7 List of second-line antimycobacterial drugs with their daily doses: amikacin 15 mg per kg, aminosalicylic acid 8 to 12 g, bedaquiline 400 mg, capreomycin 15 mg per kg, clofazimine 200 mg, cycloserine 500 to 1000 mg divided, ethionamide 500 to 750 mg, levofloxacin 500 to 750 mg, linezolid 600 mg, moxifloxacin 400 mg, rifabutin 300 mg, rifapentine 600 mg once weekly, and streptomycin 15 mg per kg."},
    {t:"key", label:"Indications for pivoting to second-line therapy {MK}", items:[
      "**Documented resistance to first-line agents**, meaning when resistance is observed in cultures or by the **presence of the rpoB gene**. If rpoB is positive the patient is referred to second-line agents. **Resistance to isoniazid or pyrazinamide** counts too.",
      "**Clinical failure**, meaning a **lack of response to conventional therapy**. Given 2HRZE/4HR but lacking response, go to second line.",
      "**Severe toxicity**, meaning **treatment-limiting adverse drug reactions** such as gastrointestinal upset including nausea and vomiting and **rashes**."
    ]},
    {t:"figure", slot:"m14-f8", caption:"Figure No. 8 Gateway to second-line therapy, three boxes feeding into one: documented resistance to first-line agents, clinical failure meaning lack of response to conventional therapy, and severe toxicity meaning treatment-limiting adverse drug reactions, all pointing to pivot to second-line therapy."},
    {t:"key", label:"Clinical practice {MK}", items:[
      "Refer cases to PMDT, the Pragmatic Management of Drug-resistant Tuberculosis, available at JBLMGH, the Lung Center of the Philippines and PGH.",
      "Linezolid, bedaquiline and the quinolones are usually given for free. Patients have to be checked and assessed to determine which second-line drug should be given."
    ]},
    {t:"key", label:"Streptomycin, what it is {MK}", items:[
      "It is primarily antibacterial but is historically included in tuberculosis retreatments, as the **S in HRZES**.",
      "It has recently been seen to lack benefit and has more adverse effects, being ototoxic and nephrotoxic, so it has **now moved to second line**.",
      "Adding streptomycin to HRZE requires intramuscular administration, which is painful."
    ]},
    {t:"key", label:"Mechanism and resistance {MK}", items:[
      "It inhibits translation by binding to the 30S ribosomal subunit.",
      "Resistance is by point mutation in the rpsL gene, encoding the S12 ribosomal protein, or in the rrs gene, encoding 16S ribosomal RNA, altering the ribosomal binding site."
    ]},
    {t:"figure", slot:"m14-f9", caption:"Figure No. 9 Mechanism of streptomycin, messenger RNA threaded through the two ribosomal subunits with a red cross blocking the step and a nascent polypeptide shown leaving, illustrating inhibition of translation."},
    {t:"key", label:"Spectrum of activity {MK}", items:[
      "It **inhibits most tubercle bacilli**.",
      "**Non-tuberculous species are generally resistant.** The crucial exception is that Mycobacterium avium complex and Mycobacterium kansasii are sensitive."
    ]},
    {t:"key", label:"Clinical use of streptomycin sulfate {MK}", items:[
      "Intensive phase, daily for several weeks: adults `15 mg/kg/day` intramuscularly or intravenously for several weeks, and children `20 to 40 mg/kg/day` with a maximum of `1 g`.",
      "Maintenance phase, several months: `15 mg/kg` two to three times weekly.",
      "Aside from the maintenance phase, this dosage is also for patients on hemodialysis and those with creatinine clearance under `30 mL/min`."
    ]},
    {t:"key", label:"Adverse effects of streptomycin {MK}", items:[
      "It is **highly ototoxic** and **nephrotoxic**.",
      "It carries nephrotoxic and ototoxic risks and requires daily intramuscular administration, which is why it fell out of first-line use."
    ]},
    {t:"table", title:"Table No. 3 Master comparison matrix of the key antimycobacterial agents {MK}", caption:"Ethambutol, pyrazinamide and streptomycin set against each other.", head:["Feature","Ethambutol","Pyrazinamide","Streptomycin"], rows:[
      ["**Dosage**","`15 to 25 mg/kg/day`","`25 mg/kg/day`","`15 mg/kg/day`"],
      ["**Clinical role and target**","**First-line**, **inhibits arabinosyl transferases**","**First-line sterilizing agent**, **disrupts the cell membrane**","**Second-line**, **targets ribosomal binding**"],
      ["**Key resistance mutants**","**embB** and **embCAB**","**pncA**, through **impaired conversion**","**rpsL** and **rrs**"],
      ["**Excretion and adjustments**","**Renal**, **adjust if creatinine clearance is under `30`**","**Liver metabolized with renal clearance**, **adjustment needed**","**Administered by the intramuscular or intravenous route**"],
      ["**Hallmark toxicity**","**Retrobulbar neuritis with colour blindness**","**Hepatotoxicity** and **hyperuricemia**","**Ototoxicity** and **nephrotoxicity**"]
    ]}
  ]},
  { id:"m14-s9", n:"IX", title:"Non-Tuberculous Mycobacteria", blocks:[
    {t:"table", title:"Table No. 4 NTM diagnostic matrix {MK}", caption:"Which organism causes which clinical presentation.", head:["Pattern","Organism","Clinical presentation"], rows:[
      ["**Pulmonary infections**","**Mycobacterium kansasii**","**Resembles tuberculosis**"],
      ["**Pulmonary infections**","**Mycobacterium avium complex**, or **MAC**","Pulmonary disease in children with chronic lung disease, and **disseminated infection in acquired immunodeficiency syndrome**"],
      ["**Cutaneous and wound infections**","**Mycobacterium marinum**","**Granulomatous cutaneous disease**"],
      ["**Cutaneous and wound infections**","**Mycobacterium ulcerans**","**Skin ulcers**"],
      ["**Cutaneous and wound infections**","**Mycobacterium chelonae** and **Mycobacterium fortuitum**","**Abscess, sinus tract and ulcer**, plus **bone, joint and tendon infection**"],
      ["**Lymphatic infections**","**Mycobacterium scrofulaceum**","**Cervical adenitis in children**"]
    ]},
    {t:"note", label:"Why combination therapy", text:"Treatment requires combination therapy, for example macrolides, rifamycins and aminoglycosides, because of natural resistance to the standard antituberculous drugs."},
    {t:"key", label:"The MAC clinical pathway in AIDS {MK}", items:[
      "Mycobacterium avium complex infection is usually manifested by patients having a CD4 count of less than `50` per microlitre.",
      "Treatment is a macrolide, either azithromycin or clarithromycin, plus ethambutol.",
      "Aside from anti-tuberculosis use, ethambutol can be given here."
    ]},
    {t:"figure", slot:"m14-f10", caption:"Figure No. 10 MAC clinical pathway in acquired immunodeficiency syndrome, a CD4 count scale with the clinical threshold marked at under 50 per microlitre for the late stages of disease and high risk of disseminated Mycobacterium avium complex, beneath a clinical equation of azithromycin 500 to 600 mg once daily or clarithromycin 500 mg twice daily, plus ethambutol 15 mg per kg per day."},
    {t:"figure", slot:"m14-f11", caption:"Figure No. 11 Clinical features and treatment options for infections with atypical mycobacteria, a table listing Mycobacterium kansasii, marinum, scrofulaceum, avium complex, chelonae, fortuitum and ulcerans with their clinical features and their treatment options, which include amikacin, clarithromycin, ethambutol, isoniazid, moxifloxacin, rifampin, streptomycin, doxycycline, minocycline and trimethoprim-sulfamethoxazole."}
  ]},
  { id:"m14-s10", n:"X", title:"Leprosy: the Clinical Spectrum and the Pharmacological Triad", blocks:[
    {t:"key", label:"The leprosy clinical spectrum {MK}", items:[
      "**Paucibacillary, also called tuberculoid leprosy**, has **fewer lesions** and **negative smears**.",
      "**Multibacillary, also called lepromatous leprosy**, is defined as having a positive smear from any site of infection.",
      "If the patient is paucibacillary a different regimen is given; if multibacillary a different regimen is also given.",
      "Multibacillary initial treatment: dapsone plus rifampin plus clofazimine."
    ]},
    {t:"figure", slot:"m14-f12", caption:"Figure No. 12 as the trans labels it, actually the leprosy clinical spectrum: paucibacillary or tuberculoid with fewer lesions and negative smears at one end, multibacillary or lepromatous defined as having a positive smear from any site of infection at the other, with the initial therapy requirement of dapsone plus rifampin plus clofazimine."},
    {t:"key", label:"The pharmacological triad {OT}", items:[
      "The combination of dapsone, rifampin and clofazimine is recommended for the initial therapy of lepromatous leprosy.",
      "Mycobacterium leprae has never been grown in vitro, but it can be studied using animal models such as mouse footpads, which are injected to allow growth and permit laboratory evaluation of drugs.",
      "Because of increasing reports of dapsone resistance, treatment of leprosy with combinations of drugs is recommended."
    ]},
    {t:"table", title:"Table No. 5 Leprosy pharmacological triad summary {MK}", caption:"Class, mechanism, dose and adverse effects of the three agents.", head:["Feature","Dapsone","Rifampin","Clofazimine"], rows:[
      ["**Definition and class**","A **sulfone**, **closely related to the sulfonamides**; **diaminodiphenylsulfone**","**Semisynthetic derivative of rifamycin**","**Phenazine dye used for multibacillary leprosy**"],
      ["**Mechanism**","**Inhibits folate synthesis**","Binds to the beta subunit of bacterial DNA-dependent RNA polymerase","**Not clearly established**"],
      ["**Dosage**","**Adult dosage `100 mg` daily**","`600 mg` **daily**","`100 to 200 mg/day` **orally**"],
      ["**Adverse effects**","Hemolysis, particularly with glucose-6-phosphate dehydrogenase deficiency; **methemoglobinemia, common but rarely significant**; erythema nodosum leprosum, which often develops and is suppressible by thalidomide","Refer to the **rifampin adverse reactions**","**Discoloration of the skin and conjunctiva**"],
      ["**Notes**","Alternative indication: it prevents and treats Pneumocystis jirovecii pneumonia in acquired immunodeficiency syndrome. The drug of choice for that pneumonia is co-trimoxazole, that is trimethoprim-sulfamethoxazole","**Highly effective.** Rule: always given with at least one other drug to prevent the emergence of resistance","Used for **multibacillary disease**"]
    ]},
    {t:"key", label:"Dapsone, the detail {BK}", items:[
      "Resistance can emerge in large populations of Mycobacterium leprae, for example in lepromatous leprosy, particularly if low doses are given. Therefore the combination of dapsone, rifampin and clofazimine is recommended for initial therapy of lepromatous leprosy.",
      "A combination of dapsone plus rifampin is commonly used for leprosy with a lower organism burden.",
      "**Absorption: well absorbed from the gut.** Distribution: widely distributed throughout body fluids and tissues.",
      "Metabolism and excretion: it is excreted into the bile and reabsorbed in the intestine. Excretion into urine is variable, and most of the excreted drug is acetylated.",
      "The dose may have to be adjusted in renal failure. Adult dose `100 mg` daily; children proportionately less, depending on weight.",
      "Other adverse effects: gastrointestinal intolerance, fever, pruritus and rash."
    ]},
    {t:"key", label:"Rifampin and clofazimine in leprosy {MK}", items:[
      "Rifampin in a dosage of `600 mg` daily is highly effective in leprosy and is given with at least one other drug to prevent the emergence of resistance.",
      "Clofazimine is a phenazine dye used in the treatment of multibacillary leprosy, which is defined as having a positive smear from any site of infection.",
      "The mechanism of action of clofazimine has not been clearly established.",
      "Clofazimine is given `100 to 200 mg/day` orally.",
      "Discoloration of the skin and conjunctivae is the most prominent adverse effect of clofazimine."
    ]},
    {t:"table", title:"Table No. 6 WHO antimicrobial regimens for leprosy, 1982 baseline {MK}", caption:"Tuberculoid against lepromatous disease.", head:["Field","Tuberculoid, paucibacillary","Lepromatous, multibacillary"], rows:[
      ["**Duration**","**6 months**","**1 to 2 years**"],
      ["**If daily, unsupervised**","**Dapsone `100 mg/day`**","**Dapsone `100 mg/day` plus clofazimine `50 mg/day`**"],
      ["**If monthly, supervised**","**Rifampin `600 mg` per month**","Rifampin `600 mg` per month plus clofazimine `300 mg` per month"]
    ]},
    {t:"note", label:"What supervised and unsupervised mean", text:"Supervised means taken under direct medical oversight or physical administration by a healthcare professional. Unsupervised means dispensed to patients for independent self-administration at home without real-time monitoring. More intensive regimens exist for both forms, for example dapsone for 5 years in tuberculoid disease, or indefinite dapsone with 3 years of rifampin for lepromatous disease, but the World Health Organization regimens represent standard baseline multidrug therapy."},
    {t:"figure", slot:"m14-f13", caption:"Figure No. 13 Recommended treatment for adult leprosy, a table contrasting the more intensive regimen with the World Health Organization recommended regimen of 1982 for tuberculoid or paucibacillary disease, dapsone 100 mg per day for 5 years against dapsone 100 mg per day unsupervised plus rifampin 600 mg per month supervised for 6 months, and for lepromatous or multibacillary disease rifampin 600 mg per day for 3 years plus dapsone indefinitely against dapsone 100 mg per day plus clofazimine 50 mg per day unsupervised and rifampin 600 mg plus clofazimine 300 mg monthly supervised for 1 to 2 years."},
    {t:"key", label:"Batch 2028 note on choosing the regimen {OT}", items:[
      "First it is necessary to classify whether it is a case of tuberculoid or lepromatous leprosy.",
      "One may use either the more intensive regimen or the World Health Organization recommended regimen, and the **latter is more commonly utilized for treatment**."
    ]}
  ]},
  { id:"m14-s11", n:"XI", title:"Summary of the Antituberculous Drugs", blocks:[
    {t:"figure", slot:"m14-f14", caption:"Figure No. 14 Summary of the traditional first-line antituberculous drugs, a four-row table for isoniazid, the rifamycins, pyrazinamide and ethambutol giving each one's mechanism of action, effects, clinical applications, and pharmacokinetics, toxicities and interactions."},
    {t:"key", label:"Genes involved in resistance to the four first-line drugs {MK}", items:[
      "Isoniazid: katG, the catalase-peroxidase activator, and inhA, the target enoyl-ACP reductase.",
      "**Rifampicin: rpoB, the RNA polymerase beta subunit.**",
      "**Pyrazinamide: pncA, the nicotinamidase or pyrazinamidase.**",
      "**Ethambutol: embB.**"
    ]},
    {t:"key", label:"Three loose ends the trans ties off {OT}", items:[
      "For latent tuberculosis treatment, the duration commonly cited in current national guidelines is 6 months.",
      "The traditional standard answer in many references remains 9 months, from Katzung, if no specific guideline is indicated.",
      "Ethambutol and pyrazinamide require renal dose adjustment, particularly in patients with chronic kidney disease or renal insufficiency."
    ]},
    {t:"table", title:"Table No. 7 The HRZE array {MK}", caption:"A comprehensive array of the four core agents.", head:["Drug","Target and mechanism","Resistance gene","Key toxicity","Standard adult dose"], rows:[
      ["**Isoniazid**, H","**Mycolic acid synthesis**","**katG** and **inhA**","**Hepatitis** and **neuropathy from vitamin B6 deficiency**","`300 mg/day`"],
      ["**Rifampin**, R","**RNA polymerase**","**rpoB**","**Orange fluids** and **cytochrome P450 induction**","`600 mg/day`"],
      ["**Pyrazinamide**, Z","**Acidic disruption**","**pncA**","**Hyperuricemia** and **hepatotoxicity**","`25 mg/kg/day`"],
      ["**Ethambutol**, E","**Arabinosyl transferase**","**embCAB**","**Retrobulbar neuritis affecting vision**","`15 mg/kg/day`"]
    ]}
  ]},
  { id:"m14-s12", n:"XII", title:"Post-Lecture Questions", blocks:[
    {t:"figure", slot:"m14-q1", caption:"Post-lecture questions, Case 1 Decode the standard formula, showing the formula 2HRZE / 4HR."},
    {t:"case", label:"Case 1, decode the standard formula", prompt:"A patient is diagnosed with active, susceptible pulmonary tuberculosis. The standard primary treatment blueprint prescribed by infectious disease specialists worldwide is cryptically written as 2HRZE / 4HR. What do the letters represent, what do the numbers dictate about the timeline, why are multiple agents needed, and what changes if the patient has osteomyelitis?", answer:"H is isoniazid, R is rifampin, Z is pyrazinamide and E is ethambutol. **The numbers are the number of months**, so 2HRZE means isoniazid, rifampin, pyrazinamide and ethambutol are taken for 2 months and 4HR means isoniazid and rifampin are taken for 4 months. Treatment for susceptible Mycobacterium tuberculosis requires multiple active agents to prevent resistance and cure `95 to 98%` of cases. If the patient has osteomyelitis, 4HR becomes 10HR, meaning isoniazid and rifampin for 10 months."},
    {t:"figure", slot:"m14-q2", caption:"A timeline graphic across six months, the intensive phase of 2HRZE in months 1 to 2 with isoniazid, rifampin, pyrazinamide and ethambutol deployed simultaneously to rapidly reduce the bacterial burden, then the continuation phase of 4HR in months 3 to 6, dropping pyrazinamide and ethambutol and maintaining only two agents to eliminate lingering persister bacilli."},
    {t:"case", label:"Case 2, the orange fluid culture", prompt:"A patient on the standard tuberculosis regimen reports that their sweat and tears have turned a startling shade of orange, permanently staining their soft contact lenses. The pharmacist notes this drug acts as a massive engine inducer for the liver, drastically accelerating the elimination of methadone, contraceptives and protease inhibitors. Which core drug is responsible, what do you do about the orange urine, and how do you manage a protease inhibitor such as dolutegravir given with it?", answer:"**The drug is rifampin.** For orange-coloured urine, simply reassure the patient; it is harmless. If a protease inhibitor such as dolutegravir is combined with rifampin, increase the dose."},
    {t:"figure", slot:"m14-q3", caption:"Two icons side by side for Case 2, an eye shedding an orange drop and an engine block labelled CYP450."},
    {t:"case", label:"Case 3, the neuropathy clue", prompt:"A malnourished patient on tuberculosis therapy begins experiencing painful tingling in their hands and feet. The physician immediately prescribes a vitamin B6, pyridoxine, supplement to reverse the effect. Additionally, this drug's half-life in the bloodstream swings wildly from less than 1 hour to over 3 hours depending entirely on the patient's genetics. Which drug is this, and what are its other effects?", answer:"**The drug is isoniazid.** Its other effects are isoniazid-induced hepatitis and peripheral neuropathy."},
    {t:"figure", slot:"m14-q4", caption:"A nerve fibre drawn glowing beside a panel labelling rapid acetylator and slow acetylator, the two icons for Case 3."},
    {t:"case", label:"Case 4, the vision clue", prompt:"Before starting this specific medication, experts strictly recommend a baseline visual acuity test and monthly colour discrimination screening. Furthermore, unlike most of its peers in the primary regimen, this drug will rapidly accumulate in the body if the patient is suffering from renal failure. Which drug requires these precautions?", answer:"**Ethambutol.**"},
    {t:"figure", slot:"m14-q5", caption:"Two icons for Case 4, a red and green dot colour vision test plate and a kidney marked with a warning triangle."},
    {t:"case", label:"Case 5, the acidic clue", prompt:"This specific agent is a prodrug considered vital for short-course 6-month therapy because it acts as a sterilizing agent against residual intracellular organisms. Its defining feature is that it only exerts its activity when engulfed by a macrophage, specifically activating within the acidic environment of the lysosomes. What is this sterilizing agent, and what are its other effects?", answer:"**Pyrazinamide.** Its **other effects are hepatotoxicity and hyperuricemia.**"},
    {t:"figure", slot:"m14-q6", caption:"A macrophage drawn in outline for Case 5, with a glowing compartment labelled lysosome at low pH."},
    {t:"case", label:"Case 6, the leprosy clue", prompt:"A patient is diagnosed with lepromatous, multibacillary leprosy, caused by Mycobacterium leprae. The World Health Organization recommends an intensive three-drug regimen. Rifampin is one of the drugs. The second drug inhibits folate synthesis but causes severe hemolysis in patients with glucose-6-phosphate dehydrogenase deficiency. The third is a phenazine dye that notoriously discolors the skin and conjunctivae. Can you name the two other drugs, and at what stage of leprosy are these three given?", answer:"The second drug is dapsone and the third is clofazimine. They are given at the **lepromatous** stage."},
    {t:"figure", slot:"m14-q7", caption:"Two icons for Case 6, a red blood cell breaking apart and an artist's palette, standing for hemolysis and for the discolouring dye."},
    {t:"note", label:"Source note", text:"Case 5 prints the answer as PYRZINAMIDE, a typing slip for pyrazinamide. The trans labels both the Mycobacterium avium complex pathway slide and the leprosy clinical spectrum slide MAC Clinical Pathway in AIDS, as Figure No. 10 and Figure No. 12. The reference list reads: notes from the discussion by Dr. Armin Masbang, and Katzung, B. G. (2017), Basic and Clinical Pharmacology 14th edition, McGraw Hill Professional."}
  ]}
  ],
  summary: [
    "The three mycobacterial targets are Mycobacterium tuberculosis, Mycobacterium leprae, and the non-tuberculous mycobacteria such as Mycobacterium avium and intracellulare.",
    "At least two active agents must always be used to treat active tuberculosis, to prevent the emergence of resistance.",
    "The initial intensive phase runs the first 2 months, then treatment extends to 6 months.",
    "Nine months of therapy in the United States regimen cures 95 to 98 percent of cases caused by susceptible strains. The Philippine course is 6 months.",
    "H is isoniazid at 5 mg per kg per day with a 300 mg ceiling. R is rifampin at 10 mg per kg per day with a 600 mg ceiling.",
    "Z is pyrazinamide at 25 mg per kg per day. E is ethambutol at 15 mg per kg per day.",
    "Isoniazid and rifampin are the primary backbone and the most active drugs.",
    "Regimen 1 is 2HRZE/4HR, for pulmonary or extrapulmonary tuberculosis except the central nervous system, bones and joints.",
    "Regimen 2 is 2HRZE/10HR, for tuberculous meningitis, osteomyelitis and arthritis, extending maintenance to 12 months.",
    "Category I is 2HRZE/4HR. Category IA is 2HRZE/10HR and extends treatment to one year.",
    "Category II is 2HRZES/1HRZE/5HRE for retreatment of rifampicin-sensitive disease outside meninges, bones and joints.",
    "Category IIA is 2HRZES/1HRZE/9HRE for retreatment of rifampicin-sensitive disease of meninges, bones or joints.",
    "Xpert MTB/RIF is done for rifampicin susceptibility before initiating any tuberculosis treatment.",
    "Gene Xpert identifies whether the mycobacterium is rifampicin-sensitive or rifampicin-intermediate.",
    "HRZE is available as a four-in-one tablet and HR as a two-in-one tablet, free through TB-DOTS.",
    "Isoniazid is a small highly water-soluble molecule of molecular weight 137, structurally similar to pyridoxine.",
    "Isoniazid inhibits synthesis of mycolic acids, essential components of mycobacterial cell walls.",
    "Isoniazid inhibits most tubercle bacilli at a concentration of 0.2 micrograms per mL.",
    "Isoniazid resistance comes from overexpression of inhA, mutation or deletion of katG, overexpression of ahpC, or mutations in kasA.",
    "KatG is the mycobacterial catalase-peroxidase that activates isoniazid, which is itself a prodrug.",
    "Isoniazid is absorbed optimally on an empty stomach, and a fatty meal cuts peak concentrations by up to 50 percent.",
    "Acetylation of isoniazid by liver N-acetyltransferase is genetically determined.",
    "Rapid acetylators have a half-life under 1 hour, slow acetylators around 3 hours.",
    "Isoniazid inhibits cytochrome P450 enzymes and raises phenytoin, carbamazepine and benzodiazepine levels, but rifampin given with it usually lowers them.",
    "Latent tuberculosis on isoniazid is 300 mg per day or 900 mg twice weekly for 9 months in the United States, 6 months in the Philippines.",
    "Isoniazid-induced hepatitis is the most common major toxic effect, so request a baseline AST and ALT.",
    "Hepatitis risk rises with increased age, alcohol dependency, and possibly pregnancy and the post-partum period.",
    "Isoniazid peripheral neuropathy affects 10 to 20 percent of patients on over 5 mg per kg per day, and is infrequent at 300 mg.",
    "The neuropathy comes from relative pyridoxine deficiency, because isoniazid promotes excretion of vitamin B6.",
    "Pyridoxine as low as 10 mg per day reverses it, with usual dosing of 25 to 50 mg per day.",
    "Give vitamin B6 to patients with malnutrition, alcoholism, diabetes, acquired immunodeficiency syndrome or uremia.",
    "Isoniazid also causes fever, skin rashes and drug-induced systemic lupus erythematosus.",
    "Rifampin is a semisynthetic derivative of rifamycin, produced by Amycolatopsis rifamycinica.",
    "Rifampin binds the beta subunit of bacterial DNA-dependent RNA polymerase and directly inhibits RNA synthesis.",
    "Human RNA polymerase does not bind rifampin, which is the basis of its selectivity.",
    "Rifampin resistance comes from point mutations in rpoB, the GeneXpert target. A positive rpoB means referral for multidrug-resistant care.",
    "Rifampin reaches adequate cerebrospinal fluid concentrations only when the meninges are inflamed.",
    "Rifampin strongly induces CYP1A2, 2C9, 2C19, 2D6 and 3A4, so co-administered drug doses must be increased.",
    "Drugs cleared faster on rifampin include methadone, anticoagulants, cyclosporine, anticonvulsants, protease inhibitors and contraceptives.",
    "Rifampin for latent tuberculosis as a single agent is 600 mg per day for 4 months.",
    "Rifampin eliminates meningococcal carriage at 600 mg orally twice a day for 2 days.",
    "Rifampin for Haemophilus influenzae type B prophylaxis is 600 mg, or 20 mg per kg, once daily for 4 days.",
    "Rifampin is added for prosthetic joint infection, prosthetic valve endocarditis and osteomyelitis, because it works against biofilm.",
    "Rifampin imparts a harmless orange colour to urine, sweat and tears, and can permanently stain soft contact lenses.",
    "Rifampin may cause cholestatic jaundice, occasional hepatitis, rashes, thrombocytopenia, nephritis, light-chain proteinuria and a rising creatinine.",
    "Ethambutol inhibits mycobacterial arabinosyl transferases encoded by the embCAB operon.",
    "Halting arabinoglycan polymerization leaves a defective mycobacterial cell wall.",
    "Ethambutol resistance is overexpression of emb gene products or mutation in the embB structural gene.",
    "Ethambutol crosses the blood brain barrier only when the meninges are inflamed.",
    "Ethambutol accumulates in renal failure. Reduce to three times weekly if creatinine clearance is under 30 mL per minute.",
    "Ethambutol is the first drug to be adjusted from the regimen in renal insufficiency, since isoniazid and rifampin need no adjustment.",
    "Ethambutol is used in the intensive phase at 15 to 25 mg per kg once daily and is eliminated during maintenance.",
    "Ethambutol at 15 mg per kg once daily is combined for Mycobacterium avium complex and Mycobacterium kansasii.",
    "Retrobulbar neuritis is the hallmark toxicity of ethambutol. Ethambutol equals eye.",
    "Ethambutol causes loss of visual acuity and red-green colour blindness, so baseline and monthly testing are required.",
    "Visual toxicity is more likely at 25 mg per kg per day for several months, and affects about 2 percent at 15 mg per kg per day.",
    "Pyrazinamide is a relative of nicotinamide used only for tuberculosis.",
    "Pyrazinamide is taken up by macrophages and works in the acidic environment of the lysosome.",
    "Mycobacterial pyrazinamidase, encoded by pncA, converts the prodrug into active pyrazinoic acid.",
    "Pyrazinoic acid disrupts mycobacterial cell membrane metabolism and transport functions.",
    "Pyrazinamide resistance is impaired uptake or pncA mutations preventing conversion to the active form.",
    "Pyrazinamide has a half-life of 8 to 11 hours and needs renal dose adjustment.",
    "Pyrazinamide is the essential sterilizing agent in short-course 6 month regimens, with no role in latent tuberculosis.",
    "Pyrazinamide causes hepatotoxicity in 1 to 5 percent, and is the drug usually eliminated if the patient has transaminitis.",
    "Pyrazinamide hyperuricemia is expected and managed by reassurance, but discontinue the drug if the patient develops gout.",
    "Streptomycin inhibits translation by binding the 30S ribosomal subunit.",
    "Streptomycin resistance is a point mutation in rpsL, encoding the S12 ribosomal protein, or rrs, encoding 16S ribosomal RNA.",
    "Non-tuberculous species are generally resistant to streptomycin, except Mycobacterium avium complex and Mycobacterium kansasii.",
    "Streptomycin in the intensive phase is 15 mg per kg per day for adults and 20 to 40 mg per kg per day for children, maximum 1 gram.",
    "Streptomycin maintenance is 15 mg per kg two to three times weekly, the same dose used on hemodialysis or with creatinine clearance under 30.",
    "Streptomycin is highly ototoxic and nephrotoxic and needs painful daily intramuscular administration, which moved it to second line.",
    "Pivot to second line for documented resistance, clinical failure, or severe treatment-limiting toxicity.",
    "Refer drug-resistant cases to PMDT, available at JBLMGH, the Lung Center of the Philippines and PGH.",
    "Mycobacterium kansasii causes pulmonary disease resembling tuberculosis. Mycobacterium scrofulaceum causes cervical adenitis in children.",
    "Mycobacterium marinum causes granulomatous cutaneous disease and Mycobacterium ulcerans causes skin ulcers.",
    "Mycobacterium chelonae and fortuitum cause abscess, sinus tract and ulcer, plus bone, joint and tendon infection.",
    "Mycobacterium avium complex in acquired immunodeficiency syndrome appears at a CD4 count below 50 per microlitre.",
    "Treat Mycobacterium avium complex with azithromycin or clarithromycin plus ethambutol.",
    "Paucibacillary tuberculoid leprosy has fewer lesions and negative smears. Multibacillary lepromatous leprosy has a positive smear from any site.",
    "Lepromatous leprosy is treated with dapsone plus rifampin plus clofazimine.",
    "Mycobacterium leprae has never been grown in vitro but can be studied in mouse footpads.",
    "Dapsone is a sulfone closely related to the sulfonamides, chemically diaminodiphenylsulfone, and inhibits folate synthesis.",
    "Dapsone causes hemolysis, especially in glucose-6-phosphate dehydrogenase deficiency, and methemoglobinemia that is common but rarely significant.",
    "Erythema nodosum leprosum often develops on dapsone and is suppressed by thalidomide.",
    "Dapsone is excreted into bile and reabsorbed in the intestine, and most of the excreted drug is acetylated.",
    "Dapsone also prevents and treats Pneumocystis jirovecii pneumonia, for which the drug of choice is co-trimoxazole.",
    "Clofazimine is a phenazine dye for multibacillary leprosy, given 100 to 200 mg per day orally, with an unestablished mechanism.",
    "Discoloration of the skin and conjunctivae is the most prominent adverse effect of clofazimine.",
    "The WHO 1982 baseline treats tuberculoid leprosy for 6 months and lepromatous leprosy for 1 to 2 years.",
    "Resistance genes: katG and inhA for isoniazid, rpoB for rifampicin, pncA for pyrazinamide, embB for ethambutol."
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
  {q:"Which organism causes leprosy?", lvl:1, opts:["Mycobacterium leprae", "Mycobacterium tuberculosis in its disseminated form", "Mycobacterium avium complex in an immunocompromised host", "Mycobacterium kansasii causing a tuberculosis-like picture"], a:0, r:"**Mycobacterium leprae** causes **leprosy** (Sec. I)."},
  {q:"Which non-tuberculous mycobacterium is clinically significant in human immunodeficiency virus infection?", lvl:1, opts:["Mycobacterium avium", "Mycobacterium leprae in its multibacillary form", "Mycobacterium tuberculosis with rifampicin resistance", "Mycobacterium marinum causing cutaneous disease"], a:0, r:"**Mycobacterium avium** is clinically significant for human immunodeficiency virus infection (Sec. I)."},
  {q:"How many active agents must always be used to treat active tuberculosis?", lvl:1, opts:["Exactly one, to limit toxicity to the patient", "At least five from the very first day of therapy", "None at first; wait for culture results before starting", "At least two"], a:3, r:"At least two active agents must always be used to treat active tuberculosis to prevent the emergence of resistance (Sec. I)."},
  {q:"How long is the initial intensive phase of tuberculosis treatment?", lvl:1, opts:["The first 6 weeks only", "The first 6 months of the whole course", "The first 2 months", "The first 2 weeks of inpatient therapy"], a:2, r:"The initial intensive phase of treatment is strictly recommended for the first 2 months, then **extended to 6 months** (Sec. I)."},
  {q:"What cure rate does 9 months of therapy achieve in susceptible disease?", lvl:1, opts:["95 to 98 percent", "About 70 percent of all treated cases", "Just over half of the cases treated", "Close to 100 percent in every reported series"], a:0, r:"Administration for 9 months, in the United States based regimen, will cure `95 to 98%` of cases caused by susceptible strains (Sec. I)."},
  {q:"What is the maximum daily oral dose of isoniazid?", lvl:1, opts:["600 mg per day as a single dose", "900 mg per day divided into three", "300 mg per day", "150 mg per day in adults of average weight"], a:2, r:"Isoniazid `5 mg/kg/day`, maximum `300 mg/day` orally (Sec. II)."},
  {q:"What is the maximum daily oral dose of rifampin?", lvl:1, opts:["300 mg per day as a single dose", "1200 mg per day in divided doses", "600 mg per day", "450 mg per day in adults of average weight"], a:2, r:"Rifampin `10 mg/kg/day`, maximum `600 mg/day` orally (Sec. II)."},
  {q:"What is the daily dose of pyrazinamide?", lvl:1, opts:["25 mg per kg per day", "5 mg per kg per day as in isoniazid", "10 mg per kg per day as in rifampin", "50 mg per kg per day in all adults"], a:0, r:"Pyrazinamide `25 mg/kg/day` (Sec. II)."},
  {q:"What is the daily dose of ethambutol in Table 1?", lvl:1, opts:["25 mg per kg per day in every patient", "5 mg per kg per day as a fixed amount", "15 mg per kg per day", "40 mg per kg per day in adults"], a:2, r:"Ethambutol `15 mg/kg/day` (Sec. II)."},
  {q:"Which two drugs form the primary backbone of anti-tuberculosis therapy?", lvl:1, opts:["Isoniazid and rifampin", "Pyrazinamide and ethambutol together", "Streptomycin and ethambutol as a pair", "Rifampin and streptomycin in combination"], a:0, r:"Isoniazid and rifampin are the primary backbone and the most active drugs (Sec. II)."},
  {q:"What is the Philippine duration of standard treatment for drug-susceptible tuberculosis?", lvl:1, opts:["9 months as in the United States regimen", "12 months for every form of disease", "6 months", "4 months of the continuation phase alone"], a:2, r:"**In the Philippines it is 6 months** (Sec. II)."},
  {q:"Which regimen is given for pulmonary tuberculosis without central nervous system, bone or joint involvement?", lvl:1, opts:["2HRZE/10HR for a full year of therapy", "2HRZE/4HR", "2HRZES/1HRZE/5HRE as retreatment", "2HRZES/1HRZE/9HRE for a longer retreatment"], a:1, r:"**Regimen 1, 2HRZE/4HR**, is for pulmonary or extrapulmonary tuberculosis except with central nervous system, bones and joints involvement (Sec. III)."},
  {q:"Which regimen is given for tuberculous meningitis?", lvl:1, opts:["2HRZE/4HR as for ordinary pulmonary disease", "2HRZES/1HRZE/5HRE for the retreatment case", "4HR alone with no intensive phase at all", "2HRZE/10HR"], a:3, r:"**Regimen 2, 2HRZE/10HR**, is for tuberculous meningitis, osteomyelitis and arthritis (Sec. III)."},
  {q:"Which conditions does Regimen 1 include besides pulmonary disease?", lvl:1, opts:["Tuberculous meningitis and tuberculous osteomyelitis together", "Lymph node involvement, adenitis, gastrointestinal and genitourinary tuberculosis", "Only disease confirmed by positive sputum culture on two occasions", "Only retreatment cases with documented rifampicin sensitivity"], a:1, r:"Regimen 1 includes cases of lymph node involvement, tuberculous adenitis, gastrointestinal tuberculosis and genitourinary tuberculosis (Sec. III)."},
  {q:"How long is the maintenance phase in Regimen 2?", lvl:1, opts:["4 months as in Regimen 1", "12 months", "2 months, matching the intensive phase", "18 weeks as the minimum continuation"], a:1, r:"Regimen 2 has a longer maintenance phase of 12 months, with HR extended to 10 months instead of 4 (Sec. III)."},
  {q:"What is the intensive phase of the United States preferred regimen?", lvl:1, opts:["8 weeks of HRZE", "18 weeks of HRZE given daily", "4 weeks of HR before adding the rest", "2 weeks of streptomycin by intramuscular injection"], a:0, r:"**Intensive phase: 8 weeks of HRZE** (Sec. III)."},
  {q:"What is the minimum continuation phase in that regimen?", lvl:1, opts:["8 weeks matching the intensive phase", "18 weeks", "52 weeks in every patient treated", "6 weeks of twice-weekly dosing"], a:1, r:"Maintenance or continuation phase: a minimum of 18 weeks, and in the Philippine setting the minimum is 4 months (Sec. III)."},
  {q:"Which category covers extrapulmonary tuberculosis of the meninges, bones or joints?", lvl:1, opts:["Category I, with 2HRZE/4HR", "Category II, with 2HRZES/1HRZE/5HRE", "Category IIA, with 2HRZES/1HRZE/9HRE", "Category IA, with 2HRZE/10HR"], a:3, r:"**Category IA, 2HRZE/10HR**, is for extrapulmonary tuberculosis of the meninges, bones or joints, with treatment extended for one year (Sec. III)."},
  {q:"Which test is done for rifampicin susceptibility before initiating any tuberculosis treatment?", lvl:1, opts:["Tuberculin skin testing with purified protein derivative", "Acid-fast bacilli smear microscopy alone", "Serum interferon gamma release assay", "Xpert MTB/RIF"], a:3, r:"Immediate referral for Xpert MTB/RIF for rifampicin susceptibility before initiating any tuberculosis treatment (Sec. III)."},
  {q:"What does Gene Xpert MTB/RIF identify?", lvl:1, opts:["The patient's acetylator status before starting isoniazid", "The minimum inhibitory concentration of every first-line drug", "The presence of non-tuberculous mycobacteria in sputum", "Whether the mycobacterium is rifampicin-sensitive or rifampicin-intermediate"], a:3, r:"Gene Xpert MTB/RIF identifies whether the mycobacterium is rifampicin-sensitive or rifampicin-intermediate (Sec. III)."},
  {q:"Which combination tablet preparations are available to improve adherence?", lvl:1, opts:["HRZE as a four-in-one and HR as a two-in-one tablet", "HR as a four-in-one and HRZE as a two-in-one tablet", "HRZES as a five-in-one tablet for all retreatment cases", "None; every drug must be dispensed separately"], a:0, r:"HRZE is available as a four-in-one tablet preparation and HR as a two-in-one tablet preparation (Sec. III)."},
  {q:"What is the molecular weight of isoniazid?", lvl:1, opts:["437 as a large lipophilic molecule", "89 as the smallest antimycobacterial", "750 as a semisynthetic derivative", "137"], a:3, r:"It is a small molecule of molecular weight `137` and is **highly water-soluble** (Sec. IV)."},
  {q:"Isoniazid is structurally similar to which vitamin?", lvl:1, opts:["Thiamine, vitamin B1", "Cobalamin, vitamin B12", "Folate, vitamin B9", "Pyridoxine, vitamin B6"], a:3, r:"It has a structure similar to pyridoxine, which is vitamin B6 (Sec. IV)."},
  {q:"What does isoniazid inhibit?", lvl:1, opts:["The beta subunit of bacterial RNA polymerase", "Synthesis of mycolic acids", "Mycobacterial arabinosyl transferases", "Translation at the 30S ribosomal subunit"], a:1, r:"It inhibits synthesis of mycolic acids, which are essential components of mycobacterial cell walls (Sec. IV)."},
  {q:"At what concentration does isoniazid inhibit most tubercle bacilli?", lvl:1, opts:["0.2 micrograms per mL", "2 micrograms per mL in standard conditions", "20 micrograms per mL in all isolates", "Only at concentrations that cannot be reached safely"], a:0, r:"It inhibits most tubercle bacilli at a concentration of `0.2 mcg/mL` (Sec. IV)."},
  {q:"What does the katG gene encode?", lvl:1, opts:["The mycobacterial catalase-peroxidase that activates isoniazid", "An NADH-dependent acyl carrier protein reductase", "The beta subunit of RNA polymerase", "A protein protecting the cell from oxidative stress"], a:0, r:"KatG is the mycobacterial catalase-peroxidase that activates isoniazid, which is a prodrug (Sec. IV)."},
  {q:"What does inhA encode?", lvl:1, opts:["The mycobacterial catalase-peroxidase enzyme", "An NADH-dependent acyl carrier protein reductase", "The pyrazinamidase that activates pyrazinamide", "An arabinosyl transferase of the cell wall"], a:1, r:"**Overexpression of inhA**, which encodes an NADH-dependent acyl carrier protein reductase, causes resistance (Sec. IV)."},
  {q:"What does ahpC do?", lvl:1, opts:["It polymerizes arabinoglycan in the cell wall", "It protects the cell from oxidative stress", "It binds rifampin at the RNA polymerase", "It transports pyrazinoic acid out of the cell"], a:1, r:"ahpC is a gene involved in protection of the cell from oxidative stress, and promoter mutations causing its overexpression give resistance (Sec. IV)."},
  {q:"How should isoniazid be taken with respect to food?", lvl:1, opts:["With a high-fat meal to improve its absorption", "On an empty stomach, before breakfast or 3 to 4 hours after meals", "Always with an antacid to protect the stomach lining", "With food of any kind, since absorption is unaffected"], a:1, r:"It is readily absorbed from the gastrointestinal tract, optimally on an empty stomach, meaning before breakfast or `3 to 4 hours` after meals (Sec. IV)."},
  {q:"By how much may a fatty meal reduce peak isoniazid concentrations?", lvl:1, opts:["By around 5 percent, which is clinically trivial", "By 90 percent, abolishing all activity", "Up to 50 percent", "It increases them by half instead"], a:2, r:"Peak concentrations may be decreased up to `50%` when taken with a fatty meal (Sec. IV)."},
  {q:"What is the half-life of isoniazid in a rapid acetylator?", lvl:1, opts:["Around 3 hours as in slow acetylators", "8 to 11 hours as with pyrazinamide", "Under 1 hour", "24 hours regardless of genotype"], a:2, r:"Rapid acetylators have a half-life under 1 hour (Sec. IV)."},
  {q:"What is the half-life of isoniazid in a slow acetylator?", lvl:1, opts:["Under 1 hour as in rapid acetylators", "8 to 11 hours as with pyrazinamide", "Around 3 hours", "Over 24 hours in most patients"], a:2, r:"Slow acetylators have a half-life of around 3 hours (Sec. IV)."},
  {q:"In which situation may rapid acetylation produce subtherapeutic isoniazid levels?", lvl:1, opts:["Daily dosing at the appropriate dose", "Co-administration with rifampin", "Treatment of latent rather than active disease", "Once-weekly dosing or malabsorption"], a:3, r:"Subtherapeutic concentrations may occur if the drug is administered as a once-weekly dose or if there is malabsorption (Sec. IV)."},
  {q:"Which drug levels are raised by isoniazid's cytochrome P450 inhibition?", lvl:1, opts:["Methadone, contraceptives and the protease inhibitors", "Cyclosporine, nifedipine and sirolimus", "Warfarin alone among all co-administered drugs", "Phenytoin, carbamazepine and the benzodiazepines"], a:3, r:"It inhibits several cytochrome P450 enzymes, increasing phenytoin, carbamazepine and benzodiazepine concentrations (Sec. IV)."},
  {q:"What is the latent tuberculosis isoniazid dose in the United States?", lvl:1, opts:["600 mg per day for 4 months as a single agent", "25 mg per kg per day for 6 months in all adults", "300 mg per day, or 900 mg twice weekly, for 9 months", "Two drugs together for a minimum of 2 months"], a:2, r:"`300 mg/day`, which is `5 mg/kg`, or `900 mg` twice weekly, for 9 months in the United States (Sec. IV)."},
  {q:"What is the most common major toxic effect of isoniazid?", lvl:1, opts:["Isoniazid-induced hepatitis", "Retrobulbar neuritis with colour blindness", "Ototoxicity with high-frequency hearing loss", "Hyperuricemia precipitating acute gout"], a:0, r:"Isoniazid-induced hepatitis is the most common major toxic effect (Sec. IV)."},
  {q:"Which risk factors raise the chance of isoniazid hepatitis?", lvl:1, opts:["Increased age, alcohol dependency, and possibly pregnancy and post-partum", "Renal impairment together with a persistently low body mass index", "Rapid acetylator status together with concurrent rifampin use in the regimen", "Male sex together with a documented history of previous tuberculosis"], a:0, r:"Risk factors: increased age, alcohol dependency, and possibly during pregnancy and the post-partum period (Sec. IV)."},
  {q:"What proportion of patients on over 5 mg per kg per day of isoniazid develop peripheral neuropathy?", lvl:1, opts:["1 to 5 percent as with pyrazinamide hepatotoxicity", "About 2 percent as with ethambutol visual loss", "10 to 20 percent", "Over half of all treated patients"], a:2, r:"Incidence `10 to 20%` of patients on more than `5 mg/kg/day`, **infrequent at the standard `300 mg` dose** (Sec. IV)."},
  {q:"What is the mechanism of isoniazid peripheral neuropathy?", lvl:1, opts:["Relative pyridoxine deficiency, since isoniazid promotes B6 excretion", "Direct toxicity of the metabolite acetylhydrazine to the peripheral axon membrane", "Vitamin B12 malabsorption caused directly by the drug in the terminal ileum", "Immune-mediated demyelination of the peripheral nerves over several weeks"], a:0, r:"Mechanism: relative pyridoxine deficiency, because isoniazid promotes excretion of vitamin B6 (Sec. IV)."},
  {q:"What dose of pyridoxine reverses isoniazid neuropathy?", lvl:1, opts:["As low as 10 mg per day, usually 25 to 50 mg per day", "At least 500 mg per day in every patient", "100 mg given once at the start of treatment", "Pyridoxine does not reverse it at any dose"], a:0, r:"Administration of pyridoxine in a dosage as low as `10 mg/day`, **usual dosing `25 to 50 mg/day`** (Sec. IV)."},
  {q:"To which patients should vitamin B6 be prescribed prophylactically?", lvl:1, opts:["Only to those patients who have already developed tingling in the hands and feet", "Only to rapid acetylators who have been identified through formal genetic testing", "All patients receiving rifampin rather than isoniazid in their regimen", "Malnutrition, alcoholism, diabetes, acquired immunodeficiency syndrome and uremia"], a:3, r:"Prescribe vitamin B6 to patients with malnutrition, alcoholism, diabetes, acquired immunodeficiency syndrome or uremia (Sec. IV)."},
  {q:"Which immunologic adverse effect of isoniazid is specifically named?", lvl:1, opts:["Erythema nodosum leprosum", "Drug-induced systemic lupus erythematosus", "Anaphylaxis to the pyridine ring", "Serum sickness with arthralgia and proteinuria"], a:1, r:"**Drug-induced systemic lupus erythematosus has been reported** (Sec. IV)."},
  {q:"From which organism is rifamycin produced?", lvl:1, opts:["Streptomyces griseus, which also yields streptomycin", "Penicillium chrysogenum in submerged culture", "Amycolatopsis rifamycinica, formerly Streptomyces mediterranei", "Mycobacterium smegmatis as a saprophyte"], a:2, r:"Rifampin is a semisynthetic derivative of rifamycin, an antibiotic produced by Amycolatopsis rifamycinica, formerly **Streptomyces mediterranei** (Sec. V)."},
  {q:"What is the core action of rifampin?", lvl:1, opts:["It blocks synthesis of mycolic acids in the cell wall", "It binds the beta subunit of bacterial DNA-dependent RNA polymerase", "It inhibits mycobacterial arabinosyl transferases", "It binds the 30S ribosomal subunit and halts translation"], a:1, r:"Core action: it binds to the beta subunit of bacterial DNA-dependent RNA polymerase, directly inhibiting RNA synthesis (Sec. V)."},
  {q:"Which gene mediates rifampin resistance?", lvl:1, opts:["katG together with inhA", "pncA encoding pyrazinamidase", "embB in the embCAB operon", "rpoB"], a:3, r:"Resistance results from point mutations in rpoB, the gene for the beta subunit of RNA polymerase (Sec. V)."},
  {q:"Why is rifampin selective for the bacterium?", lvl:1, opts:["Human cells cannot take up the drug across their membranes", "The drug is only activated by mycobacterial enzymes", "Human RNA polymerase does not bind rifampin", "Human RNA polymerase lacks any beta subunit at all"], a:2, r:"Human RNA polymerase does not bind rifampin and is not inhibited; only mycobacterial RNA polymerase is inhibited (Sec. V)."},
  {q:"When does rifampin reach adequate cerebrospinal fluid concentrations?", lvl:1, opts:["At all times, since the drug crosses the blood brain barrier freely", "Never at all, which is why the drug is useless in meningitis", "Only in the presence of meningeal inflammation", "Only when the drug is given directly by the intrathecal route"], a:2, r:"Adequate cerebrospinal fluid concentrations are achieved only in the presence of meningeal inflammation (Sec. V)."},
  {q:"Which cytochrome P450 isoforms does rifampin strongly induce?", lvl:1, opts:["Only CYP3A4 and no other isoform of the enzyme family", "Only the CYP2 family of isoforms, entirely sparing CYP3A4", "CYP1A2, 2C9, 2C19, 2D6 and 3A4", "None at all; rifampin inhibits these enzymes rather than inducing them"], a:2, r:"It strongly induces most cytochrome P450 isoforms, namely CYP1A2, 2C9, 2C19, 2D6 and 3A4 (Sec. V)."},
  {q:"What must be done to the doses of drugs eliminated faster on rifampin?", lvl:1, opts:["They should be halved to avoid accumulation", "They should be stopped for the whole rifampin course", "They should be increased, or somehow doubled", "Nothing, since rifampin does not change their clearance"], a:2, r:"Since the elimination of these drugs is increased, their doses should be increased, or somehow doubled (Sec. V)."},
  {q:"What is the rifampin dose for latent tuberculosis as a single agent?", lvl:1, opts:["300 mg per day for 9 months", "600 mg twice weekly for 6 months", "900 mg once weekly for 12 weeks", "600 mg per day for 4 months"], a:3, r:"Single agent alternative to isoniazid: `600 mg/day` for 4 months (Sec. V)."},
  {q:"What is the rifampin regimen for meningococcal carriage elimination?", lvl:1, opts:["600 mg once daily for 4 days", "600 mg once weekly for 12 weeks", "600 mg orally twice a day for 2 days", "A single 1200 mg dose given once"], a:2, r:"Meningococcal carriage elimination: `600 mg` orally twice a day for 2 days (Sec. V)."},
  {q:"What is the rifampin regimen for Haemophilus influenzae type B prophylaxis?", lvl:1, opts:["600 mg twice a day for 2 days as in meningococcus", "600 mg, or 20 mg per kg, once daily for 4 days", "600 mg per day for 4 months as in latent disease", "A single dose repeated after one week"], a:1, r:"Haemophilus influenzae type B disease prophylaxis: `600 mg`, which is `20 mg/kg`, once daily for 4 days (Sec. V)."},
  {q:"Why is rifampin added for prosthetic joint and valve infections?", lvl:1, opts:["It is the only agent that penetrates bone at all", "It prevents the staphylococcus from acquiring resistance genes", "It has good activity against biofilm", "It dissolves the prosthetic material's surface coating"], a:2, r:"The keyword here is prosthetic, meaning rifampin has good activity against biofilm (Sec. V)."},
  {q:"What is the hallmark sign of rifampin therapy?", lvl:1, opts:["A harmless orange colour to urine, sweat and tears", "Red-green colour blindness developing over weeks", "A rising serum uric acid with joint pain", "High-frequency hearing loss that is irreversible"], a:0, r:"Hallmark sign: it imparts a harmless orange colour to urine, sweat and tears (Sec. V)."},
  {q:"What happens to soft contact lenses in a patient on rifampin?", lvl:1, opts:["They may be permanently stained", "They become brittle and crack within days", "They turn cloudy only while the drug is being infused", "Nothing; the staining affects only clothing"], a:0, r:"**Soft contact lenses may be permanently stained** (Sec. V)."},
  {q:"Which liver reaction is specifically attributed to rifampin?", lvl:1, opts:["Fulminant hepatic necrosis in most patients", "Cholestatic jaundice", "Fatty infiltration of the liver without jaundice", "Hepatic vein thrombosis from a procoagulant effect"], a:1, r:"**It may cause cholestatic jaundice** and **occasionally causes hepatitis** (Sec. V)."},
  {q:"Which renal findings are attributed to rifampin?", lvl:1, opts:["Renal tubular acidosis with potassium and magnesium wasting", "Papillary necrosis of the renal medulla", "Nephrogenic diabetes insipidus with polyuria", "Nephritis, light-chain proteinuria and a rising creatinine"], a:3, r:"**Rashes, thrombocytopenia and nephritis**; it **may cause light-chain proteinuria** and may cause an increase in creatinine (Sec. V)."}
  ]},
  { key:"exam2", label:"Application and Analysis", items:[
  {q:"What kind of compound is ethambutol?", lvl:3, opts:["A semisynthetic derivative of a natural rifamycin", "An aminoglycoside produced by a soil actinomycete", "A sulfone closely related to the sulfonamides", "Synthetic, water-soluble and heat-stable"], a:3, r:"It is a **synthetic, water-soluble, heat-stable compound** (Sec. VI)."},
  {q:"Which isomer of ethambutol is dispensed, and as what salt?", lvl:3, opts:["The levo-isomer, as the sulfate salt", "A racemic mixture, as the free base", "The dextro-isomer, as the sodium salt", "The dextro-isomer, as the dihydrochloride salt"], a:3, r:"It is the dextro-isomer of the structure shown, dispensed as the dihydrochloride salt (Sec. VI)."},
  {q:"Which operon encodes the target of ethambutol?", lvl:3, opts:["rpoB in the RNA polymerase gene cluster", "embCAB", "pncA encoding pyrazinamidase", "katG together with inhA"], a:1, r:"It inhibits mycobacterial arabinosyl transferases, which are encoded by the embCAB operon (Sec. VI)."},
  {q:"What do arabinosyl transferases do?", lvl:3, opts:["They polymerize arabinoglycan, an essential cell wall component", "They build mycolic acids for the outer envelope", "They transcribe messenger RNA from the bacterial genome", "They activate pyrazinamide inside the lysosome"], a:0, r:"Arabinosyl transferases are involved in the polymerization reaction of arabinoglycan, an essential component of the mycobacterial cell wall (Sec. VI)."},
  {q:"Which structural gene mutation gives ethambutol resistance?", lvl:3, opts:["rpsL encoding the S12 ribosomal protein", "rrs encoding 16S ribosomal RNA", "embB", "ahpC in the oxidative stress pathway"], a:2, r:"Overexpression of emb gene products, or mutation in the embB structural gene (Sec. VI)."},
  {q:"When does ethambutol cross the blood brain barrier?", lvl:3, opts:["Freely at all times, like isoniazid", "Only when the meninges are inflamed", "Never, under any circumstances", "Only when given with rifampin"], a:1, r:"It crosses the blood brain barrier only when the meninges are inflamed (Sec. VI)."},
  {q:"How is ethambutol adjusted when creatinine clearance is under 30 mL per minute?", lvl:3, opts:["Halve the daily dose but keep it daily", "Double the dose to overcome renal loss", "No adjustment is needed at any clearance", "Reduce the dose to three times weekly"], a:3, r:"Reduce the dose to three times weekly if creatinine clearance is under `30 mL/min` (Sec. VI)."},
  {q:"Which drug is the first to be adjusted from the regimen in renal insufficiency?", lvl:3, opts:["Isoniazid, which is renally cleared", "Rifampin, which accumulates in renal failure", "Streptomycin, which is given intramuscularly", "Ethambutol"], a:3, r:"It is the first drug to be adjusted from the regimen if there is renal insufficiency (Sec. VI)."},
  {q:"Which two first-line drugs tend to accumulate in renal problems?", lvl:3, opts:["Ethambutol and pyrazinamide", "Isoniazid and rifampin together", "Rifampin and streptomycin as a pair", "None of the first-line drugs accumulates"], a:0, r:"For isoniazid and rifampin we do not adjust if there will be a renal problem, but ethambutol and pyrazinamide tend to accumulate (Sec. VI)."},
  {q:"What is the hallmark toxicity of ethambutol?", lvl:3, opts:["Retrobulbar neuritis", "Hepatitis with a cholestatic picture", "Ototoxicity with vestibular upset", "Hemolysis in glucose-6-phosphate dehydrogenase deficiency"], a:0, r:"Retrobulbar neuritis is the hallmark toxicity. The shortcut is **ethambutol equals eye** (Sec. VI)."},
  {q:"What visual defects does ethambutol produce?", lvl:3, opts:["Loss of visual acuity and red-green colour blindness", "Blue-yellow colour blindness with preserved acuity", "Tunnel vision from peripheral field loss", "Sudden painless monocular blindness"], a:0, r:"It results in loss of visual acuity and red-green colour blindness (Sec. VI)."},
  {q:"What monitoring protocol does ethambutol require?", lvl:3, opts:["Baseline audiometry formally repeated once every three months of therapy", "Weekly serum creatinine and serum uric acid levels through the course", "Baseline and monthly visual acuity and colour discrimination testing", "Baseline AST and ALT measured again once every two weeks of treatment"], a:2, r:"Baseline and monthly visual acuity and colour discrimination testing are required (Sec. VI)."},
  {q:"At which dose is ethambutol visual toxicity most likely?", lvl:3, opts:["25 mg per kg per day continued for several months", "15 mg per kg per day in a short course", "5 mg per kg per day given once weekly", "Any dose, since the toxicity is not dose-related"], a:0, r:"This dose-related adverse effect is more likely to occur at dosages of `25 mg/kg/day` continued for several months (Sec. VI)."},
  {q:"At 15 mg per kg per day or less, in what proportion do visual disturbances occur?", lvl:3, opts:["About 2 percent, typically after at least one month", "About 20 percent within the first week", "Over half the patients treated for a month", "None, since the dose is entirely safe"], a:0, r:"At `15 mg/kg/day` or less, visual disturbances occur in approximately `2%` of patients, typically after at least one month of treatment (Sec. VI)."},
  {q:"Pyrazinamide is a relative of which compound?", lvl:3, opts:["Pyridoxine, which is vitamin B6", "Nicotinamide", "Para-aminobenzoic acid", "Arabinoglycan of the cell wall"], a:1, r:"It is a **relative of nicotinamide** (Sec. VII)."},
  {q:"Where does pyrazinamide exert its activity?", lvl:3, opts:["In the extracellular caseous centre of the granuloma", "On the outer surface of the mycobacterial cell wall", "Within the acidic environment of the macrophage lysosome", "In the bloodstream, before cells take the organism up"], a:2, r:"It is taken up by macrophages and exerts its activity against mycobacteria residing within the acidic environment of the lysosome (Sec. VII)."},
  {q:"Which enzyme converts pyrazinamide to its active form?", lvl:3, opts:["Mycobacterial pyrazinamidase, encoded by pncA", "Mycobacterial catalase-peroxidase, encoded by katG", "Arabinosyl transferase, encoded by embCAB", "Liver N-acetyltransferase in the human host"], a:0, r:"The prodrug pyrazinamide is converted by mycobacterial pyrazinamidase, encoded by pncA, turning into active pyrazinoic acid (Sec. VII)."},
  {q:"What does pyrazinoic acid do?", lvl:3, opts:["Disrupts mycobacterial cell membrane metabolism and transport", "Blocks RNA synthesis at the polymerase beta subunit", "Halts arabinoglycan polymerization in the cell wall", "Binds the 30S ribosomal subunit and stops translation"], a:0, r:"Pyrazinoic acid disrupts mycobacterial cell membrane metabolism and transport functions (Sec. VII)."},
  {q:"What is the half-life of pyrazinamide?", lvl:3, opts:["Under 1 hour in rapid acetylators", "8 to 11 hours", "Around 3 hours in slow acetylators", "24 to 42 hours in all patients"], a:1, r:"**Half-life `8 to 11 hours`** (Sec. VII)."},
  {q:"What is the role of pyrazinamide in the regimen?", lvl:3, opts:["The essential sterilizing agent in short-course 6 month regimens", "The most active agent against actively dividing extracellular bacilli", "The agent that prevents resistance to isoniazid specifically", "The drug used alone for latent tuberculosis"], a:0, r:"It is the essential sterilizing agent in short-course 6 month regimens against residual intracellular organisms that can prevent relapse (Sec. VII)."},
  {q:"What role does pyrazinamide have in latent tuberculosis?", lvl:3, opts:["It is the single agent of choice for 9 months", "None at all", "It is given with ethambutol for 6 months", "It replaces isoniazid in rapid acetylators"], a:1, r:"It does not have any role in latent tuberculosis (Sec. VII)."},
  {q:"In what proportion of patients does pyrazinamide cause hepatotoxicity?", lvl:3, opts:["1 to 5 percent", "10 to 20 percent of all treated patients", "About 2 percent after at least one month", "Over half of patients on the standard dose"], a:0, r:"**Hepatotoxicity in `1 to 5%` of patients** (Sec. VII)."},
  {q:"Which drug is usually eliminated first if the patient develops transaminitis?", lvl:3, opts:["Pyrazinamide", "Ethambutol, because of its ocular toxicity", "Streptomycin, because it is nephrotoxic", "Rifampin, because it induces liver enzymes"], a:0, r:"If the patient has transaminitis, this is the one that is usually eliminated (Sec. VII)."},
  {q:"How is asymptomatic hyperuricemia on pyrazinamide managed?", lvl:3, opts:["Immediate discontinuation of the pyrazinamide in every single case detected", "Allopurinol started prophylactically for every patient on the regimen", "Reassurance, since it is an expected reaction, without stopping the drug", "Substitution of ethambutol in place of pyrazinamide at once, before harm"], a:2, r:"Management is also reassurance because it is an expected reaction. Do not discontinue the drug if the patient is asymptomatic (Sec. VII)."},
  {q:"When must pyrazinamide be discontinued for hyperuricemia?", lvl:3, opts:["As soon as the uric acid rises above the reference range", "Only if the uric acid doubles from baseline", "If the patient is experiencing gout", "Never; it is always continued to the end of therapy"], a:2, r:"If the patient is experiencing gout, you have to discontinue it (Sec. VII)."},
  {q:"Which secondary effects does pyrazinamide carry?", lvl:3, opts:["Orange discoloration of urine, sweat and tears", "Red-green colour blindness and loss of acuity", "Nausea, vomiting, drug fever and photosensitivity", "Hemolysis and methemoglobinemia"], a:2, r:"Secondary effects: nausea, vomiting, drug fever and photosensitivity (Sec. VII)."},
  {q:"What does streptomycin bind?", lvl:3, opts:["The beta subunit of RNA polymerase", "The 30S ribosomal subunit", "Mycobacterial arabinosyl transferases", "The 50S ribosomal subunit"], a:1, r:"It inhibits translation by binding to the 30S ribosomal subunit (Sec. VIII)."},
  {q:"Which genes carry streptomycin resistance mutations?", lvl:3, opts:["rpsL and rrs", "katG and inhA together", "embB in the embCAB operon", "pncA encoding pyrazinamidase"], a:0, r:"Point mutation in the rpsL gene, encoding the S12 ribosomal protein, or in the rrs gene, encoding 16S ribosomal RNA (Sec. VIII)."},
  {q:"Which non-tuberculous species are the crucial exceptions to streptomycin resistance?", lvl:3, opts:["Mycobacterium marinum and Mycobacterium ulcerans", "Mycobacterium chelonae and Mycobacterium fortuitum", "Mycobacterium avium complex and Mycobacterium kansasii", "Mycobacterium leprae in multibacillary disease"], a:2, r:"The crucial exception is that Mycobacterium avium complex and Mycobacterium kansasii are sensitive (Sec. VIII)."},
  {q:"What is the adult intensive-phase dose of streptomycin?", lvl:3, opts:["20 to 40 mg per kg per day as in children", "15 mg per kg two to three times weekly", "15 mg per kg per day intramuscularly or intravenously", "1 gram as a single daily dose for all adults"], a:2, r:"Adults `15 mg/kg/day` intramuscularly or intravenously for several weeks (Sec. VIII)."},
  {q:"What is the paediatric intensive-phase dose of streptomycin?", lvl:3, opts:["15 mg per kg per day, maximum 500 mg", "20 to 40 mg per kg per day, maximum 1 gram", "5 mg per kg per day, maximum 300 mg", "The same as adults with no maximum"], a:1, r:"Children `20 to 40 mg/kg/day` with a maximum of `1 g` (Sec. VIII)."},
  {q:"Besides the maintenance phase, for whom is the 15 mg per kg two to three times weekly dose used?", lvl:3, opts:["Patients on hemodialysis and those with creatinine clearance under 30", "Only for children who are under five years of age", "Only for patients with documented rifampicin resistance on Xpert", "Only for patients with hepatic rather than renal impairment"], a:0, r:"Aside from the maintenance phase, this dosage is also for patients on hemodialysis and those with creatinine clearance under `30 mL/min` (Sec. VIII)."},
  {q:"Why did streptomycin move from first line to second line?", lvl:3, opts:["It lacks benefit, is ototoxic and nephrotoxic, and needs painful intramuscular dosing", "It is simply no longer manufactured anywhere in the world at all", "Resistance to it is now effectively universal among all tubercle bacilli", "It interacts dangerously with every other first-line drug in the regimen"], a:0, r:"It recently was seen to lack benefit and has more adverse effects, being ototoxic and nephrotoxic, and **requires intramuscular administration, which is painful** (Sec. VIII)."},
  {q:"Which three indications trigger a pivot to second-line therapy?", lvl:3, opts:["Positive sputum smear, fever and weight loss", "Pregnancy, childhood and advanced age", "A CD4 count under 50 and a positive Xpert result", "Documented resistance, clinical failure and severe toxicity"], a:3, r:"Documented resistance to first-line agents, clinical failure, and severe toxicity (Sec. VIII)."},
  {q:"Where are drug-resistant cases referred in the Philippines?", lvl:3, opts:["Any private clinic with a GeneXpert machine", "PMDT, at JBLMGH, the Lung Center of the Philippines and PGH", "The nearest rural health unit for directly observed therapy", "The national reference laboratory only, by post"], a:1, r:"Refer cases to PMDT, available at JBLMGH, the Lung Center of the Philippines and PGH (Sec. VIII)."},
  {q:"Which second-line drugs are usually given free?", lvl:3, opts:["Amikacin, capreomycin and cycloserine", "Rifabutin and rifapentine only", "None; all second-line agents are paid for privately", "Linezolid, bedaquiline and the quinolones"], a:3, r:"Linezolid, bedaquiline and the quinolones are usually given for free (Sec. VIII)."},
  {q:"Which organism causes pulmonary disease that resembles tuberculosis?", lvl:3, opts:["Mycobacterium scrofulaceum in the neck nodes", "Mycobacterium kansasii", "Mycobacterium marinum in the skin", "Mycobacterium ulcerans causing ulcers"], a:1, r:"**Mycobacterium kansasii resembles tuberculosis** (Sec. IX)."},
  {q:"Which organism causes cervical adenitis in children?", lvl:3, opts:["Mycobacterium avium complex", "Mycobacterium chelonae", "Mycobacterium scrofulaceum", "Mycobacterium marinum"], a:2, r:"**Mycobacterium scrofulaceum causes cervical adenitis in children** (Sec. IX)."},
  {q:"Which organism causes granulomatous cutaneous disease?", lvl:3, opts:["Mycobacterium ulcerans", "Mycobacterium kansasii", "Mycobacterium fortuitum", "Mycobacterium marinum"], a:3, r:"Mycobacterium marinum causes granulomatous cutaneous disease (Sec. IX)."},
  {q:"Which organisms cause abscess, sinus tract and ulcer plus bone, joint and tendon infection?", lvl:3, opts:["Mycobacterium kansasii and Mycobacterium avium complex", "Mycobacterium marinum and Mycobacterium ulcerans", "Mycobacterium leprae and Mycobacterium scrofulaceum", "Mycobacterium chelonae and Mycobacterium fortuitum"], a:3, r:"Mycobacterium chelonae and Mycobacterium fortuitum: abscess, sinus tract, ulcer; bone, joint, tendon infection (Sec. IX)."},
  {q:"At what CD4 count does Mycobacterium avium complex infection usually manifest?", lvl:3, opts:["Below 200 per microlitre", "Below 500 per microlitre", "Below 50 per microlitre", "At any count, independent of immune status"], a:2, r:"Mycobacterium avium complex infection is usually manifested by patients having a CD4 count of less than `50` per microlitre (Sec. IX)."},
  {q:"What is the treatment for Mycobacterium avium complex infection?", lvl:3, opts:["A macrolide, azithromycin or clarithromycin, plus ethambutol", "Isoniazid, rifampin, pyrazinamide and ethambutol given together for a full 6 months", "Dapsone, rifampin and clofazimine given together in triple combination", "Streptomycin given alone by painful daily intramuscular injection"], a:0, r:"Macrolide, azithromycin or clarithromycin, plus ethambutol (Sec. IX)."},
  {q:"Why does non-tuberculous mycobacterial disease need combination therapy?", lvl:3, opts:["Because the organisms divide too rapidly for one drug", "Because every agent is bacteriostatic rather than bactericidal", "Because of natural resistance to standard antituberculous drugs", "Because the drugs are all cleared too fast to work alone"], a:2, r:"Treatment requires combination therapy because of natural resistance to the standard antituberculous drugs (Sec. IX)."},
  {q:"How is paucibacillary leprosy defined?", lvl:3, opts:["A positive smear from any site of infection", "Involvement of the peripheral nerves alone", "Fewer lesions and negative smears", "Disease lasting less than six months"], a:2, r:"Paucibacillary, also called tuberculoid leprosy, has fewer lesions and negative smears (Sec. X)."},
  {q:"How is multibacillary leprosy defined?", lvl:3, opts:["Fewer than five skin lesions on examination", "Negative smears with positive nerve biopsy", "Any case requiring more than one drug", "A positive smear from any site of infection"], a:3, r:"Multibacillary, also called lepromatous leprosy, is defined as having a positive smear from any site of infection (Sec. X)."},
  {q:"What is the initial treatment of multibacillary leprosy?", lvl:3, opts:["Dapsone alone for six months", "Rifampin plus isoniazid for one year", "Clofazimine alone until the smear turns negative", "Dapsone plus rifampin plus clofazimine"], a:3, r:"Multibacillary initial treatment: dapsone plus rifampin plus clofazimine (Sec. X)."},
  {q:"How is Mycobacterium leprae studied in the laboratory?", lvl:3, opts:["In the standard Lowenstein-Jensen solid culture medium used for tuberculosis", "By polymerase chain reaction alone, since no usable animal model exists at all", "In carefully controlled human volunteer inoculation studies only", "In animal models such as mouse footpads, since it has never been grown in vitro"], a:3, r:"Mycobacterium leprae has never been grown in vitro, but it can be studied using animal models such as mouse footpads (Sec. X)."},
  {q:"What class of drug is dapsone?", lvl:3, opts:["A phenazine dye used for multibacillary disease", "A semisynthetic derivative of rifamycin", "An aminoglycoside binding the 30S subunit", "A sulfone, closely related to the sulfonamides"], a:3, r:"Dapsone is a sulfone, closely related to the sulfonamides; diaminodiphenylsulfone (Sec. X)."},
  {q:"What is the mechanism of dapsone?", lvl:3, opts:["It binds the beta subunit of RNA polymerase", "It inhibits folate synthesis", "It disrupts mycolic acid synthesis in the cell wall", "Its mechanism has not been clearly established"], a:1, r:"Dapsone **inhibits folate synthesis** (Sec. X)."},
  {q:"Which dapsone adverse effect is specific to glucose-6-phosphate dehydrogenase deficiency?", lvl:3, opts:["Methemoglobinemia, which is common but rarely significant", "Erythema nodosum leprosum", "Discoloration of the skin and conjunctiva", "Hemolysis"], a:3, r:"**Hemolysis, particularly with glucose-6-phosphate dehydrogenase deficiency** (Sec. X)."},
  {q:"Which dapsone reaction is suppressed by thalidomide?", lvl:3, opts:["Hemolysis in glucose-6-phosphate dehydrogenase deficiency", "Erythema nodosum leprosum", "Methemoglobinemia from drug metabolites", "Gastrointestinal intolerance with fever"], a:1, r:"Erythema nodosum leprosum, which often develops and is suppressible by thalidomide (Sec. X)."},
  {q:"What alternative indication does dapsone carry?", lvl:3, opts:["Prophylaxis against Mycobacterium avium complex", "Prevention and treatment of Pneumocystis jirovecii pneumonia", "Treatment of multidrug-resistant tuberculosis", "Elimination of meningococcal carriage"], a:1, r:"Alternative indication: it prevents and treats Pneumocystis jirovecii pneumonia in acquired immunodeficiency syndrome (Sec. X)."},
  {q:"What is the drug of choice for Pneumocystis jirovecii pneumonia?", lvl:3, opts:["Dapsone given on its own at a dose of 100 mg daily", "Clofazimine given at a dose of 100 to 200 mg per day", "Co-trimoxazole, that is trimethoprim-sulfamethoxazole", "Rifampin given at a dose of 600 mg daily by mouth"], a:2, r:"The drug of choice for that pneumonia is co-trimoxazole, that is trimethoprim-sulfamethoxazole (Sec. X)."},
  {q:"How is dapsone excreted?", lvl:3, opts:["Entirely unchanged by glomerular filtration at the renal glomerulus", "Into the bile and reabsorbed in the intestine, with variable urinary excretion", "Only through the lungs after volatilization in the alveoli", "Exclusively in sweat and in the other dermal secretions"], a:1, r:"It is excreted into the bile and reabsorbed in the intestine. Excretion into urine is variable, and most of the excreted drug is acetylated (Sec. X)."},
  {q:"What class of compound is clofazimine?", lvl:3, opts:["A phenazine dye", "A sulfone related to the sulfonamides", "A semisynthetic rifamycin derivative", "A synthetic water-soluble ethylenediamine"], a:0, r:"Clofazimine is a phenazine dye used in the treatment of multibacillary leprosy (Sec. X)."},
  {q:"What is the mechanism of clofazimine?", lvl:3, opts:["It inhibits folate synthesis as dapsone does", "It binds the beta subunit of RNA polymerase", "It halts arabinoglycan polymerization", "It has not been clearly established"], a:3, r:"The mechanism of action of clofazimine has not been clearly established (Sec. X)."},
  {q:"What is the most prominent adverse effect of clofazimine?", lvl:3, opts:["Hemolysis in those with enzyme deficiency", "Retrobulbar neuritis with colour blindness", "Cholestatic jaundice with pruritus", "Discoloration of the skin and conjunctivae"], a:3, r:"Discoloration of the skin and conjunctivae is the most prominent adverse effect of clofazimine (Sec. X)."},
  {q:"How long is the WHO 1982 baseline regimen for tuberculoid leprosy?", lvl:3, opts:["6 months", "1 to 2 years as in lepromatous disease", "5 years of dapsone monotherapy", "Indefinitely, with no fixed end point"], a:0, r:"Duration: tuberculoid paucibacillary 6 months; lepromatous multibacillary 1 to 2 years (Sec. X)."},
  {q:"What does the WHO 1982 baseline give monthly supervised for multibacillary leprosy?", lvl:3, opts:["Rifampin 600 mg alone", "Rifampin 600 mg plus clofazimine 300 mg", "Dapsone 100 mg plus clofazimine 50 mg", "Clofazimine 300 mg alone"], a:1, r:"If monthly, supervised: rifampin `600 mg` per month plus clofazimine `300 mg` per month (Sec. X)."},
  {q:"What does supervised mean in the leprosy regimens?", lvl:3, opts:["Taken under direct medical oversight or administered by a health professional", "Dispensed for the patient to self-administer independently at home", "Given only within a hospital inpatient setting under nursing care", "Recorded in a patient diary and checked over at the next clinic visit"], a:0, r:"Supervised means taken under direct medical oversight or physical administration by a healthcare professional (Sec. X)."},
  {q:"Which resistance gene belongs to pyrazinamide?", lvl:3, opts:["embB in the arabinosyl transferase operon", "rpoB in the RNA polymerase gene", "pncA, the nicotinamidase or pyrazinamidase", "katG, the catalase-peroxidase activator"], a:2, r:"**Pyrazinamide: pncA, the nicotinamidase or pyrazinamidase** (Sec. XI)."},
  {q:"What duration for latent tuberculosis is commonly cited in current national guidelines?", lvl:3, opts:["9 months as the traditional textbook answer", "4 months of rifampin monotherapy", "12 months in every patient treated", "6 months"], a:3, r:"For latent tuberculosis treatment, the duration commonly cited in current national guidelines is 6 months (Sec. XI)."},
  {q:"What is the traditional standard answer in many references for latent tuberculosis duration?", lvl:3, opts:["6 months, as given in the current Philippine national guideline", "4 months, matching the single-agent rifampin alternative regimen", "3 months of once-weekly isoniazid combined with rifapentine", "9 months, from Katzung, if no specific guideline is indicated"], a:3, r:"The traditional standard answer in many references remains 9 months, from Katzung, if no specific guideline is indicated (Sec. XI)."}
  ]},
  { key:"cases", label:"Clinical Integration", items:[
  {q:"A patient with active susceptible pulmonary tuberculosis is prescribed 2HRZE/4HR. What do the four letters stand for?", lvl:4, opts:["Isoniazid, rifampin, pyrazinamide and ethambutol", "Isoniazid, rifabutin, pyrazinamide and ethionamide", "Isoniazid, rifampin, pyrazinamide and streptomycin", "Isoniazid, rifampin, prothionamide and ethambutol"], a:0, r:"H is isoniazid, R is rifampin, Z is pyrazinamide and E is ethambutol (Sec. XII)."},
  {q:"In 2HRZE/4HR, what do the numbers dictate?", lvl:4, opts:["The number of tablets of each drug per dose", "The number of months each set of drugs is taken", "The number of weeks between supervised visits", "The number of drugs active against the organism"], a:1, r:"**The numbers are the number of months**: 2HRZE for 2 months, 4HR for 4 months (Sec. XII)."},
  {q:"That same patient turns out to have tuberculous osteomyelitis. How does the regimen change?", lvl:4, opts:["2HRZE becomes 4HRZE, extending the intensive phase", "Streptomycin is added to make the regimen HRZES", "Pyrazinamide is continued through the whole 6 months", "4HR becomes 10HR, so isoniazid and rifampin run for 10 months"], a:3, r:"If the patient has osteomyelitis, 4HR becomes 10HR, meaning isoniazid and rifampin for 10 months (Sec. XII)."},
  {q:"A patient on standard tuberculosis therapy reports orange sweat and tears and permanently stained contact lenses. Which drug is responsible?", lvl:4, opts:["Isoniazid, through its pyridine ring", "Pyrazinamide, through pyrazinoic acid", "Ethambutol, through its effect on the eye", "Rifampin"], a:3, r:"**The drug is rifampin**, which imparts a harmless orange colour to urine, sweat and tears (Sec. XII)."},
  {q:"That patient asks about their orange urine. What do you do?", lvl:4, opts:["Stop the drug immediately and send a urinalysis", "Halve the dose until the colour fades", "Switch to rifabutin, which does not stain", "Reassure them, since it is harmless"], a:3, r:"For orange-coloured urine, simply reassure the patient; it is harmless (Sec. XII)."},
  {q:"That patient is also on dolutegravir. How is it managed with rifampin?", lvl:4, opts:["Decrease the dose to avoid toxic accumulation", "Increase the dose of the antiretroviral", "Stop the antiretroviral until tuberculosis therapy ends", "Give the two drugs twelve hours apart with no dose change"], a:1, r:"If a protease inhibitor such as dolutegravir is combined with rifampin, increase the dose (Sec. XII)."},
  {q:"A malnourished patient on tuberculosis therapy develops painful tingling in the hands and feet and is given pyridoxine. Which drug caused it?", lvl:4, opts:["Ethambutol, through retrobulbar neuritis", "Rifampin, through cytochrome P450 induction", "Pyrazinamide, through hyperuricemia", "Isoniazid"], a:3, r:"The drug is isoniazid, whose neuropathy comes from **relative pyridoxine deficiency** (Sec. XII)."},
  {q:"That same drug's half-life swings from under 1 hour to over 3 hours depending on genetics. What explains this?", lvl:4, opts:["Variable renal clearance depending on the measured serum creatinine", "Competing cytochrome P450 induction caused by the co-administered rifampin", "Differences in gastric pH between patients affecting the drug absorption", "Genetically determined acetylation by liver N-acetyltransferase"], a:3, r:"Acetylation by liver N-acetyltransferase is genetically determined, giving rapid and slow acetylators (Sec. IV and XII)."},
  {q:"Before starting a drug a physician orders baseline visual acuity and monthly colour discrimination testing, and notes it accumulates in renal failure. Which drug is it?", lvl:4, opts:["Ethambutol", "Isoniazid, which needs baseline liver enzymes", "Rifampin, which stains the secretions", "Streptomycin, which is ototoxic"], a:0, r:"**Ethambutol** requires those precautions and **accumulates in renal failure** (Sec. XII)."},
  {q:"A prodrug vital to short-course 6-month therapy acts only once engulfed by a macrophage, in the acidic lysosome. Which drug is it?", lvl:4, opts:["Isoniazid, which is also a prodrug", "Ethambutol, which acts on the cell wall", "Pyrazinamide", "Dapsone, which inhibits folate synthesis"], a:2, r:"**Pyrazinamide**, the essential sterilizing agent in short-course 6 month regimens (Sec. XII)."},
  {q:"What are the other effects of that sterilizing agent?", lvl:4, opts:["Hepatitis and peripheral neuropathy", "Hepatotoxicity and hyperuricemia", "Orange fluids and cytochrome P450 induction", "Ototoxicity and nephrotoxicity"], a:1, r:"Its **other effects are hepatotoxicity and hyperuricemia** (Sec. XII)."},
  {q:"A patient with lepromatous leprosy is given rifampin, a folate synthesis inhibitor causing hemolysis in enzyme deficiency, and a phenazine dye. Name the second and third drugs.", lvl:4, opts:["Dapsone and thalidomide", "Clofazimine and ethionamide", "Minocycline and ofloxacin", "Dapsone and clofazimine"], a:3, r:"The second drug is dapsone and the third is clofazimine (Sec. XII)."},
  {q:"At what stage of leprosy is that three-drug combination given?", lvl:4, opts:["Tuberculoid, that is paucibacillary", "Only in borderline indeterminate disease", "At every stage, including single-lesion disease", "Lepromatous, that is multibacillary"], a:3, r:"They are given at the **lepromatous** stage (Sec. XII)."},
  {q:"A patient with tuberculous meningitis is started on therapy. Which regimen applies?", lvl:4, opts:["2HRZE/4HR, as for ordinary pulmonary disease", "2HRZES/1HRZE/5HRE for retreatment", "2HRZE/10HR, with treatment extended to one year", "4HR alone, since rifampin enters the cerebrospinal fluid"], a:2, r:"**Category IA, 2HRZE/10HR**, covers **meninges, bones or joints**, and treatment is extended for one year (Sec. III)."},
  {q:"A patient on rifampin for tuberculous meningitis has non-inflamed meninges after several weeks of treatment. What is the consequence for rifampin levels in the cerebrospinal fluid?", lvl:4, opts:["They rise instead, since meningeal inflammation blocks the drug from entering", "They are unchanged, since rifampin crosses the barrier freely at all times", "They fall, since adequate levels need meningeal inflammation", "They become entirely unmeasurable in every patient treated"], a:2, r:"Adequate cerebrospinal fluid concentrations are achieved only in the presence of meningeal inflammation (Sec. V)."},
  {q:"A patient on the oral contraceptive pill is started on rifampin. What must be anticipated?", lvl:4, opts:["Contraceptive toxicity, because rifampin blocks its clearance", "Contraceptive failure, because rifampin accelerates its elimination", "No interaction, since contraceptives bypass the liver", "A rise in rifampin levels caused by the contraceptive"], a:1, r:"Rifampin increases the elimination of numerous other drugs including contraceptives, so **their doses should be increased** (Sec. V)."},
  {q:"A patient with chronic kidney disease and a creatinine clearance of 22 mL per minute is started on HRZE. Which drug needs adjusting first?", lvl:4, opts:["Ethambutol, reduced to three times weekly", "Isoniazid, halved in daily dose", "Rifampin, given every other day", "None, since no first-line drug is renally cleared"], a:0, r:"Ethambutol accumulates in renal failure; reduce the dose to three times weekly if creatinine clearance is under `30 mL/min`, and it is the **first drug to be adjusted** (Sec. VI)."},
  {q:"That same patient also receives pyrazinamide. What does its pharmacokinetics require?", lvl:4, opts:["No adjustment, since it is cleared entirely by the liver", "Renal dose adjustment, since its metabolites are cleared by the kidneys", "A doubled dose to overcome renal losses", "Substitution with streptomycin in all cases"], a:1, r:"Pyrazinamide needs **renal dose adjustment**: the parent compound is metabolized by the liver and the metabolites are cleared by the kidneys (Sec. VII)."},
  {q:"A patient on HRZE develops gout with an acutely painful first toe. What should be done?", lvl:4, opts:["Reassure the patient and continue all four drugs", "Stop ethambutol, which raises uric acid", "Halve the rifampin dose until the attack settles", "Discontinue pyrazinamide"], a:3, r:"If the patient is experiencing gout, you have to discontinue it (Sec. VII)."},
  {q:"A patient on HRZE has an asymptomatic rise in uric acid at the first follow-up. What should be done?", lvl:4, opts:["Discontinue pyrazinamide immediately", "Reassure the patient and continue the drug", "Start allopurinol and continue monitoring weekly", "Switch pyrazinamide for streptomycin at once"], a:1, r:"Do not discontinue the drug if the patient is asymptomatic, as it is part of it (Sec. VII)."},
  {q:"A patient's Xpert result shows rpoB detected. What follows?", lvl:4, opts:["Rifampin is continued at double the usual daily dose for the full course", "The patient simply starts the standard 2HRZE/4HR regimen entirely unchanged", "Only ethambutol is dropped from the four-drug regimen, leaving the rest", "Rifampin can no longer be given and the patient is referred for multidrug-resistant care"], a:3, r:"If rpoB is detected the organism is genetically rifampin resistant, so rifampin cannot be given any more and the patient is referred for multidrug-resistant management (Sec. V)."},
  {q:"A patient on 2HRZE/4HR shows no clinical response after the intensive phase. What is the next step?", lvl:4, opts:["Repeat the same regimen from the beginning", "Pivot to second-line therapy for clinical failure", "Add streptomycin and continue the first-line drugs", "Stop all therapy and observe for three months"], a:1, r:"Clinical failure, meaning a lack of response to conventional therapy: given 2HRZE/4HR but lacking response, go to second line (Sec. VIII)."},
  {q:"A patient with acquired immunodeficiency syndrome has a CD4 count of 30 and disseminated mycobacterial infection. What is the likely organism and treatment?", lvl:4, opts:["Mycobacterium leprae, treated with dapsone and clofazimine", "Mycobacterium kansasii, treated with streptomycin alone", "Mycobacterium avium complex, treated with a macrolide plus ethambutol", "Mycobacterium ulcerans, treated with surgical excision"], a:2, r:"Mycobacterium avium complex infection is usually manifested at a CD4 count of less than `50` per microlitre, treated with **azithromycin or clarithromycin plus ethambutol** (Sec. IX)."},
  {q:"A patient with leprosy and glucose-6-phosphate dehydrogenase deficiency is started on the standard triad. Which drug most threatens them?", lvl:4, opts:["Dapsone, through hemolysis", "Rifampin, through cholestatic jaundice", "Clofazimine, through skin discoloration", "Thalidomide, through its sedating effect"], a:0, r:"Hemolysis, particularly with glucose-6-phosphate dehydrogenase deficiency, is the dapsone risk (Sec. X)."},
  {q:"A patient on multidrug therapy for leprosy develops tender red nodules with fever. What is this and how is it suppressed?", lvl:4, opts:["Drug-induced lupus, suppressed by stopping isoniazid", "Erythema nodosum leprosum, suppressed by thalidomide", "A hypersensitivity rash, suppressed by antihistamines", "Clofazimine discoloration, which needs no treatment"], a:1, r:"Erythema nodosum leprosum often develops and is suppressible by thalidomide (Sec. X)."},
  {q:"A patient with prosthetic valve endocarditis caused by Staphylococcus aureus has rifampin added. Why?", lvl:4, opts:["Rifampin has good activity against biofilm", "Rifampin is the only drug that penetrates heart valves", "Rifampin prevents emergence of methicillin resistance", "Rifampin shortens the course to two weeks"], a:0, r:"The keyword here is prosthetic, meaning rifampin has good activity against biofilm (Sec. V)."},
  {q:"A household contact of a meningococcal case needs carriage elimination. What rifampin regimen is used?", lvl:4, opts:["600 mg orally twice a day for 2 days", "600 mg once daily for 4 days", "600 mg per day for 4 months", "A single 600 mg dose only"], a:0, r:"Meningococcal carriage elimination: `600 mg` orally twice a day for 2 days (Sec. V)."},
  {q:"A patient about to start rituximab has a positive test for latent tuberculosis. Why is treatment given?", lvl:4, opts:["Because latent tuberculosis is contagious to household contacts", "Because rituximab is inactivated by dormant bacilli", "Because the regimen also treats the underlying disease", "Because immunologics and chemotherapy create a chance of reactivation"], a:3, r:"Latent tuberculosis treatment is given if there is a chance of reactivation, such as when taking immunologics like rituximab, or when the patient will be undergoing chemotherapy (Sec. IV)."},
  {q:"A patient cannot tolerate isoniazid for latent tuberculosis. What is the single-agent alternative?", lvl:4, opts:["Pyrazinamide 25 mg per kg per day for 6 months", "Ethambutol 15 mg per kg per day for 9 months", "Streptomycin 15 mg per kg weekly for 6 months", "Rifampin 600 mg per day for 4 months"], a:3, r:"Single agent alternative to isoniazid: rifampin `600 mg/day` for 4 months (Sec. V)."},
  {q:"A patient on isoniazid is also taking phenytoin, then starts rifampin. What happens to the phenytoin level?", lvl:4, opts:["It usually decreases, because rifampin's induction outweighs isoniazid's inhibition", "It rises even further, since both of the drugs inhibit its hepatic clearance", "It stays entirely unchanged, since the two opposing effects are equal in size", "Phenytoin can never be given alongside either of these two drugs at all"], a:0, r:"Isoniazid raises phenytoin concentrations, but when given with rifampin, concentrations of these medicines usually decrease (Sec. IV)."},
  {q:"A patient receiving streptomycin complains of hearing loss and ringing. What is the explanation?", lvl:4, opts:["Streptomycin accumulates in the inner ear only when there is renal failure", "Streptomycin is highly ototoxic", "This is an infusion-related effect that settles with a slower dosing rate", "Hearing loss here is a feature of the tuberculosis itself and not of the drug"], a:1, r:"Streptomycin is **highly ototoxic** and **nephrotoxic** (Sec. VIII)."},
  {q:"A child with cervical lymphadenopathy grows a non-tuberculous mycobacterium. Which organism fits best?", lvl:4, opts:["Mycobacterium scrofulaceum", "Mycobacterium kansasii", "Mycobacterium marinum", "Mycobacterium ulcerans"], a:0, r:"**Mycobacterium scrofulaceum causes cervical adenitis in children** (Sec. IX)."}
  ]}
  ],
  match: [
   {key:"m1", label:"Drug to its molecular target", pairs:[
     ["Isoniazid","Mycolic acid synthesis in the cell wall"],
     ["Rifampin","Beta subunit of DNA-dependent RNA polymerase"],
     ["Ethambutol","Arabinosyl transferases of the embCAB operon"],
     ["Pyrazinamide","Cell membrane metabolism and transport, via pyrazinoic acid"],
     ["Streptomycin","The 30S ribosomal subunit"],
     ["Dapsone","Folate synthesis"]
   ]},
   {key:"m2", label:"Drug to its resistance gene", pairs:[
     ["Isoniazid","katG and inhA"],
     ["Rifampin","rpoB"],
     ["Pyrazinamide","pncA"],
     ["Ethambutol","embB and embCAB"],
     ["Streptomycin","rpsL and rrs"]
   ]},
   {key:"m3", label:"Drug to its hallmark toxicity", pairs:[
     ["Isoniazid","Hepatitis and peripheral neuropathy"],
     ["Rifampin","Orange secretions and cholestatic jaundice"],
     ["Pyrazinamide","Hepatotoxicity and hyperuricemia"],
     ["Ethambutol","Retrobulbar neuritis with red-green colour blindness"],
     ["Streptomycin","Ototoxicity and nephrotoxicity"],
     ["Clofazimine","Discoloration of the skin and conjunctiva"]
   ]},
   {key:"m4", label:"Regimen to its indication", pairs:[
     ["2HRZE/4HR","Pulmonary and extrapulmonary tuberculosis outside meninges, bones and joints"],
     ["2HRZE/10HR","Tuberculous meningitis, osteomyelitis and arthritis"],
     ["2HRZES/1HRZE/5HRE","Retreatment of rifampicin-sensitive disease outside meninges, bones and joints"],
     ["2HRZES/1HRZE/9HRE","Retreatment of rifampicin-sensitive disease of meninges, bones or joints"]
   ]},
   {key:"m5", label:"Non-tuberculous mycobacterium to its presentation", pairs:[
     ["Mycobacterium kansasii","Pulmonary disease resembling tuberculosis"],
     ["Mycobacterium avium complex","Disseminated infection in acquired immunodeficiency syndrome"],
     ["Mycobacterium marinum","Granulomatous cutaneous disease"],
     ["Mycobacterium ulcerans","Skin ulcers"],
     ["Mycobacterium scrofulaceum","Cervical adenitis in children"],
     ["Mycobacterium chelonae and fortuitum","Abscess, sinus tract and bone or tendon infection"]
   ]},
   {key:"m6", label:"Latent tuberculosis monotherapy to its dose", pairs:[
     ["Isoniazid","300 mg per day for 9 months"],
     ["Rifampin","600 mg per day for 4 months"]
   ]},
   {key:"m7", label:"Leprosy drug to its defining feature", pairs:[
     ["Dapsone","A sulfone that inhibits folate synthesis"],
     ["Rifampin","Given with at least one other drug to prevent resistance"],
     ["Clofazimine","A phenazine dye with an unestablished mechanism"]
   ]},
   {key:"m8", label:"Rifampin indication to its regimen", pairs:[
     ["Latent tuberculosis","600 mg per day for 4 months"],
     ["Meningococcal carriage elimination","600 mg orally twice a day for 2 days"],
     ["Haemophilus influenzae type B prophylaxis","600 mg once daily for 4 days"],
     ["Leprosy","600 mg daily, with at least one other drug"]
   ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m14", value:{title:"M14 Summary Tables", tables:[
 {title:"The HRZE array", head:["Drug","Target","Resistance gene","Key toxicity","Adult dose"], rows:[
  ["**Isoniazid**, H","**Mycolic acid synthesis**","**katG**, **inhA**","**Hepatitis**, **neuropathy from vitamin B6 deficiency**","`300 mg/day`"],
  ["**Rifampin**, R","**RNA polymerase**","**rpoB**","**Orange fluids**, **cytochrome P450 induction**","`600 mg/day`"],
  ["**Pyrazinamide**, Z","**Acidic disruption**","**pncA**","**Hyperuricemia**, **hepatotoxicity**","`25 mg/kg/day`"],
  ["**Ethambutol**, E","**Arabinosyl transferase**","**embCAB**","**Retrobulbar neuritis**","`15 mg/kg/day`"]
 ]},
 {title:"Treatment regimens by category", head:["Category","Regimen","Indication"], rows:[
  ["**Category I**","**2HRZE/4HR**","All tuberculosis except meninges, bones or joints"],
  ["**Category IA**","**2HRZE/10HR**","**Meninges, bones or joints**, **extended for one year**"],
  ["**Category II**","**2HRZES/1HRZE/5HRE**","**Retreatment, rifampicin-sensitive, outside meninges, bones and joints**"],
  ["**Category IIA**","**2HRZES/1HRZE/9HRE**","**Retreatment, rifampicin-sensitive, of meninges, bones or joints**"]
 ]},
 {title:"Isoniazid against rifampin", head:["Feature","Isoniazid","Rifampin"], rows:[
  ["**Target**","**Cell wall**, **mycolic acid synthesis**","**RNA synthesis**, **beta subunit of RNA polymerase**"],
  ["**Resistance gene**","**katG**, **inhA**","**rpoB**, the **GeneXpert target**"],
  ["Key pharmacokinetics","**Genetic acetylation speed variance**","**Broad cytochrome P450 induction**"],
  ["**Hallmark toxicity**","**Hepatitis**, **peripheral neuropathy**","**Orange secretions**, **cholestatic jaundice**"],
  ["Latent tuberculosis dose","`300 mg/day` for 9 months","`600 mg/day` for 4 months"]
 ]},
 {title:"Isoniazid toxicity", head:["System","Effect","Detail"], rows:[
  ["**Liver**","**Isoniazid-induced hepatitis**","The most common major toxic effect. Request a baseline AST and ALT. Risk rises with **increased age**, **alcohol dependency**, and pregnancy and post-partum"],
  ["**Nerves**","**Peripheral neuropathy**","`10 to 20%` on over `5 mg/kg/day`. **Relative pyridoxine deficiency.** Reversed by pyridoxine `10 mg/day`, usual `25 to 50 mg/day`"],
  ["**Systemic**","**Immunologic**","**Fever and skin rashes**, and **drug-induced systemic lupus erythematosus**"]
 ]},
 {title:"Who gets prophylactic vitamin B6", head:["Risk group"], rows:[
  ["**Malnutrition**"],["**Alcoholism**"],["**Diabetes**"],["**Acquired immunodeficiency syndrome**"],["**Uremia**"]
 ]},
 {title:"Rifampin non-tuberculous uses", head:["Indication","Regimen"], rows:[
  ["**Latent tuberculosis**","`600 mg/day` for 4 months"],
  ["**Meningococcal carriage elimination**","`600 mg` orally twice a day for 2 days"],
  ["Haemophilus influenzae type B prophylaxis","`600 mg`, that is `20 mg/kg`, once daily for 4 days"],
  ["**Staphylococcus aureus carriage elimination**","Combination therapy"],
  ["**Osteomyelitis, prosthetic joint infection, prosthetic valve endocarditis**","Combination therapy, for **activity against biofilm**"]
 ]},
 {title:"Master comparison matrix", head:["Feature","Ethambutol","Pyrazinamide","Streptomycin"], rows:[
  ["**Dosage**","`15 to 25 mg/kg/day`","`25 mg/kg/day`","`15 mg/kg/day`"],
  ["**Role**","**First-line**, **inhibits arabinosyl transferases**","**First-line sterilizing agent**","**Second-line**, **ribosomal binding**"],
  ["**Resistance**","**embB**, **embCAB**","**pncA**","**rpsL**, **rrs**"],
  ["**Excretion**","**Renal**, adjust under `30` clearance","Liver metabolized, renally cleared","**Intramuscular or intravenous**"],
  ["**Hallmark toxicity**","**Retrobulbar neuritis**","**Hepatotoxicity**, **hyperuricemia**","**Ototoxicity**, **nephrotoxicity**"]
 ]},
 {title:"When to pivot to second line", head:["Trigger","What it means"], rows:[
  ["**Documented resistance**","Resistance observed in cultures or the **presence of the rpoB gene**"],
  ["**Clinical failure**","**Lack of response to conventional therapy**"],
  ["**Severe toxicity**","**Treatment-limiting adverse drug reactions** such as **gastrointestinal upset** and **rashes**"]
 ]},
 {title:"NTM diagnostic matrix", head:["Organism","Presentation"], rows:[
  ["**Mycobacterium kansasii**","**Resembles tuberculosis**"],
  ["**Mycobacterium avium complex**","Pulmonary disease in children with chronic lung disease, **disseminated infection in acquired immunodeficiency syndrome**"],
  ["**Mycobacterium marinum**","**Granulomatous cutaneous disease**"],
  ["**Mycobacterium ulcerans**","**Skin ulcers**"],
  ["**Mycobacterium chelonae** and **Mycobacterium fortuitum**","Abscess, sinus tract, ulcer, plus bone, joint, tendon infection"],
  ["**Mycobacterium scrofulaceum**","**Cervical adenitis in children**"]
 ]},
 {title:"The leprosy triad", head:["Drug","Class","Mechanism","Dose","Hallmark adverse effect"], rows:[
  ["**Dapsone**","**Sulfone**, **diaminodiphenylsulfone**","**Inhibits folate synthesis**","`100 mg` daily","**Hemolysis**, especially with **glucose-6-phosphate dehydrogenase deficiency**"],
  ["**Rifampin**","Semisynthetic rifamycin","Binds the beta subunit of RNA polymerase","`600 mg` daily","**Orange secretions**"],
  ["**Clofazimine**","**Phenazine dye**","**Not clearly established**","`100 to 200 mg/day`","**Discoloration of the skin and conjunctiva**"]
 ]},
 {title:"WHO 1982 baseline leprosy regimens", head:["Field","Tuberculoid, paucibacillary","Lepromatous, multibacillary"], rows:[
  ["**Duration**","**6 months**","**1 to 2 years**"],
  ["**Daily, unsupervised**","**Dapsone `100 mg/day`**","**Dapsone `100 mg/day` plus clofazimine `50 mg/day`**"],
  ["**Monthly, supervised**","**Rifampin `600 mg` per month**","Rifampin `600 mg` plus clofazimine `300 mg` per month"]
 ]},
 {title:"Renal adjustment at a glance", head:["Drug","Adjustment"], rows:[
  ["**Isoniazid**","**No renal adjustment**"],
  ["**Rifampin**","**No renal or hepatic adjustment**"],
  ["**Ethambutol**","**Accumulates**; three times weekly if creatinine clearance is under `30 mL/min`. The **first drug to be adjusted**"],
  ["**Pyrazinamide**","Renal dose adjustment required"],
  ["**Streptomycin**","`15 mg/kg` two to three times weekly **on hemodialysis** or when **clearance is under `30`**"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
