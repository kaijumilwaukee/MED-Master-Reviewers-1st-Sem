/* PATHO20 1st Sem Prelims · M2.2 Cell Injury and Cell Death
   Source: our batch's trans (Dr. Joed Ticse, July 8, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", after: "m2.1", module:
{
  id: "m2.2",
  short: "M2.2 · Cell Injury and Cell Death",
  meta: "Module 2.2 · Dr. Joed Ticse · July 8, 2026",
  look: "vivid",
  sections: [
    {
      id: "m2.2-s1",
      title: "I. Executive Summary: The Critical Takeaways",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Joed Ticse, Robbins, Cotran, and Kumar (2025) Pathologic Basis of Disease, Chapter 2 (11th ed.), and Batch 2028 notes. The trans's star icon (Highlighted) is shown as {HL}."},
        {t:"figure", slot:"m2.2-f1", label:"Figure No. 1", caption:"Executive summary: every disease begins with a single cell fighting to maintain its equilibrium.", describes:"Four panels: the threshold of adaptation (stressed cells signal through UPR and ISR; failure to adapt moves reversible to irreversible injury), the core mechanisms of ruin (mitochondrial collapse, membrane rupture, oxidative stress, calcium overload), the evolving spectrum of death (necrosis, apoptosis, pyroptosis, ferroptosis, necroptosis, PANoptosis), and the aftermath (efferocytosis ensures silent burial of cells, dictating healing or chronic inflammation)."},
        {t:"flow", label:"Diagram 1", title:"Four critical takeaways", nodes:[
          {t:"Threshold of adaptation", sub:"Stressed cells signal through common pathways: the Integrated Stress Response (ISR) and the Unfolded Protein Response (UPR)"},
          {t:"Core mechanisms of ruin", sub:"Happen because of irreversible changes; two common death pathways: apoptosis and necrosis"},
          {t:"Evolving spectrum of death", sub:"Other mechanisms: necroptosis, pyroptosis, ferroptosis, PANoptosis"},
          {t:"The aftermath", sub:"Ensures no intensive injury to the site, isolating the effects"}
        ]}
      ]
    },
    {
      id: "m2.2-s2",
      title: "II. Cell Injury: Disease Process and Stressors",
      blocks: [
        {t:"head", text:"Pathology {OT}"},
        {t:"prose", text:"**Pathology** is the study of disease. It has `4` main aspects of the disease process; the pathogenesis is what explains the clinical manifestations, and the morphologic changes are what is seen microscopically."},
        {t:"table", title:"Table No. 1 · Four Main Aspects of Disease Process", head:["Aspect","Definition"], rows:[
          ["**Etiology**","The cause or origin of a disease. It may be genetic (inherited or acquired mutations) or environmental (e.g., infections, chemicals, nutrition, physical factors). Most diseases are multifactorial, resulting from interactions between genes and the environment"],
          ["**Pathogenesis**","The mechanism of disease: the sequence of molecular, biochemical and cellular events that occurs after the cause, leading to disease development. Also referred to as **pathophysiology**"],
          ["**Morphologic changes**","The structural changes in cells and tissues caused by disease, observable grossly or microscopically and characteristic of specific diseases"],
          ["**Clinical manifestations**","The signs, symptoms and clinical course that result from functional abnormalities caused by genetic, biochemical and structural changes; how the disease presents in the patient"]
        ]},
        {t:"head", text:"From homeostasis to the point of no return"},
        {t:"figure", slot:"m2.2-f2", label:"Figure No. 2", caption:"Homeostasis to point of no return (cell death).", describes:"Five states left to right: homeostatic power (balanced and resilient), the assault (external or internal stress), the response (defense and adaptive mechanisms try to restore balance), the breaking point (prolonged stress exceeds capacity), and the decline (irreversible deterioration) ending in necrosis (uncontrolled) or apoptosis (programmed)."},
        {t:"list", items:[
          "The cell has **adaptive capacity**. Example, a rubber band: when you stretch it, it adapts and lengthens; but it shrinks if you leave it out in the sun.",
          "Cells are flexible and elastic, allowing them to adapt to various stresses. When stress becomes more severe or prolonged, the cell begins to experience injury: first **reversible cell injury**, but ==time is a critical factor==; if the stress persists or intensifies, damage progresses to irreversible injury and cell death.",
          "The exact **point of no return** is not precisely defined; it is only recognized in retrospect by the presence of irreversible cellular changes.",
          "Example: in cardiorespiratory arrest, both ischemia and hypoxia occur from cessation of blood flow and oxygen delivery, injuring and killing cells, especially cardiac myocytes. The exact moment of death is not precisely known and is determined from irreversible changes, using clinical criteria and time-based estimates."
        ]},
        {t:"head", text:"Stressors leading to loss of homeostasis"},
        {t:"table", head:["Category","Stressors"], rows:[
          ["**Intrinsic and biological**","Genetic abnormalities (mutated gene products, misfolded proteins); genetically determined metabolic imbalances; immunologic reactions (autoimmune diseases, anaphylaxis). An immunologic reaction occurs when the immune system fails to distinguish self from nonself: loss of self-tolerance makes the body recognize its own cells as foreign and attack them"],
          ["**Extrinsic and biological**","Outside the body: infectious agents (bacteria, viruses, fungi, parasites that hijack or destroy cellular machinery); nutritional imbalances or deprivation"],
          ["**Extrinsic and physical**","Mechanical trauma; extremes of temperature (burns, deep cold); electric shock and radiation; sudden barometric fluctuations"],
          ["**Extrinsic and chemical or deprivation**","**Oxygen deprivation (hypoxia or ischemia)**: ==the most common and critical cause of injury==. Toxins: mercury, cyanide, carbon monoxide (CO). Drugs: alcohol, chemotherapeutics, which are cytotoxic even to normal cells"]
        ]},
        {t:"head", text:"Cellular response to stimuli {OT}"},
        {t:"figure", slot:"m2.2-f3", label:"Figure No. 3", caption:"Stages of the cellular response to stress and injurious stimuli. {OT}", describes:"The same scheme as in M2.1: a normal cell under stress adapts; an injurious stimulus or inability to adapt causes cell injury; mild, transient injury is reversible, and severe, progressive injury becomes irreversible and ends in necrosis or apoptosis."},
        {t:"list", items:[
          "Under homeostasis, a cell that meets a stressor or injurious stimulus can first **adapt** and proceed with various adaptations.",
          "A cell undergoes injury, particularly irreversible injury, once it has reached the **threshold limit for adaptation**.",
          "What affects that threshold? The **degree, severity and time** if the injury is progressive: the longer and more severe the injury, the more likely the cell undergoes irreversible injury instead of adapting.",
          "In some instances the cell does not adapt but proceeds right away to cell injury.",
          "The two types of cell death are **necrosis** and **apoptosis**."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can the point of no return only be named in retrospect? 2. Why are chemotherapeutic drugs a cause of cell injury in normal tissue?", answer:"1. There is no single visible switch; we only know a cell passed the threshold when irreversible changes are already present, so in practice it is judged with clinical criteria and time-based estimates. 2. They are cytotoxic even to normal cells, so healthy cells exposed to them are injured too."}
      ]
    },
    {
      id: "m2.2-s3",
      title: "III. Adaptive Stress Responses: ISR, UPR and Autophagy",
      blocks: [
        {t:"head", text:"Integrated Stress Response (ISR)"},
        {t:"figure", slot:"m2.2-f4", label:"Figure No. 4", caption:"Integrated Stress Response. {OT}", describes:"Different stressors (amino acid deprivation, viral dsRNA, ER stress, heme deprivation and oxidative stress) each activate their own kinase (GCN2, PKR, PERK, HRI). All converge on phosphorylation of eIF2α, which inhibits eIF2B: general translation falls while ATF4 is preferentially translated."},
        {t:"prose", text:"The **Integrated Stress Response (ISR)** is the cell's ==master survival mechanism==, enabling it to adapt and survive under stressful conditions. “Integrated” (collated or summarized) means multiple elements converge into one. {OT} It deals with the molecular and cellular basis of disease."},
        {t:"list", items:[
          "Multiple types of stressor can feed the ISR: **oxidative stress**; **nutritional stressors** (nutritional or mineral deficiency, including iron deprivation, or imbalances in protein and amino acid supply); and injury by **dsRNA**, for example from viruses.",
          "Each stressor has a specific receptor kinase: **GCN2, PKR, PERK, HRI**. {HL} These kinases act like receptors: they receive the signals from the different stressors and converge on activation (phosphorylation) of the ~~eIF2~~ molecule."
        ]},
        {t:"table", title:"Table No. 2 · Receptor Kinases", head:["Receptor kinase","Responds to","Description"], rows:[
          ["~~PERK~~","**ER stress**","Responsible for sensing misfolded proteins"],
          ["~~GCN2~~","**Amino acid deprivation**","“Most ancient kinase”; senses amino acid scarcity and, in general, nutritional deprivation"],
          ["~~PKR~~","**Viral dsRNA**","Senses infectious organisms, particularly viral dsRNA"],
          ["~~HRI~~","**Heme deprivation and oxidative stress**","Senses low levels of heme or iron content in erythroid precursors"]
        ], caption:"PERK is shared by the ISR and the UPR."},
        {t:"flow", label:"Diagram 2", title:"ISR from stressor to ATF4", nodes:[
          {t:"Stressor sensed", sub:"GCN2, PKR, PERK or HRI"},
          {t:"eIF2 phosphorylated", sub:"Normally eIF2 + Met-tRNA + GTP = ternary complex, essential to start protein production"},
          {t:"eIF2B inhibited", sub:"General protein translation attenuated"},
          {t:"ATF4 translated", sub:"Preferential upregulation of stress-response proteins"}
        ]},
        {t:"list", items:[
          "Without stress, ~~eIF2~~ (as the trans puts it, “eukaryotic transcription initiation factor 2”; see the note below) leads to general translation of proteins, the last step of gene expression. eIF2 + Met-tRNA + GTP = **ternary complex**, essential for the cell to start producing proteins.",
          "Once eIF2 is phosphorylated after signals sensed by the kinases, its function changes: **phosphorylated eIF2 inhibits eIF2B**, which attenuates or inhibits general protein translation.",
          "It is a **two-way process** {OT}: it mutes general protein translation while preferentially upregulating the translation of certain proteins."
        ]},
        {t:"note", label:"AI suggests", text:"The trans expands eIF2 as “eukaryotic transcription initiation factor 2”. Its own description (ternary complex with Met-tRNA and GTP, starting protein production) is translation, so the name is **eukaryotic translation initiation factor 2**."},
        {t:"head", text:"ATF4: the master regulator", lvl:2},
        {t:"list", items:[
          "**ATF4 is preferentially translated** {HL}: once the kinases encounter stress signals, there is increased production of ATF4 protein.",
          "Significance: ATF4 is a **master regulator for adaptation**; it has a role in the stress response so the cell adapts, affects different tissues and organs so they adapt to the stressor, and governs gene programs that promote cell repair and survival.",
          "Function: preferentially translated because of its important function in controlling gene expression {HL}. It increases antioxidants and can activate the unfolded protein response, another way the cell adapts; it is a common molecule in both ISR and UPR (PERK); it upregulates signals to initiate autophagy and the UPR; and it repairs genes via antioxidant mechanisms."
        ]},
        {t:"head", text:"Importance and activation of the ISR", lvl:2},
        {t:"figure", slot:"m2.2-f5", label:"Figure No. 5", caption:"ISR funnel diagram and seesaw paradox.", describes:"A funnel collects the four stressors into eIF2 phosphorylation; a seesaw shows the balance between general translation attenuation and selective upregulation of stress-response proteins."},
        {t:"list", items:[
          "A fine balance must be maintained between general protein translation **attenuation** and the selective **upregulation** of stress-response proteins.",
          "Excessive attenuation results in insufficient protein synthesis, impairing normal cellular maintenance and function.",
          "The **duration** of stress is critical: the stressor should be eliminated as early as possible to prevent prolonged activation of the ISR.",
          "The ISR is a ==double-edged sword==: protective in the early phase of stress, but prolonged or chronic activation becomes detrimental, contributing to cellular dysfunction and death."
        ]},
        {t:"figure", slot:"m2.2-f6", label:"Figure No. 6", caption:"ISR in metabolic adaptation. {OT}", describes:"A metabolic map in which the genes upregulated by ATF4 are shown in red: PHGDH, PSAT1 and PSPH (serine synthesis), SHMT and MTHFD2 (one-carbon metabolism) and CTH, which converts cystathionine to cysteine for glutathione."},
        {t:"list", items:[
          "The genes in red are those **upregulated by ATF4**; they have corresponding proteins, particularly enzymes.",
          "One of the most common and most important synthesized antioxidants is **glutathione**, the “master antioxidant”, because many processes of oxidative stress are countered by it.",
          "This is a transduction pathway, a cascade in which ATF4 is preferentially translated because of stress and produces other proteins, particularly enzymes, that ultimately help produce glutathione. This is the connection of ATF4 with antioxidants.",
          "ATF4 controls the enzymes ~~PHGDH~~, ~~PSAT1~~, ~~PSPH~~, ~~MTHFD2~~, ~~Shmt~~ and ~~CTH~~, induced by the ISR especially when ATF4 levels are high.",
          "Importance of **CTH**: it converts cystathionine to **cysteine**, a precursor of glutathione, which controls reactive oxygen scavenging. Glutathione neutralizes **reactive oxygen species**."
        ]},
        {t:"note", label:"Doc said", text:"Trivia: you do not need to take glutathione unless you have a deficiency, because it is recycled after being reduced. A deficiency can follow toxicity from ingesting certain chemicals, which depletes coenzymes important for glutathione synthesis."},
        {t:"head", text:"Unfolded Protein Response (UPR)"},
        {t:"figrow", figs:[
          {slot:"m2.2-f7", label:"Figure No. 7", caption:"Unfolded protein response (UPR).", describes:"Misfolded proteins accumulate in the ER lumen; the sensors IRE1, PERK and ATF6 in the ER membrane signal to reduce translation and increase chaperones and degradation."},
          {slot:"m2.2-f8", label:"Figure No. 8", caption:"Sensor proteins in the UPR.", describes:"At rest BiP sits on the sensors; when unfolded proteins rise, BiP leaves to bind them and the freed sensors oligomerize and signal."}
        ]},
        {t:"list", items:[
          "The **ER** functions as a factory for proteins. **Chaperones** normally help in proper protein folding; when the demand for folding exceeds capacity, the result is **ER stress**.",
          "Like the ISR, the UPR has sensors: **IRE1, PERK and ATF6**. PERK senses ER stress.",
          "During ER stress, unfolded proteins increase, and dimerization and oligomerization of the sensor proteins increase **BiP**.",
          "At rest, BiP is attached to a sensor (IRE1 or PERK). As unfolded proteins rise in the ER lumen, BiP dissociates from the sensors to bind and guide the unfolded proteins; the sensors then polymerize to induce more BiP.",
          "**The trigger**: when demand for protein folding exceeds the ER's capacity (due to mutations, viral infections or metabolic alterations), misfolded proteins accumulate."
        ]},
        {t:"table", head:["Feature","Mild ER stress: adaptive UPR {MK}","Severe ER stress: terminal UPR {MK}"], rows:[
          ["Situation","Stress is manageable; the cell attempts to save itself","Accumulation of misfolded proteins is massive or persistent and can no longer be corrected"],
          ["Responses (key)","Increased synthesis of **chaperones** to help proteins fold; attenuation of general protein synthesis (as in the ISR, also through PERK); increased protein degradation via the **ubiquitin-proteasome pathway**","Activation of **BH3-only proteins**, related to apoptosis; activation of **caspases** (executioners of cell death)"],
          ["Outcome","The load is reduced and the cell survives","The cell dies"]
        ], caption:"When both the ISR and the UPR are overwhelmed, the result is cell death."},
        {t:"figure", slot:"m2.2-f9", label:"Figure No. 9", caption:"UPR and ER stress.", describes:"Misfolded proteins in the ER trigger the UPR; mild stress gives an adaptive response and survival, while severe stress activates BH3-only proteins and caspases and the cell dies by apoptosis."},
        {t:"figure", slot:"m2.2-f10", label:"Figure No. 10", caption:"Selected examples of diseases caused by misfolding of proteins. {MK}", describes:"A Robbins table of six diseases with the affected protein and pathogenesis. It is typed out below."},
        {t:"table", fromFig:"Figure No. 10", title:"Diseases caused by misfolding of proteins {MK}", head:["Disease","Affected protein","Pathogenesis"], rows:[
          ["**Cystic fibrosis**","CFTR","Loss of CFTR leads to defects in chloride transport"],
          ["**Familial hypercholesterolemia**","LDL receptor","Loss of LDL receptor leads to hypercholesterolemia"],
          ["**Tay-Sachs disease**","Hexosaminidase β subunit","Lack of the lysosomal enzyme leads to storage of GM2 gangliosides in neurons"],
          ["**α1-antitrypsin deficiency**","α1-antitrypsin","Storage of nonfunctional protein in hepatocytes causes apoptosis; absence of enzymatic activity in lungs causes destruction of elastic tissue, giving rise to emphysema"],
          ["**Creutzfeldt-Jakob disease**","Prions","Abnormal folding of PrPsc causes neuronal cell death"],
          ["**Alzheimer disease**","Aβ peptide","Abnormal folding of Aβ peptides causes aggregation within neurons and apoptosis"]
        ]},
        {t:"prose", text:"**Prions** in CJD are very resistant to protein degradation and are commonly seen in the brain, so conventional drugs have difficulty reaching them because of the **blood-brain barrier**."},
        {t:"figtext", side:"right", fig:{slot:"m2.2-f11", label:"Figure No. 11", caption:"Stress magnitude and time on cell survival and death. {MK}", describes:"A stress stimulus triggers the ER stress response; as stress magnitude and time increase, the balance tips from pro-survival to pro-death, and survival and death inhibit each other."},
          head:"Magnitude and time decide the outcome {MK}",
          paras:["**Mild and short** stress → the cell survives.","**Severe and prolonged** stress → the cell likely dies."]},
        {t:"head", text:"Autophagy"},
        {t:"figure", slot:"m2.2-f12", label:"Figure No. 12", caption:"Autophagy.", describes:"Nutrient deprivation triggers initiation and nucleation of an isolation membrane (phagophore), elongation around cytoplasmic organelles with lipidated LC3, maturation into an autophagosome, fusion with a lysosome, degradation, and recycling of metabolites."},
        {t:"prose", text:"**Autophagy** is a process in which ==a cell eats its own contents== by delivering cytoplasmic materials to the lysosome for degradation. {MK} After stress, mitochondria and ribosomes have membrane defects; the cell initiates formation of autophagosomes until they enclose these into vesicles (the trans calls them phagosomes)."},
        {t:"flow", label:"Diagram 3", title:"Steps of autophagy {BK}", nodes:[
          {t:"Nucleation: phagophore", sub:"An isolation membrane forms; believed to come from the ER, though the plasma membrane and mitochondria may contribute"},
          {t:"Autophagosome", sub:"A vesicle forms from the isolation membrane, sequestering intracellular organelles and cytosolic structures"},
          {t:"Fusion with lysosomes", sub:"Maturation delivers digestive enzymes that degrade the contents"}
        ]},
        {t:"prose", text:"**PE-lipidated LC3** is increased during autophagy and is therefore a useful marker for identifying cells in which autophagy is occurring; it pertains to the formation of autophagosomes."},
        {t:"note", label:"Links to", text:"M1 Cellular Housekeeping: LC3 and the lysosomal route were introduced there (Figure No. 11 of M1)."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does phosphorylating eIF2 both stop and start protein synthesis? 2. Why does ATF4 protect against oxidative stress? 3. Why does a persistent UPR kill the cell it was meant to save?", answer:"1. Phosphorylated eIF2 inhibits eIF2B, so general translation is muted, but stress-response mRNAs such as ATF4 are preferentially translated. 2. ATF4 induces enzymes (including CTH) that produce cysteine and then glutathione, which neutralizes reactive oxygen species. 3. When misfolded proteins are massive or persistent, the terminal UPR activates BH3-only proteins and caspases, sending the cell into apoptosis."}
      ]
    },
    {
      id: "m2.2-s4",
      title: "IV. Progression of Cell Injury",
      blocks: [
        {t:"figure", slot:"m2.2-f13", label:"Figure No. 13", caption:"Cell response from ischemia.", describes:"Ischemia decreases O2 to tissue and ATP production. Decreased Na+/K+ ATPase activity gives bleb formation, ER swelling, detachment of ribosomes, nuclear alterations and myelin figures; increased anaerobic glycolysis gives decreased pH, clumping of nuclear chromatin and decreased glycogen; both lead to decreased protein synthesis and fatty change."},
        {t:"list", items:[
          "**Ischemia** is the most common form of cell injury.",
          "The most common cause of **hypoxia** is ischemia, a blockage of blood flow; but ==not all hypoxia is due to ischemia==."
        ]},
        {t:"table", title:"Table No. 3 · Ischemia vs. Hypoxia", head:["Feature","Ischemia","Hypoxia"], rows:[
          ["Nature (key)","Mechanical or physical","Molecular or chemical"],
          ["Definition","Restricted or blocked blood flow to a tissue or organ","Insufficient oxygen reaching the cells, regardless of blood flow"],
          ["Examples","Thrombus, atherosclerosis, vasoconstriction, embolism","Anemia, carbon monoxide poisoning, high altitude, lung or heart failure, hypovolemic shock, strenuous activity or exercise"]
        ]},
        {t:"head", text:"Reversible cell injury {OT}"},
        {t:"figrow", figs:[
          {slot:"m2.2-f14", label:"Figure No. 14", caption:"Light microscope: hydropic change (cellular swelling) in the PCT of the kidney, reversible cell injury.", describes:"Proximal tubule cells with pale, swollen, vacuolated cytoplasm."},
          {slot:"m2.2-f15", label:"Figure No. 15", caption:"Loss of microvilli in reversible cell injury: electron microscopy of a normal cell (A) and of reversible injury (B).", describes:"A: a tall brush border of microvilli. B: microvilli lost, cytoplasmic blebs, swollen organelles."}
        ]},
        {t:"list", items:[
          "**Bleb formation** is seen on electron microscopy (Figure No. 15).",
          "**ER swelling** is seen on light microscopy; in the liver it appears as granular or sandy cytoplasm (Figure No. 14).",
          "The cell can revert to its normal state or adapt as long as the time and severity of the injury are not too much for it to handle."
        ]},
        {t:"flow", label:"Diagram 4", title:"Hypoxia to hydropic swelling", nodes:[
          {t:"Hypoxia", sub:"The most common injury"},
          {t:"Decreased ATP", sub:"Less oxygen means less ATP"},
          {t:"Na+/K+ ATPase fails", sub:"ATP is needed to maintain the sodium gradient; anions and cations become imbalanced"},
          {t:"Water accumulates", sub:"Cell swelling (hydropic swelling) and bleb formation"}
        ]},
        {t:"prose", text:"**Cell swelling** or hydropic swelling is ==the first observable change during cell injury==. It occurs when water accumulates due to decreased sodium-potassium pump activity. Ultrastructurally, the visible changes include cell swelling and bleb formation. With less ATP there is less function of the **sodium-potassium ATPase** pump. If the injury is prolonged or too severe, the cell undergoes irreversible damage."},
        {t:"note", label:"AI suggests", text:"The trans lists ultrastructural changes as “cell swelling and blood formation”. The surrounding lines and Figure No. 13 make it **bleb formation**."},
        {t:"head", text:"Irreversible cell injury {OT}"},
        {t:"prose", text:"**Irreversible cell injury** is the constellation of processes that lead to cell death: the combination of severity and duration of injury that leads to cell death."},
        {t:"head", text:"Changes related to necrosis", lvl:2},
        {t:"flow", label:"Diagram 5", title:"Three nuclear changes, in order {OT}", nodes:[
          {t:"Pyknosis", sub:"Shrinkage and increased basophilia of the nucleus due to chromatin condensation"},
          {t:"Karyorrhexis", sub:"Fragmentation of the pyknotic nucleus into smaller pieces"},
          {t:"Karyolysis", sub:"Dissolution or fading of the nucleus due to enzymatic degradation of DNA"}
        ]},
        {t:"prose", text:"Sequence: **Pyknosis → Karyorrhexis → Karyolysis**. {OT}"},
        {t:"figtext", side:"right", fig:{slot:"m2.2-f16", label:"Figure No. 16", caption:"Myelin figure under electron microscope.", describes:"Concentric whorls of membrane (lamellated phospholipid) inside a necrotic cell."},
          head:"Myelin figures",
          paras:["**Myelin figures** are whorled, lamellated masses of phospholipids formed from damaged cellular and organelle membranes during necrosis.","They may be phagocytosed by other cells or degraded into fatty acids, sometimes leading to **dystrophic calcification**."]},
        {t:"note", label:"Links to", text:"M2.1 Pathologic Calcification: dystrophic calcification forms in exactly these necrotic areas."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is cell swelling the first change in hypoxic injury? 2. Why can a patient with anemia be hypoxic without ischemia? 3. Why does the nucleus go through pyknosis before karyolysis?", answer:"1. Less oxygen means less ATP, the Na+/K+ ATPase slows, sodium and water enter, and the cell swells. 2. Hypoxia is insufficient oxygen reaching cells regardless of blood flow; flow is normal in anemia but the blood carries too little oxygen. 3. Chromatin first condenses (pyknosis), the condensed nucleus fragments (karyorrhexis), and finally enzymes degrade the DNA so the nucleus fades (karyolysis)."}
      ]
    },
    {
      id: "m2.2-s5",
      title: "V. Cell Death: History, Types and Necrosis versus Apoptosis",
      blocks: [
        {t:"head", text:"History"},
        {t:"figure", slot:"m2.2-f17", label:"Figure No. 17", caption:"Timeline of different modes of cell death.", describes:"A timeline from the 1800s to 2022: observation of cell death, programmed cell death and lysosomal cell death in the 1960s, “apoptosis” defined in 1972, then autophagic cell death, mitoptosis, paraptosis, pyroptosis, NETosis, necroptosis, entosis, parthanatos, methuosis, ferroptosis, autosis, alkaliptosis, oxeiptosis, erebosis and cuproptosis in 2022."},
        {t:"list", items:[
          "**1960s**: researchers had already been studying apoptosis as early as the 1960s, though the process had been recognized even earlier. It was first described simply as a form of programmed cell death; the term apoptosis had not yet been coined.",
          "**20th and 21st century**: from the late 20th century into the 21st, scientists discovered many additional mechanisms of cell death; because the number of pathways kept increasing, many were given unique and sometimes unusual names.",
          "**NCCD**: to standardize the terminology, scientists established the **Nomenclature Committee on Cell Death (NCCD)**, which classifies and defines forms of cell death by their molecular mechanisms.",
          "Recognized types today include necrosis, apoptosis, necroptosis, pyroptosis, ferroptosis and several others; the classification now extends well beyond the traditional distinction between necrosis and apoptosis."
        ]},
        {t:"figure", slot:"m2.2-f18", label:"Figure No. 18", caption:"Complexity of cell death.", describes:"A wheel: accidental cell death on one side and regulated (programmed) cell death on the other, with segments for necroptosis, ferroptosis, pyroptosis, parthanatos, entotic, NETotic, immunogenic and lysosome-dependent cell death, autophagy-dependent cell death, intrinsic and extrinsic apoptosis, anoikis and mitochondrial permeability transition-driven necrosis; non-lethal processes (senescence, mitotic catastrophe, terminal differentiation) and unclassified forms sit outside."},
        {t:"head", text:"Major types of cell death and cell death-related diseases"},
        {t:"note", label:"Source note", text:"Table No. 4 and Table No. 5 were skipped by Doc ({OT}). Table No. 4's inhibitor column is long and is kept as images (Table No. 4, parts 1 to 4) rather than typed out; the type, morphology and key regulators are typed below. In the trans, RCD = regulated cell death, ACE = angiotensin-converting enzyme and GSDMD = gasdermin D."},
        {t:"table", title:"Table No. 4 · Major Types of Cell Death (skipped by Doc) {OT}", head:["Class · type","Morphologic features","Key regulator molecules"], rows:[
          ["## Non-RCD"],
          ["**Necrosis**","Cell swelling, plasma membrane rupture, loss of organelles","None listed"],
          ["## RCD: apoptotic"],
          ["**Apoptosis** (anoikis)","Cell shrinkage, nuclear condensation, apoptotic body fragmentation, nuclear membrane rupture, plasma membrane blebbing, loss of positional organization of organelles","Death receptors and their ligands, Bax, Bak, Bcl-2, AIF, caspase-3, -8, -9, TP53"],
          ["## RCD: autophagic and vacuole-presenting"],
          ["**Autophagic cell death** (autosis)","Vacuolization, plasma membrane blebbing, organelle enlargement, depletion of cytoplasmic organelles","AMPK, mTOR, ULK1, PI3KIII, BECN1, ATGs, LC3, Na+/K+-ATPase"],
          ["**Entosis**","Cell-in-cell structure","RhoA, ROCKI/II, E-cadherin, α-catenin, actomyosin, LC3, ATGs"],
          ["**Methuosis**","Large fluid-filled single-membrane vacuoles, cell swelling, plasma membrane rupture","Ras, Rac1, Arf6, LAMP1, Rab7"],
          ["**Paraptosis**","Large fluid-filled single-membrane vacuoles, dilation of the ER or mitochondria","mHCX, mNCX, MCU, VDAC, RyR, IP3R, SERCA, MAPKs"],
          ["## RCD: mitochondria-dependent"],
          ["**Mitoptosis**","Mitochondria disappearance, decomposition of the mitochondrial reticulum into small spherical organelles","Bax, Bak, TIMM8a (DDP), Drp1"],
          ["**Parthanatos**","Chromatin condensation, large DNA fragments, no apoptotic bodies or small DNA fragments, loss of membrane integrity, no cell swelling","PARP, AIF"],
          ["## RCD: metal-dependent"],
          ["**Ferroptosis**","Small mitochondria, fewer mitochondrial cristae, elevated mitochondrial membrane density, increased mitochondrial membrane rupture","System Xc-, GPX4, lipid ROS"],
          ["**Cuproptosis**","Mitochondrial shrinkage","SLC31A1, ATP7B, FDX1"],
          ["## RCD: immunogenic"],
          ["**Necroptosis**","Cell swelling, plasma membrane rupture, moderate chromatin condensation","Death receptors, TLRs, TCR, RIPKs, MLKL"],
          ["**Lysosomal cell death**","Lysosomal and plasma membrane rupture","Cathepsins, STAT3, TP53, NF-κB, MCOLN1"],
          ["**Pyroptosis**","No cell swelling, plasma membrane rupture, bubbling, moderate chromatin condensation and fragmentation","NLRs, ALRs, caspase-1, caspase-11, GSDMD"],
          ["**NETosis**","Plasma membrane rupture, nuclear membrane collapse, chromatin fiber release","NOX4, PADI4"],
          ["## Other"],
          ["**Alkaliptosis**","Necroptosis-like morphology","NF-κB, IKBKB, CA9"],
          ["**Oxeiptosis**","Apoptosis-like morphology","KEAP1, PGAM5, AIFM1"],
          ["**Erebosis**","Loss of proteins, organelles and nuclear contents; ACE accumulation; shortened microvilli; fragmented nuclei","Unknown"]
        ]},
        {t:"figrow", figs:[
          {slot:"m2.2-t4a", label:"Table No. 4 (part 1)", caption:"Major types of cell death, with inhibitors (targets): necrosis and apoptosis.", describes:"The trans's own table with the inhibitor column; apoptosis inhibitors are caspase inhibitors such as Z-VAD-FMK, emricasan and Q-VD-OPh."},
          {slot:"m2.2-t4b", label:"Table No. 4 (part 2)", caption:"Inhibitors for autophagic cell death, entosis, methuosis and paraptosis.", describes:"Chloroquine, bafilomycin A1, 3-methyladenine and wortmannin for autophagy; C3-toxin, Y-27632 and blebbistatin for entosis; others as listed."}
        ]},
        {t:"figrow", figs:[
          {slot:"m2.2-t4c", label:"Table No. 4 (part 3)", caption:"Inhibitors for mitoptosis, parthanatos, ferroptosis and cuproptosis.", describes:"Ferroptosis inhibitors include deferoxamine, ferrostatin-1, liproxstatin-1, vitamin E and selenium (GPX4); cuproptosis is blocked by copper chelation."},
          {slot:"m2.2-t4d", label:"Table No. 4 (part 4)", caption:"Inhibitors for necroptosis, lysosomal cell death, pyroptosis, NETosis and the other forms, with the abbreviation key.", describes:"Disulfiram is listed for pyroptosis (GSDMD); the key below defines RCD, ACE and GSDMD."}
        ]},
        {t:"table", title:"Table No. 5 · List of cell death-related diseases (skipped by Doc) {OT}", head:["Type","Disease(s)"], rows:[
          ["Necrosis","Inflammation and damage to surrounding tissues"],
          ["Apoptosis (deficient)","Cancer, autoimmune disorders and viral infections"],
          ["Apoptosis (excessive)","Ischemic heart disease, stroke, neurodegenerative diseases, sepsis and multiple organ dysfunction syndrome"],
          ["Autophagic cell death","Cancer, neurodegeneration, ischemic injury and heart disease"],
          ["Autosis","Severe liver disease"],
          ["Entosis","Cancer"],
          ["Methuosis","Cancer"],
          ["Mitoptosis","Mitochondrion-associated human diseases"],
          ["Pyroptosis","Infectious diseases, autoimmune disorders, cancer and neurodegenerative diseases"],
          ["NETosis","Inflammatory and autoimmune disease"],
          ["Necroptosis","Neurodegenerative diseases, viral infections, ischemic injury and cancer"],
          ["Parthanatos","Smoke-related lung diseases, macular degeneration, Parkinson's disease and oxidative stress-related hearing disorders"],
          ["Ferroptosis","Acute kidney injury, cancer, cardiovascular disorders, neurodegenerative conditions and hepatic diseases"],
          ["Cuproptosis","**Wilson's disease**"],
          ["Oxeiptosis","Allergies, autoimmunity, allograft rejection, cancer and infection with pathogens"]
        ]},
        {t:"head", text:"Necrosis versus apoptosis"},
        {t:"table", title:"Table No. 6 · Features of Necrosis and Apoptosis", head:["Feature","Necrosis","Apoptosis"], rows:[
          ["Cell size","Enlarged (**swelling**)","Reduced (**shrinkage**)"],
          ["Nucleus","Pyknosis, karyorrhexis, karyolysis","Fragmentation into nucleosome-size fragments"],
          ["Plasma membrane (key)","**Disrupted**","**Intact**; altered structure, especially orientation of lipids"],
          ["Cellular contents","Enzymatic digestion; may leak out of the cell","Intact; may be released in apoptotic bodies"],
          ["Adjacent inflammation","Frequent","No"],
          ["Physiologic or pathologic role","Usually pathologic (culmination of irreversible cell injury)","Often physiologic, a means of eliminating unwanted cells; may be pathologic after some forms of cell injury, especially DNA damage"]
        ], caption:"The intact plasma membrane in apoptosis is why there is no inflammation."},
        {t:"list", items:[
          "**Plasma membrane and contents**: in necrosis the membrane is disrupted and contents, including digestive enzymes, leak into the interstitium; these enzymes destroy tissue and drive the inflammatory reaction (redness and other signs). In apoptosis the contents stay inside membrane-bound apoptotic bodies, cleared by phagocytes without provoking inflammation.",
          "**Physiologic apoptosis**: one major role is in embryonic development, removing unnecessary cells to shape structures. **Syndactyly**: digits are first joined by interdigital webbing that apoptosis removes; failure gives fused digits. **Thymic involution**: after puberty the thymus shrinks and is replaced by fat, since mature T cells have migrated to secondary lymphoid organs and apoptosis removes unneeded thymic tissue.",
          "Apoptosis is usually physiologic but can be pathologic, as when it is intentionally induced by **chemotherapeutic drugs** to eliminate abnormal or cancerous cells."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does necrosis cause inflammation but apoptosis does not? 2. Why does failed apoptosis produce syndactyly?", answer:"1. In necrosis the plasma membrane ruptures and digestive enzymes and contents leak, injuring tissue and recruiting inflammation; in apoptosis the membrane stays intact and contents are packaged in apoptotic bodies that phagocytes clear quietly. 2. The interdigital webbing is normally removed by apoptosis; without it the digits stay fused."}
      ]
    },
    {
      id: "m2.2-s6",
      title: "VI. Necrosis and Its Patterns",
      blocks: [
        {t:"prose", text:"**Necrosis** is a pathologic process that follows severe injury: ==“accidental, unplanned, unprogrammed” cell death==. It is characterized by denaturation of cellular proteins, leakage of cellular contents through damaged membranes, local inflammation, and enzymatic digestion of the lethally injured cell."},
        {t:"figrow", figs:[
          {slot:"m2.2-f19", label:"Figure No. 19", caption:"Roadmap of a cell that undergoes injury (AI-restored image).", describes:"Causes of cell injury on the left; a normal cell at top, a reversibly injured cell in the middle (swelling, blebs, myelin figures, clumped chromatin) that can recover, and an irreversibly injured cell below (ruptured membranes, large densities in mitochondria, pyknosis, karyorrhexis, karyolysis)."},
          {slot:"m2.2-f20", label:"Figure No. 20", caption:"Reversible vs irreversible cell injury (AI-restored image).", describes:"Decreased oxidative phosphorylation and ATP leads to failure of the Na+ pump, anaerobic glycolysis and detachment of ribosomes (reversible); past the dashed line, influx of Ca2+ activates phospholipases, proteases, endonucleases and ATPases, giving membrane damage, lysosomal rupture and nuclear changes (irreversible)."}
        ]},
        {t:"figure", slot:"m2.2-f21", label:"Figure No. 21", caption:"Morphologic changes in cell injury (necrosis).", describes:"A necrotic cell with ruptured membranes, swollen organelles, myelin figures and a fading nucleus, surrounded by inflammatory cells."},
        {t:"table", title:"Table No. 7 · Features of Necrosis", head:["Feature","Necrosis"], rows:[
          ["Cell size","Enlarged (swelling)"],
          ["Nucleus","Pyknosis, karyorrhexis, karyolysis"],
          ["Plasma membrane","Disrupted"],
          ["Cellular contents","Enzymatic digestion; may leak out of the cell"],
          ["Adjacent inflammation","Frequent"],
          ["Physiologic or pathologic role","Usually pathologic (culmination of irreversible cell injury)"]
        ]},
        {t:"figure", slot:"m2.2-f22", label:"Figure No. 22", caption:"Morphologic changes in reversible cell injury and necrosis.", describes:"(A) Normal kidney tubules with viable epithelial cells. (B) Early (reversible) ischemic injury: surface blebs, increased eosinophilia of cytoplasm, loss of microvilli and swelling of occasional cells. (C) Necrosis (irreversible injury): loss of nuclei, fragmentation of cells and leakage of contents."},
        {t:"head", text:"Patterns of necrosis"},
        {t:"table", head:["Pattern","Mechanism","Look","Example"], rows:[
          ["**Coagulative**","**Protein denaturation**; the injury denatures structural proteins and enzymes, blocking proteolysis of dead cells {BK}","Most common type; architecture of dead tissue preserved for at least some days; firm texture; intensely eosinophilic cells with indistinct or reddish nuclei may persist for days or weeks {BK}; the area becomes paler than the rest of the tissue {OT}","Infarction of all solid organs ==except the CNS=="],
          ["**Liquefactive**","**Enzymatic action**; microbes stimulate accumulation of leukocytes and liberation of their enzymes {BK}","Dead cells digested into a liquid, viscous mass; often creamy yellow from leukocytes (pus)","Focal bacterial or occasionally fungal infections; necrosis in the CNS (particular to the CNS {OT})"],
          ["**Caseous**","Collection of fragmented or lysed cells","“Cheese-like”; a **granuloma**: lysed cells and amorphous granular debris enclosed within a distinctive collection of macrophages called **epithelioid cells**","Not pathognomonic of TB"],
          ["**Fat**","Lipases split triglyceride esters into FFA, which combine with calcium (**fat saponification**)","Grossly visible chalky-white areas","Acute pancreatitis; injury to the breast, abdomen and buttocks"],
          ["**Fibrinoid**","Immune reactions involving blood vessels (vasculitis): antigen-antibody complexes and fibrin leaked out of vessels","Bright pink amorphous material on H&E","PAN, malignant hypertension, acute RF, Libman-Sacks endocarditis"]
        ], caption:"Coagulative everywhere solid except the brain; liquefactive in the brain and in abscesses."},
        {t:"figrow", figs:[
          {slot:"m2.2-f23", label:"Figure No. 23", caption:"Coagulative necrosis.", describes:"A pale wedge-shaped infarct and, microscopically, eosinophilic cells that keep their outlines but have lost nuclei."},
          {slot:"m2.2-f24", label:"Figure No. 24", caption:"Liquefactive necrosis.", describes:"A cavity filled with liquefied debris and neutrophils."}
        ]},
        {t:"head", text:"Gangrenous necrosis", lvl:2},
        {t:"prose", text:"**Gangrenous necrosis** is not a specific histopathologic pattern, but the term is common in clinical practice. It is usually applied to a limb, generally the lower leg, that has lost its blood supply and undergone necrosis (typically coagulative) involving multiple tissue planes. {BK}"},
        {t:"table", head:["Feature","Dry gangrene","Wet gangrene"], rows:[
          ["Underlying pattern (key)","**Coagulative**","**Liquefactive**"],
          ["Usual cause","Loss of blood supply","Infection"],
          ["Example in Figure No. 25","Frostbite in the lower extremity","Diabetic foot"]
        ]},
        {t:"figure", slot:"m2.2-f25", label:"Figure No. 25", caption:"Gangrenous necrosis: dry (frostbite in the lower extremity, left) and wet (diabetic foot, right).", describes:"Left: black, shrivelled, dry toes. Right: a swollen, discolored, moist diabetic foot."},
        {t:"head", text:"Caseous necrosis", lvl:2},
        {t:"figure", slot:"m2.2-f26", label:"Figure No. 26", caption:"Caseous necrosis.", describes:"Gross cheesy white material in a lymph node, and a granuloma with central amorphous debris rimmed by epithelioid macrophages."},
        {t:"head", text:"Fat necrosis", lvl:2},
        {t:"prose", text:"**Fat necrosis** refers to focal areas of fat destruction, typically from the release of activated pancreatic lipases into the substance of the pancreas and the peritoneal cavity, in the calamitous abdominal emergency known as **acute pancreatitis**. {OT}"},
        {t:"flow", label:"Diagram 6", title:"Pathophysiology of fat necrosis {OT}", nodes:[
          {t:"Acinar cells damaged", sub:"Release pancreatic enzymes"},
          {t:"Fat cell membranes liquefied", sub:"Enzymes liquefy membranes of peritoneal fat cells"},
          {t:"Triglycerides released", sub:"Triglyceride esters leave the fat cells"},
          {t:"Lipases split them", sub:"Pancreatic lipases break triglyceride esters into fatty acids"},
          {t:"Saponification", sub:"Fatty acids bind calcium"}
        ]},
        {t:"columns", head:["Gross findings {OT}","Microscopic findings {OT}"], cols:[["Chalky-white deposits in the peritoneum from calcium-fat complexes","Visible to surgeons and pathologists during examination"],["Shadowy outlines of necrotic fat cells","Basophilic calcium deposits","Inflammatory cell infiltration in the affected area"]]},
        {t:"figure", slot:"m2.2-f27", label:"Figure No. 27", caption:"Fat necrosis.", describes:"Chalky white flecks of saponified fat on the omentum and, microscopically, ghost outlines of fat cells with blue calcium deposits."},
        {t:"head", text:"Fibrinoid necrosis", lvl:2},
        {t:"list", items:[
          "A special form of vascular damage usually seen in immune reactions involving blood vessels. {OT}",
          "Secondary to antibody-antigen complex deposition within blood vessels; typically occurs when complexes of antigens and antibodies are deposited in the walls of arteries. {OT}",
          "Deposits of these immune complexes, together with plasma proteins that have leaked out of vessels, give a bright pink, amorphous appearance on H&E called “**fibrinoid**” (fibrin-like) by pathologists. {OT}"
        ]},
        {t:"figure", slot:"m2.2-f28", label:"Figure No. 28", caption:"Fibrinoid necrosis.", describes:"An artery whose wall is replaced by bright pink, smudgy fibrin-like material with surrounding inflammation."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a myocardial infarct keep its outline for days while a brain infarct liquefies? 2. Why is fat necrosis chalky white?", answer:"1. In coagulative necrosis the injury denatures both structural proteins and enzymes, so proteolysis is blocked and the architecture persists; the CNS undergoes liquefactive necrosis, where enzymatic action digests the tissue. 2. Lipases release fatty acids that combine with calcium (saponification), forming chalky-white calcium-fat complexes."}
      ]
    },
    {
      id: "m2.2-s7",
      title: "VII. Apoptosis",
      blocks: [
        {t:"prose", text:"**Apoptosis** is ==programmed cell death==: a pathway induced by a tightly regulated suicide program that activates intrinsic enzymes which degrade the cell. Its mechanism is **activation of caspases**. Two distinct pathways converge on caspase activation: the **intrinsic (mitochondrial)** pathway and the **extrinsic (death receptor-initiated)** pathway."},
        {t:"figrow", figs:[
          {slot:"m2.2-f29", label:"Figure No. 29", caption:"Apoptosis.", describes:"A normal cell shrinks, its chromatin condenses, the membrane blebs, the cell breaks into apoptotic bodies, and phagocytes engulf them."},
          {slot:"m2.2-f30", label:"Figure No. 30", caption:"Features of necrosis and apoptosis.", describes:"Side by side: a swollen necrotic cell leaking contents with inflammation, and a shrunken apoptotic cell fragmenting into apoptotic bodies without inflammation."}
        ]},
        {t:"head", text:"The BCL2 family"},
        {t:"table", head:["Feature","Pro-apoptotic {OT}","Anti-apoptotic {OT}","BH3-only initiators {OT}"], rows:[
          ["Members","**BAX** and **BAK** (prototypes)","**BCL2**, **BCL-XL**, **MCL1**","**BAD, BIM, BID, Puma, Noxa**"],
          ["Domains (key)","BH1-BH3","BH1-BH4","Only BH3 (the 3rd of the 4 BH domains)"],
          ["Location or regulation","Oligomerize in the outer mitochondrial membrane on activation","Outer mitochondrial membrane, cytosol, ER membrane","Produced only on demand; activity modulated by cellular stress and damage sensors"],
          ["Function","Increase membrane permeability, likely forming a channel in the outer mitochondrial membrane; allow cytochrome c leakage from the intermembranous space; promote cell death; inhibit anti-apoptotic molecules","Maintain outer mitochondrial membrane impermeability; prevent leakage of cytochrome c and other death-inducing proteins into the cytosol; prevent accidental cell death","When upregulated and activated, initiate apoptosis"]
        ], caption:"BH3-only proteins tip the balance by blocking BCL2 and freeing BAX and BAK."},
        {t:"note", label:"Source note", text:"The trans notes that the exact mechanism of membrane permeabilization by BAX and BAK is not fully established."},
        {t:"figure", slot:"m2.2-f31", label:"Figure No. 31", caption:"Pro-apoptotic molecules and mechanisms of apoptosis.", describes:"BCL2 family members on the mitochondrion: BCL2 and BCL-XL holding the membrane closed, BH3-only sensors activated by stress, and BAX/BAK channels releasing cytochrome c."},
        {t:"head", text:"Mechanisms of apoptosis {OT}"},
        {t:"list", items:[
          "Apoptosis relies heavily on the activation of **caspases**: proteases with **cysteine** in the active site that cleave proteins after **aspartic** residues, and exist as inactive proenzymes that require enzymatic cleavage for activation.",
          "==Active caspases = marker of apoptosis==. {MK}",
          "Phases: the **initiation phase**, in which some caspases are activated and trigger a cascade of other caspases; and the **execution phase**, governed by the balance between pro-apoptotic and anti-apoptotic protein activity.",
          "Pathways to caspase activation: the mitochondrial pathway and the death receptor pathway. They intersect but are generally induced under different conditions, involve different initiators, and have distinct physiological and pathological roles."
        ]},
        {t:"head", text:"Mitochondrial (intrinsic) pathway"},
        {t:"flow", label:"Diagram 7", title:"Intrinsic pathway, step by step", nodes:[
          {t:"Stress", sub:"DNA damage, oxidative stress, protein misfolding, lack of growth factors"},
          {t:"BH3-only sensors", sub:"Neutralize BCL2, freeing BAX and BAK"},
          {t:"BAX/BAK pore", sub:"Oligomerize and permeabilize the outer mitochondrial membrane"},
          {t:"Cytochrome c out", sub:"With Smac/DIABLO, into the cytoplasm"},
          {t:"Apoptosome", sub:"Cytochrome c binds Apaf-1; the complex binds caspase-9"},
          {t:"Executioner caspases", sub:"Caspase-9 activates caspase-3 and -6"},
          {t:"Apoptosis", sub:"Nuclear fragmentation and the features of apoptosis"}
        ]},
        {t:"head", text:"Batch 2028: intrinsic pathway {OT}", lvl:2},
        {t:"list", items:[
          "The mitochondrial pathway is responsible for apoptosis in ==most physiologic and pathologic situations==.",
          "It is triggered by increased permeability of the outer mitochondrial membrane, releasing death-inducing pro-apoptotic proteins into the cytoplasm.",
          "The key organelle, the mitochondrion, stores **cytochrome c**, essential for oxidative phosphorylation and ATP production; release of cytochrome c and other pro-apoptotic proteins signals cell death.",
          "Control: anti-apoptotic proteins (BCL2, BCL-xL, MCL1) possess `4` BH domains, sit in the outer mitochondrial and ER membranes and keep the membrane impermeable; pro-apoptotic BAX and BAK (BH1-BH3) oligomerize on activation and allow cytochrome c release; BH3-only proteins are regulated by survival signals and stress and can inhibit BCL2 and activate BAX/BAK.",
          "Activation: when survival signals are present, BCL2 and BCL-xL block apoptosis. Cell stress or damage activates BH3-only proteins, which inhibit BCL2 and free BAX and BAK, giving mitochondrial outer membrane permeabilization and release of cytochrome c and **Smac/DIABLO**.",
          "**Apoptosome**: cytochrome c binds **Apaf-1** (apoptosis-activating factor-1) to form a multimeric complex that binds and activates **caspase-9** (initiator); active caspase-9 activates executioner caspases (e.g., caspase-3), which cleave target proteins, producing the morphologic and biochemical features of apoptosis.",
          "**Inhibitors of apoptosis proteins (IAPs)** normally block inappropriate caspase activation. Smac/DIABLO binds and neutralizes IAPs, permitting apoptosis; without IAP inhibition, the caspase cascade is blocked and the cell survives."
        ]},
        {t:"head", text:"Extrinsic (death receptor-initiated) pathway"},
        {t:"flow", label:"Diagram 8", title:"Extrinsic pathway, step by step", nodes:[
          {t:"FasL binds Fas", sub:"FasL on activated T cells that recognize virus-infected or tumor cells; Fas receptors trimerize"},
          {t:"FADD recruited", sub:"Cytoplasmic death domains bind Fas-associated death domain"},
          {t:"Caspase-8 activated", sub:"FADD binds procaspase-8 (or -10), which autocatalytically cleaves"},
          {t:"Caspase cascade", sub:"Executioner caspases 3 and 6"},
          {t:"Apoptosis", sub:"Nuclear fragmentation"}
        ]},
        {t:"list", items:[
          "External triggers: **Fas ligand (FasL)** and the **TNF receptor** cross-link, activating the death domain inside the cell, then pro-caspase 8 to caspase 8, then execution caspases (caspase 3, 6), then nuclear fragmentation.",
          "Batch 2028 {OT}: the pathway is initiated by engagement of plasma membrane **death receptors**, members of the **TNF receptor family** with a cytoplasmic **death domain** essential for delivering apoptotic signals. Examples: TNF receptor and Fas receptor (**CD95**).",
          "**FLIP** protein can inhibit apoptosis by binding procaspase-8 and preventing its activation."
        ]},
        {t:"table", head:["Feature","Intrinsic (mitochondrial)","Extrinsic (death receptor)"], rows:[
          ["Trigger","Internal stress: DNA damage, oxidative stress, misfolding, growth factor withdrawal","External ligands: FasL, TNF"],
          ["Initiator caspase (key)","**Caspase-9** (apoptosome)","**Caspase-8** (or -10)"],
          ["Adaptor or platform","Cytochrome c + Apaf-1","FADD"],
          ["Brake","BCL2, BCL-xL, MCL1; IAPs","FLIP"],
          ["Executioners","Caspase-3, -6","Caspase-3, -6"]
        ], caption:"Caspase-9 is intrinsic, caspase-8 is extrinsic; both end in caspase-3."},
        {t:"figrow", figs:[
          {slot:"m2.2-f32", label:"Figure No. 32", caption:"Summary of apoptosis pathways.", describes:"The intrinsic pathway (BH3 sensors, BAX/BAK, cytochrome c, apoptosome, caspase-9) and the extrinsic pathway (Fas/FasL, FADD, caspase-8) converging on executioner caspases and the morphology of apoptosis."},
          {slot:"m2.2-f33", label:"Figure No. 33", caption:"Morphologic changes in apoptosis.", describes:"Cell shrinkage, chromatin condensation, membrane blebbing and fragmentation into apoptotic bodies."}
        ]},
        {t:"head", text:"Execution phase of apoptosis {OT}"},
        {t:"list", items:[
          "The final common pathway where intrinsic and extrinsic pathways converge: a caspase cascade in which executioner caspases (**caspase-3, caspase-6**) dismantle the cell, rapidly and sequentially after initiator caspase activation, targeting multiple cellular components.",
          "**DNA degradation**: caspases activate a DNase by cleaving its inhibitor; the DNase enters the nucleus and cuts DNA into fragments.",
          "**Structural breakdown**: caspases degrade structural proteins of the nuclear matrix, causing nuclear fragmentation.",
          "**Apoptotic bodies**: the final morphologic changes are membrane blebbing and apoptotic body formation (mechanism still not fully understood)."
        ]},
        {t:"head", text:"Removal of dead cells: efferocytosis {OT}"},
        {t:"prose", text:"**Efferocytosis** is the phagocytosis of apoptotic cells. Its goal is efficient removal of apoptotic cells to prevent inflammation and tissue damage, and it reduces production of proinflammatory cytokines in macrophages."},
        {t:"prose", text:"Key steps in removal: formation of apoptotic bodies, the phosphatidylserine flip, secretion of soluble factors, coating with opsonins, and recognition and engulfment."},
        {t:"flow", label:"Diagram 9", title:"Key steps in removing apoptotic cells", nodes:[
          {t:"Apoptotic bodies", sub:"Membrane-bound “bite-sized” fragments prevent leakage of contents"},
          {t:"Phosphatidylserine flip", sub:"Moves from the inner to the outer leaflet: an “eat me” signal recognized by macrophage receptors"},
          {t:"Soluble factors", sub:"Apoptotic cells attract phagocytes; macrophage proteins bind apoptotic but not live cells"},
          {t:"Opsonins", sub:"Natural antibodies and complement proteins coat apoptotic bodies"},
          {t:"Engulfment", sub:"Macrophages recognize, bind, engulf and digest the fragments"}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does BCL2 overexpression keep damaged cells alive? 2. Why does Smac/DIABLO need to leave the mitochondrion for apoptosis to proceed? 3. Why does efferocytosis prevent inflammation?", answer:"1. BCL2 keeps the outer mitochondrial membrane impermeable, so cytochrome c cannot leak and the apoptosome never forms. 2. IAPs block caspases; Smac/DIABLO, released with cytochrome c, binds and neutralizes IAPs so the caspase cascade can run. 3. Contents stay inside apoptotic bodies, phosphatidylserine flags them for quiet removal, and efferocytosis reduces macrophage proinflammatory cytokines."},
        {t:"note", label:"Links to", text:"PATHO20 Neoplasia (later module): BCL2 overexpression and p53 loss let tumor cells escape apoptosis; PHARM20 anticancer drugs work by inducing it."}
      ]
    },
    {
      id: "m2.2-s8",
      title: "VIII. Other Regulated Cell Death",
      blocks: [
        {t:"table", head:["Feature","Necroptosis","Pyroptosis","Ferroptosis"], rows:[
          ["Core idea","Hybrid of necrosis and apoptosis {OT}: trigger similar to necrosis, inside the cell the mechanism resembles apoptosis","Lytic death with release of inflammatory mediators, including the fever-inducing cytokine **IL-1** (pyro = fever) {BK}","**Iron-dependent** death induced by lipid peroxidation"],
          ["Trigger","Ligation of **TNFR1** and proteins of RNA and DNA viruses","Cells infected by microbes","Excess intracellular iron or ROS overwhelms glutathione-dependent antioxidant defenses {BK}"],
          ["Key machinery (key)","Caspase-independent; **RIPK1-RIPK3** phosphorylate **MLKL**, which polymerizes into plasma membrane pores {MK}","Caspases cleave and activate the pore-forming **GSDMD** (gasdermin) {OT}, a channel through which interleukins leak","Unchecked membrane **lipid peroxidation** forms unstable fats in the membrane, damaging it {OT}"],
          ["Inflammation","Inflammatory: released contents evoke inflammation as in necrosis {OT}","Highly inflammatory","Not stated"]
        ], caption:"MLKL pores for necroptosis, gasdermin pores for pyroptosis, lipid peroxides for ferroptosis."},
        {t:"list", items:[
          "Necroptosis is **caspase independent** and depends on the RIPK1-RIPK3 complex.",
          "Necroptosis **morphologically resembles necrosis** {BK}: loss of ATP; swelling of the cell and organelles; generation of reactive oxygen species (ROS); release of lysosomal enzymes and ultimately rupture of the plasma membrane; tissue damage and inflammation.",
          "Necroptosis **mechanistically resembles apoptosis** {OT}: it is triggered by signal transduction pathways that culminate in cell death. {BK}"
        ]},
        {t:"figrow", figs:[
          {slot:"m2.2-f34", label:"Figure No. 34", caption:"Necroptosis.", describes:"TNFR1 ligation recruits RIPK1 and RIPK3; they phosphorylate MLKL, which polymerizes and punches pores in the plasma membrane."},
          {slot:"m2.2-f35", label:"Figure No. 35", caption:"Pyroptosis.", describes:"A microbe in the cell activates an inflammasome and caspase; cleaved gasdermin D forms pores, IL-1 leaks out and the cell lyses."},
          {slot:"m2.2-f36", label:"Figure No. 36", caption:"Ferroptosis.", describes:"Iron and ROS overwhelm GPX4 and glutathione; membrane lipids peroxidize and the cell dies."}
        ]},
        {t:"prose", text:"**PANoptosis** is crosstalk between the mechanisms of **pyroptosis, apoptosis and necroptosis**, facilitated by the formation of the **PANoptosome** (facilitated by the ~~ZBP1~~ protein)."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does necroptosis cause inflammation even though it is regulated? 2. Why does pyroptosis cause fever?", answer:"1. MLKL pores rupture the plasma membrane, so contents are released as in necrosis, evoking inflammation. 2. Gasdermin D pores release the fever-inducing cytokine IL-1 from the infected cell."},
        {t:"note", label:"Links to", text:"M3.1 Inflammation: IL-1 and the inflammasome return as mediators of fever and acute inflammation."}
      ]
    },
    {
      id: "m2.2-s9",
      title: "IX. Biochemical Mechanisms of Cell Injury",
      blocks: [
        {t:"figure", slot:"m2.2-f37", label:"Figure No. 37", caption:"Biochemical mechanisms and sites of damage in cell injury.", describes:"Injurious stimuli hit five targets: mitochondria (decreased ATP, ROS, leakage of pro-apoptotic proteins), membranes (plasma and lysosomal damage), ER (misfolded proteins, UPR), DNA (damage, cell cycle arrest, apoptosis) and calcium (increased cytosolic Ca2+ activating enzymes)."},
        {t:"table", title:"Review of forms of injury", head:["Site","What happens"], rows:[
          ["**Mitochondrial damage**","Decreased ATP production. Besides energy, mitochondria are involved in cell death (intrinsic pathway, pore formation). Damage leads to intracellular **calcium** accumulation, a biochemical process notorious for causing cell death; increased intracellular calcium causes further damage (e.g., lipid peroxidation), leading to membrane damage"],
          ["**Radiation and mutations**","Most likely involve the DNA, with cell cycle arrest (cyclins and inhibitors are most important). If checkpoints do not correct mutations, the cell progresses to apoptosis; with no apoptosis and continued proliferation, the result is **cancer**"],
          ["**ER stress**","Unfolded protein response, seen in Alzheimer's and prion diseases"],
          ["**Other forms**","Reactive oxygen species, ischemia, mutations"]
        ]},
        {t:"note", label:"Links to", text:"M1 Cell Cycle: the cyclins, CDK inhibitors and p53 that enforce these checkpoints."},
        {t:"head", text:"Mitochondrial damage"},
        {t:"prose", text:"ATP depletion of `5-10%` will have a detrimental effect on the cell (as written; see the note below): reduced plasma membrane energy-dependent sodium potassium ATPase pump activity, altered cellular energy metabolism, and reduced protein synthesis. Mitochondrial damage leads to **necrosis** with concomitant release of ROS, to **ROS formation**, and to **apoptosis**."},
        {t:"note", label:"AI suggests", text:"“ATP depletion of 5-10%” likely compresses the Robbins statement that ATP depleted **to** `5-10%` of normal levels has widespread effects; a 5-10% fall alone is not the critical threshold."},
        {t:"figure", slot:"m2.2-f38", label:"Figure No. 38", caption:"Role of mitochondria in cell injury and death.", describes:"Injury to mitochondria opens the permeability transition pore, depleting ATP and producing ROS (necrosis), while leakage of cytochrome c and other proteins triggers apoptosis."},
        {t:"head", text:"Membrane damage"},
        {t:"list", items:[
          "**ROS**: examples are **hydrogen peroxide**, **superoxides** and **hydroxyl radicals**; the trans says they are highly reactive due to negative charge (see the note below).",
          "Decreased phospholipid synthesis, with concomitant peroxidase activation (as written; see the note below).",
          "Increased phospholipid breakdown.",
          "Cytoskeletal abnormalities, damaging proteins in the cytoplasm."
        ]},
        {t:"prose", text:"For reference, Robbins attributes free radical reactivity to an **unpaired electron** in the outer orbit, and membrane phospholipid loss to **phospholipase** activation. {BK}"},
        {t:"note", label:"AI suggests", text:"Two doubtful words: free radicals are reactive because of an **unpaired electron**, not a negative charge (the hydroxyl radical in Figure No. 39 is uncharged); and the membrane-damaging enzyme Robbins pairs with decreased phospholipid synthesis is **phospholipase** activation, not peroxidase."},
        {t:"figure", slot:"m2.2-f39", label:"Figure No. 39", caption:"Properties of the principal free radicals involved in cell injury (functions and effects {MK}).", describes:"A Robbins table of superoxide, hydrogen peroxide, hydroxyl radical and peroxynitrite, typed out below."},
        {t:"table", fromFig:"Figure No. 39", title:"Principal free radicals in cell injury {MK}", head:["Radical","Produced by","Inactivated by","Pathologic effects"], rows:[
          ["**Superoxide (O2•−)**","Incomplete reduction of O2 during oxidative phosphorylation; by phagocyte oxidase in leukocytes","Conversion to H2O2 and O2 by **SOD**","Stimulates production of degradative enzymes in leukocytes and other cells; may directly damage lipids, proteins, DNA; acts close to the site of production"],
          ["**Hydrogen peroxide (H2O2)**","Generated by SOD from O2•− and by oxidases in peroxisomes","Conversion to H2O and O2 by **catalase** (peroxisomes) and **glutathione peroxidase** (cytosol, mitochondria)","Can be converted to OH• and OCl−, which destroy microbes and cells; can act distant from the site of production"],
          ["**Hydroxyl radical (OH•)**","From H2O by hydrolysis (e.g., by radiation); from H2O2 by the **Fenton reaction**; from O2•−","None","==Most reactive oxygen-derived free radical==; principal ROS responsible for damaging lipids, proteins and DNA"],
          ["**Peroxynitrite (ONOO−)**","Interaction of O2•− and NO made by NO synthase in many cell types (endothelial cells, leukocytes, neurons, others)","No enzymatic inactivation; converted to HNO2 by peroxiredoxins (cytosol, mitochondria)","Damages lipids, proteins, DNA"]
        ], caption:"The hydroxyl radical has no enzyme to remove it; that is why it does the most damage."},
        {t:"figure", slot:"m2.2-f40", label:"Figure No. 40", caption:"Mechanism of how ROS induce damage.", describes:"ROS from the mitochondria, radiation, metals and inflammation cause lipid peroxidation (membrane damage), protein modification (breakdown, misfolding) and DNA damage (mutations); SOD, catalase and glutathione peroxidase remove them."},
        {t:"list", items:[
          "Oxygen is a ==‘double-edged sword’==: needed for ATP production, but detrimental once it turns into ROS. ROS are very volatile and continuously produce cellular damage.",
          "Defenses: **superoxide dismutase**, which the trans calls the primary ‘master antioxidant’: superoxide is converted by SOD to H2O2; with glutathione peroxidase (much like the peroxidases of bacteria), the chain ends with elimination as H2O (as written; see the note below). And **glutathione**."
        ]},
        {t:"note", label:"AI suggests", text:"The trans's chain reads SOD → H2O2 → glutathione peroxidase → “H2O2 becomes OH radical” → two OH radicals eliminated as H2O. Figure No. 39 in the same trans shows **glutathione peroxidase** (and catalase) converting H2O2 directly to H2O and O2; OH• forms from H2O2 by the **Fenton reaction**, not by peroxidase, and has no enzymatic inactivation. Note also that M2.2 calls both glutathione and SOD the “master antioxidant”."},
        {t:"note", label:"Doc said", text:"On supplements: we technically have these antioxidants in our bodies, so if you eat enough you do not need supplements. You need vitamins only if you are deficient, especially with an unbalanced diet or increased demand; otherwise diet should suffice, and supplements can even be detrimental."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does calcium entry accelerate injury once mitochondria fail? 2. Why is the hydroxyl radical the most damaging ROS?", answer:"1. Increased intracellular calcium causes further damage such as lipid peroxidation, leading to membrane damage, a process notorious for causing cell death. 2. It is the most reactive oxygen-derived radical and, unlike superoxide and H2O2, has no enzyme to inactivate it."}
      ]
    },
    {
      id: "m2.2-s10",
      title: "X. Clinical Correlation",
      blocks: [
        {t:"head", text:"The ischemia-reperfusion paradox"},
        {t:"case", label:"Scenario", prompt:"A patient suffers a myocardial infarction or stroke. Medical intervention clears the blockage, rapidly restoring blood flow and oxygen to the tissue."},
        {t:"flow", label:"Diagram 10", title:"Adding oxygen to a smoldering fire", nodes:[
          {t:"Ischemic cells", sub:"Compromised antioxidant defenses and damaged mitochondria"},
          {t:"Reperfusion", sub:"A massive influx of O2 and calcium"},
          {t:"ROS burst", sub:"Damaged mitochondria process oxygen poorly, creating a lethal burst of ROS"},
          {t:"Lipid peroxidation", sub:"Shreds fragile membranes"},
          {t:"Cell death", sub:"Immediate necrosis or ferroptosis"}
        ]},
        {t:"prose", text:"**Paradox**: instead of recovering, the sudden restoration of oxygen ==accelerates the death== of severely damaged cells."},
        {t:"head", text:"Stunned myocardium", lvl:2},
        {t:"list", items:[
          "During ischemic infarction, blockage of blood flow in the artery leads to hypoxia.",
          "Treatment: pharmaceutical (**tPAs, rt-PAs**) for clots; mechanical (**stent** placement).",
          "If blood rushes back rapidly into damaged tissue, the sudden influx of oxygen causes further injury: an overwhelming amount of oxygen is converted into ROS.",
          "Monitor after treatment: most patients are put in the critical care unit for observation because ROS formation and subsequent damage can always follow."
        ]},
        {t:"note", label:"Links to", text:"MED20 acute coronary syndrome and PHARM20 thrombolytics: why patients are monitored in the CCU after reperfusion."},
        {t:"head", text:"Chemical toxicity and intracellular accumulation"},
        {t:"figtext", side:"right", fig:{slot:"m2.2-f41", label:"Figure No. 41", caption:"Fatty liver (steatosis).", describes:"Hepatocytes filled with large clear lipid vacuoles that displace the nuclei."},
          head:"Fatty liver (steatosis)",
          paras:[
            "Primarily due to **lipid peroxidation**, initiated by ER stress leading to ER dysfunction.",
            "Alcohol consumption and metabolic disorders alter mitochondrial and smooth ER function; this inhibits fatty acid oxidation and decreases the synthesis of **apoproteins**.",
            "Without apoproteins to bind to, triglycerides cannot be exported as lipoproteins.",
            "Result: massive intracellular lipid accumulation (fatty change), a classic hallmark of ==reversible but severe== cellular injury."
          ]},
        {t:"note", label:"Links to", text:"M2.1 Intracellular Accumulations: steatosis is the example of inadequate removal of a normal substance."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can restoring blood flow worsen an infarct? 2. Why does an alcoholic's liver fill with fat?", answer:"1. Ischemic cells have weakened antioxidant defenses and damaged mitochondria; the sudden oxygen and calcium load produces a burst of ROS and lipid peroxidation that kills them. 2. Alcohol impairs mitochondrial and smooth ER function, inhibiting fatty acid oxidation and apoprotein synthesis, so triglycerides cannot be exported as lipoproteins and accumulate."}
      ]
    },
    {
      id: "m2.2-s11",
      title: "XI. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "ISR: GCN2 (amino acids), PKR (dsRNA), PERK (ER stress), HRI (heme) → phosphorylated eIF2 → less translation, more ATF4.",
          "Adaptive UPR = chaperones, less translation, ubiquitin-proteasome; terminal UPR = BH3-only proteins and caspases. {MK}",
          "Cell swelling is the first change of injury (Na+/K+ ATPase failure); nuclear sequence pyknosis → karyorrhexis → karyolysis.",
          "Necrosis: swelling, disrupted membrane, inflammation; apoptosis: shrinkage, intact membrane, no inflammation.",
          "Coagulative (solid organs except CNS), liquefactive (CNS, abscess), caseous (granuloma), fat (saponification), fibrinoid (immune complexes in vessels).",
          "Intrinsic: BH3-only → BAX/BAK → cytochrome c + Apaf-1 → caspase-9; extrinsic: FasL/TNF → FADD → caspase-8; both → caspase-3, -6. Active caspases = marker of apoptosis. {MK}",
          "Necroptosis = RIPK1-RIPK3-MLKL; pyroptosis = GSDMD and IL-1; ferroptosis = iron and lipid peroxidation.",
          "Reperfusion injury: sudden O2 and calcium into damaged cells → ROS burst → necrosis or ferroptosis."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Executive Summary: The Critical Takeaways",
    "Stressed cells signal through ISR and UPR",
    "Two common death pathways → apoptosis and necrosis",
    "Other deaths → necroptosis, pyroptosis, ferroptosis, PANoptosis",
    "## II. Cell Injury: Disease Process and Stressors",
    "Etiology → cause, Pathogenesis → mechanism (pathophysiology)",
    "Morphologic changes → structure, Clinical manifestations → presentation",
    "Point of no return → only recognized in retrospect",
    "Threshold → degree, severity and time",
    "Oxygen deprivation → most common and critical cause of injury",
    "Toxins → mercury, cyanide, CO",
    "## III. Adaptive Stress Responses: ISR, UPR and Autophagy",
    "PERK → ER stress, GCN2 → amino acid deprivation",
    "PKR → viral dsRNA, HRI → heme deprivation and oxidative stress",
    "Phosphorylated eIF2 → inhibits eIF2B → general translation falls",
    "ATF4 → preferentially translated, master regulator for adaptation",
    "- Induces CTH → cysteine → glutathione",
    "ISR → double-edged sword, protective early, harmful if prolonged",
    "UPR sensors → IRE1, PERK, ATF6, BiP released to unfolded proteins",
    "Adaptive UPR → chaperones, less translation, ubiquitin-proteasome {MK}",
    "Terminal UPR → BH3-only proteins and caspases {MK}",
    "Misfolding diseases → CF, familial hypercholesterolemia, Tay-Sachs, α1-antitrypsin, CJD, Alzheimer",
    "Autophagy → phagophore, autophagosome, lysosome fusion {BK}",
    "- PE-lipidated LC3 → marker of autophagy",
    "## IV. Progression of Cell Injury",
    "Ischemia → mechanical blockage of blood flow",
    "Hypoxia → insufficient O2 regardless of flow (anemia, CO, altitude)",
    "Cell swelling → first observable change, from Na+/K+ ATPase failure",
    "Bleb formation → electron microscopy",
    "Pyknosis → karyorrhexis → karyolysis {OT}",
    "Myelin figures → phospholipid whorls, may calcify",
    "## V. Cell Death: History, Types and Necrosis versus Apoptosis",
    "NCCD → classifies cell death by molecular mechanism",
    "Necrosis → swelling, disrupted membrane, frequent inflammation, usually pathologic",
    "Apoptosis → shrinkage, intact membrane, no inflammation, often physiologic",
    "- Syndactyly → failed interdigital apoptosis",
    "- Thymic involution → physiologic apoptosis after puberty",
    "Cuproptosis → Wilson's disease",
    "## VI. Necrosis and Its Patterns",
    "Coagulative → protein denaturation, solid organs except CNS",
    "Liquefactive → enzymatic, CNS and focal bacterial infection, pus",
    "Gangrene → dry is coagulative (blood supply), wet is liquefactive (infection)",
    "Caseous → cheese-like granuloma with epithelioid cells, not pathognomonic of TB",
    "Fat necrosis → lipases, fatty acids plus calcium, saponification",
    "Fibrinoid → immune complexes and fibrin in vessel walls (PAN, malignant hypertension)",
    "## VII. Apoptosis",
    "Caspases → cysteine proteases cutting after aspartate",
    "Active caspases → marker of apoptosis {MK}",
    "BAX, BAK → BH1-BH3, pore in outer mitochondrial membrane",
    "BCL2, BCL-XL, MCL1 → BH1-BH4, keep membrane impermeable",
    "BAD, BIM, BID, Puma, Noxa → BH3-only, made on demand",
    "Intrinsic → cytochrome c + Apaf-1 → apoptosome → caspase-9",
    "- Smac/DIABLO neutralizes IAPs",
    "Extrinsic → FasL or TNF → FADD → caspase-8",
    "- FLIP blocks procaspase-8",
    "Executioners → caspase-3 and caspase-6",
    "Efferocytosis → phosphatidylserine “eat me” signal, no inflammation",
    "## VIII. Other Regulated Cell Death",
    "Necroptosis → TNFR1, RIPK1-RIPK3, MLKL pores, inflammatory",
    "Pyroptosis → microbes, caspases, GSDMD pores, IL-1, fever",
    "Ferroptosis → iron, lipid peroxidation, glutathione defenses overwhelmed",
    "PANoptosis → PANoptosome via ZBP1",
    "## IX. Biochemical Mechanisms of Cell Injury",
    "Mitochondrial damage → less ATP, calcium accumulation, necrosis, ROS, apoptosis",
    "Radiation → DNA damage, checkpoint failure, apoptosis or cancer",
    "Superoxide → SOD converts to H2O2",
    "H2O2 → catalase and glutathione peroxidase convert to water",
    "Hydroxyl radical → most reactive, no enzyme inactivates it",
    "## X. Clinical Correlation",
    "Reperfusion → O2 and calcium influx → ROS burst → necrosis or ferroptosis",
    "Stunned myocardium → monitor in critical care after tPA or stent",
    "Alcohol steatosis → less fatty acid oxidation and apoprotein synthesis",
    "## Commonly confused",
    "Ischemia vs hypoxia → blocked flow vs low oxygen regardless of flow",
    "Necrosis vs apoptosis → swelling and inflammation vs shrinkage and none",
    "Coagulative vs liquefactive → solid organs vs CNS and abscess",
    "Dry vs wet gangrene → loss of blood supply vs infection",
    "Caspase-9 vs caspase-8 → intrinsic vs extrinsic initiator",
    "BCL2 vs BAX → BH1-BH4 survival vs BH1-BH3 pore",
    "Necroptosis vs pyroptosis → MLKL vs gasdermin D"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Which aspect of disease is also called pathophysiology?", lvl:1, opts:["Etiology","Clinical manifestations","Morphologic changes","Pathogenesis"], a:3,
       r:"**Pathogenesis**, the mechanism of disease, is also referred to as pathophysiology. (Sec. II)"},
      {q:"Which is the most common and critical cause of cell injury?", lvl:1, opts:["Mechanical trauma","Chemotherapeutic drugs","Oxygen deprivation","Autoimmune reaction"], a:2,
       r:"**Oxygen deprivation (hypoxia or ischemia)** is the most common and critical cause. (Sec. II)"},
      {q:"Which kinase senses amino acid deprivation in the ISR?", lvl:1, opts:["PERK","PKR","HRI kinase","GCN2"], a:3,
       r:"**GCN2**, the “most ancient kinase”, senses amino acid scarcity. PERK senses ER stress, PKR dsRNA, HRI heme. (Sec. III)"},
      {q:"Which ISR kinase is shared with the UPR?", lvl:1, opts:["PERK","GCN2","HRI kinase","PKR"], a:0,
       r:"**PERK** senses ER stress and is common to both the ISR and UPR. (Sec. III)"},
      {q:"What does phosphorylated eIF2 do?", lvl:2, opts:["Activates eIF2B to boost translation","Opens BAX pores in mitochondria","Degrades ATF4 mRNA in the cytosol","Inhibits eIF2B, muting general translation"], a:3,
       r:"Phosphorylated **eIF2** inhibits eIF2B, attenuating general translation while ATF4 is preferentially translated. (Sec. III)"},
      {q:"Why is the ISR called a double-edged sword?", lvl:2, opts:["It acts only in neurons and glia","It always causes apoptosis at once","Protective early, harmful if prolonged","It blocks all ATF4 translation"], a:2,
       r:"The **ISR** protects in early stress, but prolonged activation becomes detrimental. (Sec. III)"},
      {q:"Which enzyme induced by ATF4 converts cystathionine to cysteine for glutathione?", lvl:1, opts:["PHGDH","PSAT1","MTHFD2","CTH"], a:3,
       r:"**CTH** converts cystathionine to cysteine, the glutathione precursor. (Sec. III)"},
      {q:"In the UPR, what does BiP do when unfolded proteins accumulate?", lvl:2, opts:["Leaves sensors to bind unfolded proteins","Binds eIF2 directly in the cytosol","Activates caspase-8 at the membrane","Exports the proteins to the Golgi"], a:0,
       r:"At rest **BiP** sits on IRE1 or PERK; with more unfolded proteins it dissociates to bind them, freeing the sensors. (Sec. III)"},
      {q:"Which response marks the terminal, not adaptive, UPR?", lvl:2, opts:["More chaperone synthesis","Attenuated translation","Ubiquitin-proteasome degradation","Activation of BH3-only proteins"], a:3,
       r:"Severe ER stress activates **BH3-only proteins** and caspases; the others are adaptive. {MK} (Sec. III)"},
      {q:"Which marker identifies cells undergoing autophagy?", lvl:1, opts:["Phosphatidylserine","Cytochrome c","PE-lipidated LC3","Gasdermin D"], a:2,
       r:"**PE-lipidated LC3** increases during autophagy and marks autophagosome formation. (Sec. III)"},
      {q:"Which is a cause of hypoxia without ischemia?", lvl:1, opts:["Coronary thrombus","Pulmonary embolism","Carotid atherosclerosis","Carbon monoxide"], a:3,
       r:"**Hypoxia** is low oxygen regardless of flow (anemia, CO, altitude); thrombus, embolism and atherosclerosis block flow. (Sec. IV)"},
      {q:"What is the first observable change in cell injury?", lvl:1, opts:["Cell swelling","Karyolysis","Myelin figures","Apoptotic bodies"], a:0,
       r:"**Cell swelling** (hydropic swelling) is the first observable change. (Sec. IV)"},
      {q:"Why does hypoxia cause the cell to swell?", lvl:2, opts:["Calcium pumps extra water in","Glycogen draws in extra water","Lysosomes release their water","Less ATP slows the Na+/K+ ATPase"], a:3,
       r:"Less oxygen means less ATP, so the **sodium-potassium ATPase** pump fails and water accumulates. (Sec. IV)"},
      {q:"Which nuclear change is the fragmentation of a pyknotic nucleus?", lvl:1, opts:["Pyknosis","Karyolysis","Karyorrhexis","Chromatolysis"], a:2,
       r:"**Karyorrhexis** is fragmentation; pyknosis is condensation and karyolysis is fading. (Sec. IV)"},
      {q:"Myelin figures are made of:", lvl:1, opts:["Phospholipid from damaged membranes","Denatured actin from the cytoskeleton","Condensed chromatin from the nucleus","Calcified collagen from the matrix"], a:0,
       r:"**Myelin figures** are whorled phospholipid masses from damaged membranes. (Sec. IV)"},
      {q:"Which committee standardizes cell death terminology?", lvl:1, opts:["WHO","ICD-11","CDC","NCCD"], a:3,
       r:"The **Nomenclature Committee on Cell Death (NCCD)** classifies cell death by molecular mechanism. (Sec. V)"},
      {q:"Cuproptosis is linked to which disease?", lvl:1, opts:["Hemochromatosis","Gout","Parkinson's disease","Wilson's disease"], a:3,
       r:"Table No. 5 pairs **cuproptosis** with Wilson's disease. {OT} (Sec. V)"},
      {q:"Why does apoptosis not cause inflammation?", lvl:2, opts:["The plasma membrane stays intact","Caspases are anti-inflammatory","The cell swells and bursts","Neutrophils digest it first"], a:0,
       r:"In apoptosis the **plasma membrane** remains intact and contents stay in apoptotic bodies. (Sec. V)"},
      {q:"Failure of apoptosis in embryonic digits produces:", lvl:1, opts:["Polydactyly","Thymic involution","Syndactyly","Brachydactyly"], a:2,
       r:"Interdigital webbing is removed by apoptosis; failure gives **syndactyly**. (Sec. V)"},
      {q:"Coagulative necrosis is found in infarcts of:", lvl:1, opts:["The brain and the spinal cord","Only lymph nodes and spleen","Only the pancreas and fat","Solid organs except the CNS"], a:3,
       r:"**Coagulative necrosis** occurs in infarcts of all solid organs except the CNS. (Sec. VI)"},
      {q:"Why is tissue architecture preserved in coagulative necrosis?", lvl:2, opts:["Leukocytes rebuild it","Fibrin replaces cells","Calcium stiffens the tissue","Enzymes are denatured too"], a:3,
       r:"The injury denatures structural proteins and **enzymes**, blocking proteolysis. {BK} (Sec. VI)"},
      {q:"Wet gangrene is usually:", lvl:1, opts:["Liquefactive, from infection","Coagulative, from ischemia","Caseous, from tuberculosis","Fat necrosis"], a:0,
       r:"Wet gangrene is **liquefactive**, usually caused by infection; dry is coagulative. (Sec. VI)"},
      {q:"Fat necrosis appears chalky white because:", lvl:2, opts:["Fat cells calcify alive","Lipids crystallize as clefts","Fatty acids bind calcium","Neutrophils form pus"], a:2,
       r:"Lipases release fatty acids that combine with calcium: **fat saponification**. (Sec. VI)"},
      {q:"Fibrinoid necrosis results from:", lvl:1, opts:["Lipase release from acinar cells","Bacterial enzymes in an abscess","Immune complexes in vessel walls","Hypoxic swelling of the tunica media"], a:2,
       r:"**Fibrinoid** necrosis is from antigen-antibody complexes and leaked fibrin in arterial walls. (Sec. VI)"},
      {q:"Caspases cleave proteins after which residue?", lvl:1, opts:["Cysteine","Serine","Lysine","Aspartate"], a:3,
       r:"**Caspases** have cysteine in the active site and cleave after aspartic residues. (Sec. VII)"},
      {q:"Which protein family member has BH1-BH4 domains?", lvl:1, opts:["BCL2","BAX","BIM","BAK"], a:0,
       r:"Anti-apoptotic **BCL2**, BCL-XL and MCL1 have BH1-BH4; BAX/BAK have BH1-BH3; BIM and BID are BH3-only. (Sec. VII)"},
      {q:"Which initiator caspase is activated by the apoptosome?", lvl:1, opts:["Caspase-8","Caspase-11","Caspase-3","Caspase-9"], a:3,
       r:"Cytochrome c + Apaf-1 form the apoptosome, which activates **caspase-9**. (Sec. VII)"},
      {q:"In the extrinsic pathway, FADD recruits:", lvl:1, opts:["Procaspase-9","Cytochrome c oxidase","Procaspase-8","BAX"], a:2,
       r:"**FADD** binds procaspase-8 (or -10), which self-cleaves. (Sec. VII)"},
      {q:"What does Smac/DIABLO do?", lvl:2, opts:["Inhibits BAX pores","Activates FLIP","Blocks caspase-9","Neutralizes IAPs"], a:3,
       r:"**Smac/DIABLO** binds and neutralizes IAPs, permitting apoptosis. (Sec. VII)"},
      {q:"Which “eat me” signal appears on apoptotic cells?", lvl:1, opts:["Outer-leaflet phosphatidylserine","LC3 on the plasma membrane","MLKL pores in the membrane","Fas receptor on the surface"], a:0,
       r:"**Phosphatidylserine** flips to the outer leaflet and is recognized by macrophages. (Sec. VII)"},
      {q:"Which protein forms pores in necroptosis?", lvl:1, opts:["GSDMD (gasdermin D)","BAX","MLKL","FADD"], a:2,
       r:"RIPK1-RIPK3 phosphorylate **MLKL**, which polymerizes into membrane pores. {MK} (Sec. VIII)"},
      {q:"Pyroptosis gets its name from release of:", lvl:2, opts:["Cytochrome c from mitochondria","Iron from ferritin stores","Fever-inducing IL-1","Calcium from the ER"], a:2,
       r:"Pyro = fever: pyroptosis releases the fever-inducing cytokine **IL-1**. {BK} (Sec. VIII)"},
      {q:"Ferroptosis is driven by:", lvl:1, opts:["Iron-dependent lipid peroxidation","Copper accumulation in mitochondria","Caspase-8 activation by FADD","Gasdermin pores in the membrane"], a:0,
       r:"**Ferroptosis** is iron-dependent death from lipid peroxidation. (Sec. VIII)"},
      {q:"Which ROS has no enzyme to inactivate it?", lvl:1, opts:["Superoxide","Hydrogen peroxide","Peroxynitrite anion","Hydroxyl radical"], a:3,
       r:"The **hydroxyl radical** has no enzymatic inactivation and is the most reactive. {MK} (Sec. IX)"},
      {q:"Which enzyme converts superoxide to H2O2?", lvl:1, opts:["Catalase in peroxisomes","Glutathione peroxidase","Superoxide dismutase","Peroxiredoxin"], a:2,
       r:"**SOD** converts superoxide to H2O2 and O2. (Sec. IX)"},
      {q:"Why does reperfusion sometimes worsen injury?", lvl:2, opts:["Damaged mitochondria turn O2 into ROS","Returning blood brings in bacteria","Restored flow washes out all ATP","The stent itself causes necrosis"], a:0,
       r:"Damaged mitochondria and weak defenses turn the oxygen influx into a lethal burst of **reactive oxygen species (ROS)**. (Sec. X)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A viral infection floods a cell with dsRNA. Translation of most proteins falls while ATF4 rises. Which kinase started this?", lvl:3, opts:["GCN2","PERK","HRI","PKR"], a:3,
       r:"**PKR** senses viral dsRNA and phosphorylates eIF2, leading to ATF4 translation. (Sec. III)"},
      {q:"An erythroid precursor in iron deficiency reduces globin translation. Which ISR kinase is most likely active?", lvl:3, opts:["HRI","PKR","GCN2","IRE1"], a:0,
       r:"**HRI** senses low heme or iron in erythroid precursors. (Sec. III)"},
      {q:"A secretory cell's ER fills with misfolded protein. Chaperones rise, translation falls and proteasome activity increases. The cell survives. Which response?", lvl:3, opts:["Terminal UPR","Necroptosis","Adaptive UPR","Pyroptosis of the cell"], a:2,
       r:"More chaperones, less translation and more ubiquitin-proteasome degradation define the **adaptive UPR**. {MK} (Sec. III)"},
      {q:"A neuron with a CJD prion protein dies despite drug therapy. Why are prions hard to treat?", lvl:3, opts:["They are DNA viruses with a capsid","They need copper to replicate fast","They are destroyed early by caspases","They resist degradation, behind the BBB"], a:3,
       r:"**Prions** resist protein degradation and reside in the brain behind the blood-brain barrier. (Sec. III)"},
      {q:"A climber at high altitude has hypoxic tissues though his vessels are open. Which describes his injury?", lvl:3, opts:["Ischemia, mechanical","Necroptosis","Hypoxia, molecular","Fibrinoid necrosis"], a:2,
       r:"Insufficient oxygen regardless of flow is **hypoxia** (molecular/chemical); ischemia is blocked flow. (Sec. IV)"},
      {q:"A kidney biopsy after brief hypotension shows pale, swollen tubular cells with intact nuclei and lost microvilli. What is the status?", lvl:3, opts:["Reversible injury","Coagulative necrosis","Apoptosis","Caseous necrosis"], a:0,
       r:"Swelling, blebs and loss of microvilli with intact nuclei mark **reversible injury** (Figure No. 22 B). (Sec. IV)"},
      {q:"A myocardial infarct at 2 days shows eosinophilic fibers with lost nuclei but preserved outlines. Pattern?", lvl:3, opts:["Liquefactive","Caseous","Fibrinoid","Coagulative"], a:3,
       r:"Preserved architecture with eosinophilic, nucleus-poor cells is **coagulative necrosis**. (Sec. VI)"},
      {q:"A stroke patient's infarcted brain becomes a fluid-filled cavity. Why liquefactive rather than coagulative?", lvl:4, opts:["CNS necrosis is enzymatic","Brain tissue has no blood supply","Brain proteins calcify","Microglia make fibrin"], a:0,
       r:"Necrosis in the **CNS** is liquefactive, by enzymatic action. (Sec. VI)"},
      {q:"A diabetic's foot becomes swollen, foul and moist with spreading infection. Which gangrene?", lvl:3, opts:["Dry, coagulative","Caseous","Wet, liquefactive","Fibrinoid"], a:2,
       r:"Infection makes **wet gangrene**, liquefactive (diabetic foot in Figure No. 25). (Sec. VI)"},
      {q:"An alcoholic with severe epigastric pain has chalky white spots on the omentum at surgery. Mechanism?", lvl:4, opts:["Coagulative infarcts of the omentum","Caseous granulomas of the peritoneum","Lipase release and saponification","Fibrinoid vasculitis of omental vessels"], a:2,
       r:"**Acute pancreatitis** releases lipases; fatty acids combine with calcium (fat necrosis). (Sec. VI)"},
      {q:"A lymph node shows cheesy necrosis surrounded by epithelioid macrophages. A student says this proves TB. Correct response?", lvl:3, opts:["Yes, caseation is pathognomonic","It is fat necrosis","It is coagulative necrosis","No, it is not pathognomonic of TB"], a:3,
       r:"**Caseous necrosis** is a granuloma but is not pathognomonic of TB. (Sec. VI)"},
      {q:"A patient with malignant hypertension has arterioles with bright pink smudgy walls. Pattern?", lvl:3, opts:["Fibrinoid necrosis","Fat necrosis","Liquefactive necrosis","Myelin figures"], a:0,
       r:"Malignant hypertension is a listed cause of **fibrinoid necrosis**. (Sec. VI)"},
      {q:"A tumor overexpresses BCL2 and survives DNA damage. Which step is blocked?", lvl:4, opts:["FasL binding","MLKL polymerization","Phosphatidylserine flip","Cytochrome c leakage"], a:3,
       r:"**BCL2** keeps the outer mitochondrial membrane impermeable, preventing cytochrome c release. (Sec. VII)"},
      {q:"A cytotoxic T cell kills a virus-infected cell via FasL. Which caspase initiates death?", lvl:3, opts:["Caspase-9","Caspase-1","Caspase-8","Caspase-3 alone"], a:2,
       r:"FasL-Fas → FADD → **caspase-8**: the extrinsic pathway. (Sec. VII)"},
      {q:"A cell expresses high FLIP and resists Fas-mediated killing. Why?", lvl:4, opts:["FLIP blocks procaspase-8","FLIP inhibits BAX","FLIP binds cytochrome c","FLIP degrades the Fas receptor"], a:0,
       r:"**FLIP** binds procaspase-8 and prevents its activation. (Sec. VII)"},
      {q:"After puberty the thymus shrinks without inflammation. Which process and why no inflammation?", lvl:3, opts:["Necrosis, ruptured cells","Pyroptosis, IL-1","Apoptosis, intact membrane","Necroptosis, MLKL"], a:2,
       r:"**Thymic involution** is physiologic apoptosis; intact membranes and efferocytosis avoid inflammation. (Sec. V)"},
      {q:"A macrophage infected with intracellular bacteria swells, lyses and the patient spikes a fever. Which death?", lvl:4, opts:["Apoptosis","Ferroptosis","Pyroptosis","Efferocytosis"], a:2,
       r:"**Pyroptosis**: microbe-infected cells activate caspases, GSDMD pores form, IL-1 is released (fever). (Sec. VIII)"},
      {q:"A cell exposed to TNF with caspases blocked still dies with swelling and inflammation. Which pathway?", lvl:4, opts:["Extrinsic apoptosis","Autophagy","Intrinsic apoptosis","Necroptosis"], a:3,
       r:"**Necroptosis** is caspase-independent, triggered by TNFR1, via RIPK1-RIPK3-MLKL. (Sec. VIII)"},
      {q:"A patient's kidney injury involves iron overload and lipid peroxidation that overwhelms glutathione. Which death?", lvl:3, opts:["Ferroptosis","Cuproptosis","Pyroptosis","Parthanatos-type death"], a:0,
       r:"**Ferroptosis**: iron or ROS overwhelm glutathione-dependent defenses, causing lipid peroxidation; acute kidney injury is listed. (Sec. VIII)"},
      {q:"An MI patient receives a stent; flow returns but troponin rises further. What best explains it?", lvl:4, opts:["Reperfusion ROS burst","Stent thrombosis is impossible","Fat necrosis of the heart","Apoptosis stops"], a:0,
       r:"**Ischemia-reperfusion**: oxygen and calcium flood damaged cells, creating a lethal ROS burst. (Sec. X)"},
      {q:"A chronic drinker's liver shows large fat vacuoles. Which change in lipid handling is central?", lvl:3, opts:["Increased apoprotein export","Lipase release from the pancreas","Less fatty acid oxidation and apoprotein","Excess glycogen stored in hepatocytes"], a:2,
       r:"Alcohol inhibits **fatty acid oxidation** and apoprotein synthesis, so triglycerides cannot be exported. (Sec. X)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"A patient in cardiac arrest is resuscitated after 20 minutes. The family asks exactly when the heart cells became irreversibly injured. What is the accurate answer?", lvl:3, opts:["At minute 5 exactly","When the ECG first changed","It is known only in retrospect","At the very start of the arrest"], a:2,
       r:"Pattern: counseling question. The **point of no return** is not precisely defined; it is recognized only in retrospect by irreversible changes. (Sec. II)"},
      {q:"A cell under mild stress for minutes recovers; under severe stress for hours it dies. Which two factors decided the outcome?", lvl:3, opts:["Size and color","Glycogen and fat stores","Location and patient age","Magnitude and time"], a:3,
       r:"Pattern: cause-directed. Figure No. 11: **stress magnitude and time** tip the balance from survival to death. {MK} (Sec. III)"},
      {q:"A drug keeps eIF2 permanently phosphorylated. What is the expected long-term effect?", lvl:4, opts:["Better survival for as long as it lasts","Dysfunction from too little protein","More general translation over time","No effect on ATF4 or other proteins"], a:1,
       r:"Pattern: safety and dose adjustment. Excessive attenuation gives insufficient protein synthesis; prolonged ISR activation becomes detrimental. (Sec. III)"},
      {q:"A patient asks whether he should take daily glutathione supplements. He has no deficiency or toxic ingestion. Best answer?", lvl:3, opts:["Yes, it prevents all injury","Not needed: it is recycled","Only with SOD tablets","Yes, it replaces ATF4"], a:1,
       r:"Pattern: counseling question. Doc: glutathione is recycled after being reduced; supplement only for deficiency. (Sec. III)"},
      {q:"A cell's ER is overloaded: chaperones are maxed, misfolded proteins keep rising, and BH3-only proteins appear. What is the next most likely event?", lvl:3, opts:["Return to normal function","Caspase activation and death","Hypertrophy of the cell","Squamous metaplasia"], a:1,
       r:"Pattern: symptom to serious outcome. **Terminal UPR**: BH3-only proteins and caspases are activated; the cell dies. {MK} (Sec. III)"},
      {q:"A child has emphysema and liver disease; the defective protein folds slowly. Which group of diseases does Figure No. 10 put it in?", lvl:3, opts:["Lysosomal storage only","Protein misfolding diseases","Fat necrosis disorders","Ferroptosis disorders"], a:1,
       r:"Pattern: less common indication. **α1-antitrypsin deficiency** is listed among diseases caused by protein misfolding. {MK} (Sec. III)"},
      {q:"A patient has cyanosis with normal coronary and carotid flow; carboxyhemoglobin is high. Ischemia or hypoxia?", lvl:3, opts:["Ischemia, from thrombus","Hypoxia, from CO","Ischemia, from vasoconstriction","Neither"], a:1,
       r:"Pattern: same class, one discriminator. Flow is normal; **carbon monoxide poisoning** is hypoxia (molecular). (Sec. IV)"},
      {q:"A biopsy shows swollen cells with blebs but intact, normal-shaped nuclei. Can you call it necrosis?", lvl:3, opts:["Yes, swelling means necrosis","No, nuclear changes are absent","Yes, blebs mean apoptosis","Cannot be assessed on H&E"], a:1,
       r:"Pattern: not enough data. Swelling and blebs are reversible changes; necrosis needs pyknosis, karyorrhexis or karyolysis. (Sec. IV)"},
      {q:"Order the nuclear changes you would see as a necrotic cell progresses.", lvl:3, opts:["Karyolysis, then pyknosis, then karyorrhexis","Pyknosis, karyorrhexis, karyolysis","Karyorrhexis, karyolysis, pyknosis","Pyknosis, karyolysis, karyorrhexis"], a:1,
       r:"Pattern: sequence. **Pyknosis → Karyorrhexis → Karyolysis**. {OT} (Sec. IV)"},
      {q:"Necrotic myocardium later shows basophilic calcium in damaged membranes. What connects them?", lvl:4, opts:["Myelin figures degraded to fatty acids","Metastatic calcification from PTH","Apoptotic bodies engulfed by macrophages","Ferroptosis of the myocytes"], a:0,
       r:"Pattern: integration. **Myelin figures** may be degraded into fatty acids, sometimes leading to dystrophic calcification. Links to M2.1. (Sec. IV)"},
      {q:"An apoptotic cell and a necrotic cell sit side by side. Only one has neutrophils around it. Which, and why?", lvl:3, opts:["Apoptotic, phosphatidylserine","Necrotic, leaked enzymes","Apoptotic, caspases","Necrotic, intact membrane"], a:1,
       r:"Pattern: same class, one discriminator. In **necrosis** the membrane is disrupted and leaked enzymes drive inflammation. (Sec. V)"},
      {q:"A chemotherapy drug kills tumor cells by apoptosis. Is this physiologic or pathologic apoptosis?", lvl:3, opts:["Physiologic, embryonic","Pathologic, drug-induced","Neither, it is necrosis","Physiologic, thymic involution"], a:1,
       r:"Pattern: less common indication. Apoptosis induced by **chemotherapeutic drugs** to eliminate cancer cells is the trans's pathologic example. (Sec. V)"},
      {q:"An infarct in the kidney and one in the brain are both from arterial occlusion. Which discriminator decides their necrosis pattern?", lvl:3, opts:["Size of the vessel","Organ: CNS liquefies","Patient age at onset","Duration of chest pain"], a:1,
       r:"Pattern: same class, one discriminator. Solid organs undergo coagulative necrosis **except the CNS**, which is liquefactive. (Sec. VI)"},
      {q:"An elderly man's toes are black, dry and shrivelled after frostbite; there is no infection. Which pattern underlies it?", lvl:3, opts:["Liquefactive","Coagulative","Caseous","Fibrinoid"], a:1,
       r:"Pattern: cause-directed. **Dry gangrene** is coagulative, from loss of blood supply. (Sec. VI)"},
      {q:"A pancreatitis patient's serum calcium falls. Which necrosis pattern best explains calcium loss?", lvl:4, opts:["Coagulative necrosis of the gland","Fat necrosis, saponification","Caseous necrosis with granulomas","Fibrinoid necrosis of vessels"], a:1,
       r:"Pattern: integration. In **fat necrosis**, fatty acids bind calcium (saponification), consuming it. Links to MED20 pancreatitis. (Sec. VI)"},
      {q:"A patient with SLE has Libman-Sacks endocarditis. What vascular necrosis pattern is associated?", lvl:3, opts:["Fat necrosis","Fibrinoid necrosis","Caseous necrosis","Liquefactive necrosis"], a:1,
       r:"Pattern: less common indication. **Libman-Sacks endocarditis** is listed with fibrinoid necrosis (immune complexes). (Sec. VI)"},
      {q:"A lab measures one marker to confirm apoptosis in a tissue. Which is the trans's must-know marker?", lvl:3, opts:["Active caspases","Lipidated LC3","Phospho-MLKL","Gasdermin D"], a:0,
       r:"Pattern: test selection. **Active caspases = marker of apoptosis**. {MK} LC3 marks autophagy. (Sec. VII)"},
      {q:"A cell's DNA is badly damaged; BIM and Puma rise, BCL2 is inhibited, BAX oligomerizes. Which initiator caspase is next?", lvl:3, opts:["Caspase-8","Caspase-9","Caspase-11","Caspase-6"], a:1,
       r:"Pattern: cause-directed. DNA damage drives the **intrinsic** pathway: cytochrome c, Apaf-1, apoptosome, caspase-9. (Sec. VII)"},
      {q:"A tumor cell releases cytochrome c but still survives; IAP levels are very high. What must be added for death?", lvl:4, opts:["More FLIP activity","Smac/DIABLO activity","More BCL2 activity","More MLKL activity"], a:1,
       r:"Pattern: barrier to response. IAPs block caspases; **Smac/DIABLO** neutralizes IAPs to permit apoptosis. (Sec. VII)"},
      {q:"Two drugs both trigger apoptosis: one through Fas, one through mitochondria. Which pair of initiators discriminates them?", lvl:3, opts:["Caspase-3 vs caspase-6","Caspase-8 vs caspase-9","Caspase-1 vs caspase-11","Caspase-9 vs caspase-3"], a:1,
       r:"Pattern: same class, one discriminator. Extrinsic → **caspase-8**; intrinsic → **caspase-9**. Both converge on caspase-3 and -6. (Sec. VII)"},
      {q:"A student asks why macrophages ignore healthy cells but eat apoptotic ones. Best mechanism?", lvl:3, opts:["Apoptotic cells leak enzymes","Phosphatidylserine flips outward","Healthy cells carry LC3 marks","MLKL marks all the dead cells"], a:1,
       r:"Pattern: counseling question. **Phosphatidylserine** moves to the outer leaflet as an “eat me” signal. (Sec. VII)"},
      {q:"A dead cell is cleared and macrophages reduce proinflammatory cytokines. Which process occurred?", lvl:3, opts:["Pyroptosis","Efferocytosis","Necroptosis","Fat saponification"], a:1,
       r:"Pattern: same class, one discriminator. **Efferocytosis** removes apoptotic cells and reduces proinflammatory cytokines. (Sec. VII)"},
      {q:"An infection triggers TNFR1 in a cell whose caspase-8 is inhibited by a virus. The cell bursts and inflames. Which molecules most directly drive it?", lvl:4, opts:["RIPK1, RIPK3 and MLKL","Apaf-1 and caspase-9","FADD and FLIP","GSDMD and IL-1"], a:0,
       r:"Pattern: integration. Caspase blocked plus TNFR1 → **necroptosis** via RIPK1-RIPK3-MLKL. (Sec. VIII)"},
      {q:"Fever accompanies lysis of infected macrophages. Which pore-forming protein is cleaved?", lvl:3, opts:["MLKL","BAX","Gasdermin D","Perforin-1"], a:2,
       r:"Pattern: symptom to culprit. In **pyroptosis** caspases cleave and activate **GSDMD**, releasing IL-1. (Sec. VIII)"},
      {q:"A drug that chelates iron protects cells in an injury model; caspase blockers do not. Which death pathway is most likely?", lvl:4, opts:["Apoptosis","Ferroptosis","Pyroptosis","Caspase-free necroptosis"], a:1,
       r:"Pattern: cause-directed. **Ferroptosis** is iron-dependent and caspase blockers do not stop it; Table No. 4 lists deferoxamine as an inhibitor. (Sec. VIII)"},
      {q:"A cell shows features of pyroptosis, apoptosis and necroptosis at once, organized by ZBP1. Name it.", lvl:3, opts:["Parthanatos","PANoptosis","Entosis","Autosis"], a:1,
       r:"Pattern: less common indication. **PANoptosis** is crosstalk among the three via the ZBP1-facilitated PANoptosome. (Sec. VIII)"},
      {q:"After ionizing radiation, a cell's checkpoints fail and it neither repairs nor undergoes apoptosis. What is the risk?", lvl:3, opts:["Coagulative necrosis of the tissue","Cancer from continued proliferation","Fat necrosis in nearby adipose","Immediate pyroptosis of the cell"], a:1,
       r:"Pattern: symptom to serious outcome. No apoptosis and continued proliferation of a mutated cell → **cancer**. Links to M1. (Sec. IX)"},
      {q:"In a cell flooded with H2O2, which enzymes remove it directly to water?", lvl:3, opts:["SOD and peroxiredoxin together","Catalase, glutathione peroxidase","Caspase-3 and its activated DNase","Lipase and membrane phospholipase"], a:1,
       r:"Pattern: same class, one discriminator. Figure No. 39: H2O2 → H2O and O2 by **catalase** and **glutathione peroxidase**. {MK} (Sec. IX)"},
      {q:"Radiation splits water in a cell. Which radical forms and why is it the most dangerous?", lvl:3, opts:["Superoxide, as SOD is absent","Hydroxyl radical, no enzyme removes it","H2O2, as it acts at a distance","Peroxynitrite, as it comes from NO"], a:1,
       r:"Pattern: cause-directed. Hydrolysis by radiation yields **OH•**, the most reactive radical with no enzymatic inactivation. {MK} (Sec. IX)"},
      {q:"A stroke patient gets tPA and improves, then worsens within hours with expanding injury. Which mechanism and where should she be watched?", lvl:4, opts:["Reperfusion ROS; critical care unit","Fat necrosis; the surgical ward","Apoptosis; the outpatient clinic","Caseation; an isolation room"], a:0,
       r:"Pattern: integration. **Reperfusion** delivers O2 and calcium to damaged cells, generating ROS; patients are observed in critical care. Links to PHARM20 thrombolytics. (Sec. X)"},
      {q:"A drinker's hepatocytes fill with fat after a binge but clear after abstinence. How should fatty change be classified?", lvl:3, opts:["Irreversible necrosis","Reversible but severe injury","Programmed apoptosis","Metastatic calcification"], a:1,
       r:"Pattern: safety. Massive lipid accumulation (fatty change) is a hallmark of **reversible but severe** cellular injury. (Sec. X)"},
      {q:"A patient asks why the doctors did not simply open her blocked artery as fast as possible. What is the core concern?", lvl:3, opts:["Stents always cause infection","Sudden O2 makes ROS in damaged cells","Clots dissolve on their own anyway","Blood flow causes fat necrosis"], a:1,
       r:"Pattern: counseling question. Rapid instant flow into damaged tissue converts oxygen into **ROS**, causing further injury. (Sec. X)"},
      {q:"An HIV-infected T cell is destroyed by a cytotoxic T cell's FasL while its neighbor dies from mitochondrial BAX pores. Which caspase do both share?", lvl:4, opts:["Caspase-8","Caspase-9","Caspase-3","Caspase-11"], a:2,
       r:"Pattern: integration. Extrinsic and intrinsic pathways converge on executioner **caspase-3** (and -6). Links to M3.1 immune cells. (Sec. VII)"},
      {q:"A cell with high BCL2 and high FLIP is exposed to both DNA damage and FasL. What is the most likely result?", lvl:4, opts:["Survives both triggers","Dies by intrinsic route only","Dies by extrinsic route only","Dies by both routes"], a:0,
       r:"Pattern: integration. **BCL2** blocks the intrinsic pathway and **FLIP** blocks procaspase-8 in the extrinsic pathway, so both are blocked. (Sec. VII)"}
    ]}
  ],
  match: [
    {id:"m2.2-match1", title:"ISR kinase and its stressor", left:"Kinase", right:"Stressor", pairs:[
      ["PERK","ER stress (misfolded proteins)"],
      ["GCN2","Amino acid deprivation"],
      ["PKR","Viral dsRNA"],
      ["HRI","Heme deprivation and oxidative stress"]
    ], extra:["Copper overload"]},
    {id:"m2.2-match2", title:"Necrosis pattern and setting", left:"Pattern", right:"Setting", pairs:[
      ["Coagulative","Infarct of a solid organ outside the CNS"],
      ["Liquefactive","Brain infarct or abscess"],
      ["Caseous","Granuloma with epithelioid cells"],
      ["Fat","Acute pancreatitis"],
      ["Fibrinoid","Immune complexes in arterial walls"]
    ]},
    {id:"m2.2-match3", title:"Apoptosis molecule and role", left:"Molecule", right:"Role", pairs:[
      ["BCL2","Keeps mitochondrial membrane impermeable"],
      ["BAX","Forms pore for cytochrome c release"],
      ["Apaf-1","Binds cytochrome c to form apoptosome"],
      ["FADD","Adaptor recruiting procaspase-8"],
      ["FLIP","Blocks procaspase-8 activation"],
      ["Smac/DIABLO","Neutralizes IAPs"]
    ]},
    {id:"m2.2-match4", title:"Death type and signature", left:"Death type", right:"Signature", pairs:[
      ["Necroptosis","RIPK1-RIPK3 and MLKL pores"],
      ["Pyroptosis","Gasdermin D pores and IL-1"],
      ["Ferroptosis","Iron-dependent lipid peroxidation"],
      ["Cuproptosis","Copper, linked to Wilson's disease"],
      ["PANoptosis","PANoptosome via ZBP1"]
    ], extra:["Phosphatidylserine flip"]},
    {id:"m2.2-match5", title:"Free radical and how it is removed", left:"Radical", right:"Removal", pairs:[
      ["Superoxide","SOD to H2O2"],
      ["Hydrogen peroxide","Catalase and glutathione peroxidase"],
      ["Hydroxyl radical","No enzymatic inactivation"],
      ["Peroxynitrite","Peroxiredoxins to HNO2"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m2.2", value: {
  title: "M2.2 · Cell Injury and Cell Death",
  tables: [
    {title: "ISR kinases", head: ["Kinase", "Senses"], rows: [
      ["PERK", "ER stress"], ["GCN2", "Amino acid deprivation"], ["PKR", "Viral dsRNA"], ["HRI", "Heme deprivation, oxidative stress"]
    ]},
    {title: "Adaptive versus terminal UPR", head: ["Feature", "Adaptive", "Terminal"], rows: [
      ["Stress", "Mild, manageable", "Massive or persistent"],
      ["Response", "Chaperones, less translation, ubiquitin-proteasome", "BH3-only proteins, caspases"],
      ["Outcome", "Survival", "Death"]
    ]},
    {title: "Necrosis versus apoptosis", head: ["Feature", "Necrosis", "Apoptosis"], rows: [
      ["Cell size", "Swelling", "Shrinkage"],
      ["Nucleus", "Pyknosis, karyorrhexis, karyolysis", "Nucleosome-size fragments"],
      ["Membrane", "Disrupted", "Intact"],
      ["Inflammation", "Frequent", "None"],
      ["Role", "Usually pathologic", "Often physiologic"]
    ]},
    {title: "Patterns of necrosis", head: ["Pattern", "Mechanism", "Example"], rows: [
      ["Coagulative", "Protein denaturation", "Solid organ infarct, not CNS"],
      ["Liquefactive", "Enzymatic action", "CNS, abscess"],
      ["Caseous", "Lysed cells in granuloma", "TB (not pathognomonic)"],
      ["Fat", "Lipases and saponification", "Acute pancreatitis"],
      ["Fibrinoid", "Immune complexes and fibrin", "PAN, malignant hypertension"]
    ]},
    {title: "Apoptosis pathways", head: ["Feature", "Intrinsic", "Extrinsic"], rows: [
      ["Trigger", "DNA damage, oxidative stress", "FasL, TNF"],
      ["Platform", "Cytochrome c + Apaf-1", "FADD"],
      ["Initiator", "Caspase-9", "Caspase-8"],
      ["Brake", "BCL2, IAPs", "FLIP"],
      ["Executioners", "Caspase-3, -6", "Caspase-3, -6"]
    ]},
    {title: "Regulated non-apoptotic death", head: ["Type", "Machinery", "Inflammatory?"], rows: [
      ["Necroptosis", "RIPK1-RIPK3, MLKL", "Yes"],
      ["Pyroptosis", "Caspases, GSDMD, IL-1", "Highly"],
      ["Ferroptosis", "Iron, lipid peroxidation", "Not stated"],
      ["PANoptosis", "ZBP1 PANoptosome", "Not stated"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
