// PHARM20 Midterms M19 Antiviral Agents
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m19", short: "M19 · Antiviral Agents",
  meta: "Module 19 · Dr. Armin Masbang · September 7, 2026",
  look: "vivid", sections: [

  {id:"m19-s1", num:"I", title:"Antiviral Agents: Overview", look:"plain", blocks:[
    {t:"note", label:"Source note", text:"The reference list reads: notes from the discussion by Dr. Masbang. The trans legend maps the brain icon to Must Know {MK}, the notepad icon to Old Transes {OT}, the book icon to Book {BK}, and the star to Highlighted {HL}."},
    {t:"prose", text:"Viral infections are probably one of the hardest groups of infections to manage because we don't usually give antivirals left and right. For common illnesses such as the common cold and dengue we generally do not give antiviral medications, because **almost always, flu-like symptoms are self-limiting**. The module covers five blocks of drugs: HSV and VZV agents, CMV agents, antihepatitis agents, antiretrovirals, and the influenza and COVID-19 agents."},
    {t:"table", title:"The Five Blocks of This Module", head:["Block","What it covers"], rows:[
      ["**HSV and VZV agents**","Acyclovir, valacyclovir, famciclovir, penciclovir, docosanol, trifluridine"],
      ["**CMV agents**","Ganciclovir, valganciclovir, foscarnet, cidofovir, letermovir, plus brincidofovir and maribavir"],
      ["**Antihepatitis agents**","Interferon alfa, the nucleos(t)ide analogues for HBV, and the HCV direct-acting antivirals"],
      ["**Antiretrovirals**","NRTIs, NNRTIs, protease inhibitors, integrase inhibitors and the entry agents"],
      ["**Influenza and COVID-19 agents**","Neuraminidase inhibitors, baloxavir, the obsolete adamantanes, and the COVID-19 algorithms"]
    ]},
    {t:"table", title:"Spelling in the Trans", head:["As written","Standard form"], rows:[
      ["Docasanol","Docosanol"],
      ["Trifluoridine","Trifluridine"],
      ["Covicistat","Cobicistat"],
      ["Ibalizunab","Ibalizumab"],
      ["Cabotegavir","Cabotegravir"],
      ["Peniciclovir","Penciclovir"],
      ["Forscarnet","Foscarnet"],
      ["Varcicella","Varicella"],
      ["Neuroaminidase","Neuraminidase"],
      ["decompression (in the interferon contraindications)","decompensation"],
      ["CrC","CrCl, creatinine clearance"],
      ["improve morality","improve mortality"],
      ["Tenofovir + Lamivudine = Dolutegravir","Tenofovir + Lamivudine + Dolutegravir"],
      ["2 NNRTIs + 1 INSTI (in Challenge 03)","2 NRTIs + 1 INSTI"]
    ], caption:"Kept as the trans writes them, with the standard form beside each."},
    {t:"table", title:"Dosing shorthand and notation used in the trans", head:["As written","What it means"], rows:[
      ["bid","Twice daily"],
      ["tid","Three times daily"],
      ["q8h","Every 8 hours"],
      ["q12h","Every 12 hours"],
      ["mg/kg/d","Milligrams per kilogram of body weight per day"],
      ["PO","By mouth"],
      ["1,4 or 2,3 or 1,4,5,6","HCV genotype lists, written here as `1, 4`, `2, 3` and `1, 4, 5, 6`"],
      ["Covicistat","Cobicistat, the pharmacokinetic booster"],
      ["CKD","Chronic kidney disease"],
      ["COPD","Chronic obstructive pulmonary disease"],
      ["BOCO-, SIME-, TELAPREVIR","Boceprevir, simeprevir and telaprevir, the first-generation HCV protease inhibitors"],
      ["small pox","Smallpox, written as two words in the trans"]
    ], caption:"The trans compresses dosing and genotypes into shorthand; this table spells each one out."},
    {t:"note", label:"Table No. 14 garbling", text:"The last column of Table No. 14 in the trans carries stray formatting text reading electric clinical cyan around several entries. Those words are a styling artifact and are left out of the typed version here."}
  ]},

  {id:"m19-s2", num:"II", title:"The Clinical Targets: HSV and VZV", look:"plain", blocks:[
    {t:"prose", text:"HSV and VZV are DNA viruses that belong to the family Herpesviridae. That shared biology is why the same drugs cover both, and why the whole group depends on one trick: a **virus-specified thymidine kinase** that performs the first activation step."},
    {t:"table", title:"The two target viruses", head:["Virus","Presentations"], rows:[
      ["**Herpes Simplex Virus (HSV-1 and HSV-2)**","**Classic, mild to moderate**: orolabial (cold sores), genital herpes. **Severe**: HSV encephalitis, neonatal infection"],
      ["**Varicella-Zoster Virus (VZV)**","**Primary infection**: varicella (chickenpox). **Reactivation**: zoster (shingles)"]
    ]},
    {t:"figure", slot:"m19-f1", num:"Figure No. 1", caption:"Cold sores associated with herpes simplex infection."}
  ]},

  {id:"m19-s3", num:"III", title:"Acyclovir", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**Class: acyclic guanosine derivative.**",
      "**The foundational agent** of the whole HSV and VZV group."
    ]},
    {t:"prose", text:"**Mechanism of action.** Acyclovir **requires a virus-specified kinase for initial activation**. **Viral thymidine kinase** converts it into its **monophosphate** form, which is then further phosphorylated by **host cell enzymes** into the **di- and triphosphate** forms. The active triphosphate then competes with deoxyGTP for the viral DNA polymerase, binding to the DNA template as an **irreversible complex**, and chain termination occurs upon incorporation into viral DNA."},
    {t:"figure", slot:"m19-f2", num:"Figure No. 2", caption:"The anti-herpes MOA pathway: acyclic guanosine derivative, viral thymidine kinase, monophosphate, host cell enzymes, di- and triphosphate, then competition with deoxyGTP and chain termination."},
    {t:"flow", title:"The activation chain", nodes:[
      {t:"Acyclovir, inactive", sub:"An acyclic guanosine derivative that does nothing until phosphorylated"},
      {t:"Virus-specified thymidine kinase", sub:"Makes the monophosphate; this first step needs a viral enzyme, so the drug is activated only inside infected cells"},
      {t:"Host cell kinases", sub:"Make the di- and triphosphate"},
      {t:"Competes with deoxyGTP at the viral DNA polymerase", sub:"Forms an irreversible complex on the DNA template"},
      {t:"Chain termination", sub:"Incorporation into viral DNA stops the chain"}
    ]},
    {t:"table", title:"Pharmacokinetics of Acyclovir", head:["Parameter","Detail"], rows:[
      ["**Bioavailability**","`15 to 20%` oral, **unaffected by food**. This requires frequent, burdensome dosing regimens, up to 5 times daily, to maintain effective serum concentrations. Acyclovir is given 5 times a day for patients with chickenpox"],
      ["**Distribution**","Readily diffuses into most tissues and body fluids, including CSF, especially if given intravenously"],
      ["**Other preparations**","Topical"]
    ]},
    {t:"table", title:"Adverse effects of acyclovir", head:["Setting","Effects"], rows:[
      ["**General**","**Well tolerated.** Minor symptoms: nausea, diarrhea, headache {OT}"],
      ["**Intravenous: renal**","**Reversible renal toxicity** and **crystalline nephropathy**, which may be ameliorated by IV hydration to prevent crystallization of acyclovir in the tubules. Also **interstitial nephritis**"],
      ["**Intravenous: neurologic**","**Tremor, delirium, seizure**"]
    ]},
    {t:"key", label:"Clinical pearl", items:[
      "**Avoid rapid infusion rates.**",
      "**Ensure adequate hydration**: if a patient is receiving IV acyclovir, give pre- and post-infusion hydration.",
      "**Monitor concurrent nephrotoxic agents.**"
    ]},
    {t:"note", label:"The crucial pharmacokinetic difference", text:"Acyclovir is about 10 times more potent against HSV-1 and HSV-2 than against VZV. VZV is less susceptible to acyclovir than HSV and requires significantly higher doses, which is why the dose used for chickenpox is higher than that used for HSV infections."},
    {t:"table", title:"Table No. 1 · Acyclovir Route-Specific Indications", head:["Oral route","Intravenous route","Topical route"], rows:[
      ["First episode and recurrent genital or orolabial herpes; suppression therapy; herpes proctitis; varicella in those 2 years and over; zoster treatment","Severe HSV; mucocutaneous herpes in immunocompromised hosts; herpes encephalitis; neonatal HSV; severe varicella or zoster in immunosuppressed patients","Herpes labialis treatment"]
    ]},
    {t:"key", label:"Additional notes of Doc Masbang", items:[
      "For **suspected herpes encephalitis**, IV acyclovir is started **empirically** while waiting for HSV test results and should be **discontinued if HSV is negative**. Encephalitis has many etiologic agents but most are managed with supportive care; specific antiviral therapy is mainly indicated for **HSV encephalitis** and some severe herpesvirus infections.",
      "For **VZV infections**, IV acyclovir is indicated in **immunocompromised patients**. Additional indications include **herpes zoster ophthalmicus** and **disseminated disease**. Disseminated zoster is most commonly seen in immunocompromised individuals."
    ]}
  ]},

  {id:"m19-s4", num:"IV", title:"Valacyclovir", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**L-valyl ester of acyclovir**, a **prodrug**.",
      "**Oral bioavailability `54 to 70%`**, because the L-valyl ester undergoes first-pass enzymatic hydrolysis to become active acyclovir.",
      "Serum levels are 3 to 5 times greater, approximating IV levels.",
      "**CSF levels reach about `50%` of serum.**",
      "**Usual dosing is three times daily**, against acyclovir's five."
    ]},
    {t:"key", label:"Clinical coverage and indications", items:[
      "**Matches acyclovir**, and is likewise about 10 times more potent against HSV than VZV.",
      "Treats **first episode, recurrent, and suppression** of genital and orolabial herpes.",
      "Also indicated for varicella in those 2 years and over and for **zoster**.",
      "**More convenient but more expensive** than acyclovir."
    ]},
    {t:"key", label:"Clinical advantages", items:[
      "In comparative trials with acyclovir for zoster, **cutaneous healing rates were similar**, but valacyclovir was associated with a significantly shorter duration of zoster-associated pain, also called **postherpetic neuralgia**.",
      "In chickenpox there is usually just itchiness, and once the illness resolves symptoms typically disappear. In contrast **herpes zoster can cause lingering neuropathic pain**, known as postherpetic neuralgia.",
      "**Valacyclovir does not have an IV formulation**, which is one advantage of acyclovir. They can be used interchangeably otherwise.",
      "In clinical practice **valacyclovir is generally preferred** because higher bioavailability allows less frequent dosing and therefore better patient compliance."
    ]},
    {t:"key", label:"Safety profile", items:[
      "**Same as acyclovir**: generally well tolerated, with nausea, headache, vomiting and rash.",
      "**High-dose risk: confusion, hallucinations and seizures.**"
    ]}
  ]},

  {id:"m19-s5", num:"V", title:"Famciclovir, Penciclovir, Docosanol and Trifluridine", look:"plain", blocks:[
    {t:"key", label:"Famciclovir (oral)", items:[
      "Diacetyl ester prodrug 5-deoxypenciclovir, an **acyclic guanosine analog**, given orally as an **alternative** agent.",
      "Undergoes **first-pass deacetylation and oxidation**, converting to the active agent **penciclovir**.",
      "Coverage: **HSV-1, HSV-2, VZV**, with unique in vitro activity against EBV and HBV.",
      "The EBV activity is not routinely used clinically because EBV infections such as infectious mononucleosis are **self-limited and managed symptomatically**, so famciclovir is still classified as an **anti-herpetic agent**.",
      "Indications: **genital and orolabial herpes** (first, recurrent, suppression, and in HIV-infected hosts), and **zoster**.",
      "Adverse effects: headache, nausea, diarrhea. **Unique risk**: testicular toxicity demonstrated in animal repeated doses, and an association with **mammary adenocarcinoma**."
    ]},
    {t:"key", label:"Penciclovir (topical)", items:[
      "The **guanine analog penciclovir** is the **active metabolite of famciclovir**.",
      "**Available strictly for topical use**: the active metabolite is not given systemically.",
      "Indication: **recurrent herpes labialis**. An **alternative** agent.",
      "Adverse effects: **uncommon**."
    ]},
    {t:"key", label:"Docosanol (topical)", items:[
      "A **saturated 22-carbon aliphatic alcohol**, used topically.",
      "**MOA category: entry blocker.** It inhibits fusion between the host cell plasma membrane and the HSV envelope, preventing viral entry into cells and subsequent viral replication.",
      "Indication: **recurrent orolabial herpes**, as a `10%` topical cream."
    ]},
    {t:"key", label:"Trifluridine (topical)", items:[
      "**MOA category: fluorinated pyrimidine nucleoside.**",
      "**Inhibits viral DNA synthesis** in HSV-1, HSV-2, CMV, vaccinia and adenovirus.",
      "Indication: a `1%` solution applied **strictly topically** for keratoconjunctivitis and recurrent epithelial keratitis.",
      "**Systemic toxicity alert**: it incorporates into BOTH viral and host DNA. This severe toxicity **entirely prevents its systemic use**, which is why it is used topically."
    ]},
    {t:"ai", title:"See AI explanation", items:[
      {p:"The trans gives each topical agent its own short profile. The contrast below is AI-added to show why each one is confined to the skin or eye for a different reason."},
      {h:"Three topical agents, three different reasons"},
      {why:[
        {icon:"P", tone:"violet", title:"Penciclovir is topical because it is already the metabolite", text:"It is what famciclovir becomes in the body.", why:"Giving the active metabolite systemically is unnecessary when the oral prodrug already delivers it, so the topical form fills the cold-sore niche."},
        {icon:"D", tone:"teal", title:"Docosanol is topical because it works at the membrane", text:"It blocks fusion of the viral envelope with the host cell.", why:"That action only matters where the virus is reaching new cells, which on a cold sore is the skin surface itself."},
        {icon:"T", tone:"red", title:"Trifluridine is topical because it is too toxic otherwise", text:"It incorporates into host DNA as readily as viral DNA.", why:"There is no selectivity to exploit, so the only safe use is a drop confined to the eye, where systemic absorption is negligible."}
      ]}
    ]}
  ]},

  {id:"m19-s6", num:"VI", title:"HSV and VZV: The Reference Tables", look:"plain", blocks:[
    {t:"table", title:"Table No. 2 · High-Yield Pharmacokinetics Matrix", head:["Agent","Drug class or form","Active metabolite","Oral bioavailability","Key toxicity notes"], rows:[
      ["**Acyclovir**","Acyclic guanosine","Acyclovir","`15 to 20%`","IV: renal toxicity (crystalline nephropathy), neurotoxicity"],
      ["**Valacyclovir**","L-valyl ester prodrug","Acyclovir","`54 to 70%`","High dose: confusion, seizures"],
      ["**Famciclovir**","Diacetyl prodrug","Penciclovir","High (first-pass converted)","Animal models: testicular toxicity, mammary adenocarcinoma"],
      ["**Trifluridine**","Fluorinated pyrimidine","None","`0%` (systemic toxicity)","Host DNA incorporation, topical ophthalmic only"]
    ]},
    {t:"table", title:"Table No. 3 · Clinical Decision Matrix: Genital Herpes", head:["Agent","First episode","Recurrent episodes","Suppression"], rows:[
      ["**Acyclovir, oral**","`400 mg` three times daily, or `200 mg` five times daily, for 7 to 10 days","`800 mg` three times daily for 2 days, or `800 mg` twice daily for 5 days","`400 to 800 mg` twice or three times daily"],
      ["**Famciclovir, oral**","`250 mg` three times daily for 7 to 10 days","`1000 mg` twice daily for 1 day, or `125 mg` twice daily for 5 days","`250 to 500 mg` twice daily"],
      ["**Valacyclovir, oral**","`1000 mg` twice daily for 7 to 10 days","`500 mg` twice daily for 3 days, or `1 g` once daily for 5 days","`500 to 1000 mg` once or twice daily"]
    ]},
    {t:"table", title:"Table No. 3 continued · Orolabial Herpes", head:["Agent","First episode","Recurrent episodes","Suppression"], rows:[
      ["**Acyclovir, oral**","`400 mg` three times daily for 7 to 10 days","`200 to 400 mg` five times daily for 5 days","`400 to 800 mg` twice or three times daily"],
      ["**Valacyclovir, oral**","`1 g` twice daily for 7 to 10 days","`2 g` twice daily for 1 day","`500 to 1000 mg` once daily"],
      ["**Docosanol, topical `10%`**","Not applicable","Five times daily","Not applicable"],
      ["**Penciclovir `1%`**","Not applicable","Every 2 hours while awake","Not applicable"]
    ], caption:"The trans prints the recurrent orolabial acyclovir row as 200 to 400 mg 55 times daily; the intended figure is five times daily."},
    {t:"table", title:"Table No. 4 · Clinical Decision Matrix: VZV and Severe Infections", head:["Setting and agent","Regimen"], rows:[
      ["Varicella: acyclovir, oral","`20 mg/kg` (maximum `800 mg`) four times daily for 5 days"],
      ["Varicella: valacyclovir, oral","`20 mg/kg` (maximum `1 g`) three times daily for 5 days"],
      ["Zoster: acyclovir, oral","`800 mg` five times daily for 7 to 10 days"],
      ["Zoster: famciclovir, oral","`500 mg` three times daily for 7 days"],
      ["Zoster: valacyclovir, oral","`1 g` three times daily for 7 days"],
      ["Severe VZV or immunocompromised host: acyclovir, IV","`10 to 15 mg/kg` every 8 hours for at least 7 days"],
      ["Resistant HSV or VZV and ophthalmic disease: foscarnet, IV","`40 to 60 mg/kg` every 8 hours until healed"],
      ["Keratoconjunctivitis: ganciclovir, topical","`0.15%` gel, five times daily"],
      ["Keratoconjunctivitis: trifluridine, topical","`1%` solution, every 2 hours while awake"]
    ]},
    {t:"key", label:"The Blueprint Summary: 5 Clinical Pearls {MK}", items:[
      "**Shared mechanism**: all systemic HSV and VZV agents require **viral thymidine kinase** for initial activation, ensuring highly targeted DNA polymerase inhibition.",
      "**The potency gap**: acyclovir and its prodrugs are about 10 times more potent against HSV than VZV, so VZV infections mandate significantly higher dosing thresholds.",
      "**The prodrug advantage**: valacyclovir and famciclovir bypass acyclovir's poor `15 to 20%` oral bioavailability via first-pass metabolism, drastically reducing patient pill burden.",
      "**IV acyclovir precautions**: reserved exclusively for severe, CNS, or immunosuppressed cases. Prevent **crystalline nephropathy** by avoiding rapid infusion and ensuring aggressive hydration.",
      "**Strictly topical exclusions**: trifluridine acts via **unselective host and viral DNA incorporation**, making systemic use highly toxic, so it is reserved strictly for ophthalmic drops."
    ]}
  ]},
  {id:"m19-s7", num:"VII", title:"CMV: Ganciclovir and Valganciclovir", look:"plain", blocks:[
    {t:"prose", text:"Cytomegalovirus (CMV) is also in the family Herpesviridae. The organizing idea for this block is activation: ganciclovir needs the viral **UL97 kinase**, so a UL97 mutation makes it fail, and the two drugs that **do not need phosphorylation** (foscarnet and cidofovir) are the ones that rescue a resistant strain, at the cost of severe renal toxicity."},
    {t:"figure", slot:"m19-f3", num:"Figure No. 3", caption:"CMV antiviral arsenal: core agents (ganciclovir IV, valganciclovir PO), alternatives for resistant disease (foscarnet IV, cidofovir IV), and the novel pipeline (letermovir, brincidofovir, maribavir)."},
    {t:"figure", slot:"m19-f4", num:"Figure No. 4", caption:"CMV mechanism of action map: ganciclovir needs UL97 phosphorylation, cidofovir acts as an alternative substrate causing chain termination, foscarnet directly blocks the pyrophosphate binding site, and letermovir inhibits the DNA terminase complex."},
    {t:"key", label:"Ganciclovir (IV)", items:[
      "**Class: acyclic guanosine derivative.**",
      "**Requires triphosphorylation to become active** and inhibit viral DNA polymerase.",
      "**Requires UL97 kinase activation** to inhibit viral DNA polymerase.",
      "**Administered IV** because of poor oral bioavailability: there is no oral form.",
      "**Cerebrospinal fluid concentrations about `50%` of serum.**",
      "**Half-life**: serum **4 hours**, intracellular **16 to 24 hours**.",
      "**Clearance is renal**, linearly related to creatinine clearance, and it is readily cleared by hemodialysis."
    ]},
    {t:"key", label:"Ganciclovir coverage and indications", items:[
      "Coverage: **CMV, HSV, VZV, EBV, HHV-6, HHV-8**.",
      "Indications: CMV retinitis (intravitreal injections are used for this), **CMV colitis**, **CMV esophagitis**, **CMV pneumonitis**.",
      "**Clinical pearl**: dual therapy with foscarnet delays retinitis progression in AIDS patients better than monotherapy."
    ]},
    {t:"key", label:"Valganciclovir (oral)", items:[
      "**L-valyl ester prodrug**, a **mixture of two diastereomers**.",
      "**Oral bioavailability `60%`**, recommended to take **with food**.",
      "It is the **oral prodrug of ganciclovir**. Because ganciclovir is not available in an oral formulation, patients are often switched to valganciclovir for **step-down therapy**.",
      "After oral administration it is rapidly converted by liver and intestine esterases into ganciclovir, the active form.",
      "Because it becomes ganciclovir in the body it has the **same adverse effects and resistance profile** as IV ganciclovir.",
      "Coverage is the same as ganciclovir: CMV, HSV, VZV, EBV, HHV-6, HHV-8.",
      "Indications: **CMV retinitis**, **CMV esophagitis as a step-down**, and prophylaxis in high-risk solid organ and bone marrow transplant recipients."
    ]},
    {t:"figure", slot:"m19-f5", num:"Figure No. 5", caption:"Conversion of the prodrug to the active form: valganciclovir, an L-valyl ester, is hydrolyzed in the intestinal wall and liver to ganciclovir."},
    {t:"table", title:"Toxicity: ganciclovir and valganciclovir", head:["Group","Detail"], rows:[
      ["**Dose-limiting toxicity**","**Myelosuppression** {OT}, the most common adverse effect of IV ganciclovir. **Reversible, but potentially dose-limiting**. Falls in WBC, platelets and hemoglobin"],
      ["**Secondary effects**","Nausea, diarrhea, fever, rash; headache, insomnia; **peripheral neuropathy**"],
      ["**Drug interactions**","Levels rise with probenecid or trimethoprim. It **increases levels of didanosine** when used concurrently"],
      ["**Local toxicity**","**Intravitreal administration** carries specific risks of **vitreous hemorrhage and retinal detachment**"]
    ]}
  ]},

  {id:"m19-s8", num:"VIII", title:"Foscarnet", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**Class: inorganic pyrophosphate.**",
      "The differentiator: it does not require activation by phosphorylation, so it **bypasses UL97 kinase mutations**.",
      "**Mechanism**: directly inhibits herpesvirus DNA and RNA polymerase and HIV reverse transcriptase by **blocking the pyrophosphate binding site**."
    ]},
    {t:"key", label:"Pharmacokinetics", items:[
      "**Renal clearance**, titrated to creatinine clearance.",
      "**Hemodialysis reduces serum levels by about `50%`.**",
      "**CSF concentration `43 to 67%`.**"
    ]},
    {t:"key", label:"Coverage and indications", items:[
      "Coverage: HSV-1, HSV-2, VZV, CMV, EBV, HHV-6, HHV-8, HIV-1, HIV-2. It has certain activity against HIV but is **not primarily the medication for HIV**.",
      "**End-organ CMV**: retinitis, colitis, esophagitis.",
      "**Ganciclovir-resistant strains**: when ganciclovir resistance occurs, foscarnet is the preferred alternative and becomes the drug of choice.",
      "**Acyclovir-resistant HSV and VZV.**"
    ]},
    {t:"key", label:"Administration logistics", items:[
      "**Requires large fluid volumes** because of poor solubility.",
      "**Requires a dedicated infusion pump** to control rate and prevent toxicity, since infusion pumps regulate the flow rate of the medication."
    ]},
    {t:"table", title:"Toxicity of foscarnet", head:["System","Detail"], rows:[
      ["**Renal**","**Renal impairment**, requiring **mandatory saline preloading** and avoidance of other nephrotoxins. **Genital ulcerations** caused by high levels of ionized drug in the urine"],
      ["**Electrolyte shifts**","**Hypocalcemia or hypercalcemia**, **hypophosphatemia or hyperphosphatemia**, **hypokalemia**, **hypomagnesemia**"],
      ["**CNS**","Headache, hallucinations, **seizures**. **Seizure risk increases sharply with concurrent imipenem**"],
      ["**Hematologic**","**Anemia**, with additive risk alongside zidovudine"],
      ["**Systemic**","Nausea, vomiting, elevated liver enzymes (AST and ALT), fatigue"]
    ]}
  ]},

  {id:"m19-s9", num:"IX", title:"Cidofovir", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**Class: cytosine nucleotide analog.**",
      "Acts as both a potent inhibitor and an alternative substrate.",
      "Competitively inhibits DNA synthesis by incorporating into the viral DNA chain, giving chain termination."
    ]},
    {t:"key", label:"Pharmacokinetics and coverage", items:[
      "**Eliminated by active renal tubular secretion**, which is exactly why probenecid works as a protective measure.",
      "High-flux hemodialysis reduces serum levels by about `75%`.",
      "Coverage is the **same as foscarnet**: HSV-1, HSV-2, VZV, CMV, EBV, HHV-6, HHV-8, HIV-1, HIV-2, again with HIV activity that is not its primary role.",
      "Indication: **treatment of CMV retinitis**, given intravenously."
    ]},
    {t:"table", title:"Toxicity of cidofovir", head:["Item","Detail"], rows:[
      ["**Primary toxicity**","**Dose-dependent proximal tubular nephrotoxicity**"],
      ["**Manifestations**","Proteinuria, azotemia, metabolic acidosis, **Fanconi's syndrome**"],
      ["**Mandatory requirement**","Dose must be adjusted for creatinine clearance and urine protein before every single infusion"]
    ]},
    {t:"figure", slot:"m19-f6", num:"Figure No. 6", caption:"Cidofovir infusion and probenecid dosing timeline: high-dose probenecid 2 g three hours before with aggressive normal saline hydration, the infusion at time zero, then 1 g probenecid at 2 hours and again at 8 hours."},
    {t:"note", label:"Doc's note on probenecid", text:"If you will administer a high dose, give probenecid, which blocks the active tubular secretions to spare the kidneys. Administer high-dose probenecid 2 g, then infuse the cidofovir, then give another 1 g of probenecid after 2 hours and another 1 g after 8 hours, or after 6 hours of infusion."}
  ]},

  {id:"m19-s10", num:"X", title:"Letermovir and the Experimental CMV Agents", look:"plain", blocks:[
    {t:"key", label:"Letermovir (oral and IV)", items:[
      "A **novel agent** available in **both oral and IV formulations**.",
      "**Mechanism**: inhibits the **CMV DNA terminase complex**, blocking viral DNA packaging and processing.",
      "**Advantage**: **highly specific to CMV**, with preserved activity against isolates resistant to other standard agents, so there is **no cross-resistance**.",
      "**Indication**: CMV prophylaxis in adult CMV-seropositive allogeneic hematopoietic stem cell transplant recipients."
    ]},
    {t:"key", label:"Brincidofovir", items:[
      "A **lipophilic prodrug of cidofovir** with a similar mechanism but less nephrotoxicity.",
      "**Use is limited by GI toxicity.**",
      "**Evaluated for smallpox and adenoviremia.**"
    ]},
    {t:"key", label:"Maribavir", items:[
      "Highly specific activity against CMV isolates via direct inhibition of the UL97 protein."
    ]}
  ]},

  {id:"m19-s11", num:"XI", title:"CMV: The Reference Tables and Takeaways", look:"plain", blocks:[
    {t:"table", title:"Table No. 5 · The Toxicity Matrix", head:["Agent","Primary toxicity","Secondary effects","Required mitigation"], rows:[
      ["**Ganciclovir / Valganciclovir**","**Myelosuppression** (bone marrow)","Peripheral neuropathy, didanosine interaction","Monitor CBC closely; potentially dose-limiting"],
      ["**Foscarnet**","**Renal** and **severe electrolyte shifts** (hypo or hyper calcium and phosphate; hypo potassium and magnesium); **CNS seizures**","**Genital ulcers** from ionized drug","**Saline preloading**, infusion pump, **avoid imipenem**"],
      ["**Cidofovir**","**Proximal tubular nephrotoxicity** (Fanconi syndrome)","Proteinuria, azotemia","**Mandatory high-dose probenecid** plus aggressive IV hydration"]
    ]},
    {t:"table", title:"Table No. 6 · Dosing and Administration Guide", head:["Agent (route)","Clinical use","Induction dose","Maintenance or prophylaxis dose"], rows:[
      ["**Valganciclovir (PO)**","CMV retinitis or prophylaxis","`900 mg` twice daily for 21 days","`900 mg` daily"],
      ["**Letermovir (PO/IV)**","CMV prophylaxis in transplant","None","`480 mg` once daily, oral or IV over 1 hour"],
      ["**Ganciclovir (IV)**","CMV retinitis","`5 mg/kg` every 12 hours for 14 to 21 days","`5 mg/kg/day`, or `6 mg/kg` five times a week"],
      ["**Foscarnet (IV)**","CMV retinitis","`60 mg/kg` every 8 hours, or `90 mg/kg` every 12 hours, for 14 to 21 days","`90 to 120 mg/kg/day`"],
      ["**Cidofovir (IV)**","CMV retinitis","`5 mg/kg` weekly for 2 weeks","`5 mg/kg` every week"]
    ]},
    {t:"key", label:"Key clinical takeaways {MK}", items:[
      "**The cornerstone**: ganciclovir (IV) and its oral prodrug valganciclovir are foundational for CMV treatment, but require strict monitoring for **dose-limiting myelosuppression**.",
      "**Overcoming resistance**: foscarnet and cidofovir **bypass UL97 kinase mutations**, making them critical for resistant strains, but they carry severe renal and electrolyte liabilities.",
      "**Strict mitigation**: you cannot administer cidofovir without **high-dose probenecid and hydration**; foscarnet requires saline preloading and pump control.",
      "**Renal vigilance**: every major CMV antiviral except novel agents like letermovir is **cleared by the kidneys** and requires meticulous dose adjustment based on creatinine clearance. Aside from HIV patients, **kidney transplant patients should be wary**, because these drugs can harm the transplanted kidney."
    ]}
  ]},
  {id:"m19-s12", num:"XII", title:"Antihepatitis Agents: The Core Paradigm", look:"plain", blocks:[
    {t:"table", title:"Table No. 7 · Core Paradigm of HBV and HCV", head:["Hepatitis B (HBV)","Hepatitis C (HCV)"], rows:[
      ["**Core paradigm: SUPPRESSION** (control, not cure)","**Core paradigm: ERADICATION** (viral cure)"],
      ["Suppress HBV DNA to undetectable levels","Achieve **sustained virologic response** (viral eradication)"],
      ["**Seroconvert HBeAg**, or rarely HBsAg, from positive to negative","Prevent progression to cirrhosis in chronic patients"],
      ["Reduce elevated hepatic transaminase levels","**CRITICAL IMPERATIVE: genotype mapping is mandatory** to guide therapy"]
    ]},
    {t:"key", label:"The one-line distinction", items:[
      "Hepatitis B is a DNA virus; Hepatitis C is an RNA virus.",
      "In HBV the virus **cannot be completely eradicated**, which makes it unique compared with antibacterial treatment, so HBV is suppressed to undetectable levels in the blood."
    ]},
    {t:"figure", slot:"m19-f7", num:"Figure No. 7", caption:"Hepatitis B life cycle and pharmacological targets: interferon alfa boosts innate and adaptive immunity and blocks integration and transcription, while the nucleos(t)ide analogues compete with natural nucleotides to terminate chain synthesis during encapsidation and reverse transcription."},
    {t:"key", label:"Interferon alfa at the two targets", items:[
      "**Boosts innate and adaptive immunity**, affecting NK cells.",
      "**Blocks integration and transcription**, affecting the DNA itself."
    ]}
  ]},

  {id:"m19-s13", num:"XIII", title:"Interferon Alfa", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "An **immunomodulatory agent**.",
      "**Mechanism**: **binds cell membrane receptors**, inhibiting viral penetration, translation and release, and augments cytotoxic T cells and macrophage phagocytosis."
    ]},
    {t:"key", label:"Pharmacokinetics", items:[
      "**Filtered at the glomerulus.**",
      "Undergoes rapid proteolytic degradation during tubular reabsorption, so systemic circulation detection is negligible."
    ]},
    {t:"table", title:"Adverse effects and contraindications", head:["Item","Detail"], rows:[
      ["**Flu-like syndrome**","Occurs in over `30%` of patients within the first week, typically **6 hours post-dose**. Headache, fever, chills, myalgias. **Tends to resolve with continued use**"],
      ["**Strict contraindications**","**Hepatic cirrhosis with decompensation**, **autoimmune disease**, **history of cardiac arrhythmia**"],
      ["**Caution required**","Psychiatric, thyroid or ischemic cardiac disease, and severe renal insufficiency"],
      ["**Before starting**","Requires psychiatric evaluation and a TSH request prior to giving interferon alfa"]
    ]}
  ]},

  {id:"m19-s14", num:"XIV", title:"The Nucleos(t)ide Analogues for HBV", look:"plain", blocks:[
    {t:"key", label:"Entecavir, a preferred agent", items:[
      "**Class: guanosine nucleoside analog.**",
      "**Efficacy**: greater HBV DNA suppression compared with lamivudine and adefovir.",
      "About `100%` oral bioavailability, but decreased by food, so it **must be taken on an empty stomach**.",
      "**Well tolerated**: headache, fatigue, dizziness.",
      "**Warning**: co-administration with drugs reducing renal function or tubular secretion **increases serum concentrations**."
    ]},
    {t:"key", label:"Tenofovir, the other preferred agent", items:[
      "**Class: guanosine nucleotide analog**, in **disoproxil and alafenamide** formulations.",
      "**Efficacy**: high rate of virologic response and histologic improvement.",
      "**The resistance advantage**: maintains activity against lamivudine- and entecavir-resistant isolates, though reduced against adefovir-resistant strains.",
      "**Low rate of resistance emergence.**"
    ]},
    {t:"note", label:"Source note", text:"The trans lists tenofovir as a guanosine nucleotide analog in its drug profile and as an adenosine nucleotide analog in Table No. 8 and in Case 04. Tenofovir is in fact an adenosine analogue; both wordings are kept here as the trans gives them."},
    {t:"key", label:"Lamivudine", items:[
      "**Class: cytosine nucleoside analog.**",
      "Before, lamivudine was preferred, but now entecavir and tenofovir have superior data.",
      "**Mechanism**: competes with deoxycytidine triphosphate, giving **chain termination**.",
      "Excellent safety profile at HBV doses, but heavily limited by high rates of viral resistance."
    ]},
    {t:"key", label:"Adefovir", items:[
      "**Class: adenine nucleotide analog.** A **non-preferred agent**.",
      "**Slower suppression**, and **least likely to induce HBeAg seroconversion**, which is what we want as part of the core paradigm of treatment.",
      "**Dose-dependent nephrotoxicity.**",
      "Its by-product pivalic acid esterifies free carnitine, decreasing levels, though **no supplementation is needed**."
    ]},
    {t:"key", label:"Telbivudine", items:[
      "**Class: thymidine nucleoside analog.**",
      "Phosphorylated to the active **triphosphate** form, with an intracellular half-life of `14` hours, **unaffected by food**.",
      "**Mild adverse effects**: fatigue, cough, rash."
    ]},
    {t:"table", title:"Table No. 8 · Nucleos(t)ide Analogue Summary", head:["Status","Agent","Class"], rows:[
      ["**Preferred**","**Entecavir**","Guanosine nucleoside analog"],
      ["**Preferred**","**Tenofovir**","Adenosine nucleotide analog"],
      ["**Non-preferred**","**Adefovir**","Adenine nucleotide analog"],
      ["**Non-preferred**","**Lamivudine**","Cytosine nucleoside analog"],
      ["**Non-preferred**","**Telbivudine**","Thymidine nucleoside analog"]
    ]}
  ]},

  {id:"m19-s15", num:"XV", title:"HCV: Traditional Therapy and Ribavirin", look:"plain", blocks:[
    {t:"key", label:"The historical standard", items:[
      "Pegylated interferon-alfa combined with daily oral ribavirin was the historical standard, **active against all HCV genotypes**.",
      "Still used in specific regimens or hard-to-treat populations, genotype 1 or 4."
    ]},
    {t:"key", label:"Ribavirin", items:[
      "**Class: guanosine analog**, which inhibits viral RNA-dependent polymerase and the capping of mRNA.",
      "**Unique pharmacokinetics**: absolute oral bioavailability `45 to 64%`. It increases with high-fat meals and decreases with antacids, which is the opposite of entecavir.",
      "**Critical toxicity**: **dose-dependent hemolytic anemia** in `10 to 20%` of patients.",
      "Also causes **depression, irritability and insomnia**."
    ]},
    {t:"figure", slot:"m19-f8", num:"Figure No. 8", caption:"The HCV genome bar and the three drug suffixes: NS3/4A protease inhibitors are the -previrs, NS5A inhibitors are the -asvirs, and NS5B polymerase inhibitors are the -buvirs. The suffix of the drug explicitly identifies its genomic target."}
  ]},

  {id:"m19-s16", num:"XVI", title:"The HCV Direct-Acting Antivirals", look:"plain", blocks:[
    {t:"key", label:"Polymerase inhibitors (-buvirs): sofosbuvir", items:[
      "A **nucleotide analog**.",
      "Target: HCV NS5B RNA-dependent RNA polymerase, genotypes 1, 2, 3 and 4.",
      "**Administration**: once daily, with or without food, used in combination for **12 to 24 weeks**.",
      "**Crucial interaction alert**: sofosbuvir is a **substrate of the drug transporter P-glycoprotein**, so potent intestinal P-gp inducers must not be co-administered."
    ]},
    {t:"key", label:"Protease inhibitors (-previrs): boceprevir, simeprevir, telaprevir", items:[
      "**Target: cleavage-blocking NS3/4A protease.**",
      "**Administration**: often initiated alongside or after peginterferon plus ribavirin, with duration depending on achieving undetectable virus.",
      "**Crucial interaction alert**: these are both inhibitors and substrates of CYP3A, giving a high risk for cytochrome-mediated drug interactions."
    ]},
    {t:"table", title:"Table No. 9 · Genotype Mapping of HCV Combination Regimens", head:["HCV genotype","Regimen","Duration"], rows:[
      ["**1 to 6 (pan-genotypic core)**","Glecaprevir / Pibrentasvir","12 weeks"],
      ["**1 to 6 (pan-genotypic core)**","Velpatasvir / Sofosbuvir","12 weeks"],
      ["**1 to 6 (pan-genotypic core)**","Voxilaprevir / Sofosbuvir / Velpatasvir","12 weeks"],
      ["**1, 4**","Elbasvir / Grazoprevir","Not stated"],
      ["`1, 4, 5, 6`","Ledipasvir / Sofosbuvir","Not stated"],
      ["**2, 3**","Sofosbuvir plus Ribavirin","Not stated"],
      ["**1 only**","Simeprevir / Sofosbuvir, or Paritaprevir / Ritonavir / Ombitasvir plus Dasabuvir plus Ribavirin","Not stated"]
    ]},
    {t:"table", title:"The Golden Rules of Hepatitis Pharmacotherapy", head:["","HBV (CONTROL)","HCV (CURE)"], rows:[
      ["**Goal**","Long-term viral suppression","Viral eradication driven by genotype"],
      ["**First line**","**Entecavir** (empty stomach) or **tenofovir** (covers resistance)","**DAAs**: -previrs for protease, -asvirs for NS5A, -buvirs for polymerase"],
      ["**The landmine**","Always monitor renal function and adjust for tubular secretion interactions. Watch for the over `30%` flu-like syndrome if using interferon","Drug-drug interactions dictate therapy viability. Protease inhibitors hit **CYP3A**; sofosbuvir is vulnerable to **P-gp inducers**; ribavirin causes **dose-dependent hemolytic anemia**"]
    ]},
    {t:"ai", title:"See AI explanation", items:[
      {p:"The trans gives the three HCV suffixes in Figure No. 8 and the golden rules as a list. The reasoning below is AI-added to connect the suffix to the genome position and to the interaction risk."},
      {h:"Reading an HCV regimen from its suffixes"},
      {why:[
        {icon:"P", tone:"violet", title:"-previr means NS3/4A protease", text:"Glecaprevir, simeprevir, voxilaprevir, grazoprevir, paritaprevir.", why:"The protease cleaves the viral polyprotein, so blocking it leaves uncut, non-functional proteins; these drugs are the CYP3A offenders."},
        {icon:"A", tone:"teal", title:"-asvir means NS5A", text:"Pibrentasvir, velpatasvir, ledipasvir, elbasvir, ombitasvir, daclatasvir.", why:"NS5A organizes the replication complex, so these drugs collapse the assembly step rather than an enzyme reaction."},
        {icon:"B", tone:"orange", title:"-buvir means NS5B polymerase", text:"Sofosbuvir and dasabuvir.", why:"Sofosbuvir is a nucleotide analogue that terminates the RNA chain, and because it is a P-glycoprotein substrate, a P-gp inducer such as rifampicin or St John's wort can make the whole regimen fail."},
        {icon:"!", tone:"red", title:"Why genotype mapping is mandatory", text:"HBV is suppressed, HCV is cured.", why:"Cure depends on matching the right combination to the genotype, so a genotype is needed before therapy in a way that HBV treatment never requires."}
      ]}
    ]}
  ]},

  {id:"m19-s17", num:"XVII", title:"Hepatitis and Herpes Cases from the Trans", look:"plain", blocks:[
    {t:"case", label:"Case 01 · The Independent Operator", prompt:"Your patient has a severe HSV infection that has proven resistant to standard acyclovir therapy. You reach for an IV drug that does not need any help from the virus to start working: it directly inhibits the viral DNA polymerase without requiring activation by viral kinases. Who am I, and what classic dose-limiting toxicities must you monitor for?", answer:"**FOSCARNET.** You must monitor for nephrotoxicity and electrolyte imbalances (Ca, P, K, Mg). Foscarnet is an inorganic pyrophosphate that directly blocks the pyrophosphate binding site of viral DNA polymerase and reverse transcriptase, and does not need phosphorylation. It is the go-to agent for acyclovir-resistant HSV and VZV and for ganciclovir-resistant CMV. Because clearance is strictly renal, aggressive saline preloading is crucial and dosages must be titrated to creatinine clearance."},
    {t:"case", label:"Case 02 · The Bone Marrow Bully", prompt:"You are treating a patient with AIDS for CMV retinitis. The IV drug you choose is highly effective but notorious for causing dose-limiting myelosuppression. Later the patient asks if there is a pill they can take for CMV prophylaxis after their upcoming solid organ transplant. What is the primary IV drug, and what is its highly bioavailable oral prodrug counterpart?", answer:"**IV GANCICLOVIR** for treatment and **oral VALGANCICLOVIR** for prophylaxis or treatment. Ganciclovir requires activation by the virus-specified protein kinase UL97 in CMV-infected cells, its most common adverse effect is reversible, dose-limiting myelosuppression, and its oral bioavailability is exceptionally poor. Valganciclovir was developed specifically to solve the oral absorption issue: this L-valyl ester prodrug has `60%` oral bioavailability and should be taken with food."},
    {t:"case", label:"Case 03 · The High-Maintenance Hydrator", prompt:"A patient requires treatment for CMV retinitis. The antiviral you select is notoriously tough on the kidneys, frequently causing dose-dependent proximal tubular nephrotoxicity with proteinuria and azotemia. Before you can even start the infusion, nursing must execute a strict pre-game protocol involving aggressive saline hydration and high-dose probenecid. Which antiviral demands this intense pre-infusion preparation?", answer:"**IV CIDOFOVIR.** It is a cytosine nucleotide analog that competitively inhibits viral DNA synthesis. Cidofovir is eliminated by active renal tubular secretion, so probenecid is mandatory because it blocks that active secretion, keeping the drug out of the renal tubule and significantly decreasing the risk of severe nephrotoxicity. The pre-flight checklist is: adjust dosage for calculated creatinine clearance, aggressive normal saline prehydration, and high-dose probenecid (`2 g` before, `1 g` at 2 and 8 hours post-infusion)."},
    {t:"case", label:"Case 04 · The Fasting Fighter", prompt:"You are counseling a patient newly diagnosed with chronic Hepatitis B. You prescribe a potent guanosine nucleoside analog that boasts excellent suppression of HBV DNA levels and a near 100 percent oral bioavailability. However, you must sternly warn the patient about one specific dietary restriction to maintain this high absorption rate. Which drug is this, and what is the cardinal dietary rule?", answer:"**ENTECAVIR.** You must take it on an **empty stomach**, because food drastically decreases its about `100%` bioavailability. Tenofovir, the other preferred agent, is an adenosine analog crucial for maintaining activity against lamivudine- and entecavir-resistant HBV strains. Adefovir is an adenine analog with slower suppression whose metabolism creates pivalic acid, which can decrease carnitine levels, though supplementation is not required."},
    {t:"case", label:"Case 05 · The Anemia Assassin", prompt:"A patient receiving a traditional combination regimen for Hepatitis C complains of severe fatigue and irritability. Bloodwork reveals a dose-dependent hemolytic anemia. The culprit is a guanosine analog known to interfere with GTP synthesis and viral mRNA capping. Which drug is responsible for this classic side effect?", answer:"**RIBAVIRIN.** The drug blocks GTP synthesis, inhibits viral mRNA capping and inhibits viral RNA polymerase. It was historically used alongside pegylated interferon alfa, which notoriously causes a prominent, rapid flu-like syndrome. Unlike entecavir, ribavirin's absolute oral bioavailability of `45 to 64%` actually increases with high-fat meals and decreases with antacids. Dose-dependent hemolytic anemia is the primary, defining concern, occurring in `10 to 20%` of patients."},
    {t:"case", label:"Case 06 · The Crystal Culprit", prompt:"A patient is rushed to the ICU with herpes encephalitis. You aggressively start IV therapy with the treatment of choice. Two days later their serum creatinine spikes. This drug, which requires three specific phosphorylation steps to work, has precipitated in the renal tubules. What is the drug, and what is the first enzyme required for its activation?", answer:"**ACYCLOVIR.** The first enzyme is **virus-specified thymidine kinase**. The chain runs acyclovir, then virus-specified thymidine kinase to monophosphate, then host kinases to di- and triphosphate. This acyclic guanosine derivative is completely inactive until phosphorylated, and because the crucial first step requires a viral enzyme, the drug is activated only inside infected cells, making it highly specific. Intravenous infusion can cause reversible crystalline nephropathy, largely preventable by ensuring adequate hydration and strictly avoiding rapid IV infusion rates."},
    {t:"case", label:"Case 07 · The Membrane Bouncer", prompt:"Most of the heavy hitters in your antiviral arsenal work deep inside the cell to inhibit DNA or RNA polymerase. But this topical, 22-carbon aliphatic alcohol works like a bouncer at a club door: it prevents the viral envelope from ever fusing with the host cell membrane. What is this uniquely acting drug, commonly used for recurrent orolabial herpes?", answer:"**DOCOSANOL.** Unlike nucleoside analogs such as acyclovir and penciclovir that competitively inhibit DNA synthesis from the inside, this saturated 22-carbon aliphatic alcohol blocks viral entry from the outside. By inhibiting fusion between the host cell plasma membrane and the HSV envelope it stops viral replication before it can even begin. It is available as a `10%` topical cream and is highly specific for the treatment of recurrent herpes labialis."}
  ]},
  {id:"m19-s18", num:"XVIII", title:"Antiretroviral Pharmacology: The Cornerstone", look:"plain", blocks:[
    {t:"key", label:"Combination Antiretroviral Therapy (cART)", items:[
      "Also known as **Highly Active Antiretroviral Therapy (HAART)**, cART is the **absolute standard of care**. Treatment requires a combination of at least 3 active drugs from different classes.",
      "**The why**: targeting the virus at multiple, distinct stages of its lifecycle simultaneously is required to **prevent the rapid development of drug resistance**.",
      "**Clinical rule**: treatment is indicated for everyone with HIV infection, strictly regardless of their current CD4 count (US DHHS guidelines)."
    ]},
    {t:"table", title:"Target acquisition: the HIV life cycle", head:["Step","Blocked by"], rows:[
      ["**Binding and fusion**","**CCR5 antagonists** (maraviroc) and **fusion inhibitors** (enfuvirtide)"],
      ["**Reverse transcription**","**NRTIs and NNRTIs**, halting RNA to DNA conversion"],
      ["**Integration**","**INSTIs**, halting viral DNA insertion into the host genome"],
      ["**Transcription and assembly**","Not directly targeted by the current classes"],
      ["**Budding and maturation**","**Protease inhibitors**, preventing cleavage into mature, infectious virions"]
    ]},
    {t:"figure", slot:"m19-f9", num:"Figure No. 9", caption:"Life cycle of HIV and pharmacological targets: binding and fusion, reverse transcription, integration, transcription and assembly, then budding and maturation."},
    {t:"key", label:"Batch 2028 notes {OT}", items:[
      "The life cycle starts when the virus **gp120** attaches to the CD4 receptor and the CCR5 or CXCR4 coreceptor on the host cell. Blocked by **CCR5 receptor antagonists**.",
      "After binding, **fusion and uncoating** happen, producing RNA which will undergo reverse transcription. Blocked by **fusion inhibitors**.",
      "**Reverse transcription** converts the RNA into DNA. Blocked by **NRTIs and NNRTIs**.",
      "Viral DNA integrates into the host genome via integrase. Blocked by **INSTIs**.",
      "This DNA undergoes **transcription in the nucleus**, producing RNA that becomes a virion (**assembly**), then **budding and maturation** happen and the virus is released. Blocked by **protease inhibitors**.",
      "In every step there will be an interruption of the life cycle."
    ]}
  ]},

  {id:"m19-s19", num:"XIX", title:"Decoding the Antiretroviral Arsenal", look:"plain", blocks:[
    {t:"checks", title:"The suffix code {MK}", items:[
      {k:"NRTIs", v:"-BINE, -DINE, -SINE. EmtricitaBINE, ZidovuDINE, LamivuDINE, DidanoSINE. Exceptions: TenofOVIR and AbacAVIR."},
      {k:"NNRTIs", v:"-VIR- in the middle. DelaVIRdine, NeVIRapine, EfaVIRenz, EtraVIRine, RilpiVIRine."},
      {k:"PIs", v:"-NAVIR. RitoNAVIR, AtazaNAVIR, DaruNAVIR, LopiNAVIR."},
      {k:"INSTIs", v:"-GRAVIR. RalteGRAVIR, ElviteGRAVIR, DoluteGRAVIR."},
      {k:"No suffix", v:"Maraviroc (CCR5), enfuvirtide (fusion), ibalizumab (CD4 binding)."}
    ]},
    {t:"figure", slot:"m19-f10", num:"Figure No. 10", caption:"Antiretrovirals by suffix: the five classes with their identifying endings and the critical exceptions, tenofovir and abacavir."},
    {t:"prose", text:"**The universal cART equation** is the second organizing idea. **The backbone of ART is TWO NRTIs.** The **anchor drug** can be 1 NNRTI, 1 protease inhibitor, or 1 integrase inhibitor, and the regimen is named after whichever anchor is chosen."},
    {t:"figure", slot:"m19-f11", num:"Figure No. 11", caption:"The universal cART equation: NRTI 1 plus NRTI 2 plus an anchor drug equals cART."},
    {t:"table", title:"The three kinds of regimen", head:["Anchor","Name","Example"], rows:[
      ["**1 NNRTI**","NNRTI-based","Tenofovir + Emtricitabine + **Efavirenz**"],
      ["**1 protease inhibitor**","PI-based","Tenofovir + Emtricitabine + **Atazanavir/Ritonavir**"],
      ["**1 integrase inhibitor**","INSTI-based","Tenofovir + Emtricitabine + **Dolutegravir**"]
    ]}
  ]},

  {id:"m19-s20", num:"XX", title:"First-Line ART Regimens and the Shift to TLD", look:"plain", blocks:[
    {t:"table", title:"Table No. 10 · First-line ART regimens", head:["Preferred regimen (strong WHO recommendation)","Alternative first-line regimens"], rows:[
      ["**Tenofovir + Lamivudine + Efavirenz** (fixed-dose combination)","Zidovudine + Lamivudine + Efavirenz"],
      ["","Tenofovir + Lamivudine + Dolutegravir"],
      ["","Tenofovir + Lamivudine + Efavirenz (lower dose)"],
      ["","Tenofovir + Lamivudine + Nevirapine"]
    ], caption:"DOH 2018 specific note: Abacavir + Lamivudine + Efavirenz is also recognized."},
    {t:"key", label:"The 2020 shift", items:[
      "By 2020 the DOH now prescribes Tenofovir + Lamivudine + Dolutegravir as FIRST-LINE.",
      "**The problem with efavirenz** is that, since it is widely used, there is **significant resistance** to it. Another reason is its **notorious CNS effects** such as **vivid dreams and dizziness**.",
      "Dolutegravir does not have those CNS effects and is well tolerated."
    ]},
    {t:"key", label:"Why HTAC recommends TLD (Tenofovir / Lamivudine / Dolutegravir)", items:[
      "**Superior efficacy**: statistically significant superiority in achieving **viral suppression at 48 and 96 weeks** (high-quality evidence) compared with efavirenz-based regimens.",
      "**Enhanced safety**: lower odds of treatment-related adverse events compared with standard-dose efavirenz regimens.",
      "**Economic viability**: cost projections demonstrate **no additional cost to the government** for using TLD versus TLEfv for treatment-naive people living with HIV."
    ]}
  ]},

  {id:"m19-s21", num:"XXI", title:"Nucleoside Reverse Transcriptase Inhibitors (NRTIs)", look:"plain", blocks:[
    {t:"table", title:"Tenofovir: the two formulations", head:["Formulation","What to watch"], rows:[
      ["**TDF (disoproxil fumarate)**","Watch for **renal insufficiency and bone density loss**"],
      ["**TAF (alafenamide)**","Newer formulation; safer renal and bone profile, but note **increased creatinine and proteinuria**"]
    ]},
    {t:"key", label:"Emtricitabine and lamivudine", items:[
      "**Interchangeable partners.**",
      "**Clinical rule: do NOT administer concurrently.**",
      "Both are generally well tolerated; **emtricitabine may cause hyperpigmentation**."
    ]},
    {t:"key", label:"Abacavir: the critical red flag {MK}", items:[
      "**Mandatory testing to rule out the HLA-B*5701 allele prior to initiation**, to prevent **severe, potentially fatal hypersensitivity reactions**.",
      "**Avoid alcohol.**"
    ]},
    {t:"key", label:"Zidovudine", items:[
      "**Hallmark toxicity: bone marrow suppression.**",
      "Clinical presentation: **macrocytic anemia, neutropenia, myopathy**.",
      "**Rule**: avoid concurrent use with **stavudine** or myelosuppressive drugs such as **ganciclovir and ribavirin**."
    ]},
    {t:"key", label:"Didanosine (DDI) and stavudine", items:[
      "**Hallmark toxicities: peripheral neuropathy and pancreatitis.**",
      "**Didanosine** must be taken on an **empty stomach**.",
      "**Stavudine** carries a risk of rapidly progressive ascending neuromuscular weakness, rare but severe. **Avoid concurrent neuropathic drugs.**"
    ]}
  ]},

  {id:"m19-s22", num:"XXII", title:"NNRTIs, Protease Inhibitors and INSTIs", look:"plain", blocks:[
    {t:"key", label:"Efavirenz", items:[
      "**Key effects**: **neuropsychiatric symptoms, vivid dreams, rash**. **Teratogenic in primates.**",
      "**Administration**: must take on an **empty stomach, at bedtime**, so the patient sleeps through the CNS effects."
    ]},
    {t:"key", label:"Nevirapine", items:[
      "**Key effects**: **hepatitis, occasionally fulminant**, and **rash**. Requires a 14-day dose escalation at initiation.",
      "**Inducers that decrease nevirapine levels**: rifampin, rifabutin, St John's wort.",
      "**Inhibitors that increase nevirapine levels**: fluconazole, ketoconazole, clarithromycin."
    ]},
    {t:"key", label:"Protease inhibitors (-navir)", items:[
      "**Mechanism**: **blocks viral maturation**, resulting in **immature, non-infectious virions**.",
      "Ritonavir and cobicistat are boosters: used **not for their antiviral activity** but to **intentionally inhibit liver metabolism**, boosting the plasma levels of primary PIs and allowing lower, less frequent dosing.",
      "**Atazanavir**: causes **indirect hyperbilirubinemia** (benign jaundice). **Avoid antacids**, because it requires an acidic environment.",
      "**Darunavir**: requires caution or avoidance in patients with sulfa allergies. Causes **hyperlipidemia**.",
      "**Class effect**: generally taken with food, and associated with **metabolic syndrome** (hyperlipidemia, fat redistribution)."
    ]},
    {t:"key", label:"Integrase inhibitors (-gravir)", items:[
      "**Dolutegravir**: **first-line prominence**. Side effects: **insomnia, headache, elevated liver enzymes**.",
      "**Bictegravir**: causes **elevated total bilirubin and serum creatinine**.",
      "**Class rule**: separate dosing from antacids and polyvalent cations by 2 hours or more."
    ]},
    {t:"key", label:"Entry and fusion inhibitors", items:[
      "**Maraviroc (CCR5 inhibitor)**: active only against CCR5-tropic virus, and requires tropism testing prior to use.",
      "**Enfuvirtide (fusion inhibitor)**: given by subcutaneous injection, `90 mg` twice daily, and causes **injection site reactions**.",
      "**Ibalizumab**: **binds the CD4 receptor**. Requires a single large IV loading dose, then maintenance every 2 weeks."
    ]}
  ]},

  {id:"m19-s23", num:"XXIII", title:"ARV Adverse Effects and Administration Rules", look:"plain", blocks:[
    {t:"table", title:"Table No. 11 · If the patient presents with, suspect this ARV", head:["Presentation","Suspect"], rows:[
      ["**Severe hypersensitivity** (check HLA-B*5701)","**Abacavir**"],
      ["**Macrocytic anemia or neutropenia**","**Zidovudine**"],
      ["**Vivid dreams or neuropsychiatric symptoms**","**Efavirenz**"],
      ["**Jaundice with indirect hyperbilirubinemia**","**Atazanavir**"],
      ["**Peripheral neuropathy and pancreatitis**","**Didanosine and stavudine**"],
      ["**Severe rash and fulminant hepatitis**","**Nevirapine**"],
      ["**Injection site reactions (subcutaneous)**","**Enfuvirtide**"]
    ], caption:"The trans writes the nevirapine row as severe rash and fulminant pancreatitis; the drug's own profile gives hepatitis, which is what is meant."},
    {t:"table", title:"Administration rules {MK}", head:["Rule","Drugs"], rows:[
      ["**Strictly on an EMPTY stomach**","**Efavirenz** (at bedtime, to sleep through the CNS effects), **didanosine**, **indinavir** (which requires `48 oz` of liquid daily to prevent nephrolithiasis)"],
      ["**Take WITH food**","Most protease inhibitors: atazanavir, darunavir, nelfinavir, ritonavir, tipranavir. Also **rilpivirine** and **etravirine**"],
      ["**Separate from ANTACIDS**","All INSTIs (dolutegravir, bictegravir, elvitegravir): separate by **2 hours or more**. **Atazanavir** requires an acidic gastric environment. **Delavirdine**: separate by **1 hour or more**"]
    ]},
    {t:"key", label:"Experimental and next-generation agents", items:[
      "**Fostemsavir**: a **first-in-class CD4 attachment inhibitor**. Active regardless of viral tropism and exhibits absolutely no cross-resistance to any existing ARV compound.",
      "**Cabotegravir**: a **next-generation integrase inhibitor**, formulated as a **long-acting injectable** given intramuscularly once per month in combination with rilpivirine, completely bypassing the burden of daily oral compliance."
    ]}
  ]},
  {id:"m19-s24", num:"XXIV", title:"Influenza: Neuraminidase Inhibitors", look:"plain", blocks:[
    {t:"note", label:"The organizing note", text:"Viral eradication depends on interrupting specific lifecycle stages: uncoating, replication, or release."},
    {t:"figure", slot:"m19-f12", num:"Figure No. 12", caption:"Viral life cycle and neuraminidase inhibitor mechanism, with each class mapped to the step it blocks: entry, uncoating, nucleic acid synthesis, integration and transcription, packaging and assembly, and viral release."},
    {t:"key", label:"Neuraminidase inhibitors (NAIs)", items:[
      "**Mechanism**: halt the spread of infection by interfering with the release of progeny influenza A and B viruses from infected host cells.",
      "**Initiating within the window decreases**: duration of symptoms, viral shedding and transmission, rates of pneumonia, asthma exacerbations, and hospitalization and mortality.",
      "**The three NAIs**: oral **oseltamivir**, inhaled **zanamivir**, and intravenous **peramivir**, which is given as a single dose. Raltegravir, by contrast, belongs to the HIV integrase inhibitors and has no role in influenza."
    ]},
    {t:"figure", slot:"m19-f13", num:"Figure No. 13", caption:"The 48-hour efficacy window: viral replication peaks at about 48 hours from symptom onset, so initiation of a 5-day course within 48 hours is crucial."},
    {t:"table", title:"Table No. 12 · Oseltamivir versus Zanamivir", head:["Feature","Oseltamivir","Zanamivir"], rows:[
      ["**Administration route**","Oral, also available in IV","**Inhalation directly to the respiratory tract** (`10 to 20%` reaches the lungs, the remainder stays in the oropharynx); also available in IV"],
      ["**Pharmacokinetics**","About `80%` oral bioavailability. **Low plasma protein binding**","Local respiratory concentration is **over 1000 times the 50% inhibitory concentration**"],
      ["**Adverse effects**","Nausea, vomiting, headache. Food does not interfere with absorption and decreases nausea. Fatigue and diarrhea are common in prophylaxis","**Cough, bronchospasm**, transient nasal or throat discomfort"],
      ["**High-yield clinical pearls**","**Probenecid reduces its renal clearance.** Once-daily prophylaxis is `70 to 90%` effective","**STRICTLY NOT RECOMMENDED** for patients with underlying airway disease"]
    ]}
  ]},

  {id:"m19-s25", num:"XXV", title:"Baloxavir Marboxil and the Adamantanes", look:"plain", blocks:[
    {t:"table", title:"Table No. 13 · Baloxavir Marboxil Drug Profile Card", head:["Item","Detail"], rows:[
      ["**Mechanism of action**","**First-in-class prodrug**, converted by hydrolysis to active baloxavir. It is a **cap-dependent endonuclease inhibitor** that interferes with **viral RNA transcription**. Key insight: it acts earlier in the replication cycle than oseltamivir"],
      ["**Dosing and half-life**","An **`80`-hour half-life** allows administration as a **single-dose oral treatment** (`40 mg` or `80 mg` based on weight). Must be initiated within 48 hours"],
      ["**Efficacy profile**","Decreases symptom duration by a median of **24 to 28 hours** versus placebo. Superior viral load reduction at Day 1 compared with oseltamivir. **Effective against oseltamivir-resistant viruses, and vice versa**"]
    ]},
    {t:"key", label:"Adamantanes as obsolete clinical options", items:[
      "Drugs: **amantadine and rimantadine**, tricyclic amines.",
      "**Mechanism**: block the **M2 proton ion channel**, inhibiting uncoating of viral RNA. Active against influenza A only.",
      "**Pharmacokinetics**: amantadine is **excreted unchanged in urine**; rimantadine undergoes **extensive hepatic metabolism**. Both require dose reductions in renal insufficiency and the elderly.",
      "**NO LONGER RECOMMENDED** for the prevention or treatment of influenza, because of universally high rates of resistance in both H1N1 and H3N2 viruses."
    ]},
    {t:"ai", title:"See AI explanation", items:[
      {p:"The trans gives the three influenza classes as separate profiles. The sequence below is AI-added to place each one on the viral life cycle."},
      {h:"Three drugs, three points on the cycle"},
      {why:[
        {icon:"1", tone:"violet", title:"Adamantanes act first, at uncoating", text:"They block the M2 proton channel so the virion cannot acidify and release its RNA.", why:"That is the earliest possible point, but the M2 protein mutates easily, which is why resistance is now universal and the class is obsolete."},
        {icon:"2", tone:"teal", title:"Baloxavir acts next, at transcription", text:"It inhibits the cap-dependent endonuclease the virus needs to steal host mRNA caps.", why:"Acting before new genomes are made explains its superior Day 1 viral load reduction compared with oseltamivir."},
        {icon:"3", tone:"orange", title:"Neuraminidase inhibitors act last, at release", text:"They stop progeny virions being cut free from the host cell surface.", why:"Virions already made are unaffected, which is why the 48-hour window matters: start after the replication peak and most of the damage is done."}
      ]}
    ]}
  ]},

  {id:"m19-s26", num:"XXVI", title:"Non-Influenza Applications and COVID-19", look:"plain", blocks:[
    {t:"table", title:"Targeted applications for non-influenza antivirals", head:["Agent","Use"], rows:[
      ["**Interferon**","Used for HBV and HCV. **Intralesional injection** (alfa-2b or alfa-n3) is used for **condylomata acuminata**"],
      ["**Ribavirin**","Used for **HCV** in combination with interferon alfa. **Aerosolized form** used for severe respiratory syncytial virus (RSV) bronchiolitis or pneumonia"],
      ["**Palivizumab**","A humanized monoclonal antibody targeting the F surface protein of RSV. Licensed **exclusively for prevention** of RSV in **high-risk infants**: premature, bronchopulmonary dysplasia, congenital heart disease"],
      ["**Imiquimod**","An **immune response modifier**, effective in the topical treatment of external genital and perianal warts"]
    ]},
    {t:"key", label:"COVID-19 baseline management", items:[
      "**Management is purely SUPPORTIVE.**",
      "There are no medicines proven to definitely cure COVID-19.",
      "**WHO does not recommend self-medication.**",
      "Intervention algorithms are triggered by high risk of severe illness progression. Risk factors: age over 60 years, active cancer, chronic kidney disease, COPD, obesity, serious heart conditions, diabetes mellitus."
    ]},
    {t:"table", title:"Outpatient algorithms for mild-to-moderate COVID-19", head:["Agent","Regimen","Window"], rows:[
      ["**Paxlovid (nirmatrelvir/ritonavir)**","`300/100` orally twice daily for 5 days","**Within 5 days** of symptom onset"],
      ["**Remdesivir**","`200 mg` IV on day 1, then `100 mg` IV on days 2 to 3","**Within 7 days** of symptom onset"],
      ["**Molnupiravir**","`800 mg` orally twice daily for 5 days","**Within 5 days**"]
    ], caption:"Target patient: not hospitalized, mild-to-moderate disease, but at HIGH RISK for disease progression."},
    {t:"key", label:"Clinical exclusions", items:[
      "**Monoclonal antibodies (sotrovimab, bebtelovimab)**: **lack activity against newer Omicron variants**.",
      "**Systemic steroids (dexamethasone)**: **NOT recommended early in non-hypoxemic outpatients**."
    ]},
    {t:"table", title:"Inpatient escalation for severe-to-critical COVID-19", head:["Tier","Setting","Treatment","Pearl"], rows:[
      ["**Tier 1: mild or moderate**","No supplemental oxygen","**Remdesivir** (IV antiviral)","**Dexamethasone strictly NOT recommended here**"],
      ["**Tier 2: severe**","Requires supplemental oxygen, oxygen saturation under `94%`","Remdesivir + dexamethasone + tocilizumab (or **baricitinib** if not on mechanical ventilation)","Ideally administered **within the first 72 hours** of hospitalization"],
      ["**Tier 3: critical**","Mechanical ventilation or ECMO","**Dexamethasone + tocilizumab** (or baricitinib)","Benefit of remdesivir is **unproven here**, but sometimes recommended within the first 24 hours of ICU admission"]
    ], caption:"Underlying core therapy: prophylactic or therapeutic anticoagulation is layered across all hospitalized tiers based on D-dimer levels and bleeding risk."},
    {t:"table", title:"Table No. 14 · Clinical Synthesis Matrix for Influenza and COVID-19", head:["Pathogen","First-line intervention","Core mechanism","Key clinical pearl"], rows:[
      ["**Influenza (standard)**","NAIs (oseltamivir, zanamivir)","Blocks viral release","Give within 48 hours. Oseltamivir is oral, zanamivir inhaled. **No asthma or COPD** for zanamivir"],
      ["**Influenza (resistant or novel)**","Baloxavir marboxil","Endonuclease inhibitor","`80`-hour half-life means a **single dose**"],
      ["**Influenza (historical)**","Adamantanes","M2 channel blocker","`100%` obsolete due to resistance"],
      ["**Severe RSV**","Ribavirin (aerosolized) or palivizumab","Monoclonal antibody (palivizumab)","Palivizumab is for **prophylaxis in high-risk infants only**"],
      ["**COVID-19 (outpatient, high risk)**","Paxlovid","Oral antiviral","First-line preference. Give **within 5 days**"],
      ["**COVID-19 (inpatient, severe)**","Remdesivir + dexamethasone + tocilizumab","Antiviral plus immunomodulators","Steroid triggered only by oxygen requirement. **NEVER for mild outpatients**"]
    ]}
  ]},

  {id:"m19-s27", num:"XXVII", title:"Antiretroviral and Respiratory Challenges from the Trans", look:"plain", blocks:[
    {t:"case", label:"Challenge 01 · The Intruder", prompt:"You are reviewing a patient's new ARV regimen: ritonavir, darunavir, atazanavir, and dolutegravir. One of the drugs does NOT belong to the same mechanistic class. Which is the intruder, and what class is it?", answer:"**DOLUTEGRAVIR.** It is an **INSTI**, not a protease inhibitor. The other three all carry the -navir suffix."},
    {t:"case", label:"Challenge 02 · The Tipping Point", prompt:"A 28-year-old patient is newly diagnosed with HIV. Their baseline laboratory results show a robust CD4 count of 650 cells per cubic millimetre. Based on current treatment guidelines, what CD4 threshold should you use to initiate antiretroviral therapy?", answer:"TLD = Tenofovir + Lamivudine + Dolutegravir. Start immediately. Before, ART was started when the CD4 count fell below `200` cells per cubic millimetre, but now ART with TLD is started immediately after HIV diagnosis regardless of CD4 count."},
    {t:"case", label:"Challenge 03 · The Gold Standard", prompt:"The preferred first-line ART regimen for adults is widely known by the acronym TLD. What three specific drugs make up this fixed-dose combination, and what is the underlying class formula?", answer:"**Tenofovir + Lamivudine + Dolutegravir.** The formula is **2 NRTIs + 1 INSTI**. Based on HTAC and DOH recommendations, TLD offers statistical superiority in achieving viral suppression at 48 and 96 weeks and lower odds of treatment-related adverse events compared with older efavirenz-based regimens, at no additional cost."},
    {t:"case", label:"Challenge 04 · The Breathless Patient", prompt:"A 40-year-old patient with a severe history of asthma presents with confirmed influenza A within 36 hours of symptom onset. You want to prescribe a neuraminidase inhibitor. Which specific agent is strictly CONTRAINDICATED for this patient, and why?", answer:"**ZANAMIVIR.** It can cause asthmatic exacerbation, because it is inhaled directly into the respiratory tract and causes cough and bronchospasm."},
    {t:"case", label:"Challenge 05 · The One-and-Done", prompt:"A patient wants to avoid the standard 5-day course of oseltamivir. You prescribe a newer oral agent that only requires a single dose due to its 80-hour half-life. What is this drug, and at what specific stage of the viral life cycle does it act compared to oseltamivir?", answer:"**BALOXAVIR.** Baloxavir inhibits **viral mRNA transcription**, while oseltamivir inhibits **neuraminidase**, preventing viral budding and release. Baloxavir therefore acts earlier in the replication cycle."},
    {t:"case", label:"Challenge 06 · The Window of Opportunity", prompt:"A 68-year-old patient with obesity and diabetes tests positive for COVID-19. They have mild symptoms and are not hospitalized. It is day 2 of their illness. What is the preferred oral antiviral therapy, and what is the critical time window for administration?", answer:"**PAXLOVID (nirmatrelvir/ritonavir)**, given **strictly within 5 days** to prevent disease progression. It is the preferred agent in high-risk individuals, and the alternative is molnupiravir. If mild to moderate symptoms warrant it, **remdesivir**, an IV antiviral, must be given **within 7 days**."},
    {t:"case", label:"Challenge 07 · The Inflammatory Phase", prompt:"A hospitalized COVID-19 patient's condition deteriorates. Their oxygen saturation drops below 94 percent on room air, and they now require supplemental oxygen. Which widely available corticosteroid is now distinctly indicated to reduce hyperinflammation and improve mortality?", answer:"**DEXAMETHASONE.** It is used in severe and critical conditions, where treatment shifts to treating hyperinflammation to improve mortality. It may be combined with IV remdesivir or tocilizumab depending on timing. It is **not recommended in mild to moderate symptoms**, as it can worsen the outcome if given too early."}
  ]}
  ],
  summary: [
    "Antivirals are not given for the common cold or dengue because flu-like symptoms are almost always self-limiting.",
    "HSV and VZV are DNA viruses of the family Herpesviridae.",
    "HSV-1 and HSV-2 give orolabial and genital herpes, and severely HSV encephalitis and neonatal infection.",
    "VZV primary infection is varicella and reactivation is zoster.",
    "Acyclovir is an acyclic guanosine derivative and the foundational agent.",
    "Viral thymidine kinase makes acyclovir monophosphate, then host enzymes make the di- and triphosphate.",
    "Acyclovir triphosphate competes with deoxyGTP for viral DNA polymerase as an irreversible complex.",
    "Chain termination occurs upon incorporation into viral DNA.",
    "Acyclovir oral bioavailability is `15 to 20%` and is unaffected by food.",
    "Acyclovir is dosed up to 5 times daily, including for chickenpox.",
    "Acyclovir diffuses into most tissues and body fluids including CSF.",
    "IV acyclovir causes reversible renal toxicity and crystalline nephropathy.",
    "IV hydration prevents acyclovir crystallizing in the tubules.",
    "IV acyclovir can also cause interstitial nephritis and tremor, delirium and seizure.",
    "Avoid rapid acyclovir infusion rates and monitor concurrent nephrotoxic agents.",
    "Acyclovir is about 10 times more potent against HSV-1 and HSV-2 than against VZV.",
    "The chickenpox dose is higher than the HSV dose because VZV is less susceptible.",
    "IV acyclovir is started empirically in suspected herpes encephalitis and stopped if HSV is negative.",
    "IV acyclovir for VZV is indicated in the immunocompromised, in zoster ophthalmicus and in disseminated disease.",
    "Valacyclovir is the L-valyl ester prodrug of acyclovir.",
    "Valacyclovir oral bioavailability is `54 to 70%` after first-pass enzymatic hydrolysis.",
    "Valacyclovir serum levels are 3 to 5 times greater than acyclovir, approximating IV levels.",
    "Valacyclovir CSF levels reach about `50%` of serum.",
    "Valacyclovir is dosed three times daily against acyclovir's five.",
    "Valacyclovir shortens the duration of postherpetic neuralgia compared with acyclovir in zoster.",
    "Valacyclovir has no IV formulation, which is acyclovir's advantage.",
    "High-dose valacyclovir can cause confusion, hallucinations and seizures.",
    "Famciclovir is the diacetyl ester prodrug 5-deoxypenciclovir.",
    "Famciclovir undergoes first-pass deacetylation and oxidation to penciclovir.",
    "Famciclovir has unique in vitro activity against EBV and HBV.",
    "EBV infections like infectious mononucleosis are self-limited and managed symptomatically.",
    "Famciclovir carries animal testicular toxicity and an association with mammary adenocarcinoma.",
    "Penciclovir is the active metabolite of famciclovir and is available strictly for topical use.",
    "Penciclovir treats recurrent herpes labialis, applied every 2 hours while awake.",
    "Docosanol is a saturated 22-carbon aliphatic alcohol and an entry blocker.",
    "Docosanol inhibits fusion between the host cell plasma membrane and the HSV envelope.",
    "Docosanol is a `10%` topical cream for recurrent orolabial herpes.",
    "Trifluridine is a fluorinated pyrimidine nucleoside inhibiting viral DNA synthesis.",
    "Trifluridine covers HSV-1, HSV-2, CMV, vaccinia and adenovirus.",
    "Trifluridine is a `1%` solution for keratoconjunctivitis and recurrent epithelial keratitis.",
    "Trifluridine incorporates into both viral and host DNA, which prevents systemic use.",
    "Acyclovir for first-episode genital herpes is `400 mg` three times daily for 7 to 10 days.",
    "Valacyclovir for first-episode genital herpes is `1000 mg` twice daily for 7 to 10 days.",
    "Famciclovir for first-episode genital herpes is `250 mg` three times daily for 7 to 10 days.",
    "Varicella acyclovir is `20 mg/kg` up to `800 mg` four times daily for 5 days.",
    "Zoster acyclovir is `800 mg` five times daily for 7 to 10 days.",
    "Zoster valacyclovir is `1 g` three times daily for 7 days.",
    "Severe VZV takes IV acyclovir `10 to 15 mg/kg` every 8 hours for at least 7 days.",
    "Resistant HSV or VZV takes IV foscarnet `40 to 60 mg/kg` every 8 hours until healed.",
    "All systemic HSV and VZV agents require viral thymidine kinase for initial activation.",
    "CMV is also in the family Herpesviridae.",
    "Ganciclovir is an acyclic guanosine derivative requiring triphosphorylation.",
    "Ganciclovir requires UL97 kinase activation to inhibit viral DNA polymerase.",
    "Ganciclovir has no oral form and CSF levels about `50%` of serum.",
    "Ganciclovir serum half-life is 4 hours and intracellular half-life is `16 to 24` hours.",
    "Ganciclovir clearance is renal and linearly related to creatinine clearance.",
    "Ganciclovir covers CMV, HSV, VZV, EBV, HHV-6 and HHV-8.",
    "Ganciclovir treats CMV retinitis, colitis, esophagitis and pneumonitis.",
    "Dual ganciclovir and foscarnet therapy delays retinitis progression better than monotherapy in AIDS.",
    "Valganciclovir is the L-valyl ester prodrug, a mixture of two diastereomers.",
    "Valganciclovir oral bioavailability is `60%` and it is taken with food.",
    "Valganciclovir is converted by liver and intestine esterases into ganciclovir.",
    "Valganciclovir is used for step-down therapy and for transplant prophylaxis.",
    "Ganciclovir's dose-limiting toxicity is reversible myelosuppression.",
    "Ganciclovir levels rise with probenecid or trimethoprim and it raises didanosine levels.",
    "Intravitreal ganciclovir risks vitreous hemorrhage and retinal detachment.",
    "Foscarnet is an inorganic pyrophosphate that needs no phosphorylation.",
    "Foscarnet blocks the pyrophosphate binding site of DNA and RNA polymerase and reverse transcriptase.",
    "Foscarnet bypasses UL97 kinase mutations.",
    "Hemodialysis reduces foscarnet serum levels by about `50%` and CSF levels are `43 to 67%`.",
    "Foscarnet is the drug of choice when ganciclovir resistance occurs.",
    "Foscarnet requires large fluid volumes and a dedicated infusion pump.",
    "Foscarnet causes renal impairment needing mandatory saline preloading.",
    "Foscarnet causes genital ulcerations from high levels of ionized drug in the urine.",
    "Foscarnet shifts calcium, phosphate, potassium and magnesium in both directions for calcium and phosphate.",
    "Foscarnet seizure risk increases sharply with concurrent imipenem.",
    "Foscarnet anemia risk is additive with zidovudine.",
    "Cidofovir is a cytosine nucleotide analog acting as inhibitor and alternative substrate.",
    "Cidofovir is eliminated by active renal tubular secretion.",
    "High-flux hemodialysis reduces cidofovir serum levels by about `75%`.",
    "Cidofovir causes dose-dependent proximal tubular nephrotoxicity and Fanconi syndrome.",
    "Cidofovir dose must be adjusted for creatinine clearance and urine protein before every infusion.",
    "Probenecid blocks cidofovir's active tubular secretion to spare the kidneys.",
    "The probenecid protocol is `2 g` before, then `1 g` at 2 hours and `1 g` at 8 hours.",
    "Letermovir inhibits the CMV DNA terminase complex, blocking DNA packaging and processing.",
    "Letermovir is highly specific to CMV with no cross-resistance.",
    "Letermovir is used for CMV prophylaxis in seropositive allogeneic stem cell transplant recipients.",
    "Brincidofovir is a lipophilic prodrug of cidofovir with less nephrotoxicity but GI toxicity.",
    "Maribavir directly inhibits the UL97 protein.",
    "Valganciclovir induction is `900 mg` twice daily for 21 days, maintenance `900 mg` daily.",
    "Letermovir prophylaxis is `480 mg` once daily.",
    "Ganciclovir induction is `5 mg/kg` every 12 hours for 14 to 21 days.",
    "Foscarnet induction is `60 mg/kg` every 8 hours or `90 mg/kg` every 12 hours.",
    "Cidofovir induction is `5 mg/kg` weekly for 2 weeks.",
    "Hepatitis B is a DNA virus and hepatitis C is an RNA virus.",
    "HBV therapy aims at suppression and control, not cure.",
    "HCV therapy aims at eradication and viral cure with a sustained virologic response.",
    "HBV treatment seeks HBeAg seroconversion from positive to negative.",
    "HCV genotype mapping is mandatory to guide therapy.",
    "Interferon alfa binds cell membrane receptors and inhibits viral penetration, translation and release.",
    "Interferon alfa augments cytotoxic T cells and macrophage phagocytosis.",
    "Interferon alfa is filtered at the glomerulus and degraded during tubular reabsorption.",
    "Interferon flu-like syndrome occurs in over `30%` within the first week, typically 6 hours post-dose.",
    "Interferon is contraindicated in decompensated cirrhosis, autoimmune disease and cardiac arrhythmia history.",
    "Psychiatric evaluation and a TSH request are needed before giving interferon alfa.",
    "Entecavir is a guanosine nucleoside analog and a preferred HBV agent.",
    "Entecavir has about `100%` oral bioavailability decreased by food, so take it on an empty stomach.",
    "Tenofovir keeps activity against lamivudine- and entecavir-resistant isolates.",
    "Tenofovir has a low rate of resistance emergence.",
    "Lamivudine is a cytosine nucleoside analog competing with deoxycytidine triphosphate.",
    "Lamivudine is limited by high rates of viral resistance.",
    "Adefovir is an adenine nucleotide analog with slower suppression.",
    "Adefovir is least likely to induce HBeAg seroconversion and is dose-dependently nephrotoxic.",
    "Adefovir's pivalic acid by-product esterifies free carnitine but no supplementation is needed.",
    "Telbivudine is a thymidine nucleoside analog with a `14` hour intracellular half-life.",
    "Pegylated interferon alfa with ribavirin was the historical HCV standard against all genotypes.",
    "Ribavirin is a guanosine analog inhibiting RNA-dependent polymerase and mRNA capping.",
    "Ribavirin bioavailability is `45 to 64%`, increased by high-fat meals and decreased by antacids.",
    "Ribavirin causes dose-dependent hemolytic anemia in `10 to 20%` of patients.",
    "Ribavirin also causes depression, irritability and insomnia.",
    "The -previrs are NS3/4A protease inhibitors.",
    "The -asvirs are NS5A inhibitors.",
    "The -buvirs are NS5B polymerase inhibitors.",
    "Sofosbuvir targets NS5B RNA-dependent RNA polymerase in genotypes 1 to 4.",
    "Sofosbuvir is a P-glycoprotein substrate, so potent intestinal P-gp inducers are forbidden.",
    "Boceprevir, simeprevir and telaprevir are both inhibitors and substrates of CYP3A.",
    "Glecaprevir with pibrentasvir is pan-genotypic for 12 weeks.",
    "Velpatasvir with sofosbuvir is pan-genotypic for 12 weeks.",
    "Sofosbuvir plus ribavirin covers genotypes 2 and 3.",
    "cART is also called HAART and needs at least 3 active drugs from different classes.",
    "Targeting multiple distinct lifecycle stages prevents rapid resistance.",
    "ART is indicated for everyone with HIV regardless of CD4 count.",
    "Binding and fusion are blocked by CCR5 antagonists and fusion inhibitors.",
    "Reverse transcription is blocked by NRTIs and NNRTIs.",
    "Integration is blocked by INSTIs.",
    "Budding and maturation are blocked by protease inhibitors.",
    "NRTIs end in -bine, -dine or -sine, except tenofovir and abacavir.",
    "NNRTIs carry -vir- in the middle.",
    "Protease inhibitors end in -navir and integrase inhibitors in -gravir.",
    "The cART backbone is two NRTIs plus one anchor drug.",
    "The anchor can be one NNRTI, one protease inhibitor or one integrase inhibitor.",
    "The WHO preferred regimen in Table No. 10 is tenofovir, lamivudine and efavirenz.",
    "By 2020 the DOH prescribes tenofovir, lamivudine and dolutegravir as first line.",
    "Efavirenz resistance is significant and its CNS effects include vivid dreams and dizziness.",
    "TLD is superior at 48 and 96 weeks, safer, and costs the government no more.",
    "Tenofovir disoproxil fumarate risks renal insufficiency and bone density loss.",
    "Tenofovir alafenamide is safer for kidney and bone but raises creatinine and proteinuria.",
    "Emtricitabine and lamivudine are interchangeable but must not be given concurrently.",
    "Emtricitabine may cause hyperpigmentation.",
    "Abacavir needs HLA-B*5701 testing before starting to prevent fatal hypersensitivity.",
    "Zidovudine causes bone marrow suppression with macrocytic anemia, neutropenia and myopathy.",
    "Zidovudine must not be combined with stavudine, ganciclovir or ribavirin.",
    "Didanosine and stavudine cause peripheral neuropathy and pancreatitis.",
    "Didanosine must be taken on an empty stomach.",
    "Stavudine risks rapidly progressive ascending neuromuscular weakness.",
    "Efavirenz is teratogenic in primates and is taken on an empty stomach at bedtime.",
    "Nevirapine causes hepatitis, occasionally fulminant, and rash, and needs 14-day dose escalation.",
    "Rifampin, rifabutin and St John's wort lower nevirapine levels.",
    "Fluconazole, ketoconazole and clarithromycin raise nevirapine levels.",
    "Protease inhibitors block viral maturation, giving immature non-infectious virions.",
    "Ritonavir and cobicistat are boosters that inhibit liver metabolism rather than the virus.",
    "Atazanavir causes indirect hyperbilirubinemia and needs an acidic environment, so avoid antacids.",
    "Darunavir needs caution in sulfa allergy and causes hyperlipidemia.",
    "Protease inhibitors are associated with metabolic syndrome and fat redistribution.",
    "Dolutegravir causes insomnia, headache and elevated liver enzymes.",
    "Bictegravir raises total bilirubin and serum creatinine.",
    "All INSTIs must be separated from antacids and polyvalent cations by 2 hours or more.",
    "Maraviroc works only against CCR5-tropic virus and needs tropism testing.",
    "Enfuvirtide is given subcutaneously `90 mg` twice daily and causes injection site reactions.",
    "Ibalizumab binds CD4 with a single IV loading dose then maintenance every 2 weeks.",
    "Indinavir requires `48 oz` of liquid daily to prevent nephrolithiasis.",
    "Rilpivirine and etravirine are taken with food.",
    "Delavirdine must be separated from antacids by 1 hour or more.",
    "Fostemsavir is a first-in-class CD4 attachment inhibitor with no cross-resistance.",
    "Cabotegravir is a long-acting injectable integrase inhibitor given monthly with rilpivirine.",
    "Neuraminidase inhibitors block release of progeny influenza A and B from infected cells.",
    "Starting an NAI within the window cuts symptoms, shedding, pneumonia, asthma attacks and mortality.",
    "Initiation of a 5-day course within 48 hours is crucial because replication peaks at 48 hours.",
    "Oseltamivir is oral with about `80%` bioavailability and low plasma protein binding.",
    "Zanamivir is inhaled, with `10 to 20%` reaching the lungs and the rest in the oropharynx.",
    "Zanamivir local respiratory concentration is over 1000 times the 50 percent inhibitory concentration.",
    "Probenecid reduces oseltamivir's renal clearance.",
    "Once-daily oseltamivir prophylaxis is `70 to 90%` effective.",
    "Zanamivir is strictly not recommended in patients with underlying airway disease.",
    "Baloxavir is a first-in-class prodrug hydrolyzed to active baloxavir.",
    "Baloxavir is a cap-dependent endonuclease inhibitor acting earlier than oseltamivir.",
    "Baloxavir's `80` hour half-life allows a single oral dose of `40 mg` or `80 mg` by weight.",
    "Baloxavir shortens symptoms by a median of 24 to 28 hours and works on oseltamivir-resistant virus.",
    "Amantadine and rimantadine block the M2 proton ion channel, inhibiting uncoating.",
    "The adamantanes are active against influenza A only and are now obsolete from resistance.",
    "Amantadine is excreted unchanged in urine while rimantadine is extensively metabolized hepatically.",
    "Intralesional interferon alfa-2b or alfa-n3 treats condylomata acuminata.",
    "Aerosolized ribavirin is used for severe RSV bronchiolitis or pneumonia.",
    "Palivizumab targets the RSV F surface protein and is for prophylaxis in high-risk infants only.",
    "Imiquimod is an immune response modifier for external genital and perianal warts.",
    "COVID-19 management is purely supportive and no medicine definitely cures it.",
    "Paxlovid is `300/100` orally twice daily for 5 days, started within 5 days of symptom onset.",
    "Remdesivir is `200 mg` IV on day 1 then `100 mg` on days 2 to 3, within 7 days of onset.",
    "Molnupiravir is `800 mg` orally twice daily for 5 days within 5 days.",
    "Sotrovimab and bebtelovimab lack activity against newer Omicron variants.",
    "Dexamethasone is not recommended early in non-hypoxemic outpatients.",
    "Tier 2 severe COVID-19 takes remdesivir, dexamethasone and tocilizumab or baricitinib.",
    "Tier 3 critical COVID-19 takes dexamethasone with tocilizumab or baricitinib.",
    "Anticoagulation is layered across all hospitalized tiers based on D-dimer and bleeding risk."
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
  {q:"To which family do HSV and VZV belong?", lvl:1, opts:["Poxviridae", "Adenoviridae", "Retroviridae", "Herpesviridae"], a:3, r:"HSV and VZV are DNA viruses that belong to the family Herpesviridae (Sec. II)."},
  {q:"What is the primary infection of VZV called?", lvl:1, opts:["Zoster, which is shingles", "Herpes labialis", "Keratoconjunctivitis", "Varicella, or chickenpox"], a:3, r:"**Primary infection: Varicella (Chickenpox). Reactivation: Zoster (Shingles)** (Sec. II)."},
  {q:"What class of compound is acyclovir?", lvl:1, opts:["Inorganic pyrophosphate", "Acyclic guanosine derivative", "Cytosine nucleotide analog", "Fluorinated pyrimidine nucleoside"], a:1, r:"**Class: Acyclic guanosine derivative** (Sec. III)."},
  {q:"Which enzyme performs the first phosphorylation of acyclovir?", lvl:1, opts:["Viral thymidine kinase", "The viral UL97 kinase", "A host cell kinase", "Viral DNA polymerase"], a:0, r:"Viral thymidine kinase converts it into its monophosphate form (Sec. III)."},
  {q:"What does acyclovir triphosphate compete with?", lvl:1, opts:["Deoxycytidine triphosphate at reverse transcriptase", "Pyrophosphate at the polymerase binding site", "Host ribosomal aminoacyl-tRNA", "DeoxyGTP at the viral DNA polymerase"], a:3, r:"Competition with deoxyGTP for the viral DNA polymerase (irreversible complex) (Sec. III)."},
  {q:"What is acyclovir's oral bioavailability?", lvl:1, opts:["54 to 70 percent", "About 80 percent", "About 100 percent", "15 to 20 percent"], a:3, r:"Bioavailability: `15-20%` oral (unaffected by food) (Sec. III)."},
  {q:"How often must oral acyclovir be dosed?", lvl:1, opts:["Twice daily at most", "Once daily only", "Once every 48 hours", "Up to 5 times daily"], a:3, r:"Requires frequent, burdensome dosing regimens (up to 5x daily) (Sec. III)."},
  {q:"Which renal toxicity does IV acyclovir cause?", lvl:1, opts:["Fanconi syndrome", "Crystalline nephropathy", "Proximal tubular acidosis", "Papillary necrosis"], a:1, r:"Crystalline nephropathy, which may be ameliorated by IV hydration (Sec. III)."},
  {q:"How much more potent is acyclovir against HSV than VZV?", lvl:1, opts:["About 10 times", "About 2 times as potent", "About 100 times as potent", "It is equally potent"], a:0, r:"Acyclovir is about 10x more potent against HSV-1 and HSV-2 than against VZV (Sec. III)."},
  {q:"What is valacyclovir chemically?", lvl:1, opts:["A diacetyl ester of penciclovir", "The L-valyl ester of acyclovir", "A cytosine nucleotide analog", "An inorganic pyrophosphate"], a:1, r:"L-valyl ester of acyclovir; prodrug (Sec. IV)."},
  {q:"What is valacyclovir's oral bioavailability?", lvl:1, opts:["15 to 20 percent", "54 to 70 percent", "About 60 percent exactly", "About 100 percent"], a:1, r:"Valacyclovir oral bioavailability is `54-70%` (Sec. IV)."},
  {q:"How much higher are valacyclovir serum levels?", lvl:1, opts:["10 times greater than IV levels", "Only marginally higher than acyclovir", "3 to 5 times greater, approximating IV levels", "Lower than oral acyclovir levels"], a:2, r:"Serum levels are 3-5x greater, approximating IV levels (Sec. IV)."},
  {q:"What advantage does acyclovir keep over valacyclovir?", lvl:1, opts:["It has a longer half-life", "It needs fewer daily doses", "It is more potent against VZV", "It has an IV formulation"], a:3, r:"Valacyclovir does not have an IV formulation, which is one advantage of acyclovir (Sec. IV)."},
  {q:"What did valacyclovir shorten in the zoster trials?", lvl:1, opts:["The duration of postherpetic neuralgia", "The time to cutaneous healing", "The incubation period of the virus", "The duration of viral shedding"], a:0, r:"Valacyclovir was associated with a significantly shorter duration of zoster-associated pain, also called postherpetic neuralgia (Sec. IV)."},
  {q:"What is famciclovir chemically?", lvl:1, opts:["A diacetyl ester prodrug of 5-deoxypenciclovir", "The L-valyl ester of acyclovir", "A saturated 22-carbon aliphatic alcohol", "A fluorinated pyrimidine nucleoside"], a:0, r:"Diacetyl ester prodrug 5-deoxypenciclovir, an acyclic guanosine analog (Sec. V)."},
  {q:"Which unique in vitro activity does famciclovir have?", lvl:1, opts:["Against CMV and HHV-8", "Against HIV-1 and HIV-2", "Against influenza A and B", "Against EBV and HBV"], a:3, r:"Unique in vitro activity against EBV and HBV (Sec. V)."},
  {q:"What is famciclovir's unique animal-model risk?", lvl:1, opts:["Irreversible liver failure requiring transplantation within weeks", "Retinal detachment", "Fanconi syndrome", "Testicular toxicity and mammary adenocarcinoma"], a:3, r:"Testicular toxicity demonstrated in animal repeated doses; associated with incidence of mammary adenocarcinoma (Sec. V)."},
  {q:"What is penciclovir?", lvl:1, opts:["The active metabolite of famciclovir, available only topically", "A prodrug converted to acyclovir by first-pass hepatic metabolism", "An entry blocker at the viral envelope", "A fluorinated pyrimidine for eye drops"], a:0, r:"Guanine analog penciclovir, the active metabolite of famciclovir. Available strictly for topical use (Sec. V)."},
  {q:"What kind of molecule is docosanol?", lvl:1, opts:["A saturated 22-carbon aliphatic alcohol", "An acyclic guanosine derivative", "A fluorinated pyrimidine nucleoside", "An inorganic pyrophosphate compound"], a:0, r:"Saturated 22-carbon aliphatic alcohol; topical agent (Sec. V)."},
  {q:"How does docosanol work?", lvl:1, opts:["It terminates the growing viral DNA chain once incorporated by the polymerase", "It inhibits fusion of the host membrane and the HSV envelope", "It blocks the pyrophosphate binding site", "It inhibits viral neuraminidase"], a:1, r:"MOA Category: Entry Blocker. Inhibits fusion between the host cell plasma membrane and the HSV envelope (Sec. V)."},
  {q:"Why is trifluridine used only topically?", lvl:1, opts:["It is destroyed by gastric acid", "It is too expensive for systemic use", "It cannot reach systemic circulation", "It incorporates into both viral and host DNA"], a:3, r:"Incorporates into BOTH viral and host DNA. This severe toxicity entirely prevents its systemic use (Sec. V)."},
  {q:"What is trifluridine's indication?", lvl:1, opts:["Keratoconjunctivitis and recurrent epithelial keratitis", "Recurrent orolabial herpes on the lip", "Genital herpes suppression therapy", "Severe varicella in severely immunosuppressed children and adults"], a:0, r:"`1%` solution applied strictly topically for keratoconjunctivitis and recurrent epithelial keratitis (Sec. V)."},
  {q:"What is the acyclovir regimen for zoster?", lvl:1, opts:["400 mg three times daily for 7 to 10 days", "800 mg five times daily for 7 to 10 days", "20 mg/kg four times daily for 5 days", "10 to 15 mg/kg IV every 8 hours"], a:1, r:"Zoster: Acyclovir, oral `800 mg` 5 times daily for 7-10 days (Sec. VI)."},
  {q:"What is the valacyclovir regimen for zoster?", lvl:1, opts:["1 g twice daily for 7 to 10 days", "2 g twice daily for 1 day", "1 g three times daily for 7 days", "500 mg twice daily for 3 days"], a:2, r:"Zoster: Valacyclovir, oral `1 g` tid for 7 days (Sec. VI)."},
  {q:"What is the IV acyclovir regimen for severe VZV?", lvl:1, opts:["5 mg/kg every 12 hours for 14 to 21 days", "40 to 60 mg/kg every 8 hours until healed", "10 to 15 mg/kg every 8 hours for at least 7 days", "5 mg/kg weekly for 2 weeks"], a:2, r:"Acyclovir, IV `10-15 mg/kg` q8h for at least 7 days (Sec. VI)."},
  {q:"Which enzyme must activate ganciclovir?", lvl:1, opts:["Viral thymidine kinase", "A host esterase in the gut wall", "The viral UL97 kinase", "A parasite sulfotransferase"], a:2, r:"Requires UL97 kinase activation to inhibit viral DNA polymerase (Sec. VII)."},
  {q:"Why is ganciclovir given intravenously?", lvl:1, opts:["It is destroyed by gastric acid immediately after being swallowed", "It must reach the vitreous directly", "Its oral bioavailability is poor and there is no oral form", "It is only stable in saline solution"], a:2, r:"Administered IV (poor oral bioavailability); no oral form (Sec. VII)."},
  {q:"What is ganciclovir's intracellular half-life?", lvl:1, opts:["4 hours as in serum", "80 hours as for baloxavir", "16 to 24 hours", "14 hours as for telbivudine"], a:2, r:"Half-life: serum `4` hrs, intracellular `16-24` hrs (Sec. VII)."},
  {q:"What is ganciclovir's dose-limiting toxicity?", lvl:1, opts:["Proximal tubular nephrotoxicity", "Myelosuppression", "Hemolytic anemia", "Fulminant hepatitis"], a:1, r:"**Dose-Limiting Toxicity: Myelosuppression {OT}** (Sec. VII)."},
  {q:"What is valganciclovir's oral bioavailability?", lvl:1, opts:["60 percent, taken with food", "15 to 20 percent, unaffected by food", "About 100 percent, on an empty stomach", "45 to 64 percent, with a fatty meal"], a:0, r:"Oral Bioavailability: `60%` (recommended to take with food) (Sec. VII)."},
  {q:"Which risks does intravitreal ganciclovir carry?", lvl:1, opts:["Optic neuritis and colour blindness", "Cataract and glaucoma formation", "Vitreous hemorrhage and retinal detachment", "Corneal ulceration and scarring"], a:2, r:"Intravitreal administration carries specific risks of vitreous hemorrhage and retinal detachment (Sec. VII)."},
  {q:"What class of compound is foscarnet?", lvl:1, opts:["Cytosine nucleotide analog", "Acyclic guanosine derivative", "Guanosine nucleoside analog", "Inorganic pyrophosphate"], a:3, r:"**Class: Inorganic Pyrophosphate** (Sec. VIII)."},
  {q:"What does foscarnet block?", lvl:1, opts:["The pyrophosphate binding site of polymerase and reverse transcriptase", "The viral neuraminidase enzyme at the surface of the infected host cell", "The CMV DNA terminase complex", "The M2 proton ion channel"], a:0, r:"Directly inhibits herpesvirus DNA/RNA polymerase and HIV reverse transcriptase by blocking the pyrophosphate binding site (Sec. VIII)."},
  {q:"Why does foscarnet work in ganciclovir-resistant CMV?", lvl:1, opts:["It reaches higher intracellular concentrations", "It does not require activation by phosphorylation", "It binds a different polymerase subunit", "It is given at a much higher dose"], a:1, r:"Does not require activation by phosphorylation (bypasses UL97 kinase mutations) (Sec. VIII)."},
  {q:"Which electrolyte disturbances does foscarnet cause?", lvl:1, opts:["High sodium with low chloride, and no change in calcium or magnesium", "Low calcium with high potassium only", "High magnesium with low phosphate only", "Calcium and phosphate both ways, plus low potassium and magnesium"], a:3, r:"Hypocalcemia / Hypercalcemia, Hypophosphatemia / Hyperphosphatemia, Hypokalemia, Hypomagnesemia (Sec. VIII)."},
  {q:"Which drug sharply raises foscarnet seizure risk?", lvl:1, opts:["Probenecid", "Imipenem", "Trimethoprim", "Zidovudine"], a:1, r:"**Seizure risk increases sharply with concurrent imipenem** (Sec. VIII)."},
  {q:"What causes foscarnet's genital ulcerations?", lvl:1, opts:["A direct hypersensitivity reaction", "Reactivation of latent HSV infection", "Crystallization of drug in the skin", "High levels of ionized drug in the urine"], a:3, r:"Genital ulcerations caused by high levels of ionized drug in the urine (Sec. VIII)."},
  {q:"What class of compound is cidofovir?", lvl:1, opts:["Cytosine nucleotide analog", "Inorganic pyrophosphate", "Acyclic guanosine derivative", "Thymidine nucleoside analog"], a:0, r:"**Class: Cytosine nucleotide analog** (Sec. IX)."},
  {q:"How is cidofovir eliminated?", lvl:1, opts:["By active renal tubular secretion", "By extensive hepatic metabolism", "Unchanged in the feces", "By proteolytic degradation in plasma"], a:0, r:"Kinetics: eliminated by active renal tubular secretion (Sec. IX)."},
  {q:"What is cidofovir's primary toxicity?", lvl:1, opts:["Dose-dependent proximal tubular nephrotoxicity", "Dose-limiting myelosuppression of all three cell lines", "Dose-dependent hemolytic anemia", "Fulminant hepatitis with rash"], a:0, r:"**Primary toxicity: dose-dependent proximal tubular nephrotoxicity** (Sec. IX)."},
  {q:"What is the high-dose probenecid protocol for cidofovir?", lvl:1, opts:["2 g before, then 1 g at 2 hours and 1 g at 8 hours", "1 g before the infusion only, with no further doses given", "500 mg every 6 hours for 3 days", "2 g after the infusion is completed"], a:0, r:"High-Dose Probenecid (`2g` before, `1g` at 2 and 8 hrs post-infusion) (Sec. IX, Sec. XVII)."},
  {q:"What does letermovir inhibit?", lvl:1, opts:["The CMV UL97 protein kinase", "The viral DNA polymerase active site", "The viral neuraminidase enzyme", "The CMV DNA terminase complex"], a:3, r:"Inhibits the CMV DNA terminase complex, blocks viral DNA packaging and processing (Sec. X)."},
  {q:"What is letermovir's indication?", lvl:1, opts:["Treatment of established CMV retinitis in patients with advanced AIDS", "CMV prophylaxis in seropositive allogeneic stem cell transplant recipients", "Acyclovir-resistant HSV and VZV infection", "Prophylaxis against RSV in high-risk infants"], a:1, r:"CMV prophylaxis in adult CMV-seropositive allogeneic hematopoietic stem cell transplant recipients (Sec. X)."},
  {q:"What limits brincidofovir's use?", lvl:1, opts:["Nephrotoxicity", "Myelosuppression", "GI toxicity", "Hemolytic anemia"], a:2, r:"**Use is limited by GI toxicity** (Sec. X)."},
  {q:"What does maribavir inhibit?", lvl:1, opts:["The UL97 protein", "The DNA terminase complex", "The pyrophosphate binding site", "The viral thymidine kinase"], a:0, r:"Highly specific activity against CMV isolates via direct inhibition of the UL97 protein (Sec. X)."},
  {q:"What is the valganciclovir induction dose?", lvl:1, opts:["900 mg twice daily for 21 days", "480 mg once daily indefinitely", "5 mg/kg every 12 hours for 14 days", "5 mg/kg weekly for 2 weeks"], a:0, r:"Valganciclovir (PO): `900 mg` bid for 21 days (Sec. XI)."},
  {q:"What is the letermovir prophylaxis dose?", lvl:1, opts:["900 mg twice daily", "5 mg/kg every 12 hours", "480 mg once daily", "60 mg/kg every 8 hours"], a:2, r:"Letermovir (PO/IV): `480 mg` once daily (Sec. XI)."},
  {q:"Which virus is HBV and which is HCV?", lvl:1, opts:["HBV is an RNA virus and HCV is a DNA virus", "Both are DNA viruses of the same family", "HBV is a DNA virus and HCV is an RNA virus", "Both are RNA viruses of the same family"], a:2, r:"Hepatitis B = DNA virus; Hepatitis C = RNA virus (Sec. XII)."},
  {q:"What is the core paradigm of HBV therapy?", lvl:1, opts:["Eradication with a sustained virologic response", "Immunization rather than antiviral therapy", "Supportive care with no antiviral at all", "Suppression, meaning control and not cure"], a:3, r:"**Core Paradigm: SUPPRESSION (control, not cure)** (Sec. XII)."},
  {q:"What is the critical imperative in HCV therapy?", lvl:1, opts:["HBeAg seroconversion must be achieved first", "Interferon must always be part of the regimen", "Therapy must be lifelong in every patient", "Genotype mapping is mandatory to guide therapy"], a:3, r:"CRITICAL IMPERATIVE: Genotype mapping is mandatory to guide therapy (Sec. XII)."},
  {q:"How does interferon alfa act?", lvl:1, opts:["Binds cell membrane receptors and inhibits penetration, translation and release", "Terminates the viral DNA chain once the polymerase has incorporated it", "Blocks the NS3/4A protease cleavage site", "Inhibits the viral neuraminidase enzyme"], a:0, r:"Binds cell membrane receptors, inhibiting viral penetration, translation, and release (Sec. XIII)."},
  {q:"How common is the interferon flu-like syndrome?", lvl:1, opts:["Under 5 percent of patients", "About 10 to 20 percent of patients in the first month", "Over 30 percent of patients in the first week", "Nearly 100 percent of patients"], a:2, r:"Occurs in over `30%` of patients within the first week (typically 6 hours post-dose) (Sec. XIII)."},
  {q:"What must be requested before giving interferon alfa?", lvl:1, opts:["A CD4 count and a baseline viral load", "An HLA-B*5701 test", "A tropism assay", "A psychiatric evaluation and a TSH"], a:3, r:"Requires psychiatric evaluation and request for TSH prior to giving interferon alfa (Sec. XIII)."},
  {q:"What class is entecavir?", lvl:1, opts:["Adenine nucleotide analog", "Guanosine nucleoside analog", "Cytosine nucleoside analog", "Thymidine nucleoside analog"], a:1, r:"**Class: Guanosine nucleoside analog** (Sec. XIV)."},
  {q:"How must entecavir be taken?", lvl:1, opts:["With a fatty meal, which increases absorption", "With an antacid to protect the stomach", "On an empty stomach, because food decreases absorption", "At bedtime to avoid CNS effects"], a:2, r:"About `100%` oral bioavailability, but decreased by food. Must be taken on an empty stomach (Sec. XIV)."},
  {q:"What is tenofovir's resistance advantage?", lvl:1, opts:["Activity against all adefovir-resistant strains", "Complete freedom from any resistance at all", "Activity against interferon-resistant genotypes", "Activity against lamivudine- and entecavir-resistant isolates"], a:3, r:"Maintains activity against lamivudine- and entecavir-resistant isolates (though reduced against adefovir-resistant strains) (Sec. XIV)."},
  {q:"What limits lamivudine in HBV?", lvl:1, opts:["A poor safety profile at HBV doses", "Severe nephrotoxicity in most patients", "Lack of any antiviral activity", "High rates of viral resistance"], a:3, r:"Excellent safety profile at HBV doses, but heavily limited by high rates of viral resistance (Sec. XIV)."},
  {q:"What does adefovir's pivalic acid by-product do?", lvl:1, opts:["Esterifies free carnitine, decreasing its levels", "Chelates calcium within the proximal renal tubule", "Inhibits CYP3A4 in the liver", "Causes a disulfiram-like reaction"], a:0, r:"By-product (pivalic acid) esterifies free carnitine, decreasing levels (though no supplementation needed) (Sec. XIV)."},
  {q:"What is telbivudine's intracellular half-life?", lvl:1, opts:["14 hours", "4 hours as for ganciclovir in serum", "80 hours as for baloxavir", "2 to 3 hours as for ribavirin"], a:0, r:"Phosphorylated to active triphosphate form (intracellular half-life of `14` hours) (Sec. XIV)."},
  {q:"What class is ribavirin?", lvl:1, opts:["Guanosine analog", "Cytosine nucleotide analog", "Inorganic pyrophosphate", "Thymidine nucleoside analog"], a:0, r:"Class: Guanosine analog (inhibits viral RNA-dependent polymerase and capping of mRNA) (Sec. XV)."},
  {q:"How is ribavirin's absorption affected by food?", lvl:1, opts:["It decreases whenever any food at all is present in the stomach", "It is unaffected by food or antacids", "It increases with high-fat meals and decreases with antacids", "It increases only with an acidic meal"], a:2, r:"Absolute oral bioavailability is `45-64%`. It explicitly increases with high-fat meals and decreases with antacids (Sec. XV)."},
  {q:"What is ribavirin's critical toxicity?", lvl:1, opts:["Dose-limiting myelosuppression in most patients", "Dose-dependent hemolytic anemia in 10 to 20 percent", "Proximal tubular nephrotoxicity", "Fulminant hepatitis with rash"], a:1, r:"Critical Toxicity: dose-dependent hemolytic anemia occurs in `10-20%` of patients (Sec. XV)."},
  {q:"What does the suffix -buvir identify?", lvl:1, opts:["An NS3/4A protease inhibitor", "An NS5B polymerase inhibitor", "An NS5A inhibitor", "An integrase strand transfer inhibitor"], a:1, r:"**Polymerase Inhibitors (-BUVIRS)** (Sec. XVI, Figure No. 8)."},
  {q:"What does the suffix -previr identify?", lvl:1, opts:["An NS3/4A protease inhibitor", "An NS5B polymerase inhibitor", "An NS5A inhibitor", "A CCR5 antagonist"], a:0, r:"**Protease Inhibitors (-PREVIRS), target: cleavage-blocking NS3/4A protease** (Sec. XVI)."},
  {q:"Which transporter is sofosbuvir a substrate of?", lvl:1, opts:["The organic anion transporter", "P-glycoprotein", "The CMV UL97 kinase", "Sodium-potassium ATPase"], a:1, r:"Sofosbuvir is a substrate of the drug transporter P-gp. Potent intestinal P-gp inducers must not be co-administered (Sec. XVI)."},
  {q:"Which enzyme do the -previrs both inhibit and use?", lvl:1, opts:["CYP2D6", "CYP1A2", "Plasma esterase", "CYP3A"], a:3, r:"These are both inhibitors and substrates of CYP3A. High risk for cytochrome-mediated drug interactions (Sec. XVI)."},
  {q:"Which regimens are pan-genotypic for 12 weeks?", lvl:1, opts:["Elbasvir/grazoprevir and ledipasvir/sofosbuvir", "Sofosbuvir plus ribavirin alone", "Glecaprevir/pibrentasvir and velpatasvir/sofosbuvir", "Simeprevir/sofosbuvir alone"], a:2, r:"1 to 6 (pan-genotypic core): Glecaprevir/Pibrentasvir 12 weeks, Velpatasvir/Sofosbuvir 12 weeks, Voxilaprevir/Sofosbuvir/Velpatasvir 12 weeks (Sec. XVI)."},
  {q:"How many active drugs does cART require?", lvl:1, opts:["Exactly 2 from the same class", "At least 3 from different classes", "At least 5 from different classes", "One drug is sufficient if potent"], a:1, r:"Treatment requires a combination of at least 3 active drugs from different classes (Sec. XVIII)."},
  {q:"At what CD4 count is ART indicated?", lvl:1, opts:["Only below 200 cells per cubic millimetre", "Only below 350 cells per cubic millimetre", "Any count, since treatment is for everyone with HIV", "Only below 500 cells per cubic millimetre"], a:2, r:"Treatment is indicated for everyone with HIV infection, strictly REGARDLESS of their current CD4 count (Sec. XVIII)."},
  {q:"Which class blocks HIV integration?", lvl:1, opts:["NRTIs", "INSTIs", "Protease inhibitors", "CCR5 antagonists"], a:1, r:"Integration: blocked by INSTIs (halting viral DNA insertion into host genome) (Sec. XVIII)."},
  {q:"Which class blocks budding and maturation?", lvl:1, opts:["Integrase inhibitors", "Fusion inhibitors", "Non-nucleoside reverse transcriptase inhibitors", "Protease inhibitors"], a:3, r:"Budding and Maturation: blocked by Protease Inhibitors (Sec. XVIII)."},
  {q:"Which two NRTIs break the suffix rule?", lvl:1, opts:["Zidovudine and lamivudine", "Emtricitabine and didanosine", "Tenofovir and abacavir", "Stavudine and nevirapine"], a:2, r:"NRTIs: -BINE, -DINE, -SINE. Exceptions: TenofOVIR, AbacAVIR (Sec. XIX)."},
  {q:"Where does the -vir- sit in an NNRTI name?", lvl:1, opts:["In the middle", "At the very end", "At the beginning", "It does not appear at all"], a:0, r:"NNRTIs: -VIR- in the middle. DelaVIRdine, NeVIRapine, EfaVIRenz, EtraVIRine, RilpiVIRine (Sec. XIX)."},
  {q:"What is the backbone of every ART regimen?", lvl:1, opts:["Two protease inhibitors", "Two NRTIs", "One NRTI and one NNRTI", "Two integrase inhibitors"], a:1, r:"The backbone of ARTs would be the TWO NRTIs (Sec. XIX)."},
  {q:"What does TLD stand for?", lvl:1, opts:["Tenofovir, lamivudine and darunavir", "Tenofovir, lopinavir and dolutegravir", "Telbivudine, lamivudine and dolutegravir", "Tenofovir, lamivudine and dolutegravir"], a:3, r:"**TLD = Tenofovir + Lamivudine + Dolutegravir** (Sec. XX)."},
  {q:"Why did the DOH move away from efavirenz?", lvl:1, opts:["Significant resistance and notorious CNS effects", "It became unavailable in the Philippines", "It was found to be nephrotoxic", "It cannot be combined with tenofovir"], a:0, r:"There is a significant resistance to the drug. Another reason would be its notorious CNS effect such as vivid dreams and dizziness (Sec. XX)."},
  {q:"Which test is mandatory before abacavir?", lvl:1, opts:["CCR5 tropism testing", "A G6PD assay", "HLA-B*5701", "A TSH level"], a:2, r:"**Mandatory testing to rule out the HLA-B*5701 allele prior to initiation** (Sec. XXI)."},
  {q:"What is zidovudine's hallmark toxicity?", lvl:1, opts:["Peripheral neuropathy", "Indirect hyperbilirubinemia", "Bone marrow suppression", "Fulminant hepatitis"], a:2, r:"Hallmark toxicity: bone marrow suppression. Macrocytic anemia, neutropenia, myopathy (Sec. XXI)."},
  {q:"What are the hallmark toxicities of didanosine and stavudine?", lvl:1, opts:["Myelosuppression and myopathy", "Peripheral neuropathy and pancreatitis", "Nephrotoxicity and bone loss", "Hyperlipidemia and fat redistribution"], a:1, r:"**Hallmark toxicities: peripheral neuropathy and pancreatitis** (Sec. XXI)."},
  {q:"How is efavirenz administered?", lvl:1, opts:["With a fatty meal in the morning", "With an antacid at any time", "On an empty stomach, at bedtime", "By subcutaneous injection twice daily"], a:2, r:"Must take on an empty stomach, at bedtime (Sec. XXII)."},
  {q:"What does nevirapine require at initiation?", lvl:1, opts:["A 14-day dose escalation", "An HLA-B*5701 test first", "A tropism assay first", "A loading dose given intravenously"], a:0, r:"**Requires a 14-day dose escalation at initiation** (Sec. XXII)."},
  {q:"Why are ritonavir and cobicistat used?", lvl:1, opts:["For their own potent antiviral activity", "To reduce the gastrointestinal effects of other drugs", "To prevent integrase strand transfer", "To inhibit liver metabolism and boost other protease inhibitors"], a:3, r:"Used not for their antiviral activity but to intentionally inhibit liver metabolism, boosting the plasma levels of primary PIs (Sec. XXII)."},
  {q:"Which protease inhibitor causes benign jaundice?", lvl:1, opts:["Darunavir", "Lopinavir", "Nelfinavir", "Atazanavir"], a:3, r:"**Atazanavir causes indirect hyperbilirubinemia (benign jaundice)** (Sec. XXII)."},
  {q:"Which allergy requires caution with darunavir?", lvl:1, opts:["Penicillin allergy", "Sulfa allergy", "Iodine allergy", "Egg protein allergy"], a:1, r:"Darunavir requires caution or avoidance in patients with sulfa allergies (Sec. XXII)."},
  {q:"How must INSTIs be separated from antacids?", lvl:1, opts:["By 1 hour or more", "By 2 hours or more", "By 30 minutes", "No separation is needed"], a:1, r:"Class rule: separate dosing from antacids/polyvalent cations by 2 hours or more (Sec. XXII)."},
  {q:"What must be done before using maraviroc?", lvl:1, opts:["HLA-B*5701 allele testing before the very first dose is given", "Tropism testing, since it works only on CCR5-tropic virus", "A 14-day dose escalation", "A psychiatric evaluation"], a:1, r:"Active only against CCR5-tropic virus. Requires tropism testing prior to use (Sec. XXII)."},
  {q:"How is enfuvirtide given?", lvl:1, opts:["Orally once daily with food", "Intravenously every 2 weeks", "Intramuscularly once a month", "Subcutaneously, 90 mg twice daily"], a:3, r:"Administered via subcutaneous injection (`90 mg` bid). Causes injection site reactions (Sec. XXII)."},
  {q:"What does ibalizumab bind?", lvl:1, opts:["The CCR5 coreceptor", "The gp41 fusion peptide", "Viral integrase", "The CD4 receptor"], a:3, r:"Ibalizumab binds the CD4 receptor. Requires a single large IV loading dose, then maintenance every 2 weeks (Sec. XXII)."},
  {q:"Which drug requires 48 oz of liquid daily?", lvl:1, opts:["Efavirenz, to reduce CNS effects", "Didanosine, to prevent pancreatitis", "Indinavir, to prevent nephrolithiasis", "Abacavir, to prevent hypersensitivity"], a:2, r:"Indinavir (requires `48 oz` of liquid daily to prevent nephrolithiasis) (Sec. XXIII)."},
  {q:"What is fostemsavir?", lvl:1, opts:["A next-generation integrase inhibitor", "A first-in-class CD4 attachment inhibitor", "A long-acting injectable NNRTI", "A boosted protease inhibitor"], a:1, r:"Mechanism: first-in-class CD4 attachment inhibitor. Active regardless of viral tropism (Sec. XXIII)."},
  {q:"How is cabotegravir administered?", lvl:1, opts:["Orally twice daily together with a high-fat meal for absorption", "Intramuscularly once per month with rilpivirine", "Subcutaneously twice daily", "Intravenously every 2 weeks"], a:1, r:"Formulated as a long-acting injectable, administered intramuscularly once per month in combination with rilpivirine (Sec. XXIII)."},
  {q:"How do neuraminidase inhibitors work?", lvl:1, opts:["They block the uncoating of viral RNA by acting at the M2 proton ion channel early", "They inhibit the cap-dependent endonuclease", "They block attachment of the virus to the cell", "They interfere with release of progeny influenza A and B from infected cells"], a:3, r:"Halt the spread of infection by interfering with the release of progeny influenza A and B viruses from infected host cells (Sec. XXIV)."},
  {q:"Within what window must a neuraminidase inhibitor be started?", lvl:1, opts:["48 hours", "5 days", "7 days", "24 hours"], a:0, r:"Initiation of a 5-day course within 48 hours is crucial (Sec. XXIV, Figure No. 13)."},
  {q:"What is oseltamivir's oral bioavailability?", lvl:1, opts:["About 15 to 20 percent", "About 80 percent", "About 45 to 64 percent", "About 100 percent"], a:1, r:"About `80%` oral bioavailability. Low plasma protein binding (Sec. XXIV)."},
  {q:"How much inhaled zanamivir reaches the lungs?", lvl:1, opts:["80 percent, with little oropharyngeal deposition", "Essentially all of the inhaled dose", "Under 1 percent of the inhaled dose", "10 to 20 percent, with the remainder in the oropharynx"], a:3, r:"Inhalation directly to respiratory tract (`10-20%` reaches lungs, remainder in oropharynx) (Sec. XXIV)."},
  {q:"Which patients must not receive zanamivir?", lvl:1, opts:["Those with underlying airway disease", "Those with significant renal impairment", "Those over 65 years of age", "Those with a sulfa allergy"], a:0, r:"STRICTLY NOT RECOMMENDED for patients with underlying airway disease (Sec. XXIV)."},
  {q:"How effective is once-daily oseltamivir prophylaxis?", lvl:1, opts:["30 to 40 percent", "Under 20 percent", "70 to 90 percent", "Essentially 100 percent"], a:2, r:"Once-daily prophylaxis is `70-90%` effective (Sec. XXIV)."},
  {q:"What kind of inhibitor is baloxavir?", lvl:1, opts:["A neuraminidase inhibitor", "An M2 proton ion channel blocking agent", "A cap-dependent endonuclease inhibitor", "A polymerase chain terminator"], a:2, r:"It is a cap-dependent endonuclease inhibitor that interferes with viral RNA transcription (Sec. XXV)."},
  {q:"What is baloxavir's half-life?", lvl:1, opts:["16 to 24 hours", "80 hours", "4 hours", "14 hours"], a:1, r:"An `80`-hour half-life allows administration as a single-dose oral treatment (Sec. XXV)."},
  {q:"By how much does baloxavir shorten symptoms?", lvl:1, opts:["A median of 5 days versus placebo", "A median of 24 to 28 hours versus placebo", "About 2 hours versus placebo", "It does not shorten symptoms at all"], a:1, r:"Decreases symptom duration by a median of `24-28` hours versus placebo (Sec. XXV)."},
  {q:"What do the adamantanes block?", lvl:1, opts:["The neuraminidase enzyme at the point of viral release", "The M2 proton ion channel, inhibiting uncoating", "The cap-dependent endonuclease", "The viral DNA polymerase"], a:1, r:"Block the M2 proton ion channel, inhibiting uncoating of viral RNA. Active against Influenza A only (Sec. XXV)."},
  {q:"Why are the adamantanes no longer recommended?", lvl:1, opts:["Universally high rates of resistance in H1N1 and H3N2", "Severe nephrotoxicity in most patients", "They have no activity against influenza A", "They are no longer manufactured anywhere"], a:0, r:"NO LONGER RECOMMENDED due to universally high rates of resistance in both H1N1 and H3N2 viruses (Sec. XXV)."},
  {q:"What is palivizumab licensed for?", lvl:1, opts:["Prevention of RSV in high-risk infants", "Treatment of established RSV pneumonia", "Prevention of influenza in the elderly", "Treatment of COVID-19 in outpatients"], a:0, r:"Licensed exclusively for the prevention of RSV in high-risk infants (premature, bronchopulmonary dysplasia, congenital heart disease) (Sec. XXVI)."},
  {q:"What is imiquimod used for?", lvl:1, opts:["Topical treatment of external genital and perianal warts", "Aerosolized treatment of RSV bronchiolitis", "Intralesional treatment of condylomata acuminata", "Oral prophylaxis against influenza A"], a:0, r:"An immune response modifier. Effective in the topical treatment of external genital and perianal warts (Sec. XXVI)."},
  {q:"What is the Paxlovid regimen and window?", lvl:1, opts:["200 mg IV day 1 then 100 mg days 2 to 3, within 7 days", "800 mg orally twice daily for 5 days, within 7 days", "A single oral dose within 48 hours of onset", "300/100 orally twice daily for 5 days, within 5 days of onset"], a:3, r:"Paxlovid (Nirmatrelvir/Ritonavir): `300/100` PO bid for 5 days. Must administer within 5 days of symptom onset (Sec. XXVI)."},
  {q:"What is the outpatient remdesivir window?", lvl:1, opts:["Within 5 days of symptom onset", "Within 48 hours of symptom onset", "Within 7 days of symptom onset", "There is no time limit"], a:2, r:"Remdesivir: `200 mg` IV day 1, then `100 mg` IV days 2-3. Must administer within 7 days of symptom onset (Sec. XXVI)."},
  {q:"When is dexamethasone indicated in COVID-19?", lvl:1, opts:["Once supplemental oxygen is required", "At the first positive test result", "Only in non-hypoxemic outpatients", "Never, at any stage of the illness"], a:0, r:"Tier 1 mild or moderate: dexamethasone strictly NOT recommended. Tier 2 severe, requiring supplemental oxygen: remdesivir plus dexamethasone plus tocilizumab (Sec. XXVI)."}
  ]},
  { key:"exam2", label:"Application and Analysis", items:[
  {q:"Why are antivirals not given for the common cold or dengue?", lvl:3, opts:["No antiviral has ever been developed for them", "They are caused by bacteria rather than viruses", "The drugs are too expensive for routine use", "Flu-like symptoms are almost always self-limiting"], a:3, r:"For common illnesses such as the common cold and dengue, we generally don't give antiviral medications. Almost always, flu-like symptoms are self-limiting (Sec. I)."},
  {q:"Why is acyclovir selective for infected cells?", lvl:3, opts:["Host cells cannot take the drug up at all", "The first phosphorylation needs a virus-specified thymidine kinase", "The drug only enters those cells whose membranes have already been damaged", "Host DNA polymerase rejects the drug outright"], a:1, r:"Because the crucial very first step requires a viral enzyme, the drug is activated only inside infected cells, making it highly specific (Sec. XVII, Case 06)."},
  {q:"Why must the chickenpox dose of acyclovir be higher?", lvl:3, opts:["Chickenpox lesions absorb less drug from plasma", "VZV is less susceptible to acyclovir than HSV", "Children clear the drug faster than adults do", "Chickenpox has a longer incubation period"], a:1, r:"VZV is less susceptible to acyclovir than HSV and requires significantly higher doses. Dose used for chickenpox is higher than that used for HSV infections (Sec. III)."},
  {q:"Why does IV acyclovir need pre- and post-infusion hydration?", lvl:3, opts:["To dilute the drug and reduce phlebitis", "To prevent crystallization of acyclovir in the tubules", "To flush out the inactive metabolites faster", "To prevent the neurologic effects of the drug"], a:1, r:"Crystalline nephropathy may be ameliorated by IV hydration to prevent crystallization of acyclovir in the tubules (Sec. III)."},
  {q:"Why is empiric IV acyclovir started in suspected herpes encephalitis?", lvl:3, opts:["Most other causes need only supportive care, but HSV needs the drug", "It cures every single cause of viral encephalitis just as effectively", "The test result takes several weeks to return", "It also treats the raised intracranial pressure"], a:0, r:"Encephalitis has many etiologic agents, but most are managed with supportive care; specific antiviral therapy is mainly indicated for HSV encephalitis (Sec. III)."},
  {q:"Why is valacyclovir preferred in practice?", lvl:3, opts:["It is cheaper than acyclovir in every market", "Higher bioavailability allows less frequent dosing and better compliance", "It is more potent against VZV than acyclovir", "It has an intravenous formulation that acyclovir does not have in any market"], a:1, r:"Valacyclovir is generally preferred because it has higher bioavailability, which allows for less frequent dosing and, consequently, better patient compliance (Sec. IV)."},
  {q:"Why does valacyclovir matter more in zoster than in chickenpox?", lvl:3, opts:["Zoster can leave lingering postherpetic neuralgia", "Chickenpox has no effective oral treatment", "Zoster is caused by a different virus entirely", "Chickenpox is only treated in adults"], a:0, r:"In chickenpox, there's usually just itchiness, and once the illness resolves, symptoms typically disappear. In contrast, herpes zoster can cause lingering neuropathic pain (Sec. IV)."},
  {q:"Why is famciclovir not used clinically for EBV?", lvl:3, opts:["The drug has no activity against EBV at all", "The drug is too toxic for young patients", "EBV infections such as mononucleosis are self-limited", "EBV develops resistance within days"], a:2, r:"It is not routinely used clinically because EBV infections (e.g. infectious mononucleosis) are self-limited and managed symptomatically (Sec. V)."},
  {q:"Why is penciclovir available only topically?", lvl:3, opts:["The active metabolite is not given systemically", "It is destroyed by gastric acid before absorption", "It is too nephrotoxic to be given by mouth", "It cannot reach herpes lesions from the blood"], a:0, r:"Available strictly for topical use (the active metabolite is not given systematically) (Sec. V)."},
  {q:"How does docosanol differ from every other HSV drug here?", lvl:3, opts:["It blocks entry from outside instead of DNA synthesis inside", "It inhibits the viral protease rather than polymerase", "It is activated by a viral kinase like the rest", "It is given intravenously for severe disease"], a:0, r:"Unlike nucleoside analogs that competitively inhibit DNA synthesis from the inside, this saturated 22-carbon aliphatic alcohol blocks viral entry from the outside (Sec. XVII, Case 07)."},
  {q:"Why do the prodrugs exist at all?", lvl:3, opts:["They reach the central nervous system at levels acyclovir cannot achieve", "They bypass acyclovir's poor oral bioavailability via first-pass metabolism", "They are active without any phosphorylation", "They cover viruses acyclovir does not touch"], a:1, r:"The Prodrug Advantage: Valacyclovir and Famciclovir bypass Acyclovir's poor (`15-20%`) oral bioavailability via first-pass metabolism, drastically reducing patient pill burden (Sec. VI)."},
  {q:"Why does a UL97 mutation defeat ganciclovir?", lvl:3, opts:["UL97 is the drug's binding site on the polymerase", "UL97 pumps ganciclovir out of the infected cell", "Ganciclovir needs UL97 kinase for its activation", "UL97 degrades ganciclovir triphosphate directly"], a:2, r:"Requires UL97 kinase activation to inhibit viral DNA polymerase (Sec. VII), so **Foscarnet and Cidofovir bypass UL97 kinase mutations** (Sec. XI)."},
  {q:"Why is valganciclovir used for step-down therapy?", lvl:3, opts:["Valganciclovir is less myelosuppressive", "Ganciclovir has no oral formulation", "Valganciclovir covers more herpesviruses", "Ganciclovir cannot be given for over 14 days"], a:1, r:"Because ganciclovir is not available in an oral formulation, patients are often switched to valganciclovir for step-down therapy (Sec. VII)."},
  {q:"Why does valganciclovir share ganciclovir's adverse effects?", lvl:3, opts:["It binds the same receptor independently", "It is given at a much higher dose", "It inhibits the same hepatic enzymes", "It becomes ganciclovir in the body"], a:3, r:"Because it becomes ganciclovir in the body, it has the same adverse effects and resistance profile as IV ganciclovir (Sec. VII)."},
  {q:"Why do probenecid and trimethoprim matter with ganciclovir?", lvl:3, opts:["They lower ganciclovir levels sharply", "They raise ganciclovir levels", "They prevent the myelosuppression", "They convert ganciclovir to its prodrug"], a:1, r:"**Levels rise with probenecid or trimethoprim** (Sec. VII)."},
  {q:"Why is foscarnet the drug of choice in ganciclovir resistance?", lvl:3, opts:["It is less nephrotoxic than ganciclovir", "It achieves far higher cerebrospinal fluid levels than ganciclovir", "It is active against resistant bacteria too", "It needs no phosphorylation, so UL97 mutations do not matter"], a:3, r:"Does not require activation by phosphorylation (bypasses UL97 kinase mutations), and when ganciclovir resistance occurs, foscarnet is the preferred alternative and becomes the drug of choice (Sec. VIII)."},
  {q:"Why does foscarnet need a dedicated infusion pump?", lvl:3, opts:["To control the rate and prevent toxicity", "To warm the solution before infusion", "To filter crystals out of the solution", "To deliver it directly into the vitreous"], a:0, r:"Requires a dedicated infusion pump to control rate and prevent toxicity. Infusion pumps will regulate the flow rate of the medication (Sec. VIII)."},
  {q:"Why does foscarnet require large fluid volumes?", lvl:3, opts:["Because it causes an osmotic diuresis", "Because the dose is given over 24 hours", "Because it must be diluted in dextrose", "Because of its poor solubility"], a:3, r:"Requires large fluid volumes due to poor solubility (Sec. VIII)."},
  {q:"Why is probenecid given with cidofovir?", lvl:3, opts:["It increases renal clearance of the drug", "It blocks active tubular secretion, keeping drug out of the tubule", "It prevents the hemolytic anemia that would otherwise occur in therapy", "It activates cidofovir to its triphosphate"], a:1, r:"Probenecid is mandatory because it blocks this active secretion, keeping the drug out of the renal tubule, significantly decreasing the risk of severe nephrotoxicity (Sec. XVII, Case 03)."},
  {q:"Why must cidofovir be reassessed before every infusion?", lvl:3, opts:["The drug degrades if stored between doses", "Resistance develops in the interval between the weekly doses", "The probenecid dose changes each week", "Dose depends on creatinine clearance and urine protein"], a:3, r:"Dose must be adjusted for CrCl and urine protein before every single infusion (Sec. IX)."},
  {q:"Why does letermovir keep working against resistant isolates?", lvl:3, opts:["It targets the DNA terminase complex, so there is no cross-resistance", "It is given at a far higher daily dose than any of the other agents listed", "It needs no activation inside the infected cell", "It is combined with ganciclovir in every case"], a:0, r:"Highly specific to CMV. Preserved activity against isolates resistant to other standard agents (no cross-resistance) (Sec. X)."},
  {q:"Why must kidney transplant patients be watched on CMV antivirals?", lvl:3, opts:["Every major CMV antiviral except letermovir is renally cleared", "They cannot absorb oral valganciclovir", "They need considerably higher doses than other patient groups do", "They cannot tolerate probenecid at all"], a:0, r:"Every major CMV antiviral (except novel agents like Letermovir) is cleared by the kidneys. Aside from HIV patients, kidney transplant patients should be wary, for it can harm the transplanted kidneys (Sec. XI)."},
  {q:"Why is HBV suppressed rather than cured?", lvl:3, opts:["No drug reaches the hepatocyte nucleus", "The immune system clears it without drugs", "The virus cannot be completely eradicated", "Resistance emerges before cure is possible"], a:2, r:"The virus cannot be completely eradicated, making it unique compared with antibacterial treatments. Therefore, HBV is suppressed to undetectable levels in the blood (Sec. XII)."},
  {q:"Why is HBeAg seroconversion the HBV endpoint?", lvl:3, opts:["It means that the virus has already been eradicated completely", "It predicts the response to interferon alone", "It is part of the core paradigm of suppression and control", "It marks the start of the acute illness"], a:2, r:"Seroconvert HBeAg (or HBsAg rarely) from positive to negative (Sec. XII), and adefovir is least likely to induce HBeAg seroconversion, which is what we want as part of the core paradigm of the treatment (Sec. XIV)."},
  {q:"Why is interferon contraindicated in decompensated cirrhosis?", lvl:3, opts:["It is cleared only by a healthy liver", "It worsens the flu-like syndrome markedly", "It cannot be absorbed at all once portal hypertension has developed", "It is a strict contraindication alongside autoimmune disease and arrhythmia"], a:3, r:"Strict contraindications: hepatic cirrhosis with decompensation, autoimmune disease, history of cardiac arrhythmia (Sec. XIII)."},
  {q:"Why is a TSH checked before interferon?", lvl:3, opts:["Interferon is dosed by thyroid function", "Hypothyroidism blocks interferon absorption", "It confirms the diagnosis of hepatitis", "Thyroid disease requires caution with the drug"], a:3, r:"Caution required: psychiatric, thyroid, ischemic cardiac disease, severe renal insufficiency. Requires psychiatric evaluation and request for TSH prior to giving interferon alfa (Sec. XIII)."},
  {q:"Why must entecavir be taken fasting while ribavirin is taken with fat?", lvl:3, opts:["Both drugs are affected in exactly identical ways by any meal taken", "Entecavir needs bile salts for absorption", "Ribavirin is destroyed by gastric acid", "Food decreases entecavir absorption but increases ribavirin's"], a:3, r:"Entecavir: about `100%` oral bioavailability, but decreased by food (Sec. XIV), while **ribavirin's absorption explicitly increases with high-fat meals** (Sec. XV)."},
  {q:"Why does a drug reducing tubular secretion matter with entecavir?", lvl:3, opts:["It prevents entecavir being activated", "It increases entecavir serum concentrations", "It causes entecavir resistance to emerge", "It converts entecavir to an inactive form"], a:1, r:"Warning: co-administration with drugs reducing renal function or tubular secretion increases serum concentrations (Sec. XIV)."},
  {q:"Why is lamivudine no longer preferred in HBV?", lvl:3, opts:["Its safety profile at HBV doses is poor", "Entecavir and tenofovir have superior data", "It has no activity against HBV DNA", "It cannot be combined with interferon"], a:1, r:"Before, lamivudine is preferred but now entecavir and tenofovir have superior data (Sec. XIV)."},
  {q:"Why does a P-glycoprotein inducer threaten a sofosbuvir regimen?", lvl:3, opts:["Sofosbuvir is a P-gp substrate, so exposure falls", "Sofosbuvir inhibits P-gp and the two conflict", "P-gp activates sofosbuvir in the gut wall", "P-gp converts sofosbuvir to a toxic metabolite"], a:0, r:"Sofosbuvir is a substrate of the drug transporter P-gp. Potent intestinal P-gp inducers must not be co-administered (Sec. XVI)."},
  {q:"Why do the -previrs carry a high interaction risk?", lvl:3, opts:["They are both inhibitors and substrates of CYP3A", "They are eliminated entirely unchanged in urine", "They bind plasma albumin almost completely", "They require an acidic gastric environment"], a:0, r:"These are both inhibitors and substrates of CYP3A. High risk for cytochrome-mediated drug interactions (Sec. XVI)."},
  {q:"Why does cART need at least three drugs from different classes?", lvl:3, opts:["Three drugs are needed to reach the CNS", "Hitting multiple lifecycle stages prevents rapid resistance", "Each separate drug class covers a different HIV subtype entirely", "One drug per organ system is required"], a:1, r:"Targeting the virus at multiple, distinct stages of its lifecycle simultaneously is required to prevent the rapid development of drug resistance (Sec. XVIII)."},
  {q:"Why is a CD4 threshold no longer used to start ART?", lvl:3, opts:["CD4 counts are no longer measurable", "Treatment is indicated for everyone with HIV regardless of CD4", "Resistance develops if ART starts too early", "The CD4 count rises again on its own even without any drug therapy"], a:1, r:"Clinical rule: treatment is indicated for everyone with HIV infection, strictly REGARDLESS of their current CD4 count (Sec. XVIII)."},
  {q:"Why does a protease inhibitor leave the virion non-infectious?", lvl:3, opts:["It prevents the virion budding from the cell", "It blocks maturation so the virion stays immature", "It stops the viral RNA being transcribed", "It blocks integrase from entering the nucleus"], a:1, r:"Mechanism: blocks viral maturation; results in immature, non-infectious virions (Sec. XXII)."},
  {q:"Why is dolutegravir now preferred over efavirenz in the Philippines?", lvl:3, opts:["It is the only anchor drug that is available in the national formulary", "It can be given once weekly instead of daily", "Superior suppression at 48 and 96 weeks, safer, and no extra cost", "It cures HIV rather than suppressing it"], a:2, r:"TLD offers superior efficacy at 48 and 96 weeks, enhanced safety with lower odds of treatment-related adverse events, and no additional cost to the government (Sec. XX)."},
  {q:"Why must emtricitabine and lamivudine never be given together?", lvl:3, opts:["Together they cause a fatal hypersensitivity reaction in most patients", "They are interchangeable partners, so the rule is not to combine them", "One inactivates the other in the gut", "Together they raise bilirubin dangerously"], a:1, r:"Interchangeable partners. Clinical rule: do NOT administer concurrently (Sec. XXI)."},
  {q:"Why is HLA-B*5701 tested before abacavir?", lvl:3, opts:["To predict the eventual virologic response to the chosen therapy", "To decide between the two tenofovir salts", "To check for underlying liver disease", "To prevent severe, potentially fatal hypersensitivity reactions"], a:3, r:"**Mandatory testing to rule out the HLA-B*5701 allele prior to initiation to prevent severe, potentially fatal hypersensitivity reactions** (Sec. XXI)."},
  {q:"Why is zidovudine kept away from ganciclovir and ribavirin?", lvl:3, opts:["All three are nephrotoxic together", "All three cause peripheral neuropathy", "All three are metabolized by CYP3A", "All three suppress the bone marrow"], a:3, r:"Rule: avoid concurrent use with Stavudine or myelosuppressive drugs (e.g. ganciclovir, ribavirin) (Sec. XXI)."},
  {q:"Why is efavirenz given at bedtime?", lvl:3, opts:["Because absorption is best overnight", "To avoid interaction with the morning meal", "So the patient sleeps through the CNS effects", "Because the half-life is only a few hours"], a:2, r:"Must take on an empty stomach, at bedtime, to sleep through the CNS effects (Sec. XXII)."},
  {q:"Why does atazanavir conflict with antacids?", lvl:3, opts:["It requires an acidic gastric environment", "It chelates the aluminium in antacids", "It is destroyed by any change in pH", "Antacids induce its hepatic metabolism"], a:0, r:"Atazanavir: requires acidic gastric environment (Sec. XXIII)."},
  {q:"Why does maraviroc fail in some patients?", lvl:3, opts:["It is destroyed by gastric acid", "It cannot penetrate lymphoid tissue", "It is inactivated by ritonavir boosting", "It is active only against CCR5-tropic virus"], a:3, r:"Active only against CCR5-tropic virus. Requires tropism testing prior to use (Sec. XXII)."},
  {q:"Why is cabotegravir described as a paradigm shift?", lvl:3, opts:["It is the very first integrase strand transfer inhibitor ever made", "It cures HIV in a single injection", "A monthly injection bypasses the burden of daily oral compliance", "It needs no partner drug of any kind"], a:2, r:"The Paradigm Shift: formulated as a long-acting injectable, administered intramuscularly once per month in combination with rilpivirine, completely bypassing the burden of daily oral compliance (Sec. XXIII)."},
  {q:"Why is the 48-hour window critical for neuraminidase inhibitors?", lvl:3, opts:["The drug is cleared from the body after 48 hours", "Resistance emerges after 48 hours of infection", "Antibody responses make the drug useless later", "Viral replication peaks at about 48 hours from symptom onset"], a:3, r:"The 48-hour efficacy window: initiation of a 5-day course within 48 hours is crucial, with peak replication at about 48 hours (Sec. XXIV, Figure No. 13)."},
  {q:"Why is zanamivir forbidden in airway disease?", lvl:3, opts:["It is renally cleared and accumulates", "It is inhaled and causes cough and bronchospasm", "It interacts with inhaled corticosteroids", "It has no activity in such patients"], a:1, r:"Adverse effects: cough, bronchospasm, transient nasal or throat discomfort. STRICTLY NOT RECOMMENDED for patients with underlying airway disease (Sec. XXIV)."},
  {q:"Why does food help with oseltamivir?", lvl:3, opts:["It increases bioavailability from 45 to 80 percent", "It prevents the drug crystallizing in urine", "It does not interfere with absorption and decreases nausea", "It slows renal clearance of the drug"], a:2, r:"Food does not interfere with absorption and decreases nausea (Sec. XXIV)."},
  {q:"Why does baloxavir reduce viral load faster than oseltamivir?", lvl:3, opts:["It acts earlier in the replication cycle", "It is given at a far higher milligram dose", "It is cleared more slowly from the lung", "It also blocks the M2 proton channel"], a:0, r:"Key insight: acts earlier in the replication cycle than oseltamivir, with **superior viral load reduction at Day 1** (Sec. XXV)."},
  {q:"Why can baloxavir be given as a single dose?", lvl:3, opts:["It is a depot injection formulation", "It is only needed once in the illness", "Resistance develops after the second dose", "Its half-life is 80 hours"], a:3, r:"An `80`-hour half-life allows administration as a single-dose oral treatment (Sec. XXV)."},
  {q:"Why do amantadine and rimantadine need different dose adjustments?", lvl:3, opts:["Amantadine is excreted unchanged in urine while rimantadine is metabolized hepatically", "Amantadine is given by inhalation whereas rimantadine is a coated oral tablet", "Amantadine covers influenza B as well", "Rimantadine is a prodrug of amantadine"], a:0, r:"Amantadine is excreted unchanged in urine; Rimantadine undergoes extensive hepatic metabolism. Both require dose reductions in renal insufficiency and the elderly (Sec. XXV)."},
  {q:"Why is COVID-19 management described as purely supportive?", lvl:3, opts:["All antivirals have been withdrawn", "The virus clears within 24 hours anyway", "Only vaccines are permitted in treatment", "There are no medicines proven to definitely cure it"], a:3, r:"Management is purely SUPPORTIVE. There are no medicines proven to definitely cure COVID-19. WHO does not recommend self-medication (Sec. XXVI)."},
  {q:"Why is dexamethasone withheld from a non-hypoxemic outpatient?", lvl:3, opts:["It interacts with Paxlovid dangerously", "It has no anti-inflammatory effect early on", "It is reserved for critical care settings only", "It can worsen the outcome if given too early"], a:3, r:"It is not recommended in mild-moderate symptoms as it can worsen the outcomes if given too early (Sec. XXVII, Challenge 07)."},
  {q:"Why are sotrovimab and bebtelovimab excluded now?", lvl:3, opts:["They are too expensive for outpatient use", "They can only be given in intensive care", "They interact with every oral antiviral", "They lack activity against newer Omicron variants"], a:3, r:"Monoclonal antibodies (Sotrovimab/Bebtelovimab) lack activity against newer Omicron variants (Sec. XXVI)."}
  ]},
  { key:"cases", label:"Clinical Integration", items:[
  {q:"A patient with severe HSV has failed acyclovir. You need an IV drug that needs no viral kinase. Which is it, and what must you watch?", lvl:4, opts:["Ganciclovir, watching for the dose-limiting myelosuppression that it commonly causes", "Cidofovir, watching for hemolytic anemia and jaundice", "Valganciclovir, watching for vivid dreams and insomnia", "Foscarnet, watching nephrotoxicity and calcium, phosphate, potassium and magnesium"], a:3, r:"FOSCARNET. You must monitor for nephrotoxicity and electrolyte imbalances (Ca, P, K, Mg) (Sec. XVII, Case 01)."},
  {q:"Why does that drug work where acyclovir failed?", lvl:4, opts:["It blocks the pyrophosphate binding site without needing phosphorylation", "It is given at ten times the acyclovir dose", "It reaches much higher cerebrospinal fluid concentrations than acyclovir does", "It is active against bacteria as well as viruses"], a:0, r:"Foscarnet is an inorganic pyrophosphate. It directly blocks the pyrophosphate binding site of viral DNA polymerase and reverse transcriptase. It does not need phosphorylation (Sec. XVII, Case 01)."},
  {q:"A patient with AIDS has CMV retinitis. Which IV drug is used, and what is its dose-limiting toxicity?", lvl:4, opts:["Foscarnet, with dose-limiting hemolytic anemia", "Cidofovir, with dose-limiting myelosuppression", "Ganciclovir, with dose-limiting myelosuppression", "Letermovir, with dose-limiting nephrotoxicity"], a:2, r:"IV GANCICLOVIR. Its most common adverse effect is reversible, dose-limiting myelosuppression (Sec. XVII, Case 02)."},
  {q:"The same patient asks for a pill for CMV prophylaxis after a transplant. What is given, and how?", lvl:4, opts:["Ganciclovir in its oral form, taken on an empty stomach", "Letermovir 900 mg twice daily for 21 days", "Cidofovir weekly by mouth with probenecid", "Valganciclovir, with 60 percent bioavailability, taken with food"], a:3, r:"Oral VALGANCICLOVIR. This L-valyl ester prodrug boasts a `60%` oral bioavailability and should be taken with food (Sec. XVII, Case 02)."},
  {q:"A CMV retinitis patient is prescribed an antiviral that needs aggressive saline and high-dose probenecid before the infusion. Which is it?", lvl:4, opts:["Foscarnet", "Ganciclovir", "Cidofovir", "Letermovir"], a:2, r:"**IV CIDOFOVIR**, a cytosine nucleotide analog that competitively inhibits viral DNA synthesis (Sec. XVII, Case 03)."},
  {q:"What is the pre-flight checklist for that infusion?", lvl:4, opts:["Adjust for creatinine clearance, prehydrate with saline, probenecid 2 g then 1 g at 2 and 8 hours", "Give 1 g probenecid only after the infusion has finished", "Give furosemide to force a diuresis before infusing", "Give an antihistamine and a corticosteroid one hour before the infusion starts, then observe closely"], a:0, r:"Pre-flight checklist: adjust dosage for calculated creatinine clearance; aggressive normal saline prehydration; high-dose probenecid (`2g` before, `1g` at 2 and 8 hrs post-infusion) (Sec. XVII, Case 03)."},
  {q:"A newly diagnosed chronic hepatitis B patient is started on a guanosine nucleoside analog with near 100 percent bioavailability. What is the dietary rule?", lvl:4, opts:["Take entecavir with a high-fat meal", "Take entecavir with an antacid", "Take entecavir at bedtime with food", "Take entecavir on an empty stomach"], a:3, r:"ENTECAVIR. You must take it on an empty stomach, because food drastically decreases its about `100%` bioavailability (Sec. XVII, Case 04)."},
  {q:"That patient later develops lamivudine-resistant HBV. Which agent keeps working?", lvl:4, opts:["Adefovir", "Telbivudine", "Tenofovir", "Interferon alfa alone"], a:2, r:"Tenofovir: crucial for maintaining high activity against lamivudine- and entecavir-resistant HBV strains (Sec. XIV, Sec. XVII)."},
  {q:"A hepatitis C patient on traditional therapy has fatigue, irritability and hemolytic anemia. Which drug is responsible?", lvl:4, opts:["Ribavirin", "Pegylated interferon alfa", "Sofosbuvir", "Simeprevir"], a:0, r:"RIBAVIRIN. Dose-dependent hemolytic anemia is the primary, defining concern, occurring in `10 to 20%` of patients (Sec. XVII, Case 05)."},
  {q:"That same patient has headache, fever and chills six hours after each injection. What explains it?", lvl:4, opts:["A hypersensitivity reaction to the ribavirin", "The interferon flu-like syndrome, which tends to resolve with continued use", "Early hepatic decompensation caused by the combination regimen the patient receives", "An intercurrent influenza A infection"], a:1, r:"Flu-like syndrome occurs in over `30%` of patients within the first week, typically 6 hours post-dose, and tends to resolve with continued use (Sec. XIII)."},
  {q:"An ICU patient with herpes encephalitis on IV therapy has a rising creatinine on day 2. What happened, and what is the first activating enzyme?", lvl:4, opts:["Foscarnet nephrotoxicity, activated first by host cell kinases", "Cidofovir Fanconi syndrome, activated first by the UL97 kinase", "Acyclovir crystalline nephropathy, activated first by virus-specified thymidine kinase", "Ganciclovir myelosuppression, which is activated first of all by a plasma esterase enzyme"], a:2, r:"ACYCLOVIR. The first enzyme is virus-specified thymidine kinase. Intravenous infusion can cause reversible crystalline nephropathy (Sec. XVII, Case 06)."},
  {q:"How is that complication largely prevented?", lvl:4, opts:["Adequate hydration and avoiding rapid IV infusion rates", "High-dose probenecid before each infusion", "Saline preloading and a dedicated infusion pump", "Weekly monitoring of the complete blood count"], a:0, r:"Largely preventable by ensuring adequate hydration and strictly avoiding rapid IV infusion rates (Sec. XVII, Case 06)."},
  {q:"A patient wants a cream for recurrent cold sores that blocks the virus from entering cells. Which agent is it?", lvl:4, opts:["Penciclovir 1 percent", "Docosanol 10 percent", "Trifluridine 1 percent", "Acyclovir ointment"], a:1, r:"**DOCOSANOL.** It is available as a `10%` topical cream and is highly specific for the treatment of recurrent herpes labialis (Sec. XVII, Case 07)."},
  {q:"An ARV regimen reads ritonavir, darunavir, atazanavir and dolutegravir. Which drug is out of class?", lvl:4, opts:["Ritonavir, which is only a booster", "Atazanavir, which needs an acidic stomach", "Darunavir, which is a sulfa drug", "Dolutegravir, which is an INSTI"], a:3, r:"DOLUTEGRAVIR. It is an INSTI, NOT a protease inhibitor (Sec. XXVII, Challenge 01)."},
  {q:"A 28-year-old is newly diagnosed with HIV and has a CD4 count of 650. When is ART started?", lvl:4, opts:["Only once the CD4 count falls below 350", "Only once the CD4 count falls below 200", "After six months of monitoring the viral load", "Immediately, with TLD, regardless of the CD4 count"], a:3, r:"TLD = Tenofovir + Lamivudine + Dolutegravir. Start immediately. ART is started immediately after HIV diagnosis regardless of CD4 count (Sec. XXVII, Challenge 02)."},
  {q:"What is the class formula behind TLD?", lvl:4, opts:["2 NNRTIs plus 1 INSTI", "2 NRTIs plus 1 INSTI", "1 NRTI plus 2 protease inhibitors", "3 NRTIs with no anchor drug"], a:1, r:"The backbone is **TWO NRTIs** with **1 integrase inhibitor** as the anchor (Sec. XIX). The trans's Challenge 03 answer prints 2 NNRTIs, which is a slip for 2 NRTIs."},
  {q:"A patient on an ARV regimen develops jaundice with indirect hyperbilirubinemia. Which drug?", lvl:4, opts:["Atazanavir", "Efavirenz", "Zidovudine", "Enfuvirtide"], a:0, r:"Jaundice or indirect hyperbilirubinemia: suspect Atazanavir (Sec. XXIII, Table No. 11)."},
  {q:"A patient on ART develops macrocytic anemia and neutropenia. Which drug?", lvl:4, opts:["Abacavir", "Didanosine", "Nevirapine", "Zidovudine"], a:3, r:"Macrocytic anemia or neutropenia: suspect Zidovudine (Sec. XXIII, Table No. 11)."},
  {q:"A patient on ART reports vivid dreams and dizziness. Which drug, and what is the administration rule?", lvl:4, opts:["Efavirenz, taken on an empty stomach at bedtime", "Dolutegravir, taken with food in the morning", "Atazanavir, taken with an antacid at night", "Nevirapine, escalated over 14 days"], a:0, r:"Vivid dreams or neuropsychiatric symptoms: suspect Efavirenz (Sec. XXIII), which must be taken on an empty stomach, at bedtime (Sec. XXII)."},
  {q:"A patient started on nevirapine develops a severe rash and rising transaminases. What is the concern?", lvl:4, opts:["Hepatitis, occasionally fulminant, which is a nevirapine class effect", "Abacavir hypersensitivity reaction calling for urgent HLA-B*5701 testing", "A Mazzotti reaction to the regimen", "Immune reconstitution inflammatory syndrome"], a:0, r:"Key effects: hepatitis (occasionally fulminant), rash. Requires a 14-day dose escalation at initiation (Sec. XXII)."},
  {q:"A patient on ART develops peripheral neuropathy and pancreatitis. Which two drugs are suspect?", lvl:4, opts:["Didanosine and stavudine", "Zidovudine and lamivudine", "Efavirenz and nevirapine", "Atazanavir and darunavir"], a:0, r:"Peripheral neuropathy and pancreatitis: suspect Didanosine and Stavudine (Sec. XXIII, Table No. 11)."},
  {q:"A patient about to start abacavir has not been genotyped. What is the risk?", lvl:4, opts:["Fulminant hepatitis occurring within the first 14 days of starting therapy", "Severe, potentially fatal hypersensitivity if HLA-B*5701 positive", "Macrocytic anemia requiring transfusion", "Indirect hyperbilirubinemia with jaundice"], a:1, r:"**Mandatory testing to rule out the HLA-B*5701 allele prior to initiation to prevent severe, potentially fatal hypersensitivity reactions** (Sec. XXI)."},
  {q:"A patient on a protease inhibitor develops hyperlipidemia and fat redistribution. What is this?", lvl:4, opts:["An interaction with the NRTI backbone", "The protease inhibitor class effect of metabolic syndrome", "A sign of treatment failure with emerging viral drug resistance", "An effect specific to integrase inhibitors"], a:1, r:"Class effect: generally taken with food. Associated with metabolic syndrome (hyperlipidemia, fat redistribution) (Sec. XXII)."},
  {q:"A patient is to start an INSTI but takes a calcium-containing antacid. What is the instruction?", lvl:4, opts:["Stop the antacid permanently during therapy", "Take both together to improve absorption", "Separate the doses by 30 minutes only", "Separate the doses by 2 hours or more"], a:3, r:"Class rule: separate dosing from antacids or polyvalent cations by 2 hours or more (Sec. XXII)."},
  {q:"A 40-year-old asthmatic has influenza A at 36 hours. Which neuraminidase inhibitor is contraindicated, and why?", lvl:4, opts:["Oseltamivir, because it causes bronchospasm", "Zanamivir, because it can cause asthmatic exacerbation", "Baloxavir, because it is inhaled into the lungs", "Both are contraindicated in any asthmatic"], a:1, r:"**ZANAMIVIR. It can cause asthmatic exacerbation** (Sec. XXVII, Challenge 04)."},
  {q:"A patient wants to avoid the 5-day oseltamivir course. Which single-dose agent fits, and where does it act?", lvl:4, opts:["Zanamivir, inhibiting viral release", "Amantadine, blocking viral uncoating", "Remdesivir, terminating the RNA chain", "Baloxavir, inhibiting viral mRNA transcription"], a:3, r:"BALOXAVIR. Baloxavir inhibits viral mRNA transcription, while oseltamivir inhibits neuraminidase, preventing viral budding and release (Sec. XXVII, Challenge 05)."},
  {q:"A 68-year-old with obesity and diabetes has mild COVID-19 on day 2 and is not hospitalized. What is preferred, and in what window?", lvl:4, opts:["Remdesivir, strictly within 48 hours of onset", "Dexamethasone, started at the positive test", "Paxlovid, strictly within 5 days of symptom onset", "Molnupiravir, within 10 days of symptom onset"], a:2, r:"PAXLOVID (nirmatrelvir/ritonavir); this should be given STRICTLY within 5 days to prevent disease progression. The alternative is molnupiravir (Sec. XXVII, Challenge 06)."},
  {q:"If an IV agent were used instead for that outpatient, which is it and what is the window?", lvl:4, opts:["Tocilizumab, within 5 days of symptom onset", "Dexamethasone, within 48 hours of onset", "Baricitinib, within 72 hours of admission", "Remdesivir, within 7 days of symptom onset"], a:3, r:"If mild to moderate symptoms, REMDESIVIR, an IV antiviral agent, must be given within 7 days (Sec. XXVII, Challenge 06)."},
  {q:"A hospitalized COVID-19 patient's oxygen saturation falls below 94 percent. Which corticosteroid is now indicated?", lvl:4, opts:["Hydrocortisone", "Prednisone", "Dexamethasone", "Methylprednisolone"], a:2, r:"DEXAMETHASONE. Used in severe or critical conditions. It shifts to treating hyperinflammation to improve mortality (Sec. XXVII, Challenge 07)."},
  {q:"That patient is not yet ventilated. What is added alongside?", lvl:4, opts:["Paxlovid and molnupiravir together", "Sotrovimab and bebtelovimab together", "Remdesivir and tocilizumab, or baricitinib", "Nothing further until ventilation is needed"], a:2, r:"TIER 2 severe: remdesivir plus dexamethasone plus tocilizumab, or baricitinib if not on mechanical ventilation (Sec. XXVI)."},
  {q:"An infant born prematurely needs protection against RSV. What is given?", lvl:4, opts:["Palivizumab, licensed for prevention in high-risk infants", "Aerosolized ribavirin, for prevention in all infants", "Oseltamivir, started within 48 hours of exposure", "Imiquimod applied topically to the chest"], a:0, r:"Palivizumab: a humanized monoclonal antibody targeting the F surface protein of RSV. Licensed exclusively for the prevention of RSV in high-risk infants (Sec. XXVI)."},
  {q:"A patient has condylomata acuminata. Which two options does the trans give?", lvl:4, opts:["Topical docosanol, and oral valacyclovir", "Intralesional interferon alfa-2b or alfa-n3, and topical imiquimod", "Topical trifluridine ointment, and oral famciclovir three times daily", "Aerosolized ribavirin, and oral entecavir"], a:1, r:"Interferon: intralesional injection (alfa-2b or alfa-n3) is utilized for the treatment of condylomata acuminata, and imiquimod is effective in the topical treatment of external genital and perianal warts (Sec. XXVI)."},
  {q:"A transplant recipient needs CMV prophylaxis without risking marrow suppression. Which novel agent fits?", lvl:4, opts:["Valganciclovir 900 mg daily", "Ganciclovir 5 mg/kg daily", "Foscarnet 90 mg/kg daily", "Letermovir 480 mg once daily"], a:3, r:"Letermovir (PO/IV): CMV prophylaxis, `480 mg` once daily (Sec. XI), and it is **highly specific to CMV** with **no cross-resistance** (Sec. X)."}
  ]}
  ],
  match: [
  { key:"m1", label:"Anti-herpes agents", pairs:[
    ["Acyclovir","Guanosine analog activated by viral thymidine kinase"],
    ["Valacyclovir","L-valyl ester prodrug of acyclovir, 3 to 5 times better absorbed"],
    ["Famciclovir","Diacetyl ester prodrug of penciclovir"],
    ["Penciclovir","Guanosine analog with a long intracellular half-life"],
    ["Docosanol","Saturated 22-carbon alcohol that blocks fusion and entry"],
    ["Trifluridine","Fluorinated pyrimidine for keratoconjunctivitis"]
  ]},
  { key:"m2", label:"Anti-CMV agents", pairs:[
    ["Ganciclovir","Activated by the UL97 phosphotransferase"],
    ["Valganciclovir","Oral prodrug with about 60 percent bioavailability"],
    ["Foscarnet","Inorganic pyrophosphate needing no phosphorylation"],
    ["Cidofovir","Cytosine nucleotide analog given with probenecid"],
    ["Letermovir","Terminase complex inhibitor for prophylaxis"],
    ["Maribavir","UL97 kinase inhibitor for refractory CMV"]
  ]},
  { key:"m3", label:"Toxicity signatures", pairs:[
    ["Ganciclovir","Dose-limiting myelosuppression"],
    ["Foscarnet","Nephrotoxicity with calcium and phosphate shifts"],
    ["Cidofovir","Dose-dependent nephrotoxicity and Fanconi syndrome"],
    ["Acyclovir IV","Reversible crystalline nephropathy"],
    ["Ribavirin","Dose-dependent hemolytic anemia"],
    ["Interferon alfa","Flu-like syndrome and bone marrow suppression"]
  ]},
  { key:"m4", label:"Hepatitis agents", pairs:[
    ["Entecavir","Guanosine analog taken on an empty stomach"],
    ["Tenofovir","Keeps activity against lamivudine-resistant HBV"],
    ["Lamivudine","Cytosine analog with high resistance rates"],
    ["Adefovir dipivoxil","Adenine nucleotide analog with renal toxicity"],
    ["Telbivudine","Thymidine analog linked to myopathy"],
    ["Pegylated interferon alfa","Finite course aiming at a functional cure"]
  ]},
  { key:"m5", label:"HCV direct-acting antivirals", pairs:[
    ["Sofosbuvir","NS5B nucleotide polymerase inhibitor, the backbone"],
    ["Ledipasvir","NS5A inhibitor paired with sofosbuvir"],
    ["Velpatasvir","Pangenotypic NS5A inhibitor"],
    ["Simeprevir","NS3/4A protease inhibitor"],
    ["Dasabuvir","Non-nucleoside NS5B inhibitor"],
    ["Ribavirin","Guanosine analog added for difficult cases"]
  ]},
  { key:"m6", label:"Antiretroviral classes", pairs:[
    ["Zidovudine","NRTI causing macrocytic anemia"],
    ["Efavirenz","NNRTI causing vivid dreams"],
    ["Atazanavir","Protease inhibitor causing indirect hyperbilirubinemia"],
    ["Dolutegravir","Integrase strand transfer inhibitor in TLD"],
    ["Maraviroc","CCR5 antagonist needing a tropism assay"],
    ["Enfuvirtide","Fusion inhibitor given subcutaneously"]
  ]},
  { key:"m7", label:"Influenza and respiratory agents", pairs:[
    ["Oseltamivir","Oral neuraminidase inhibitor, 5-day course"],
    ["Zanamivir","Inhaled neuraminidase inhibitor, avoid in asthma"],
    ["Peramivir","Single intravenous dose neuraminidase inhibitor"],
    ["Baloxavir marboxil","Single oral dose, blocks mRNA transcription"],
    ["Amantadine","M2 ion channel blocker, now widely resistant"],
    ["Palivizumab","Monoclonal antibody against the RSV F protein"]
  ]},
  { key:"m8", label:"COVID-19 and suffix codes", pairs:[
    ["Nirmatrelvir with ritonavir","Oral agent given within 5 days of onset"],
    ["Remdesivir","Intravenous agent given within 7 days of onset"],
    ["Molnupiravir","Oral alternative when the preferred agent is unsuitable"],
    ["Dexamethasone","Corticosteroid once oxygen saturation falls below 94 percent"],
    ["Suffix -vir","Marks an antiviral drug"],
    ["Suffix -gravir","Marks an integrase strand transfer inhibitor"]
  ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m19", value:{title:"M19 Summary Tables", tables:[
 {title:"The five antiviral blocks", head:["Block","Target viruses","Representative agents"], rows:[
  ["Anti-herpes","HSV-1, HSV-2, VZV","Acyclovir, valacyclovir, famciclovir, penciclovir, docosanol, trifluridine"],
  ["Anti-CMV","Cytomegalovirus","Ganciclovir, valganciclovir, foscarnet, cidofovir, letermovir, maribavir"],
  ["Anti-hepatitis","HBV, HCV","Interferon alfa, entecavir, tenofovir, lamivudine, sofosbuvir, ledipasvir"],
  ["Antiretroviral","HIV-1, HIV-2","NRTIs, NNRTIs, protease inhibitors, INSTIs, entry inhibitors"],
  ["Anti-influenza","Influenza A and B","Oseltamivir, zanamivir, peramivir, baloxavir, amantadine, rimantadine"]
 ]},
 {title:"Anti-herpes activation steps", head:["Drug","First activating enzyme","Final active form"], rows:[
  ["Acyclovir","Virus-specified thymidine kinase","Acyclovir triphosphate"],
  ["Valacyclovir","Hepatic and intestinal first-pass hydrolysis to acyclovir","Acyclovir triphosphate"],
  ["Famciclovir","Deacetylation and oxidation to penciclovir","Penciclovir triphosphate"],
  ["Penciclovir","Virus-specified thymidine kinase","Penciclovir triphosphate"],
  ["Ganciclovir","UL97 phosphotransferase in CMV","Ganciclovir triphosphate"],
  ["Foscarnet","None required","Foscarnet itself"]
 ]},
 {title:"Anti-herpes pharmacokinetics", head:["Drug","Oral bioavailability","Dosing frequency"], rows:[
  ["Acyclovir","About 15 to 20 percent","Five times daily"],
  ["Valacyclovir","About 54 to 70 percent","Two to three times daily"],
  ["Famciclovir","About 70 percent","Two to three times daily"],
  ["Penciclovir","Negligible orally, used topically","Every two hours while awake"]
 ]},
 {title:"Anti-CMV toxicity matrix", head:["Drug","Main toxicity","Key precaution"], rows:[
  ["Ganciclovir","Myelosuppression","Monitor the complete blood count"],
  ["Valganciclovir","Myelosuppression","Take with food"],
  ["Foscarnet","Nephrotoxicity and electrolyte shifts","Hydrate and monitor calcium, phosphate, potassium, magnesium"],
  ["Cidofovir","Nephrotoxicity and Fanconi syndrome","Saline prehydration plus probenecid"],
  ["Letermovir","Generally well tolerated","Watch drug interactions"],
  ["Maribavir","Dysgeusia and nausea","Reserve for refractory disease"]
 ]},
 {title:"Hepatitis B nucleos(t)ide analogues", head:["Drug","Chemical class","Resistance note"], rows:[
  ["Entecavir","Guanosine analog","High barrier, but cross-resistance with lamivudine"],
  ["Tenofovir","Adenine nucleotide analog","High barrier, active against resistant strains"],
  ["Lamivudine","Cytosine analog","Low barrier with high resistance rates"],
  ["Adefovir dipivoxil","Adenine nucleotide analog","Moderate barrier, renal toxicity limits dose"],
  ["Telbivudine","Thymidine analog","Low barrier, myopathy reported"]
 ]},
 {title:"Hepatitis C direct-acting antiviral targets", head:["Suffix","Target","Example"], rows:[
  ["-buvir","NS5B polymerase","Sofosbuvir, dasabuvir"],
  ["-asvir","NS5A replication complex","Ledipasvir, velpatasvir, daclatasvir"],
  ["-previr","NS3/4A protease","Simeprevir, grazoprevir, glecaprevir"]
 ]},
 {title:"Antiretroviral suffix code", head:["Suffix","Class","Example"], rows:[
  ["-vir (general)","Antiviral drug","Any antiviral"],
  ["-navir","Protease inhibitor","Ritonavir, darunavir, atazanavir"],
  ["-gravir","Integrase strand transfer inhibitor","Dolutegravir, raltegravir, bictegravir"],
  ["-virine","Non-nucleoside reverse transcriptase inhibitor","Rilpivirine, etravirine"],
  ["-viroc","CCR5 antagonist","Maraviroc"]
 ]},
 {title:"NRTI adverse-effect lookup", head:["Drug","Signature effect","Action"], rows:[
  ["Zidovudine","Macrocytic anemia and neutropenia","Monitor the blood count"],
  ["Abacavir","Hypersensitivity reaction","Test for HLA-B*5701 before starting"],
  ["Didanosine","Pancreatitis and peripheral neuropathy","Avoid combining with stavudine"],
  ["Stavudine","Peripheral neuropathy and lipoatrophy","Largely superseded"],
  ["Tenofovir","Renal impairment and bone loss","Monitor renal function"],
  ["Lamivudine and emtricitabine","Generally well tolerated","Also active against HBV"]
 ]},
 {title:"Anchor-class adverse effects", head:["Class","Signature effect","Administration rule"], rows:[
  ["NNRTI (efavirenz)","Vivid dreams and dizziness","Empty stomach at bedtime"],
  ["NNRTI (nevirapine)","Hepatitis and rash","14-day dose escalation"],
  ["NNRTI (rilpivirine)","Needs acid for absorption","Take with a meal"],
  ["Protease inhibitors","Metabolic syndrome","Generally take with food"],
  ["Protease inhibitor (atazanavir)","Indirect hyperbilirubinemia","Avoid proton pump inhibitors"],
  ["INSTIs","Weight gain and insomnia","Separate from antacids by two hours or more"]
 ]},
 {title:"First-line HIV regimen", head:["Component","Role","Drug in TLD"], rows:[
  ["NRTI 1","Backbone","Tenofovir"],
  ["NRTI 2","Backbone","Lamivudine"],
  ["Anchor","Integrase inhibitor","Dolutegravir"]
 ]},
 {title:"Influenza agents compared", head:["Drug","Route","Course"], rows:[
  ["Oseltamivir","Oral","Twice daily for 5 days"],
  ["Zanamivir","Inhaled","Twice daily for 5 days"],
  ["Peramivir","Intravenous","Single dose"],
  ["Baloxavir marboxil","Oral","Single dose"],
  ["Amantadine","Oral","Influenza A only, resistance widespread"],
  ["Rimantadine","Oral","Influenza A only, fewer central effects"]
 ]},
 {title:"COVID-19 outpatient options", head:["Agent","Route","Treatment window"], rows:[
  ["Nirmatrelvir with ritonavir","Oral","Within 5 days of symptom onset"],
  ["Molnupiravir","Oral","Within 5 days of symptom onset"],
  ["Remdesivir","Intravenous","Within 7 days of symptom onset"]
 ]},
 {title:"COVID-19 inpatient tiers", head:["Tier","Severity","Therapy"], rows:[
  ["Tier 1","Moderate, no supplemental oxygen","Remdesivir"],
  ["Tier 2","Severe, oxygen saturation below 94 percent","Remdesivir plus dexamethasone plus tocilizumab or baricitinib"],
  ["Tier 3","Critical, mechanical ventilation","Dexamethasone plus immunomodulator, remdesivir of less benefit"]
 ]},
 {title:"Non-influenza respiratory and other antivirals", head:["Agent","Indication","Note"], rows:[
  ["Ribavirin aerosol","Severe RSV in infants","Teratogenic, limited benefit"],
  ["Palivizumab","RSV prevention in high-risk infants","Targets the F surface protein"],
  ["Interferon alfa-2b intralesional","Condylomata acuminata","Also alfa-n3"],
  ["Imiquimod","External genital and perianal warts","Topical immune response modifier"]
 ]},
 {title:"Key activation and resistance pairs", head:["Mechanism","Drug affected","Consequence of loss"], rows:[
  ["Viral thymidine kinase","Acyclovir, famciclovir, penciclovir","Thymidine-kinase-deficient HSV resists all three"],
  ["UL97 phosphotransferase","Ganciclovir, valganciclovir","UL97 mutation causes ganciclovir resistance"],
  ["No kinase needed","Foscarnet, cidofovir","Retain activity in kinase-deficient strains"]
 ]},
 {title:"Monitoring checklist by drug", head:["Drug","What to monitor","How often"], rows:[
  ["Ganciclovir","Complete blood count","At least twice weekly early on"],
  ["Foscarnet","Creatinine and electrolytes","Before each dose"],
  ["Cidofovir","Creatinine and urine protein","Before each infusion"],
  ["Ribavirin","Hemoglobin","Weeks 2 and 4, then monthly"],
  ["Tenofovir","Creatinine clearance and bone density","Baseline then periodically"],
  ["Nevirapine","Transaminases","During the 14-day escalation"]
 ]},
 {title:"Clinical pearls on anti-herpes therapy", head:["Pearl","Why it matters"], rows:[
  ["Start within 72 hours of a zoster rash","Antivirals shorten the course only early"],
  ["Acyclovir does not eradicate latent virus","Recurrences remain possible after therapy"],
  ["Valacyclovir simplifies dosing","Better adherence than five-times-daily acyclovir"],
  ["Hydrate before intravenous acyclovir","Prevents crystalline nephropathy"],
  ["Topical agents suit recurrent labial disease","Systemic therapy is reserved for severe or immunocompromised cases"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
