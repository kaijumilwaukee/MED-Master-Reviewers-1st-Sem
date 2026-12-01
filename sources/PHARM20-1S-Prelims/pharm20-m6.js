/* PHARM20 1st Sem Prelims · M6 Biotransformation
   Source: our batch's trans (Dr. Brian Tiopengco, July 16, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", after: "m5", module:
{
  id: "m6",
  short: "M6 · Biotransformation",
  meta: "Module 6 · Dr. Brian Tiopengco · July 16, 2026",
  look: "vivid",
  sections: [
    {
      id: "m6-s1",
      title: "I. Xenobiotics",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Tiopengco, and Katzung, B. G., & Trevor, A. J. (2024). Basic & Clinical Pharmacology (16th ed.). McGraw Hill. The trans page header reads Module 1 - Biotransformation; this is the sixth PHARM20 Prelims trans. Trans legend: brain = Must Know {MK}, notepad = Old Transes {OT}, book = Book {BK}, star = Highlighted {HL}."},
        {t:"case", label:"Question", kind:"question", prompt:"Opening case: a 45-year-old man who drinks heavily every day takes `8 g` of paracetamol over one day for a toothache. He is jaundiced two days later. Why is he at greater risk of liver injury than an occasional drinker taking the same dose? A. Chronic ethanol inhibits CYP2E1, so paracetamol accumulates. B. Chronic ethanol induces CYP450, so more paracetamol becomes NAPQI. C. Chronic ethanol blocks glucuronidation completely. D. Chronic ethanol makes paracetamol a prodrug. E. Chronic ethanol increases renal excretion of unchanged paracetamol.", answer:"B. Chronic ethanol induces CYP450, so more paracetamol becomes NAPQI.", rationale:"Chronic alcohol ingestion = enzyme inducer: more conversion of paracetamol to the toxic metabolite NAPQI. Acute (occasional) ingestion inhibits CYP2E1 and is initially somewhat protective."},
        {t:"list", items:[
          "**Xenobiotic**: from *xenos* (stranger, foreign, anything outside) + *bios* (life).",
          "Anything that is ==not part of the normal human system==, such as a food, chemical or drug; it is not necessarily toxic.",
          "Chemicals introduced into a living system to which they are normally foreign.",
          "Covers many substances we meet daily; some get into our system unknowingly."
        ]},
        {t:"figure", slot:"m6-f1", label:"Figure No. 1", caption:"Xenobiotics.", describes:"A ring of overlapping circles around a central Xenobiotics circle, each an industry that releases them: pharmaceutical, petrochemical, pesticide and insecticide, cosmetics, electronics, textile, paper and pulp, plastic and paint industries, with arrows pointing inward."},
        {t:"table", title:"Sources of xenobiotics", head:["Source","Trans examples or note"], rows:[
          ["**Therapeutic drugs or supplements**","Paracetamol, ascorbic acid"],
          ["**Non-nutritive constituents of foods**","Preservatives, additives, colorants, flavorants"],
          ["**Man-made chemicals**","Perfumes, soaps, detergents"],
          ["**Natural products**","Occur in nature but are not part of the body, so they are considered foreign"],
          ["**Solvents**","Kerosene, gasoline, ethanol, methanol"],
          ["**Pesticides**","Farming communities are mostly exposed"],
          ["**Environmental pollutants**","No example given in the trans"]
        ]},
        {t:"table", title:"Routes of exposure", head:["Route","Example"], rows:[
          ["Across the **lungs**","Nicotine"],
          ["**Skin**","Cosmetics"],
          ["**Ingested** food and drinks","Most xenobiotics"],
          ["**Environmental**","Pollutants"]
        ]},
        {t:"head", text:"Metabolism of xenobiotics"},
        {t:"list", items:[
          "Most of these compounds are subject to **metabolism** (chemical alteration) in the body, with the ==liver as the main organ==; other parts of the body also participate.",
          "The liver converts them into **less active** and **readily excretable** forms."
        ]},
        {t:"head", text:"Factors to consider"},
        {t:"list", items:[
          "**Mechanism and rates of absorption and distribution**: these vary with the person and with the physical property of the agent; the duration, amount and type of xenobiotic determine how extensive the effect is.",
          "The **physico-chemical basis** of their interaction with biochemical constituents of living systems.",
          "The process by which they elicit biological effects, both **therapeutic and toxic**.",
          "The mechanisms by which they are **biotransformed and eliminated**:",
          "If the substance is not metabolized into a more excretable (water-soluble, more polar) form → **bioaccumulation → toxicity**.",
          "The patient's drugs and pre-existing conditions may influence drug metabolism: **increased or early metabolism** before the drug acts → ==therapeutic failure==; **inhibited metabolism** → accumulation → ==toxicity==.",
          "Application in **drug design, risk assessment and safety evaluation**. **Risk assessment** evaluates exposure duration, amount, and the probability of developing toxic effects."
        ]},
        {t:"head", text:"Biomedical importance"},
        {t:"list", items:[
          "Knowledge of xenobiotic metabolism is basic to a rational understanding of pharmacology and therapeutics, pharmacy, toxicology, cancer research and drug addiction.",
          "All of these specialties involve the administration of, or exposure to, xenobiotics."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is a xenobiotic not automatically a poison? 2. Why can a drug that is not metabolized into a polar form become toxic? 3. Why can faster metabolism cause therapeutic failure?", answer:"1. The term only means foreign to the body (drugs, foods, chemicals); toxicity depends on the agent, dose and exposure. 2. It stays lipophilic, is not excreted, and bioaccumulates. 3. The drug is cleared before it can produce its effect."}
      ]
    },
    {
      id: "m6-s2",
      title: "II. Biotransformation and Prodrugs",
      blocks: [
        {t:"list", items:[
          "**Biotransformation** (also called xenobiotic metabolism): conversion of potentially dangerous substances to inactive and excretable forms.",
          "General schema: active drug → inactive (polar, water-soluble) excretable form.",
          "This does not always happen: conversion to a **more active or toxic** compound is possible.",
          "Metabolism into more **hydrophilic** metabolites is essential for **renal elimination** and for **terminating** biological and pharmacological activity. Failure → bioaccumulation → toxicity.",
          "At least `30` different enzyme systems catalyze xenobiotic metabolism, but it is more convenient to consider it in **two phases**."
        ]},
        {t:"table", title:"What the two phases aim to do", head:["Phase","Aim"], rows:[
          ["**Phase I**","Biologically alter the chemical to change its biological effects, making it **less active or inactive**"],
          ["**Phase II**","Transform the substance into a **more water-soluble** species, causing its rapid elimination"]
        ]},
        {t:"head", text:"Prodrugs and procarcinogens"},
        {t:"list", items:[
          "In certain cases, Phase I converts xenobiotics from **inactive to biologically active** compounds (**prodrugs**, procarcinogens).",
          "**Prodrug**: an inactive compound given to the patient and converted after absorption to its active form.",
          "Some environmental chemicals are inactive but are converted in the body to a **more active and more toxic** compound."
        ]},
        {t:"table", title:"Prodrugs and activated toxins in the trans", head:["Given (inactive)","Active product","Note"], rows:[
          ["**Enalapril**","Enalaprilat","ACE inhibitor for hypertension"],
          ["**Prednisone**","Prednisolone","Corticosteroid"],
          ["**Becampicillin** (bacampicillin)","Ampicillin","Antibiotic ester"],
          ["**Levodopa**","Dopamine","Antiparkinson"],
          ["**Codeine**","Morphine","Analgesic"],
          ["**Malathion** (organophosphate insecticide)","Malaoxon via cytochrome P450","More toxic than malathion"]
        ]},
        {t:"note", label:"AI suggests", text:"The trans spells the ampicillin ester as Becampicillin; the drug is bacampicillin. Levodopa is converted to dopamine by DOPA decarboxylase (not a CYP reaction), and codeine to morphine by CYP2D6."},
        {t:"list", items:[
          "In other cases, additional Phase I reactions convert them to **less active or inactive** forms.",
          "Phase II usually yields less active forms, but in very few cases may **increase** biological activity.",
          "Phase II reactions include **glucuronidation, sulfation, acetylation and glutathione conjugation**."
        ]},
        {t:"figure", slot:"m6-f2", label:"Figure No. 2", caption:"Phase I and phase II reactions and direct elimination, in drug biodisposition.", describes:"Three columns: absorption, metabolism, elimination. Top: drug goes straight to Phase II conjugate. Middle: drug undergoes Phase I to a drug metabolite with modified activity or an inactive drug metabolite, each then conjugated. Bottom: drug eliminated directly. An arrow along the bottom runs from lipophilic to hydrophilic."},
        {t:"list", items:[
          "After absorption, a drug may undergo Phase I, becoming a **metabolite with modified activity** or an **inactive metabolite**.",
          "These are still not polar enough to be readily excreted, so they undergo **conjugation (Phase II)** to become more hydrophilic, polar, water-soluble and readily excretable.",
          "Some drugs go straight to Phase II; some are **eliminated unchanged**."
        ]},
        {t:"figure", slot:"m6-f3", label:"Figure No. 3", caption:"Drug metabolism.", describes:"Benzene drug → Phase 1 (adds OH) → active drug → Phase 2 (adds OSO3H) → inactive drug. Below, a liver labelled Metabolism takes in the drug and gives inactive excretion products to urine and bile, with a side arrow to toxic intermediates."},
        {t:"table", title:"Table No. 1 Phase I and II metabolism overview", head:["Feature","Phase I","Phase II"], rows:[
          ["Purpose","Modify xenobiotics to change biological activity; often less active or inactive","Conjugate Phase I metabolites into more water-soluble, hydrophilic compounds for elimination"],
          ["Reactions","**Oxidation, reduction, hydrolysis**","**Glucuronidation, sulfation, acetylation, glutathione conjugation**"],
          ["Product","Often ==still lipophilic== (not easily excreted)","Hydrophilic, readily excreted by kidneys or bile"],
          ["Activity","May convert inactive → active (prodrugs) or form toxic products","Generally leads to safe elimination; rarely creates active metabolites"]
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Batch 2028 question: a decrease in what mechanism will cause an increase in the concentration of this drug? {MK}", answer:"Clearance and metabolism.", rationale:"A decrease in clearance and metabolism raises the drug's concentration in the body; as concentration rises, the risk of adverse reactions and toxicity increases."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is enalapril given even though it is inactive? 2. Why do many Phase I products still need Phase II? 3. Why is malathion exposure dangerous even though malathion itself is less toxic?", answer:"1. It is a prodrug converted after absorption to the active ACE inhibitor enalaprilat. 2. Phase I products are often still lipophilic and not easily excreted; conjugation makes them hydrophilic. 3. Cytochrome P450 converts it to malaoxon, which is more toxic."}
      ]
    },
    {
      id: "m6-s3",
      title: "III. Phase I: FMO and Epoxide Hydrolase",
      blocks: [
        {t:"list", items:[
          "**Function**: converts lipophilic drugs into more polar molecules by **introducing or unmasking polar functional groups** such as –OH, –SH and –NH2.",
          "Common reactions: **reduction, oxidation, hydrolysis**.",
          "May **increase, decrease, or have no effect** on pharmacologic activity.",
          "Mostly catalyzed by the **microsomal mixed-function oxidase system (cytochrome P450 system)**.",
          "**CYP450 system**: a superfamily of heme-containing isoenzymes located in most cells but primarily in the ==liver and GI tract==, mostly in the liver. {MK}",
          "Subdivided into `12` CYP gene families; most drug-metabolizing enzymes are in **CYP1, CYP2 and CYP3**.",
          "**CYP3A4 (`30%`), CYP2C9 (`20%`) and CYP1A2 (`15%`)** account for about `50%` of the metabolism of common prescription drugs."
        ]},
        {t:"note", label:"AI suggests", text:"The three percentages add up to 65 percent, not about 50 percent; the trans keeps the 50 percent figure. M4 named CYP1A2, CYP3A4 and CYP2C as the major isoforms, which agrees with this list."},
        {t:"head", text:"Flavin-containing monooxygenase (FMO)"},
        {t:"list", items:[
          "Attaches an **oxygen atom** to insoluble **nucleophilic** compounds to increase solubility and excretion.",
          "Expressed at high levels in the liver; `6` families, **FMO3** = most abundant.",
          "**Minor contributor** to drug metabolism, since Phase I is primarily catalyzed by CYP450.",
          "==Not readily inhibited or induced== → less involved in drug-to-drug interactions (DDIs).",
          "Metabolizes **nicotine**, H2 receptor antagonists (**cimetidine, ranitidine**), **clozapine** and **itopride**."
        ]},
        {t:"head", text:"Epoxide hydrolases (EH)"},
        {t:"list", items:[
          "Two forms: **soluble epoxide hydrolase** in the cytosol and **microsomal epoxide hydrolase** in the membrane of the endoplasmic reticulum.",
          "The trans states they produce **highly reactive electrophiles** that bind cellular nucleophiles in protein, RNA and DNA, causing cell toxicity and transformation.",
          "Role: **deactivation of potentially toxic metabolites** generated by CYPs.",
          "Metabolizes **carbamazepine**."
        ]},
        {t:"note", label:"AI suggests", text:"Katzung: the epoxides made by CYPs are the highly reactive electrophiles; epoxide hydrolase adds water to them, giving far less reactive diols. So EH removes the electrophiles rather than producing them, which matches the role line above."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is FMO rarely the cause of drug interactions? 2. Why does epoxide hydrolase protect cells?", answer:"1. FMO is not readily inhibited or induced, unlike CYP450. 2. It deactivates reactive epoxide metabolites made by CYPs before they bind protein, RNA and DNA."}
      ]
    },
    {
      id: "m6-s4",
      title: "IV. Cytochrome P450",
      blocks: [
        {t:"list", items:[
          "The **most important and versatile catalyst** in Phase I; subdivided into `12` CYP gene families.",
          "Metabolizes more than `50%` of all drugs and chemicals in the body.",
          "Responsible for about ==`75%`== of all clinically relevant Phase I metabolism. {HL}"
        ]},
        {t:"head", text:"Characteristics"},
        {t:"table", title:"CYP450 characteristics", head:["Feature","Detail"], rows:[
          ["**Isoforms**","Large number; more than `150` identified; wide and overlapping substrate specificities"],
          ["**Hemoprotein**","The heme is the catalytic site and gives the strong `450 nm` absorption peak with **carbon monoxide (CO)**"],
          ["**Distribution**","Widely distributed among species; highest in the **liver**, mainly in the membranes of the **smooth endoplasmic reticulum**"],
          ["**Cofactor**","**NADPH**-requiring"],
          ["**Lipids**","Important components; **phosphatidylcholine** is the major lipid in the ER"],
          ["**Inducible**","Most isoforms are inducible, making them susceptible to **DDIs**"],
          ["**Substrates**","Polycyclic aromatic hydrocarbons and related molecules"],
          ["**Polymorphisms**","Some forms have lower or higher catalytic activity; explains variable drug responses"]
        ]},
        {t:"list", items:[
          "Other races have polymorphisms in several CYP isoforms, so a drug that is a substrate of that isoform may give a different (often much smaller) response.",
          "Many Americans (Caucasians) have a genetic polymorphism of **CYP2B6**.",
          "A person with a polymorphism (from race or epigenetic exposure) who takes a drug metabolized mainly by that isoform may show **decreased** metabolism (ineffective enzyme) or **increased** metabolism (induced activity)."
        ]},
        {t:"table", title:"Most important isoforms {MK}", head:["Isoform","Share of drug metabolism"], rows:[
          ["**CYP3A4**","`30%`"],
          ["**CYP2C9**","`20%`"],
          ["**CYP1A2**","`15%`"],
          ["**CYP2E1**","`10%`"],
          ["**CYP2D6**","`5%`"],
          ["**CYP2A6**","`4%`"],
          ["**CYP2B6**","`1%`"]
        ]},
        {t:"list", items:[
          "CYP3A4 = responsible for the metabolism of ==over `50%`== of prescription drugs metabolized in the liver. {MK}"
        ]},
        {t:"table", title:"Table No. 2 CYP450-catalyzed reactions", head:["CYP450-dependent","CYP450-independent"], rows:[
          ["Aromatic hydroxylation","Flavine monooxygenase"],
          ["Aliphatic hydroxylation","Amine oxidases"],
          ["Epoxidation","Dehydrogenation"],
          ["Oxidative dealkylation (N-, O-, S-dealkylation)","Reduction"],
          ["N-oxidation, S-oxidation","Hydrolysis"],
          ["Deamination, desulfuration, dechlorination","–"]
        ]},
        {t:"figrow", figs:[
          {slot:"m6-t3", label:"Table No. 3", caption:"Phase I reactions (nice to know; no need to memorize).", describes:"Katzung table of Phase I reaction classes with structural change and drug substrates: CYP-dependent oxidations such as aromatic hydroxylation (acetanilide, propranolol, phenobarbital), aliphatic hydroxylation, epoxidation (aldrin), N-, O- and S-dealkylation (morphine, codeine, 6-methylthiopurine), N-oxidation, S-oxidation (thioridazine, cimetidine), deamination (amphetamine, diazepam) and desulfuration (thiopental)."},
          {slot:"m6-t3b", label:"Table No. 3 (continued)", caption:"Phase I reactions, continued.", describes:"Continuation: CYP-dependent desulfuration (parathion) and dechlorination (carbon tetrachloride); CYP-independent flavin monooxygenase (chlorpromazine, desipramine, methimazole), amine oxidases (phenylethylamine, epinephrine), dehydrogenation (ethanol); reductions (azo: prontosil; nitro: nitrobenzene, chloramphenicol, clonazepam; carbonyl: metyrapone, methadone); hydrolyses (esters: procaine, succinylcholine, aspirin, clofibrate; amides: procainamide, lidocaine, indomethacin)."}
        ]},
        {t:"figrow", figs:[
          {slot:"m6-t4", label:"Table No. 4", caption:"Human liver P450s (CYPs), substrates, inducers and selective inhibitors (nice to know; no need to memorize).", describes:"Katzung table listing, for CYP1A2, 2A6, 2B6, 2C8, 2C9, 2C18, 2C19, 2D6 and 2E1, their substrates, inducers and inhibitors. Examples: CYP1A2 induced by charcoal-broiled foods, cruciferous vegetables, grilled meat, omeprazole, lansoprazole, rifampin and smoking; CYP2E1 induced by ethanol and isoniazid; CYP2D6 inducers listed as unknown."},
          {slot:"m6-t4b", label:"Table No. 4 (continued)", caption:"CYP3A4 row.", describes:"CYP3A4 substrates (a very long list including acetaminophen, alprazolam, amlodipine, cyclosporine, erythromycin, ethinyl estradiol, midazolam, nifedipine, simvastatin, verapamil); inducers (aminoglutethimide, carbamazepine, glucocorticoids, phenobarbital, phenytoin, rifampin, St. John's wort); inhibitors (clarithromycin, diltiazem, erythromycin, grapefruit juice furanocoumarins, itraconazole, ketoconazole, ritonavir, saquinavir, troleandomycin, verapamil)."}
        ]},
        {t:"note", label:"Source note", text:"The trans prints the same Katzung CYP table a second time on page 6 as Table No. 6 (human liver P450s with substrates, inducers and selective inhibitors; some P450 substrates can be potent competitive inhibitors or mechanism-based inactivators). It is shown once here as Table No. 4."},
        {t:"table", title:"Reading the CYP table", head:["Term","Meaning"], rows:[
          ["**Substrate**","Chemicals or drugs being metabolized by the enzyme"],
          ["**Inducer**","Stimulates, enhances or induces the activity of a specific isoform"],
          ["**Inhibitor**","Substances that delay the metabolism of substrates via CYP"]
        ]},
        {t:"list", items:[
          "Example: acetaminophen is a substrate of **CYP1A2 and CYP3A4**; there is ==overlapping specificity== among isoforms.",
          "Since more than `50%` of prescription drugs are metabolized by CYP3A4, there is more than a `50%` chance that the drug you prescribe is a CYP3A4 substrate.",
          "**CYP3A4 substrates** in the trans: ethinyl estradiol, loperamide, prednisolone, prednisone, ebastine (for allergy), amlodipine."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is it called P450? 2. Why are CYP450 drugs prone to drug-drug interactions? 3. Why should you suspect CYP3A4 first when a new drug interaction appears?", answer:"1. Its reduced heme bound to carbon monoxide absorbs light maximally at `450 nm`. 2. Most isoforms are inducible (and many are inhibitable) with overlapping substrates, so one drug changes another's metabolism. 3. CYP3A4 metabolizes over `50%` of prescription drugs metabolized in the liver."}
      ]
    },
    {
      id: "m6-s5",
      title: "V. Enzyme Induction",
      blocks: [
        {t:"list", items:[
          "Inducers raise CYP450 expression by **enhancing its rate of synthesis** or reducing its rate of degradation.",
          "Result: **accelerated substrate metabolism** → ==decreased pharmacological action== of the inducer and of the co-administered drug (substrate).",
          "However, for drugs metabolized to **reactive metabolites**, induction may ==exacerbate metabolite-mediated toxicity==."
        ]},
        {t:"head", text:"Environmental chemicals and pollutants"},
        {t:"list", items:[
          "**Benzo[a]pyrene** and other polycyclic aromatic hydrocarbons (**PAH**) in tobacco smoke.",
          "**Charcoal-broiled meat**.",
          "**Organic pyrolysis products**.",
          "**Polychlorinated biphenyls (PCB)**: insulating material and plasticizers.",
          "**Dioxin**.",
          "These ==induce CYP1A enzymes== and alter drug metabolism."
        ]},
        {t:"table", title:"Table No. X Partial list of drugs that enhance drug metabolism in humans", head:["Inducer","Drugs whose metabolism is enhanced"], rows:[
          ["**Benzo[a]pyrene**","Theophylline"],
          ["**Carbamazepine**","Carbamazepine, clonazepam, itraconazole"],
          ["**Chlorcyclizine**","Steroid hormones"],
          ["**Ethchlorvynol**","Warfarin"],
          ["**Glutethimide**","Antipyrine, glutethimide, warfarin"],
          ["**Griseofulvin**","Warfarin"],
          ["**Phenobarbital** and other barbiturates","Barbiturates, chloramphenicol, chlorpromazine, cortisol, coumarin anticoagulants, desmethylimipramine, digitoxin, doxorubicin, estradiol, itraconazole, phenylbutazone, phenytoin, quinine, testosterone"],
          ["**Phenylbutazone**","Aminopyrine, cortisol, digitoxin"],
          ["**Phenytoin**","Cortisol, dexamethasone, digitoxin, itraconazole, theophylline"],
          ["**Rifampin**","Coumarin anticoagulants, digitoxin, glucocorticoids, itraconazole, methadone, metoprolol, oral contraceptives, prednisone, propranolol, quinidine, saquinavir"],
          ["**Ritonavir**","Midazolam"],
          ["**St. John's wort**","Alprazolam, cyclosporine, digoxin, indinavir, oral contraceptives, ritonavir, simvastatin, tacrolimus, warfarin"]
        ]},
        {t:"note", label:"AI suggests", text:"Carbamazepine appears as both inducer and substrate in its own row: it induces its own metabolism (autoinduction), so its half-life shortens over the first weeks of therapy and the dose often needs to be raised."},
        {t:"ai", title:"Foundation: why induction can make a drug weaker or more toxic", items:[
          {p:"From the trans: inducers speed substrate metabolism and lower drug action, but can worsen metabolite-mediated toxicity. The rest of this box is an AI explanation."},
          {p:"If the parent drug is the active form (warfarin, oral contraceptives), faster metabolism lowers its level, so the effect fails: rifampin can cause contraceptive failure or a falling INR. If the metabolite is the harmful form (NAPQI from paracetamol), faster metabolism makes more of the harmful product per dose. If the parent is a prodrug, induction gives more active drug."},
          {trick:"Ask what the enzyme makes: an inactive product means induction weakens the drug; a toxic product means induction harms.", label:"Memory trick"}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can rifampin lead to oral contraceptive failure? 2. Why does a chronic smoker clear theophylline faster?", answer:"1. Rifampin induces the CYP enzymes that metabolize oral contraceptives, so their levels and effect fall. 2. Benzo[a]pyrene and other PAH in tobacco smoke induce CYP1A, which metabolizes theophylline."}
      ]
    },
    {
      id: "m6-s6",
      title: "VI. Enzyme Inhibition",
      blocks: [
        {t:"list", items:[
          "**Enzyme inhibition**: inhibition of CYP450 enzyme activity → slower metabolism of the substrate → higher levels and possible toxicity."
        ]},
        {t:"table", title:"How inhibitors block CYP450", head:["Inhibitor","Mechanism","Consequence"], rows:[
          ["**Imidazole-containing drugs** (ketoconazole, cimetidine)","Bind tightly to the **P450 heme iron**","Reduce metabolism of endogenous substrates (testosterone) or co-administered drugs by **competitive inhibition**; reduced metabolism can lead to toxicity"],
          ["**Macrolide antibiotics** (troleandomycin, erythromycin and derivatives)","Metabolized by **CYP3A** to metabolites that complex the P450 heme iron","Enzyme rendered catalytically inactive; it is the ==intermediate metabolite==, not the parent drug, that inhibits"],
          ["**Chloramphenicol**","Metabolized by **CYP2B1** to a species that modifies the P450 protein","Enzyme inactivated"]
        ]},
        {t:"figure", slot:"m6-t5", label:"Table No. 5", caption:"Partial list of drugs that inhibit drug metabolism in humans.", describes:"Katzung table: inhibitor and the drug whose metabolism is inhibited. Allopurinol, chloramphenicol, isoniazid: antipyrine, dicumarol, probenecid, tolbutamide. Cimetidine: chlordiazepoxide, diazepam, warfarin. Disulfiram: antipyrine, ethanol, phenytoin, warfarin. Grapefruit juice: alprazolam, atorvastatin, cisapride, cyclosporine, midazolam, triazolam. Itraconazole and ketoconazole: many CYP3A4 substrates. Ritonavir, saquinavir, troleandomycin and others. Footnotes: some inhibitors act on several P450s; grapefruit furanocoumarins inactivate intestinal and liver CYP3A4 and inhibit P-glycoprotein efflux."},
        {t:"table", title:"Key rows of Table No. 5 (typed out)", fromFig:"m6-t5", head:["Inhibitor","Drugs whose metabolism is inhibited"], rows:[
          ["**Allopurinol, chloramphenicol, isoniazid**","Antipyrine, dicumarol, probenecid, tolbutamide"],
          ["**Cimetidine**","Chlordiazepoxide, diazepam, warfarin, others"],
          ["**Disulfiram**","Antipyrine, ethanol, phenytoin, warfarin"],
          ["**Grapefruit juice**","Alprazolam, atorvastatin, cisapride, cyclosporine, midazolam, triazolam"],
          ["**Ketoconazole**","Astemizole, cyclosporine, terfenadine"],
          ["**Ritonavir**","Amiodarone, cisapride, itraconazole, midazolam, triazolam"],
          ["**Troleandomycin**","Theophylline, methylprednisolone"]
        ]},
        {t:"list", items:[
          "**Isoniazid** is an enzyme inhibitor: consider its possible DDIs when prescribing to tuberculosis patients.",
          "**Cimetidine** has been withdrawn due to significant DDIs.",
          "**Ethanol** has two functions: it is either an enzyme inducer or an inhibitor."
        ]},
        {t:"table", title:"Ethanol: acute vs chronic", head:["Feature","Acute alcohol ingestion","Chronic alcohol ingestion"], rows:[
          ["Role","==Enzyme inhibitor==","==Enzyme inducer=="],
          ["Who","Occasional or naive drinkers","Chronic alcoholics"],
          ["CYPs","Inhibits **CYP3A4, CYP1A2, CYP2A6, CYP2E1**","Induces CYP450 activity"],
          ["Paracetamol","May be initially somewhat **protective** by competing for CYP2E1 and reducing NAPQI formation","Greater risk of toxicity in overdose: induced conversion of paracetamol to the toxic metabolite"]
        ]},
        {t:"head", text:"Questions from the lecture"},
        {t:"case", label:"Question", kind:"question", prompt:"A patient is a chronic smoker and taking paracetamol. What is the expected effect on the metabolism of acetaminophen catalyzed by CYP1A2?", answer:"Accelerated (induced) metabolism to the toxic metabolite, NAPQI."},
        {t:"case", label:"Question", kind:"question", prompt:"In poisoning or overdose cases, why is an H2 blocker preferred over omeprazole (proton-pump inhibitor)?", answer:"Omeprazole induces CYP1A2 activity; giving it in the background of an overdose hastens conversion of the drug into a more toxic compound."},
        {t:"case", label:"Question", kind:"question", prompt:"In the presence of phenobarbital with paracetamol, what is the expected effect?", answer:"Phenobarbital induces CYP3A4 activity, so there is accelerated metabolism to the toxic metabolite, NAPQI."},
        {t:"case", label:"Question", kind:"question", prompt:"A patient drinking grapefruit juice also takes paracetamol. What is the expected effect?", answer:"Grapefruit juice inhibits CYP3A4 activity, so there is decreased conversion to NAPQI."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does erythromycin inhibit CYP3A even though the parent drug is not the inhibitor? 2. Why is acute ethanol briefly protective in paracetamol overdose but chronic ethanol harmful?", answer:"1. CYP3A turns it into a metabolite that complexes the heme iron and inactivates the enzyme. 2. Acute ethanol competes for CYP2E1, so less NAPQI forms; chronic ethanol induces CYP450, so more NAPQI forms."}
      ]
    },
    {
      id: "m6-s7",
      title: "VII. Phase II: Conjugation",
      blocks: [
        {t:"list", items:[
          "Consists of **conjugation reactions** that convert substances into more polar, readily excretable products.",
          "Many Phase I metabolites are ==still too lipophilic== to be excreted.",
          "Conjugation with an **endogenous substrate** (glucuronic acid, sulfuric acid, acetic acid, or an amino acid) gives more polar, usually more water-soluble compounds that are often **therapeutically inactive**.",
          "The highly polar conjugates are excreted by the **kidneys** (renal elimination) or in the **bile** (hepatic elimination).",
          "Goal: convert Phase I metabolites into something more polar and water-soluble.",
          "Most Phase II reactions are catalyzed by ==transferase enzymes (transferases)==, while most Phase I reactions are catalyzed by CYP450. {MK}"
        ]},
        {t:"figure", slot:"m6-t7", label:"Table No. 7", caption:"Phase II reactions.", describes:"Katzung Table 4-3: type of conjugation, endogenous reactant, transferase and location, substrate types and examples, for glucuronidation, acetylation, glutathione conjugation, glycine conjugation, sulfation, methylation and water conjugation."},
        {t:"table", title:"Table No. 7 typed out", fromFig:"m6-t7", head:["Conjugation","Endogenous reactant","Transferase (location)","Examples"], rows:[
          ["**Glucuronidation**","UDP glucuronic acid (UDPGA)","UDP glucuronosyltransferase (microsomes)","Morphine, acetaminophen, diazepam, digitoxin, digoxin"],
          ["**Acetylation**","Acetyl-CoA","N-acetyltransferase (cytoplasm)","Sulfonamides, isoniazid, clonazepam, dapsone"],
          ["**Glutathione conjugation**","Glutathione (GSH)","GSH-S-transferase (cytoplasm, microsomes)","Acetaminophen, ethacrynic acid, bromobenzene"],
          ["**Glycine conjugation**","Glycine","Acyl-CoA glycinetransferase (mitochondria)","Salicylic acid, benzoic acid, nicotinic acid"],
          ["**Sulfation**","Phosphoadenosyl phosphosulfate (PAPS)","Sulfotransferase (cytoplasm)","Estrone, phenol, acetaminophen, methyldopa"],
          ["**Methylation**","S-adenosylmethionine (SAM)","Transmethylases (cytoplasm)","Dopamine, epinephrine, histamine, thiouracil"],
          ["**Water conjugation**","Water","Epoxide hydrolase (microsomes, cytoplasm)","Benzopyrene 7,8-epoxide, carbamazepine epoxide, leukotriene A4"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is Phase II needed after Phase I? 2. Why are Phase II products usually inactive and quickly excreted?", answer:"1. Many Phase I metabolites are still too lipophilic to be excreted. 2. Coupling to a large polar endogenous group (glucuronic acid, sulfate, glutathione) makes them water-soluble so the kidneys or bile remove them, and the conjugate usually no longer fits the drug's target."}
      ]
    },
    {
      id: "m6-s8",
      title: "VIII. Metabolism of Drugs to Toxic Products",
      blocks: [
        {t:"list", items:[
          "Metabolism is not always an innocuous event leading to detoxification and elimination; in certain situations drugs are converted to more toxic or more active compounds.",
          "Several compounds are transformed to **reactive intermediates** that are toxic to various organs."
        ]},
        {t:"head", text:"Example 1: Paracetamol (acetaminophen)"},
        {t:"list", items:[
          "==Top `1` leading cause of poisoning== in the country, due to its accessibility over the counter. {MK}",
          "**APAP** = paracetamol (N-acetyl-para-aminophenol)."
        ]},
        {t:"table", title:"Fate of a therapeutic dose of paracetamol", head:["Share","Pathway","Product"], rows:[
          ["`90%`","**Sulfation and glucuronidation** (Phase II): the major metabolic and therapeutic pathway","Polar, water-soluble, non-toxic conjugates"],
          ["`5%`","Eliminated **unchanged**","Paracetamol"],
          ["`5%`","**CYP2E1** (overlapping specificity with other CYP450s)","**NAPQI**, a toxic metabolite"]
        ]},
        {t:"list", items:[
          "Since NAPQI is present only in minute amounts, toxicity is not usually seen at therapeutic doses.",
          "Susceptible individuals with a **genetic polymorphism of CYP450** have enhanced susceptibility to NAPQI: enzymes are induced, more paracetamol is converted to the toxic metabolite, and the body can detoxify only a small amount.",
          "**Glutathione (GSH)** stored in the body acts on NAPQI via **glutathione transferase** (a Phase II reaction), forming the **paracetamol-glutathione conjugate**: non-toxic, polar, water-soluble.",
          "These conjugates are processed to **cysteine and mercapturate conjugates**, which are readily excretable, preventing toxicity in most patients. {OT}",
          "Phase I makes the toxic intermediate (NAPQI); Phase II converts it to a non-toxic, excretable metabolite. Net effect: NAPQI is detoxified.",
          "Sulfation and glucuronidation give immediately non-toxic sulfate and glucuronide conjugates."
        ]},
        {t:"flow", label:"Diagram 1", title:"Paracetamol overdose", nodes:[
          {t:"Excess paracetamol", sub:"Dose beyond therapeutic range"},
          {t:"Phase II saturated", sub:"Sulfation and glucuronidation reach enzyme saturation"},
          {t:"NAPQI formed", sub:"Via CYP3A4, CYP1A2, CYP2A6 and CYP2E1"},
          {t:"Glutathione overwhelmed", sub:"Conjugation cannot keep up"},
          {t:"Toxicity", sub:"NAPQI binds cell proteins"}
        ]},
        {t:"figure", slot:"m6-f4", label:"Figure No. 4", caption:"Metabolism of paracetamol.", describes:"APAP is sulfated by SULT1A1 (20 to 46%) to APAP sulfate and glucuronidated by UGT1A9/1A1/1A6 (40 to 67%) to APAP glucuronide. CYP2E1 (and CYP3A4, 2A6, 1A2) makes NAPQI: 5%, up to 50% in overdose. NAPQI is conjugated with glutathione to APAP-glutathione, APAP-cysteine and APAP mercapturate, or binds cell proteins forming protein adducts, causing toxicity. Red arrows show N-acetylcysteine (NAC) acting at several points: replenishing glutathione and cysteine, conjugating NAPQI directly, and reducing toxicity (Goldfrank's Toxicologic Emergencies, 11th ed.)."},
        {t:"note", label:"AI suggests", text:"The red arrows in Figure No. 4 are N-acetylcysteine, the antidote. It works by restoring glutathione stores so that NAPQI keeps being conjugated; the trans text does not mention the antidote."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is paracetamol safe at therapeutic doses but lethal in overdose? 2. Why does a patient with depleted glutathione get liver injury at a lower dose?", answer:"1. At therapeutic doses only about `5%` goes through CYP2E1 to NAPQI and glutathione conjugates all of it; in overdose sulfation and glucuronidation saturate, far more NAPQI is made, and glutathione runs out. 2. There is less glutathione to conjugate NAPQI, so free NAPQI binds cell proteins sooner."}
      ]
    },
    {
      id: "m6-s9",
      title: "IX. Methanol and Factors Affecting Biotransformation",
      blocks: [
        {t:"head", text:"Example 2: Methanol"},
        {t:"flow", label:"Diagram 2", title:"Methanol to formic acid", nodes:[
          {t:"Methanol", sub:"Ingested solvent"},
          {t:"Formaldehyde", sub:"Made by alcohol dehydrogenase"},
          {t:"Formic acid", sub:"Made by aldehyde dehydrogenase; more toxic than methanol"}
        ]},
        {t:"list", items:[
          "**Formic acid** is more toxic than methanol.",
          "It can deposit in the lens of the eyes, causing ==irreversible blindness==.",
          "It can also cause **acute kidney injury (AKI)**."
        ]},
        {t:"head", text:"Factors affecting biotransformation"},
        {t:"list", items:[
          "**Enzyme polymorphism**",
          "**Diet and environment**",
          "**Age and sex**"
        ]},
        {t:"head", text:"Enzyme polymorphism"},
        {t:"list", items:[
          "The trans describes it as an **autosomal recessive** trait.",
          "Genetic polymorphism of enzymes significantly influences **Phase I metabolism**, altering pharmacokinetics and the **magnitude or duration** of drug response.",
          "Three P450 genetic polymorphisms are named in the trans: debrisoquin-sparteine oxidation, aromatic (4)-hydroxylation, and genetic polymorphism of ==CYP2C9==.",
          "**CYP2C9** metabolizes **NSAIDs**; the polymorphism is common in many **Caucasians**. Their response to NSAIDs may be lower and need higher dosing to reach a therapeutic effect.",
          "Even at therapeutic doses, patients with CYP2C9 polymorphism may be at risk of **adverse drug reactions**, because the drug is predominantly metabolized by CYP2C9. {OT}",
          "A potential focus for **pharmacogenetics**: it explains why patients given the same dose, or who overdose on the same medication, respond differently."
        ]},
        {t:"note", label:"AI suggests", text:"Most CYP poor-metabolizer phenotypes are inherited in an autosomal recessive manner because two loss-of-function alleles are needed, which is what the trans line means; the trait itself is better described as polygenic variation in enzyme activity."},
        {t:"table", title:"Table No. 8 Examples of genetic polymorphisms in drug metabolism", head:["Defect","Enzyme","Drug (use)","Clinical consequence"], rows:[
          ["Oxidation","**CYP2D6**","Bufuralol (β-adrenoceptor blocker)","Exacerbation of β-blockade, nausea"],
          ["Oxidation","**CYP2D6**","Codeine (analgesic)","Reduced analgesia"],
          ["Oxidation","**CYP2D6**","Debrisoquine (antihypertensive)","Orthostatic hypotension"],
          ["Oxidation","**CYP2D6**","Nortriptyline (antidepressant)","Toxicity"],
          ["Oxidation","**Aldehyde dehydrogenase**","Ethanol (recreational drug)","Facial flushing, hypotension, tachycardia, nausea, vomiting"],
          ["N-acetylation","**N-acetyltransferase**","Hydralazine (antihypertensive)","Lupus erythematosus-like syndrome"],
          ["N-acetylation","**N-acetyltransferase**","Isoniazid (antitubercular)","Peripheral neuropathy"],
          ["Oxidation","**CYP2C19**","Mephenytoin (antiepileptic)","Overdose toxicity"],
          ["O-demethylation","**CYP2C19**","Omeprazole (proton pump inhibitor)","Increased therapeutic efficacy"],
          ["S-methylation","**Thiopurine methyltransferase (TPMT)**","Mercaptopurine (cancer chemotherapeutic)","Myelotoxicity"],
          ["Oxidation","**CYP2A6**","Nicotine (stimulant)","Lesser toxicity"]
        ]},
        {t:"note", label:"AI suggests", text:"The trans prints the first CYP2D6 drug as Dufuralol; the Katzung entry is bufuralol, a β-adrenoceptor blocker. The same row's consequence is printed as SS-blockade, which is β-blockade."},
        {t:"head", text:"Age and sex"},
        {t:"list", items:[
          "Metabolism is **lower in neonates and the elderly**.",
          "Many compounds show differences in metabolism **rates and routes** between males and females."
        ]},
        {t:"head", text:"Other factors affecting biotransformation by cytochrome P450"},
        {t:"table", title:"Other factors", head:["Factor","Effect"], rows:[
          ["**Diet and nutrition**","Starvation, low protein intake, mineral (Ca, Cu) and vitamin (A, C, E) deficiencies **depress** xenobiotic metabolism"],
          ["**Hormonal**","ACTH, growth hormone, thyroid hormone, glucocorticoids and anabolic steroids **enhance** xenobiotic metabolism by cytochrome P450"],
          ["**Pathological state**","Disease states alter absorption, distribution, metabolism and excretion; other diseases alter nutritional state and the rate of blood and oxygen delivery to the liver, influencing metabolic processes"]
        ]},
        {t:"table", title:"Diet and environmental factors", head:["Diet or exposure","Effect"], rows:[
          ["**Charcoal-broiled food and cruciferous vegetables**","Induce CYP1A"],
          ["**Grapefruit juice**","Inhibit CYP3A"],
          ["**Cigarette smoking**","Enzyme induction"],
          ["**Chemicals in tobacco smoke**","Inducer"],
          ["**Alcohol (in acute intake)**","Inducer (as printed in the trans table)"],
          ["**Pesticides and microplastics**","Induce CYP3A4"]
        ]},
        {t:"note", label:"AI suggests", text:"The diet table lists acute alcohol intake as an inducer, but the enzyme inhibition section of the same trans states that acute alcohol ingestion is an inhibitor and chronic ingestion is the inducer. Katzung agrees with the second version: follow acute = inhibitor, chronic = inducer."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does methanol cause blindness? 2. Why may a Caucasian patient with the CYP2C9 variant need a different NSAID dose? 3. Why is metabolism lower in neonates?", answer:"1. It is oxidized to formaldehyde and then formic acid, which deposits in the lens and damages the eye irreversibly, and can cause acute kidney injury. 2. CYP2C9 is the main NSAID-metabolizing enzyme; a variant changes the rate, so the response may be lower (needing higher doses) or adverse effects may appear at usual doses. 3. Their drug-metabolizing enzyme systems are immature."}
      ]
    },
    {
      id: "m6-s10",
      title: "X. Cellular Response to Xenobiotics",
      blocks: [
        {t:"figure", slot:"m6-f5", label:"Figure No. 5", caption:"Summary of biotransformation.", describes:"Xenobiotics enter Phase 1, giving a reactive metabolite. From the reactive metabolite, dashed arrows lead to drug effect, adverse drug effect and toxic effect; a solid arrow leads to Phase 2, which gives a non-toxic metabolite."},
        {t:"list", items:[
          "After exposure and intake, Phase 1 may convert the drug into a **reactive metabolite**, responsible for its drug effect, adverse effect and toxic effect.",
          "**Phase 2** converts these metabolites into non-toxic, polar substances that are readily excretable."
        ]},
        {t:"figure", slot:"m6-f6", label:"Figure No. 6", caption:"Possible fates after biotransformation.", describes:"A xenobiotic is acted on by cytochrome P450 to form a reactive metabolite, which GSH S-transferase or epoxide hydrolase can convert to a non-toxic metabolite. Otherwise the reactive metabolite binds covalently to macromolecules, leading to cell injury, hapten formation (then antibody production and cell injury), or mutation and cancer."},
        {t:"head", text:"Effects of covalent binding of reactive metabolites to macromolecules"},
        {t:"list", items:[
          "Xenobiotics (drugs or chemicals) are metabolized by **cytochrome P450** into reactive metabolites.",
          "**Phase II** usually converts these into non-toxic, polar, readily excretable forms.",
          "In **chronic exposure**, reactive metabolites may predispose cells to injury; may cause **hapten formation**, leading to antibody production and immune-mediated cell injury; and can induce **cellular mutations**, raising cancer risk.",
          "**Clinical relevance**: in patients with cancer, cellular injury or end-organ damage, evaluation should include exposure to drugs or chemicals, and alterations in drug metabolism pathways that may have contributed.",
          "Biotransformation from active to inactive forms is ==not always protective==; metabolic products may predispose to cancer, mutations or organ damage, especially with chronic or repeated exposure."
        ]},
        {t:"figure", slot:"m6-f7", label:"Figure No. 7", caption:"Binding of NAPQI to macromolecules.", describes:"APAP is conjugated to APAP-glucuronide and APAP-sulfate, or converted by CYP2E1, CYP1A2 and CYP3A4 to NAPQI, which GSH converts to APAP-GSH. NAPQI-protein adducts inhibit autophagy and act on the mitochondrion: oxidative and nitrosative stress, superoxide and peroxynitrite, nitrated SOD2, JNK activation through ASK-1 and MLK3, MPT induction, falling ATP production and loss of membrane potential, release of endonuclease G and AIF, DNA fragmentation in the nucleus, and cell death; mitophagy is also inhibited."},
        {t:"ai", title:"Foundation: how NAPQI actually kills the hepatocyte", items:[
          {p:"From the trans: NAPQI binds cell proteins, forming adducts, and causes toxicity; Figure No. 7 shows the detail. The rest of this box is an AI explanation of the figure."},
          {p:"Once glutathione is gone, NAPQI binds cysteine groups on mitochondrial proteins. The damaged mitochondrion makes superoxide, which meets nitric oxide to give peroxynitrite, and the antioxidant enzyme SOD2 is itself nitrated and disabled. This oxidative stress activates the JNK pathway, JNK moves to the mitochondrion, and the mitochondrial permeability transition pore opens. ATP production collapses, the membrane potential is lost, and endonuclease G and AIF escape to the nucleus and fragment DNA, so the cell dies by necrosis."},
          {trick:"No glutathione, adducts; adducts, mitochondria; dead mitochondria, dead hepatocyte.", label:"Memory trick"}
        ]},
        {t:"note", label:"Links to", text:"PHARM20 M4 Pharmacokinetics covers first-pass metabolism and clearance, which this module explains at the enzyme level; MED20 and PATHO20 use acetaminophen hepatotoxicity as the model of centrilobular liver necrosis."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can a drug metabolite cause an immune reaction? 2. Why can chronic exposure to a xenobiotic raise cancer risk?", answer:"1. The reactive metabolite binds covalently to a host protein, forming a hapten; the altered protein is seen as foreign, antibodies are produced and immune-mediated cell injury follows. 2. Reactive metabolites bind DNA and cause mutations, which accumulate with repeated exposure."}
      ]
    },
    {
      id: "m6-s11",
      title: "XI. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "Xenobiotic → anything foreign to the body, not necessarily toxic; the liver is the main site of metabolism.",
          "Phase I (oxidation, reduction, hydrolysis) changes activity and leaves the product often still lipophilic; Phase II (conjugation by transferases) makes it water-soluble and excretable.",
          "Prodrugs are activated by Phase I: enalapril → enalaprilat, prednisone → prednisolone, codeine → morphine, malathion → malaoxon.",
          "CYP450 is a hemoprotein of the smooth ER, needs NADPH, peaks at `450 nm` with CO, and does about `75%` of clinically relevant Phase I metabolism.",
          "Shares: CYP3A4 `30%`, CYP2C9 `20%`, CYP1A2 `15%`, CYP2E1 `10%`, CYP2D6 `5%`, CYP2A6 `4%`, CYP2B6 `1%`; CYP3A4 handles over `50%` of prescription drugs.",
          "Inducers (rifampin, phenobarbital, phenytoin, carbamazepine, St John's wort, smoking) lower drug effect but raise toxic-metabolite formation; inhibitors (ketoconazole, cimetidine, macrolides, isoniazid, grapefruit juice) raise drug levels.",
          "Ethanol: acute = inhibitor (protective in paracetamol overdose), chronic = inducer (greater NAPQI and toxicity).",
          "Paracetamol: `90%` sulfation and glucuronidation, `5%` unchanged, `5%` CYP2E1 → NAPQI, detoxified by glutathione; overdose saturates Phase II and depletes glutathione, so NAPQI binds proteins."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Xenobiotics",
    "Xenos + bios → foreign to life, not necessarily toxic",
    "Sources → drugs, food additives, man-made chemicals, natural products, solvents, pesticides, pollutants",
    "Routes → lungs (nicotine), skin (cosmetics), ingestion (most), environment",
    "Liver = main organ of metabolism",
    "Not metabolized → bioaccumulation → toxicity",
    "Faster metabolism → therapeutic failure",
    "Inhibited metabolism → accumulation → toxicity",
    "## II. Biotransformation",
    "Phase I → change biological activity",
    "Phase II → make water-soluble",
    "At least `30` enzyme systems",
    "Prodrug → enalapril → enalaprilat, prednisone → prednisolone",
    "Bacampicillin → ampicillin, levodopa → dopamine, codeine → morphine",
    "Malathion → malaoxon (more toxic) via CYP450",
    "Phase I product often still lipophilic",
    "Batch 2028 → decreased clearance and metabolism raises drug concentration",
    "## III. Phase I enzymes",
    "Phase I unmasks –OH, –SH, –NH2",
    "FMO → `6` families, FMO3 most abundant, liver",
    "FMO substrates → nicotine, cimetidine, ranitidine, clozapine, itopride",
    "FMO not readily induced or inhibited → few DDIs",
    "Epoxide hydrolase → soluble (cytosol) and microsomal (ER), handles carbamazepine",
    "## IV. Cytochrome P450",
    "CYP450 → hemoprotein, smooth ER, NADPH, `450 nm` peak with CO",
    "More than `150` isoforms in `12` gene families, phosphatidylcholine major lipid",
    "About `75%` of clinically relevant Phase I metabolism",
    "CYP3A4 `30%`, CYP2C9 `20%`, CYP1A2 `15%`, CYP2E1 `10%`",
    "CYP2D6 `5%`, CYP2A6 `4%`, CYP2B6 `1%`",
    "CYP3A4 → over `50%` of prescription drugs",
    "CYP3A4 substrates → ethinyl estradiol, loperamide, prednisone, prednisolone, ebastine, amlodipine",
    "CYP2B6 polymorphism common in Caucasians",
    "## V. Enzyme induction",
    "Induction → more synthesis or less degradation → faster metabolism → weaker effect",
    "But reactive metabolites → induction worsens toxicity",
    "Benzo[a]pyrene, PAH, charcoal-broiled meat, PCB, dioxin → induce CYP1A",
    "Rifampin → warfarin, oral contraceptives, prednisone, quinidine",
    "Phenobarbital, phenytoin, carbamazepine, St John's wort, ritonavir → midazolam",
    "## VI. Enzyme inhibition",
    "Ketoconazole and cimetidine → bind P450 heme iron, competitive inhibition",
    "Macrolides → metabolite complexes heme iron (CYP3A)",
    "Chloramphenicol → CYP2B1 modifies P450 protein",
    "Isoniazid inhibitor, cimetidine withdrawn for DDIs",
    "Acute ethanol → inhibitor, chronic ethanol → inducer",
    "Smoker + paracetamol → CYP1A2 induced → more NAPQI",
    "Omeprazole induces CYP1A2 → H2 blocker preferred in overdose",
    "Grapefruit juice inhibits CYP3A4 → less NAPQI",
    "## VII. Phase II",
    "Phase II → transferase enzymes, Phase I → CYP450",
    "Conjugates with glucuronic acid, sulfuric acid, acetic acid, amino acids",
    "Excreted by kidneys (renal) or bile (hepatic)",
    "Glucuronidation UDPGA, acetylation acetyl-CoA, sulfation PAPS, methylation SAM",
    "## VIII. Toxic products",
    "Paracetamol = top cause of poisoning, APAP = N-acetyl-para-aminophenol",
    "`90%` sulfation and glucuronidation, `5%` unchanged, `5%` CYP2E1 → NAPQI",
    "Glutathione transferase → APAP-GSH, cysteine and mercapturate conjugates",
    "Overdose → Phase II saturated → NAPQI via CYP3A4, 1A2, 2A6, 2E1",
    "## IX. Methanol and factors",
    "Methanol → formaldehyde (alcohol dehydrogenase) → formic acid (aldehyde dehydrogenase)",
    "Formic acid → blindness, acute kidney injury",
    "Polymorphisms → debrisoquin-sparteine oxidation, aromatic 4-hydroxylation, CYP2C9",
    "CYP2C9 → NSAIDs, common in Caucasians",
    "CYP2D6 → bufuralol, codeine, debrisoquine, nortriptyline",
    "NAT → hydralazine lupus, isoniazid neuropathy",
    "TPMT → mercaptopurine myelotoxicity",
    "ALDH → ethanol flushing, CYP2C19 → mephenytoin and omeprazole, CYP2A6 → nicotine",
    "Neonates and elderly → lower metabolism",
    "Starvation and deficiencies depress metabolism",
    "ACTH, GH, thyroid, glucocorticoids, anabolic steroids enhance it",
    "## X. Cellular response",
    "Reactive metabolite → cell injury, hapten → antibody, mutation → cancer",
    "## Commonly confused",
    "Phase I vs Phase II → change activity vs make water-soluble",
    "Inducer vs inhibitor → faster metabolism vs slower metabolism",
    "Acute vs chronic ethanol → inhibitor vs inducer",
    "Prodrug vs toxic activation → enalapril vs malathion",
    "FMO vs CYP450 → not inducible vs inducible",
    "Soluble vs microsomal epoxide hydrolase → cytosol vs ER membrane",
    "CYP2C9 vs CYP2C19 → NSAIDs vs mephenytoin and omeprazole",
    "NAT vs TPMT → hydralazine and isoniazid vs mercaptopurine"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"The word xenobiotic comes from roots meaning:", lvl:1, opts:["Poison and cell", "Outside and liver", "Stranger and enzyme", "Foreign and life"], a:3, r:"Xenos = stranger or foreign, bios = life. (Sec. I)"},
      {q:"Which statement about xenobiotics is correct?", lvl:1, opts:["They are not necessarily toxic", "They are always toxic to the body", "They are produced only by industry", "They are always metabolized by the kidney"], a:0, r:"A xenobiotic is anything foreign to the normal human system, not necessarily toxic. (Sec. I)"},
      {q:"Which is given as a solvent xenobiotic in the trans?", lvl:1, opts:["Ascorbic acid", "Loperamide", "Kerosene", "Phosphatidylcholine"], a:2, r:"Solvents: kerosene, gasoline, ethanol, methanol. (Sec. I)"},
      {q:"Nicotine is an example of exposure across the:", lvl:1, opts:["Skin", "Lungs", "Gut", "Placenta"], a:1, r:"Routes of exposure: lungs (nicotine), skin (cosmetics), ingestion, environment. (Sec. I)"},
      {q:"The main organ of xenobiotic metabolism is the:", lvl:1, opts:["Kidney", "Liver", "Lung", "Spleen"], a:1, r:"Most metabolic processes occur in the liver. (Sec. I)"},
      {q:"A drug that is not converted into a water-soluble form will:", lvl:2, opts:["Be excreted unchanged in the bile", "Be stored harmlessly in muscle", "Lose affinity for its receptor", "Bioaccumulate and cause toxicity"], a:3, r:"Failure of biotransformation leads to bioaccumulation and toxicity. (Sec. I)"},
      {q:"Early or increased metabolism of a drug before it acts leads to:", lvl:2, opts:["Toxic accumulation", "Hapten formation", "Therapeutic failure", "Zero-order kinetics"], a:2, r:"Increased metabolism before the drug produces its effect leads to therapeutic failure. (Sec. I)"},
      {q:"Risk assessment evaluates all of the following except:", lvl:2, opts:["Exposure duration", "Amount of exposure", "Brand name of the product", "Probability of toxic effects"], a:2, r:"Risk assessment evaluates exposure duration, amount and probability of toxic effects. (Sec. I)"},
      {q:"Biotransformation is also called:", lvl:1, opts:["Enterohepatic recycling", "Renal clearance", "First-pass absorption", "Xenobiotic metabolism"], a:3, r:"Biotransformation is also called xenobiotic metabolism. (Sec. II)"},
      {q:"About how many enzyme systems catalyze xenobiotic metabolism?", lvl:1, opts:["About `5`", "Exactly `12`", "At least `30`", "More than `150`"], a:2, r:"At least `30` different enzyme systems. (Sec. II)"},
      {q:"The aim of Phase I is to:", lvl:1, opts:["Make the substance immediately water-soluble", "Conjugate the substance with glucuronic acid", "Bind the substance tightly to plasma protein", "Change the biological activity of the substance"], a:3, r:"Phase I alters the chemical to change its biological effects. (Sec. II)"},
      {q:"Which is a Phase II reaction?", lvl:1, opts:["Glucuronidation", "Aromatic hydroxylation", "Epoxidation", "Deamination"], a:0, r:"Phase II: glucuronidation, sulfation, acetylation, glutathione conjugation. (Sec. II)"},
      {q:"Enalapril is converted to enalaprilat. Enalapril is therefore a:", lvl:1, opts:["Procarcinogen", "Prodrug", "Competitive inhibitor", "Conjugate"], a:1, r:"Prodrugs are inactive compounds converted to an active form. (Sec. II)"},
      {q:"Which pair is a prodrug and its active form?", lvl:1, opts:["Prednisone and prednisolone", "Morphine and codeine", "Malaoxon and malathion", "Ampicillin and bacampicillin"], a:0, r:"Prednisone (inactive) becomes prednisolone (active). (Sec. II)"},
      {q:"Malathion is converted by cytochrome P450 to:", lvl:1, opts:["Malaoxon", "Formic acid", "NAPQI", "Mercapturate"], a:0, r:"Malathion is metabolized to malaoxon, which is more toxic. (Sec. II)"},
      {q:"Codeine is converted to which active compound?", lvl:1, opts:["Naloxone", "Fentanyl", "Meperidine", "Morphine"], a:3, r:"Codeine becomes morphine. (Sec. II)"},
      {q:"Why do Phase I products often need Phase II?", lvl:2, opts:["They are too polar to be absorbed", "They are bound irreversibly to CYP450", "They are still too lipophilic to excrete", "They cannot reach the kidney"], a:2, r:"Many Phase I metabolites are still too lipophilic to be excreted. (Sec. II)"},
      {q:"In the Batch 2028 question, a decrease in what raises the drug's concentration?", lvl:1, opts:["Absorption and distribution", "Protein binding and volume", "Potency and efficacy", "Clearance and metabolism"], a:3, r:"A decrease in clearance and metabolism raises drug concentration. (Sec. II)"},
      {q:"Phase I reactions introduce or unmask which groups?", lvl:1, opts:["–CH3, –CF3, –CN", "–OH, –SH, –NH2", "Acetyl and glucuronide", "Sulfate and glutathione"], a:1, r:"Phase I introduces or unmasks polar groups such as –OH, –SH and –NH2. (Sec. III)"},
      {q:"Phase I is mostly catalyzed by the:", lvl:1, opts:["Microsomal mixed-function oxidase system", "Mitochondrial electron transport chain", "Cytosolic transferase system", "Lysosomal hydrolase system"], a:0, r:"Phase I is mostly catalyzed by the microsomal mixed-function oxidase (CYP450) system. (Sec. III)"},
      {q:"Which gene families contain most drug-metabolizing enzymes?", lvl:1, opts:["CYP1, CYP2 and CYP3", "CYP4, CYP5 and CYP6", "CYP7, CYP8 and CYP9", "CYP10, CYP11 and CYP12"], a:0, r:"Most drug-metabolizing enzymes are in CYP1, CYP2 and CYP3. (Sec. III)"},
      {q:"How many families of flavin-containing monooxygenase are there?", lvl:1, opts:["`3`", "`12`", "`150`", "`6`"], a:3, r:"FMO has `6` families; FMO3 is the most abundant. (Sec. III)"},
      {q:"Which FMO isoform is the most abundant?", lvl:1, opts:["FMO1", "FMO3", "FMO5", "FMO6"], a:1, r:"FMO3 is the most abundant. (Sec. III)"},
      {q:"Why is FMO less involved in drug-drug interactions?", lvl:2, opts:["It is not readily inhibited or induced", "It is found only in the kidney", "It has no substrates in common with CYP450", "It is destroyed by first-pass metabolism"], a:0, r:"FMO is not readily inhibited or induced. (Sec. III)"},
      {q:"Which drug is metabolized by FMO in the trans?", lvl:1, opts:["Carbamazepine", "Clozapine", "Amlodipine", "Warfarin"], a:1, r:"FMO metabolizes nicotine, cimetidine, ranitidine, clozapine and itopride. (Sec. III)"},
      {q:"Soluble epoxide hydrolase is found in the:", lvl:1, opts:["Endoplasmic reticulum membrane", "Mitochondrial matrix", "Nucleus", "Cytosol"], a:3, r:"Soluble EH is in the cytosol; microsomal EH is in the ER membrane. (Sec. III)"},
      {q:"Which drug is metabolized by epoxide hydrolase?", lvl:1, opts:["Itopride", "Loperamide", "Carbamazepine", "Methadone"], a:2, r:"Epoxide hydrolase metabolizes carbamazepine. (Sec. III)"},
      {q:"The role of epoxide hydrolase is:", lvl:2, opts:["Activating prodrugs before absorption", "Deactivating toxic metabolites made by CYPs", "Conjugating drugs with glucuronic acid", "Transporting drugs out of the cell"], a:1, r:"EH deactivates potentially toxic metabolites generated by CYPs. (Sec. III)"},
      {q:"CYP450 is responsible for about what share of clinically relevant Phase I metabolism?", lvl:1, opts:["`75%`", "`30%`", "`50%`", "`15%`"], a:0, r:"About `75%` of clinically relevant Phase I metabolism. (Sec. IV)"},
      {q:"How many CYP isoforms have been identified?", lvl:1, opts:["About `30`", "Exactly `12`", "About `75`", "More than `150`"], a:3, r:"More than `150` isoforms have been identified. (Sec. IV)"},
      {q:"CYP450 shows a strong absorption peak at `450 nm` when bound to:", lvl:1, opts:["Oxygen", "NADPH", "Phosphatidylcholine", "Carbon monoxide"], a:3, r:"The heme gives the strong `450 nm` peak with CO. (Sec. IV)"},
      {q:"CYP450 is located mainly in the membranes of the:", lvl:1, opts:["Rough endoplasmic reticulum", "Smooth endoplasmic reticulum", "Golgi apparatus", "Plasma membrane"], a:1, r:"Present mainly in the membranes of the smooth ER. (Sec. IV)"},
      {q:"Which cofactor does CYP450 require?", lvl:1, opts:["FADH2", "Acetyl-CoA", "SAM", "NADPH"], a:3, r:"CYP450 is NADPH-requiring. (Sec. IV)"},
      {q:"The major lipid component of the ER in the CYP system is:", lvl:1, opts:["Sphingomyelin", "Cholesterol ester", "Cardiolipin", "Phosphatidylcholine"], a:3, r:"Phosphatidylcholine is the major lipid in the ER. (Sec. IV)"},
      {q:"Which isoform accounts for `30%` of drug metabolism?", lvl:1, opts:["CYP3A4", "CYP2C9", "CYP1A2", "CYP2E1"], a:0, r:"CYP3A4 `30%`, CYP2C9 `20%`, CYP1A2 `15%`, CYP2E1 `10%`. (Sec. IV)"},
      {q:"Which isoform accounts for `20%` of drug metabolism?", lvl:1, opts:["CYP2C9", "CYP2D6", "CYP2A6", "CYP2B6"], a:0, r:"CYP2C9 accounts for `20%`. (Sec. IV)"},
      {q:"Which isoform accounts for the smallest share, `1%`?", lvl:1, opts:["CYP2B6", "CYP2A6", "CYP2D6", "CYP2E1"], a:0, r:"CYP2B6 `1%`, CYP2A6 `4%`, CYP2D6 `5%`, CYP2E1 `10%`. (Sec. IV)"},
      {q:"Polymorphism of which isoform is common in Caucasians per the trans?", lvl:1, opts:["CYP3A4", "CYP2B6", "CYP1A2", "CYP2E1"], a:1, r:"Many Americans (Caucasians) have a CYP2B6 polymorphism. (Sec. IV)"},
      {q:"CYP3A4 metabolizes what share of prescription drugs metabolized in the liver?", lvl:1, opts:["About `15%`", "Over `50%`", "About `30%`", "About `75%`"], a:1, r:"CYP3A4 handles over `50%` of prescription drugs metabolized in the liver. (Sec. IV)"},
      {q:"Which is a CYP3A4 substrate named in the trans?", lvl:1, opts:["Clozapine", "Itopride", "Amlodipine", "Hydralazine"], a:2, r:"CYP3A4 substrates: ethinyl estradiol, loperamide, prednisolone, prednisone, ebastine, amlodipine. (Sec. IV)"},
      {q:"Which reaction is CYP450-independent in Table No. 2?", lvl:1, opts:["Hydrolysis", "Epoxidation", "Aromatic hydroxylation", "N-dealkylation"], a:0, r:"CYP-independent: flavine monooxygenase, amine oxidases, dehydrogenation, reduction, hydrolysis. (Sec. IV)"},
      {q:"In the CYP table, an inducer is a substance that:", lvl:1, opts:["Delays the metabolism of substrates via CYP", "Is metabolized by the enzyme as a substrate", "Binds the heme iron and inactivates the enzyme", "Enhances the activity of a specific isoform"], a:3, r:"Inducers stimulate or enhance the activity of a specific isoform. (Sec. IV)"},
      {q:"Enzyme induction raises CYP450 expression by:", lvl:2, opts:["Enhancing synthesis or reducing degradation", "Increasing renal clearance of the enzyme", "Blocking the heme iron", "Promoting hapten formation"], a:0, r:"Induction enhances the rate of synthesis or reduces the rate of degradation. (Sec. V)"},
      {q:"The usual consequence of enzyme induction for a co-administered substrate is:", lvl:2, opts:["Increased pharmacological action", "Decreased pharmacological action", "No change in action", "Immediate hypersensitivity"], a:1, r:"Accelerated metabolism decreases the pharmacological action of the substrate. (Sec. V)"},
      {q:"Induction is dangerous for drugs that are transformed to:", lvl:2, opts:["Reactive metabolites", "Inactive conjugates", "Plasma protein complexes", "Renally excreted salts"], a:0, r:"For drugs transformed to reactive metabolites, induction may exacerbate metabolite-mediated toxicity. (Sec. V)"},
      {q:"Benzo[a]pyrene in tobacco smoke induces which enzyme family?", lvl:1, opts:["CYP2D", "CYP3A", "CYP1A", "CYP2C"], a:2, r:"Benzo[a]pyrene, charcoal-broiled meat, PCB and dioxin induce CYP1A. (Sec. V)"},
      {q:"Polychlorinated biphenyls (PCB) are used as:", lvl:1, opts:["Food preservatives and colorants", "Insulating material and plasticizers", "Topical antiseptics for wounds", "Inhaled anesthetics in surgery"], a:1, r:"PCB are insulating material and plasticizers. (Sec. V)"},
      {q:"Whose metabolism does benzo[a]pyrene enhance in Table No. X?", lvl:1, opts:["Warfarin", "Midazolam", "Digitoxin", "Theophylline"], a:3, r:"Benzo[a]pyrene enhances theophylline metabolism. (Sec. V)"},
      {q:"Ritonavir enhances the metabolism of which drug in Table No. X?", lvl:1, opts:["Theophylline", "Warfarin", "Midazolam", "Cortisol"], a:2, r:"Ritonavir and midazolam. (Sec. V)"},
      {q:"Which herbal product is listed as an inducer?", lvl:1, opts:["Ginkgo biloba", "St. John's wort", "Echinacea", "Valerian root"], a:1, r:"St. John's wort induces metabolism of alprazolam, cyclosporine, digoxin and others. (Sec. V)"},
      {q:"Rifampin enhances the metabolism of all of the following except:", lvl:2, opts:["Oral contraceptives", "Prednisone", "Theophylline", "Propranolol"], a:2, r:"Theophylline is in the phenytoin row; rifampin covers oral contraceptives, prednisone, propranolol and others. (Sec. V)"},
      {q:"Ketoconazole and cimetidine inhibit CYP450 by:", lvl:2, opts:["Destroying the apoprotein", "Binding tightly to the heme iron", "Blocking NADPH supply", "Preventing gene transcription"], a:1, r:"Imidazole-containing drugs bind tightly to the P450 heme iron. (Sec. VI)"},
      {q:"With macrolides, what inhibits CYP450?", lvl:2, opts:["The parent drug", "The bacterial ribosome", "The intermediate metabolite", "The heme-free apoprotein"], a:2, r:"It is the intermediate metabolite, not the parent drug, that complexes the heme iron. (Sec. VI)"},
      {q:"Chloramphenicol is metabolized by which isoform to an inactivating species?", lvl:1, opts:["CYP3A4", "CYP1A2", "CYP2B1", "CYP2E1"], a:2, r:"Chloramphenicol is metabolized by CYP2B1 to a species that modifies the P450 protein. (Sec. VI)"},
      {q:"Which antitubercular drug is an enzyme inhibitor?", lvl:1, opts:["Rifampin", "Ethambutol", "Pyrazinamide", "Isoniazid"], a:3, r:"Isoniazid is an enzyme inhibitor; rifampin is an inducer. (Sec. VI)"},
      {q:"Cimetidine has been withdrawn mainly because of:", lvl:1, opts:["Significant drug-to-drug interactions", "Irreversible renal failure in the elderly", "Aplastic anemia after prolonged use", "QT prolongation and sudden death"], a:0, r:"Cimetidine was withdrawn due to significant DDIs. (Sec. VI)"},
      {q:"Acute alcohol ingestion acts as an enzyme:", lvl:1, opts:["Inducer", "Substrate only", "Inhibitor", "Transferase"], a:2, r:"Acute = inhibitor; chronic = inducer. (Sec. VI)"},
      {q:"Chronic alcoholics who overdose on paracetamol are at greater risk because:", lvl:2, opts:["Glucuronidation is blocked", "Paracetamol absorption rises", "Renal excretion stops", "CYP450 activity is induced"], a:3, r:"Chronic ingestion induces CYP450, increasing conversion to the toxic metabolite. (Sec. VI)"},
      {q:"Acute ethanol may be somewhat protective in paracetamol overdose because it:", lvl:2, opts:["Induces glucuronidation", "Competes for CYP2E1", "Blocks gastric absorption", "Raises glutathione synthesis"], a:1, r:"Acute ethanol competes for CYP2E1 and reduces NAPQI formation. (Sec. VI)"},
      {q:"A chronic smoker taking paracetamol has:", lvl:2, opts:["Decreased metabolism via CYP1A2", "No change in paracetamol handling", "Accelerated metabolism to NAPQI via CYP1A2", "Increased renal excretion unchanged"], a:2, r:"Smoking induces CYP1A2, accelerating conversion to NAPQI. (Sec. VI)"},
      {q:"Why is an H2 blocker preferred over omeprazole in overdose cases?", lvl:2, opts:["Omeprazole inhibits CYP1A2", "H2 blockers are antidotes", "Omeprazole blocks absorption of the antidote", "Omeprazole induces CYP1A2"], a:3, r:"Omeprazole induces CYP1A2 and hastens conversion to the more toxic compound. (Sec. VI)"},
      {q:"Grapefruit juice with paracetamol gives:", lvl:2, opts:["Increased conversion to NAPQI", "Faster renal clearance", "No effect on CYP3A4", "Decreased conversion to NAPQI"], a:3, r:"Grapefruit juice inhibits CYP3A4, so there is decreased conversion to NAPQI. (Sec. VI)"},
      {q:"Most Phase II reactions are catalyzed by:", lvl:1, opts:["Cytochrome P450 isoforms", "Amine oxidases of the liver", "Alcohol dehydrogenases", "Transferase enzymes"], a:3, r:"Most Phase II reactions are catalyzed by transferases; Phase I by CYP450. (Sec. VII)"},
      {q:"Phase II conjugates are excreted by the kidneys or in the:", lvl:1, opts:["Bile", "Sweat", "Saliva", "Tears"], a:0, r:"Excreted by the kidneys (renal) or in the bile (hepatic). (Sec. VII)"},
      {q:"Which endogenous reactant is used in glucuronidation?", lvl:1, opts:["Acetyl coenzyme A", "Phosphoadenosyl phosphosulfate", "UDP glucuronic acid", "S-adenosylmethionine"], a:2, r:"Glucuronidation uses UDP glucuronic acid (UDPGA). (Sec. VII)"},
      {q:"Sulfation uses which endogenous reactant?", lvl:1, opts:["UDPGA", "Glutathione", "PAPS", "Glycine"], a:2, r:"Sulfation uses phosphoadenosyl phosphosulfate (PAPS). (Sec. VII)"},
      {q:"Methylation uses which cofactor?", lvl:1, opts:["Acetyl coenzyme A", "S-adenosylmethionine", "Reduced glutathione", "UDP glucuronic acid"], a:1, r:"Methylation uses SAM. (Sec. VII)"},
      {q:"N-acetyltransferase is located in the:", lvl:1, opts:["Microsomes", "Mitochondria", "Cytoplasm", "Nucleus"], a:2, r:"N-acetyltransferase is a cytoplasmic enzyme. (Sec. VII)"},
      {q:"Acyl-CoA glycinetransferase is found in the:", lvl:1, opts:["Cytoplasm", "Microsomes", "Mitochondria", "Lysosomes"], a:2, r:"Glycine conjugation uses acyl-CoA glycinetransferase in the mitochondria. (Sec. VII)"},
      {q:"APAP stands for:", lvl:1, opts:["N-acetyl-para-aminophenol", "N-acetyl-para-aminopyrine", "Acetyl-phospho-aminophenol", "Amino-para-acetylphenol"], a:0, r:"APAP is paracetamol, N-acetyl-para-aminophenol. (Sec. VIII)"},
      {q:"Paracetamol is described in the trans as the:", lvl:1, opts:["Least toxic analgesic available", "Top leading cause of poisoning in the country", "Only drug needing Phase II", "Most common cause of renal failure"], a:1, r:"Top `1` leading cause of poisoning due to accessibility. (Sec. VIII)"},
      {q:"What share of a therapeutic dose of paracetamol undergoes sulfation and glucuronidation?", lvl:1, opts:["`50%`", "`90%`", "`5%`", "`75%`"], a:1, r:"`90%` sulfation and glucuronidation, `5%` unchanged, `5%` CYP2E1. (Sec. VIII)"},
      {q:"Which isoform converts paracetamol to NAPQI at therapeutic doses?", lvl:1, opts:["CYP2E1", "CYP2D6", "CYP2C9", "CYP2B6"], a:0, r:"`5%` is metabolized by CYP2E1 to NAPQI. (Sec. VIII)"},
      {q:"Which conjugates are formed when glutathione acts on NAPQI?", lvl:1, opts:["Cysteine and mercapturate conjugates", "Glucuronide and sulfate conjugates", "Acetyl and methyl conjugates", "Glycine and taurine conjugates"], a:0, r:"The paracetamol-glutathione conjugate gives cysteine and mercapturate conjugates. (Sec. VIII)"},
      {q:"In paracetamol overdose, which isoforms also make NAPQI?", lvl:2, opts:["CYP2D6, CYP2C9 and CYP2B6", "FMO3 and epoxide hydrolase", "CYP3A4, CYP1A2, CYP2A6 and CYP2E1", "Only CYP2E1"], a:2, r:"In overdose, excess paracetamol is converted via CYP3A4, CYP1A2, CYP2A6 and CYP2E1. (Sec. VIII)"},
      {q:"Why is toxicity uncommon at therapeutic doses of paracetamol?", lvl:2, opts:["Only a minute amount of NAPQI is formed", "NAPQI is not toxic at any dose", "The kidney excretes NAPQI directly", "Paracetamol does not reach the liver"], a:0, r:"The toxic metabolite is present only in minute amounts. (Sec. VIII)"},
      {q:"Methanol is first converted to formaldehyde by:", lvl:1, opts:["Aldehyde dehydrogenase", "CYP2E1", "Epoxide hydrolase", "Alcohol dehydrogenase"], a:3, r:"Alcohol dehydrogenase makes formaldehyde; aldehyde dehydrogenase makes formic acid. (Sec. IX)"},
      {q:"The most toxic product of methanol metabolism is:", lvl:1, opts:["Formic acid", "Formaldehyde", "Methanol itself", "Acetate"], a:0, r:"Formic acid is more toxic than methanol. (Sec. IX)"},
      {q:"Formic acid deposits in the lens of the eye, causing:", lvl:1, opts:["Transient blurring", "Irreversible blindness", "Color blindness only", "Night blindness"], a:1, r:"It causes irreversible blindness and can cause acute kidney injury. (Sec. IX)"},
      {q:"Which is one of the three P450 genetic polymorphisms listed?", lvl:1, opts:["Glucuronidation of morphine", "Acetylation of sulfonamides", "Debrisoquin-sparteine oxidation", "Methylation of dopamine"], a:2, r:"Debrisoquin-sparteine oxidation, aromatic 4-hydroxylation and CYP2C9 polymorphism. (Sec. IX)"},
      {q:"CYP2C9 is responsible for metabolizing:", lvl:1, opts:["NSAIDs", "Macrolides", "Opioids", "Aminoglycosides"], a:0, r:"CYP2C9 metabolizes NSAIDs; the polymorphism is common in Caucasians. (Sec. IX)"},
      {q:"Polymorphic acetylation of hydralazine can cause:", lvl:1, opts:["Peripheral neuropathy of the feet", "Lupus erythematosus-like syndrome", "Myelotoxicity with neutropenia", "Orthostatic hypotension on standing"], a:1, r:"N-acetyltransferase and hydralazine give a lupus-like syndrome. (Sec. IX)"},
      {q:"Slow acetylation of isoniazid leads to:", lvl:1, opts:["Facial flushing", "Reduced analgesia", "Peripheral neuropathy", "Overdose toxicity"], a:2, r:"N-acetyltransferase and isoniazid give peripheral neuropathy. (Sec. IX)"},
      {q:"Thiopurine methyltransferase deficiency with mercaptopurine causes:", lvl:1, opts:["Hepatitis", "Nephrotoxicity", "Ototoxicity", "Myelotoxicity"], a:3, r:"TPMT and mercaptopurine give myelotoxicity. (Sec. IX)"},
      {q:"Aldehyde dehydrogenase polymorphism with ethanol causes:", lvl:1, opts:["Facial flushing and tachycardia", "Lupus erythematosus-like syndrome", "Myelotoxicity and neutropenia", "Reduced analgesia after surgery"], a:0, r:"Facial flushing, hypotension, tachycardia, nausea and vomiting. (Sec. IX)"},
      {q:"CYP2D6 polymorphism with codeine gives:", lvl:2, opts:["Respiratory depression in all patients", "Reduced analgesia", "Lupus-like syndrome", "Facial flushing"], a:1, r:"Table No. 8 lists reduced analgesia for codeine. (Sec. IX)"},
      {q:"Which enzyme is involved in the omeprazole polymorphism?", lvl:1, opts:["CYP2D6", "CYP2C19", "CYP2A6", "TPMT"], a:1, r:"O-demethylation by CYP2C19; the consequence is increased therapeutic efficacy. (Sec. IX)"},
      {q:"Metabolism is lower in which groups?", lvl:1, opts:["Adolescents and young adults", "Pregnant women only", "Neonates and the elderly", "Athletes"], a:2, r:"Metabolism is lower in neonates and the elderly. (Sec. IX)"},
      {q:"Which depresses xenobiotic metabolism?", lvl:1, opts:["Starvation and low protein intake", "Thyroid hormone and growth hormone", "Glucocorticoids and anabolic steroids", "Charcoal-broiled food and smoking"], a:0, r:"Starvation, low protein and mineral or vitamin deficiencies depress metabolism. (Sec. IX)"},
      {q:"Which hormone enhances xenobiotic metabolism by CYP450?", lvl:1, opts:["Insulin", "Thyroid hormone", "Parathyroid hormone", "Calcitonin"], a:1, r:"ACTH, growth hormone, thyroid hormone, glucocorticoids and anabolic steroids enhance metabolism. (Sec. IX)"},
      {q:"Cruciferous vegetables and charcoal-broiled food:", lvl:1, opts:["Inhibit CYP1A", "Induce CYP3A", "Inhibit CYP2D6", "Induce CYP1A"], a:3, r:"They induce CYP1A; grapefruit juice inhibits CYP3A. (Sec. IX)"},
      {q:"Pesticides and microplastics are listed as:", lvl:1, opts:["Inhibitors of CYP3A4", "Inducers of CYP2D6", "Inhibitors of CYP1A", "Inducers of CYP3A4"], a:3, r:"The diet and environment table lists them as CYP3A4 inducers. (Sec. IX)"},
      {q:"Covalent binding of a reactive metabolite to a host protein forms a:", lvl:1, opts:["Conjugate", "Prodrug", "Hapten", "Micelle"], a:2, r:"Hapten formation leads to antibody production and immune-mediated cell injury. (Sec. X)"},
      {q:"Which enzyme in Figure No. 6 converts a reactive metabolite to a non-toxic one?", lvl:1, opts:["Cytochrome P450", "Amine oxidase", "GSH S-transferase", "Alcohol dehydrogenase"], a:2, r:"GSH S-transferase or epoxide hydrolase gives the non-toxic metabolite. (Sec. X)"},
      {q:"Chronic exposure to reactive metabolites may lead to:", lvl:2, opts:["Permanent enzyme induction only", "Faster renal clearance", "Loss of hapten formation", "Mutations and cancer"], a:3, r:"Reactive metabolites can induce cellular mutations, raising cancer risk. (Sec. X)"},
      {q:"In a patient with end-organ damage, evaluation should include:", lvl:2, opts:["Exposure to drugs or chemicals", "Only the patient's family history", "Only the serum creatinine level", "Only the serum albumin level"], a:0, r:"Evaluate drug or chemical exposure and alterations in metabolism pathways. (Sec. X)"},
      {q:"Which statement about biotransformation is true?", lvl:2, opts:["It always inactivates the drug", "It always makes the drug toxic", "It occurs only in the kidney", "It is not always protective"], a:3, r:"Biotransformation from active to inactive forms is not always protective. (Sec. X)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A 30-year-old farmer is brought in after spraying malathion without protective gear. He has sweating, salivation and muscle fasciculations. Which metabolic step worsened his poisoning?", lvl:3, opts:["Glucuronidation of malathion in the liver", "CYP450 conversion of malathion to malaoxon", "Epoxide hydrolase deactivation of malathion", "FMO3 oxidation of malathion to a polar diol"], a:1, r:"Malathion is activated by cytochrome P450 to malaoxon, which is more toxic. (Sec. II)"},
      {q:"A hypertensive patient is started on enalapril. The pharmacist explains that the tablet itself does not block ACE. What makes it work?", lvl:3, opts:["Phase II conjugation with glucuronic acid", "Binding to plasma albumin in the portal vein", "Phase I conversion to enalaprilat", "Renal tubular secretion of the parent drug"], a:2, r:"Enalapril is a prodrug converted by Phase I metabolism to active enalaprilat. (Sec. II)"},
      {q:"A woman on combined oral contraceptives is started on rifampin for tuberculosis. Two months later she is pregnant. Why?", lvl:3, opts:["Rifampin induced CYP enzymes and lowered hormone levels", "Rifampin inhibited CYP enzymes and raised hormone levels", "Rifampin blocked intestinal absorption of estrogen", "Rifampin displaced the hormones from plasma proteins"], a:0, r:"Rifampin enhances the metabolism of oral contraceptives, lowering their effect. (Sec. V)"},
      {q:"A patient on warfarin has a stable INR until griseofulvin is added, after which the INR falls. The likely mechanism is:", lvl:3, opts:["Induced warfarin metabolism", "Inhibited warfarin metabolism", "Reduced vitamin K absorption", "Increased protein binding of vitamin K"], a:0, r:"Griseofulvin enhances warfarin metabolism in Table No. X. (Sec. V)"},
      {q:"A patient on cyclosporine after a transplant starts St. John's wort for low mood. The transplant team is alarmed because:", lvl:3, opts:["Cyclosporine levels will rise and cause nephrotoxicity", "The combination causes a lupus-like syndrome", "St. John's wort blocks cyclosporine absorption completely", "Cyclosporine levels will fall and rejection may follow"], a:3, r:"St. John's wort induces metabolism of cyclosporine and other substrates. (Sec. V)"},
      {q:"A patient on simvastatin develops muscle pain after drinking grapefruit juice daily. The mechanism is:", lvl:3, opts:["CYP3A4 induction lowering simvastatin levels", "Glucuronidation of simvastatin being blocked", "CYP3A4 inhibition raising simvastatin levels", "Hapten formation in skeletal muscle"], a:2, r:"Grapefruit juice inhibits CYP3A4, a major statin-metabolizing isoform. (Sec. VI)"},
      {q:"A patient on theophylline for asthma stops smoking. A week later she has nausea, tremor and palpitations. What happened?", lvl:3, opts:["CYP1A2 was newly induced and theophylline fell", "Theophylline absorption increased in the gut", "CYP1A2 induction was withdrawn and theophylline rose", "Nicotine withdrawal mimicked theophylline toxicity"], a:2, r:"Tobacco smoke induces CYP1A2; stopping removes the induction, so theophylline levels rise. (Sec. V)"},
      {q:"A TB patient on isoniazid is also taking phenytoin. His phenytoin level rises and he becomes ataxic. The likely cause is:", lvl:3, opts:["Isoniazid inhibits phenytoin metabolism", "Isoniazid induces phenytoin metabolism", "Phenytoin inhibits isoniazid acetylation", "Both drugs compete for renal secretion"], a:0, r:"Isoniazid is an enzyme inhibitor, so co-administered substrates accumulate. (Sec. VI)"},
      {q:"A 22-year-old takes `15 g` of paracetamol in a suicide attempt. Which best explains his liver injury?", lvl:3, opts:["Paracetamol binds hepatocyte receptors directly", "Phase II pathways saturate and glutathione is depleted", "Glucuronidation makes a toxic conjugate", "Renal excretion of paracetamol stops completely"], a:1, r:"In overdose sulfation and glucuronidation are saturated, much more NAPQI is made, and glutathione runs out. (Sec. VIII)"},
      {q:"A malnourished patient who drinks daily takes `4 g` of paracetamol a day for back pain and becomes jaundiced. Which two factors raised his risk?", lvl:3, opts:["Inhibited CYP450 and high glutathione stores", "Induced CYP450 and low glutathione stores", "Reduced absorption and raised renal clearance", "Increased protein binding and lower volume of distribution"], a:1, r:"Chronic ethanol induces CYP450 while poor nutrition depresses conjugation and glutathione supply. (Sec. VI, IX)"},
      {q:"A toddler swallows a bottle of window cleaner containing methanol. Which product is responsible for his later visual loss?", lvl:3, opts:["Formic acid", "Formaldehyde", "Methanol itself", "Mercapturate"], a:0, r:"Formic acid deposits in the lens and causes irreversible blindness. (Sec. IX)"},
      {q:"A Caucasian patient on a standard NSAID dose develops a bleeding ulcer. Genotyping shows a CYP2C9 variant. The explanation is:", lvl:3, opts:["Increased NSAID metabolism lowering exposure", "A hapten-mediated immune reaction", "Methylation of the NSAID by TPMT", "Reduced NSAID metabolism raising exposure"], a:3, r:"CYP2C9 metabolizes NSAIDs; patients with the polymorphism may have adverse reactions at therapeutic doses. (Sec. IX)"},
      {q:"A child with leukemia is given mercaptopurine and develops severe neutropenia. Which enzyme defect should be suspected?", lvl:3, opts:["CYP2D6 poor metabolizer status", "N-acetyltransferase deficiency", "Thiopurine methyltransferase deficiency", "Aldehyde dehydrogenase deficiency"], a:2, r:"TPMT deficiency with mercaptopurine gives myelotoxicity. (Sec. IX)"},
      {q:"A patient on hydralazine develops joint pains, rash and a positive antinuclear antibody. The polymorphism involved is in:", lvl:3, opts:["N-acetyltransferase", "CYP2C19", "CYP2A6", "Epoxide hydrolase"], a:0, r:"Slow acetylators of hydralazine develop a lupus-like syndrome. (Sec. IX)"},
      {q:"A patient of East Asian descent flushes and becomes tachycardic after one beer. The defect is in:", lvl:3, opts:["Alcohol dehydrogenase", "CYP2E1", "Glutathione transferase", "Aldehyde dehydrogenase"], a:3, r:"Aldehyde dehydrogenase polymorphism with ethanol gives flushing, hypotension, tachycardia, nausea and vomiting. (Sec. IX)"},
      {q:"A patient on codeine gets no pain relief after surgery. Which is the most likely explanation?", lvl:3, opts:["CYP2D6 polymorphism reducing conversion to morphine", "CYP3A4 induction that destroys morphine rapidly", "Blocked glucuronidation of codeine in the liver", "Hapten formation at the mu opioid receptor site"], a:0, r:"Codeine needs CYP2D6 to become morphine; the polymorphism gives reduced analgesia. (Sec. IX)"},
      {q:"A neonate given a standard adult-scaled dose of a hepatically cleared drug becomes toxic. The reason is:", lvl:3, opts:["Neonates have higher CYP3A4 activity", "Metabolism is lower in neonates", "Neonatal kidneys excrete too slowly to matter", "Neonates have more plasma protein binding"], a:1, r:"Metabolism is lower in neonates and the elderly. (Sec. IX)"},
      {q:"A patient on carbamazepine needs a higher dose after three weeks even though adherence is good. The reason is:", lvl:3, opts:["Carbamazepine induces its own metabolism", "Carbamazepine inhibits its own metabolism", "Carbamazepine binds more plasma protein over time", "Carbamazepine absorption falls over time"], a:0, r:"Table No. X lists carbamazepine as an inducer of carbamazepine metabolism (autoinduction). (Sec. V)"},
      {q:"A patient taking erythromycin for pneumonia is also on midazolam for sedation and becomes oversedated. The mechanism is:", lvl:3, opts:["Erythromycin induces CYP3A4", "An erythromycin metabolite complexes CYP3A heme iron", "Midazolam displaces erythromycin from albumin", "Midazolam blocks renal excretion of erythromycin"], a:1, r:"Macrolides are metabolized by CYP3A to metabolites that complex the heme iron and inactivate the enzyme. (Sec. VI)"},
      {q:"A patient treated with carbamazepine develops a hypersensitivity rash. Which Phase I enzyme handles its reactive epoxide?", lvl:3, opts:["Flavin-containing monooxygenase", "Aldehyde dehydrogenase", "Thiopurine methyltransferase", "Epoxide hydrolase"], a:3, r:"Epoxide hydrolase metabolizes carbamazepine and deactivates toxic epoxides. (Sec. III)"},
      {q:"A patient on chronic ketoconazole has low testosterone. Which mechanism in the trans explains this?", lvl:3, opts:["It induces CYP3A4 and speeds testosterone clearance", "It conjugates testosterone with glutathione in the liver", "It binds P450 heme iron, including steroid-synthesizing P450s", "It acetylates and inactivates the androgen receptor"], a:2, r:"Imidazole drugs bind P450 heme iron; the trans notes the effect on endogenous substrates such as testosterone. (Sec. VI)"},
      {q:"A patient treated for an overdose is given activated charcoal and an antidote that restores glutathione. Which drug was taken?", lvl:3, opts:["Methanol", "Paracetamol", "Isoniazid", "Mercaptopurine"], a:1, r:"Glutathione conjugates NAPQI from paracetamol; Figure No. 4 shows N-acetylcysteine acting at those steps. (Sec. VIII)"},
      {q:"A worker chronically exposed to an industrial chemical develops a tumour years later. Which fate of the reactive metabolite fits?", lvl:3, opts:["Conjugation with glutathione", "Covalent binding to DNA causing mutation", "Direct renal excretion unchanged", "Binding to plasma albumin only"], a:1, r:"Covalent binding to macromolecules can cause mutation and cancer. (Sec. X)"},
      {q:"A patient develops drug-induced immune hemolysis after a course of a drug. Which step explains the antibody response?", lvl:3, opts:["Hapten formation by the reactive metabolite", "Enzyme induction by the parent drug", "Saturation of glucuronidation", "Inhibition of epoxide hydrolase"], a:0, r:"Hapten formation leads to antibody production and immune-mediated cell injury. (Sec. X)"},
      {q:"A patient on phenobarbital takes a therapeutic dose of paracetamol and still develops hepatotoxicity. Why?", lvl:3, opts:["Phenobarbital inhibits CYP3A4 and paracetamol accumulates", "Phenobarbital blocks glutathione transferase", "Phenobarbital induces CYP3A4 and more NAPQI is formed", "Phenobarbital saturates renal excretion"], a:2, r:"Phenobarbital induces CYP3A4, accelerating metabolism to NAPQI. (Sec. VI)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"Pattern: phase identification. A reaction adds glucuronic acid to a hydroxylated metabolite. This is:", lvl:2, opts:["Phase I", "Phase II", "Phase 0", "Phase III"], a:1, r:"Conjugation reactions are Phase II. (Sec. VII)"},
      {q:"Pattern: inducer or inhibitor. Rifampin, phenobarbital, phenytoin and St. John's wort are all:", lvl:2, opts:["Inhibitors", "Inducers", "Substrates only", "Transferases"], a:1, r:"Table No. X lists them as drugs that enhance drug metabolism. (Sec. V)"},
      {q:"Pattern: inducer or inhibitor. Ketoconazole, cimetidine, isoniazid and grapefruit juice are all:", lvl:2, opts:["Inducers", "Prodrugs", "Inhibitors", "Haptens"], a:2, r:"They all slow metabolism of CYP substrates. (Sec. VI)"},
      {q:"Pattern: number recall. Which set of CYP shares is correct?", lvl:2, opts:["3A4 `20%`, 2C9 `30%`, 1A2 `10%`", "3A4 `50%`, 2C9 `15%`, 1A2 `5%`", "3A4 `15%`, 2C9 `10%`, 1A2 `30%`", "3A4 `30%`, 2C9 `20%`, 1A2 `15%`"], a:3, r:"CYP3A4 `30%`, CYP2C9 `20%`, CYP1A2 `15%`. (Sec. IV)"},
      {q:"Pattern: odd one out. Which is not a CYP450-dependent reaction in Table No. 2?", lvl:2, opts:["Epoxidation", "Dehydrogenation", "N-dealkylation", "Aromatic hydroxylation"], a:1, r:"Dehydrogenation is CYP450-independent. (Sec. IV)"},
      {q:"Pattern: two-step. A chronic alcoholic takes paracetamol. Step 1: ethanol does what to CYP450? Step 2: what follows?", lvl:3, opts:["Inhibits it; less NAPQI is formed", "Induces it; more NAPQI is formed", "Induces it; less NAPQI is formed", "Inhibits it; more NAPQI is formed"], a:1, r:"Chronic ethanol induces CYP450, raising NAPQI formation. (Sec. VI)"},
      {q:"Pattern: not enough data. A drug's metabolite has unknown activity, and the enzyme is induced. What can you say about the clinical effect?", lvl:3, opts:["Nothing until the metabolite is characterized", "The drug will always be less effective", "The drug will always be more toxic", "The clinical effect will be unchanged"], a:0, r:"Induction weakens the drug if the product is inactive but worsens toxicity if the metabolite is reactive. (Sec. V)"},
      {q:"Pattern: mechanism match. The intermediate metabolite, not the parent drug, inactivates CYP3A. This describes:", lvl:3, opts:["Imidazole antifungals", "Barbiturates", "Grapefruit furanocoumarins", "Macrolide antibiotics"], a:3, r:"Macrolides are metabolized by CYP3A to metabolites that complex the heme iron. (Sec. VI)"},
      {q:"Pattern: location. Which pairing of enzyme and site is correct?", lvl:2, opts:["N-acetyltransferase and mitochondria", "Acyl-CoA glycinetransferase and cytoplasm", "CYP450 and smooth endoplasmic reticulum", "Soluble epoxide hydrolase and ER membrane"], a:2, r:"CYP450 sits in the smooth ER; NAT is cytoplasmic; glycinetransferase is mitochondrial; soluble EH is cytosolic. (Sec. IV, VII)"},
      {q:"Pattern: integration. A patient's digoxin level falls after starting St. John's wort. Which M4 parameter has changed?", lvl:4, opts:["Volume of distribution", "Clearance", "Bioavailability only", "Protein binding only"], a:1, r:"Integration: induced metabolism and transport raise clearance, lowering steady-state concentration (M4 pharmacokinetics). (Sec. V)"},
      {q:"Pattern: integration. Why does a strong first-pass effect in the liver matter more for CYP3A4 substrates?", lvl:4, opts:["CYP3A4 is found only in the kidney", "CYP3A4 acts only after renal filtration", "CYP3A4 is abundant in liver and gut wall", "CYP3A4 is not inducible"], a:2, r:"Integration: the CYP450 system sits in the liver and GI tract, the sites of first-pass metabolism (M4). (Sec. III)"},
      {q:"Pattern: integration. An inducer shortens a drug's half-life. Using M4, what happens to the time to steady state?", lvl:4, opts:["It lengthens", "It is unchanged", "It shortens", "It becomes zero order"], a:2, r:"Integration: steady state is reached in about `4` to `5` half-lives, so a shorter half-life means a faster steady state (M4). (Sec. V)"},
      {q:"Pattern: integration. A prodrug needs activation by CYP2D6. In a poor metabolizer, which M5 concept is reduced?", lvl:4, opts:["Affinity of the receptor itself", "The therapeutic index of the receptor", "Efficacy of the administered drug", "The law of mass action"], a:2, r:"Integration: without the active metabolite, the observed maximal effect falls, as with codeine (M5 pharmacodynamics). (Sec. IX)"},
      {q:"Pattern: integration. Reactive metabolites bind proteins and form haptens. Which immune mechanism does this start?", lvl:4, opts:["Direct complement activation by the drug", "Clonal deletion of T cells", "Antibody production against the altered protein", "Innate phagocytosis only"], a:2, r:"Integration: hapten-carrier complexes drive antibody production and immune-mediated injury (PATHO20 hypersensitivity). (Sec. X)"},
      {q:"Pattern: integration. Why is paracetamol preferred over NSAIDs in a patient with peptic ulcer but risky in liver disease?", lvl:4, opts:["It bypasses the liver and is excreted unchanged", "It is a prodrug that is activated in the stomach", "It spares gastric COX but needs hepatic conjugation", "It inhibits COX only in inflamed joint tissue"], a:2, r:"Integration: paracetamol avoids gastric COX inhibition but needs hepatic Phase II capacity and glutathione (M6 and MED20). (Sec. VIII)"},
      {q:"Pattern: counseling. A patient asks why she must tell every doctor about her herbal supplement. Best answer?", lvl:3, opts:["It replaces the need for her other medicines", "It can speed up the breakdown of her other medicines", "It only affects her stomach acid", "It is inert and never matters"], a:1, r:"St. John's wort induces metabolism of many drugs, lowering their effect. (Sec. V)"},
      {q:"Pattern: counseling. A patient asks why grapefruit juice is on his drug information sheet. Best answer?", lvl:3, opts:["It speeds the breakdown of the medicine, so it stops working", "It blocks absorption in the stomach", "It slows the breakdown of the medicine, so levels can rise", "It changes the colour of the tablet"], a:2, r:"Grapefruit juice inhibits CYP3A4, raising substrate levels. (Sec. VI)"}
    ]}
  ],
  match: [
    {id:"m6-match1", title:"Prodrug and active form", left:"Given drug", right:"Active product", pairs:[
      ["Enalapril","Enalaprilat"],
      ["Prednisone","Prednisolone"],
      ["Bacampicillin","Ampicillin"],
      ["Levodopa","Dopamine"],
      ["Codeine","Morphine"],
      ["Malathion","Malaoxon"]
    ]},
    {id:"m6-match2", title:"CYP isoform and share of drug metabolism", left:"Isoform", right:"Share", pairs:[
      ["CYP3A4","`30%`"],
      ["CYP2C9","`20%`"],
      ["CYP1A2","`15%`"],
      ["CYP2E1","`10%`"],
      ["CYP2D6","`5%`"],
      ["CYP2A6","`4%`"],
      ["CYP2B6","`1%`"]
    ]},
    {id:"m6-match3", title:"Phase II conjugation and its endogenous reactant", left:"Conjugation", right:"Reactant", pairs:[
      ["Glucuronidation","UDP glucuronic acid"],
      ["Acetylation","Acetyl-CoA"],
      ["Glutathione conjugation","Glutathione"],
      ["Glycine conjugation","Glycine"],
      ["Sulfation","Phosphoadenosyl phosphosulfate"],
      ["Methylation","S-adenosylmethionine"],
      ["Water conjugation","Water"]
    ]},
    {id:"m6-match4", title:"Inducer and the drug whose metabolism rises", left:"Inducer", right:"Drug affected", pairs:[
      ["Benzo[a]pyrene","Theophylline"],
      ["Ritonavir","Midazolam"],
      ["Chlorcyclizine","Steroid hormones"],
      ["Griseofulvin","Warfarin"],
      ["Phenylbutazone","Aminopyrine"],
      ["Phenytoin","Dexamethasone"]
    ]},
    {id:"m6-match5", title:"Inhibitor and its mechanism", left:"Inhibitor", right:"Mechanism", pairs:[
      ["Ketoconazole","Binds the P450 heme iron directly"],
      ["Erythromycin","Its metabolite complexes the heme iron"],
      ["Chloramphenicol","CYP2B1 product modifies the P450 protein"],
      ["Acute ethanol","Competes for CYP2E1"],
      ["Grapefruit juice","Inhibits CYP3A4"],
      ["Isoniazid","Inhibits CYP enzymes, a concern in TB therapy"]
    ]},
    {id:"m6-match6", title:"Polymorphic enzyme and clinical consequence", left:"Enzyme and drug", right:"Consequence", pairs:[
      ["CYP2D6, codeine","Reduced analgesia"],
      ["CYP2D6, debrisoquine","Orthostatic hypotension"],
      ["N-acetyltransferase, hydralazine","Lupus-like syndrome"],
      ["N-acetyltransferase, isoniazid","Peripheral neuropathy"],
      ["TPMT, mercaptopurine","Myelotoxicity"],
      ["Aldehyde dehydrogenase, ethanol","Facial flushing and tachycardia"],
      ["CYP2C19, omeprazole","Increased therapeutic efficacy"]
    ]},
    {id:"m6-match7", title:"Enzyme and the drug it handles", left:"Enzyme", right:"Drug", pairs:[
      ["Flavin-containing monooxygenase","Clozapine"],
      ["Epoxide hydrolase","Carbamazepine"],
      ["CYP2E1","Paracetamol to NAPQI"],
      ["CYP2C9","NSAIDs"],
      ["Alcohol dehydrogenase","Methanol to formaldehyde"],
      ["Aldehyde dehydrogenase","Formaldehyde to formic acid"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PHARM20|m6", value: {
  title: "M6 · Biotransformation",
  tables: [
    {title:"Phase I vs Phase II", head:["Feature","Phase I","Phase II"], rows:[
      ["Aim","Change biological activity","Make water-soluble for elimination"],
      ["Reactions","Oxidation, reduction, hydrolysis","Glucuronidation, sulfation, acetylation, glutathione conjugation"],
      ["Main enzymes","**CYP450** (microsomal mixed-function oxidase)","**Transferases**"],
      ["Product","Often still lipophilic","Hydrophilic, readily excreted"],
      ["Activity","May activate prodrugs or make toxic metabolites","Usually safe elimination"]
    ]},
    {title:"Shares of drug metabolism by isoform", head:["Isoform","Share","Note"], rows:[
      ["**CYP3A4**","`30%`","Over `50%` of prescription drugs metabolized in the liver"],
      ["**CYP2C9**","`20%`","NSAIDs; polymorphism common in Caucasians"],
      ["**CYP1A2**","`15%`","Induced by smoking and charcoal-broiled food"],
      ["**CYP2E1**","`10%`","Paracetamol to NAPQI"],
      ["**CYP2D6**","`5%`","Codeine, debrisoquine, nortriptyline"]
    ]},
    {title:"Inducers vs inhibitors", head:["Feature","Inducers","Inhibitors"], rows:[
      ["Effect on enzyme","More synthesis or less degradation","Activity blocked"],
      ["Effect on substrate level","Falls","Rises"],
      ["Usual clinical result","Therapeutic failure","Toxicity"],
      ["Reactive metabolite","More toxic metabolite formed","Less toxic metabolite formed"],
      ["Examples","Rifampin, phenobarbital, phenytoin, carbamazepine, St John's wort, smoking","Ketoconazole, cimetidine, macrolides, isoniazid, grapefruit juice"]
    ]},
    {title:"Ethanol: acute vs chronic", head:["Feature","Acute","Chronic"], rows:[
      ["Role","Enzyme inhibitor","Enzyme inducer"],
      ["CYPs","Inhibits CYP3A4, CYP1A2, CYP2A6, CYP2E1","Induces CYP450"],
      ["Paracetamol risk","Initially somewhat protective","Greater risk of toxicity"]
    ]},
    {title:"Paracetamol metabolism", head:["Pathway","Share","Product"], rows:[
      ["Sulfation and glucuronidation","`90%`","Non-toxic polar conjugates"],
      ["Unchanged excretion","`5%`","Paracetamol"],
      ["CYP2E1 oxidation","`5%`","NAPQI, detoxified by glutathione"],
      ["Overdose","Phase II saturated","NAPQI via CYP3A4, CYP1A2, CYP2A6, CYP2E1"]
    ]},
    {title:"Non-CYP Phase I enzymes", head:["Enzyme","Location","Substrates"], rows:[
      ["**FMO** (`6` families, FMO3 most abundant)","Liver, high levels","Nicotine, cimetidine, ranitidine, clozapine, itopride"],
      ["**Soluble epoxide hydrolase**","Cytosol","Reactive epoxides from CYPs"],
      ["**Microsomal epoxide hydrolase**","ER membrane","Carbamazepine"]
    ]},
    {title:"Genetic polymorphisms", head:["Enzyme","Drug","Consequence"], rows:[
      ["**CYP2D6**","Codeine","Reduced analgesia"],
      ["**CYP2C9**","NSAIDs","Adverse reactions at therapeutic doses"],
      ["**N-acetyltransferase**","Hydralazine, isoniazid","Lupus-like syndrome, peripheral neuropathy"],
      ["**TPMT**","Mercaptopurine","Myelotoxicity"],
      ["**Aldehyde dehydrogenase**","Ethanol","Flushing, hypotension, tachycardia"]
    ]}
  ]
}});
