// PHARM20 Midterms M17 - Anti-Protozoal Agents (part 1)
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m17", short: "M17 · Anti-Protozoal Agents",
  meta: "Module 17 · Dr. Aileen Icban · September 1, 2026",
  look: "vivid", sections: [
  {id:"m17-s1", num:"I", title:"Anti-Protozoal Agents: Overview", look:"plain", blocks:[
    {t:"note", label:"Source note", text:"The reference list reads: notes from the discussion by Dr. Icban. The trans legend maps the brain icon to Must Know {MK}, the notepad icon to Old Transes {OT}, the book icon to Book {BK}, and the star to Highlighted {HL}."},
    {t:"table", title:"Spelling and Links in the Trans", head:["As written in the trans","Standard form or what it is"], rows:[
      ["Fexiniodazole","Fexinidazole, the new oral drug for African trypanosomiasis"],
      ["Fancidar","Fansidar, the sulfadoxine and pyrimethamine combination"],
      ["Therapy (radial cure)","Radical cure, eradication of the dormant liver forms"],
      ["Gillman","Gilman, as in Goodman and Gilman"],
      ["Oo mas crazy dati","A Filipino aside by the lecturer, meaning it used to be worse"],
      ["https://www.cdc.gov/malaria/media/pdfs/2026/06","The CDC malaria diagnosis and treatment PDF the algorithm is taken from"],
      ["https://youtu.be/LN-6_KNl9KuccVAg","The amoebic colitis video linked in the trans"],
      ["Sub text","A placeholder heading left in the sites of action slide"],
      ["dihydroptero ate","Dihydropteroate, the enzyme sulfadoxine inhibits"],
      ["Perfloxacin, Delagloxacin, Capacitabine","Pefloxacin, Delafloxacin, Capecitabine"]
    ], caption:"Kept as the trans writes them, with the standard spelling beside each."},
    {t:"prose", text:"A **protozoan** is a single-celled eukaryotic parasite, meaning it has a true nucleus like our own cells, which is why selective toxicity is harder here than with bacteria. This module covers four protozoal diseases: **malaria**, **amebiasis**, **African trypanosomiasis** and **leishmaniasis**, plus the drugs used for Pneumocystis and toxoplasmosis that share the same agents."},
    {t:"table", title:"The Four Disease Groups and Their Drugs", head:["Group","Drugs named by the trans"], rows:[
      ["**Antimalarial agents**","Chloroquine, artemisinin, mefloquine, primaquine, quinine, amodiaquine and others"],
      ["**Drugs for amebiasis**","Metronidazole, diloxanide, emetine, iodoquinol"],
      ["**Drugs used for pneumocystosis and toxoplasmosis**","Covered under the antimalarials and the folate antagonists"],
      ["**Drugs for leishmaniasis and trypanosomiasis**","Sodium stibogluconate, miltefosine, paromomycin, pentamidine, eflornithine, suramin, melarsoprol, nifurtimox, fexinidazole, nitazoxanide"]
    ]},
    {t:"table", title:"Abbreviations Used in This Module", head:["Abbreviation","What it stands for"], rows:[
      ["ACT","Artemisinin-based combination therapy"],
      ["DOC","Drug of choice"],
      ["BBB","Blood brain barrier"],
      ["CNS","Central nervous system"],
      ["GIT","Gastrointestinal tract"],
      ["CBC","Complete blood count"],
      ["G6PD","Glucose-6-phosphate dehydrogenase"],
      ["TMP-SMX","Trimethoprim-sulfamethoxazole"],
      ["PfCRT","Plasmodium falciparum chloroquine resistance transporter"],
      ["PfMDR1","Plasmodium falciparum multidrug resistance protein 1"],
      ["PfCSP","Plasmodium falciparum circumsporozoite protein"],
      ["OD, BID, TID, QID","Once, twice, three times and four times daily"],
      ["SC and IM","Subcutaneous and intramuscular"],
      ["RUQ","Right upper quadrant"],
      ["NECT","Nifurtimox-eflornithine combination therapy"]
    ]},
    {t:"note", label:"Study tips for midterms {OT}", text:"The trans closes with Doc's own advice: tabulate, then identify the drug of choice and the drug classification; put the mechanism on top, then list the drugs below each drug class; and **identify what is special for each drug**, for example renal insufficiency, interstitial nephritis, gray baby syndrome or red man syndrome."}
  ]},
  {id:"m17-s2", num:"II", title:"Malaria Infections and the Parasite Life Cycle", look:"plain", blocks:[
    {t:"figure", slot:"m17-f1", caption:"Figure No. 1 Malaria Life Cycle and Sites of Drug of Action", note:"The four-panel sequence from the trans: mosquito bite with causal prophylaxis, the liver exo-erythrocytic stage with tissue schizonticides, the blood erythrocytic stage with blood schizonticides, and the gametocyte stage with gametocides."},
    {t:"figure", slot:"m17-f2", caption:"Figure No. 2 Different site of action of antimalarial drugs", note:"The full life cycle diagram with four lettered sites of drug action: A for the acute attack, B for radical cure in P. vivax and P. ovale, C for chemoprophylaxis, and D for blocking transmission."},
    {t:"key", label:"The life cycle, step by step", items:[
      "The malaria parasite's life cycle is very complex, involving multiple stages.",
      "As the mosquito feeds, malaria sporozoites enter into the human bloodstream. A **sporozoite** is the infective form injected by the mosquito.",
      "They quickly make their way to the liver and infect liver cells.",
      "With the help of the circumsporozoite protein, the parasite develops into a mature schizont, creating tens of thousands of merozoites, which burst out of the cell and journey back to the bloodstream. A **schizont** is the multinucleate stage that divides into many daughter cells; a **merozoite** is one of those daughter cells.",
      "They then infect healthy red blood cells, reproducing and eventually rupturing the cell, liberating more parasites.",
      "Merozoites in turn go on to infect other cells, leading to the massive destruction of red blood cells.",
      "A few of the infected cells develop into gametocytes, which can remain in the bloodstream for several days and may be ingested by a mosquito during the subsequent feeding. A **gametocyte** is the sexual stage that infects the mosquito.",
      "Inside the mosquito the gametocytes develop into new sporozoites, so now the human has infected the mosquito and the life cycle continues."
    ]},
    {t:"table", title:"The Two Patterns of Malaria Infection", head:["Species","What happens","Consequence for treatment"], rows:[
      ["**P. falciparum and P. malariae**","More cases of liver cell infection and multiplication occur, and these **occur simultaneously in the liver**, so the liver infection causes acute symptoms. These parasites do not develop a dormant erythrocytic activity in the liver, because only vivax and ovale have hypnozoites","No radical cure is needed; treating the blood stage clears the infection"],
      ["**P. vivax and P. ovale**","A dormant hepatic stage: the hypnozoites are not eradicated by most drugs and must be adequately managed by drugs directed against the parasites","Requires a radical cure using primaquine and tafenoquine. Eradication of both the blood and the hepatic parasites is required to cure these infections and usually requires 2 or more drugs"]
    ]},
    {t:"note", label:"Term", text:"A **hypnozoite** is the sleeping liver form of P. vivax and P. ovale. It is the reason these two species relapse weeks to months after the blood infection has been cleared, and the reason a second drug directed at the liver is needed to cure them."},
    {t:"key", label:"The four sites of drug action", items:[
      "**Used for prophylaxis:** act between the **erythrocytic and exo-erythrocytic stages**, meaning between the blood and the liver stages.",
      "**Used to treat the acute attack:** malaria invades the red blood cell and there is hemolysis, which is responsible for the signs and symptoms, so you **give blood schizonticides**.",
      "**Used in the prevention of transmission: gametocides.**",
      "**Used in radical cure**, needed for P. vivax and P. ovale: primaquine and tafenoquine, which are tissue schizonticides."
    ]}
  ]},
  {id:"m17-s3", num:"III", title:"Antimalarial Drugs: The Classes", look:"plain", blocks:[
    {t:"figure", slot:"m17-f3", caption:"Figure No. 3 Antimalarial drugs", note:"The five classes and their members: quinolines, mitochondrial electron transport, folate antagonists, antibiotics and artemisinins."},
    {t:"table", title:"The Five Antimalarial Classes", head:["Class","Members","Mechanism"], rows:[
      ["**Quinolines**","Chloroquine, amodiaquine, quinine, mefloquine, primaquine, tafenoquine","Inhibit the polymerization of heme to hemozoin"],
      ["**Mitochondrial electron transport**","Atovaquone, in Malarone","Inhibition of the mitochondrial electron transport system in protozoa"],
      ["**Folate antagonists**","Sulfadoxine-pyrimethamine (Fansidar), proguanil-atovaquone (Malarone)","Inhibit folic acid synthesis"],
      ["**Antibiotics**","Tetracycline, doxycycline, clindamycin, macrolides, azithromycin, fluoroquinolones","Inhibit protein synthesis in the plasmodium; the fluoroquinolones inhibit topoisomerase IV and DNA gyrase"],
      ["**Artemisinins**","Artemether, artesunate, dihydroartemisinin","Cleavage of the peroxide bridge by heme iron, generating free radicals"]
    ]}
  ]},
  {id:"m17-s4", num:"IV", title:"The Quinolines", look:"plain", blocks:[
    {t:"figure", slot:"m17-f4", caption:"Figure No. 4 Quinoline Mechanism of Action", note:"The parasite digests hemoglobin for amino acids, releasing toxic heme, which it normally polymerizes into inert hemozoin. Chloroquine prevents that polymerization, so heme accumulates and lyses both the parasite and the red cell."},
    {t:"flow", title:"How the quinolines kill the parasite", nodes:[
      {t:"Hemoglobin digestion", sub:"During infection, the parasite digests the host cell's hemoglobin to obtain essential amino acids."},
      {t:"Free heme released", sub:"This process also releases large amounts of soluble heme."},
      {t:"Heme is toxic", sub:"Heme is toxic to the parasite, so the parasite protects itself by polymerizing the toxic heme."},
      {t:"Polymerization to hemozoin", sub:"The inert pigment the parasite normally makes to detoxify heme."},
      {t:"Quinoline blocks polymerization", sub:"Inhibit the polymerization of heme by the parasite to hemozoin."},
      {t:"Heme accumulates", sub:"The toxic heme builds up inside the parasite's digestive vacuole."},
      {t:"Lysis", sub:"Lysis of both the red cell and the parasite."}
    ]},
    {t:"key", label:"Which quinoline hits which stage", items:[
      "Primaquine and tafenoquine are active against the liver form {MK}, meaning the tissue schizonts and the dormant hypnozoites.",
      "Chloroquine and mefloquine are active against blood schizonts {MK}."
    ]},
    {t:"table", title:"Table No. 1 Quinolines", head:["4-Aminoquinoline","Quinoline methanol","8-Aminoquinoline"], rows:[
      ["**Chloroquine**","**Quinine**","**Primaquine**"],
      ["**Amodiaquine**","**Mefloquine**","**Tafenoquine**"]
    ]}
  ]},
  {id:"m17-s5", num:"V", title:"Chloroquine", look:"plain", blocks:[
    {t:"key", label:"What it is", items:[
      "**A synthetic 4-aminoquinoline.**",
      "Usually given as the first-line drug for malaria in chloroquine-sensitive P. falciparum."
    ]},
    {t:"table", title:"Chloroquine Pharmacokinetics", head:["Step","Description"], rows:[
      ["**Absorption**","Rapidly and almost completely absorbed from the GIT, reaching maximum plasma concentration in about `3` hours"],
      ["**Distribution**","**Rapidly distributed in tissues**"],
      ["**Metabolism**","Large apparent volume of distribution of `100 to 1000 L/kg`, slowly released from tissues and metabolized"],
      ["**Excretion**","Excreted in the urine with an initial half-life of `3 to 5` days but a much longer terminal elimination half-life of `1 to 2` months"]
    ]},
    {t:"figure", slot:"m17-f5", caption:"Figure No. 5 Chloroquine resistance mechanism", note:"Chloroquine-sensitive parasites on the left and chloroquine-resistant parasites on the right, showing the mutated PfCRT transporter pumping the drug out of the digestive vacuole."},
    {t:"key", label:"Resistance", items:[
      "Resistance to chloroquine is due to mutations in a putative transporter, PfCRT, which is responsible for the efflux of chloroquine.",
      "Transporter mutation leads to chloroquine not being able to enter the cell, so decreased entry means decreased efficacy.",
      "Chloroquine resistance can be reversed by verapamil, desipramine and chlorpheniramine.",
      "Chloroquine is still the first-line drug in managing malaria, however there is still a need to check information on the resistance in the area where the patient is going or coming from. If there is increased resistance, check on other drugs."
    ]},
    {t:"key", label:"How to tell the patient is responding", items:[
      "Normally, chloroquine clears the fever in `1 to 2` days, meaning the high-grade fever resolves.",
      "When you request a CBC `3 to 4` days after giving chloroquine, there should not be apparent malaria.",
      "If fever persists after more than 2 days, consider that there might be resistance.",
      "In case of resistance, give alternatives: quinine with tetracycline or doxycycline, Malarone, mefloquine, Coartem. Among these, mefloquine is the last choice due to its side effects."
    ]},
    {t:"table", title:"Chloroquine Adverse Effects", head:["System","Effects"], rows:[
      ["**Skin**","Pruritus, the most common side effect, especially in Africans; exfoliative dermatitis; alopecia"],
      ["**Blood**","**Hemolysis in G6PD deficiency**; agranulocytosis"],
      ["**Cardiovascular**","Hypotension; **ECG changes, causing QT prolongation**"],
      ["**Central nervous system**","Impaired hearing; psychosis; seizure"],
      ["**Long-term administration**","**Irreversible ototoxicity, retinopathy, myopathy and peripheral neuropathy**"]
    ]},
    {t:"key", label:"Contraindications and cautions {MK}", items:[
      "**Contraindicated in psoriasis and porphyria.**",
      "Contraindicated in retinal or visual field abnormalities, or myopathy.",
      "**Drug interaction: chloroquine inhibits CYP2D6.**",
      "Should not be given with mefloquine because of the increased risk of seizures {MK}.",
      "Caution in a history of liver disease, or a neurologic or hematologic disorder.",
      "**Kaolin and antacids interfere with its absorption.**",
      "**Safe in pregnancy and young children.**"
    ]}
  ]},
  {id:"m17-s6", num:"VI", title:"Quinine and Quinidine", look:"plain", blocks:[
    {t:"key", label:"Where they stand now", items:[
      "Formerly the first-line therapies for P. falciparum. Now these are only used for severe disease, however there is high toxicity and they have adverse effects.",
      "Current first line for severe malaria: parenteral, that is intravenous, artesunate.",
      "If IV artesunate is unavailable, quinine and quinidine are still given.",
      "**Quinidine is the dextrorotatory stereoisomer of quinine**, meaning the mirror-image molecule that rotates polarized light to the right.",
      "Quinine is called a **general parasitic poison**."
    ]},
    {t:"table", title:"Quinine Pharmacokinetics", head:["Step","Description"], rows:[
      ["**Absorption**","Rapidly absorbed. Peak plasma level in `1 to 3` hours. Half-life longer in patients with malaria, at `18` hours"],
      ["**Distribution**","**Widely distributed in body tissues**"],
      ["**Metabolism**","**Metabolized in the liver**"],
      ["**Excretion**","**Excreted in the urine**"]
    ]},
    {t:"key", label:"Mechanism of action", items:[
      "Quinine is effective against all four species of Plasmodium, acting as a **blood schizonticide**.",
      "**Its exact mechanism is unknown.**",
      "It is hypothesized that it decreases DNA strand separation and transcription, inhibiting protozoal protein synthesis.",
      "Resistance may develop to the effects of quinine."
    ]},
    {t:"key", label:"Clinical uses {MK}", items:[
      "**Parenteral treatment for severe P. falciparum.**",
      "**Oral treatment of falciparum malaria.**",
      "With doxycycline or clindamycin, to shorten the duration of use to 3 days and limit toxicity.",
      "Malarial chemoprophylaxis: not generally used because of the adverse effects.",
      "**Babesiosis: first-line therapy, in combination with clindamycin.**",
      "**Highly effective blood schizonticide against all species.**",
      "**Gametocidal against P. vivax and P. ovale.**",
      "**Not active against the liver stage.**"
    ]},
    {t:"key", label:"Adverse effects: the triad {MK}", items:[
      "**A triad of cinchonism, hypoglycemia and hypotension.**",
      "Cinchonism signs and symptoms: tinnitus, headache, nausea, dizziness, flushing and visual disturbances.",
      "**Hypoglycemia, due to insulin release.**",
      "Mild uterine contractions in the third trimester of pregnancy.",
      "**Severe hypotension, due to rapid intravenous infusion.**",
      "**Prolonged QT interval.**",
      "**Blackwater fever** {HL}, which occurs due to hemolysis and hemoglobinuria and is a **hypersensitivity reaction to the drug**."
    ]},
    {t:"key", label:"Contraindications and cautions", items:[
      "**Signs of cinchonism, hemolysis, hypersensitivity.**",
      "Avoided in patients with underlying visual or auditory problems.",
      "**Caution in cardiac problems.**",
      "**Should not be given concurrently with mefloquine.**",
      "**Absorption may be blocked by antacids.**",
      "**Dose reduced in renal insufficiency.**"
    ]}
  ]},
  {id:"m17-s7", num:"VII", title:"Mefloquine", look:"plain", blocks:[
    {t:"key", label:"Mechanism and resistance", items:[
      "Mechanism: associates with intraerythrocytic hemozoin, suggesting similarities to the mode of action of chloroquine, that is it inhibits heme polymerization, causing lysis of the red cell and the parasite.",
      "Resistance: increased pfmdr1 copy numbers are associated with both reduced parasite susceptibility to mefloquine and increased PfMDR1-mediated solute import into the digestive vacuole of intraerythrocytic parasites, suggesting that the drug's target resides outside this vacuolar compartment.",
      "Resistance is uncommon except in regions of southeast Asia, at the borders of Thailand.",
      "**Available in stereoisomer forms.** The positive enantiomer is responsible for the antimalarial effect, while the negative enantiomer is associated with the CNS adverse effect."
    ]},
    {t:"key", label:"Pharmacokinetics", items:[
      "**Severe local irritation with parenteral use.**",
      "Effective therapy for chloroquine-resistant strains of P. falciparum.",
      "**Given orally, well absorbed.**",
      "**Highly protein bound.**",
      "**Extensively distributed.**",
      "**Eliminated slowly.**",
      "Half-life of `20` days, allowing weekly dosing for chemoprophylaxis: a LONG HALF-LIFE.",
      "**Metabolized by CYP3A4.**"
    ]},
    {t:"key", label:"Adverse effects {HL}", items:[
      "**Nausea and vomiting**, **dizziness**.",
      "**Sleep and behavioral disturbances.**",
      "**Neurological and psychiatric adverse effects.**",
      "**Epigastric pain, diarrhea, abdominal pain, headache, rash.**",
      "**Altered cardiac conduction.**",
      "Leukocytosis, thrombocytopenia and aminotransferase elevation have also been reported."
    ]},
    {t:"key", label:"Contraindications", items:[
      "**Stillbirth in the first trimester.**",
      "Pregnancy should be avoided for 3 months after mefloquine use because of the prolonged half-life.",
      "**Contraindicated in seizures and neuropsychiatric disorders.**",
      "Drug interaction: treatment with or after halofantrine, or within 2 months of prior mefloquine administration, is contraindicated."
    ]},
    {t:"note", label:"Memory aid", text:"The trans's own mnemonic is **MefLONGquine**, for the long half-life that allows weekly dosing, and the reason pregnancy must be deferred for three months afterward."}
  ]},
  {id:"m17-s8", num:"VIII", title:"Primaquine and Tafenoquine", look:"plain", blocks:[
    {t:"key", label:"Pharmacokinetics", items:[
      "**Well absorbed orally.**",
      "**Half-life `3 to 8` hours.**",
      "**Widely distributed in tissues.**",
      "**Excreted in urine.**"
    ]},
    {t:"key", label:"What makes them unique {HL}", items:[
      "Drug of choice for eradication of the dormant liver forms of P. vivax and P. ovale, that is the hypnozoites.",
      "**For chemoprophylaxis against all malarial species.**",
      "They are not routinely recommended unless the patient is travelling to an area with an increased incidence of P. ovale and P. vivax."
    ]},
    {t:"key", label:"Clinical uses", items:[
      "Therapy, that is radical cure, of acute vivax and ovale malaria.",
      "**Terminal prophylaxis of vivax and ovale malaria.**",
      "**Chemoprophylaxis of malaria.**",
      "**Gametocidal action.**",
      "Drug of choice for Pneumocystis jirovecii infection, given with clindamycin. Alternatives are **trimethoprim-sulfamethoxazole (TMP-SMX)**, **primaquine plus clindamycin**, **pentamidine** and **Malarone**."
    ]},
    {t:"key", label:"Adverse effects", items:[
      "**Nausea**, **epigastric pain**, **abdominal changes**, **headache**.",
      "**Leukoplakia**, **agranulocytosis**, **leukocytosis**.",
      "**Cardiac arrhythmias.**"
    ]},
    {t:"note", label:"Contraindication", text:"**G6PD deficiency: it would cause hemolysis.** Glucose-6-phosphate dehydrogenase supplies the NADPH that keeps red cells protected against oxidative stress; an 8-aminoquinoline is a powerful oxidant, so in deficiency the red cells hemolyze."},
    {t:"note", label:"Source note", text:"The trans spells the radical cure heading as radial cure. The intended word is radical cure, meaning eradication of the dormant liver forms as well as the blood forms."}
  ]},
  {id:"m17-s9", num:"IX", title:"Mitochondrial Electron Transport: Malarone", look:"plain", blocks:[
    {t:"key", label:"What Malarone is", items:[
      "Atovaquone `250 mg` plus proguanil `100 mg`, marketed as Malarone.",
      "**Treatment and chemoprophylaxis of P. falciparum**, though it is **expensive**.",
      "Advantage over other chemoprophylactic drugs: Malarone can be given `1 to 2` days prior to departure and 1 week after arrival, instead of `1 to 2` weeks prior to departure and 1 month after arrival.",
      "**Standard treatment for malarial prophylaxis.**"
    ]},
    {t:"key", label:"Mechanism and properties", items:[
      "Mechanism: inhibition of the mitochondrial electron transport system in protozoa.",
      "**Active against tissue and erythrocytic schizonts.**",
      "For treatment of mild to moderate P. jirovecii pneumonia.",
      "**Bioavailability is low and erratic.**",
      "**Absorption is increased by fatty food.**",
      "**Half-life of `2 to 3` days.**"
    ]}
  ]},
  {id:"m17-s10", num:"X", title:"Folate Antagonists", look:"plain", blocks:[
    {t:"key", label:"The two combinations", items:[
      "**Fansidar: sulfadoxine-pyrimethamine.**",
      "**Malarone: atovaquone-proguanil.** Proguanil is well tolerated in combination with atovaquone."
    ]},
    {t:"figure", slot:"m17-f6", caption:"Figure No. 6 Synthesis of Tetrahydrofolic Acid", note:"Pteridine plus PABA, blocked by the sulfonamides at dihydropteroate synthase; then dihydropteroic acid, dihydrofolic acid, and the dihydrofolate reductase step blocked by trimethoprim, giving tetrahydrofolic acid."},
    {t:"key", label:"Mechanism: inhibit folic acid synthesis", items:[
      "**Sulfonamides inhibit dihydropteroate synthase.** The trans's memory aid: **may S kaya synthase**, meaning there is an S in sulfonamide, so it is the synthase.",
      "**Trimethoprim inhibits dihydrofolate reductase.** The trans's memory aid: **may R kaya reductase**, meaning there is an R in trimethoprim, so it is the reductase."
    ]},
    {t:"table", title:"Table No. 2 Folate Antagonists", head:["Drugs","Antimalarial actions","Resistance","Adverse effects"], rows:[
      ["**Pyrimethamine**, **Proguanil**, and **Fansidar**, that is sulfadoxine `500 mg` plus pyrimethamine `25 mg`","Act slowly on erythrocytic forms of susceptible strains of all four human malaria species. Proguanil has more activity against hepatic forms and is considered gametocidal. They **selectively inhibit plasmodial dihydrofolate reductase**","**Mutations in dihydrofolate reductase and dihydropteroate synthase**","Mouth ulcer and alopecia with proguanil. **Hypersensitivity, the most common adverse effect** {BK}. Erythema multiforme, Stevens-Johnson syndrome and toxic epidermal necrolysis with Fansidar. **Contraindicated in G6PD deficiency**"]
    ]}
  ]},
  {id:"m17-s11", num:"XI", title:"Antibiotics Used Against Malaria", look:"plain", blocks:[
    {t:"key", label:"The rule", items:[
      "These antibiotics are NOT given as monotherapy; usually they are combined with other drugs, such as **quinine plus tetracycline** or **quinine plus clindamycin**.",
      "**Doxycycline is given as monotherapy for chemoprophylaxis.**",
      "Clindamycin is slowly active against erythrocytic schizogony and can replace doxycycline in children and pregnant women."
    ]},
    {t:"table", title:"Clindamycin Combinations and Their First-Line Alternatives", head:["Combination","Used for","First line for that condition"], rows:[
      ["**Clindamycin plus pyrimethamine**","Alternative for **toxoplasmosis**","**Pyrimethamine plus sulfadiazine**"],
      ["**Clindamycin plus primaquine**","Alternative for **Pneumocystis jirovecii**","**Trimethoprim plus sulfamethoxazole**"],
      ["**Clindamycin plus quinine**","**First line for babesiosis**","This combination is itself the first line"]
    ]},
    {t:"table", title:"Table No. 3 Antibiotics", head:["Drugs","Antimalarial action"], rows:[
      ["**Tetracycline, doxycycline, clindamycin, macrolides, azithromycin**","**Inhibit protein synthesis in the Plasmodium**"],
      ["**Fluoroquinolones**","**Inhibit topoisomerase IV and DNA gyrase**"]
    ]}
  ]},
  {id:"m17-s12", num:"XII", title:"Artemisinins and ACT Therapies", look:"plain", blocks:[
    {t:"key", label:"The three artemisinins", items:[
      "**Artemether**, **artesunate**, **dihydroartemisinin**.",
      "**Potent and fast-acting antimalarial agents.**",
      "**Artesunate is the most important analogue.**"
    ]},
    {t:"key", label:"Mechanism of action", items:[
      "Results from cleavage of the drug's peroxide bridge by reduced heme-iron, produced inside the highly acidic digestive vacuole of the parasite as it digests hemoglobin.",
      "Activated artemisinin generates free radicals that alkylate and oxidize macromolecules in the parasite."
    ]},
    {t:"table", title:"Table No. 4 Artemisinins Compared", head:["Property","Dihydroartemisinin","Artemether","Artesunate"], rows:[
      ["Solubility","**Water-soluble**","**Lipid-soluble**","**Water-soluble**"],
      ["Oral","Yes","Yes","Yes"],
      ["Intramuscular","No","Yes","Yes"],
      ["Intravenous","No","No","Yes"],
      ["Rectal","No","Yes","Yes"],
      ["Half-life","`30 to 60` minutes","`2 to 3` hours","`30 to 60` minutes"]
    ]},
    {t:"key", label:"Practical points", items:[
      "They are rapidly absorbed, with a quick plasma level occurring promptly.",
      "Should not be used for chemoprophylaxis due to the short half-life.",
      "**Artemisinins are NOT given as monotherapy.**",
      "Artemisinin-based combination therapies (ACT) are effective for first-time treatment of malaria."
    ]},
    {t:"figure", slot:"m17-t5", caption:"Table No. 5 ACT Therapies", note:"Lumefantrine with artemether as Coartem, amodiaquine with artesunate as Arsucam, piperaquine with dihydroartemisinin as Artekin, and pyronaridine with artesunate as Pyramax, with each partner drug's half-life and signature toxicity."},
    {t:"key", label:"Why a combination, and for how long", items:[
      "The most common therapy for uncomplicated malaria, with the common management of using artemether plus lumefantrine, also known as Coartem.",
      "Combining a fast-acting, rapidly cleared artemisinin derivative with a longer-acting, slower-eliminated partner drug shortens the overall treatment course to just 3 to 5 days. It is also used for treating chloroquine-resistant strains of P. falciparum.",
      "If artemisinin alone is given, the course takes about 7 days."
    ]},
    {t:"key", label:"Toxicity and contraindications", items:[
      "Amodiaquine plus artesunate was removed from the market due to its adverse effects.",
      "Patients may develop dose-related and reversible decreases in reticulocyte and neutrophil counts, and increases in transaminase levels.",
      "**Allergic reaction.**",
      "It is recommended that ACTs not be used during the first trimester of pregnancy, or for the treatment of children `5 kg` or less."
    ]}
  ]},
  {id:"m17-s13", num:"XIII", title:"Malarial Treatment in Pregnancy", look:"plain", blocks:[
    {t:"table", title:"Treatment by Gestational Age", head:["Stage","Regimen"], rows:[
      ["**First trimester**","Mefloquine, or quinine sulfate plus clindamycin, are standard options"],
      ["**Second and third trimesters**","Artemether-lumefantrine is indicated, along with mefloquine or quinine sulfate plus clindamycin"],
      ["**All gestational ages**","Mefloquine and quinine sulfate plus clindamycin are safe to use across all trimesters"],
      ["**Severe malaria, any stage**","**IV artesunate**"]
    ]},
    {t:"key", label:"Duration rules", items:[
      "Quinine duration: requires 7 days of treatment for infections acquired in Southeast Asia, but only 3 days for infections acquired elsewhere.",
      "Clindamycin duration: requires 7 days of treatment regardless of geographic acquisition."
    ]},
    {t:"key", label:"How the guidance changed", items:[
      "Before, the WHO recommended artemisinin-based combination therapies for the treatment of uncomplicated falciparum malaria during the second and third trimesters of pregnancy, with quinine plus clindamycin, or mefloquine, recommended during the first trimester.",
      "Recent guidelines now recommend the use of artemether-lumefantrine, also known as Coartem, for all trimesters.",
      "The CDC now recommends artemether-lumefantrine, that is Coartem, for all trimesters of pregnancy, to treat uncomplicated malaria.",
      "IV artesunate for the treatment of severe malaria during all stages of pregnancy."
    ]},
    {t:"figure", slot:"m17-t6", caption:"Table No. 6 WHO Recommended falciparum treatments", note:"The WHO table of co-formulated first-line therapies by region: artemether-lumefantrine (Coartem), artesunate-amodiaquine (ASAQ, Arsucam, Coarsucam), artesunate-mefloquine, artesunate-sulfadoxine-pyrimethamine, dihydroartemisinin-piperaquine (Artekin, Duocotecxin) and artesunate-pyronaridine (Pyramax)."}
  ]},
  {id:"m17-s14", num:"XIV", title:"Antimalarials in Development", look:"plain", blocks:[
    {t:"note", label:"Nice to know", text:"The trans flags this whole section as nice to know rather than required."},
    {t:"key", label:"Four agents in development", items:[
      "Ganaplacide (KAF 156): an imidazole piperazine active against both asexual forms and gametocytes in P. falciparum and P. vivax.",
      "Cipargamin (KAE 609): a spiroindolone functioning as a blood schizonticide against P. falciparum.",
      "Ferroquine: a 4-aminoquinoline effective against chloroquine- and piperaquine-resistant P. falciparum, currently in clinical development paired with the artemisinin analogue artefenomel.",
      "Monoclonal antibodies: human neutralizing antibodies that target the P. falciparum circumsporozoite protein (PfCSP) to protect against malaria infection."
    ]}
  ]},
  {id:"m17-s15", num:"XV", title:"Chemoprophylaxis", look:"plain", blocks:[
    {t:"key", label:"The important rule", items:[
      "For drugs other than primaquine, begin `1 to 2` weeks before departure, except 2 days before for doxycycline and Malarone, and continue for 4 weeks after leaving the endemic area, except 1 week for Malarone.",
      "Only applicable if travelling to a malarial endemic area.",
      "Primaquine and tafenoquine are used for terminal prophylaxis, and both drugs are given in other time periods compared with the other chemoprophylaxis.",
      "**Mefloquine has a long half-life.** Its common adverse effects are neurologic and psychiatric. The mnemonic is **MefLONGquine**.",
      "**Malarone is the most expensive**, and is **atovaquone plus proguanil**.",
      "**Chloroquine and mefloquine are given weekly.**"
    ]},
    {t:"figure", slot:"m17-t7", caption:"Table No. 7 Drugs for Malarial Prevention for Travelers", note:"Chloroquine, mefloquine, doxycycline, atovaquone-proguanil, primaquine and tafenoquine, with the regions each suits, the adult dose and the timing."},
    {t:"table", title:"Worked Examples from the Trans", head:["Scenario","Answer"], rows:[
      ["Arrives October 1 in an endemic area, leaves October 22, takes **chloroquine**","The patient takes it on September 17 to 24, that is `1 to 2` weeks before departure, and up to November 19, 28 days after October 22"],
      ["Same dates, takes **doxycycline**","The patient would start 2 days before arrival, September 29, and take it until November 19, counting from October 22"],
      ["Same dates, takes **Malarone**","Start on September 29 and continue until October 29, that is 1 week after October 22"]
    ]},
    {t:"note", label:"General rule of thumb", text:"Drugs other than primaquine begin `1 to 2` weeks before departure, with the exception of 2 days before for doxycycline and Malarone. Continue for 4 weeks after leaving the endemic area, with the exception of 1 week for Malarone."}
  ]},
  {id:"m17-s16", num:"XVI", title:"Diagnostic Algorithm for Malaria", look:"plain", blocks:[
    {t:"figure", slot:"m17-f7", caption:"Figure No. 7 Malaria Algorithm", note:"The CDC Algorithm for Malaria Diagnosis and Treatment in the United States, from the evaluation of fever and travel history through the blood smear to the severe and uncomplicated treatment arms."},
    {t:"figure", slot:"m17-f7b", caption:"Figure No. 7 Malaria Algorithm, species-specific arm", note:"The lower portion of the same algorithm, branching by species and by chloroquine resistance in the area of acquisition."},
    {t:"key", label:"When to suspect and how to confirm", items:[
      "Malaria should be suspected in patients presenting with fever, chills and hepatosplenomegaly, especially if there is a history of travel to an endemic area.",
      "Diagnosis is confirmed through a blood smear positive for trophozoites, then identify the species.",
      "If positive for parasitemia, classify whether uncomplicated or severe malaria.",
      "If negative, consider an alternate diagnosis, and if malaria is still suspected, repeat the blood smear every `12 to 24` hours, three times in total."
    ]},
    {t:"table", title:"Uncomplicated Malaria: First-Line Treatment by Species", head:["Species","First line"], rows:[
      ["**P. falciparum, or species unknown**","**Artemether-lumefantrine or Malarone**"],
      ["**Confirmed P. ovale or P. vivax**","**Chloroquine or hydroxychloroquine, plus primaquine or tafenoquine**"],
      ["**Confirmed P. malariae or P. knowlesi**","**Chloroquine or hydroxychloroquine**"]
    ]},
    {t:"key", label:"Managing uncomplicated malaria", items:[
      "Admit to hospital, check daily blood smears for decreasing parasitemia, monitor clinical response to treatment.",
      "Confirm a negative smear after treatment and counsel the patient to seek evaluation urgently if symptoms return."
    ]},
    {t:"key", label:"Severe malaria", items:[
      "Regardless of the species, first-line treatment is intravenous (IV) artesunate.",
      "If unavailable, interim oral treatment of either artemether-lumefantrine, which is preferred, Malarone, quinine, or mefloquine if no other options are left."
    ]},
    {t:"note", label:"Notes from the trans", text:"Follow the diagram as you read, nasa diagram lahat, meaning everything is in the diagram. The diagnostic algorithm is different from the previous year, and the trans links the updated CDC guidelines."}
  ]},
  {id:"m17-s17", num:"XVII", title:"Transmission of Ameba", look:"plain", blocks:[
    {t:"figure", slot:"m17-f8", caption:"Figure No. 8 Transmission of Ameba", note:"The six numbered steps: cyst ingestion, trophozoite formation, penetration of the intestinal wall, multiplication within the colon wall, systemic spread, and cysts discarded with feces. The luminal amebicides act in the lumen; the mixed amebicides act both luminally and systemically."},
    {t:"flow", title:"The amebic life cycle", nodes:[
      {t:"Ingestion of cyst", sub:"The infective form, swallowed in contaminated food or water."},
      {t:"Formation of trophozoites", sub:"**Within the intestinal lumen.** The trophozoite is the active, feeding, invasive form."},
      {t:"Penetration of the intestinal wall", sub:"The step that turns a carrier state into disease."},
      {t:"Multiplication of trophozoites", sub:"**Within the colon wall.**"},
      {t:"Systemic spread", sub:"To the liver and beyond, giving extraintestinal disease."},
      {t:"Cysts discarded in feces", sub:"Completing the cycle to the next host."}
    ]},
    {t:"key", label:"Management depends on the site of infection", items:[
      "Management depends on the site of infection, so the drug of choice matters.",
      "If a cyst passer only: give a luminal amebicide, that is **paromomycin or iodoquinol**.",
      "If intestinal amebiasis with penetration of the intestine and with signs and symptoms of intestinal invasion: give metronidazole.",
      "Extraintestinal amebiasis, that is liver amebiasis: give a systemic amebicide with a luminal amebicide."
    ]},
    {t:"key", label:"Who to treat and who not to treat", items:[
      "For asymptomatic intestinal infection, a luminal amebicide is recommended.",
      "Asymptomatic carriers are generally not treated in an endemic area.",
      "In a non-endemic area they are treated with a luminal amebicide, and **tissue amebicide is unnecessary**.",
      "Example: if the stool exam shows an E. histolytica cyst, you do not need to give metronidazole; instead give paromomycin, or iodoquinol can be given.",
      "If the finding is an Entamoeba dispar cyst, do not treat. Entamoeba dispar is the non-pathogenic look-alike of E. histolytica.",
      "Entamoeba histolytica is treated when there is asymptomatic intestinal infection in a non-endemic setting.",
      "In clinical practice, if the report says cyst but the history looks like intestinal amoebic colitis, give metronidazole.",
      "Theoretically, if it is an asymptomatic intestinal infection and the patient is a cyst passer, give a luminal amoebicide alone."
    ]},
    {t:"figure", slot:"m17-f9", caption:"Figure No. 9 Amoebiasis", note:"The three clinical settings and their treatments: asymptomatic intestinal infection with a luminal amoebicide, amoebic colitis with metronidazole plus a luminal amoebicide, and extraintestinal infection with metronidazole plus a luminal amoebicide."}
  ]},
  {id:"m17-s18", num:"XVIII", title:"Treatment of Amebiasis", look:"plain", blocks:[
    {t:"key", label:"Amoebic colitis", items:[
      "**Metronidazole plus a luminal amoebicide.**",
      "Tetracycline or erythromycin as an alternative, which are **not effective against extraintestinal disease**."
    ]},
    {t:"key", label:"Extraintestinal infection", items:[
      "Metronidazole plus a luminal amoebicide, for a total of 10 days.",
      "Chloroquine can also be used for managing extraintestinal infection.",
      "The trans records one of Doc's patients: fever and abdominal pain with a palpable right upper quadrant mass, considered amoebic colitis; ultrasound revealed an amoebic liver abscess, and metronidazole was given."
    ]},
    {t:"table", title:"Table No. 8 Drugs for Amoebiasis", head:["Clinical setting","Drug of choice and dosage","Alternative drugs and adult dosage"], rows:[
      ["**Asymptomatic intestinal infection**","Luminal agent: diloxanide furoate `500 mg` TID for 10 days, or iodoquinol `650 mg` TID for 21 days, or **paromomycin `10 mg/kg` TID for 7 days**","None listed"],
      ["**Mild to moderate intestinal infection**","Metronidazole `750 mg` TID or `500 mg` IV every 6 hours for 10 days; for children `30 to 50 mg/kg/day`. Or tinidazole `2 g` once daily for 3 days. Plus a luminal agent","Luminal agent plus either tetracycline `250 mg` TID for 10 days or **erythromycin `500 mg` QID for 10 days**"],
      ["**Severe intestinal infection**","Metronidazole `750 mg` TID, or `500 mg` IV every 6 hours, for 10 days, or tinidazole `2 g` once daily for 3 days, plus a luminal agent","Luminal agent plus either **tetracycline `250 mg` TID for 10 days** or dehydroemetine or emetine `1 mg/kg` SC or IM for `3 to 5` days"],
      ["**Hepatic abscess, ameboma and other extraintestinal disease**","Metronidazole `750 mg` TID, or `500 mg` IV every 6 hours, for 10 days, or tinidazole `2 g` once daily for 5 days, plus a luminal agent","Dehydroemetine or emetine `1 mg/kg` SC or IM for `8 to 10` days, followed, for liver abscess only, by chloroquine `500 mg` BID for 2 days, then `500 mg` once daily for 21 days, plus a luminal agent"]
    ]}
  ]},
  {id:"m17-s19", num:"XIX", title:"Metronidazole", look:"plain", blocks:[
    {t:"key", label:"Pharmacokinetics", items:[
      "Readily absorbed and permeates all tissue by simple diffusion.",
      "Peak plasma concentrations are reached in `1 to 3` hours.",
      "**Low protein binding.**",
      "**Half-life `7.5` hours.**",
      "**Excretion: renal.**",
      "**Same oral and intravenous bioavailability**, which is why an oral dose can replace an intravenous one."
    ]},
    {t:"key", label:"Clinical uses", items:[
      "**Drug of choice for extraluminal amebiasis.** It kills the trophozoite but not the cyst, which is why a luminal agent must always be added.",
      "**Giardiasis**, treated with **nitazoxanide or metronidazole**.",
      "**Trichomoniasis**, as a **`2 g` single dose**."
    ]},
    {t:"key", label:"Mechanism of action", items:[
      "The nitro group is chemically reduced in anaerobic bacteria and sensitive protozoans.",
      "Reactive reduction products appear to be responsible for the antimicrobial activity.",
      "The nitro group of metronidazole is able to serve as an electron acceptor, forming a reduced cytotoxic compound that binds to protein and DNA, resulting in cell death."
    ]},
    {t:"key", label:"Adverse effects", items:[
      "**Nausea and vomiting, headache, dry mouth.**",
      "**Metallic taste, which is common.**",
      "**Pancreatitis and CNS toxicity, which are rare.**",
      "**Disulfiram-like effect**, so **during treatment, avoid alcohol**. A disulfiram-like reaction is flushing, nausea and palpitations caused by acetaldehyde accumulating when alcohol metabolism is blocked.",
      "**Potentiates the anticoagulant effect of coumarin-type anticoagulants.**",
      "Avoided in pregnant and nursing women; instead, give paromomycin.",
      "**Darkens urine color to brownish.**"
    ]}
  ]},
  {id:"m17-s20", num:"XX", title:"Luminal Amoebicides", look:"plain", blocks:[
    {t:"note", label:"Availability in the Philippines", text:"Unfortunately, luminal amebicides are not readily available in the Philippines. In clinical practice, when diloxanide furoate is prescribed, patients sometimes cannot find it. It may only be available in generic form or may be difficult to locate in pharmacies."},
    {t:"figure", slot:"m17-f10", caption:"Figure No. 9 Luminal Amoebicidal Drugs", note:"The three luminal amoebicides: paromomycin sulfate, diloxanide furoate and iodoquinol. The trans numbers two different figures as No. 9; this is the second."},
    {t:"note", label:"Source note", text:"The trans labels two different figures **Figure No. 9**: the amoebiasis treatment tree and the luminal amoebicidal drugs. Both are kept here, with this one marked as the second."},
    {t:"key", label:"Paromomycin sulfate", items:[
      "**Paromomycin sulfate is the most efficacious** of the luminal agents.",
      "An aminoglycoside antibiotic that is not significantly absorbed from the gastrointestinal tract, which is exactly why it stays in the lumen where it is needed.",
      "Used only as a luminal amebicide and has no effect against extraintestinal amebic infections, so it is **not recommended for amebic liver abscess**.",
      "Paromomycin appears to have similar efficacy and less toxicity than other luminal agents; in one study it was superior to diloxanide furoate in clearing asymptomatic luminal infection."
    ]},
    {t:"key", label:"Diloxanide furoate", items:[
      "Considered by many the drug of choice for asymptomatic luminal infections {MK}.",
      "Used with a tissue amebicide, usually metronidazole, to treat serious intestinal and extraintestinal infections.",
      "**The drug is NOT recommended in pregnancy** {MK}.",
      "**One common adverse effect is flatulence.**"
    ]},
    {t:"key", label:"Iodoquinol", items:[
      "Effective against organisms in the bowel lumen but not against trophozoites.",
      "Should be taken with meals, to limit gastrointestinal toxicity.",
      "Caution in optic neuropathy, renal or thyroid disease, and non-amebic hepatic disease.",
      "**Contraindicated in intolerance to iodine.**"
    ]}
  ]},
  {id:"m17-s21", num:"XXI", title:"African Trypanosomiasis (Sleeping Sickness)", look:"plain", blocks:[
    {t:"key", label:"The two forms", items:[
      "African trypanosomiasis is caused by Trypanosoma species: Trypanosoma brucei gambiense in West Africa and Trypanosoma brucei rhodesiense in East Africa.",
      "African trypanosomiasis, or sleeping sickness, is divided into two phases.",
      "The early phase presents with lymphadenopathy and body malaise, while the second, late phase involves the central nervous system.",
      "When choosing a drug for CNS involvement, the medication should be able to cross the blood-brain barrier."
    ]},
    {t:"table", title:"Table No. 9 Treatment of African Trypanosomiasis", head:["Disease","Stage","First-line drugs","Alternative drug"], rows:[
      ["**West African (gambiense)**","**Early, no CNS involvement**","**Pentamidine, fexinidazole**","**Suramin, eflornithine**"],
      ["**West African (gambiense)**","**Late, CNS involvement**","**Eflornithine**, which crosses the blood brain barrier","**Eflornithine-nifurtimox, fexinidazole, melarsoprol**"],
      ["**East African (rhodesiense)**","**Early, no CNS involvement**","**Suramin**","**Pentamidine**"],
      ["**East African (rhodesiense)**","**Late, CNS involvement**","**Melarsoprol**","None listed"]
    ]},
    {t:"key", label:"West African disease, explained", items:[
      "In the early stage the drug of choice initially is pentamidine {MK}. However, because of the adverse effects of pentamidine, like pancreatitis, it is now replaced by fexinidazole, which is a new drug.",
      "In the late stage the drug of choice is eflornithine {MK}, with **melarsoprol, eflornithine-nifurtimox and fexinidazole** as alternatives.",
      "Notice that fexinidazole will cover both the early and the late stage, so nowadays they prescribe fexinidazole because there is no longer a need to do a lumbar puncture to assess if there is CNS involvement, because it would cover both.",
      "The mnemonic is **WGPE: West, Gambiense, Pentamidine, Eflornithine** {MK}.",
      "Early: pentamidine, fexinidazole. Late: eflornithine, eflornithine-nifurtimox, fexinidazole, melarsoprol.",
      "Melarsoprol is last because of its adverse effects, which is reactive encephalopathy, but it can relieve the disease."
    ]},
    {t:"key", label:"East African disease, explained", items:[
      "The mnemonic is **ERSM: East, Rhodesiense, Suramin, Melarsoprol** {MK}.",
      "**Early: suramin, pentamidine.**",
      "**Late: melarsoprol**, whose **adverse effect is reactive encephalopathy**."
    ]}
  ]},
  {id:"m17-s22", num:"XXII", title:"The Antitrypanosomal Drugs", look:"plain", blocks:[
    {t:"key", label:"Pentamidine", items:[
      "Can also be used as an alternative for Pneumocystis jirovecii.",
      "Adverse effects: pancreatic toxicity, hypoglycemia and renal insufficiency. The memory aid is **PP: Pentamidine, Pancreatitis**.",
      "That is why fexinidazole is used as an alternative.",
      "**Can also be used for leishmaniasis** {MK}, specifically the visceral form."
    ]},
    {t:"key", label:"Eflornithine", items:[
      "**Inhibitor of ornithine decarboxylase**, the enzyme that makes polyamines needed for parasite growth.",
      "**First-line drug for advanced West African trypanosomiasis** {MK}.",
      "Given intravenously; good CNS drug levels are achieved, which is why it is used in managing late or CNS involvement of trypanosomiasis {MK}.",
      "**Half-life `3` hours.**",
      "Adverse effects include diarrhea, vomiting, anemia, thrombocytopenia, leukopenia and seizures."
    ]},
    {t:"key", label:"Fexinidazole", items:[
      "A DNA synthesis inhibitor which has activity against both the early and the late stage, which is why if you give this drug, even if you do not do a lumbar puncture on a patient, you can still address it, in order for that patient not to progress into the late stage {MK}.",
      "Has demonstrated equivalent efficacy to eflornithine plus nifurtimox in the treatment {MK}.",
      "Would shorten the duration of treatment when combined with nifurtimox {MK}."
    ]},
    {t:"key", label:"Suramin", items:[
      "First-line therapy for early hemolymphatic East African trypanosomiasis, that is T. brucei infection without CNS involvement {MK}.",
      "**Given intravenously; binds to plasma protein.**",
      "Does not penetrate the blood brain barrier, which is why it is only for the early stage {MK}.",
      "**Long elimination half-life of `50` days.**",
      "**Excretion: urine.**",
      "**Mechanism: unknown.**"
    ]},
    {t:"key", label:"Melarsoprol", items:[
      "The only drug available for treatment of the second stage, that is CNS involvement, of African trypanosomiasis due to T. brucei rhodesiense {MK}.",
      "Given intravenously; excreted rapidly; relevant concentrations accumulate in the CNS within 4 days.",
      "**Extremely toxic.**",
      "Most important toxicity: reactive encephalopathy, due to disruption of trypanosomes in the CNS {MK}.",
      "Mechanism: binding of melarsoprol to trypanothione results in a melarsen oxide-trypanothione adduct that inhibits trypanothione reductase."
    ]},
    {t:"key", label:"Nifurtimox", items:[
      "Standard drug for Chagas disease, that is American trypanosomiasis {MK}.",
      "African trypanosomiasis, late gambiense, treatment: given with eflornithine {MK}.",
      "**Well absorbed per orem; half-life `3` hours.**",
      "Adverse effects include nausea, vomiting, abdominal pain, fever, rash, headache, restlessness, insomnia, neuropathies and seizures."
    ]},
    {t:"key", label:"Nitazoxanide", items:[
      "**Against Giardia lamblia and Cryptosporidium parvum.**",
      "It is rapidly absorbed and converted to tizoxanide and tizoxanide conjugates, which are subsequently excreted in both urine and feces.",
      "Mechanism of action: the active metabolite tizoxanide inhibits the pyruvate-ferredoxin oxidoreductase pathway.",
      "Other organisms that may be susceptible to nitazoxanide include E. histolytica, Helicobacter pylori, Ascaris lumbricoides, several tapeworms and Fasciola hepatica.",
      "The recommended adult dosage is `500 mg` twice daily for 3 days."
    ]},
    {t:"figure", slot:"m17-t10", caption:"Table No. 10 AI-enhanced table of treatment of other protozoal infections", note:"Table 52-7 from the book: Babesia, Balantidium coli, Cryptosporidium, Cyclospora cayetanensis, Dientamoeba fragilis and Giardia lamblia, with the drugs of choice and the alternatives for each."}
  ]},
  {id:"m17-s23", num:"XXIII", title:"Leishmaniasis", look:"plain", blocks:[
    {t:"key", label:"The common drugs", items:[
      "**Common drugs: sodium stibogluconate and miltefosine.**",
      "Both have activity against both visceral and cutaneous leishmaniasis {MK}.",
      "**Visceral leishmaniasis** affects the liver, spleen and bone marrow; **cutaneous leishmaniasis** produces skin ulcers at the sandfly bite."
    ]},
    {t:"key", label:"Sodium stibogluconate", items:[
      "First-line agent for cutaneous and visceral leishmaniasis, except in parts of India, where the efficacy of these drugs has diminished greatly {MK}.",
      "Rapidly absorbed and distributed after intravenous, which is preferred, or intramuscular administration, and eliminated in two phases.",
      "**Short initial half-life of about `2` hours.**",
      "**Longer terminal half-life of over `14` hours.**",
      "Treatment is given once daily at a dosage of `20 mg/kg/day` intravenously or intramuscularly for 20 days in cutaneous leishmaniasis and 28 days in visceral and mucocutaneous disease.",
      "Adverse effects: gastrointestinal symptoms, fever, headache, myalgias, arthralgias and rash. Intramuscular injections can be very painful and lead to sterile abscesses. Electrocardiographic changes may occur, most commonly T wave changes and QT prolongation."
    ]},
    {t:"key", label:"Miltefosine", items:[
      "The first effective oral drug for visceral leishmaniasis {MK}.",
      "Vomiting and diarrhea are common and generally short-lived toxicities.",
      "**Transient elevations in liver enzymes and nephrotoxicity.**"
    ]},
    {t:"key", label:"Visceral leishmaniasis specifically", items:[
      "**Pentamidine.**",
      "**Paromomycin: parenteral treatment of visceral leishmaniasis** {MK}.",
      "**Paromomycin can also be used for amebiasis.**",
      "Paromomycin has also shown good efficacy when topically applied, alone or with gentamicin, for the treatment of cutaneous leishmaniasis."
    ]},
    {t:"figure", slot:"m17-t11a", caption:"Table No. 11 Summary table from Goodman and Gilman, part 1: amebiasis, giardiasis and trichomoniasis", note:"Drug facts for your personal formulary: antiparasitic agents, protozoal infections other than malaria."},
    {t:"figure", slot:"m17-t11b", caption:"Table No. 11 Summary table, part 2: toxoplasmosis, cryptosporidiosis, leishmaniasis and African sleeping sickness", note:"Pyrimethamine, sulfadiazine, clindamycin, spiramycin, nitazoxanide, antimonials, amphotericin B, miltefosine, suramin, fexinidazole, pentamidine, NECT and melarsoprol with their therapeutic uses and clinical tips."},
    {t:"figure", slot:"m17-t11c", caption:"Table No. 11 Summary table, part 3: Chagas disease and other protozoal infections", note:"Benznidazole and nifurtimox for Chagas, then the agents for severe balantidiasis, mild to moderate balantidiasis, balantidiasis and cyclosporiasis."}
  ]},
  {id:"m17-s24", num:"XXIV", title:"Review Questions and Cases from the Trans", look:"plain", blocks:[
    {t:"case", label:"Question", prompt:"A patient is infested with Plasmodium ovale and is suffering from repeated relapses. Which ONE of the following can be used to prevent relapses? a. Quinine, b. Artemisinin, c. Primaquine, d. Chloroquine.", answer:"**c. Primaquine.** The trans's rationale: among the plasmodium species, ovale and vivax (VO) have relapses. For the dormant liver form, the drug that has activity would be primaquine and tafenoquine."},
    {t:"case", label:"Question", prompt:"Which of the following is used in the acute attack of P. falciparum? a. Quinine, b. Artemisinin, c. Primaquine, d. Chloroquine.", answer:"**d. Chloroquine**, in a chloroquine-sensitive area, since it is usually given as the first-line drug for malaria in chloroquine-sensitive P. falciparum and acts as a blood schizonticide on the stage responsible for the acute attack."},
    {t:"case", label:"Question", prompt:"A 45-year-old who was immunocompromised 3 days after cancer chemotherapy developed a sudden fever, cough, trouble breathing and severe chest discomfort. She was diagnosed with Pneumocystis jirovecii pneumonia. Which of the following would be the most appropriate treatment? a. Quinine, b. Mefloquine, c. Primaquine plus clindamycin, d. Proguanil, e. Trimethoprim-sulfamethoxazole.", answer:"**e. Trimethoprim-sulfamethoxazole** is the first line for Pneumocystis jirovecii, with **c. primaquine plus clindamycin** as the listed alternative. The trans names primaquine plus clindamycin among the drug-of-choice options for Pneumocystis and lists TMP-SMX as the alternative in one place, while the Module 16 trans gives TMP-SMX as the main indication and first-line treatment. Both combinations appear in the answer set, so read the stem for which the examiner wants."},
    {t:"note", label:"Source note", text:"The trans's primaquine section lists **TMP-SMX, primaquine plus clindamycin, pentamidine and Malarone** as alternatives under a heading that calls primaquine plus clindamycin the drug of choice for Pneumocystis. The antibiotics section of the same trans says the opposite, that clindamycin plus primaquine is the alternative for Pneumocystis jirovecii and the first line is trimethoprim plus sulfamethoxazole. The standard of care, and the Module 16 trans, make TMP-SMX first line."},
    {t:"table", title:"Amebiasis Review Questions", head:["Question","Answer"], rows:[
      ["On a stool exam, Entamoeba histolytica trophozoite is present and the patient is suffering from diarrhea, abdominal pain, tenesmus and blood-streaked mucoid stool. What drug to give?","**Metronidazole plus a luminal amebicide**"],
      ["Patient is asymptomatic with an Entamoeba histolytica cyst.","**A luminal agent.** If asymptomatic and residing in an endemic area, you do not need to treat it"]
    ]},
    {t:"table", title:"Trypanosomiasis Review Questions", head:["Question","Answer"], rows:[
      ["Which of the drugs used for trypanosomiasis would treat both the early and the late gambiense infection?","**Fexinidazole**"],
      ["What is the drug of choice for late gambiense?","**Eflornithine, eflornithine-nifurtimox, fexinidazole, melarsoprol**"],
      ["**Drug of choice for early rhodesiense?**","**Suramin**"],
      ["**What causes pancreatic toxicity?**","**Pentamidine**"],
      ["**What causes reactive encephalopathy?**","**Melarsoprol**"],
      ["Used in the treatment of late East African trypanosomiasis?","**Melarsoprol**"],
      ["Used in the treatment of late West African trypanosomiasis?","**Eflornithine with nifurtimox**; alternative **fexinidazole**"]
    ]},
    {t:"table", title:"Leishmaniasis Review Questions", head:["Statement","Answer"], rows:[
      ["**Pentamidine is used for cutaneous leishmaniasis.**","**False: visceral**"],
      ["**Miltefosine is used for cutaneous leishmaniasis only.**","**False: both visceral and cutaneous**"],
      ["**Drug of choice for Chagas.**","**Nifurtimox**"],
      ["Nifurtimox plus eflornithine: in what condition is it given?","**Late West African trypanosomiasis**; alternative **fexinidazole**"]
    ]},
    {t:"case", label:"Case {OT}", prompt:"A patient is traveling to Thailand. Mostly, in the south border of Thailand, chloroquine resistance is high. What drug would you give if the patient has Plasmodium falciparum infection?", answer:"Already cross out chloroquine, since there is resistance. Mefloquine can be given, but it is the last choice because of its adverse effects, like the neuropsychiatric and cardiac ones. We can give quinine plus tetracycline or doxycycline, Malarone, that is atovaquone plus proguanil, and Coartem, that is artemether plus lumefantrine. For severe malaria, we give IV artesunate. The trans also lists **Fansidar, that is sulfadoxine plus pyrimethamine**."},
    {t:"table", title:"Final Review Questions {OT}", head:["Question","Answer"], rows:[
      ["**Drug of choice for babesiosis?**","**Quinine plus clindamycin**"],
      ["**Drug of choice for toxoplasmosis?**","**Pyrimethamine plus sulfadiazine**"],
      ["**When is suramin used?**","**Early rhodesiense**"],
      ["**When is melarsoprol used?**","**Late gambiense and rhodesiense**"],
      ["**When is nitazoxanide used?**","**Against Giardia lamblia and Cryptosporidium parvum**"],
      ["**What are the drugs used for malaria?**","Quinolines; mitochondrial electron transport, that is atovaquone; folate antagonists, that is Fansidar; antibiotics; artemisinin"],
      ["**What are the drugs used for amebiasis?**","Luminal amebiasis: diloxanide, iodoquinol, paromomycin. Amebic colitis: metronidazole plus a luminal amebicide, alternatives tetracycline or erythromycin. Extraintestinal infection: metronidazole plus a luminal amebicide"]
    ]},
    {t:"note", label:"Source note", text:"The reference list reads: notes from the discussion by Dr. Icban."}
  ]}
  ],
  summary: [
    "Only P. vivax and P. ovale have hypnozoites, the dormant liver form.",
    "Hypnozoites cause relapse and need a radical cure with primaquine or tafenoquine.",
    "P. falciparum and P. malariae have no dormant liver stage, so no radical cure is needed.",
    "Sporozoites enter the blood from the mosquito and go straight to the liver.",
    "The circumsporozoite protein helps the parasite develop into a mature schizont in the liver.",
    "Merozoites burst out of liver cells and infect red blood cells.",
    "Gametocytes are the sexual stage taken up by the mosquito at the next feeding.",
    "Blood schizonticides treat the acute attack.",
    "Tissue schizonticides give radical cure.",
    "Gametocides block transmission.",
    "Quinolines inhibit polymerization of heme to hemozoin, so heme accumulates and lyses the parasite and the red cell.",
    "4-aminoquinolines are chloroquine and amodiaquine.",
    "Quinoline methanols are quinine and mefloquine.",
    "8-aminoquinolines are primaquine and tafenoquine.",
    "Chloroquine and mefloquine act on blood schizonts.",
    "Primaquine and tafenoquine act on the liver form.",
    "Chloroquine is a synthetic 4-aminoquinoline and first line in chloroquine-sensitive P. falciparum.",
    "Chloroquine peaks in about `3` hours with a volume of distribution of `100 to 1000 L/kg`.",
    "Chloroquine's initial half-life is `3 to 5` days but the terminal half-life is `1 to 2` months.",
    "Chloroquine resistance is due to mutations in the PfCRT efflux transporter.",
    "Chloroquine resistance can be reversed by verapamil, desipramine and chlorpheniramine.",
    "Chloroquine should clear the fever in `1 to 2` days.",
    "Persistence beyond 2 days suggests resistance.",
    "Pruritus is the most common chloroquine side effect, especially in Africans.",
    "Chloroquine causes hemolysis in G6PD deficiency and QT prolongation.",
    "Long-term chloroquine causes irreversible ototoxicity, retinopathy, myopathy and peripheral neuropathy.",
    "Chloroquine is contraindicated in psoriasis, porphyria, retinal abnormality and myopathy.",
    "Chloroquine inhibits CYP2D6 and must not be given with mefloquine because of seizure risk.",
    "Kaolin and antacids interfere with chloroquine absorption.",
    "Chloroquine is safe in pregnancy and young children.",
    "IV artesunate is the current first line for severe malaria, not quinine.",
    "**Quinidine is the dextrorotatory stereoisomer of quinine.**",
    "Quinine is called a general parasitic poison and covers all four Plasmodium species.",
    "Quinine's half-life is longer in malaria, at `18` hours.",
    "Quinine plus clindamycin is first-line therapy for babesiosis.",
    "Quinine is gametocidal against P. vivax and P. ovale but not active against the liver stage.",
    "Quinine's triad is cinchonism, hypoglycemia and hypotension.",
    "Cinchonism is tinnitus, headache, nausea, dizziness, flushing and visual disturbance.",
    "Quinine hypoglycemia is due to insulin release.",
    "Blackwater fever is hemolysis with hemoglobinuria, a hypersensitivity reaction to quinine.",
    "Quinine causes mild uterine contractions in the third trimester.",
    "**Mefloquine associates with intraerythrocytic hemozoin, like chloroquine.**",
    "Mefloquine resistance is from increased pfmdr1 copy number, uncommon except at the Thai borders.",
    "**Mefloquine's positive enantiomer gives the antimalarial effect.**",
    "The negative one gives the CNS effects.",
    "Mefloquine has a `20`-day half-life, allowing weekly chemoprophylaxis, and is metabolized by CYP3A4.",
    "Mefloquine causes neurological and psychiatric effects, so it is the last choice in resistance.",
    "Pregnancy must be avoided for 3 months after mefloquine because of its long half-life.",
    "Mefloquine is contraindicated in seizures and neuropsychiatric disorders, and after halofantrine.",
    "Primaquine and tafenoquine are the drugs of choice for eradicating hypnozoites.",
    "Primaquine and tafenoquine are used for terminal prophylaxis of vivax and ovale malaria.",
    "Primaquine's half-life is `3 to 8` hours.",
    "Primaquine is contraindicated in G6PD deficiency because it causes hemolysis.",
    "Malarone is atovaquone `250 mg` plus proguanil `100 mg`.",
    "Malarone is started `1 to 2` days before departure and stopped 1 week after arrival.",
    "Malarone inhibits the mitochondrial electron transport system in protozoa.",
    "Malarone is active against both tissue and erythrocytic schizonts.",
    "Malarone's absorption is increased by fatty food and its half-life is `2 to 3` days.",
    "Fansidar is sulfadoxine `500 mg` plus pyrimethamine `25 mg`.",
    "Folate antagonists act slowly on erythrocytic forms of all four human malaria species.",
    "Proguanil has more activity against hepatic forms and is considered gametocidal.",
    "Folate antagonist resistance comes from mutations in dihydrofolate reductase and dihydropteroate synthase.",
    "Proguanil causes mouth ulcer and alopecia.",
    "**Fansidar causes erythema multiforme and Stevens-Johnson syndrome.**",
    "Folate antagonists are contraindicated in G6PD deficiency.",
    "Antimalarial antibiotics are never given as monotherapy, except doxycycline for chemoprophylaxis.",
    "Clindamycin can replace doxycycline in children and pregnant women.",
    "Clindamycin plus pyrimethamine is the alternative for toxoplasmosis.",
    "First line is pyrimethamine plus sulfadiazine.",
    "Clindamycin plus primaquine is the alternative for Pneumocystis.",
    "First line is TMP-SMX.",
    "Tetracycline, doxycycline, clindamycin and the macrolides inhibit plasmodial protein synthesis.",
    "Artemisinins work by cleavage of a peroxide bridge by heme iron, generating free radicals.",
    "Artesunate is the most important artemisinin analogue and the only one given intravenously.",
    "Artemether is lipid-soluble with a `2 to 3` hour half-life.",
    "Artesunate and dihydroartemisinin are water-soluble with `30 to 60` minute half-lives.",
    "Artemisinins must not be used for chemoprophylaxis because of their short half-life.",
    "Coartem is artemether plus lumefantrine, the commonest ACT.",
    "ACT shortens treatment to 3 to 5 days.",
    "Artemisinin alone would take about 7 days.",
    "Amodiaquine plus artesunate was withdrawn for its adverse effects.",
    "ACTs are avoided in the first trimester and in children `5 kg` or less.",
    "The CDC now recommends Coartem for all trimesters of pregnancy in uncomplicated malaria.",
    "Quinine needs 7 days for Southeast Asian infections but only 3 days elsewhere.",
    "Clindamycin needs 7 days regardless of where the infection was acquired.",
    "Chemoprophylaxis starts `1 to 2` weeks before departure, except 2 days for doxycycline and Malarone.",
    "Chemoprophylaxis continues 4 weeks after leaving, except 1 week for Malarone.",
    "**Chloroquine and mefloquine are given weekly.**",
    "**Malarone is the most expensive.**",
    "Malaria is confirmed by a blood smear positive for trophozoites, then the species is identified.",
    "A negative smear is repeated every `12 to 24` hours, three times, if malaria is still suspected.",
    "Uncomplicated falciparum or unknown species: artemether-lumefantrine or Malarone.",
    "Confirmed ovale or vivax: chloroquine or hydroxychloroquine plus primaquine or tafenoquine.",
    "**Confirmed malariae or knowlesi: chloroquine or hydroxychloroquine.**",
    "Severe malaria of any species: IV artesunate.",
    "Amebiasis spreads by ingestion of the cyst.",
    "The trophozoite is the invasive form.",
    "Cyst passer only: give a luminal amebicide, paromomycin or iodoquinol.",
    "Intestinal amebiasis with invasion: give metronidazole.",
    "Extraintestinal amebiasis: give a systemic amebicide with a luminal amebicide.",
    "Entamoeba dispar cysts are not treated at all.",
    "Asymptomatic carriers in an endemic area are generally not treated.",
    "Metronidazole kills the trophozoite but not the cyst, so a luminal agent is always added.",
    "Metronidazole has the same oral and intravenous bioavailability, with a half-life of `7.5` hours.",
    "Metronidazole's nitro group is reduced to a cytotoxic compound that binds protein and DNA.",
    "Metallic taste is a common metronidazole effect.",
    "Pancreatitis and CNS toxicity are rare.",
    "Metronidazole has a disulfiram-like effect, so alcohol must be avoided.",
    "Metronidazole potentiates coumarin anticoagulants and darkens the urine brownish.",
    "Metronidazole is avoided in pregnancy and nursing.",
    "Give paromomycin instead.",
    "Metronidazole `2 g` as a single dose treats trichomoniasis.",
    "Paromomycin is an aminoglycoside that is not absorbed, so it stays luminal.",
    "Paromomycin has no effect on extraintestinal amebiasis and is not used for liver abscess.",
    "Diloxanide furoate is considered by many the drug of choice for asymptomatic luminal infection.",
    "Diloxanide furoate is not recommended in pregnancy and commonly causes flatulence.",
    "Iodoquinol works in the lumen but not against trophozoites and is taken with meals.",
    "Iodoquinol is contraindicated in iodine intolerance and used with caution in optic neuropathy.",
    "T. brucei gambiense is West African.",
    "T. brucei rhodesiense is East African.",
    "Early sleeping sickness gives lymphadenopathy and malaise.",
    "Late disease involves the CNS.",
    "**WGPE: West, Gambiense, Pentamidine, Eflornithine.**",
    "**ERSM: East, Rhodesiense, Suramin, Melarsoprol.**",
    "Fexinidazole covers both early and late gambiense, so no lumbar puncture is needed.",
    "Eflornithine inhibits ornithine decarboxylase and crosses the blood brain barrier.",
    "Suramin does not cross the blood brain barrier, so it is only for early disease.",
    "Suramin has a `50`-day elimination half-life.",
    "Melarsoprol is the only drug for late rhodesiense and causes reactive encephalopathy.",
    "Melarsoprol inhibits trypanothione reductase by forming a melarsen oxide-trypanothione adduct.",
    "Pentamidine causes pancreatic toxicity, hypoglycemia and renal insufficiency: PP for Pentamidine, Pancreatitis.",
    "Nifurtimox is the standard drug for Chagas disease, that is American trypanosomiasis.",
    "Nitazoxanide treats Giardia lamblia and Cryptosporidium parvum at `500 mg` twice daily for 3 days.",
    "**Nitazoxanide's active metabolite tizoxanide inhibits pyruvate-ferredoxin oxidoreductase.**",
    "Sodium stibogluconate and miltefosine both cover visceral and cutaneous leishmaniasis.",
    "Sodium stibogluconate is `20 mg/kg/day` for 20 days cutaneous, 28 days visceral.",
    "Sodium stibogluconate causes T wave changes and QT prolongation.",
    "Miltefosine is the first effective oral drug for visceral leishmaniasis.",
    "**Pentamidine and paromomycin treat visceral leishmaniasis parenterally.**",
    "Topical paromomycin, alone or with gentamicin, treats cutaneous leishmaniasis."
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
  {q:"Which two Plasmodium species have hypnozoites?", lvl:1, opts:["P. falciparum and P. malariae", "P. falciparum and P. knowlesi", "P. vivax and P. ovale", "P. malariae and P. knowlesi"], a:2, r:"These parasites do not develop erythrocytic activity in the liver because only vivax and ovale have hypnozoites (Sec. II)."},
  {q:"What is a hypnozoite?", lvl:1, opts:["The dormant liver form that causes relapse", "The sexual stage taken up by the mosquito", "The form injected by the feeding mosquito", "The dividing form inside the red blood cell"], a:0, r:"A dormant hepatic stage: the hypnozoites are not eradicated by most drugs (Sec. II)."},
  {q:"Which drugs give radical cure of vivax and ovale malaria?", lvl:1, opts:["Chloroquine and mefloquine together", "Primaquine and tafenoquine", "Artesunate and artemether together", "Quinine and quinidine together"], a:1, r:"Requires P. vivax and P. ovale radical cure using Primaquine and Tafenoquine (Sec. II)."},
  {q:"What form does the mosquito inject into the human bloodstream?", lvl:1, opts:["Merozoites from a ruptured liver cell", "Sporozoites", "Gametocytes from an infected red cell", "Trophozoites from the intestinal lumen"], a:1, r:"As the mosquito feeds, malaria sporozoites enter into the human bloodstream (Sec. II)."},
  {q:"Which protein helps the parasite develop into a mature liver schizont?", lvl:1, opts:["P-glycoprotein of the parasite", "Trypanothione reductase enzyme", "Circumsporozoite protein", "Ornithine decarboxylase enzyme"], a:2, r:"With the help of the circumsporozoite protein, the parasite develops into a mature schizont (Sec. II)."},
  {q:"What do the quinolines inhibit?", lvl:1, opts:["Mitochondrial electron transport in protozoa", "Dihydrofolate reductase of the parasite", "Protein synthesis in the Plasmodium", "Polymerization of heme to hemozoin"], a:3, r:"Mechanism of action of quinolines: inhibit the polymerization of heme by the parasite to hemozoin (Sec. IV)."},
  {q:"Why is free heme a problem for the parasite?", lvl:1, opts:["Heme is a nutrient the parasite cannot absorb", "Heme is toxic, so the parasite polymerizes it for safety", "Heme blocks the parasite's own protein synthesis", "Heme is required for the parasite's DNA repair"], a:1, r:"Heme is toxic to the parasite, so the parasite protects itself by polymerizing the toxic heme (Sec. IV)."},
  {q:"Which quinolines are 4-aminoquinolines?", lvl:1, opts:["Quinine and mefloquine together", "Chloroquine and amodiaquine", "Primaquine and tafenoquine together", "Artesunate and artemether together"], a:1, r:"Table No. 1 Quinolines: 4-Aminoquinoline column holds Chloroquine and Amodiaquine (Sec. IV)."},
  {q:"Which quinolines are 8-aminoquinolines?", lvl:1, opts:["Primaquine and tafenoquine", "Chloroquine and amodiaquine together", "Quinine and mefloquine together", "Atovaquone and proguanil together"], a:0, r:"Table No. 1 Quinolines: 8-Aminoquinoline column holds Primaquine and Tafenoquine (Sec. IV)."},
  {q:"How long does chloroquine's terminal elimination half-life last?", lvl:1, opts:["3 to 5 days as the initial half-life", "20 days, like mefloquine", "1 to 2 months", "50 days, like suramin"], a:2, r:"Excreted in the urine with an initial half life of `3-5` days but a much longer terminal elimination half life of `1-2` months (Sec. V)."},
  {q:"Which transporter mutation causes chloroquine resistance?", lvl:1, opts:["PfMDR1, which affects mefloquine", "P-glycoprotein encoded by MDR1", "The parasite's cytosine permease", "PfCRT"], a:3, r:"Resistance to Chloroquine is due to mutations in a putative transporter, PfCRT, which is responsible for the efflux of Chloroquine (Sec. V)."},
  {q:"Which three drugs can reverse chloroquine resistance?", lvl:1, opts:["Quinine, doxycycline and clindamycin", "Verapamil, desipramine and chlorpheniramine", "Atovaquone, proguanil and primaquine", "Suramin, pentamidine and eflornithine"], a:1, r:"Chloroquine resistance can be reversed by: verapamil, desipramine, chlorpheniramine (Sec. V)."},
  {q:"How soon should chloroquine clear the fever?", lvl:1, opts:["In 7 to 10 days of therapy", "Within 2 hours of the first dose", "In 1 to 2 days", "Only after the full 21-day course"], a:2, r:"Normally, chloroquine clears the fever in `1-2` days (Sec. V)."},
  {q:"What is the most common adverse effect of chloroquine?", lvl:1, opts:["Metallic taste in the mouth", "Reactive encephalopathy of the brain", "Pancreatitis with raised amylase", "Pruritus, especially in Africans"], a:3, r:"Skin: Pruritus, the most common side effect, especially in Africans (Sec. V)."},
  {q:"In which conditions is chloroquine contraindicated?", lvl:1, opts:["Seizures and neuropsychiatric disorders", "Psoriasis and porphyria", "G6PD deficiency alone among them", "Pregnancy and early childhood"], a:1, r:"Contraindications: psoriasis and porphyria; retinal or visual field abnormalities or myopathy (Sec. V)."},
  {q:"Why must chloroquine not be given with mefloquine?", lvl:1, opts:["Increased risk of hemolysis in G6PD", "Increased risk of QT prolongation", "Increased risk of renal failure", "Increased risk of seizures"], a:3, r:"Should not be given with mefloquine because of the increased risk of seizures (Sec. V)."},
  {q:"What is the current first-line treatment for severe malaria?", lvl:1, opts:["Oral chloroquine at a loading dose", "Intravenous quinine or quinidine", "Intravenous artesunate", "Weekly mefloquine by mouth"], a:2, r:"Current first line for severe malaria: parenteral (IV) Artesunate (Sec. VI)."},
  {q:"What is quinidine in relation to quinine?", lvl:1, opts:["Its active liver metabolite", "Its inactive conjugated form", "Its dextrorotatory stereoisomer", "An unrelated quinoline methanol"], a:2, r:"**Quinidine is the dextrorotatory stereoisomer of quinine** (Sec. VI)."},
  {q:"What is quinine's triad of adverse effects?", lvl:1, opts:["Pruritus, retinopathy and myopathy", "Cinchonism, hypoglycemia and hypotension", "Pancreatitis, hypoglycemia and renal failure", "Vomiting, diarrhea and liver enzyme rise"], a:1, r:"**A triad of Cinchonism, Hypoglycemia and Hypotension** (Sec. VI)."},
  {q:"What are the features of cinchonism?", lvl:1, opts:["Tinnitus, headache, nausea, dizziness, flushing, visual disturbance", "Fever with rigors, hemoglobinuria, jaundice and acute renal failure together", "Rash, mouth ulcer, alopecia and flatulence", "Tremor, ataxia, nystagmus and dysarthria"], a:0, r:"Cinchonism signs and symptoms: Tinnitus, Headache, Nausea, Dizziness, Flushing, Visual disturbances (Sec. VI)."},
  {q:"Why does quinine cause hypoglycemia?", lvl:1, opts:["Due to blocked hepatic gluconeogenesis", "Due to increased glucose uptake by the parasite", "Due to impaired intestinal glucose absorption", "Due to insulin release"], a:3, r:"**Hypoglycemia (due to insulin release)** (Sec. VI)."},
  {q:"What is blackwater fever?", lvl:1, opts:["Severe hypotension after rapid intravenous infusion of the drug in saline", "Reactive encephalopathy after melarsoprol therapy", "Hemolysis with hemoglobinuria, a hypersensitivity reaction to quinine", "QT prolongation progressing to torsades de pointes"], a:2, r:"Blackwater fever occurs due to hemolysis and hemoglobinuria, a hypersensitivity reaction to drug (Sec. VI)."},
  {q:"Which combination is first-line therapy for babesiosis?", lvl:1, opts:["Pyrimethamine plus sulfadiazine", "Trimethoprim plus sulfamethoxazole", "Atovaquone plus proguanil", "Quinine plus clindamycin"], a:3, r:"Babesiosis: 1st line therapy, in combination with clindamycin (Sec. VI)."},
  {q:"What is mefloquine's half-life?", lvl:1, opts:["3 to 8 hours as for primaquine", "20 days", "2 to 3 days as for Malarone", "50 days as for suramin"], a:1, r:"Half-life of `20` days (weekly dosing for chemoprophylaxis), a LONG HALF-LIFE (Sec. VII)."},
  {q:"Which enzyme metabolizes mefloquine?", lvl:1, opts:["CYP2D6, which chloroquine inhibits", "CYP2C9, as for the sulfonamides", "Ornithine decarboxylase of the parasite", "CYP3A4"], a:3, r:"**Metabolized by CYP3A4** (Sec. VII)."},
  {q:"How long must pregnancy be avoided after mefloquine?", lvl:1, opts:["2 weeks after the last dose", "1 year after the last dose", "3 months", "No waiting period is required"], a:2, r:"Pregnancy should be avoided for 3 months after mefloquine use because of the prolonged half-life (Sec. VII)."},
  {q:"What is the drug of choice for eradicating dormant liver forms?", lvl:1, opts:["Chloroquine and hydroxychloroquine", "Artemether and lumefantrine", "Primaquine and tafenoquine", "Atovaquone and proguanil"], a:2, r:"DOC for eradication of dormant liver forms of P. vivax and P. ovale (Sec. VIII)."},
  {q:"In which deficiency is primaquine contraindicated?", lvl:1, opts:["TPMT deficiency of the thiopurines", "DPD deficiency of fluorouracil", "G6PD deficiency", "Pseudocholinesterase deficiency"], a:2, r:"G6PD Deficiency: would cause hemolysis (Sec. VIII)."},
  {q:"What two drugs make up Malarone?", lvl:1, opts:["Sulfadoxine 500 mg plus pyrimethamine 25 mg", "Artemether plus lumefantrine in fixed dose", "Quinine plus clindamycin in fixed dose", "Atovaquone 250 mg plus proguanil 100 mg"], a:3, r:"Atovaquone `250 mg` + proguanil `100mg`, marketed as malarone (Sec. IX)."},
  {q:"What is Malarone's mechanism of action?", lvl:1, opts:["Inhibition of heme polymerization to hemozoin", "Inhibition of plasmodial protein synthesis", "Generation of free radicals from a peroxide bridge", "Inhibition of mitochondrial electron transport in protozoa"], a:3, r:"MOA: Inhibition of Mitochondrial electron transport system in protozoa (Sec. IX)."},
  {q:"What is Fansidar?", lvl:1, opts:["Sulfadoxine plus pyrimethamine", "Atovaquone plus proguanil together", "Artemether plus lumefantrine together", "Artesunate plus amodiaquine together"], a:0, r:"**Fansidar: Sulfadoxine-Pyrimethamine** (Sec. X)."},
  {q:"Which antibiotic is given as monotherapy for malaria chemoprophylaxis?", lvl:1, opts:["Clindamycin in children and pregnancy", "Tetracycline with quinine added", "Doxycycline", "Azithromycin as a weekly dose"], a:2, r:"Doxycycline given monotherapy as chemoprophylaxis (Sec. XI)."},
  {q:"Which antibiotic replaces doxycycline in children and pregnant women?", lvl:1, opts:["Tetracycline at a reduced dose", "Clindamycin", "Azithromycin given weekly", "Ciprofloxacin given twice daily"], a:1, r:"Clindamycin is slowly active against Erythrocytic schizogony; can replace doxycycline in children and pregnant women (Sec. XI)."},
  {q:"Which artemisinin can be given intravenously?", lvl:1, opts:["Artemether, the lipid-soluble one", "Artesunate", "Dihydroartemisinin, the water-soluble one", "None of them can be given intravenously"], a:1, r:"Table No. 4 Artemisins: the IV row is checked only for Artesunate (Sec. XII)."},
  {q:"Which artemisinin is lipid-soluble?", lvl:1, opts:["Artesunate, the most important analogue", "Dihydroartemisinin, the active metabolite", "Artemether", "All three are lipid-soluble equally"], a:2, r:"Artemether is Lipid-soluble, while Dihydroartemisinin and Artesunate are Water-soluble (Sec. XII)."},
  {q:"What is Coartem?", lvl:1, opts:["Artesunate plus amodiaquine together", "Dihydroartemisinin plus piperaquine", "Artesunate plus pyronaridine together", "Artemether plus lumefantrine"], a:3, r:"The most common therapy for uncomplicated malaria, with the common management of using Artemether + Lumefantrine aka Coartem (Sec. XII)."},
  {q:"Why must artemisinins not be used for chemoprophylaxis?", lvl:1, opts:["They are too toxic for well travellers", "They are only available intravenously", "They have no activity on blood stages", "Their half-life is too short"], a:3, r:"Should not be used for chemoprophylaxis due to short half-life (Sec. XII)."},
  {q:"When is chemoprophylaxis started for drugs other than primaquine?", lvl:1, opts:["2 days before departure for all of them", "1 to 2 weeks before departure", "On the day of arrival in the area", "4 weeks after leaving the area"], a:1, r:"For drugs other than primaquine, begin `1-2` weeks before departure (Sec. XV)."},
  {q:"Which two drugs are started only 2 days before departure?", lvl:1, opts:["Doxycycline and Malarone", "Chloroquine and mefloquine together", "Primaquine and tafenoquine together", "Artemether and lumefantrine together"], a:0, r:"Except 2 days before for doxycycline and Malarone (Sec. XV)."},
  {q:"How long is chemoprophylaxis continued after leaving the area?", lvl:1, opts:["4 weeks, except 1 week for Malarone", "1 week for every drug in the list", "6 months for every drug in the list", "It is stopped on the day of departure"], a:0, r:"Continue for 4 weeks after leaving the endemic area (except 1 week for Malarone) (Sec. XV)."},
  {q:"Which stage of the ameba is the invasive form?", lvl:1, opts:["The trophozoite", "The cyst, which is swallowed", "The sporozoite, which is injected", "The gametocyte, which is taken up"], a:0, r:"Formation of trophozoites within the intestinal lumen; penetration of intestinal wall (Sec. XVII)."},
  {q:"What is given to a cyst passer only?", lvl:1, opts:["Metronidazole plus a luminal amebicide", "Chloroquine for the extraintestinal spread", "Tetracycline or erythromycin as alternatives", "A luminal amebicide such as paromomycin or iodoquinol"], a:3, r:"If cyst passer only, give luminal amebicide (paromomycin, iodoquinol) (Sec. XVII)."},
  {q:"Which organism's cysts are not treated at all?", lvl:1, opts:["Entamoeba histolytica cysts", "Giardia lamblia cysts", "Entamoeba dispar", "Cryptosporidium parvum oocysts"], a:2, r:"If given is Entamoeba dispar cyst, do not treat (Sec. XVII)."},
  {q:"Which form does metronidazole kill?", lvl:1, opts:["The cyst but not the trophozoite", "Both the cyst and the trophozoite", "The trophozoite but not the cyst", "Neither, since it acts only systemically"], a:2, r:"DOC for Extraluminal Amebiasis: kills trophozoite but not cyst (Sec. XIX)."},
  {q:"What is metronidazole's half-life?", lvl:1, opts:["7.5 hours", "3 hours as for eflornithine", "20 days as for mefloquine", "50 days as for suramin"], a:0, r:"**Half-life: `7.5` hours** (Sec. XIX)."},
  {q:"Which drug has a disulfiram-like effect requiring alcohol avoidance?", lvl:1, opts:["Metronidazole", "Paromomycin given by mouth", "Iodoquinol taken with meals", "Diloxanide furoate in pregnancy"], a:0, r:"Disulfiram-like effect: during treatment, avoid alcohol (Sec. XIX)."},
  {q:"Which luminal amebicide is an aminoglycoside?", lvl:1, opts:["Paromomycin", "Diloxanide furoate taken orally", "Iodoquinol taken with meals", "Metronidazole given intravenously"], a:0, r:"Aminoglycoside antibiotic that is not significantly absorbed from the gastrointestinal tract (Sec. XX)."},
  {q:"Which species causes West African sleeping sickness?", lvl:1, opts:["Trypanosoma brucei rhodesiense", "Trypanosoma cruzi, in the Americas", "Trypanosoma brucei gambiense", "Leishmania donovani, in the viscera"], a:2, r:"**Trypanosoma brucei gambiense in West Africa** (Sec. XXI)."},
  {q:"Which drug is the only one available for late East African disease?", lvl:1, opts:["Suramin, used in the early stage", "Melarsoprol", "Eflornithine, used in West African disease", "Pentamidine, used in the early stage"], a:1, r:"Only drug available for treatment of 2nd stage (CNS involvement) African trypanosoma due to T. brucei rhodesiense (Sec. XXII)."},
  {q:"Which drug is the standard treatment for Chagas disease?", lvl:1, opts:["Melarsoprol given intravenously", "Nifurtimox", "Suramin given intravenously", "Miltefosine taken by mouth"], a:1, r:"Standard drug for Chagas disease (American trypanosomiasis) (Sec. XXII)."},
  {q:"Which drug is the first effective oral drug for visceral leishmaniasis?", lvl:1, opts:["Miltefosine", "Sodium stibogluconate given intravenously", "Paromomycin given parenterally", "Pentamidine given intramuscularly"], a:0, r:"Is the first effective oral drug for visceral leishmaniasis (Sec. XXIII)."}
  ]},
  { key:"exam2", label:"Application and Analysis", items:[
  {q:"Why do P. falciparum and P. malariae not require a radical cure?", lvl:3, opts:["They are killed outright by a single dose of any drug", "They never infect the liver at any point in the cycle", "They have no hypnozoites, so no dormant liver stage persists", "They are always sensitive to chloroquine alone"], a:2, r:"These parasites do not develop erythrocytic activity in the liver because only vivax and ovale have hypnozoites (Sec. II)."},
  {q:"Why does eradicating vivax or ovale usually need two or more drugs?", lvl:3, opts:["The parasites are always resistant to the first agent", "Both the blood and the hepatic parasites must be cleared", "One drug is needed for each of the two mosquito species", "The second drug is given only to prevent transmission"], a:1, r:"Eradication of both lymphatic and hepatic parasites is required to cure these infections and usually requires 2 or more drugs (Sec. II)."},
  {q:"Which drug class is used between the erythrocytic and exo-erythrocytic stages?", lvl:3, opts:["The drugs used for prophylaxis", "The blood schizonticides for acute attack", "The gametocides for blocking transmission", "The tissue schizonticides for radical cure"], a:0, r:"Used for prophylaxis: act between erythrocytic and exo-erythrocytic stage (Sec. II)."},
  {q:"Why are blood schizonticides given for the acute attack?", lvl:3, opts:["Malaria invades the red cell and hemolysis causes the symptoms", "The liver stage is the one causing fever and chills", "The gametocyte stage is responsible for the illness", "The sporozoite stage persists in the circulation"], a:0, r:"Used to treat acute attack: due to malaria invading the RBC and there is hemolysis which is responsible for the signs and symptoms, so give Blood Schizonticides (Sec. II)."},
  {q:"Why does blocking hemozoin formation kill the parasite?", lvl:3, opts:["Toxic heme accumulates and lyses the parasite and the red cell", "The parasite can no longer digest host hemoglobin at all", "The parasite loses its ability to enter the red blood cell", "The parasite's DNA can no longer be transcribed"], a:0, r:"Heme accumulates, leading to lysis of both red cell and parasites (Sec. IV)."},
  {q:"Which stage do chloroquine and mefloquine act on?", lvl:3, opts:["The liver form, like primaquine does", "The gametocytes in the circulation", "Blood schizonts", "The sporozoites injected by the mosquito"], a:2, r:"Chloroquine and Mefloquine are active against blood schizonts (Sec. IV)."},
  {q:"Why does a mutated PfCRT reduce chloroquine efficacy?", lvl:3, opts:["Chloroquine cannot enter the cell, so decreased entry means decreased efficacy", "Chloroquine is chemically broken down by the transporter inside the vacuole", "Chloroquine binds the transporter instead of the heme", "Chloroquine becomes an inactive polymer inside the cell"], a:0, r:"Transporter mutation leads to chloroquine not being able to enter the cell: decreased entry means decreased efficacy (Sec. V)."},
  {q:"A patient on chloroquine is still febrile on day 3. What should be considered?", lvl:3, opts:["A second unrelated infection in the same patient", "Resistance, and an alternative regimen started", "A dosing error that must simply be repeated", "Nothing, since fever may take 10 days to clear"], a:1, r:"If fever persists after more than 2 days, consider that there might be resistance (Sec. V)."},
  {q:"Which alternatives are offered for chloroquine resistance?", lvl:3, opts:["Primaquine alone, or tafenoquine alone, at a higher dose", "Quinine with tetracycline or doxycycline, Malarone, mefloquine, Coartem", "Suramin, pentamidine, melarsoprol and eflornithine", "Metronidazole, paromomycin, diloxanide and iodoquinol"], a:1, r:"In case of resistance, give alternatives: Quinine with tetracycline or doxycycline, Malarone, Mefloquine, Coartem (Sec. V)."},
  {q:"Why is mefloquine the last choice among the alternatives?", lvl:3, opts:["Because it is entirely inactive in resistant strains", "Because it cannot be given by the oral route", "Because of its neuropsychiatric and cardiac side effects", "Because it is cleared too rapidly to be useful"], a:2, r:"Among these, mefloquine is the last choice due to its side effects (Sec. V), namely **neuropsychiatric and cardiac** ones (Sec. XXIV)."},
  {q:"Why does chloroquine need care with other drugs?", lvl:3, opts:["It induces CYP3A4 strongly", "It inhibits CYP2D6", "It chelates calcium and iron salts", "It displaces drugs from albumin"], a:1, r:"Drug interactions: Chloroquine inhibits CYP2D6 (Sec. V)."},
  {q:"Which chloroquine toxicities become irreversible with long-term use?", lvl:3, opts:["Pruritus, alopecia and exfoliative dermatitis", "Ototoxicity, retinopathy, myopathy and peripheral neuropathy", "Hypotension and electrocardiographic QT change", "Agranulocytosis and hemolysis in G6PD deficiency"], a:1, r:"Long term administration: irreversible ototoxicity, retinopathy, myopathy, peripheral neuropathy (Sec. V)."},
  {q:"Why is quinine no longer first line for severe malaria?", lvl:3, opts:["It has lost all activity against P. falciparum", "It has high toxicity, and IV artesunate has replaced it", "It can no longer be given by the parenteral route", "It is no longer manufactured anywhere in the world"], a:1, r:"Now, these are only used for severe diseases, however, there is high toxicity and these have adverse effects. Current first line for severe malaria: parenteral (IV) Artesunate (Sec. VI)."},
  {q:"Why is quinine combined with doxycycline or clindamycin?", lvl:3, opts:["To widen the spectrum to include the liver stage", "To shorten the duration of use to 3 days and limit toxicity", "To prevent the hypoglycemia quinine causes", "To allow quinine to be given once weekly"], a:1, r:"With doxycycline/clindamycin to shorten duration of use to 3 days and limit toxicity (Sec. VI)."},
  {q:"Why is quinine not used for chemoprophylaxis?", lvl:3, opts:["Because it has no blood-stage activity", "Because of the adverse effects", "Because it is destroyed in the stomach", "Because it only works in severe disease"], a:1, r:"Malarial chemoprophylaxis: not generally used because of the adverse effects (Sec. VI)."},
  {q:"Why does rapid intravenous quinine cause harm?", lvl:3, opts:["It produces an immediate hemolysis", "It produces severe hypotension", "It produces reactive encephalopathy", "It produces acute pancreatic injury"], a:1, r:"Severe hypotension (due to rapid IV infusion) (Sec. VI)."},
  {q:"Which mefloquine enantiomer causes the CNS effects?", lvl:3, opts:["The negative enantiomer", "The positive enantiomer, which also works", "Both enantiomers equally", "Neither; the effects come from a metabolite"], a:0, r:"The negative enantiomer is associated with the CNS adverse effect (Sec. VII)."},
  {q:"Why can mefloquine be dosed weekly for chemoprophylaxis?", lvl:3, opts:["Because it is stored in red blood cells", "Because it is given at ten times the daily dose", "Because the parasite cycles only once a week", "Because its half-life is 20 days"], a:3, r:"t half of `20` days (weekly dosing for chemoprophylaxis): LONG HALF-LIFE (Sec. VII)."},
  {q:"Where is mefloquine resistance concentrated?", lvl:3, opts:["Sub-Saharan Africa and the Sahel region, across the whole malaria belt", "The Amazon basin of South America", "Regions of southeast Asia, at the borders of Thailand", "Papua New Guinea and the Pacific islands"], a:2, r:"Uncommon except in regions of southeast asia (borders of Thailand) (Sec. VII)."},
  {q:"Why are primaquine and tafenoquine not routinely given?", lvl:3, opts:["Only if the patient has already had malaria once", "Only if the patient is over 65 years of age", "Only if travelling where P. ovale and P. vivax are common", "Only if chloroquine resistance has been reported"], a:2, r:"They are not routinely recommended unless the patient is travelling to an area with increased incidence of P. ovale and P. vivax (Sec. VIII)."},
  {q:"What advantage does Malarone have over other prophylactic drugs?", lvl:3, opts:["It is started 1 to 2 days before and stopped 1 week after", "It is given as a single dose before departure only", "It needs no dosing once the traveller has arrived", "It can be used safely in the first trimester"], a:0, r:"Malarone can be given 1-2 days prior to departure and 1 week after arrival, instead of 1-2 weeks prior to departure and 1 month after arrival (Sec. IX)."},
  {q:"Why is Malarone absorption improved by a fatty meal?", lvl:3, opts:["It is destroyed by gastric acid when fasting", "It requires bile salts to activate the proguanil", "Its bioavailability is low and erratic without fat", "It is a prodrug activated by pancreatic lipase"], a:2, r:"Bioavailability is low and erratic. Absorption is increased by fatty food (Sec. IX)."},
  {q:"How do the folate antagonists act on the parasite?", lvl:3, opts:["They inhibit the parasite's mitochondrial transport", "They selectively inhibit plasmodial dihydrofolate reductase", "They block heme polymerization in the vacuole", "They cleave a peroxide bridge to make free radicals"], a:1, r:"**Selectively inhibit plasmodial dihydrofolate reductase** (Sec. X)."},
  {q:"Which severe skin reactions does Fansidar cause?", lvl:3, opts:["Pruritus with exfoliative dermatitis, alopecia and discoloration of the nail beds", "Hand-foot syndrome with palmar desquamation", "Erythema multiforme, Stevens-Johnson syndrome, toxic epidermal necrolysis", "Photosensitivity with sun-exposed blistering"], a:2, r:"Erythema multiforme, Steven Johnson syndrome and toxic epidermal necrolysis (Fansidar) (Sec. X)."},
  {q:"What is the most common adverse effect of the folate antagonists?", lvl:3, opts:["Mouth ulcer caused by proguanil", "Alopecia caused by proguanil", "Hemolysis in G6PD deficiency", "Hypersensitivity"], a:3, r:"Hypersensitivity (most common AE) {BK} (Sec. X)."},
  {q:"Why are antimalarial antibiotics not given alone?", lvl:3, opts:["They have no activity at all against the parasite at any stage of its cycle", "They are combined with other drugs, except doxycycline for prophylaxis", "They are too toxic to be used on their own", "They are only available in fixed combinations"], a:1, r:"These antibiotics are NOT given as a monotherapy, usually they are combined with other drugs (Sec. XI)."},
  {q:"What is first line for toxoplasmosis, and what is the alternative?", lvl:3, opts:["Clindamycin plus pyrimethamine, with TMP-SMX kept as the alternative regimen", "Quinine plus clindamycin; alternative atovaquone", "Pyrimethamine plus sulfadiazine; alternative clindamycin plus pyrimethamine", "TMP-SMX; alternative clindamycin plus primaquine"], a:2, r:"Clindamycin + Pyrimethamine is the alternative for Toxoplasmosis; first line: Pyrimethamine + Sulfadiazine (Sec. XI)."},
  {q:"How do the artemisinins generate their killing effect?", lvl:3, opts:["Heme iron cleaves a peroxide bridge, generating free radicals", "They block the folate pathway at two consecutive steps", "They inhibit the parasite's topoisomerase enzymes", "They prevent the parasite from entering the red cell"], a:0, r:"Result from cleavage of the drug's peroxide bridge by reduced heme-iron. Activated artemisinin generates free radicals that alkylate and oxidize macromolecules in the parasite (Sec. XII)."},
  {q:"Why does combining an artemisinin with a partner drug shorten treatment?", lvl:3, opts:["Two drugs together double the rate of parasite killing", "The partner drug prevents the artemisinin being excreted", "The combination allows a single dose to be used", "A fast-acting cleared drug is paired with a slow-eliminated one"], a:3, r:"Combining a fast-acting, rapidly cleared Artemisinin derivative with a longer-acting, slower-eliminated partner drug shortens the overall treatment course to just 3 to 5 days (Sec. XII)."},
  {q:"Which patients must not receive an ACT?", lvl:3, opts:["Those over 65 years, and children under 12 years", "Those with G6PD deficiency of any severity", "Those in the first trimester, and children 5 kg or less", "Those with any history of neuropsychiatric illness"], a:2, r:"It is recommended that ACTs not be used during the 1st trimester of pregnancy or for the treatment of children `5 kg` or less (Sec. XII)."},
  {q:"Which regimens are safe across all trimesters of pregnancy?", lvl:3, opts:["Mefloquine, and quinine sulfate plus clindamycin", "Primaquine, and tafenoquine at any dose", "Doxycycline, and tetracycline with quinine", "Fansidar, and Malarone in combination"], a:0, r:"All Gestational Ages: Mefloquine and Quinine sulfate + Clindamycin are safe to use across all trimesters (Sec. XIII)."},
  {q:"How long is quinine given for an infection acquired in Southeast Asia?", lvl:3, opts:["3 days, compared with 7 days elsewhere", "10 days regardless of where it was acquired", "A single dose, as for trichomoniasis", "7 days, compared with 3 days elsewhere"], a:3, r:"Quinine Duration: requires 7 days of treatment for infections acquired in Southeast Asia, but only 3 days for infections acquired elsewhere (Sec. XIII)."},
  {q:"A traveller arrives October 1 and leaves October 22 on chloroquine. When does prophylaxis run?", lvl:3, opts:["September 29 before, and up to October 29 after", "September 17 to 24 before, and up to November 19 after", "October 1 before, and up to October 29 after", "Only during the stay, October 1 to October 22"], a:1, r:"The patient takes it on September 17 to 24 (1-2 weeks before departure) and up to November 19, 28 days after Oct. 22 (Sec. XV)."},
  {q:"Same traveller, on Malarone. When does prophylaxis run?", lvl:3, opts:["September 17 to November 19", "October 1 to November 19", "September 29 to October 29", "September 29 to November 19"], a:2, r:"Start on September 29 and until Oct. 29 (1 week after Oct. 22) (Sec. XV)."},
  {q:"What should prompt a blood smear for malaria?", lvl:3, opts:["Diarrhea with tenesmus and blood-streaked mucoid stool", "Fever, chills and hepatosplenomegaly with travel to an endemic area", "Lymphadenopathy with body malaise after an insect bite", "Painless skin ulceration at the site of a sandfly bite"], a:1, r:"Malaria should be suspected in patients presenting with fever, chills, and hepatosplenomegaly, especially if there is a history of travel to an endemic area (Sec. XVI)."},
  {q:"How often is a negative smear repeated if malaria is still suspected?", lvl:3, opts:["Every 2 hours until a result is obtained", "Every 12 to 24 hours, three times in total", "Once more after 7 days of observation", "It is not repeated once negative"], a:1, r:"If negative, consider alternate diagnosis, and if malaria is still suspected repeat blood smear every `12-24` hours (3x total) (Sec. XVI)."},
  {q:"What is first line for uncomplicated falciparum or unknown species?", lvl:3, opts:["Chloroquine or hydroxychloroquine alone", "Chloroquine plus primaquine together", "Artemether-lumefantrine or Malarone", "Intravenous artesunate in every case"], a:2, r:"For falciparum or the species is unknown, first-line: Artemether-lumefantrine or Malarone (Sec. XVI)."},
  {q:"What is first line for confirmed malariae or knowlesi?", lvl:3, opts:["Chloroquine plus primaquine together", "Artemether-lumefantrine or Malarone", "Intravenous artesunate in every case", "Chloroquine or hydroxychloroquine"], a:3, r:"Confirmed malariae or knowlesi: first line is Chloroquine or Hydroxychloroquine (Sec. XVI)."},
  {q:"If IV artesunate is unavailable for severe malaria, what is preferred?", lvl:3, opts:["Mefloquine first, then quinine and Malarone, with chloroquine held in reserve", "Chloroquine first, then primaquine added", "Artemether-lumefantrine, then Malarone, quinine, then mefloquine", "Fansidar first, then quinine with doxycycline"], a:2, r:"If unavailable, interim oral treatment of either artemether-lumefantrine (preferred), Malarone, quinine, mefloquine if no other options left (Sec. XVI)."},
  {q:"Why does a luminal agent accompany metronidazole in amebiasis?", lvl:3, opts:["Metronidazole kills the trophozoite but not the cyst", "Metronidazole cannot reach the colonic lumen at all", "The luminal agent prevents metronidazole resistance", "The luminal agent reduces metronidazole's toxicity"], a:0, r:"DOC for Extraluminal Amebiasis: kills trophozoite but not cyst (Sec. XIX)."},
  {q:"Why is paromomycin confined to the gut lumen?", lvl:3, opts:["It is destroyed by gastric acid before absorption", "It binds irreversibly to intestinal mucus", "It is actively pumped back into the lumen", "It is an aminoglycoside not significantly absorbed from the GIT"], a:3, r:"Aminoglycoside antibiotic that is not significantly absorbed from the gastrointestinal tract (Sec. XX)."},
  {q:"Why is paromomycin not used for amebic liver abscess?", lvl:3, opts:["It is too toxic when given in the high doses that abscesses would require", "It cannot be combined with metronidazole", "It has no effect against extraintestinal amebic infection", "It causes severe flatulence at those doses"], a:2, r:"Used only as luminal amebicide and has no effect against extraintestinal amebic infections (not recommended for amebic liver abscess) (Sec. XX)."},
  {q:"Why must a drug for late sleeping sickness cross the blood brain barrier?", lvl:3, opts:["Because the late phase involves the central nervous system", "Because the early phase is confined to the lymph nodes", "Because the parasite hides inside the choroid plexus", "Because oral absorption is poor in late disease"], a:0, r:"When choosing a drug for CNS involvement, the medication should be able to cross the blood-brain barrier (Sec. XXI)."},
  {q:"Why is fexinidazole replacing pentamidine in early gambiense disease?", lvl:3, opts:["Because pentamidine has lost activity against the parasite", "Because of pentamidine's adverse effects, like pancreatitis", "Because pentamidine cannot be given by mouth at all", "Because fexinidazole is very much cheaper to produce"], a:1, r:"However, because of the adverse effects of Pentamidine like pancreatitis, it is now replaced by Fexinidazole, which is a new drug (Sec. XXI)."},
  {q:"Why does fexinidazole remove the need for a lumbar puncture?", lvl:3, opts:["It is diagnostic as well as therapeutic in these patients", "It prevents the parasite from reaching the nervous system", "It covers both the early and the late stage of gambiense disease", "It replaces the cerebrospinal fluid examination entirely"], a:2, r:"Nowadays they prescribe Fexinidazole because there's no longer need to do lumbar puncture to assess if there is CNS involvement because it would cover both (Sec. XXI)."},
  {q:"Why is suramin limited to early East African disease?", lvl:3, opts:["It is cleared too quickly to reach the brain", "It does not penetrate the blood brain barrier", "It is inactivated by cerebrospinal fluid", "It is only available by the oral route"], a:1, r:"Does not penetrate the blood brain barrier that's why it is only for early (Sec. XXII)."},
  {q:"Why is melarsoprol kept as a last resort?", lvl:3, opts:["It is only weakly active against the parasite", "It cannot reach the central nervous system", "It must be given for several months at a time", "It is extremely toxic and causes reactive encephalopathy"], a:3, r:"Extremely toxic. Most important toxicity: Reactive encephalopathy (due to disruption of trypanosomes in the CNS) (Sec. XXII)."},
  {q:"What enzyme does eflornithine inhibit?", lvl:3, opts:["Ornithine decarboxylase", "Trypanothione reductase of the parasite", "Pyruvate-ferredoxin oxidoreductase", "Dihydrofolate reductase of the parasite"], a:0, r:"**Inhibitor of ornithine decarboxylase** (Sec. XXII)."},
  {q:"What does nitazoxanide's active metabolite inhibit?", lvl:3, opts:["Ornithine decarboxylase of the parasite", "The pyruvate-ferredoxin oxidoreductase pathway", "Trypanothione reductase of the parasite", "The mitochondrial electron transport chain"], a:1, r:"The active metabolite, tizoxanide, inhibits the pyruvate: ferredoxin oxidoreductase pathway (Sec. XXII)."},
  {q:"Where has sodium stibogluconate lost much of its efficacy?", lvl:3, opts:["In parts of India", "In sub-Saharan Africa", "In South and Central America", "In the Mediterranean basin"], a:0, r:"First line agents for cutaneous and visceral leishmaniasis except in parts of India, where the efficacy of these drugs has diminished greatly (Sec. XXIII)."},
  {q:"Which electrocardiographic changes does sodium stibogluconate cause?", lvl:3, opts:["Delta waves and a short PR interval", "ST elevation in the anterior leads", "T wave changes and QT prolongation", "Complete heart block with bradycardia"], a:2, r:"Electrocardiographic changes may occur, most commonly T wave changes and QT prolongation (Sec. XXIII)."}
  ]},
  { key:"exam3", label:"Drugs, Doses and Details", items:[
  {q:"How soon does chloroquine reach maximum plasma concentration?", lvl:3, opts:["About 3 hours", "About 24 hours after the dose", "Within 15 minutes of ingestion", "Only after several days of dosing"], a:0, r:"Rapidly and almost completely absorbed from the GIT, reaches maximum plasma concentration in about `3` hours (Sec. V)."},
  {q:"What is chloroquine's apparent volume of distribution?", lvl:3, opts:["1 to 5 L/kg of body weight", "Under 1 L/kg of body weight", "Exactly 42 L in every adult", "100 to 1000 L/kg"], a:3, r:"Large apparent volume of distribution of `100-1000 L/kg` and is slowly released from tissues and metabolized (Sec. V)."},
  {q:"When is a CBC checked to confirm the chloroquine response?", lvl:3, opts:["1 hour after the first dose is given", "3 to 4 days after giving chloroquine", "Only at the end of a 21-day course", "Weekly for the first eight weeks"], a:1, r:"When you request a CBC `3-4` days after giving Chloroquine, there shouldn't be apparent malaria (Sec. V)."},
  {q:"What is quinine's peak plasma time?", lvl:3, opts:["12 to 18 hours after the dose", "Under 15 minutes after ingestion", "1 to 3 hours", "Only after 48 hours of dosing"], a:2, r:"Rapidly absorbed. Peak plasma level in `1-3` hours (Sec. VI)."},
  {q:"What is quinine's half-life in a patient with malaria?", lvl:3, opts:["18 hours", "3 hours as in a healthy person", "20 days as for mefloquine", "50 days as for suramin"], a:0, r:"Half-life longer in patients with malaria (`18` hours) (Sec. VI)."},
  {q:"What is primaquine's half-life?", lvl:3, opts:["3 to 8 hours", "20 days, allowing weekly dosing", "2 to 3 days as for Malarone", "1 to 2 months as for chloroquine"], a:0, r:"Half life: `3-8` hours (Sec. VIII)."},
  {q:"What is Malarone's half-life?", lvl:3, opts:["3 to 8 hours as for primaquine", "20 days as for mefloquine", "7.5 hours as for metronidazole", "2 to 3 days"], a:3, r:"t half of `2-3` days (Sec. IX)."},
  {q:"What are the Fansidar component doses?", lvl:3, opts:["Sulfadoxine 250 mg plus pyrimethamine 100 mg", "Atovaquone 250 mg plus proguanil 100 mg", "Sulfadiazine 500 mg plus pyrimethamine 50 mg", "Sulfadoxine 500 mg plus pyrimethamine 25 mg"], a:3, r:"Fansidar: Sulfadoxine (`500mg`) + Pyrimethamine (`25mg`) (Sec. X)."},
  {q:"What is artemether's half-life?", lvl:3, opts:["30 to 60 minutes as for artesunate", "2 to 3 days as for Malarone", "20 days as for mefloquine", "2 to 3 hours"], a:3, r:"t half: Dihydroartemisinin `30-60` mins, Artemether `2-3` hours, Artesunate `30-60` mins (Sec. XII)."},
  {q:"Which artemisinins can be given rectally?", lvl:3, opts:["Artemether and artesunate", "Dihydroartemisinin and artemether", "Dihydroartemisinin alone of the three", "None of the three can be given rectally"], a:0, r:"Table No. 4: the Rectal row is checked for Artemether and Artesunate (Sec. XII)."},
  {q:"How long does an ACT course take?", lvl:3, opts:["3 to 5 days", "7 days as for artemisinin alone", "21 days as for the luminal agents", "A single day as a stat dose"], a:0, r:"Shortens the overall treatment course to just 3 to 5 days. If Artemisinin is only given, the course takes about 7 days (Sec. XII)."},
  {q:"Which ACT combination was withdrawn from the market?", lvl:3, opts:["Amodiaquine plus artesunate", "Artemether plus lumefantrine", "Dihydroartemisinin plus piperaquine", "Artesunate plus pyronaridine"], a:0, r:"Amodiaquine+Artesunate was removed from the market due to its adverse effects (Sec. XII)."},
  {q:"Which blood counts fall reversibly with the withdrawn ACT?", lvl:3, opts:["Platelet and red cell counts, with raised creatinine", "Eosinophil and basophil counts, with raised bilirubin", "Reticulocyte and neutrophil counts, with raised transaminases", "Lymphocyte and monocyte counts, with raised amylase"], a:2, r:"Patients may develop dose-related and reversible decreases in reticulocyte and neutrophil counts and increases in transaminase levels (Sec. XII)."},
  {q:"Which agent in development targets the circumsporozoite protein?", lvl:3, opts:["Ganaplacide, an imidazole piperazine", "Cipargamin, a spiroindolone agent", "Monoclonal antibodies against PfCSP", "Ferroquine, a 4-aminoquinoline agent"], a:2, r:"Monoclonal antibodies: human neutralizing antibodies that target the P. falciparum circumsporozoite protein (PfCSP) (Sec. XIV)."},
  {q:"What kind of molecule is cipargamin?", lvl:3, opts:["An imidazole piperazine active on gametocytes", "A 4-aminoquinoline for resistant falciparum", "A human neutralizing monoclonal antibody", "A spiroindolone acting as a blood schizonticide"], a:3, r:"Cipargamin (KAE 609): A spiroindolone functioning as a blood schizonticide against P. falciparum (Sec. XIV)."},
  {q:"What is ferroquine paired with in clinical development?", lvl:3, opts:["Lumefantrine, the Coartem partner", "Proguanil, the Malarone partner", "Pyronaridine, the Pyramax partner", "Artefenomel, an artemisinin analogue"], a:3, r:"Ferroquine: currently in clinical development paired with the artemisinin analogue artefenomel (Sec. XIV)."},
  {q:"Which two antimalarials are given weekly?", lvl:3, opts:["Doxycycline and Malarone", "Primaquine and tafenoquine", "Artemether and lumefantrine", "Chloroquine and mefloquine"], a:3, r:"**Chloroquine and Mefloquine are given weekly** (Sec. XV)."},
  {q:"Which prophylactic drug is the most expensive?", lvl:3, opts:["Malarone", "Doxycycline taken daily", "Chloroquine taken weekly", "Primaquine taken daily"], a:0, r:"Malarone is the most expensive: Atovaquone and proguanil (Sec. XV)."},
  {q:"What is the diloxanide furoate regimen for asymptomatic infection?", lvl:3, opts:["650 mg three times daily for 21 days", "10 mg/kg three times daily for 7 days", "750 mg three times daily for 10 days", "500 mg three times daily for 10 days"], a:3, r:"DILOXANIDE FUROATE, `500mg` TID for 10 days (Sec. XVIII)."},
  {q:"What is the iodoquinol regimen for asymptomatic infection?", lvl:3, opts:["500 mg three times daily for 10 days", "650 mg three times daily for 21 days", "10 mg/kg three times daily for 7 days", "2 g once daily for 3 days"], a:1, r:"IODOQUINOL, `650mg` TID for 21 days (Sec. XVIII)."},
  {q:"What is the paromomycin regimen for asymptomatic infection?", lvl:3, opts:["650 mg three times daily for 21 days", "10 mg/kg three times daily for 7 days", "500 mg three times daily for 10 days", "1 mg/kg subcutaneously for 3 to 5 days, repeated after a week if needed"], a:1, r:"PAROMOMYCIN, `10mg/kg` TID for 7 days (Sec. XVIII)."},
  {q:"What is the metronidazole regimen for intestinal amebiasis?", lvl:3, opts:["750 mg three times daily, or 500 mg IV every 6 hours, for 10 days", "2 g once daily for 3 days by mouth, with a luminal agent alongside it", "650 mg three times daily for 21 days", "500 mg twice daily for 3 days only"], a:0, r:"METRONIDAZOLE, `750mg` TID or `500mg` IV q6 for 10 days (Sec. XVIII)."},
  {q:"What is the pediatric metronidazole dose for amebiasis?", lvl:3, opts:["30 to 50 mg/kg/day", "10 mg/kg three times daily", "1 mg/kg once daily by injection", "20 mg/kg/day for 20 days"], a:0, r:"For Children: `30-50mg/kg/d` (Sec. XVIII)."},
  {q:"What is the tinidazole regimen for intestinal amebiasis?", lvl:3, opts:["2 g once daily for 5 days", "2 g once daily for 3 days", "750 mg three times daily for 10 days", "650 mg three times daily for 21 days"], a:1, r:"TINIDAZOLE, `2g` OD for 3 days for intestinal infection, and `2g` OD for 5 days for extraintestinal disease (Sec. XVIII)."},
  {q:"What is the dehydroemetine regimen for liver abscess?", lvl:3, opts:["1 mg/kg subcutaneously or intramuscularly for 3 to 5 days", "500 mg by mouth three times daily for 10 days", "1 mg/kg subcutaneously or intramuscularly for 8 to 10 days", "650 mg by mouth three times daily for 21 days"], a:2, r:"DEHYDROEMETINE OR EMETINE, `1mg/kg` SC or IM for `8-10` days, followed by (liver abscess only) chloroquine (Sec. XVIII)."},
  {q:"What chloroquine regimen follows emetine for liver abscess?", lvl:3, opts:["500 mg once weekly for four consecutive weeks, starting the day after emetine", "750 mg three times daily for 10 days", "650 mg three times daily for 21 days", "500 mg twice daily for 2 days, then 500 mg daily for 21 days"], a:3, r:"CHLOROQUINE, `500mg` BID for 2 days, then `500mg` OD for 21 days (Sec. XVIII)."},
  {q:"What is the tetracycline alternative regimen in amebiasis?", lvl:3, opts:["500 mg four times daily for 10 days", "650 mg three times daily for 21 days", "250 mg three times daily for 10 days", "2 g once daily for 3 days only"], a:2, r:"TETRACYCLINE, `250mg` TID for 10 days (Sec. XVIII)."},
  {q:"What is the erythromycin alternative regimen in amebiasis?", lvl:3, opts:["250 mg three times daily for 10 days", "500 mg four times daily for 10 days", "2 g once daily for 3 days only", "750 mg three times daily for 10 days"], a:1, r:"ERYTHROMYCIN, `500mg` QID for 10 days (Sec. XVIII)."},
  {q:"How soon does metronidazole reach peak plasma concentration?", lvl:3, opts:["1 to 3 hours", "6 to 8 hours after the dose", "Under 15 minutes after ingestion", "Only after 24 hours of dosing"], a:0, r:"Peak plasma concentrations are reached in `1-3` hours (Sec. XIX)."},
  {q:"Which metronidazole adverse effects are described as rare?", lvl:3, opts:["Metallic taste and dry mouth", "Nausea, vomiting and headache", "Pancreatitis and CNS toxicity", "Brownish darkening of the urine"], a:2, r:"Pancreatitis and CNS toxicity (rare) (Sec. XIX)."},
  {q:"Which drug replaces metronidazole in pregnancy and nursing?", lvl:3, opts:["Diloxanide furoate by mouth", "Paromomycin", "Iodoquinol taken with meals", "Tinidazole as a single dose"], a:1, r:"Avoided in pregnant and nursing women; instead, give paromomycin (Sec. XIX)."},
  {q:"Which luminal amebicide commonly causes flatulence?", lvl:3, opts:["Diloxanide furoate", "Paromomycin sulfate", "Iodoquinol taken with meals", "Metronidazole given orally"], a:0, r:"**One common adverse effect is flatulence** (Sec. XX)."},
  {q:"Why must iodoquinol be taken with meals?", lvl:3, opts:["To limit gastrointestinal toxicity", "To improve its absorption into the blood", "To prevent iodine deposition in the thyroid", "To avoid interaction with dietary calcium"], a:0, r:"Should be taken with meals to limit GI toxicity (Sec. XX)."},
  {q:"In which condition is iodoquinol contraindicated?", lvl:3, opts:["Intolerance to iodine", "Optic neuropathy of any cause", "Non-amebic hepatic disease", "Renal or thyroid disease"], a:0, r:"Contraindicated: intolerance to iodine. Optic neuropathy, renal or thyroid disease and non-amebic hepatic disease are listed as **cautions** (Sec. XX)."},
  {q:"What is suramin's elimination half-life?", lvl:3, opts:["50 days", "3 hours as for eflornithine", "20 days as for mefloquine", "7.5 hours as for metronidazole"], a:0, r:"Long elimination half life (`50` days) (Sec. XXII)."},
  {q:"What is eflornithine's half-life?", lvl:3, opts:["3 hours", "50 days as for suramin", "20 days as for mefloquine", "3 to 8 hours as for primaquine"], a:0, r:"Half life: `3` hours (Sec. XXII)."},
  {q:"How quickly does melarsoprol accumulate in the CNS?", lvl:3, opts:["Within 4 hours of the first dose", "Within 4 days", "Only after 4 weeks of therapy", "It never reaches the CNS at all"], a:1, r:"IV; excreted rapidly; relevant concentrations accumulate in the CNS within 4 days (Sec. XXII)."},
  {q:"What is nifurtimox's half-life?", lvl:3, opts:["50 days as for suramin", "3 hours", "7.5 hours as for metronidazole", "20 days as for mefloquine"], a:1, r:"Well absorbed per orem; half life: `3` hours (Sec. XXII)."},
  {q:"What is the adult nitazoxanide regimen?", lvl:3, opts:["500 mg three times daily for 10 days", "2 g once daily for 3 days only", "500 mg twice daily for 3 days", "650 mg three times daily for 21 days"], a:2, r:"The recommended adult dosage is `500 mg` twice daily for 3 days (Sec. XXII)."},
  {q:"Which organisms besides Giardia and Cryptosporidium may respond to nitazoxanide?", lvl:3, opts:["Plasmodium falciparum, Babesia microti, Toxoplasma gondii and Cyclospora species", "E. histolytica, Helicobacter pylori, Ascaris, tapeworms, Fasciola hepatica", "Trypanosoma brucei, Leishmania donovani and Trichomonas", "Entamoeba dispar, Balantidium coli and Cyclospora"], a:1, r:"Other organisms that may be susceptible to nitazoxanide include E. histolytica, Helicobacter pylori, Ascaris lumbricoides, several tapeworms, and Fasciola hepatica (Sec. XXII)."},
  {q:"What is sodium stibogluconate's initial half-life?", lvl:3, opts:["About 14 hours, with a terminal half-life over 2 days", "About 2 hours, with a terminal half-life over 14 hours", "About 50 days in a single elimination phase", "About 3 hours in a single elimination phase"], a:1, r:"Short initial (about `2` hour) half-life; longer terminal (`>14` hour) half-life (Sec. XXIII)."},
  {q:"What is the sodium stibogluconate dose and duration?", lvl:3, opts:["10 mg/kg three times daily for 7 days", "1 mg/kg subcutaneously for 3 to 5 days, repeated after a week if needed", "20 mg/kg/day for 20 days cutaneous, 28 days visceral", "500 mg twice daily for 3 days only"], a:2, r:"Treatment is given once daily at a dosage of `20 mg/kg/d` intravenously or intramuscularly for 20 days in cutaneous leishmaniasis and 28 days in visceral and mucocutaneous disease (Sec. XXIII)."},
  {q:"What local problem do intramuscular antimonial injections cause?", lvl:3, opts:["Permanent muscle fibrosis at the injection site", "Very painful injections leading to sterile abscesses", "Severe local hemorrhage requiring compression", "Skin necrosis requiring surgical debridement"], a:1, r:"Intramuscular injections can be very painful and lead to sterile abscesses (Sec. XXIII)."},
  {q:"Which toxicities does miltefosine commonly cause?", lvl:3, opts:["Pancreatitis and hypoglycemia together", "Vomiting and diarrhea, generally short-lived", "Reactive encephalopathy and seizures", "QT prolongation and T wave changes"], a:1, r:"Vomiting and diarrhea are common and generally short-lived toxicities (Sec. XXIII)."},
  {q:"What else can miltefosine cause besides the gut effects?", lvl:3, opts:["Hemolysis in G6PD-deficient patients", "Agranulocytosis and aplastic anemia", "Transient liver enzyme elevation and nephrotoxicity", "Retinopathy and irreversible ototoxicity"], a:2, r:"**Transient elevations in liver enzymes and nephrotoxicity** (Sec. XXIII)."},
  {q:"How is paromomycin used in cutaneous leishmaniasis?", lvl:3, opts:["Intravenously at 20 mg/kg/day", "Topically, alone or with gentamicin", "Orally for 28 consecutive days", "It has no role in cutaneous disease"], a:1, r:"Paromomycin has also shown good efficacy when topically applied, alone or with gentamicin, for the treatment of cutaneous leishmaniasis (Sec. XXIII)."}
  ]},
  { key:"cases", label:"Clinical Integration", items:[
  {q:"A traveller returns from Palawan with fever, chills and splenomegaly. The smear shows P. vivax. Chloroquine clears the fever. What must follow, and why?", lvl:4, opts:["Nothing more, because chloroquine clears both stages of the parasite", "A second chloroquine course, because one course is never enough", "Mefloquine weekly, because the parasite will become resistant", "Primaquine, because vivax hypnozoites in the liver cause relapse"], a:3, r:"P. vivax and P. ovale develop hypnozoites: dormant parasites in the liver, so eradication of both lymphatic and hepatic parasites is required (Sec. II), which is what **radical cure** with primaquine provides (Sec. VIII)."},
  {q:"The same patient has not been screened for G6PD deficiency. What is the risk of starting primaquine?", lvl:4, opts:["Hemolysis, so G6PD status must be checked first", "Reactive encephalopathy, so a lumbar puncture is needed", "Irreversible retinopathy, so an eye examination is needed", "Pancreatitis, so serum amylase must be checked"], a:0, r:"Hemolysis in G6PD deficiency: Check G6PD status first before giving the drug (Sec. VIII)."},
  {q:"A child from a falciparum area is still febrile on day 3 of chloroquine. The smear remains positive. What is the next step?", lvl:4, opts:["Treat as chloroquine resistance and switch to an alternative regimen", "Double the chloroquine dose and continue for another 3 days", "Wait another 4 days, since fever may take a week to settle", "Add primaquine, since this is probably a relapsing species"], a:0, r:"If fever persists after more than 2 days, consider that there might be resistance. In case of resistance, give alternatives: Quinine with tetracycline or doxycycline, Malarone, Mefloquine, Coartem (Sec. V)."},
  {q:"A woman in her first trimester has uncomplicated falciparum malaria. Which regimen fits?", lvl:4, opts:["Artemether-lumefantrine, the usual first-line ACT regimen", "Quinine sulfate plus clindamycin, which is safe at all gestational ages", "Doxycycline with quinine, to shorten the course to 3 days", "Primaquine, to prevent relapse later in the pregnancy"], a:1, r:"ACTs should not be used during the 1st trimester of pregnancy (Sec. XII), while Mefloquine and Quinine sulfate + Clindamycin are safe to use across all trimesters (Sec. XIII)."},
  {q:"A returning traveller has falciparum parasitaemia of 8 percent with confusion. What is first line?", lvl:4, opts:["Intravenous artesunate", "Oral chloroquine with primaquine", "Weekly mefloquine prophylaxis", "Oral Fansidar as a single dose"], a:0, r:"Current first line for severe malaria: parenteral (IV) Artesunate (Sec. VI)."},
  {q:"That artesunate is not stocked. What should be given while it is sourced?", lvl:4, opts:["Oral mefloquine, the preferred interim option", "Oral chloroquine, since resistance is unlikely in severe disease", "Nothing, since partial treatment drives resistance", "Oral artemether-lumefantrine, the preferred interim option"], a:3, r:"If unavailable, interim oral treatment of either artemether-lumefantrine (preferred), Malarone, quinine, mefloquine if no other options left (Sec. XVI)."},
  {q:"A patient on quinine develops tinnitus, headache, nausea and blurred vision. What is this?", lvl:4, opts:["Reactive encephalopathy from the arsenical drugs", "Early chloroquine retinopathy from long-term use", "The neuropsychiatric syndrome of mefloquine", "Cinchonism, the characteristic quinine toxicity syndrome"], a:3, r:"Cinchonism: tinnitus, headache, nausea, dizziness, flushing, visual disturbance (Sec. VI)."},
  {q:"A businessman will spend 3 weeks in a chloroquine-sensitive area but wants the shortest possible pill schedule. What suits him?", lvl:4, opts:["Malarone, started 1 to 2 days before and stopped 1 week after", "Chloroquine, started 1 to 2 weeks before and stopped 4 weeks after", "Mefloquine, started 2 weeks before and stopped 4 weeks after", "Doxycycline, started 2 days before and stopped 4 weeks after"], a:0, r:"Malarone can be given 1-2 days prior to departure and 1 week after arrival, instead of 1-2 weeks prior to departure and 1 month after arrival (Sec. IX)."},
  {q:"He mentions the cost is a concern. What is the trade-off?", lvl:4, opts:["Malarone is the most expensive of the prophylactic options", "Malarone is the cheapest because the course is short", "Cost is identical across all the prophylactic options", "Malarone is free in all malaria-endemic countries"], a:0, r:"Malarone is the most expensive: Atovaquone and proguanil (Sec. XV)."},
  {q:"A traveller with a history of depression and seizures needs prophylaxis. Which drug should be avoided?", lvl:4, opts:["Doxycycline, because of its photosensitivity", "Malarone, because of its erratic absorption", "Chloroquine, because it inhibits CYP2D6", "Mefloquine, because of its neuropsychiatric effects"], a:3, r:"Mefloquine is the last choice due to its side effects (Sec. V), namely **neuropsychiatric and cardiac** adverse effects (Sec. XXIV)."},
  {q:"A patient with bloody diarrhea and tenesmus has E. histolytica trophozoites in stool. What is the regimen?", lvl:4, opts:["Metronidazole for the trophozoite, plus a luminal agent for the cyst", "Metronidazole alone, since it clears both the trophozoite and the cyst", "A luminal agent alone, since the infection is confined to the gut", "Chloroquine alone, since it concentrates in the gut wall"], a:0, r:"DOC for Extraluminal Amebiasis: kills trophozoite but not cyst (Sec. XIX), so Table No. 8 pairs metronidazole or tinidazole with **a luminal amebicide** for intestinal infection (Sec. XVIII)."},
  {q:"The same patient is 8 weeks pregnant. What changes?", lvl:4, opts:["Paromomycin replaces metronidazole", "Tinidazole replaces metronidazole", "Iodoquinol replaces metronidazole", "Nothing changes, as metronidazole is safe"], a:0, r:"Avoided in pregnant and nursing women; instead, give paromomycin (Sec. XIX)."},
  {q:"A man on metronidazole drinks beer and becomes flushed, nauseated and tachycardic. What happened?", lvl:4, opts:["An anaphylactic reaction to the drug", "A disulfiram-like reaction with alcohol", "Acute metronidazole-induced pancreatitis", "A paradoxical worsening of the amebiasis"], a:1, r:"Disulfiram-like reaction with alcohol (Sec. XIX)."},
  {q:"A patient with an amebic liver abscess is given paromomycin alone. Why does this fail?", lvl:4, opts:["Paromomycin is inactivated by bile in the biliary tree", "Paromomycin kills the cyst but not the trophozoite in the liver", "Paromomycin is not absorbed and has no extraintestinal effect", "Paromomycin is only active against Giardia, not Entamoeba"], a:2, r:"Used only as luminal amebicide and has no effect against extraintestinal amebic infections (not recommended for amebic liver abscess) (Sec. XX)."},
  {q:"A patient from West Africa has a painless chancre, posterior cervical lymphadenopathy and daytime somnolence. CSF is normal. What is given?", lvl:4, opts:["Melarsoprol, the drug of last resort for late disease", "Suramin, which is used for East African disease", "Fexinidazole, which now covers both early and late gambiense disease", "Sodium stibogluconate, which is used for leishmaniasis"], a:2, r:"For T. brucei gambiense, Fexinidazole is now first line: there's no longer need to do lumbar puncture to assess if there is CNS involvement because it would cover both (Sec. XXI)."},
  {q:"A patient with late-stage rhodesiense disease has CNS involvement. Why will suramin not do?", lvl:4, opts:["It is only active against the gambiense subspecies", "It is too short-acting to maintain brain levels", "It does not cross the blood brain barrier", "It is contraindicated once lymph nodes are involved"], a:2, r:"Does not penetrate the blood brain barrier that's why it is only for early (Sec. XXII)."},
  {q:"That patient is given melarsoprol and deteriorates neurologically. What is the most likely cause?", lvl:4, opts:["Cerebral malaria from a coincident Plasmodium infection", "Hypoglycemia from the arsenic in the preparation", "A disulfiram-like reaction with the solvent", "Reactive encephalopathy from disruption of trypanosomes in the CNS"], a:3, r:"Most important toxicity: Reactive encephalopathy (due to disruption of trypanosomes in the CNS) (Sec. XXII)."},
  {q:"A child from an endemic area has prolonged fever, massive splenomegaly and pancytopenia. Which treatment can be given by mouth?", lvl:4, opts:["Sodium stibogluconate, given once daily for 28 days by the intravenous route", "Amphotericin B, given as the liposomal preparation", "Miltefosine, the first effective oral drug for visceral leishmaniasis", "Pentamidine, given by the intramuscular route"], a:2, r:"Miltefosine: the first effective oral drug for visceral leishmaniasis (Sec. XXIII)."},
  {q:"The family is from a region of India where the antimonials have failed. Why does that matter?", lvl:4, opts:["Antimonial efficacy has diminished greatly in parts of India", "Antimonials are not available anywhere in South Asia", "Antimonials are reserved for cutaneous disease worldwide", "Antimonials cannot be given to children under 12 years"], a:0, r:"First line agents for cutaneous and visceral leishmaniasis except in parts of India, where the efficacy of these drugs has diminished greatly (Sec. XXIII)."},
  {q:"A patient with a single ulcerating skin lesion from a sandfly bite is offered local treatment. Which agent fits?", lvl:4, opts:["Oral metronidazole for 10 days", "Intravenous suramin weekly", "Weekly chloroquine until the lesion heals", "Topical paromomycin, alone or with gentamicin"], a:3, r:"Paromomycin has also shown good efficacy when topically applied, alone or with gentamicin, for the treatment of cutaneous leishmaniasis (Sec. XXIII)."},
  {q:"An HIV patient with watery diarrhea has Cryptosporidium oocysts in stool. What is given?", lvl:4, opts:["Metronidazole, 750 mg three times daily for 10 days", "Iodoquinol, 650 mg three times daily for 21 days", "Pentamidine, 1 mg/kg intramuscularly for 10 days", "Nitazoxanide, 500 mg twice daily for 3 days"], a:3, r:"Nitazoxanide: approved in the United States for use in giardiasis and cryptosporidiosis. The recommended adult dosage is `500 mg` twice daily for 3 days (Sec. XXII)."},
  {q:"A woman with a frothy malodorous vaginal discharge has motile flagellates on wet mount. What is the usual treatment?", lvl:4, opts:["Pentamidine or suramin", "Chloroquine or primaquine", "Paromomycin or iodoquinol", "Metronidazole or tinidazole"], a:3, r:"Trichomoniasis: Metronidazole, Tinidazole (Sec. XXII, Table No. 10)."},
  {q:"A pregnant woman with toxoplasmosis cannot take sulfadiazine because of a sulfa allergy. What is the alternative?", lvl:4, opts:["Metronidazole plus paromomycin", "Clindamycin plus pyrimethamine", "Doxycycline plus quinine", "Tinidazole plus iodoquinol"], a:1, r:"Clindamycin + Pyrimethamine is the alternative for Toxoplasmosis; first line: Pyrimethamine + Sulfadiazine (Sec. XI)."},
  {q:"A patient on Fansidar develops target lesions and mucosal sloughing. What has happened?", lvl:4, opts:["Chloroquine-induced pruritus with exfoliative dermatitis and loss of scalp hair as well", "A severe sulfonamide skin reaction, from erythema multiforme to toxic epidermal necrolysis", "Cinchonism with a cutaneous flush", "Reactive encephalopathy with skin involvement"], a:1, r:"Erythema multiforme, Steven Johnson syndrome and toxic epidermal necrolysis (Fansidar) (Sec. X)."},
  {q:"A febrile returning traveller has a negative first blood smear but the history is strongly suggestive. What now?", lvl:4, opts:["Repeat the smear every 12 to 24 hours, three times in total", "Accept the negative result and treat for a viral illness", "Start empiric artesunate without further testing", "Wait a week and repeat the smear once"], a:0, r:"If negative, consider alternate diagnosis, and if malaria is still suspected repeat blood smear every `12-24` hours (3x total) (Sec. XVI)."},
  {q:"That smear turns positive for P. malariae. What is first line?", lvl:4, opts:["Chloroquine plus primaquine for radical cure", "Artemether-lumefantrine or Malarone", "Chloroquine or hydroxychloroquine", "Intravenous artesunate followed by primaquine"], a:2, r:"Confirmed malariae or knowlesi: first line is Chloroquine or Hydroxychloroquine (Sec. XVI), and these species need no radical cure because they have no hypnozoites (Sec. II)."}
  ]}
  ],
  match: [
  { key:"m1", label:"Life Cycle and Stages", pairs:[
    ["Dormant liver form of vivax and ovale","Hypnozoite"],
    ["Stage injected by the female Anopheles mosquito","Sporozoite"],
    ["Stage multiplying inside the red blood cell","Erythrocytic schizont"],
    ["Stage taken up by the mosquito to continue transmission","Gametocyte"],
    ["Stage multiplying in the liver before blood invasion","Exo-erythrocytic schizont"],
    ["Species that cause relapse from the liver","P. vivax and P. ovale"],
    ["Species needing no radical cure","P. falciparum and P. malariae"]
  ]},
  { key:"m2", label:"Antimalarial Drug Classes", pairs:[
    ["Kill blood schizonts to end the acute attack","Blood schizonticides"],
    ["Kill liver forms for radical cure","Tissue schizonticides"],
    ["Block transmission to the mosquito","Gametocides"],
    ["Act between the erythrocytic and exo-erythrocytic stages","Prophylactic drugs"],
    ["Prototype 4-aminoquinoline","Chloroquine"],
    ["8-aminoquinoline used for radical cure","Primaquine"],
    ["Fixed combination of atovaquone and proguanil","Malarone"]
  ]},
  { key:"m3", label:"Mechanisms of Action", pairs:[
    ["Blocks heme polymerization so toxic heme accumulates","Chloroquine"],
    ["Peroxide bridge cleaved by heme iron to make free radicals","Artemisinins"],
    ["Selectively inhibits plasmodial dihydrofolate reductase","Pyrimethamine"],
    ["Inhibits ornithine decarboxylase","Eflornithine"],
    ["Active metabolite inhibits pyruvate-ferredoxin oxidoreductase","Nitazoxanide"],
    ["Spiroindolone blood schizonticide in development","Cipargamin"],
    ["Targets the falciparum circumsporozoite protein","Monoclonal antibodies"]
  ]},
  { key:"m4", label:"Antimalarial Toxicities", pairs:[
    ["Tinnitus, headache, nausea, flushing and visual disturbance","Cinchonism"],
    ["Hemolysis in G6PD deficiency","Primaquine"],
    ["Neuropsychiatric and cardiac adverse effects","Mefloquine"],
    ["Irreversible retinopathy and ototoxicity with long use","Chloroquine"],
    ["Erythema multiforme and toxic epidermal necrolysis","Fansidar"],
    ["Severe hypotension from rapid intravenous infusion","Quinine"],
    ["Reversible fall in reticulocyte and neutrophil counts","Amodiaquine plus artesunate"]
  ]},
  { key:"m5", label:"Pharmacokinetics", pairs:[
    ["Half-life of 20 days, allowing weekly dosing","Mefloquine"],
    ["Half-life of 2 to 3 days","Malarone"],
    ["Half-life of 3 to 8 hours","Primaquine"],
    ["Half-life of 18 hours in a patient with malaria","Quinine"],
    ["Elimination half-life of 50 days","Suramin"],
    ["Volume of distribution of 100 to 1000 L/kg","Chloroquine"],
    ["Half-life of 30 to 60 minutes","Artesunate"]
  ]},
  { key:"m6", label:"Amebiasis Treatment", pairs:[
    ["Drug of choice for extraluminal amebiasis","Metronidazole"],
    ["Aminoglycoside confined to the gut lumen","Paromomycin"],
    ["Luminal agent whose common adverse effect is flatulence","Diloxanide furoate"],
    ["Luminal agent taken with meals to limit gut toxicity","Iodoquinol"],
    ["Given 2 g once daily for 3 days in intestinal infection","Tinidazole"],
    ["Replaces metronidazole in pregnant and nursing women","Paromomycin"],
    ["Given 1 mg/kg subcutaneously for 8 to 10 days in liver abscess","Dehydroemetine"]
  ]},
  { key:"m7", label:"Trypanosomiasis and Leishmaniasis", pairs:[
    ["New first-line oral drug covering early and late gambiense disease","Fexinidazole"],
    ["Early East African disease, does not cross the blood brain barrier","Suramin"],
    ["Last resort whose main toxicity is reactive encephalopathy","Melarsoprol"],
    ["Inhibits ornithine decarboxylase in late gambiense disease","Eflornithine"],
    ["First effective oral drug for visceral leishmaniasis","Miltefosine"],
    ["Pentavalent antimonial causing T wave change and QT prolongation","Sodium stibogluconate"],
    ["Replaced by fexinidazole because it causes pancreatitis","Pentamidine"]
  ]},
  { key:"m8", label:"Clinical Decisions", pairs:[
    ["First line for severe malaria","Intravenous artesunate"],
    ["First line for confirmed malariae or knowlesi","Chloroquine"],
    ["First line for falciparum or unknown species","Artemether-lumefantrine"],
    ["Safe across all trimesters of pregnancy","Quinine sulfate plus clindamycin"],
    ["Prophylaxis started 1 to 2 days before departure","Malarone"],
    ["Repeat the blood smear every 12 to 24 hours, three times","Negative smear with malaria still suspected"],
    ["First line for toxoplasmosis","Pyrimethamine plus sulfadiazine"]
  ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m17", value:{title:"M17 Summary Tables", tables:[
 {title:"The four Plasmodium species and the need for radical cure", head:["Species","Hypnozoites","Radical cure needed","First-line treatment"], rows:[
   ["P. falciparum","No","No","Artemether-lumefantrine or Malarone"],
   ["P. vivax","Yes","Yes","Chloroquine plus primaquine"],
   ["P. ovale","Yes","Yes","Chloroquine plus primaquine"],
   ["P. malariae","No","No","Chloroquine or hydroxychloroquine"],
   ["P. knowlesi","No","No","Chloroquine or hydroxychloroquine"]
 ]},
 {title:"Antimalarial drugs by the stage they attack", head:["Class","What it kills","When it is used","Examples"], rows:[
   ["Blood schizonticides","Schizonts inside red cells","Acute attack","Chloroquine, mefloquine, quinine"],
   ["Tissue schizonticides","Liver forms including hypnozoites","Radical cure","Primaquine, tafenoquine"],
   ["Gametocides","Gametocytes in blood","To block transmission","Primaquine, artemisinins"],
   ["Prophylactic drugs","Between erythrocytic and exo-erythrocytic stage","Before and during travel","Chloroquine, Malarone, doxycycline"],
   ["Sporontocides","Development in the mosquito","Transmission control","Primaquine, chloroguanide"]
 ]},
 {title:"The five antimalarial classes", head:["Class","Representative drugs"], rows:[
   ["Quinolines and related","Chloroquine, amodiaquine, quinine, quinidine, mefloquine, primaquine, tafenoquine"],
   ["Folate antagonists","Pyrimethamine, proguanil, Fansidar"],
   ["Artemisinins","Artesunate, artemether, dihydroartemisinin"],
   ["Antimicrobials","Doxycycline, tetracycline, clindamycin, azithromycin"],
   ["Other agents","Atovaquone, lumefantrine, halofantrine, piperaquine"]
 ]},
 {title:"Chloroquine at a glance", head:["Feature","Detail"], rows:[
   ["Mechanism","Blocks heme polymerization so toxic heme accumulates and lyses parasite and red cell"],
   ["Absorption","Rapid and almost complete, peak in about 3 hours"],
   ["Volume of distribution","100 to 1000 L/kg, released slowly from tissues"],
   ["Resistance","PfCRT transporter mutation reduces drug entry"],
   ["Short-term toxicity","Pruritus, nausea, headache, visual blurring"],
   ["Long-term toxicity","Irreversible ototoxicity, retinopathy, myopathy, peripheral neuropathy"],
   ["Interaction","Inhibits CYP2D6"]
 ]},
 {title:"Quinine and quinidine", head:["Feature","Detail"], rows:[
   ["Current place","Severe disease only, after parenteral artesunate"],
   ["Peak plasma level","1 to 3 hours"],
   ["Half-life","18 hours in a patient with malaria"],
   ["Combination","With doxycycline or clindamycin to shorten the course to 3 days"],
   ["Cinchonism","Tinnitus, headache, nausea, dizziness, flushing, visual disturbance"],
   ["Other toxicity","Severe hypotension with rapid intravenous infusion, hypoglycemia, blackwater fever"],
   ["Prophylaxis","Not used, because of the adverse effects"]
 ]},
 {title:"Mefloquine, primaquine and tafenoquine", head:["Drug","Key point","Half-life","Main caution"], rows:[
   ["Mefloquine","Weekly prophylaxis, negative enantiomer gives the CNS effects","20 days","Neuropsychiatric and cardiac effects; resistance at the Thai borders"],
   ["Primaquine","Radical cure of vivax and ovale","3 to 8 hours","Hemolysis in G6PD deficiency"],
   ["Tafenoquine","Longer-acting 8-aminoquinoline for radical cure","Long","G6PD status must be checked first"]
 ]},
 {title:"Malarone and the folate antagonists", head:["Agent","Components","Key point"], rows:[
   ["Malarone","Atovaquone plus proguanil","Started 1 to 2 days before and stopped 1 week after travel; absorption improved by fatty food"],
   ["Fansidar","Sulfadoxine 500 mg plus pyrimethamine 25 mg","Severe skin reactions from erythema multiforme to toxic epidermal necrolysis"],
   ["Pyrimethamine","Alone or with sulfadiazine","Selective inhibitor of plasmodial dihydrofolate reductase; first line in toxoplasmosis with sulfadiazine"],
   ["Proguanil","Alone or in Malarone","Mouth ulcer and alopecia; hypersensitivity is the commonest adverse effect of the class"]
 ]},
 {title:"Artemisinins and artemisinin-based combination therapy", head:["Feature","Detail"], rows:[
   ["Mechanism","Heme iron cleaves the peroxide bridge, generating free radicals that alkylate and oxidize parasite macromolecules"],
   ["Half-lives","Artesunate and dihydroartemisinin 30 to 60 minutes, artemether 2 to 3 hours"],
   ["Why combined","A fast-acting cleared drug paired with a slowly eliminated partner shortens treatment to 3 to 5 days"],
   ["Alone","About 7 days of treatment and a higher relapse rate"],
   ["Not for","First trimester of pregnancy and children of 5 kg or less"],
   ["Withdrawn combination","Amodiaquine plus artesunate, for adverse effects"]
 ]},
 {title:"Antimalarial chemoprophylaxis", head:["Drug","Start","Stop","Note"], rows:[
   ["Chloroquine","1 to 2 weeks before","4 weeks after","Weekly dosing; sensitive areas only"],
   ["Mefloquine","2 weeks before","4 weeks after","Weekly dosing; neuropsychiatric caution"],
   ["Malarone","1 to 2 days before","1 week after","Daily; the most expensive option"],
   ["Doxycycline","1 to 2 days before","4 weeks after","Daily; photosensitivity"],
   ["Primaquine","1 to 2 days before","7 days after","Only where vivax and ovale are common; needs G6PD check"]
 ]},
 {title:"Treatment of amebiasis (Table No. 8)", head:["Presentation","Drugs and regimens"], rows:[
   ["Asymptomatic intestinal infection","Diloxanide furoate 500 mg three times daily for 10 days, or iodoquinol 650 mg three times daily for 21 days, or paromomycin 10 mg/kg three times daily for 7 days"],
   ["Intestinal infection with symptoms","Metronidazole 750 mg three times daily or 500 mg intravenously every 6 hours for 10 days, or tinidazole 2 g once daily for 3 days, each with a luminal amebicide"],
   ["Hepatic abscess and extraintestinal disease","Metronidazole 750 mg three times daily for 10 days or tinidazole 2 g once daily for 5 days, with a luminal amebicide"],
   ["Alternative for liver abscess","Dehydroemetine or emetine 1 mg/kg subcutaneously or intramuscularly for 8 to 10 days, then chloroquine 500 mg twice daily for 2 days and 500 mg daily for 21 days"],
   ["Alternative antibiotics","Tetracycline 250 mg three times daily for 10 days, or erythromycin 500 mg four times daily for 10 days"]
 ]},
 {title:"The luminal amebicides compared", head:["Drug","Class","Key point","Caution"], rows:[
   ["Paromomycin","Aminoglycoside","Not absorbed from the gut; safe in pregnancy","No effect on extraintestinal disease"],
   ["Diloxanide furoate","Dichloroacetamide","Luminal only","Flatulence is common"],
   ["Iodoquinol","Halogenated hydroxyquinoline","Taken with meals","Contraindicated in iodine intolerance; caution in optic neuropathy, renal, thyroid and non-amebic hepatic disease"]
 ]},
 {title:"Metronidazole at a glance", head:["Feature","Detail"], rows:[
   ["Place in therapy","Drug of choice for extraluminal amebiasis; kills the trophozoite but not the cyst"],
   ["Peak plasma concentration","1 to 3 hours"],
   ["Common adverse effects","Nausea, headache, dry mouth, metallic taste"],
   ["Rare adverse effects","Pancreatitis and central nervous system toxicity"],
   ["Alcohol","Disulfiram-like reaction"],
   ["Pregnancy","Avoided; give paromomycin instead"]
 ]},
 {title:"African trypanosomiasis (Table No. 9)", head:["Subspecies and stage","Treatment"], rows:[
   ["T. b. gambiense, early","Fexinidazole, replacing pentamidine"],
   ["T. b. gambiense, late with CNS involvement","Fexinidazole, or eflornithine with nifurtimox"],
   ["T. b. rhodesiense, early","Suramin"],
   ["T. b. rhodesiense, late with CNS involvement","Melarsoprol"],
   ["T. cruzi (Chagas disease)","Nifurtimox or benznidazole"]
 ]},
 {title:"Antitrypanosomal drugs", head:["Drug","Route","Half-life or kinetics","Main toxicity"], rows:[
   ["Suramin","Intravenous","Elimination half-life 50 days","Does not cross the blood brain barrier; so early disease only"],
   ["Pentamidine","Intramuscular or intravenous","Tissue accumulation","Pancreatitis, hypoglycemia, hypotension"],
   ["Melarsoprol","Intravenous","CNS levels within 4 days","Reactive encephalopathy; extremely toxic, last resort"],
   ["Eflornithine","Intravenous","Half-life 3 hours","Inhibits ornithine decarboxylase; marrow suppression"],
   ["Nifurtimox","Oral","Half-life 3 hours","Gastrointestinal and neurologic effects"]
 ]},
 {title:"Leishmaniasis treatment", head:["Drug","Route and dose","Key point"], rows:[
   ["Sodium stibogluconate","20 mg/kg/day intravenously or intramuscularly for 20 days cutaneous, 28 days visceral and mucocutaneous","T wave change and QT prolongation; painful injections with sterile abscesses; efficacy diminished in parts of India"],
   ["Miltefosine","Oral","First effective oral drug for visceral leishmaniasis; vomiting and diarrhea, transient liver enzyme rise, nephrotoxicity"],
   ["Paromomycin","Topical, alone or with gentamicin","Good efficacy in cutaneous disease"],
   ["Amphotericin B","Intravenous, liposomal preparation preferred","Alternative for visceral disease"]
 ]},
 {title:"Other protozoal infections (Table No. 10)", head:["Infection","Treatment"], rows:[
   ["Giardiasis","Metronidazole, tinidazole or nitazoxanide"],
   ["Cryptosporidiosis","Nitazoxanide 500 mg twice daily for 3 days"],
   ["Trichomoniasis","Metronidazole or tinidazole"],
   ["Toxoplasmosis","Pyrimethamine plus sulfadiazine; alternative clindamycin plus pyrimethamine"],
   ["Balantidiasis","Tetracycline or metronidazole"],
   ["Babesiosis","Atovaquone plus azithromycin, or clindamycin plus quinine"]
 ]},
 {title:"Antimalarials in development", head:["Agent","What it is","Target or pairing"], rows:[
   ["Monoclonal antibodies","Human neutralizing antibodies","P. falciparum circumsporozoite protein"],
   ["Cipargamin (KAE 609)","Spiroindolone","Blood schizonticide against P. falciparum"],
   ["Ganaplacide","Imidazole piperazine","Blood stages, paired with lumefantrine"],
   ["Ferroquine","4-aminoquinoline","Paired with the artemisinin analogue artefenomel"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
