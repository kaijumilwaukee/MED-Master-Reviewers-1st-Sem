/* PATHO20 1st Sem Finals · M8.3 Viral Diseases and STDs
   Source: our batch's trans (Dr. Gonzalo Roman, September 28, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", module:
{
  id: "m8.3",
  short: "M8.3 · Viral Diseases and STDs",
  meta: "Module 8.3 · Dr. Gonzalo Roman · September 28, 2026",
  look: "vivid",
  sections: [
    {
      id: "m8.3-s1",
      title: "I. Viral Diseases in the Philippines",
      blocks: [
        {t:"note", label:"Source note", text:"This module is built from the Module 8.3 Viral Diseases and STDs trans of Dr. Gonzalo Roman, September 28, 2026. Its references are the notes from the discussion by Dr. Roman, the Batch 2028 transes, and Kumar, V., Abbas, A. K., Aster, J. C., Debnath, J., and Das, A., editors (2025), Robbins, Cotran and Kumar Pathologic Basis of Disease, 11th edition, Elsevier. The trans legend is mapped to pills throughout: the brain icon becomes {MK}, the notepad icon becomes {OT}, the book icon becomes {BK} and the star becomes {HL}. Two numbering slips in the source are preserved as they are and flagged where they occur: the trans has no Figure No. 33, and it labels two tables as Table No. 1."},
        {t:"prose", text:"Viral diseases are a public health concern in the Philippines, with ongoing challenges from dengue, measles, influenza, hepatitis and HIV or AIDS. Other prevalent viral threats include rabies, polio, and hand, foot and mouth disease, while the country also monitors other respiratory and emerging viral diseases like COVID-19 and monkey pox."},
        {t:"table", title:"Table · Two diseases the trans singles out", head:["Disease","Why it is highlighted"], rows:[
          ["**HIV**","Stigma may delay consultation, testing, diagnosis and treatment, which **increases the risk of continued transmission**. The obstacle here is social rather than biological"],
          ["**Rabies**","A major public health concern, especially with stray dogs. It is **transmitted through exposure to an infected animal**. Note that a dog does not automatically become rabid after being bitten, and that bats can also serve as reservoirs and transmit rabies"]
        ]},
        {t:"head", text:"Public health initiative"},
        {t:"prose", text:"The Department of Health actively monitors and responds to these viral threats through various strategies. The three named in the trans work at different points: one reacts to an outbreak that has already begun, one prevents the next one, and one detects it early."},
        {t:"key", label:"The three strategies", items:[
          "**Outbreak response**: the Department of Health declares outbreaks and implements response measures, as with the **national dengue epidemic declaration in 2019** and the **COVID epidemic**",
          "**Immunization campaigns**: **large-scale immunization programs are conducted** to bolster population immunity against preventable diseases like polio and measles",
          "**Surveillance systems**: the country employs unified surveillance systems to track viral infections like influenza and COVID-19, **with plans to expand these networks**"
        ]},
        {t:"note", label:"Terms defined", text:"A reservoir is the species in which an organism is maintained between human cases, which is why bats matter for rabies even where dogs are the usual source. An outbreak is a rise in cases above what is expected for a place and time; an epidemic is the same thing on a larger scale. Surveillance is the continuous, systematic collection of case data so that a rise is noticed early rather than after it has spread."}
      ]
    },
    {
      id: "m8.3-s2",
      title: "II. The Virus: General Characteristics",
      blocks: [
        {t:"prose", text:"Viruses are responsible for many clinically important acute and chronic infections, and are capable of affecting virtually every organ system of the human body. They vary in structure, mode of replication, host tropism and pathogenic effect, but all share one essential feature: they are obligate intracellular parasites that rely entirely on host cells to replicate. That single shared property is what every other fact in this section follows from."},
        {t:"key", label:"What a virus is made of", items:[
          "A **nucleic acid genome** surrounded by a **protein coat, the capsid**, which is sometimes encased in a lipid envelope"
        ]},
        {t:"table", title:"Table · How viruses are classified", head:["Basis","Categories"], rows:[
          ["**Nucleic acid genome**","**DNA virus or RNA virus**"],
          ["**Shape of capsid**","**Icosahedral or helical**"],
          ["**Lipid envelope**","**Present or absent**"],
          ["**Mode of replication**","How the genome is copied and expressed"],
          ["**Preferred cell type for replication**, the **tropism**","Viral tropism refers to the preference of a virus for particular types of cells or tissues, which **helps determine the type of disease produced**"],
          ["**Type of pathology produced**","The lesion the virus leaves behind"]
        ]},
        {t:"note", label:"Terms defined", text:"An obligate intracellular parasite cannot replicate outside a host cell, because it has no ribosomes and no energy-generating machinery of its own. A capsid is the protein shell around the genome. An icosahedral capsid is a twenty-sided solid, roughly spherical; a helical capsid is a spiral rod. An envelope is a lipid membrane taken from the host cell on the way out, which is why enveloped viruses are fragile outside the body and are killed by soap and alcohol."},
        {t:"head", text:"General characteristics"},
        {t:"key", label:"Size and visibility", items:[
          "Viruses are **smaller than bacteria**, at 20 to 300 nanometres in size",
          "Some produce inclusion bodies that can be seen by light microscopy, for example **Negri bodies in rabies** and **Cowdry A bodies in herpes**"
        ]},
        {t:"table", title:"Table · Transient against persistent infection", head:["Pattern","What happens"], rows:[
          ["**Many cause transient illnesses**","These are caused by structurally heterogeneous viruses that elicit effective immune responses, which eliminate the pathogens and limit the duration of infection"],
          ["Others persist in the host body for years","Some viruses remain latent or silent in the host and may reactivate years later. The worked example is **varicella-zoster virus**: **primary infection gives chickenpox**, then **latency**, then **reactivation gives herpes zoster or shingles**, which is often painful because sensory nerves are involved"]
        ]},
        {t:"note", label:"Terms defined", text:"An inclusion body is an abnormal aggregate, usually of viral particles and protein, visible inside an infected cell. Structurally heterogeneous means the virus population carries many different surface shapes, which gives the immune system plenty to recognise. Latency is the state in which viral genome persists in a cell without producing infectious virus; reactivation is the resumption of production later."},
        {t:"head", text:"Transformation and variability"},
        {t:"key", label:"Viruses that cause cancer", items:[
          "Some can transform a host cell into a tumor or cancer cell, **by altering host genes controlling cell growth**",
          "Viral interaction with the host genome may affect proto-oncogenes, **promoting uncontrolled cell proliferation**",
          "**HPV** is the worked example: **different types cause different diseases**. **Low-risk types give warts**, while high-risk HPV 16 and 18 are associated with cervical cancer"
        ]},
        {t:"key", label:"One picture, many viruses; one virus, many pictures", items:[
          "Different species can produce the same clinical picture, for example **several viruses cause hepatitis**",
          "Conversely a single virus can cause different clinical manifestations, for example Epstein-Barr virus causes mononucleosis, lymphoma and nasopharyngeal carcinoma",
          "**HIV** is easily destroyed outside the body, but integrates into host immune cells, which is why it is fragile and yet permanent"
        ]},
        {t:"table", title:"Table · How the genetic material is replicated", head:["Genome","Route"], rows:[
          ["**DNA virus**","DNA is transcribed in the nucleus into mRNA, which is then **translated in ribosomes into viral proteins**"],
          ["**RNA virus**","RNA viruses use host ribosomes directly as templates for protein synthesis"]
        ]},
        {t:"note", label:"Terms defined", text:"A proto-oncogene is a normal gene that drives cell growth and division; damage or deregulation turns it into an oncogene, which drives growth without restraint. Transcription is copying DNA into messenger RNA; translation is reading that messenger RNA on a ribosome to build protein."}
      ]
    },
    {
      id: "m8.3-s3",
      title: "III. How Viruses Cause Damage",
      blocks: [
        {t:"prose", text:"There are **three mechanisms** of viral injury, and they are worth separating because the treatment implied by each is different. The first is damage done by the virus, the second is damage done by the patient's own immune system, and the third is not damage at all but transformation."},
        {t:"head", text:"Direct cytopathic effect"},
        {t:"key", label:"Four ways the virus itself kills the cell", items:[
          "**By preventing synthesis of critical host macromolecules**, meaning **host cell DNA, RNA or proteins**, as in **poliomyelitis**. The virus incorporates itself into the cell and prevents that cell from producing important constituents for its survival, so the cell dies",
          "**By producing degradative enzymes and toxic proteins**",
          "Viral proteins may insert into the host cell plasma membrane and directly damage its integrity to promote cell fusion, as with **HIV, measles and herpes**",
          "The virus may lyse host cells, as when **influenza virus kills respiratory epithelial cells**"
        ]},
        {t:"head", text:"Anti-viral immune response"},
        {t:"key", label:"When the defence is the disease", items:[
          "**Host lymphocytes can destroy virus-infected cells**",
          "Viral protein on the surface of host cells may be recognized by the immune system",
          "With an injury there is release of chemical mediators, which are **the body's way of protecting us**",
          "But in COVID this is a hyperimmune response, which causes the damage",
          "It is our immunity that causes the damage, not the virus itself"
        ]},
        {t:"head", text:"Transformation of infected cells"},
        {t:"key", label:"The third mechanism", items:[
          "**Oncogenic viruses can stimulate tumor production**",
          "A virus may manipulate programmed cell death, which is apoptosis",
          "**Conversely, some viruses inhibit apoptosis**",
          "The other way is to remove the immune system, as HIV does"
        ]},
        {t:"note", label:"Terms defined", text:"Cytopathic means damaging to cells. Lysis is bursting of a cell. Cell fusion here means neighbouring infected cells merging into a multinucleated giant cell, which is why measles and herpes produce those on histology. Apoptosis is programmed cell death, an orderly self-destruct that also removes the virus with the cell; a virus that blocks apoptosis buys itself more time to replicate."},
        {t:"ai", title:"See AI explanation: why blocking apoptosis and causing apoptosis are both useful to a virus", items:[
          {t:"p", text:"The trans states that a virus may manipulate apoptosis and that conversely some viruses inhibit it. The reasoning for both is added here."},
          {t:"h", text:"Apoptosis is the cell's defence"},
          {t:"p", text:"An infected cell that kills itself early destroys the virus factory before many new particles are made. Apoptosis is therefore an antiviral measure from the host's side."},
          {t:"h", text:"Why a virus blocks it"},
          {t:"p", text:"A virus that needs time to replicate, or that wants to persist for years, gains by keeping the cell alive. Blocking apoptosis keeps the factory running."},
          {t:"h", text:"Why a virus might trigger it"},
          {t:"p", text:"A virus that is ready to leave gains by having the cell break apart and release it, and killing lymphocytes directly removes the cells that would otherwise clear the infection."},
          {t:"h", text:"The rule to carry"},
          {t:"p", text:"Whether a virus blocks or triggers apoptosis depends on whether it is still building or already leaving, and on whether the cell it is killing is a factory or a defender."}
        ]}
      ]
    },
    {
      id: "m8.3-s4",
      title: "IV. Viral Tropisms",
      blocks: [
        {t:"prose", text:"Tropism is the propensity of some viruses to attach to certain cells, as with **COVID**, which **likes to attach to respiratory cells**. Tropism explains why one virus gives a sore throat and another gives paralysis, when both are only doing the same thing: binding whatever receptor fits."},
        {t:"head", text:"Surface proteins and host receptors"},
        {t:"prose", text:"Viruses have surface proteins that bind to particular proteins on the surface of the host cells."},
        {t:"table", title:"Table · Two worked examples of receptor binding", head:["Virus","Viral protein","Host receptor"], rows:[
          ["**HIV**","**Glycoprotein gp120**","**CD4 on T cells**"],
          ["**Epstein-Barr virus**","Its envelope glycoprotein","**Complement receptor 2 on B cells**"]
        ]},
        {t:"key", label:"Why these receptors and not others", items:[
          "Tropism is determined mainly by host cell receptors that viruses use for entry",
          "These receptors are usually normal signaling or adhesion molecules",
          "Viral evolution favors binding to these molecules to enable infection and spread"
        ]},
        {t:"head", text:"Cell lineage specific factors"},
        {t:"prose", text:"Receptors are not the only determinant. JC virus infects oligodendroglial cells because the expression of JC viral genes needed for infection can only be expressed in glial cells. Here the restriction is inside the cell: the virus may enter elsewhere, but only a glial cell supplies the transcription factors its genes need."},
        {t:"head", text:"Physical barriers"},
        {t:"table", title:"Table · Tropism decided by the environment", head:["Virus","Why it lives where it does"], rows:[
          ["**Enterovirus**","It can replicate in the intestine because it can withstand inactivation by acids, bile and digestive enzymes, and so can cause infection in the intestine causing diarrhea"],
          ["**Rhinovirus**","It infects the upper respiratory tract because it replicates optimally at lower temperature, which the nose provides and the lung does not"]
        ]},
        {t:"note", label:"Terms defined", text:"An oligodendrocyte, also called an oligodendroglial cell, is the cell that makes myelin in the central nervous system; JC virus destroys them, which is why the disease it causes is a demyelinating one. An adhesion molecule is a surface protein cells use to stick to each other or to matrix. The three categories above are worth holding apart: a receptor decides what the virus can enter, a lineage factor decides where its genes can be read, and a physical barrier decides where it can survive at all."},
        {t:"checks", label:"Mnemonic", title:"Three determinants of tropism", tone:"accent", style:"letters", items:[
          {t:"R · Receptor", sub:"The surface protein the virus binds, such as CD4 for HIV"},
          {t:"L · Lineage", sub:"Cell-specific factors needed to express viral genes, as for JC virus"},
          {t:"P · Physical", sub:"Acid, bile and temperature, as for enterovirus and rhinovirus"}
        ]}
      ]
    },
    {
      id: "m8.3-s5",
      title: "V. COVID-19: Epidemiology and Transmission",
      blocks: [
        {t:"prose", text:"Coronavirus disease, COVID-19, is an infectious disease caused by the SARS-CoV-2 virus. Most people infected experience mild to moderate respiratory illness and recover without special treatment, while some cases can become severe and require medical attention. Older people and those with underlying medical conditions like cardiovascular disease, diabetes, chronic respiratory disease or cancer are more likely to develop serious illness."},
        {t:"head", text:"History and epidemiology"},
        {t:"key", label:"Where it began and how far it went", items:[
          "**First detected: December 2019 in Wuhan, China**",
          "**Possible origins**, as hypotheses: **natural zoonotic spillover** and **laboratory leak**",
          "By March 2020: more than 100,000 cases in 114 countries",
          "As of October 2023: 770 million cases and 6.9 million deaths worldwide"
        ]},
        {t:"note", label:"Terms defined", text:"A zoonotic spillover is the jump of a pathogen from an animal population into humans. SARS-CoV-2 is the virus; COVID-19 is the disease it causes, the same distinction as between HIV and AIDS later in this module."},
        {t:"head", text:"Transmission"},
        {t:"key", label:"How it spreads", items:[
          "Mode of transmission: primarily through droplets and aerosols, and **droplets are the main route**",
          "Settings: most transmission occurs indoors where people gather",
          "**Asymptomatic transmission**: individuals without symptoms or in the incubation period can still spread the virus",
          "Incubation period: 2 to 14 days, with a **median of 4 to 5 days**"
        ]},
        {t:"figure", slot:"m8.3-f1", label:"Figure No. 1", caption:"Droplet spread against airborne spread, with the distance each travels between two people.", describes:"A diagram of two human figures about two metres apart. Blue dots labelled droplet spread fall in a short arc within the first metre, while orange dots labelled airborne spread travel in a long arc across the whole distance."},
        {t:"table", title:"Table from Figure No. 1 · Droplet against airborne spread", head:["Route","Definition and behaviour"], rows:[
          ["**Droplet spread**","Transmission of infection through large respiratory droplets, over 5 micrometres, **expelled by coughing, sneezing or talking**. These droplets travel only up to 1 to 2 metres before settling, so they **require close contact for infection**"],
          ["**Airborne spread**","Transmission through small droplet nuclei, under 5 micrometres, that remain suspended in the air for long periods and **can travel long distances**, **allowing infection even without close contact**"]
        ]},
        {t:"note", label:"Terms defined", text:"A droplet nucleus is what is left of a respiratory droplet once its water has evaporated: a particle light enough to stay airborne for hours. The 5 micrometre cut-off is the practical reason the two routes need different precautions, since a surgical mask and distance handle droplets, while airborne spread needs ventilation and a respirator."},
        {t:"head", text:"Risk factors"},
        {t:"key", label:"Age first, then everything else", items:[
          "The **greatest risk factor is age**: those aged 50 to 64 have a 25-fold higher risk of death than those under 29",
          "Other risk factors: access to healthcare, **underlying lung diseases**, **cancer**, type 1 and type 2 diabetes mellitus, **heart disease**, being **immunocompromised**, **obesity**, **smoking**, **pregnancy**, **dementia**, and chronic liver or kidney disease"
        ]}
      ]
    },
    {
      id: "m8.3-s6",
      title: "VI. COVID-19: Pathogenesis and Clinical Manifestation",
      blocks: [
        {t:"head", text:"Pathogenesis: how the virus gets in"},
        {t:"flow", title:"Entry of SARS-CoV-2 into the respiratory epithelial cell", nodes:[
          {t:"1 · Spike S1 binds ACE2", sub:"The S1 subunit of the spike protein binds angiotensin-converting enzyme 2 on surface epithelial cells of the respiratory tract"},
          {t:"2 · TMPRSS2 cleaves the spike", sub:"Once bound to ACE2, a host cell protease cleaves the spike protein"},
          {t:"3 · S2 is activated", sub:"Cleavage activates the S2 subunit of the spike protein"},
          {t:"4 · Membranes fuse", sub:"S2 drives fusion of the host and viral membranes"},
          {t:"5 · Replication begins", sub:"Viral RNA enters the host cell and viral replication begins"}
        ]},
        {t:"key", label:"The same sequence in the trans wording", items:[
          "The S1 subunit of the spike protein of the virus binds to angiotensin-converting enzyme 2, abbreviated **ACE2**, which is expressed on surface epithelial cells of the respiratory tract",
          "Once bound to ACE2, the spike protein is cleaved by a host cell protease, TMPRSS2",
          "This activates the S2 subunit of the spike protein, which drives the fusion of the host and viral membranes",
          "After which the viral RNA enters the host cell and viral replication begins"
        ]},
        {t:"note", label:"Terms defined", text:"ACE2 is a membrane enzyme of the renin-angiotensin system, present on respiratory epithelium among other tissues; the virus uses it only as a door handle. A protease is an enzyme that cuts proteins. TMPRSS2 is a host surface protease, so the virus depends on a human enzyme to prime its own spike, which is why that step was explored as a drug target. Membrane fusion means the viral envelope merges with the host membrane, delivering the genome straight into the cytoplasm."},
        {t:"head", text:"Clinical manifestation"},
        {t:"key", label:"From mild to severe", items:[
          "**Clinical manifestation is variable**",
          "Most common manifestations: moderate respiratory disease with fever, cough, fatigue, diarrhea and myalgia",
          "Severe COVID-19 is characterized by a hyperinflammatory response, with increased levels of cytokines, tumour necrosis factor and interleukin 6, and **dysregulation of the antiviral immune response**",
          "Exaggerated inflammation virtually affects all organs in the body",
          "Progression to acute respiratory distress syndrome involves formation of a hyaline membrane in the pulmonary alveoli, **impairing gas exchange**"
        ]},
        {t:"note", label:"Terms defined", text:"Myalgia is muscle pain. A cytokine is a signalling protein of the immune system; a hyperinflammatory response means too many of them are released at once, which is what the phrase cytokine storm refers to. Acute respiratory distress syndrome is severe, diffuse lung injury with stiff, fluid-filled lungs and failure of oxygenation. A hyaline membrane is a glassy pink layer of plasma protein and dead cells lining the alveolus, which physically blocks gas exchange."},
        {t:"figure", slot:"m8.3-f2", label:"Figure No. 2", caption:"Pathogenesis of COVID-19, from attachment to respiratory cells through viral replication to the hyperinflammatory response and its effects on lung, brain, kidney, heart and intestine.", describes:"A schematic beginning with SARS-CoV-2 binding ACE2 on the upper and lower respiratory tract, branching into subclinical and symptomatic infection, and leading downward through a dysregulated inflammatory response to long COVID and multisystemic relapsing remitting outcomes."},
        {t:"prose", text:"This figure shows the pathogenesis of COVID-19, involving attachment to respiratory cells, viral replication, and utilization of a hyperinflammatory response, which can affect the lung, brain, kidney, heart and intestine."},
        {t:"figure", slot:"m8.3-f3", label:"Figure No. 3", caption:"Pathophysiological mechanism of COVID-19 across organ systems.", describes:"A diagram with lungs at the top left leading to hypoxic myocardial injury, and arrows through hyperinflammation, cytokine storm and hypercoagulability to coronary microvascular thrombosis, endothelial dysfunction and acute myocardial injury in a heart and aorta drawn below."},
        {t:"prose", text:"Another figure showing pathogenesis of COVID-19, affecting multiple organs. Read it alongside Figure No. 2: the first traces the route from the airway outward, and this one traces the consequences for the heart in particular."}
      ]
    },
    {
      id: "m8.3-s7",
      title: "VII. COVID-19: Pathophysiology and Acute Lung Injury",
      blocks: [
        {t:"prose", text:"COVID-19 virus produces several virulence factors that promote shedding of new virions from host cells and inhibit immune response. The central statement of this section, though, is the one that overturns the obvious assumption: organ injury and death are immune-mediated rather than pathogen-mediated, through a **dysregulated immune system**. It is not directly by the virus, but because of the immunity to the virus, producing **most notably acute lung injury**."},
        {t:"note", label:"Terms defined", text:"A virion is a single complete virus particle. Shedding is the release of virions from an infected cell or person. Immune-mediated means the damage is done by the host response, and pathogen-mediated means it is done by the organism itself; this distinction decides whether the useful treatment is an antiviral or an immunosuppressant, and it is why corticosteroids help in severe COVID-19 but not in the first days."},
        {t:"head", text:"Acute lung injury"},
        {t:"key", label:"What the lung looks like", items:[
          "Deaths from COVID-19 are associated with acute respiratory distress syndrome with diffuse alveolar damage",
          "**The lungs are grossly congested and edematous**",
          "**There is congestion of the capillaries**",
          "Alveoli are filled with edema and lined by hyaline membranes, **leading to the compromise of gas exchange**",
          "**There is hyperplasia of type II pneumocytes**",
          "Edema floods and congests the alveoli preventing gas exchange, and there is also deposition of hyaline membrane lining the alveolar surface, which also impairs gas exchange",
          "Thrombi are found in the arterioles and alveolar capillaries",
          "Electron microscopy demonstrates intracellular viral particles, primarily within type I and type II pneumocytes"
        ]},
        {t:"figure", slot:"m8.3-f4", label:"Figure No. 4", caption:"The normal alveolus on the left compared with the injured alveolus on the right in the early phase of acute lung injury and acute respiratory distress syndrome.", describes:"A paired schematic. The left half shows a normal alveolus with thin epithelium, an alveolar macrophage, type I and type II pneumocytes and a clean capillary. The right half shows the same alveolus with a hyaline membrane lining it, protein-rich oedema fluid, neutrophils, activated macrophages releasing cytokines, a swollen interstitium and a leaking capillary."},
        {t:"prose", text:"The figure illustrates how edema impairs gas exchange. Reading the two halves side by side gives the whole pathophysiology in one picture: the normal alveolus has a thin barrier between air and blood, and the injured one has that barrier thickened by **fluid, protein, hyaline membrane and inflammatory cells**, each of which adds distance that oxygen must cross."},
        {t:"note", label:"Terms defined", text:"A type I pneumocyte is the flat cell that lines most of the alveolar surface and across which gas diffuses; a type II pneumocyte is the cuboidal cell that makes surfactant and acts as the stem cell for repair, which is why it proliferates, or undergoes hyperplasia, after injury. Diffuse alveolar damage is the histologic pattern that corresponds to the clinical syndrome of acute respiratory distress syndrome. A thrombus is a clot formed inside a vessel."},
        {t:"ai", title:"See AI explanation: why oxygen fails in this lung", items:[
          {t:"p", text:"The trans gives the findings and says they compromise gas exchange. The step by step reason is added here."},
          {t:"h", text:"Gas exchange depends on a very thin barrier"},
          {t:"p", text:"Normally oxygen crosses only a flat type I pneumocyte, a shared basement membrane and the capillary endothelium, a distance under a micrometre."},
          {t:"h", text:"Three things thicken it at once"},
          {t:"p", text:"Oedema fluid fills the air space, a hyaline membrane coats the surface, and the interstitium swells. Oxygen must now cross all of that, and diffusion falls steeply as distance rises."},
          {t:"h", text:"A fourth problem is perfusion"},
          {t:"p", text:"Thrombi in arterioles and alveolar capillaries mean that some alveoli still receive air but no blood, so that air is wasted."},
          {t:"h", text:"Why this is hard to treat"},
          {t:"p", text:"Raising the inspired oxygen helps only where blood still meets ventilated alveolus. Where the alveolus is flooded or the capillary is blocked, more oxygen in the airway does nothing, which is why severe cases need support rather than oxygen alone."}
        ]},
        {t:"head", text:"Variants of SARS-CoV-2"},
        {t:"key", label:"How variants arise and why they matter", items:[
          "Accumulation of mutations, insertions and deletions in the viral RNA, as well as recombination events between SARS-CoV-2 infecting a single host cell, leads to the generation of variants of the virus",
          "The WHO has defined variants of concern as causing more severe disease or impacting public health intervention",
          "**They are transmitted more efficiently**",
          "**Some can escape from the immune response**",
          "The Omicron variant emerged in late 2021, causing an increase in cases worldwide"
        ]},
        {t:"note", label:"Terms defined", text:"Recombination is the exchange of genome segments between two viruses infecting the same cell, which produces a larger jump than point mutation alone. Immune escape means the surface has changed enough that antibody raised against an earlier version no longer binds well, which is why vaccines are reformulated."}
      ]
    },
    {
      id: "m8.3-s8",
      title: "VIII. Measles",
      blocks: [
        {t:"prose", text:"Measles is **locally known as tigdas** and is **very common among children, especially the unvaccinated**, where the vaccine is **MMR**. It is caused by the **rubeola virus**, an **RNA virus of the paramyxovirus family**, and there is **only one strain of measles virus**. That last fact carries the practical consequence: this means vaccination against the strain is very effective, because measles will not develop."},
        {t:"key", label:"The burden, and what actually kills", items:[
          "In 2010, measles accounted for 139,000 deaths globally, the **majority in children of developing nations**",
          "It is not the rash, but the complications that are fatal to infected individuals",
          "Measles pneumonia or measles encephalitis are the common causes of death",
          "Usually, affected children come from families with low socioeconomic status, which makes them vulnerable to develop further complications like pneumonia",
          "It can produce severe disease in people with defects in cellular immunity"
        ]},
        {t:"table", title:"Table · The three receptors for the measles hemagglutinin protein", head:["Receptor","Where it is expressed"], rows:[
          ["**CD46**","**All nucleated cells**"],
          ["**SLAMF1**, the **Signaling Lymphocytic Activation Molecule Family Member 1**","**Cells of the immune system**"],
          ["**Nectin 4**","**Epithelial cells**"]
        ]},
        {t:"note", label:"Terms defined", text:"Hemagglutinin is the viral surface protein that binds the host receptor, named for its ability to clump red cells in the laboratory. Cellular immunity is the T cell arm of the immune response, as against humoral or antibody immunity. The three receptors between them explain the clinical picture: a receptor on all nucleated cells allows wide spread, one on immune cells explains the immunosuppression measles causes, and one on epithelial cells explains the respiratory and skin involvement."},
        {t:"head", text:"Pathogenesis"},
        {t:"flow", title:"From droplet to rash", nodes:[
          {t:"Respiratory droplets", sub:"The virus is spread by respiratory droplets"},
          {t:"Local multiplication", sub:"It multiplies within upper respiratory epithelial cells and mononuclear cells, including B and T lymphocytes and macrophages"},
          {t:"Transient viremia", sub:"The virus is carried throughout the body in the blood"},
          {t:"T cell response", sub:"T cell mediated immunity controls the infection and produces the measles rash"}
        ]},
        {t:"key", label:"Pathogenesis in the trans wording", items:[
          "**Spread by respiratory droplets**",
          "Multiplies within upper respiratory epithelial cells and mononuclear cells, **including B and T lymphocytes and macrophages**",
          "Transient viremia spreads the measles virus throughout the body and may cause croup, pneumonia, diarrhea with protein-losing enteropathy, keratitis with scarring and blindness, encephalitis, and hemorrhages, the last being **black measles**",
          "Most children develop T cell-mediated immunity to measles virus, which helps control the infection and produces the measles rash",
          "**Antibody-mediated immunity protects against reinfection**",
          "Subacute sclerosing panencephalitis and measles inclusion body encephalitis are rare late complications"
        ]},
        {t:"note", label:"Terms defined", text:"Viremia is virus present in the bloodstream; transient means it does not last. Croup is laryngotracheobronchitis with a barking cough. Protein-losing enteropathy is loss of plasma protein through a damaged gut wall. Keratitis is inflammation of the cornea, and when it scars it blinds. Subacute sclerosing panencephalitis is a fatal degenerative brain disease appearing years after measles, caused by persistence of an altered virus in neurons."},
        {t:"figure", slot:"m8.3-f5", label:"Figure No. 5", caption:"Distance of respiratory droplet transmission of measles, with Ebola at 3 feet and measles at 6 feet.", describes:"A figure of a person coughing, with red particles spraying out across a scale marked 3 feet for Ebola and 6 feet for measles, and a cloud of grey particles filling the space beyond."},
        {t:"prose", text:"Figure No. 5 makes the point that **measles travels further than most droplet infections**, which is why a single case in a waiting room can infect people who never came close to the patient."},
        {t:"head", text:"Morphology"},
        {t:"figure", slot:"m8.3-f6", label:"Figure No. 6", caption:"Measles rash on the face of a child, and Koplik spots on the buccal mucosa.", describes:"Two clinical photographs side by side: a sleeping infant whose face and neck carry a confluent blotchy red-brown rash, and a retracted cheek showing small white spots on a red oral mucosa."},
        {t:"table", title:"Table · Morphology of measles, site by site", head:["Site","Findings"], rows:[
          ["**Skin**","A **blotchy, red brown rash**, made of dilated skin vessels, edema, and a moderate, nonspecific mononuclear perivascular infiltrate"],
          ["**Oral cavity**","Ulcerated mucosal lesions near the opening of the Stensen ducts, the **Koplik spots**, which are **marked by necrosis, neutrophil exudates and neovascularization**. They serve as a key indicator preceding the onset of rashes the following week"],
          ["**Lymphoid organs**","Marked follicular hyperplasia, large germinal centers, and randomly distributed multinucleate giant cells, the **Warthin-Finkeldey cells**. **These are pathognomonic of measles**"]
        ]},
        {t:"note", label:"Terms defined", text:"The Stensen duct is the drainage duct of the parotid gland, opening on the inner cheek opposite the upper second molar, which is where Koplik spots are looked for. Neovascularization is the growth of new vessels. A germinal center is the zone in a lymphoid follicle where B cells proliferate, so follicular hyperplasia means the node is reacting vigorously. Pathognomonic means the finding alone establishes the diagnosis, which is a strong claim and true of very few findings in pathology."},
        {t:"figure", slot:"m8.3-f7", label:"Figure No. 7", caption:"Warthin-Finkeldey cells, the multinucleate giant cells that are pathognomonic of measles. The image is AI-enhanced.", describes:"Three histologic panels of lymphoid tissue in which large irregular cells containing many nuclei sit among a dense background of small dark lymphocytes."},
        {t:"prose", text:"The cell in Figure No. 7 is made the same way as the skin lesion: by viral proteins inserting into the host membrane and promoting cell fusion, which was the third direct cytopathic mechanism in Section III. Several infected cells merge, and the result is one cell with many nuclei."}
      ]
    },
    {
      id: "m8.3-s9",
      title: "IX. Mumps",
      blocks: [
        {t:"prose", text:"Mumps virus causes a transient inflammation of the parotid glands and less often the testes, pancreas and central nervous system. The **surface of the virus has two glycoproteins**: **one with hemagglutinin and neuraminidase activity**, and the other with cell fusion and cytolytic activities."},
        {t:"note", label:"Terms defined", text:"The parotid gland is the large salivary gland in front of and below the ear, so parotitis gives the characteristic swelling that obscures the angle of the jaw. Neuraminidase cleaves sialic acid and helps newly made virus detach from the cell surface. Cytolytic means cell-destroying."},
        {t:"figure", slot:"m8.3-f8", label:"Figure No. 8", caption:"A child with mumps whose face has been marked, a practice the trans notes helps identify infected persons and prevent transmission.", describes:"A photograph of a child wearing a face mask whose cheeks have been marked, shown beside a tinted copy of the same image."},
        {t:"prose", text:"Dr. Roman noted that marking mumps helps individuals identify infected persons and prevents the transmission of the disease."},
        {t:"figure", slot:"m8.3-f9", label:"Figure No. 9", caption:"Mumps, showing the swelling of the parotid region.", describes:"A clinical photograph of the lower face and neck of a child, with marked fullness below and in front of the ear that obscures the angle of the jaw."},
        {t:"head", text:"Pathogenesis"},
        {t:"key", label:"Spread and complications", items:[
          "**Spread by respiratory droplets**, and it multiplies within upper respiratory epithelial cells, salivary glands and T cells in lymph nodes",
          "Aseptic meningitis is the most common extrasalivary gland complication, at **10% of cases**"
        ]},
        {t:"case", prompt:"Can mumps cause sterility in males?", text:"**Rarely.** Orchitis is usually unilateral and the other testicle is spared. In cases where both testes are affected, which is rare, the risk of sterility increases."},
        {t:"note", label:"Terms defined", text:"Aseptic meningitis is meningeal inflammation with no bacteria grown on culture, which in practice means a viral meningitis. Orchitis is inflammation of the testis. Extrasalivary simply means outside the salivary glands."},
        {t:"head", text:"Morphology"},
        {t:"key", label:"The parotid gland", items:[
          "Mumps parotitis is bilateral in 70% of cases",
          "The gland interstitium is edematous and diffusely infiltrated by histiocytes, lymphocytes and plasma cells that **compress acini and ducts**",
          "Neutrophils and necrotic debris may fill the ductal lumen and cause focal damage to the ductal epithelium"
        ]},
        {t:"table", title:"Table · Mumps outside the salivary glands", head:["Site","Findings"], rows:[
          ["**Spread in general**","Mumps virus can spread to other sites, including the central nervous system, testis, ovary and pancreas"],
          ["**Testis**","In mumps orchitis, testicular swelling may be marked, caused by edema, mononuclear infiltration and focal hemorrhages. **The chance of infertility is very low** because **mumps orchitis is unilateral** and because mumps orchitis is interstitial, not in the seminiferous tubules"],
          ["**Pancreas**","In the enzyme rich pancreas, lesions may be destructive, causing parenchymal and fat necrosis and polymorphonuclear infiltration"],
          ["**Brain**","Mumps encephalitis causes perivenous demyelination and perivascular mononuclear cuffing"]
        ]},
        {t:"note", label:"Terms defined", text:"The interstitium is the supporting tissue between the functional units of an organ, and the seminiferous tubules are where sperm are actually made; this is why an interstitial orchitis spares fertility, since the inflammation sits beside the tubules rather than inside them. An acinus is the secretory sac of a gland. Perivascular cuffing is a sleeve of inflammatory cells around a vessel. Demyelination is loss of the myelin sheath from nerve fibres."}
      ]
    },
    {
      id: "m8.3-s10",
      title: "X. Viral Hemorrhagic Fevers and Dengue",
      blocks: [
        {t:"prose", text:"In the viral hemorrhagic fevers there is vascular dysregulation and damage, leading to shock. They are **caused by enveloped RNA viruses**: the **arenaviruses, filoviruses, bunyaviruses and flaviviruses**. Each needs an animal or insect host for survival and transmission, and the **prototype is dengue fever**."},
        {t:"key", label:"How the blood vessels are damaged", items:[
          "Damage to blood vessels is often prominent, caused by direct infection of and damage to endothelial cells, which are **usually the lining of blood vessels**",
          "And by infection of macrophages and dendritic cells, leading to production of inflammatory cytokines",
          "Hemorrhagic manifestation is due to thrombocytopenia or severe platelet or endothelial dysfunction",
          "What are we afraid of in dengue? Bleeding",
          "Most disease manifestations are related to activation of the innate immune response"
        ]},
        {t:"note", label:"Terms defined", text:"An endothelial cell is the flat cell lining a blood vessel, and it is both the barrier that keeps blood inside and the surface that normally prevents clotting. Thrombocytopenia is a low platelet count. The innate immune response is the fast, non-specific arm that acts without prior exposure, which is why the trans attributes most of the disease to it rather than to antibody."},
        {t:"figure", slot:"m8.3-f10", label:"Figure No. 10", caption:"The Aedes aegypti mosquito, the vector of dengue, shown feeding.", describes:"Two photographs of a mosquito with conspicuously striped black and white legs, one at rest on a yellow surface and one feeding on skin."},
        {t:"key", label:"The vector, as the trans describes it", items:[
          "Dengue is carried by Aedes aegypti; malaria by Anopheles",
          "**Only female mosquitoes bite**",
          "Male mosquitoes usually bring only the sap of plants",
          "How do we recognize it? It is just like a zebra, it has striped legs",
          "It usually bites in the morning, unlike malaria, which bites at night",
          "**Be careful of this mosquito**"
        ]},
        {t:"figure", slot:"m8.3-f11", label:"Figure No. 11", caption:"Tropical areas, showing where the mosquito thrives.", describes:"A world map shaded in green, yellow and orange, with the orange band concentrated around the equator across South America, Africa and Southeast Asia."},
        {t:"key", label:"Reading Figure No. 11", items:[
          "The orange area is where the mosquito usually thrives, in the **temperate zone or tropical areas**",
          "Near the equator, you will most likely find that mosquito",
          "Dengue usually occurs in the tropics, near the equator, and **cannot survive in cold areas**, meaning the **North and South Poles**"
        ]},
        {t:"key", label:"Why dengue patients die", items:[
          "Patients with dengue die due to the bleeding",
          "Bleeding is caused by low platelet count and coagulation factors"
        ]}
      ]
    },
    {
      id: "m8.3-s11",
      title: "XI. Dengue: The Batch 2028 Notes on DIC",
      blocks: [
        {t:"note", label:"Source note", text:"This whole section is the Batch 2028 Notes block carried in the trans, which expands on the dengue discussion above. It is reproduced here in full because it contains the module's clearest account of disseminated intravascular coagulation and of why a second dengue infection is worse than the first."},
        {t:"key", label:"The same four mechanisms, restated {OT}", items:[
          "**Damage to blood vessels is often prominent**",
          "Direct infection of and damage to endothelial cells",
          "Infection of macrophages and dendritic cells leading to production of inflammatory cytokines",
          "Hemorrhagic manifestation due to thrombocytopenia or severe platelet or endothelial dysfunction",
          "Most disease manifestations are related to activation of the innate immune response"
        ]},
        {t:"head", text:"How inflammation becomes bleeding"},
        {t:"prose", text:"When there is activation of inflammation, chemical mediators are released, leading to activation of the complement system. With the complement system, it stimulates the coagulation cascade system. What happens to the coagulation factor when there is activation? It produces clot formation. This condition is known as disseminated intravascular coagulation. It is one of the reasons why there is bleeding in dengue, aside from endothelial dysfunction and low platelet count."},
        {t:"flow", title:"Why clotting everywhere ends in bleeding", nodes:[
          {t:"Inflammation", sub:"Chemical mediators are released"},
          {t:"Complement activation", sub:"The complement system is switched on"},
          {t:"Coagulation cascade", sub:"Complement stimulates clotting, and clots form inside the vessels"},
          {t:"Plasminogen system", sub:"Clot dissolution runs at the same time as clot formation"},
          {t:"Consumption coagulopathy", sub:"Coagulation factors and platelets are used up"},
          {t:"Bleeding", sub:"With factors and platelets depleted, the patient bleeds"}
        ]},
        {t:"prose", text:"If there is coagulation inside the blood vessel, how do they circulate? It is clotted. But together with that coagulation is the activation of the plasminogen system. The action of the plasminogen system is that it dissolves the clot. What happens in DIC is that all over the body, clots are being formed inside the blood vessels, but there is also clot dissolution. There is both clot formation and clot dissolution occurring simultaneously. The end result is that coagulation factors are consumed. The other term for this is consumption coagulopathy. Because coagulation factors are decreased or consumed, and platelet count goes down, the patient will bleed, resulting in dengue hemorrhagic fever."},
        {t:"note", label:"Terms defined", text:"Disseminated means spread all over the body and intravascular means inside the blood vessel, so disseminated intravascular coagulation is clotting throughout the circulation at once. Plasminogen is the inactive precursor of plasmin, the enzyme that dissolves fibrin. A coagulopathy is a disorder of clotting; consumption coagulopathy names the mechanism, which is that the factors are not missing from birth but have been used up."},
        {t:"case", prompt:"Do you get dengue when first bitten by a mosquito carrying the virus?", text:"**No. The first exposure is nothing.** But the first exposure means the body is exposed to the virus and develops antibodies. Unfortunately, in endemic areas, you will not get bitten only once; you will get bitten again. When already sensitized, the next bite will evoke more immune response. Being hypersensitized leads to inflammatory cytokines, damage to epithelial cells, activation of complement and coagulation factors, resulting in disseminated intravascular coagulation."},
        {t:"head", text:"Monitoring and treatment"},
        {t:"key", label:"Why platelets are counted and not clotting factors", items:[
          "In the wards or clinics, the attending doctor will request serial platelet counts",
          "They do not request serial clotting factor counts because not all laboratories can measure coagulation factors, but all medical technologists know how to measure platelet count",
          "When the platelet count is going down, it means the coagulation factors are also going down"
        ]},
        {t:"case", prompt:"If you know why there is bleeding, what is the treatment?", text:"**Treat the cause.** If there are decreased platelets, the patient will bleed. If the coagulation factors are decreased because of prolonged PTT, give fresh frozen plasma, which contains coagulation factors. You must know the principle of these things so that you will know how to manage patients properly."},
        {t:"note", label:"Terms defined", text:"PTT is the partial thromboplastin time, a laboratory measure of how long plasma takes to clot, which lengthens when clotting factors are depleted. Fresh frozen plasma is the plasma fraction of donated blood, frozen soon after collection so that its clotting factors are preserved; it is given to replace them. The platelet count is used as a surrogate here, meaning a measurable thing that tracks the thing you actually care about."}
      ]
    },
    {
      id: "m8.3-s12",
      title: "XII. Infectious Mononucleosis",
      blocks: [
        {t:"key", label:"What it is", items:[
          "It is **frequently underdiagnosed**",
          "A **benign, self-limited lymphoproliferative disease** that is associated with the pathogenesis of several tumors, most commonly lymphomas and nasopharyngeal carcinoma",
          "**Caused by Epstein-Barr virus, a gamma-group herpesvirus**",
          "It presents with fever, generalized lymphadenopathy, splenomegaly, sore throat and atypical activated T lymphocytes"
        ]},
        {t:"note", label:"Terms defined", text:"Lymphoproliferative means the lymphocyte population expands. Self-limited means the illness resolves without treatment. Lymphadenopathy is enlargement of lymph nodes and splenomegaly is enlargement of the spleen. The herpesviruses are divided into alpha, beta and gamma groups by their cell preference and growth; the gamma group, which includes Epstein-Barr virus, is lymphotropic, meaning it targets lymphocytes, which is exactly why this disease and its associated tumours are lymphoid."},
        {t:"figure", slot:"m8.3-f12", label:"Figure No. 12", caption:"A large atypical lymphocyte in infectious mononucleosis.", describes:"A blood smear photomicrograph showing a large pale cell with abundant blue cytoplasm indenting against the neighbouring red cells, with a lobulated nucleus."},
        {t:"head", text:"Pathogenesis"},
        {t:"flow", title:"From a kiss to a transformed B cell", nodes:[
          {t:"1 · Close contact", sub:"Transmitted by close human contact, frequently with the saliva during kissing"},
          {t:"2 · Binds CD21", sub:"The EBV envelope glycoprotein binds to CD21, the complement receptor CR2, present on epithelial cells and B cells"},
          {t:"3 · Entry", sub:"The virus enters the cytoplasm of epithelial cells by directly fusing with the plasma membrane, and of B cells by endosomal membranes"},
          {t:"4 · Local then lymphoid spread", sub:"It initially penetrates nasopharyngeal, oropharyngeal and salivary epithelial cells, and simultaneously spreads to underlying lymphoid tissue, more specifically to B lymphocytes"},
          {t:"5 · The T cell answer", sub:"Atypical lymphocytes, so characteristic of this disease, are mainly EBV-specific CD8 positive cytotoxic T cells"}
        ]},
        {t:"prose", text:"The most useful single idea in this pathogenesis is the one most easily missed: the atypical lymphocytes so characteristic of this disease are mainly EBV-specific CD8 positive cytotoxic T cells, which means the odd-looking cells on the smear are not the infected cells but the cells fighting them. The infected cell is the B lymphocyte."},
        {t:"note", label:"Terms defined", text:"CD21, also called complement receptor 2, normally binds a complement fragment; the virus exploits it as an entry receptor. An endosome is a membrane-bound vesicle formed when a cell takes material in, so entry by endosomal membranes means the virus is swallowed first and fuses from inside. A cytotoxic T cell, marked by CD8, kills cells displaying viral peptide."},
        {t:"figure", slot:"m8.3-f13", label:"Figure No. 13", caption:"Large atypical lymphocyte, a second image of the same cell type.", describes:"A second blood smear photomicrograph of a large lymphocyte with abundant cytoplasm moulded around adjacent erythrocytes."},
        {t:"head", text:"Latency and its consequences"},
        {t:"key", label:"Why EBV is never cleared", items:[
          "In otherwise healthy persons, the fully developed humoral and cellular responses to EBV act as breaks on viral shedding, limiting the number of infected B cells rather than eliminating them",
          "Latent EBV remains in a few B cells as well as in oropharyngeal epithelial cells and is associated with the development of Burkitt lymphoma and nasopharyngeal carcinoma"
        ]},
        {t:"note", label:"Terms defined", text:"Latency is the state in which viral genome persists in a cell without producing new virus. Humoral immunity is antibody-mediated. Burkitt lymphoma is an aggressive B cell lymphoma; nasopharyngeal carcinoma arises from the epithelium at the back of the nose. Both sites match where latent virus sits, which is the link between a benign illness and a malignancy."},
        {t:"head", text:"Morphology"},
        {t:"table", title:"Table · Morphology of infectious mononucleosis, organ by organ", head:["Site","Findings"], rows:[
          ["**Peripheral blood**","Absolute lymphocytosis with a total white blood cell count between 12,000 and 18,000 cells per mL, **more than 60% of which are lymphocytes**"],
          ["**Lymph nodes**","**Discrete and enlarged throughout the body**, principally in the posterior cervical, axillary and groin regions"],
          ["**Spleen**","Enlarged in most cases, weighing between 300 and 500 gm. It is usually soft and fleshy with a hyperemic cut surface, and **they are vulnerable to rupture**"],
          ["**Liver**","Liver function is almost always transiently impaired, although hepatomegaly is at most moderate. The histologic picture may be difficult to distinguish from that of viral hepatitis"],
          ["**Central nervous system**","May show congestion, edema and perivascular mononuclear infiltrates in the leptomeninges"]
        ]},
        {t:"note", label:"Terms defined", text:"Discrete means the enlarged nodes stay separate rather than matting together, which is a point of contrast with tuberculous nodes. Hyperemic means engorged with blood. The leptomeninges are the two inner meningeal layers, the pia and arachnoid. The normal spleen weighs about 150 g, so 300 to 500 g is two to three times normal, which is why splenic rupture is the feared complication and why contact sport is withheld."},
        {t:"head", text:"Diagnosis"},
        {t:"key", label:"What the diagnosis depends on", items:[
          "**Lymphocytosis with atypical lymphocytes**",
          "**Positive heterophile reaction**, the **Monospot test**",
          "Specific antibodies for EBV antigens: viral capsid antigens, **early antigens**, and **Epstein-Barr nuclear antigen**"
        ]},
        {t:"note", label:"Terms defined", text:"A heterophile antibody is one that reacts with an antigen from an unrelated species, here sheep or horse red cells; infectious mononucleosis produces them as a byproduct of polyclonal B cell activation, which is why a test with nothing to do with the virus itself still detects the disease. The Monospot test is the rapid slide version. The three EBV antigens are used to date the infection, since antibody to viral capsid antigen appears early and antibody to Epstein-Barr nuclear antigen appears late."}
      ]
    },
    {
      id: "m8.3-s13",
      title: "XIII. Polio Virus",
      blocks: [
        {t:"key", label:"The virus and its vaccines", items:[
          "Poliovirus is a spherical, unencapsulated RNA virus of the enterovirus family",
          "There are **three major strains of poliovirus**, each of which is included in the Salk formalin-fixed, killed, vaccine and the Sabin oral attenuated, live, vaccine",
          "In 2013, a total of 328 polio cases were reported in Afghanistan, Cameroon, Ethiopia, Kenya, Nigeria, Pakistan, Somalia and Syria"
        ]},
        {t:"note", label:"Terms defined", text:"Unencapsulated here means the virus has no lipid envelope, which makes it stable in the gut and in sewage, and is why the faeco-oral route works. A killed vaccine contains inactivated virus and cannot replicate; an attenuated vaccine contains weakened live virus that replicates in the gut, giving mucosal immunity but carrying a very small risk of reverting. Knowing that three strains exist explains why both vaccines are trivalent."},
        {t:"head", text:"Pathogenesis"},
        {t:"flow", title:"From the mouth to the motor neuron", nodes:[
          {t:"1 · Faeco-oral entry", sub:"Transmitted by the feco-oral route"},
          {t:"2 · Binds CD155", sub:"Infects human cells by binding to CD155"},
          {t:"3 · Mucosal replication", sub:"Replicates in the mucosa of the pharynx and gut, including the tonsils and the Peyer patches in the ileum"},
          {t:"4 · Lymphatic spread", sub:"Spreads through the lymphatics to lymph nodes and eventually the blood, producing viremia and fever"},
          {t:"5 · CNS invasion", sub:"Invades the central nervous system and replicates in motor neurons"}
        ]},
        {t:"table", title:"Table · Where in the central nervous system, and what it costs", head:["Site of replication","Name","Consequence"], rows:[
          ["**Motor neurons of the spinal cord**","**Spinal poliomyelitis**","**Causes the paralysis**"],
          ["**Brain stem**","**Bulbar poliomyelitis**","**Can lead to death**"]
        ]},
        {t:"note", label:"Terms defined", text:"CD155 is a normal human adhesion molecule that the virus uses as its receptor. The Peyer patches are the aggregates of lymphoid tissue in the wall of the ileum, which is why a gut virus meets the immune system there. Bulbar refers to the medulla, where the respiratory and cardiovascular centres sit, so bulbar polio kills by respiratory failure while spinal polio paralyses limbs. A flaccid paralysis is a weak, floppy paralysis with lost reflexes, the pattern produced when the lower motor neuron itself dies."},
        {t:"figure", slot:"m8.3-f14", label:"Figure No. 14", caption:"A young man infected with polio, which may cause irreversible flaccid paralysis.", describes:"A photograph of a young man seated with one leg markedly thinner and shorter than the other, the wasted limb held in a brace."},
        {t:"prose", text:"The word that matters in the caption is **irreversible**. Because **the virus replicates in motor neurons** and **neurons do not regenerate**, the deficit that remains after the acute illness is permanent, which is why polio is controlled by vaccination rather than treated."}
      ]
    },
    {
      id: "m8.3-s14",
      title: "XIV. Herpes Virus Infection: Chickenpox and Shingles",
      blocks: [
        {t:"key", label:"Varicella zoster virus, two diseases from one virus", items:[
          "**VZV infects mucous membranes, skin and neurons** and causes a self-limited primary infection in immunocompetent individuals",
          "It is transmitted in epidemic fashion by aerosols, **disseminates hematogenously** and **causes widespread vascular skin lesions**",
          "VZV primarily infects satellite cells around neurons in the dorsal root ganglia and may recur many years after the primary infection, causing shingles",
          "Shingles **produces intense pains from the dermatomes**"
        ]},
        {t:"note", label:"Terms defined", text:"Hematogenous spread means spread through the bloodstream. A dorsal root ganglion is the cluster of sensory nerve cell bodies just outside the spinal cord; satellite cells are the small support cells wrapped around those neurons. A dermatome is the strip of skin supplied by one spinal sensory nerve, which is why shingles appears as a band and stops at the midline. Immunocompetent means the immune system is intact."},
        {t:"table", title:"Table · Chickenpox against shingles", head:["Feature","Chickenpox, varicella","Shingles, zoster"], rows:[
          ["**Which infection**","**Primary infection**","**Recurrence many years later**"],
          ["**Where the virus was**","**Newly acquired by aerosol**","Latent in satellite cells around neurons in the dorsal root ganglia"],
          ["**Distribution**","**Widespread**, travelling in multiple waves centrifugally from the torso to the head and extremities","**One dermatome layer**"],
          ["**Dominant symptom**","**Rash with itching**","Intense itching, burning or sharp pain because of radiculoneuritis"]
        ]},
        {t:"head", text:"Morphology"},
        {t:"key", label:"The chickenpox lesion", items:[
          "Rash occurs approximately 2 weeks after respiratory infection",
          "It travels in multiple waves centrifugally from the torso to the head and extremities",
          "Each lesion progresses rapidly from a macule to a vesicle, which **resemble a dewdrop on a rose petal**",
          "On histologic examination, vesicles contain intranuclear inclusions of the epithelial cells identical to those of HSV-1",
          "After a few days, most chickenpox vesicles rupture, crust over and heal by regeneration, leaving no scars, whereas traumatic rupture with bacterial superinfection may lead to residual scarring",
          "We tell our patients not to scratch the rash part"
        ]},
        {t:"note", label:"Terms defined", text:"A macule is a flat coloured spot and a vesicle is a small blister; the dewdrop on a rose petal describes a clear blister sitting on a red base. An intranuclear inclusion is a mass of viral material inside the nucleus, visible on light microscopy. Centrifugal means spreading away from the centre. Superinfection is a second infection, here bacterial, on top of the first, and it is the reason scratching leads to scarring while the virus alone does not."},
        {t:"figure", slot:"m8.3-f15", label:"Figure No. 15", caption:"Chickenpox rash.", describes:"A clinical photograph of a torso covered in many small blisters at different stages, some clear vesicles on red bases and some crusted."},
        {t:"figure", slot:"m8.3-f16", label:"Figure No. 16", caption:"Shingles rash affecting one dermatome layer.", describes:"A clinical photograph of a flank and back with a band of grouped vesicles on inflamed skin running in a single stripe from the spine toward the front, stopping at the midline."},
        {t:"case", prompt:"Doc Roman: If you see this, will you be afraid as a doctor? Would you touch this during the physical examination?", text:"**Wear gloves and have yourself vaccinated.** The lesion fluid contains infectious virus, so the answer is not to avoid the patient but to examine them with the right protection and to be immune yourself."},
        {t:"key", label:"Shingles in detail", items:[
          "Shingles: VZV are activated and infect sensory nerves",
          "There is intense itching, burning or sharp pain because of radiculoneuritis",
          "Pain is especially strong when the trigeminal nerves are involved",
          "Rarely, the geniculate nucleus is involved, causing facial paralysis, the **Ramsay Hunt syndrome**"
        ]},
        {t:"note", label:"Terms defined", text:"Radiculoneuritis is inflammation of a nerve root, which is why the pain is felt along the whole dermatome rather than at the skin lesion alone. The trigeminal nerve supplies the face, including the eye, so involvement there threatens the cornea. The geniculate ganglion belongs to the facial nerve; Ramsay Hunt syndrome is zoster of that ganglion, giving ear vesicles with facial palsy."}
      ]
    },
    {
      id: "m8.3-s15",
      title: "XV. Influenza A and H1N1",
      blocks: [
        {t:"key", label:"Orientation", items:[
          "This is the one which killed billions during the early 19th century",
          "H stands for hemagglutinin and N stands for neuraminidase, which are two specific proteins on the surface of the influenza virus",
          "**Influenza is usually a respiratory infection**"
        ]},
        {t:"note", label:"Source note", text:"The trans dates the great pandemic to the early 19th century. The 1918 influenza pandemic belongs to the early 20th century, and its death toll is estimated in the tens of millions rather than billions. The trans wording is kept above because it is what was said in the lecture, and this note records the correction."},
        {t:"head", text:"Transmission and key characteristics"},
        {t:"key", label:"Transmission", items:[
          "**Regular person-to-person transmission**",
          "**Primarily through contact with respiratory droplets**",
          "**Transmission from objects, fomites, possible**, for example **a notebook**"
        ]},
        {t:"table", title:"Table · Key characteristics of influenza", head:["Characteristic","Detail"], rows:[
          ["**Communicability**","Viral shedding can begin 1 day before symptom onset; peak shedding in the first 3 days of illness; it **correlates with temperature**; it subsides usually by the 5th to 7th day in adults and can be 10 or more days in children; infants, children and the immunocompromised may shed the virus longer"],
          ["**Incubation period**","The time from exposure to onset of symptoms, which is **1 to 4 days, average 2 days**"],
          ["**Seasonality**","In temperate zones, sharp peaks in winter months; in tropical zones it circulates year-round with seasonal increases"]
        ]},
        {t:"note", label:"Terms defined", text:"A fomite is an inanimate object that carries infection, such as a notebook or a doorknob. Communicability is how readily and for how long an infected person can pass the virus on; shedding beginning a day before symptoms is what makes influenza hard to contain, since the patient is infectious while still feeling well."},
        {t:"key", label:"Individuals at increased risk for hospitalization and death", items:[
          "**Elderly 65 years**",
          "**Children less than two years**",
          "**Certain chronic diseases**: heart or lung disease, including asthma; **metabolic disease, including diabetes**; **HIV and AIDS and other immunosuppression**; and conditions that can compromise respiratory function or the handling of respiratory secretions",
          "**Pregnant women**"
        ]},
        {t:"key", label:"Vaccination", items:[
          "Influenza vaccine is the best prevention for seasonal influenza",
          "Live, intranasal spray vaccine for healthy non-pregnant persons 5 to 49 years",
          "Inactivated, injectable vaccine for persons 6 months and older"
        ]},
        {t:"note", label:"Terms defined", text:"A live attenuated vaccine replicates, so it is withheld from pregnant and immunocompromised people and given only in the healthy age band; an inactivated vaccine cannot replicate, which is why its licensed range is much wider. This is the same live against killed distinction as the Sabin and Salk polio vaccines in Section XIII."},
        {t:"head", text:"Influenza viruses"},
        {t:"table", title:"Table · The three types of influenza virus", head:["Type","What is said about it"], rows:[
          ["**General**","**Classified into types A, B and C**, and only types A and B cause significant disease"],
          ["**Types B and C**","**Limited to humans**"],
          ["**Type A**","**More virulent** and **affects many species**"]
        ]},
        {t:"prose", text:"The fact that **type A affects many species** while types B and C are limited to humans is the whole reason type A causes pandemics: a virus with an animal reservoir can reassort there and return as something the human population has never met, which is precisely what the next subsection describes."},
        {t:"figure", slot:"m8.3-f17", label:"Figure No. 17", caption:"Nomenclature of influenza viruses.", describes:"A labelled diagram breaking an influenza strain name into its parts: the virus type, the host of origin, the geographical origin, the strain number, the year of collection, and the hemagglutinin and neuraminidase subtypes in brackets."},
        {t:"head", text:"Influenza A and H1N1"},
        {t:"table", title:"Table · The two surface proteins that name the subtype", head:["Protein","How many known","What it does"], rows:[
          ["**Hemagglutinin, H**","**16 known**","It is the site of attachment to host cells, and **antibody to HA is protective**"],
          ["**Neuraminidase, N**","**9 known**","It **helps release virions from cells**, and antibody to NA can help modify disease severity"]
        ]},
        {t:"prose", text:"**Influenza A viruses are categorized by subtype** and are **classified according to two surface problems**, by which the trans means the two surface proteins in the table above. The difference between the two antibodies is worth holding on to: **antibody to hemagglutinin is protective**, because it blocks attachment and so prevents infection, while antibody to neuraminidase can help modify disease severity, because it only hampers release and so limits spread once infection has begun."},
        {t:"key", label:"Why H1N1 was novel", items:[
          "**Influenza A H1N1 is a novel virus**",
          "It is an unusual combination of genetic material from pigs, birds and humans which have re-assorted",
          "Human-to-human transmission occurs through respiratory droplets generated from sneeze or cough",
          "It **affects all age groups**",
          "Vaccines for human seasonal flu cannot protect humans against the novel virus"
        ]},
        {t:"note", label:"Terms defined", text:"Reassortment is the swapping of whole genome segments between two influenza viruses infecting the same cell, possible because the influenza genome comes in eight separate pieces. It produces a sudden large change, called antigenic shift, as against the slow drift of point mutations, and that is why an existing seasonal vaccine gives no protection and why all age groups are susceptible at once."},
        {t:"key", label:"Signs and symptoms of influenza A H1N1", items:[
          "They are **like seasonal influenza**",
          "**Fever**",
          "**Fatigue**",
          "**Lack of appetite**",
          "**Coughing**",
          "**Runny nose**",
          "**Sore throat**",
          "**Nausea and vomiting**",
          "**Diarrhea**"
        ]}
      ]
    },
    {
      id: "m8.3-s16",
      title: "XVI. Sexually Transmitted Diseases: Classification",
      blocks: [
        {t:"prose", text:"The second half of this module turns from viral diseases in general to the **sexually transmitted diseases**, which the trans abbreviates as **STDs**. The classification table below is the organizing frame for everything that follows: it groups the pathogens by class and then states, for each, what it causes in males, in females, and in both."},
        {t:"table", title:"Table No. 1 · Classification of important sexually transmitted diseases", head:["Pathogen","In males","In females","In both"], rows:[
          ["**Viruses · Herpes simplex virus**","","","**Primary and recurrent herpes, neonatal herpes**"],
          ["**Viruses · Hepatitis B virus**","","","**Hepatitis**"],
          ["**Viruses · Human papillomavirus**","**Cancer of penis**","**Cervical dysplasia and cancer, vulvar cancer**","**Condyloma acuminatum**"],
          ["**Viruses · Human immunodeficiency virus**","","","**Acquired immunodeficiency syndrome**"],
          ["**Chlamydia · Chlamydia trachomatis**","**Urethritis, epididymitis, proctitis**","**Urethral syndrome, cervicitis, bartholinitis, salpingitis, and sequelae**","**Lymphogranuloma venereum**"],
          ["**Mycoplasmas · Ureaplasma urealyticum**","**Urethritis**","",""],
          ["**Bacteria · Neisseria gonorrhoeae**","**Epididymitis, prostatitis, urethral stricture**","Cervicitis, endometritis, bartholinitis, salpingitis, and sequelae: infertility, ectopic pregnancy, recurrent salpingitis","**Urethritis, proctitis, pharyngitis, disseminated gonococcal infection**"],
          ["**Bacteria · Treponema pallidum**","","","**Syphilis**"],
          ["**Bacteria · Haemophilus ducreyi**","","","**Chancroid**"],
          ["**Bacteria · Klebsiella granulomatis**","","","**Granuloma inguinale, donovanosis**"],
          ["**Protozoa · Trichomonas vaginalis**","**Urethritis, balanitis**","**Vaginitis**",""]
        ]},
        {t:"note", label:"Source note", text:"The table was lifted from Robbins, Basic Pathology, 11th edition, Chapter 8: Infectious Diseases, page 313. Note also that the trans labels two different tables as Table No. 1: this classification table, and the table of common symptoms of HIV in Section XVIII. Both numbers are kept as the trans has them."},
        {t:"note", label:"Terms defined", text:"Urethritis is inflammation of the urethra; cervicitis of the cervix; endometritis of the uterine lining; salpingitis of the fallopian tube; bartholinitis of the Bartholin gland at the vaginal opening; epididymitis of the epididymis; prostatitis of the prostate; proctitis of the rectum; balanitis of the glans penis; vaginitis of the vagina. A sequela is a lasting consequence after the acute illness. Condyloma acuminatum is a genital wart. Lymphogranuloma venereum is a chlamydial infection of lymph nodes draining the genitals. Dysplasia is disordered, premalignant growth of epithelium."},
        {t:"prose", text:"Two patterns are worth reading out of the table before the individual organisms. First, the female column is consistently longer than the male column for the bacterial and chlamydial agents, and the reason is anatomical: infection ascends from the cervix into the endometrium and the fallopian tubes, where scarring leaves **infertility, ectopic pregnancy and recurrent salpingitis**. Second, several of these organisms cause disease well beyond the genital tract, which is why the table has a both column at all: **hepatitis**, **acquired immunodeficiency syndrome**, **pharyngitis**, **proctitis** and **neonatal herpes** are all sexually acquired but not genital in their presentation."}
      ]
    },
    {
      id: "m8.3-s17",
      title: "XVII. Herpes Simplex Virus and Human Papillomavirus",
      blocks: [
        {t:"head", text:"A. Herpes simplex virus"},
        {t:"key", label:"Genital herpes", items:[
          "Genital herpes is a herpes infection of the genitals caused by the herpes simplex virus",
          "Most people either have no or mild symptoms and thus do not know they are infected",
          "When symptoms do occur, they typically include small blisters that break open to form painful ulcers",
          "At first, they appear as blisters, which then rupture, and once ruptured, they form ulcers that affect the genital area of both males and females"
        ]},
        {t:"figure", slot:"m8.3-f18", label:"Figure No. 18", caption:"Genital herpes.", describes:"A clinical photograph of genital skin bearing a cluster of small intact blisters on a red base."},
        {t:"figure", slot:"m8.3-f19", label:"Figure No. 19", caption:"Herpes lesions, how they appear after they have ruptured.", describes:"A clinical photograph of genital skin with several shallow round ulcers with pale bases and red rims, where blisters have broken down."},
        {t:"key", label:"Type 1 against type 2, and why there is no cure", items:[
          "It can also appear on the upper lip and the lips",
          "Although type 1 usually affects the oral area, type 2 can also involve the upper lip",
          "However, type 2 is more commonly found in the genital area, producing painful blisters that later develop into ulcers",
          "**There is no cure for herpes**",
          "Once the lesions heal, the patient enters a period of dormancy, but that does not mean the virus is gone",
          "It remains inactive in the body and can reactivate later, causing blisters to appear again"
        ]},
        {t:"note", label:"Terms defined", text:"Dormancy here is the same phenomenon as latency in varicella zoster virus in Section XIV: the viral genome persists in the sensory ganglion without making new virus, and reactivation sends it back down the nerve to the skin. This is why antiviral drugs shorten an attack but cannot cure the infection, since no drug reaches a genome that is not replicating."},
        {t:"prose", text:"**Painful** is the word to attach to herpes, because it separates it from the two ulcers that follow in this module: **the chancre of primary syphilis is painless**, and **the chancroid of Haemophilus ducreyi is painful**. A genital ulcer is therefore triaged first by whether it hurts."},
        {t:"head", text:"B. Human papillomavirus"},
        {t:"key", label:"Genital warts and the oncogenic types", items:[
          "Genital warts are a sexually transmitted infection caused by specific strains of the human papillomavirus, abbreviated **HPV**",
          "There are certain types of human papillomavirus that are prone to develop malignancy, particularly cervical cancer",
          "HPV types 16 and 18 are the most common high-risk types associated with cervical carcinoma, and there are also other, less common oncogenic types",
          "Type 1, on the other hand, is usually associated with common warts on the skin, not with genital or cervical cancer",
          "These small, fleshy growths typically appear in the genital or anal area after direct skin-to-skin contact with an infected person, often during sex"
        ]},
        {t:"note", label:"Terms defined", text:"Oncogenic means capable of causing cancer. High-risk and low-risk HPV types are distinguished by exactly this: the high-risk types integrate into the host genome and switch off the cell's brakes, while the low-risk types cause only warts. This is why the same virus family produces both a harmless skin wart and the commonest cancer of the cervix."},
        {t:"figure", slot:"m8.3-f20", label:"Figure No. 20", caption:"Genital warts.", describes:"A clinical photograph of the perianal and genital region bearing multiple soft cauliflower-like projections."},
        {t:"figure", slot:"m8.3-f21", label:"Figure No. 21", caption:"Genital warts, a second view.", describes:"A second clinical photograph of clustered fleshy warty growths on genital skin."},
        {t:"key", label:"Symptoms, treatment and prevention", items:[
          "Genital warts are usually painless, but they can sometimes cause discomfort or irritation, and they can occur in both males and females",
          "Genital warts can appear as single or multiple growths in the genital area",
          "These can be removed through excision or other treatment methods such as cryotherapy, electrocautery, or laser therapy",
          "However, it is important to note that excision removes the visible warts but not the HPV virus itself, so recurrence is still possible",
          "While there is no cure for the virus itself, treatments exist to remove visible warts",
          "Prevention methods include vaccination and safe sex practices like consistent and correct condom use"
        ]},
        {t:"note", label:"Terms defined", text:"Cryotherapy is destruction by freezing, electrocautery by heat from an electric current, and excision by cutting out. All three remove tissue and none reaches virus in the surrounding normal-looking epithelium, which is the reason recurrence is expected. Vaccination works only before exposure, which is why HPV vaccine is given in early adolescence rather than at the time of diagnosis."},
        {t:"ai", title:"See AI explanation: why removing a wart does not cure HPV", items:[
          {t:"p", text:"The trans states that excision removes the warts but not the virus. The reason is added here."},
          {t:"h", text:"The virus lives in the basal layer"},
          {t:"p", text:"HPV infects the dividing cells at the bottom of the epithelium, and the visible wart is the product of those cells maturing upward. Taking off the wart removes the product, not the factory."},
          {t:"h", text:"Infected skin looks normal"},
          {t:"p", text:"Cells can carry the genome without producing a wart, so the margin of apparently healthy skin around a treated wart may already be infected."},
          {t:"h", text:"What this means in practice"},
          {t:"p", text:"Treatment is aimed at symptoms and at transmission, and a patient is told to expect recurrence rather than cure. In most immunocompetent people the immune system clears the infection over months to a couple of years on its own."}
        ]}
      ]
    },
    {
      id: "m8.3-s18",
      title: "XVIII. Human Immunodeficiency Virus",
      blocks: [
        {t:"key", label:"What HIV is", items:[
          "The human immunodeficiency viruses are two species of Lentivirus that infect humans",
          "HIV is a well-known virus that attacks and weakens the immune system",
          "When the immune system becomes depressed, the body loses its ability to fight infections effectively",
          "As a result, many infections become opportunistic, and even diseases that are not usually common, such as toxoplasmosis, can occur more frequently, as seen in the United States due to HIV",
          "**Over time, they cause acquired immunodeficiency syndrome**, a condition in which progressive failure of the immune system allows life-threatening opportunistic infections and cancers to thrive",
          "Because of HIV, Kaposi sarcoma has become more common"
        ]},
        {t:"note", label:"Terms defined", text:"A lentivirus is a retrovirus with a long incubation, named from the Latin for slow. An opportunistic infection is one caused by an organism that cannot make a healthy person ill, so its appearance is itself evidence of immune failure. Toxoplasmosis is infection with the protozoan Toxoplasma gondii, which in an immunocompetent person is silent and in AIDS causes brain abscesses. Kaposi sarcoma is a vascular tumour driven by human herpesvirus 8, and its rise in young men was the signal that first identified the AIDS epidemic."},
        {t:"head", text:"The cell HIV destroys"},
        {t:"key", label:"CD4 cells", items:[
          "**It attacks and destroys CD4 cells**, which are a type of white blood cell vital for immunity",
          "The destruction of CD4 cells weakens the immune system, making it hard to fight infections",
          "CD4 cells help the body fight infections and diseases",
          "**HIV attacks and kills these cells**",
          "Loss of CD4 cells leads to increased vulnerability to infections and certain cancers"
        ]},
        {t:"note", label:"Terms defined", text:"A CD4 cell is a T helper lymphocyte, named for the CD4 molecule on its surface. It does not kill anything itself; it licenses other cells to act, which is why losing it disables antibody production, macrophage activation and cytotoxic T cell help all at once. That single point of failure is the reason one virus produces susceptibility to such an enormous range of organisms."},
        {t:"head", text:"Pathophysiology"},
        {t:"flow", title:"The HIV replication cycle", nodes:[
          {t:"1 · Entry", sub:"Begins when the virus enters CD4 positive cells, like T helper cells, via glycoprotein 120 and co-receptors"},
          {t:"2 · Reverse transcription", sub:"Its RNA is reverse-transcribed into DNA"},
          {t:"3 · Integration", sub:"This viral DNA is integrated into the host cell's DNA by the integrase enzyme, leading to a lifelong infection"},
          {t:"4 · Production", sub:"The virus uses the host cell to produce new viral RNA and proteins"},
          {t:"5 · Assembly and budding", sub:"These assemble into new virions that bud from the cell and mature with the help of protease"},
          {t:"6 · Spread and depletion", sub:"They spread to infect more cells, ultimately depleting CD4 positive cells, causing immune deficiency and leading to AIDS"}
        ]},
        {t:"note", label:"Terms defined", text:"Glycoprotein 120 is the surface protein that binds CD4, and a co-receptor, usually CCR5 or CXCR4, is a second molecule the virus must also engage before it can fuse. Reverse transcription is the copying of RNA into DNA, the reverse of the normal direction, and is what makes HIV a retrovirus. Integrase stitches that DNA into the host chromosome, which is why the infection is lifelong: the genome is now part of the cell. Protease cuts the long precursor proteins into their working pieces during maturation. Each of these three enzymes, reverse transcriptase, integrase and protease, is the target of a drug class."},
        {t:"head", text:"AIDS"},
        {t:"key", label:"Acquired immunodeficiency syndrome", items:[
          "It is the final and most severe stage of HIV infection",
          "It occurs when the immune system is badly damaged and CD4 cell count is very low",
          "As HIV progresses to AIDS, the amount of HIV in the body increases while CD4 cells decrease",
          "Without treatment, HIV usually progresses to AIDS in about 10 years",
          "HIV is the virus; AIDS is the condition that develops when HIV severely damages the immune system"
        ]},
        {t:"head", text:"Common symptoms"},
        {t:"prose", text:"HIV infections **often present like any other viral infection**, with **nonspecific flu-like symptoms**. As the disease progresses and immunity declines, patients become more susceptible to superimposed or opportunistic infections."},
        {t:"table", title:"Table No. 1 · Common symptoms of HIV", head:["Symptom","Description"], rows:[
          ["**Flu-like symptoms**","Early HIV symptoms like fever, fatigue, sore throat, muscle aches, swollen lymph nodes, and headache. These occur as the immune system reacts to the virus"],
          ["**Night sweats**","Profuse sweating at night, even when the room is cool or the person is not exercising"],
          ["**Mouth sores**","Painful sores in the mouth, throat, or on the tongue that make eating and swallowing difficult"],
          ["**Rash**","Itchy or painful rash on the skin due to HIV infection or reaction to medication"],
          ["**Swollen lymph nodes**","Enlargement of lymph nodes in areas such as the neck, armpits, or groin, due to immune response"],
          ["**Yeast infections**","Frequent fungal infections, especially in the mouth, thrush, or genital area, due to weakened immunity"]
        ]},
        {t:"note", label:"Source note", text:"The trans numbers this table as Table No. 1, the same number it gave the classification of sexually transmitted diseases in Section XVI. Both are reproduced with the numbers the trans uses."},
        {t:"head", text:"HIV medicines and prevention"},
        {t:"key", label:"What antiretroviral therapy can do", items:[
          "**Antiretroviral therapy**, abbreviated **ART**, can control the virus and reduce its amount in the blood",
          "It can **prevent HIV from progressing to AIDS**",
          "It can allow people with HIV to live long and healthy lives"
        ]},
        {t:"note", label:"Terms defined", text:"Antiretroviral therapy is combination treatment with drugs against the retrovirus, given as several agents at once so that a virus resistant to one is still stopped by the others. Note what the list does and does not claim: it controls, prevents progression and extends life, but does not cure, because integrated viral DNA remains in long-lived cells."}
      ]
    },
    {
      id: "m8.3-s19",
      title: "XIX. Chlamydia trachomatis and Ureaplasma urealyticum",
      blocks: [
        {t:"head", text:"E. Chlamydia trachomatis"},
        {t:"key", label:"The organism and what it causes", items:[
          "Chlamydia trachomatis is a Gram-negative, anaerobic bacterium responsible for chlamydia and trachoma",
          "It is responsible for chlamydia, a sexually transmitted infection, and trachoma, a chronic eye infection leading to blindness",
          "It can cause pelvic inflammatory disease, producing suppurative inflammation",
          "It can produce severe inflammation of the eye causing glaucoma"
        ]},
        {t:"table", title:"Table · The two forms of Chlamydia trachomatis", head:["Form","Location","Infectivity"], rows:[
          ["**Elementary body**, abbreviated **EB**","**Extracellular**","**Infectious**"],
          ["**Reticulate body**, abbreviated **RB**","**Intracellular**","**Non-infectious**"]
        ]},
        {t:"note", label:"Terms defined", text:"Chlamydia has a two-stage life cycle, which this table captures: the elementary body is a tough, metabolically quiet form built to survive outside a cell and to get into the next one, and the reticulate body is the fragile, metabolically active form that multiplies inside. Only the elementary body transmits infection. Suppurative means pus-forming. Pelvic inflammatory disease is ascending infection of the female upper genital tract. Trachoma is repeated chlamydial conjunctival infection whose scarring turns the eyelid inward so the lashes abrade the cornea."},
        {t:"figure", slot:"m8.3-f22", label:"Figure No. 22", caption:"Chlamydia trachomatis inclusion bodies in epithelial cells.", describes:"A stained smear photomicrograph in which epithelial cells contain rounded dark intracytoplasmic masses sitting beside the nucleus."},
        {t:"figure", slot:"m8.3-f23", label:"Figure No. 23", caption:"Cervix discharge.", describes:"A speculum photograph of a cervix with mucopurulent discharge at the os and surrounding redness."},
        {t:"head", text:"F. Ureaplasma urealyticum"},
        {t:"key", label:"What it does", items:[
          "Ureaplasma urealyticum can cause urethritis and may also cause bacterial vaginosis",
          "**Infection can occur in extragenital sites**",
          "A common symptom associated with these infections is a fishy smell produced due to ammonia formation from the hydrolysis of urea",
          "The bacterium has high correlation with human papillomavirus",
          "It has been linked to infertility in both males and females"
        ]},
        {t:"note", label:"Terms defined", text:"Hydrolysis is the splitting of a molecule by water; the organism's urease enzyme hydrolyses urea into ammonia and carbon dioxide, and the ammonia is what smells. That enzyme is also what the genus is named for. Bacterial vaginosis is an overgrowth of vaginal anaerobes with loss of the normal lactobacilli, rather than a true inflammatory infection. Extragenital simply means outside the genital tract."},
        {t:"figure", slot:"m8.3-f24", label:"Figure No. 24", caption:"Ureaplasma urealyticum.", describes:"A culture plate photograph showing very small colonies, alongside a microscopic field of minute organisms."},
        {t:"key", label:"Symptoms", items:[
          "**Increased urge to urinate**",
          "**Pain during urination**",
          "**Discharge**",
          "**Rash**",
          "It is **not very popular but very common because it is often undiagnosed**, and **manifestations are usually mild**"
        ]}
      ]
    },
    {
      id: "m8.3-s20",
      title: "XX. Neisseria gonorrhoeae",
      blocks: [
        {t:"key", label:"The discharge and where it appears", items:[
          "Neisseria gonorrhoeae discharge is purulent, pus-like, often yellow or green",
          "The discharge may be present in the vagina, urethra, causing burning on urination, rectum, pharynx, or eyes"
        ]},
        {t:"key", label:"Complications if untreated", items:[
          "**Pelvic inflammatory disease in women**",
          "**Epididymitis in men, which can cause infertility**",
          "**Blindness in infants, due to neonatal conjunctivitis**"
        ]},
        {t:"note", label:"Terms defined", text:"Purulent means containing pus, which is dead neutrophils; this is the feature that separates gonococcal from chlamydial discharge, the latter being thinner and often scant. Neonatal conjunctivitis, also called ophthalmia neonatorum, is infection of the newborn's eyes acquired while passing through an infected birth canal, and it is the reason eye prophylaxis is given at delivery."},
        {t:"figure", slot:"m8.3-f25", label:"Figure No. 25", caption:"Mucopurulent urethral discharge with perimeatal erythema.", describes:"A clinical photograph of the tip of the penis with thick yellow discharge at the urethral opening and redness of the skin around it."},
        {t:"figure", slot:"m8.3-f26", label:"Figure No. 26", caption:"Gram-negative diplococci in pus, seen inside white blood cells, the neutrophils.", describes:"A Gram-stained smear photomicrograph in which pink paired coffee-bean shaped organisms lie within the cytoplasm of neutrophils."},
        {t:"prose", text:"Figure No. 26 is the diagnostic image of gonorrhoea and every element of its caption carries weight. **Gram-negative** places the organism; **diplococci** describes the paired shape; and the fact that they are **inside white blood cells**, rather than merely among them, is what distinguishes true infection from contaminating surface flora."},
        {t:"note", label:"Terms defined", text:"A diplococcus is a coccus that stays in pairs after dividing. Gram-negative means the organism does not retain the crystal violet stain and so appears pink, because its thin peptidoglycan layer sits between two membranes. Intracellular organisms within neutrophils are described as being phagocytosed, meaning engulfed, and their presence there is reported as a positive finding on Gram stain of urethral pus."}
      ]
    },
    {
      id: "m8.3-s21",
      title: "XXI. Treponema pallidum: Syphilis and Its Stages",
      blocks: [
        {t:"key", label:"Orientation", items:[
          "Treponema pallidum is a curable sexually transmitted infection that progresses through four stages: primary, secondary, latent, and tertiary",
          "It can affect any organ system, including the brain, heart, and eyes",
          "Symptoms range from painless sores to skin rashes, and can lead to severe long-term complications if untreated",
          "Penicillin is the recommended treatment for all stages of infection",
          "It is primarily spread through direct contact with an infected sore, the chancre, during oral, anal, or vaginal sex",
          "Congenital transmission: an infected mother can pass the infection to her baby during pregnancy or childbirth, causing congenital syphilis",
          "It is better to deliver the child via cesarean section"
        ]},
        {t:"note", label:"Terms defined", text:"A chancre is the firm painless ulcer of primary syphilis. Congenital means present at birth and acquired from the mother, as against the sexually acquired disease. Caesarean section avoids the birth canal, which is where contact with a genital lesion would occur. Note the contrast with HIV and herpes: syphilis is curable, because the organism is a bacterium with no latent genome in host chromosomes and remains fully sensitive to penicillin."},
        {t:"table", title:"Table No. 2 · Stages of syphilis", head:["Stage","Manifestations"], rows:[
          ["**Primary syphilis**","A single, painless sore, the chancre, at the site where the bacteria entered the body"],
          ["**Secondary syphilis**","Involves skin rashes, often on the palms and soles, and may include mucous membrane lesions, also known as condyloma lata, hair loss, and swollen lymph nodes"],
          ["**Latent syphilis**","An asymptomatic period where the person has no symptoms but can still transmit the disease"],
          ["**Tertiary syphilis**","The most severe stage, which can occur years or decades after the initial infection and affect major organs like the heart, with aortic disease, the brain, with neurosyphilis, and other soft tissues"]
        ]},
        {t:"note", label:"Terms defined", text:"Condyloma lata are the broad, flat, moist, highly infectious lesions of secondary syphilis, and they are not the same as the condyloma acuminatum of human papillomavirus, which is the pointed dry wart in Section XVII. Asymptomatic means without symptoms; the latent stage matters precisely because a person with no complaint is still infectious. A rash on the palms and soles is an important clue, because very few rashes involve those surfaces."},
        {t:"head", text:"Primary syphilis"},
        {t:"figure", slot:"m8.3-f27", label:"Figure No. 27", caption:"Primary syphilis, the painless chancre.", describes:"A clinical photograph of a single round ulcer with a clean base and a firm rolled border on genital skin."},
        {t:"figure", slot:"m8.3-f28", label:"Figure No. 28", caption:"Primary syphilis, the painless chancre under the microscope.", describes:"A histologic section of the ulcer edge showing loss of surface epithelium with a dense band of plasma cells and lymphocytes beneath it and thickened vessel walls."},
        {t:"head", text:"Secondary syphilis"},
        {t:"table", title:"Table · Common manifestations of secondary syphilis, with their frequencies", head:["Manifestation","Frequency"], rows:[
          ["**Generalized skin rash**","**75 to 100%**"],
          ["**Lymphadenopathy**","**50 to 80%**"],
          ["Mucocutaneous lesions such as mucous patches and condyloma lata","**40 to 50%**"]
        ]},
        {t:"figure", slot:"m8.3-f29", label:"Figure No. 29", caption:"Manifestations of secondary syphilis.", describes:"Clinical photographs of a widespread coppery papular rash over the trunk together with involvement of the palm."},
        {t:"note", label:"Terms defined", text:"Mucocutaneous means involving both mucous membranes and skin. A mucous patch is a flat greyish erosion on the oral or genital mucosa. The frequencies are worth memorising in order, because they say that almost every patient with secondary syphilis has a rash while only about half have the mucosal lesions, so the absence of condyloma lata does not exclude the stage."}
      ]
    },
    {
      id: "m8.3-s22",
      title: "XXII. Serologic Tests for Syphilis: The Batch 2028 Notes",
      blocks: [
        {t:"note", label:"Source note", text:"This section is the Batch 2028 Notes block, carried in the trans from the previous batch, on the serology of syphilis. It is reproduced in full and tagged {OT}."},
        {t:"head", text:"The traditional approach"},
        {t:"key", label:"Nontreponemal tests first {OT}", items:[
          "The traditional approach uses a nontreponemal test to measure antibody to a cardiolipin-cholesterol-lecithin antigen that is present in both host tissues and T. pallidum",
          "Two tests are used: the **rapid plasma reagin**, abbreviated **RPR**, and the Venereal Disease Research Laboratory test, abbreviated **VDRL**",
          "**Both are nonspecific**",
          "Positive results from a nontreponemal test must be confirmed by a treponemal antibody test that measures antibodies specific to T. pallidum"
        ]},
        {t:"key", label:"Treponemal tests {OT}", items:[
          "**Fluorescent treponemal antibody absorption test**",
          "**T. pallidum enzyme immunoassay test**",
          "The reverse algorithm uses the treponemal test for screening, followed by a nontreponemal test"
        ]},
        {t:"note", label:"Terms defined", text:"A nontreponemal test does not detect the organism at all: it detects antibody against cardiolipin, a lipid released from damaged host cells and also present in the treponeme, which is why it is nonspecific and why pregnancy or autoimmune disease can make it positive. A treponemal test detects antibody against the organism itself. The traditional algorithm screens with the cheap nonspecific test and confirms with the specific one; the reverse algorithm does the opposite."},
        {t:"head", text:"Why interpretation is complex"},
        {t:"prose", text:"The interpretation of these tests is complex because of differences in the antibodies they measure and imperfections in the tests."},
        {t:"table", title:"Table · Sensitivity and behaviour of the two test families {OT}", head:["Point","Detail"], rows:[
          ["**Primary syphilis**","Both treponemal and nontreponemal antibody tests are only moderately sensitive, about 70% to 85%"],
          ["**Secondary syphilis**","Both types of test are very sensitive, over 95%"],
          ["**Tertiary and latent syphilis**","**Treponemal tests are very sensitive**"],
          ["**After successful treatment**","Nontreponemal antibody levels fall with successful treatment of syphilis, and so changes in the quantitative titers should be used to monitor therapy"],
          ["**Treponemal tests after therapy**","Treponemal tests, which are nonquantitative, remain positive even after successful therapy"],
          ["**False positives**","Confirmatory testing is needed because false-positive results can occur in both nontreponemal and treponemal tests due to conditions including pregnancy, autoimmune diseases, and infections other than syphilis"]
        ]},
        {t:"note", label:"Terms defined", text:"Sensitivity is the proportion of truly infected people a test calls positive, so a 70 to 85% sensitivity in primary syphilis means that up to three in ten early cases are missed. A titer is the degree of dilution at which antibody is still detectable, and a quantitative test gives one while a nonquantitative test gives only positive or negative. This is the whole reason the two families divide the work: the nontreponemal test is used to follow treatment because its titer falls, and the treponemal test cannot be, because it stays positive for life."},
        {t:"ai", title:"See AI explanation: which test answers which question", items:[
          {t:"p", text:"The trans lists the properties of both families. Putting them together gives a simple rule for the ward."},
          {t:"h", text:"Has this patient ever had syphilis?"},
          {t:"p", text:"The treponemal test answers this. It stays positive for life, so it cannot distinguish a current infection from one treated ten years ago."},
          {t:"h", text:"Does this patient have active disease, and is treatment working?"},
          {t:"p", text:"The nontreponemal test answers this, because its titer rises with activity and falls after cure. A fourfold fall is the usual marker of success."},
          {t:"h", text:"Why both are always needed"},
          {t:"p", text:"One test alone answers only half the question, and either can be falsely positive, so a positive result from either family is confirmed with the other."}
        ]}
      ]
    },
    {
      id: "m8.3-s23",
      title: "XXIII. Tertiary Syphilis and Gumma Formation",
      blocks: [
        {t:"key", label:"Tertiary or late syphilis", items:[
          "Tertiary or late syphilis is a slowly progressive inflammatory disease that can affect any organ",
          "It can have protean manifestations 3 to 30 or more years after the initial infection, where protean means it can present in a lot of ways",
          "It can be divided into late benign syphilis, the gummata, cardiovascular syphilis, and neurosyphilis",
          "Syphilitic osteitis is also a feature of late disease"
        ]},
        {t:"note", label:"Terms defined", text:"Osteitis is inflammation of bone. The word benign in late benign syphilis means only that the gummata are not immediately life-threatening compared with aortic or brain disease; they are still destructive. Protean is from Proteus, the shape-changing sea god, and is used in medicine for a disease whose presentations vary so widely that no single picture characterises it."},
        {t:"head", text:"The gumma"},
        {t:"key", label:"What a gumma is and does", items:[
          "The gumma is an indolent non-specific granulomatous lesion most commonly occurring in bones and joints, skin and subcutaneous tissues, but they can occur in any organ, for example heart, aorta, brain",
          "**Gumma equals tertiary syphilis**",
          "They can vary from microscopic to large masses, from superficial nodules to deep ulcerating lesions, with the general result of local destruction",
          "**Involution is followed by scarring or fibrosis**"
        ]},
        {t:"note", label:"Terms defined", text:"A granuloma is a compact collection of activated macrophages, often with giant cells, formed when the immune system walls off something it cannot digest. Indolent means slow and causing little pain. Involution is the shrinking and regression of a lesion, and fibrosis is its replacement by scar tissue, which is why the damage is permanent even after the lesion resolves."},
        {t:"key", label:"Where it happens, and what that costs", items:[
          "The granuloma can happen anywhere in the body",
          "It can happen in the brain, which will eventually produce local destruction, meaning destruction of brain tissue",
          "If it happens in the heart, destruction of the heart",
          "If it happens in the aorta, destruction of the aorta",
          "In the blood vessels, one of the causes of aortic aneurysm is syphilis",
          "The most common cause of aortic aneurysm is atherosclerosis",
          "Gumma can occur anywhere, even in the bones",
          "Gumma in the brain and the cardiovascular system is the worst presentation of syphilis"
        ]},
        {t:"note", label:"Terms defined", text:"An aortic aneurysm is a permanent localised dilatation of the aorta, which thins the wall and may rupture. Atherosclerosis is the lipid-driven degenerative arterial disease that is its commonest cause; syphilis causes it by destroying the vessel wall's own blood supply, so this is a case where a treatable infection imitates a degenerative disease."},
        {t:"head", text:"Gumma formation in the body: hepar lobatum"},
        {t:"figure", slot:"m8.3-f30", label:"Figure No. 30", caption:"Hepar lobatum, gumma in the liver.", describes:"A photograph of a liver surface divided into irregular bulging lobes by deep scarred clefts, with areas encircled in red."},
        {t:"key", label:"Reading Figure No. 30", items:[
          "It is an example of gumma in the liver, **the ones encircled in red**",
          "This will eventually lead to the destruction of liver structure",
          "It depends on the degree of liver problems or manifestations"
        ]},
        {t:"note", label:"Terms defined", text:"Hepar lobatum is Latin for lobed liver, and names the gross appearance produced when healing gummata scar and contract, pulling the liver surface into coarse irregular lobes. It is the visible form of the general rule stated above: the lesion involutes, the scar remains, and the organ's architecture is permanently distorted."},
        {t:"figure", slot:"m8.3-f31", label:"Figure No. 31", caption:"Gummatous lesion with ulceration.", describes:"A clinical photograph of skin bearing a large ulcer with a punched-out edge and a sloughy base surrounded by thickened scarred skin."},
        {t:"figure", slot:"m8.3-f32", label:"Figure No. 32", caption:"Gumma of tertiary syphilis in the brain, under MRI.", describes:"Magnetic resonance images of the brain showing a rounded enhancing mass with surrounding oedema displacing the adjacent tissue."},
        {t:"prose", text:"A gumma can present as a space of a fine lesion or a tumor, producing compression in the surrounding brain tissues. This is what makes a cerebral gumma dangerous out of proportion to its size: the brain sits inside a rigid skull, so a mass that would be tolerated elsewhere compresses the tissue around it."},
        {t:"figure", slot:"m8.3-f34", label:"Figure No. 34", caption:"Histology of a gumma.", describes:"A histologic section showing a pale amorphous zone of necrosis in the centre, a rim of epithelioid macrophages and lymphocytes around it, and dense collagen at the periphery."},
        {t:"note", label:"Source note", text:"The trans has no Figure No. 33. The numbering jumps from Figure No. 32 to Figure No. 34, and both numbers are kept as the trans has them."},
        {t:"key", label:"Reading the histology", items:[
          "It is a microscopic image showing coagulation necrosis in the central portion with inflammation and fibrosis in the surrounding area",
          "The hallmark in the image is destruction of the tissues",
          "If this is the liver, the liver tissues will be destroyed",
          "If this is the heart, the myocardial fibers will be damaged"
        ]},
        {t:"note", label:"Terms defined", text:"Coagulation necrosis is cell death in which the tissue outline is preserved but the cells are dead and their proteins denatured, so the area looks pale and structureless while still showing the ghost of its architecture. The three zones in the image, necrosis at the centre, inflammation around it and fibrosis outside that, are the granuloma's structure and explain both the local destruction and the later scarring."},
        {t:"head", text:"Stages of syphilis"},
        {t:"figure", slot:"m8.3-f35", label:"Figure No. 35", caption:"Natural history of syphilis.", describes:"A timeline chart running from exposure through primary chancre, secondary rash, latency and tertiary disease, with the weeks and years marked along it."},
        {t:"figure", slot:"m8.3-f36", label:"Figure No. 36", caption:"Natural course of untreated syphilis.", describes:"A second diagram of the same sequence, branching the latent stage into those who remain latent and those who progress to gummatous, cardiovascular and neurological disease."},
        {t:"prose", text:"Read the two figures together against Table No. 2. The point they add is that **the course is not a single track**: after latency, some people never progress at all, while others develop the **gummatous, cardiovascular and neurological** forms. The stages also sit at very different distances in time, with **primary and secondary measured in weeks** and tertiary 3 to 30 or more years after the initial infection."}
      ]
    },
    {
      id: "m8.3-s24",
      title: "XXIV. Haemophilus ducreyi and Chancroid",
      blocks: [
        {t:"key", label:"The organism", items:[
          "**Fastidious gram-negative coccobacilli bacteria**",
          "This species causes the sexually transmitted disease chancroid, a major cause of genital ulceration in developing countries characterized by painful sores on the genitalia",
          "**Causative agent is Hemophilus ducreyi**"
        ]},
        {t:"key", label:"Chancroid", items:[
          "**Pleomorphic gram negative coccobacilli**",
          "Arranged in parallel chains of twos or fours described as school of fish"
        ]},
        {t:"note", label:"Terms defined", text:"Fastidious means the organism has demanding growth requirements and will not grow on ordinary media, which is why chancroid is often diagnosed clinically rather than by culture. A coccobacillus is intermediate in shape between a round coccus and a rod. Pleomorphic means the individual organisms vary in shape and size. School of fish describes the parallel ranks the organisms line up in on a smear, and it is the recognition pattern for this organism in the same way that intracellular diplococci are the pattern for gonorrhoea."},
        {t:"table", title:"Table · Three genital ulcers compared", head:["Disease","Organism","Pain","Other features"], rows:[
          ["**Primary syphilis**","**Treponema pallidum**","**Painless**","A single sore, the chancre, at the site where the bacteria entered the body"],
          ["**Chancroid**","**Haemophilus ducreyi**","**Painful sores on the genitalia**","A major cause of genital ulceration in developing countries; the smear shows the **school of fish** arrangement"],
          ["**Genital herpes**","**Herpes simplex virus**","**Painful ulcers**","**Small blisters that break open**, and most people either have no or mild symptoms"]
        ]},
        {t:"prose", text:"This comparison is the practical payoff of the module's ulcer sections, and the names are a trap worth noting: the chancre is the painless ulcer of syphilis, while chancroid, despite the similar name, is the painful ulcer of Haemophilus ducreyi. The similarity of the words is the reason the distinction is examined so often."},
        {t:"figure", slot:"m8.3-f37", label:"Figure No. 37", caption:"Chancroid and Gram staining.", describes:"A paired image of a genital ulcer alongside a Gram-stained smear in which small pink coccobacilli lie in parallel rows."},
        {t:"figure", slot:"m8.3-f38", label:"Figure No. 38", caption:"Microscopic images of chancroid.", describes:"Photomicrographs of a smear showing short pink organisms arranged in chains lying side by side, the school of fish pattern."},
        {t:"figure", slot:"m8.3-f39", label:"Figure No. 39", caption:"Chancroid in the penis.", describes:"A clinical photograph of the penis bearing a ragged ulcer with an undermined grey base and surrounding redness."}
      ]
    },
    {
      id: "m8.3-s25",
      title: "XXV. Trichomonas vaginalis",
      blocks: [
        {t:"key", label:"The organism and the infection", items:[
          "Trichomonas vaginalis is a parasitic protozoan that causes the sexually transmitted infection called trichomoniasis",
          "It is one of the most common non-viral sexually transmitted infections globally and can affect both men and women",
          "While often asymptomatic, particularly in men, T. vaginalis can cause a frothy, foul-smelling vaginal discharge, intense itching, and pain during urination or intercourse in women",
          "Treatment involves antibiotics like metronidazole or tinidazole, and consistent condom use is crucial for prevention"
        ]},
        {t:"note", label:"Terms defined", text:"A protozoan is a single-celled eukaryotic organism, so it is neither a bacterium nor a virus; this is why it answers to metronidazole, an antiprotozoal and antianaerobic agent, rather than to the antibiotics used elsewhere in this module. Frothy describes discharge full of small bubbles. That the infection is often asymptomatic in men is the single fact that explains the reinfection pattern described below."},
        {t:"figure", slot:"m8.3-f40", label:"Figure No. 40", caption:"Speculum examination of the cervix.", describes:"A speculum photograph of the vaginal vault filled with copious yellow frothy discharge pooling around the cervix."},
        {t:"key", label:"The discharge", items:[
          "The discharge is purulent, yellow, and foul smelling, with a fishy odor",
          "When females consult an OB-GYN, the doctor can diagnose them already just by smelling them"
        ]},
        {t:"figure", slot:"m8.3-f41", label:"Figure No. 41", caption:"Strawberry cervix.", describes:"A speculum photograph of a cervix whose surface is studded with small red punctate spots on a pale background."},
        {t:"prose", text:"On examination, the cervix looks like a strawberry. The appearance comes from **punctate haemorrhages in the inflamed cervical mucosa**, and it is the classic sign of trichomoniasis, in the same way that the school of fish smear is the sign of chancroid."},
        {t:"figure", slot:"m8.3-f42", label:"Figure No. 42", caption:"Trichomonas vaginalis on microscopy. The trans captions this figure Manifestations of Secondary Syphilis.", describes:"A photomicrograph of a wet mount showing pear-shaped organisms with anterior flagella and a prominent nucleus among epithelial cells."},
        {t:"prose", text:"T. vaginalis is most recognized by its nucleus."},
        {t:"figure", slot:"m8.3-f43", label:"Figure No. 43", caption:"Trichomonas vaginalis, a second microscopic view. The trans captions this figure Manifestations of Secondary Syphilis.", describes:"A second wet mount photomicrograph of pear-shaped flagellated organisms with visible nuclei."},
        {t:"note", label:"Source note", text:"The trans captions Figures No. 42 and No. 43 as Manifestations of Secondary Syphilis, but both images appear in the Trichomonas vaginalis section and show the organism rather than syphilitic lesions. The trans captions are recorded above and the images are described as what they actually show."},
        {t:"head", text:"The ping-pong infection"},
        {t:"key", label:"Why it keeps coming back", items:[
          "T. vaginalis is also known as the ping-pong infection",
          "The female patient will consult, is given metronidazole, and the patient is treated",
          "After a few weeks, the patient comes back with the same condition, and the cycle repeats",
          "**Also consider treating the partner**"
        ]},
        {t:"ai", title:"See AI explanation: why the partner must be treated", items:[
          {t:"p", text:"The trans gives the ping-pong pattern and the instruction. The reasoning behind it is added here."},
          {t:"h", text:"The reservoir is untreated"},
          {t:"p", text:"The infection is often asymptomatic, particularly in men, so the partner has no reason to seek treatment and carries the organism without complaint."},
          {t:"h", text:"Cure is not immunity"},
          {t:"p", text:"Metronidazole clears the organism but leaves no protection, so the next exposure reinfects exactly as the first did."},
          {t:"h", text:"The practical rule"},
          {t:"p", text:"Both partners are treated at the same time and intercourse is avoided until both courses are complete. Treating one partner alone is why the same patient returns weeks later with the same discharge."}
        ]}
      ]
    },
    {
      id: "m8.3-s26",
      title: "XXVI. Final Review",
      blocks: [
        {t:"head", text:"The two halves of the module"},
        {t:"table", title:"Table · What each half is about", head:["Half","Organizing question"], rows:[
          ["**Viral diseases**","**How viruses cause damage**, and the answer that organ injury and death are immune-mediated rather than pathogen-mediated in COVID-19 and in the viral hemorrhagic fevers"],
          ["**Sexually transmitted diseases**","Which organism causes which syndrome in males, in females and in both, as set out in **Table No. 1**"]
        ]},
        {t:"head", text:"High-yield contrasts"},
        {t:"table", title:"Table · Contrasts the module keeps returning to", head:["Contrast","The distinction"], rows:[
          ["**Droplet against airborne spread**","Droplets are over 5 micrometres and travel only 1 to 2 metres; droplet nuclei are under 5 micrometres and remain suspended, travelling long distances"],
          ["**Immune-mediated against pathogen-mediated injury**","In severe COVID-19, organ injury and death are immune-mediated rather than pathogen-mediated, not directly by the virus, but because of the immunity to the virus"],
          ["**Type I against type II pneumocytes**","**Type I pneumocytes** line the alveolus for gas exchange; **hyperplasia of type II pneumocytes** is the repair response in acute lung injury"],
          ["**Chickenpox against shingles**","Primary infection, widespread, travelling centrifugally from the torso against **recurrence in one dermatome layer with radiculoneuritis**"],
          ["Influenza type A against types B and C","Type A is more virulent and affects many species; types B and C are limited to humans"],
          ["**Antibody to H against antibody to N**","**Antibody to HA is protective**; antibody to NA can help modify disease severity"],
          ["**Painless against painful genital ulcer**","A single, painless sore, the chancre in primary syphilis, against the **painful sores on the genitalia** of chancroid and the **painful ulcers** of genital herpes"],
          ["**Condyloma lata against condyloma acuminatum**","**Condyloma lata** are the mucous membrane lesions of **secondary syphilis**; **condyloma acuminatum** is the genital wart of **human papillomavirus**"],
          ["**Elementary body against reticulate body**","**Elementary body: extracellular and infectious**; **reticulate body: intracellular and non-infectious**"],
          ["**Treponemal against nontreponemal tests**","**Nontreponemal antibody levels fall with successful treatment**, so they monitor therapy; treponemal tests remain positive even after successful therapy"]
        ]},
        {t:"head", text:"Numbers worth holding"},
        {t:"table", title:"Table · Figures stated in the trans", head:["Item","Number"], rows:[
          ["**COVID-19 incubation period**","2 to 14 days, median 4 to 5 days"],
          ["**COVID-19 mortality risk by age**","Those aged 50 to 64 have a 25-fold higher risk of death than those under 29"],
          ["**Global COVID-19 burden as of October 2023**","**770 million cases and 6.9 million deaths**"],
          ["**Measles deaths in 2010**","**139,000 globally**"],
          ["**Mumps parotitis laterality**","**Bilateral in 70% of cases**"],
          ["**Aseptic meningitis in mumps**","The most common extrasalivary gland complication, 10% of cases"],
          ["**White cell count in infectious mononucleosis**","12,000 to 18,000 cells per mL, more than 60% lymphocytes"],
          ["**Spleen weight in infectious mononucleosis**","**300 to 500 gm**"],
          ["**Influenza incubation period**","**1 to 4 days, average 2 days**"],
          ["**Hemagglutinin and neuraminidase subtypes**","**16 known H, 9 known N**"],
          ["**Progression of untreated HIV**","**About 10 years to AIDS**"],
          ["**Generalized rash in secondary syphilis**","**75 to 100%**"],
          ["**Interval to tertiary syphilis**","3 to 30 or more years after the initial infection"],
          ["**Serology sensitivity in primary syphilis**","About 70% to 85% for both test families"]
        ]},
        {t:"head", text:"The source's own numbering slips"},
        {t:"key", label:"Kept as the trans has them", items:[
          "The trans has no Figure No. 33, and the numbering goes straight from **Figure No. 32** to **Figure No. 34**",
          "Two different tables are both labelled Table No. 1: the classification of important sexually transmitted diseases and the **common symptoms of HIV**",
          "Figures No. 42 and No. 43 are captioned Manifestations of Secondary Syphilis but appear in the Trichomonas vaginalis section and show the organism"
        ]}
      ]
    }
  ],
  summary: [
    "COVID-19 is caused by SARS-CoV-2.",
    "Most people infected with SARS-CoV-2 have mild to moderate respiratory illness and recover without special treatment.",
    "Older people and those with cardiovascular disease, diabetes, chronic respiratory disease or cancer are more likely to develop serious illness.",
    "SARS-CoV-2 was first detected in December 2019 in Wuhan, China, with natural zoonotic spillover and laboratory leak as the hypothesised origins.",
    "By March 2020 there were more than 100,000 cases in 114 countries, and as of October 2023 there were 770 million cases and 6.9 million deaths worldwide.",
    "COVID-19 spreads primarily through droplets and aerosols, with droplets the main route, and most transmission occurs indoors where people gather.",
    "Individuals without symptoms or in the incubation period can still spread SARS-CoV-2.",
    "The COVID-19 incubation period is 2 to 14 days, with a median of 4 to 5 days.",
    "Droplet spread is transmission through large respiratory droplets over 5 micrometres that travel only 1 to 2 metres before settling, so close contact is required.",
    "Airborne spread is transmission through small droplet nuclei under 5 micrometres that remain suspended and travel long distances, allowing infection without close contact.",
    "The greatest risk factor for COVID-19 death is age: those aged 50 to 64 have a 25-fold higher risk than those under 29.",
    "Other COVID-19 risk factors are access to healthcare, underlying lung diseases, cancer, diabetes, heart disease, immunocompromise, obesity, smoking, pregnancy, dementia and chronic liver or kidney disease.",
    "The S1 subunit of the SARS-CoV-2 spike protein binds ACE2, expressed on surface epithelial cells of the respiratory tract.",
    "Once bound to ACE2 the spike protein is cleaved by the host cell protease TMPRSS2.",
    "Cleavage activates the S2 subunit, which drives fusion of the host and viral membranes, after which viral RNA enters the cell and replication begins.",
    "The most common COVID-19 manifestations are moderate respiratory disease with fever, cough, fatigue, diarrhea and myalgia.",
    "Severe COVID-19 is characterized by a hyperinflammatory response with increased cytokines, tumour necrosis factor and interleukin 6, and dysregulation of the antiviral immune response.",
    "Exaggerated inflammation in COVID-19 virtually affects all organs in the body.",
    "Progression to acute respiratory distress syndrome involves formation of a hyaline membrane in the pulmonary alveoli, impairing gas exchange.",
    "In COVID-19 organ injury and death are immune-mediated rather than pathogen-mediated, through a dysregulated immune system.",
    "Deaths from COVID-19 are associated with acute respiratory distress syndrome with diffuse alveolar damage.",
    "In COVID-19 acute lung injury the lungs are grossly congested and edematous with congestion of the capillaries.",
    "Alveoli in COVID-19 are filled with edema and lined by hyaline membranes, and there is hyperplasia of type II pneumocytes.",
    "Thrombi are found in the arterioles and alveolar capillaries in fatal COVID-19.",
    "Electron microscopy in COVID-19 shows intracellular viral particles primarily within type I and type II pneumocytes.",
    "SARS-CoV-2 variants arise from accumulation of mutations, insertions and deletions in viral RNA and from recombination events.",
    "The WHO defines variants of concern as causing more severe disease or impacting public health intervention.",
    "Variants of concern transmit more efficiently and some escape the immune response.",
    "The Omicron variant emerged in late 2021, causing an increase in cases worldwide.",
    "Measles is caused by the rubeola virus, an RNA virus of the paramyxovirus family, and there is only one strain, so vaccination is very effective.",
    "In 2010 measles accounted for 139,000 deaths globally, the majority in children of developing nations.",
    "It is not the measles rash but the complications that are fatal, commonly measles pneumonia or measles encephalitis.",
    "The measles hemagglutinin protein binds CD46 on all nucleated cells, SLAMF1 on cells of the immune system, and nectin 4 on epithelial cells.",
    "Measles is spread by respiratory droplets and multiplies in upper respiratory epithelial cells and in mononuclear cells including B and T lymphocytes and macrophages.",
    "Transient viremia spreads measles throughout the body and may cause croup, pneumonia, diarrhea with protein-losing enteropathy, keratitis with scarring and blindness, encephalitis, and hemorrhages known as black measles.",
    "T cell mediated immunity controls measles infection and produces the measles rash, while antibody-mediated immunity protects against reinfection.",
    "Subacute sclerosing panencephalitis and measles inclusion body encephalitis are rare late complications of measles.",
    "The measles skin rash is blotchy and red brown, made of dilated skin vessels, edema and a moderate nonspecific mononuclear perivascular infiltrate.",
    "Koplik spots are ulcerated mucosal lesions near the opening of the Stensen ducts, marked by necrosis, neutrophil exudates and neovascularization, and they precede the rash by about a week.",
    "Lymphoid organs in measles show marked follicular hyperplasia, large germinal centers and randomly distributed multinucleate Warthin-Finkeldey cells, which are pathognomonic.",
    "Mumps virus causes transient inflammation of the parotid glands and less often the testes, pancreas and central nervous system.",
    "The mumps virus surface carries one glycoprotein with hemagglutinin and neuraminidase activity and another with cell fusion and cytolytic activities.",
    "Mumps is spread by respiratory droplets and multiplies in upper respiratory epithelial cells, salivary glands and T cells in lymph nodes.",
    "Aseptic meningitis is the most common extrasalivary gland complication of mumps, occurring in 10% of cases.",
    "Mumps orchitis is usually unilateral and interstitial rather than within the seminiferous tubules, so the chance of infertility is very low.",
    "Mumps parotitis is bilateral in 70% of cases.",
    "In mumps parotitis the gland interstitium is edematous and diffusely infiltrated by histiocytes, lymphocytes and plasma cells that compress acini and ducts.",
    "Neutrophils and necrotic debris may fill the mumps ductal lumen and cause focal damage to the ductal epithelium.",
    "Mumps pancreatic lesions may be destructive, causing parenchymal and fat necrosis and polymorphonuclear infiltration.",
    "Mumps encephalitis causes perivenous demyelination and perivascular mononuclear cuffing.",
    "In the viral hemorrhagic fevers there is vascular dysregulation and damage leading to shock, and they are caused by enveloped RNA viruses.",
    "The viral hemorrhagic fever families are the arenaviruses, filoviruses, bunyaviruses and flaviviruses, and each needs an animal or insect host.",
    "The prototype viral hemorrhagic fever is dengue fever.",
    "Vessel damage in viral hemorrhagic fever comes from direct infection of and damage to endothelial cells and from infection of macrophages and dendritic cells leading to inflammatory cytokines.",
    "Hemorrhagic manifestation in dengue is due to thrombocytopenia or severe platelet or endothelial dysfunction, and what is feared in dengue is bleeding.",
    "Most manifestations of viral hemorrhagic fever relate to activation of the innate immune response.",
    "Dengue is carried by Aedes aegypti, which has striped legs and bites in the morning, while malaria is carried by Anopheles, which bites at night.",
    "Only female mosquitoes bite.",
    "Male mosquitoes usually take only the sap of plants.",
    "Dengue occurs in the tropics near the equator and cannot survive in cold areas.",
    "In dengue, inflammation releases chemical mediators that activate complement, which stimulates the coagulation cascade and produces clot formation.",
    "Clotting throughout the circulation is disseminated intravascular coagulation, one reason for bleeding in dengue besides endothelial dysfunction and low platelet count.",
    "The plasminogen system dissolves clot at the same time as clot is formed, so coagulation factors are consumed, which is called consumption coagulopathy.",
    "Because coagulation factors and platelets fall, the dengue patient bleeds, producing dengue hemorrhagic fever.",
    "The first dengue exposure produces antibodies without disease, and a later bite in a sensitized person evokes a greater immune response and so severe disease.",
    "Serial platelet counts are requested in dengue because not all laboratories can measure coagulation factors, and a falling platelet count signals falling factors.",
    "Fresh frozen plasma contains coagulation factors and is given when they are depleted with a prolonged PTT.",
    "Infectious mononucleosis is a benign self-limited lymphoproliferative disease associated with the pathogenesis of lymphomas and nasopharyngeal carcinoma.",
    "Infectious mononucleosis is caused by Epstein-Barr virus, a gamma-group herpesvirus, and presents with fever, generalized lymphadenopathy, splenomegaly, sore throat and atypical activated T lymphocytes.",
    "EBV is transmitted by close human contact, frequently with the saliva during kissing.",
    "The EBV envelope glycoprotein binds CD21, the complement receptor CR2, present on epithelial cells and B cells.",
    "EBV enters epithelial cells by directly fusing with the plasma membrane and B cells by endosomal membranes.",
    "EBV initially penetrates nasopharyngeal, oropharyngeal and salivary epithelial cells and simultaneously spreads to underlying lymphoid tissue, specifically B lymphocytes.",
    "The atypical lymphocytes characteristic of infectious mononucleosis are mainly EBV-specific CD8 positive cytotoxic T cells, not the infected cells.",
    "Humoral and cellular responses to EBV act as breaks on viral shedding, limiting the number of infected B cells rather than eliminating them.",
    "Latent EBV remains in a few B cells and in oropharyngeal epithelial cells and is associated with Burkitt lymphoma and nasopharyngeal carcinoma.",
    "Peripheral blood in infectious mononucleosis shows absolute lymphocytosis with a white cell count between 12,000 and 18,000 cells per mL, more than 60% lymphocytes.",
    "Lymph nodes in infectious mononucleosis are discrete and enlarged throughout the body, principally posterior cervical, axillary and groin.",
    "The spleen in infectious mononucleosis weighs 300 to 500 gm, is soft and fleshy with a hyperemic cut surface, and is vulnerable to rupture.",
    "Liver function in infectious mononucleosis is almost always transiently impaired with at most moderate hepatomegaly, and the histology may be hard to distinguish from viral hepatitis.",
    "The central nervous system in infectious mononucleosis may show congestion, edema and perivascular mononuclear infiltrates in the leptomeninges.",
    "Diagnosis of infectious mononucleosis depends on lymphocytosis with atypical lymphocytes and a positive heterophile reaction, the Monospot test.",
    "Specific EBV antibodies are directed against viral capsid antigens, early antigens and Epstein-Barr nuclear antigen.",
    "Poliovirus is a spherical unencapsulated RNA virus of the enterovirus family with three major strains.",
    "All three poliovirus strains are included in the Salk formalin-fixed killed vaccine and the Sabin oral attenuated live vaccine.",
    "In 2013 a total of 328 polio cases were reported in Afghanistan, Cameroon, Ethiopia, Kenya, Nigeria, Pakistan, Somalia and Syria.",
    "Poliovirus is transmitted by the feco-oral route and infects human cells by binding CD155.",
    "Poliovirus replicates in the mucosa of the pharynx and gut including tonsils and Peyer patches in the ileum, then spreads through lymphatics to lymph nodes and blood, producing viremia and fever.",
    "Spinal poliomyelitis is replication in motor neurons of the spinal cord and causes the paralysis, while bulbar poliomyelitis involves the brain stem and can lead to death.",
    "VZV infects mucous membranes, skin and neurons and causes a self-limited primary infection in immunocompetent individuals.",
    "VZV is transmitted in epidemic fashion by aerosols, disseminates hematogenously and causes widespread vascular skin lesions.",
    "VZV primarily infects satellite cells around neurons in the dorsal root ganglia and may recur many years later as shingles, producing intense pains from the dermatomes.",
    "The chickenpox rash occurs approximately 2 weeks after respiratory infection and travels in multiple waves centrifugally from the torso to the head and extremities.",
    "Each chickenpox lesion progresses rapidly from a macule to a vesicle resembling a dewdrop on a rose petal.",
    "Chickenpox vesicles contain intranuclear inclusions of the epithelial cells identical to those of HSV-1.",
    "Most chickenpox vesicles rupture, crust over and heal by regeneration leaving no scars, while traumatic rupture with bacterial superinfection may leave residual scarring.",
    "In shingles VZV is activated and infects sensory nerves, giving intense itching, burning or sharp pain because of radiculoneuritis.",
    "Shingles pain is especially strong when the trigeminal nerves are involved, and rare geniculate nucleus involvement causes facial paralysis, the Ramsay Hunt syndrome.",
    "In influenza, H stands for hemagglutinin and N for neuraminidase, two specific proteins on the surface of the virus.",
    "Influenza transmits person to person primarily through contact with respiratory droplets, and transmission from fomites such as a notebook is possible.",
    "Influenza viral shedding can begin 1 day before symptom onset, peaks in the first 3 days, correlates with temperature, and subsides by the 5th to 7th day in adults.",
    "Influenza shedding can be 10 or more days in children, and infants, children and the immunocompromised may shed the virus longer.",
    "The influenza incubation period is 1 to 4 days, with an average of 2 days.",
    "Influenza peaks sharply in winter in temperate zones and circulates year-round with seasonal increases in tropical zones.",
    "Those at increased risk of influenza hospitalization and death are the elderly 65 years, children under two, pregnant women, and those with heart or lung disease, metabolic disease, HIV or other immunosuppression.",
    "Influenza vaccine is the best prevention for seasonal influenza.",
    "The live intranasal influenza spray is for healthy non-pregnant persons 5 to 49 years and the inactivated injectable for persons 6 months and older.",
    "Influenza viruses are classified into types A, B and C, and only types A and B cause significant disease.",
    "Influenza types B and C are limited to humans, while type A is more virulent and affects many species.",
    "There are 16 known hemagglutinin subtypes.",
    "Hemagglutinin is the site of attachment to host cells and antibody to HA is protective.",
    "There are 9 known neuraminidase subtypes.",
    "Neuraminidase helps release virions from cells and antibody to NA can help modify disease severity.",
    "Influenza A H1N1 is a novel virus, an unusual combination of genetic material from pigs, birds and humans which have re-assorted.",
    "H1N1 spreads human to human through respiratory droplets from sneeze or cough, affects all age groups, and vaccines for seasonal flu cannot protect against it.",
    "Signs and symptoms of influenza A H1N1 are like seasonal influenza: fever, fatigue, lack of appetite, coughing, runny nose, sore throat, nausea and vomiting, and diarrhea.",
    "Herpes simplex virus causes primary and recurrent herpes and neonatal herpes in both sexes.",
    "Human papillomavirus causes cancer of the penis in males, cervical dysplasia and cancer and vulvar cancer in females, and condyloma acuminatum in both.",
    "Chlamydia trachomatis causes urethritis, epididymitis and proctitis in males, urethral syndrome, cervicitis, bartholinitis and salpingitis in females, and lymphogranuloma venereum in both.",
    "Ureaplasma urealyticum causes urethritis in males.",
    "Neisseria gonorrhoeae causes epididymitis, prostatitis and urethral stricture in males, and cervicitis, endometritis, bartholinitis and salpingitis with infertility, ectopic pregnancy and recurrent salpingitis in females.",
    "Neisseria gonorrhoeae also causes urethritis, proctitis, pharyngitis and disseminated gonococcal infection in both sexes.",
    "Klebsiella granulomatis causes granuloma inguinale, also called donovanosis.",
    "Trichomonas vaginalis causes urethritis and balanitis in males and vaginitis in females.",
    "Most people with genital herpes have no or mild symptoms, and when symptoms occur they are small blisters that break open to form painful ulcers.",
    "HSV type 1 usually affects the oral area and type 2 is more commonly found in the genital area, though type 2 can also involve the upper lip.",
    "There is no cure for herpes.",
    "After herpes lesions heal the patient enters dormancy, but the virus remains inactive in the body and can reactivate.",
    "HPV types 16 and 18 are the most common high-risk types associated with cervical carcinoma, while type 1 is usually associated with common warts on the skin.",
    "Genital warts appear in the genital or anal area after direct skin-to-skin contact with an infected person, and are usually painless though they may cause discomfort or irritation.",
    "Genital warts can be removed by excision, cryotherapy, electrocautery or laser therapy, but excision removes the warts and not the HPV virus itself, so recurrence is possible.",
    "Prevention of HPV includes vaccination and safe sex practices like consistent and correct condom use.",
    "The human immunodeficiency viruses are two species of Lentivirus that infect humans.",
    "When HIV depresses the immune system many infections become opportunistic, and uncommon diseases such as toxoplasmosis occur more frequently.",
    "AIDS is a condition in which progressive failure of the immune system allows life-threatening opportunistic infections and cancers to thrive, and Kaposi sarcoma has become more common because of HIV.",
    "HIV attacks and destroys CD4 cells, a type of white blood cell vital for immunity, and their loss leads to increased vulnerability to infections and certain cancers.",
    "AIDS is the final and most severe stage of HIV infection, occurring when the immune system is badly damaged and the CD4 cell count is very low.",
    "As HIV progresses to AIDS the amount of HIV in the body increases while CD4 cells decrease, and without treatment HIV usually progresses to AIDS in about 10 years.",
    "HIV enters CD4 positive cells via glycoprotein 120 and co-receptors, and its RNA is reverse-transcribed into DNA.",
    "HIV viral DNA is integrated into the host cell DNA by the integrase enzyme, leading to a lifelong infection.",
    "New HIV virions bud from the cell and mature with the help of protease, then spread to infect more cells, ultimately depleting CD4 positive cells.",
    "Early HIV symptoms are flu-like: fever, fatigue, sore throat, muscle aches, swollen lymph nodes and headache, as the immune system reacts to the virus.",
    "Other common HIV symptoms are night sweats, mouth sores, rash, swollen lymph nodes and frequent yeast infections such as oral thrush.",
    "Antiretroviral therapy can control the virus and reduce its amount in the blood, prevent HIV from progressing to AIDS, and allow people with HIV to live long and healthy lives.",
    "HIV is the virus and AIDS is the condition that develops when HIV severely damages the immune system.",
    "Chlamydia trachomatis is a Gram-negative anaerobic bacterium responsible for chlamydia, a sexually transmitted infection, and trachoma, a chronic eye infection leading to blindness.",
    "The chlamydial elementary body is extracellular and infectious, while the reticulate body is intracellular and non-infectious.",
    "Chlamydia trachomatis can cause pelvic inflammatory disease producing suppurative inflammation, and severe inflammation of the eye causing glaucoma.",
    "Ureaplasma urealyticum can cause urethritis and may also cause bacterial vaginosis, and infection can occur in extragenital sites.",
    "A fishy smell in Ureaplasma infection is produced by ammonia formation from the hydrolysis of urea.",
    "Ureaplasma urealyticum has a high correlation with human papillomavirus and has been linked to infertility in both males and females.",
    "Ureaplasma symptoms are increased urge to urinate, pain during urination, discharge and rash, and it is often undiagnosed because manifestations are usually mild.",
    "Neisseria gonorrhoeae discharge is purulent, often yellow or green, and may be present in the vagina, urethra, rectum, pharynx or eyes.",
    "Untreated gonorrhea leads to pelvic inflammatory disease in women, epididymitis with infertility in men, and blindness in infants from neonatal conjunctivitis.",
    "Gonorrhoea is diagnosed on smear by gram-negative diplococci inside white blood cells.",
    "Treponema pallidum is a curable sexually transmitted infection progressing through four stages: primary, secondary, latent and tertiary.",
    "Syphilis can affect any organ system including the brain, heart and eyes, and penicillin is the recommended treatment for all stages.",
    "Syphilis is primarily spread through direct contact with an infected chancre during oral, anal or vaginal sex.",
    "An infected mother can pass syphilis to her baby during pregnancy or childbirth, causing congenital syphilis, so caesarean delivery is preferred.",
    "Primary syphilis is a single painless sore, the chancre, at the site where the bacteria entered the body.",
    "Secondary syphilis involves skin rashes often on the palms and soles, and may include mucous membrane lesions known as condyloma lata, hair loss and swollen lymph nodes.",
    "Latent syphilis is an asymptomatic period where the person has no symptoms but can still transmit the disease.",
    "Tertiary syphilis is the most severe stage, occurring years or decades later and affecting major organs like the heart with aortic disease and the brain with neurosyphilis.",
    "The common manifestations of secondary syphilis are generalized skin rash in 75 to 100%, lymphadenopathy in 50 to 80%, and mucocutaneous lesions in 40 to 50%.",
    "The traditional serologic approach uses a nontreponemal test measuring antibody to a cardiolipin-cholesterol-lecithin antigen present in both host tissues and T. pallidum.",
    "The two nontreponemal tests are rapid plasma reagin and the Venereal Disease Research Laboratory test, and both are nonspecific.",
    "Positive nontreponemal results must be confirmed by a treponemal antibody test measuring antibodies specific to T. pallidum.",
    "The treponemal tests are the fluorescent treponemal antibody absorption test and the T. pallidum enzyme immunoassay test.",
    "The reverse algorithm uses the treponemal test for screening followed by a nontreponemal test.",
    "Both treponemal and nontreponemal tests are only moderately sensitive, about 70% to 85%, for primary syphilis.",
    "Both types of test are very sensitive, over 95%, for secondary syphilis, and treponemal tests are very sensitive for tertiary and latent syphilis.",
    "Nontreponemal antibody levels fall with successful treatment, so quantitative titers are used to monitor therapy.",
    "Treponemal tests are nonquantitative and remain positive even after successful therapy.",
    "False-positive syphilis serology can occur in both test families because of pregnancy, autoimmune diseases and infections other than syphilis.",
    "Tertiary or late syphilis is a slowly progressive inflammatory disease that can affect any organ, with protean manifestations 3 to 30 or more years after infection.",
    "Tertiary syphilis divides into late benign syphilis with gummata, cardiovascular syphilis and neurosyphilis, and syphilitic osteitis is also a feature.",
    "The gumma is an indolent non-specific granulomatous lesion most common in bones and joints, skin and subcutaneous tissues, but it can occur in any organ.",
    "Gummas vary from microscopic to large masses and from superficial nodules to deep ulcerating lesions, with the general result of local destruction, and involution is followed by scarring or fibrosis.",
    "One of the causes of aortic aneurysm is syphilis, although the most common cause of aortic aneurysm is atherosclerosis.",
    "Gumma in the brain and the cardiovascular system is the worst presentation of syphilis.",
    "Hepar lobatum is gumma in the liver, which eventually leads to destruction of liver structure.",
    "The histology of a gumma shows coagulation necrosis in the central portion with inflammation and fibrosis in the surrounding area, the hallmark being destruction of the tissues.",
    "Haemophilus ducreyi is a fastidious gram-negative coccobacillus causing chancroid, a major cause of genital ulceration in developing countries with painful sores on the genitalia.",
    "Chancroid organisms are pleomorphic gram negative coccobacilli arranged in parallel chains of twos or fours, described as a school of fish.",
    "Trichomonas vaginalis is a parasitic protozoan causing trichomoniasis, one of the most common non-viral sexually transmitted infections globally.",
    "Trichomoniasis is often asymptomatic, particularly in men, but in women causes a frothy foul-smelling vaginal discharge, intense itching and pain during urination or intercourse.",
    "Trichomoniasis is treated with metronidazole or tinidazole, and consistent condom use is crucial for prevention.",
    "Trichomonas discharge is purulent, yellow and foul smelling with a fishy odor, and on examination the cervix looks like a strawberry.",
    "Trichomonas vaginalis is most recognized by its nucleus.",
    "Trichomoniasis is known as the ping-pong infection because a treated female patient returns weeks later with the same condition, so the partner must also be treated."
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"COVID-19 is caused by which virus?", lvl:1, opts:["The rubeola virus of the paramyxovirus family", "Epstein-Barr virus, a gamma-group herpesvirus", "A novel reassorted influenza A virus of swine origin", "SARS-CoV-2"], a:3, r:"COVID-19 is an infectious disease caused by the SARS-CoV-2 virus. (Sec. V)"},
      {q:"SARS-CoV-2 was first detected in:", lvl:1, opts:["Late 2021, when the Omicron variant appeared worldwide", "December 2019 in Wuhan, China", "March 2020, when 114 countries first reported cases", "October 2023, the date of the global case count given"], a:1, r:"It was first detected in December 2019 in Wuhan, China. (Sec. V)"},
      {q:"The two hypothesised origins of SARS-CoV-2 are:", lvl:1, opts:["Recombination in a single host cell and antigenic drift", "Reassortment between pig, bird and human influenza strains", "Mutation of an existing seasonal coronavirus of humans", "Natural zoonotic spillover and laboratory leak"], a:3, r:"The possible origins, as hypotheses, are natural zoonotic spillover and laboratory leak. (Sec. V)"},
      {q:"As of October 2023 the global COVID-19 burden was:", lvl:1, opts:["100,000 cases spread across 114 different countries", "139,000 deaths, the majority in developing nations", "770 million cases and 6.9 million deaths", "328 cases reported from eight separate countries"], a:2, r:"As of October 2023 there were 770 million cases and 6.9 million deaths worldwide. (Sec. V)"},
      {q:"The main route of SARS-CoV-2 transmission is:", lvl:1, opts:["Contaminated food and water by the faeco-oral route", "Direct skin-to-skin contact with an infected person", "Droplets", "Bites from an infected arthropod vector such as a mosquito"], a:2, r:"Transmission is primarily through droplets and aerosols, and **droplets are the main route**. (Sec. V)"},
      {q:"Most COVID-19 transmission occurs:", lvl:1, opts:["Outdoors in crowded public spaces during the daytime", "In hospital settings during aerosol-generating procedures", "Indoors where people gather", "Through contaminated surfaces touched by many people"], a:2, r:"**Most transmission occurs indoors where people gather.** (Sec. V)"},
      {q:"The incubation period of COVID-19 is:", lvl:1, opts:["2 to 14 days, median 4 to 5 days", "1 to 4 days, with an average of about 2 days", "Approximately 2 weeks before the respiratory infection", "3 to 30 or more years after the initial infection occurs"], a:0, r:"The incubation period is 2 to 14 days, with a **median of 4 to 5 days**. (Sec. V)"},
      {q:"Respiratory droplets are defined by a size:", lvl:1, opts:["Under 5 micrometres, so that they remain suspended", "Between 1 and 2 micrometres in aerodynamic diameter", "Over 5 micrometres", "Large enough to be visible to the unaided human eye"], a:2, r:"Droplet spread is transmission through large respiratory droplets, over 5 micrometres. (Sec. V)"},
      {q:"Droplets travel how far before settling?", lvl:1, opts:["Up to 6 feet, as is specifically the case for measles", "Long distances, allowing infection without close contact", "Up to 1 to 2 metres", "About 3 feet, which is the distance given for Ebola virus"], a:2, r:"Droplets travel only up to 1 to 2 metres before settling, so they **require close contact for infection**. (Sec. V)"},
      {q:"Droplet nuclei are defined by a size:", lvl:1, opts:["Over 5 micrometres, expelled by coughing or sneezing", "Over 10 micrometres, which is why they settle so quickly", "Under 5 micrometres", "Under 1 micrometre, the limit of light microscope resolution"], a:2, r:"Airborne spread is transmission through small droplet nuclei, under 5 micrometres. (Sec. V)"},
      {q:"The greatest single risk factor for death from COVID-19 is:", lvl:1, opts:["Obesity in combination with a history of heavy smoking", "Being immunocompromised by disease or by medication", "Age", "Lack of access to healthcare in a low-income setting"], a:2, r:"The **greatest risk factor is age**. (Sec. V)"},
      {q:"Compared with those under 29, people aged 50 to 64 have a risk of COVID-19 death that is:", lvl:1, opts:["Twice as high, which is a modest but measurable increase", "1000 to 2000 fold higher, as in complement deficiency", "25-fold higher", "Unchanged, since age affects severity but not mortality"], a:2, r:"Those aged 50 to 64 have a 25-fold higher risk of death than those under 29. (Sec. V)"},
      {q:"The S1 subunit of the SARS-CoV-2 spike protein binds:", lvl:1, opts:["TMPRSS2, the host protease that cleaves the spike protein", "ACE2", "CD155, which is also the receptor used by poliovirus", "CD21, the complement receptor CR2 on epithelial cells"], a:1, r:"The S1 subunit of the spike protein binds to angiotensin-converting enzyme 2, ACE2. (Sec. VI)"},
      {q:"ACE2 is expressed on:", lvl:1, opts:["Cells of the immune system, particularly the B lymphocytes", "Surface epithelial cells of the respiratory tract", "Satellite cells around neurons in the dorsal root ganglia", "Motor neurons of the spinal cord and of the brain stem"], a:1, r:"ACE2 is expressed on surface epithelial cells of the respiratory tract. (Sec. VI)"},
      {q:"The host cell protease that cleaves the SARS-CoV-2 spike protein is:", lvl:1, opts:["Integrase, which inserts viral DNA into the host genome", "TMPRSS2", "Neuraminidase, which releases virions from the cell surface", "Plasmin, generated from plasminogen during fibrinolysis"], a:1, r:"Once bound to ACE2, the spike protein is cleaved by a host cell protease, TMPRSS2. (Sec. VI)"},
      {q:"Cleavage of the SARS-CoV-2 spike protein activates the S2 subunit, which:", lvl:1, opts:["Binds ACE2 on the respiratory epithelial cell surface", "Drives fusion of the host and viral membranes", "Reverse-transcribes the viral RNA genome into DNA", "Assembles new virions ready to bud from the host cell"], a:1, r:"This activates the S2 subunit, which drives the fusion of the host and viral membranes. (Sec. VI)"},
      {q:"The most common manifestations of COVID-19 are:", lvl:1, opts:["A blotchy red brown rash preceded by spots in the oral cavity", "Moderate respiratory disease with fever, cough, fatigue, diarrhea and myalgia", "Painless genital ulceration followed some weeks later by a rash", "Paroxysmal cough ending in a whoop with marked lymphocytosis"], a:1, r:"The most common manifestations are moderate respiratory disease with fever, cough, fatigue, diarrhea and myalgia. (Sec. VI)"},
      {q:"Severe COVID-19 is characterized by increased levels of cytokines along with:", lvl:1, opts:["Complement components C5 through C9 in the serum", "Tumour necrosis factor and interleukin 6", "Heterophile antibody detectable by the Monospot test", "Antibody to a cardiolipin-cholesterol-lecithin antigen"], a:1, r:"Severe disease shows increased levels of cytokines, tumour necrosis factor and interleukin 6. (Sec. VI)"},
      {q:"Progression of COVID-19 to acute respiratory distress syndrome involves formation of:", lvl:1, opts:["A dirty gray adherent membrane in the upper airway", "Granulomas with central caseous necrosis in the lung", "A hyaline membrane in the pulmonary alveoli", "Multinucleate giant cells within the alveolar spaces"], a:2, r:"Progression involves formation of a hyaline membrane in the pulmonary alveoli, impairing gas exchange. (Sec. VI)"},
      {q:"In COVID-19, organ injury and death are best described as:", lvl:1, opts:["Pathogen-mediated through direct cytopathic viral effect", "Caused by thrombosis alone, without inflammatory injury", "Immune-mediated rather than pathogen-mediated", "The result of secondary bacterial rather than viral disease"], a:2, r:"Organ injury and death are immune-mediated rather than pathogen-mediated, through a **dysregulated immune system**. (Sec. VII)"},
      {q:"Deaths from COVID-19 are associated with acute respiratory distress syndrome together with:", lvl:1, opts:["Diffuse alveolar damage", "Caseating granulomas at the apices of both upper lobes", "Perivenous demyelination with perivascular cuffing", "Follicular hyperplasia with large germinal centers"], a:0, r:"Deaths are associated with acute respiratory distress syndrome with diffuse alveolar damage. (Sec. VII)"},
      {q:"The lungs in fatal COVID-19 are grossly:", lvl:1, opts:["Shrunken and fibrotic with honeycombing of the periphery", "Studded with 2 mm pale lesions resembling millet seeds", "Firm and grey with abscesses at the bases of both lungs", "Congested and edematous"], a:3, r:"**The lungs are grossly congested and edematous.** (Sec. VII)"},
      {q:"Which pneumocyte shows hyperplasia in COVID-19 acute lung injury?", lvl:1, opts:["Type I, which lines most of the alveolar surface", "Neither, since both cell types are destroyed outright", "The alveolar macrophage rather than either pneumocyte", "Type II"], a:3, r:"**There is hyperplasia of type II pneumocytes.** (Sec. VII)"},
      {q:"Electron microscopy in COVID-19 shows viral particles primarily within:", lvl:1, opts:["Alveolar macrophages and interstitial dendritic cells", "Capillary endothelial cells of the alveolar septa", "Type I and type II pneumocytes", "Neutrophils that have been recruited into the alveolus"], a:2, r:"Electron microscopy demonstrates intracellular viral particles, primarily within type I and type II pneumocytes. (Sec. VII)"},
      {q:"Besides mutations, insertions and deletions, SARS-CoV-2 variants arise through:", lvl:1, opts:["Recombination events in a single host cell", "Reassortment of eight separate genome segments", "Integration into the host genome followed by excision", "Phase variation of the viral surface glycoproteins"], a:0, r:"Variants arise from **accumulation of mutations, insertions and deletions** as well as recombination events between SARS-CoV-2 infecting a single host cell. (Sec. VII)"},
      {q:"The WHO defines variants of concern as those:", lvl:1, opts:["Arising in a species other than the original animal reservoir", "Detected in more than 100 countries within a single season", "Carrying any mutation in the receptor binding domain", "Causing more severe disease or impacting public health intervention"], a:3, r:"The WHO has defined variants of concern as causing more severe disease or impacting public health intervention. (Sec. VII)"},
      {q:"The Omicron variant emerged in:", lvl:1, opts:["Late 2021", "December 2019, at the very start of the pandemic", "March 2020, as cases first exceeded 100,000 worldwide", "October 2023, when the cumulative death toll was counted"], a:0, r:"The Omicron variant emerged in late 2021, causing an increase in cases worldwide. (Sec. VII)"},
      {q:"Measles is caused by:", lvl:1, opts:["The rubeola virus", "The varicella zoster virus, which also causes shingles", "A gamma-group herpesvirus transmitted through saliva", "An unencapsulated RNA virus of the enterovirus family"], a:0, r:"Measles is caused by the rubeola virus, an RNA virus of the paramyxovirus family. (Sec. VIII)"},
      {q:"The measles virus belongs to which family?", lvl:1, opts:["Flavivirus, the family that includes dengue virus", "Herpesvirus, in the gamma subgroup of that family", "Paramyxovirus", "Enterovirus, which is spread by the faeco-oral route"], a:2, r:"It is an **RNA virus of the paramyxovirus family**. (Sec. VIII)"},
      {q:"How many strains of measles virus are there?", lvl:1, opts:["Three, all of which are included in both vaccines", "Sixteen hemagglutinin and nine neuraminidase subtypes", "Two species, both of which are classed as lentiviruses", "One"], a:3, r:"There is only one strain of measles virus, which means vaccination against the strain is very effective. (Sec. VIII)"},
      {q:"In 2010 measles accounted for how many deaths globally?", lvl:1, opts:["6.9 million, the figure given for the COVID-19 pandemic", "139,000", "328, reported from eight countries in a single year", "More than 100,000 cases in 114 countries by March"], a:1, r:"In 2010, measles accounted for 139,000 deaths globally, the **majority in children of developing nations**. (Sec. VIII)"},
      {q:"What is fatal in measles?", lvl:1, opts:["The rash itself, through fluid loss across broken skin", "The initial viremia, through overwhelming septic shock", "The complications, not the rash", "Airway obstruction by an adherent pharyngeal membrane"], a:2, r:"It is not the rash, but the complications that are fatal to infected individuals. (Sec. VIII)"},
      {q:"The common causes of death in measles are:", lvl:1, opts:["Measles pneumonia or measles encephalitis", "Keratitis with corneal scarring leading to blindness", "Protein-losing enteropathy with severe malnutrition", "Subacute sclerosing panencephalitis in later childhood"], a:0, r:"Measles pneumonia or measles encephalitis are the common causes of death. (Sec. VIII)"},
      {q:"The measles hemagglutinin receptor expressed on all nucleated cells is:", lvl:1, opts:["CD46", "SLAMF1, which is found on cells of the immune system", "Nectin 4, which is expressed on epithelial cells", "CD21, also known as complement receptor CR2"], a:0, r:"CD46 is expressed on all nucleated cells. (Sec. VIII)"},
      {q:"SLAMF1 is expressed on:", lvl:1, opts:["Epithelial cells of the skin and respiratory tract", "All nucleated cells throughout the entire body", "Cells of the immune system", "Satellite cells surrounding dorsal root ganglion neurons"], a:2, r:"SLAMF1, the Signaling Lymphocytic Activation Molecule Family Member 1, is expressed on cells of the immune system. (Sec. VIII)"},
      {q:"Nectin 4 is expressed on:", lvl:1, opts:["Epithelial cells", "Cells of the immune system, including B and T lymphocytes", "Every nucleated cell in the body without exception", "Motor neurons within the anterior horn of the spinal cord"], a:0, r:"Nectin 4 is expressed on epithelial cells. (Sec. VIII)"},
      {q:"Measles multiplies within upper respiratory epithelial cells and:", lvl:1, opts:["Satellite cells of the sensory ganglia near the spinal cord", "Motor neurons of the spinal cord and the brain stem", "Endothelial cells lining the small cutaneous blood vessels", "Mononuclear cells including B and T lymphocytes and macrophages"], a:3, r:"It multiplies within upper respiratory epithelial cells and mononuclear cells, including B and T lymphocytes and macrophages. (Sec. VIII)"},
      {q:"Hemorrhages in measles are known as:", lvl:1, opts:["Koplik spots on the buccal mucosal surface", "Warthin-Finkeldey change in the lymphoid organs", "Black measles", "Dengue hemorrhagic fever in a sensitized patient"], a:2, r:"Transient viremia may cause hemorrhages, the last being black measles. (Sec. VIII)"},
      {q:"The measles rash itself is produced by:", lvl:1, opts:["Direct viral lysis of the epidermal keratinocytes", "Immune complex deposition within dermal vessel walls", "T cell mediated immunity", "Antibody-mediated immunity, which also prevents reinfection"], a:2, r:"Most children develop T cell-mediated immunity to measles virus, which helps control the infection and produces the measles rash. (Sec. VIII)"},
      {q:"Protection against reinfection with measles is provided by:", lvl:1, opts:["Antibody-mediated immunity", "T cell mediated immunity, which also makes the rash", "The single strain of the virus, which cannot mutate", "Permanent latency of the virus within B lymphocytes"], a:0, r:"**Antibody-mediated immunity protects against reinfection.** (Sec. VIII)"},
      {q:"Koplik spots appear near the opening of which duct?", lvl:1, opts:["The Wharton duct of the submandibular salivary gland", "The Stensen duct", "The nasolacrimal duct draining into the inferior meatus", "The common bile duct at the ampulla of Vater"], a:1, r:"Koplik spots are ulcerated mucosal lesions near the opening of the Stensen ducts. (Sec. VIII)"},
      {q:"Koplik spots are marked histologically by:", lvl:1, opts:["Coagulation necrosis ringed by fibrosis and inflammation", "Intranuclear inclusions within the surface epithelial cells", "Dilated vessels, edema and a mononuclear perivascular infiltrate", "Necrosis, neutrophil exudates and neovascularization"], a:3, r:"They are **marked by necrosis, neutrophil exudates and neovascularization**. (Sec. VIII)"},
      {q:"The multinucleate giant cells pathognomonic of measles are:", lvl:1, opts:["Atypical lymphocytes seen on the peripheral blood smear", "Langhans giant cells within a caseating granuloma", "Warthin-Finkeldey cells", "Reticulate bodies lying within an epithelial cell inclusion"], a:2, r:"Randomly distributed multinucleate giant cells, the Warthin-Finkeldey cells, are pathognomonic of measles. (Sec. VIII)"},
      {q:"Mumps virus causes transient inflammation of which gland?", lvl:1, opts:["The submandibular gland alone, sparing the parotid", "The thyroid, through a granulomatous thyroiditis", "The adrenal cortex, causing an acute insufficiency", "The parotid"], a:3, r:"Mumps virus causes a transient inflammation of the parotid glands and less often the testes, pancreas and central nervous system. (Sec. IX)"},
      {q:"One mumps surface glycoprotein carries hemagglutinin and neuraminidase activity; the other carries:", lvl:1, opts:["Protease activity needed for virion maturation", "Cell fusion and cytolytic activities", "Reverse transcriptase and integrase activities", "Adenylate cyclase activity that raises cyclic AMP"], a:1, r:"The other has cell fusion and cytolytic activities. (Sec. IX)"},
      {q:"The most common extrasalivary gland complication of mumps is:", lvl:1, opts:["Orchitis progressing to bilateral testicular atrophy", "Aseptic meningitis", "Pancreatitis with parenchymal and fat necrosis", "Encephalitis with perivenous demyelination"], a:1, r:"Aseptic meningitis is the most common extrasalivary gland complication, at **10% of cases**. (Sec. IX)"},
      {q:"Aseptic meningitis complicates what proportion of mumps cases?", lvl:1, opts:["70%, the same proportion as bilateral parotid involvement", "More than 60%, as with the lymphocyte share in the blood", "10%", "40 to 50%, the figure given for mucocutaneous lesions"], a:2, r:"Aseptic meningitis is the most common extrasalivary gland complication, at 10% of cases. (Sec. IX)"},
      {q:"Mumps parotitis is bilateral in what proportion of cases?", lvl:1, opts:["10%, which is why unilateral swelling is the rule", "100%, since the virus always seeds both glands", "25% to 50%, the range given for hospital isolates", "70%"], a:3, r:"Mumps parotitis is bilateral in 70% of cases. (Sec. IX)"},
      {q:"The parotid interstitium in mumps is infiltrated by:", lvl:1, opts:["Neutrophils alone, forming frank intraglandular abscesses", "Histiocytes, lymphocytes and plasma cells", "Eosinophils with scattered multinucleate giant cells", "Epithelioid macrophages arranged into tight granulomas"], a:1, r:"The gland interstitium is edematous and diffusely infiltrated by histiocytes, lymphocytes and plasma cells that **compress acini and ducts**. (Sec. IX)"},
      {q:"Mumps orchitis rarely causes infertility because it is:", lvl:1, opts:["Confined to the epididymis and never the testis itself", "Always treated before the inflammation becomes severe", "Limited to the prepubertal testis, which later recovers", "Unilateral and interstitial rather than tubular"], a:3, r:"**Mumps orchitis is unilateral** and is interstitial, not in the seminiferous tubules. (Sec. IX)"},
      {q:"Mumps encephalitis causes:", lvl:1, opts:["Perivenous demyelination and perivascular mononuclear cuffing", "Coagulation necrosis ringed by inflammation and fibrosis", "Space-occupying granulomas that compress adjacent tissue", "Congestion with perivascular infiltrates in the leptomeninges"], a:0, r:"Mumps encephalitis causes perivenous demyelination and perivascular mononuclear cuffing. (Sec. IX)"},
      {q:"The viral hemorrhagic fevers are caused by enveloped RNA viruses of which four families?", lvl:1, opts:["Paramyxoviruses, herpesviruses, enteroviruses and retroviruses", "Coronaviruses, orthomyxoviruses, papillomaviruses and lentiviruses", "Poxviruses, adenoviruses, parvoviruses and picornaviruses", "Arenaviruses, filoviruses, bunyaviruses and flaviviruses"], a:3, r:"They are caused by enveloped RNA viruses: the arenaviruses, filoviruses, bunyaviruses and flaviviruses. (Sec. X)"},
      {q:"The prototype viral hemorrhagic fever is:", lvl:1, opts:["Ebola virus disease, which spreads only about 3 feet", "Lassa fever, caused by one of the arenaviruses", "Dengue fever", "Yellow fever, transmitted by the same mosquito vector"], a:2, r:"**The prototype is dengue fever.** (Sec. X)"},
      {q:"The central abnormality in the viral hemorrhagic fevers is:", lvl:1, opts:["Destruction of CD4 positive T helper lymphocytes", "Granulomatous destruction of solid organ parenchyma", "Vascular dysregulation and damage leading to shock", "Demyelination of peripheral nerves and nerve roots"], a:2, r:"There is vascular dysregulation and damage, leading to shock. (Sec. X)"},
      {q:"Hemorrhagic manifestation in dengue is due to:", lvl:1, opts:["Thrombocytopenia or severe platelet or endothelial dysfunction", "Direct viral lysis of circulating red blood cells", "Antibody against the platelet glycoprotein receptors", "Failure of hepatic synthesis of the clotting factors"], a:0, r:"Hemorrhagic manifestation is due to thrombocytopenia or severe platelet or endothelial dysfunction. (Sec. X)"},
      {q:"The vector of dengue is:", lvl:1, opts:["Anopheles, which bites at night and carries malaria", "Aedes aegypti", "Culex, the vector of Japanese encephalitis virus", "The rat flea, which transmits Yersinia pestis"], a:1, r:"Dengue is carried by Aedes aegypti; malaria by Anopheles. (Sec. X)"},
      {q:"Aedes aegypti is recognized by:", lvl:1, opts:["Its unusually large size compared with other mosquitoes", "The angle at which it holds its body while feeding", "Its striped legs", "Its preference for biting only after nightfall"], a:2, r:"How do we recognize it? It is just like a zebra, it has striped legs. (Sec. X)"},
      {q:"Which mosquitoes bite?", lvl:1, opts:["Only the females", "Only the males, which need blood to produce sperm", "Both sexes equally throughout their adult lives", "Neither sex, since infection is acquired from larvae"], a:0, r:"**Only female mosquitoes bite**, and male mosquitoes usually bring only the sap of plants. (Sec. X)"},
      {q:"Aedes aegypti usually bites:", lvl:1, opts:["At night, which is when Anopheles also feeds", "In the morning", "Only during the hours around dusk and dawn", "At any hour, since it has no feeding preference"], a:1, r:"It usually bites in the morning, unlike malaria, which bites at night. (Sec. X)"},
      {q:"In dengue, complement activation stimulates which system?", lvl:1, opts:["The renin-angiotensin-aldosterone system of the kidney", "The reverse transcription of the viral RNA genome", "The coagulation cascade", "The plasminogen system, which then dissolves the clot"], a:2, r:"With the complement system, it stimulates the coagulation cascade system. (Sec. XI)"},
      {q:"Clot formation inside blood vessels throughout the body is called:", lvl:1, opts:["Thrombotic thrombocytopenic purpura of the microvasculature", "A gram negative bacterial vasculitis with vessel wall invasion", "Disseminated intravascular coagulation", "Hemorrhagic diathesis from isolated platelet dysfunction"], a:2, r:"This condition is known as disseminated intravascular coagulation. (Sec. XI)"},
      {q:"The action of the plasminogen system is to:", lvl:1, opts:["Form the clot alongside the coagulation cascade", "Dissolve the clot", "Raise the platelet count by releasing marrow stores", "Inactivate complement before it reaches the vessel wall"], a:1, r:"The action of the plasminogen system is that it dissolves the clot. (Sec. XI)"},
      {q:"Another term for disseminated intravascular coagulation is:", lvl:1, opts:["Hereditary coagulopathy of the intrinsic pathway", "Consumption coagulopathy", "Immune thrombocytopenia with platelet destruction", "Vitamin K dependent factor deficiency of the newborn"], a:1, r:"The other term for this is consumption coagulopathy. (Sec. XI)"},
      {q:"Does the first bite from a dengue-carrying mosquito cause disease?", lvl:1, opts:["Yes, the first exposure causes the most severe disease", "No, the first exposure is nothing but produces antibodies", "Only in children under two years, never in adults", "Only if the mosquito carries more than one serotype"], a:1, r:"No. The first exposure is nothing. But the first exposure means the body is exposed to the virus and develops antibodies. (Sec. XI)"},
      {q:"Serial platelet counts rather than clotting factor counts are requested in dengue because:", lvl:1, opts:["Not all laboratories can measure coagulation factors", "The platelet count falls earlier than the clotting factors", "Clotting factors are unaffected in dengue hemorrhagic fever", "Platelet transfusion is the only available treatment"], a:0, r:"They do not request serial clotting factor counts because not all laboratories can measure coagulation factors, but all medical technologists know how to measure platelet count. (Sec. XI)"},
      {q:"What is given when coagulation factors are decreased with a prolonged PTT?", lvl:1, opts:["Packed red blood cells to correct the anaemia", "A platelet concentrate, which also carries the factors", "Intravenous immunoglobulin to modulate the response", "Fresh frozen plasma"], a:3, r:"Give fresh frozen plasma, which contains coagulation factors. (Sec. XI)"},
      {q:"Infectious mononucleosis is caused by:", lvl:1, opts:["Epstein-Barr virus", "Cytomegalovirus, which gives an identical blood picture", "Varicella zoster virus reactivating from a sensory ganglion", "Human herpesvirus 8, the agent of Kaposi sarcoma"], a:0, r:"It is **caused by Epstein-Barr virus, a gamma-group herpesvirus**. (Sec. XII)"},
      {q:"Infectious mononucleosis is associated with which tumours?", lvl:1, opts:["Cervical carcinoma and carcinoma of the penis", "Lymphomas and nasopharyngeal carcinoma", "Kaposi sarcoma and primary effusion lymphoma", "Hepatocellular carcinoma and cholangiocarcinoma"], a:1, r:"It is associated with the pathogenesis of several tumors, most commonly lymphomas and nasopharyngeal carcinoma. (Sec. XII)"},
      {q:"The EBV envelope glycoprotein binds which host molecule?", lvl:1, opts:["CD4 together with a chemokine co-receptor", "CD155, an adhesion molecule of human cells", "CD46 on the surface of all nucleated cells", "CD21, the complement receptor CR2"], a:3, r:"The EBV envelope glycoprotein binds to CD21 protein, the complement receptor CR2, present on epithelial cells and B cells. (Sec. XII)"},
      {q:"EBV enters B cells by:", lvl:1, opts:["Direct fusion with the plasma membrane, as in epithelium", "Endosomal membranes", "Injection of its genome through a surface channel", "Phagocytosis by the cell followed by lysosomal escape"], a:1, r:"The virus enters the cytoplasm of epithelial cells by directly fusing with the plasma membrane and of B cells by endosomal membranes. (Sec. XII)"},
      {q:"The atypical lymphocytes of infectious mononucleosis are:", lvl:1, opts:["EBV-specific CD8 positive cytotoxic T cells", "The EBV-infected B lymphocytes themselves", "Plasma cells producing the heterophile antibody", "Natural killer cells recruited from the marrow"], a:0, r:"Atypical lymphocytes, so characteristic of this disease, are mainly EBV-specific CD8 positive cytotoxic T cells. (Sec. XII)"},
      {q:"Latent EBV persists in a few B cells and in:", lvl:1, opts:["Satellite cells of the dorsal root ganglia", "Alveolar macrophages within the lung parenchyma", "Oropharyngeal epithelial cells", "Hepatocytes, which accounts for the deranged liver function"], a:2, r:"Latent EBV remains in a few B cells as well as in oropharyngeal epithelial cells. (Sec. XII)"},
      {q:"The white cell count in infectious mononucleosis is typically:", lvl:1, opts:["Below 4,000 cells per mL, reflecting marrow suppression", "Normal, since only the differential count is abnormal", "12,000 to 18,000 cells per mL", "Above 50,000 cells per mL, resembling a leukaemia"], a:2, r:"Peripheral blood shows absolute lymphocytosis with a total white blood cell count between 12,000 and 18,000 cells per mL. (Sec. XII)"},
      {q:"What proportion of the white cells in infectious mononucleosis are lymphocytes?", lvl:1, opts:["Up to 90%, which is the figure quoted for pertussis", "More than 60%", "Exactly 50%, an equal split with the neutrophils", "Under 20%, since neutrophils dominate the count"], a:1, r:"**More than 60% of which are lymphocytes.** (Sec. XII)"},
      {q:"Lymph nodes in infectious mononucleosis are principally enlarged in which regions?", lvl:1, opts:["Mediastinal and retroperitoneal regions alone", "Submandibular and preauricular regions alone", "The hilum of the lung, with caseous necrosis", "Posterior cervical, axillary and groin"], a:3, r:"Lymph nodes are discrete and enlarged throughout the body, principally in the posterior cervical, axillary, and groin regions. (Sec. XII)"},
      {q:"The spleen in infectious mononucleosis weighs:", lvl:1, opts:["About 150 gm, which is the normal adult weight", "300 to 500 gm", "Over 1,000 gm, as in chronic myeloid leukaemia", "12,000 to 18,000 gm, the figure given in the trans"], a:1, r:"Spleen is enlarged in most cases, weighing between 300 and 500 gm. (Sec. XII)"},
      {q:"The enlarged spleen of infectious mononucleosis is:", lvl:1, opts:["Firm and fibrotic, which protects it against rupture", "Soft and fleshy with a hyperemic cut surface, and vulnerable to rupture", "Studded throughout with discrete pale granulomas on sectioning", "Divided into coarse bulging lobes by deep scarred clefts"], a:1, r:"It is usually soft and fleshy with a hyperemic cut surface and **vulnerable to rupture**. (Sec. XII)"},
      {q:"Liver involvement in infectious mononucleosis is characterized by:", lvl:1, opts:["Massive hepatomegaly with irreversible hepatic failure", "Coarse lobulation of the surface, as in hepar lobatum", "Multiple pyogenic abscesses throughout both lobes", "Transiently impaired function with at most moderate hepatomegaly"], a:3, r:"Liver function is almost always transiently impaired, although hepatomegaly is at most moderate. (Sec. XII)"},
      {q:"The central nervous system in infectious mononucleosis may show:", lvl:1, opts:["Congestion, edema and perivascular mononuclear infiltrates in the leptomeninges", "Perivenous demyelination with perivascular mononuclear cuffing", "A space-occupying granuloma compressing the adjacent brain", "Replication of virus within the motor neurons of the cord"], a:0, r:"The central nervous system may show congestion, edema, and perivascular mononuclear infiltrates in the leptomeninges. (Sec. XII)"},
      {q:"The Monospot test detects:", lvl:1, opts:["Antibody specific to the Epstein-Barr nuclear antigen", "Antibody to a cardiolipin-cholesterol-lecithin antigen", "A heterophile reaction", "Viral capsid antigen directly within the patient serum"], a:2, r:"Diagnosis depends in part on a **positive heterophile reaction, the Monospot test**. (Sec. XII)"},
      {q:"Which of these is one of the three specific EBV antigens listed?", lvl:1, opts:["Protective antigen, which binds the host cell receptor", "Protein A, which binds the Fc of immunoglobulin", "Epstein-Barr nuclear antigen", "Glycoprotein 120 on the viral envelope surface"], a:2, r:"Specific antibodies for EBV antigens: viral capsid antigens, early antigens, Epstein-Barr nuclear antigen. (Sec. XII)"},
      {q:"Poliovirus belongs to which virus family?", lvl:1, opts:["Enterovirus", "Paramyxovirus, the family that also includes measles", "Flavivirus, the family that includes dengue virus", "Lentivirus, which is a subgroup of the retroviruses"], a:0, r:"Poliovirus is a spherical, unencapsulated RNA virus of the enterovirus family. (Sec. XIII)"},
      {q:"How many major strains of poliovirus are there?", lvl:1, opts:["One, which is why vaccination is so very effective", "Three", "Sixteen, matching the hemagglutinin subtype count", "Two species, both of which infect only humans"], a:1, r:"There are **three major strains of poliovirus**, each included in the Salk and Sabin vaccines. (Sec. XIII)"},
      {q:"The Salk polio vaccine is:", lvl:1, opts:["Oral and live attenuated, so it replicates in the gut", "A live intranasal spray for persons 5 to 49 years", "Formalin-fixed and killed", "A recombinant subunit vaccine against CD155 binding"], a:2, r:"The **Salk formalin-fixed, killed, vaccine** and the Sabin oral attenuated, live, vaccine both contain all three strains. (Sec. XIII)"},
      {q:"The Sabin polio vaccine is:", lvl:1, opts:["Oral and live attenuated", "Formalin-fixed and therefore unable to replicate", "An inactivated injectable preparation for infants", "Given only to healthy non-pregnant persons 5 to 49 years"], a:0, r:"The **Sabin oral attenuated, live, vaccine** contains all three strains. (Sec. XIII)"},
      {q:"In 2013 how many polio cases were reported?", lvl:1, opts:["139,000, the measles figure for the year 2010", "More than 100,000 across 114 separate countries", "770 million, the cumulative COVID-19 case count", "328"], a:3, r:"In 2013, a total of 328 polio cases were reported in eight named countries. (Sec. XIII)"},
      {q:"Poliovirus is transmitted by:", lvl:1, opts:["Respiratory droplets in an epidemic fashion", "Direct contact with an ulcer during sexual intercourse", "The bite of an infected arthropod vector", "The feco-oral route"], a:3, r:"It is **transmitted by the feco-oral route**. (Sec. XIII)"},
      {q:"Poliovirus binds which receptor?", lvl:1, opts:["CD21, the complement receptor CR2 on B cells", "CD155", "ACE2 on respiratory tract epithelial cells", "CD46, which is present on all nucleated cells"], a:1, r:"It **infects human cells by binding to CD155**. (Sec. XIII)"},
      {q:"Poliovirus replicates in the pharyngeal and gut mucosa, including the tonsils and:", lvl:1, opts:["Peyer patches in the ileum", "Germinal centers of the posterior cervical nodes", "Satellite cells of the dorsal root ganglia", "The interstitium of the parotid salivary gland"], a:0, r:"The virus replicates in the mucosa of the pharynx and gut, including tonsils and Peyer patches in the ileum. (Sec. XIII)"},
      {q:"Paralysis in polio results from replication in:", lvl:1, opts:["The brain stem, which instead leads to death", "Satellite cells around the dorsal root ganglion neurons", "Sensory neurons of the posterior nerve roots", "Motor neurons of the spinal cord"], a:3, r:"It replicates in motor neurons of the spinal cord, spinal poliomyelitis, which causes the paralysis. (Sec. XIII)"},
      {q:"Bulbar poliomyelitis involves the brain stem and:", lvl:1, opts:["Causes a flaccid paralysis of one lower limb", "Produces an aseptic meningitis in 10% of cases", "Can lead to death", "Gives perivenous demyelination with cuffing"], a:2, r:"Brain stem involvement, bulbar poliomyelitis, can lead to death. (Sec. XIII)"},
      {q:"VZV primarily infects which cells in order to establish latency?", lvl:1, opts:["B lymphocytes within the underlying lymphoid tissue", "Satellite cells around neurons in the dorsal root ganglia", "Motor neurons of the anterior horn of the spinal cord", "Oropharyngeal epithelial cells of the nasopharynx"], a:1, r:"VZV primarily infects satellite cells around neurons in the dorsal root ganglia and may recur many years after the primary infection, causing shingles. (Sec. XIV)"},
      {q:"VZV is transmitted by:", lvl:1, opts:["The feco-oral route from contaminated water", "Direct contact with an infected genital ulcer", "The bite of an infected female mosquito", "Aerosols, in epidemic fashion"], a:3, r:"It is transmitted in epidemic fashion by aerosols, disseminates hematogenously and causes widespread vascular skin lesions. (Sec. XIV)"},
      {q:"The chickenpox rash occurs how long after the respiratory infection?", lvl:1, opts:["1 to 4 days, with an average of about 2 days", "2 to 10 weeks, as with the rash of secondary syphilis", "The following week, as the oral lesions precede it", "Approximately 2 weeks"], a:3, r:"Rash occurs approximately 2 weeks after respiratory infection. (Sec. XIV)"},
      {q:"The chickenpox rash travels:", lvl:1, opts:["Centripetally from the extremities inward to the trunk", "Within a single dermatome, stopping at the midline", "Centrifugally from the torso to the head and extremities", "From the palms and soles outward across the body"], a:2, r:"It travels in multiple waves centrifugally from the torso to the head and extremities. (Sec. XIV)"},
      {q:"Each chickenpox lesion progresses from a macule to a vesicle resembling:", lvl:1, opts:["A dewdrop on a rose petal", "A school of fish arranged in parallel chains", "A strawberry studded with small red spots", "A punched-out ulcer with an undermined edge"], a:0, r:"Each lesion progresses rapidly from a macule to a vesicle, which resemble a dewdrop on a rose petal. (Sec. XIV)"},
      {q:"Chickenpox vesicles contain intranuclear inclusions identical to those of:", lvl:1, opts:["Epstein-Barr virus in the infected B lymphocyte", "HSV-1", "Measles virus within the Warthin-Finkeldey cell", "Chlamydia trachomatis within epithelial cells"], a:1, r:"Vesicles contain intranuclear inclusions of the epithelial cells identical to those of HSV-1. (Sec. XIV)"},
      {q:"Residual scarring after chickenpox is caused by:", lvl:1, opts:["Traumatic rupture with bacterial superinfection", "Deep dermal involvement by the virus itself", "The intranuclear inclusions within the epithelial cells", "Hematogenous dissemination of the virus to the skin"], a:0, r:"Traumatic rupture with bacterial superinfection may lead to residual scarring, while uncomplicated vesicles **heal by regeneration, leaving no scars**. (Sec. XIV)"},
      {q:"The pain of shingles is caused by:", lvl:1, opts:["Direct destruction of the overlying epidermal cells", "Compression of the spinal cord by an inflammatory mass", "Demyelination of the peripheral motor nerve fibres", "Radiculoneuritis"], a:3, r:"There is intense itching, burning or sharp pain because of radiculoneuritis. (Sec. XIV)"},
      {q:"Shingles pain is especially strong when which nerve is involved?", lvl:1, opts:["The trigeminal", "The vagus, giving referred pain in the thoracic wall", "The sciatic, giving pain radiating down the leg", "The phrenic, which refers pain to the shoulder tip"], a:0, r:"Pain is especially strong when the trigeminal nerves are involved. (Sec. XIV)"},
      {q:"Facial paralysis from rare geniculate involvement in zoster is called:", lvl:1, opts:["Ritter disease of the newborn and young child", "Ramsay Hunt syndrome", "Bell palsy, which is idiopathic rather than viral", "Pott disease of the cervical vertebral column"], a:1, r:"Rarely, the geniculate nucleus is involved, causing facial paralysis, the Ramsay Hunt syndrome. (Sec. XIV)"},
      {q:"In influenza nomenclature, H and N stand for:", lvl:1, opts:["Hemolysin and nuclease of the viral envelope", "Host range and neurotropism of the particular strain", "Hyaluronidase and nitric oxide synthase activity", "Hemagglutinin and neuraminidase"], a:3, r:"H stands for hemagglutinin and N stands for neuraminidase, which are two specific proteins on the surface of the influenza virus. (Sec. XV)"},
      {q:"Influenza can be transmitted from objects, which are called:", lvl:1, opts:["Vectors, as in an arthropod-borne infection", "Reservoirs, meaning the species that maintains the virus", "Fomites", "Droplet nuclei, which remain suspended in the air"], a:2, r:"**Transmission from objects, fomites, possible**, for example **a notebook**. (Sec. XV)"},
      {q:"Influenza viral shedding can begin:", lvl:1, opts:["1 day before symptom onset", "Only once the fever has reached its peak", "On the fifth to seventh day of the illness", "Two weeks after the respiratory infection"], a:0, r:"Viral shedding can begin 1 day before symptom onset. (Sec. XV)"},
      {q:"Peak influenza shedding occurs in:", lvl:1, opts:["The last 3 days before complete recovery", "The incubation period, before any symptoms", "The second week, in children and infants only", "The first 3 days of illness"], a:3, r:"There is peak shedding in the first 3 days of illness, and it **correlates with temperature**. (Sec. XV)"},
      {q:"Influenza shedding subsides in adults by:", lvl:1, opts:["The 2nd day, which is the average incubation period", "The 5th to 7th day", "The 14th day, matching the upper COVID-19 range", "The 30th day in all age groups without exception"], a:1, r:"It subsides usually by the 5th to 7th day in adults and can be 10 or more days in children. (Sec. XV)"},
      {q:"The incubation period of influenza is:", lvl:1, opts:["1 to 4 days, average 2 days", "2 to 14 days, with a median of 4 to 5 days", "Approximately 2 weeks before the rash appears", "3 to 30 or more years after the initial infection"], a:0, r:"The incubation period is 1 to 4 days, average 2 days. (Sec. XV)"},
      {q:"In tropical zones influenza:", lvl:1, opts:["Peaks sharply during the winter months only", "Does not occur, since the virus needs cold air", "Circulates year-round with seasonal increases", "Appears only during the rainy season each year"], a:2, r:"In tropical zones it circulates year-round with seasonal increases, while in temperate zones there are sharp peaks in winter months. (Sec. XV)"},
      {q:"The live intranasal influenza vaccine is licensed for:", lvl:1, opts:["Healthy non-pregnant persons 5 to 49 years", "All persons 6 months of age and older", "Pregnant women in the second and third trimesters", "The elderly 65 years and children under two years"], a:0, r:"There is a live, intranasal spray vaccine for healthy non-pregnant persons 5 to 49 years. (Sec. XV)"},
      {q:"The inactivated injectable influenza vaccine is licensed for:", lvl:1, opts:["Healthy non-pregnant persons 5 to 49 years only", "Persons 6 months and older", "Persons over 65 years of age exclusively", "Children under two years of age exclusively"], a:1, r:"There is an inactivated, injectable vaccine for persons 6 months and older. (Sec. XV)"},
      {q:"Which influenza types cause significant disease?", lvl:1, opts:["Types A and B", "Types B and C, which are limited to humans", "Type C alone, which is the most virulent", "All three types equally in every season"], a:0, r:"Influenza is **classified into types A, B and C**, and only types A and B cause significant disease. (Sec. XV)"},
      {q:"Which influenza types are limited to humans?", lvl:1, opts:["Types A and B, which cause significant disease", "Type A alone, which is also the most virulent", "Types B and C", "None, since all three infect many animal species"], a:2, r:"Types B and C are limited to humans. (Sec. XV)"},
      {q:"Influenza type A is distinguished by being:", lvl:1, opts:["More virulent and affecting many species", "Limited to humans and therefore easier to contain", "Unable to reassort because its genome is continuous", "Preventable by last season's vaccine in every case"], a:0, r:"Type A viruses are more virulent and affect many species. (Sec. XV)"},
      {q:"How many hemagglutinin subtypes are known?", lvl:1, opts:["16", "9, which is the figure for neuraminidase instead", "3, the number of major poliovirus strains", "1, since there is only a single strain in circulation"], a:0, r:"Hemagglutinin, H, has 16 known subtypes. (Sec. XV)"},
      {q:"How many neuraminidase subtypes are known?", lvl:1, opts:["16, which is the figure for hemagglutinin instead", "2, matching the two species of human lentivirus", "9", "8, matching the number of viral genome segments"], a:2, r:"Neuraminidase, N, has 9 known subtypes. (Sec. XV)"},
      {q:"Hemagglutinin functions as:", lvl:1, opts:["The enzyme that releases virions from cells", "The protease that matures the viral proteins", "The channel through which the genome enters", "The site of attachment to host cells"], a:3, r:"Hemagglutinin is the site of attachment to host cells, and **antibody to HA is protective**. (Sec. XV)"},
      {q:"Neuraminidase functions to:", lvl:1, opts:["Attach the virus to the host cell surface", "Reverse-transcribe the RNA genome into DNA", "Integrate the viral genome into host chromosomes", "Help release virions from cells"], a:3, r:"Neuraminidase **helps release virions from cells**, and antibody to NA can help modify disease severity. (Sec. XV)"},
      {q:"Antibody to hemagglutinin is:", lvl:1, opts:["Able only to modify disease severity", "Protective", "Entirely without any measurable effect", "The cause of the hyperinflammatory response"], a:1, r:"**Antibody to HA is protective.** (Sec. XV)"},
      {q:"Antibody to neuraminidase:", lvl:1, opts:["Is fully protective against infection", "Prevents attachment to the host cell", "Can help modify disease severity", "Is the basis of the heterophile reaction"], a:2, r:"Antibody to NA can help modify disease severity. (Sec. XV)"},
      {q:"Influenza A H1N1 is an unusual combination of genetic material from:", lvl:1, opts:["Pigs and birds alone, with no human contribution", "Pigs, birds and humans", "Humans alone, through accumulated point mutations", "Two separate human seasonal strains in one season"], a:1, r:"It is an unusual combination of genetic material from pigs, birds and humans which have re-assorted. (Sec. XV)"},
      {q:"Can seasonal influenza vaccines protect against the novel H1N1 virus?", lvl:1, opts:["Yes, because the hemagglutinin subtype is shared", "Only in persons over 65 years of age", "Only when given by the intranasal route", "No"], a:3, r:"Vaccines for human seasonal flu cannot protect humans against the novel virus. (Sec. XV)"},
      {q:"Influenza A H1N1 affects:", lvl:1, opts:["Only children less than two years of age", "All age groups", "Only the elderly aged 65 years and above", "Only persons with chronic heart or lung disease"], a:1, r:"**It affects all age groups.** (Sec. XV)"}
    ]},
    {key:"exam2", label:"Sexually Transmitted Diseases", items:[
      {q:"Which pathogen causes condyloma acuminatum?", lvl:1, opts:["Treponema pallidum, which causes condyloma lata", "Herpes simplex virus, which causes vesicles and ulcers", "Human papillomavirus", "Klebsiella granulomatis, which causes granuloma inguinale"], a:2, r:"Human papillomavirus causes condyloma acuminatum in both sexes. (Sec. XVI)"},
      {q:"In males, human papillomavirus causes:", lvl:1, opts:["Urethritis, epididymitis and proctitis", "Cancer of the penis", "Epididymitis, prostatitis and urethral stricture", "Urethritis and balanitis of the glans penis"], a:1, r:"HPV causes cancer of penis in males. (Sec. XVI)"},
      {q:"In females, human papillomavirus causes:", lvl:1, opts:["Cervicitis, endometritis, bartholinitis and salpingitis", "Urethral syndrome with cervicitis and bartholinitis", "Cervical dysplasia and cancer, and vulvar cancer", "Vaginitis with a frothy foul-smelling discharge"], a:2, r:"HPV causes cervical dysplasia and cancer, and vulvar cancer in females. (Sec. XVI)"},
      {q:"Hepatitis B virus appears in the classification table as causing:", lvl:1, opts:["Hepatitis in both sexes", "Cancer of the penis in males only", "Cervical dysplasia in females only", "Disseminated infection in both sexes"], a:0, r:"Hepatitis B virus causes hepatitis in both. (Sec. XVI)"},
      {q:"Chlamydia trachomatis in males causes:", lvl:1, opts:["Epididymitis, prostatitis and urethral stricture", "Urethritis and balanitis of the glans penis", "Cancer of the penis after prolonged infection", "Urethritis, epididymitis and proctitis"], a:3, r:"Chlamydia trachomatis causes urethritis, epididymitis, proctitis in males. (Sec. XVI)"},
      {q:"Lymphogranuloma venereum is caused by:", lvl:1, opts:["Klebsiella granulomatis, which gives donovanosis", "Haemophilus ducreyi, which gives chancroid", "Chlamydia trachomatis", "Ureaplasma urealyticum, a mycoplasma"], a:2, r:"**Chlamydia trachomatis causes lymphogranuloma venereum in both.** (Sec. XVI)"},
      {q:"Ureaplasma urealyticum appears in the table as causing which syndrome in males?", lvl:1, opts:["Epididymitis with resulting infertility", "Urethritis", "Prostatitis and urethral stricture", "Balanitis of the glans penis"], a:1, r:"Ureaplasma urealyticum causes urethritis in males. (Sec. XVI)"},
      {q:"Which pathogen class does Ureaplasma urealyticum belong to in the table?", lvl:1, opts:["Bacteria, alongside Neisseria gonorrhoeae", "Chlamydia, alongside Chlamydia trachomatis", "Protozoa, alongside Trichomonas vaginalis", "Mycoplasmas"], a:3, r:"The table lists Ureaplasma urealyticum under Mycoplasmas. (Sec. XVI)"},
      {q:"Neisseria gonorrhoeae in males causes:", lvl:1, opts:["Urethritis, epididymitis and proctitis alone", "Urethritis and balanitis of the glans penis", "Cancer of the penis after chronic infection", "Epididymitis, prostatitis and urethral stricture"], a:3, r:"Neisseria gonorrhoeae causes epididymitis, prostatitis, urethral stricture in males. (Sec. XVI)"},
      {q:"The female sequelae of Neisseria gonorrhoeae listed in the table are:", lvl:1, opts:["Infertility, ectopic pregnancy and recurrent salpingitis", "Cervical dysplasia, cervical cancer and vulvar cancer", "Vaginitis with discharge and a strawberry cervix", "Trachoma leading in time to irreversible blindness"], a:0, r:"The sequelae are **infertility, ectopic pregnancy, recurrent salpingitis**. (Sec. XVI)"},
      {q:"Disseminated gonococcal infection appears in which column of the table?", lvl:1, opts:["Males, alongside prostatitis and urethral stricture", "Both", "Females, alongside cervicitis and endometritis", "It does not appear in the classification table"], a:1, r:"Urethritis, proctitis, pharyngitis, disseminated gonococcal infection appear in the **both** column. (Sec. XVI)"},
      {q:"Granuloma inguinale, or donovanosis, is caused by:", lvl:1, opts:["Haemophilus ducreyi, the cause of chancroid", "Chlamydia trachomatis of the L serotypes", "Klebsiella granulomatis", "Treponema pallidum in its tertiary stage"], a:2, r:"**Klebsiella granulomatis causes granuloma inguinale, donovanosis.** (Sec. XVI)"},
      {q:"Trichomonas vaginalis in males causes:", lvl:1, opts:["Epididymitis, prostatitis and urethral stricture", "Urethritis, epididymitis and proctitis", "Cancer of the penis in long-standing infection", "Urethritis and balanitis"], a:3, r:"Trichomonas vaginalis causes urethritis, balanitis in males. (Sec. XVI)"},
      {q:"Most people with genital herpes:", lvl:1, opts:["Present with a single painless ulcer at the site of entry", "Have no or mild symptoms and do not know they are infected", "Have a widespread rash on the palms and the soles", "Develop blindness from associated eye involvement"], a:1, r:"Most people either have no or mild symptoms and thus do not know they are infected. (Sec. XVII)"},
      {q:"Genital herpes lesions are:", lvl:1, opts:["Small blisters that break open to form painful ulcers", "Fleshy cauliflower-like growths that are usually painless", "A single firm painless sore with a rolled border", "Deep ulcers with an undermined grey base"], a:0, r:"They typically include small blisters that break open to form painful ulcers. (Sec. XVII)"},
      {q:"HSV type 1 usually affects which area?", lvl:1, opts:["The genital area, with painful blisters and ulcers", "The anal area, with fleshy warty growths", "The conjunctiva, leading to corneal scarring", "The oral area"], a:3, r:"**Type 1 usually affects the oral area**, while type 2 is more commonly found in the genital area. (Sec. XVII)"},
      {q:"Which HSV type is more commonly found in the genital area?", lvl:1, opts:["Type 1, which also involves the upper lip", "Both types equally in all populations", "Type 2", "Neither, since genital herpes is caused by VZV"], a:2, r:"Type 2 is more commonly found in the genital area, producing painful blisters that later develop into ulcers. (Sec. XVII)"},
      {q:"After herpes lesions heal, the patient:", lvl:1, opts:["Is cured, since the virus has been cleared completely", "Develops lifelong protective antibody against reinfection", "Progresses to a latent stage that cannot reactivate", "Enters a period of dormancy with the virus still present"], a:3, r:"Once the lesions heal, the patient enters a period of dormancy, but that does not mean the virus is gone. (Sec. XVII)"},
      {q:"The HPV types most commonly associated with cervical carcinoma are:", lvl:1, opts:["16 and 18", "1 and 2, which cause common skin warts", "6 and 11, which cause only benign genital warts", "31 and 33, which are the only oncogenic types"], a:0, r:"HPV types 16 and 18 are the most common high-risk types associated with cervical carcinoma. (Sec. XVII)"},
      {q:"HPV type 1 is usually associated with:", lvl:1, opts:["Cervical carcinoma in young sexually active women", "Carcinoma of the penis in uncircumcised males", "Condyloma lata on the moist genital mucosa", "Common warts on the skin"], a:3, r:"Type 1 is usually associated with common warts on the skin, not with genital or cervical cancer. (Sec. XVII)"},
      {q:"Genital warts appear after:", lvl:1, opts:["Inhalation of aerosols from an infected individual", "Direct skin-to-skin contact with an infected person", "Contact with contaminated food or drinking water", "The bite of an infected arthropod vector"], a:1, r:"They typically appear in the genital or anal area after direct skin-to-skin contact with an infected person, often during sex. (Sec. XVII)"},
      {q:"Genital warts are usually:", lvl:1, opts:["Exquisitely painful from the moment they appear", "Painless, though they may cause discomfort or irritation", "Associated with a purulent yellow-green discharge", "Accompanied by tender inguinal lymphadenopathy"], a:1, r:"Genital warts are usually painless, but they can sometimes cause discomfort or irritation. (Sec. XVII)"},
      {q:"Which is NOT a listed method of removing genital warts?", lvl:1, opts:["Excision of the visible warty growths", "Penicillin given in a single intramuscular dose", "Cryotherapy applied to the lesions", "Electrocautery or laser therapy"], a:1, r:"The listed methods are excision or other treatment methods such as cryotherapy, electrocautery, or laser therapy; penicillin treats syphilis, not HPV. (Sec. XVII)"},
      {q:"Excision of genital warts:", lvl:1, opts:["Eradicates the virus and prevents all recurrence", "Converts a high-risk type into a low-risk type", "Removes the visible warts but not the HPV virus itself", "Is contraindicated because it spreads the infection"], a:2, r:"Excision removes the visible warts but not the HPV virus itself, so recurrence is still possible. (Sec. XVII)"},
      {q:"The human immunodeficiency viruses are how many species of Lentivirus?", lvl:1, opts:["One, with sixteen known surface subtypes", "Three, each included in the available vaccines", "Four, corresponding to the four stages of disease", "Two"], a:3, r:"The human immunodeficiency viruses are two species of Lentivirus that infect humans. (Sec. XVIII)"},
      {q:"Which uncommon disease does the trans name as occurring more frequently because of HIV?", lvl:1, opts:["Toxoplasmosis", "Trachoma leading to progressive blindness", "Granuloma inguinale in the tropical regions", "Bubonic plague transmitted by the rat flea"], a:0, r:"Even diseases that are not usually common, such as toxoplasmosis, can occur more frequently, as seen in the United States due to HIV. (Sec. XVIII)"},
      {q:"Which tumour has become more common because of HIV?", lvl:1, opts:["Nasopharyngeal carcinoma from latent EBV", "Kaposi sarcoma", "Cervical carcinoma caused by HPV types 16 and 18", "Burkitt lymphoma arising in latently infected B cells"], a:1, r:"Because of HIV, Kaposi sarcoma has become more common. (Sec. XVIII)"},
      {q:"HIV attacks and destroys:", lvl:1, opts:["CD8 positive cytotoxic T lymphocytes", "B lymphocytes within the lymphoid follicles", "CD4 cells", "Neutrophils in the peripheral circulation"], a:2, r:"It attacks and destroys CD4 cells, a type of white blood cell vital for immunity. (Sec. XVIII)"},
      {q:"AIDS occurs when:", lvl:1, opts:["The viral load in the blood falls below detection", "Antiretroviral therapy has been taken for 10 years", "The immune system is badly damaged and the CD4 count is very low", "Opportunistic infection has been excluded by testing"], a:2, r:"It occurs when the immune system is badly damaged and CD4 cell count is very low. (Sec. XVIII)"},
      {q:"As HIV progresses to AIDS:", lvl:1, opts:["Both the viral load and the CD4 count decrease", "Viral load decreases while CD4 cells increase", "Viral load increases while CD4 cells decrease", "Both remain stable for about ten further years"], a:2, r:"As HIV progresses to AIDS, the amount of HIV in the body increases while CD4 cells decrease. (Sec. XVIII)"},
      {q:"Without treatment, HIV usually progresses to AIDS in about:", lvl:1, opts:["10 years", "2 weeks from the time of first exposure", "3 to 30 or more years, with protean features", "1 to 4 days, with an average of two days"], a:0, r:"Without treatment, HIV usually progresses to AIDS in about 10 years. (Sec. XVIII)"},
      {q:"HIV enters CD4 positive cells via glycoprotein 120 and:", lvl:1, opts:["Co-receptors", "The host protease TMPRSS2 on the cell surface", "The complement receptor CR2, also called CD21", "Nectin 4, which is expressed on epithelial cells"], a:0, r:"Infection begins when the virus enters CD4 positive cells, like T helper cells, via glycoprotein 120 and co-receptors. (Sec. XVIII)"},
      {q:"After entry, the HIV RNA genome is:", lvl:1, opts:["Translated directly into structural proteins", "Packaged unchanged into new virions", "Reverse-transcribed into DNA", "Cleaved by protease into working fragments"], a:2, r:"**Its RNA is reverse-transcribed into DNA.** (Sec. XVIII)"},
      {q:"HIV DNA is inserted into the host genome by:", lvl:1, opts:["Protease, which also matures the new virions", "Reverse transcriptase, which copies the RNA", "Neuraminidase, which releases virions from cells", "Integrase"], a:3, r:"This viral DNA is then integrated into the host cell DNA by the integrase enzyme, leading to a lifelong infection. (Sec. XVIII)"},
      {q:"New HIV virions mature with the help of:", lvl:1, opts:["Integrase, after they have budded from the cell", "Protease", "Reverse transcriptase within the new particle", "Glycoprotein 120 on the envelope surface"], a:1, r:"New virions bud from the cell, mature with the help of protease, and spread to infect more cells. (Sec. XVIII)"},
      {q:"Which symptom in the HIV table is described as profuse sweating even in a cool room?", lvl:1, opts:["Night sweats", "Flu-like symptoms as the immune system reacts", "Rash due to infection or a drug reaction", "Mouth sores that make swallowing difficult"], a:0, r:"Night sweats: profuse sweating at night, even when the room is cool or the person is not exercising. (Sec. XVIII)"},
      {q:"Frequent yeast infections in HIV typically affect:", lvl:1, opts:["The nail beds and the palmar fingertip pulp", "The lungs, producing cavities at the apices", "The mouth, as thrush, or the genital area", "The leptomeninges, causing an aseptic meningitis"], a:2, r:"Yeast infections: frequent fungal infections, especially in the mouth, thrush, or genital area, due to weakened immunity. (Sec. XVIII)"},
      {q:"Antiretroviral therapy can do all of the following EXCEPT:", lvl:1, opts:["Control the virus and reduce its amount in the blood", "Prevent HIV from progressing to AIDS", "Allow people with HIV to live long and healthy lives", "Eradicate integrated viral DNA from the body"], a:3, r:"ART can **control the virus**, prevent progression and allow people with HIV to live long and healthy lives, but the trans does not claim eradication. (Sec. XVIII)"},
      {q:"Chlamydia trachomatis is described as:", lvl:1, opts:["A Gram-positive coccus growing in chains", "A Gram-negative, anaerobic bacterium", "A parasitic protozoan with anterior flagella", "A fastidious gram-negative coccobacillus"], a:1, r:"Chlamydia trachomatis is a Gram-negative, anaerobic bacterium responsible for chlamydia and trachoma. (Sec. XIX)"},
      {q:"Trachoma is:", lvl:1, opts:["A sexually transmitted urethritis in young males", "A chronic genital ulcer mistaken for carcinoma", "A chronic eye infection leading to blindness", "A suppurative infection of the fallopian tubes"], a:2, r:"Chlamydia trachomatis is responsible for chlamydia, a sexually transmitted infection, and trachoma, a chronic eye infection leading to blindness. (Sec. XIX)"},
      {q:"The chlamydial form that is extracellular and infectious is the:", lvl:1, opts:["Reticulate body, which multiplies inside the cell", "Elementary body", "Inclusion body seen within the epithelial cytoplasm", "Donovan body demonstrated on Giemsa staining"], a:1, r:"The elementary body, EB, is extracellular and infectious. (Sec. XIX)"},
      {q:"The chlamydial form that is intracellular and non-infectious is the:", lvl:1, opts:["Elementary body, which survives outside the cell", "Warthin-Finkeldey cell of lymphoid tissue", "Reticulate body", "Atypical lymphocyte of the peripheral blood"], a:2, r:"The reticulate body, RB, is intracellular and non-infectious. (Sec. XIX)"},
      {q:"Chlamydia trachomatis causes pelvic inflammatory disease producing:", lvl:1, opts:["Caseating granulomas within the tubal wall", "Coagulation necrosis ringed by dense fibrosis", "Suppurative inflammation", "Perivascular mononuclear cuffing of small vessels"], a:2, r:"It can cause pelvic inflammatory disease, producing suppurative inflammation. (Sec. XIX)"},
      {q:"Severe chlamydial inflammation of the eye is said to cause:", lvl:1, opts:["Cataract formation in the lens", "Retinal detachment with blindness", "Keratitis with corneal scarring", "Glaucoma"], a:3, r:"It can produce severe inflammation of the eye causing glaucoma. (Sec. XIX)"},
      {q:"Besides urethritis, Ureaplasma urealyticum may also cause:", lvl:1, opts:["Bacterial vaginosis", "Lymphogranuloma venereum of the inguinal nodes", "Pelvic inflammatory disease with suppuration", "Chancroid with a painful genital ulcer"], a:0, r:"Ureaplasma urealyticum can cause urethritis and may also cause bacterial vaginosis. (Sec. XIX)"},
      {q:"The fishy smell in Ureaplasma infection is produced by:", lvl:1, opts:["Breakdown of fatty acids by anaerobic organisms", "Ammonia formation from the hydrolysis of urea", "Protein denaturation within necrotic tissue", "Release of neuraminidase from the organism"], a:1, r:"A common symptom associated with these infections is a fishy smell produced due to ammonia formation from the hydrolysis of urea. (Sec. XIX)"},
      {q:"Ureaplasma urealyticum shows a high correlation with:", lvl:1, opts:["Human immunodeficiency virus infection", "Chlamydia trachomatis of the L serotypes", "Treponema pallidum in its latent stage", "Human papillomavirus"], a:3, r:"The bacterium has high correlation with human papillomavirus. (Sec. XIX)"},
      {q:"Ureaplasma urealyticum has been linked to:", lvl:1, opts:["Cervical carcinoma in young sexually active women", "Blindness in infants from neonatal conjunctivitis", "Aortic aneurysm through destruction of the wall", "Infertility in both males and females"], a:3, r:"It has been linked to infertility in both males and females. (Sec. XIX)"},
      {q:"Ureaplasma infection is often undiagnosed because:", lvl:1, opts:["No laboratory can culture the organism at all", "Manifestations are usually mild", "It produces no symptoms whatsoever in anyone", "Patients present only at a very late stage"], a:1, r:"It is not very popular but very common because it is often undiagnosed; manifestations are usually mild. (Sec. XIX)"},
      {q:"Gonococcal discharge is:", lvl:1, opts:["Frothy, yellow and foul smelling with a fishy odor", "Thin, clear and scanty with little inflammation", "Purulent, often yellow or green", "Blood-stained with an accompanying painless ulcer"], a:2, r:"Neisseria gonorrhoeae discharge is purulent, pus-like, often yellow or green. (Sec. XX)"},
      {q:"Gonococcal discharge may be present in all of the following EXCEPT:", lvl:1, opts:["The rectum", "The pharynx", "The pleural cavity", "The eyes"], a:2, r:"The discharge may be present in the vagina, urethra, rectum, pharynx, or eyes. (Sec. XX)"},
      {q:"Untreated gonorrhea in men can cause:", lvl:1, opts:["Pelvic inflammatory disease with tubal scarring", "Epididymitis, which can cause infertility", "Balanitis with a frothy foul-smelling discharge", "Cancer of the penis after many years of infection"], a:1, r:"Untreated gonorrhea can lead to epididymitis in men, which can cause infertility. (Sec. XX)"},
      {q:"Blindness in infants from gonorrhoea is due to:", lvl:1, opts:["Chronic conjunctival scarring, as in trachoma", "Neonatal conjunctivitis", "Keratitis with corneal scarring, as in measles", "Glaucoma from severe intraocular inflammation"], a:1, r:"Untreated infection can cause blindness in infants, due to neonatal conjunctivitis. (Sec. XX)"},
      {q:"On Gram stain, Neisseria gonorrhoeae appears as:", lvl:1, opts:["Gram-negative coccobacilli in a school of fish pattern", "Gram-negative diplococci inside white blood cells", "Gram-positive cocci arranged in grape-like clusters", "Pear-shaped flagellated organisms with a clear nucleus"], a:1, r:"The finding is gram-negative diplococci in pus, inside white blood cells, the neutrophils. (Sec. XX)"},
      {q:"Syphilis progresses through how many stages?", lvl:1, opts:["Three, matching the three poliovirus strains", "Four: primary, secondary, latent and tertiary", "Two, a primary and a secondary stage only", "Five, with a congenital stage counted separately"], a:1, r:"Treponema pallidum progresses through four stages: primary, secondary, latent, and tertiary. (Sec. XXI)"},
      {q:"The recommended treatment for all stages of syphilis is:", lvl:1, opts:["Metronidazole or tinidazole given orally", "Antiretroviral therapy with several agents", "Penicillin", "Excision of the lesion followed by cryotherapy"], a:2, r:"Penicillin is the recommended treatment for all stages of infection. (Sec. XXI)"},
      {q:"Syphilis is primarily spread through direct contact with:", lvl:1, opts:["Respiratory droplets from an infected person", "Contaminated water by the faeco-oral route", "An infected sore, the chancre", "Fomites such as shared towels and linen"], a:2, r:"It is primarily spread through direct contact with an infected sore, the chancre, during oral, anal, or vaginal sex. (Sec. XXI)"},
      {q:"To avoid congenital syphilis at delivery, the trans advises:", lvl:1, opts:["Immediate penicillin for the newborn alone", "Avoidance of breastfeeding after delivery", "Induction of labour before full term", "Caesarean section"], a:3, r:"It is better to deliver the child via cesarean section. (Sec. XXI)"},
      {q:"The lesion of primary syphilis is:", lvl:1, opts:["Multiple painful blisters that break into ulcers", "A ragged painful ulcer with a shaggy grey base", "A rash on the palms and the soles of the feet", "A single, painless sore at the site of entry"], a:3, r:"Primary syphilis is a single, painless sore, the chancre, at the site where the bacteria entered the body. (Sec. XXI)"},
      {q:"The rash of secondary syphilis is characteristically found on:", lvl:1, opts:["The palms and soles", "The torso alone, sparing the limbs entirely", "One dermatome, stopping at the body midline", "The face in a butterfly distribution"], a:0, r:"Secondary syphilis involves skin rashes, often on the palms and soles. (Sec. XXI)"},
      {q:"The mucous membrane lesions of secondary syphilis are called:", lvl:1, opts:["Condyloma acuminatum of the genital region", "Condyloma lata", "Koplik spots near the Stensen duct openings", "Gummata arising in skin and subcutaneous tissue"], a:1, r:"Secondary syphilis may include mucous membrane lesions, also known as condyloma lata. (Sec. XXI)"},
      {q:"Latent syphilis is characterized by:", lvl:1, opts:["A rash confined to the palms and soles of the feet", "No symptoms, but the person can still transmit the disease", "Gummata forming in bone, skin and solid organs", "A painless chancre that heals without treatment"], a:1, r:"Latent syphilis is an asymptomatic period where the person has no symptoms but can still transmit the disease. (Sec. XXI)"},
      {q:"Tertiary syphilis affecting the heart gives:", lvl:1, opts:["Mitral stenosis with left atrial dilatation", "Aortic disease", "Pericarditis with a fibrinous exudate", "An endocardial vegetation on the valve"], a:1, r:"Tertiary syphilis can affect major organs like the heart, with aortic disease, the brain, with neurosyphilis, and other soft tissues. (Sec. XXI)"},
      {q:"Generalized skin rash occurs in what proportion of secondary syphilis?", lvl:1, opts:["50 to 80%, the figure for lymphadenopathy", "40 to 50%, the figure for mucocutaneous lesions", "75 to 100%", "About 70% to 85%, as with serologic sensitivity"], a:2, r:"Generalized skin rash occurs in 75 to 100%. (Sec. XXI)"},
      {q:"Lymphadenopathy occurs in what proportion of secondary syphilis?", lvl:1, opts:["50 to 80%", "75 to 100%, the figure for generalized rash", "40 to 50%, the figure for mucocutaneous lesions", "Over 95%, matching the serologic sensitivity"], a:0, r:"Lymphadenopathy occurs in 50 to 80%. (Sec. XXI)"},
      {q:"Mucocutaneous lesions occur in what proportion of secondary syphilis?", lvl:1, opts:["50 to 80%, the figure for lymphadenopathy", "40 to 50%", "75 to 100%, the figure for generalized rash", "About 70% to 85% of all reported cases"], a:1, r:"Mucocutaneous lesions such as mucous patches and condyloma lata occur in 40 to 50%. (Sec. XXI)"},
      {q:"The nontreponemal test measures antibody to:", lvl:1, opts:["Treponema pallidum surface proteins directly", "A cardiolipin-cholesterol-lecithin antigen", "Sheep red cells, as a heterophile reaction", "The fluorescent treponemal absorbed antigen"], a:1, r:"The traditional approach uses a nontreponemal test to measure antibody to a cardiolipin-cholesterol-lecithin antigen that is present in both host tissues and T. pallidum. (Sec. XXII)"},
      {q:"Which pair are the nontreponemal tests?", lvl:1, opts:["Fluorescent treponemal antibody absorption and enzyme immunoassay", "Monospot and heterophile agglutination", "Gram stain and Giemsa stain of the exudate", "Rapid plasma reagin and VDRL"], a:3, r:"Two tests used: rapid plasma reagin, RPR, and Venereal Disease Research Laboratory, VDRL. Both are nonspecific. (Sec. XXII)"},
      {q:"The reverse algorithm for syphilis serology:", lvl:1, opts:["Uses the treponemal test for screening, then a nontreponemal test", "Uses the nontreponemal test twice in succession on the same sample", "Omits confirmatory testing altogether once a result is known", "Relies on dark field microscopy of the lesion as its first step"], a:0, r:"The reverse algorithm uses the treponemal test for screening, followed by a nontreponemal test. (Sec. XXII)"},
      {q:"Sensitivity of both test families in primary syphilis is:", lvl:1, opts:["Very high, over 95% in every patient", "Below 50%, so serology is not used at all", "100%, which is why confirmation is unnecessary", "Only moderate, about 70% to 85%"], a:3, r:"Both treponemal and nontreponemal antibody tests are only moderately sensitive, about 70% to 85%, for primary syphilis. (Sec. XXII)"},
      {q:"Sensitivity of both test families in secondary syphilis is:", lvl:1, opts:["Only moderate, at about 70% to 85%", "Very sensitive, over 95%", "Lower than in primary syphilis", "Unmeasurable because of false positives"], a:1, r:"Both types of test are very sensitive, over 95%, for secondary syphilis. (Sec. XXII)"},
      {q:"Which test family is used to monitor response to syphilis therapy?", lvl:1, opts:["Nontreponemal, because its titers fall with treatment", "Treponemal, because it is highly specific", "Both equally, since each is quantitative", "Neither, since serology cannot assess treatment"], a:0, r:"Nontreponemal antibody levels fall with successful treatment of syphilis, and so changes in the quantitative titers should be used to monitor therapy. (Sec. XXII)"},
      {q:"Treponemal tests after successful therapy:", lvl:1, opts:["Become negative within about three months", "Fall in titer in proportion to the cure", "Are repeated monthly to confirm response", "Remain positive, and are nonquantitative"], a:3, r:"Treponemal tests, which are nonquantitative, remain positive even after successful therapy. (Sec. XXII)"},
      {q:"False-positive syphilis serology can occur because of all of the following EXCEPT:", lvl:1, opts:["Prior treatment with penicillin for a cure", "Pregnancy in the person being tested", "Autoimmune diseases of various kinds", "Infections other than syphilis itself"], a:0, r:"False-positive results can occur in both nontreponemal and treponemal tests due to conditions including pregnancy, autoimmune diseases, and infections other than syphilis. (Sec. XXII)"},
      {q:"Tertiary syphilis can present how long after the initial infection?", lvl:1, opts:["2 to 10 weeks, as with secondary syphilis", "2 to 14 days, as with the COVID-19 incubation", "About 2 weeks after a respiratory infection", "3 to 30 or more years"], a:3, r:"It can have protean manifestations 3 to 30 or more years after the initial infection. (Sec. XXIII)"},
      {q:"Protean means:", lvl:1, opts:["Slow and causing very little pain", "Involving protein deposition in tissue", "Limited to a single organ system", "Can present in a lot of ways"], a:3, r:"Protean equals can present in a lot of ways. (Sec. XXIII)"},
      {q:"Tertiary syphilis divides into late benign syphilis, neurosyphilis and:", lvl:1, opts:["Cardiovascular syphilis", "Congenital syphilis of the newborn infant", "Latent syphilis without any symptoms", "Primary syphilis with a healing chancre"], a:0, r:"It can be divided into late benign syphilis, the gummata, cardiovascular syphilis, and neurosyphilis. (Sec. XXIII)"},
      {q:"Syphilitic osteitis is a feature of:", lvl:1, opts:["Late disease", "Primary syphilis at the site of inoculation", "Secondary syphilis along with the rash", "The latent stage, which is asymptomatic"], a:0, r:"Syphilitic osteitis is also a feature of late disease. (Sec. XXIII)"},
      {q:"A gumma is best described as:", lvl:1, opts:["An indolent non-specific granulomatous lesion", "A painless firm ulcer at the point of entry", "A suppurative abscess with liquefied centre", "A flat moist highly infectious mucosal lesion"], a:0, r:"The gumma is an indolent non-specific granulomatous lesion. (Sec. XXIII)"},
      {q:"Gummas occur most commonly in:", lvl:1, opts:["The heart, the aorta and the brain exclusively", "The liver alone, producing hepar lobatum", "Bones and joints, skin and subcutaneous tissues", "Lymph nodes draining the site of inoculation"], a:2, r:"It is most commonly occurring in bones and joints, skin and subcutaneous tissues, but they can occur in any organ. (Sec. XXIII)"},
      {q:"The general result of a gumma is:", lvl:1, opts:["Systemic dissemination of the organism", "Reversible swelling without tissue loss", "Formation of a protective fibrous capsule only", "Local destruction"], a:3, r:"Gummas vary **with the general result of local destruction**. (Sec. XXIII)"},
      {q:"Involution of a gumma is followed by:", lvl:1, opts:["Complete restoration of normal architecture", "Calcification with no fibrous reaction", "Scarring or fibrosis", "Transformation into a malignant neoplasm"], a:2, r:"**Involution is followed by scarring or fibrosis.** (Sec. XXIII)"},
      {q:"The most common cause of aortic aneurysm is:", lvl:1, opts:["Syphilis, through destruction of the aortic wall", "Infective endocarditis of the aortic valve", "Atherosclerosis", "Gummatous disease of the ascending aorta"], a:2, r:"The most common cause of aortic aneurysm is atherosclerosis, while one of the causes of aortic aneurysm is syphilis. (Sec. XXIII)"},
      {q:"The worst presentation of syphilis is gumma in the:", lvl:1, opts:["Brain and the cardiovascular system", "Bones and the joints of the extremities", "Skin and the subcutaneous tissues", "Liver, where it gives hepar lobatum"], a:0, r:"Gumma in the brain and the cardiovascular system is the worst presentation of syphilis. (Sec. XXIII)"},
      {q:"Hepar lobatum is:", lvl:1, opts:["A gumma lying within the brain parenchyma", "The histologic pattern of coagulation necrosis", "A soft fleshy spleen vulnerable to rupture", "Gumma in the liver"], a:3, r:"Figure No. 30 is an example of gumma in the liver, labelled **hepar lobatum**. (Sec. XXIII)"},
      {q:"The histology of a gumma shows coagulation necrosis centrally with:", lvl:1, opts:["Multinucleate giant cells filling the entire field", "Perivascular mononuclear cuffing of small vessels", "Dense neutrophil exudate without any fibrosis", "Inflammation and fibrosis in the surrounding area"], a:3, r:"It shows coagulation necrosis in the central portion with inflammation and fibrosis in the surrounding area. (Sec. XXIII)"},
      {q:"The hallmark of the gumma histology image is:", lvl:1, opts:["Preservation of the normal architecture", "Destruction of the tissues", "Abundant organisms within macrophages", "Proliferation of the epithelial surface"], a:1, r:"Hallmark in the image: destruction of the tissues. (Sec. XXIII)"},
      {q:"Haemophilus ducreyi is described as:", lvl:1, opts:["A Gram-negative anaerobic bacterium", "A spherical unencapsulated RNA virus", "A parasitic protozoan with a prominent nucleus", "A fastidious gram-negative coccobacillus"], a:3, r:"**Fastidious gram-negative coccobacilli bacteria.** (Sec. XXIV)"},
      {q:"Haemophilus ducreyi causes:", lvl:1, opts:["Granuloma inguinale, also called donovanosis", "Chancroid", "Lymphogranuloma venereum of the inguinal nodes", "Trachoma leading to progressive blindness"], a:1, r:"This species causes the sexually transmitted disease chancroid. (Sec. XXIV)"},
      {q:"Chancroid is characterized by:", lvl:1, opts:["A single painless sore at the site of entry", "Fleshy painless cauliflower-like growths", "Painful sores on the genitalia", "A frothy foul-smelling vaginal discharge"], a:2, r:"Chancroid is a major cause of genital ulceration in developing countries characterized by painful sores on the genitalia. (Sec. XXIV)"},
      {q:"Chancroid organisms are arranged in parallel chains described as:", lvl:1, opts:["A school of fish", "A dewdrop on a rose petal", "Grape-like clusters of cocci", "A strawberry studded with red spots"], a:0, r:"They are arranged in parallel chains of twos or fours described as school of fish. (Sec. XXIV)"},
      {q:"Trichomonas vaginalis is:", lvl:1, opts:["A parasitic protozoan", "A fastidious gram-negative coccobacillus", "A Gram-negative anaerobic bacterium", "An enveloped RNA virus of the flavivirus family"], a:0, r:"Trichomonas vaginalis is a parasitic protozoan that causes the sexually transmitted infection called trichomoniasis. (Sec. XXV)"},
      {q:"Trichomoniasis is asymptomatic particularly in:", lvl:1, opts:["Pregnant women in the first trimester", "Men", "Children under two years of age", "The elderly aged 65 years and above"], a:1, r:"While often asymptomatic, particularly in men, T. vaginalis can cause a frothy, foul-smelling vaginal discharge. (Sec. XXV)"},
      {q:"The vaginal discharge of trichomoniasis is:", lvl:1, opts:["Frothy and foul-smelling", "Thin, clear and entirely odourless", "Thick, white and curd-like in consistency", "Blood-stained with a painless ulcer alongside"], a:0, r:"It can cause a frothy, foul-smelling vaginal discharge, intense itching, and pain during urination or intercourse in women. (Sec. XXV)"},
      {q:"Trichomoniasis is treated with:", lvl:1, opts:["Penicillin at every stage of the infection", "Antiretroviral therapy with several agents", "Cryotherapy or electrocautery of the lesions", "Metronidazole or tinidazole"], a:3, r:"Treatment involves antibiotics like metronidazole or tinidazole, and consistent condom use is crucial for prevention. (Sec. XXV)"},
      {q:"The cervix in trichomoniasis is described as resembling:", lvl:1, opts:["A strawberry", "A dewdrop on a rose petal", "A school of fish in parallel chains", "A cauliflower with fleshy projections"], a:0, r:"On examination, the cervix looks like a strawberry. (Sec. XXV)"},
      {q:"Trichomonas vaginalis is most recognized by its:", lvl:1, opts:["Thick polysaccharide capsule", "Terminal spore at one end", "Branching beaded filaments", "Nucleus"], a:3, r:"T. vaginalis is most recognized by its nucleus. (Sec. XXV)"},
      {q:"Trichomoniasis is known as the ping-pong infection because:", lvl:1, opts:["The treated patient returns weeks later with the same condition", "The organism moves back and forth within the vagina", "It alternates between symptomatic and latent phases", "It passes between the genital and the urinary tract"], a:0, r:"The female patient is treated, then after a few weeks comes back with the same condition, and the cycle repeats, so the partner must also be treated. (Sec. XXV)"}
    ]},
    {key:"cases", label:"Clinical Application", items:[
      {q:"Two people stand two metres apart indoors. One is infectious with SARS-CoV-2 and neither wears a mask. The other becomes infected without close contact. The route is best explained as:", lvl:3, opts:["Droplet spread by particles over 5 micrometres", "Fomite transmission from a shared surface", "Airborne spread by droplet nuclei under 5 micrometres", "Faeco-oral transmission from contaminated water"], a:2, r:"Airborne spread is transmission through small droplet nuclei, under 5 micrometres, that remain suspended in the air for long periods and can travel long distances, allowing infection even without close contact. (Sec. V)"},
      {q:"A contact of a COVID-19 case feels entirely well on day 3 after exposure. Can they transmit the virus?", lvl:3, opts:["Yes, because individuals in the incubation period can still spread it", "No, because shedding begins only with the first symptom", "No, because the incubation period is a median of 4 to 5 days", "Only if they later go on to develop severe disease"], a:0, r:"Individuals without symptoms or in the incubation period can still spread the virus, and the incubation period is 2 to 14 days. (Sec. V)"},
      {q:"A drug is proposed that blocks the host protease required to prime the SARS-CoV-2 spike. Its target is:", lvl:3, opts:["ACE2 on the respiratory epithelial cell surface", "TMPRSS2", "The S1 subunit of the viral spike protein", "Integrase, which inserts DNA into the host genome"], a:1, r:"Once bound to ACE2, the spike protein is cleaved by a host cell protease, TMPRSS2. (Sec. VI)"},
      {q:"A patient dies of severe COVID-19 on day 12. The lungs show flooded alveoli lined by glassy membranes, proliferating cuboidal lining cells and thrombi in alveolar capillaries. The best single description is:", lvl:3, opts:["Caseating granulomatous pneumonia", "Diffuse alveolar damage", "Lobar bacterial bronchopneumonia", "Chronic interstitial fibrosis with honeycombing"], a:1, r:"Deaths from COVID-19 are associated with acute respiratory distress syndrome with diffuse alveolar damage, with alveoli filled by edema and lined by hyaline membranes, **hyperplasia of type II pneumocytes** and thrombi in the arterioles and alveolar capillaries. (Sec. VII)"},
      {q:"A patient with severe COVID-19 worsens in the second week despite a falling viral load. The best explanation is:", lvl:4, opts:["The virus has mutated into a variant of concern", "A secondary bacterial pneumonia must have supervened", "Antiviral therapy has selected a resistant subpopulation", "A dysregulated immune response is now driving the injury"], a:3, r:"Organ injury and death are immune-mediated rather than pathogen-mediated: not directly by the virus, but because of the immunity to the virus. (Sec. VII)"},
      {q:"An unvaccinated child has fever, cough and coryza, and white spots are seen on the inner cheek opposite the upper molars. The rash is expected:", lvl:3, opts:["The following week", "On the same day as the spots appear", "Approximately 2 weeks after the respiratory infection", "Only if encephalitis develops as a complication"], a:0, r:"Koplik spots serve as a key indicator preceding the onset of rashes the following week. (Sec. VIII)"},
      {q:"A child with measles dies. The most likely immediate causes are:", lvl:3, opts:["Measles pneumonia or measles encephalitis", "Exfoliation of the skin with fluid and heat loss", "Haemorrhage from severe thrombocytopenia", "Laryngeal obstruction by an adherent membrane"], a:0, r:"It is not the rash, but the complications that are fatal, and measles pneumonia or measles encephalitis are the common causes of death. (Sec. VIII)"},
      {q:"A lymph node biopsy in a febrile child shows follicular hyperplasia with large germinal centers and scattered giant cells containing many nuclei. The diagnosis is:", lvl:3, opts:["Infectious mononucleosis from Epstein-Barr virus", "Tuberculous lymphadenitis with caseation", "Mumps with extrasalivary gland involvement", "Measles"], a:3, r:"Randomly distributed multinucleate giant cells, the Warthin-Finkeldey cells, are pathognomonic of measles. (Sec. VIII)"},
      {q:"A measles patient develops diarrhoea with hypoalbuminaemia and oedema. The mechanism is:", lvl:4, opts:["Protein-losing enteropathy from gut involvement", "Hepatic failure with reduced albumin synthesis", "Nephrotic range protein loss in the urine", "Capillary leak from a hyperinflammatory state"], a:0, r:"Transient viremia spreads the measles virus throughout the body and may cause diarrhea with protein-losing enteropathy. (Sec. VIII)"},
      {q:"A young man with mumps develops unilateral testicular swelling. His parents ask about fertility. The correct reassurance rests on the fact that mumps orchitis is:", lvl:3, opts:["Always treated before permanent damage occurs", "Confined to the epididymis rather than the testis", "Associated with a rise rather than a fall in sperm count", "Interstitial, not within the seminiferous tubules"], a:3, r:"**The chance of infertility is very low** because **mumps orchitis is unilateral** and because mumps orchitis is interstitial, not in the seminiferous tubules. (Sec. IX)"},
      {q:"A child with bilateral parotid swelling develops headache, neck stiffness and a lymphocytic cerebrospinal fluid with no organisms on culture. This is:", lvl:3, opts:["Aseptic meningitis, the commonest extrasalivary complication", "Mumps encephalitis with perivenous demyelination", "Bacterial meningitis partially treated with antibiotics", "Subacute sclerosing panencephalitis of late onset"], a:0, r:"Aseptic meningitis is the most common extrasalivary gland complication, at 10% of cases. (Sec. IX)"},
      {q:"A patient with mumps develops epigastric pain and raised amylase. Histology of the pancreas would show:", lvl:3, opts:["Non-caseating granulomas within the pancreatic lobules", "Perivenous demyelination with mononuclear cuffing", "Parenchymal and fat necrosis with polymorphonuclear infiltration", "Edematous interstitium infiltrated by plasma cells only"], a:2, r:"In the enzyme rich pancreas, lesions may be destructive, causing parenchymal and fat necrosis and polymorphonuclear infiltration. (Sec. IX)"},
      {q:"A patient in Manila has dengue with a platelet count falling each day, prolonged PTT and gum bleeding. The best explanation for the bleeding is:", lvl:3, opts:["Isolated marrow failure with pancytopenia", "Consumption of coagulation factors and platelets in DIC", "Hepatic failure preventing factor synthesis", "Direct viral lysis of circulating platelets alone"], a:1, r:"Clot formation and clot dissolution occur simultaneously, the end result is that coagulation factors are consumed, which is **consumption coagulopathy**, so **the patient will bleed**. (Sec. XI)"},
      {q:"A child in an endemic area is bitten by Aedes aegypti for the first time and remains well. A year later a second bite produces severe disease. The reason is:", lvl:4, opts:["Sensitization from the first exposure evokes a greater immune response", "The second mosquito carried a larger inoculum of virus", "Antibody from the first infection has now completely waned", "The second strain was a variant of concern defined by the WHO"], a:0, r:"When already sensitized, the next bite will evoke more immune response. Being hypersensitized leads to inflammatory cytokines, damage to epithelial cells, activation of complement and coagulation factors, resulting in disseminated intravascular coagulation. (Sec. XI)"},
      {q:"On the ward a dengue patient has serial platelet counts ordered daily but no factor assays. The reason given in the trans is:", lvl:3, opts:["Coagulation factors are unaffected in dengue", "Not all laboratories can measure coagulation factors", "Platelet count predicts the fever curve directly", "Factor assays are too expensive for routine use"], a:1, r:"They do not request serial clotting factor counts because not all laboratories can measure coagulation factors, but all medical technologists know how to measure platelet count. (Sec. XI)"},
      {q:"A dengue patient has a prolonged PTT and active bleeding. The treatment is:", lvl:3, opts:["A platelet concentrate alone", "Fresh frozen plasma", "Packed red blood cells alone", "Intravenous corticosteroid therapy"], a:1, r:"If the coagulation factors are decreased because of prolonged PTT, give fresh frozen plasma, which contains coagulation factors. (Sec. XI)"},
      {q:"A student has fever, sore throat, cervical lymphadenopathy and a smear showing large cells with abundant cytoplasm moulded around red cells. Those cells are:", lvl:3, opts:["EBV-specific CD8 positive cytotoxic T cells", "The EBV-infected B lymphocytes themselves", "Warthin-Finkeldey multinucleate giant cells", "Plasma cells producing heterophile antibody"], a:0, r:"Atypical lymphocytes, so characteristic of this disease, are mainly EBV-specific CD8 positive cytotoxic T cells. (Sec. XII)"},
      {q:"A patient with infectious mononucleosis is advised to avoid contact sport. The reason is:", lvl:3, opts:["Lymph node enlargement may obstruct the airway", "Transient liver impairment impairs clotting", "Exercise prolongs the period of viral shedding", "The enlarged soft spleen is vulnerable to rupture"], a:3, r:"The spleen is enlarged in most cases, weighing between 300 and 500 gm, usually soft and fleshy with a hyperemic cut surface, and **they are vulnerable to rupture**. (Sec. XII)"},
      {q:"A patient recovered from infectious mononucleosis years ago now develops nasopharyngeal carcinoma. The link is:", lvl:4, opts:["Reinfection with a second strain of the same virus", "Failure of antibody-mediated immunity to that virus", "Latent EBV persisting in oropharyngeal epithelial cells", "Integration of the viral genome by the integrase enzyme"], a:2, r:"Latent EBV remains in a few B cells as well as in oropharyngeal epithelial cells and is associated with the development of Burkitt lymphoma and nasopharyngeal carcinoma. (Sec. XII)"},
      {q:"A febrile adolescent has a lymphocytosis with atypical lymphocytes and a positive Monospot test. The Monospot detects:", lvl:3, opts:["A heterophile antibody reaction", "Antibody to the Epstein-Barr nuclear antigen", "Viral capsid antigen within the patient serum", "Antibody to a cardiolipin-cholesterol-lecithin antigen"], a:0, r:"Diagnosis depends on **lymphocytosis with atypical lymphocytes** and a positive heterophile reaction, the Monospot test. (Sec. XII)"},
      {q:"An unvaccinated child in an endemic country develops fever then an asymmetric flaccid paralysis of one leg. The virus has replicated in:", lvl:3, opts:["Motor neurons of the spinal cord", "The brain stem, which would instead risk death", "Satellite cells of the dorsal root ganglion", "Peyer patches of the ileum only"], a:0, r:"It invades the CNS and replicates in motor neurons of the spinal cord, spinal poliomyelitis, which causes the paralysis. (Sec. XIII)"},
      {q:"A child with polio develops respiratory failure rather than limb weakness. The site of replication is:", lvl:3, opts:["The anterior horn of the lumbar spinal cord", "The phrenic nerve in the thoracic cavity", "The respiratory epithelium of the pharynx", "The brain stem, which is bulbar poliomyelitis"], a:3, r:"Replication in the brain stem, bulbar poliomyelitis, can lead to death. (Sec. XIII)"},
      {q:"A child recovers from acute polio but the limb remains thin and weak years later. The reason is:", lvl:4, opts:["Motor neurons were destroyed and do not regenerate", "The virus persists in a latent state in the muscle", "Antibody continues to attack the neuromuscular junction", "The vaccine strain reverted and reinfected the cord"], a:0, r:"Polio replicates in motor neurons of the spinal cord, which causes the paralysis, which **may cause irreversible flaccid paralysis**. (Sec. XIII)"},
      {q:"A child has a torso rash spreading outward, with lesions at several stages at once, each a clear blister on a red base. The diagnosis is:", lvl:3, opts:["Shingles affecting a single dermatome", "Chickenpox", "Measles with a blotchy red brown rash", "Secondary syphilis involving palms and soles"], a:1, r:"The rash travels in multiple waves centrifugally from the torso to the head and extremities, and each lesion progresses rapidly from a macule to a vesicle, which resemble a dewdrop on a rose petal. (Sec. XIV)"},
      {q:"An elderly patient has a painful band of vesicles on one side of the chest that stops abruptly at the midline. The virus has reactivated from:", lvl:3, opts:["Satellite cells around neurons in the dorsal root ganglia", "B lymphocytes within the regional lymph nodes", "Motor neurons of the anterior horn of the cord", "Oropharyngeal epithelial cells of the nasopharynx"], a:0, r:"VZV primarily infects satellite cells around neurons in the dorsal root ganglia and may recur many years after the primary infection, causing shingles. (Sec. XIV)"},
      {q:"A patient with zoster has ear vesicles and a facial palsy. This is:", lvl:3, opts:["Trigeminal zoster threatening the cornea", "Bell palsy, which is unrelated to the virus", "Radiculoneuritis of a thoracic nerve root", "Ramsay Hunt syndrome from geniculate involvement"], a:3, r:"Rarely, the geniculate nucleus is involved, causing facial paralysis, the Ramsay Hunt syndrome. (Sec. XIV)"},
      {q:"A child with chickenpox scratches the lesions and later has permanent pitted scars. The cause of scarring is:", lvl:3, opts:["Traumatic rupture with bacterial superinfection", "Deeper invasion by the virus into the dermis", "The intranuclear inclusions within the epithelium", "Hematogenous dissemination to the skin"], a:0, r:"Traumatic rupture with bacterial superinfection may lead to residual scarring, which is why we tell our patients not to scratch the rash part. (Sec. XIV)"},
      {q:"A doctor asked whether to examine a patient with active shingles is advised to:", lvl:3, opts:["Decline the examination entirely", "Examine only after the lesions have crusted", "Wear gloves and be vaccinated", "Use a surgical mask without gloves"], a:2, r:"**Wear gloves and have yourself vaccinated.** (Sec. XIV)"},
      {q:"An influenza outbreak in a nursery continues for two weeks after the last child became febrile. The best explanation is:", lvl:3, opts:["Fomite transmission continues indefinitely", "Children can shed the virus for 10 or more days", "The incubation period in children is 2 weeks", "Seasonal vaccine failure prolongs the outbreak"], a:1, r:"Shedding can be 10 or more days in children, and infants, children and the immunocompromised may shed the virus longer. (Sec. XV)"},
      {q:"A new influenza A strain appears containing segments from pig, bird and human viruses. The genetic mechanism is:", lvl:4, opts:["Reassortment of genome segments in a co-infected cell", "Accumulated point mutations in the hemagglutinin gene", "Recombination between two coronaviruses in one cell", "Integration of viral DNA into the host chromosome"], a:0, r:"Influenza A H1N1 is an unusual combination of genetic material from pigs, birds and humans which have re-assorted. (Sec. XV)"},
      {q:"A pandemic influenza A strain spreads despite high seasonal vaccine uptake. The reason is:", lvl:3, opts:["The vaccine was given by the wrong route", "Antibody to neuraminidase is not protective at all", "Vaccines for seasonal flu cannot protect against the novel virus", "The virus is a type B rather than a type A virus"], a:2, r:"Vaccines for human seasonal flu cannot protect humans against the novel virus, and **it affects all age groups**. (Sec. XV)"},
      {q:"A pregnant woman asks for influenza vaccination. The appropriate product is:", lvl:3, opts:["The live intranasal spray vaccine", "The inactivated injectable vaccine", "No vaccine at any point in pregnancy", "Either product, since both are equivalent"], a:1, r:"The live, intranasal spray vaccine is for healthy non-pregnant persons 5 to 49 years, while the inactivated, injectable vaccine is for persons 6 months and older. (Sec. XV)"},
      {q:"A patient asks why antibody against hemagglutinin prevents infection while antibody against neuraminidase only softens it. The answer is:", lvl:4, opts:["Neuraminidase is not exposed on the surface of the viral envelope", "Hemagglutinin is the site of attachment, so blocking it blocks entry", "Antibody against neuraminidase is never produced in human beings", "Hemagglutinin is present in a far greater copy number per virion"], a:1, r:"Hemagglutinin is the site of attachment to host cells and **antibody to HA is protective**, while neuraminidase **helps release virions from cells** so antibody to NA can help modify disease severity. (Sec. XV)"},
      {q:"A woman has a single firm painless genital ulcer. She returns six weeks later with a rash on her palms and soles. The stage is now:", lvl:3, opts:["Primary syphilis, since the chancre has just healed", "Tertiary syphilis with mucocutaneous gummata", "Secondary syphilis", "Latent syphilis, which has no manifestations"], a:2, r:"Primary syphilis is **a single, painless sore, the chancre**; secondary syphilis involves skin rashes, often on the palms and soles. (Sec. XXI)"},
      {q:"A man has multiple painful genital ulcers five days after exposure, and the smear shows coccobacilli in parallel ranks. The organism is:", lvl:3, opts:["Treponema pallidum, which gives a painless chancre", "Herpes simplex virus type 2 of the genital area", "Klebsiella granulomatis with Donovan bodies", "Haemophilus ducreyi"], a:3, r:"Haemophilus ducreyi causes chancroid, with **painful sores on the genitalia**, and the organisms are arranged in parallel chains of twos or fours described as school of fish. (Sec. XXIV)"},
      {q:"Three patients present with genital ulcers. One ulcer is painless, one is painful and ragged, and one began as blisters. The painless one is:", lvl:3, opts:["Chancroid from Haemophilus ducreyi", "Genital herpes from HSV type 2", "Granuloma inguinale from Klebsiella", "Primary syphilis"], a:3, r:"Primary syphilis is **a single, painless sore, the chancre**, while chancroid gives **painful sores** and herpes gives small blisters that break open to form painful ulcers. (Sec. XXIV)"},
      {q:"A woman has flat moist broad lesions on the vulva together with a palmar rash and generalized lymphadenopathy. These lesions are:", lvl:3, opts:["Condyloma acuminatum caused by HPV", "Chancroid ulcers with undermined edges", "Herpetic vesicles before they have ruptured", "Condyloma lata of secondary syphilis"], a:3, r:"Secondary syphilis may include mucous membrane lesions, also known as condyloma lata. (Sec. XXI)"},
      {q:"A patient treated for syphilis a year ago has a negative RPR but a positive treponemal test. The correct interpretation is:", lvl:4, opts:["Successfully treated infection, since treponemal tests stay positive", "Active untreated infection requiring a second course", "A false-positive treponemal result from pregnancy", "Reinfection, since the nontreponemal test is negative"], a:0, r:"**Nontreponemal antibody levels fall with successful treatment**, while treponemal tests, which are nonquantitative, remain positive even after successful therapy. (Sec. XXII)"},
      {q:"A pregnant woman has a positive RPR but a negative treponemal test. The most likely explanation is:", lvl:4, opts:["Early primary syphilis before antibody has developed", "Successfully treated syphilis from some years ago", "Tertiary syphilis with gummatous organ involvement", "A false-positive nontreponemal result from pregnancy"], a:3, r:"False-positive results can occur in both nontreponemal and treponemal tests due to conditions including pregnancy, autoimmune diseases, and infections other than syphilis. (Sec. XXII)"},
      {q:"A patient with a chancre has negative serology. The best explanation is:", lvl:4, opts:["Serology is never positive in syphilis at any stage of the disease", "Both test families are only 70% to 85% sensitive in primary syphilis", "The chancre is not caused by Treponema pallidum but by another agent", "Treponemal tests always become negative once treatment is given"], a:1, r:"Both treponemal and nontreponemal antibody tests are only moderately sensitive, about 70% to 85%, for primary syphilis. (Sec. XXII)"},
      {q:"A man with a forty year history of untreated syphilis develops a dilated ascending aorta. The mechanism is:", lvl:3, opts:["Atherosclerotic plaque rupture in the aortic intima", "An infected vegetation on the aortic valve leaflet", "Immune complex deposition in the aortic media", "Gummatous destruction of the aortic wall"], a:3, r:"If it happens in the aorta, destruction of the aorta, and in the blood vessels, one of the causes of aortic aneurysm is syphilis. (Sec. XXIII)"},
      {q:"A liver at autopsy is divided into coarse bulging lobes by deep scarred clefts in a patient with untreated syphilis. This is:", lvl:3, opts:["Cirrhosis from chronic viral hepatitis", "Hepar lobatum", "Metastatic carcinoma deforming the capsule", "Congestive hepatopathy from heart failure"], a:1, r:"**Hepar lobatum** is an **example of gumma in the liver**, which will eventually lead to the destruction of liver structure. (Sec. XXIII)"},
      {q:"An MRI shows a rounded enhancing mass compressing adjacent brain in a patient with longstanding untreated syphilis. The lesion is:", lvl:3, opts:["A tuberculoma with central caseation", "A cerebral gumma of tertiary syphilis", "A metastatic deposit from a distant primary", "An abscess from a haematogenous bacterial source"], a:1, r:"A gumma can present as a space of a fine lesion or a tumor, producing compression in the surrounding brain tissues, and **gumma equals tertiary syphilis**. (Sec. XXIII)"},
      {q:"A biopsy shows central coagulation necrosis ringed by inflammation and then by fibrosis, in a patient with a decades-old infection. The lesion is:", lvl:4, opts:["A caseating tuberculous granuloma", "An infarct with organizing granulation tissue", "A gumma", "A pyogenic abscess with a fibrous wall"], a:2, r:"The gumma shows coagulation necrosis in the central portion with inflammation and fibrosis in the surrounding area, with the hallmark of destruction of the tissues. (Sec. XXIII)"},
      {q:"A woman has a frothy yellow foul-smelling discharge and a cervix studded with red spots. The organism is:", lvl:3, opts:["Neisseria gonorrhoeae with purulent discharge", "Chlamydia trachomatis with mucopurulent cervicitis", "Ureaplasma urealyticum with a fishy odour", "Trichomonas vaginalis"], a:3, r:"Trichomoniasis gives a **frothy, foul-smelling vaginal discharge**, and on examination, the cervix looks like a strawberry. (Sec. XXV)"},
      {q:"A woman treated with metronidazole for trichomoniasis returns weeks later with identical symptoms. The next step is:", lvl:3, opts:["Double the dose of metronidazole", "Switch to penicillin for all stages", "Reassure her that recurrence is inevitable", "Treat the partner as well"], a:3, r:"T. vaginalis is also known as the ping-pong infection, and the advice is to **also consider treating the partner**. (Sec. XXV)"},
      {q:"A woman has mucopurulent cervical discharge and her smear shows rounded masses in the cytoplasm of epithelial cells. The organism is:", lvl:3, opts:["Neisseria gonorrhoeae inside neutrophils", "Chlamydia trachomatis", "Trichomonas vaginalis with a prominent nucleus", "Haemophilus ducreyi in a school of fish pattern"], a:1, r:"Figure No. 22 shows Chlamydia trachomatis inclusion bodies in epithelial cells. (Sec. XIX)"},
      {q:"A man has burning on urination and a thick yellow-green urethral discharge, and the Gram stain shows paired organisms within neutrophils. The organism is:", lvl:3, opts:["Chlamydia trachomatis within epithelial cells", "Ureaplasma urealyticum, a mycoplasma", "Neisseria gonorrhoeae", "Trichomonas vaginalis causing urethritis"], a:2, r:"The finding is gram-negative diplococci in pus, inside white blood cells, the neutrophils, and the discharge is purulent, often yellow or green. (Sec. XX)"},
      {q:"A woman with no symptoms is found to have tubal scarring and infertility after repeated chlamydial infection. The intervening process was:", lvl:4, opts:["Gummatous destruction of the tubal wall", "Granulomatous salpingitis without suppuration", "Direct extension of a cervical carcinoma", "Pelvic inflammatory disease with suppurative inflammation"], a:3, r:"It can cause pelvic inflammatory disease, producing suppurative inflammation, with sequelae including **infertility, ectopic pregnancy, recurrent salpingitis**. (Sec. XIX)"},
      {q:"A man has mild dysuria and scant discharge with a fishy odour and no organisms on Gram stain. The likely agent is:", lvl:3, opts:["Neisseria gonorrhoeae with purulent discharge", "Treponema pallidum in the primary stage", "Herpes simplex virus type 2 of the urethra", "Ureaplasma urealyticum"], a:3, r:"Ureaplasma causes **urethritis** with a fishy smell produced due to ammonia formation from the hydrolysis of urea, and **manifestations are usually mild**. (Sec. XIX)"},
      {q:"A man has genital warts excised and they recur within months. The explanation is:", lvl:3, opts:["Excision removes the warts but not the HPV virus itself", "The excision margin was inadequate for cure", "A second high-risk type was acquired meanwhile", "Cryotherapy is required in addition for any cure"], a:0, r:"Excision removes the visible warts but not the HPV virus itself, so recurrence is still possible. (Sec. XVII)"},
      {q:"A 25 year old woman has abnormal cervical cytology. The HPV types most likely responsible are:", lvl:3, opts:["1 and 2, which cause common skin warts", "6 and 11, which cause only benign warts", "16 and 18", "None, since HPV does not cause dysplasia"], a:2, r:"HPV types 16 and 18 are the most common high-risk types associated with cervical carcinoma. (Sec. XVII)"},
      {q:"A patient with HIV develops cerebral toxoplasmosis. The underlying reason is:", lvl:3, opts:["Loss of CD4 cells leaves the body unable to fight infection", "Direct viral invasion of the brain by HIV itself", "Antiretroviral therapy suppressed the immune response", "The parasite was acquired at the same time as HIV"], a:0, r:"Loss of CD4 cells leads to increased vulnerability to infections and certain cancers, and even diseases that are not usually common, such as toxoplasmosis, can occur more frequently. (Sec. XVIII)"},
      {q:"A young man presents with violaceous skin nodules and is found to be HIV positive. The tumour is:", lvl:3, opts:["Burkitt lymphoma from latent EBV", "Nasopharyngeal carcinoma from EBV", "Kaposi sarcoma", "Cervical carcinoma caused by HPV"], a:2, r:"Because of HIV, Kaposi sarcoma has become more common. (Sec. XVIII)"},
      {q:"An HIV positive patient asks why the infection is lifelong even on treatment. The correct answer is:", lvl:4, opts:["Antiretroviral drugs only slow viral replication", "Viral DNA is integrated into the host genome by integrase", "Antibody against glycoprotein 120 is never produced", "The virus hides in the dorsal root ganglia"], a:1, r:"This viral DNA is then integrated into the host cell's DNA by the integrase enzyme, leading to a lifelong infection. (Sec. XVIII)"},
      {q:"A man has flu-like symptoms weeks after a high-risk exposure, then feels well for years before developing thrush and weight loss. The sequence reflects:", lvl:4, opts:["Reinfection with a second species of lentivirus", "Progressive CD4 depletion over about 10 years", "Reactivation of a latent virus from a ganglion", "Antigenic shift in the circulating viral population"], a:1, r:"Without treatment, HIV usually progresses to AIDS in about 10 years, and as HIV progresses to AIDS, the amount of HIV in the body increases while CD4 cells decrease. (Sec. XVIII)"},
      {q:"A pregnant woman has active syphilis at term. The delivery advice in the trans is:", lvl:3, opts:["Normal vaginal delivery with antibiotic cover", "Delayed delivery until serology is negative", "Caesarean section", "Vaginal delivery with newborn penicillin only"], a:2, r:"Congenital transmission: an infected mother can pass the infection to her baby during pregnancy or childbirth, and it is better to deliver the child via cesarean section. (Sec. XXI)"},
      {q:"A newborn develops purulent conjunctivitis on day 3 and is at risk of blindness. The likely maternal infection was:", lvl:3, opts:["Neisseria gonorrhoeae", "Treponema pallidum in the latent stage", "Trichomonas vaginalis of the birth canal", "Ureaplasma urealyticum causing vaginosis"], a:0, r:"Untreated gonorrhea can cause blindness in infants, due to neonatal conjunctivitis. (Sec. XX)"},
      {q:"An adult presents with a progressive blinding eye disease after repeated chlamydial conjunctival infection in childhood. The condition is:", lvl:3, opts:["Measles keratitis with corneal scarring", "Gonococcal ophthalmia of the newborn", "Trachoma", "Herpetic keratoconjunctivitis of the cornea"], a:2, r:"Chlamydia trachomatis is responsible for trachoma, a chronic eye infection leading to blindness. (Sec. XIX)"}
    ]}
  ],
  match: [
    {key:"m1", label:"COVID-19 entry steps", pairs:[
      ["Binds ACE2 on respiratory epithelium","The S1 subunit of the spike protein"],
      ["Cleaves the spike protein after binding","TMPRSS2, a host cell protease"],
      ["Drives fusion of host and viral membranes","The activated S2 subunit"],
      ["The receptor the spike protein engages","Angiotensin-converting enzyme 2"]
    ]},
    {key:"m2", label:"Measles receptors", pairs:[
      ["All nucleated cells","CD46"],
      ["Cells of the immune system","SLAMF1"],
      ["Epithelial cells","Nectin 4"]
    ]},
    {key:"m3", label:"Viral receptors across the module", pairs:[
      ["Poliovirus","CD155"],
      ["Epstein-Barr virus","CD21, the complement receptor CR2"],
      ["SARS-CoV-2","ACE2"],
      ["Human immunodeficiency virus","CD4 with co-receptors"]
    ]},
    {key:"m4", label:"Named findings and their diseases", pairs:[
      ["Koplik spots near the Stensen ducts","Measles"],
      ["Warthin-Finkeldey multinucleate giant cells","Measles"],
      ["A dewdrop on a rose petal","Chickenpox"],
      ["School of fish on smear","Chancroid"],
      ["Strawberry cervix","Trichomoniasis"],
      ["Hepar lobatum","Tertiary syphilis"]
    ]},
    {key:"m5", label:"Stages of syphilis", pairs:[
      ["A single painless chancre at the site of entry","Primary syphilis"],
      ["Rash on palms and soles with condyloma lata","Secondary syphilis"],
      ["No symptoms but still transmissible","Latent syphilis"],
      ["Gummata, aortic disease and neurosyphilis","Tertiary syphilis"]
    ]},
    {key:"m6", label:"Syphilis serology", pairs:[
      ["Measures antibody to cardiolipin-cholesterol-lecithin","Nontreponemal test"],
      ["Rapid plasma reagin and VDRL","The two nontreponemal tests"],
      ["Remains positive after successful therapy","Treponemal test"],
      ["Falls in titer with successful treatment","Nontreponemal test"]
    ]},
    {key:"m7", label:"HIV enzymes and their targets", pairs:[
      ["Copies viral RNA into DNA","Reverse transcription"],
      ["Inserts viral DNA into the host genome","Integrase"],
      ["Matures the budding virion","Protease"],
      ["Binds CD4 at the start of entry","Glycoprotein 120"]
    ]},
    {key:"m8", label:"Sexually transmitted organisms and their diseases", pairs:[
      ["Condyloma acuminatum","Human papillomavirus"],
      ["Lymphogranuloma venereum","Chlamydia trachomatis"],
      ["Granuloma inguinale or donovanosis","Klebsiella granulomatis"],
      ["Chancroid","Haemophilus ducreyi"],
      ["Trichomoniasis","Trichomonas vaginalis"],
      ["Syphilis","Treponema pallidum"]
    ]},
    {key:"m9", label:"Chlamydial life cycle and influenza proteins", pairs:[
      ["Extracellular and infectious","Elementary body"],
      ["Intracellular and non-infectious","Reticulate body"],
      ["Site of attachment to host cells","Hemagglutinin"],
      ["Helps release virions from cells","Neuraminidase"]
    ]}
  ]
}});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PATHO20|m8.3", value:{title:"M8.3 Summary Tables", tables:[
    {title: "Droplet against airborne spread", head: ["Route", "Size", "Distance", "Contact needed"], rows: [
      ["Droplet spread", "Over 5 micrometres", "Up to 1 to 2 metres before settling", "Requires close contact for infection"],
      ["Airborne spread", "Under 5 micrometres, droplet nuclei", "Long distances, remaining suspended for long periods", "Infection possible without close contact"]
    ]},
    {title: "COVID-19 at a glance", head: ["Item", "Detail"], rows: [
      ["First detected", "December 2019 in Wuhan, China"],
      ["Hypothesised origins", "Natural zoonotic spillover and laboratory leak"],
      ["Burden by October 2023", "770 million cases and 6.9 million deaths worldwide"],
      ["Main route", "Droplets, with most transmission indoors where people gather"],
      ["Incubation period", "2 to 14 days, median 4 to 5 days"],
      ["Greatest risk factor", "Age; those 50 to 64 have a 25-fold higher risk of death than those under 29"],
      ["Entry", "S1 binds ACE2, TMPRSS2 cleaves the spike, S2 drives membrane fusion"],
      ["Severe disease", "Hyperinflammatory response with cytokines, tumour necrosis factor and interleukin 6"],
      ["Nature of injury", "Immune-mediated rather than pathogen-mediated"]
    ]},
    {title: "Acute lung injury in COVID-19", head: ["Finding", "Consequence"], rows: [
      ["Lungs grossly congested and edematous with capillary congestion", "Thickened barrier between air and blood"],
      ["Alveoli filled with edema and lined by hyaline membranes", "Compromise of gas exchange"],
      ["Hyperplasia of type II pneumocytes", "The repair response to alveolar injury"],
      ["Thrombi in arterioles and alveolar capillaries", "Ventilated alveoli that receive no blood"],
      ["Viral particles in type I and type II pneumocytes on electron microscopy", "Direct evidence of epithelial infection"]
    ]},
    {title: "Measles receptors and morphology", head: ["Item", "Detail"], rows: [
      ["CD46", "All nucleated cells"],
      ["SLAMF1", "Cells of the immune system"],
      ["Nectin 4", "Epithelial cells"],
      ["Skin", "Blotchy red brown rash with dilated vessels, edema and a mononuclear perivascular infiltrate"],
      ["Oral cavity", "Koplik spots near the Stensen ducts, with necrosis, neutrophil exudates and neovascularization"],
      ["Lymphoid organs", "Follicular hyperplasia with Warthin-Finkeldey cells, which are pathognomonic"],
      ["Strains", "Only one, so vaccination is very effective"],
      ["What kills", "The complications, commonly measles pneumonia or measles encephalitis"]
    ]},
    {title: "Mumps outside the salivary glands", head: ["Site", "Findings"], rows: [
      ["Parotid", "Bilateral in 70%; edematous interstitium infiltrated by histiocytes, lymphocytes and plasma cells compressing acini and ducts"],
      ["Brain", "Aseptic meningitis in 10%, the commonest extrasalivary complication; encephalitis gives perivenous demyelination and perivascular mononuclear cuffing"],
      ["Testis", "Orchitis with edema, mononuclear infiltration and focal hemorrhages; unilateral and interstitial, so infertility risk is very low"],
      ["Pancreas", "Destructive lesions with parenchymal and fat necrosis and polymorphonuclear infiltration"]
    ]},
    {title: "Dengue and disseminated intravascular coagulation", head: ["Step", "What happens"], rows: [
      ["Inflammation", "Chemical mediators are released"],
      ["Complement activation", "Complement stimulates the coagulation cascade"],
      ["Clot formation", "Clots form inside blood vessels all over the body"],
      ["Plasminogen system", "Clot dissolution runs at the same time as clot formation"],
      ["Consumption coagulopathy", "Coagulation factors and platelets are used up"],
      ["Bleeding", "Dengue hemorrhagic fever"],
      ["Monitoring", "Serial platelet counts, because not all laboratories can measure coagulation factors"],
      ["Treatment", "Fresh frozen plasma when factors are decreased with a prolonged PTT"]
    ]},
    {title: "Dengue vector against malaria vector", head: ["Feature", "Aedes aegypti", "Anopheles"], rows: [
      ["Disease carried", "Dengue", "Malaria"],
      ["Recognition", "Striped legs, like a zebra", "Not described in the trans"],
      ["Biting time", "Morning", "Night"],
      ["Which sex bites", "Only females", "Only females"]
    ]},
    {title: "Infectious mononucleosis", head: ["Item", "Detail"], rows: [
      ["Agent", "Epstein-Barr virus, a gamma-group herpesvirus"],
      ["Transmission", "Close human contact, frequently with saliva during kissing"],
      ["Receptor", "CD21, the complement receptor CR2, on epithelial cells and B cells"],
      ["Atypical lymphocytes", "Mainly EBV-specific CD8 positive cytotoxic T cells, not the infected cells"],
      ["Blood", "Absolute lymphocytosis, 12,000 to 18,000 cells per mL, more than 60% lymphocytes"],
      ["Spleen", "300 to 500 gm, soft and fleshy with a hyperemic cut surface, vulnerable to rupture"],
      ["Latency", "A few B cells and oropharyngeal epithelial cells; linked to Burkitt lymphoma and nasopharyngeal carcinoma"],
      ["Diagnosis", "Atypical lymphocytes, positive heterophile reaction on Monospot, and specific EBV antibodies"]
    ]},
    {title: "Poliovirus", head: ["Item", "Detail"], rows: [
      ["Virus", "Spherical unencapsulated RNA virus of the enterovirus family, three major strains"],
      ["Vaccines", "Salk formalin-fixed killed, and Sabin oral attenuated live"],
      ["Transmission", "Feco-oral route"],
      ["Receptor", "CD155"],
      ["Replication sites", "Pharyngeal and gut mucosa, tonsils and Peyer patches of the ileum"],
      ["Spinal poliomyelitis", "Motor neurons of the spinal cord; causes the paralysis"],
      ["Bulbar poliomyelitis", "Brain stem; can lead to death"]
    ]},
    {title: "Chickenpox against shingles", head: ["Feature", "Chickenpox", "Shingles"], rows: [
      ["Which infection", "Primary infection", "Recurrence many years later"],
      ["Where the virus was", "Newly acquired by aerosol", "Latent in satellite cells of the dorsal root ganglia"],
      ["Distribution", "Widespread, centrifugally from the torso to head and extremities", "One dermatome layer"],
      ["Lesion", "Macule to vesicle, a dewdrop on a rose petal", "Grouped vesicles in a band"],
      ["Dominant symptom", "Rash with itching", "Intense itching, burning or sharp pain from radiculoneuritis"],
      ["Special forms", "Scarring only after traumatic rupture with bacterial superinfection", "Trigeminal involvement gives severe pain; geniculate involvement gives Ramsay Hunt syndrome"]
    ]},
    {title: "Influenza", head: ["Item", "Detail"], rows: [
      ["Types", "A, B and C; only A and B cause significant disease"],
      ["Types B and C", "Limited to humans"],
      ["Type A", "More virulent and affects many species"],
      ["Hemagglutinin", "16 known; site of attachment to host cells; antibody to HA is protective"],
      ["Neuraminidase", "9 known; helps release virions from cells; antibody to NA can modify disease severity"],
      ["Incubation", "1 to 4 days, average 2 days"],
      ["Shedding", "Begins 1 day before symptoms, peaks in the first 3 days, subsides by day 5 to 7 in adults, 10 or more days in children"],
      ["H1N1", "Novel virus reassorted from pig, bird and human genetic material; seasonal vaccines give no protection"],
      ["Vaccines", "Live intranasal for healthy non-pregnant persons 5 to 49 years; inactivated injectable for persons 6 months and older"]
    ]},
    {title: "Classification of important sexually transmitted diseases", head: ["Pathogen", "Males", "Females", "Both"], rows: [
      ["Herpes simplex virus", "", "", "Primary and recurrent herpes, neonatal herpes"],
      ["Hepatitis B virus", "", "", "Hepatitis"],
      ["Human papillomavirus", "Cancer of penis", "Cervical dysplasia and cancer, vulvar cancer", "Condyloma acuminatum"],
      ["Human immunodeficiency virus", "", "", "Acquired immunodeficiency syndrome"],
      ["Chlamydia trachomatis", "Urethritis, epididymitis, proctitis", "Urethral syndrome, cervicitis, bartholinitis, salpingitis and sequelae", "Lymphogranuloma venereum"],
      ["Ureaplasma urealyticum", "Urethritis", "", ""],
      ["Neisseria gonorrhoeae", "Epididymitis, prostatitis, urethral stricture", "Cervicitis, endometritis, bartholinitis, salpingitis and sequelae", "Urethritis, proctitis, pharyngitis, disseminated gonococcal infection"],
      ["Treponema pallidum", "", "", "Syphilis"],
      ["Haemophilus ducreyi", "", "", "Chancroid"],
      ["Klebsiella granulomatis", "", "", "Granuloma inguinale, donovanosis"],
      ["Trichomonas vaginalis", "Urethritis, balanitis", "Vaginitis", ""]
    ]},
    {title: "Herpes simplex and human papillomavirus", head: ["Item", "Herpes simplex virus", "Human papillomavirus"], rows: [
      ["Lesion", "Small blisters that break open to form painful ulcers", "Small fleshy growths, usually painless"],
      ["Type distinction", "Type 1 usually oral, type 2 more commonly genital", "Types 16 and 18 high-risk for cervical carcinoma, type 1 common skin warts"],
      ["Cure", "No cure; dormancy with reactivation", "No cure for the virus itself"],
      ["Treatment", "Not stated in the trans", "Excision, cryotherapy, electrocautery or laser therapy, which leave the virus"],
      ["Prevention", "Not stated in the trans", "Vaccination and consistent correct condom use"]
    ]},
    {title: "HIV and AIDS", head: ["Item", "Detail"], rows: [
      ["Virus", "Two species of Lentivirus that infect humans"],
      ["Target", "CD4 cells, whose loss gives vulnerability to infections and certain cancers"],
      ["Entry", "Glycoprotein 120 and co-receptors on CD4 positive cells"],
      ["Reverse transcription", "Viral RNA copied into DNA"],
      ["Integration", "Integrase inserts viral DNA into the host genome, giving lifelong infection"],
      ["Maturation", "New virions bud and mature with the help of protease"],
      ["AIDS", "Final and most severe stage, when the immune system is badly damaged and the CD4 count is very low"],
      ["Untreated course", "About 10 years to AIDS"],
      ["Associated tumour", "Kaposi sarcoma"],
      ["Antiretroviral therapy", "Controls the virus, prevents progression to AIDS, allows a long and healthy life"]
    ]},
    {title: "Common symptoms of HIV", head: ["Symptom", "Description"], rows: [
      ["Flu-like symptoms", "Fever, fatigue, sore throat, muscle aches, swollen lymph nodes and headache as the immune system reacts"],
      ["Night sweats", "Profuse sweating at night even when the room is cool or the person is not exercising"],
      ["Mouth sores", "Painful sores in the mouth, throat or tongue that make eating and swallowing difficult"],
      ["Rash", "Itchy or painful rash due to HIV infection or a reaction to medication"],
      ["Swollen lymph nodes", "Enlargement in the neck, armpits or groin due to immune response"],
      ["Yeast infections", "Frequent fungal infections, especially oral thrush or genital infection"]
    ]},
    {title: "Chlamydia, Ureaplasma and gonorrhoea", head: ["Organism", "Key features"], rows: [
      ["Chlamydia trachomatis", "Gram-negative anaerobic bacterium; elementary body extracellular and infectious, reticulate body intracellular and non-infectious; causes chlamydia, trachoma, pelvic inflammatory disease with suppurative inflammation, and eye inflammation causing glaucoma"],
      ["Ureaplasma urealyticum", "Urethritis and bacterial vaginosis; fishy smell from ammonia formed by hydrolysis of urea; high correlation with HPV; linked to infertility in both sexes; often undiagnosed because manifestations are mild"],
      ["Neisseria gonorrhoeae", "Purulent yellow or green discharge in vagina, urethra, rectum, pharynx or eyes; gram-negative diplococci inside neutrophils; untreated gives pelvic inflammatory disease, epididymitis with infertility, and blindness in infants from neonatal conjunctivitis"]
    ]},
    {title: "Stages of syphilis", head: ["Stage", "Manifestations"], rows: [
      ["Primary", "A single painless sore, the chancre, at the site where the bacteria entered the body"],
      ["Secondary", "Skin rashes often on palms and soles, mucous membrane lesions known as condyloma lata, hair loss and swollen lymph nodes"],
      ["Latent", "Asymptomatic but still transmissible"],
      ["Tertiary", "Most severe, years or decades later, affecting the heart with aortic disease, the brain with neurosyphilis, and other soft tissues"]
    ]},
    {title: "Secondary syphilis frequencies", head: ["Manifestation", "Frequency"], rows: [
      ["Generalized skin rash", "75 to 100%"],
      ["Lymphadenopathy", "50 to 80%"],
      ["Mucocutaneous lesions, mucous patches and condyloma lata", "40 to 50%"]
    ]},
    {title: "Syphilis serology", head: ["Point", "Nontreponemal tests", "Treponemal tests"], rows: [
      ["What is measured", "Antibody to a cardiolipin-cholesterol-lecithin antigen present in host tissues and T. pallidum", "Antibodies specific to T. pallidum"],
      ["Named tests", "Rapid plasma reagin and VDRL", "Fluorescent treponemal antibody absorption and T. pallidum enzyme immunoassay"],
      ["Primary syphilis", "Only moderately sensitive, about 70% to 85%", "Only moderately sensitive, about 70% to 85%"],
      ["Secondary syphilis", "Very sensitive, over 95%", "Very sensitive, over 95%"],
      ["Tertiary and latent", "Not stated", "Very sensitive"],
      ["After treatment", "Levels fall, so quantitative titers monitor therapy", "Nonquantitative and remain positive after successful therapy"]
    ]},
    {title: "Tertiary syphilis and the gumma", head: ["Item", "Detail"], rows: [
      ["Timing", "Protean manifestations 3 to 30 or more years after infection"],
      ["Divisions", "Late benign syphilis with gummata, cardiovascular syphilis, neurosyphilis, and syphilitic osteitis"],
      ["Nature of the gumma", "Indolent non-specific granulomatous lesion, most common in bones and joints, skin and subcutaneous tissues, but possible in any organ"],
      ["Range", "Microscopic to large masses, superficial nodules to deep ulcerating lesions, with local destruction"],
      ["Healing", "Involution followed by scarring or fibrosis"],
      ["Liver", "Hepar lobatum, leading to destruction of liver structure"],
      ["Aorta", "One cause of aortic aneurysm, though atherosclerosis is the most common cause"],
      ["Worst sites", "Brain and cardiovascular system"],
      ["Histology", "Central coagulation necrosis with surrounding inflammation and fibrosis; hallmark is destruction of tissues"]
    ]},
    {title: "Three genital ulcers", head: ["Disease", "Organism", "Pain", "Clue"], rows: [
      ["Primary syphilis", "Treponema pallidum", "Painless", "A single sore at the site of entry"],
      ["Chancroid", "Haemophilus ducreyi", "Painful", "School of fish arrangement on smear"],
      ["Genital herpes", "Herpes simplex virus", "Painful", "Small blisters that break open to form ulcers"]
    ]},
    {title: "Trichomonas vaginalis", head: ["Item", "Detail"], rows: [
      ["Organism", "Parasitic protozoan, one of the most common non-viral sexually transmitted infections globally"],
      ["Symptoms", "Often asymptomatic, particularly in men; frothy foul-smelling discharge, intense itching, pain on urination or intercourse in women"],
      ["Discharge", "Purulent, yellow and foul smelling with a fishy odor"],
      ["Cervix", "Looks like a strawberry on examination"],
      ["Recognition", "Most recognized by its nucleus"],
      ["Treatment", "Metronidazole or tinidazole, with consistent condom use for prevention"],
      ["Ping-pong infection", "The treated patient returns weeks later with the same condition, so the partner must also be treated"]
    ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
