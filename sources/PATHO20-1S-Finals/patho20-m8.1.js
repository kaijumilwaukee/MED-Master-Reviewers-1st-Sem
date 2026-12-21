/* PATHO20 1st Sem Finals · M8.1 Infectious Diseases
   Source: our batch's trans (Dr. Terence Manuel, September 21, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", module:
{
  id: "m8.1",
  short: "M8.1 · Infectious Diseases",
  meta: "Module 8.1 · Dr. Terence Manuel · September 21, 2026",
  look: "vivid",
  sections: [
    {
      id: "m8.1-s1",
      title: "I. Infectious Diseases: The Global Burden",
      blocks: [
        {t:"note", label:"Source note", text:"This module is built from the Module 8.1 Infectious Diseases trans of Dr. Terence Manuel, September 21, 2026. Its reference is the notes from the discussion by Dr. Manuel. The trans legend is mapped to pills throughout: the brain icon becomes {MK}, the notepad icon becomes {OT}, the book icon becomes {BK} and the star becomes {HL}."},
        {t:"prose", text:"Infection is still a major health problem worldwide despite vaccines and antibiotics. The same organism kills different people in different places, so the first thing this module asks is **who dies of infection, and where**."},
        {t:"table", title:"Table · Where the deaths fall {MK}", head:["Setting","Who dies","Why"], rows:[
          ["**High-resource countries**, for example the United States","Deaths mainly in the elderly and the immunocompromised","The healthy adult population is protected by vaccines, clean water and antibiotics, so what is left is the population whose defences are worn down or suppressed"],
          ["**Low-resource countries**","**Children are most affected**, and account for the **majority of deaths**","**Inadequate medical care and malnutrition worsen impact**, and 6 of 10 leading causes of death are infectious diseases"]
        ]},
        {t:"key", label:"Terms you will need from the first page", items:[
          "**Virulence** is the **ability of a pathogen to cause disease**, and it is the microbe's half of the outcome",
          "**Tropism** is the preference or propensity of certain microbes to infect certain cells, and it is decided by **host receptors**",
          "A **toxin** is any bacterial substance contributing to illness, which is a deliberately wide definition",
          "**Zoonosis** means an infection passed from an animal to a human"
        ]}
      ]
    },
    {
      id: "m8.1-s2",
      title: "II. Microbial Entry: The Four Portals",
      blocks: [
        {t:"prose", text:"**Sources of pathogens** are **people, animals, insect vectors and the environment**. To establish infection, microbes must breach host barriers to gain entry. There are **four major routes of entry**: the **skin**, the **gastrointestinal tract**, the **respiratory tract** and the **urogenital tract**. Each barrier has its own defences, and each pathogen that uses that door has a way around them."},
        {t:"checks", label:"Mnemonic", title:"The four portals of entry", tone:"accent", style:"letters", items:[
          {t:"S · Skin", sub:"Breached by injury, bites, or Schistosoma's own enzymes"},
          {t:"G · Gastrointestinal tract", sub:"Entered by the fecal-oral route"},
          {t:"R · Respiratory tract", sub:"Entered by inhalation of droplets and particles"},
          {t:"U · Urogenital tract", sub:"Entered by ascent through the urethra"}
        ]},
        {t:"table", title:"Table · Each portal, its defences and how microbes get past {MK}", head:["Portal","Host defences","How pathogens get in"], rows:[
          ["**Skin**","Intact skin is a strong barrier, through **low pH**, **antimicrobial fatty acids** and **defensins**","**Infections usually follow injury**. Entry is by **insect or animal bites**, and Schistosoma penetrates intact skin via proteolytic enzymes"],
          ["**Gastrointestinal tract**","**Gastric acid**, **mucus**, **IgA**, **defensins**, **peristalsis** and **normal flora**","Pathogens are resistant to acid or enzymes, or they **exploit weakened defenses**"],
          ["**Respiratory tract**","**Mucociliary clearance** and **phagocytosis by alveolar macrophages**","Viruses such as **influenza invade respiratory epithelium**, toxins such as that of **Bordetella pertussis impair cilia**, and Mycobacterium tuberculosis survives intracellularly in macrophages"],
          ["**Urogenital tract**","Normal urine has low bacterial counts and is **flushed during micturition**; in the vagina **Lactobacilli produce lactic acid**, giving a **low pH barrier**","Pathogens **ascend via the urethra**, with **E. coli most common**"]
        ]},
        {t:"key", label:"Risk factors worth memorising {MK}", items:[
          "**Respiratory infection**: **smoking**, **influenza**, **mechanical ventilation**, **cystic fibrosis** and **immunodeficiency**",
          "**Urinary infection**: obstruction or urinary reflux, **female anatomy**, and loss of protection post-menopause, which gives **increased susceptibility**"
        ]},
        {t:"note", label:"Terms defined", text:"Defensins are small antimicrobial peptides made by epithelium and neutrophils. Mucociliary clearance is the upward sweep of the airway mucus blanket by cilia. Micturition is urination. A proteolytic enzyme digests protein, which is how Schistosoma cercariae open a path through unbroken skin."}
      ]
    },
    {
      id: "m8.1-s3",
      title: "III. Spread and Dissemination of Microbes",
      blocks: [
        {t:"prose", text:"Once inside, **some microbes remain localized** while **others spread to distant sites**. The route taken decides what the patient looks like, because bloodstream spread is what turns a local infection into a systemic illness."},
        {t:"table", title:"Table · The major routes of dissemination {MK}", head:["Route","Detail"], rows:[
          ["**Bloodstream**","The **most common and most efficient** route. It **leads to sepsis**, with fever, hypotension, coagulopathy and organ failure"],
          ["**Lymphatic spread**","The lymphatics **drain into blood**, so lymphatic spread ends in the bloodstream anyway"],
          ["**Contiguous spread**","**Direct tissue invasion** from the original site into the tissue next to it"],
          ["**Axonal transport to the CNS**","Used by **rabies and herpesviruses**, which travel up the nerve rather than through the blood"]
        ]},
        {t:"note", label:"Terms defined", text:"Sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection. Coagulopathy is a disorder of clotting, which in sepsis means consumption of clotting factors and bleeding alongside microthrombi. Axonal transport is the motor-driven movement of cargo along a nerve fibre, which rabies virus hijacks to reach the brain without ever entering the blood."}
      ]
    },
    {
      id: "m8.1-s4",
      title: "IV. Release and Transmission of Microbes",
      blocks: [
        {t:"prose", text:"Microbes use exit strategies to spread to new hosts. Release may be brief, during flares, or prolonged, as chronic or asymptomatic shedding. The person who sheds without symptoms is the reason transmission chains persist."},
        {t:"flow", title:"The four major transmission routes", nodes:[
          {t:"1. Respiratory", sub:"Aerosolized droplets and particles"},
          {t:"2. Fecal-oral", sub:"Stool-contaminated food and water"},
          {t:"3. Sexual", sub:"Intimate or mucosal contact"},
          {t:"4. Vertical", sub:"Mother to child"}
        ]},
        {t:"table", title:"Table · Each route and its named examples {MK}", head:["Route","How it works","Named examples"], rows:[
          ["**1. Respiratory**","Spread via **aerosolized droplets or particles**","**Short-range, 3 feet or less: influenza virus.** **Long-range: Mycobacterium tuberculosis**"],
          ["**2. Fecal-oral**","**Stool-contaminated food or water**","Hepatitis A, Hepatitis E, Poliovirus, Rotavirus, Vibrio cholerae, Shigella, Salmonella. Helminths shed eggs in stool, which hatch and penetrate the next host's skin"],
          ["**3. Sexual**","**Requires intimate or mucosal contact**","**Viruses: HSV, HIV, HPV.** Bacteria: Treponema pallidum, Neisseria gonorrhoeae. **Protozoa: Trichomonas vaginalis.** Arthropods: Phthirus pubis, the lice"],
          ["**4. Vertical, mother to child**","Across the placenta, at birth, or after birth","**Placental-fetal: rubella, causing congenital defects.** During birth: gonococcal and chlamydial conjunctivitis. Postnatal through breast milk: CMV, HIV, HBV"]
        ]},
        {t:"key", label:"Other transmission routes", items:[
          "**Saliva**: viruses from salivary glands or oropharynx, for example **Epstein-Barr virus (EBV)**",
          "**Arthropod vectors**: **protozoa via blood meals**, for example **malaria**",
          "Zoonoses, animal to human, by direct contact or bites, through **animal products**, or **vector-borne**"
        ]},
        {t:"note", label:"Why the distance matters", text:"The **short-range against long-range** contrast in the respiratory route is the whole basis of isolation practice. Droplet spread over **3 feet or less**, as with **influenza**, is contained by a surgical mask and distance. Airborne spread over long range, as with **Mycobacterium tuberculosis**, needs a respirator and negative-pressure ventilation, because the particle stays suspended and travels."}
      ]
    },
    {
      id: "m8.1-s5",
      title: "V. Host-Pathogen Interactions",
      blocks: [
        {t:"prose", text:"The outcome of infection depends on microbial virulence, the ability of the pathogen to cause disease, and on the host immune response. Host defenses are the barriers plus innate and adaptive immunity, and **microbes evolve mechanisms to overcome defenses**. The interaction may clear the infection, or it may cause tissue damage, and those two outcomes are not mutually exclusive."},
        {t:"flow", title:"The two inputs and the two outcomes", nodes:[
          {t:"Microbial virulence", sub:"Adhesion, invasion, toxins, immune evasion"},
          {t:"Host immune response", sub:"Barriers plus innate and adaptive immunity"},
          {t:"Outcome A: infection cleared", sub:"The usual result in an intact host"},
          {t:"Outcome B: tissue damage", sub:"From the microbe, from the immune response, or from both"}
        ]}
      ]
    },
    {
      id: "m8.1-s6",
      title: "VI. Immune Evasion by Microbes",
      blocks: [
        {t:"prose", text:"The trans lists **nine mechanisms of immune evasion**, and each one is best learned as a defence and the trick that defeats it."},
        {t:"table", title:"Table · The nine mechanisms of immune evasion {MK}", head:["Mechanism","How it works","Examples"], rows:[
          ["**1. Antigenic variation**","**Antibodies block adhesion, opsonization and complement** once microbes enter, so microbes **change coats** and present **new surface antigens**. Initially the microbes are dealt with, but not once they change surface antigens","**Borrelia** and **trypanosomes**. **Influenza: drift against shift.** SARS-CoV-2 and S. pneumoniae mutations can rearrange surface antigens"],
          ["**2. Resistance to antimicrobial peptides**","Microbes change surface charge and hydrophobicity, **secrete inactivating proteins**, and export peptides via pumps","**Shigella spp., S. aureus, Candida spp.**"],
          ["**3. Resistance to killing by phagocytes**","A capsule blocks phagocytosis by neutrophils, **Protein A** does the same for one organism, and others are **phagocytosed but not destroyed** and **can manipulate phagocytosis**","Capsule: S. pneumoniae, N. meningitidis, H. influenzae. **Protein A: S. aureus.** Intracellular survival: Mycobacteria, Listeria, Cryptococcus, Leishmania, Trypanosoma, Toxoplasma"],
          ["4. Evasion of apoptosis and host cell metabolism","Viruses produce proteins that block apoptosis, and intracellular microbes **modulate autophagy to evade degradation**","**Viruses, bacteria, fungi and protozoa** that live inside cells"],
          ["5. Resistance to cytokine, chemokine and complement defense","**Viruses interfere with interferon function**","Described in detail below"],
          ["**6. Evasion of T-cell recognition**","**T-cells recognize antigens via MHC molecules**, so interfering with MHC hides the infected cell","**Used by DNA viruses: HSV, CMV, EBV**"],
          ["**7. Immunoregulatory mechanisms**","**T-cell exhaustion**, the **loss of potency over time**","**Chronic HIV, HCV, HBV**"],
          ["**8. Latent infection**","The virus **lies low** with **few or no viral genes expressed**","**HSV, VZV (Varicella-zoster virus), EBV**"],
          ["**9. Infection of immune cells**","**Some pathogens directly target immune cells**","**HIV infects and destroys CD4 positive T-cells**, leading to **severe immunodeficiency**"]
        ]},
        {t:"key", label:"How viruses defeat interferon, step by step {MK}", items:[
          "Interferon (IFN) sends signals to the body for release of antiviral peptides or proteins, so a virus that blocks it blinds the first line of antiviral defence",
          "Soluble type I and type II IFN receptor homologues act as decoys: the peptide released by the virus is a decoy that mops up interferon before it reaches a real receptor",
          "**Inhibit JAK/STAT signaling**, which is needed for the interferon to complete its action",
          "Block PKR (dsRNA-dependent protein kinase), which is a **requirement for antiviral peptide release**"
        ]},
        {t:"table", title:"Table · MHC class and the T cell it serves {MK}", head:["MHC class","T cell it presents to"], rows:[
          ["**Class I**","**CD8 Cytotoxic Lymphocytes (CTLs)**"],
          ["**Class II**","**CD4 helper T-cells**"]
        ]},
        {t:"ai", title:"See AI explanation: why T-cell exhaustion exists at all", items:[
          {t:"p", text:"The facts below are from the trans. The short account of why a normal brake becomes a liability is added by Claude."},
          {t:"h", text:"What the trans says"},
          {t:"p", text:"T-cell exhaustion is a normal process but is taken advantage of by viruses. If a virus is chronically present, there is T-cell exhaustion. The normal mechanisms misinterpret the virus as a normal part of the body due to prolonged exposure. It is mediated by the PD-1 pathway, an immune checkpoint receptor, and PD-1 normally maintains tolerance but drives exhaustion in chronic infection."},
          {t:"h", text:"Why the body built this brake"},
          {t:"p", text:"A T cell that keeps firing indefinitely destroys the tissue it is defending. The immune system therefore reads persistent antigen as evidence that the target is self, and dials the response down through checkpoint receptors such as PD-1. That rule works perfectly for self antigens, which are indeed permanent. A chronic virus simply satisfies the same rule, so the brake is applied to an enemy that never leaves."},
          {t:"h", text:"Why this matters clinically"},
          {t:"p", text:"The same PD-1 pathway is the target of checkpoint inhibitor cancer drugs, which release exhausted T cells back onto the tumour. The mechanism a chronic virus exploits is therefore the mechanism oncology now blocks on purpose."}
        ]},
        {t:"key", label:"Latency in one line", items:[
          "**Viruses avoid immunity by entering latency**, where few or no viral genes are expressed so they **remain hidden** from T cells that have nothing to see",
          "**Later reactivation is possible**, **during acute stress or immunosuppression**"
        ]},
        {t:"note", label:"Terms defined", text:"Antigenic drift is the slow accumulation of point mutations in influenza surface proteins, while antigenic shift is the abrupt reassortment of whole gene segments between strains, which is what produces pandemics. Opsonization is the coating of a microbe with antibody or complement so phagocytes can grip it. Autophagy is the cell's own self-digestion pathway, which some intracellular microbes redirect instead of being destroyed by it. An immune checkpoint receptor is an inhibitory receptor that switches a T cell off."}
      ]
    },
    {
      id: "m8.1-s7",
      title: "VII. Injurious Effects of Host Immunity",
      blocks: [
        {t:"prose", text:"The host immune response itself can cause tissue damage. This is the counterpart of the previous section: there the microbe did the harm, here the defence does. Four named examples carry the point."},
        {t:"table", title:"Table · When the defence is the disease {MK}", head:["Example","What the immune system does","The damage"], rows:[
          ["**TB granulomas**","Wall off the organism","They **contain bacilli but cause fibrosis**"],
          ["**HBV and HCV**","**T cells and NK cells kill hepatocytes**","The damage to the hepatocytes is not directly caused by the virus but by the immune response mediated by the T cells and NK cells"],
          ["**Rheumatic heart disease**","**Strep M protein antibodies cross-react with heart**","Valve damage, through **antigen mimicry**"],
          ["**Post-streptococcal glomerulonephritis**","**Immune complexes deposit in kidneys**","Glomerular injury"]
        ]},
        {t:"note", label:"Terms defined", text:"A granuloma is an organised collection of activated macrophages, often with giant cells, formed when an agent cannot be cleared. Antigen mimicry means a microbial antigen resembles a host antigen closely enough that antibodies raised against one attack the other. An immune complex is an antibody bound to its antigen, which can lodge in small vessels such as the glomerulus and fix complement there."}
      ]
    },
    {
      id: "m8.1-s8",
      title: "VIII. Inherited and Acquired Immunodeficiencies",
      blocks: [
        {t:"prose", text:"Inherited or acquired defects in innate or adaptive immunity lead to increased susceptibility to infection. Which organisms cause trouble depends precisely on which arm is missing, so each defect comes with its own list of organisms."},
        {t:"key", label:"Common acquired immunodeficiencies {MK}", items:[
          "**The most devastating worldwide is HIV/AIDS**",
          "Other acquired causes: **bone marrow suppression**, **immunosuppressive drugs**, and cancer therapy or stem cell transplant"
        ]},
        {t:"table", title:"Table · Rare inherited (primary) immunodeficiencies and their organisms {MK}", head:["Defect","What is missing","Organisms"], rows:[
          ["**Antibody deficiencies**, for example **X-linked agammaglobulinemia**","Absolute absence of immunoglobulin, leading to increased risk to be infected","**Increased S. pneumoniae, H. influenzae, S. aureus**, and some viral infections such as rotavirus and enteroviruses"],
          ["**Complement defects, early components 1 to 4**","The opsonising part of the cascade","**Encapsulated bacteria**"],
          ["Complement defects, late components 5 to 9, which is **the membrane attack pathway**","The lytic part of the cascade","**Neisseria spp.**"],
          ["**Neutrophil defects**","Phagocyte number or function","**S. aureus, Gram-negatives, fungi**"]
        ]},
        {t:"ai", title:"See AI explanation: why each defect picks its own organisms", items:[
          {t:"p", text:"The pairings above are from the trans. The reasoning that makes them predictable rather than memorised is added by Claude."},
          {t:"h", text:"Antibody loss and encapsulated organisms"},
          {t:"p", text:"A polysaccharide capsule is slippery and resists direct phagocyte grip, so the only way to clear an encapsulated organism is to coat it with antibody and complement first. Remove antibody and S. pneumoniae, H. influenzae and S. aureus become the organisms that get through, which is exactly the list given for X-linked agammaglobulinemia."},
          {t:"h", text:"Early against late complement"},
          {t:"p", text:"Early components 1 to 4 generate C3b, the opsonin, so losing them reproduces the antibody-deficiency picture of encapsulated bacteria. Late components 5 to 9 build the membrane attack complex, a pore. Neisseria has a thin cell wall and is one of the few organisms killed mainly by that pore rather than by phagocytosis, which is why late complement defects give recurrent Neisseria infection specifically."},
          {t:"h", text:"Neutrophil defects"},
          {t:"p", text:"Neutrophils are the cells that finish off pyogenic bacteria and fungi, so their loss gives S. aureus, Gram-negative rods and fungi, which is the list in the table."}
        ]}
      ]
    },
    {
      id: "m8.1-s9",
      title: "IX. Host Damage by Microbes, and Mechanisms of Viral Injury",
      blocks: [
        {t:"prose", text:"Microbes damage the host in three ways: by **direct cell effects**, by toxin and enzyme release, and through the **host immune response**."},
        {t:"table", title:"Table · The three mechanisms of host damage {MK}", head:["Mechanism","Detail"], rows:[
          ["**Direct cell effects**","Contact or entry leads to cell death, and microbes may **alter metabolism or proliferation**, with **possible transformation and malignancies**"],
          ["**Toxin and enzyme release**","Kill cells at a distance, by releasing toxins locally that cause systemic effects. They also **degrade tissue components** and **damage blood vessels**"],
          ["**Host immune response**","Directed at the invader but causing additional tissue damage"]
        ]},
        {t:"head", text:"Mechanisms of viral injury"},
        {t:"prose", text:"Viruses damage host cells by entry and replication. Which cell a virus can enter at all is decided by **tropism**, the preference or propensity of certain microbes to infect certain cells, which is **based on host receptors**."},
        {t:"table", title:"Table · Virus to receptor {MK}", head:["Virus","Receptor it binds"], rows:[
          ["**HIV gp120**","**CD4 plus CXCR4 or CCR5**"],
          ["**EBV**","**CR2 or CD21**"],
          ["**SARS-CoV-2**","**ACE2 receptor**"]
        ]},
        {t:"key", label:"Direct cytopathic effects", items:[
          "**Block host DNA, RNA or protein synthesis**",
          "Release **toxic proteins or enzymes**",
          "**Poliovirus inactivates cap-binding protein**, which shuts down host translation",
          "Viral protein overload causes ER stress, then apoptosis"
        ]},
        {t:"key", label:"Antiviral immune responses and transformation", items:[
          "**CTLs kill virus-infected cells**, and can also cause tissue injury, which is the same double edge seen in hepatitis",
          "**Transformation of infected cells**: oncogenic viruses express viral oncogenes, and viral proteins inactivate tumor suppressors"
        ]},
        {t:"note", label:"Terms defined", text:"A cytopathic effect is visible damage to a cell caused by a virus. Cap-binding protein is the translation initiation factor that recognises the cap at the start of a host messenger RNA, so inactivating it stops host protein synthesis while the virus uses a cap-independent route of its own. ER stress is the accumulation of unfolded protein in the endoplasmic reticulum, which triggers apoptosis when it cannot be resolved."}
      ]
    },
    {
      id: "m8.1-s10",
      title: "X. Mechanisms of Bacterial Injury",
      blocks: [
        {t:"prose", text:"Bacterial damage depends on adhesion, invasion and toxins, and virulence genes encode these properties, which is **how virulent the strain is**."},
        {t:"case", label:"Question", prompt:"Two closely related Salmonella strains, one causes typhoid fever and the other self-limited enteritis. Why?", text:"Because **virulence genes** differ even between **closely related strains**. **Salmonella enterica** gives **typhoid fever against self-limited enteritis** depending on strain, and Salmonella typhi causes severe diarrhea, while non-typhoidal Salmonella will only cause mild diarrhea. They are related strains but virulence is not the same."},
        {t:"key", label:"How virulence genes move between bacteria {MK}", items:[
          "**Plasmids and bacteriophages transmit genes**",
          "Bacteriophages insert into bacteria, and they contain DNA that modifies the effects of bacteria to make them more virulent",
          "Genes carried this way include the toxins of cholera, diphtheria and botulism",
          "They also include **antibiotic resistance**, for example **vancomycin** resistance"
        ]},
        {t:"head", text:"Biofilm"},
        {t:"table", title:"Table · Biofilm {MK}", head:["Item","Detail"], rows:[
          ["**What it is**","**Bacteria in viscous extracellular substances**, made of **polysaccharides, proteins and DNA**"],
          ["**What it does**","**Adhere to host tissues and devices**"],
          ["**Why it raises virulence**","It **protects from immune mechanisms** and **increases antimicrobial resistance**"],
          ["**Where it matters**","**Bacterial endocarditis**, artificial joint (prosthetic device) infections, and respiratory infections in cystic fibrosis"]
        ]},
        {t:"head", text:"Bacterial adherence to host cells"},
        {t:"prose", text:"Adhesion resists mechanical removal and is the first step in entry. Two tools do it: **adhesins**, which are **surface proteins**, and **pili**, which are **filamentous adhesins**."},
        {t:"table", title:"Table · Adhesins and pili {MK}", head:["Tool","How it works","Example"], rows:[
          ["**Adhesins (surface proteins)**","**Bind host cells or ECM**","S. pyogenes uses protein F plus teichoic acid to bind fibronectin"],
          ["**Pili (filamentous adhesins)**","A **stalk plus a variable tip fibrilli** gives **tissue specificity**","E. coli in the bladder binds D-mannosylated receptors, while E. coli in the kidney binds galabiose glycosphingolipids"],
          ["**Pili as an immune target**","Pili are a **target of antibodies**","**N. gonorrhoeae varies pili to evade immunity**"]
        ]},
        {t:"head", text:"Intracellular bacteria"},
        {t:"key", label:"Why go inside a cell at all", items:[
          "Growth inside cells escapes antibodies and complement, and facilitates spread",
          "M. tuberculosis uses opsonin receptors (C3b) plus non-opsonic macrophage receptors to get in",
          "S. enterica and Shigella spp. use a type III secretion system: **needlelike structures bind host cells**, then proteins form pores and inject bacterial proteins, causing **cytoskeleton rearrangement** and **entry**"
        ]},
        {t:"table", title:"Table · Surviving once inside {MK}", head:["Organism","Strategy"], rows:[
          ["**Shigella spp. and E. coli**","Inhibit host protein synthesis, replicate, and lyse the host cell within hours"],
          ["Most organisms","**Most are killed in the phagolysosome**, which is the normal outcome"],
          ["**M. tuberculosis**","**Blocks phagosome-lysosome fusion**, then proliferates in macrophages and spreads to lymph nodes and distant sites"],
          ["**Listeria monocytogenes**","Listeriolysin O plus phospholipases degrade the phagosome membrane, so it **escapes to the cytoplasm**. In the cytoplasm it modifies host actin cytoskeleton for direct spread to neighboring cells, so it can **transfer to other cells to infect directly** and it is **impossible for antibodies to catch them**"]
        ]},
        {t:"head", text:"Bacterial toxins"},
        {t:"table", title:"Table · Endotoxin against exotoxin {MK}", head:["Type","What it is"], rows:[
          ["**Endotoxin**","**Gram-negative cell wall (LPS)**"],
          ["**Exotoxin**","**Secreted bacterial protein**"]
        ]},
        {t:"key", label:"When toxins act", items:[
          "**Independent of infection**, as in **S. aureus food poisoning**: the toxin can form outside the body, but once ingested will exert pathologic effect",
          "**During infection**, as with **V. cholerae in the intestine**, where toxins are produced inside the body"
        ]},
        {t:"note", label:"Terms defined", text:"ECM is extracellular matrix, the scaffold of protein outside cells, of which fibronectin is a component. Teichoic acid is a Gram-positive cell wall polymer. A type III secretion system is a syringe-like apparatus that injects bacterial proteins straight into a host cell. The phagolysosome is the fused phagosome and lysosome in which an ingested microbe is normally digested. Listeriolysin O is a pore-forming toxin that punches a hole in that compartment."}
      ]
    },
    {
      id: "m8.1-s11",
      title: "XI. Protozoal Infections: Overview",
      blocks: [
        {t:"prose", text:"**Protozoa are unicellular eukaryotes.** Transmission is by insect vectors or the fecal-oral route, and the **main sites are blood and intestine**. Diagnosis is by microscopic exam of blood smears or lesions, and by molecular methods."},
        {t:"table", title:"Table No. 1 · Selected human protozoal diseases {MK}", head:["Location","Species","Disease"], rows:[
          ["**Luminal or epithelial**","**Entamoeba histolytica**","**Amoebic dysentery; liver abscess**"],
          ["Luminal or epithelial","**Balantidium coli**","**Colitis**"],
          ["Luminal or epithelial","**Giardia duodenalis**","**Diarrheal disease, malabsorption**"],
          ["Luminal or epithelial","**Cystoisospora belli** and **Cryptosporidium spp.**","**Chronic enterocolitis or malabsorption or both**"],
          ["Luminal or epithelial","**Trichomonas vaginalis**","**Urethritis, vaginitis**"],
          ["**Central nervous system**","**Naegleria fowleri**","**Meningoencephalitis**"],
          ["Central nervous system","**Acanthamoeba spp.**","**Meningoencephalitis or ophthalmitis**"],
          ["**Bloodstream**","**Plasmodium spp.**","**Malaria**"],
          ["Bloodstream","**Babesia spp.**","**Babesiosis**"],
          ["Bloodstream","**Trypanosoma spp.**","**African sleeping sickness**"],
          ["**Intracellular**","**Trypanosoma cruzi**","**Chagas disease**"],
          ["Intracellular","**Leishmania donovani**","**Kala-azar**"],
          ["Intracellular","**Leishmania spp.**","**Cutaneous and mucocutaneous leishmaniasis**"],
          ["Intracellular","**Toxoplasma gondii**","**Toxoplasmosis**"]
        ]},
        {t:"note", label:"How to use this table", text:"The table is organised by **location**, not by organism, because location is what the clinical presentation gives you. A patient with **dysentery** sends you to the luminal row, a patient with **meningoencephalitis** after swimming in fresh water sends you to **Naegleria fowleri**, and a febrile traveller sends you to the bloodstream rows."}
      ]
    },
    {
      id: "m8.1-s12",
      title: "XII. Malaria",
      blocks: [
        {t:"prose", text:"Malaria is caused by Plasmodium, an intracellular parasite. The species are P. falciparum, P. vivax, P. ovale, P. knowlesi and P. malariae."},
        {t:"table", title:"Table · Malaria at a glance {MK}", head:["Item","Detail"], rows:[
          ["**Transmission**","**Female Anopheles mosquitoes**, and also **blood transfusion or contaminated needles**. Infection from blood transfusion is not common nowadays due to the advent of blood screening prior to transfusion"],
          ["**Symptoms**","**Fever, chills, headache, myalgia, fatigue**, with or without **nausea, vomiting, diarrhea**"],
          ["**Severe disease**","**Renal failure, seizures, confusion, coma**"],
          ["**Prevention**","**RTS, S/AS01 vaccine**"],
          ["**Definitive host**","**Mosquito**, where **sexual maturation also occurs**"],
          ["**Intermediate host**","**Humans**"]
        ]},
        {t:"flow", title:"Pathogenesis, step by step", nodes:[
          {t:"1. Sporozoites in the mosquito", sub:"The infectious stage, in female Anopheles salivary glands"},
          {t:"2. Mosquito bite", sub:"Sporozoites enter blood and invade hepatocytes"},
          {t:"3. Liver multiplication", sub:"Up to 30,000 merozoites per cell; the exoerythrocytic stage is asymptomatic"},
          {t:"4. Rupture of hepatocytes", sub:"P. falciparum at 8 to 12 weeks; P. vivax and P. ovale form latent hypnozoites causing relapses"},
          {t:"5. Merozoites invade RBCs", sub:"They bind glycophorin, which carries sialic acid residues"},
          {t:"6. Inside the RBC", sub:"Trophozoite with a single chromatin mass, then schizont with multiple chromatin masses, making new merozoites"},
          {t:"7. RBC lysis", sub:"Releases merozoites, giving paroxysmal fever, chills and rigors via cytokines such as TNF"},
          {t:"8. Gametocytes", sub:"Some parasites become gametocytes, taken up by the mosquito, and the cycle continues"}
        ]},
        {t:"key", label:"Why the fever has a period {MK}", items:[
          "Periodicity of fever is 24 to 72 hours and varies by species",
          "Different species vary in their fever periodicity because the timing of RBC lysis differs, as each species has a propensity to infect different types of RBCs",
          "Some of them have the propensity to infect younger RBCs, some of them older, while P. falciparum is able to infect all"
        ]},
        {t:"table", title:"Table · Features of P. falciparum that increase pathogenicity {MK}", head:["Feature","Consequence"], rows:[
          ["**Infects RBCs of all ages**","No reservoir of uninfectable red cells, so parasitaemia can climb far higher"],
          ["**Rosetting and sequestration of infected RBCs**","**Blocked blood flow**. PfEMP1, Plasmodium falciparum erythrocyte membrane protein 1, forms knobs on RBCs and binds endothelial ligands, which leads to decreased tissue perfusion, then ischemia and cerebral malaria"],
          ["**GPI-linked proteins from infected RBCs**","**Cytokine release**, giving **increased fever and tissue damage**, and increased endothelial receptor expression, which worsens sequestration"]
        ]},
        {t:"head", text:"Host resistance to Plasmodium"},
        {t:"prose", text:"**Resistance can be intrinsic or acquired.** **Intrinsic resistance is by inherited RBC alterations**, which are mutations with heterozygous advantage that are pathogenic in homozygotes. This is the classic example of balanced polymorphism in human genetics."},
        {t:"table", title:"Table · The four inherited red cell alterations {MK}", head:["Alteration","Example","How it protects"], rows:[
          ["**1. Point mutations in globin genes**","**HbS, HbC**","RBCs with HbS and HbC tend to sickle at low oxygen levels, causing a tendency for them to be sequestered by the spleen, which decreases RBC survival"],
          ["**2. Globin deficiencies**","**Alpha-thalassemia and beta-thalassemia**","Defective globin chains mean RBCs tend to be sequestered by the spleen, giving **decreased RBC survival**"],
          ["**3. Enzyme defects**","**G6PD deficiency**","The parasite cannot cope with the oxidant stress of a G6PD deficient cell"],
          ["**4. Membrane defects**","**Absence of DARC, band 3, spectrin**","P. vivax enters the RBC via the Duffy antigen, and most West Africans lack Duffy, so they are resistant"]
        ]},
        {t:"figure", slot:"m8.1-f1", label:"Figure No. 1", caption:"Giemsa-stained peripheral blood smear, which permits identification of the asexual stages in infected red cells.", describes:"A photomicrograph of a blue-stained blood film in which several cells contain clusters of small dark parasite dots."},
        {t:"key", label:"Diagnostic tests for malaria {MK}", items:[
          "Giemsa-stained peripheral blood smear permits identification of asexual stages in infected red cells",
          "The **asexual stages are trophozoites and schizonts**",
          "For staining, we have thick and thin smears for the identification and quantification of malaria",
          "Immunochromatographic antigen detection is rapid, but must be confirmed by smear",
          "PCR and molecular assays are more sensitive, useful for confirmation of species, and important for therapy"
        ]},
        {t:"note", label:"Terms defined", text:"A sporozoite is the stage injected by the mosquito, a merozoite the stage that invades red cells, and a gametocyte the sexual stage taken back up by the mosquito. A hypnozoite is a dormant liver form, unique to P. vivax and P. ovale, which is why only those two relapse. Glycophorin is the sialic acid rich surface protein of the red cell used as a docking point. Sequestration is the sticking of infected red cells to vessel walls so they never reach the spleen."}
      ]
    },
    {
      id: "m8.1-s13",
      title: "XIII. Babesiosis",
      blocks: [
        {t:"table", title:"Table · Babesiosis at a glance {MK}", head:["Item","Detail"], rows:[
          ["**Causative agents**","**Babesia microti, B. divergens**, and also **B. duncani, B. venatorum**"],
          ["**Transmission**","**Tick-borne**"],
          ["**Vectors**","Ixodes scapularis (deer tick), Ixodes ricinus (sheep tick), Ixodes pacificus, Ixodes persulcatus"],
          ["**Reservoir**","**White-footed mouse**, with **persistent low parasitemia**"],
          ["**Transfusion risk**","**B. microti survives in refrigerated blood**, so **donor screening** is needed"],
          ["**Severity**","**Mostly asymptomatic or flu-like**, but severe or fatal in debilitated or splenectomized patients"]
        ]},
        {t:"figure", slot:"m8.1-f2", label:"Figure No. 2", caption:"Babesia microti life cycle, showing the tick, the mouse reservoir and the two ways a human becomes infected.", describes:"A CDC life cycle diagram with red and blue arrow loops linking a tick, a mouse, a human figure and a blood transfusion bag, with numbered stages around the ring."},
        {t:"figure", slot:"m8.1-f3", label:"Figure No. 3", caption:"Erythrocytes with Babesia, including the distinctive Maltese cross form.", describes:"A photomicrograph of pale blue red cells, several containing small purple ring forms and one containing four parasites arranged as a cross."},
        {t:"key", label:"Morphology {MK}", items:[
          "On a **blood smear** the organisms resemble P. falciparum ring stages but have no hemozoin pigment",
          "**Maltese cross tetrads are diagnostic**",
          "**Parasitemia in B. microti**: 1 percent in mild cases, and up to 30 percent in splenectomized patients"
        ]},
        {t:"note", label:"Why the spleen decides the outcome", text:"The spleen filters and removes parasitised red cells. Without it, there is nothing to clear infected cells, which is why **parasitemia rises to 30 percent** and why the trans says disease is severe or fatal in debilitated or splenectomized patients. The same organ explains the protective sickle and thalassemia mutations in malaria, where **sequestration by the spleen** is what cuts the parasite's supply of host cells."}
      ]
    },
    {
      id: "m8.1-s14",
      title: "XIV. Leishmaniasis",
      blocks: [
        {t:"prose", text:"Leishmaniasis is a chronic inflammatory disease of skin, mucous membranes and viscera, caused by **obligate intracellular kinetoplastid protozoa**. Transmission is by the bite of infected sandflies, and it is endemic in the Middle East, South Asia, Africa and Latin America. **Pathogenesis is worsened by impaired T-cell function**, and **diagnosis is by culture, PCR and histology**."},
        {t:"table", title:"Table · The two forms of the parasite {MK}", head:["Form","Where it lives"], rows:[
          ["**Promastigote**","**Develops extracellularly in the sandfly**"],
          ["**Amastigote**","**Multiplies in host macrophages**"]
        ]},
        {t:"flow", title:"Transmission cycle", nodes:[
          {t:"Sandfly bites an infected human or animal", sub:"It ingests macrophages carrying amastigotes"},
          {t:"In the sandfly", sub:"Amastigotes become promastigotes, multiply, and migrate to the salivary gland"},
          {t:"In the human", sub:"Promastigotes are injected with saliva and phagocytosed by macrophages, then transform to amastigotes"},
          {t:"Inside the macrophage", sub:"Amastigotes proliferate, macrophages die, and the parasite spreads to new cells"}
        ]},
        {t:"prose", text:"Spread depends on the Leishmania species plus the host, and that is what determines disease extent. The same genus therefore produces four very different diseases."},
        {t:"figure", slot:"m8.1-f4", label:"Figure No. 4", caption:"Leishmania spp. life cycle, with the sandfly stages on the left and the human stages on the right.", describes:"A CDC two-column life cycle diagram linking a sandfly taking a blood meal to a human figure, with numbered boxes showing promastigotes becoming amastigotes inside macrophages."},
        {t:"table", title:"Table · The four clinical forms of leishmaniasis {MK}", head:["Form","Clinical picture","Microscopy"], rows:[
          ["**Visceral leishmaniasis (kala-azar)**","The most serious form, fatal if untreated. Parasites invade macrophages in the MPS. **Hepatosplenomegaly, lymphadenopathy, pancytopenia, fever, weight loss.** Complications: liver fibrosis, immune complex GN, secondary infections, hemorrhage. **Skin hyperpigmentation in South Asians**","Parasitised macrophages throughout the mononuclear phagocyte system"],
          ["**Cutaneous leishmaniasis**","**The most common form.** **Localized disease with ulcers on exposed skin.** The lesion starts as a papule, then becomes a shallow, slowly expanding ulcer with heaped-up borders","**Granulomatous inflammation, many giant cells, few parasites**"],
          ["**Mucocutaneous leishmaniasis**","Moist, ulcerating or non-ulcerating lesions in nasopharyngeal areas, which are **progressive, destructive and disfiguring**","**Parasite-containing macrophages plus lymphocytes and plasma cells**"],
          ["**Diffuse cutaneous leishmaniasis**","Starts as a single nodule, then spreads until the body is covered by nodular lesions","**Aggregates of foamy macrophages stuffed with Leishmania**"]
        ]},
        {t:"figure", slot:"m8.1-f5", label:"Figure No. 5", caption:"Giemsa stain of a tissue macrophage packed with Leishmania donovani parasites.", describes:"A high-power photomicrograph of a single large purple-stained macrophage whose cytoplasm is filled with dozens of small dark round amastigotes."},
        {t:"ai", title:"See AI explanation: why few parasites in one form and many in another", items:[
          {t:"p", text:"The microscopic findings above are from the trans. The link between them and T-cell function is added by Claude."},
          {t:"h", text:"The pattern in the table"},
          {t:"p", text:"Cutaneous leishmaniasis shows granulomatous inflammation with many giant cells and few parasites. Diffuse cutaneous leishmaniasis shows foamy macrophages stuffed with organisms and little organised inflammation."},
          {t:"h", text:"What that difference means"},
          {t:"p", text:"A granuloma with giant cells is the footprint of an effective T-cell response: the macrophage has been activated and is killing, so organisms are hard to find. Foamy macrophages crammed with parasites mean the macrophage was never activated, so the organism multiplies freely inside it. The trans states that pathogenesis is worsened by impaired T-cell function, and these two slides are the two ends of that statement."},
          {t:"h", text:"Why this matters"},
          {t:"p", text:"Parasite burden on the slide is therefore a readout of host immunity, not of how long the patient has been infected. The same logic separates tuberculoid from lepromatous leprosy."}
        ]},
        {t:"note", label:"Terms defined", text:"Kinetoplastid protozoa carry a kinetoplast, a mass of mitochondrial DNA at the base of the flagellum, and the group includes Leishmania and Trypanosoma. MPS is the mononuclear phagocyte system, the network of macrophages in liver, spleen, lymph node and marrow. Pancytopenia is a fall in all three blood cell lines. Immune complex GN is glomerulonephritis caused by antigen-antibody complexes deposited in the glomerulus."}
      ]
    },
    {
      id: "m8.1-s15",
      title: "XV. African Trypanosomiasis",
      blocks: [
        {t:"table", title:"Table · The two subspecies {MK}", head:["Subspecies","Where","Transmission","Course"], rows:[
          ["**T. b. rhodesiense**","**East and Southern Africa**","**Zoonotic**","**Acute and virulent**"],
          ["**T. b. gambiense**","**West and Central Africa**","**Human-to-human**","**Chronic**"]
        ]},
        {t:"key", label:"Vector and diagnosis {MK}", items:[
          "The vector is the tsetse fly (Glossina spp.), which **transmits extracellular trypomastigotes**",
          "Diagnosis is by blood smear and lymph node or chancre exam",
          "**CSF check is essential for CNS involvement**"
        ]},
        {t:"figure", slot:"m8.1-f6", label:"Figure No. 6", caption:"Slender bloodstream parasites of African trypanosomiasis among the red cells.", describes:"A photomicrograph of a pink blood film in which one elongated dark-staining flagellate parasite lies between the red cells."},
        {t:"flow", title:"Pathogenesis: the wave cycle", nodes:[
          {t:"1. VSG coat", sub:"Parasites are covered by Variant Surface Glycoprotein (VSG)"},
          {t:"2. Antibody response", sub:"The host makes antibodies and clears most parasites, giving a fever spike"},
          {t:"3. Switch", sub:"Some parasites switch VSG and escape the immune response, and a new clone multiplies"},
          {t:"4. Repeat", sub:"The cycle repeats, giving waves of fever and eventual CNS invasion"}
        ]},
        {t:"figure", slot:"m8.1-f7", label:"Figure No. 7", caption:"T. b. brucei and T. b. gambiense life cycle, with the tsetse fly stages and the mammalian stages.", describes:"A CDC life cycle diagram with red and blue loops connecting a tsetse fly, a human figure and a cow, with numbered stages around the ring."},
        {t:"note", label:"Why the fever comes in waves", text:"The fever chart of African trypanosomiasis is the clinical trace of **antigenic variation**, the first evasion mechanism listed earlier in this module. Each antibody response clears the dominant clone, which gives a **fever spike** as organisms are destroyed, and each surviving **VSG switch** variant then expands unopposed. The patient's temperature chart is therefore a record of successive parasite clones, not of successive infections."}
      ]
    },
    {
      id: "m8.1-s16",
      title: "XVI. Chagas Disease",
      blocks: [
        {t:"table", title:"Table · Chagas disease at a glance {MK}", head:["Item","Detail"], rows:[
          ["**Cause**","**Trypanosoma cruzi**, an **intracellular kinetoplastid protozoan**"],
          ["**Vector**","**Triatomine kissing bugs**, where **parasites enter via damaged skin or mucosa**"],
          ["**Reservoirs**","**Cats, dogs, rodents**"],
          ["**Other transmission**","**Congenital, contaminated food, blood transfusion, organ transplant**"],
          ["**Site of entry**","**Transient erythematous nodule**"],
          ["**Diagnosis**","Blood smear in acute disease, serology in chronic disease"],
          ["**Target organ**","**Heart**, and it is a **major cause of sudden death**"]
        ]},
        {t:"key", label:"Pathogenesis {MK}", items:[
          "Surface glycoproteins interact with laminin, fibronectin, collagen, cytokeratin and other ECM proteins, giving **cell adhesion and invasion**",
          "Phagolysosome exposure is required for amastigote development, so this parasite needs the compartment others escape",
          "**Intracellular stage**: parasites reproduce as rounded amastigotes, develop flagella, lyse host cells, enter the bloodstream, and penetrate smooth, skeletal and heart muscle",
          "Immune evasion is by expression of complement regulatory proteins"
        ]},
        {t:"table", title:"Table · Acute against chronic Chagas disease {MK}", head:["Phase","Clinical","Morphology"], rows:[
          ["**Acute**","**Usually mild**, with **cardiac damage from myocardial invasion plus inflammation**. Rarely there is high parasitemia, fever, progressive cardiac dilation or failure, often with generalized lymphadenopathy or splenomegaly","**Diffuse myocarditis.** Amastigote clusters form pseudocysts in myocardial fibers. Focal necrosis plus dense acute interstitial inflammation. **Often associated with 4-chamber cardiac dilation**"],
          ["**Chronic**, in 20 to 30 percent, 5 to 15 years later","Persistent parasites give ongoing myocardial inflammation, and autoimmunity gives myocardial and nerve damage. **Complications: dilated cardiomyopathy, arrhythmias, megacolon, megaesophagus**","**Dilated, enlarged heart.** **Myocardial necrosis plus interstitial fibrosis.** LV apex thinning or aneurysmal dilation. End-stage Chagas cardiomyopathy may require transplant, which can also occur in the acute stage"]
        ]},
        {t:"figure", slot:"m8.1-f8", label:"Figure No. 8", caption:"Trypanosoma cruzi life cycle, with the triatomine bug stages and the mammalian stages.", describes:"A CDC life cycle diagram with numbered stages linking a triatomine bug, a human figure and animal reservoirs, showing amastigotes transforming into trypomastigotes."},
        {t:"note", label:"Why megacolon and megaesophagus belong here", text:"The chronic phase damages **nerve** as well as muscle: the trans states that **autoimmunity gives myocardial and nerve damage**. Destruction of the myenteric plexus of the gut leaves the segment unable to relax and propel, so the lumen above it dilates. **Megacolon** and **megaesophagus** are therefore the gastrointestinal counterpart of the dilated, failing heart, produced by the same process in a different organ."}
      ]
    },
    {
      id: "m8.1-s17",
      title: "XVII. Toxoplasmosis",
      blocks: [
        {t:"prose", text:"Toxoplasmosis is caused by Toxoplasma gondii, a ubiquitous protozoan. Most people who carry it never know, which is exactly why it matters in pregnancy and in immunosuppression."},
        {t:"table", title:"Table · Transmission and course {MK}", head:["Route or feature","Detail"], rows:[
          ["**Ingestion of tissue cysts**","In **undercooked pork, lamb, venison, shellfish**"],
          ["**Oocysts**","From **contaminated water, soil, cat litter**"],
          ["**Vertical transmission**","Through **active maternal infection during pregnancy**"],
          ["**Usual course**","**Usually asymptomatic**, because the **immune system controls infection**"],
          ["**Symptomatic minority**","Less than 10 percent get ocular disease or a mononucleosis-like illness"],
          ["**Persistence**","**Infection persists in latent form**"]
        ]},
        {t:"key", label:"Pathogenesis {MK}", items:[
          "The definitive host is the cat, which sheds unsporulated oocysts in feces that then **sporulate in the environment**",
          "Ingested oocysts release sporozoites, which invade intestinal epithelium and disseminate",
          "Life cycle in humans: sporozoites become tachyzoites, which localize in tissues, and **tachyzoites become bradyzoites**, which are **latent and reversible**"
        ]},
        {t:"figure", slot:"m8.1-f9", label:"Figure No. 9", caption:"Photograph of a bradyzoite, the latent tissue form, arrowed within a thin-walled cyst.", describes:"A high-power pink histology field in which a single large round cyst packed with small pale organisms lies among muscle fibres, with a black arrow pointing to it."},
        {t:"table", title:"Table · Morphology and diagnosis {MK}", head:["Item","Detail"], rows:[
          ["**Where the cysts sit**","**Skeletal muscle, myocardium, viscera, brain and eyes**"],
          ["**What the cyst looks like**","Thin wall, containing crescent-shaped bradyzoites of 1.5 by 7 micrometres"],
          ["**Host reaction**","Intact cysts may persist lifelong with no inflammation"],
          ["**Diagnosis, usual**","**Serology**"],
          ["**Diagnosis, biopsy**","Cysts or tachyzoites on PAS, Giemsa or H&E"],
          ["**Diagnosis, molecular**","PCR on blood or CSF, which is sensitive and less invasive"]
        ]},
        {t:"key", label:"Congenital toxoplasmosis {MK}", items:[
          "**Fetal death or abortion**",
          "**If the fetus survives**: **hydrocephalus, microcephaly, cerebral calcifications, neurocognitive deficits, chorioretinitis**"
        ]},
        {t:"note", label:"Terms defined", text:"A tachyzoite is the rapidly dividing invasive form, and a bradyzoite the slowly dividing latent form inside a tissue cyst; the trans notes the change is latent and reversible, which is why immunosuppression reactivates old infection. An oocyst is the environmentally resistant form shed by the cat, and it must sporulate outside the body before it is infectious. Chorioretinitis is inflammation of the choroid and retina."}
      ]
    },
    {
      id: "m8.1-s18",
      title: "XVIII. Metazoal Infections: Overview",
      blocks: [
        {t:"prose", text:"Metazoa are multicellular, eukaryotic organisms with organ systems. Transmission is by ingestion of undercooked meat, by skin invasion, or by insect bites. The sites involved are intestine, skin, lung, liver, muscle, blood vessels and lymphatics, and diagnosis is by microscopic identification of larvae or ova in excretions or tissues, and by serology."},
        {t:"checks", label:"Mnemonic", title:"The eight metazoal infections in this module", tone:"accent", style:"letters", items:[
          {t:"S · Strongyloidiasis", sub:"Autoinfection and hyperinfection"},
          {t:"A · Ascariasis", sub:"The lung stage and Loeffler syndrome"},
          {t:"E · Enterobiasis", sub:"Pinworm and pruritus ani"},
          {t:"C · Cysticercosis and hydatid disease", sub:"The tapeworms"},
          {t:"T · Trichinellosis", sub:"Muscle encystment"},
          {t:"S · Schistosomiasis", sub:"Pipestem fibrosis and bladder disease"},
          {t:"L · Lymphatic filariasis", sub:"Elephantiasis"},
          {t:"O · Onchocerciasis", sub:"River blindness"}
        ]}
      ]
    },
    {
      id: "m8.1-s19",
      title: "XIX. Strongyloidiasis",
      blocks: [
        {t:"table", title:"Table · Strongyloidiasis at a glance {MK}", head:["Item","Detail"], rows:[
          ["**Cause**","**Strongyloides stercoralis**"],
          ["**Epidemiology**","**30 to 100 million cases**, in the **tropics and subtropics**"],
          ["**Cycle**","Larvae in soil penetrate skin, reach the lungs, are swallowed, and reach the small intestine, with **autoinfection possible**"],
          ["**Clinical**","**Usually asymptomatic**, but may cause **diarrhea, bloating, malabsorption**"],
          ["**Risk**","Immunocompromised patients on steroids, with HTLV-1, after transplant, or with lymphoma develop **hyperinfection**, which is **more burden** and is **fatal**"],
          ["**Complication**","**Sepsis from intestinal wall damage**"]
        ]},
        {t:"key", label:"Autoinfection, explained in the trans's own words {MK}", items:[
          "The infective stage, the filariform larvae, develops in the soil",
          "When excreted from the feces, the larva becomes rhabditiform larvae, which are non-infective",
          "In autoinfection, this process occurs inside the body, allowing filariform larvae to cause another round of infection",
          "That single shortcut is why this worm, alone among the intestinal nematodes here, can **multiply inside one host indefinitely**"
        ]},
        {t:"table", title:"Table · Morphology by burden {MK}", head:["Stage","What you see"], rows:[
          ["**Mild infection**","**Larvae in duodenal crypts**, with an **eosinophil-rich infiltrate plus mucosal edema**"],
          ["**Hyperinfection**","Larvae invade colonic submucosa, lymphatics, and blood vessels, with a **mononuclear infiltrate**. In heavy burden there are many adults, larvae, and eggs in the duodenum and ileum"],
          ["**Dissemination**","Worms at all stages may spread to skin and lungs, and **larvae or worms may appear in sputum**"]
        ]},
        {t:"figure", slot:"m8.1-f10", label:"Figure No. 10", caption:"All stages of maturation in a duodenal crypt biopsy, in hyperinfection.", describes:"A pink histology field of duodenal mucosa in which a long coiled worm lies within a crypt, surrounded by inflamed lamina propria."},
        {t:"note", label:"Why steroids are the classic trigger", text:"The trans lists **steroids, HTLV-1, transplant and lymphoma** as the risk factors for **hyperinfection**. All four suppress the cell-mediated response that normally keeps autoinfection in check. Because the larvae **invade colonic submucosa, lymphatics, and blood vessels**, they carry gut bacteria with them, which is why the named complication is **sepsis from intestinal wall damage** rather than a worm burden problem alone."}
      ]
    },
    {
      id: "m8.1-s20",
      title: "XX. Ascariasis",
      blocks: [
        {t:"table", title:"Table · Ascariasis at a glance {MK}", head:["Item","Detail"], rows:[
          ["**Cause**","**Ascaris lumbricoides** is the main species, and **A. suum** affects **pigs**"],
          ["**Transmission**","**Ingestion of eggs in soil or stool**"],
          ["**Adults**","**15 to 35 cm**, living **mainly in the jejunum**"],
          ["**Egg output**","Each female releases about 200,000 eggs per day in stool"],
          ["**Diagnosis**","Intestinal: stool exam for eggs, or identification of adult worms, passed or coughed up"]
        ]},
        {t:"flow", title:"Life cycle", nodes:[
          {t:"1. Eggs", sub:"Become larvae in the small intestine"},
          {t:"2. Penetrate mucosa", sub:"Travel via blood and lymph"},
          {t:"3. Lungs", sub:"Mature over 10 to 14 days"},
          {t:"4. Coughed up and swallowed", sub:"Return to the intestine as adults"}
        ]},
        {t:"prose", text:"Ascaris is one of the very few parasites to have a lung stage, together with hookworms, Strongyloides and others. That detour through the lung is what gives it a respiratory presentation that has nothing to do with the gut."},
        {t:"table", title:"Table · Clinical presentation {MK}", head:["Phase","Findings"], rows:[
          ["**Overall**","**Symptoms are mostly asymptomatic**"],
          ["**Pulmonary phase**","**Loeffler syndrome**, an **eosinophilic pneumonitis caused by Ascariasis**"],
          ["**Intestinal phase, light**","**Often silent**"],
          ["**Intestinal phase, heavy**","**Abdominal pain, anorexia, nausea, vomiting, malnutrition**"],
          ["**Complications**","**Obstruction** and **biliary tree migration**, which may sometimes cause complete obstruction of the GIT"]
        ]},
        {t:"note", label:"Terms defined", text:"Loeffler syndrome is transient pulmonary infiltrates with blood eosinophilia, caused here by larvae passing through the lung. Biliary tree migration means an adult worm crawling into the common bile duct, which can obstruct it."}
      ]
    },
    {
      id: "m8.1-s21",
      title: "XXI. Enterobiasis (Pinworm)",
      blocks: [
        {t:"table", title:"Table · Enterobiasis at a glance {MK}", head:["Item","Detail"], rows:[
          ["**Cause**","**Enterobius vermicularis**"],
          ["**Epidemiology**","**Worldwide**, and it is the **most common helminthic infection**"],
          ["**Transmission**","Ingestion of eggs from perianal skin, stool, environment and bed linens, and it is **easily transmitted to other people**"],
          ["**Most affected**","**Children 5 to 10 years old**"]
        ]},
        {t:"key", label:"Life cycle {MK}", items:[
          "Eggs hatch in the small intestine, and adults live in the cecum and appendix",
          "Females migrate out of the anus at night and deposit eggs on skin, causing irritation and itching during night time, which is pruritus ani",
          "Eggs mature and become infectious in about 6 hours"
        ]},
        {t:"table", title:"Table · Clinical features and diagnosis {MK}", head:["Item","Detail"], rows:[
          ["**Usual picture**","**Most are asymptomatic**"],
          ["**Main symptom**","**Perianal itching, pruritus ani, from local inflammation**"],
          ["**Heavy burden**","**Abdominal pain, nausea, vomiting**"],
          ["**Rare**","**Vulvovaginitis** and **rectal prolapse**, which is the **most severe**"],
          ["**Diagnosis**","Microscopic exam of tape, the Scotch tape method, or the pinworm paddle test, which **collects eggs or worms from perianal skin**"],
          ["**Egg appearance**","**Elongated oval, flattened on one side**"]
        ]},
        {t:"note", label:"Why the tape test and not a stool exam", text:"The female deposits her eggs on **perianal skin** at night, not into the stool, so a routine stool examination usually misses them. Pressing adhesive tape against the perianal skin first thing in the morning, before washing, lifts the eggs directly from where they were laid. The same nocturnal migration explains why the itch is worst at night and why **bed linens** transmit the infection."}
      ]
    },
    {
      id: "m8.1-s22",
      title: "XXII. Cysticercosis and Hydatid Disease: The Tapeworms",
      blocks: [
        {t:"table", title:"Table · The two parasites and their diseases {MK}", head:["Parasite","Disease"], rows:[
          ["**Taenia solium**","**Cysticercosis**"],
          ["**Echinococcus granulosus**","**Hydatid disease**"]
        ]},
        {t:"prose", text:"The **cause is ingestion of tapeworm eggs**, after which **larvae develop in organs and produce inflammation**. The life cycle has a definitive host and an intermediate host, and which one the human happens to be decides which disease the human gets."},
        {t:"key", label:"Structure of a tapeworm {MK}", items:[
          "A **scolex**, which is the **head**",
          "A **neck**",
          "**Multiple proglottids**, each containing **male plus female organs**",
          "**Scolex and proglottids are used for identification or differentiation**"
        ]},
        {t:"table", title:"Table · Taenia solium: the two routes of human infection {MK}", head:["Route","What happens","Outcome"], rows:[
          ["1. Ingestion of larval cysticerci in undercooked pork","The larvae attach to the intestine and mature to adult tapeworms of several meters","**Mild abdominal symptoms.** It **completes the life cycle, with no cysticercosis.** This is the sexual stage, because the life cycle is complete and the endpoint is maturation"],
          ["**2. Ingestion of eggs through fecal contamination**","Eggs become oncospheres, penetrate the gut, and spread via blood, then form cysticerci in many organs, which is cysticercosis","Neurocysticercosis gives seizures, increased ICP and neurologic symptoms. No adult worms form in this route, so it is the **asexual stage**, and it is **more severe because it affects the CNS**"]
        ]},
        {t:"key", label:"Other tapeworms {MK}", items:[
          "Taenia saginata from beef and Diphyllobothrium latum from fish: these parasites live only in the gut, with no cysticerci in humans",
          "**Hydatid disease, Echinococcus spp.**: ingestion of eggs leads to larval cysts in organs",
          "E. granulosus: definitive host is the dog, intermediate host is sheep",
          "E. multilocularis: definitive host is the fox, intermediate host is rodents",
          "**Humans are accidental intermediate hosts**, with only the asexual stage, by accidental ingestion of eggs only"
        ]},
        {t:"table", title:"Table · Morphology of the two cysts {MK}", head:["Disease","Where","What the cyst looks like"], rows:[
          ["**Cysticercosis (T. solium)**","**Brain, muscle, skin, heart**","**Grape-sized, opalescent, containing a scolex with hooklets.** They calcify when degenerated, so they become visible on imaging"],
          ["**Hydatid disease (E. granulosus)**","Usually in the liver, also lung, bone, brain","Large cysts with a laminated wall, surrounded by a fibrous capsule. They may form daughter cysts and hydatid sand inside"]
        ]},
        {t:"figure", slot:"m8.1-f11", label:"Figure No. 11", caption:"Cysticercosis in the skin, showing the cyst with its invaginated scolex beneath the epidermis.", describes:"A low-power histology section of skin in which a rounded cyst containing a coiled pale structure sits in the dermis beneath a thin surface layer."},
        {t:"ai", title:"See AI explanation: why eating pork and eating eggs give opposite diseases", items:[
          {t:"p", text:"The two routes above are from the trans. The reason they diverge is added by Claude."},
          {t:"h", text:"The rule"},
          {t:"p", text:"A tapeworm becomes an adult only in its definitive host, and forms tissue cysts only in its intermediate host. For Taenia solium, the human is the definitive host and the pig is the intermediate host."},
          {t:"h", text:"Route 1, eating pork"},
          {t:"p", text:"Undercooked pork carries cysticerci, the larval stage from the intermediate host. Swallowing them puts the parasite exactly where it belongs in a definitive host, so it attaches to the intestine and matures to an adult worm. The patient carries a long worm but has no tissue cysts."},
          {t:"h", text:"Route 2, swallowing eggs"},
          {t:"p", text:"Eggs are what the intermediate host is supposed to swallow. When a human swallows them, the human takes the pig's place: the oncospheres cross the gut wall and lodge in tissue as cysticerci. The parasite is in a dead end and never matures, which is why the trans says no adult worms form in this route. The disease is worse precisely because the organism is in the wrong host and ends up in the brain."},
          {t:"h", text:"The practical consequence"},
          {t:"p", text:"A person with an adult worm sheds eggs, so the dangerous route 2 infection can be acquired from a route 1 carrier, including oneself."}
        ]},
        {t:"note", label:"Terms defined", text:"An oncosphere is the first larval stage that hatches from a tapeworm egg and bores through the gut wall. A proglottid is one segment of the tapeworm body, each a complete reproductive unit. Hydatid sand is the sediment of protoscolices lying free inside a hydatid cyst. Opalescent means milky and faintly iridescent."}
      ]
    },
    {
      id: "m8.1-s23",
      title: "XXIII. Trichinellosis",
      blocks: [
        {t:"table", title:"Table · Trichinellosis at a glance {MK}", head:["Item","Detail"], rows:[
          ["**Cause**","**T. spiralis, T. nativa, T. britovi**"],
          ["**Transmission**","**Eating undercooked meat: pork, boar, horse, bear**"],
          ["**Reservoir cycle**","Animals infected by eating rats or raw meat products"],
          ["**Where the cycle ends**","It begins in the human intestine and ends in muscle, so **humans are a dead-end host**"]
        ]},
        {t:"figure", slot:"m8.1-f12", label:"Figure No. 12", caption:"Trichinellosis, with coiled larvae encysted within skeletal muscle fibres.", describes:"A pink histology field of skeletal muscle in which several oval capsules each containing a coiled larva lie between the fibres."},
        {t:"key", label:"Pathogenesis {MK}", items:[
          "Larvae mature in the gut, then maturation produces new larvae that penetrate tissues",
          "They spread hematogenously and invade skeletal muscle due to abundance of blood vessels",
          "**Clinical: fever, myalgias, eosinophilia, periorbital edema**, and in severe cases heart, lung and brain involvement",
          "Muscle stage: larvae enlarge inside muscle cells, giving loss of striations, capsule formation and new vessels, and they **may persist for years, then calcify**"
        ]},
        {t:"table", title:"Table · Morphology {MK}", head:["Item","Detail"], rows:[
          ["**Preferred sites**","Encysts in striated skeletal muscles with rich blood supply: the **diaphragm, extraocular, laryngeal, deltoid, gastrocnemius and intercostal** muscles"],
          ["**Larvae**","**Coiled, about 1 mm, inside intracellular vacuoles**"],
          ["**Host response**","Surrounded by new blood vessels and an eosinophil-rich mononuclear infiltrate"],
          ["**Outcome**","The greatest reaction is around dying larvae, giving calcification and scars, which are often diagnostic"]
        ]},
        {t:"note", label:"Why periorbital edema", text:"The **extraocular muscles** are among the preferred sites listed in the trans, and they lie in loose orbital tissue that swells easily. Larval invasion there, with its **eosinophil-rich** inflammatory response, produces the **periorbital edema** that is the classic bedside clue, alongside **fever, myalgias and eosinophilia**."}
      ]
    },
    {
      id: "m8.1-s24",
      title: "XXIV. Schistosomiasis",
      blocks: [
        {t:"table", title:"Table · The species and what they damage {MK}", head:["Species","Where","Target and disease"], rows:[
          ["**S. mansoni**","**Latin America, Africa, Middle East**","Liver and gut, leading to cirrhosis, which is a **major cause of death**"],
          ["**S. japonicum and S. mekongi**","**East Asia**","**Liver and gut, leading to cirrhosis**"],
          ["**S. haematobium**","**Africa**","**Bladder**, giving **hematuria, obstructive uropathy, carcinoma**"]
        ]},
        {t:"key", label:"Transmission and clinical disease {MK}", items:[
          "Transmission is through freshwater snails in slow-moving rivers, lakes and irrigation ditches",
          "Acute disease is a severe febrile illness about 2 months post-infection",
          "Chronic disease is severe hepatic fibrosis, cirrhosis and bladder disease"
        ]},
        {t:"flow", title:"Pathogenesis", nodes:[
          {t:"1. Cercariae", sub:"Released from freshwater snails, they swim and penetrate human skin via proteolytic enzymes, with minimal skin reaction"},
          {t:"2. Migration", sub:"Adult male-female worms reach the hepatic vessels"},
          {t:"3. Settlement", sub:"In the portal or pelvic veins"},
          {t:"4. Egg production", sub:"Females lay hundreds to thousands per day, and eggs secrete proteases causing local inflammation"},
          {t:"5. Egg excretion", sub:"Through the intestine in S. mansoni and S. japonicum, so eggs appear in stool; through the bladder in S. haematobium, so eggs appear in urine"}
        ]},
        {t:"figure", slot:"m8.1-f13", label:"Figure No. 13", caption:"Pipestem fibrosis of the liver due to chronic Schistosoma japonicum infection.", describes:"A gross photograph of a cut liver surface, dark brown and studded with irregular white bands of dense fibrous tissue tracking through the parenchyma."},
        {t:"key", label:"Morphology of the liver in S. mansoni and S. japonicum {MK}", items:[
          "Eggs lodge in gut and liver and produce granulomas",
          "**Darkened liver**",
          "**Progression to pipestem fibrosis**",
          "**Complications: portal hypertension, splenomegaly, esophageal varices, ascites**"
        ]},
        {t:"figure", slot:"m8.1-f14", label:"Figure No. 14", caption:"Schistosoma haematobium infection in the bladder, shown as the gross and low-power view in A and the high power view in B.", describes:"A two-panel histology figure, the left showing bladder wall with an egg in the lamina propria marked by an arrow, the right a dense inflammatory infiltrate with an egg at its centre."},
        {t:"note", label:"Why the damage is done by eggs, not worms", text:"The adult worms themselves are tolerated: the trans notes that skin penetration causes **minimal skin reaction**. The pathology begins when **eggs secrete proteases causing local inflammation** and lodge in tissue, where they provoke **granulomas**. Everything that follows, **pipestem fibrosis**, **portal hypertension**, **esophageal varices** and in the bladder **carcinoma**, is a consequence of the granulomatous response to trapped eggs."}
      ]
    },
    {
      id: "m8.1-s25",
      title: "XXV. Lymphatic Filariasis (Elephantiasis)",
      blocks: [
        {t:"table", title:"Table · Lymphatic filariasis at a glance {MK}", head:["Item","Detail"], rows:[
          ["**Cause**","**Mosquito-borne nematodes**: **Wuchereria bancrofti**, which is about 90 percent of cases, and Brugia malayi and B. timori"],
          ["**Endemic areas**","**Latin America, Sub-Saharan Africa, Southeast Asia**"],
          ["**Clinical spectrum**","**Asymptomatic microfilaremia**, **recurrent lymphadenitis**, chronic lymphatic obstruction leading to elephantiasis with limb or scrotal swelling, and **tropical pulmonary eosinophilia**"]
        ]},
        {t:"figure", slot:"m8.1-f15", label:"Figure No. 15", caption:"Elephantiasis, with gross chronic swelling and thickened, verrucous skin of the lower limb and foot.", describes:"A clinical photograph of a grossly swollen lower leg and foot with thickened, deeply creased and roughened grey-brown skin."},
        {t:"key", label:"Pathogenesis {MK}", items:[
          "Cycle: mosquito, then larvae, then adults in lymphatics, then microfilariae in blood",
          "Immune evasion is by proteases, antioxidants and host-mimic molecules, and **Wolbachia bacteria aid survival**",
          "Damage: adults plus Th1 granulomas cause lymphatic obstruction, giving elephantiasis",
          "Microfilariae hypersensitivity in the lungs gives tropical pulmonary eosinophilia, mediated by **IL-4, IL-5, IgE and eosinophils**"
        ]},
        {t:"table", title:"Table · Morphology {MK}", head:["Site","Finding"], rows:[
          ["**Limbs, scrotum, penis, vulva**","**Chronic lymphedema leading to elephantiasis**"],
          ["**Skin**","**Dermal lymphatic dilation, lymphocytic infiltrates, fibrosis, hyperkeratosis**"]
        ]},
        {t:"note", label:"Why Wolbachia matters in treatment", text:"**Wolbachia bacteria aid survival** of the worm, which makes them a drug target in their own right: killing the endosymbiont with an antibiotic sterilises and eventually kills the filaria. It also explains part of the inflammatory reaction when worms die, since bacterial products are released alongside worm antigen."}
      ]
    },
    {
      id: "m8.1-s26",
      title: "XXVI. Onchocerciasis (River Blindness)",
      blocks: [
        {t:"table", title:"Table · Onchocerciasis at a glance {MK}", head:["Item","Detail"], rows:[
          ["**Cause**","**Onchocerca volvulus**, a **filarial nematode**"],
          ["**Vector**","**Black fly**, which is endemic in Africa, South America and Yemen, near fast-flowing rivers"],
          ["**Adult worms**","**Form subcutaneous nodules, the onchocercoma**"],
          ["**Microfilariae**","Migrate to skin and eyes, causing inflammation, then dermatitis, keratitis and blindness"],
          ["**Treatment**","Ivermectin, which kills immature worms but not adults, so it is repeated every 3 to 6 months"]
        ]},
        {t:"figure", slot:"m8.1-f16", label:"Figure No. 16", caption:"Microfilaria-laden gravid female of Onchocerca volvulus in a subcutaneous fibrous nodule. {BK}", describes:"A low-power histology section showing a coiled worm in cross section within a thick pale fibrous capsule, its interior filled with developing microfilariae."},
        {t:"table", title:"Table · Morphology by site {MK}", head:["Site","Finding"], rows:[
          ["**Skin**","**Chronic itchy dermatitis**, with leopard, lizard or elephant skin: depigmentation, scaling, hyperkeratosis, dermal fibrosis"],
          ["**Nodule**","Onchocercoma is a fibrous capsule with adult worms plus a mixed inflammatory infiltrate"],
          ["**Eye, early**","**Punctate keratitis**, which is **fluffy corneal opacities from degenerating microfilariae**"],
          ["**Eye, late**","**Sclerosing keratitis, giving corneal opacity and blindness**"],
          ["**Eye, other**","**Iridocyclitis, glaucoma, choroid and retinal atrophy**"]
        ]},
        {t:"note", label:"Why the drug schedule looks odd", text:"**Ivermectin kills immature worms, not adults**, so a single course clears microfilariae from skin and eye but leaves the adult female in her nodule producing more. Treatment is therefore **repeated every 3 to 6 months** for as long as the adults live, which is why mass drug administration programmes run for years rather than weeks."}
      ]
    },
    {
      id: "m8.1-s27",
      title: "XXVII. Final Review",
      blocks: [
        {t:"table", title:"Grid 1 · Parasite to vector or source", head:["Parasite","Vector or source"], rows:[
          ["**Plasmodium spp.**","**Female Anopheles mosquitoes**"],
          ["**Babesia spp.**","**Ixodes ticks**, with the **white-footed mouse** as reservoir"],
          ["**Leishmania spp.**","**Sandflies**"],
          ["**Trypanosoma brucei**","**Tsetse fly (Glossina spp.)**"],
          ["**Trypanosoma cruzi**","**Triatomine kissing bugs**"],
          ["**Toxoplasma gondii**","**Cat** as definitive host, plus **undercooked meat**"],
          ["**Schistosoma spp.**","**Freshwater snails**"],
          ["**Wuchereria bancrofti**","**Mosquito**"],
          ["**Onchocerca volvulus**","**Black fly**, near **fast-flowing rivers**"],
          ["**Trichinella spp.**","**Undercooked meat: pork, boar, horse, bear**"]
        ]},
        {t:"table", title:"Grid 2 · The diagnostic finding for each parasite", head:["Parasite","What clinches it"], rows:[
          ["**Plasmodium**","**Giemsa-stained peripheral blood smear** showing **trophozoites and schizonts**"],
          ["**Babesia**","**Maltese cross tetrads**, with **no hemozoin pigment**"],
          ["**Leishmania**","Macrophages **stuffed with amastigotes** on **Giemsa stain**"],
          ["**T. brucei**","**Blood smear**, plus **CSF check for CNS involvement**"],
          ["**T. cruzi**","Blood smear in acute disease, serology in chronic disease; **pseudocysts in myocardial fibers**"],
          ["**Toxoplasma gondii**","**Serology**, plus **thin-walled cysts with crescent-shaped bradyzoites**"],
          ["**Strongyloides**","**Larvae in duodenal crypts**, or **larvae in sputum** when disseminated"],
          ["**Enterobius**","**Scotch tape method**, with **eggs elongated oval, flattened on one side**"],
          ["**Taenia solium cysticercus**","**Grape-sized, opalescent, containing a scolex with hooklets**"],
          ["**Echinococcus granulosus**","Large cysts with a laminated wall, with **daughter cysts and hydatid sand**"],
          ["**Trichinella**","Coiled larvae of about 1 mm inside muscle, with **calcification and scars**"],
          ["**Schistosoma**","Eggs in stool for S. mansoni and S. japonicum, **eggs in urine** for **S. haematobium**"]
        ]},
        {t:"table", title:"Grid 3 · One organ, one parasite", head:["Organ damaged","Parasite","Lesion"], rows:[
          ["**Brain**","**Taenia solium**","**Neurocysticercosis with seizures and increased ICP**"],
          ["**Brain, in utero**","**Toxoplasma gondii**","**Hydrocephalus, microcephaly, cerebral calcifications, chorioretinitis**"],
          ["**Heart**","**Trypanosoma cruzi**","**Dilated cardiomyopathy, arrhythmias**, a **major cause of sudden death**"],
          ["**Liver**","**S. mansoni, S. japonicum**","**Pipestem fibrosis, portal hypertension, esophageal varices**"],
          ["**Liver**","**Echinococcus granulosus**","**Hydatid cyst**"],
          ["**Bladder**","**S. haematobium**","**Hematuria, obstructive uropathy, carcinoma**"],
          ["**Skeletal muscle**","**Trichinella spp.**","**Encystment with loss of striations and calcification**"],
          ["**Lymphatics**","**Wuchereria bancrofti**","**Elephantiasis**"],
          ["**Eye**","**Onchocerca volvulus**","**Punctate then sclerosing keratitis, and blindness**"],
          ["**Red cells**","**Plasmodium falciparum**","**Sequestration, ischemia and cerebral malaria**"]
        ]},
        {t:"table", title:"Grid 4 · The statements most likely to be asked verbatim", head:["Statement","Why it is tested"], rows:[
          ["The bloodstream is the most common and most efficient route of dissemination","The one route that converts local infection into sepsis"],
          ["Short-range droplet spread is influenza; long-range is Mycobacterium tuberculosis","The basis of isolation practice"],
          ["Class I MHC presents to CD8 CTLs, Class II to CD4 helper T-cells","A two-line fact that anchors immune evasion"],
          ["T-cell exhaustion is mediated by the PD-1 pathway","Named mechanism with a named receptor"],
          ["Early complement defects give encapsulated bacteria, late defects give Neisseria","The classic paired fact"],
          ["Endotoxin is Gram-negative LPS; exotoxin is secreted protein","The single cleanest toxin distinction"],
          ["Listeria escapes the phagosome using listeriolysin O and spreads by actin","Why antibodies cannot reach it"],
          ["P. falciparum infects RBCs of all ages","The single feature that makes it the lethal species"],
          ["P. vivax and P. ovale form hypnozoites, which cause relapses","The only two relapsing species"],
          ["P. vivax enters the RBC via the Duffy antigen, so Duffy-negative West Africans are resistant","Genetics meeting parasitology"],
          ["**Maltese cross tetrads are diagnostic of Babesia**","A named morphologic sign"],
          ["In autoinfection, filariform larvae develop inside the body and reinfect the host","Why Strongyloides can be lethal in immunosuppression"],
          ["**Humans are a dead-end host in trichinellosis**","A life cycle point with a one-word answer"],
          ["Eating undercooked pork gives an adult tapeworm; eating eggs gives cysticercosis","The trap in the tapeworm section"],
          ["**Ivermectin kills immature worms, not adults**","Why treatment is repeated every 3 to 6 months"]
        ]}
      ]
    }
  ],
  summary: [
    "Infection is still a major health problem worldwide despite vaccines and antibiotics.",
    "In high-resource countries deaths are mainly in the elderly and the immunocompromised, while in low-resource countries children are most affected and account for the majority of deaths.",
    "In low-resource countries 6 of 10 leading causes of death are infectious diseases, worsened by inadequate medical care and malnutrition.",
    "The four major routes of entry are the skin, the gastrointestinal tract, the respiratory tract and the urogenital tract.",
    "Intact skin is a strong barrier through low pH, antimicrobial fatty acids and defensins, so infections usually follow injury.",
    "Schistosoma penetrates intact skin via proteolytic enzymes, which is the exception to the rule that skin infection follows injury.",
    "Gastrointestinal defences are gastric acid, mucus, IgA, defensins, peristalsis and normal flora, and pathogens are either resistant to acid and enzymes or exploit weakened defenses.",
    "Respiratory defences are mucociliary clearance and phagocytosis by alveolar macrophages.",
    "Influenza invades respiratory epithelium, Bordetella pertussis toxin impairs cilia, and Mycobacterium tuberculosis survives inside macrophages.",
    "Risk factors for respiratory infection are smoking, influenza, mechanical ventilation, cystic fibrosis and immunodeficiency.",
    "Normal urine has low bacterial counts and is flushed during micturition, and pathogens ascend via the urethra with E. coli most common.",
    "Vaginal Lactobacilli produce lactic acid giving a low pH barrier, and loss of this protection after menopause increases susceptibility.",
    "The bloodstream is the most common and most efficient route of dissemination, and it leads to sepsis with fever, hypotension, coagulopathy and organ failure.",
    "Lymphatic spread drains into blood, contiguous spread is direct tissue invasion, and axonal transport to the CNS is used by rabies and herpesviruses.",
    "The four major transmission routes are respiratory, fecal-oral, sexual and vertical.",
    "Short-range respiratory spread of 3 feet or less is typified by influenza virus, while long-range spread is typified by Mycobacterium tuberculosis.",
    "Fecal-oral pathogens include Hepatitis A, Hepatitis E, Poliovirus, Rotavirus, Vibrio cholerae, Shigella and Salmonella.",
    "Sexually transmitted agents include HSV, HIV and HPV, Treponema pallidum and Neisseria gonorrhoeae, Trichomonas vaginalis, and the lice Phthirus pubis.",
    "Vertical transmission is placental-fetal as in rubella causing congenital defects, during birth as in gonococcal and chlamydial conjunctivitis, and postnatal through breast milk with CMV, HIV and HBV.",
    "Other routes are saliva, as with Epstein-Barr virus, arthropod vectors taking blood meals as in malaria, and zoonoses from animals.",
    "The outcome of infection depends on microbial virulence and on the host immune response.",
    "Virulence is the ability of a pathogen to cause disease.",
    "The nine immune evasion mechanisms are antigenic variation, resistance to antimicrobial peptides, resistance to phagocytes, evasion of apoptosis, resistance to cytokine and complement defense, evasion of T-cell recognition, immunoregulatory mechanisms, latent infection and infection of immune cells.",
    "In antigenic variation microbes change coats and present new surface antigens, as in Borrelia and trypanosomes, and influenza shows drift against shift.",
    "Capsules block phagocytosis by neutrophils in S. pneumoniae, N. meningitidis and H. influenzae, while S. aureus uses Protein A.",
    "Mycobacteria, Listeria, Cryptococcus, Leishmania, Trypanosoma and Toxoplasma are phagocytosed but not destroyed and can manipulate phagocytosis.",
    "Interferon sends signals to the body for release of antiviral peptides, so viruses use soluble receptor homologue decoys, inhibit JAK/STAT signaling and block PKR.",
    "MHC Class I presents to CD8 cytotoxic lymphocytes and Class II to CD4 helper T-cells, and evasion of T-cell recognition is used by the DNA viruses HSV, CMV and EBV.",
    "T-cell exhaustion is loss of potency over time, is seen in chronic HIV, HCV and HBV, and is mediated by the PD-1 pathway.",
    "In latent infection few or no viral genes are expressed, with reactivation during acute stress or immunosuppression, as in HSV, VZV and EBV.",
    "HIV infects and destroys CD4 positive T-cells, leading to severe immunodeficiency.",
    "The host immune response itself can cause tissue damage, as in TB granulomas, hepatitis, rheumatic heart disease and post-streptococcal glomerulonephritis.",
    "In HBV and HCV the damage to hepatocytes is caused by T cells and NK cells rather than directly by the virus.",
    "Strep M protein antibodies cross-react with heart through antigen mimicry, giving rheumatic heart disease.",
    "The most devastating acquired immunodeficiency worldwide is HIV/AIDS, and other causes are bone marrow suppression, immunosuppressive drugs, cancer therapy and stem cell transplant.",
    "X-linked agammaglobulinemia gives increased S. pneumoniae, H. influenzae and S. aureus, plus rotavirus and enteroviruses.",
    "Early complement defects of components 1 to 4 give encapsulated bacteria, while late defects of components 5 to 9, the membrane attack pathway, give Neisseria.",
    "Neutrophil defects give S. aureus, Gram-negatives and fungi.",
    "Microbes damage the host by direct cell effects, by toxin and enzyme release, and through the host immune response.",
    "Tropism is the preference or propensity of certain microbes to infect certain cells, and it is based on host receptors.",
    "HIV gp120 binds CD4 plus CXCR4 or CCR5, EBV binds CR2 or CD21, and SARS-CoV-2 binds the ACE2 receptor.",
    "Poliovirus inactivates cap-binding protein, and viral protein overload causes ER stress then apoptosis.",
    "Oncogenic viruses express viral oncogenes, and viral proteins inactivate tumor suppressors.",
    "Bacterial damage depends on adhesion, invasion and toxins, which are encoded by virulence genes.",
    "Salmonella typhi causes severe diarrhea while non-typhoidal Salmonella causes mild diarrhea, which shows that related strains differ in virulence.",
    "Plasmids and bacteriophages transmit genes for the toxins of cholera, diphtheria and botulism, and for antibiotic resistance such as vancomycin.",
    "Biofilm is bacteria in viscous extracellular substances of polysaccharides, proteins and DNA that adhere to host tissues and devices.",
    "Biofilm protects from immune mechanisms and increases antimicrobial resistance, and it matters in bacterial endocarditis, prosthetic device infections and respiratory infections in cystic fibrosis.",
    "Adhesion resists mechanical removal and is the first step in entry, using adhesins and pili.",
    "S. pyogenes uses protein F plus teichoic acid to bind fibronectin.",
    "E. coli in the bladder binds D-mannosylated receptors while E. coli in the kidney binds galabiose glycosphingolipids.",
    "N. gonorrhoeae varies its pili to evade immunity, since pili are a target of antibodies.",
    "Growth inside cells escapes antibodies and complement and facilitates spread.",
    "M. tuberculosis enters using opsonin receptors such as C3b plus non-opsonic macrophage receptors, and blocks phagosome-lysosome fusion.",
    "S. enterica and Shigella use a type III secretion system whose needlelike structures bind host cells and inject proteins, causing cytoskeleton rearrangement and entry.",
    "Listeria monocytogenes uses listeriolysin O plus phospholipases to escape to the cytoplasm, then modifies host actin to spread directly to neighboring cells, so antibodies cannot catch them.",
    "A toxin is any bacterial substance contributing to illness, endotoxin is Gram-negative cell wall LPS and exotoxin is secreted bacterial protein.",
    "Toxins may act independently of infection, as in S. aureus food poisoning, or during infection, as with V. cholerae in the intestine.",
    "Protozoa are unicellular eukaryotes transmitted by insect vectors or the fecal-oral route, with blood and intestine as the main sites.",
    "Entamoeba histolytica causes amoebic dysentery and liver abscess, and Giardia duodenalis causes diarrheal disease and malabsorption.",
    "Naegleria fowleri causes meningoencephalitis, and Acanthamoeba spp. cause meningoencephalitis or ophthalmitis.",
    "Leishmania donovani causes kala-azar, and Trypanosoma cruzi causes Chagas disease.",
    "Malaria is caused by Plasmodium species falciparum, vivax, ovale, knowlesi and malariae, transmitted by female Anopheles mosquitoes.",
    "The mosquito is the definitive host of Plasmodium, where sexual maturation occurs, and humans are the intermediate host.",
    "Sporozoites from the mosquito salivary gland invade hepatocytes and multiply to up to 30,000 merozoites per cell, and this exoerythrocytic stage is asymptomatic.",
    "P. vivax and P. ovale form latent hypnozoites that cause relapses, while P. falciparum ruptures hepatocytes at 8 to 12 weeks.",
    "Merozoites invade red cells by binding glycophorin and its sialic acid residues.",
    "Inside the red cell a trophozoite has a single chromatin mass and a schizont has multiple chromatin masses that become new merozoites.",
    "Red cell lysis releases merozoites and gives paroxysmal fever, chills and rigors through cytokines such as TNF.",
    "Fever periodicity of 24 to 72 hours varies by species because the timing of red cell lysis differs, as each species infects different ages of red cell.",
    "P. falciparum infects red cells of all ages, which is why it is the most dangerous species.",
    "Rosetting and sequestration block blood flow, with PfEMP1 forming knobs that bind endothelial ligands, giving decreased tissue perfusion, ischemia and cerebral malaria.",
    "GPI-linked proteins from infected red cells drive cytokine release, raising fever and worsening sequestration.",
    "Intrinsic resistance to malaria comes from inherited red cell alterations that give heterozygous advantage but are pathogenic in homozygotes.",
    "HbS and HbC sickle at low oxygen levels so the spleen sequesters them, and alpha and beta thalassemia have the same effect through defective globin chains.",
    "G6PD deficiency is the enzyme defect, and membrane defects include absence of DARC, band 3 and spectrin.",
    "P. vivax enters the red cell via the Duffy antigen, and most West Africans lack Duffy so they are resistant.",
    "Giemsa-stained peripheral blood smear identifies the asexual stages, which are trophozoites and schizonts, using thick and thin smears for identification and quantification.",
    "Immunochromatographic antigen detection is rapid but must be confirmed by smear, while PCR is more sensitive and confirms species.",
    "Babesiosis is caused by Babesia microti and B. divergens, is tick-borne through Ixodes species, and has the white-footed mouse as reservoir.",
    "B. microti survives in refrigerated blood, so donor screening is needed.",
    "Babesiosis is mostly asymptomatic or flu-like but is severe or fatal in debilitated or splenectomized patients.",
    "On blood smear Babesia resembles P. falciparum ring stages but has no hemozoin pigment, and Maltese cross tetrads are diagnostic.",
    "Parasitemia in B. microti is about 1 percent in mild cases and up to 30 percent in splenectomized patients.",
    "Leishmaniasis is a chronic inflammatory disease of skin, mucous membranes and viscera caused by obligate intracellular kinetoplastid protozoa and transmitted by sandflies.",
    "The promastigote develops extracellularly in the sandfly, and the amastigote multiplies in host macrophages.",
    "Visceral leishmaniasis or kala-azar is the most serious form, fatal if untreated, with hepatosplenomegaly, lymphadenopathy, pancytopenia, fever and weight loss.",
    "Cutaneous leishmaniasis is the most common form, with a papule becoming a shallow slowly expanding ulcer with heaped-up borders, and microscopy shows granulomatous inflammation with many giant cells and few parasites.",
    "Mucocutaneous leishmaniasis gives progressive destructive and disfiguring nasopharyngeal lesions.",
    "Diffuse cutaneous leishmaniasis starts as a single nodule and spreads until the body is covered, with foamy macrophages stuffed with Leishmania.",
    "African trypanosomiasis is caused by T. b. rhodesiense in East and Southern Africa, which is zoonotic and acute, and T. b. gambiense in West and Central Africa, which is human-to-human and chronic.",
    "The tsetse fly Glossina transmits extracellular trypomastigotes, and CSF check is essential for CNS involvement.",
    "African trypanosomes are covered by Variant Surface Glycoprotein, and switching VSG produces repeated waves of fever and eventual CNS invasion.",
    "Chagas disease is caused by Trypanosoma cruzi, transmitted by triatomine kissing bugs, with cats, dogs and rodents as reservoirs.",
    "T. cruzi requires phagolysosome exposure for amastigote development, reproduces as rounded amastigotes, then lyses host cells and penetrates smooth, skeletal and heart muscle.",
    "The heart is the target organ in Chagas disease and it is a major cause of sudden death.",
    "Acute Chagas disease shows diffuse myocarditis with amastigote clusters forming pseudocysts in myocardial fibers and often 4-chamber cardiac dilation.",
    "Chronic Chagas disease occurs in 20 to 30 percent after 5 to 15 years, giving dilated cardiomyopathy, arrhythmias, megacolon and megaesophagus.",
    "Toxoplasma gondii is transmitted by ingestion of tissue cysts in undercooked meat, by oocysts from water soil and cat litter, and vertically during pregnancy.",
    "The cat is the definitive host of Toxoplasma and sheds unsporulated oocysts that sporulate in the environment.",
    "Sporozoites become tachyzoites that localize in tissues, and tachyzoites become bradyzoites that are latent and reversible.",
    "Toxoplasma cysts have a thin wall containing crescent-shaped bradyzoites of 1.5 by 7 micrometres and may persist lifelong with no inflammation.",
    "Congenital toxoplasmosis causes fetal death or abortion, or hydrocephalus, microcephaly, cerebral calcifications, neurocognitive deficits and chorioretinitis.",
    "Metazoa are multicellular eukaryotic organisms with organ systems, diagnosed by microscopic identification of larvae or ova.",
    "Strongyloides stercoralis larvae in soil penetrate skin, reach the lungs, are swallowed and reach the small intestine, with autoinfection possible.",
    "In autoinfection the filariform larvae develop inside the body rather than in soil, allowing another round of infection.",
    "Strongyloides hyperinfection occurs in patients on steroids or with HTLV-1, transplant or lymphoma, and is fatal, with sepsis from intestinal wall damage.",
    "Ascaris lumbricoides is transmitted by ingestion of eggs in soil or stool, and adults of 15 to 35 cm live mainly in the jejunum.",
    "Each female Ascaris releases about 200,000 eggs per day in stool.",
    "Ascaris is one of the very few parasites to have a lung stage, together with hookworms and Strongyloides.",
    "Loeffler syndrome is eosinophilic pneumonitis caused by ascariasis.",
    "Heavy Ascaris burden causes obstruction and biliary tree migration, which may cause complete obstruction of the GIT.",
    "Enterobius vermicularis is the most common helminthic infection worldwide, affecting mainly children 5 to 10 years old.",
    "Enterobius adults live in the cecum and appendix, and females migrate out of the anus at night to deposit eggs, causing pruritus ani.",
    "Enterobius eggs mature and become infectious in about 6 hours, and are elongated oval and flattened on one side.",
    "Enterobiasis is diagnosed by the Scotch tape method or the pinworm paddle test, which collect eggs from perianal skin.",
    "Taenia solium causes cysticercosis and Echinococcus granulosus causes hydatid disease.",
    "A tapeworm has a scolex, a neck and multiple proglottids with male and female organs, and scolex and proglottids are used for identification.",
    "Ingesting larval cysticerci in undercooked pork gives an adult tapeworm of several meters with mild abdominal symptoms and no cysticercosis, which is the sexual stage.",
    "Ingesting eggs gives oncospheres that penetrate the gut and form cysticerci in many organs, which is cysticercosis and the asexual stage, with no adult worms formed.",
    "Neurocysticercosis gives seizures, raised intracranial pressure and neurologic symptoms.",
    "Taenia saginata from beef and Diphyllobothrium latum from fish live only in the gut, with no cysticerci in humans.",
    "In E. granulosus the definitive host is the dog and the intermediate host is sheep, while in E. multilocularis the definitive host is the fox and the intermediate host is rodents.",
    "Humans are accidental intermediate hosts in hydatid disease, with only the asexual stage.",
    "Cysticerci are grape-sized and opalescent, contain a scolex with hooklets, and calcify when degenerated so they become visible on imaging.",
    "Hydatid cysts are usually in the liver, are large with a laminated wall surrounded by a fibrous capsule, and may form daughter cysts and hydatid sand inside.",
    "Trichinellosis follows eating undercooked pork, boar, horse or bear, and humans are a dead-end host.",
    "Trichinella larvae spread hematogenously and invade skeletal muscle because of its abundance of blood vessels.",
    "Trichinellosis gives fever, myalgias, eosinophilia and periorbital edema, with heart, lung and brain involvement in severe cases.",
    "Trichinella encysts in striated skeletal muscles with rich blood supply, especially diaphragm, extraocular, laryngeal, deltoid, gastrocnemius and intercostal muscles.",
    "The greatest reaction in trichinellosis is around dying larvae, giving calcification and scars that are often diagnostic.",
    "S. mansoni, S. japonicum and S. mekongi affect liver and gut leading to cirrhosis, while S. haematobium affects bladder giving hematuria, obstructive uropathy and carcinoma.",
    "Schistosomiasis is transmitted through freshwater snails in slow-moving rivers, lakes and irrigation ditches.",
    "Cercariae penetrate human skin via proteolytic enzymes with minimal skin reaction, and adult worms settle in portal or pelvic veins.",
    "Schistosome females lay hundreds to thousands of eggs per day, and eggs secrete proteases causing local inflammation.",
    "Eggs are excreted in stool for S. mansoni and S. japonicum and in urine for S. haematobium.",
    "Schistosome eggs lodging in gut and liver produce granulomas, a darkened liver and pipestem fibrosis, with portal hypertension, splenomegaly, esophageal varices and ascites.",
    "Lymphatic filariasis is caused by mosquito-borne nematodes, with Wuchereria bancrofti responsible for about 90 percent of cases.",
    "Adults plus Th1 granulomas cause lymphatic obstruction giving elephantiasis, and Wolbachia bacteria aid worm survival.",
    "Microfilariae hypersensitivity in the lungs gives tropical pulmonary eosinophilia mediated by IL-4, IL-5, IgE and eosinophils.",
    "Onchocerca volvulus is spread by the black fly near fast-flowing rivers, and adult worms form subcutaneous nodules called onchocercoma.",
    "Onchocerca microfilariae migrate to skin and eyes causing dermatitis, keratitis and blindness.",
    "Ivermectin kills immature worms but not adults, so it is repeated every 3 to 6 months.",
    "Onchocerciasis gives leopard, lizard or elephant skin with depigmentation, scaling, hyperkeratosis and dermal fibrosis, and progresses from punctate to sclerosing keratitis."
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"In high-resource countries, deaths from infection fall mainly on:", lvl:1, opts:["Children under the age of five years in almost every case", "The elderly and the immunocompromised", "Young healthy adults who have never been vaccinated at all", "Pregnant women in the third trimester of their pregnancy"], a:1, r:"In high-resource countries deaths mainly in the elderly and immunocompromised. (Sec. I)"},
      {q:"In low-resource countries, who is most affected by infectious disease?", lvl:1, opts:["The elderly, as in countries with abundant medical resources", "Children", "Adults of working age, because of occupational exposure", "Immunocompromised adults receiving cancer chemotherapy"], a:1, r:"Children most affected, and they account for the **majority of deaths**. (Sec. I)"},
      {q:"How many of the ten leading causes of death in low-resource countries are infectious?", lvl:1, opts:["2 of 10, since chronic disease now dominates everywhere", "9 of 10, since almost every death there is from infection", "4 of 10, which is the same proportion as in wealthy countries", "6 of 10"], a:3, r:"6 of 10 leading causes of death are infectious diseases. (Sec. I)"},
      {q:"Which two factors worsen the impact of infection in low-resource countries?", lvl:1, opts:["Overuse of vaccines and excessive antibiotic prescribing", "High rates of obesity and an ageing population structure", "Inadequate medical care and malnutrition", "Widespread use of immunosuppressive drugs for transplant"], a:2, r:"**Inadequate medical care and malnutrition worsen impact.** (Sec. I)"},
      {q:"The four major routes of microbial entry are:", lvl:1, opts:["Blood, lymphatics, nerves and direct contiguous tissue spread", "Droplet, fecal-oral, sexual contact and vertical transmission", "Skin, GI tract, respiratory tract, urogenital tract", "Adhesion, invasion, toxin production and immune evasion"], a:2, r:"The major routes of entry are **skin**, **gastrointestinal tract**, **respiratory tract** and **urogenital tract**. (Sec. II)"},
      {q:"Which three features make intact skin a strong barrier?", lvl:1, opts:["Gastric acid, mucus and the action of secretory IgA", "Mucociliary clearance and alveolar macrophage phagocytosis", "Low pH, antimicrobial fatty acids and defensins", "Lactic acid produced by resident Lactobacillus species"], a:2, r:"Intact skin is a strong barrier, through **low pH**, **antimicrobial fatty acids** and **defensins**. (Sec. II)"},
      {q:"Which organism penetrates intact skin using proteolytic enzymes?", lvl:1, opts:["Staphylococcus aureus introduced through a surgical wound", "Schistosoma", "Mycobacterium tuberculosis inhaled into the distal airway", "Neisseria gonorrhoeae transmitted by mucosal contact"], a:1, r:"**Schistosoma penetrates intact skin via proteolytic enzymes**, while other skin infections usually follow injury. (Sec. II)"},
      {q:"Which list gives the gastrointestinal defences named in the trans?", lvl:1, opts:["Mucociliary clearance, alveolar macrophages and surfactant", "Low pH, antimicrobial fatty acids and epithelial defensins", "Gastric acid, mucus, IgA, defensins, peristalsis, normal flora", "Flushing during micturition and a low bacterial count in urine"], a:2, r:"The defences are gastric acid, mucus, IgA, defensins, peristalsis and normal flora. (Sec. II)"},
      {q:"The two pathogen strategies for surviving the gut are:", lvl:1, opts:["Blocking cilia with toxin, and invading respiratory epithelium", "Forming a capsule, and expressing Protein A on the surface", "Switching surface antigens, and entering a latent state", "Resistance to acid or enzymes, and exploiting weakened defenses"], a:3, r:"Pathogen strategies in the gut are being resistant to acid or enzymes and to **exploit weakened defenses**. (Sec. II)"},
      {q:"The two named respiratory defences are:", lvl:1, opts:["Gastric acid and the peristaltic movement of luminal contents", "Mucociliary clearance and phagocytosis by alveolar macrophages", "Low pH and the antimicrobial fatty acids of the skin surface", "Lactic acid production and the low pH it creates in the vagina"], a:1, r:"Respiratory **defenses: mucociliary clearance, phagocytosis by alveolar macrophages**. (Sec. II)"},
      {q:"Which organism impairs cilia by toxin?", lvl:1, opts:["Influenza virus, which invades the respiratory epithelium", "Mycobacterium tuberculosis, which survives in macrophages", "Escherichia coli, which ascends through the urethral opening", "Bordetella pertussis"], a:3, r:"Toxins, for example Bordetella pertussis, impair cilia. (Sec. II)"},
      {q:"Which organism evades respiratory defence by intracellular survival?", lvl:1, opts:["Bordetella pertussis, whose toxin paralyses the cilia", "Mycobacterium tuberculosis", "Influenza virus, which invades respiratory epithelial cells", "Streptococcus pyogenes, which binds fibronectin by protein F"], a:1, r:"Intracellular survival, for example Mycobacterium tuberculosis in macrophages. (Sec. II)"},
      {q:"Which list gives the risk factors for respiratory infection?", lvl:1, opts:["Smoking, influenza, ventilation, cystic fibrosis, immunodeficiency", "Obstruction, urinary reflux, female anatomy and the menopause", "Splenectomy, complement deficiency and neutrophil dysfunction", "Steroid therapy, HTLV-1 infection, transplantation and lymphoma"], a:0, r:"Risk factors are smoking, influenza, mechanical ventilation, cystic fibrosis, immunodeficiency. (Sec. II)"},
      {q:"The commonest organism ascending the urethra is:", lvl:1, opts:["E. coli", "Neisseria gonorrhoeae acquired through sexual contact", "Staphylococcus aureus spreading from the bloodstream", "Trichomonas vaginalis acquired through mucosal contact"], a:0, r:"Pathogens ascend via urethra, with E. coli most common. (Sec. II)"},
      {q:"Vaginal protection against infection is provided by:", lvl:1, opts:["Secretory IgA released onto the mucosal surface", "Lactobacilli producing lactic acid", "Mucociliary clearance of the endocervical canal", "Defensins secreted by the squamous epithelium"], a:1, r:"Vaginal protection: Lactobacilli produce lactic acid, giving a low pH barrier. (Sec. II)"},
      {q:"Why does susceptibility to urinary infection rise after the menopause?", lvl:2, opts:["Loss of the low pH barrier", "The urethra lengthens, so bacteria ascend more easily", "Gastric acid secretion falls with increasing age", "Alveolar macrophage function declines with ageing"], a:0, r:"Loss of protection post-menopause leads to increased susceptibility. (Sec. II)"},
      {q:"The most common and most efficient route of dissemination is:", lvl:1, opts:["Lymphatic, which eventually drains into the blood anyway", "Bloodstream", "Contiguous spread by direct invasion of neighbouring tissue", "Axonal transport along peripheral nerves towards the brain"], a:1, r:"**Bloodstream, the most common and most efficient** route. (Sec. III)"},
      {q:"Bloodstream dissemination leads to sepsis, defined in the trans by:", lvl:1, opts:["Fever, cough, pleuritic chest pain and purulent sputum", "Jaundice, pale stools, dark urine and generalised pruritus", "Seizures, confusion, coma and renal failure in every case", "Fever, hypotension, coagulopathy, organ failure"], a:3, r:"It leads to sepsis, with fever, hypotension, coagulopathy, organ failure. (Sec. III)"},
      {q:"Which two organisms reach the CNS by axonal transport?", lvl:1, opts:["Rabies and herpesviruses", "Neisseria meningitidis and Streptococcus pneumoniae", "Naegleria fowleri and Acanthamoeba species", "Taenia solium oncospheres and Toxoplasma tachyzoites"], a:0, r:"Axonal transport to CNS, for example rabies and herpesviruses. (Sec. III)"},
      {q:"Microbial release from a host may be:", lvl:1, opts:["Only brief, and always limited to the symptomatic period", "Brief during flares, or prolonged as chronic shedding", "Only prolonged, since shedding continues for life in all cases", "Independent of symptoms, so it cannot be predicted at all"], a:1, r:"Release may be brief, during flares, or prolonged, as chronic or asymptomatic shedding. (Sec. IV)"},
      {q:"The four major transmission routes are:", lvl:1, opts:["Bloodstream, lymphatic, contiguous and axonal transport", "Skin, gastrointestinal, respiratory and urogenital entry", "Respiratory, fecal-oral, sexual, vertical", "Adhesion, invasion, toxin release and immune evasion"], a:2, r:"The major transmission routes are respiratory, fecal-oral, sexual and vertical, mother to child. (Sec. IV)"},
      {q:"Short-range respiratory spread of 3 feet or less is typified by:", lvl:1, opts:["Mycobacterium tuberculosis, which travels long distances", "Bordetella pertussis, whose toxin acts on the cilia", "Rotavirus, which is transmitted by the fecal-oral route", "Influenza virus"], a:3, r:"Short-range, 3 feet or less, for example influenza virus. (Sec. IV)"},
      {q:"Long-range respiratory spread is typified by:", lvl:1, opts:["Influenza virus, which spreads only over short distances", "Mycobacterium tuberculosis", "Epstein-Barr virus, which is transmitted through saliva", "Hepatitis A virus, spread by stool-contaminated water"], a:1, r:"Long-range, for example Mycobacterium tuberculosis. (Sec. IV)"},
      {q:"Which group of organisms is spread by the fecal-oral route?", lvl:1, opts:["HSV, HIV and HPV acquired through mucosal contact", "Hepatitis A, poliovirus, rotavirus, Vibrio cholerae", "Rubella, CMV and HBV passed from mother to child", "Borrelia and trypanosomes carried by arthropod vectors"], a:1, r:"Examples are Hepatitis A, Hepatitis E, Poliovirus, Rotavirus, Vibrio cholerae, Shigella, Salmonella. (Sec. IV)"},
      {q:"How do helminths exploit the fecal-oral route?", lvl:2, opts:["They survive gastric acid and colonise the stomach lining", "They are inhaled as aerosolized particles from dried stool", "They are injected directly by the bite of an insect vector", "They shed eggs in stool that hatch and penetrate skin"], a:3, r:"Helminths shed eggs in stool, which hatch and penetrate the next host's skin. (Sec. IV)"},
      {q:"Which arthropod is listed among the sexually transmitted agents?", lvl:1, opts:["Ixodes scapularis, which is the vector of babesiosis", "Phthirus pubis", "Anopheles mosquitoes, which transmit Plasmodium species", "Triatomine kissing bugs, which transmit Trypanosoma cruzi"], a:1, r:"**Arthropods: Phthirus pubis, the lice**, are listed under the sexual route. (Sec. IV)"},
      {q:"Which protozoan is sexually transmitted?", lvl:1, opts:["Toxoplasma gondii, acquired from cat litter or raw meat", "Plasmodium falciparum, injected by a mosquito bite", "Trichomonas vaginalis", "Entamoeba histolytica, acquired by the fecal-oral route"], a:2, r:"**Protozoa: Trichomonas vaginalis** is the sexually transmitted protozoan listed. (Sec. IV)"},
      {q:"Rubella transmitted across the placenta causes:", lvl:1, opts:["Conjunctivitis acquired during passage through the birth canal", "Infection acquired after birth through the mother's breast milk", "Congenital defects", "Hydrocephalus and cerebral calcifications in the newborn"], a:2, r:"**Placental-fetal: rubella, causing congenital defects.** (Sec. IV)"},
      {q:"Which infections are acquired during birth?", lvl:1, opts:["Rubella, which crosses the placenta earlier in pregnancy", "CMV, HIV and HBV transmitted through breast milk", "Gonococcal and chlamydial conjunctivitis", "Toxoplasmosis acquired from contaminated soil or cat litter"], a:2, r:"**During birth: gonococcal and chlamydial conjunctivitis.** (Sec. IV)"},
      {q:"Which three viruses are transmitted postnatally in breast milk?", lvl:1, opts:["HSV, HPV and Treponema pallidum through mucosal contact", "Rubella, parvovirus and varicella across the placenta", "Rotavirus, poliovirus and hepatitis A by the fecal-oral route", "CMV, HIV, HBV"], a:3, r:"**Postnatal through breast milk: CMV, HIV, HBV.** (Sec. IV)"},
      {q:"Which virus is spread from salivary glands or oropharynx in saliva?", lvl:1, opts:["Rabies virus, which travels to the CNS by axonal transport", "Hepatitis E virus, spread by stool-contaminated water", "Epstein-Barr virus (EBV)", "SARS-CoV-2, which binds the ACE2 receptor on epithelium"], a:2, r:"Saliva: viruses from salivary glands or oropharynx, for example Epstein-Barr virus (EBV). (Sec. IV)"},
      {q:"Zoonoses are transmitted by:", lvl:1, opts:["Direct contact or bites, animal products, or vectors", "Stool-contaminated food and water in every reported case", "Aerosolized droplets travelling less than three feet only", "Mother to child across the placenta during pregnancy"], a:0, r:"Zoonoses, animal to human, occur by **direct contact or bites**, through **animal products**, or **vector-borne**. (Sec. IV)"},
      {q:"The outcome of infection depends on:", lvl:1, opts:["The route of entry used by the microbe and nothing else", "Microbial virulence and the host immune response", "The size of the infecting inoculum measured in organisms", "The duration of exposure to the contaminated source"], a:1, r:"The outcome of infection depends on microbial virulence and on the **host immune response**. (Sec. V)"},
      {q:"Virulence is defined as:", lvl:1, opts:["The preference of a microbe for a particular type of cell", "The ability of a pathogen to cause disease", "The capacity of a microbe to resist antimicrobial drugs", "The number of organisms needed to establish an infection"], a:1, r:"Microbial virulence: the ability of the pathogen to cause disease. (Sec. V)"},
      {q:"In antigenic variation, what do antibodies normally do?", lvl:2, opts:["Punch pores directly into the bacterial cell wall", "Prevent the microbe from entering the host at all", "Block adhesion, opsonization and complement", "Activate cytotoxic T cells against the infected cell"], a:2, r:"Antibodies block adhesion, opsonization, complement, and they act on microbes once they enter. (Sec. VI)"},
      {q:"Which two organisms are the trans's examples of antigenic variation?", lvl:1, opts:["Borrelia and trypanosomes", "Mycobacteria and Listeria living inside the macrophage", "S. pneumoniae and N. meningitidis, which have capsules", "HSV and CMV, which interfere with MHC presentation"], a:0, r:"Examples of antigenic variation are **Borrelia** and **trypanosomes**. (Sec. VI)"},
      {q:"Influenza changes its surface antigens by:", lvl:1, opts:["Latency followed by reactivation under stress", "Drift and shift", "Switching Variant Surface Glycoprotein coats", "Varying the tip of its pili to escape antibody"], a:1, r:"Influenza: drift vs shift. (Sec. VI)"},
      {q:"Three ways microbes resist antimicrobial peptides are:", lvl:1, opts:["Form a capsule, express Protein A, and survive in phagocytes", "Block apoptosis, modulate autophagy and alter metabolism", "Change surface charge, secrete inactivators, export by pumps", "Enter latency, express few genes, and reactivate later on"], a:2, r:"Microbes change surface charge and hydrophobicity, **secrete inactivating proteins**, and **export peptides via pumps**. (Sec. VI)"},
      {q:"Which three organisms resist antimicrobial peptides?", lvl:1, opts:["Shigella, S. aureus, Candida", "Borrelia, trypanosomes and influenza virus", "HSV, CMV and EBV, which are all DNA viruses", "Mycobacteria, Listeria and Cryptococcus species"], a:0, r:"The pathogens listed are Shigella spp., S. aureus, Candida spp. (Sec. VI)"},
      {q:"Which structure blocks phagocytosis by neutrophils?", lvl:1, opts:["Pili with a variable tip fibrilli at their end", "A type III secretion system of needlelike structures", "Capsule", "Listeriolysin O acting on the phagosome membrane"], a:2, r:"A **capsule blocks phagocytosis by neutrophils**. (Sec. VI)"},
      {q:"Which three encapsulated organisms are named in the trans?", lvl:1, opts:["Mycobacteria, Listeria and Cryptococcus species", "Shigella, Salmonella and enteropathogenic E. coli", "S. pneumoniae, N. meningitidis, H. influenzae", "HSV, CMV and EBV, which are all DNA viruses"], a:2, r:"The capsule organisms are S. pneumoniae, N. meningitidis, H. influenzae. (Sec. VI)"},
      {q:"Protein A is a virulence factor of:", lvl:1, opts:["S. pyogenes, which also binds fibronectin by protein F", "N. gonorrhoeae, which varies its pili to evade antibody", "S. aureus", "Listeria monocytogenes, which escapes the phagosome"], a:2, r:"Protein A - S. aureus. (Sec. VI)"},
      {q:"Which list gives organisms that survive inside phagocytes?", lvl:1, opts:["S. pneumoniae, N. meningitidis and H. influenzae", "Shigella, S. aureus and Candida species", "Mycobacteria, Listeria, Cryptococcus, Leishmania, Toxoplasma", "Borrelia, trypanosomes and influenza virus"], a:2, r:"Intracellular survival is used by Mycobacteria, Listeria, Cryptococcus, Leishmania, Trypanosoma, Toxoplasma, which are **phagocytosed but not destroyed**. (Sec. VI)"},
      {q:"In evasion of apoptosis, intracellular microbes also:", lvl:2, opts:["Block the formation of the membrane attack complex", "Switch their surface glycoprotein coat repeatedly", "Produce a capsule that resists neutrophil phagocytosis", "Modulate autophagy to evade degradation"], a:3, r:"Intracellular microbes **modulate autophagy to evade degradation**, while viruses produce proteins that block apoptosis. (Sec. VI)"},
      {q:"What does interferon do?", lvl:1, opts:["Forms pores directly in the membrane of infected cells", "Opsonises microbes so that phagocytes can engulf them", "Signals for release of antiviral peptides or proteins", "Presents viral peptide to CD8 cytotoxic T lymphocytes"], a:2, r:"IFN sends signals to the body for release of antiviral peptides or proteins. (Sec. VI)"},
      {q:"Soluble type I and type II IFN receptor homologues act as:", lvl:2, opts:["Pores that lyse the infected host cell from within", "Enzymes that digest the interferon molecule directly", "Receptors that enhance interferon signalling in the cell", "Decoys"], a:3, r:"Soluble type I and type II IFN receptor homologues are decoys, and the peptide released by the virus is a decoy. (Sec. VI)"},
      {q:"JAK/STAT signaling is blocked by viruses because it is:", lvl:2, opts:["The pathway that presents antigen on MHC class I", "The route by which complement is activated on a surface", "The mechanism by which phagosome and lysosome fuse", "Needed for interferon to complete its action"], a:3, r:"JAK/STAT signaling is needed for the interferon to complete its action. (Sec. VI)"},
      {q:"PKR stands for, and is required for:", lvl:2, opts:["Protein kinase receptor, which presents antigen on MHC", "Phagosome kinase regulator, controlling lysosome fusion", "dsRNA-dependent protein kinase, antiviral peptide release", "Peptide killing receptor, which opsonises microbes"], a:2, r:"**PKR (dsRNA-dependent protein kinase)** is a requirement for antiviral peptide release, so viruses block it. (Sec. VI)"},
      {q:"MHC class I molecules present antigen to:", lvl:1, opts:["CD4 helper T-cells, which coordinate the response", "Natural killer cells, which lack antigen receptors", "B lymphocytes, which then secrete specific antibody", "CD8 cytotoxic lymphocytes"], a:3, r:"Class I goes to CD8 Cytotoxic Lymphocytes (CTLs). (Sec. VI)"},
      {q:"MHC class II molecules present antigen to:", lvl:1, opts:["CD8 cytotoxic lymphocytes, which kill infected cells", "CD4 helper T-cells", "Neutrophils, which then phagocytose the organism", "Plasma cells, which secrete immunoglobulin molecules"], a:1, r:"Class II goes to CD4 helper T-cells. (Sec. VI)"},
      {q:"Evasion of T-cell recognition is used by which group of viruses?", lvl:1, opts:["RNA viruses: influenza, poliovirus and rotavirus", "Retroviruses: HIV and the human T-lymphotropic virus", "Coronaviruses, which bind the ACE2 surface receptor", "DNA viruses: HSV, CMV, EBV"], a:3, r:"Evasion of T-cell recognition is used by DNA viruses: HSV, CMV, EBV. (Sec. VI)"},
      {q:"T-cell exhaustion is defined as:", lvl:1, opts:["Complete absence of T cells from the circulating blood", "Failure of the thymus to produce new T lymphocytes", "Loss of potency over time", "Destruction of CD4 positive T cells by a virus directly"], a:2, r:"T-cell exhaustion = loss of potency over time, and it is a normal process but is taken advantage of by viruses. (Sec. VI)"},
      {q:"In which three chronic infections is T-cell exhaustion seen?", lvl:1, opts:["HSV, VZV and EBV, which establish latency instead", "HIV, HCV, HBV", "Influenza, SARS-CoV-2 and respiratory syncytial virus", "Rubella, CMV and parvovirus acquired before birth"], a:1, r:"It is seen in chronic HIV, HCV, HBV. (Sec. VI)"},
      {q:"T-cell exhaustion is mediated by which pathway?", lvl:1, opts:["JAK/STAT signalling downstream of interferon", "PD-1", "The membrane attack complex of late complement", "Type III secretion injecting bacterial proteins"], a:1, r:"It is mediated by the PD-1 pathway, an immune checkpoint receptor, and PD-1 normally maintains tolerance. (Sec. VI)"},
      {q:"In latent infection, the virus survives because:", lvl:2, opts:["Few or no viral genes are expressed", "It switches its surface glycoprotein coat repeatedly", "It lives inside a macrophage phagolysosome safely", "It destroys the CD4 positive T cells that would find it"], a:0, r:"Few or no viral genes expressed, so they remain hidden. (Sec. VI)"},
      {q:"Which three viruses are the named examples of latency?", lvl:1, opts:["HSV, VZV, EBV", "HIV, HCV and HBV in their chronic phases", "Influenza, SARS-CoV-2 and Bordetella pertussis", "Rabies virus and the herpesviruses reaching the CNS"], a:0, r:"The examples are HSV, VZV (Varicella-zoster virus) and EBV. (Sec. VI)"},
      {q:"Reactivation from latency happens during:", lvl:1, opts:["Antibiotic therapy given for an unrelated infection", "The first week after the primary infection is acquired", "Acute stress or immunosuppression", "Pregnancy in every case, regardless of immune status"], a:2, r:"Later reactivation possible, during acute stress or immunosuppression. (Sec. VI)"},
      {q:"HIV causes severe immunodeficiency by:", lvl:1, opts:["Blocking the formation of the membrane attack complex", "Infecting and destroying CD4 positive T-cells", "Preventing neutrophils from reaching the site of infection", "Depleting immunoglobulin through accelerated catabolism"], a:1, r:"HIV infects and destroys CD4 positive T-cells, leading to **severe immunodeficiency**. (Sec. VI)"},
      {q:"TB granulomas damage the host because they:", lvl:2, opts:["Contain bacilli but cause fibrosis", "Allow unchecked bacterial multiplication in the lung", "Release endotoxin into the surrounding lung tissue", "Directly lyse hepatocytes through cytotoxic T cells"], a:0, r:"TB granulomas contain bacilli but cause fibrosis. (Sec. VII)"},
      {q:"In hepatitis B and C, hepatocyte damage is caused by:", lvl:2, opts:["The direct cytopathic effect of the virus on the cell", "T cells and NK cells", "Immune complexes depositing within the hepatic sinusoids", "Bacterial endotoxin released from the portal circulation"], a:1, r:"The damage to the hepatocytes is not directly caused by the virus but by the immune response mediated by the T cells and NK cells. (Sec. VII)"},
      {q:"Rheumatic heart disease results from:", lvl:2, opts:["Immune complexes depositing in the glomerular basement", "Direct bacterial invasion of the cardiac valve leaflets", "Strep M protein antibodies cross-reacting with heart", "Granuloma formation walling off organisms in the valve"], a:2, r:"Strep M protein antibodies cross-react with heart, giving rheumatic heart disease, which is **antigen mimicry**. (Sec. VII)"},
      {q:"Post-streptococcal glomerulonephritis is caused by:", lvl:2, opts:["Direct streptococcal invasion of the renal tubules", "Immune complexes depositing in kidneys", "Antibodies cross-reacting with cardiac valve tissue", "Cytotoxic T cells killing glomerular endothelial cells"], a:1, r:"Immune complexes deposit in kidneys, giving post-strep glomerulonephritis. (Sec. VII)"},
      {q:"The most devastating acquired immunodeficiency worldwide is:", lvl:1, opts:["Bone marrow suppression following cancer chemotherapy", "X-linked agammaglobulinemia with absent immunoglobulin", "Complement deficiency of the membrane attack pathway", "HIV/AIDS"], a:3, r:"**The most devastating worldwide is HIV/AIDS.** (Sec. VIII)"},
      {q:"X-linked agammaglobulinemia is characterised by:", lvl:1, opts:["Absolute absence of immunoglobulin", "Absence of the late complement components 5 to 9", "A defect in the number or function of neutrophils", "Failure of cytotoxic T lymphocytes to kill target cells"], a:0, r:"There is absolute absence of immunoglobulin, leading to increased risk to be infected. (Sec. VIII)"},
      {q:"Antibody deficiency increases infection with which three bacteria?", lvl:1, opts:["S. pneumoniae, H. influenzae, S. aureus", "Neisseria meningitidis and Neisseria gonorrhoeae only", "Listeria, Mycobacteria and Cryptococcus species", "Shigella, Salmonella and enteropathogenic E. coli"], a:0, r:"There is **increased S. pneumoniae, H. influenzae, S. aureus**, plus some viral infections such as rotavirus and enteroviruses. (Sec. VIII)"},
      {q:"Early complement defects of components 1 to 4 predispose to:", lvl:1, opts:["Neisseria species, through loss of the lytic pathway", "Fungal infection by Candida and Cryptococcus species", "Encapsulated bacteria", "Reactivation of latent herpesviruses under stress"], a:2, r:"Early components 1 to 4 give encapsulated bacteria. (Sec. VIII)"},
      {q:"Late complement defects of components 5 to 9 predispose to:", lvl:1, opts:["Encapsulated bacteria such as S. pneumoniae", "Staphylococcus aureus and Gram-negative rods", "Rotavirus and the other enteric viral pathogens", "Neisseria spp."], a:3, r:"Late components 5 to 9, or the membrane attack pathway, give Neisseria spp. (Sec. VIII)"},
      {q:"Neutrophil defects predispose to:", lvl:1, opts:["Neisseria species through loss of membrane attack", "Encapsulated organisms through loss of opsonisation", "S. aureus, Gram-negatives and fungi", "Chronic viral infection through T-cell exhaustion"], a:2, r:"Neutrophil defects give S. aureus, Gram-negatives, fungi. (Sec. VIII)"},
      {q:"The three mechanisms of host damage by microbes are:", lvl:1, opts:["Adhesion, invasion and the production of bacterial toxins", "Antigenic variation, latency and infection of immune cells", "Bloodstream, lymphatic and contiguous spread to tissues", "Direct cell effects, toxin and enzyme release, host immunity"], a:3, r:"Damage occurs by **direct cell effects**, toxin and enzyme release, and the **host immune response**. (Sec. IX)"},
      {q:"Tropism is defined as:", lvl:1, opts:["The ability of a pathogen to cause disease in a host", "The capacity of a microbe to survive inside a phagocyte", "The propensity of microbes to infect certain cells", "The tendency of a microbe to spread through the blood"], a:2, r:"Tropism is the preference or propensity of certain microbes to infect certain cells, and it is **based on host receptors**. (Sec. IX)"},
      {q:"HIV gp120 binds which receptors?", lvl:1, opts:["CR2 or CD21 on the surface of the B lymphocyte", "The ACE2 receptor on respiratory epithelial cells", "CD4 plus CXCR4 or CCR5", "Glycophorin carrying sialic acid on the red cell"], a:2, r:"HIV gp120 binds CD4 plus CXCR4 or CCR5. (Sec. IX)"},
      {q:"EBV binds which receptor?", lvl:1, opts:["CD4 together with a chemokine receptor coreceptor", "The ACE2 receptor on respiratory epithelial cells", "CR2 or CD21", "The Duffy antigen on the surface of the red cell"], a:2, r:"EBV binds CR2 or CD21. (Sec. IX)"},
      {q:"SARS-CoV-2 binds which receptor?", lvl:1, opts:["CR2 or CD21 on the surface of the B lymphocyte", "CD4 plus the chemokine coreceptors CXCR4 or CCR5", "ACE2", "Glycophorin carrying sialic acid residues on red cells"], a:2, r:"SARS-CoV-2 binds the ACE2 receptor. (Sec. IX)"},
      {q:"Poliovirus produces a direct cytopathic effect by:", lvl:2, opts:["Blocking fusion of the phagosome with the lysosome", "Inactivating cap-binding protein", "Forming pores in the membrane of the infected cell", "Expressing a soluble interferon receptor homologue"], a:1, r:"**Poliovirus inactivates cap-binding protein.** (Sec. IX)"},
      {q:"Viral protein overload kills the cell through:", lvl:2, opts:["ER stress leading to apoptosis", "Direct lysis of the plasma membrane by viral enzymes", "Activation of complement on the surface of the cell", "Depletion of cellular ATP by uncoupling respiration"], a:0, r:"Viral protein overload causes ER stress, then apoptosis. (Sec. IX)"},
      {q:"Oncogenic viruses transform cells by:", lvl:2, opts:["Expressing viral oncogenes and inactivating suppressors", "Blocking interferon signalling through the JAK/STAT route", "Switching surface antigens so antibodies cannot bind", "Entering latency with few or no viral genes expressed"], a:0, r:"Oncogenic viruses express viral oncogenes, and **viral proteins inactivate tumor suppressors**. (Sec. IX)"},
      {q:"Bacterial damage depends on which three properties?", lvl:1, opts:["Capsule, Protein A and intracellular survival", "Latency, antigenic variation and immune cell infection", "Entry, dissemination and release to a new host", "Adhesion, invasion, toxins"], a:3, r:"Bacterial damage depends on adhesion, invasion, toxins, and **virulence genes encode these properties**. (Sec. X)"},
      {q:"Which two genetic elements transmit virulence genes between bacteria?", lvl:1, opts:["Plasmids and bacteriophages", "Capsules and the pili on the bacterial surface", "Adhesins and the extracellular matrix proteins", "Endotoxin and the secreted exotoxin proteins"], a:0, r:"**Plasmids and bacteriophages transmit genes.** (Sec. X)"},
      {q:"Which three toxins are named as phage or plasmid encoded?", lvl:1, opts:["Tetanus, anthrax and the staphylococcal enterotoxins", "Listeriolysin O, protein F and teichoic acid", "Endotoxin, lipid A and the O-antigen of Gram-negatives", "Cholera, diphtheria, botulism"], a:3, r:"The genes carried include the toxins of cholera, diphtheria and botulism, and antibiotic resistance such as vancomycin. (Sec. X)"},
      {q:"Biofilm is made of:", lvl:1, opts:["Polysaccharides, proteins and DNA", "Peptidoglycan with teichoic acid cross-links", "Lipopolysaccharide shed from Gram-negative walls", "Host fibrin laid down around the bacterial colony"], a:0, r:"Biofilm is bacteria in viscous extracellular substances of **polysaccharides, proteins and DNA**. (Sec. X)"},
      {q:"Biofilm increases virulence by:", lvl:2, opts:["Allowing the organism to multiply more rapidly in tissue", "Increasing the amount of endotoxin that is released", "Protecting from immunity and raising drug resistance", "Permitting antigenic variation of the surface proteins"], a:2, r:"It **protects from immune mechanisms** and **increases antimicrobial resistance**. (Sec. X)"},
      {q:"In which three settings is biofilm especially important?", lvl:1, opts:["Meningitis, osteomyelitis and septic arthritis", "Urinary infection, pneumonia and skin abscesses", "Endocarditis, prosthetic devices, cystic fibrosis", "Typhoid fever, cholera and bacillary dysentery"], a:2, r:"It is important in **bacterial endocarditis**, artificial joint (prosthetic device) infections, and **respiratory infections in cystic fibrosis**. (Sec. X)"},
      {q:"Adhesion is important because it:", lvl:1, opts:["Allows the organism to survive inside the phagolysosome", "Prevents antibodies from binding the bacterial surface", "Permits the bacterium to release toxin at a distance", "Resists mechanical removal and is the first step in entry"], a:3, r:"Adhesion resists mechanical removal and is the first step in entry. (Sec. X)"},
      {q:"S. pyogenes binds fibronectin using:", lvl:1, opts:["Protein A on the surface of the organism", "Pili with a variable tip fibrilli structure", "A type III secretion system of needlelike pores", "Protein F plus teichoic acid"], a:3, r:"S. pyogenes uses protein F plus teichoic acid to bind fibronectin. (Sec. X)"},
      {q:"E. coli binding in the bladder is to:", lvl:1, opts:["Galabiose glycosphingolipids, as in the kidney", "Fibronectin within the extracellular matrix", "D-mannosylated receptors", "Glycophorin bearing sialic acid residues"], a:2, r:"E. coli in the bladder binds D-mannosylated receptors, while in the kidney it binds galabiose glycosphingolipids. (Sec. X)"},
      {q:"N. gonorrhoeae evades antibody by:", lvl:2, opts:["Producing a thick polysaccharide capsule", "Escaping from the phagosome into the cytoplasm", "Varying its pili", "Entering a latent state with few genes expressed"], a:2, r:"Pili are a target of antibodies, but N. gonorrhoeae varies pili to evade immunity. (Sec. X)"},
      {q:"The advantage of growing inside a host cell is that the microbe:", lvl:2, opts:["Gains access to the bloodstream more rapidly", "Avoids the need to produce any toxin at all", "Can switch its surface antigens more frequently", "Escapes antibodies and complement"], a:3, r:"Growth inside cells escapes antibodies and complement, and facilitates spread. (Sec. X)"},
      {q:"M. tuberculosis enters macrophages using:", lvl:2, opts:["A type III secretion system that injects its own proteins", "Listeriolysin O to dissolve the phagosome membrane", "Opsonin receptors such as C3b and non-opsonic receptors", "Pili whose variable tips determine tissue specificity"], a:2, r:"M. tuberculosis uses opsonin receptors (C3b) plus non-opsonic macrophage receptors. (Sec. X)"},
      {q:"The type III secretion system works by:", lvl:2, opts:["Needlelike structures that inject bacterial proteins", "Secreting a toxin that acts at a distance from the cell", "Coating the organism in host complement regulatory protein", "Forming a capsule that blocks neutrophil phagocytosis"], a:0, r:"**Needlelike structures bind host cells**, then proteins form pores and inject bacterial proteins, giving **cytoskeleton rearrangement** and **entry**. (Sec. X)"},
      {q:"Which two organisms use a type III secretion system to enter cells?", lvl:1, opts:["Mycobacterium tuberculosis and Listeria monocytogenes", "S. enterica and Shigella spp.", "Streptococcus pyogenes and Staphylococcus aureus", "Neisseria gonorrhoeae and Neisseria meningitidis"], a:1, r:"S. enterica and Shigella spp. use a type III secretion system. (Sec. X)"},
      {q:"M. tuberculosis survives inside the macrophage by:", lvl:2, opts:["Escaping into the cytoplasm using listeriolysin O", "Inhibiting host protein synthesis within a few hours", "Blocking phagosome-lysosome fusion", "Coating itself with host complement regulatory proteins"], a:2, r:"It **blocks phagosome-lysosome fusion**, then proliferates in macrophages and spreads to lymph nodes and distant sites. (Sec. X)"},
      {q:"Listeria monocytogenes escapes the phagosome using:", lvl:1, opts:["A type III secretion system of needlelike structures", "A polysaccharide capsule that resists digestion", "Soluble interferon receptor homologues as decoys", "Listeriolysin O plus phospholipases"], a:3, r:"Listeriolysin O plus phospholipases degrade the phagosome membrane, so it **escapes to the cytoplasm**. (Sec. X)"},
      {q:"Once in the cytoplasm, Listeria spreads by:", lvl:2, opts:["Modifying host actin to reach neighboring cells", "Entering the bloodstream and seeding distant organs", "Being released when the host cell finally undergoes lysis", "Travelling along axons towards the central nervous system"], a:0, r:"It modifies host actin cytoskeleton for direct spread to neighboring cells, so it is **impossible for antibodies to catch them**. (Sec. X)"},
      {q:"A toxin is defined in the trans as:", lvl:1, opts:["A protein secreted by a Gram-positive organism only", "A lipopolysaccharide released from a Gram-negative wall", "Any bacterial substance contributing to illness", "An enzyme that degrades host extracellular matrix"], a:2, r:"Any bacterial substance contributing to illness = toxin. (Sec. X)"},
      {q:"Endotoxin is:", lvl:1, opts:["A secreted protein made by the bacterium", "A phage-encoded enzyme that degrades tissue", "A host protein modified by bacterial action", "Gram-negative cell wall LPS"], a:3, r:"Endotoxin is Gram-negative cell wall (LPS), while exotoxin is secreted bacterial protein. (Sec. X)"},
      {q:"S. aureus food poisoning illustrates a toxin acting:", lvl:2, opts:["Only during active infection of the gut wall", "Independent of infection", "Only after the organism has entered the bloodstream", "Only once the organism forms a biofilm on the mucosa"], a:1, r:"Toxins may act **independent of infection**, as in **S. aureus food poisoning**: the toxin can form outside the body, but once ingested will exert pathologic effect. (Sec. X)"},
      {q:"Vibrio cholerae illustrates a toxin acting:", lvl:2, opts:["Entirely outside the body before it is swallowed", "During infection", "Only after the organism has invaded the bloodstream", "Only when the organism is growing within a biofilm"], a:1, r:"Toxins may act during infection, as with V. cholerae in the intestine, where **toxins are produced inside the body**. (Sec. X)"}
    ]},
    {key:"exam2", label:"Recall and Understanding (continued)", items:[
      {q:"Protozoa are:", lvl:1, opts:["Multicellular eukaryotes with organ systems", "Unicellular eukaryotes", "Prokaryotes without a membrane-bound nucleus", "Obligate intracellular agents lacking any ribosomes"], a:1, r:"**Protozoa are unicellular eukaryotes**, while metazoa are multicellular, eukaryotic organisms with organ systems. (Sec. XI)"},
      {q:"The two main sites of protozoal infection are:", lvl:1, opts:["Lung and liver in almost every reported case", "Skeletal muscle and the central nervous system", "Blood and intestine", "Lymphatics and the subcutaneous tissue planes"], a:2, r:"The **main sites are blood and intestine**. (Sec. XI)"},
      {q:"Entamoeba histolytica causes:", lvl:1, opts:["Meningoencephalitis after freshwater exposure", "Diarrheal disease with prominent malabsorption", "Urethritis and vaginitis in sexually active adults", "Amoebic dysentery and liver abscess"], a:3, r:"Entamoeba histolytica causes amoebic dysentery and liver abscess. (Sec. XI)"},
      {q:"Balantidium coli causes:", lvl:1, opts:["Colitis", "Chronic enterocolitis with malabsorption or both", "Amoebic dysentery together with liver abscess", "Meningoencephalitis or ophthalmitis in swimmers"], a:0, r:"Balantidium coli causes colitis. (Sec. XI)"},
      {q:"Giardia duodenalis causes:", lvl:1, opts:["Colitis with bloody stool and tenesmus", "Urethritis and vaginitis in both sexes", "Liver abscess following intestinal invasion", "Diarrheal disease and malabsorption"], a:3, r:"Giardia duodenalis causes diarrheal disease, malabsorption. (Sec. XI)"},
      {q:"Cystoisospora belli and Cryptosporidium spp. cause:", lvl:1, opts:["Amoebic dysentery with secondary liver abscess", "Urethritis and vaginitis acquired sexually", "Meningoencephalitis after freshwater swimming", "Chronic enterocolitis or malabsorption or both"], a:3, r:"They cause **chronic enterocolitis or malabsorption or both**. (Sec. XI)"},
      {q:"Trichomonas vaginalis causes:", lvl:1, opts:["Urethritis and vaginitis", "Colitis with blood and mucus in the stool", "Chronic enterocolitis with malabsorption", "Meningoencephalitis or ophthalmitis"], a:0, r:"Trichomonas vaginalis causes urethritis, vaginitis. (Sec. XI)"},
      {q:"Naegleria fowleri causes:", lvl:1, opts:["Ophthalmitis without any brain involvement", "Amoebic dysentery and liver abscess formation", "Diarrheal disease with marked malabsorption", "Meningoencephalitis"], a:3, r:"Naegleria fowleri causes meningoencephalitis. (Sec. XI)"},
      {q:"Acanthamoeba spp. cause:", lvl:1, opts:["Colitis restricted to the large bowel mucosa", "Meningoencephalitis or ophthalmitis", "Urethritis and vaginitis in sexually active adults", "Chronic enterocolitis with malabsorption or both"], a:1, r:"Acanthamoeba spp. cause meningoencephalitis or ophthalmitis. (Sec. XI)"},
      {q:"Leishmania donovani causes:", lvl:1, opts:["Cutaneous and mucocutaneous leishmaniasis only", "African sleeping sickness with CNS involvement", "Chagas disease with cardiac and gut involvement", "Kala-azar"], a:3, r:"Leishmania donovani causes kala-azar, while Leishmania spp. cause cutaneous and mucocutaneous leishmaniasis. (Sec. XI)"},
      {q:"Trypanosoma spp. in the bloodstream cause:", lvl:1, opts:["Chagas disease, which is an intracellular infection", "Malaria, with paroxysmal fever, chills and rigors", "Babesiosis, with Maltese cross forms on the smear", "African sleeping sickness"], a:3, r:"Trypanosoma spp. cause African sleeping sickness, and Trypanosoma cruzi causes Chagas disease. (Sec. XI)"},
      {q:"Which five Plasmodium species are named in the trans?", lvl:1, opts:["falciparum, vivax, ovale, knowlesi, malariae", "falciparum, vivax, ovale, microti, divergens", "falciparum, malariae, microti, duncani, venatorum", "vivax, ovale, knowlesi, gambiense, rhodesiense"], a:0, r:"The species are P. falciparum, P. vivax, P. ovale, P. knowlesi, P. malariae. (Sec. XII)"},
      {q:"Malaria is transmitted by:", lvl:1, opts:["Female Anopheles mosquitoes", "Ixodes ticks feeding on an infected reservoir host", "Sandflies biting an infected human or animal", "Triatomine kissing bugs entering through damaged skin"], a:0, r:"Transmission is by female Anopheles mosquitoes, and also by **blood transfusion or contaminated needles**. (Sec. XII)"},
      {q:"Why is transfusion-acquired malaria now uncommon?", lvl:2, opts:["The parasite cannot survive in refrigerated blood", "Donors are routinely given antimalarial prophylaxis", "The parasite requires a mosquito stage to be infective", "Blood screening before transfusion"], a:3, r:"Infection from blood transfusion is not common nowadays due to the advent of blood screening prior to transfusion. (Sec. XII)"},
      {q:"The infectious stage of Plasmodium in the mosquito is the:", lvl:1, opts:["Sporozoite", "Merozoite released when the red cell ruptures", "Gametocyte taken up during the mosquito blood meal", "Hypnozoite lying dormant within the liver cell"], a:0, r:"The infectious stage is sporozoites in female Anopheles salivary glands. (Sec. XII)"},
      {q:"After the mosquito bite, sporozoites invade:", lvl:1, opts:["Red blood cells directly without any liver stage", "Hepatocytes", "Macrophages of the mononuclear phagocyte system", "Endothelial cells lining the small cerebral vessels"], a:1, r:"Mosquito bite leads sporozoites to enter blood and invade hepatocytes. (Sec. XII)"},
      {q:"How many merozoites can one infected hepatocyte produce?", lvl:1, opts:["Approximately one hundred in every reported case", "Up to 30,000", "Between two and four, which then divide in the blood", "Several million, which is why parasitaemia rises fast"], a:1, r:"They multiply inside the liver, up to 30,000 merozoites per cell. (Sec. XII)"},
      {q:"The exoerythrocytic stage of malaria is:", lvl:1, opts:["The stage that produces the paroxysmal fever spikes", "The stage during which the patient becomes comatose", "The sexual stage taken up by the feeding mosquito", "Asymptomatic"], a:3, r:"The **exoerythrocytic stage is asymptomatic**. (Sec. XII)"},
      {q:"Which two species form latent hypnozoites?", lvl:1, opts:["P. falciparum and P. malariae in the liver cell", "P. vivax and P. ovale", "P. knowlesi and P. falciparum in the red cell", "P. malariae and P. knowlesi in the mosquito gut"], a:1, r:"P. vivax and P. ovale form latent hypnozoites, which cause relapses. (Sec. XII)"},
      {q:"P. falciparum ruptures hepatocytes after:", lvl:1, opts:["24 to 72 hours from the time of the mosquito bite", "6 hours, which is why symptoms appear immediately", "8 to 12 weeks", "5 to 15 years, as a late relapse of the infection"], a:2, r:"Rupture of hepatocytes in P. falciparum occurs at 8 to 12 weeks. (Sec. XII)"},
      {q:"Merozoites invade red cells by binding:", lvl:1, opts:["The ACE2 receptor on the red cell membrane", "Glycophorin", "CR2 or CD21 on the red cell surface protein", "Band 3 together with the spectrin cytoskeleton"], a:1, r:"Merozoites invade RBCs and bind glycophorin, which carries sialic acid residues. (Sec. XII)"},
      {q:"Inside the red cell, a trophozoite is recognised by:", lvl:1, opts:["A single chromatin mass", "Multiple chromatin masses within one organism", "A tetrad arranged as a cross within the cell", "Dark brown hemozoin pigment in the cytoplasm"], a:0, r:"Trophozoite has a single chromatin mass, while schizont has multiple chromatin masses that become new merozoites. (Sec. XII)"},
      {q:"Paroxysmal fever, chills and rigors follow:", lvl:2, opts:["Invasion of the hepatocyte by the sporozoite", "Formation of gametocytes within the red cell", "Sequestration of infected cells on the endothelium", "Red cell lysis releasing merozoites"], a:3, r:"RBC lysis releases merozoites, giving paroxysmal fever, chills and rigors via cytokines such as TNF. (Sec. XII)"},
      {q:"The fever periodicity in malaria is:", lvl:1, opts:["6 to 12 hours in all of the five species", "8 to 12 weeks after the mosquito has bitten", "5 to 15 years after the initial exposure", "24 to 72 hours"], a:3, r:"Periodicity of fever is 24 to 72 hours and varies by species. (Sec. XII)"},
      {q:"Why does fever periodicity differ between Plasmodium species?", lvl:2, opts:["Each species produces a different pyrogenic cytokine", "Each species has a different incubation period in liver", "The timing of red cell lysis differs between species", "Only P. falciparum produces fever, the others do not"], a:2, r:"Different species vary in their fever periodicity because the timing of RBC lysis differs, as each species has a propensity to infect different types of RBCs. (Sec. XII)"},
      {q:"Which species can infect red cells of all ages?", lvl:1, opts:["P. vivax, which prefers the younger red blood cells", "P. malariae, which prefers the older red blood cells", "P. ovale, which forms hypnozoites within the liver", "P. falciparum"], a:3, r:"P. falciparum is able to infect all ages of red cell, and it **infects RBCs of all ages**. (Sec. XII)"},
      {q:"PfEMP1 contributes to severe malaria by:", lvl:2, opts:["Lysing the red cell membrane from within the cell", "Blocking phagosome and lysosome fusion in macrophages", "Acting as a decoy receptor that mops up interferon", "Forming knobs that bind endothelial ligands"], a:3, r:"PfEMP1 forms knobs on RBCs and binds endothelial ligands, which leads to decreased tissue perfusion, then ischemia and cerebral malaria. (Sec. XII)"},
      {q:"GPI-linked proteins from infected red cells cause:", lvl:2, opts:["Direct lysis of the uninfected neighbouring red cells", "Cytokine release", "Formation of hypnozoites within the hepatocyte", "Switching of the parasite surface antigen coat"], a:1, r:"GPI-linked proteins from infected RBCs lead to cytokine release, giving **increased fever and tissue damage**. (Sec. XII)"},
      {q:"HbS and HbC protect against malaria because affected red cells:", lvl:2, opts:["Cannot be entered by the merozoite at any stage", "Lack the glycophorin receptor needed for invasion", "Sickle at low oxygen and are sequestered by the spleen", "Contain enzymes that digest the parasite directly"], a:2, r:"RBCs with HbS and HbC tend to sickle at low oxygen levels, causing a tendency for them to be sequestered by the spleen, which decreases RBC survival. (Sec. XII)"},
      {q:"Alpha and beta thalassemia protect against malaria because:", lvl:2, opts:["The red cell membrane lacks the Duffy antigen", "Defective globin chains shorten red cell survival", "G6PD activity is reduced within the red cell", "The spleen is enlarged and clears parasites faster"], a:1, r:"Defective globin chains mean RBCs tend to be sequestered by the spleen, giving **decreased RBC survival**. (Sec. XII)"},
      {q:"The enzyme defect that protects against malaria is:", lvl:1, opts:["Pyruvate kinase deficiency of the glycolytic pathway", "Adenosine deaminase deficiency of the lymphocyte", "Hexokinase deficiency affecting red cell glucose use", "G6PD deficiency"], a:3, r:"**Enzyme defects: G6PD deficiency.** (Sec. XII)"},
      {q:"P. vivax enters the red cell via:", lvl:1, opts:["Glycophorin carrying its sialic acid residues", "Band 3 together with the spectrin cytoskeleton", "The ACE2 receptor on the red cell membrane", "The Duffy antigen"], a:3, r:"P. vivax enters RBC via Duffy antigen, and most West Africans lack Duffy so they are resistant. (Sec. XII)"},
      {q:"The asexual stages identified on a Giemsa smear are:", lvl:1, opts:["Gametocytes and the sporozoite forms", "Trophozoites and schizonts", "Hypnozoites lying dormant in the hepatocyte", "Merozoites still within the liver cell cytoplasm"], a:1, r:"Asexual stages: trophozoites and schizonts. (Sec. XII)"},
      {q:"Thick and thin smears are used for:", lvl:1, opts:["Detection of circulating malaria antigen only", "Confirmation of the species by gene sequencing", "Identification and quantification of malaria", "Measurement of the host antibody response"], a:2, r:"For staining, we have thick and thin smears for the identification and quantification of malaria. (Sec. XII)"},
      {q:"Immunochromatographic antigen detection for malaria:", lvl:2, opts:["Is rapid but must be confirmed by smear", "Replaces the blood smear in every clinical situation", "Is the most sensitive test available for species typing", "Can only be performed on cerebrospinal fluid samples"], a:0, r:"Immunochromatographic antigen detection is rapid, but must be confirmed by smear. (Sec. XII)"},
      {q:"PCR in malaria is particularly useful for:", lvl:2, opts:["Rapid bedside diagnosis within a few minutes", "Quantifying the level of parasitaemia in the blood", "Confirmation of species, which is important for therapy", "Detecting antibodies from a previous infection"], a:2, r:"PCR and molecular assays are more sensitive, useful for confirmation of species, and important for therapy. (Sec. XII)"},
      {q:"Babesiosis is transmitted by:", lvl:1, opts:["Mosquitoes of the genus Anopheles species", "Sandflies biting an infected human or animal", "Black flies breeding near fast-flowing rivers", "Ticks"], a:3, r:"Babesiosis is **tick-borne**, with **Ixodes** vectors. (Sec. XIII)"},
      {q:"The reservoir of Babesia microti is the:", lvl:1, opts:["Dog, which is also the definitive host of Echinococcus", "Cat, which sheds unsporulated oocysts in its feces", "White-footed mouse", "Pig, which carries the larval cysticerci in its muscle"], a:2, r:"The reservoir is the white-footed mouse, with **persistent low parasitemia**. (Sec. XIII)"},
      {q:"Why does Babesia microti pose a transfusion risk?", lvl:2, opts:["It is present in the plasma rather than in the cells", "It survives in refrigerated blood", "It forms a latent stage in the donor's liver cells", "It resists every method of donor screening available"], a:1, r:"B. microti survives in refrigerated blood, so **donor screening** is needed. (Sec. XIII)"},
      {q:"Babesiosis is severe or fatal in which patients?", lvl:1, opts:["Children between five and ten years of age", "Pregnant women in the third trimester only", "Patients with an intact and functioning spleen", "Debilitated or splenectomized patients"], a:3, r:"It is **mostly asymptomatic or flu-like**, but severe or fatal in debilitated or splenectomized patients. (Sec. XIII)"},
      {q:"On a blood smear, Babesia differs from P. falciparum because it has:", lvl:2, opts:["A single large chromatin mass in every parasite", "A thick capsule surrounding each of the organisms", "No hemozoin pigment", "Gametocytes with a characteristic banana shape"], a:2, r:"The organisms resemble P. falciparum ring stages but have no hemozoin pigment. (Sec. XIII)"},
      {q:"The diagnostic form of Babesia on a smear is the:", lvl:1, opts:["Maltese cross tetrad", "Banana-shaped gametocyte within the red cell", "Schizont containing multiple chromatin masses", "Knob-covered red cell adherent to endothelium"], a:0, r:"**Maltese cross tetrads are diagnostic.** (Sec. XIII)"},
      {q:"Parasitemia in a splenectomized patient with B. microti may reach:", lvl:1, opts:["1 percent, which is the level seen in mild cases", "5 percent at the very most in any circumstance", "30 percent", "90 percent, at which point death is inevitable"], a:2, r:"Parasitemia is 1 percent in mild cases and up to 30 percent in splenectomized patients. (Sec. XIII)"},
      {q:"Leishmaniasis is transmitted by the bite of:", lvl:1, opts:["Sandflies", "Tsetse flies of the genus Glossina species", "Black flies breeding in fast-flowing rivers", "Ixodes ticks feeding on a mouse reservoir"], a:0, r:"Transmission is by the bite of infected sandflies. (Sec. XIV)"},
      {q:"The Leishmania form that develops in the sandfly is the:", lvl:1, opts:["Amastigote, which multiplies in host macrophages", "Trypomastigote circulating in the bloodstream", "Promastigote", "Bradyzoite lying latent within a tissue cyst"], a:2, r:"The promastigote develops extracellularly in the sandfly, while the **amastigote multiplies in host macrophages**. (Sec. XIV)"},
      {q:"The most serious form of leishmaniasis is:", lvl:1, opts:["Cutaneous leishmaniasis, which is the commonest form", "Visceral leishmaniasis", "Mucocutaneous leishmaniasis of the nasopharynx", "Diffuse cutaneous leishmaniasis covering the body"], a:1, r:"Visceral leishmaniasis, kala-azar, is the most serious form, fatal if untreated. (Sec. XIV)"},
      {q:"The clinical features of kala-azar are:", lvl:1, opts:["Ulcers on exposed skin with heaped-up raised borders", "Destructive lesions of the nasopharyngeal structures", "Hepatosplenomegaly, lymphadenopathy, pancytopenia, fever", "Nodular lesions eventually covering the whole body"], a:2, r:"Clinical features are **hepatosplenomegaly, lymphadenopathy, pancytopenia, fever, weight loss**. (Sec. XIV)"},
      {q:"The commonest form of leishmaniasis is:", lvl:1, opts:["Visceral leishmaniasis, which is fatal if untreated", "Mucocutaneous leishmaniasis of the nasopharynx", "Cutaneous leishmaniasis", "Diffuse cutaneous leishmaniasis with many nodules"], a:2, r:"Cutaneous leishmaniasis is the most common form. (Sec. XIV)"},
      {q:"The cutaneous leishmaniasis lesion evolves as:", lvl:1, opts:["A vesicle that crusts over and heals without a scar", "A nodule that calcifies and becomes visible on imaging", "A tense fluctuant cyst filled with clear watery fluid", "A papule, then a slowly expanding ulcer with heaped borders"], a:3, r:"The lesion is a papule, then a shallow, slowly expanding ulcer with heaped-up borders. (Sec. XIV)"},
      {q:"Microscopy of cutaneous leishmaniasis shows:", lvl:2, opts:["Foamy macrophages stuffed with countless organisms", "Eggs surrounded by dense eosinophilic granulomas", "Pseudocysts of amastigotes within muscle fibres", "Granulomatous inflammation, many giant cells, few parasites"], a:3, r:"Microscopy shows **granulomatous inflammation, many giant cells, few parasites**. (Sec. XIV)"},
      {q:"Diffuse cutaneous leishmaniasis shows microscopically:", lvl:2, opts:["Aggregates of foamy macrophages stuffed with Leishmania", "Granulomas with many giant cells and very few parasites", "Dense plasma cell infiltrates with no visible organisms", "Thin-walled cysts containing crescent-shaped bradyzoites"], a:0, r:"Microscopy shows **aggregates of foamy macrophages stuffed with Leishmania**. (Sec. XIV)"},
      {q:"Which African trypanosome subspecies is zoonotic and acute?", lvl:1, opts:["T. b. rhodesiense", "T. b. gambiense, which is chronic and human-to-human", "Trypanosoma cruzi, which is transmitted by kissing bugs", "Leishmania donovani, which is spread by sandflies"], a:0, r:"T. b. rhodesiense is East and Southern Africa, zoonotic, acute and virulent. (Sec. XV)"},
      {q:"Which African trypanosome subspecies is chronic and human-to-human?", lvl:1, opts:["T. b. rhodesiense, which is zoonotic and acutely virulent", "Trypanosoma cruzi, whose target organ is the heart", "Babesia divergens, which is transmitted by Ixodes ticks", "T. b. gambiense"], a:3, r:"T. b. gambiense is West and Central Africa, human-to-human, chronic. (Sec. XV)"},
      {q:"The vector of African trypanosomiasis is the:", lvl:1, opts:["Sandfly, which also transmits Leishmania species", "Tsetse fly", "Black fly, which breeds near fast-flowing rivers", "Triatomine bug, which feeds at night on the face"], a:1, r:"The vector is the tsetse fly (Glossina spp.), which **transmits extracellular trypomastigotes**. (Sec. XV)"},
      {q:"Which investigation is essential for CNS involvement in African trypanosomiasis?", lvl:1, opts:["Blood culture repeated on three separate days", "Serology for antibody against the parasite coat", "CSF check", "Skin biopsy taken from the site of the initial bite"], a:2, r:"**CSF check is essential for CNS involvement.** (Sec. XV)"},
      {q:"African trypanosomes are covered by:", lvl:1, opts:["Variant Surface Glycoprotein", "A polysaccharide capsule resisting phagocytosis", "Host complement regulatory proteins they express", "A laminated wall surrounded by a fibrous capsule"], a:0, r:"Parasites are covered by Variant Surface Glycoprotein (VSG). (Sec. XV)"},
      {q:"The waves of fever in African trypanosomiasis occur because:", lvl:2, opts:["The parasite ruptures red cells at a fixed interval", "Parasites switch VSG and a new clone multiplies", "The host develops a new fever with each tsetse bite", "The organism alternates between blood and lymph node"], a:1, r:"Some parasites switch VSG, escape the immune response, and a new clone multiplies, so the **cycle repeats, giving waves of fever**. (Sec. XV)"},
      {q:"Chagas disease is transmitted by:", lvl:1, opts:["Triatomine kissing bugs", "Tsetse flies of the genus Glossina species", "Anopheles mosquitoes taking a blood meal", "Freshwater snails releasing swimming cercariae"], a:0, r:"The vector is triatomine kissing bugs, where parasites enter via damaged skin or mucosa. (Sec. XVI)"},
      {q:"The reservoirs of Trypanosoma cruzi are:", lvl:1, opts:["Sheep and cattle grazing near human dwellings", "The white-footed mouse in endemic woodland areas", "Freshwater snails in slow-moving rivers and lakes", "Cats, dogs, rodents"], a:3, r:"Reservoirs are cats, dogs, rodents. (Sec. XVI)"},
      {q:"The site of entry in Chagas disease appears as:", lvl:1, opts:["A shallow expanding ulcer with heaped-up borders", "A painless chancre that persists for several months", "A transient erythematous nodule", "A grape-sized opalescent cyst beneath the skin"], a:2, r:"The site of entry is a transient erythematous nodule. (Sec. XVI)"},
      {q:"Chagas disease is diagnosed in the acute phase by:", lvl:1, opts:["Serology, which is used in the chronic phase", "CSF examination for trypomastigote forms", "Muscle biopsy showing encysted coiled larvae", "Blood smear"], a:3, r:"Diagnosis is by blood smear in acute disease, serology in chronic disease. (Sec. XVI)"},
      {q:"What must Trypanosoma cruzi be exposed to in order to develop?", lvl:2, opts:["An extracellular environment of high oxygen tension", "The acidic environment of the stomach after ingestion", "The salivary gland of the insect vector before entry", "The phagolysosome"], a:3, r:"**Phagolysosome exposure is required for amastigote development.** (Sec. XVI)"},
      {q:"The target organ in Chagas disease is the:", lvl:1, opts:["Liver, which develops pipestem fibrosis over time", "Heart", "Bladder, which may develop a carcinoma eventually", "Lymphatics, whose obstruction gives elephantiasis"], a:1, r:"The target organ is the heart, and it is a **major cause of sudden death**. (Sec. XVI)"},
      {q:"Amastigote clusters in myocardial fibers are called:", lvl:1, opts:["Pseudocysts", "Granulomas with multinucleated giant cells", "Onchocercomas within a fibrous capsule", "Hydatid cysts with a laminated wall"], a:0, r:"**Amastigote clusters form pseudocysts in myocardial fibers.** (Sec. XVI)"},
      {q:"Chronic Chagas disease develops in what proportion of patients?", lvl:1, opts:["Fewer than five percent of all infected patients", "Ninety percent of all patients who are infected", "20 to 30 percent", "Half of all patients, within the first year or two"], a:2, r:"Chronic disease occurs in 20 to 30 percent, 5 to 15 years later. (Sec. XVI)"},
      {q:"The gastrointestinal complications of chronic Chagas disease are:", lvl:1, opts:["Pipestem fibrosis with portal hypertension and varices", "Obstruction by adult worms and biliary tree migration", "Megacolon and megaesophagus", "Chronic enterocolitis with malabsorption of nutrients"], a:2, r:"**Complications: dilated cardiomyopathy, arrhythmias, megacolon, megaesophagus.** (Sec. XVI)"},
      {q:"The definitive host of Toxoplasma gondii is the:", lvl:1, opts:["Dog, which is also the host of Echinococcus granulosus", "Cat", "Pig, which carries the tissue cysts in its muscle", "Fox, which is the definitive host of E. multilocularis"], a:1, r:"The definitive host is the cat, which sheds unsporulated oocysts in feces that **sporulate in the environment**. (Sec. XVII)"},
      {q:"Toxoplasma tissue cysts are acquired by eating:", lvl:1, opts:["Undercooked beef or freshwater fish only", "Raw vegetables washed in contaminated water", "Unpasteurised milk from an infected animal", "Undercooked pork, lamb, venison, shellfish"], a:3, r:"Transmission is by ingestion of tissue cysts in undercooked pork, lamb, venison, shellfish. (Sec. XVII)"},
      {q:"In most immunocompetent people, toxoplasmosis is:", lvl:1, opts:["Asymptomatic", "A severe febrile illness requiring hospital admission", "A chronic diarrhoeal illness with malabsorption", "Rapidly fatal unless treated within the first week"], a:0, r:"It is usually asymptomatic, because the immune system controls infection, and **infection persists in latent form**. (Sec. XVII)"},
      {q:"What proportion of patients develop ocular disease or a mononucleosis-like illness?", lvl:1, opts:["Between 20 and 30 percent of those infected", "About half of all patients who become infected", "Nearly all patients, since latency is uncommon", "Less than 10 percent"], a:3, r:"Less than 10 percent get ocular disease or a mononucleosis-like illness. (Sec. XVII)"},
      {q:"The latent, reversible tissue form of Toxoplasma is the:", lvl:1, opts:["Tachyzoite, which localises rapidly in the tissues", "Sporozoite released from the ingested oocyst", "Oocyst shed in the feces of the definitive host", "Bradyzoite"], a:3, r:"**Tachyzoites become bradyzoites**, which are **latent and reversible**. (Sec. XVII)"},
      {q:"Toxoplasma bradyzoites are described as:", lvl:1, opts:["Coiled and about one millimetre in length", "Elongated oval and flattened on one side", "Arranged as a tetrad in a cross formation", "Crescent-shaped, 1.5 by 7 micrometres"], a:3, r:"The cyst has a thin wall, containing crescent-shaped bradyzoites of 1.5 by 7 micrometres. (Sec. XVII)"},
      {q:"Intact Toxoplasma cysts in tissue provoke:", lvl:2, opts:["A dense eosinophil-rich granulomatous reaction", "Calcification within six hours of their formation", "Immediate necrosis of the surrounding muscle", "No inflammation, and may persist lifelong"], a:3, r:"Intact cysts may persist lifelong with no inflammation. (Sec. XVII)"},
      {q:"The usual diagnostic method for toxoplasmosis is:", lvl:1, opts:["Muscle biopsy stained with haematoxylin and eosin", "Stool examination for oocysts over three days", "Serology", "Blood culture incubated for up to six weeks"], a:2, r:"Diagnosis: serology is usual, with **biopsy** and PCR on blood or CSF as alternatives. (Sec. XVII)"},
      {q:"Which features occur in a surviving fetus with congenital toxoplasmosis?", lvl:1, opts:["Elephantiasis of the limbs with thickened skin", "Pipestem fibrosis of the liver with portal hypertension", "Dilated cardiomyopathy with megacolon and arrhythmias", "Hydrocephalus, microcephaly, cerebral calcifications"], a:3, r:"If the fetus survives there is hydrocephalus, microcephaly, cerebral calcifications, neurocognitive deficits, chorioretinitis. (Sec. XVII)"},
      {q:"Metazoal infections are diagnosed by:", lvl:1, opts:["Blood culture incubated for several weeks", "Measurement of the serum complement level", "Detection of circulating antigen by a rapid test", "Microscopic identification of larvae or ova"], a:3, r:"Diagnosis is by microscopic identification of larvae or ova in excretions or tissues, and by serology. (Sec. XVIII)"},
      {q:"How many cases of strongyloidiasis occur worldwide?", lvl:1, opts:["Fewer than one million in total worldwide", "Over two billion people are infected at any time", "About ten thousand, confined to a single region", "30 to 100 million"], a:3, r:"Epidemiology is 30 to 100 million cases, in the **tropics and subtropics**. (Sec. XIX)"},
      {q:"The infective stage of Strongyloides is the:", lvl:1, opts:["Rhabditiform larva excreted in the feces", "Egg, which must be swallowed to cause infection", "Adult worm living in the duodenal crypt", "Filariform larva"], a:3, r:"The infective stage, the filariform larvae, develops in the soil, while the rhabditiform larvae are non-infective. (Sec. XIX)"},
      {q:"Autoinfection in strongyloidiasis means that:", lvl:2, opts:["Eggs are swallowed again after being coughed up", "The patient reinfects themselves from contaminated soil", "The worm migrates from the gut into the lung and back", "The larval maturation step happens inside the body"], a:3, r:"In autoinfection, this process occurs inside the body, allowing filariform larvae to cause another round of infection. (Sec. XIX)"},
      {q:"Which four risk factors predispose to Strongyloides hyperinfection?", lvl:1, opts:["Smoking, influenza, ventilation and cystic fibrosis", "Steroids, HTLV-1, transplant, lymphoma", "Splenectomy, complement defects and neutrophil defects", "Pregnancy, malnutrition, old age and diabetes mellitus"], a:1, r:"Immunocompromised patients on steroids, with HTLV-1, after transplant, or with lymphoma develop **hyperinfection**, which is **fatal**. (Sec. XIX)"},
      {q:"The named complication of Strongyloides hyperinfection is:", lvl:2, opts:["Complete obstruction of the gastrointestinal tract", "Loeffler syndrome with eosinophilic pneumonitis", "Sepsis from intestinal wall damage", "Portal hypertension with oesophageal varices"], a:2, r:"The complication is sepsis from intestinal wall damage. (Sec. XIX)"},
      {q:"In mild strongyloidiasis, larvae are found in:", lvl:1, opts:["Duodenal crypts", "The colonic submucosa and the blood vessels", "The skeletal muscle of the diaphragm and deltoid", "Subcutaneous nodules surrounded by fibrous tissue"], a:0, r:"In mild infection there are larvae in duodenal crypts, with an **eosinophil-rich infiltrate plus mucosal edema**. (Sec. XIX)"},
      {q:"In disseminated strongyloidiasis, larvae may appear in:", lvl:1, opts:["Urine collected over a twenty four hour period", "Sputum", "Cerebrospinal fluid in almost every reported case", "The anterior chamber of the eye on slit lamp exam"], a:1, r:"Worms at all stages may spread to skin and lungs, and **larvae or worms may appear in sputum**. (Sec. XIX)"},
      {q:"Adult Ascaris worms measure:", lvl:1, opts:["About one millimetre in overall length", "Several meters, like the adult tapeworm", "1.5 by 7 micrometres in greatest dimension", "15 to 35 cm"], a:3, r:"Adults of 15 to 35 cm live mainly in the jejunum. (Sec. XX)"},
      {q:"How many eggs does a female Ascaris release daily?", lvl:1, opts:["About two hundred in every single day", "About twenty, which is why spread is slow", "About 200,000", "Several million, released into the bloodstream"], a:2, r:"Each female releases about 200,000 eggs per day in stool. (Sec. XX)"},
      {q:"Ascaris larvae mature in the lungs over:", lvl:1, opts:["6 hours after the eggs have been swallowed", "10 to 14 days", "8 to 12 weeks, as with the malaria liver stage", "5 to 15 years, which is why disease appears late"], a:1, r:"They travel via blood and lymph to the lungs, maturing over 10 to 14 days. (Sec. XX)"},
      {q:"Loeffler syndrome is:", lvl:1, opts:["Obstruction of the bile duct by a migrating worm", "Hypersensitivity to microfilariae within the lungs", "Granulomatous inflammation around schistosome eggs", "Eosinophilic pneumonitis caused by ascariasis"], a:3, r:"Loeffler syndrome is eosinophilic pneumonitis caused by Ascariasis. (Sec. XX)"},
      {q:"The complications of heavy Ascaris burden are:", lvl:1, opts:["Sepsis arising from intestinal wall damage", "Portal hypertension with oesophageal varices", "Lymphatic obstruction leading to elephantiasis", "Obstruction and biliary tree migration"], a:3, r:"Complications: obstruction, biliary tree migration, which may sometimes cause complete obstruction of the GIT. (Sec. XX)"},
      {q:"The most common helminthic infection worldwide is:", lvl:1, opts:["Ascariasis, which also has a pulmonary phase", "Enterobiasis", "Strongyloidiasis, with 30 to 100 million cases", "Schistosomiasis, which is a major cause of death"], a:1, r:"Enterobiasis is worldwide and is the most common helminthic infection. (Sec. XXI)"},
      {q:"Adult pinworms live in the:", lvl:1, opts:["Cecum and appendix", "Jejunum, like the adult Ascaris worms", "Duodenal crypts of the small intestinal mucosa", "Hepatic and portal veins draining the intestine"], a:0, r:"Eggs hatch in the small intestine, and adults live in the cecum and appendix. (Sec. XXI)"},
      {q:"Pinworm eggs become infectious after:", lvl:1, opts:["10 to 14 days of maturation in the lungs", "8 to 12 weeks within the human liver cell", "Several weeks of sporulation in the environment", "About 6 hours"], a:3, r:"Eggs mature and become infectious in about 6 hours. (Sec. XXI)"},
      {q:"The age group most affected by pinworm is:", lvl:1, opts:["Adults between forty and sixty years of age", "Infants under the age of six months only", "Children 5 to 10 years old", "The elderly, especially in residential care"], a:2, r:"Most affected: children 5 to 10 years old. (Sec. XXI)"},
      {q:"The main symptom of enterobiasis is:", lvl:1, opts:["Perianal itching", "Profuse watery diarrhoea with dehydration", "Right upper quadrant pain radiating to the back", "Fever with chills occurring every 48 to 72 hours"], a:0, r:"The main symptom is perianal itching, pruritus ani, from local inflammation. (Sec. XXI)"},
      {q:"The most severe of the rare pinworm complications is:", lvl:1, opts:["Vulvovaginitis in prepubertal girls", "Abdominal pain with nausea and vomiting", "Appendicitis requiring urgent operation", "Rectal prolapse"], a:3, r:"Rare: vulvovaginitis, rectal prolapse, which is the most severe. (Sec. XXI)"},
      {q:"Pinworm eggs are described as:", lvl:1, opts:["Round with a thick radially striated shell", "Crescent-shaped and 1.5 by 7 micrometres", "Arranged as tetrads in a cross formation", "Elongated oval, flattened on one side"], a:3, r:"Eggs: elongated oval, flattened on one side. (Sec. XXI)"}
    ]},
    {key:"cases", label:"Clinical Application", items:[
      {q:"A 30-year-old returns from West Africa with fever every 48 hours, and the smear shows ring forms in red cells of every age. The species is:", lvl:3, opts:["P. vivax, which prefers the younger red blood cells", "P. falciparum", "P. malariae, which prefers the older red blood cells", "P. ovale, which forms hypnozoites within the liver"], a:1, r:"P. falciparum infects RBCs of all ages, which is the feature that makes it the dangerous species. (Sec. XII)"},
      {q:"That patient becomes confused and comatose. The mechanism is:", lvl:3, opts:["Direct invasion of neurons by the parasite itself", "Sequestration of infected red cells blocking blood flow", "Bacterial sepsis from translocation across the gut wall", "Immune complex deposition within the cerebral vessels"], a:1, r:"Rosetting and sequestration of infected RBCs block blood flow, which leads to decreased tissue perfusion, then ischemia and cerebral malaria. (Sec. XII)"},
      {q:"A patient treated for malaria relapses eight months later with no new exposure. The species is:", lvl:3, opts:["P. vivax or P. ovale", "P. falciparum, which infects red cells of all ages", "P. malariae, which has the longest fever interval", "P. knowlesi, which is acquired from macaque monkeys"], a:0, r:"P. vivax and P. ovale form latent hypnozoites, which cause relapses. (Sec. XII)"},
      {q:"A West African man is repeatedly exposed to P. vivax but never infected. The explanation is:", lvl:3, opts:["He carries two copies of the sickle haemoglobin gene", "He has an enlarged spleen that clears all parasites", "He lacks the Duffy antigen", "He was vaccinated with the RTS, S/AS01 vaccine"], a:2, r:"P. vivax enters RBC via Duffy antigen, and most West Africans lack Duffy so they are resistant. (Sec. XII)"},
      {q:"A child with sickle cell trait has milder malaria than her sibling. The protective mechanism is:", lvl:4, opts:["The parasite cannot bind glycophorin on her red cells", "Infected cells sickle and are sequestered by the spleen", "Her red cells lack the Duffy antigen used for entry", "Her spleen has been removed so parasites cannot lodge"], a:1, r:"RBCs with HbS and HbC tend to sickle at low oxygen levels, causing a tendency for them to be sequestered by the spleen, which decreases RBC survival. (Sec. XII)"},
      {q:"A rapid antigen test for malaria is positive in a febrile traveller. The correct next step is:", lvl:3, opts:["Confirm by smear", "Begin treatment and perform no further testing at all", "Repeat the same rapid test after twenty four hours", "Send serology to confirm the species involved"], a:0, r:"Immunochromatographic antigen detection is rapid, but must be confirmed by smear. (Sec. XII)"},
      {q:"A splenectomized man from New England has fever and a smear showing ring forms with no pigment, some in tetrads. The diagnosis is:", lvl:3, opts:["Babesiosis", "Falciparum malaria acquired during recent travel", "African trypanosomiasis with bloodstream parasites", "Visceral leishmaniasis with parasitised macrophages"], a:0, r:"Babesia resembles P. falciparum ring stages but has no hemozoin pigment, and **Maltese cross tetrads are diagnostic**. (Sec. XIII)"},
      {q:"His parasitemia is 28 percent. The reason it is so high is:", lvl:4, opts:["He was infected by transfusion rather than a tick", "He also has falciparum malaria at the same time", "Babesia multiplies faster than any other protozoan", "He has no spleen to clear infected red cells"], a:3, r:"Parasitemia reaches **up to 30 percent in splenectomized patients**, and disease is severe or fatal in debilitated or splenectomized patients. (Sec. XIII)"},
      {q:"A transfusion recipient develops babesiosis although the blood was refrigerated. This is possible because:", lvl:3, opts:["The organism multiplies within the storage bag", "The tick vector was present in the collection room", "B. microti survives in refrigerated blood", "Refrigeration activates the organism from latency"], a:2, r:"B. microti survives in refrigerated blood, so **donor screening** is needed. (Sec. XIII)"},
      {q:"A child from South Asia has fever, massive hepatosplenomegaly, pancytopenia and weight loss. The diagnosis is:", lvl:3, opts:["Cutaneous leishmaniasis with a single skin ulcer", "Chagas disease with cardiac and gut involvement", "Visceral leishmaniasis", "African trypanosomiasis with repeated fever waves"], a:2, r:"**Visceral leishmaniasis, kala-azar**, gives hepatosplenomegaly, lymphadenopathy, pancytopenia, fever, weight loss, and is **fatal if untreated**. (Sec. XIV)"},
      {q:"A biopsy from that child shows macrophages filled with small round organisms. These are:", lvl:3, opts:["Amastigotes", "Promastigotes, which develop only in the sandfly", "Bradyzoites within a thin-walled tissue cyst", "Trypomastigotes circulating in the bloodstream"], a:0, r:"The **amastigote multiplies in host macrophages**, and amastigotes proliferate, macrophages die, and the parasite spreads to new cells. (Sec. XIV)"},
      {q:"A traveller has a slowly expanding skin ulcer with heaped-up borders, and the biopsy shows granulomas with few parasites. This is:", lvl:3, opts:["Cutaneous leishmaniasis", "Diffuse cutaneous leishmaniasis covering the body", "Mucocutaneous disease of the nasopharyngeal area", "Cysticercosis presenting as a nodule in the skin"], a:0, r:"The lesion is a papule, then a shallow, slowly expanding ulcer with heaped-up borders, and microscopy shows **granulomatous inflammation, many giant cells, few parasites**. (Sec. XIV)"},
      {q:"Another patient has nodules covering the whole body, and the biopsy shows foamy macrophages packed with organisms. Compared with the previous patient, this one has:", lvl:4, opts:["A more recent infection of only a few weeks", "Poorer T-cell function", "A different species that cannot be identified", "A better immune response to the same organism"], a:1, r:"In **diffuse cutaneous leishmaniasis** there are aggregates of foamy macrophages stuffed with Leishmania, and **pathogenesis is worsened by impaired T-cell function**. (Sec. XIV)"},
      {q:"A patient from East Africa has recurrent fever spikes every few days, with slender flagellates on the blood smear. The diagnosis is:", lvl:3, opts:["Chagas disease with amastigotes in the myocardium", "T. b. rhodesiense infection", "Falciparum malaria with 48 hour fever periodicity", "Visceral leishmaniasis with amastigotes in macrophages"], a:1, r:"T. b. rhodesiense is East and Southern Africa, zoonotic, acute and virulent, and the vector is the **tsetse fly**. (Sec. XV)"},
      {q:"The repeated fever spikes in that patient are explained by:", lvl:4, opts:["Synchronous rupture of infected red blood cells", "Repeated bites from the tsetse fly every few days", "Successive clones expressing new VSG coats", "Cyclical release of toxin from the parasite surface"], a:2, r:"Some parasites switch VSG, escape the immune response, and a new clone multiplies, so the **cycle repeats, giving waves of fever**. (Sec. XV)"},
      {q:"He becomes drowsy and confused. The essential investigation is:", lvl:3, opts:["CSF check", "Repeat blood smear taken during a fever spike", "Serology for antibody against the surface coat", "CT of the abdomen to look for splenomegaly"], a:0, r:"**CSF check is essential for CNS involvement.** (Sec. XV)"},
      {q:"A patient from rural Latin America has an enlarged heart, arrhythmias and megacolon fifteen years after an insect bite. The diagnosis is:", lvl:3, opts:["Chronic Chagas disease", "African trypanosomiasis with CNS invasion", "Visceral leishmaniasis with hepatosplenomegaly", "Hydatid disease with cysts in the heart and gut"], a:0, r:"Chronic disease occurs in 20 to 30 percent, 5 to 15 years later, with **dilated cardiomyopathy, arrhythmias, megacolon, megaesophagus**. (Sec. XVI)"},
      {q:"His myocardium at autopsy shows thinning at the left ventricular apex. This is characteristic of:", lvl:4, opts:["Chronic Chagas cardiomyopathy", "Acute Chagas myocarditis with pseudocysts", "Rheumatic heart disease from antigen mimicry", "Trichinella larvae encysted in the cardiac muscle"], a:0, r:"Chronic morphology includes LV apex thinning or aneurysmal dilation, and **end-stage Chagas cardiomyopathy may require transplant**. (Sec. XVI)"},
      {q:"A patient in the acute phase of Chagas disease has myocardial fibres containing clusters of amastigotes. These are called:", lvl:3, opts:["Pseudocysts", "Hydatid cysts with a laminated outer wall", "Granulomas containing multinucleated giant cells", "Onchocercomas surrounded by fibrous capsule"], a:0, r:"Amastigote clusters form pseudocysts in myocardial fibers, alongside **diffuse myocarditis**. (Sec. XVI)"},
      {q:"A pregnant woman with a new Toxoplasma infection delivers an infant with hydrocephalus and cerebral calcifications. The route of transmission was:", lvl:3, opts:["Ingestion of tissue cysts by the infant after birth", "Vertical, during active maternal infection", "Breast milk during the first weeks of feeding", "Contact with cat litter during the neonatal period"], a:1, r:"Vertical transmission occurs through active maternal infection during pregnancy, and the fetus may have **hydrocephalus, microcephaly, cerebral calcifications**. (Sec. XVII)"},
      {q:"A patient with AIDS develops cerebral toxoplasmosis years after a negative travel history. The explanation is:", lvl:4, opts:["A new infection acquired from undercooked meat", "Reactivation of latent bradyzoite cysts", "Transfusion of blood from an infected donor", "Direct invasion of the brain by the oocyst stage"], a:1, r:"Infection persists in latent form, and **tachyzoites become bradyzoites**, which are **latent and reversible**. (Sec. XVII)"},
      {q:"A muscle biopsy shows a thin-walled cyst containing crescent-shaped organisms with no surrounding inflammation. This is:", lvl:3, opts:["A Toxoplasma tissue cyst", "A Trichinella larva within its muscle capsule", "A cysticercus with its invaginated scolex", "A hydatid cyst containing hydatid sand"], a:0, r:"Toxoplasma cysts have a **thin wall, containing crescent-shaped bradyzoites**, and intact cysts may persist lifelong with no inflammation. (Sec. XVII)"},
      {q:"A man on long-term steroids develops diarrhoea, then Gram-negative sepsis, and larvae are seen in his sputum. The diagnosis is:", lvl:3, opts:["Ascariasis with the usual pulmonary migratory phase", "Enterobiasis with heavy intestinal worm burden", "Strongyloides hyperinfection", "Trichinellosis with larvae encysting in the muscle"], a:2, r:"**Hyperinfection** occurs in patients on **steroids**, with worms at all stages spreading to skin and lungs, and the complication is **sepsis from intestinal wall damage**. (Sec. XIX)"},
      {q:"Why can Strongyloides persist in one host for decades without reinfection from soil?", lvl:4, opts:["The adult worm can live for more than fifty years", "Eggs remain dormant in the duodenal crypts", "Autoinfection completes the larval cycle internally", "The larvae encyst in muscle and calcify slowly"], a:2, r:"In autoinfection, this process occurs inside the body, allowing filariform larvae to cause another round of infection. (Sec. XIX)"},
      {q:"A child has cough, wheeze and blood eosinophilia, then passes a 25 cm worm. The pulmonary illness was:", lvl:3, opts:["Tropical pulmonary eosinophilia from microfilariae", "Hyperinfection with disseminated Strongyloides", "Loeffler syndrome", "Hypersensitivity pneumonitis from an inhaled antigen"], a:2, r:"Loeffler syndrome is eosinophilic pneumonitis caused by Ascariasis, and adults of 15 to 35 cm live mainly in the jejunum. (Sec. XX)"},
      {q:"That child later develops obstructive jaundice. The mechanism is:", lvl:4, opts:["Granulomas around eggs lodged in the liver", "Biliary tree migration by an adult worm", "Hydatid cyst compressing the common bile duct", "Portal hypertension from pipestem fibrosis"], a:1, r:"Complications are **obstruction** and **biliary tree migration**, which may sometimes cause complete obstruction of the GIT. (Sec. XX)"},
      {q:"A 7-year-old has night-time perianal itching. The correct test is:", lvl:3, opts:["Stool examination for ova and parasites", "Blood smear taken during a fever spike", "Serology for antibody against the worm", "Scotch tape method"], a:3, r:"Diagnosis is by microscopic exam of tape, the Scotch tape method, or the pinworm paddle test, which **collects eggs or worms from perianal skin**. (Sec. XXI)"},
      {q:"Why does stool examination usually miss pinworm?", lvl:4, opts:["The eggs dissolve in the presence of gastric acid", "Adults live in the appendix, which the stool bypasses", "Females deposit eggs on perianal skin, not in stool", "Eggs are too small to be seen by light microscopy"], a:2, r:"Females migrate out of the anus at night and deposit eggs on skin, which is why the tape method collects them **from perianal skin**. (Sec. XXI)"},
      {q:"A man who eats undercooked pork develops a several-metre tapeworm and mild abdominal symptoms, with no cysts. He swallowed:", lvl:3, opts:["Eggs contaminating food with human faeces", "Larval cysticerci", "Oncospheres released into the environment", "Proglottids shed by another infected person"], a:1, r:"Ingestion of larval cysticerci in undercooked pork means the larvae attach to intestine and mature to adult tapeworms of several meters, which **completes the life cycle, with no cysticercosis**. (Sec. XXII)"},
      {q:"His household contact develops seizures with calcified brain lesions. That person swallowed:", lvl:4, opts:["Larval cysticerci in undercooked pork meat", "Oocysts from contaminated water or cat litter", "Eggs through fecal contamination", "Cercariae penetrating the skin in fresh water"], a:2, r:"**Ingestion of eggs through fecal contamination** gives oncospheres that penetrate the gut and spread via blood, forming **cysticerci in many organs**, and neurocysticercosis gives seizures, increased ICP and neurologic symptoms. (Sec. XXII)"},
      {q:"In that second patient, no adult worm is ever found. The reason is:", lvl:4, opts:["The adult worm was expelled before investigation", "Adult worms are destroyed by the immune response", "No adult worms form in the egg-ingestion route", "Adult worms migrate into the brain with the larvae"], a:2, r:"No adult worms form in this route, which is the **asexual stage**. (Sec. XXII)"},
      {q:"A sheep farmer has a large liver cyst with a laminated wall and daughter cysts inside. The parasite is:", lvl:3, opts:["Echinococcus granulosus", "Taenia solium causing cysticercosis of the liver", "Schistosoma japonicum causing pipestem fibrosis", "Entamoeba histolytica causing an amoebic abscess"], a:0, r:"**Hydatid disease (E. granulosus)** is **usually in the liver**, with large cysts with a laminated wall, surrounded by a fibrous capsule, which may form daughter cysts and hydatid sand inside. (Sec. XXII)"},
      {q:"The definitive host for that parasite is the:", lvl:3, opts:["Dog", "Fox, which hosts E. multilocularis instead", "Sheep, which is the intermediate host here", "Human, who harbours the adult tapeworm"], a:0, r:"E. granulosus: definitive host is the dog, intermediate host is sheep, and **humans are accidental intermediate hosts**. (Sec. XXII)"},
      {q:"A man who ate undercooked bear meat has fever, myalgia, periorbital edema and eosinophilia. The diagnosis is:", lvl:3, opts:["Ascariasis during its pulmonary migratory phase", "Trichinellosis", "Cysticercosis involving the extraocular muscles", "Toxoplasmosis with a mononucleosis-like illness"], a:1, r:"Transmission is by eating undercooked meat: pork, boar, horse, bear, and the clinical picture is **fever, myalgias, eosinophilia, periorbital edema**. (Sec. XXIII)"},
      {q:"A muscle biopsy from that patient shows coiled larvae about 1 mm long. The surrounding reaction is:", lvl:3, opts:["A dense neutrophilic abscess with central necrosis", "No inflammation at all, as the cyst wall is inert", "Caseating granulomas with multinucleated giant cells", "New blood vessels and an eosinophil-rich infiltrate"], a:3, r:"Larvae are **coiled, about 1 mm, inside intracellular vacuoles**, and the host response is new blood vessels and an eosinophil-rich mononuclear infiltrate. (Sec. XXIII)"},
      {q:"Why does Trichinella choose the diaphragm and extraocular muscles?", lvl:4, opts:["They contract continuously and never rest at all", "They are striated muscles with rich blood supply", "They have the lowest oxygen tension in the body", "They lack any lymphatic drainage to remove larvae"], a:1, r:"It encysts in striated skeletal muscles with rich blood supply, including the **diaphragm, extraocular, laryngeal, deltoid, gastrocnemius and intercostal** muscles. (Sec. XXIII)"},
      {q:"A patient from East Asia has splenomegaly and bleeding oesophageal varices, and the liver shows white fibrous bands. The diagnosis is:", lvl:3, opts:["Pipestem fibrosis from Schistosoma japonicum", "Hydatid disease with cysts throughout the liver", "Chronic Chagas disease with hepatic involvement", "Visceral leishmaniasis with hepatosplenomegaly"], a:0, r:"**Progression to pipestem fibrosis**, with portal hypertension, splenomegaly, esophageal varices, ascites. (Sec. XXIV)"},
      {q:"An Egyptian farmer has haematuria and later a bladder carcinoma. The species is:", lvl:3, opts:["S. haematobium", "S. mansoni, which affects the liver and the gut", "S. japonicum, which causes pipestem fibrosis", "S. mekongi, which is found only in East Asia"], a:0, r:"S. haematobium affects the bladder, giving **hematuria, obstructive uropathy, carcinoma**. (Sec. XXIV)"},
      {q:"In schistosomiasis the tissue damage is caused mainly by:", lvl:4, opts:["Granulomas around trapped eggs", "Direct feeding of the adult worm on tissue", "The skin reaction as cercariae penetrate", "Toxin secreted by the adult male worm"], a:0, r:"**Eggs secrete proteases causing local inflammation**, and eggs lodging in gut and liver produce granulomas, while skin penetration causes **minimal skin reaction**. (Sec. XXIV)"},
      {q:"Where would you look for the eggs in a patient with S. mansoni?", lvl:3, opts:["Stool", "Urine, as with S. haematobium infection", "Sputum coughed up during the lung phase", "Cerebrospinal fluid taken by lumbar puncture"], a:0, r:"Eggs are excreted through the intestine in S. mansoni and S. japonicum, so eggs appear in stool, and through the bladder in S. haematobium, so eggs appear in urine. (Sec. XXIV)"},
      {q:"A man in Southeast Asia has chronic swelling of one leg and the scrotum with thickened skin. The cause is:", lvl:3, opts:["Onchocerca volvulus with subcutaneous nodules", "Schistosoma haematobium with obstructive uropathy", "Wuchereria bancrofti", "Trichinella spiralis encysted in the limb muscles"], a:2, r:"**Wuchereria bancrofti** causes about **90 percent of cases**, with chronic lymphatic obstruction leading to elephantiasis with limb or scrotal swelling. (Sec. XXV)"},
      {q:"The obstruction in that patient is produced by:", lvl:4, opts:["Microfilariae blocking the lymphatic channels directly", "Fibrosis following repeated bacterial cellulitis only", "Compression of the lymphatics by enlarged nodes", "Adult worms plus Th1 granulomas in the lymphatics"], a:3, r:"Damage: adults plus Th1 granulomas cause lymphatic obstruction, giving elephantiasis. (Sec. XXV)"},
      {q:"Another patient with filariasis has cough, wheeze and very high eosinophils. This is:", lvl:3, opts:["Loeffler syndrome caused by Ascaris larvae", "Tropical pulmonary eosinophilia", "Hyperinfection with disseminated Strongyloides", "Hypersensitivity to the Wolbachia endosymbiont"], a:1, r:"Microfilariae hypersensitivity in the lungs gives tropical pulmonary eosinophilia, mediated by **IL-4, IL-5, IgE and eosinophils**. (Sec. XXV)"},
      {q:"A man living near a fast-flowing African river has itchy depigmented skin, subcutaneous nodules and failing vision. The parasite is:", lvl:3, opts:["Wuchereria bancrofti causing lymphatic filariasis", "Onchocerca volvulus", "Loa loa migrating across the conjunctival surface", "Trypanosoma brucei gambiense invading the CNS"], a:1, r:"**Onchocerca volvulus** is spread by the **black fly**, endemic in Africa, South America and Yemen, near fast-flowing rivers, and adults **form subcutaneous nodules, the onchocercoma**. (Sec. XXVI)"},
      {q:"His early eye findings are fluffy corneal opacities. These are:", lvl:3, opts:["Sclerosing keratitis with established corneal opacity", "Chorioretinitis of the kind seen in toxoplasmosis", "Iridocyclitis caused by the adult worm in the eye", "Punctate keratitis from degenerating microfilariae"], a:3, r:"Eye, early: punctate keratitis, which is fluffy corneal opacities from degenerating microfilariae. (Sec. XXVI)"},
      {q:"He is treated with ivermectin and told to return every few months. The reason is:", lvl:4, opts:["The drug is cleared from the body within one day", "Reinfection from the black fly is certain to occur", "Resistance develops after a single course of treatment", "Ivermectin kills immature worms, not adults"], a:3, r:"Ivermectin kills immature worms, not adults, so it is repeated every 3 to 6 months. (Sec. XXVI)"},
      {q:"A nodule excised from that patient shows a coiled worm inside a fibrous capsule. It is called:", lvl:3, opts:["An onchocercoma", "A hydatid cyst with a laminated inner wall", "A cysticercus containing a scolex with hooklets", "A Trichinella cyst within a striated muscle fibre"], a:0, r:"Nodule: onchocercoma is a fibrous capsule with adult worms plus a mixed inflammatory infiltrate. (Sec. XXVI)"},
      {q:"A patient with recurrent Neisseria meningitis has normal immunoglobulin and normal neutrophils. The defect is in:", lvl:4, opts:["Early complement components 1 through 4", "The CD4 positive helper T cell population", "The mucociliary clearance of the airway", "Late complement components 5 to 9"], a:3, r:"Late components 5 to 9, or the membrane attack pathway, give Neisseria spp. (Sec. VIII)"},
      {q:"A boy with absent immunoglobulin has repeated pneumococcal and Haemophilus infections. The diagnosis is:", lvl:3, opts:["A late complement component deficiency", "A neutrophil functional disorder of killing", "Acquired immunodeficiency caused by HIV", "X-linked agammaglobulinemia"], a:3, r:"**X-linked agammaglobulinemia** gives **absolute absence of immunoglobulin**, with increased S. pneumoniae, H. influenzae, S. aureus. (Sec. VIII)"},
      {q:"A patient with a prosthetic hip has an indolent infection that will not clear on antibiotics. The reason is:", lvl:3, opts:["Biofilm on the device", "Antigenic variation of the organism's surface", "Latency, with few bacterial genes being expressed", "Intracellular survival within the local macrophages"], a:0, r:"Biofilm adheres to host tissues and devices, **protects from immune mechanisms** and **increases antimicrobial resistance**, and it matters in artificial joint (prosthetic device) infections. (Sec. X)"},
      {q:"A hepatitis C patient's T cells are present but no longer kill infected hepatocytes. This is:", lvl:4, opts:["Latency, with the virus hidden from recognition", "T-cell exhaustion through the PD-1 pathway", "Antigenic variation of the viral surface protein", "Direct destruction of CD4 cells by the virus"], a:1, r:"T-cell exhaustion = loss of potency over time, seen in chronic HIV, HCV, HBV, and mediated by the PD-1 pathway. (Sec. VI)"}
    ]}
  ],
  match: [
    {title:"Parasite to its vector or source", pairs:[
      ["Plasmodium spp.","Female Anopheles mosquito"],
      ["Babesia microti","Ixodes tick"],
      ["Leishmania spp.","Sandfly"],
      ["Trypanosoma brucei","Tsetse fly"],
      ["Trypanosoma cruzi","Triatomine kissing bug"],
      ["Schistosoma spp.","Freshwater snail"],
      ["Onchocerca volvulus","Black fly"],
      ["Trichinella spp.","Undercooked meat"]
    ]},
    {title:"Parasite to its diagnostic finding", pairs:[
      ["Plasmodium","Trophozoites and schizonts on Giemsa smear"],
      ["Babesia","Maltese cross tetrads with no pigment"],
      ["Leishmania","Macrophages full of amastigotes"],
      ["Trypanosoma cruzi","Pseudocysts in myocardial fibers"],
      ["Toxoplasma gondii","Crescent-shaped bradyzoites in a thin-walled cyst"],
      ["Enterobius vermicularis","Eggs flattened on one side, on tape"],
      ["Taenia solium","Grape-sized cyst with a scolex and hooklets"],
      ["Echinococcus granulosus","Laminated wall with daughter cysts"]
    ]},
    {title:"Immune evasion mechanism to its example", pairs:[
      ["Antigenic variation","Borrelia and trypanosomes"],
      ["Capsule blocking phagocytosis","S. pneumoniae, N. meningitidis, H. influenzae"],
      ["Protein A","S. aureus"],
      ["Evasion of T-cell recognition","HSV, CMV, EBV"],
      ["T-cell exhaustion","Chronic HIV, HCV, HBV"],
      ["Latent infection","HSV, VZV, EBV"],
      ["Infection of immune cells","HIV destroying CD4 T cells"]
    ]},
    {title:"Immunodeficiency to its characteristic organisms", pairs:[
      ["X-linked agammaglobulinemia","S. pneumoniae, H. influenzae, S. aureus"],
      ["Early complement components 1 to 4","Encapsulated bacteria"],
      ["Late complement components 5 to 9","Neisseria spp."],
      ["Neutrophil defects","S. aureus, Gram-negatives, fungi"],
      ["HIV/AIDS","The most devastating acquired deficiency worldwide"]
    ]},
    {title:"Virus to the receptor it binds", pairs:[
      ["HIV gp120","CD4 plus CXCR4 or CCR5"],
      ["EBV","CR2 or CD21"],
      ["SARS-CoV-2","ACE2"],
      ["Plasmodium merozoite","Glycophorin"],
      ["P. vivax merozoite","Duffy antigen"]
    ]},
    {title:"Organ damaged to the parasite responsible", pairs:[
      ["Brain, with seizures and calcified cysts","Taenia solium"],
      ["Heart, with dilated cardiomyopathy","Trypanosoma cruzi"],
      ["Liver, with pipestem fibrosis","Schistosoma japonicum"],
      ["Bladder, with haematuria and carcinoma","Schistosoma haematobium"],
      ["Skeletal muscle, with encysted larvae","Trichinella spp."],
      ["Lymphatics, with elephantiasis","Wuchereria bancrofti"],
      ["Eye, with sclerosing keratitis","Onchocerca volvulus"]
    ]},
    {title:"Intracellular survival strategy to its organism", pairs:[
      ["Blocks phagosome-lysosome fusion","Mycobacterium tuberculosis"],
      ["Listeriolysin O and escape to cytoplasm","Listeria monocytogenes"],
      ["Type III secretion system","S. enterica and Shigella"],
      ["Inhibits host protein synthesis then lyses the cell","Shigella and E. coli"],
      ["Requires phagolysosome exposure to develop","Trypanosoma cruzi"]
    ]}
  ]
}});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PATHO20|m8.1", value:{title:"M8.1 Summary Tables", tables:[
    {title: "The four portals of entry", head: ["Portal", "Defences", "How pathogens get past"], rows: [
      ["Skin", "Low pH, antimicrobial fatty acids, defensins", "Injury, bites; Schistosoma uses proteolytic enzymes"],
      ["Gastrointestinal", "Gastric acid, mucus, IgA, defensins, peristalsis, flora", "Acid and enzyme resistance, or weakened defenses"],
      ["Respiratory", "Mucociliary clearance, alveolar macrophages", "Influenza invades epithelium, pertussis toxin impairs cilia, TB survives in macrophages"],
      ["Urogenital", "Flushing with micturition, Lactobacilli and low pH", "Ascent via urethra, most often E. coli"]
    ]},
    {title: "Routes of dissemination and transmission", head: ["Category", "Routes"], rows: [
      ["Dissemination", "Bloodstream, which is most common and efficient; lymphatic; contiguous; axonal transport"],
      ["Axonal transport examples", "Rabies and herpesviruses"],
      ["Transmission", "Respiratory, fecal-oral, sexual, vertical"],
      ["Short against long range respiratory", "Influenza at 3 feet or less; Mycobacterium tuberculosis long range"],
      ["Other routes", "Saliva with EBV, arthropod vectors, zoonoses"]
    ]},
    {title: "The nine immune evasion mechanisms", head: ["Mechanism", "Named examples"], rows: [
      ["Antigenic variation", "Borrelia, trypanosomes, influenza drift and shift"],
      ["Resistance to antimicrobial peptides", "Shigella, S. aureus, Candida"],
      ["Resistance to phagocytes", "Capsule in S. pneumoniae, N. meningitidis, H. influenzae; Protein A in S. aureus"],
      ["Evasion of apoptosis", "Viruses blocking apoptosis, microbes modulating autophagy"],
      ["Resistance to cytokine and complement defense", "IFN decoys, JAK/STAT inhibition, PKR blockade"],
      ["Evasion of T-cell recognition", "HSV, CMV, EBV"],
      ["Immunoregulatory mechanisms", "T-cell exhaustion via PD-1 in chronic HIV, HCV, HBV"],
      ["Latent infection", "HSV, VZV, EBV"],
      ["Infection of immune cells", "HIV destroying CD4 T cells"]
    ]},
    {title: "When immunity is the disease, and when it fails", head: ["Setting", "Detail"], rows: [
      ["TB granuloma", "Contains bacilli but causes fibrosis"],
      ["HBV and HCV", "T cells and NK cells kill the hepatocytes"],
      ["Rheumatic heart disease", "Strep M protein antibodies cross-react by antigen mimicry"],
      ["Post-strep glomerulonephritis", "Immune complexes deposit in kidneys"],
      ["Antibody deficiency", "S. pneumoniae, H. influenzae, S. aureus, rotavirus, enteroviruses"],
      ["Complement 1 to 4", "Encapsulated bacteria"],
      ["Complement 5 to 9", "Neisseria spp."],
      ["Neutrophil defects", "S. aureus, Gram-negatives, fungi"]
    ]},
    {title: "Bacterial injury", head: ["Element", "Detail"], rows: [
      ["Determinants", "Adhesion, invasion, toxins, encoded by virulence genes"],
      ["Gene transfer", "Plasmids and bacteriophages carry cholera, diphtheria, botulism toxins and resistance"],
      ["Biofilm", "Polysaccharide, protein and DNA matrix; endocarditis, prosthetic devices, cystic fibrosis"],
      ["Adhesins", "S. pyogenes protein F plus teichoic acid binds fibronectin"],
      ["Pili", "E. coli bladder binds D-mannosylated receptors, kidney binds galabiose glycosphingolipids"],
      ["Type III secretion", "S. enterica and Shigella inject proteins causing cytoskeleton rearrangement"],
      ["Endotoxin", "Gram-negative cell wall LPS"],
      ["Exotoxin", "Secreted bacterial protein"]
    ]},
    {title: "Malaria", head: ["Item", "Detail"], rows: [
      ["Species", "P. falciparum, vivax, ovale, knowlesi, malariae"],
      ["Vector and hosts", "Female Anopheles; mosquito is definitive host, human intermediate"],
      ["Liver stage", "Up to 30,000 merozoites per cell; exoerythrocytic stage asymptomatic"],
      ["Relapse", "Hypnozoites in P. vivax and P. ovale"],
      ["Red cell entry", "Binds glycophorin; P. vivax uses the Duffy antigen"],
      ["Red cell stages", "Trophozoite single chromatin mass, schizont multiple"],
      ["Fever", "24 to 72 hours, timed by red cell lysis"],
      ["Falciparum severity", "Infects all red cell ages; PfEMP1 knobs give sequestration and cerebral malaria"],
      ["Protective mutations", "HbS and HbC, thalassemias, G6PD deficiency, Duffy negativity"],
      ["Diagnosis", "Giemsa thick and thin smears, rapid antigen test confirmed by smear, PCR for species"]
    ]},
    {title: "The blood and tissue protozoa", head: ["Disease", "Organism", "Key fact"], rows: [
      ["Babesiosis", "Babesia microti", "Maltese cross tetrads, no pigment; severe after splenectomy"],
      ["Kala-azar", "Leishmania donovani", "Hepatosplenomegaly, pancytopenia, fatal if untreated"],
      ["Cutaneous leishmaniasis", "Leishmania spp.", "Ulcer with heaped-up borders, granulomas, few parasites"],
      ["Diffuse cutaneous leishmaniasis", "Leishmania spp.", "Foamy macrophages stuffed with organisms"],
      ["African sleeping sickness", "T. b. rhodesiense and gambiense", "VSG switching gives waves of fever; CSF check essential"],
      ["Chagas disease", "Trypanosoma cruzi", "Heart is target; pseudocysts acutely, megacolon chronically"],
      ["Toxoplasmosis", "Toxoplasma gondii", "Cat definitive host; bradyzoite cysts; congenital triad"]
    ]},
    {title: "The intestinal and tissue helminths", head: ["Disease", "Organism", "Key fact"], rows: [
      ["Strongyloidiasis", "Strongyloides stercoralis", "Autoinfection; hyperinfection is fatal in immunosuppression"],
      ["Ascariasis", "Ascaris lumbricoides", "Lung stage, Loeffler syndrome, obstruction, biliary migration"],
      ["Enterobiasis", "Enterobius vermicularis", "Commonest helminth; pruritus ani; Scotch tape method"],
      ["Cysticercosis", "Taenia solium", "Eggs give cysticerci and neurocysticercosis; pork gives adult worm"],
      ["Hydatid disease", "Echinococcus granulosus", "Dog definitive host; liver cyst with daughter cysts"],
      ["Trichinellosis", "Trichinella spp.", "Dead-end host; muscle encystment; periorbital edema"],
      ["Schistosomiasis", "Schistosoma spp.", "Snail vector; eggs cause granulomas, pipestem fibrosis, bladder cancer"],
      ["Lymphatic filariasis", "Wuchereria bancrofti", "Elephantiasis; Wolbachia aids survival"],
      ["Onchocerciasis", "Onchocerca volvulus", "Black fly; onchocercoma; keratitis and blindness; ivermectin"]
    ]}
  ]}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
