// PHARM20 Midterms M13 Antifungal Agents
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m13", short: "M13 · Antifungal Agents",
  meta: "Module 13 · Dr. Armin S. Masbang · August 20, 2026",
  look: "vivid",
  sections: [
  { id:"m13-s1", n:"I", title:"The Antifungal Classes and Where They Act", blocks:[
    {t:"note", label:"Source note", text:"Built from the notes of the discussion by Dr. Armin Masbang, with Katzung Basic and Clinical Pharmacology 14th edition as the book reference. Legend pills: brain for Must Know, notepad for Old Transes, book for Book, star for Highlighted. The trans labels one slide Figure No. 5 Lipid Amphotericin B Formulations although the image is the sites-of-action overview, and it uses the caption Figure No. 12 Griseofulvin Mechanism of Action twice, the second time over the nystatin pore diagram."},
    {t:"prose", text:"The module opens with a single map of the fungal cell, because every antifungal in it is defined by which structure it attacks. Three targets matter: the **fungal cell wall**, the **fungal cell membrane**, and the **intracellular machinery**."},
    {t:"figure", slot:"m13-f1", caption:"Figure No. 1 Sites of action of common antifungal drugs, the fungal cell drawn with the ergosterol-rich cell membrane and the cell wall, and arrows from glucan synthase inhibitors, imidazoles and triazoles, allylamines, polyenes, griseofulvin and flucytosine to the step each one blocks along the squalene to lanosterol to ergosterol pathway."},
    {t:"table", title:"The classes shown in the diagram {MK}", caption:"Every agent in this module belongs to one of these.", head:["Class","Agents"], rows:[
      ["**Polyenes**","**Amphotericin B**, and later **nystatin**"],
      ["**Echinocandins**","**Anidulafungin**, **caspofungin**, **micafungin**"],
      ["**Azoles**","The **imidazoles** and the **triazoles**"],
      ["**Allylamines and related**","**Terbinafine**, **naftifine**, **amorolfine**"],
      ["**Griseofulvin**","On its own, acting on microtubules"],
      ["**Flucytosine**","On its own, acting on nucleic acid synthesis"]
    ]},
    {t:"prose", text:"Compared with antibiotics, antifungals can rarely have resistance, though it can still happen. That is the opposite of the picture in the antibacterial modules, and it is why most of this lecture is about toxicity and pharmacokinetics rather than resistance mechanisms."},
    {t:"figure", slot:"m13-f8", caption:"Figure No. 8 Antifungal drug sites of action and mechanisms, the fungal cell in outline with three numbered layers: the fungal cell wall where echinocandins block glucan synthase, the fungal cell membrane where terbinafine inhibits squalene epoxidase and nystatin and the polyenes bind ergosterol to form pores, and the intracellular compartment where griseofulvin disrupts microtubules and binds keratin."}
  ]},
  { id:"m13-s2", n:"II", title:"Amphotericin B: Spectrum and Mechanism", blocks:[
    {t:"note", label:"Doc's exam advice", text:"If a board question gives a patient whose status is severe and life-threatening and you are thinking of a fungal infection, and you are down to testmanship, answer Amphotericin B."},
    {t:"key", label:"Primary role and indications {MK}", items:[
      "**Primary role**: the initial induction regimen to rapidly reduce fungal burden in life-threatening mycotic infections. It is later replaced by azoles for chronic therapy and relapse prevention.",
      "**Clinical indications**: **severe fungal pneumonia**, **severe cryptococcal meningitis**, **disseminated endemic mycoses**."
    ]},
    {t:"table", title:"Pathogen coverage: the broadest spectrum {MK}", caption:"Amphotericin B has the broadest spectrum of any antifungal.", head:["Group","Organisms"], rows:[
      ["**Yeasts**","**Candida albicans**, **Cryptococcus neoformans**"],
      ["**Endemic mycoses**","**Histoplasma capsulatum**, **Blastomyces dermatitidis**, **Coccidioides immitis**"],
      ["**Pathogenic molds**","**Aspergillus fumigatus**, the **agents of mucormycosis**"]
    ]},
    {t:"key", label:"Intrinsic resistance {MK}", items:[
      "Despite its broad spectrum, specific organisms exhibit intrinsic amphotericin B resistance.",
      "**Candida lusitaniae.**",
      "**Pseudallescheria boydii.**"
    ]},
    {t:"table", title:"Table No. 1 Pharmacokinetic profile overview of amphotericin B", caption:"Class, chemistry, solubility and preparation.", head:["Field","Detail"], rows:[
      ["**Class**","An **amphoteric polyene macrolide**"],
      ["**Chemical breakdown**","**Polyene** means it **contains many double bonds**. **Macrolide** means it contains a large lactone ring of 12 or more atoms"],
      ["**Solubility constraint**","**Nearly insoluble in water**"],
      ["**Clinical preparation**","Must be prepared as a colloidal suspension of amphotericin B and sodium desoxycholate for intravenous injection"]
    ]},
    {t:"key", label:"Mechanism of action {MK}", items:[
      "It binds to ergosterol and alters cell permeability via pore formation, which leads to rapid intracellular leakage of potassium and magnesium and to cell death.",
      "Resistance occurs if ergosterol binding is impaired, either by **decreasing the membrane concentration of ergosterol** or by modifying the sterol target molecule to reduce drug affinity."
    ]},
    {t:"figure", slot:"m13-f2", caption:"Figure No. 2 The pore formation model, amphotericin B molecules inserting into the ergosterol-containing lipid bilayer and opening a channel, with red arrows showing leakage of intracellular ions, specifically potassium and magnesium, and of macromolecules out through the pore."}
  ]},
  { id:"m13-s3", n:"III", title:"Amphotericin B: Pharmacokinetics, Routes and Toxicity", blocks:[
    {t:"key", label:"Absorption {MK}", items:[
      "It is **poorly absorbed from the gastrointestinal tract**.",
      "Oral amphotericin B is only effective against fungi in the gastrointestinal lumen, and cannot be used for treatment of systemic disease.",
      "In some cases intravesical amphotericin B can be used in treatment of severe fungal infection manifesting systemic disease {OT}.",
      "Intravenous amphotericin B is the route for systemic infections {OT}.",
      "Standard dose: `0.5 to 1 mg/kg` via slow intravenous infusion."
    ]},
    {t:"key", label:"Distribution and clearance {MK}", items:[
      "It is **widely distributed in most tissues**.",
      "Only `2 to 3%` of the blood level is reached in cerebrospinal fluid, occasionally necessitating intrathecal therapy for certain types of fungal meningitis {OT}.",
      "Hepatic impairment and renal impairment have little impact on drug concentrations, even though the **side effect is nephrotoxicity** {OT}.",
      "**No dose adjustment is required.** Unlike the cephalosporins, which are excreted renally, you do not reduce the amphotericin B dose in renal and hepatic impairment; instead you take prophylactics and premedications to prevent the reaction {OT}."
    ]},
    {t:"table", title:"Figure No. 3 Targeted administration routes {MK}", caption:"Overcoming poor CSF and tissue penetration through localized delivery.", head:["Route","Dose or method","Indication"], rows:[
      ["**Systemic therapy**","`0.5 to 1 mg/kg` by **slow intravenous infusion**","**Severe systemic fungal disease**"],
      ["**Intrathecal therapy**","Direct delivery into the cerebrospinal fluid","Fungal central nervous system infections that have not responded to other agents"],
      ["**Topical drops or direct subconjunctival injection**","Applied to the eye","**Mycotic corneal ulcers** and **keratitis**"],
      ["**Local injection directly into the joint**","**Via arthrocentesis**","**Fungal arthritis**"],
      ["**Bladder irrigation**","The drug is infused directly into the bladder and the bladder is then irrigated","**Candiduria**, in severe candiduria or a urinary tract infection caused by it"]
    ]},
    {t:"figure", slot:"m13-f3", caption:"Figure No. 3 Targeted administration routes, a body outline with five labelled delivery sites: systemic therapy by slow intravenous infusion, intrathecal therapy for central nervous system infection unresponsive to other agents, topical and subconjunctival delivery for mycotic corneal ulcers and keratitis, direct local injection for fungal arthritis, and bladder irrigation used specifically for candiduria."},
    {t:"key", label:"Infusion-related toxicity {MK}", items:[
      "**Incidence: nearly universal.**",
      "Presentation: **fever**, **chills**, muscle spasms, **vomiting**, **headache** and **hypotension**, with the deoxycholate formulation.",
      "It is not an allergic reaction; it is an effect of the infusion of amphotericin B.",
      "**Clinical management**: gauge severity with a `1 mg` test dose intravenously, then ameliorate by slowing the infusion rate or decreasing the daily dose.",
      "**Premedication options**: **antipyretics**, **antihistamines**, **meperidine** or **corticosteroids**. Meperidine is given if there are chills.",
      "**Skin tests are not reliable** for checking antibiotic allergy, because they test only some forms of reaction {OT}."
    ]},
    {t:"key", label:"Cumulative toxicity {MK}", items:[
      "Renal damage is the most significant toxic reaction.",
      "**Clinical presentation**: **renal tubular acidosis**, and severe potassium and magnesium wasting. Monitor potassium and magnesium levels and **monitor fluids and electrolytes**.",
      "It requires meticulous monitoring of renal function and electrolyte panels during the entire course of therapy."
    ]},
    {t:"table", title:"The two components of renal damage {MK}", caption:"One recovers and one does not.", head:["Component","Mechanism","Classification or consequence","Outcome"], rows:[
      ["**Reversible**","**Decreased renal perfusion**","Represents a form of **prerenal failure**","Reversible upon modification of therapy or active hydration"],
      ["**Irreversible**","**Direct renal tubular cellular injury**","Cellular dysfunction leading to severe potassium and magnesium wasting and renal tubular acidosis","**Irreversible structural damage**"]
    ]},
    {t:"key", label:"Lipid drug formulations {MK}", items:[
      "**The assumption**: packaging the drug in a lipid vesicle ensures it binds to mammalian membranes less readily.",
      "**The clinical result**: it permits the administration of highly effective fungicidal doses while significantly lowering cumulative nephrotoxicity, so this form of amphotericin B has lower side effects.",
      "It is the **preferred formulation to be given to patients**."
    ]},
    {t:"table", title:"Figure No. 4 The available lipid preparations {MK}", caption:"Brand name, abbreviation and the shape of the particle.", head:["Preparation","Abbreviation","Particle shape","Note"], rows:[
      ["**Ambisome**","**Liposomal amphotericin B**, or **L-AMB**","**Sphere**, a **unilaminar liposome**","The **recommended liposomal formulation** and the first agent of choice, especially for cryptococcal meningitis or any infection needing amphotericin B, because it is **highly effective with fewer side effects**. **Clinically significant and listed on the guidelines**"],
      ["**Amphotec**","**Amphotericin B colloidal dispersion**, or **ABCD**","**Disk**","Carrier lipid **cholesteryl sulfate**"],
      ["**Abelcet**","**Amphotericin B lipid complex**, or **ABLC**","**Ribbon**","Carrier lipids **DMPC and DMPG**"]
    ]},
    {t:"figure", slot:"m13-f4", caption:"Figure No. 4 The lipid formulation architecture matrix, three panels for Abelcet or ABLC with ribbon-like particles of 1.6 to 11 micrometres, Amphotec or ABCD with disk-like particles of 0.12 to 0.14 micrometres, and Ambisome or L-AMB with a unilamellar liposome of 0.08 micrometres, each with its structure icon, carrier lipids and particle size listed."},
    {t:"note", label:"Cryptococcal meningitis, from Batch 2028", text:"Not mentioned by Doc. Treatment runs in three stages. The induction phase is the first, where amphotericin B is given, followed by consolidation and then maintenance."},
    {t:"figure", slot:"m13-f5", caption:"Figure No. 5 as the trans labels it, which is in fact the sites of action of common antifungal drugs slide repeated, showing the polyenes binding ergosterol and forming channels, the glucan synthase inhibitors, the imidazoles and triazoles, the allylamines and the other agents against the ergosterol-rich fungal cell membrane."}
  ]},
  { id:"m13-s4", n:"IV", title:"Flucytosine", blocks:[
    {t:"prose", text:"**Flucytosine** is the **only antimetabolite in the antifungal set**. It is the agent given alongside amphotericin B in the induction phase of cryptococcal meningitis, not on its own."},
    {t:"table", title:"Table No. 2 Flucytosine overview {MK}", caption:"Mechanism, pharmacokinetics and adverse effects.", head:["Field","Detail"], rows:[
      ["**Mechanism of action**","It is taken up by fungal cells via the enzyme cytosine permease, then **converted to 5-fluorouracil**, written 5-FU, and then to **5-fluorodeoxyuridine monophosphate**, written FdUMP, and to **fluorouridine triphosphate**, written FUTP. **FdUMP inhibits DNA synthesis** and FUTP is incorporated into fungal RNA and disrupts protein synthesis"],
      ["**Absorption**","**More than `90%` is absorbed orally**"],
      ["**Distribution**","Well distributed into tissues and the cerebrospinal fluid, which is why it is a partner drug for meningitis"],
      ["**Excretion**","**Cleared by the kidneys**, so the dose must be adjusted in renal impairment"],
      ["**Adverse effect, bone marrow**","**Bone marrow toxicity**, with **anemia**, **leukopenia** and **thrombocytopenia**"],
      ["**Adverse effect, gut**","**Toxic enterocolitis**"]
    ]},
    {t:"note", label:"Why it is never given alone", text:"Resistance develops rapidly when flucytosine is used as monotherapy, which is why the cryptococcal meningitis regimen pairs it with amphotericin B."}
  ]},
  { id:"m13-s5", n:"V", title:"The Azoles: Chemistry, Mechanism and the Imidazoles", blocks:[
    {t:"table", title:"Table No. 3 Imidazoles versus triazoles {MK}", caption:"Count the nitrogens in the five-membered azole ring.", head:["Feature","Imidazoles","Triazoles"], rows:[
      ["**Nitrogen atoms in the ring**","**Two nitrogen atoms**","**Three nitrogen atoms**"],
      ["**Typical use**","**Mostly topical**","**Mostly systemic**"],
      ["**Examples**","**Ketoconazole**, **clotrimazole**, **miconazole**","**Itraconazole**, **fluconazole**, **voriconazole**, **posaconazole**, **isavuconazole**"],
      ["**Selectivity for fungal over human enzymes**","Less selective for fungal cytochrome P450 than the newer triazoles","**More selective**, so **fewer drug interactions and less toxicity**"]
    ]},
    {t:"key", label:"Mechanism of action of the azoles {MK}", items:[
      "They **reduce ergosterol synthesis** by **inhibiting fungal cytochrome P450 enzymes**.",
      "The specific target is **14-alpha-demethylase**, the enzyme that **converts lanosterol to ergosterol**.",
      "Blocking that step depletes ergosterol from the membrane and leaves toxic sterol intermediates behind, so the membrane cannot be built properly.",
      "**Specificity is the basis of toxicity.** Imidazoles such as ketoconazole have a greater propensity to inhibit human cytochrome P450 enzymes, which leads to significant drug interactions and toxicity."
    ]},
    {t:"figure", slot:"m13-f6", caption:"Figure No. 6 Azoles mechanism of action, the fungal cell map with the ergosterol synthesis arm highlighted in a red box: squalene to squalene epoxide to lanosterol, with the azoles blocking the conversion of lanosterol to ergosterol."},
    {t:"table", title:"Table No. 4 Imidazoles summary {MK}", caption:"The three imidazoles named in the lecture.", head:["Drug","Status and clinical use"], rows:[
      ["**Ketoconazole**","The first oral azole introduced into clinical use. It has been **relegated almost entirely to topical treatment** because of its poor selectivity for fungal cytochrome P450 over the human enzyme. Current uses: **seborrheic dermatitis as a shampoo or foam**, and **dermatophytosis treated with creams**"],
      ["**Clotrimazole**","**Topical**, used for **superficial candidal and dermatophyte infections**"],
      ["**Miconazole**","**Topical**, used for **superficial candidal and dermatophyte infections**"]
    ]},
    {t:"key", label:"Adverse effects shared by the azoles {MK}", items:[
      "**Drug interactions through cytochrome P450 inhibition**, the dominant class problem.",
      "**Hepatotoxicity**, requiring **liver enzyme monitoring on prolonged systemic therapy**.",
      "**Endocrine effects with ketoconazole**, because human steroid synthesis also runs through cytochrome P450 enzymes."
    ]}
  ]},
  { id:"m13-s6", n:"VI", title:"The Systemic Triazoles Side by Side", blocks:[
    {t:"table", title:"Table No. 5 Pharmacologic properties of the systemic azoles {MK}", caption:"Half-life, clearance route, available formulations and cerebrospinal fluid penetration.", head:["Drug","Half-life","Clearance","Formulations","CSF to serum ratio"], rows:[
      ["**Ketoconazole**","`7 to 10 hours`","**Hepatic**","**Oral**","`<0.1`"],
      ["**Itraconazole**","`24 to 42 hours`","**Hepatic**","**Oral** and **intravenous**","`<0.01`"],
      ["**Fluconazole**","`22 to 31 hours`","**Renal**","**Oral** and **intravenous**","`>0.7`"],
      ["**Voriconazole**","`6 hours`","**Hepatic**","**Oral** and **intravenous**","Therapeutic concentrations are reached in the central nervous system"],
      ["**Posaconazole**","`25 hours`","**Hepatic**","**Oral**","**Low**"]
    ]},
    {t:"prose", text:"Read that table down the clearance column first. **Fluconazole is the only one cleared renally**, and it is also the only one with a cerebrospinal fluid to serum ratio above `0.7`. Those two facts together explain its whole clinical niche."},
    {t:"table", title:"Fungal coverage matrix, pathogens against triazoles {MK}", caption:"Figure No. 7, where gold star means drug of choice, check means covered and red X means resistant.", head:["Pathogen","Itraconazole","Fluconazole","Voriconazole","Posaconazole","Isavuconazole"], rows:[
      ["**Candida in general**","**Covered**","**Covered**","**Covered**","**Covered**","**Covered**"],
      ["**Candida krusei**","**Covered**","**Resistant**","**Covered**","**Covered**","**Covered**"],
      ["**Cryptococcus**","**Covered**","**Drug of choice**","**Covered**","**Covered**","**Covered**"],
      ["**Dimorphic fungi**","**Drug of choice**","Not marked","**Covered**","Not marked","Not marked"],
      ["**Aspergillus**","**Covered**","Not marked","**Drug of choice**","**Covered**","**Covered**"],
      ["**Mucor**","Not marked","Not marked","Not marked","**Covered**","**Covered**"]
    ]},
    {t:"figure", slot:"m13-f7", caption:"Figure No. 7 Fungal coverage matrix of pathogens against the triazoles, a grid with Candida in general, Candida krusei, Cryptococcus, dimorphic fungi, Aspergillus and Mucor down the side and itraconazole, fluconazole, voriconazole, posaconazole and isavuconazole across the top, marked with gold stars for drug of choice, teal checks for covered and a red X for resistant."}
  ]},
  { id:"m13-s7", n:"VII", title:"Itraconazole, Fluconazole and Voriconazole in Detail", blocks:[
    {t:"key", label:"Itraconazole, the dimorphic specialist {MK}", items:[
      "**Spectrum**: the drug of choice for the dimorphic fungi, meaning **Histoplasma**, **Blastomyces** and **Sporothrix**.",
      "Absorption requires food and an acidic gastric environment, so it **relies heavily on precise gastric absorption conditions**.",
      "Absorption is decreased by drugs that raise gastric pH, such as **antacids**, **H2 blockers** and **proton pump inhibitors**.",
      "Bioavailability is cut by the rifamycins, namely **rifampin**, **rifabutin** and **rifapentine**, which **induce its metabolism**.",
      "It does not enter the cerebrospinal fluid, so it is **not used for fungal meningitis**."
    ]},
    {t:"key", label:"Fluconazole, the brain penetrator {MK}", items:[
      "**High water solubility** and **excellent cerebrospinal fluid penetration**.",
      "**Renal elimination**, which is why the dose is adjusted in renal impairment.",
      "It is the azole of choice for cryptococcal meningitis, used in the **consolidation and maintenance phases** after amphotericin B induction.",
      "**Widest therapeutic index of the azoles**, which **permits more aggressive dosing**.",
      "**Resistance** is seen in **Candida glabrata**, **Candida krusei** and **Candida auris**.",
      "**Also used for mucocutaneous candidiasis** and for **prophylaxis in the immunocompromised**."
    ]},
    {t:"key", label:"Voriconazole, the Aspergillus gold standard {MK}", items:[
      "It is the **treatment of choice for invasive aspergillosis**.",
      "**More than `90%` oral bioavailability**.",
      "It is a **major cytochrome P450 3A4 inhibitor**, so mandatory dose reductions are required for concurrent drugs metabolized by that enzyme, specifically **cyclosporine**, **tacrolimus** and the **statins**.",
      "Therapeutic drug monitoring should be considered for voriconazole, much as for vancomycin. It is **not highly toxic**, but it **interacts with certain medications**, which **may warrant monitoring**. Voriconazole therapeutic drug monitoring is not currently available in the Philippines and is for now practiced only in the United States."
    ]}
  ]},
  { id:"m13-s8", n:"VIII", title:"Posaconazole and Isavuconazole", blocks:[
    {t:"key", label:"Posaconazole, the broadest-spectrum azole {MK}", items:[
      "It **covers most species of Candida and Aspergillus**.",
      "Key indication: it is the only azole with significant activity against the agents of mucormycosis.",
      "**Salvage therapy in invasive aspergillosis.**",
      "Prophylaxis of fungal infections during chemotherapy for leukemia, and in allogeneic bone marrow transplant patients with graft-versus-host disease.",
      "Absorption is dramatically improved by high-fat meals, a property unique to it among the triazoles."
    ]},
    {t:"key", label:"Isavuconazole, the newest triazole {MK}", items:[
      "Isavuconazonium sulfate is a prodrug of the newest triazole, meaning it is given in an inactive form and converted in the body.",
      "It is available as highly bioavailable oral capsules and as an intravenous formulation.",
      "**Food does not significantly impact oral absorption.**",
      "Measurement of isavuconazole levels has not been demonstrated to be of benefit.",
      "Coadministration with strong cytochrome P450 3A4 inhibitors such as ritonavir, or with inducers such as rifampin, is not recommended.",
      "**Indications: invasive aspergillosis and mucormycosis.**"
    ]},
    {t:"table", title:"Doc's three superlatives {MK}", caption:"Three single-best-answer facts, flagged with a star in the trans.", head:["Superlative","Answer"], rows:[
      ["**Broadest spectrum in totality**","**Amphotericin B**"],
      ["**Broadest spectrum among the azoles**","**Posaconazole**"],
      ["**Widest therapeutic index**","**Fluconazole**"]
    ]}
  ]},
  { id:"m13-s8b", n:"VIIIb", title:"Additional Detail on Flucytosine and the Azoles", blocks:[
    {t:"prose", text:"These points come from the trans's own margin notes and from the Batch 2028 additions it carries, which fill in gaps the main outline leaves open."},
    {t:"key", label:"Flucytosine, the fuller picture {OT}", items:[
      "It is a water-soluble pyrimidine analog related to the chemotherapeutic agent 5-fluorouracil, written 5-FU, which is why its toxicity profile looks like that of a cytotoxic drug.",
      "Its spectrum of action is much narrower than that of amphotericin B. Put side by side: **amphotericin B is the broadest** and **flucytosine is very narrow**.",
      "FdUMP and FUTP together inhibit DNA and RNA synthesis.",
      "Resistance to this drug is thought to be mediated through altered metabolism of flucytosine.",
      "Serum concentrations peak `1 to 2 hours` after an oral dose.",
      "It is poorly protein-bound and penetrates well into all body fluid compartments, including the cerebrospinal fluid.",
      "It is eliminated by glomerular filtration and is removed by hemodialysis.",
      "Its adverse effects result from metabolism, possibly by intestinal flora, to the toxic antineoplastic compound fluorouracil.",
      "Flucytosine is not used as a single agent, because of its demonstrated synergy with other agents and to avoid the development of secondary resistance."
    ]},
    {t:"key", label:"The imidazoles in clinical use {OT}", items:[
      "They are **relatively nontoxic when applied topically**, characterized by minor gastrointestinal upset if given systemically.",
      "Ketoconazole is distinguished from the triazoles by its greater propensity to inhibit mammalian cytochrome P450 enzymes, and it is less selective for fungal P450 than are the newer azoles.",
      "**Topical ketoconazole covers dermatophytes and Candida species**, available as a cream for topical treatment of dermatophytosis and candidiasis and as a shampoo or foam for seborrheic dermatitis.",
      "Clotrimazole and miconazole cover Candida species, applied **topically as a cream or lotion** and as a vaginal cream or suppositories for vulvovaginal candidiasis.",
      "They can also be applied to areas with cutaneous candidiasis, such as under the breast and under the armpits. These areas may present with satellite lesions, which are suggestive of cutaneous candidiasis."
    ]},
    {t:"key", label:"Azole adverse reactions and renal adjustment {OT}", items:[
      "**Azoles are safer** than amphotericin B and are **relatively nontoxic**.",
      "The most common adverse reaction is relatively minor gastrointestinal upset.",
      "**Most of them have an oral form**, and clearance is hepatic except for fluconazole, which is renal.",
      "We need a renal adjustment if there is acute kidney injury or renal failure, for fluconazole.",
      "Fluconazole has the least effect of all the azoles on hepatic microsomal enzymes."
    ]},
    {t:"key", label:"Fluconazole's clinical coverage, spelled out {OT}", items:[
      "It is the azole of choice for treatment and secondary prophylaxis of cryptococcal meningitis. The reason there is secondary prophylaxis in cryptococcal meningitis is that **relapse is otherwise expected once induction ends**.",
      "Primary uses: candidemia in intensive care unit patients with normal white blood cell counts, **mucocutaneous candidiasis**, and **Coccidioides immitis, specifically for meningitis**.",
      "Cryptococcal meningitis in three phases: induction with amphotericin B plus flucytosine, then consolidation and maintenance with fluconazole."
    ]},
    {t:"key", label:"Itraconazole, voriconazole and posaconazole, the remaining detail {OT}", items:[
      "Absorption of itraconazole is increased by food and low gastric pH, and **effectiveness is limited by reduced bioavailability**.",
      "It utilizes cyclodextran as a carrier molecule to enhance solubility and bioavailability.",
      "**Activity against the dimorphic fungi is extensive**, covering **Histoplasma and Blastomyces**.",
      "Voriconazole has broad activity: excellent against Candida species, crucially covering fluconazole-resistant Candida krusei, and against the dimorphic fungi.",
      "Voriconazole is the standard treatment for invasive aspergillosis, chosen **when dealing with invasive or life-threatening disease**.",
      "Posaconazole is available as a liquid oral formulation, and **eating fatty food can actually improve absorption**.",
      "Post-kidney transplant patients are commonly maintained on immunosuppressants such as tacrolimus or cyclosporine, so we need to decrease the dose of these immunosuppressants and monitor them when a cytochrome P450 inhibiting azole is added."
    ]},
    {t:"table", title:"Summary of the azoles {MK}", caption:"The trans's own three-line summary, marked with a star.", head:["Statement","What it means"], rows:[
      ["**Imidazoles are relegated to topical use**","Ketoconazole, clotrimazole and miconazole are non-systemic due to severe mammalian P450 toxicity"],
      ["Fluconazole dominates the central nervous system and the kidneys","It is the **only heavily renally cleared azole** and possesses the widest therapeutic index with excellent cerebrospinal fluid penetration"],
      ["**Itraconazole demands an acidic, fed gut**","It is the **drug of choice for dimorphic fungi** but relies heavily on precise gastric absorption conditions"],
      ["**Voriconazole is the Aspergillus gold standard**","**Excellent coverage**, but it requires mandatory dose reductions for concurrent CYP3A4 metabolized drugs such as cyclosporine and the statins"],
      ["**Posaconazole and isavuconazole cover mucormycosis**","They **offer the broadest spectrum coverage**. Posaconazole absorption uniquely requires high-fat meals, while isavuconazole, a prodrug, does not"]
    ]},
    {t:"note", label:"Source note", text:"The flucytosine detail above is flagged in the trans as not mentioned by Doc and taken from Batch 2028. Itraconazole's carrier is spelled cyclodextran in the trans; the usual spelling is cyclodextrin."}
  ]},
  { id:"m13-s9", n:"IX", title:"Echinocandins", blocks:[
    {t:"key", label:"The three agents {MK}", items:[
      "**Anidulafungin.**",
      "**Caspofungin.**",
      "**Micafungin.**",
      "Their **generic names always end in -fungin**, which is the quickest way to spot the class."
    ]},
    {t:"key", label:"Mechanism of action {MK}", items:[
      "They act at the level of the fungal cell wall by inhibiting the synthesis of beta one-three glucan, written beta(1-3)-glucan.",
      "Beta one-three glucan is a structural polysaccharide unique to the fungal cell wall, which is why the class is so well tolerated in humans: there is **no mammalian equivalent of the target**."
    ]},
    {t:"figure", slot:"m13-f9", caption:"Figure No. 9 Echinocandins mechanism of action, the fungal cell map with the beta-glucan synthase enzyme in the cell wall boxed in red and the echinocandins arrow pointing to it, while flucytosine, terbinafine and the azoles act on their own targets elsewhere."},
    {t:"key", label:"Pharmacokinetics {MK}", items:[
      "They are **water soluble**.",
      "Their highly protein-bound metabolites are excreted by the kidneys and the gastrointestinal tract."
    ]},
    {t:"table", title:"Table No. 6 Echinocandins, coverage and clinical indication {MK}", caption:"In practice the three are given interchangeably; the dosing differs for each drug but the clinical indication is more likely the same.", head:["Antibiotic","Fungal coverage","Clinical indication"], rows:[
      ["**Caspofungin**","**Active against Candida and Aspergillus**. Not active against Cryptococcus neoformans or the agents of zygomycosis and mucormycosis","**Disseminated and mucocutaneous candidal infections**. **Empiric antifungal therapy during febrile neutropenia**. Caveat: invasive aspergillosis only as salvage therapy in patients who have failed to respond to amphotericin B"],
      ["**Micafungin**","**Active against Candida and Aspergillus**, not against Cryptococcus neoformans or the agents of zygomycosis and mucormycosis","**Mucocutaneous candidiasis and candidemia**. Prophylaxis of candidal infections in bone marrow transplant patients"],
      ["**Anidulafungin**","**Active against Candida and Aspergillus**, not against Cryptococcus neoformans or the agents of zygomycosis and mucormycosis","**Esophageal candidiasis** and **invasive candidiasis including candidemia**"]
    ]},
    {t:"note", label:"Candidemia treatment rule {MK}", text:"Therapy must be given for at least 14 days after the last positive blood culture."},
    {t:"key", label:"Adverse reactions {MK}", items:[
      "**Echinocandin agents are extremely well tolerated** as a class.",
      "**Caspofungin, when co-administered with cyclosporine**, causes **elevated liver enzymes**.",
      "**Micafungin alters drug metabolism**, which increases levels of nifedipine, cyclosporine and sirolimus.",
      "Anidulafungin triggers histamine release during intravenous infusion, so it is an **infusion-related effect of the intravenous route**."
    ]}
  ]},
  { id:"m13-s10", n:"X", title:"Terbinafine", blocks:[
    {t:"key", label:"Mechanism of action {MK}", items:[
      "It **inhibits the fungal enzyme squalene epoxidase**, the enzyme that converts squalene to squalene epoxide on the way to lanosterol and then ergosterol.",
      "Blocking it leads to accumulation of the sterol squalene, which is **toxic to the organism**.",
      "So terbinafine kills in **two ways at once**: it **starves the membrane of ergosterol** and it poisons the cell with accumulated squalene."
    ]},
    {t:"figure", slot:"m13-f10", caption:"Figure No. 10 Terbinafine mechanism of action, the fungal cell map with the squalene to squalene epoxide step boxed in red and terbinafine named as the inhibitor of that conversion."},
    {t:"figure", slot:"m13-f11", caption:"Figure No. 11 Terbinafine mechanism of action drawn as a single vertical pathway: squalene, then squalene epoxidase crossed out in red by terbinafine with the note accumulation of toxic sterol squalene lethal to the organism, then lanosterol and then ergosterol."},
    {t:"key", label:"Clinical indication {MK}", items:[
      "**Primary indication: onychomycosis**, meaning **nail infections**.",
      "One tablet given daily for `12 weeks` achieves a cure rate of up to `90%`.",
      "It is **more effective than griseofulvin or itraconazole** for this indication.",
      "It belongs to the **allylamines**, alongside **naftifine** and **amorolfine**."
    ]}
  ]},
  { id:"m13-s11", n:"XI", title:"Griseofulvin", blocks:[
    {t:"key", label:"Mechanism of action {MK}", items:[
      "It **binds to keratin in newly forming skin**.",
      "The binding **involves the microtubules**, which it **disrupts**.",
      "It protects skin from new infection by preventing infection of these new skin structures, so it is protective of new tissue rather than directly curative of the old.",
      "It must be administered for `2 to 6 weeks`, to allow complete replacement of infected keratin by new, resistant structures."
    ]},
    {t:"figure", slot:"m13-f12", caption:"Figure No. 12 Griseofulvin mechanism of action, the fungal cell map with the microtubule system boxed in red and griseofulvin named as the agent that disrupts it."},
    {t:"figure", slot:"m13-f13", caption:"Figure No. 13 Griseofulvin mechanism of action drawn as a skin cross-section with the stratum corneum, epidermis, dermis and hypodermis labelled and a large upward arrow marked 2 to 6 weeks for complete replacement of infected keratin."},
    {t:"prose", text:"The `2 to 6 week` figure is not a pharmacokinetic half-life. It is the time the skin itself takes to turn over, and griseofulvin simply has to be present while that happens."}
  ]},
  { id:"m13-s12", n:"XII", title:"Nystatin", blocks:[
    {t:"key", label:"Mechanism of action {MK}", items:[
      "It is a **polyene macrolide much like amphotericin B**.",
      "It binds to ergosterol and forms pores in the fungal membrane, the **identical mechanism**.",
      "Limitation: it is too toxic for parenteral administration and is **strictly limited to topical use**."
    ]},
    {t:"figure", slot:"m13-f12b", caption:"Figure No. 12 as the trans labels it a second time, actually the nystatin and amphotericin B pore diagram: the two drugs inserting beside ergosterol in the lipid bilayer and opening a channel through which ions and essential components leak out."},
    {t:"key", label:"Clinical indication {MK}", items:[
      "**Active against most Candida species.**",
      "**Oropharyngeal thrush**, treated with **oral swishes**.",
      "**Vaginal candidiasis**, treated with **suppositories**.",
      "**Intertriginous candidal infections**, treated with **creams and powders**.",
      "Other topical antifungals may also be given, such as clotrimazole and miconazole."
    ]}
  ]},
  { id:"m13-s13", n:"XIII", title:"Summary of Echinocandins, Terbinafine, Griseofulvin and Nystatin", blocks:[
    {t:"table", title:"Table No. 7 Summary {MK}", caption:"Target, key indication and the one trait that defines each class clinically.", head:["Drug class","Cellular target","Key clinical indication","Defining clinical trait"], rows:[
      ["**Echinocandins**","**Beta one-three glucan in the cell wall**","**Invasive and systemic Candida and Aspergillus**","**Well tolerated**, with the **`14 day` post-blood-culture rule**"],
      ["**Terbinafine**","**Squalene epoxidase in the membrane**","**Onychomycosis**","A `12 week` course yields a `90%` cure rate"],
      ["**Griseofulvin**","**Microtubules and keratin**","**Skin and hair infections**","A `2 to 6 week` delay for tissue turnover"],
      ["**Nystatin**","**Ergosterol, forming membrane pores**","**Superficial candida**, meaning **thrush and vaginal candidiasis**","**Systemically toxic**, so **strictly topical**"]
    ]}
  ]},
  { id:"m13-s14", n:"XIV", title:"Case Study from Batch 2028", blocks:[
    {t:"case", label:"Case", prompt:"A 41-year-old Hispanic man from Phoenix, Arizona presents with 3 weeks of progressively worsening headache, fever and intermittent blurred vision. He reports recently working on a construction project involving excavation in the desert outside Tucson about 2 months ago. On examination his temperature is 38.4 degrees Celsius, which is 101.1 degrees Fahrenheit. Neurologic examination shows neck stiffness and a left abducens nerve palsy. No focal motor deficits are noted. Brain magnetic resonance imaging is unremarkable. Lumbar puncture reveals a white blood cell count of 290 cells per microlitre with a differential of 18 percent eosinophils, protein of 82 mg per dL and glucose of 24 mg per dL. Additional studies show a negative human immunodeficiency virus test, a negative cerebrospinal fluid cryptococcal antigen, a negative cerebrospinal fluid Gram stain and a negative tuberculin skin test. The patient is initially treated empirically for bacterial meningitis with vancomycin and ceftriaxone, but his symptoms do not improve after 72 hours of therapy. After several days the microbiology laboratory reports growth of a white filamentous mold from the cerebrospinal fluid culture. Which of the following is the most appropriate treatment at this time?", answer:"The diagnosis is **coccidioidal meningitis**, caused by **Coccidioides immitis**, which is endemic in the area where the patient lives, Phoenix, Arizona. **If severe, give amphotericin B.** If mild to moderate, give fluconazole."},
    {t:"key", label:"Working through the empiric therapy {MK}", items:[
      "**The infection in this case is meningitis.**",
      "Vancomycin and ceftriaxone were chosen because both have cerebrospinal fluid penetration.",
      "Ceftriaxone for cerebrospinal fluid penetration is given intravenously every 12 hours.",
      "The other third-generation cephalosporin option for meningitis is cefotaxime.",
      "Vancomycin toxicity: it is nephrotoxic and causes red man syndrome.",
      "Vancomycin target levels for severe infections such as meningitis are `15 to 20` micrograms per mL."
    ]},
    {t:"key", label:"Why amphotericin B, and what it costs {MK}", items:[
      "Adverse effects of amphotericin B here: infusion toxicity with fever and chills, **hypomagnesemia**, **hypokalemia** and **renal toxicity**.",
      "Slow the infusion and lower the dose to ameliorate the infusion-related toxicity."
    ]},
    {t:"prose", text:"Three clues point away from a bacterial cause before the culture returns. The **eosinophils in the cerebrospinal fluid** are the strongest: **eosinophilic meningitis** points to **fungal or parasitic causes**, not bacteria. The failure to improve after 72 hours of appropriate antibacterial therapy is the second. The exposure history of desert excavation in an endemic area is the third, because Coccidioides spores are inhaled from disturbed desert soil."}
  ]},
  { id:"m13-s15", n:"XV", title:"Post-Lecture Questions", blocks:[
    {t:"case", label:"Question 1", prompt:"I have the broadest spectrum of action, but I am notorious for causing chills, fever and severe renal damage. To make me safer, I often wear lipid disguises. Who am I?", answer:"**Amphotericin B.**"},
    {t:"key", label:"Follow-up questions for number 1 {MK}", items:[
      "What shall we do to prevent chills and fever? **Give antipyretics and meperidine for chills.**",
      "**Will I give a test dose?** Yes, a test dose of `1 mg` intravenously to gauge the severity of the reaction.",
      "What are the examples of severe renal damage adverse effects of amphotericin B? Decreased renal output, hypokalemia, and severe potassium and magnesium wasting."
    ]},
    {t:"figure", slot:"m13-q1", caption:"Amphotericin B, the polyene: the pore-forming mechanism with potassium and magnesium leaking out, a panel of adverse reactions covering infusion-related universal fever, chills, hypotension mitigated by slow infusion and premedication, and cumulative toxicity of renal tubular acidosis with severe potassium and magnesium wasting, and the clinical workaround of lipid packaging as L-AMB sphere, ABCD disk and ABLC ribbon."},
    {t:"case", label:"Question 2", prompt:"I was the very first oral azole introduced to the clinic. However, I got functionally cancelled for systemic use in the USA because I could not stop interfering with mammalian liver enzymes. Who am I?", answer:"**Ketoconazole.**"},
    {t:"key", label:"Follow-up question for number 2 {MK}", items:[
      "What are the current clinical uses of ketoconazole? Seborrheic dermatitis as a shampoo, or used topically as creams for the treatment of dermatophytosis."
    ]},
    {t:"figure", slot:"m13-q2", caption:"Ketoconazole, an imidazole: azole antifungals inhibit fungal cytochrome P450 and so reduce ergosterol synthesis, with a friendly fire panel noting that imidazoles are less selective for fungal P450 than the newer triazoles and so have a higher propensity to inhibit human CYP450, and a current status panel showing it relegated almost entirely to topical treatment of seborrheic dermatitis and dermatophytosis."},
    {t:"case", label:"Question 3", prompt:"Match the triazole to its unique clinical superpower: the brain penetrator for Cryptococcus, the Aspergillus killer, the fat-lover for mucormycosis, and the prodrug with no food impact.", answer:"**Fluconazole** is the brain penetrator for Cryptococcus. **Voriconazole** is the Aspergillus killer. **Posaconazole** is the fat-lover for mucormycosis. **Isavuconazole** is the prodrug with no food impact."},
    {t:"figure", slot:"m13-q3", caption:"Four numbered folder cards reading the brain penetrator for Cryptococcus, the Aspergillus killer, the fat-lover for mucormycosis, and the prodrug with no food impact."},
    {t:"figure", slot:"m13-q4", caption:"The triazole master matrix: fluconazole the brain penetrator with high water solubility, excellent cerebrospinal fluid penetration, renal elimination and the note that Candida glabrata, krusei and auris are resistant; voriconazole the Aspergillus killer with over 90 percent oral bioavailability and major CYP3A4 inhibition requiring reduced cyclosporine and statins; posaconazole the fat-lover with broadest spectrum and key activity against mucormycosis, absorption improved with high-fat meals; and isavuconazole the prodrug, food independent, with no need to measure serum levels, used for aspergillosis and mucormycosis."},
    {t:"case", label:"Question 4", prompt:"While other drugs obsess over the cell membrane, our class targets the structural integrity of the cell wall. We are extremely well tolerated and our generic names always end in -fungin. What are we?", answer:"**Echinocandins**, namely **anidulafungin**, **caspofungin** and **micafungin**."},
    {t:"figure", slot:"m13-q5", caption:"The echinocandins: the fungal cell wall drawn with mannoproteins, beta one-three and beta one-six glucans, chitin and the cell membrane, with a red X over beta one-three glucan synthase, beside clinical quirks that caspofungin is used as Aspergillus salvage therapy and raises liver enzymes with cyclosporine, micafungin increases nifedipine and cyclosporine levels, and anidulafungin carries a histamine release risk during intravenous infusion."},
    {t:"case", label:"Question 5", prompt:"We battle nasty nail and skin infections from the inside out. One of us wins by accumulating the toxic sterol squalene over 12 weeks, while the other binds to keratin and patiently waits for the skin to shed. Who are we?", answer:"**Terbinafine** and **griseofulvin**, respectively."},
    {t:"figure", slot:"m13-q6", caption:"Terbinafine versus griseofulvin: terbinafine the squalene toxin, an allylamine that inhibits squalene epoxidase to accumulate toxic squalene inside the fungal cell and achieves a 90 percent cure rate for onychomycosis in 12 weeks, against griseofulvin the keratin shield, a systemic antifungal that binds directly to keratin in newly forming skin and needs 2 to 6 weeks for infected skin structures to shed and be replaced."},
    {t:"case", label:"Question 6", prompt:"I belong to the exact same polyene family as amphotericin B, but I am far too toxic to ever be given through an IV. You will only find me in swishes, creams and powders for Candida. Who am I?", answer:"**Nystatin.**"},
    {t:"figure", slot:"m13-q7", caption:"Nystatin: a polyene macrolide with a mechanism identical to amphotericin B through pore formation, strictly restricted to topical use because of severe systemic toxicity, with three icons for oropharyngeal thrush given as oral swishes, vaginal candidiasis given as suppositories, and intertriginous candidal infections treated with creams and powders."},
    {t:"case", label:"Question 7", prompt:"Final boss challenge, the master map: can you map every single antifungal drug class we have covered to its exact biological target site on the fungal cell?", answer:"The trans leaves this answer blank, with the note that it will be replaced once the slide decks are given. From the module's own content the map is: echinocandins to beta one-three glucan synthase in the cell wall; polyenes, meaning amphotericin B and nystatin, to ergosterol in the cell membrane where they form pores; azoles, both imidazoles and triazoles, to fungal cytochrome P450 14-alpha-demethylase, inhibiting ergosterol synthesis; **allylamines, meaning terbinafine, to squalene epoxidase**; and griseofulvin to microtubules and newly formed keratin, with flucytosine to DNA and RNA synthesis."},
    {t:"figure", slot:"m13-q8", caption:"Final boss challenge, the master map: can you map every single antifungal drug class we have covered to its exact biological target site on the fungal cell?"},
    {t:"figure", slot:"m13-q9", caption:"The ultimate fungal target map: echinocandins targeting the cell wall through beta-glucan synthase, polyenes meaning amphotericin B and nystatin targeting the cell membrane and forming pores via ergosterol binding, azoles meaning imidazoles and triazoles inhibiting fungal cytochrome P450, griseofulvin and flucytosine targeting microtubules and DNA and RNA synthesis, and allylamines meaning terbinafine targeting ergosterol synthesis by inhibiting squalene epoxidase."},
    {t:"note", label:"Source note", text:"The trans prints question 7 with its answer area left blank and the line that it will be replaced once the slide decks are given. The answer above is worked out from the module's own content, not copied from the trans. The reference list reads: notes from the discussion by Dr. Armin Masbang, and Katzung, B. G. (2017), Basic and Clinical Pharmacology 14th edition, McGraw Hill Professional."}
  ]}
  ],
  summary: [
    "Antifungals are defined by which fungal structure they attack: the cell wall, the cell membrane, or the intracellular machinery.",
    "Compared with antibacterials, antifungal resistance is rare, though it can still happen.",
    "Amphotericin B is an amphoteric polyene macrolide, nearly insoluble in water, prepared as a colloidal suspension with sodium desoxycholate for intravenous use.",
    "Polyene means many double bonds. Macrolide means a large lactone ring of 12 or more atoms.",
    "Amphotericin B binds ergosterol and forms pores, so potassium and magnesium leak out of the fungal cell.",
    "Resistance to amphotericin B comes from less membrane ergosterol or a modified sterol target with lower drug affinity.",
    "Candida lusitaniae and Pseudallescheria boydii are intrinsically resistant to amphotericin B despite its broad spectrum.",
    "Amphotericin B is the induction agent that rapidly reduces fungal burden, then azoles take over for chronic therapy and relapse prevention.",
    "Oral amphotericin B only treats fungi in the gastrointestinal lumen, never systemic disease.",
    "The standard amphotericin B dose is 0.5 to 1 mg per kg by slow intravenous infusion.",
    "Only 2 to 3 percent of the blood level of amphotericin B reaches the cerebrospinal fluid, so intrathecal therapy is sometimes needed.",
    "No dose adjustment of amphotericin B is required in renal or hepatic impairment, even though its main toxicity is renal.",
    "Bladder irrigation with amphotericin B is used specifically for candiduria.",
    "Infusion-related toxicity of amphotericin B is nearly universal: fever, chills, muscle spasms, vomiting, headache and hypotension.",
    "The infusion reaction to amphotericin B is not allergic, it is an effect of the infusion itself.",
    "Give a 1 mg intravenous test dose of amphotericin B to gauge the severity of the reaction.",
    "Slow the infusion or lower the daily dose to ameliorate amphotericin B infusion toxicity.",
    "Premedicate before amphotericin B with antipyretics, antihistamines, meperidine or corticosteroids. Meperidine is for chills.",
    "Renal damage is the most significant toxic reaction to amphotericin B: renal tubular acidosis with potassium and magnesium wasting.",
    "The reversible part of amphotericin B nephrotoxicity is decreased renal perfusion, a prerenal failure that hydration reverses.",
    "The irreversible part of amphotericin B nephrotoxicity is direct renal tubular cellular injury.",
    "Lipid formulations let amphotericin B bind mammalian membranes less readily, allowing fungicidal doses with less nephrotoxicity.",
    "Ambisome is liposomal amphotericin B, a sphere, and is the first agent of choice.",
    "Amphotec is amphotericin B colloidal dispersion, a disk. Abelcet is amphotericin B lipid complex, a ribbon.",
    "Cryptococcal meningitis runs in three phases: induction, consolidation, then maintenance.",
    "Flucytosine enters the fungus through cytosine permease, becomes 5-fluorouracil, then FdUMP which blocks DNA synthesis and FUTP which disrupts RNA.",
    "More than 90 percent of oral flucytosine is absorbed, it distributes into cerebrospinal fluid, and it is cleared renally.",
    "Flucytosine causes bone marrow toxicity with anemia, leukopenia and thrombocytopenia, plus toxic enterocolitis.",
    "Imidazoles have two nitrogens in the azole ring and are mostly topical. Triazoles have three and are mostly systemic.",
    "Azoles inhibit fungal cytochrome P450 14-alpha-demethylase, which converts lanosterol to ergosterol.",
    "Imidazoles like ketoconazole are less selective for fungal P450, so they inhibit human CYP450 and cause interactions and toxicity.",
    "Ketoconazole was the first oral azole and is now almost entirely topical: shampoo for seborrheic dermatitis, creams for dermatophytosis.",
    "Fluconazole is the only systemic azole cleared renally and the only one with a cerebrospinal fluid to serum ratio above 0.7.",
    "Itraconazole is the drug of choice for dimorphic fungi: Histoplasma, Blastomyces and Sporothrix.",
    "Itraconazole needs food and acid gastric conditions, so antacids, H2 blockers and proton pump inhibitors cut its absorption.",
    "Rifamycins cut itraconazole bioavailability by inducing its metabolism.",
    "Fluconazole is the azole of choice for cryptococcal meningitis and has the widest therapeutic index of the azoles.",
    "Candida glabrata, Candida krusei and Candida auris are resistant to fluconazole.",
    "Voriconazole is the treatment of choice for invasive aspergillosis, with over 90 percent oral bioavailability.",
    "Voriconazole is a major CYP3A4 inhibitor, so cyclosporine, tacrolimus and statin doses must be reduced.",
    "Voriconazole therapeutic drug monitoring is like vancomycin monitoring, but it is not available in the Philippines.",
    "Posaconazole is the only azole with significant activity against the agents of mucormycosis.",
    "Posaconazole absorption is dramatically improved by high-fat meals.",
    "Isavuconazonium sulfate is a prodrug of isavuconazole, the newest triazole, and food does not affect its oral absorption.",
    "Measuring isavuconazole levels has not been shown to be of benefit.",
    "Isavuconazole should not be coadministered with strong CYP3A4 inhibitors such as ritonavir or inducers such as rifampin.",
    "Broadest spectrum in totality is amphotericin B. Broadest among azoles is posaconazole. Widest therapeutic index is fluconazole.",
    "Echinocandins inhibit synthesis of beta one-three glucan in the fungal cell wall, a target with no mammalian equivalent.",
    "Echinocandin metabolites are water soluble and highly protein bound, excreted by the kidneys and the gastrointestinal tract.",
    "Echinocandins cover Candida and Aspergillus but not Cryptococcus neoformans, zygomycosis or mucormycosis.",
    "Caspofungin treats disseminated and mucocutaneous candidal infections and febrile neutropenia empirically.",
    "Caspofungin is used in invasive aspergillosis only as salvage therapy after amphotericin B has failed.",
    "Micafungin treats mucocutaneous candidiasis and candidemia and gives prophylaxis in bone marrow transplant patients.",
    "Anidulafungin treats esophageal candidiasis and invasive candidiasis including candidemia.",
    "Candidemia must be treated for at least 14 days after the last positive blood culture.",
    "Caspofungin with cyclosporine elevates liver enzymes. Micafungin raises nifedipine, cyclosporine and sirolimus levels.",
    "Anidulafungin can trigger histamine release during intravenous infusion.",
    "Terbinafine inhibits squalene epoxidase, so squalene accumulates and is toxic to the organism.",
    "Terbinafine for onychomycosis is one tablet daily for 12 weeks, with a cure rate up to 90 percent.",
    "Terbinafine beats both griseofulvin and itraconazole for onychomycosis.",
    "Griseofulvin binds keratin in newly forming skin and involves the microtubules, protecting new skin from infection.",
    "Griseofulvin must run 2 to 6 weeks so infected keratin is completely replaced by new resistant structures.",
    "Nystatin is a polyene macrolide like amphotericin B, binding ergosterol to form pores, but it is strictly topical.",
    "Nystatin treats oropharyngeal thrush, vaginal candidiasis and intertriginous candidal infections.",
    "Clotrimazole and miconazole are the other topical options for superficial candidiasis.",
    "Eosinophils in the cerebrospinal fluid point to a fungal or parasitic cause, not a bacterial one.",
    "Coccidioides immitis is endemic to the Arizona desert and is inhaled from disturbed soil.",
    "Coccidioidal meningitis is treated with amphotericin B if severe and fluconazole if mild to moderate.",
    "Ceftriaxone for meningitis is given intravenously every 12 hours, and cefotaxime is the other third-generation option.",
    "Vancomycin is nephrotoxic and causes red man syndrome, with meningitis targets of 15 to 20 micrograms per mL."
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
  {q:"Amphotericin B is chemically classified as which kind of compound?", lvl:1, opts:["A water-soluble echinopeptide built on a cyclic hexapeptide core", "A synthetic fluorinated pyrimidine antimetabolite", "An amphoteric polyene macrolide", "A five-membered azole ring carrying three nitrogen atoms"], a:2, r:"**Amphotericin B** is an **amphoteric polyene macrolide** (Sec. II)."},
  {q:"In the term polyene, what does the prefix describe?", lvl:1, opts:["That the molecule carries many charged amino groups on its surface", "That the molecule is built from many repeating sugar units", "That the molecule has many nitrogen atoms in a single ring", "That the molecule contains many double bonds"], a:3, r:"**Polyene** means it **contains many double bonds** (Sec. II)."},
  {q:"In the term macrolide, what does the suffix describe?", lvl:1, opts:["A large protein carrier bound to the active drug moiety", "A large lactone ring of 12 or more atoms", "A long unbranched hydrocarbon tail attached to a sterol", "A repeating chain of linked glucose and mannose residues"], a:1, r:"**Macrolide** means it contains a large lactone ring of 12 or more atoms (Sec. II)."},
  {q:"Why must amphotericin B be prepared as a colloidal suspension with sodium desoxycholate?", lvl:1, opts:["Because it is destroyed by gastric acid within minutes of ingestion", "Because it is nearly insoluble in water", "Because it binds irreversibly to plasma albumin without a carrier", "Because it must be protected from light during the entire infusion"], a:1, r:"It is **nearly insoluble in water**, so it must be prepared as a colloidal suspension of amphotericin B and sodium desoxycholate for intravenous injection (Sec. II)."},
  {q:"What is the molecular target of amphotericin B in the fungal cell?", lvl:1, opts:["Beta one-three glucan synthase sitting in the fungal cell wall", "Fungal cytochrome P450 14-alpha-demethylase inside the cell", "The microtubule system of the dividing fungal cell", "Ergosterol in the fungal cell membrane"], a:3, r:"It binds to ergosterol and alters cell permeability via pore formation (Sec. II)."},
  {q:"Which two ions leak out of the fungal cell once amphotericin B has formed its pores?", lvl:1, opts:["Sodium and chloride", "Calcium and phosphate", "Potassium and magnesium", "Bicarbonate and ammonium"], a:2, r:"Pore formation leads to rapid intracellular leakage of potassium and magnesium and to cell death (Sec. II)."},
  {q:"Which mechanism explains resistance to amphotericin B?", lvl:1, opts:["Enzymatic cleavage of the lactone ring by a fungal esterase", "Active efflux of the drug through an energy-dependent membrane pump", "Thickening of the fungal cell wall so the drug cannot reach the membrane", "Decreased membrane ergosterol or a modified sterol with lower drug affinity"], a:3, r:"Resistance occurs if ergosterol binding is impaired, by **decreasing the membrane concentration of ergosterol** or by modifying the sterol target molecule to reduce drug affinity (Sec. II)."},
  {q:"Which organism shows intrinsic resistance to amphotericin B?", lvl:1, opts:["Candida albicans", "Cryptococcus neoformans", "Histoplasma capsulatum", "Candida lusitaniae"], a:3, r:"**Candida lusitaniae** and **Pseudallescheria boydii** exhibit intrinsic amphotericin B resistance (Sec. II)."},
  {q:"Besides Candida lusitaniae, which organism is intrinsically resistant to amphotericin B?", lvl:1, opts:["Blastomyces dermatitidis", "Aspergillus fumigatus", "Pseudallescheria boydii", "Coccidioides immitis"], a:2, r:"**Pseudallescheria boydii** is the second organism listed as intrinsically resistant (Sec. II)."},
  {q:"What is the primary therapeutic role of amphotericin B?", lvl:1, opts:["Long-term maintenance therapy to prevent relapse after the acute phase", "Initial induction to rapidly reduce fungal burden in life-threatening infection", "Primary prophylaxis in every patient about to start chemotherapy", "Topical clearance of superficial dermatophyte infections of the nail"], a:1, r:"It is the initial induction regimen to rapidly reduce fungal burden in life-threatening mycotic infections, **later replaced by azoles for chronic therapy** (Sec. II)."},
  {q:"What is the standard systemic dose of amphotericin B?", lvl:1, opts:["0.5 to 1 mg per kg by slow intravenous infusion", "5 to 10 mg per kg given as a rapid intravenous bolus every 8 hours", "100 mg orally twice daily taken together with a high-fat meal", "1 gram intramuscularly as a single loading dose on the first day"], a:0, r:"The standard dose is `0.5 to 1 mg/kg` via **slow intravenous infusion** (Sec. III)."},
  {q:"Why is oral amphotericin B useless for systemic fungal disease?", lvl:1, opts:["It is inactivated by first-pass metabolism in the liver before reaching the blood", "It binds so tightly to dietary cholesterol that none remains free", "It is rapidly excreted unchanged by the kidney within one hour", "It is poorly absorbed from the gastrointestinal tract"], a:3, r:"It is **poorly absorbed from the gastrointestinal tract**, so oral amphotericin B is only effective against fungi in the gastrointestinal lumen (Sec. III)."},
  {q:"What proportion of the blood level of amphotericin B is reached in the cerebrospinal fluid?", lvl:1, opts:["2 to 3 percent", "20 to 30 percent", "roughly half the plasma concentration", "more than 70 percent of the plasma concentration"], a:0, r:"Only `2 to 3%` of the blood level is reached in cerebrospinal fluid, occasionally **necessitating intrathecal therapy** (Sec. III)."},
  {q:"How is the dose of amphotericin B adjusted in a patient with renal impairment?", lvl:1, opts:["The dose is halved and the interval doubled until creatinine normalizes", "No dose adjustment is required", "The drug is switched to the oral route to bypass renal clearance entirely", "The dose is increased to overcome the loss of drug into the urine"], a:1, r:"Hepatic impairment and renal impairment have little impact on drug concentrations and **no dose adjustment is required** (Sec. III)."},
  {q:"Which route of amphotericin B is used specifically for candiduria?", lvl:1, opts:["Intrathecal administration into the cerebrospinal fluid", "Direct local injection into the affected joint space", "Bladder irrigation", "Subconjunctival injection into the eye"], a:2, r:"**Bladder irrigation** is used for **candiduria**, in severe candiduria or a urinary tract infection caused by it (Sec. III)."},
  {q:"Which route of amphotericin B is used for mycotic corneal ulcers and keratitis?", lvl:1, opts:["Topical drops or direct subconjunctival injection", "Slow intravenous infusion at the full systemic dose", "Intrathecal injection through a lumbar puncture needle", "Oral suspension swished and then swallowed"], a:0, r:"Topical drops or direct subconjunctival injection treat **mycotic corneal ulcers** and **keratitis** (Sec. III)."},
  {q:"Direct local injection of amphotericin B by arthrocentesis is used for which condition?", lvl:1, opts:["Fungal meningitis unresponsive to systemic therapy", "Candiduria complicating an indwelling urinary catheter", "Fungal arthritis", "Disseminated cutaneous candidiasis of the skin folds"], a:2, r:"Local injection directly into the joint via arthrocentesis treats **fungal arthritis** (Sec. III)."},
  {q:"Which best describes the incidence of infusion-related toxicity with amphotericin B?", lvl:1, opts:["Nearly universal", "Seen in roughly one in twenty patients receiving the drug", "Confined to patients with a previous reaction to a polyene", "Limited to patients receiving the lipid formulations of the drug"], a:0, r:"The incidence is nearly universal (Sec. III)."},
  {q:"Which is NOT part of the amphotericin B infusion reaction as described in the trans?", lvl:1, opts:["Fever and chills beginning during the infusion", "Muscle spasms occurring with the infusion", "Hypertensive crisis with severe headache and visual blurring", "Vomiting together with headache during the infusion"], a:2, r:"The presentation is **fever**, **chills**, muscle spasms, **vomiting**, **headache** and **hypotension**, not hypertension (Sec. III)."},
  {q:"What is the nature of the amphotericin B infusion reaction?", lvl:1, opts:["It is not allergic but an effect of the infusion itself", "It is an immunoglobulin E mediated type I hypersensitivity reaction", "It is a delayed type IV cell-mediated hypersensitivity response", "It is a serum sickness reaction appearing seven to ten days later"], a:0, r:"It is not an allergic reaction; it is an effect of the infusion of amphotericin B (Sec. III)."},
  {q:"What test dose of amphotericin B is given to gauge the severity of the reaction?", lvl:1, opts:["10 mg intravenously", "0.1 mg given intradermally as a skin test", "1 mg intravenously", "50 mg given orally one hour before the infusion"], a:2, r:"Gauge severity with a `1 mg` test dose intravenously (Sec. III)."},
  {q:"Which premedication is given specifically for chills before amphotericin B?", lvl:1, opts:["Ondansetron", "Diphenhydramine", "Meperidine", "Hydrocortisone"], a:2, r:"**Meperidine is given if there are chills** (Sec. III)."},
  {q:"Which is the most significant toxic reaction to amphotericin B?", lvl:1, opts:["Irreversible high-frequency sensorineural hearing loss", "Bone marrow suppression with pancytopenia", "Peripheral neuropathy of the stocking and glove pattern", "Renal damage"], a:3, r:"Renal damage is the most significant toxic reaction (Sec. III)."},
  {q:"Which electrolyte disturbance is characteristic of amphotericin B nephrotoxicity?", lvl:1, opts:["Hyperkalemia with a rising serum magnesium level", "Hypernatremia with a free water deficit", "Severe potassium and magnesium wasting", "Hypercalcemia with suppressed parathyroid hormone"], a:2, r:"The presentation is **renal tubular acidosis** with severe potassium and magnesium wasting (Sec. III)."},
  {q:"Which component of amphotericin B nephrotoxicity is reversible?", lvl:1, opts:["Direct renal tubular cellular injury with structural damage", "Glomerular basement membrane thickening from immune deposits", "Decreased renal perfusion, a form of prerenal failure", "Papillary necrosis of the inner medulla of the kidney"], a:2, r:"The **reversible** component is **decreased renal perfusion**, a form of **prerenal failure**, reversible upon modification of therapy or active hydration (Sec. III)."},
  {q:"Which component of amphotericin B nephrotoxicity is irreversible?", lvl:1, opts:["Decreased renal perfusion from intravascular volume depletion", "Obstruction of the collecting ducts by precipitated drug crystals", "Direct renal tubular cellular injury", "Reversible afferent arteriolar vasoconstriction from the infusion"], a:2, r:"The **irreversible** component is direct renal tubular cellular injury with **irreversible structural damage** (Sec. III)."},
  {q:"What is the assumption behind packaging amphotericin B in a lipid vesicle?", lvl:1, opts:["It is absorbed from the gastrointestinal tract once protected by lipid", "It crosses the blood brain barrier far more efficiently than the free drug", "It binds to mammalian membranes less readily", "It becomes active against organisms with intrinsic resistance"], a:2, r:"Packaging the drug in a lipid vesicle ensures it binds to mammalian membranes less readily (Sec. III)."},
  {q:"Which lipid preparation of amphotericin B is the first agent of choice?", lvl:1, opts:["Amphotec, the amphotericin B colloidal dispersion", "Ambisome, liposomal amphotericin B", "Abelcet, the amphotericin B lipid complex", "The conventional desoxycholate colloidal suspension"], a:1, r:"**Ambisome**, or **L-AMB**, is the first agent of choice, especially for cryptococcal meningitis (Sec. III)."},
  {q:"What is the particle shape of Amphotec, the amphotericin B colloidal dispersion?", lvl:1, opts:["Sphere", "Ribbon", "Rod", "Disk"], a:3, r:"**Amphotec**, or **ABCD**, has a **disk** shape (Sec. III)."},
  {q:"What is the particle shape of Abelcet, the amphotericin B lipid complex?", lvl:1, opts:["Sphere", "Disk", "Ribbon", "Hollow tube"], a:2, r:"**Abelcet**, or **ABLC**, has a **ribbon** shape (Sec. III)."},
  {q:"What is the particle shape of Ambisome?", lvl:1, opts:["Sphere, a unilaminar liposome", "Ribbon-like elongated particle", "Flat circular disk of cholesteryl sulfate", "Irregular aggregate of free drug"], a:0, r:"**Ambisome** is a **sphere**, a **unilaminar liposome** (Sec. III)."},
  {q:"In what order do the phases of cryptococcal meningitis treatment run?", lvl:1, opts:["Consolidation, then induction, then maintenance", "Maintenance, then induction, then consolidation", "Induction and maintenance only, with no middle phase", "Induction, then consolidation, then maintenance"], a:3, r:"Treatment runs in three stages: induction, consolidation, then maintenance (Sec. III)."},
  {q:"Through which transporter does flucytosine enter the fungal cell?", lvl:1, opts:["A sodium-dependent nucleoside symporter in the cell wall", "Beta one-three glucan synthase acting as a channel", "Simple passive diffusion through ergosterol pores", "Cytosine permease"], a:3, r:"It is taken up by fungal cells via the enzyme cytosine permease (Sec. IV)."},
  {q:"Into what compound is flucytosine first converted inside the fungus?", lvl:1, opts:["Lanosterol", "5-fluorouracil", "Squalene epoxide", "Beta one-three glucan"], a:1, r:"It is **converted to 5-fluorouracil**, written 5-FU (Sec. IV)."},
  {q:"Which flucytosine metabolite inhibits DNA synthesis?", lvl:1, opts:["FUTP, fluorouridine triphosphate", "5-fluorocytosine in its unchanged parent form", "Fluoroacetate generated by fungal esterases", "FdUMP, 5-fluorodeoxyuridine monophosphate"], a:3, r:"**FdUMP inhibits DNA synthesis** (Sec. IV)."},
  {q:"Which flucytosine metabolite is incorporated into fungal RNA?", lvl:1, opts:["FdUMP, 5-fluorodeoxyuridine monophosphate", "Unchanged flucytosine taken up by cytosine permease", "Ergosterol modified by the drug after pore formation", "FUTP, fluorouridine triphosphate"], a:3, r:"FUTP is incorporated into fungal RNA and disrupts protein synthesis (Sec. IV)."},
  {q:"How much of an oral dose of flucytosine is absorbed?", lvl:1, opts:["Roughly 40 percent, improved by taking it with food", "Less than 10 percent, so it acts only in the gut lumen", "More than 90 percent", "Variable and unpredictable, so levels must always be measured"], a:2, r:"**More than `90%` is absorbed orally** (Sec. IV)."},
  {q:"How is flucytosine cleared from the body?", lvl:1, opts:["By hepatic cytochrome P450 3A4 oxidation to inactive metabolites", "By the kidneys, so the dose is adjusted in renal impairment", "By biliary excretion into the gastrointestinal tract unchanged", "By exhalation after conversion to a volatile fluorinated gas"], a:1, r:"It is **cleared by the kidneys**, so the dose must be adjusted in renal impairment (Sec. IV)."},
  {q:"Which adverse effect is characteristic of flucytosine?", lvl:1, opts:["Renal tubular acidosis with severe potassium and magnesium wasting", "Irreversible inhibition of human steroid synthesis causing gynecomastia", "Histamine release during the first few minutes of the infusion", "Bone marrow toxicity with anemia, leukopenia and thrombocytopenia"], a:3, r:"Bone marrow toxicity, with **anemia**, **leukopenia** and **thrombocytopenia**, plus **toxic enterocolitis** (Sec. IV)."},
  {q:"How many nitrogen atoms sit in the ring of an imidazole?", lvl:1, opts:["Two", "Three", "Four", "One"], a:0, r:"**Imidazoles** have **two nitrogen atoms** in the ring (Sec. V)."},
  {q:"How many nitrogen atoms sit in the ring of a triazole?", lvl:1, opts:["Two", "Three", "Five", "One"], a:1, r:"**Triazoles** have **three nitrogen atoms** (Sec. V)."},
  {q:"Which enzyme do the azoles inhibit?", lvl:1, opts:["Squalene epoxidase in the fungal cell membrane", "Fungal cytochrome P450 14-alpha-demethylase", "Beta one-three glucan synthase in the fungal cell wall", "Cytosine permease on the fungal cell surface"], a:1, r:"The target is **14-alpha-demethylase**, which **converts lanosterol to ergosterol** (Sec. V)."},
  {q:"Which conversion is blocked when the azoles act?", lvl:1, opts:["Squalene to squalene epoxide", "Lanosterol to ergosterol", "Ergosterol to its membrane pore complex", "Beta one-six glucan to beta one-three glucan"], a:1, r:"14-alpha-demethylase converts lanosterol to ergosterol, and the azoles block it (Sec. V)."},
  {q:"Why are the imidazoles more toxic than the newer triazoles?", lvl:1, opts:["They bind irreversibly to ergosterol and form membrane pores as well", "They are less selective for fungal cytochrome P450 over the human enzyme", "They are cleared only by the kidney and so accumulate rapidly", "They have a far longer elimination half-life in every tissue"], a:1, r:"Imidazoles such as ketoconazole have a greater propensity to inhibit human cytochrome P450 enzymes, leading to **significant drug interactions and toxicity** (Sec. V)."},
  {q:"Which drug was the first oral azole introduced into clinical use?", lvl:1, opts:["Ketoconazole", "Fluconazole", "Itraconazole", "Clotrimazole"], a:0, r:"**Ketoconazole** is the first oral azole introduced into clinical use (Sec. V)."},
  {q:"What are the current clinical uses of ketoconazole?", lvl:1, opts:["Induction therapy of cryptococcal meningitis in combination with flucytosine", "Seborrheic dermatitis as a shampoo and dermatophytosis as a cream", "First-line treatment of invasive aspergillosis in neutropenic patients", "Prophylaxis against mucormycosis in bone marrow transplant recipients"], a:1, r:"Current uses are seborrheic dermatitis as a shampoo or foam, and **dermatophytosis treated with creams** (Sec. V)."},
  {q:"Which of these is an imidazole rather than a triazole?", lvl:1, opts:["Fluconazole", "Posaconazole", "Isavuconazole", "Miconazole"], a:3, r:"**Clotrimazole** and **miconazole** are **imidazoles** used topically (Sec. V)."}
  ]},
  { key:"exam2", label:"Application and Analysis", items:[
  {q:"Which systemic azole is cleared renally rather than hepatically?", lvl:3, opts:["Itraconazole", "Fluconazole", "Voriconazole", "Posaconazole"], a:1, r:"**Fluconazole** is cleared **renally**; the rest are cleared hepatically (Sec. VI)."},
  {q:"Which systemic azole has a cerebrospinal fluid to serum ratio above 0.7?", lvl:3, opts:["Itraconazole", "Ketoconazole", "Fluconazole", "Posaconazole"], a:2, r:"**Fluconazole** has a ratio `>0.7`, while itraconazole is `<0.01` and ketoconazole `<0.1` (Sec. VI)."},
  {q:"What is the half-life of itraconazole?", lvl:3, opts:["6 hours", "24 to 42 hours", "7 to 10 hours", "Around 25 hours"], a:1, r:"**Itraconazole** has a half-life of `24 to 42 hours` (Sec. VI)."},
  {q:"What is the half-life of voriconazole?", lvl:3, opts:["6 hours", "22 to 31 hours", "24 to 42 hours", "Around 25 hours"], a:0, r:"**Voriconazole** has a half-life of `6 hours` (Sec. VI)."},
  {q:"What is the half-life of fluconazole?", lvl:3, opts:["7 to 10 hours", "6 hours", "24 to 42 hours", "22 to 31 hours"], a:3, r:"**Fluconazole** has a half-life of `22 to 31 hours` (Sec. VI)."},
  {q:"Which systemic azole is available only as an oral preparation and is cleared hepatically with a half-life of about 25 hours?", lvl:3, opts:["Fluconazole", "Voriconazole", "Itraconazole", "Posaconazole"], a:3, r:"**Posaconazole** is **oral**, hepatically cleared, half-life `25 hours` (Sec. VI)."},
  {q:"Which triazole is the drug of choice for the dimorphic fungi?", lvl:3, opts:["Fluconazole", "Voriconazole", "Isavuconazole", "Itraconazole"], a:3, r:"**Itraconazole** is the drug of choice for the dimorphic fungi (Sec. VI and VII)."},
  {q:"Which organisms count as the dimorphic fungi treated with itraconazole?", lvl:3, opts:["Histoplasma, Blastomyces and Sporothrix", "Candida, Cryptococcus and Aspergillus", "Mucor, Rhizopus and Absidia species of the zygomycetes", "Trichophyton, Microsporum and Epidermophyton dermatophytes"], a:0, r:"The dimorphic fungi are **Histoplasma**, **Blastomyces** and **Sporothrix** (Sec. VII)."},
  {q:"Why is itraconazole absorption unreliable?", lvl:3, opts:["It is destroyed by pancreatic lipase in the small intestine", "It is actively pumped back into the gut lumen by efflux transporters", "It requires food and an acidic gastric environment", "It is only absorbed in the colon after bacterial deconjugation"], a:2, r:"Absorption requires food and an acidic gastric environment (Sec. VII)."},
  {q:"Which class of drugs reduces itraconazole absorption by raising gastric pH?", lvl:3, opts:["Macrolide antibiotics given concurrently by mouth", "Proton pump inhibitors", "Loop diuretics used for fluid overload", "Beta blockers prescribed for hypertension"], a:1, r:"**Antacids**, **H2 blockers** and **proton pump inhibitors** decrease absorption (Sec. VII)."},
  {q:"Which drugs cut itraconazole bioavailability by inducing its metabolism?", lvl:3, opts:["The aminoglycosides, namely gentamicin and amikacin", "The rifamycins, namely rifampin, rifabutin and rifapentine", "The fluoroquinolones, namely ciprofloxacin and levofloxacin", "The glycopeptides, namely vancomycin and teicoplanin"], a:1, r:"Bioavailability is cut by the rifamycins, namely **rifampin**, **rifabutin** and **rifapentine** (Sec. VII)."},
  {q:"Why is itraconazole not used for fungal meningitis?", lvl:3, opts:["Its half-life is too short to maintain adequate levels overnight", "It is inactivated by the high protein content of infected cerebrospinal fluid", "It does not enter the cerebrospinal fluid", "It is only available as a topical preparation in most countries"], a:2, r:"It does not enter the cerebrospinal fluid, so it is **not used for fungal meningitis** (Sec. VII)."},
  {q:"Which azole has the widest therapeutic index?", lvl:3, opts:["Ketoconazole", "Voriconazole", "Posaconazole", "Fluconazole"], a:3, r:"Widest therapeutic index goes to fluconazole, which **permits more aggressive dosing** (Sec. VII and VIII)."},
  {q:"Which Candida species are listed as resistant to fluconazole?", lvl:3, opts:["Candida albicans, Candida tropicalis and Candida dubliniensis", "Candida lusitaniae alone among all the Candida species", "No Candida species shows resistance to fluconazole", "Candida glabrata, Candida krusei and Candida auris"], a:3, r:"Resistance is seen in Candida glabrata, **Candida krusei** and **Candida auris** (Sec. VII)."},
  {q:"Which triazole is the treatment of choice for invasive aspergillosis?", lvl:3, opts:["Fluconazole", "Voriconazole", "Itraconazole", "Posaconazole"], a:1, r:"**Voriconazole** is the **treatment of choice for invasive aspergillosis** (Sec. VII)."},
  {q:"What is the oral bioavailability of voriconazole?", lvl:3, opts:["More than 90 percent", "Roughly 40 percent when taken with a high-fat meal", "Under 10 percent, so only the intravenous route is used", "Entirely unpredictable, varying tenfold between patients"], a:0, r:"**More than `90%` oral bioavailability** (Sec. VII)."},
  {q:"Which drugs need mandatory dose reduction when voriconazole is started?", lvl:3, opts:["Penicillin, ceftriaxone and the other beta-lactam antibiotics", "Metformin and the other oral hypoglycaemic agents", "Warfarin alone among all anticoagulant medications", "Cyclosporine, tacrolimus and the statins"], a:3, r:"Voriconazole is a **major cytochrome P450 3A4 inhibitor**, so **cyclosporine**, **tacrolimus** and the **statins** need dose reduction (Sec. VII)."},
  {q:"Which other drug is named as a comparison when therapeutic drug monitoring of voriconazole is discussed?", lvl:3, opts:["Ceftriaxone", "Amphotericin B", "Flucytosine", "Vancomycin"], a:3, r:"Therapeutic drug monitoring should be considered for voriconazole, much as for vancomycin (Sec. VII)."},
  {q:"What is the status of voriconazole therapeutic drug monitoring in the Philippines?", lvl:3, opts:["It is routinely available in every tertiary hospital in the country", "It is mandated by national guidelines before the first dose is given", "It is not currently available and is practiced only in the United States", "It has been replaced by genotype testing before the drug is started"], a:2, r:"Voriconazole therapeutic drug monitoring is not currently available in the Philippines and is for now practiced only in the United States (Sec. VII)."},
  {q:"Which azole has significant activity against the agents of mucormycosis?", lvl:3, opts:["Fluconazole", "Voriconazole", "Posaconazole", "Itraconazole"], a:2, r:"**Posaconazole** is the only azole with significant activity against the agents of mucormycosis (Sec. VIII)."},
  {q:"Posaconazole absorption is improved by which measure?", lvl:3, opts:["Giving it on an empty stomach with a full glass of water", "Co-administering a proton pump inhibitor to raise gastric pH", "Taking it with high-fat meals", "Dividing the dose into six small portions through the day"], a:2, r:"**Absorption is dramatically improved by high-fat meals** (Sec. VIII)."},
  {q:"In which patients is posaconazole used for prophylaxis?", lvl:3, opts:["Healthy adults travelling to areas endemic for coccidioidomycosis", "All patients admitted to an intensive care unit for more than a week", "Patients with uncomplicated vaginal candidiasis after a course of antibiotics", "Leukemia chemotherapy and allogeneic marrow transplant with graft-versus-host disease"], a:3, r:"Prophylaxis of fungal infections during chemotherapy for leukemia, and in allogeneic bone marrow transplant patients with graft-versus-host disease (Sec. VIII)."},
  {q:"What is isavuconazonium sulfate?", lvl:3, opts:["A lipid formulation of amphotericin B shaped as a ribbon", "A prodrug of the newest triazole, isavuconazole", "An echinocandin given only by the intravenous route", "A topical imidazole used for seborrheic dermatitis"], a:1, r:"Isavuconazonium sulfate is a prodrug of the newest triazole (Sec. VIII)."},
  {q:"How does food affect the oral absorption of isavuconazole?", lvl:3, opts:["Absorption is roughly doubled by a high-fat meal", "Absorption falls to near zero unless the stomach is empty", "Only an acidic gastric environment allows any absorption at all", "Food does not significantly impact oral absorption"], a:3, r:"Food does not significantly impact the oral absorption (Sec. VIII)."},
  {q:"What is the value of measuring isavuconazole levels?", lvl:3, opts:["Levels must be checked before every dose to avoid hepatotoxicity", "Measurement has not been demonstrated to be of benefit", "Levels guide the dose in renal impairment in the same way as vancomycin", "Levels predict the emergence of resistance in Aspergillus species"], a:1, r:"Measurement of isavuconazole levels has not been demonstrated to be of benefit (Sec. VIII)."},
  {q:"Which combination is NOT recommended with isavuconazole?", lvl:3, opts:["Any beta-lactam antibiotic given at the same time by the intravenous route", "Oral rehydration therapy given during the course of treatment", "Strong CYP3A4 inhibitors such as ritonavir, or inducers such as rifampin", "Paracetamol used for fever during the first few days of therapy"], a:2, r:"Coadministration with strong 3A4 inhibitors such as ritonavir or inducers such as rifampin is not recommended (Sec. VIII)."},
  {q:"Which agent has the broadest spectrum of all antifungals in totality?", lvl:3, opts:["Posaconazole", "Voriconazole", "Caspofungin", "Amphotericin B"], a:3, r:"Broadest spectrum in totality is amphotericin B (Sec. VIII)."},
  {q:"Which fungus is marked resistant to fluconazole in the coverage matrix?", lvl:3, opts:["Candida in general across all species", "Candida krusei", "Cryptococcus in its usual clinical forms", "Aspergillus in its invasive form"], a:1, r:"In the **fungal coverage matrix**, **Candida krusei** is marked **resistant** to fluconazole (Sec. VI)."},
  {q:"Which triazoles cover Mucor in the coverage matrix?", lvl:3, opts:["Fluconazole and itraconazole", "Voriconazole alone among the triazoles", "None of the triazoles has any activity", "Posaconazole and isavuconazole"], a:3, r:"Only **posaconazole** and **isavuconazole** are marked **covered** against **Mucor** (Sec. VI)."},
  {q:"Which triazole is marked drug of choice for Cryptococcus?", lvl:3, opts:["Itraconazole", "Voriconazole", "Fluconazole", "Posaconazole"], a:2, r:"**Fluconazole** is marked **drug of choice** for **Cryptococcus** (Sec. VI)."},
  {q:"What do the echinocandins inhibit?", lvl:3, opts:["Synthesis of beta one-three glucan", "Synthesis of ergosterol from lanosterol", "The enzyme squalene epoxidase in the membrane", "Microtubule assembly in the dividing fungal cell"], a:0, r:"They act at the level of the fungal cell wall by inhibiting the synthesis of beta one-three glucan (Sec. IX)."},
  {q:"Why are the echinocandins so well tolerated in humans?", lvl:3, opts:["They are given only topically and are never absorbed", "There is no mammalian equivalent of their target", "They are rapidly excreted before they can reach human tissue", "They bind human cholesterol more weakly than fungal ergosterol"], a:1, r:"Beta one-three glucan is a structural polysaccharide unique to the fungal cell wall, so there is **no mammalian equivalent of the target** (Sec. IX)."},
  {q:"How are the echinocandin metabolites excreted?", lvl:3, opts:["By the kidneys and the gastrointestinal tract", "By the lungs after conversion to a volatile compound", "Entirely unchanged in bile without any metabolism", "Only in sweat and other dermal secretions"], a:0, r:"Highly protein-bound metabolites are excreted by the kidneys and gastrointestinal tract (Sec. IX)."},
  {q:"Against which organism are the echinocandins NOT active?", lvl:3, opts:["Candida albicans", "Aspergillus fumigatus", "Cryptococcus neoformans", "Candida species causing candidemia"], a:2, r:"They are not active against Cryptococcus neoformans or the agents of zygomycosis and mucormycosis (Sec. IX)."},
  {q:"What is the caveat on using caspofungin for invasive aspergillosis?", lvl:3, opts:["Only in combination with voriconazole from the very first dose", "Only in patients whose renal function is entirely normal", "Only as salvage therapy after failure to respond to amphotericin B", "Only when the infection is confined to the paranasal sinuses"], a:2, r:"Invasive aspergillosis only as salvage therapy in patients who have failed to respond to amphotericin B (Sec. IX)."},
  {q:"Which echinocandin is indicated for esophageal candidiasis and invasive candidiasis?", lvl:3, opts:["Anidulafungin", "Caspofungin", "Micafungin", "Terbinafine"], a:0, r:"**Anidulafungin** treats **esophageal candidiasis and invasive candidiasis including candidemia** (Sec. IX)."},
  {q:"Which echinocandin gives prophylaxis of candidal infection in bone marrow transplant patients?", lvl:3, opts:["Micafungin", "Anidulafungin", "Caspofungin", "Griseofulvin"], a:0, r:"**Micafungin** gives prophylaxis of candidal infections in bone marrow transplant patients (Sec. IX)."},
  {q:"Which echinocandin is used for empiric antifungal therapy during febrile neutropenia?", lvl:3, opts:["Caspofungin", "Micafungin", "Anidulafungin", "Nystatin"], a:0, r:"**Caspofungin** is used for empiric antifungal therapy during febrile neutropenia (Sec. IX)."},
  {q:"How long must candidemia be treated?", lvl:3, opts:["Exactly 7 days counted from the first positive culture", "Until the fever settles, whatever the culture results show", "For 6 weeks regardless of the blood culture results", "At least 14 days after the last positive blood culture"], a:3, r:"Therapy must be given for at least 14 days after the last positive blood culture (Sec. IX)."},
  {q:"What happens when caspofungin is co-administered with cyclosporine?", lvl:3, opts:["Severe potassium and magnesium wasting from the kidney", "Histamine release during the intravenous infusion", "Complete loss of antifungal activity against Candida", "Elevated liver enzymes"], a:3, r:"Caspofungin with cyclosporine causes **elevated liver enzymes** (Sec. IX)."},
  {q:"Which drug levels are increased by micafungin?", lvl:3, opts:["Nifedipine, cyclosporine and sirolimus", "Warfarin, digoxin and amiodarone", "Metformin, insulin and glipizide", "Ceftriaxone, vancomycin and meropenem"], a:0, r:"Micafungin alters drug metabolism, increasing levels of **nifedipine, cyclosporine and sirolimus** (Sec. IX)."},
  {q:"Which echinocandin carries a risk of histamine release during infusion?", lvl:3, opts:["Anidulafungin", "Caspofungin", "Micafungin", "All three equally and to the same degree"], a:0, r:"**Anidulafungin triggers histamine release during intravenous infusion** (Sec. IX)."},
  {q:"Which enzyme does terbinafine inhibit?", lvl:3, opts:["Fungal cytochrome P450 14-alpha-demethylase", "Beta one-three glucan synthase in the cell wall", "Cytosine permease on the fungal surface", "Squalene epoxidase"], a:3, r:"It **inhibits the fungal enzyme squalene epoxidase** (Sec. X)."},
  {q:"Which substance accumulates and poisons the fungus when terbinafine acts?", lvl:3, opts:["Lanosterol", "Squalene", "Ergosterol", "Beta one-six glucan"], a:1, r:"It leads to accumulation of the sterol squalene, which is **toxic to the organism** (Sec. X)."},
  {q:"What is the primary indication for terbinafine?", lvl:3, opts:["Cryptococcal meningitis in the consolidation phase", "Onychomycosis, meaning nail infections", "Invasive candidiasis with positive blood cultures", "Oropharyngeal thrush in an immunocompromised host"], a:1, r:"**Primary indication: onychomycosis**, meaning **nail infections** (Sec. X)."},
  {q:"What cure rate does a 12-week course of terbinafine achieve in onychomycosis?", lvl:3, opts:["Around 50 percent at best", "Close to 100 percent in every reported series", "Up to 90 percent", "Under 30 percent without surgical nail removal"], a:2, r:"One tablet daily for `12 weeks` achieves a cure rate of up to `90%` (Sec. X)."},
  {q:"Terbinafine is more effective than which two drugs for onychomycosis?", lvl:3, opts:["Griseofulvin and itraconazole", "Fluconazole and posaconazole", "Nystatin and clotrimazole", "Caspofungin and micafungin"], a:0, r:"It is **more effective than griseofulvin or itraconazole** (Sec. X)."},
  {q:"To which class does terbinafine belong?", lvl:3, opts:["The polyene macrolides", "The echinocandins", "The triazoles", "The allylamines"], a:3, r:"It belongs to the **allylamines**, alongside **naftifine** and **amorolfine** (Sec. X)."},
  {q:"What does griseofulvin bind to?", lvl:3, opts:["Keratin in newly forming skin", "Ergosterol in the fungal cell membrane", "Beta one-three glucan in the fungal cell wall", "Fungal ribosomal RNA in the cytoplasm"], a:0, r:"It binds to keratin in newly forming skin, and the binding **involves the microtubules** (Sec. XI)."},
  {q:"How long must griseofulvin be administered?", lvl:3, opts:["3 to 5 days as a short course", "12 weeks exactly, like terbinafine", "6 months before any response can be judged", "2 to 6 weeks"], a:3, r:"It must be administered for `2 to 6 weeks`, to allow **complete replacement of infected keratin** (Sec. XI)."},
  {q:"Why does griseofulvin need that length of course?", lvl:3, opts:["Because the skin must turn over completely while the drug is present", "Because its half-life is so long that steady state is reached only then", "Because resistance emerges rapidly if any shorter course is given", "Because it must first saturate the fungal microtubule pool in the nail"], a:0, r:"The time is how long the skin itself takes to turn over, allowing complete replacement of infected keratin by new, resistant structures (Sec. XI)."},
  {q:"To which class does nystatin belong?", lvl:3, opts:["The allylamines", "The polyene macrolides", "The echinocandins", "The imidazoles"], a:1, r:"Nystatin is a **polyene macrolide much like amphotericin B** (Sec. XII)."},
  {q:"Why is nystatin restricted to topical use?", lvl:3, opts:["It is completely inactive once it reaches the bloodstream", "It is destroyed by plasma esterases within seconds of injection", "It is too toxic for parenteral administration", "It stains the skin and mucous membranes a permanent yellow"], a:2, r:"It is too toxic for parenteral administration and **strictly limited to topical use** (Sec. XII)."},
  {q:"Which presentation of nystatin is used for vaginal candidiasis?", lvl:3, opts:["Suppositories", "Oral swishes swallowed afterwards", "Slow intravenous infusion over four hours", "Intrathecal injection by lumbar puncture"], a:0, r:"**Vaginal candidiasis** is treated with **suppositories** (Sec. XII)."},
  {q:"Which other topical antifungals may be given alongside nystatin?", lvl:3, opts:["Voriconazole and posaconazole", "Caspofungin and micafungin", "Clotrimazole and miconazole", "Flucytosine and griseofulvin"], a:2, r:"Other topical antifungals may also be given, such as clotrimazole and miconazole (Sec. XII)."}
  ]},
  { key:"exam3", label:"Rapid Recall and Integration", items:[
  {q:"Compared with antibacterials, how common is antifungal resistance?", lvl:1, opts:["More common than antibacterial resistance in every class", "Rare, though it can still happen", "Universal after a single course of any systemic antifungal", "Impossible, because fungal targets are structurally invariant"], a:1, r:"Compared with antibiotics, antifungals can rarely have resistance, though it can still happen (Sec. I)."},
  {q:"Which agent is the single best answer when a patient is severe, life-threatening and the infection is fungal?", lvl:1, opts:["Fluconazole given orally at the standard dose", "Griseofulvin given for two to six weeks", "Nystatin applied topically to the affected area", "Amphotericin B"], a:3, r:"Doc's advice: in a severe and life-threatening fungal infection, answer amphotericin B (Sec. II)."},
  {q:"Which yeasts does amphotericin B cover?", lvl:1, opts:["Aspergillus fumigatus and the agents of mucormycosis", "Histoplasma capsulatum and Blastomyces dermatitidis", "Trichophyton and Microsporum dermatophyte species", "Candida albicans and Cryptococcus neoformans"], a:3, r:"The **yeasts** covered are **Candida albicans** and **Cryptococcus neoformans** (Sec. II)."},
  {q:"Which endemic mycoses does amphotericin B cover?", lvl:1, opts:["Histoplasma, Blastomyces and Coccidioides", "Candida albicans and Cryptococcus neoformans only", "Aspergillus fumigatus and the agents of mucormycosis", "Only the dermatophytes causing nail and skin disease"], a:0, r:"The endemic mycoses are Histoplasma capsulatum, **Blastomyces dermatitidis** and **Coccidioides immitis** (Sec. II)."},
  {q:"Which pathogenic molds does amphotericin B cover?", lvl:1, opts:["Candida albicans and Candida lusitaniae together", "Cryptococcus neoformans alone among the molds", "Pseudallescheria boydii, which is highly susceptible", "Aspergillus fumigatus and the agents of mucormycosis"], a:3, r:"The **pathogenic molds** are **Aspergillus fumigatus** and the agents of mucormycosis (Sec. II)."},
  {q:"What takes over from amphotericin B for chronic therapy and relapse prevention?", lvl:1, opts:["The azoles", "The echinocandins given by the intravenous route", "Flucytosine continued as single-agent therapy", "Griseofulvin taken for several months"], a:0, r:"Amphotericin B is later replaced by azoles for chronic therapy and relapse prevention (Sec. II)."},
  {q:"Which pharmacokinetic feature explains why intrathecal amphotericin B is sometimes needed?", lvl:1, opts:["Only 2 to 3 percent of the blood level reaches the cerebrospinal fluid", "The drug is cleared from the blood within fifteen minutes of infusion", "The drug binds so tightly to plasma proteins that none is free", "The drug is destroyed by enzymes in the choroid plexus"], a:0, r:"Only `2 to 3%` of the blood level is reached in cerebrospinal fluid, **occasionally necessitating intrathecal therapy** (Sec. III)."},
  {q:"Why are skin tests considered unreliable in this lecture?", lvl:1, opts:["They test only some forms of reaction", "They require a full 48 hours before the result can be read", "They are invalidated by any premedication with antihistamines", "They are only validated for beta-lactam antibiotics in children"], a:0, r:"Skin tests are not reliable for checking antibiotic allergy, because they test only some forms of reaction (Sec. III)."},
  {q:"What is the clinical result of lipid packaging of amphotericin B?", lvl:1, opts:["Oral bioavailability sufficient to treat systemic fungal disease", "Highly effective fungicidal doses with significantly lower nephrotoxicity", "Activity against organisms with intrinsic resistance to the drug", "Complete elimination of the infusion-related reaction in all patients"], a:1, r:"It permits the administration of highly effective fungicidal doses while significantly lowering cumulative nephrotoxicity (Sec. III)."},
  {q:"Which carrier lipids are used in Abelcet?", lvl:1, opts:["Cholesteryl sulfate alone as the single carrier", "HSPC, DSPG and cholesterol in combination", "DMPC and DMPG", "Sodium desoxycholate as in the conventional preparation"], a:2, r:"**Abelcet**, or **ABLC**, uses carrier lipids **DMPC and DMPG** (Sec. III)."},
  {q:"Which carrier lipid is used in Amphotec?", lvl:1, opts:["DMPC and DMPG in equal proportions", "Sodium desoxycholate forming a colloidal suspension", "Egg phosphatidylcholine with added cholesterol", "Cholesteryl sulfate"], a:3, r:"**Amphotec**, or **ABCD**, uses **cholesteryl sulfate** (Sec. III)."},
  {q:"What is flucytosine chemically?", lvl:1, opts:["A water-soluble pyrimidine analog related to 5-fluorouracil", "An amphoteric polyene macrolide with a large lactone ring", "A cyclic lipopeptide of the echinocandin family", "An allylamine structurally related to terbinafine"], a:0, r:"It is a water-soluble pyrimidine analog related to the chemotherapeutic agent 5-fluorouracil (Sec. VIIIb)."},
  {q:"How does the spectrum of flucytosine compare with that of amphotericin B?", lvl:1, opts:["Essentially identical, since both act on the fungal membrane", "Broader, since flucytosine also covers the agents of mucormycosis", "Broader against molds but narrower against the yeasts", "Much narrower; flucytosine is very narrow and amphotericin B is broadest"], a:3, r:"Its spectrum of action is much narrower than that of amphotericin B: amphotericin B is broadest, flucytosine is very narrow (Sec. VIIIb)."},
  {q:"When do serum concentrations of flucytosine peak after an oral dose?", lvl:1, opts:["6 to 8 hours after the dose is swallowed", "1 to 2 hours", "Within five minutes of ingestion", "Only after three days of continuous dosing"], a:1, r:"Serum concentrations peak `1 to 2 hours` after an oral dose (Sec. VIIIb)."},
  {q:"How is flucytosine removed in a patient on dialysis?", lvl:1, opts:["It is removed by hemodialysis", "It is not removed by any form of dialysis", "It is removed only by peritoneal dialysis, never by hemodialysis", "It is bound so tightly to protein that dialysis has no effect"], a:0, r:"It is eliminated by glomerular filtration and is removed by hemodialysis (Sec. VIIIb)."},
  {q:"Why is flucytosine never used as a single agent?", lvl:1, opts:["Because it has no activity at all when given alone", "Because it cannot be absorbed unless another drug is present", "For its synergy with other agents and to avoid secondary resistance", "Because single-agent use causes immediate bone marrow failure"], a:2, r:"It is not used as a single agent because of its demonstrated synergy with other agents and to avoid the development of secondary resistance (Sec. VIIIb)."},
  {q:"How is resistance to flucytosine thought to arise?", lvl:1, opts:["Through altered metabolism of flucytosine", "Through loss of ergosterol from the fungal cell membrane", "Through thickening of the beta one-three glucan cell wall", "Through enzymatic destruction of the drug in the bloodstream"], a:0, r:"Resistance for this drug is thought to be mediated through altered metabolism of flucytosine (Sec. VIIIb)."},
  {q:"Where do the adverse effects of flucytosine come from?", lvl:1, opts:["Direct binding of the parent drug to human ribosomes", "Pore formation in human cell membranes containing cholesterol", "Metabolism, possibly by intestinal flora, to the toxic compound fluorouracil", "Inhibition of human cytochrome P450 enzymes in the liver"], a:2, r:"Adverse effects result from metabolism, possibly by intestinal flora, to the toxic antineoplastic compound fluorouracil (Sec. VIIIb)."},
  {q:"How well does flucytosine penetrate body fluid compartments?", lvl:1, opts:["Highly protein-bound and excluded from the cerebrospinal fluid", "Confined to the gastrointestinal lumen without systemic absorption", "Distributed only into adipose tissue and the liver", "Poorly protein-bound and penetrating well into all compartments"], a:3, r:"It is poorly protein-bound and penetrates well into all body fluid compartments, including the cerebrospinal fluid (Sec. VIIIb)."},
  {q:"How toxic are the imidazoles applied topically?", lvl:1, opts:["Severely nephrotoxic even when applied only to the skin", "Associated with bone marrow suppression after topical use", "Relatively nontoxic, with minor gastrointestinal upset if given systemically", "Contraindicated in all patients because of hepatic failure risk"], a:2, r:"They are relatively nontoxic when applied topically, characterized by minor gastrointestinal upset if given systemically (Sec. VIIIb)."},
  {q:"In which presentations is clotrimazole applied?", lvl:1, opts:["As a cream or lotion, and as a vaginal cream or suppository", "Only as a shampoo for seborrheic dermatitis of the scalp", "Only as an intravenous infusion for systemic candidiasis", "Only as an oral tablet taken once weekly"], a:0, r:"**Clotrimazole and miconazole** are applied topically as a cream or lotion and as a vaginal cream or suppositories for vulvovaginal candidiasis (Sec. VIIIb)."},
  {q:"Which skin findings suggest cutaneous candidiasis under the breast or armpits?", lvl:1, opts:["Target lesions with a central blister", "Honey-coloured crusting over the whole area", "Satellite lesions", "Annular plaques with central clearing only"], a:2, r:"These areas may present with satellite lesions, which are suggestive of cutaneous candidiasis (Sec. VIIIb)."},
  {q:"What is the most common adverse reaction to the azoles as a class?", lvl:1, opts:["Severe renal tubular acidosis with electrolyte wasting", "Relatively minor gastrointestinal upset", "Bone marrow suppression with pancytopenia", "Histamine release during administration"], a:1, r:"The most common adverse reaction is relatively minor gastrointestinal upset (Sec. VIIIb)."},
  {q:"Which azole has the least effect on hepatic microsomal enzymes?", lvl:1, opts:["Ketoconazole", "Fluconazole", "Voriconazole", "Itraconazole"], a:1, r:"Fluconazole has the least effect of all the azoles on hepatic microsomal enzymes (Sec. VIIIb)."},
  {q:"What carrier molecule does itraconazole use to enhance solubility and bioavailability?", lvl:1, opts:["Sodium desoxycholate as in amphotericin B", "Cholesteryl sulfate forming a disk-shaped particle", "Human serum albumin bound to the drug", "Cyclodextran"], a:3, r:"It utilizes cyclodextran as a carrier molecule to enhance solubility and bioavailability (Sec. VIIIb)."},
  {q:"Which fluconazole-resistant organism does voriconazole crucially cover?", lvl:1, opts:["Candida krusei", "Candida lusitaniae with its intrinsic resistance", "Pseudallescheria boydii, otherwise untreatable", "The agents of mucormycosis"], a:0, r:"Voriconazole has excellent activity against Candida species, crucially covering fluconazole-resistant Candida krusei (Sec. VIIIb)."},
  {q:"In which formulation is posaconazole available according to the trans?", lvl:1, opts:["A liquid oral formulation", "An intramuscular depot injection given monthly", "A medicated shampoo applied twice weekly", "A vaginal suppository used for seven nights"], a:0, r:"Posaconazole is available as a liquid oral formulation (Sec. VIIIb)."},
  {q:"Which drugs are post-kidney transplant patients commonly maintained on?", lvl:1, opts:["Long-term antifungal prophylaxis with fluconazole alone", "Oral amphotericin B to clear gastrointestinal fungi", "Immunosuppressants such as tacrolimus or cyclosporine", "Griseofulvin to protect the skin from dermatophytes"], a:2, r:"Post-kidney transplant patients are commonly maintained on immunosuppressants such as tacrolimus or cyclosporine (Sec. VIIIb)."},
  {q:"What must be done to those immunosuppressants when a cytochrome P450 inhibiting azole is added?", lvl:1, opts:["Increase the dose to overcome the interaction", "Stop them entirely for the whole antifungal course", "Nothing, since azoles do not affect their levels", "Decrease the dose and monitor them"], a:3, r:"We need to decrease the dose of these immunosuppressants and monitor them (Sec. VIIIb)."},
  {q:"What are the primary uses of fluconazole listed in the trans?", lvl:1, opts:["Invasive aspergillosis, mucormycosis and disseminated histoplasmosis in the immunocompromised", "Candidemia in ICU patients with normal white cell counts, mucocutaneous candidiasis, and Coccidioides meningitis", "Onychomycosis of the nails, tinea capitis of the scalp and intertriginous candidiasis of the skin folds", "Routine febrile neutropenia prophylaxis in every single solid organ transplant recipient"], a:1, r:"Primary uses: candidemia in intensive care unit patients with normal white blood cell counts, mucocutaneous candidiasis, and Coccidioides immitis, specifically for meningitis (Sec. VIIIb)."},
  {q:"Which drugs make up induction therapy of cryptococcal meningitis?", lvl:1, opts:["Fluconazole plus flucytosine together", "Voriconazole alone at a high daily dose", "Caspofungin plus micafungin in combination", "Amphotericin B plus flucytosine"], a:3, r:"Induction: amphotericin B plus flucytosine. Consolidation and maintenance: fluconazole (Sec. VIIIb)."},
  {q:"Why is secondary prophylaxis given in cryptococcal meningitis?", lvl:1, opts:["Because relapse is otherwise expected once induction ends", "Because the induction drugs are too toxic to continue", "Because the organism is intrinsically resistant to fluconazole", "Because the cerebrospinal fluid cannot be sampled again"], a:0, r:"Fluconazole is the azole of choice for treatment and secondary prophylaxis of cryptococcal meningitis, because **relapse is otherwise expected once induction ends** (Sec. VIIIb)."},
  {q:"What is unique about fluconazole among the azoles, in one line?", lvl:1, opts:["It is the only azole with significant activity against the agents of mucormycosis and the zygomycetes", "It is the only azole whose absorption requires a high-fat meal taken at the same time", "It is the only heavily renally cleared azole, with the widest therapeutic index and excellent CSF penetration", "It is the only azole available as an intravenous formulation for hospital use"], a:2, r:"Fluconazole dominates the central nervous system and the kidneys: it is the only heavily renally cleared azole and possesses the widest therapeutic index with excellent cerebrospinal fluid penetration (Sec. VIIIb)."},
  {q:"Which structural polysaccharide is unique to the fungal cell wall?", lvl:1, opts:["Ergosterol in the lipid bilayer", "Lanosterol accumulating behind the azole block", "Keratin bound by griseofulvin", "Beta one-three glucan"], a:3, r:"Beta one-three glucan is a structural polysaccharide unique to the fungal cell wall (Sec. IX)."},
  {q:"In practice, how are the three echinocandins used relative to each other?", lvl:1, opts:["Strictly separately, since no two share any clinical indication", "Always in combination, since none works alone", "Only sequentially, one after another in a fixed order", "Interchangeably, with different dosing but a largely shared indication"], a:3, r:"In practice, they are given interchangeably. In terms of dosing, they are different for each drug, but the clinical indication is more likely the same (Sec. IX)."},
  {q:"Which agents are the other allylamines beside terbinafine?", lvl:1, opts:["Clotrimazole and miconazole", "Anidulafungin and micafungin", "Naftifine and amorolfine", "Nystatin and amphotericin B"], a:2, r:"The **allylamines** are **terbinafine**, **naftifine** and **amorolfine** (Sec. I and X)."},
  {q:"What does griseofulvin do to microtubules?", lvl:1, opts:["It stabilizes them so the fungal cell cannot divide at all", "It disrupts them while binding keratin in newly forming skin", "It builds them into the new keratin as a protective scaffold", "It has no effect on microtubules, acting only on ergosterol"], a:1, r:"Griseofulvin binds to keratin in newly forming skin, and the binding **involves the microtubules**, which it **disrupts** (Sec. XI)."},
  {q:"Which drug has a mechanism identical to amphotericin B but is used only topically?", lvl:1, opts:["Clotrimazole", "Nystatin", "Terbinafine", "Caspofungin"], a:1, r:"Nystatin is a polyene macrolide much like amphotericin B, binding **ergosterol** and **forming pores**, but **strictly limited to topical use** (Sec. XII)."},
  {q:"In the class summary table, what is the defining clinical trait of the echinocandins?", lvl:1, opts:["A 12-week course giving a 90 percent cure rate", "Well tolerated, with the 14-day post-blood-culture rule", "A 2 to 6 week delay for tissue turnover", "Systemic toxicity confining them to topical use"], a:1, r:"In **Table No. 7**, the echinocandins are **well tolerated** with the `14 day` post-blood-culture rule (Sec. XIII)."},
  {q:"In the class summary table, what is the cellular target of griseofulvin?", lvl:1, opts:["Beta one-three glucan in the cell wall", "Microtubules and keratin", "Squalene epoxidase in the membrane", "Ergosterol, through membrane pores"], a:1, r:"In Table No. 7, griseofulvin's target is **microtubules and keratin** (Sec. XIII)."},
  {q:"In the class summary table, what is the key clinical indication of nystatin?", lvl:1, opts:["Invasive and systemic Candida and Aspergillus infection", "Onychomycosis of the fingernails and toenails", "Skin and hair infections caused by dermatophytes", "Superficial candida, meaning thrush and vaginal candidiasis"], a:3, r:"In **Table No. 7**, nystatin covers **superficial candida**, meaning thrush and vaginal candidiasis (Sec. XIII)."},
  {q:"Which triazole is matched with the description the brain penetrator for Cryptococcus?", lvl:1, opts:["Voriconazole", "Posaconazole", "Fluconazole", "Isavuconazole"], a:2, r:"**Fluconazole is the brain penetrator for Cryptococcus** (Sec. XV)."},
  {q:"Which triazole is matched with the description the fat-lover?", lvl:1, opts:["Fluconazole, penetrating the brain", "Voriconazole, killing Aspergillus", "Itraconazole, covering the dimorphic fungi", "Posaconazole, covering mucormycosis"], a:3, r:"Posaconazole is the fat-lover, covering mucormycosis (Sec. XV)."},
  {q:"Which triazole is matched with the description the prodrug with no food impact?", lvl:1, opts:["Posaconazole", "Voriconazole", "Isavuconazole", "Ketoconazole"], a:2, r:"Isavuconazole is the prodrug with no food impact (Sec. XV)."},
  {q:"In the post-lecture questions, which drug wears lipid disguises to make it safer?", lvl:1, opts:["Nystatin applied as a topical cream", "Flucytosine taken by mouth", "Amphotericin B", "Caspofungin given intravenously"], a:2, r:"The answer is **amphotericin B** (Sec. XV)."},
  {q:"In the post-lecture questions, which class has generic names always ending in -fungin?", lvl:1, opts:["The allylamines", "The polyene macrolides", "The echinocandins", "The triazoles"], a:2, r:"The answer is **echinocandins**, namely **anidulafungin**, **caspofungin** and **micafungin** (Sec. XV)."},
  {q:"In the post-lecture questions, which pair battles nail and skin infections from the inside out?", lvl:1, opts:["Nystatin and clotrimazole", "Terbinafine and griseofulvin", "Caspofungin and micafungin", "Fluconazole and itraconazole"], a:1, r:"The answer is **terbinafine** and **griseofulvin**, respectively (Sec. XV)."},
  {q:"What does the trans give as the answer to post-lecture question 7?", lvl:1, opts:["The full target map with every class correctly placed", "Nothing; the answer is left blank pending the slide decks", "A single word answer naming amphotericin B", "A table reproducing the fungal coverage matrix"], a:1, r:"The trans prints question 7 with its answer area left blank and the line that it will be replaced once the slide decks are given (Sec. XV)."},
  {q:"Which textbook is cited as the book reference for this module?", lvl:1, opts:["Robbins and Cotran, Pathologic Basis of Disease", "Harrison's Principles of Internal Medicine", "Katzung, Basic and Clinical Pharmacology, 14th edition", "Goodman and Gilman's The Pharmacological Basis of Therapeutics"], a:2, r:"The reference list gives Katzung, B. G. (2017), Basic and Clinical Pharmacology 14th edition (Sec. XV)."}
  ]},
  { key:"cases", label:"Clinical Integration", items:[
  {q:"A 41-year-old man from Phoenix who dug in desert soil two months ago has 3 weeks of headache and fever, neck stiffness, a left abducens palsy, and cerebrospinal fluid showing 290 white cells with 18 percent eosinophils, protein 82 and glucose 24. A white filamentous mold grows from the culture. What is the diagnosis?", lvl:4, opts:["Cryptococcal meningitis with a false negative antigen test", "Tuberculous meningitis despite the negative tuberculin skin test", "Partially treated bacterial meningitis from a resistant pneumococcus", "Coccidioidal meningitis"], a:3, r:"The case is coccidioidal meningitis, caused by Coccidioides immitis, endemic in Phoenix, Arizona (Sec. XIV)."},
  {q:"That same patient has severe disease. What is the most appropriate antifungal?", lvl:4, opts:["Fluconazole given orally at a standard maintenance dose", "Caspofungin by the intravenous route for fourteen days", "Amphotericin B", "Griseofulvin taken daily for two to six weeks"], a:2, r:"If severe: amphotericin B. If mild to moderate: fluconazole (Sec. XIV)."},
  {q:"Had the same patient's coccidioidal meningitis been mild to moderate rather than severe, which drug would be appropriate?", lvl:4, opts:["Amphotericin B deoxycholate at full dose", "Micafungin by continuous infusion", "Terbinafine given once daily by mouth", "Fluconazole"], a:3, r:"If mild to moderate: fluconazole (Sec. XIV)."},
  {q:"Which cerebrospinal fluid finding in that case argued hardest against a bacterial cause before the culture returned?", lvl:4, opts:["The protein of 82 mg per dL, which is only mildly raised", "The glucose of 24 mg per dL, which is low", "The 18 percent eosinophils in the differential", "The total white cell count of 290 cells per microlitre"], a:2, r:"**Eosinophilic meningitis** points to fungal or parasitic causes, not bacteria (Sec. XIV)."},
  {q:"Why were vancomycin and ceftriaxone the empiric choices in that case?", lvl:4, opts:["Both are active against filamentous molds growing in the meninges", "Both have cerebrospinal fluid penetration", "Both are cleared renally and so are safe in meningitis", "Both are given orally and so can be started before admission"], a:1, r:"Vancomycin and ceftriaxone have CSF penetration (Sec. XIV)."},
  {q:"At what interval is ceftriaxone given intravenously when treating meningitis?", lvl:4, opts:["Once every 24 hours as a single daily dose", "Every 6 hours around the clock", "As a single dose repeated only if fever returns", "Every 12 hours"], a:3, r:"Ceftriaxone for CSF penetration: intravenously every 12 hours (Sec. XIV)."},
  {q:"Which other third-generation cephalosporin is an option for meningitis?", lvl:4, opts:["Cefazolin given intravenously every eight hours", "Cefotaxime", "Cefalexin taken orally four times a day", "Ceftaroline reserved for resistant skin infections"], a:1, r:"The other third-generation cephalosporin option for meningitis is cefotaxime (Sec. XIV)."},
  {q:"What are the target vancomycin levels in a severe infection such as meningitis?", lvl:4, opts:["5 to 10 micrograms per mL", "30 to 40 micrograms per mL", "15 to 20 micrograms per mL", "Levels are not monitored in meningitis at all"], a:2, r:"Vancomycin target levels for severe infections such as meningitis are `15 to 20` micrograms per mL (Sec. XIV)."},
  {q:"A patient on amphotericin B develops fever, chills and hypotension 20 minutes into the first infusion. What is the explanation?", lvl:4, opts:["An immunoglobulin E mediated anaphylactic reaction to the drug", "Early septic shock from the underlying fungal infection worsening", "An acute haemolytic reaction to the desoxycholate carrier", "An infusion-related reaction, not an allergy"], a:3, r:"It is not an allergic reaction; it is an effect of the infusion of amphotericin B (Sec. III)."},
  {q:"How should that infusion reaction be managed?", lvl:4, opts:["Stop amphotericin B permanently and label the patient allergic", "Give a bolus of intravenous fluids and double the infusion rate", "Switch immediately to oral amphotericin B at the same dose", "Slow the infusion rate or decrease the daily dose and premedicate"], a:3, r:"Ameliorate by slowing the infusion rate or decreasing the daily dose, with **premedication** (Sec. III)."},
  {q:"A patient three weeks into amphotericin B has a potassium of 2.8 and a magnesium below the reference range with a non-anion-gap acidosis. What is happening?", lvl:4, opts:["An infusion-related reaction that will settle with a slower rate", "Flucytosine-induced bone marrow toxicity affecting the kidney", "Renal tubular acidosis from cumulative amphotericin B toxicity", "Dehydration alone, with no drug toxicity involved"], a:2, r:"Cumulative toxicity presents as **renal tubular acidosis** with severe potassium and magnesium wasting (Sec. III)."},
  {q:"Which part of that patient's renal injury can be expected to recover?", lvl:4, opts:["The direct renal tubular cellular injury, over several months", "Neither component, since all amphotericin B nephrotoxicity is permanent", "The decreased renal perfusion component, with active hydration", "Both components recover fully once the drug is stopped"], a:2, r:"The **reversible** part is **decreased renal perfusion**, reversible upon modification of therapy or active hydration; the tubular injury is **irreversible** (Sec. III)."},
  {q:"A patient with newly diagnosed cryptococcal meningitis is started on induction therapy. Which lipid formulation is the first agent of choice?", lvl:4, opts:["Amphotec, the disk-shaped colloidal dispersion", "Abelcet, the ribbon-shaped lipid complex", "The plain desoxycholate colloidal suspension", "Ambisome, the liposomal spherical formulation"], a:3, r:"Ambisome is the first agent of choice, especially for cryptococcal meningitis (Sec. III)."},
  {q:"Which drug is combined with amphotericin B in the induction phase of cryptococcal meningitis?", lvl:4, opts:["Caspofungin given intravenously once daily", "Flucytosine", "Terbinafine taken orally once daily", "Griseofulvin taken for two to six weeks"], a:1, r:"**Flucytosine** is the **partner drug for meningitis**, given alongside amphotericin B in **induction** (Sec. IV)."},
  {q:"That patient on flucytosine develops a falling white cell count and platelet count. What is the mechanism?", lvl:4, opts:["Direct renal tubular injury reducing erythropoietin production", "Histamine release from mast cells during the infusion", "Bone marrow toxicity from 5-fluorouracil produced inside the body", "Microtubule disruption in the marrow by griseofulvin"], a:2, r:"Flucytosine is **converted to 5-fluorouracil** and causes bone marrow toxicity with anemia, leukopenia and thrombocytopenia (Sec. IV)."},
  {q:"A patient on fluconazole for cryptococcal meningitis has a creatinine clearance of 25 mL per minute. What must be done?", lvl:4, opts:["Leave the dose unchanged, since fluconazole is cleared hepatically", "Adjust the fluconazole dose, since it is cleared renally", "Switch to itraconazole, which penetrates the cerebrospinal fluid better", "Stop all azoles and continue amphotericin B indefinitely"], a:1, r:"**Fluconazole** is cleared **renally**, so the dose is adjusted in renal impairment (Sec. VI and VII)."},
  {q:"A man on itraconazole for histoplasmosis is started on omeprazole for reflux. What is the consequence?", lvl:4, opts:["Itraconazole absorption falls because gastric pH rises", "Itraconazole levels rise because omeprazole inhibits its metabolism", "Nothing, since itraconazole absorption is independent of gastric pH", "Itraconazole begins to penetrate the cerebrospinal fluid"], a:0, r:"Absorption is decreased by drugs that raise gastric pH, including **proton pump inhibitors** (Sec. VII)."},
  {q:"A patient on itraconazole is also receiving rifampin for tuberculosis. What happens to the itraconazole?", lvl:4, opts:["Its levels rise sharply because rifampin inhibits its clearance", "Its bioavailability is cut because rifampin induces its metabolism", "Its spectrum narrows to exclude the dimorphic fungi", "Nothing, because the two drugs do not interact"], a:1, r:"Bioavailability is cut by the rifamycins, which **induce its metabolism** (Sec. VII)."},
  {q:"A neutropenic patient with proven invasive aspergillosis is also on cyclosporine after transplant. Voriconazole is chosen. What must be done?", lvl:4, opts:["Increase the cyclosporine dose, since voriconazole induces its clearance", "Stop the cyclosporine entirely for the whole voriconazole course", "Reduce the cyclosporine dose, since voriconazole inhibits CYP3A4", "Nothing, since voriconazole has no effect on cyclosporine levels"], a:2, r:"Voriconazole is a **major cytochrome P450 3A4 inhibitor**, requiring dose reduction of cyclosporine, tacrolimus and the statins (Sec. VII)."},
  {q:"A leukemia patient on chemotherapy develops rhino-orbital mucormycosis. Which azole covers it?", lvl:4, opts:["Fluconazole at a high daily dose", "Itraconazole given intravenously", "Ketoconazole applied as a cream", "Posaconazole"], a:3, r:"Posaconazole is the only azole with significant activity against the agents of mucormycosis (Sec. VIII)."},
  {q:"That patient is barely eating. How does this affect the posaconazole?", lvl:4, opts:["Absorption improves, because an empty stomach favours the drug", "Absorption suffers, because it is improved by high-fat meals", "Absorption is unaffected, since the drug is food independent", "Absorption rises only if a proton pump inhibitor is added"], a:1, r:"Posaconazole absorption is dramatically improved by high-fat meals (Sec. VIII)."},
  {q:"A patient with invasive aspergillosis cannot reliably take food with medication. Which newer triazole suits them best?", lvl:4, opts:["Isavuconazole, whose absorption is food independent", "Posaconazole, which needs high-fat meals for absorption", "Itraconazole, which needs food and acid conditions", "Ketoconazole, which is now used only topically"], a:0, r:"With isavuconazole, food does not significantly impact the oral absorption (Sec. VIII)."},
  {q:"A patient with candidemia has a last positive blood culture on day 3 of micafungin. When can therapy stop at the earliest?", lvl:4, opts:["On day 7 counted from the first positive culture", "As soon as the fever has settled for 48 hours", "At least 14 days after that last positive culture", "After a single negative repeat blood culture"], a:2, r:"Candidemia must be treated for at least 14 days after the last positive blood culture (Sec. IX)."},
  {q:"A transplant patient on cyclosporine is started on caspofungin and the liver enzymes rise. What is the explanation?", lvl:4, opts:["Caspofungin causes direct hepatocellular necrosis on its own", "Cyclosporine levels have fallen and rejection has begun", "Caspofungin with cyclosporine elevates liver enzymes", "The echinocandin has triggered histamine release in the liver"], a:2, r:"**Caspofungin, when co-administered with cyclosporine**, causes **elevated liver enzymes** (Sec. IX)."},
  {q:"A patient on micafungin for candidemia is also taking nifedipine. What should be anticipated?", lvl:4, opts:["Nifedipine levels fall because micafungin induces its clearance", "Micafungin loses its activity against Candida species", "Nifedipine levels rise because micafungin alters drug metabolism", "Nifedipine blocks the echinocandin from reaching the cell wall"], a:2, r:"Micafungin alters drug metabolism, increasing levels of **nifedipine, cyclosporine and sirolimus** (Sec. IX)."},
  {q:"A patient flushes and itches minutes into an echinocandin infusion. Which agent is most likely responsible?", lvl:4, opts:["Caspofungin, through elevation of the liver enzymes", "Micafungin, through altered metabolism of other drugs", "None, since echinocandins cause no infusion effects at all", "Anidulafungin, through histamine release during infusion"], a:3, r:"**Anidulafungin triggers histamine release during intravenous infusion** (Sec. IX)."},
  {q:"A healthy adult has thickened, discoloured toenails with a confirmed dermatophyte. Which drug and course is most effective?", lvl:4, opts:["Griseofulvin, taken daily for two to six weeks", "Nystatin, applied as a powder twice daily", "Terbinafine, one tablet daily for 12 weeks", "Fluconazole, given as a single weekly dose for a month"], a:2, r:"**Terbinafine** for **onychomycosis** is one tablet daily for `12 weeks`, **more effective than griseofulvin or itraconazole** (Sec. X)."},
  {q:"A child with tinea capitis is prescribed griseofulvin. Why must the course run for weeks rather than days?", lvl:4, opts:["The drug accumulates slowly in the fungal cell wall over several weeks", "Resistance would otherwise develop within the first few days of therapy", "The infected keratin must be completely replaced by new resistant structures", "The drug must first be converted to its active metabolite in the skin"], a:2, r:"The course runs **2 to 6 weeks** to allow complete replacement of infected keratin by new, resistant structures (Sec. XI)."},
  {q:"An infant has white plaques on the buccal mucosa that scrape off. Which drug and route fits best?", lvl:4, opts:["Amphotericin B by slow intravenous infusion", "Caspofungin by the intravenous route", "Nystatin as an oral swish", "Terbinafine as a daily tablet"], a:2, r:"Nystatin treats **oropharyngeal thrush** with **oral swishes** (Sec. XII)."},
  {q:"Why is that infant not given intravenous nystatin instead?", lvl:4, opts:["It has no activity against Candida when given by vein", "It is destroyed by plasma enzymes before reaching the mucosa", "It has no licensed intravenous formulation anywhere in the world", "It is too toxic for parenteral administration"], a:3, r:"Nystatin is too toxic for parenteral administration and **strictly limited to topical use** (Sec. XII)."},
  {q:"A patient with candidemia grows Candida krusei. Which drug should NOT be relied on?", lvl:4, opts:["Caspofungin, which covers Candida species well", "Voriconazole, which covers Candida krusei", "Fluconazole, to which Candida krusei is resistant", "Amphotericin B, which has the broadest spectrum"], a:2, r:"In the **coverage matrix**, **Candida krusei** is **resistant** to **fluconazole**, and resistance is also listed in the fluconazole profile (Sec. VI and VII)."},
  {q:"A patient grows Candida lusitaniae from blood. Which agent is predictably ineffective?", lvl:4, opts:["Caspofungin, because echinocandins miss all Candida species", "Fluconazole, because all Candida species resist it", "Flucytosine, because it never reaches the bloodstream", "Amphotericin B, because of intrinsic resistance"], a:3, r:"**Candida lusitaniae** shows **intrinsic amphotericin B resistance** (Sec. II)."}
  ]}
  ],
  match: [
   {key:"m1", label:"Drug to cellular target", pairs:[
     ["Amphotericin B","Ergosterol in the fungal cell membrane"],
     ["Echinocandins","Beta one-three glucan in the fungal cell wall"],
     ["Azoles","Fungal cytochrome P450 14-alpha-demethylase"],
     ["Terbinafine","Squalene epoxidase"],
     ["Griseofulvin","Microtubules and newly forming keratin"],
     ["Flucytosine","DNA and RNA synthesis"],
     ["Nystatin","Ergosterol, forming membrane pores"]
   ]},
   {key:"m2", label:"Triazole to its clinical superpower", pairs:[
     ["Fluconazole","The brain penetrator for Cryptococcus"],
     ["Voriconazole","The Aspergillus killer"],
     ["Posaconazole","The fat-lover, covering mucormycosis"],
     ["Isavuconazole","The prodrug with no food impact"],
     ["Itraconazole","The dimorphic fungi specialist"]
   ]},
   {key:"m3", label:"Lipid formulation to its particle shape", pairs:[
     ["Ambisome, L-AMB","Sphere, a unilaminar liposome"],
     ["Amphotec, ABCD","Disk"],
     ["Abelcet, ABLC","Ribbon"]
   ]},
   {key:"m4", label:"Amphotericin B route to its indication", pairs:[
     ["Slow intravenous infusion","Severe systemic fungal disease"],
     ["Intrathecal therapy","Fungal central nervous system infection unresponsive to other agents"],
     ["Topical drops or subconjunctival injection","Mycotic corneal ulcers and keratitis"],
     ["Direct local injection by arthrocentesis","Fungal arthritis"],
     ["Bladder irrigation","Candiduria"]
   ]},
   {key:"m5", label:"Echinocandin to its distinguishing indication or effect", pairs:[
     ["Caspofungin","Empiric therapy in febrile neutropenia, and salvage in aspergillosis"],
     ["Micafungin","Prophylaxis in bone marrow transplant patients"],
     ["Anidulafungin","Esophageal candidiasis, with histamine release on infusion"]
   ]},
   {key:"m6", label:"Superlative to its drug", pairs:[
     ["Broadest spectrum in totality","Amphotericin B"],
     ["Broadest spectrum among the azoles","Posaconazole"],
     ["Widest therapeutic index","Fluconazole"],
     ["First oral azole introduced","Ketoconazole"],
     ["Newest triazole, given as a prodrug","Isavuconazole"]
   ]},
   {key:"m7", label:"Flucytosine step to its consequence", pairs:[
     ["Cytosine permease","Uptake of the drug into the fungal cell"],
     ["5-fluorouracil","The first intracellular conversion product"],
     ["FdUMP","Inhibition of DNA synthesis"],
     ["FUTP","Incorporation into fungal RNA, disrupting protein synthesis"]
   ]},
   {key:"m8", label:"Course length to its drug", pairs:[
     ["12 weeks of daily tablets","Terbinafine for onychomycosis"],
     ["2 to 6 weeks for keratin turnover","Griseofulvin"],
     ["At least 14 days after the last positive blood culture","Echinocandin therapy of candidemia"],
     ["Induction, consolidation, then maintenance","Cryptococcal meningitis"]
   ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m13", value:{title:"M13 Summary Tables", tables:[
 {title:"Antifungal classes by target", head:["Target","Class","Agents"], rows:[
  ["**Fungal cell wall**","**Echinocandins**","**Anidulafungin**, **caspofungin**, **micafungin**"],
  ["Fungal cell membrane, ergosterol","**Polyenes**","**Amphotericin B**, **nystatin**"],
  ["Ergosterol synthesis, 14-alpha-demethylase","**Azoles**","**Imidazoles** and **triazoles**"],
  ["Ergosterol synthesis, squalene epoxidase","**Allylamines**","**Terbinafine**, **naftifine**, **amorolfine**"],
  ["**Microtubules and keratin**","**Griseofulvin**","**Griseofulvin**"],
  ["**DNA and RNA synthesis**","**Antimetabolite**","**Flucytosine**"]
 ]},
 {title:"Amphotericin B at a glance", head:["Field","Detail"], rows:[
  ["**Class**","**Amphoteric polyene macrolide**"],
  ["**Preparation**","Colloidal suspension with sodium desoxycholate"],
  ["**Mechanism**","Binds ergosterol and forms pores, leaking **potassium and magnesium**"],
  ["**Dose**","`0.5 to 1 mg/kg` by **slow intravenous infusion**"],
  ["CSF penetration","`2 to 3%` of the blood level"],
  ["**Dose adjustment**","**No dose adjustment is required** in renal or hepatic impairment"]
 ]},
 {title:"Amphotericin B toxicity", head:["Type","Features","Management"], rows:[
  ["**Infusion-related**","**Fever**, **chills**, **muscle spasms**, **vomiting**, **headache**, **hypotension**","`1 mg` test dose, slower infusion, lower daily dose, premedicate with **antipyretics**, **antihistamines**, **meperidine** or **corticosteroids**"],
  ["Cumulative renal, reversible","**Decreased renal perfusion**, a **prerenal failure**","**Active hydration** and **modification of therapy**"],
  ["Cumulative renal, irreversible","Direct renal tubular cellular injury, **renal tubular acidosis**, potassium and magnesium wasting","Meticulous monitoring of renal function and electrolyte panels"]
 ]},
 {title:"Lipid formulations of amphotericin B", head:["Brand","Abbreviation","Shape","Note"], rows:[
  ["**Ambisome**","**L-AMB**","**Sphere**","**First agent of choice**"],
  ["**Amphotec**","**ABCD**","**Disk**","Carrier lipid **cholesteryl sulfate**"],
  ["**Abelcet**","**ABLC**","**Ribbon**","Carrier lipids **DMPC and DMPG**"]
 ]},
 {title:"Flucytosine", head:["Field","Detail"], rows:[
  ["Uptake","**Cytosine permease**"],
  ["Activation","To **5-fluorouracil**, then **FdUMP** and **FUTP**"],
  ["Effect of FdUMP","**Inhibits DNA synthesis**"],
  ["Effect of FUTP","Incorporated into fungal RNA and disrupts protein synthesis"],
  ["**Absorption**","More than `90%` absorbed orally"],
  ["**Clearance**","**Renal**, so the **dose must be adjusted in renal impairment**"],
  ["**Toxicity**","**Bone marrow toxicity** and **toxic enterocolitis**"]
 ]},
 {title:"Imidazoles versus triazoles", head:["Feature","Imidazoles","Triazoles"], rows:[
  ["Ring nitrogens","**Two nitrogen atoms**","**Three nitrogen atoms**"],
  ["**Route**","**Mostly topical**","**Mostly systemic**"],
  ["**Selectivity**","**Less selective for fungal cytochrome P450**","**More selective**"],
  ["**Examples**","**Ketoconazole**, **clotrimazole**, **miconazole**","**Itraconazole**, **fluconazole**, **voriconazole**, **posaconazole**, **isavuconazole**"]
 ]},
 {title:"Systemic azole pharmacokinetics", head:["Drug","Half-life","Clearance","Formulations"], rows:[
  ["**Ketoconazole**","`7 to 10 hours`","**Hepatic**","**Oral**"],
  ["**Itraconazole**","`24 to 42 hours`","**Hepatic**","**Oral** and **intravenous**"],
  ["**Fluconazole**","`22 to 31 hours`","**Renal**","**Oral** and **intravenous**"],
  ["**Voriconazole**","`6 hours`","**Hepatic**","**Oral** and **intravenous**"],
  ["**Posaconazole**","`25 hours`","**Hepatic**","**Oral**"]
 ]},
 {title:"Triazole clinical niches", head:["Drug","Niche","Catch"], rows:[
  ["**Itraconazole**","**Dimorphic fungi**: **Histoplasma**, **Blastomyces**, **Sporothrix**","Requires food and an acidic gastric environment; does not enter the cerebrospinal fluid"],
  ["**Fluconazole**","**Cryptococcal meningitis**, consolidation and maintenance","Resistance in Candida glabrata, Candida krusei and Candida auris"],
  ["**Voriconazole**","**Invasive aspergillosis**","**Major cytochrome P450 3A4 inhibitor**"],
  ["**Posaconazole**","**Mucormycosis** and salvage in invasive aspergillosis","Absorption improved by high-fat meals"],
  ["**Isavuconazole**","**Invasive aspergillosis** and **mucormycosis**","Not with strong 3A4 inhibitors or inducers"]
 ]},
 {title:"Echinocandins", head:["Drug","Indication","Distinguishing effect"], rows:[
  ["**Caspofungin**","**Disseminated and mucocutaneous candidal infections**, **empiric antifungal therapy during febrile neutropenia**","**Elevated liver enzymes** with **cyclosporine**"],
  ["**Micafungin**","**Mucocutaneous candidiasis and candidemia**, prophylaxis in bone marrow transplant patients","Raises **nifedipine, cyclosporine and sirolimus** levels"],
  ["**Anidulafungin**","**Esophageal candidiasis** and **invasive candidiasis including candidemia**","**Histamine release during intravenous infusion**"]
 ]},
 {title:"Terbinafine, griseofulvin and nystatin", head:["Drug","Target","Indication","Defining trait"], rows:[
  ["**Terbinafine**","**Squalene epoxidase**","**Onychomycosis**","`12 weeks` for a `90%` cure rate"],
  ["**Griseofulvin**","**Microtubules and keratin**","**Skin and hair infections**","`2 to 6 weeks` for tissue turnover"],
  ["**Nystatin**","**Ergosterol**, forming pores","**Oropharyngeal thrush**, **vaginal candidiasis**, **intertriginous candidal infections**","**Too toxic for parenteral administration**"]
 ]},
 {title:"Fungal coverage matrix", head:["Pathogen","Drug of choice among the triazoles"], rows:[
  ["**Cryptococcus**","**Fluconazole**"],
  ["**Dimorphic fungi**","**Itraconazole**"],
  ["**Aspergillus**","**Voriconazole**"],
  ["**Mucor**","**Posaconazole** or **isavuconazole**"],
  ["**Candida krusei**","Anything but **fluconazole**, to which it is **resistant**"]
 ]},
 {title:"Doc's superlatives and the case", head:["Point","Answer"], rows:[
  ["**Broadest spectrum in totality**","**Amphotericin B**"],
  ["**Broadest spectrum among the azoles**","**Posaconazole**"],
  ["**Widest therapeutic index**","**Fluconazole**"],
  ["Batch 2028 case diagnosis","**Coccidioidal meningitis** from **Coccidioides immitis**"],
  ["Treatment if severe","**Amphotericin B**"],
  ["Treatment if mild to moderate","**Fluconazole**"],
  ["Vancomycin target in meningitis","`15 to 20` micrograms per mL"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
