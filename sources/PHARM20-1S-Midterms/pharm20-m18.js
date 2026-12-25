// PHARM20 Midterms M18 Antihelmintic Agents
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m18", short: "M18 · Antihelmintic Agents",
  meta: "Module 18 · Dr. Reighner Manuel · September 9, 2026",
  look: "vivid", sections: [

  {id:"m18-s1", num:"I", title:"Antihelmintic Drugs: The Five-Question Framework", look:"plain", blocks:[
    {t:"note", label:"Source note", text:"The reference list reads: notes from the discussion by Dr. Reighner Manuel. The trans legend maps the brain icon to Must Know {MK}, the notepad icon to Old Transes {OT}, the book icon to Book {BK}, and the star to Highlighted {HL}."},
    {t:"prose", text:"An **antihelmintic** (also written anthelmintic) is a drug that kills or expels parasitic worms. Because worms are **multicellular eukaryotes** with muscles, nerves, ion channels and in some cases a complete gut, they are biologically far closer to us than bacteria are, so every useful drug has to exploit some feature the worm has and we do not. The trans opens by giving a framework of five questions to ask before choosing any agent."},
    {t:"key", label:"5 Questions of the Pharmacologic Framework", items:[
      "**WORM** · What worm are we treating?",
      "**STAGE** · What stage of the worm are we treating?",
      "**LOCATION** · Where is the worm located?",
      "**TARGET** · What pharmacologic target are we trying to exploit?",
      "**DRUG** · Will the drug be effective?"
    ]},
    {t:"prose", text:"**Selective toxicity** is the principle underneath all five. For an antihelmintic drug to be effective it must exploit a feature of the parasite that is **either different from the human counterpart**, and it must reach a concentration that damages the parasite but will not damage the host."},
    {t:"table", title:"The Lecturer's Asides, Translated", head:["As said in the trans","What it means"], rows:[
      ["Ivermectin: popular due to COVID-19","Ivermectin became widely known during the pandemic, which is why it is flagged here"],
      ["Di lang kailangan ng nutrients. Kailangan gumagalaw din sila basically","The worm does not only need nutrients, it also has to keep moving"],
      ["Since may muscle at may signaling, parang tao, meron din siyang neuromuscular junction (physiological concept)","Because it has muscle and signaling like a person does, it also has a neuromuscular junction"],
      ["Kapag gusto mo outside the intestine, maganda dapat yung systemic absorption ng drug","If you want to reach outside the intestine, the drug needs good systemic absorption"],
      ["So maraming functions yung kaya niya i-alter when it comes to your parasite","So there are many functions it can alter in the parasite"]
    ], caption:"The trans is written partly in Taglish; these are the lecturer's own asides."},
    {t:"table", title:"Spelling in the Trans", head:["As written","Standard form"], rows:[
      ["Benzomidazole","Benzimidazole"],
      ["Strongyloided stercoralis","Strongyloides stercoralis"],
      ["Moxidectine","Moxidectin"],
      ["filiriasis","filariasis"],
      ["microfilial","microfilarial"],
      ["bactenal 30S ribatomal subunit","bacterial 30S ribosomal subunit"],
      ["aminoaccyl-tRNA","aminoacyl-tRNA"],
      ["Mazzoti-type reactions","Mazzotti-type reactions"],
      ["Synthethic","Synthetic"],
      ["ligan-gated","ligand-gated"]
    ], caption:"Kept as the trans writes them, with the standard spelling beside each."}
  ]},

  {id:"m18-s2", num:"II", title:"Why Do Worms Matter?", look:"plain", blocks:[
    {t:"key", label:"The global burden", items:[
      "Helminth infections remain **one of the common infections worldwide**.",
      "WHO estimates about **1.5 billion people** are infected, roughly 24% of the world's population.",
      "These infections affect communities with **poor sanitation**, limited access to clean water, limited access to healthcare, and **people with socioeconomic disadvantages**.",
      "In 2024 alone, more than **883 million children** worldwide were living in areas which require them to receive preventive treatment for soil-transmitted helminth infection."
    ]},
    {t:"key", label:"The Philippine picture", items:[
      "A study among school children in **Laguna** found **1 in every 4** school children had at least 1 soil-transmitted helminth infection.",
      "The most common infections were **ascariasis and trichuris**.",
      "Several Philippine studies say prevalence of soil-transmitted helminth infections is **higher than 23%**."
    ]},
    {t:"prose", text:"Why these infections matter: particularly in children, chronic or heavy helminth infections can contribute to malnutrition, anemia, and growth and development, leading to **poor school performance**. Antihelminthic agents are therefore not only used to treat infected patients, but are also part of preventive therapy at the population level."},
    {t:"figure", slot:"m18-f1", num:"Figure No. 1", caption:"Deworming Advisories and PubMats."},
    {t:"key", label:"Preventive chemotherapy", items:[
      "Because of the burden of soil-transmitted helminths, WHO recommends preventive chemotherapy for children in areas where prevalence exceeds 20%, including the Philippines.",
      "The goal is **not to eradicate every infection** but to reduce worm burden, prevent morbidity, and control infection at the population level.",
      "In the Philippines this runs through the Department of Health's **National Deworming Program**, known as **Oplan Goodbye Bulate**.",
      "It is a **school- and community-based** deworming activity with the Department of Education (DepEd) and local government units, usually carried out **every January and July**, using **albendazole**."
    ]},
    {t:"note", label:"The Cavite case", text:"The National Deworming Program faced controversy after an 8-year-old child in Cavite died following a school-based deworming activity, although investigations were ongoing. A drug taken before an adverse event is not automatically the cause: temporal relationship and possible confounding factors must be considered. Albendazole has been used for nearly three decades, is WHO-recommended, generally safe, and well tolerated."}
  ]},

  {id:"m18-s3", num:"III", title:"Helminths: What They Are", look:"plain", blocks:[
    {t:"prose", text:"**Helminths** are basically **parasitic worms**. They are **invertebrates** with elongated, flat, or round bodies, and they develop through three stages: **egg**, **larval (juvenile)** and **adult (mature)**."},
    {t:"prose", text:"They are **multicellular, eukaryotic organisms**, which makes them fundamentally different from the microorganisms covered earlier (bacteria, protozoa). Pharmacologically this difference matters. A bacterium gives us targets such as **bacterial ribosomes, cell wall, peptidoglycan synthesis**. Helminths are different as they are much closer to us biologically: they have muscles, nerves, ion channels, proteins, metabolic pathways, and a complete gastrointestinal tract."},
    {t:"key", label:"Medically important helminths", items:[
      "**Nematodes** (Roundworms)",
      "**Platyhelminths** (Flatworms), divided into **Cestodes** (Tapeworms) and **Trematodes** (Flukes)"
    ]},
    {t:"prose", text:"Helminths differ substantially not by shape, but by their body cavity, digestive tract, muscles, and reproductive system. These differences help explain which drugs are best used against them."},
    {t:"figure", slot:"m18-f2", num:"Figure No. 2", caption:"Helminths Classification."}
  ]},

  {id:"m18-s4", num:"IV", title:"Nematodes (Roundworms)", look:"plain", blocks:[
    {t:"figrow", figs:[
      {slot:"m18-n1", caption:"Adult appearance: Ascaris lumbricoides."},
      {slot:"m18-n2", caption:"Cross-section of a nematode: cuticle, longitudinal muscle, pseudocoelom, intestine."}
    ]},
    {t:"table", title:"Nematodes (Roundworms)", head:["Feature","Nematodes"], rows:[
      ["Body form","Elongated, cylindrical, unsegmented. Round in cross-section"],
      ["Gastrointestinal tract","**Complete** (mouth to esophagus to intestine to anus)"],
      ["Body covering","Tough **cuticle**"],
      ["Body cavity","**Pseudocoelom**"],
      ["Musculature","Predominantly **longitudinal** (uses a hydrostatic skeleton)"],
      ["Reproductive system","Usually **dioecious** (separate male and female). Female often larger"],
      ["Life cycle","Egg to larva to adult"],
      ["Infective stages for humans","Ingestion of embryonated eggs (Ascaris, Trichuris); skin penetration by larvae (hookworms, Strongyloides); arthropod vector carrying larvae (filariae)"],
      ["Usual adult location","Mainly intestinal lumen. Some in tissues (filariae in lymphatics or subcutaneous tissue). Microfilariae in blood or skin"],
      ["Common examples","Ascaris lumbricoides, Trichuris trichiura, Enterobius vermicularis, hookworms (Ancylostoma, Necator), Strongyloides stercoralis, Wuchereria bancrofti"],
      ["Key pharmacologic considerations","Targets include **neuromuscular transmission, energy metabolism, and microtubules**. Drugs may be adulticidal, larvicidal, ovicidal, or microfilaricidal"]
    ], caption:"Typed out in full from the trans's comparison table."},
    {t:"prose", text:"Nematodes have a complete GI tract and a well-developed neuromuscular system, which is exactly why the neuromuscular nematocides work on them. **Wuchereria bancrofti** causes **filariasis (elephantiasis)**, and **Onchocerca volvulus** causes **onchocerciasis**."}
  ]},

  {id:"m18-s5", num:"V", title:"Trematodes (Flukes)", look:"plain", blocks:[
    {t:"figrow", figs:[
      {slot:"m18-t1", caption:"Adult appearance: Fasciola hepatica."},
      {slot:"m18-t2", caption:"Trematode, ventral view: oral sucker, pharynx, intestinal ceca (no anus), ventral sucker."}
    ]},
    {t:"table", title:"Trematodes (Flukes)", head:["Feature","Trematodes"], rows:[
      ["Body form","Flattened, **leaf-shaped**, unsegmented"],
      ["Gastrointestinal tract","**Incomplete** (mouth to pharynx to intestinal ceca; no anus)"],
      ["Body covering","**Tegument** (nutrient uptake and immune evasion)"],
      ["Body cavity","**Acoelomate** (no body cavity)"],
      ["Musculature","Circular and longitudinal. Used for movement and attachment"],
      ["Reproductive system","Usually **hermaphroditic**. Exception: **Schistosoma** is dioecious"],
      ["Life cycle","Egg to miracidium to snail to cercaria to (often metacercaria) to adult"],
      ["Infective stages for humans","Skin penetration by **cercaria** (Schistosoma); ingestion of **metacercaria** (Fasciola, Paragonimus)"],
      ["Usual adult location","Species-dependent: venous circulation (Schistosoma), biliary tree (Fasciola), lungs (Paragonimus)"],
      ["Common examples","Fasciola hepatica, Paragonimus westermani, Schistosoma species"],
      ["Key pharmacologic considerations","Drugs often target **tegument, calcium handling, or energy metabolism**"]
    ], caption:"Typed out in full from the trans's comparison table."},
    {t:"prose", text:"The trans summarizes trematodes as flattened, segmented worms with an incomplete GI tract and a metabolically active tegument, noting that **schistosomiasis may live in the venous circulation** and that flukes may live in various tissues such as the biliary tract and lungs. Their life cycle needs an intermediate host, such as a snail, to mature eventually."},
    {t:"note", label:"Source note", text:"The trans's summary line calls trematodes segmented, while its own comparison table correctly lists them as unsegmented. Segmentation belongs to the cestodes."}
  ]},

  {id:"m18-s6", num:"VI", title:"Cestodes (Tapeworms)", look:"plain", blocks:[
    {t:"figrow", figs:[
      {slot:"m18-c1", caption:"Adult appearance: Taenia saginata, with the scolex close up."},
      {slot:"m18-c2", caption:"Cestode anterior end: scolex with suckers and hooks, neck, proglottids."}
    ]},
    {t:"table", title:"Cestodes (Tapeworms)", head:["Feature","Cestodes"], rows:[
      ["Body form","Flattened, **ribbon-like, segmented**"],
      ["Gastrointestinal tract","**Absent** (no mouth, no intestine, no anus)"],
      ["Body covering","**Tegument** (absorbs nutrients from the host)"],
      ["Body cavity","**Acoelomate** (no body cavity)"],
      ["Musculature","Circular and longitudinal. Used for movement"],
      ["Reproductive system","Usually **hermaphroditic** (each proglottid has male and female organs)"],
      ["Life cycle","Egg to larval form (cysticercus, hydatid) to adult"],
      ["Infective stages for humans","Ingestion of **larval cysts in undercooked meat** (Taenia); ingestion of **eggs** (Echinococcus, and T. solium causing cysticercosis)"],
      ["Usual adult location","Intestinal lumen (adult tapeworms). Tissue cysts (cysticerci in CNS, hydatid cysts in liver or lung)"],
      ["Common examples","Taenia saginata, Taenia solium, Echinococcus granulosus"],
      ["Key pharmacologic considerations","Drugs act on **tegument and metabolic pathways**. Often effective against adult intestinal forms; tissue larvae may require different agents"]
    ], caption:"Typed out in full from the trans's comparison table."},
    {t:"key", label:"Why the stage matters for T. solium {MK}", items:[
      "Ingestion of larval cysts in undercooked pork gives **adult worms in the intestines**, which is intestinal taeniasis.",
      "**Ingestion of eggs** lets the larva deposit in the brain, which is **cysticercosis**."
    ]}
  ]},

  {id:"m18-s7", num:"VII", title:"Stage-Directed Activity", look:"plain", blocks:[
    {t:"prose", text:"Nematode development runs **egg to larva to adult**. These stages are **not pharmacologically equivalent**, because a given drug may act on only some of them."},
    {t:"key", label:"The four stage-directed terms", items:[
      "**Ovicidal** · attacks an egg",
      "**Larvicidal** · targets larvae",
      "**Adulticidal** · targets adults",
      "**Microfilaricidal** · targets tissue nematodes (filariae)"
    ]},
    {t:"checks", title:"The framework applied", items:[
      {k:"WORM", v:"Nematode, trematode or cestode, which decides the drug class."},
      {k:"STAGE", v:"Egg, larva, adult or microfilaria, which decides whether the drug will clear the infection or only part of it."},
      {k:"LOCATION", v:"Lumen or tissue, which decides whether a poorly absorbed drug will do."},
      {k:"TARGET", v:"Microtubules, ion channels, tegument or energy metabolism."},
      {k:"DRUG", v:"Whether the chosen agent reaches an effective concentration at that site without harming the host."}
    ]}
  ]},
  {id:"m18-s8", num:"VIII", title:"Benzimidazoles: The Class", look:"plain", blocks:[
    {t:"prose", text:"The **benzimidazoles** are **albendazole, mebendazole and thiabendazole**. They are **broad-spectrum antihelmintics**, used clinically for their antiparasitic property, and are **particularly important for intestinal nematodes**, with some agents also useful for tissue helminths."},
    {t:"key", label:"Chemistry and the core target", items:[
      "Core pharmacodynamic target: **parasite beta-tubulin**.",
      "**Poor aqueous solubility**, which affects absorption.",
      "They are bicyclic aromatic compounds formed by fusing a benzene ring and an imidazole ring, and because of this fusion they may serve as broad-spectrum antibiotics and antihelmintics."
    ]},
    {t:"prose", text:"**Mechanism of action.** Benzimidazoles preferentially bind to a site on **beta-tubulin**, eventually inhibiting **microtubule synthesis**. **Microtubules** are the hollow protein tubes that give a cell its shape and run its internal transport; they are important for the structural integrity of worms, intracellular transport, nutrient uptake and other essential cellular processes. Once benzimidazole binds beta-tubulin there is **disruption of microtubule formation**, and once disrupted the parasite **progressively loses microtubule-dependent function**."},
    {t:"flow", title:"Downstream effects of beta-tubulin binding", nodes:[
      {t:"Beta-tubulin bound", sub:"Microtubule formation is disrupted"},
      {t:"Uncoupling of oxidative phosphorylation", sub:"The proton gradient no longer drives ATP synthesis"},
      {t:"Decreased mitochondrial fumarate reductase", sub:"The parasite's anaerobic energy pathway fails"},
      {t:"Decreased glucose transport", sub:"Substrate no longer reaches the worm"},
      {t:"Decreased energy availability", sub:"The worm loses motility and attachment and dies"}
    ]},
    {t:"figure", slot:"m18-f3", num:"Figure No. 3", caption:"MOA of Benzimidazoles."},
    {t:"figure", slot:"m18-f4", num:"Figure No. 4", caption:"Cyclic structures of the benzimidazoles: the shared benzimidazole core, with mebendazole and albendazole as substituted forms."},
    {t:"ai", title:"See AI explanation", items:[
      {p:"The trans gives the beta-tubulin target and the four downstream effects as a list. The step-by-step reasoning below is AI-added to show why one binding event produces all four."},
      {h:"Why losing microtubules starves the worm"},
      {why:[
        {icon:"1", tone:"violet", title:"Microtubules are tracks, not just scaffolding", text:"The worm's gut cells move nutrient vesicles along microtubules.", why:"Dissolve the tracks and absorbed glucose never reaches the tissues that need it, which is the decreased glucose transport line."},
        {icon:"2", tone:"orange", title:"Mitochondria sit on those tracks too", text:"Mitochondrial positioning and the enzymes anchored near them depend on an intact cytoskeleton.", why:"Fumarate reductase, the enzyme that lets helminths make ATP without much oxygen, falls, so the anaerobic route closes."},
        {icon:"3", tone:"red", title:"Oxidative phosphorylation uncouples", text:"The proton gradient leaks instead of driving ATP synthase.", why:"Energy is dissipated as heat rather than captured, so even the aerobic route gives no usable ATP."},
        {icon:"4", tone:"teal", title:"Selectivity comes from binding affinity", text:"Human beta-tubulin is also a benzimidazole target in principle.", why:"The drugs bind parasite beta-tubulin with much higher affinity at the doses used, which is why a deworming dose paralyses the worm and leaves the patient's dividing cells alone."}
      ]}
    ]}
  ]},

  {id:"m18-s9", num:"IX", title:"Albendazole", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**Broad-spectrum oral antihelmintic**.",
      "**Binds parasite beta-tubulin**.",
      "Functions against both parasites in tissues and in the intestinal lumen, which is what sets it apart from mebendazole.",
      "**Intestinal**: Ascaris, Trichuris, Hookworm, Enterobius.",
      "**Tissue**: Neurocysticercosis, Echinococcosis, visceral and cutaneous larva migrans."
    ]},
    {t:"table", title:"Albendazole activity across parasitic stages", head:["Stage","Infections covered"], rows:[
      ["**Adult worms**","Various nematodes"],
      ["**Larval stage**","Hydatid disease, cysticercosis, ascariasis, hookworms"],
      ["**Ova**","Ascariasis, Ancylostoma, trichuriasis"]
    ]},
    {t:"table", title:"Table No. 1 · Pharmacokinetics of Albendazole", head:["Parameter","Detail"], rows:[
      ["**Absorption**","After oral administration it is **erratically absorbed**, and absorption increases with fatty meals"],
      ["**Distribution**","Peak concentration about **3 hours** after an oral dose. Protein-bound; distributes well in tissues including **bile, CSF and hydatid cysts**"],
      ["**Metabolism**","Extensive **first-pass metabolism** in the liver to **albendazole sulfoxide**, the pharmacologically active metabolite, which is well distributed in tissues rather than remaining in the intestines alone"],
      ["**Elimination**","Half-life about **8 to 12 hours**. Metabolites are excreted in urine"]
    ], caption:"Erratic or poor absorption does not mean the drug is ineffective: it ultimately depends on the target parasite and where the parasite is located."},
    {t:"key", label:"Clinical uses: treatment", items:[
      "**Broad spectrum of activity**: one of the most useful anthelmintic drugs and one of the most commonly used in mass deworming activities.",
      "**Ascariasis or enterobiasis**: `400 mg` orally as a single dose (for pinworm, repeat after 2 weeks).",
      "**Hookworm or trichuriasis**: `400 mg` orally daily for 3 days.",
      "**Larva migrans**: cutaneous `400 mg` daily for 3 days; visceral `400 mg` twice daily for 5 days.",
      "**Other**: taeniasis, trichinosis, gnathostomiasis, and combination regimens for lymphatic filariasis."
    ]},
    {t:"key", label:"Drug of choice {MK}", items:[
      "Other drugs only have **luminal action**, but albendazole has action against tissue parasites.",
      "**Neurocysticercosis**: `400 mg` twice daily, up to 21 days, with or without praziquantel. Give **corticosteroids to limit inflammation from dying cysts**.",
      "**Hydatid disease (Echinococcus)**: `400 mg` twice daily for at least 1 month, often longer."
    ]},
    {t:"note", label:"Preventive chemotherapy and mass deworming", text:"Albendazole `400 mg` as a single dose in at-risk populations according to WHO and local deworming programs. The aim is to reduce worm burden and morbidity, rather than individual post-exposure prophylaxis."}
  ]},

  {id:"m18-s10", num:"X", title:"Neurocysticercosis", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "Taenia solium larvae form cysts in the brain and CNS.",
      "Acquired by fecal-oral ingestion of T. solium eggs from a human tapeworm carrier, **not** directly from eating undercooked pork, which instead progresses to the adult worm.",
      "Presents with **seizures**, and also headache, focal neurologic deficits, hydrocephalus, or raised intracranial pressure.",
      "Symptoms often arise from **inflammation around degenerating cysts**, which is why corticosteroids go with the albendazole."
    ]},
    {t:"figure", slot:"m18-f5", num:"Figure No. 5", caption:"Neurocysticercosis imaging: multiple cystic and calcified lesions on CT."},
    {t:"figure", slot:"m18-f6", num:"Figure No. 6", caption:"Taenia solium life cycle, showing the two routes: cysticercosis from eggs and taeniasis from larval cysts in pork."}
  ]},

  {id:"m18-s11", num:"XI", title:"Hydatid Disease", look:"plain", blocks:[
    {t:"key", label:"Hydatid disease", items:[
      "**Larval Echinococcus** forms fluid-filled hydatid cysts, usually in the **liver or lungs**.",
      "Acquired by **ingestion of eggs from dog feces**.",
      "Often **asymptomatic**; otherwise abdominal pain and hepatomegaly, or cough and chest symptoms, depending on cyst location.",
      "**Cyst rupture can cause dissemination and anaphylaxis.**",
      "Treatment: **albendazole**, with or without **PAIR** (puncture, aspiration, injection, re-aspiration) or surgery, depending on cyst characteristics."
    ]}
  ]},

  {id:"m18-s12", num:"XII", title:"Albendazole: Adverse Effects", look:"plain", blocks:[
    {t:"prose", text:"Albendazole is **generally well tolerated, especially with short-course therapy**. The adverse effects that matter appear with **prolonged or high-dose therapy**, which is exactly the setting of neurocysticercosis and hydatid disease."},
    {t:"table", title:"Adverse effects of albendazole", head:["System","Effects"], rows:[
      ["**Gastrointestinal**","Abdominal or epigastric pain, diarrhea, nausea, vomiting. Raised **liver enzymes**, more important with prolonged or high-dose therapy"],
      ["**CNS**","Headache and dizziness"],
      ["**Bone marrow**","Rare: **leukopenia or pancytopenia** with prolonged therapy"],
      ["**Others**","**Alopecia**, reversible, with prolonged therapy. Hypersensitivity with rash and fever, uncommon"],
      ["**Tissue parasites**","Inflammatory reactions from dying parasites may worsen symptoms"]
    ]},
    {t:"key", label:"Monitoring and cautions", items:[
      "**Prolonged therapy**: monitor **CBC and liver function tests**.",
      "**Avoid in pregnancy**; caution in significant liver disease."
    ]}
  ]},

  {id:"m18-s13", num:"XIII", title:"Mebendazole", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**Synthetic benzimidazole** that **binds parasite beta-tubulin**.",
      "**Broad-spectrum oral anthelmintic** with a **low incidence of adverse effects**.",
      "**Good clinical use against intestinal nematodes**, with good cure rates against pinworm and ascariasis.",
      "In patients not completely cured of hookworm, the worm burden may still be **substantially reduced**.",
      "Other uses: **intestinal capillariasis, trichinosis**."
    ]},
    {t:"table", title:"Pharmacokinetics of Mebendazole", head:["Parameter","Detail"], rows:[
      ["**Absorption**","Only **under 10%** absorbed after an oral dose, and absorption increases with a fatty meal"],
      ["**Distribution**","`90%` protein-bound. **Most remains in the GI tract**"],
      ["**Metabolism**","Rapidly undergoes first-pass metabolism to inactive metabolites. **Increased by cimetidine**. Decreased by phenytoin, phenobarbital, carbamazepine and ritonavir"],
      ["**Elimination**","Half-life **2 to 6 hours**. Excreted in the urine and bile"]
    ]},
    {t:"key", label:"Adverse effects", items:[
      "**Systemic toxicity is uncommon**, with occasional mild nausea, vomiting, diarrhea and abdominal pain.",
      "With **high dose or prolonged therapy** systemic toxicities become more important: hypersensitivity reactions, agranulocytosis, alopecia, and elevation of liver enzymes.",
      "**Contraindicated in pregnancy**, being teratogenic in animals.",
      "Caution in children under 2 years old, because of limited experience with the drug.",
      "Rare reports of convulsions in patients with liver cirrhosis."
    ]},
    {t:"table", title:"Table No. 2 · Comparison of Albendazole and Mebendazole", head:["Feature","Albendazole","Mebendazole"], rows:[
      ["Beta-tubulin inhibition","Yes","Yes"],
      ["Oral absorption","Low or variable","Under `10%`"],
      ["Active component","**Sulfoxide metabolite**","**Parent drug**"],
      ["Effect of fatty meals on absorption","Increases it","Increases it"],
      ["Intestinal nematodes","Very effective","Very effective"],
      ["Tissue penetration","**More useful** (gut and tissue)","**Limited to none** (gut only)"]
    ], caption:"The one line that decides between them is tissue penetration."}
  ]},

  {id:"m18-s14", num:"XIV", title:"Thiabendazole", look:"plain", blocks:[
    {t:"key", label:"Thiabendazole", items:[
      "**Older benzimidazole** with the same mechanism: binds beta-tubulin to decrease microtubule synthesis.",
      "Historically used for **strongyloidiasis and cutaneous larva migrans**.",
      "**Ovicidal against some parasites.**",
      "**Rapid absorption**: peak plasma concentrations within **1 to 2 hours**.",
      "**Short half-life: `1.2` hours.**",
      "**Almost completely metabolized in the liver**, mainly to the **5-hydroxy form**, and about `90%` excreted in the urine within 48 hours as conjugated metabolites.",
      "**Can also be absorbed through the skin.**",
      "**Much more toxic** compared to the other benzimidazoles and the other drugs discussed later, which is why it is **no longer commonly used**."
    ]},
    {t:"table", title:"Adverse effects of thiabendazole", head:["Frequency","Effects"], rows:[
      ["**Common**","Dizziness, anorexia, nausea, vomiting, abdominal pain, headache, diarrhea, pruritus"],
      ["**Rare**","Neuropsychiatric symptoms, **irreversible liver failure**, **Stevens-Johnson syndrome**"]
    ], caption:"Must be avoided in pregnancy, hepatic or renal disease."},
    {t:"table", title:"The three benzimidazoles side by side", head:["Drug","Where it works","Place in practice"], rows:[
      ["**Albendazole**","Both intestinal and tissue activity","The workhorse, and the deworming-programme drug"],
      ["**Mebendazole**","Effective intestinally","Still useful for luminal nematodes"],
      ["**Thiabendazole**","Effective, but has lost its position in the market because of toxicity","Largely historical"]
    ], caption:"All three share the same target."}
  ]},
  {id:"m18-s15", num:"XV", title:"Neuromuscular Nematocides: The Class", look:"plain", blocks:[
    {t:"prose", text:"The **neuromuscular nematocides** are **ivermectin, pyrantel pamoate and piperazine**, with **moxidectin** related to ivermectin. They target the neuromuscular system of nematodes, disrupting normal nerve signaling and muscle contraction, which gives **paralysis**, then **loss of attachment or mobility**, then **parasite elimination**."},
    {t:"key", label:"Why paralysis kills the worm", items:[
      "For a nematode to survive it has to move around the body and maintain its position inside the host.",
      "In some species it needs to remain attached to the intestinal wall or other tissues to survive.",
      "All of this depends on **normal nerve signaling or muscle contraction**. It is not only nutrients the worm needs; it has to keep moving.",
      "If we pharmacologically disrupt that signaling or muscle contraction, the worm becomes **paralyzed**, loses normal motility or attachment, and **can be eliminated by the host**."
    ]},
    {t:"prose", text:"Because the worm has muscle and signaling much as we do, it has its own **neuromuscular junction**. The question the trans poses is: why can we paralyze the worm without paralyzing the patient, despite our close similarities? The answer is **selective toxicity**: these drugs exploit differences between **parasite and mammalian ion channels and neurotransmission**. Activity depends on **parasite species, developmental stage, and location**, and all three drugs reach the **same endpoint, paralysis, through different pharmacologic targets**."},
    {t:"table", title:"Table No. 3 · Neuromuscular nematocides", head:["Drug","Effect"], rows:[
      ["**Ivermectin**","Hyperpolarization leading to **tonic paralysis**"],
      ["**Pyrantel**","Depolarization leading to **spastic paralysis**"],
      ["**Piperazine**","Impaired neuromuscular transmission leading to **flaccid paralysis**"]
    ]},
    {t:"figure", slot:"m18-f7", num:"Figure No. 7", caption:"Neuromuscular Nematocides: Sites and Mechanisms in a Helminth, with the three drugs mapped onto the nerve and muscle."},
    {t:"ai", title:"See AI explanation", items:[
      {p:"The trans gives the three endpoints in Table No. 3. The contrast below is AI-added to keep tonic, spastic and flaccid apart."},
      {h:"Three routes to one dead worm"},
      {why:[
        {icon:"Cl", tone:"violet", title:"Ivermectin opens glutamate-gated chloride channels", text:"Chloride flows in and the membrane hyperpolarizes.", why:"A hyperpolarized cell cannot fire, so the muscle is locked in a sustained inexcitable state, which the trans calls tonic paralysis."},
        {icon:"Na", tone:"orange", title:"Pyrantel opens nicotinic cation channels", text:"Sodium and calcium flow in and the membrane depolarizes.", why:"Sustained depolarization holds the muscle contracted, which is spastic paralysis, and the contracted worm loses its grip on the gut wall."},
        {icon:"GA", tone:"teal", title:"Piperazine is a GABA agonist", text:"GABA-gated chloride channels open and excitability falls.", why:"Transmission is impaired rather than the muscle being driven, so the worm goes limp: flaccid paralysis."},
        {icon:"!", tone:"red", title:"Why pyrantel and piperazine must never be combined", text:"One depolarizes, the other hyperpolarizes.", why:"Their actions oppose one another, so each cancels the other and neither paralysis is achieved."}
      ]}
    ]}
  ]},

  {id:"m18-s16", num:"XVI", title:"Ivermectin", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**Semisynthetic macrocyclic lactone** of the **avermectin family**, derived from **Streptomyces avermitilis**.",
      "**Broad-spectrum anthelmintic** against roundworms, and an **ectoparasiticidal drug** against parasites outside the body such as scabies and lice.",
      "Primary target: invertebrate glutamate-gated chloride (GluCl) channels, giving increased **chloride conductance**, **sustained hyperpolarization** and **paralysis**.",
      "It also acts through **enhancement of GABA-mediated inhibitory transmission**, but specifically targets the glutamate-gated chloride channels.",
      "Particularly affects **nematode nerve and pharyngeal muscle function**."
    ]},
    {t:"figure", slot:"m18-f8", num:"Figure No. 8", caption:"Ivermectin mechanism: binding at the glutamate-gated chloride channel gives chloride influx, hyperpolarization and tonic paralysis."},
    {t:"flow", title:"Ivermectin step by step", nodes:[
      {t:"Binds the glutamate-gated chloride channel", sub:"In the nerve terminal of nematodes and other invertebrates"},
      {t:"Promotes chloride influx", sub:"Chloride conductance rises"},
      {t:"Hyperpolarization", sub:"Of nerve and muscle cells"},
      {t:"Tonic paralysis", sub:"The channels are also expressed in the pharyngeal muscle, so feeding stops too"}
    ]},
    {t:"table", title:"Table No. 4 · Pharmacokinetics of Ivermectin", head:["Category","Details"], rows:[
      ["**Absorption**","Orally administered. **Rapid absorption**, Tmax **4 hours**. A high-fat meal increases bioavailability (systemic exposure)"],
      ["**Distribution**","**Lipophilic with wide tissue distribution** {HL}. Volume of distribution `50 L`. Highly protein-bound, about `93%`. **Limited CNS penetration**"],
      ["**Metabolism**","Extensive hepatic metabolism, mediated by **CYP3A4**. Very little appears in urine"],
      ["**Elimination**","Half-life about **16 to 18 hours**. Metabolites are excreted in **feces**"]
    ]},
    {t:"key", label:"Two kinetic points the trans starred {HL}", items:[
      "**Lipophilic with wide tissue distribution** matters because some of the parasites ivermectin targets are **not within the intestinal lumen**. If you want to reach outside the intestine, the drug needs good systemic absorption.",
      "Despite being lipophilic, ivermectin has limited CNS penetration. At the blood-brain barrier, P-glycoprotein (ABCB1) pumps ivermectin out of the CNS, hence lower CNS penetration. This also contributes to the **selective safety of the drug in humans**."
    ]},
    {t:"key", label:"Clinical uses", items:[
      "Drug of choice for Strongyloides stercoralis: `200 mcg/kg` orally for 1 to 2 days. For **hyperinfection or dissemination**, treat until **parasitologic clearance**.",
      "**Onchocerca volvulus**: `150 mcg/kg`. It is potently microfilaricidal but NOT reliably adulticidal, so it **requires repeated treatment**.",
      "**Other uses**: scabies, pediculosis (lice), cutaneous larva migrans, and some other nematode and filarial infections."
    ]}
  ]},

  {id:"m18-s17", num:"XVII", title:"Strongyloidiasis", look:"plain", blocks:[
    {t:"key", label:"Strongyloides stercoralis", items:[
      "A **soil-transmitted nematode**, acquired when infective larvae in contaminated soil penetrate the skin, not by ingestion, and then reach the intestine.",
      "Common in tropical and subtropical regions, including Southeast Asia, associated with **poor sanitation and soil exposure**.",
      "Severe disease in patients receiving corticosteroids or other immunosuppression.",
      "Often **asymptomatic**; otherwise abdominal pain, diarrhea, rash or **larva currens**, cough or wheeze."
    ]},
    {t:"prose", text:"**Autoinfection** is what makes this worm different: the parasite can **complete another life cycle within the body**, so **infection may persist for decades**. This is dangerous to immunocompromised patients and those taking immunosuppressants, in whom it may precipitate hyperinfection, disseminate the disease, and lead to sepsis. That is why a patient is screened for Strongyloides **before** prolonged corticosteroid therapy."},
    {t:"figure", slot:"m18-f9", num:"Figure No. 9", caption:"Strongyloides stercoralis life cycle, showing the free-living cycle, the parasitic cycle and autoinfection."},
    {t:"figure", slot:"m18-f10", num:"Figure No. 10", caption:"Strongyloides stercoralis larva on microscopy."}
  ]},

  {id:"m18-s18", num:"XVIII", title:"Onchocerciasis", look:"plain", blocks:[
    {t:"key", label:"River blindness", items:[
      "Caused by **Onchocerca volvulus**, a **filarial nematode**.",
      "Acquired through the **bite of an infected Simulium blackfly**.",
      "Common in **sub-Saharan Africa**, especially communities near **fast-flowing rivers**, which is where the name comes from.",
      "Symptoms: intense pruritus, chronic dermatitis, subcutaneous nodules, and **ocular disease** leading to visual impairment and blindness.",
      "**Adult worms** form the **subcutaneous nodules**.",
      "**Microfilariae** reach the **skin and eyes** and are the major disease manifestation leading to blindness.",
      "Ivermectin in this illness is microfilaricidal, but it does not kill the adult worms."
    ]},
    {t:"figure", slot:"m18-f11", num:"Figure No. 11", caption:"Onchocerciasis cycle, through the blackfly and the human host."},
    {t:"figure", slot:"m18-f12", num:"Figure No. 12", caption:"River blindness: the ocular changes of onchocerciasis."}
  ]},

  {id:"m18-s19", num:"XIX", title:"Ivermectin: Adverse Effects and Cautions", look:"plain", blocks:[
    {t:"prose", text:"The important point is that much of what follows ivermectin is a reaction to dying parasites rather than direct drug toxicity. Killing large numbers of microfilariae can produce an **inflammatory reaction**, with fever, worsening pruritus, rash, edema, and sometimes hypotension."},
    {t:"table", title:"Adverse effects by setting", head:["Setting","Effects"], rows:[
      ["**Strongyloidiasis**","Usually **mild and well tolerated**: fatigue, dizziness, nausea or abdominal pain, rash"],
      ["**Onchocerciasis**","Reaction to dying microfilariae: fever, headache, increased pruritus and rash, myalgia and arthralgia, lymphadenitis and edema, hypotension and tachycardia. Usually begins on **day 1 and peaks on day 2**"],
      ["**Severe reaction**","Treat with **corticosteroids**"],
      ["**High microfilarial burden**","Patients with very high burdens can develop **severe encephalopathy** when treated with ivermectin, particularly in regions of Africa where several infections overlap"]
    ]},
    {t:"key", label:"Cautions", items:[
      "**Pregnancy.**",
      "**Avoid or use caution with GABA-enhancing drugs.**",
      "Neurologic toxicity risk if CNS exposure increases, for instance if P-glycoprotein is inhibited."
    ]}
  ]},

  {id:"m18-s20", num:"XX", title:"Pyrantel Pamoate", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**Tetrahydropyrimidine antihelmintic.**",
      "Primarily active against **GI nematodes**, covering **adult and immature luminal nematodes**.",
      "Agonist at nematode nicotinic acetylcholine receptors (nAChRs), particularly the **L-subtype (levamisole-sensitive) receptors**.",
      "Opens ligand-gated cation channels, giving sodium and calcium influx, **membrane depolarization**, **sustained contraction** and **SPASTIC PARALYSIS**, then expulsion."
    ]},
    {t:"figure", slot:"m18-f13", num:"Figure No. 13", caption:"Pyrantel pamoate mechanism: nicotinic receptor agonism giving sustained depolarization and spastic paralysis of the contracted worm."},
    {t:"table", title:"Table No. 5 · Pharmacokinetics of Pyrantel Pamoate", head:["Category","Details"], rows:[
      ["**Absorption**","Poorly absorbed from the GI tract, giving a **high concentration in the intestinal lumen**. Peak plasma **1 to 3 hours**, with only a small fraction reaching plasma"],
      ["**Distribution**","**Limited systemic exposure.** Because little drug reaches the systemic circulation it remains in the intestinal lumen and is effective against **adult and immature intestinal stages**"],
      ["**Metabolism**","Hepatic metabolism"],
      ["**Elimination**","Over `50%` unchanged in **feces**, consistent with its limited absorption. Small amounts of metabolites appear in the urine"]
    ]},
    {t:"key", label:"Clinical uses {HL}", items:[
      "**Enterobiasis (pinworm)**: highly effective. `11 mg` base per kg orally once, maximum `1 g`. **Repeat in 2 weeks** because it **does not kill ova**: it does not reliably kill the eggs of Enterobius vermicularis, hence reinfection may be common, and **hygiene and prevention of transmission are important**. Pinworm manifests as **nocturnal perianal itching**.",
      "**Ascariasis** {HL}: highly effective, and a **single dose is usually sufficient**.",
      "**Hookworm**: moderately effective; **heavy infection may require a 3-day course**.",
      "**Trichostrongylus infection.**",
      "Poor or no activity against Trichuris and Strongyloides (ivermectin is used against Strongyloides).",
      "Does not treat migrating tissue stages or ova."
    ]},
    {t:"key", label:"Adverse effects and cautions", items:[
      "Generally well tolerated because of poor systemic absorption, and mostly **mild and transient**.",
      "**Gastrointestinal**: abdominal cramps, nausea, vomiting, diarrhea, mostly because the drug stays in the intestine.",
      "**CNS**: headache, dizziness, drowsiness.",
      "**Rare**: rash, fever, weakness.",
      "**Caution** in liver disease, and limited data in pregnancy and in children under 2 years old."
    ]},
    {t:"note", label:"One-liner from the trans", text:"Pyrantel pharmacology in one line: poorly absorbed, concentrated in the gut, and useful against intestinal roundworms."}
  ]},

  {id:"m18-s21", num:"XXI", title:"Piperazine", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**Older neuromuscular nematocide**, mainly active against **Ascaris lumbricoides**.",
      "**Largely replaced by benzimidazoles or pyrantel** for routine intestinal helminthiasis.",
      "GABA agonist at nematode muscle: activates **GABA-gated chloride channels**, raising chloride conductance, giving **hyperpolarization**, **decreased muscle excitability** and **FLACCID PARALYSIS**."
    ]},
    {t:"note", label:"Do not combine with pyrantel", text:"Their actions oppose one another: pyrantel produces depolarization and piperazine produces hyperpolarization."},
    {t:"table", title:"Table No. 6 · Pharmacokinetics of Piperazine", head:["Category","Details"], rows:[
      ["**Absorption**","Available as the **hexahydrate**. **Readily absorbed**, peak plasma levels about 2 to 4 hours"],
      ["**Distribution**","Systemically distributed"],
      ["**Metabolism**","Only a **small fraction metabolized**"],
      ["**Elimination**","Most excreted unchanged in 2 to 6 hours, complete within 24 hours"]
    ]},
    {t:"key", label:"Clinical uses and adverse effects", items:[
      "**Ascariasis**: an **alternative agent**.",
      "**Enterobius vermicularis**: not often used these days because pyrantel and the benzimidazoles are available.",
      "**Gastrointestinal**: nausea, vomiting, diarrhea, abdominal pain.",
      "**CNS**: headache, dizziness. May cause neurotoxicity, ataxia, tremor, weakness, confusion and seizures with accumulated and high doses.",
      "Use cautiously in renal impairment and significant hepatic dysfunction."
    ]}
  ]},

  {id:"m18-s22", num:"XXII", title:"Moxidectin", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**Macrocyclic lactone** related pharmacologically to **ivermectin**.",
      "**Approved for treatment of Onchocerca volvulus infection.**",
      "**Potent microfilaricidal activity.**",
      "Suppresses skin microfilariae for a longer duration than ivermectin."
    ]},
    {t:"key", label:"Mechanism of action", items:[
      "The exact mechanism in O. volvulus is **not completely established**.",
      "Nematode studies support interaction with **glutamate-gated chloride channels (GluCl)**, giving **hyperpolarization** and decreased neuromuscular activity or paralysis.",
      "It also **suppresses embryogenesis and release of microfilariae**.",
      "**Not reliably macrofilaricidal**: it does not reliably kill adult O. volvulus."
    ]},
    {t:"table", title:"Table No. 7 · Pharmacokinetics of Moxidectin", head:["Category","Details"], rows:[
      ["**Absorption**","Oral; Tmax about **4 hours**. **Extremely lipophilic** with extensive distribution"],
      ["**Distribution**","Extensive distribution. `99.9%` protein bound. Very large apparent volume of distribution, about `2,400 L`"],
      ["**Metabolism**","**Minimal hepatic metabolism**"],
      ["**Elimination**","**Negligible renal elimination.** Terminal half-life about `23 days` in patients with onchocerciasis"]
    ]},
    {t:"key", label:"Clinical use and adverse effects", items:[
      "**Onchocerciasis (O. volvulus)**: a single `8 mg` oral dose in eligible patients.",
      "Produces more sustained suppression of skin microfilariae than ivermectin.",
      "Adverse effects: pruritus or rash, fever, tachycardia or hypotension, edema, eosinophilia, musculoskeletal symptoms."
    ]}
  ]},
  {id:"m18-s23", num:"XXIII", title:"Filarial Agents and the Filarial Infections", look:"plain", blocks:[
    {t:"prose", text:"The **filarial agents** are **diethylcarbamazine (DEC), doxycycline and ivermectin**. **Filarial nematodes** are **vector-borne and tissue-dwelling**. The **adult worms live in tissues** while the microfilariae circulate in blood or skin, so the two stages **occupy different sites**, and drugs differ in activity against each stage. That is the single idea that organizes this whole section."},
    {t:"table", title:"Table No. 8 · Major human filarial infections", head:["Infection","Organism","Manifestations"], rows:[
      ["**Lymphatic filariasis**","**Wuchereria**, **Brugia**","Lymphedema, hydrocele, elephantiasis"],
      ["**Onchocerciasis**","**Onchocerca volvulus**","Pruritic dermatitis, eye disease"],
      ["**Loiasis**","**Loa loa**","**Calabar swelling** (localized angioedema), and the **eye worm**"]
    ]},
    {t:"figure", slot:"m18-f14", num:"Figure No. 14", caption:"Eye worm: an adult Loa loa crossing the conjunctiva."},
    {t:"figure", slot:"m18-f15", num:"Figure No. 15", caption:"Elephantiasis: the chronic lymphedema of lymphatic filariasis."}
  ]},

  {id:"m18-s24", num:"XXIV", title:"Diethylcarbamazine (DEC)", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**Synthetic piperazine derivative** and the **classic antifilarial drug**.",
      "**Exact mechanism of action not completely defined.**",
      "**Rapidly immobilizing**; it **alters the microfilarial surface**, which increases its susceptibility to host-mediated clearance.",
      "Strong microfilaricidal activity with minimal activity against adult filariae."
    ]},
    {t:"table", title:"Pharmacokinetics of Diethylcarbamazine", head:["Category","Details"], rows:[
      ["**Absorption**","**Rapid absorption**"],
      ["**Distribution**","Peak concentration about **1 to 2 hours** after an oral dose. Well distributed"],
      ["**Metabolism**","**Partially metabolized**"],
      ["**Elimination**","**Mainly renal**, so the dosage should be reduced in significant renal impairment. In **acidic urine** the half-life is **2 to 3 hours**; in **alkaline urine** it is **10 hours**"]
    ], caption:"Urine pH changes the half-life roughly fourfold, which is the detail worth remembering here."},
    {t:"key", label:"Clinical uses", items:[
      "**Lymphatic filariasis** (Wuchereria bancrofti, Brugia species): `2 mg/kg` orally three times daily for 12 days.",
      "**Loiasis.**",
      "**Tropical pulmonary eosinophilia.**"
    ]},
    {t:"table", title:"Adverse effects of DEC", head:["Source","Effects"], rows:[
      ["**Direct drug effects**","Headache, malaise, dizziness, anorexia, nausea and vomiting"],
      ["**Parasite-death inflammatory reaction**","Fever, pruritus and rash, myalgia, lymphadenitis and edema"],
      ["**Severity**","Related to the **microfilarial burden**"],
      ["**Loa loa danger**","High Loa loa microfilaremia means **rapid killing** and **severe encephalopathy**"]
    ]},
    {t:"note", label:"DEC is avoided in onchocerciasis", text:"DEC is generally avoided in onchocerciasis because rapid destruction of microfilariae can provoke severe Mazzotti-type reactions, which may worsen ocular inflammation. Ivermectin is preferred."}
  ]},

  {id:"m18-s25", num:"XXV", title:"Doxycycline and Wolbachia", look:"plain", blocks:[
    {t:"key", label:"The antibiotic itself", items:[
      "**Tetracycline antibiotic.**",
      "**Binds the bacterial 30S ribosomal subunit.**",
      "**Blocks aminoacyl-tRNA entry at the A site**, inhibiting bacterial protein synthesis."
    ]},
    {t:"prose", text:"Why is an antibiotic listed as an antihelmintic? **Because of a bacterium called Wolbachia.** Some filarial worms harbour **Wolbachia**, **intracellular Gram-negative bacterial endosymbionts** that live within the tissues of several filarial nematodes. They are important in embryogenesis and reproduction, female worm fertility, and adult worm survival."},
    {t:"flow", title:"How doxycycline works in filariasis", nodes:[
      {t:"Doxycycline inhibits Wolbachia protein synthesis", sub:"At the bacterial 30S ribosome inside the worm's tissues"},
      {t:"Elimination of Wolbachia from the filarial worm", sub:"The endosymbiont population collapses"},
      {t:"No embryogenesis", sub:"Female worm fertility fails"},
      {t:"Decreased viability of the worm", sub:"The adult worm itself dies, which ivermectin alone does not achieve"}
    ]},
    {t:"figure", slot:"m18-f16", num:"Figure No. 16", caption:"Doxycycline in filariasis: targeting the bacterial endosymbiont Wolbachia to cripple the worm."}
  ]},

  {id:"m18-s26", num:"XXVI", title:"Trematodes and Schistosomiasis", look:"plain", blocks:[
    {t:"key", label:"Trematodes, recapped for the drug section", items:[
      "**Flat, unsegmented parasitic worms.**",
      "Covered by a **metabolically active TEGUMENT**.",
      "**Well-developed musculature and ion channels**, which is what praziquantel exploits.",
      "Usually require a **snail intermediate host**.",
      "Depending on species, adults inhabit **blood vessels (Schistosoma)**, the biliary tract (Fasciola, Clonorchis), or the **lungs (Paragonimus)**."
    ]},
    {t:"figure", slot:"m18-f17", num:"Figure No. 17", caption:"Trematodes: ova and adult forms on microscopy."},
    {t:"key", label:"Schistosomiasis", items:[
      "Infection caused by **Schistosoma**, which are **blood-dwelling trematodes**.",
      "Adult worms in the venous circulation produce eggs, and the eggs are the **major drivers of disease**. The adult worms are therefore targeted: kill the adult worm to prevent production and deposition of eggs.",
      "Acquired by **contact with freshwater containing cercariae**, which penetrate the skin.",
      "**S. japonicum** gives intestinal and hepatosplenic disease and is endemic in the Philippines.",
      "**S. mansoni** gives intestinal and hepatosplenic disease.",
      "**S. haematobium** gives urinary disease."
    ]},
    {t:"table", title:"Clinical disease in schistosomiasis", head:["Phase","Features"], rows:[
      ["**Acute**","Fever, abdominal symptoms, and **Katayama syndrome**"],
      ["**Chronic**","Abdominal pain and diarrhea, hepatosplenomegaly"],
      ["**Egg-induced fibrosis**","**Periportal fibrosis** leading to **portal hypertension**"],
      ["**Ectopic eggs**","Occasionally **CNS involvement**"]
    ], caption:"Much of the pathology is not directly caused by the adult worm but by the immune response to the eggs trapped within the tissues: egg deposition gives granulomatous inflammation, then fibrosis."},
    {t:"figure", slot:"m18-f18", num:"Figure No. 18", caption:"Schistosoma species life cycle, from the freshwater snail through cercarial skin penetration to the adult worms in the venous plexus."}
  ]},

  {id:"m18-s27", num:"XXVII", title:"Praziquantel", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**Broad-spectrum trematocide and cestocide.**",
      "**Synthetic pyrazinoisoquinoline derivative.**",
      "**Highly active against adult schistosomes**, and also active against many other flukes and tapeworms.",
      "Activity is **stage-dependent**: **mature schistosomes are highly susceptible**, while immature schistosomes are relatively less susceptible.",
      "Major sites of action: **parasite musculature and tegument**."
    ]},
    {t:"prose", text:"**Mechanism of action.** Praziquantel **increases calcium permeability**, giving **spastic paralysis plus tegumental damage**, and so worm death. The net effect the trans lists is: increased calcium permeability, spastic muscle contraction and paralysis, tegumental damage, and **dislodgement with immune-mediated clearance**. It **kills mature and adult trematodes**."},
    {t:"figure", slot:"m18-f19", num:"Figure No. 19", caption:"Praziquantel mechanism of action (AI-enhanced figure in the trans): calcium influx, sustained contraction and tegumental blebbing."},
    {t:"flow", title:"Praziquantel binds the parasite", style:"vertical", nodes:[
      {t:"Praziquantel binds the schistosome", sub:"The pyrazinoisoquinoline derivative reaches the adult worm"},
      {t:"Increases calcium permeability of the parasite membrane", sub:"Activates calcium-permeable channels such as a TRP channel in the tegument, so calcium floods muscle and tegument cells"},
      {t:"Sustained muscle contraction and paralysis", sub:"Rising intracellular calcium holds the longitudinal and circular muscle fibres contracted: spastic paralysis"},
      {t:"Tegumental damage", sub:"The normally smooth tegument shows surface blebbing and vacuolization, and tegumental integrity is disrupted"},
      {t:"Parasite antigens exposed", sub:"Susceptibility to host immune clearance increases"},
      {t:"Dislodgement and death", sub:"The worm is swept out of the host vessels and killed"}
    ]},
    {t:"table", title:"Table No. 9 · Pharmacokinetics of Praziquantel", head:["Category","Details"], rows:[
      ["**Absorption**","Rapidly and well absorbed orally. Bioavailability about `80%`. Peak plasma concentration **1 to 3 hours**"],
      ["**Distribution**","About `80%` protein bound. **Widely distributed**. **Crosses the blood-brain barrier**, which is why it can be used in neurocysticercosis"],
      ["**Metabolism**","Extensive hepatic metabolism, predominantly **CYP-mediated oxidation via CYP3A4**. Metabolites are substantially less active or inactive"],
      ["**Elimination**","Parent drug has a short plasma half-life of about 1 to 2 hours. Predominantly renal as metabolites, with very little unchanged drug in urine"]
    ], caption:"CYP3A4 metabolism is the practical point: an enzyme inducer such as carbamazepine, phenytoin or rifampicin reduces praziquantel exposure."},
    {t:"key", label:"Clinical uses", items:[
      "**SCHISTOSOMIASIS: drug of choice**, active against all major human species.",
      "**Paragonimus westermani**, the lung fluke.",
      "**Clonorchis sinensis and Opisthorchis**, the liver flukes.",
      "**Cestodes**: Taenia species (intestinal tapeworm), Diphyllobothrium or Dibothriocephalus, and Hymenolepis nana.",
      "**Neurocysticercosis** (T. solium larvae): used in selected cases, often with corticosteroids.",
      "Important exception: Fasciola hepatica responds poorly to praziquantel."
    ]},
    {t:"table", title:"Adverse effects of praziquantel", head:["Group","Effects"], rows:[
      ["**Usually mild and transient**","Abdominal discomfort, nausea, vomiting; headache, dizziness, drowsiness; malaise and fatigue"],
      ["**Parasite-death reactions**","Fever, pruritus or urticaria, eosinophilia, myalgia"],
      ["**Tissue and CNS parasites**","Parasite killing gives inflammation and may worsen **edema, headache or seizures**, so corticosteroids are often used with therapy for neurocysticercosis"]
    ]}
  ]},

  {id:"m18-s28", num:"XXVIII", title:"Triclabendazole", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**Benzimidazole trematocide** with an **unusual spectrum**: highly active against Fasciola species, which praziquantel misses.",
      "**Active against immature AND adult trematodes.**",
      "Mechanism **not completely defined**; it interferes with microtubule-dependent processes, disrupting parasite motility and tegumental function."
    ]},
    {t:"key", label:"Pharmacokinetics", items:[
      "Administered orally; **food markedly increases absorption** and systemic exposure.",
      "Extensive hepatic metabolism to an active sulfoxide metabolite, further oxidized to the **sulfone**.",
      "**Metabolites contribute substantially to activity.**"
    ]},
    {t:"key", label:"Clinical use and adverse effects {HL}", items:[
      "**Drug of choice for FASCIOLIASIS** (Fasciola hepatica, F. gigantica).",
      "Useful during the hepatic migratory and the biliary adult stages, because it covers immature worms as well.",
      "Adverse effects: abdominal pain, nausea, headache; **transient rise in liver enzymes**; biliary colic after treatment may reflect dying or migrating worms."
    ]}
  ]},

  {id:"m18-s29", num:"XXIX", title:"The Less Used Trematode Drugs", look:"plain", blocks:[
    {t:"table", title:"Bithionol, metrifonate and oxamniquine", head:["Drug","What it is","Clinical use","Adverse effects"], rows:[
      ["**Bithionol**","**Older halogenated phenol**, mechanism **incompletely characterized**","Alternative for **fascioliasis and paragonimiasis**, with a `90%` cure rate for **pulmonary paragonimiasis**. Long, inconvenient course: given after meals, on alternate days, for 10 to 15 days","GI upset, headache, dizziness; **rash and photosensitivity**. Largely replaced by safer and more convenient agents"],
      ["**Metrifonate**","**Organophosphate compound**, converted **nonenzymatically to dichlorvos**. **Acetylcholinesterase inhibition** raises ACh at the parasite neuromuscular junction, giving **paralysis or displacement of the worm**. Rapidly absorbed orally; short plasma persistence, but AChE inhibition lasts longer, so repeated dosing was traditionally required","**Narrow clinical spectrum: mainly S. haematobium** {HL}. Largely replaced by praziquantel","Usually mild at therapeutic doses. **Cholinergic effects**: nausea, vomiting, abdominal pain, diarrhea; weakness, sweating, dizziness. **Avoid concurrent cholinesterase inhibitors or organophosphates**"],
      ["**Oxamniquine**","**Tetrahydroquinoline derivative**. A **prodrug activated within S. mansoni by sulfotransferase** to a reactive metabolite that **interacts covalently with DNA and macromolecules**, impairing nucleic-acid function and increasing worm contraction and paralysis. Well absorbed orally, peak about **1 to 3 hours**, extensive hepatic metabolism, metabolites mainly in urine, plasma half-life about **1 to 2.5 hours**","**S. mansoni** {HL}, with limited or no useful activity against other major species. Largely replaced by praziquantel","**Dizziness and drowsiness, characteristic**; headache, nausea; **reddish-orange urine**; rare hallucinations or seizures. Caution in patients with seizure disorders"]
    ], caption:"All three are second-line now, but each has a species attached to it that is worth remembering."},
    {t:"ai", title:"See AI explanation", items:[
      {p:"The trans lists these three as less used drugs. The hook below is AI-added to make each one's single species stick."},
      {h:"One species per drug"},
      {why:[
        {icon:"B", tone:"violet", title:"Bithionol goes with the lung fluke", text:"Alternative for fascioliasis and paragonimiasis.", why:"Its 90 percent cure rate figure is quoted for pulmonary paragonimiasis, so pair the name with the lung."},
        {icon:"M", tone:"orange", title:"Metrifonate goes with the bladder", text:"Mainly S. haematobium, the urinary schistosome.", why:"It is an organophosphate, so expect cholinergic adverse effects, and never give it with another cholinesterase inhibitor."},
        {icon:"O", tone:"teal", title:"Oxamniquine goes with S. mansoni", text:"It is a prodrug activated by a sulfotransferase that only S. mansoni has.", why:"That activating enzyme is the reason the drug has no useful activity against the other species: no sulfotransferase, no reactive metabolite."}
      ]}
    ]}
  ]},

  {id:"m18-s30", num:"XXX", title:"Cestodes and Niclosamide", look:"plain", blocks:[
    {t:"key", label:"Cestodes, recapped for the drug section", items:[
      "**Flat, segmented helminths** made of a **scolex plus proglottids**.",
      "**No alimentary tract**, so nutrients are **absorbed across the tegument**.",
      "Location determines the pharmacokinetic requirement {HL}: adult worms are mainly in the intestinal lumen, while **larval forms may invade tissues**.",
      "That one line explains why a poorly absorbed drug is enough for taeniasis but useless for neurocysticercosis."
    ]},
    {t:"figure", slot:"m18-f20", num:"Figure No. 20", caption:"Cestodes: the scolex under the microscope, and an adult tapeworm."},
    {t:"key", label:"Niclosamide", items:[
      "**Primarily a LUMINAL cestocide.**",
      "**Targets parasite mitochondrial energy metabolism** {HL}.",
      "**Uncouples oxidative phosphorylation**, so the proton gradient falls, ATP synthesis falls, energy is depleted and the **scolex and proximal segments die**."
    ]},
    {t:"key", label:"Pharmacokinetics", items:[
      "**Poorly absorbed orally**, so it remains at high concentration in the intestinal lumen.",
      "**Minimal systemic exposure**, which is **good for adult intestinal cestodes**.",
      "**Ineffective against tissue larvae**, so it has no role in neurocysticercosis."
    ]},
    {t:"key", label:"Clinical use and adverse effects", items:[
      "**Intestinal Taenia saginata.** For **T. solium it treats intestinal taeniasis only**.",
      "**Hymenolepis nana** and other susceptible intestinal tapeworms.",
      "**Largely replaced by praziquantel where available.**",
      "**Generally well tolerated**: nausea, abdominal discomfort, diarrhea; occasional headache or pruritus."
    ]}
  ]},

  {id:"m18-s31", num:"XXXI", title:"Summary Framework", look:"plain", blocks:[
    {t:"figure", slot:"m18-f21", num:"Figure No. 21", caption:"Summary Framework: the four questions, with the worms, stages, locations and targets lined up."},
    {t:"table", title:"The framework filled in", head:["Question","What to consider","Examples"], rows:[
      ["**WHAT WORM?**","Know the parasite","**Nematode (roundworms)**: Ascaris, Enterobius, Hookworm, Trichuris. **Trematode (flukes)**: Schistosoma, Fasciola, Clonorchis. **Cestode (tapeworms)**: Taenia, Hymenolepis, Diphyllobothrium"],
      ["**WHAT STAGE?**","Target the right stage","**Egg**: prevent hatching or development. **Larva**: prevent migration or tissue invasion. **Adult**: eradicate mature worms. **Microfilaria**: clear circulating forms"],
      ["**WHERE IS IT?**","Consider drug penetration","**Lumen** (intestinal) or **tissue** (extraintestinal)"],
      ["**WHAT CAN WE TARGET?**","Use the worm's vulnerabilities","**Microtubules**: albendazole, mebendazole. Ion channels: ivermectin, pyrantel. **Tegument**: praziquantel. **Energy metabolism**: niclosamide"]
    ]},
    {t:"table", title:"Master table: drug, target, paralysis type and signature use", head:["Drug","Target","Effect","Signature use"], rows:[
      ["**Albendazole**","Beta-tubulin","Loss of microtubule function","Gut and tissue: neurocysticercosis, hydatid disease, mass deworming"],
      ["**Mebendazole**","Beta-tubulin","Loss of microtubule function","Intestinal nematodes only"],
      ["**Thiabendazole**","Beta-tubulin","Loss of microtubule function","Historical: strongyloidiasis, cutaneous larva migrans"],
      ["**Ivermectin**","Glutamate-gated chloride channels","**Tonic paralysis**","Drug of choice for Strongyloides; microfilaricidal in onchocerciasis"],
      ["**Pyrantel pamoate**","Nicotinic ACh receptors","**Spastic paralysis**","Enterobiasis and ascariasis"],
      ["**Piperazine**","GABA-gated chloride channels","**Flaccid paralysis**","Alternative for ascariasis"],
      ["**Moxidectin**","Glutamate-gated chloride channels","Hyperpolarization","Single `8 mg` dose for onchocerciasis"],
      ["**Diethylcarbamazine**","Microfilarial surface","Host-mediated clearance","Lymphatic filariasis, loiasis"],
      ["**Doxycycline**","Wolbachia 30S ribosome","Loss of worm fertility and viability","Adjunct in filariasis"],
      ["**Praziquantel**","Calcium permeability and tegument","**Spastic paralysis plus tegumental damage**","Drug of choice for schistosomiasis"],
      ["**Triclabendazole**","Microtubule-dependent processes","Loss of motility and tegumental function","Drug of choice for fascioliasis"],
      ["**Niclosamide**","Mitochondrial energy metabolism","Energy depletion","Luminal cestocide for intestinal taeniasis"]
    ]}
  ]},

  {id:"m18-s32", num:"XXXII", title:"Trans Questions", look:"plain", blocks:[
    {t:"case", label:"Question 1", prompt:"A 9-year-old boy from a farming community in Central Luzon presents with intermittent abdominal pain and poor weight gain. He frequently plays barefoot outdoors. Stool examination reveals helminth ova. Before selecting an anthelmintic drug, which information is MOST important to determine? A. Whether the child has previously received antibiotics. B. The species, developmental stage, and location of the parasite. C. Whether the infection was acquired from food or water. D. The absolute number of ova seen on stool examination.", answer:"B. The species, developmental stage, and location of the parasite. This is the five-question framework: worm, stage, location, target, drug."},
    {t:"case", label:"Question 2 {MK}", prompt:"A 13-year-old boy from Nueva Ecija presents with new-onset seizures. Neuroimaging demonstrates multiple viable cystic lesions compatible with neurocysticercosis. He is started on albendazole. Which administration strategy would MOST increase albendazole exposure? A. Administer with a fatty meal. B. Administer with an antacid. C. Administer on an empty stomach. D. Administer with activated charcoal.", answer:"**A. Administer with a fatty meal.** Increased fatty meal intake increases the systemic absorption of albendazole and mebendazole."},
    {t:"case", label:"Question 3", prompt:"A 6-year-old child from Pampanga has intense nocturnal perianal itching. His younger sibling has similar symptoms. Enterobiasis is suspected, and pyrantel pamoate is prescribed. Which effect BEST explains the action of pyrantel? A. GABA-mediated hyperpolarization leading to flaccid paralysis. B. Nicotinic receptor activation leading to sustained depolarization and spastic paralysis. C. Glutamate-gated chloride activation leading to hyperpolarization. D. Beta-tubulin inhibition leading to impaired glucose uptake.", answer:"B. Nicotinic receptor activation leading to sustained depolarization and spastic paralysis. Option A is piperazine, option C is ivermectin, and option D is the benzimidazoles."},
    {t:"case", label:"Question 4", prompt:"A 10-year-old child from an agricultural community frequently walks barefoot. Stool testing before prolonged corticosteroid therapy demonstrates Strongyloides stercoralis. Ivermectin is prescribed. Why can ivermectin paralyze the parasite without producing comparable paralysis in the patient? A. Humans completely metabolize ivermectin before tissue distribution. B. Nematodes possess glutamate-gated chloride channels that humans lack. C. Ivermectin remains entirely within the intestinal lumen. D. Human acetylcholinesterase cannot bind ivermectin.", answer:"B. Nematodes possess glutamate-gated chloride channels that humans lack. P-glycoprotein at the blood-brain barrier adds a second layer of safety by pumping ivermectin out of the CNS."},
    {t:"case", label:"Question 5", prompt:"A 16-year-old from an endemic community in Leyte has chronic abdominal discomfort and hepatosplenomegaly. Stool examination demonstrates Schistosoma japonicum eggs. Praziquantel is prescribed. He is also taking carbamazepine for epilepsy. What is the MOST likely pharmacokinetic consequence? A. Increased praziquantel absorption. B. Reduced praziquantel metabolism. C. Reduced praziquantel exposure due to enzyme induction. D. Reduced renal elimination of praziquantel.", answer:"C. Reduced praziquantel exposure due to enzyme induction. Praziquantel is metabolized by CYP3A4, which carbamazepine induces."},
    {t:"note", label:"Source note", text:"The trans prints Question 5's options as A, 8, C, and D, with the second and third labels mistyped. They are read here as A, B, C and D."}
  ]}
  ],
  summary: [
    "The five questions are worm, stage, location, target and drug.",
    "Selective toxicity means exploiting a parasite feature we do not share, at a dose that spares the host.",
    "WHO estimates `1.5` billion people are infected, about `24%` of the world.",
    "More than `883` million children lived in areas needing preventive treatment in 2024.",
    "In Laguna, 1 in every 4 school children had at least one soil-transmitted helminth infection.",
    "The most common Philippine infections were ascariasis and trichuris.",
    "Philippine prevalence of soil-transmitted helminths is higher than `23%`.",
    "WHO recommends preventive chemotherapy where prevalence exceeds `20%`.",
    "The goal of mass deworming is to reduce worm burden and morbidity, not to eradicate every infection.",
    "Oplan Goodbye Bulate is the Philippine National Deworming Program, run with DepEd every January and July using albendazole.",
    "Helminths are multicellular eukaryotes with muscles, nerves, ion channels and metabolic pathways.",
    "Medically important helminths are nematodes, and the platyhelminths which split into cestodes and trematodes.",
    "Nematodes have a complete GI tract, a tough cuticle and a pseudocoelom.",
    "Nematode musculature is predominantly longitudinal, using a hydrostatic skeleton.",
    "Nematodes are usually dioecious and the female is often larger.",
    "Trematodes are flattened and leaf-shaped with an incomplete GI tract and no anus.",
    "Trematodes are covered by a tegument used for nutrient uptake and immune evasion.",
    "Trematodes are usually hermaphroditic, with Schistosoma the dioecious exception.",
    "The trematode life cycle runs egg, miracidium, snail, cercaria, often metacercaria, then adult.",
    "Cestodes are flattened, ribbon-like and segmented with no GI tract at all.",
    "Cestodes absorb nutrients across the tegument and each proglottid is hermaphroditic.",
    "Taenia solium from undercooked pork gives intestinal taeniasis.",
    "Taenia solium eggs ingested fecal-orally give cysticercosis.",
    "Ovicidal attacks eggs, larvicidal targets larvae, adulticidal targets adults, microfilaricidal targets filariae.",
    "The benzimidazoles are albendazole, mebendazole and thiabendazole.",
    "Benzimidazoles bind parasite beta-tubulin and inhibit microtubule synthesis.",
    "Benzimidazoles are bicyclic compounds fusing a benzene ring and an imidazole ring.",
    "Benzimidazoles have poor aqueous solubility, which limits absorption.",
    "Beta-tubulin binding uncouples oxidative phosphorylation.",
    "Beta-tubulin binding decreases mitochondrial fumarate reductase.",
    "Beta-tubulin binding decreases glucose transport and energy availability.",
    "Albendazole works on both intestinal and tissue parasites.",
    "Albendazole is erratically absorbed and absorption increases with fatty meals.",
    "Albendazole peaks at about `3` hours.",
    "Albendazole distributes into bile, CSF and hydatid cysts.",
    "Albendazole sulfoxide is the pharmacologically active metabolite.",
    "Albendazole's half-life is about `8 to 12` hours and metabolites go in urine.",
    "Ascariasis or enterobiasis takes albendazole `400 mg` orally once, repeated after 2 weeks for pinworm.",
    "Hookworm or trichuriasis takes albendazole `400 mg` daily for 3 days.",
    "Cutaneous larva migrans takes albendazole `400 mg` daily for 3 days.",
    "Visceral larva migrans takes albendazole `400 mg` twice daily for 5 days.",
    "Neurocysticercosis takes albendazole `400 mg` twice daily up to 21 days, with corticosteroids.",
    "Hydatid disease takes albendazole `400 mg` twice daily for at least 1 month.",
    "Mass deworming gives albendazole `400 mg` as a single dose.",
    "Neurocysticercosis comes from ingesting T. solium eggs, not from eating undercooked pork.",
    "Neurocysticercosis symptoms come largely from inflammation around degenerating cysts.",
    "Hydatid cysts form in the liver or lungs after ingestion of eggs from dog feces.",
    "Hydatid cyst rupture can cause dissemination and anaphylaxis.",
    "Hydatid disease is treated with albendazole plus PAIR or surgery.",
    "Albendazole raises liver enzymes with prolonged or high-dose therapy.",
    "Albendazole rarely causes leukopenia or pancytopenia with prolonged therapy.",
    "Albendazole causes reversible alopecia with prolonged therapy.",
    "Prolonged albendazole needs CBC and liver function monitoring.",
    "Albendazole is avoided in pregnancy.",
    "Mebendazole is under `10%` absorbed and `90%` protein-bound.",
    "Most mebendazole remains in the GI tract, so tissue penetration is limited to none.",
    "Cimetidine increases mebendazole levels.",
    "Phenytoin, phenobarbital, carbamazepine and ritonavir decrease mebendazole levels.",
    "Mebendazole's half-life is `2 to 6` hours.",
    "The active component of albendazole is the sulfoxide metabolite, while for mebendazole it is the parent drug.",
    "Mebendazole is contraindicated in pregnancy, being teratogenic in animals.",
    "Mebendazole needs caution in children under 2 years old.",
    "Mebendazole has rare reports of convulsions in liver cirrhosis.",
    "Thiabendazole peaks within `1 to 2` hours with a short half-life of `1.2` hours.",
    "Thiabendazole is almost completely metabolized to the 5-hydroxy form and `90%` excreted in urine within 48 hours.",
    "Thiabendazole can be absorbed through the skin.",
    "Thiabendazole can cause irreversible liver failure and Stevens-Johnson syndrome.",
    "Thiabendazole lost its place in the market because of toxicity.",
    "Ivermectin gives tonic paralysis, pyrantel gives spastic paralysis, piperazine gives flaccid paralysis.",
    "Ivermectin is a semisynthetic macrocyclic lactone from Streptomyces avermitilis.",
    "Ivermectin opens invertebrate glutamate-gated chloride channels.",
    "Ivermectin also enhances GABA-mediated inhibitory transmission.",
    "Ivermectin affects nematode nerve and pharyngeal muscle function.",
    "Ivermectin Tmax is `4` hours and a high-fat meal increases its bioavailability.",
    "Ivermectin's volume of distribution is `50 L` and it is about `93%` protein bound.",
    "Ivermectin is metabolized by CYP3A4 and excreted in feces.",
    "Ivermectin's half-life is about `16 to 18` hours.",
    "P-glycoprotein at the blood-brain barrier pumps ivermectin out of the CNS.",
    "Ivermectin is the drug of choice for Strongyloides at `200 mcg/kg` for 1 to 2 days.",
    "Ivermectin for onchocerciasis is `150 mcg/kg`, microfilaricidal but not reliably adulticidal.",
    "Ivermectin also treats scabies, pediculosis and cutaneous larva migrans.",
    "Strongyloides is acquired by skin penetration of larvae, not by ingestion.",
    "Strongyloides autoinfection lets infection persist for decades.",
    "Strongyloides hyperinfection in the immunosuppressed can disseminate and cause sepsis.",
    "Larva currens is the rash of strongyloidiasis.",
    "Onchocerciasis is river blindness, from the bite of the Simulium blackfly.",
    "Onchocerca adult worms form subcutaneous nodules while microfilariae damage skin and eyes.",
    "Ivermectin reactions in onchocerciasis start day 1 and peak day 2.",
    "Severe ivermectin reactions are treated with corticosteroids.",
    "Very high microfilarial burdens risk severe encephalopathy with ivermectin.",
    "Ivermectin needs caution with GABA-enhancing drugs.",
    "Pyrantel is a tetrahydropyrimidine agonist at nematode nicotinic ACh receptors.",
    "Pyrantel acts at the L-subtype levamisole-sensitive receptors.",
    "Pyrantel is poorly absorbed with peak plasma at `1 to 3` hours and over `50%` unchanged in feces.",
    "Pyrantel for pinworm is `11 mg` base per kg once, maximum `1 g`, repeated in 2 weeks.",
    "Pyrantel does not kill ova, so reinfection with pinworm is common and hygiene matters.",
    "Pinworm manifests as nocturnal perianal itching.",
    "Pyrantel is highly effective in ascariasis with a single dose usually sufficient.",
    "Pyrantel is only moderately effective in hookworm and heavy infection needs 3 days.",
    "Pyrantel has poor or no activity against Trichuris and Strongyloides.",
    "Pyrantel pharmacology in one line is poorly absorbed, concentrated in the gut, useful against intestinal roundworms.",
    "Piperazine is a GABA agonist at nematode muscle giving flaccid paralysis.",
    "Piperazine must never be combined with pyrantel because their actions oppose each other.",
    "Piperazine is readily absorbed with peak levels at `2 to 4` hours and is mostly excreted unchanged.",
    "Piperazine at high or accumulated doses causes neurotoxicity, ataxia, tremor, confusion and seizures.",
    "Moxidectin is a macrocyclic lactone approved for Onchocerca volvulus.",
    "Moxidectin Tmax is about `4` hours and it is `99.9%` protein bound.",
    "Moxidectin's apparent volume of distribution is about `2,400 L`.",
    "Moxidectin has minimal hepatic metabolism and negligible renal elimination.",
    "Moxidectin's terminal half-life is about `23` days in onchocerciasis.",
    "Moxidectin is a single `8 mg` oral dose and suppresses skin microfilariae longer than ivermectin.",
    "Moxidectin is not reliably macrofilaricidal.",
    "The filarial agents are diethylcarbamazine, doxycycline and ivermectin.",
    "Wuchereria and Brugia cause lymphedema, hydrocele and elephantiasis.",
    "Loa loa causes Calabar swelling and the eye worm.",
    "DEC is a synthetic piperazine derivative with strong microfilaricidal and minimal adult activity.",
    "DEC alters the microfilarial surface, increasing host-mediated clearance.",
    "DEC peaks at `1 to 2` hours and is eliminated mainly renally.",
    "DEC's half-life is `2 to 3` hours in acidic urine and `10` hours in alkaline urine.",
    "Lymphatic filariasis takes DEC `2 mg/kg` orally three times daily for 12 days.",
    "DEC also treats loiasis and tropical pulmonary eosinophilia.",
    "High Loa loa microfilaremia plus DEC risks severe encephalopathy.",
    "DEC is avoided in onchocerciasis because of severe Mazzotti-type reactions, and ivermectin is preferred.",
    "Wolbachia are intracellular Gram-negative endosymbionts inside filarial worms.",
    "Wolbachia matter for embryogenesis, female worm fertility and adult worm survival.",
    "Doxycycline blocks aminoacyl-tRNA entry at the A site of the bacterial 30S subunit.",
    "Eliminating Wolbachia stops embryogenesis and decreases worm viability.",
    "Schistosome adult worms live in the venous circulation and their eggs drive the disease.",
    "Schistosomiasis is acquired when cercariae in freshwater penetrate the skin.",
    "S. japonicum is endemic in the Philippines and gives intestinal and hepatosplenic disease.",
    "S. haematobium gives urinary disease.",
    "Katayama syndrome is the acute phase of schistosomiasis.",
    "Schistosome eggs cause granulomatous inflammation, periportal fibrosis and portal hypertension.",
    "Praziquantel is a synthetic pyrazinoisoquinoline trematocide and cestocide.",
    "Praziquantel increases calcium permeability, giving spastic paralysis and tegumental damage.",
    "Mature schistosomes are highly susceptible to praziquantel while immature ones are less so.",
    "Praziquantel bioavailability is about `80%` with peak plasma at `1 to 3` hours.",
    "Praziquantel is about `80%` protein bound and crosses the blood-brain barrier.",
    "Praziquantel is metabolized by CYP3A4 with a short plasma half-life of `1 to 2` hours.",
    "Praziquantel is the drug of choice for schistosomiasis against all major human species.",
    "Praziquantel also covers Paragonimus, Clonorchis, Opisthorchis, Taenia, Diphyllobothrium and Hymenolepis.",
    "Fasciola hepatica responds poorly to praziquantel.",
    "Praziquantel in neurocysticercosis is given with corticosteroids because killing cysts worsens edema and seizures.",
    "Triclabendazole is a benzimidazole highly active against Fasciola, covering immature and adult worms.",
    "Triclabendazole absorption is markedly increased by food.",
    "Triclabendazole is metabolized to an active sulfoxide then to the sulfone.",
    "Triclabendazole is the drug of choice for fascioliasis.",
    "Biliary colic after triclabendazole may reflect dying or migrating worms.",
    "Bithionol is an older halogenated phenol with a `90%` cure rate for pulmonary paragonimiasis.",
    "Bithionol is given after meals on alternate days for 10 to 15 days.",
    "Bithionol causes rash and photosensitivity.",
    "Metrifonate is an organophosphate converted nonenzymatically to dichlorvos.",
    "Metrifonate inhibits acetylcholinesterase, raising ACh at the parasite neuromuscular junction.",
    "Metrifonate is mainly for S. haematobium and is largely replaced by praziquantel.",
    "Metrifonate must not be given with other cholinesterase inhibitors or organophosphates.",
    "Oxamniquine is a prodrug activated by a sulfotransferase within S. mansoni.",
    "Oxamniquine causes characteristic dizziness and drowsiness and reddish-orange urine.",
    "Oxamniquine needs caution in patients with seizure disorders.",
    "Cestodes are a scolex plus proglottids with no alimentary tract.",
    "Adult cestodes are luminal while larval forms may invade tissues.",
    "Niclosamide is a luminal cestocide targeting mitochondrial energy metabolism.",
    "Niclosamide uncouples oxidative phosphorylation, killing the scolex and proximal segments.",
    "Niclosamide is poorly absorbed and ineffective against tissue larvae.",
    "Niclosamide treats intestinal Taenia saginata and Hymenolepis nana.",
    "Microtubules are hit by albendazole and mebendazole, ion channels by ivermectin and pyrantel.",
    "The tegument is hit by praziquantel and energy metabolism by niclosamide."
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
  {q:"What are the five questions of the pharmacologic framework?", lvl:1, opts:["Species, sex, size, site, severity", "Worm, stage, location, target, drug", "Host, habitat, hygiene, history, hope", "Dose, duration, delivery, danger, drug"], a:1, r:"**WORM, STAGE, LOCATION, TARGET, DRUG** (Sec. I)."},
  {q:"How many people does WHO estimate are infected with helminths?", lvl:1, opts:["About 150 million worldwide", "About 15 billion worldwide", "About 500,000 worldwide", "About 1.5 billion"], a:3, r:"WHO estimates that about 1.5 billion people are infected with helminth infections, which is roughly around `24%` of the world's population (Sec. II)."},
  {q:"How many children lived in areas needing preventive treatment in 2024?", lvl:1, opts:["More than 83 million children", "More than 8.8 billion children", "Fewer than 10 million children", "More than 883 million"], a:3, r:"In 2024 alone, more than 883 million children worldwide were living in areas which require them to receive preventive treatment (Sec. II)."},
  {q:"What did the Laguna school study find?", lvl:1, opts:["1 in every 40 children had a helminth infection", "1 in every 4 children had a soil-transmitted helminth", "Every single child surveyed carried at least two different worms", "No child surveyed had any helminth infection"], a:1, r:"In Laguna, 1 in every 4 school children had at least 1 soil transmitted helminth infection (Sec. II)."},
  {q:"Which two infections were commonest in that study?", lvl:1, opts:["Enterobiasis and hookworm infection", "Strongyloidiasis and taeniasis", "Schistosomiasis and fascioliasis", "Ascariasis and trichuris"], a:3, r:"**Most common infections were ascariasis and trichuris** (Sec. II)."},
  {q:"Above what prevalence does WHO recommend preventive chemotherapy?", lvl:1, opts:["50 percent of the population", "5 percent of the population", "20 percent", "80 percent of the population"], a:2, r:"WHO recommends preventive chemotherapy for children in areas where prevalence exceeds `20%` (Sec. II)."},
  {q:"What is the goal of mass deworming?", lvl:1, opts:["Eradicate every single infection in the community", "Prevent any individual child in the area from ever being reinfected", "Replace sanitation improvements in endemic areas", "Reduce worm burden, prevent morbidity and control infection"], a:3, r:"The goal is not to eradicate every infection but to reduce worm burden, prevent morbidity, and control infection at the population level (Sec. II)."},
  {q:"What is the Philippine National Deworming Program called?", lvl:1, opts:["Oplan Goodbye Bulate", "Oplan Tokhang sa Bulate", "Programang Pambansang Deworming", "Project Bulate Zero Philippines"], a:0, r:"**Known as Oplan Goodbye Bulate** (Sec. II)."},
  {q:"When is the national deworming carried out, and with which drug?", lvl:1, opts:["Every March and September, using mebendazole", "Every January and July, using albendazole", "Every June only, using pyrantel pamoate", "Every December only, using praziquantel"], a:1, r:"Usually carried out every January and July, providing routine deworming to children in endemic communities using albendazole (Sec. II)."},
  {q:"Through which three stages do helminths develop?", lvl:1, opts:["Egg, larval or juvenile, adult or mature", "Spore, trophozoite, cyst", "Sporozoite, schizont, gametocyte", "Miracidium, cercaria, metacercaria"], a:0, r:"Develop through these stages: egg, larval (juvenile), adult (mature) (Sec. III)."},
  {q:"How are medically important helminths divided?", lvl:1, opts:["Nematodes, cestodes and protozoa together as three equal groups", "Flukes and tapeworms only, with no third group", "Nematodes, and platyhelminths split into cestodes and trematodes", "Round, flat and segmented worms with no further split"], a:2, r:"Nematodes (Roundworms); Platyhelminths (Flatworms): Cestodes (Tapeworms), Trematodes (Flukes) (Sec. III)."},
  {q:"What kind of gastrointestinal tract do nematodes have?", lvl:1, opts:["Incomplete, with no anus", "Absent altogether", "Complete, from mouth to anus", "Present only in the larval stage"], a:2, r:"Complete (mouth to esophagus to intestine to anus) (Sec. IV)."},
  {q:"What covers the nematode body?", lvl:1, opts:["A metabolically active tegument", "A chitinous exoskeleton", "A tough cuticle", "A ciliated epithelium"], a:2, r:"**Body covering: tough cuticle** (Sec. IV)."},
  {q:"What body cavity do nematodes have?", lvl:1, opts:["A true coelom lined by mesoderm", "None at all, being acoelomate", "Pseudocoelom", "A hemocoel filled with hemolymph"], a:2, r:"**Body cavity: pseudocoelom** (Sec. IV)."},
  {q:"How is the nematode musculature arranged?", lvl:1, opts:["Predominantly longitudinal, using a hydrostatic skeleton", "Circular only, used for peristaltic crawling", "Circular and longitudinal muscle in roughly equal proportion", "Striated and attached to a rigid endoskeleton"], a:0, r:"Predominantly longitudinal (uses hydrostatic skeleton) (Sec. IV)."},
  {q:"How do nematodes reproduce?", lvl:1, opts:["Usually dioecious, with the female often larger", "Usually hermaphroditic, each worm self-fertilizing", "By simple binary fission of the adult worm", "Only asexually inside the intermediate host"], a:0, r:"Usually dioecious (separate male and female); female often larger (Sec. IV)."},
  {q:"What body form do trematodes have?", lvl:1, opts:["Flattened, ribbon-like, segmented", "Elongated, cylindrical, unsegmented", "Flattened, leaf-shaped, unsegmented", "Spherical with a thick protective cyst wall"], a:2, r:"**Flattened, leaf-shaped, unsegmented** (Sec. V)."},
  {q:"What kind of gastrointestinal tract do trematodes have?", lvl:1, opts:["Incomplete, with intestinal ceca and no anus", "Complete, from mouth through to the anus", "Absent altogether, with no mouth at all", "Replaced entirely by a specialized absorptive sucker organ"], a:0, r:"Incomplete (mouth to pharynx to intestinal ceca; no anus) (Sec. V)."},
  {q:"Which trematode is the exception to hermaphroditism?", lvl:1, opts:["Fasciola hepatica", "Schistosoma", "Paragonimus westermani", "Clonorchis sinensis"], a:1, r:"Usually hermaphroditic. Exception: Schistosoma (dioecious) (Sec. V)."},
  {q:"What is the simplified trematode life cycle?", lvl:1, opts:["Egg, larva, adult with no intermediate host at all", "Egg, then cysticercus, then hydatid cyst, then adult tapeworm", "Sporozoite, schizont, merozoite, gametocyte", "Egg, miracidium, snail, cercaria, often metacercaria, adult"], a:3, r:"Egg to miracidium to snail to cercaria to (often metacercaria) to adult (Sec. V)."},
  {q:"What body form do cestodes have?", lvl:1, opts:["Flattened, leaf-shaped, unsegmented", "Elongated, cylindrical, unsegmented", "Coiled and encased in a chitinous shell", "Flattened, ribbon-like, segmented"], a:3, r:"**Flattened, ribbon-like, segmented** (Sec. VI)."},
  {q:"What gastrointestinal tract do cestodes have?", lvl:1, opts:["A complete tract from mouth through to anus", "None at all, with no mouth, intestine or anus", "An incomplete tract ending in blind ceca", "A simple tract present only in the proglottids"], a:1, r:"**Absent (no mouth, no intestine, no anus)** (Sec. VI)."},
  {q:"How do cestodes obtain nutrients?", lvl:1, opts:["Absorbed across the tegument", "Ingested through a muscular pharynx", "Taken up through the suckers of the scolex", "Produced internally by symbiotic bacteria"], a:0, r:"Tegument (absorbs nutrients from host) (Sec. VI)."},
  {q:"What does ingestion of T. solium eggs cause?", lvl:1, opts:["Intestinal taeniasis with adult worms", "Cysticercosis", "Hydatid disease of the liver", "Echinococcosis of the lung"], a:1, r:"T. solium: ingestion of eggs may deposit in the brain, giving cysticercosis (Sec. VI)."},
  {q:"What does the term ovicidal mean?", lvl:1, opts:["Targets the larval stage", "Targets the adult worm", "Attacks an egg", "Targets circulating microfilariae"], a:2, r:"**Ovicidal: attacks an egg** (Sec. VII)."},
  {q:"What does microfilaricidal mean?", lvl:1, opts:["Targets tissue nematodes, the filariae", "Targets eggs before they hatch", "Targets the adult intestinal roundworms", "Targets the snail intermediate host"], a:0, r:"**Microfilaricidal: targets tissue nematodes (filariae)** (Sec. VII)."},
  {q:"Which three drugs are the benzimidazoles?", lvl:1, opts:["Ivermectin, pyrantel, piperazine", "Praziquantel, triclabendazole, bithionol", "Albendazole, mebendazole, thiabendazole", "Niclosamide, metrifonate, oxamniquine"], a:2, r:"Albendazole, Mebendazole, Thiabendazole (Sec. VIII)."},
  {q:"What is the benzimidazole target?", lvl:1, opts:["Parasite beta-tubulin", "Glutamate-gated chloride channels", "Nicotinic acetylcholine receptors", "Mitochondrial energy metabolism"], a:0, r:"Core pharmacodynamic target: parasite B-tubulin (Sec. VIII)."},
  {q:"What two rings make up a benzimidazole?", lvl:1, opts:["A pyrazine ring fused to an isoquinoline ring", "A quinoline ring fused to a methanol group", "Two fused pyrimidine rings", "A benzene ring fused to an imidazole ring"], a:3, r:"Bicyclic aromatic compounds formed by fusing a benzene ring and an imidazole ring (Sec. VIII)."},
  {q:"Which solubility property limits benzimidazole absorption?", lvl:1, opts:["Excessive water solubility", "Complete insolubility in lipid", "Instability at gastric pH", "Poor aqueous solubility"], a:3, r:"Poor aqueous solubility: affects absorption (Sec. VIII)."},
  {q:"Which enzyme falls after beta-tubulin binding?", lvl:1, opts:["Dihydrofolate reductase of the worm", "Acetylcholinesterase at the junction", "Mitochondrial fumarate reductase", "Sulfotransferase in the tegument"], a:2, r:"Decreased mitochondrial fumarate reductase (Sec. VIII)."},
  {q:"Which albendazole metabolite is the active one?", lvl:1, opts:["Albendazole sulfone itself", "Dichlorvos", "Tizoxanide", "Albendazole sulfoxide"], a:3, r:"Albendazole sulfoxide (pharmacologically active metabolite) (Sec. IX)."},
  {q:"What is albendazole's half-life?", lvl:1, opts:["About 8 to 12 hours", "About 1.2 hours only", "About 23 days in most patients", "About 2 to 6 hours"], a:0, r:"Half-life: about `8-12` hours (Sec. IX)."},
  {q:"What is the albendazole dose for ascariasis?", lvl:1, opts:["400 mg orally as a single dose", "400 mg orally twice daily for 21 days", "200 mcg/kg orally for 1 to 2 days", "11 mg base per kg orally once"], a:0, r:"Ascariasis / Enterobiasis: `400 mg` PO single dose (Sec. IX)."},
  {q:"What is the albendazole regimen for neurocysticercosis?", lvl:1, opts:["400 mg once daily for 3 days only", "400 mg as a single dose, repeated at 2 weeks", "8 mg as a single oral dose", "400 mg twice daily, up to 21 days"], a:3, r:"Neurocysticercosis: `400 mg` BID, up to 21 days, with or without praziquantel (Sec. IX)."},
  {q:"What is the albendazole regimen for hydatid disease?", lvl:1, opts:["400 mg twice daily for at least 1 month", "400 mg daily for 3 days only", "400 mg as a single dose once", "200 mcg/kg weekly for 4 consecutive weeks"], a:0, r:"Hydatid disease (Echinococcus): `400 mg` BID for at least 1 month; often longer (Sec. IX)."},
  {q:"How is neurocysticercosis acquired?", lvl:1, opts:["Eating undercooked pork with larval cysts", "Fecal-oral ingestion of T. solium eggs", "A bite from an infected blackfly", "Skin penetration by infective larvae"], a:1, r:"Fecal-oral ingestion of T. solium eggs from a human tapeworm carrier, not directly from eating undercooked pork (Sec. X)."},
  {q:"Where do hydatid cysts usually form?", lvl:1, opts:["Liver or lungs", "Brain and spinal cord", "Lymphatics and subcutaneous tissue", "Urinary bladder wall"], a:0, r:"Larval Echinococcus forms fluid-filled hydatid cysts, usually in the liver or lungs (Sec. XI)."},
  {q:"How are Echinococcus eggs acquired?", lvl:1, opts:["Eating undercooked beef or pork", "Ingestion of eggs from dog feces", "Freshwater contact with cercariae", "Bite of an infected mosquito"], a:1, r:"**Ingestion of eggs from dog feces** (Sec. XI)."},
  {q:"What can hydatid cyst rupture cause?", lvl:1, opts:["Portal hypertension and ascites", "Seizures and hydrocephalus", "Dissemination and anaphylaxis", "Blindness and chronic dermatitis"], a:2, r:"**Cyst rupture can cause dissemination and anaphylaxis** (Sec. XI)."},
  {q:"Which rare marrow effect does prolonged albendazole cause?", lvl:1, opts:["Polycythemia with raised hematocrit", "Leukopenia or pancytopenia", "Isolated eosinophilia only", "Megaloblastic anemia"], a:1, r:"Bone marrow suppression: rare; leukopenia/pancytopenia with prolonged therapy (Sec. XII)."},
  {q:"Which reversible effect follows prolonged albendazole?", lvl:1, opts:["Permanent retinopathy", "Alopecia", "Peripheral neuropathy", "Irreversible ototoxicity"], a:1, r:"**Alopecia: reversible, with prolonged therapy** (Sec. XII)."},
  {q:"What must be monitored during prolonged albendazole?", lvl:1, opts:["Serum calcium and magnesium", "Electrocardiogram and troponin", "Thyroid function tests", "CBC and liver function tests"], a:3, r:"Prolonged therapy: monitor CBC + Liver Function tests (Sec. XII)."},
  {q:"How much of an oral mebendazole dose is absorbed?", lvl:1, opts:["About 80 percent", "About 50 percent", "Under 10 percent", "Essentially all of it"], a:2, r:"Only under `10%` absorbed after an oral dose (increases with fatty meal) (Sec. XIII)."},
  {q:"Which drug increases mebendazole levels?", lvl:1, opts:["Phenytoin", "Cimetidine", "Carbamazepine", "Ritonavir"], a:1, r:"**Increased by: Cimetidine** (Sec. XIII)."},
  {q:"What is mebendazole's half-life?", lvl:1, opts:["2 to 6 hours", "8 to 12 hours", "1.2 hours", "23 days"], a:0, r:"Half-life: `2-6` hours (Sec. XIII)."},
  {q:"Which active component does mebendazole rely on?", lvl:1, opts:["The parent drug", "The sulfoxide metabolite", "The sulfone metabolite", "A reactive DNA-binding metabolite"], a:0, r:"Active component: Albendazole sulfoxide metabolite, Mebendazole parent drug (Sec. XIII)."},
  {q:"What is thiabendazole's half-life?", lvl:1, opts:["8 to 12 hours", "1.2 hours", "2 to 6 hours", "16 to 18 hours"], a:1, r:"**Short half-life: `1.2` hours** (Sec. XIV)."},
  {q:"Which severe reactions can thiabendazole cause?", lvl:1, opts:["Aplastic anemia and agranulocytosis", "Retinopathy and irreversible ototoxicity", "Irreversible liver failure and Stevens-Johnson syndrome", "Acute pancreatitis together with a reactive encephalopathy"], a:2, r:"Rare: neuropsychiatric symptoms, irreversible liver failure, Stevens-Johnson syndrome (Sec. XIV)."},
  {q:"What paralysis does ivermectin produce?", lvl:1, opts:["Spastic paralysis of the worm", "Flaccid paralysis of the worm", "Tonic paralysis", "No paralysis, only starvation"], a:2, r:"**Ivermectin: hyperpolarization leading to tonic paralysis** (Sec. XV)."},
  {q:"What paralysis does pyrantel produce?", lvl:1, opts:["Tonic paralysis of the worm", "Flaccid paralysis of the worm", "Reversible partial paralysis only", "Spastic paralysis"], a:3, r:"**Pyrantel: depolarization leading to spastic paralysis** (Sec. XV)."},
  {q:"What paralysis does piperazine produce?", lvl:1, opts:["Spastic paralysis of the worm", "Tonic paralysis of the worm", "Flaccid paralysis", "Paralysis only of the pharyngeal muscle"], a:2, r:"Piperazine: impaired neuromuscular transmission leading to flaccid paralysis (Sec. XV)."},
  {q:"From which organism is ivermectin derived?", lvl:1, opts:["Streptomyces nodosus", "Streptomyces avermitilis", "Penicillium notatum", "Saccharopolyspora erythraea"], a:1, r:"Semisynthetic macrocyclic lactone (avermectin family) derived from Streptomyces avermitilis (Sec. XVI)."},
  {q:"What is ivermectin's primary molecular target?", lvl:1, opts:["Nematode nicotinic acetylcholine receptor subunits", "Invertebrate glutamate-gated chloride channels", "Parasite beta-tubulin at a binding site", "Mitochondrial fumarate reductase"], a:1, r:"**Primary target: invertebrate glutamate-gated Cl- (GluCl) channels** (Sec. XVI)."},
  {q:"What is ivermectin's volume of distribution?", lvl:1, opts:["50 L", "2,400 L", "5 L in a typical adult", "500 L in a typical adult"], a:0, r:"**Volume of distribution = `50 L`** (Sec. XVI)."},
  {q:"Which enzyme metabolizes ivermectin?", lvl:1, opts:["CYP3A4", "CYP2D6", "CYP2C19", "Plasma cholinesterase"], a:0, r:"**Extensive hepatic metabolism mediated by CYP3A4** (Sec. XVI)."},
  {q:"What is ivermectin's half-life?", lvl:1, opts:["About 1.2 hours", "About 23 days in most patients", "About 16 to 18 hours", "About 2 to 4 hours"], a:2, r:"Half life: about `16-18` hrs (Sec. XVI)."},
  {q:"Which transporter keeps ivermectin out of the human CNS?", lvl:1, opts:["The PfCRT efflux transporter", "The organic anion transporter", "Sodium-potassium ATPase", "P-glycoprotein (ABCB1)"], a:3, r:"In the blood-brain barrier we have the P-Glycoprotein (ABCB1), and it pumps Ivermectin out of the CNS (Sec. XVI)."},
  {q:"What is the ivermectin dose for strongyloidiasis?", lvl:1, opts:["200 mcg/kg orally for 1 to 2 days", "150 mcg/kg orally as a single dose", "11 mg base per kg orally once", "400 mg orally twice daily"], a:0, r:"Strongyloides stercoralis: `200 mcg/kg` PO for 1-2 days (Sec. XVI)."},
  {q:"What is the ivermectin dose for onchocerciasis?", lvl:1, opts:["150 mcg/kg", "200 mcg/kg for 1 to 2 days", "8 mg as a single oral dose", "2 mg/kg three times daily"], a:0, r:"**Onchocerca volvulus: `150 mcg/kg`** (Sec. XVI)."},
  {q:"How is Strongyloides acquired?", lvl:1, opts:["Skin penetration by infective larvae in soil", "Ingestion of embryonated eggs present in food", "A bite from an infected blackfly", "Freshwater contact with cercariae"], a:0, r:"Acquired when infective larvae in contaminated soil penetrate the skin (not ingestion) (Sec. XVII)."},
  {q:"What does Strongyloides autoinfection allow?", lvl:1, opts:["Transmission directly between people", "Development of resistance to ivermectin", "Spontaneous clearance within weeks", "Infection may persist for decades"], a:3, r:"AUTOINFECTION: infection may persist for decades (Sec. XVII)."},
  {q:"What is the rash of strongyloidiasis called?", lvl:1, opts:["Calabar swelling", "Erythema migrans", "Larva currens", "Cutaneous larva migrans"], a:2, r:"Often asymptomatic; abdominal pain, diarrhea, rash/larva currens, cough/wheeze (Sec. XVII)."},
  {q:"Which fly transmits Onchocerca volvulus?", lvl:1, opts:["The Anopheles mosquito", "The Simulium blackfly", "The Glossina tsetse fly", "The Phlebotomus sandfly"], a:1, r:"Acquired through a bite of infected Simulium blackfly (Sec. XVIII)."},
  {q:"Which stage of Onchocerca causes blindness?", lvl:1, opts:["The microfilariae reaching skin and eyes", "The adult worms living in the subcutaneous nodules", "The eggs trapped in the conjunctiva", "The infective larvae in the blackfly"], a:0, r:"Microfilariae reach skin and eyes and are the major disease manifestation leading to blindness (Sec. XVIII)."},
  {q:"When does the ivermectin reaction in onchocerciasis peak?", lvl:1, opts:["Day 2, having started on day 1", "Day 7, having started on day 5", "Within the first hour of dosing", "Only after the second weekly dose"], a:0, r:"Usually day 1, peaks Day 2 (Sec. XIX)."},
  {q:"How is a severe ivermectin reaction treated?", lvl:1, opts:["Corticosteroids", "Antihistamines alone", "Intravenous fluids alone", "Stopping all antihelmintic therapy forever"], a:0, r:"Severe reaction: corticosteroids (Sec. XIX)."},
  {q:"What class of drug is pyrantel pamoate?", lvl:1, opts:["Macrocyclic lactone", "Pyrazinoisoquinoline derivative", "Halogenated phenol", "Tetrahydropyrimidine"], a:3, r:"Tetrahydropyrimidine antihelminthic (Sec. XX)."},
  {q:"At which receptor subtype does pyrantel act?", lvl:1, opts:["The GABA-A receptor found on the nematode muscle cell membrane", "The glutamate-gated chloride channel", "The L-subtype levamisole-sensitive nicotinic receptor", "The TRP calcium channel of the tegument"], a:2, r:"Agonist at nematode nicotinic ACh receptors (nAChRs), particularly L-subtype (levamisole-sensitive) receptors (Sec. XX)."},
  {q:"What is the pyrantel dose for pinworm?", lvl:1, opts:["400 mg given orally once, then repeated at 2 weeks", "200 mcg/kg orally for 1 to 2 days", "2 mg/kg three times daily for 12 days", "11 mg base per kg orally once, maximum 1 g"], a:3, r:"`11 mg` base/kg PO once (max `1 g`) (Sec. XX)."},
  {q:"Why is the pyrantel dose repeated in 2 weeks?", lvl:1, opts:["It is cleared too quickly from the gut", "It does not kill ova", "Resistance develops within days", "The first dose is deliberately subtherapeutic"], a:1, r:"Repeat in 2 weeks: does not kill ova (Sec. XX)."},
  {q:"Against which two worms does pyrantel have poor or no activity?", lvl:1, opts:["Ascaris and Enterobius", "Hookworm and Trichostrongylus", "Taenia and Hymenolepis", "Trichuris and Strongyloides"], a:3, r:"Poor/no activity: Trichuris, Strongyloides (Sec. XX)."},
  {q:"What kind of agonist is piperazine?", lvl:1, opts:["A nicotinic agonist at the nerve terminal", "A glutamate agonist at the chloride channel", "An adrenergic agonist at the tegument", "A GABA agonist at nematode muscle"], a:3, r:"GABA agonist at nematode muscle, activating GABA-gated Cl- channels (Sec. XXI)."},
  {q:"Which drug must never be combined with piperazine?", lvl:1, opts:["Albendazole", "Praziquantel", "Niclosamide", "Pyrantel"], a:3, r:"DO NOT COMBINE WITH PYRANTEL: their actions oppose one another (Sec. XXI)."},
  {q:"What is moxidectin's terminal half-life in onchocerciasis?", lvl:1, opts:["About 16 to 18 hours", "About 8 to 12 hours", "About 1 to 2 hours", "About 23 days"], a:3, r:"Terminal half-life about `23` days in patients with onchocerciasis (Sec. XXII)."},
  {q:"What is moxidectin's apparent volume of distribution?", lvl:1, opts:["About 50 L in a typical adult", "About 5 L in a typical adult", "About 100 L in a typical adult", "About 2,400 L"], a:3, r:"Very large apparent Vd about `2,400 L` (Sec. XXII)."},
  {q:"What is the moxidectin dose for onchocerciasis?", lvl:1, opts:["A single 8 mg oral dose", "150 mcg/kg orally once", "400 mg twice daily for a month", "2 mg/kg three times daily for 12 days"], a:0, r:"Single `8-mg` oral dose in eligible patients (Sec. XXII)."},
  {q:"Which worms cause lymphatic filariasis?", lvl:1, opts:["Wuchereria and Brugia", "Onchocerca volvulus alone", "Loa loa and Mansonella", "Strongyloides and Trichuris"], a:0, r:"Lymphatic filariasis: Wuchereria, Brugia, giving lymphedema, hydrocele, elephantiasis (Sec. XXIII)."},
  {q:"What does Loa loa cause?", lvl:1, opts:["Lymphedema and hydrocele", "Pruritic dermatitis and eventual blindness", "Portal hypertension and ascites", "Calabar swelling and the eye worm"], a:3, r:"Loiasis: Loa loa, giving Calabar swelling (localized angioedema), eye worm (Sec. XXIII)."},
  {q:"What chemical class is diethylcarbamazine?", lvl:1, opts:["A macrocyclic lactone of the avermectin family", "A tetrahydropyrimidine", "A synthetic piperazine derivative", "A halogenated phenol"], a:2, r:"Synthetic piperazine derivative; classic antifilarial drug (Sec. XXIV)."},
  {q:"What is DEC's half-life in alkaline urine?", lvl:1, opts:["2 to 3 hours as in acidic urine", "23 days as for moxidectin", "1 to 2 hours as for praziquantel", "10 hours"], a:3, r:"Acidic urine: half life `2-3` hours. Alkaline urine: half life `10` hours (Sec. XXIV)."},
  {q:"What is the DEC regimen for lymphatic filariasis?", lvl:1, opts:["2 mg/kg orally three times daily for 12 days", "400 mg orally twice daily for 21 days", "8 mg as a single oral dose", "150 mcg/kg orally once"], a:0, r:"Lymphatic filariasis: `2 mg/kg` PO TID for 12 days (Sec. XXIV)."},
  {q:"What are Wolbachia?", lvl:1, opts:["Intracellular Gram-negative bacterial endosymbionts", "Protozoal parasites living in the filarial worm's gut", "Viral particles within microfilariae", "Fungal spores carried on the cuticle"], a:0, r:"Intracellular Gram-negative bacterial endosymbionts that live within tissues of several filarial nematodes (Sec. XXV)."},
  {q:"Where does doxycycline bind?", lvl:1, opts:["The bacterial 30S ribosomal subunit", "The bacterial 50S ribosomal subunit", "Parasite beta-tubulin", "The glutamate-gated chloride channel"], a:0, r:"Binds bacterial 30S ribosomal subunit; blocks aminoacyl-tRNA entry at the A site (Sec. XXV)."},
  {q:"Which Schistosoma species is endemic in the Philippines?", lvl:1, opts:["S. mansoni", "S. haematobium", "S. japonicum", "S. intercalatum"], a:2, r:"S. japonicum gives intestinal/hepatosplenic disease and is endemic in the Philippines (Sec. XXVI)."},
  {q:"Which Schistosoma species gives urinary disease?", lvl:1, opts:["S. japonicum", "S. haematobium", "S. mansoni", "All three equally"], a:1, r:"**S. haematobium gives urinary disease** (Sec. XXVI)."},
  {q:"What is the acute phase of schistosomiasis called?", lvl:1, opts:["Mazzotti reaction", "Calabar swelling", "Katayama syndrome", "Larva currens"], a:2, r:"Acute: fever, abdominal symptoms plus Katayama syndrome (Sec. XXVI)."},
  {q:"What chemical class is praziquantel?", lvl:1, opts:["Semisynthetic macrocyclic lactone", "Synthetic pyrazinoisoquinoline derivative", "Tetrahydroquinoline derivative", "Organophosphate compound"], a:1, r:"**Synthetic pyrazinoisoquinoline derivative** (Sec. XXVII)."},
  {q:"What ion does praziquantel let into the parasite?", lvl:1, opts:["Calcium", "Chloride", "Potassium", "Magnesium"], a:0, r:"Increases Ca2+ permeability leading to spastic paralysis plus tegumental damage (Sec. XXVII)."},
  {q:"What is praziquantel's oral bioavailability?", lvl:1, opts:["About 80 percent", "About 10 percent", "About 30 percent", "Essentially complete at 100 percent"], a:0, r:"**Bioavailability about `80%`** (Sec. XXVII)."},
  {q:"What is praziquantel's plasma half-life?", lvl:1, opts:["About 16 to 18 hours", "About 23 days in most patients", "About 1 to 2 hours", "About 8 to 12 hours"], a:2, r:"Parent drug has a short plasma half-life of about `1-2` hours (Sec. XXVII)."},
  {q:"Which fluke responds poorly to praziquantel?", lvl:1, opts:["Paragonimus westermani", "Clonorchis sinensis", "Fasciola hepatica", "Schistosoma mansoni"], a:2, r:"Important exception: Fasciola hepatica responds poorly to praziquantel (Sec. XXVII)."},
  {q:"What is the drug of choice for fascioliasis?", lvl:1, opts:["Praziquantel", "Niclosamide", "Oxamniquine", "Triclabendazole"], a:3, r:"Drug of choice: FASCIOLIASIS {HL} (Sec. XXVIII)."},
  {q:"What cure rate does bithionol give in pulmonary paragonimiasis?", lvl:1, opts:["50 percent of treated patients", "90 percent", "20 percent of treated patients", "Under 10 percent of patients"], a:1, r:"**`90%` cure rate for pulmonary paragonimiasis** (Sec. XXIX)."},
  {q:"What is metrifonate converted to?", lvl:1, opts:["Albendazole sulfoxide", "Tizoxanide", "A reactive DNA-binding metabolite", "Dichlorvos"], a:3, r:"**Organophosphate compound converted nonenzymatically to dichlorvos** (Sec. XXIX)."},
  {q:"Which species does metrifonate mainly treat?", lvl:1, opts:["S. mansoni", "S. japonicum", "S. haematobium", "Fasciola hepatica"], a:2, r:"**Narrow clinical spectrum: mainly S. haematobium {HL}** (Sec. XXIX)."},
  {q:"Which enzyme activates oxamniquine?", lvl:1, opts:["A sulfotransferase within S. mansoni", "Acetylcholinesterase of the worm", "A hepatic CYP3A4 isoform", "Mitochondrial fumarate reductase"], a:0, r:"Prodrug activated within S. mansoni by the enzyme sulfotransferase (Sec. XXIX)."},
  {q:"Which urine change does oxamniquine cause?", lvl:1, opts:["Dark brown urine from hemolysis", "Cloudy white urine", "Reddish-orange urine", "Green discoloration of urine"], a:2, r:"**Reddish-orange urine** (Sec. XXIX)."},
  {q:"What does niclosamide target?", lvl:1, opts:["Parasite beta-tubulin binding sites", "Parasite mitochondrial energy metabolism", "Nematode nicotinic receptors", "Tegumental calcium channels"], a:1, r:"**Targets parasite mitochondrial energy metabolism {HL}** (Sec. XXX)."},
  {q:"Why is niclosamide useless in neurocysticercosis?", lvl:1, opts:["It is inactivated by cerebrospinal fluid before it reaches the cyst", "It is poorly absorbed and ineffective against tissue larvae", "It is active only against trematodes", "It is destroyed by gastric acid"], a:1, r:"Minimal systemic exposure; ineffective against tissue larvae (neurocysticercosis) (Sec. XXX)."},
  {q:"Which two drugs target microtubules in the summary framework?", lvl:1, opts:["Ivermectin and pyrantel", "Albendazole and mebendazole", "Praziquantel and triclabendazole", "Niclosamide and metrifonate"], a:1, r:"**Microtubules: albendazole, mebendazole** (Sec. XXXI)."},
  {q:"Which drug targets the tegument in the summary framework?", lvl:1, opts:["Niclosamide", "Ivermectin", "Praziquantel", "Albendazole"], a:2, r:"**Tegument: praziquantel** (Sec. XXXI)."}
  ]},
  { key:"exam2", label:"Application and Analysis", items:[
  {q:"Why is selective toxicity harder with helminths than with bacteria?", lvl:3, opts:["Helminths have much thicker and tougher cell walls than bacteria do", "Helminths reproduce far faster than bacteria do", "Helminths live only inside human cells", "Helminths are multicellular eukaryotes much closer to us biologically"], a:3, r:"Helminths are different as they are much closer to us biologically: they have muscles, nerves, ion channels, proteins, metabolic pathways, and a complete gastrointestinal tract (Sec. III)."},
  {q:"What two conditions must an antihelmintic meet?", lvl:3, opts:["Reach the brain, and be given once weekly", "Be absorbed completely, and be excreted renally", "Kill every stage of the worm in a single dose", "Exploit a feature unlike ours, at a dose that spares the host"], a:3, r:"They must exploit a feature of a parasite that is either different from the human counterpart and it must reach a concentration that damages the parasite, but will not damage the host (Sec. I)."},
  {q:"Why does the trans say a drug taken before a death is not automatically the cause?", lvl:3, opts:["Temporal relationship and confounding factors must be considered", "Deworming drugs have never caused any adverse event", "A post-mortem can never establish drug causation", "Investigations are not performed in such cases"], a:0, r:"A drug taken before an adverse event is not automatically the cause; temporal relationship and possible confounding factors must be considered (Sec. II)."},
  {q:"Why do chronic helminth infections harm school performance?", lvl:3, opts:["They cause direct damage to the cerebral cortex", "They contribute to malnutrition, anemia, and growth and development", "They make children infectious and so kept at home", "They cause fever severe enough to prevent attendance"], a:1, r:"Particularly in children, chronic or heavy helminth infections can contribute to malnutrition, anemia, and growth and development, leading to poor school performance (Sec. II)."},
  {q:"Why do nematode body features matter pharmacologically?", lvl:3, opts:["Targets include neuromuscular transmission, energy metabolism and microtubules", "They determine how fast the worm reproduces", "They decide which vector transmits the worm", "They determine the colour and texture of the worm seen on light microscopy"], a:0, r:"Key pharmacologic considerations: targets include neuromuscular transmission, energy metabolism, and microtubules (Sec. IV)."},
  {q:"Why can a tegument-targeting drug work against flukes and tapeworms?", lvl:3, opts:["Both of them have a complete gastrointestinal tract running mouth to anus", "Both are protected by a tough cuticle", "Both use the tegument for nutrient uptake and immune evasion", "Both lack any musculature at all"], a:2, r:"Trematodes have a tegument (nutrient uptake and immune evasion) (Sec. V) and cestodes a tegument (absorbs nutrients from host) (Sec. VI)."},
  {q:"Why is the stage of T. solium infection decisive?", lvl:3, opts:["Larvae are always resistant to albendazole therapy", "Adults invade the brain while larvae stay in the gut", "Larval cysts in pork give taeniasis while eggs give cysticercosis", "Only the egg stage is infectious to humans at all"], a:2, r:"T. solium: ingestion of larval cysts in undercooked pork gives adult worms in the intestines. T. solium: ingestion of eggs may deposit in the brain, giving cysticercosis (Sec. VI)."},
  {q:"Why do the three benzimidazoles share one mechanism but differ in use?", lvl:3, opts:["They share the beta-tubulin target but differ in tissue penetration and toxicity", "They bind different sites on the same enzyme", "They differ in the species of worm that their fused ring systems happen to fit", "They act on different ion channels of the worm"], a:0, r:"Comparing the three benzimidazoles: share the same target. Albendazole has both intestinal and tissue activity, mebendazole is **effective intestinally**, thiabendazole has lost its position in the market because of toxicity (Sec. XIV)."},
  {q:"Why does beta-tubulin binding starve the worm?", lvl:3, opts:["Microtubules store the worm's glycogen and lipid energy reserves", "Microtubules form the worm's digestive enzymes", "Microtubules carry nutrients, so transport and glucose uptake fail", "Microtubules are the worm's only oxygen carrier"], a:2, r:"Microtubules are important for structural integrity of worms, intracellular transport, nutrient uptake and other essential cellular processes, and binding gives decreased glucose transport and decreased energy availability (Sec. VIII)."},
  {q:"Why is albendazole preferred over mebendazole for tissue parasites?", lvl:3, opts:["Mebendazole is inactivated by gastric acid", "Albendazole binds beta-tubulin more tightly", "Albendazole distributes into bile, CSF and hydatid cysts", "Mebendazole has no activity against any worm"], a:2, r:"Albendazole is protein-bound; distributes well in tissues (bile, CSF, hydatid cysts) (Sec. IX), while most mebendazole **remains in the GI tract** (Sec. XIII)."},
  {q:"Why does erratic albendazole absorption not make it useless?", lvl:3, opts:["Effectiveness depends on the target parasite and where it is located", "Erratic absorption always averages out over several doses", "The drug is given intravenously when absorption is poor", "Absorption is irrelevant once the worm is in the gut"], a:0, r:"It does not mean since the absorption is erratic or poor, it will not be effective already, it ultimately depends on the target parasite and where the parasite is located (Sec. IX)."},
  {q:"Why are corticosteroids given with albendazole in neurocysticercosis?", lvl:3, opts:["To increase albendazole absorption from the gut", "To prevent the marrow suppression albendazole causes", "To shorten the course from 21 days to 3 days", "To limit inflammation from dying cysts"], a:3, r:"Give corticosteroids to limit inflammation from dying cysts (Sec. IX), because symptoms often arise from inflammation around degenerating cysts (Sec. X)."},
  {q:"Why does eating undercooked pork not cause neurocysticercosis?", lvl:3, opts:["The larvae are killed by gastric acid before absorption", "Pork larvae cannot cross the blood-brain barrier", "Larval cysts in pork give adult worms, not brain cysts", "Only beef tapeworm larvae reach the brain"], a:2, r:"Fecal-oral ingestion of T. solium eggs from a human tapeworm carrier, not directly from eating undercooked pork (progresses to adult worm, not the larva) (Sec. X)."},
  {q:"Why is the pinworm dose repeated at 2 weeks whichever drug is used?", lvl:3, opts:["Resistance develops within the first fortnight", "Neither albendazole nor pyrantel reliably kills the ova", "The first dose only paralyses rather than kills", "Two doses are needed to reach steady state"], a:1, r:"Albendazole for pinworm is repeated after 2 weeks (Sec. IX), and pyrantel is repeated in 2 weeks because it does not kill ova (Sec. XX)."},
  {q:"Why does a fatty meal change albendazole exposure?", lvl:3, opts:["Fat slows gastric emptying and reduces absorption", "Fat binds the drug and prevents first-pass metabolism", "Fat alkalinizes the gut and ionizes the drug", "Absorption is erratic and increases with fatty meals"], a:3, r:"After oral administration, it is erratically absorbed (increases with fatty meals) (Sec. IX)."},
  {q:"Why is mebendazole affected by phenytoin and carbamazepine?", lvl:3, opts:["They are enzyme inducers that decrease mebendazole levels", "They displace mebendazole from plasma protein", "They slow gastric emptying and reduce absorption", "They compete for renal tubular secretion"], a:0, r:"**Decreased by: Phenytoin, Phenobarbital, Carbamazepine, and Ritonavir** (Sec. XIII)."},
  {q:"Why is thiabendazole no longer commonly used?", lvl:3, opts:["It is much more toxic than the other benzimidazoles", "It has lost all activity against Strongyloides", "It cannot be given by the oral route", "It is no longer manufactured anywhere"], a:0, r:"Much more toxic compared to other benzimidazoles (and other drugs later discussed) which is why it is no longer commonly used (Sec. XIV)."},
  {q:"Why does paralysis eliminate a nematode?", lvl:3, opts:["It loses motility and attachment, so the host expels it", "It immediately dies of asphyxiation", "Its eggs are destroyed along with the muscle", "It can no longer absorb any water at all"], a:0, r:"The worm becomes paralyzed. It loses normal motility or attachment and thus can be eliminated already by the host (Sec. XV)."},
  {q:"Why can these drugs paralyse the worm and not the patient?", lvl:3, opts:["They exploit differences between parasite and mammalian ion channels", "They are destroyed by human plasma enzymes", "They never reach the human neuromuscular junction in any useful amount", "Human muscle has no ion channels of any kind"], a:0, r:"Selective toxicity: exploit differences between parasite and mammalian ion channels/neurotransmission (Sec. XV)."},
  {q:"Why does ivermectin stop the worm feeding as well as moving?", lvl:3, opts:["It blocks the worm's digestive enzymes directly", "It coats the cuticle and prevents absorption", "The chloride channels are also in pharyngeal muscle", "It destroys the worm's intestinal lining"], a:2, r:"These channels are actually expressed in nematode neurons of the pharyngeal muscle, and ivermectin particularly affects nematode nerve and pharyngeal muscle function (Sec. XVI)."},
  {q:"Why does ivermectin's lipophilicity matter clinically?", lvl:3, opts:["Some target parasites are not within the intestinal lumen", "It allows weekly rather than daily dosing", "It prevents the drug reaching the bloodstream", "It makes the drug safe in pregnancy"], a:0, r:"Lipophilic with wide tissue distribution {HL}: this is very important because some of the parasites being targeted by Ivermectin are not within the intestinal lumen (Sec. XVI)."},
  {q:"Why is ivermectin safe despite being lipophilic?", lvl:3, opts:["P-glycoprotein pumps it out of the CNS", "It is fully metabolized before leaving the gut", "It binds irreversibly to plasma albumin", "It cannot cross any lipid membrane at all"], a:0, r:"P-Glycoprotein (ABCB1) pumps Ivermectin out of the CNS, hence lower CNS penetration. This also contributes to the selective safety of the drug in humans (Sec. XVI)."},
  {q:"Why does onchocerciasis need repeated ivermectin treatment?", lvl:3, opts:["Ivermectin is cleared from the skin within hours", "The blackfly reinfects the patient every week", "Resistance develops after every single dose", "Ivermectin is microfilaricidal but not reliably adulticidal"], a:3, r:"Potent microfilaricidal, NOT reliably adulticidal; requires repeated treatment (Sec. XVI)."},
  {q:"Why is Strongyloides screened for before corticosteroid therapy?", lvl:3, opts:["Corticosteroids inactivate ivermectin in the gut", "Steroids make the stool test falsely negative", "The worm only becomes detectable after steroids", "Immunosuppression may precipitate hyperinfection and sepsis"], a:3, r:"Dangerous to immunocompromised patients and those taking immunosuppressants; may precipitate hyperinfection and disseminate the disease and undergo sepsis (Sec. XVII)."},
  {q:"Why can strongyloidiasis last for decades?", lvl:3, opts:["The adult worm lives for several decades", "The eggs lie dormant in the liver", "Reinfection from contaminated soil happens more or less continuously", "Autoinfection completes another life cycle within the body"], a:3, r:"AUTOINFECTION: infection may persist for decades. Completion of another life cycle within the body (Sec. XVII)."},
  {q:"Why is onchocerciasis called river blindness?", lvl:3, opts:["The blackfly breeds near fast-flowing rivers", "The worm is acquired by drinking river water", "The microfilariae swim upstream in the eye", "Blindness only occurs in the rainy season"], a:0, r:"Common in sub-Saharan Africa, especially communities near fast-flowing rivers (Sec. XVIII)."},
  {q:"Why do symptoms follow ivermectin in a heavily infected patient?", lvl:3, opts:["The drug directly damages the skin and eyes", "Symptoms may result from parasite death more than drug toxicity", "The drug causes a dose-dependent fever itself", "The drug triggers an allergic reaction to its own macrocyclic molecule"], a:1, r:"Symptoms after treatment may result from parasite death more than direct drug toxicity (Sec. XIX)."},
  {q:"Why is pyrantel effective despite being poorly absorbed?", lvl:3, opts:["It is converted to an active systemic metabolite", "It is absorbed through the rectal mucosa instead", "It stays in the lumen where the intestinal worms are", "It is concentrated in bile and recycled"], a:2, r:"Because little drug reaches systemic circulation, it remains in the intestinal lumen and is effective against adult and immature intestinal stages (Sec. XX)."},
  {q:"Why are pyrantel's adverse effects mostly gastrointestinal?", lvl:3, opts:["The drug is a direct gastric irritant", "The drug is given on an empty stomach", "The drug chelates dietary calcium", "The drug stays in the intestine"], a:3, r:"Mostly GI manifestations because the drugs stay in the intestine (Sec. XX)."},
  {q:"Why must pyrantel and piperazine never be given together?", lvl:3, opts:["One depolarizes and the other hyperpolarizes, so they cancel out", "They compete for the same hepatic enzyme", "Together they are absorbed too rapidly", "Both of them are ovicidal, so the effective dose would double"], a:0, r:"DO NOT COMBINE WITH PYRANTEL: their actions oppose one another. Pyrantel produces depolarization and Piperazine produces hyperpolarization (Sec. XXI)."},
  {q:"Why is piperazine cautioned in renal impairment?", lvl:3, opts:["It is nephrotoxic in its own right", "It is activated only by the kidney", "It precipitates in the renal tubules and obstructs urinary flow", "Accumulation causes neurotoxicity, ataxia, confusion and seizures"], a:3, r:"May cause neurotoxicity, ataxia, tremor, weakness, confusion, seizures with accumulated and high doses. Cautiously use in renal impairment and significant hepatic dysfunction (Sec. XXI)."},
  {q:"Why does moxidectin need only a single dose?", lvl:3, opts:["It kills the adult worms outright", "It is given with a long-acting partner drug", "It is stored in subcutaneous nodules", "Its terminal half-life is about 23 days"], a:3, r:"Terminal half-life about `23` days in patients with onchocerciasis, and a single `8-mg` oral dose is used (Sec. XXII)."},
  {q:"Why does moxidectin not cure onchocerciasis?", lvl:3, opts:["It does not reach the skin at all", "It is not reliably macrofilaricidal", "It is inactivated by the blackfly saliva", "It has no effect on the microfilariae"], a:1, r:"Not reliably macrofilaricidal: does not reliably kill adult O. volvulus (Sec. XXII)."},
  {q:"Why does a filarial infection need stage-specific drugs?", lvl:3, opts:["The adult worm and the microfilaria rely on entirely different enzymes", "Only the adult stage is sensitive to any drug", "The microfilariae are protected by a cyst wall", "Adults live in tissues while microfilariae circulate in blood or skin"], a:3, r:"Adult worms (tissues) and microfilariae (blood/skin) occupy different sites; drugs differ in activity against each stage (Sec. XXIII)."},
  {q:"How does DEC kill microfilariae?", lvl:3, opts:["It blocks the worm's glutamate-gated chloride channels", "It uncouples the worm's oxidative phosphorylation", "It alters the microfilarial surface, increasing host clearance", "It binds the worm's beta-tubulin directly"], a:2, r:"Rapidly immobilizing; alters microfilarial surface which increases its susceptibility to host-mediated clearance (Sec. XXIV)."},
  {q:"Why must the DEC dose be reduced in renal impairment?", lvl:3, opts:["Elimination is mainly renal", "The drug is nephrotoxic at normal doses", "Renal failure raises urine pH and shortens the half-life", "The active metabolite is formed in the kidney"], a:0, r:"Mainly renal: DEC dosage should be reduced in significant renal impairment (Sec. XXIV)."},
  {q:"Why is DEC avoided in onchocerciasis?", lvl:3, opts:["It has no activity against Onchocerca at all", "It is only available by the parenteral route", "Rapid destruction provokes severe Mazzotti-type reactions", "It cannot be combined with corticosteroids"], a:2, r:"DEC generally avoided; rapid destruction can provoke severe Mazzotti-type reactions which may worsen ocular inflammation. Ivermectin preferred (Sec. XXIV)."},
  {q:"Why does an antibiotic treat a worm infection?", lvl:3, opts:["Worms share the bacterial 30S ribosome", "Doxycycline has direct activity on beta-tubulin", "Some filarial worms harbour Wolbachia endosymbionts", "Worms acquire their nutrients from gut bacteria"], a:2, r:"In filariasis, some filarial worms harbor Wolbachia: intracellular Gram-negative bacterial endosymbionts (Sec. XXV)."},
  {q:"What happens to the worm once Wolbachia are eliminated?", lvl:3, opts:["Immediate paralysis of the worm musculature", "Loss of the worm's protective tegument", "Conversion of the adult back to a larva", "No embryogenesis and decreased viability of the worm"], a:3, r:"Inhibited protein synthesis of Wolbachia leads to elimination of Wolbachia in the filarial worm, so no embryogenesis and decreased viability of the worm (Sec. XXV)."},
  {q:"Why are the adult schistosomes targeted rather than the eggs?", lvl:3, opts:["Killing the adult prevents production and deposition of eggs", "The eggs are protected by a thick shell", "The eggs are already dead in the tissues", "The adult worm is the only stage found in the human host at all"], a:0, r:"Adult worms targeted: kill the adult worm to prevent production and deposition of eggs (Sec. XXVI)."},
  {q:"Why does schistosomiasis cause portal hypertension?", lvl:3, opts:["Trapped eggs provoke granulomas and periportal fibrosis", "The adult worms obstruct the portal vein directly", "The drug praziquantel scars the liver", "The snail host releases a hepatotoxin"], a:0, r:"Much of the pathology is not directly caused by the adult worm but rather the immune response to the eggs that gets trapped within the tissues. Egg deposition gives granulomatous inflammation then fibrosis, and egg-induced periportal fibrosis gives portal hypertension (Sec. XXVI)."},
  {q:"Why does praziquantel work less well on immature schistosomes?", lvl:3, opts:["Immature worms have no calcium channels", "Immature worms live outside the bloodstream, beyond the drug's reach", "Its activity is stage-dependent, with mature worms highly susceptible", "Immature worms metabolize the drug faster"], a:2, r:"Activity is stage-dependent: mature schistosomes highly susceptible, immature schistosomes relatively less susceptible (Sec. XXVII)."},
  {q:"Why does tegumental damage help kill the worm?", lvl:3, opts:["It lets the drug enter the worm's gut and reach its nerve cells", "It stops the worm absorbing calcium", "It exposes parasite antigens to host immune clearance", "It prevents the worm from laying eggs"], a:2, r:"Exposes parasite antigens; increases susceptibility to host immune clearance; dislodgement from host vessels and death of the worm (Sec. XXVII)."},
  {q:"Why can praziquantel be used in neurocysticercosis?", lvl:3, opts:["It is concentrated in cerebrospinal fluid by a pump", "It crosses the blood-brain barrier", "It is given intrathecally in such cases", "It is converted to an active CNS metabolite"], a:1, r:"Widely distributed; crosses blood-brain barrier (Sec. XXVII)."},
  {q:"Why does an enzyme inducer reduce praziquantel exposure?", lvl:3, opts:["Praziquantel is eliminated unchanged by the kidney", "Praziquantel absorption depends on gut enzymes", "Praziquantel undergoes CYP3A4-mediated oxidation", "Praziquantel is a prodrug needing activation"], a:2, r:"Extensive hepatic metabolism, predominantly CYP-mediated oxidation via CYP3A4 (Sec. XXVII)."},
  {q:"Why does triclabendazole fill the gap praziquantel leaves?", lvl:3, opts:["It is the only drug that kills adult schistosomes", "It crosses the blood-brain barrier better", "It is highly active against Fasciola, which praziquantel misses", "It is active against cestodes as well"], a:2, r:"Unusual spectrum: highly active against Fasciola spp. (Sec. XXVIII), while **Fasciola hepatica responds poorly to praziquantel** (Sec. XXVII)."},
  {q:"Why does triclabendazole cover the migratory stage?", lvl:3, opts:["It is concentrated in the hepatic parenchyma", "It is given for several months at a time", "It is active against immature as well as adult trematodes", "It kills the snail intermediate host"], a:2, r:"Active against IMMATURE + ADULT trematodes; useful during hepatic migratory and biliary adult stages (Sec. XXVIII)."},
  {q:"Why does biliary colic follow triclabendazole?", lvl:3, opts:["It may reflect dying or migrating worms", "The drug precipitates as gallstones", "The drug causes direct sphincter spasm", "The drug is excreted as a biliary crystal"], a:0, r:"Biliary colic after treatment may reflect dying/migrating worms (Sec. XXVIII)."},
  {q:"Why does metrifonate have cholinergic adverse effects?", lvl:3, opts:["It is a direct muscarinic receptor agonist", "It is an organophosphate inhibiting acetylcholinesterase", "It releases acetylcholine from nerve endings", "It blocks acetylcholine reuptake in the gut"], a:1, r:"Organophosphate compound; acetylcholinesterase inhibition raises ACh at the parasite neuromuscular junction (Sec. XXIX)."},
  {q:"Why is oxamniquine useless against species other than S. mansoni?", lvl:3, opts:["Only S. mansoni lives in the mesenteric veins", "Other species have a thicker tegument", "Other species metabolize it to an inactive form", "Only S. mansoni has the sulfotransferase that activates it"], a:3, r:"Prodrug activated within S. mansoni by the enzyme sulfotransferase, with limited or no useful activity against other major species (Sec. XXIX)."},
  {q:"Why does niclosamide suit intestinal taeniasis but nothing else?", lvl:3, opts:["It kills only the proglottids and not the scolex", "It is destroyed by bile before reaching the worm", "It is poorly absorbed, so it reaches only the lumen", "It works only on worms with a complete gut"], a:2, r:"Poorly absorbed orally; remains at high concentration in intestinal lumen; minimal systemic exposure, good for adult intestinal cestodes; ineffective against tissue larvae (Sec. XXX)."},
  {q:"How does niclosamide deplete the worm's energy?", lvl:3, opts:["It blocks glucose uptake across the tegument", "It directly inhibits the worm's mitochondrial fumarate reductase enzyme", "It uncouples oxidative phosphorylation and collapses the proton gradient", "It destroys the worm's mitochondrial DNA"], a:2, r:"Uncouples oxidative phosphorylation leading to decreased proton gradient, decreased ATP synthesis, energy depletion and death of scolex and proximal segments (Sec. XXX)."},
  {q:"Why does location decide the drug for a cestode?", lvl:3, opts:["Adults are in tissue while larvae stay in the lumen", "All cestode stages are confined to the lumen", "Adults are luminal while larval forms may invade tissues", "All cestode stages invade the central nervous system"], a:2, r:"Location determines the PK requirement {HL}: adult worms mainly intestinal lumen, larval forms may invade tissues (Sec. XXX)."}
  ]},
  { key:"cases", label:"Clinical Integration", items:[
  {q:"A 9-year-old from Central Luzon plays barefoot and has helminth ova on stool. What matters most before choosing a drug?", lvl:4, opts:["Whether the child has previously received antibiotics", "Whether the infection came from food or from water", "The species, developmental stage, and location of the parasite", "The absolute number of ova seen on stool examination"], a:2, r:"The framework asks **WORM, STAGE, LOCATION, TARGET, DRUG** (Sec. I), which is exactly what Question 1 tests (Sec. XXXII)."},
  {q:"A 13-year-old with neurocysticercosis is started on albendazole. How is exposure best increased?", lvl:4, opts:["Give it with an antacid to raise gastric pH", "Give it on an empty stomach for faster transit", "Give it with a fatty meal", "Give it with activated charcoal to prolong contact"], a:2, r:"Increased fatty meal intake would increase the systemic absorption of albendazole and mebendazole (Sec. XXXII)."},
  {q:"That boy is also given corticosteroids. Why?", lvl:4, opts:["To prevent albendazole-induced marrow suppression", "To limit inflammation from dying cysts", "To increase albendazole absorption from the gut", "To treat the hydrocephalus directly"], a:1, r:"Give corticosteroids to limit inflammation from dying cysts (Sec. IX)."},
  {q:"A 6-year-old has nocturnal perianal itching and so does a sibling. What explains pyrantel's action?", lvl:4, opts:["GABA-mediated hyperpolarization giving flaccid paralysis", "Glutamate-gated chloride channel activation giving sustained hyperpolarization of the worm", "Nicotinic receptor activation giving sustained depolarization and spastic paralysis", "Beta-tubulin inhibition giving impaired glucose uptake"], a:2, r:"B. Nicotinic receptor activation leading to sustained depolarization and spastic paralysis (Sec. XXXII). Option A is piperazine and option C is ivermectin."},
  {q:"The family asks whether one dose will settle it. What should they be told?", lvl:4, opts:["One dose clears both worms and eggs completely", "Treatment must continue daily for a full month", "Repeat in 2 weeks, because pyrantel does not kill the ova", "Only the index child needs any treatment at all"], a:2, r:"Repeat in 2 weeks: does not kill ova. Hygiene and prevention of transmission is important (Sec. XX)."},
  {q:"A 10-year-old walking barefoot has Strongyloides on stool before planned corticosteroids. Why is this a problem?", lvl:4, opts:["Corticosteroids inactivate the ivermectin that would be given for it", "Immunosuppression can precipitate hyperinfection, dissemination and sepsis", "The worm becomes resistant once steroids are started", "Steroids make stool examination falsely positive"], a:1, r:"Severe disease in patients receiving corticosteroids or other immunosuppression, and autoinfection may precipitate hyperinfection and disseminate the disease and undergo sepsis (Sec. XVII)."},
  {q:"Ivermectin is prescribed for that child. Why does it spare the patient?", lvl:4, opts:["Humans completely metabolize ivermectin before tissue distribution", "Nematodes possess glutamate-gated chloride channels that humans lack", "Ivermectin remains entirely within the intestinal lumen", "Human acetylcholinesterase cannot bind ivermectin"], a:1, r:"B. Nematodes possess glutamate-gated chloride channels that humans lack (Sec. XXXII), with P-glycoprotein at the blood-brain barrier adding a second layer of safety (Sec. XVI)."},
  {q:"A patient from West Africa with onchocerciasis develops fever, itching, edema and hypotension after ivermectin. What is this?", lvl:4, opts:["A type I hypersensitivity reaction to the drug", "Direct cardiotoxicity from the macrocyclic lactone", "An inflammatory reaction to dying microfilariae", "A bacterial superinfection of the skin nodules"], a:2, r:"Killing large numbers of microfilariae can also produce an inflammatory reaction, like fever, worsening pruritus, rash, edema, and sometimes hypotension (Sec. XIX)."},
  {q:"That reaction becomes severe. What is given?", lvl:4, opts:["A second dose of ivermectin", "Corticosteroids", "Antihistamines and nothing further", "Diethylcarbamazine to finish the kill"], a:1, r:"Severe reaction: corticosteroids (Sec. XIX)."},
  {q:"A patient with very high microfilarial burden is treated with ivermectin. What is the feared complication?", lvl:4, opts:["Irreversible hepatic failure", "Acute renal cortical necrosis", "Severe encephalopathy", "Aplastic anemia with pancytopenia"], a:2, r:"Patients with very high microfilarial burdens can develop severe encephalopathy when treated with ivermectin (Sec. XIX)."},
  {q:"A patient with loiasis and heavy microfilaremia is considered for DEC. What is the risk?", lvl:4, opts:["Rapid killing causing acute pancreatitis", "Rapid killing causing severe encephalopathy", "Severe hemolysis in G6PD deficiency", "Irreversible optic neuropathy"], a:1, r:"High Loa loa microfilaremia leads to rapid killing and severe encephalopathy (Sec. XXIV)."},
  {q:"A patient has both onchocerciasis and lymphatic filariasis. Why is DEC avoided?", lvl:4, opts:["It has no activity against Wuchereria either", "It can provoke severe Mazzotti-type reactions worsening ocular inflammation", "It cannot be given together with ivermectin at any dosing interval at all", "It is contraindicated in all tropical infections"], a:1, r:"Avoided in Onchocerciasis: rapid destruction can provoke severe Mazzotti-type reactions which may worsen ocular inflammation. Ivermectin preferred (Sec. XXIV)."},
  {q:"A patient with lymphatic filariasis is offered doxycycline alongside. What does it add?", lvl:4, opts:["It kills the circulating microfilariae outright", "It prevents the mosquito transmitting the worm", "It treats only the secondary bacterial lymphangitis of the affected limb", "It eliminates Wolbachia, stopping embryogenesis and reducing worm viability"], a:3, r:"Inhibited protein synthesis of Wolbachia leads to elimination of Wolbachia in the filarial worm, so no embryogenesis and decreased viability of the worm (Sec. XXV)."},
  {q:"A 16-year-old from Leyte with S. japonicum eggs on stool is given praziquantel while taking carbamazepine. What follows?", lvl:4, opts:["Reduced praziquantel exposure due to enzyme induction", "Increased praziquantel absorption from the gut", "Reduced praziquantel metabolism and toxicity", "Reduced renal elimination of praziquantel"], a:0, r:"C. Reduced praziquantel exposure due to enzyme induction (Sec. XXXII), because praziquantel undergoes CYP3A4-mediated oxidation (Sec. XXVII)."},
  {q:"That patient has hepatosplenomegaly and varices. What caused them?", lvl:4, opts:["Direct destruction of hepatocytes by the adult worm in the portal vein", "Portal vein thrombosis from the praziquantel", "Granulomatous inflammation around trapped eggs with periportal fibrosis", "Cirrhosis from an unrelated viral hepatitis"], a:2, r:"Egg deposition gives granulomatous inflammation then fibrosis, and egg-induced periportal fibrosis gives portal hypertension (Sec. XXVI)."},
  {q:"A traveller returns with fever and abdominal symptoms weeks after swimming in an African lake. What is the acute syndrome?", lvl:4, opts:["Mazzotti reaction", "Katayama syndrome", "Calabar swelling", "Larva currens"], a:1, r:"Acute: fever, abdominal symptoms plus Katayama syndrome (Sec. XXVI)."},
  {q:"A farmer has right upper quadrant pain and eosinophilia with Fasciola eggs in stool. Praziquantel fails. Why, and what next?", lvl:4, opts:["The dose was too low, so repeat praziquantel at double dose", "Praziquantel needs a fatty meal, so give it with food", "Resistance has developed, so give niclosamide instead", "Fasciola responds poorly to praziquantel, so give triclabendazole"], a:3, r:"Important exception: Fasciola hepatica responds poorly to praziquantel (Sec. XXVII), and triclabendazole is the drug of choice for FASCIOLIASIS {HL} (Sec. XXVIII)."},
  {q:"That patient develops biliary colic days after treatment. What is the likely explanation?", lvl:4, opts:["A drug-induced sphincter of Oddi spasm", "Gallstone formation from the metabolites", "Dying or migrating worms in the biliary tree", "An allergic reaction to the benzimidazole ring"], a:2, r:"Biliary colic after treatment may reflect dying or migrating worms (Sec. XXVIII)."},
  {q:"A patient passes tapeworm proglottids and has Taenia saginata eggs. Which luminal agent fits?", lvl:4, opts:["Niclosamide", "Albendazole for 21 days", "Ivermectin as a single dose", "Triclabendazole with food"], a:0, r:"**Intestinal Taenia saginata** is a niclosamide indication (Sec. XXX), though it is largely replaced by praziquantel where available."},
  {q:"A patient with hepatic hydatid cysts is being planned for treatment. What is the approach?", lvl:4, opts:["Niclosamide for 21 days as the sole treatment", "Albendazole with or without PAIR or surgery, depending on cyst characteristics", "Praziquantel alone until the cysts disappear", "Ivermectin given weekly until the hydatid serology finally turns negative"], a:1, r:"Treatment: albendazole with or without PAIR/surgery, depending on cyst characteristics (Sec. XI)."},
  {q:"During aspiration that cyst ruptures and the patient becomes hypotensive with urticaria. What happened?", lvl:4, opts:["Dissemination with anaphylaxis from cyst contents", "A vasovagal reaction to the procedure itself", "Septic shock from a bacterial superinfection", "An albendazole hypersensitivity reaction"], a:0, r:"**Cyst rupture can cause dissemination and anaphylaxis** (Sec. XI)."},
  {q:"A pregnant woman in an endemic area asks about deworming. What does the trans say about albendazole?", lvl:4, opts:["Give it freely, as it is safe in all trimesters", "Give it only in the first trimester of pregnancy", "Replace it with mebendazole, which is safe in pregnancy", "Avoid it in pregnancy, with caution in significant liver disease"], a:3, r:"Avoid in pregnancy; caution in significant liver disease (Sec. XII). Mebendazole is also **contraindicated in pregnancy, being teratogenic in animals** (Sec. XIII)."},
  {q:"A patient on long-term albendazole for hydatid disease reports hair loss. What should be said?", lvl:4, opts:["It is unrelated to the drug and needs investigation", "Alopecia is reversible and recognised with prolonged therapy", "It signals imminent irreversible liver failure", "It means the dose must be doubled immediately"], a:1, r:"**Alopecia: reversible, with prolonged therapy** (Sec. XII)."},
  {q:"That same patient needs monitoring. What is checked?", lvl:4, opts:["Electrocardiogram and serum troponin", "CBC and liver function tests", "Thyroid function and serum calcium", "Renal ultrasound and creatinine clearance"], a:1, r:"Prolonged therapy: monitor CBC + Liver Function tests (Sec. XII)."},
  {q:"A child with ascariasis is prescribed piperazine, and a sibling with pinworm is prescribed pyrantel. What must be avoided?", lvl:4, opts:["Giving either drug with any fatty meal", "Giving both drugs to the same child, since their actions oppose each other", "Giving pyrantel to a child under 10 years", "Giving piperazine for more than a single dose in a child of that age"], a:1, r:"DO NOT COMBINE WITH PYRANTEL: their actions oppose one another (Sec. XXI)."},
  {q:"A patient with onchocerciasis is offered moxidectin instead of ivermectin. What is the advantage?", lvl:4, opts:["More sustained suppression of skin microfilariae", "It reliably kills the adult worms as well", "It can be given in a single intramuscular injection", "It has no risk of a parasite-death reaction"], a:0, r:"Produces more sustained suppression of skin microfilariae than ivermectin (Sec. XXII), but it is **not reliably macrofilaricidal**."},
  {q:"A patient with S. haematobium is in a setting where praziquantel is unavailable. Which older drug fits?", lvl:4, opts:["Oxamniquine", "Bithionol", "Metrifonate", "Niclosamide"], a:2, r:"**Narrow clinical spectrum: mainly S. haematobium {HL}** (Sec. XXIX)."},
  {q:"That patient is already on a cholinesterase inhibitor for myasthenia. What is the concern?", lvl:4, opts:["Metrifonate will be inactivated by the other drug", "The combination causes irreversible liver failure within the first week", "The combination precipitates a Mazzotti reaction", "Metrifonate is an organophosphate, so avoid concurrent cholinesterase inhibitors"], a:3, r:"**Avoid concurrent cholinesterase inhibitors or organophosphates** (Sec. XXIX)."},
  {q:"A patient given oxamniquine reports drowsiness and orange urine. What should be said?", lvl:4, opts:["Both of them indicate hepatic failure, so the drug must be stopped now", "Both are recognised effects, with dizziness and drowsiness characteristic", "The urine colour means hemolysis is occurring", "Drowsiness means the dose was doubled by error"], a:1, r:"Dizziness and drowsiness, characteristic; headache, nausea; reddish-orange urine (Sec. XXIX)."},
  {q:"That patient has epilepsy. What does the trans advise?", lvl:4, opts:["It is absolutely contraindicated in all epilepsy", "The antiepileptic should be stopped during treatment", "Caution, because rare hallucinations and seizures occur", "No special precaution is needed at any dose"], a:2, r:"Rare hallucinations / seizures. Caution in patients with seizure disorders (Sec. XXIX)."},
  {q:"A village screening programme finds heavy hookworm burden. What albendazole course is used?", lvl:4, opts:["400 mg as a single dose only", "400 mg orally twice daily for 21 days", "200 mcg/kg for 1 to 2 days", "400 mg daily for 3 days"], a:3, r:"Hookworm / Trichuriasis: `400 mg` PO daily for 3 days (Sec. IX)."},
  {q:"A child in the same programme has visceral larva migrans. What changes?", lvl:4, opts:["Albendazole 400 mg daily for 3 days", "Albendazole 400 mg as a single dose", "Albendazole 400 mg twice daily for 5 days", "Pyrantel 11 mg base per kg once"], a:2, r:"Larva migrans: cutaneous `400 mg` daily for 3 days; visceral `400 mg` BID for 5 days (Sec. IX)."},
  {q:"A patient with pulmonary paragonimiasis cannot take praziquantel. What older alternative exists?", lvl:4, opts:["Metrifonate, given as a single oral dose", "Bithionol, given after meals on alternate days for 10 to 15 days", "Oxamniquine, given twice daily for 3 days after an evening meal", "Niclosamide, given daily for 7 days"], a:1, r:"Alternative for fascioliasis and paragonimiasis, with `90%` cure rate for pulmonary paragonimiasis. Given after meals, alternate days (10 to 15 days) (Sec. XXIX)."}
  ]}
  ],
  match: [
  { key:"m1", label:"Worm Groups", pairs:[
    ["Complete GI tract, tough cuticle, pseudocoelom","Nematodes"],
    ["Flattened, leaf-shaped, incomplete GI tract","Trematodes"],
    ["Flattened, segmented, no GI tract at all","Cestodes"],
    ["Dioecious trematode exception","Schistosoma"],
    ["Needs a snail intermediate host","Trematodes"],
    ["Scolex plus proglottids","Cestodes"],
    ["Female often larger than the male","Nematodes"]
  ]},
  { key:"m2", label:"Drug Targets", pairs:[
    ["Parasite beta-tubulin","Albendazole and mebendazole"],
    ["Glutamate-gated chloride channels","Ivermectin and moxidectin"],
    ["Nematode nicotinic acetylcholine receptor subunits","Pyrantel pamoate"],
    ["GABA-gated chloride channels of nematode muscle","Piperazine"],
    ["Calcium permeability and the tegument","Praziquantel"],
    ["Mitochondrial energy metabolism","Niclosamide"],
    ["The bacterial 30S ribosome of Wolbachia","Doxycycline"]
  ]},
  { key:"m3", label:"Types of Paralysis", pairs:[
    ["Hyperpolarization giving tonic paralysis","Ivermectin"],
    ["Depolarization giving spastic paralysis","Pyrantel"],
    ["Impaired transmission giving flaccid paralysis","Piperazine"],
    ["Calcium influx giving spastic paralysis and tegumental damage","Praziquantel"],
    ["Acetylcholinesterase inhibition giving paralysis or displacement","Metrifonate"],
    ["Energy depletion killing the scolex","Niclosamide"],
    ["Loss of microtubule-dependent function","Benzimidazoles"]
  ]},
  { key:"m4", label:"Drugs of Choice", pairs:[
    ["Strongyloidiasis","Ivermectin"],
    ["Schistosomiasis","Praziquantel"],
    ["Fascioliasis","Triclabendazole"],
    ["Neurocysticercosis","Albendazole with corticosteroids"],
    ["Hydatid disease","Albendazole with PAIR or surgery"],
    ["Intestinal taeniasis as a luminal agent","Niclosamide"],
    ["Lymphatic filariasis","Diethylcarbamazine"]
  ]},
  { key:"m5", label:"Pharmacokinetics", pairs:[
    ["Half-life about 8 to 12 hours","Albendazole"],
    ["Half-life 2 to 6 hours, under 10 percent absorbed","Mebendazole"],
    ["Half-life 1.2 hours, absorbed through skin","Thiabendazole"],
    ["Half-life about 16 to 18 hours, Vd 50 L","Ivermectin"],
    ["Terminal half-life about 23 days, Vd 2,400 L","Moxidectin"],
    ["Short plasma half-life of 1 to 2 hours, 80 percent bioavailable","Praziquantel"],
    ["Half-life 2 to 3 hours in acidic urine, 10 hours in alkaline urine","Diethylcarbamazine"]
  ]},
  { key:"m6", label:"Doses and Regimens", pairs:[
    ["400 mg orally as a single dose","Albendazole for ascariasis"],
    ["400 mg twice daily up to 21 days","Albendazole for neurocysticercosis"],
    ["200 mcg/kg orally for 1 to 2 days","Ivermectin for strongyloidiasis"],
    ["150 mcg/kg orally","Ivermectin for onchocerciasis"],
    ["11 mg base per kg orally once, maximum 1 g","Pyrantel for pinworm"],
    ["A single 8 mg oral dose","Moxidectin for onchocerciasis"],
    ["2 mg/kg three times daily for 12 days","DEC for lymphatic filariasis"]
  ]},
  { key:"m7", label:"Diseases and Vectors", pairs:[
    ["Bite of the Simulium blackfly","Onchocerciasis"],
    ["Skin penetration by larvae in contaminated soil","Strongyloidiasis"],
    ["Freshwater contact with cercariae","Schistosomiasis"],
    ["Ingestion of eggs from dog feces","Hydatid disease"],
    ["Fecal-oral ingestion of T. solium eggs","Neurocysticercosis"],
    ["Calabar swelling and the eye worm","Loiasis"],
    ["Lymphedema, hydrocele and elephantiasis","Lymphatic filariasis"]
  ]},
  { key:"m8", label:"Adverse Effects and Cautions", pairs:[
    ["Reversible alopecia and raised liver enzymes with prolonged use","Albendazole"],
    ["Rare convulsions in patients with liver cirrhosis","Mebendazole"],
    ["Irreversible liver failure and Stevens-Johnson syndrome","Thiabendazole"],
    ["Severe encephalopathy with very high microfilarial burdens","Ivermectin"],
    ["Neurotoxicity, ataxia and seizures with accumulated doses","Piperazine"],
    ["Reddish-orange urine with dizziness and drowsiness","Oxamniquine"],
    ["Rash and photosensitivity on an alternate-day course","Bithionol"]
  ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m18", value:{title:"M18 Summary Tables", tables:[
 {title:"The three helminth groups at a glance", head:["Feature","Nematodes","Trematodes","Cestodes"], rows:[
   ["Body form","Cylindrical, unsegmented","Leaf-shaped, unsegmented","Ribbon-like, segmented"],
   ["GI tract","Complete","Incomplete, no anus","Absent"],
   ["Body covering","Tough cuticle","Tegument","Tegument"],
   ["Body cavity","Pseudocoelom","Acoelomate","Acoelomate"],
   ["Reproduction","Dioecious","Hermaphroditic (except Schistosoma)","Hermaphroditic proglottids"],
   ["Examples","Ascaris, Trichuris, Enterobius, hookworms, Strongyloides, Wuchereria","Fasciola, Paragonimus, Schistosoma","Taenia saginata, Taenia solium, Echinococcus"]
 ]},
 {title:"Stage-directed terms", head:["Term","What it attacks"], rows:[
   ["Ovicidal","The egg"],
   ["Larvicidal","The larvae"],
   ["Adulticidal","The adult worm"],
   ["Microfilaricidal","Tissue nematodes, the filariae"]
 ]},
 {title:"Benzimidazoles compared", head:["Feature","Albendazole","Mebendazole","Thiabendazole"], rows:[
   ["Target","Beta-tubulin","Beta-tubulin","Beta-tubulin"],
   ["Oral absorption","Low and variable, better with fat","Under 10 percent, better with fat","Rapid, peak 1 to 2 hours"],
   ["Active component","Sulfoxide metabolite","Parent drug","Parent drug"],
   ["Half-life","8 to 12 hours","2 to 6 hours","1.2 hours"],
   ["Tissue penetration","Gut and tissue","Gut only","Systemic, also absorbed through skin"],
   ["Place in practice","The workhorse and deworming drug","Intestinal nematodes","Historical, too toxic"]
 ]},
 {title:"Albendazole regimens", head:["Indication","Dose"], rows:[
   ["Ascariasis or enterobiasis","400 mg orally once, repeated after 2 weeks for pinworm"],
   ["Hookworm or trichuriasis","400 mg orally daily for 3 days"],
   ["Cutaneous larva migrans","400 mg daily for 3 days"],
   ["Visceral larva migrans","400 mg twice daily for 5 days"],
   ["Neurocysticercosis","400 mg twice daily up to 21 days, with corticosteroids"],
   ["Hydatid disease","400 mg twice daily for at least 1 month"],
   ["Mass deworming","400 mg as a single dose"]
 ]},
 {title:"Downstream effects of beta-tubulin binding", head:["Effect","Consequence for the worm"], rows:[
   ["Uncoupling of oxidative phosphorylation","The proton gradient no longer makes ATP"],
   ["Decreased mitochondrial fumarate reductase","The anaerobic energy route fails"],
   ["Decreased glucose transport","Substrate no longer reaches the tissues"],
   ["Decreased energy availability","Loss of motility, attachment and survival"]
 ]},
 {title:"Neuromuscular nematocides", head:["Drug","Target","Membrane change","Paralysis"], rows:[
   ["Ivermectin","Glutamate-gated chloride channels","Hyperpolarization","Tonic"],
   ["Pyrantel pamoate","Nicotinic ACh receptors, L-subtype","Depolarization","Spastic"],
   ["Piperazine","GABA-gated chloride channels","Hyperpolarization","Flaccid"],
   ["Moxidectin","Glutamate-gated chloride channels","Hyperpolarization","Decreased neuromuscular activity"]
 ]},
 {title:"Ivermectin at a glance", head:["Feature","Detail"], rows:[
   ["Source","Semisynthetic macrocyclic lactone from Streptomyces avermitilis"],
   ["Absorption","Oral, Tmax 4 hours, high-fat meal increases bioavailability"],
   ["Distribution","Lipophilic, Vd 50 L, 93 percent protein bound, limited CNS penetration"],
   ["Why CNS is spared","P-glycoprotein (ABCB1) pumps it out at the blood-brain barrier"],
   ["Metabolism","CYP3A4, excreted in feces, half-life 16 to 18 hours"],
   ["Drug of choice","Strongyloides stercoralis, 200 mcg/kg for 1 to 2 days"],
   ["Onchocerciasis","150 mcg/kg, microfilaricidal but not reliably adulticidal"],
   ["Other uses","Scabies, pediculosis, cutaneous larva migrans"]
 ]},
 {title:"Pyrantel pamoate: where it works", head:["Infection","Activity"], rows:[
   ["Enterobiasis (pinworm)","Highly effective, 11 mg base per kg once, repeat in 2 weeks"],
   ["Ascariasis","Highly effective, single dose usually sufficient"],
   ["Hookworm","Moderately effective, heavy infection needs 3 days"],
   ["Trichostrongylus","Effective"],
   ["Trichuris and Strongyloides","Poor or no activity"],
   ["Migrating tissue stages and ova","Not treated"]
 ]},
 {title:"Filarial infections and their drugs", head:["Infection","Organism","Manifestations","Preferred drug"], rows:[
   ["Lymphatic filariasis","Wuchereria, Brugia","Lymphedema, hydrocele, elephantiasis","Diethylcarbamazine, with doxycycline as an adjunct"],
   ["Onchocerciasis","Onchocerca volvulus","Pruritic dermatitis, eye disease","Ivermectin or moxidectin; DEC avoided"],
   ["Loiasis","Loa loa","Calabar swelling, eye worm","Diethylcarbamazine, with care in heavy microfilaremia"]
 ]},
 {title:"Diethylcarbamazine at a glance", head:["Feature","Detail"], rows:[
   ["Class","Synthetic piperazine derivative"],
   ["Action","Alters the microfilarial surface, increasing host-mediated clearance"],
   ["Spectrum","Strong microfilaricidal, minimal activity against adults"],
   ["Kinetics","Peak 1 to 2 hours, mainly renal elimination"],
   ["Half-life","2 to 3 hours in acidic urine, 10 hours in alkaline urine"],
   ["Dose","2 mg/kg three times daily for 12 days in lymphatic filariasis"],
   ["Danger","Severe encephalopathy with high Loa loa microfilaremia; avoided in onchocerciasis"]
 ]},
 {title:"Praziquantel at a glance", head:["Feature","Detail"], rows:[
   ["Class","Synthetic pyrazinoisoquinoline"],
   ["Mechanism","Increases calcium permeability, giving spastic paralysis and tegumental damage"],
   ["Stage dependence","Mature schistosomes highly susceptible, immature less so"],
   ["Absorption","Rapid, bioavailability 80 percent, peak 1 to 3 hours"],
   ["Distribution","80 percent protein bound, crosses the blood-brain barrier"],
   ["Metabolism","CYP3A4, plasma half-life 1 to 2 hours, renal as metabolites"],
   ["Drug of choice","Schistosomiasis, all major human species"],
   ["Exception","Fasciola hepatica responds poorly"]
 ]},
 {title:"The trematode drugs compared", head:["Drug","Signature species","Key point","Characteristic adverse effect"], rows:[
   ["Praziquantel","All Schistosoma species","Crosses the blood-brain barrier, CYP3A4 metabolized","Parasite-death reactions, worsened seizures in neurocysticercosis"],
   ["Triclabendazole","Fasciola","Covers immature and adult worms, food increases absorption","Transient rise in liver enzymes, biliary colic"],
   ["Bithionol","Paragonimus","90 percent cure rate in pulmonary disease, alternate-day course","Rash and photosensitivity"],
   ["Metrifonate","S. haematobium","Organophosphate converted to dichlorvos","Cholinergic effects"],
   ["Oxamniquine","S. mansoni","Prodrug activated by parasite sulfotransferase","Dizziness, drowsiness, reddish-orange urine"]
 ]},
 {title:"Schistosomiasis: species and disease", head:["Species","Disease","Note"], rows:[
   ["S. japonicum","Intestinal and hepatosplenic","Endemic in the Philippines"],
   ["S. mansoni","Intestinal and hepatosplenic","The one oxamniquine covers"],
   ["S. haematobium","Urinary","The one metrifonate covers"]
 ]},
 {title:"Niclosamide at a glance", head:["Feature","Detail"], rows:[
   ["Role","Primarily a luminal cestocide"],
   ["Mechanism","Uncouples oxidative phosphorylation, killing the scolex and proximal segments"],
   ["Absorption","Poorly absorbed, high luminal concentration, minimal systemic exposure"],
   ["Uses","Intestinal Taenia saginata, T. solium taeniasis only, Hymenolepis nana"],
   ["Limitation","Ineffective against tissue larvae, so no role in neurocysticercosis"],
   ["Place","Largely replaced by praziquantel where available"]
 ]},
 {title:"The summary framework filled in", head:["Question","Answer options"], rows:[
   ["What worm?","Nematode, trematode or cestode"],
   ["What stage?","Egg, larva, adult or microfilaria"],
   ["Where is it?","Lumen or tissue"],
   ["What can we target?","Microtubules, ion channels, tegument or energy metabolism"]
 ]},
 {title:"Master drug table", head:["Drug","Target","Signature use"], rows:[
   ["Albendazole","Beta-tubulin","Neurocysticercosis, hydatid disease, mass deworming"],
   ["Mebendazole","Beta-tubulin","Intestinal nematodes"],
   ["Thiabendazole","Beta-tubulin","Historical: strongyloidiasis, cutaneous larva migrans"],
   ["Ivermectin","Glutamate-gated chloride channels","Strongyloidiasis, onchocerciasis, scabies"],
   ["Pyrantel pamoate","Nicotinic ACh receptors","Enterobiasis, ascariasis"],
   ["Piperazine","GABA-gated chloride channels","Alternative for ascariasis"],
   ["Moxidectin","Glutamate-gated chloride channels","Onchocerciasis, single 8 mg dose"],
   ["Diethylcarbamazine","Microfilarial surface","Lymphatic filariasis, loiasis"],
   ["Doxycycline","Wolbachia 30S ribosome","Adjunct in filariasis"],
   ["Praziquantel","Calcium permeability and tegument","Schistosomiasis and most flukes and tapeworms"],
   ["Triclabendazole","Microtubule-dependent processes","Fascioliasis"],
   ["Niclosamide","Mitochondrial energy metabolism","Intestinal taeniasis"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
