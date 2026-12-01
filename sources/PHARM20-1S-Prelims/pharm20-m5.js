/* PHARM20 1st Sem Prelims · M5 Pharmacodynamics
   Source: our batch's trans, reupload version (Dra. Aileen T. Icban, July 14, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", after: "m4", module:
{
  id: "m5",
  short: "M5 · Pharmacodynamics",
  meta: "Module 5 · Dra. Aileen T. Icban · July 14, 2026",
  look: "vivid",
  sections: [
    {
      id: "m5-s1",
      title: "I. Pharmacodynamics and Receptor Theory",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Aileen Icban, and Katzung, B. G., & Trevor, A. J. (2024). Basic & Clinical Pharmacology (16th ed.). McGraw Hill. Built from the reupload file. Trans legend: brain = Must Know {MK}, notepad = Old Transes {OT}, book = Book {BK}, star = Highlighted {HL}. Several figures are labelled by the trans as AI-enhanced or AI-restored; they are kept with those labels."},
        {t:"case", label:"Question", kind:"question", prompt:"Opening case: a 68-year-old woman with chronic pain is transitioned from oral morphine to transdermal fentanyl. `0.1 mg` of fentanyl produces the same degree of analgesia as `10 mg` of morphine, and both relieve her pain to a comparable maximal extent. Which statement best explains this? A. Fentanyl has greater efficacy than morphine. B. Fentanyl is approximately `100` times more potent than morphine. C. Morphine has a lower EC50 than fentanyl. D. Fentanyl produces a higher maximal analgesic effect than morphine. E. The two drugs must have identical receptor affinity.", answer:"B. Fentanyl is approximately `100` times more potent than morphine.", rationale:"Same effect from a `100`-fold smaller dose (`10 ÷ 0.1`) = higher potency. The same maximal relief = equal efficacy."},
        {t:"list", items:[
          "**Pharmacodynamics (PD)**: the study of the biochemical and physiological effects of drugs and their mechanisms of action; in short, ==what the drug does to the body==.",
          "Knowing the **mechanism of action** guides what the clinical indication of a drug will be."
        ]},
        {t:"figure", slot:"m5-f1", label:"Figure No. 1", caption:"Pharmacokinetics vs pharmacodynamics.", describes:"Two columns. Pharmacokinetics (what the body does to the drug): absorption (how the drug enters the body), distribution (how it spreads in tissues and organs), metabolism (how the body breaks it down), excretion (how it is eliminated). Pharmacodynamics (what the drug does to the body): mechanism of action, drug-receptor interaction, dose-response relationship, therapeutic and toxic effects."},
        {t:"head", text:"Receptor"},
        {t:"list", items:[
          "**Receptor**: the drug target, where most ligands bind to produce an effect.",
          "However, ==selectivity is not absolute==; it varies with the dose given. Example: **β1-selective drugs** lose their selectivity as the dose increases."
        ]},
        {t:"table", title:"What drugs target (Figure No. 2)", head:["Target","Share","Trans example"], rows:[
          ["**Receptors**","`47%`","Beta-adrenergic agents (e.g. **albuterol**); muscarinic and nicotinic agonists"],
          ["**Enzymes**","`24%`","**HMG-CoA reductase inhibitors** (statins) inhibit the rate-limiting enzyme of cholesterol synthesis"],
          ["**Membrane transporters**","`7%`","**Hydrochlorothiazide** binds the sodium-chloride transporter"],
          ["**Voltage-gated channels**","`7%` (ion-gated channels in the figure)","**Amlodipine**, a calcium channel blocker"],
          ["**Other**","`15%`","Agents that neutralize, e.g. antacids (**aluminum hydroxide**, **sodium bicarbonate**) neutralize gastric HCl; monoclonal antibodies"]
        ]},
        {t:"figrow", figs:[
          {slot:"m5-f2", label:"Figure No. 2", caption:"Percentage of drug targets.", describes:"A pie chart: receptors 47%, enzymes 24%, other 15%, membrane transporters 7%, ion-gated channels 7% (Goodman & Gilman's, 14th ed.)."},
          {slot:"m5-f3", label:"Figure No. 3", caption:"Receptor occupancy vs drug concentration.", describes:"A sigmoid curve of receptor occupancy (%) against log dose; the dashed line marks 50% occupancy at log dose 0, and occupancy approaches 100% at higher doses."}
        ]},
        {t:"head", text:"Effector"},
        {t:"list", items:[
          "**Effector**: molecules that translate the drug-receptor interaction into a change in cellular activity.",
          "Examples: **adenylyl cyclase**; the ligand-gated Na⁺/K⁺ ion channel (**nicotinic acetylcholine receptor**).",
          "When stimulated, they set off several cascades that produce the biologic effect."
        ]},
        {t:"head", text:"Drug-receptor binding"},
        {t:"list", items:[
          "Binding follows the ==law of mass action==: drug (D) and receptor (R) combine reversibly to form a complex (DR) that elicits the response.",
          "Typically, occupancy of more than `50%` of receptors is reached at lower concentrations.",
          "As more receptors become bound, the response rises, approaching a maximum. The relationship is logarithmic; eventually the receptors get **saturated**.",
          "Example: with `100` receptors, binding `50` gives `50%` of the effect; giving `100 mg` binds all `100`, producing `100%` effect. Giving more no longer increases the effect, because the maximal effect is already reached.",
          "Reading Figure No. 3: X-axis = dose, Y-axis = percentage of receptor occupancy. At `0.1 mg`, only `10%` of receptors are bound."
        ]},
        {t:"table", title:"Binding terms", head:["Term","Definition","Relationship"], rows:[
          ["**Physiologic receptor**","Proteins that normally serve as receptors for endogenous regulatory ligands; most are in the cell membrane; selective","Drugs borrow these receptors"],
          ["**Affinity**","Ability of the drug to bind to the receptor; determined by checking the Kd","Direct relationship with drug binding"],
          ["**Dissociation constant (Kd)**","Concentration required to occupy `50%` of the receptors","Inverse relationship with occupancy: ==higher affinity, lower Kd=="],
          ["**Occupancy**","Fraction of receptors bound","More receptors bound = more occupied = more effect"]
        ]},
        {t:"list", items:["As affinity increases, a lower dose of the drug is needed for it to bind the receptor."]},
        {t:"note", label:"AI suggests", text:"The trans says the binding curve is logarithmic and that \"as you increase the affinity, more effect is seen\". The curve in Figure No. 3 is plotted against **log dose**, and what raises occupancy along it is a higher **dose**; a higher affinity shifts the whole curve to lower doses."},
        {t:"note", label:"Links to", text:"PHARM20 M1 Section IV introduced receptors, bonds, intrinsic activity and selectivity; M8 Adrenergic Agents uses β1 selectivity loss at high doses."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does giving more drug stop increasing the effect at some point? 2. Why does a drug with high affinity have a low Kd?", answer:"1. All receptors become bound (saturated), so the maximal effect is already reached. 2. Kd is the concentration that occupies `50%` of receptors; a drug that binds easily reaches that occupancy at a lower concentration."}
      ]
    },
    {
      id: "m5-s2",
      title: "II. Receptor Classes and Signal Transduction",
      blocks: [
        {t:"list", items:[
          "A receptor is a cellular macromolecule, usually a protein, to which the drug binds to initiate its effects.",
          "Some drugs bind the receptor and activate effectors and second messengers. The trans classifies receptors into four (Doc's discussion has five) by mechanism and duration of effect: **ligand-gated ion channels**, **G protein-coupled receptors (GPCRs)**, **enzyme-linked receptors**, **nuclear (intracellular) receptors**.",
          "Once bound, receptors **transduce** the signal across the membrane, often amplifying it through intracellular messengers.",
          "**Coupling**: binding of the receptor and the ligand, leading to transduction of the signal."
        ]},
        {t:"table", title:"Major classifications of receptors (Figures No. 4 and 5)", fromFig:"Figure No. 4", head:["Receptor class","Effector time scale","Examples"], rows:[
          ["**Ligand-gated ion channels** (ionotropic)","Milliseconds","Nicotinic ACh, GABA-A, glutamate receptors"],
          ["**G protein-coupled receptors**","Seconds","β-adrenergic, muscarinic, opioid receptors"],
          ["**Enzyme-linked receptors**","Minutes","Insulin and growth factor (tyrosine kinases)"],
          ["**Nuclear receptors** (intracellular)","Hours","Steroid, thyroid, retinoid receptors"]
        ]},
        {t:"figrow", figs:[
          {slot:"m5-f4", label:"Figure No. 4", caption:"Major classifications of receptors.", describes:"Four receptor channels with effector time scale and examples, ending with Drug (D) + Receptor (R) ⇌ DR → effector molecule → effect."},
          {slot:"m5-f5", label:"Figure No. 5", caption:"Major classifications of receptors (summary cards).", describes:"Ion channels: fast responses, ions in or out, msec to sec. GPCRs: activate G proteins that modulate effector enzymes or ion channels, sec to min. Kinase-linked: autophosphorylation and cascade signaling, min to hours. Nuclear: bind DNA to alter gene transcription over hours, persists."}
        ]},
        {t:"head", text:"1. Intracellular receptors for lipid-soluble agents"},
        {t:"list", items:[
          "Hormones that act by regulating gene expression have two therapeutically important consequences: (1) they produce their effects after a characteristic **lag period** of `30` minutes to several hours, and (2) their effects can **persist for hours or days** after the agonist concentration has fallen to zero.",
          "Example: **corticosteroids**. Only the **free (unbound)** corticosteroid is active, because most circulating corticosteroids are bound to plasma proteins.",
          "Sequence: it enters the cell → binds the receptor held by **HSP90** (heat-shock protein 90) → HSP90 is released → the glucocorticoid receptor complex enters the nucleus → gene transcription → mRNA production and protein synthesis → drug effect.",
          "Because this needs new protein synthesis, corticosteroids have a ==delayed onset== and are not used for immediate relief of acute asthma; their effects can last hours to days after the drug has been cleared."
        ]},
        {t:"figrow", figs:[
          {slot:"m5-f6", label:"Figure No. 6", caption:"Intracellular receptors: the ligand crosses the cell membrane.", describes:"A lipid-soluble ligand outside the cell membrane; inside, the nuclear membrane and an intracellular receptor."},
          {slot:"m5-f7", label:"Figure No. 7", caption:"The ligand binds the intracellular receptor.", describes:"Inside the nucleus the ligand has bound the receptor."},
          {slot:"m5-f8", label:"Figure No. 8", caption:"The complex alters DNA transcription.", describes:"The ligand-receptor complex sits on the DNA strand, altering transcription within the cell."}
        ]},
        {t:"head", text:"2. Ligand-regulated transmembrane enzymes, including receptor tyrosine kinases"},
        {t:"list", items:[
          "Mediate the first steps in signaling by **insulin** and growth factors, including **epidermal growth factor**.",
          "A **ligand** is any substance that binds a receptor, e.g. insulin, neurotransmitters such as acetylcholine, hormones such as epinephrine.",
          "Ligand binding causes **dimerization** of the receptor and a conformational change that activates the intracellular tyrosine kinase domain → **autophosphorylation** → phosphorylation of tissue-specific substrate proteins → intracellular signaling and the biologic response. This receptor is more on the phosphorylation of substrate protein.",
          "In enzyme-linked receptors, the transmembrane proteins are enzymes or closely associated with enzymes. The phosphorylation status of the enzyme may activate or inactivate it, giving various cellular responses."
        ]},
        {t:"figrow", figs:[
          {slot:"m5-f9", label:"Figure No. 9", caption:"Enzyme-linked receptor before binding.", describes:"Two ligands approach two separate enzyme-linked receptor halves in the membrane; ATP sits in the cytoplasm."},
          {slot:"m5-f10", label:"Figure No. 10", caption:"Ligand binding and dimerization.", describes:"Ligands bound, the two receptor halves pair up and ATP docks at the tyrosine residues."},
          {slot:"m5-f11", label:"Figure No. 11", caption:"Autophosphorylation.", describes:"Phosphate transferred to the tyrosines; ADP released."}
        ]},
        {t:"head", text:"3. Cytokine receptors (EPO and IFN)"},
        {t:"figtext", fig:{slot:"m5-f12", label:"Figure No. 12", caption:"Cytokine receptors.", describes:"Two separate receptors (R) with JAK attached. With cytokine bound they pair, JAKs phosphorylate the receptor tails (P-Y) and STAT; phosphorylated STATs pair and move toward the nucleus."}, head:"JAK-STAT pathway", paras:["Receptors for **erythropoietin** and **interferon**.","Ligand binding → receptor **dimerization** → activates **Janus kinases (JAKs)** → JAKs phosphorylate **STAT** (signal transducers and activators of transcription) → STATs dimerize, dissociate and translocate to the nucleus → gene transcription and the biologic response."]},
        {t:"head", text:"4. Ligand-gated and voltage-gated channels"},
        {t:"table", title:"Ligand-gated vs voltage-gated channels", head:["Channel","Trigger","Example and mechanism"], rows:[
          ["**Ligand-gated**","Neurotransmitter binding","**Acetylcholine** at the nicotinic receptor opens the channel: Na⁺ enters and K⁺ leaves; greater Na⁺ influx depolarizes the muscle membrane → Ca²⁺ release from the sarcoplasmic reticulum → **muscle contraction**."],
          ["**Voltage-gated**","Change in resting membrane potential (Na⁺ and K⁺ channels)","**Calcium channel blockers**; **lidocaine** blocks voltage-gated Na⁺ channels, preventing Na⁺ influx and action potentials → conduction blocked → loss of sensation (local anesthesia)."]
        ]},
        {t:"list", items:[
          "The receptor has a specific site to bind molecules or ligands: the ==Lock and Key Model==.",
          "In ligand-gated receptors, the membrane needs specific ligand-gated channels for hydrophilic molecules to move through it. The ligand binds, the gate opens; for ACh at nicotinic receptors, Na⁺ enters, an electrochemical gradient forms, and the cell depolarizes."
        ]},
        {t:"figrow", figs:[
          {slot:"m5-f13", label:"Figure No. 13", caption:"Lock and key model.", describes:"A ligand fitting the receptor site on a green channel protein in the membrane."},
          {slot:"m5-f14", label:"Figure No. 14", caption:"Ligand-gated receptor, closed.", describes:"Na⁺ outside, K⁺ inside; the ligand is not yet bound and the channel is closed."},
          {slot:"m5-f15", label:"Figure No. 15", caption:"Ligand-gated receptor, open.", describes:"The ligand is bound and Na⁺ flows through the open channel into the cell."}
        ]},
        {t:"table", title:"Table No. 1 · Major types of transmembrane ion channels {OT}", head:["Channel type","Mechanism of activation","Function"], rows:[
          ["**Ligand-gated**","Binding of ligand to channel","Altered ion conductance"],
          ["**Voltage-gated**","Change in transmembrane voltage gradient","Altered ion conductance"],
          ["**Second messenger-regulated**","Binding of ligand to a transmembrane receptor with a G protein-coupled cytosolic domain, leading to second messenger generation","Second messengers regulate ion conductance"]
        ]},
        {t:"head", text:"5. G proteins and second messengers"},
        {t:"list", items:[
          "Commonly seen in the sympathetic system: **β** and **α2** receptors.",
          "The ligand binds the receptor → structural change in the receptor → changes the shape of the G protein → the **α subunit separates** from the β and γ units.",
          "In the inactive state, the α subunit holds **GDP**. When epinephrine binds, ==GDP is replaced by GTP== on the α subunit, which dissociates from the βγ complex; α-GTP then acts on intracellular effectors.",
          "**Epinephrine** can bind α1, α2, β1 and β2 receptors, all GPCRs made of α, β and γ subunits; its effects depend on receptor subtype and distribution. β1 and β2 are coupled to **Gs**, which activates adenylyl cyclase → more **cAMP** → biologic response."
        ]},
        {t:"note", label:"AI suggests", text:"Two trans lines say the receptor \"reduces GTP to GDP\" or \"activates GTP to GDP\". The activation step is the reverse: GDP is released and **GTP** binds the α subunit; hydrolysis of GTP back to GDP (sped up by RGS proteins, Figure No. 19) switches the G protein off."},
        {t:"figrow", figs:[
          {slot:"m5-f16", label:"Figure No. 16", caption:"GPCR at rest.", describes:"A ligand approaches a G protein receptor; the G protein (α, β, γ) sits under it and an effector protein lies nearby."},
          {slot:"m5-f17", label:"Figure No. 17", caption:"Ligand bound, α subunit separates.", describes:"The ligand is bound; the α subunit has separated from β and γ."},
          {slot:"m5-f18", label:"Figure No. 18", caption:"α subunit activates the effector.", describes:"The α subunit reaches the effector protein, which lights up, activating other enzymes and effector proteins."}
        ]},
        {t:"figure", slot:"m5-f19", label:"Figure No. 19", caption:"G protein-coupled receptor (GPCR) activation cycle.", describes:"Basal: receptor with α-GDP plus βγ, inactive. Ligand binding stimulates GDP release and GTP binding to α; α-GTP and βγ modulate effectors (active). Hydrolysis of GTP returns α-GDP; the rate of hydrolysis is increased by RGS proteins."},
        {t:"table", title:"G protein families", head:["G protein","Action","Receptors"], rows:[
          ["**Gs**","Activates adenylyl cyclase → ↑ cAMP → activates **protein kinase A (PKA)**","Mostly β-adrenergic"],
          ["**Gi**","Inhibits adenylyl cyclase → ↓ cAMP. Epinephrine at α2 inhibits adenylyl cyclase; α2 inhibits norepinephrine release","Mnemonic ==\"MAD 2\"==: muscarinic 2, alpha 2, dopamine 2"],
          ["**Gq**","Activates **phospholipase C (PLC)** → cleaves PIP2 into **IP3** (releases intracellular Ca²⁺, contraction and other effects) and **DAG** (activates protein kinase C [PKC], more phosphorylation)","Muscarinic 1, muscarinic 3, alpha 1"]
        ]},
        {t:"list", items:["G proteins are classified into Gs, Gi and Gq; the other two are not well studied."]},
        {t:"columns", head:["Table No. 2 · Key ANS receptors {OT}","Table No. 3 · Major G protein families and actions"], cols:[
          ["M1, M3, α1 → **Gq** → activation of phospholipase C","M2, α2, D2 → **Gi** → inhibition of AC","β1, β2, D1 → **Gs** → activation of AC"],
          ["Gs → activates Ca²⁺ channels, activates AC","Gi → activates potassium channels, inhibits AC","Gq → activates phospholipase C","Go → inhibits Ca²⁺","G12/13 → diverse ion transporter interaction"]
        ]},
        {t:"note", label:"AI suggests", text:"Table No. 3 in the trans prints the last family as \"Gt2/13\"; Katzung names it **G12/13**."},
        {t:"head", text:"Doc's example"},
        {t:"list", items:[
          "Beta-1 → \"1\" heart. Beta-2 → \"2\" lungs.",
          "**Salbutamol** stimulates Gs → ↑ cAMP → **bronchodilation**. Beta-2 agonist binding alone would last only seconds; through the G protein-coupled cascade the effect is prolonged.",
          "Other bronchodilators: **albuterol**, **salmeterol**. {OT}"
        ]},
        {t:"ai", title:"Foundation: reading the three G protein pathways", items:[
          {p:"From the trans: Gs raises cAMP, Gi lowers it, and Gq works through PLC, IP3 and DAG. The rest of this box is an AI explanation of why that maps to the effects you will meet in M7 to M9."},
          {p:"cAMP activates PKA. In the heart, PKA phosphorylates calcium channels, so β1 (Gs) speeds and strengthens the beat. In airway smooth muscle, PKA promotes relaxation, so β2 (Gs) bronchodilates. Gi does the opposite: M2 slows the heart and α2 on the nerve ending cuts norepinephrine release. Gq raises intracellular calcium through IP3, so α1 contracts vascular smooth muscle and M3 contracts airway and gut smooth muscle."},
          {trick:"\"MAD 2\" go down (Gi); \"1 and 3\" squeeze with calcium (Gq: M1, M3, α1); β goes up (Gs).", label:"Memory trick"}
        ]},
        {t:"note", label:"Links to", text:"PHARM20 M7 Introduction to ANS, M8 Adrenergic Agents and M9 Cholinergic Agents build on these receptor-G protein pairings; MED20 and PED20 use salbutamol and corticosteroids in asthma."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why are corticosteroids not used for immediate relief of an acute asthma attack? 2. Why does lidocaine cause loss of sensation? 3. Why do α2 receptors reduce norepinephrine release?", answer:"1. They act through intracellular receptors that need gene transcription and new protein synthesis, so onset is delayed. 2. It blocks voltage-gated Na⁺ channels, so action potentials cannot be generated or conducted. 3. α2 couples to Gi, which inhibits adenylyl cyclase and lowers cAMP."}
      ]
    },
    {
      id: "m5-s3",
      title: "III. Receptor-Effector Coupling",
      blocks: [
        {t:"list", items:[
          "**Coupling**: the transduction process linking drug occupancy of receptors to the pharmacologic response; important for stimulation and protection of receptors.",
          "Signal transduction can go two ways: **signal amplification** (upon binding, effects are improved or amplified) or **desensitization and down-regulation** of receptors (upon binding, effects are reduced or diminished)."
        ]},
        {t:"head", text:"Signal amplification"},
        {t:"list", items:[
          "If a drug only activates a receptor to produce an effect, the efficacy or duration may be shorter.",
          "If effectors are activated = ==longer duration==; signal amplification prolongs the effect of drugs.",
          "Most enzyme-linked and G protein-linked receptors use a chain of other protein messengers to amplify the signal as it is relayed.",
          "Protein kinase cascade: one cell-surface receptor activates many G protein molecules → each G protein activates many adenylyl cyclases → each cAMP activates protein kinases → each activates several molecules of a specific enzyme. The end result is rapid production of high levels of the final product."
        ]},
        {t:"figure", slot:"m5-f20", label:"Figure No. 20", caption:"Signal amplification.", describes:"One activated receptor activates several G-α-GTP subunits, each activating adenylyl cyclase; many cAMP molecules activate PKA catalytic subunits, which act on many target enzymes."},
        {t:"head", text:"Desensitization and down-regulation of receptors"},
        {t:"list", items:[
          "**Tolerance and protection**: prolonged use of drugs (e.g. beta-agonists) diminishes their efficacy. To protect the cell, desensitization and down-regulation occur.",
          "**Arrestin binding**: during prolonged exposure, **GPCR kinases (GRKs)** phosphorylate the active GPCR, allowing **arrestin** to bind. Arrestin physically blocks the GPCR from activating other G proteins and halts further stimulation.",
          "Once the drug is discontinued, the GPCR is **recycled** back to the cell surface and can be restimulated.",
          "Repeated or continuous administration of an agonist (or antagonist) may change receptor responsiveness, to prevent potential damage to the cell."
        ]},
        {t:"figrow", figs:[
          {slot:"m5-f21", label:"Figure No. 21", caption:"Desensitization and down-regulation of receptors.", describes:"Panel 1, signaling and rapid desensitization: ligand-bound GPCR activates G proteins, βARK/GRK phosphorylates it, arrestin binds and drives arrestin-selective effectors. Panel 2, down-regulation by clathrin-mediated endocytosis: arrestin recruits AP2 and clathrin, dynamin pinches off the vesicle, the early endosome either recycles the receptor (resensitization) or sends it to the lysosome for degradation (down-regulation)."},
          {slot:"m5-f22", label:"Figure No. 22", caption:"Effects of repeated administration of agonist.", describes:"Repeated injections of an agonist such as epinephrine over a short time give smaller and smaller responses (tachyphylaxis or desensitization); after a period of rest, the drug again gives a response of the original magnitude."}
        ]},
        {t:"table", title:"Forms of desensitization", head:["Form","Definition","Trans example"], rows:[
          ["**Tachyphylaxis**","Phosphorylation or a similar chemical event renders the surface receptor unresponsive to the ligand","Figure No. 22"],
          ["**Homologous desensitization**","Rapid decline in a GPCR's response to an agonist due to an interaction between the two (same receptor)","The β-adrenoceptor, once bound, stimulates β-adrenoceptor kinase and protein kinase to raise cAMP; this also diminishes the β-adrenoceptor response"],
          ["**Heterologous desensitization**","Decline in a receptor's response due to a different receptor's signaling pathway","Epinephrine at β → ↑ cAMP → PKA → phosphorylation; epinephrine at α1 → PLC → IP3 and DAG → PKC. The β-adrenoceptor is diminished by prostaglandin receptors and α1 adrenoceptors"]
        ]},
        {t:"list", items:["In both homologous and heterologous forms there can be decline, but not of the same receptor in the heterologous form; both decrease the response."]},
        {t:"flow", label:"Diagram 1", title:"Summary of desensitization", nodes:[
          {t:"Drug introduced", sub:"Has effect"},
          {t:"Prolonged use", sub:"No effect, due to arrestin binding"},
          {t:"Drug discontinued", sub:"GPCR recycled and restimulated"},
          {t:"Drug reintroduced", sub:"Same mechanism repeats"}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a beta-agonist inhaler work less well with frequent use? 2. Why does the response return after a rest period?", answer:"1. GRKs phosphorylate the active receptor and arrestin binds it, blocking further G protein activation (desensitization and down-regulation). 2. Once the drug is stopped, the GPCR is recycled to the cell surface and can be restimulated."}
      ]
    },
    {
      id: "m5-s4",
      title: "IV. Dose Response and Efficacy",
      blocks: [
        {t:"head", text:"Receptor states"},
        {t:"list", items:[
          "Receptors exist in **active** and **inactive** states.",
          "**Constitutive activity**: receptors are mostly inactive but still keep a minimal baseline activity. Example: if an agonist raises heart rate to `100` bpm, the baseline without drug might still be `10` bpm, ==never `0`==.",
          "**Active receptors**: ligand binding shifts the system toward the active state; the response depends on the drug class."
        ]},
        {t:"table", title:"Drug class and receptor state (Figure No. 23)", head:["Drug class","Effect on receptor state","Trans example or note"], rows:[
          ["**Full agonist**","Shifts the equilibrium from inactive to active, activating most receptors","Heart rate to `100` bpm"],
          ["**Partial agonist**","Shifts from inactive to active, but with lower efficacy than a full agonist","Heart rate only to `50` bpm"],
          ["**Neutral antagonist**","Binds with no effect, no stimulation","An antagonist produces its effect only in the presence of the agonist"],
          ["**Basal receptor activity**","Not zero","Because of constitutive activity"],
          ["**Inverse agonist**","Shifts receptor activity from active to inactive","Does not produce the full agonist's effect"]
        ]},
        {t:"figure", slot:"m5-f23", label:"Figure No. 23", caption:"Receptor states.", describes:"Level of response against log drug concentration from a common baseline: full agonist rises highest, partial agonist rises less, neutral antagonist stays flat at basal activity, inverse agonist falls below basal. Beside each, the ratio of inactive to active receptors at saturating ligand shifts from mostly active (full agonist) to mostly inactive (inverse agonist)."},
        {t:"head", text:"Graded dose-response curve"},
        {t:"list", items:[
          "**Graded dose-response curve**: the effect of the drug in an individual.",
          "**Emax** = maximal effect the drug can produce; a measure of ==efficacy== (the plateau). Example: a drug producing `100%` bronchodilation.",
          "**EC50** = dose producing `50%` of Emax; an index of ==potency==. Example in the graph: `3 mg` produces `50%` maximal effect.",
          "EC50 correlates with **Kd**, the concentration at which `50%` of receptors are bound.",
          "**Bmax** = total concentration at which all receptors are bound.",
          "Example (Figure No. 25): Kd at `0.1 uM` means that at `0.1 uM`, `50%` of receptors are occupied; it does not mean `50%` of the effect. Kd is about the occupied receptors."
        ]},
        {t:"figrow", figs:[
          {slot:"m5-f24", label:"Figure No. 24", caption:"Graded dose-response curve.", describes:"Effect vs log dose in a single subject: a sigmoid curve rising to Emax, with EC50 marked at half the maximum."},
          {slot:"m5-f25", label:"Figure No. 25", caption:"Graded dose-response (binding) curve.", describes:"Percentage of maximal effect vs drug concentration: a hyperbola rising toward Bmax (total concentration of receptor sites); Kd, the equilibrium constant, is the concentration of free drug at which half-maximal binding is observed."},
          {slot:"m5-f26", label:"Figure No. 26", caption:"EC50 < Kd.", describes:"Two curves on a log dose axis: drug effect (blue) reaches 50% at 1 (EC50), while drug binding (red) reaches 50% at 10 (Kd)."}
        ]},
        {t:"list", items:[
          "Figure No. 26: EC50 = `1 mg`, Kd = `10 mg`. At `1 mg`, `50%` maximal effect is already produced; at `10 mg`, `50%` of receptors are bound.",
          "If EC50 < Kd, there are ==spare receptors==. If EC50 = Kd, there are NO spare receptors.",
          "Signal cascades let few receptors drive a full response, giving higher sensitivity: the tissue responds to lower agonist concentrations."
        ]},
        {t:"head", text:"Spare receptors"},
        {t:"list", items:[
          "A maximal response can occur when only a fraction of receptors is occupied; the remainder are **spare**. This makes tissues more sensitive to low agonist concentrations.",
          "Spare receptors are present when EC50 < Kd: fewer than `50%` of receptors are bound, yet `50%` maximal effect is produced, so not all receptors need to be bound for the effect.",
          "Significance: they can **amplify the signal**; even a low dose can produce maximal efficacy.",
          "With spare receptors, an **irreversible antagonist** first shifts the agonist curve rightward (spare receptors absorb the loss); only after the reserve is exhausted does Emax fall. Efficacy may still be maintained unless more irreversible antagonist is given.",
          "Most spare receptors are seen in the heart (the trans says cardiac smooth muscle): a small increase in **norepinephrine** dramatically affects cardiac contractility."
        ]},
        {t:"table", title:"Mechanism of spare receptors (Figure No. 27)", head:["Situation","Occupancy","Effect"], rows:[
          ["Standard receptor occupancy","Agonist binds `100%` of receptors","`100%` effect"],
          ["Spare receptors present","Only about `20%` bound","Same full effect"],
          ["Irreversible antagonist, with spare receptors","Some receptors blocked","Effect may be maintained, because functional spare receptors remain"],
          ["Irreversible antagonist, standard occupancy","Receptors blocked","Efficacy decreases"]
        ]},
        {t:"figure", slot:"m5-f27", label:"Figure No. 27", caption:"Mechanism of spare receptors.", describes:"Three panels: standard occupancy (all receptors occupied, full response); spare receptors present (about 20% occupied, still full cellular response through amplified GPCR, adenylyl cyclase and cAMP signaling); impact of an irreversible antagonist (some receptors blocked, the available functional receptors still give a full response). Key concept: maximal response is reached when a critical fraction of downstream signaling components is activated."},
        {t:"note", label:"AI suggests", text:"The trans places most spare receptors in \"cardiac smooth muscle\". Heart muscle is **cardiac** (striated) muscle, not smooth muscle; Katzung's classic spare-receptor example is the heart's response to catecholamines."},
        {t:"head", text:"Potency vs efficacy"},
        {t:"list", items:[
          "**Potency** = concentration of drug required to produce `50%` of its own maximal effect. Parameter of potency = **EC50**.",
          "**Efficacy** = maximum effect of the drug."
        ]},
        {t:"table", title:"Figure No. 28 drugs", fromFig:"Figure No. 28", head:["Drug","EC50","Efficacy","Reading"], rows:[
          ["Drug A","`5 mg`","`100`","Full agonist; as potent as C, more potent than B, more efficacious than C"],
          ["Drug B","`11 mg`","`100`","Full agonist; same efficacy as A but less potent"],
          ["Drug C","`5 mg`","`50`","Partial agonist; same EC50 as A, lower efficacy"]
        ]},
        {t:"figrow", figs:[
          {slot:"m5-f28", label:"Figure No. 28", caption:"Potency vs efficacy, three drugs compared.", describes:"Effect vs log dose for Drugs A (grey), B (blue) and C (red). A and B reach the same plateau; B lies to the right. C has its midpoint near A's but a lower plateau. Side panels define potency (concentration for 50% of own maximal effect) and efficacy (Emax)."},
          {slot:"m5-f30", label:"Figure No. 30", caption:"Dose response.", describes:"Drug C (green): ED50 0.08 µg, Emax 68%. Drug A (red): ED50 1.28 µg, Emax 100%. Drug B (blue): ED50 8.0 µg, Emax 38%. Legend: A high efficacy, intermediate potency; B low efficacy, low potency; C lower efficacy than A, high potency."}
        ]},
        {t:"list", items:[
          "Figure No. 30, which is the most potent? **Green/Drug C**: its EC50 of `0.1` is the lowest, so it needs only a minimal dose for the half-maximal effect.",
          "Which is the most efficacious? **Red/Drug A**."
        ]},
        {t:"head", text:"Notes: potency or efficacy?"},
        {t:"list", items:[
          "In choosing a drug, consider ==efficacy==, because we are after the effect. A very potent drug (minimal dosage) that does not produce the maximum effect is not considered first line.",
          "If the question is about **dosage**, it is asking about **potency**. {MK}",
          "If we are after the effect, like increasing heart rate or decreasing BP, it is **efficacy**."
        ]},
        {t:"figtext", fig:{slot:"m5-f29", label:"Figure No. 29", caption:"Drug response curve (AI restored).", describes:"Increase in heart rate vs drug dose (µg): a sigmoid curve with maximum response near 50 and ED50 at 1 µg; the effective dose range is shaded."}, head:"Reading Figure No. 29", paras:["What is the EC50 or ED50 of this drug? `1`.","Emax = `100mg` as printed.","**Bmax** = none, because this is a drug response curve, not a receptor occupancy curve."]},
        {t:"note", label:"AI suggests", text:"Emax is a maximal **effect**, read on the response axis (here an increase in heart rate of about `50`), not a dose in mg. The printed \"Emax = 100mg\" should be read as the maximal response, not a milligram value."},
        {t:"figtext", fig:{slot:"m5-f31", label:"Figure No. 31", caption:"Dose response (AI restored): loop vs thiazide diuretics.", describes:"Sodium excretion vs drug dose (mg/kg): loop diuretics (red) Emax 2.3, ED50 1.0; thiazide diuretics (blue) Emax 0.8, ED50 0.1."}, head:"Different targets: compare efficacy only", paras:["**Loop diuretics** (e.g. **furosemide**) act on the Na⁺-K⁺-2Cl⁻ (**NKCC2**) cotransporter in the thick ascending limb of the loop of Henle.","**Thiazide diuretics** act on the Na⁺-Cl⁻ (**NCC**) cotransporter in the distal convoluted tubule.","They bind different targets, so their potencies cannot be directly compared; potency comparisons are valid only for drugs on the same receptor or target. Efficacy (maximum diuretic effect) can be compared.","==Different mechanism or target = compare efficacy only, NOT potency.== Most efficacious = loop diuretics (furosemide)."]},
        {t:"case", label:"Question", kind:"question", prompt:"Case 1: the 68-year-old woman switched from oral morphine to transdermal fentanyl; `0.1 mg` fentanyl gives the same analgesia as `10 mg` morphine, with comparable maximal relief. Which statement is correct? (Choices A to E as in the opening case.)", answer:"B. Fentanyl is approximately `100x` more potent than morphine.", rationale:"If there is a dose, we are referring to potency. {MK}"},
        {t:"case", label:"Question", kind:"question", prompt:"Case 2: two loop diuretics, Drug X and Drug Y, are compared using graded dose-response curves of sodium excretion in healthy volunteers. Both reach the same maximal natriuresis, but Drug X's curve lies to the left. EC50 is `2mg` for X and `20mg` for Y. Which conclusion is most accurate? A. Drug Y is more potent than Drug X. B. Drug X has greater efficacy than Drug Y. C. Drug X is about `10x` more potent than Drug Y. D. Drug Y has lower EC50 than Drug X. E. Drug X will always be clinically superior to Drug Y.", answer:"C. Drug X is about `10x` more potent than Drug Y.", rationale:"The trans gives no key for Case 2. Same maximal effect = same efficacy; EC50 `20 ÷ 2` = `10`-fold lower for X, so X is about `10x` more potent. Both drugs act on the same target (loop diuretics), so potency can be compared."},
        {t:"case", label:"Question", kind:"question", prompt:"Case 3: a hypertensive patient is treated with Drug A (`10mg`) or Drug B (`50mg`) to achieve the same `20mmHg` reduction in blood pressure. Drug A cannot reduce BP by more than `25mmHg`, while Drug B can reach a `40mmHg` reduction. Which statement best describes these drugs? A. Same therapeutic index. B. Drug A is more potent, but Drug B has higher efficacy. C. Drug B is more potent because it has a higher maximal effect. D. Drug A has higher efficacy, but Drug B is more potent.", answer:"B. Drug A is more potent, but Drug B has higher efficacy.", rationale:"Drug A (`10mg`) for `20mmHg` = more potent. Drug B (`40mmHg` maximum) = more efficacious."},
        {t:"ai", title:"Foundation: why EC50 below Kd means spare receptors", items:[
          {p:"From the trans: Kd is the concentration that occupies half the receptors, EC50 is the concentration that gives half the maximal effect, and EC50 < Kd means spare receptors. The rest of this box is an AI explanation."},
          {p:"If every receptor had to be occupied for a full response, half the effect would need half the receptors, so EC50 would equal Kd. When signal amplification lets a small fraction of occupied receptors switch on the full cascade, half the effect appears long before half the receptors are filled, so EC50 sits to the left of Kd. The unoccupied receptors at full effect are the spare (reserve) receptors."},
          {trick:"Effect ahead of binding (EC50 left of Kd) = there is a reserve.", label:"Memory trick"}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can the potencies of furosemide and hydrochlorothiazide not be compared? 2. Why does an irreversible antagonist first shift the curve right in a tissue with spare receptors?", answer:"1. They act on different targets (NKCC2 vs NCC); potency comparisons are valid only on the same receptor or target, so only efficacy is compared. 2. The spare receptors absorb the loss, so full effect is still possible at higher agonist doses; Emax falls only after the reserve is exhausted."}
      ]
    },
    {
      id: "m5-s5",
      title: "V. Therapeutic Index and Safety",
      blocks: [
        {t:"head", text:"Graded vs quantal responses"},
        {t:"table", title:"Graded vs quantal responses", head:["Feature","Graded response","Quantal response"], rows:[
          ["Refers to","An **individual** (one subject or tissue)","A **population**"],
          ["Measures","How much effect a drug produces in one person or one tissue or organ","Percentage of individuals across a population who show a specified (all-or-none) response at each dose"],
          ["Response","Increases continuously with dose (e.g. `0%`, `20%`, `50%`, `80%`, `100%` effect)","Binary: occurs or does not (e.g. seizure abolished, or death)"],
          ["Plotted as","Continuous scale; each value is individual","% of population responding (frequency across many subjects)"],
          ["Yields","**EC50** (or ED50) and **Emax**; basis of efficacy; used to assess potency {MK}","**ED50**, **TD50** and **LD50** {MK}; basis of the therapeutic index"],
          ["Example","Drug A: `1 mg` → `20%` BP decrease, `2 mg` → `50%`, `4 mg` → `90%`","`140` students: `1 mg` → `14` (`10%`), `2 mg` → `70` (`50%`), `3 mg` → `112` (`80%`), `4 mg` → `140` (`100%`)"],
          ["Key question","How much effect does this dose produce in one individual?","What percentage of the population responds to this dose?"]
        ]},
        {t:"list", items:["Quantal: instead of measuring how much effect, it measures ==how many people responded==."]},
        {t:"head", text:"Quantal dose-effect curves"},
        {t:"list", items:[
          "Generate information regarding the **margin of safety**: they check which dose produces the therapeutic effect and which produces the subsequent toxic or lethal effect. {OT}",
          "Used in toxicology and pharmacoepidemiology. {OT}"
        ]},
        {t:"table", title:"Median doses", head:["Dose","Definition","Trans example"], rows:[
          ["**Median effective dose (ED50)**","Dose at which `50%` of individuals show the specified quantal (desired therapeutic) effect","At dose `1`; at `100 µg/kg`, `50%` show hypnosis"],
          ["**Median toxic dose (TD50)**","Dose producing a particular toxic or adverse effect in `50%` of individuals","At dose `10`"],
          ["**Median lethal dose (LD50)**","Dose causing death in `50%` of animals (experimental animal studies); the toxic effect measured is death","At `400 µg/kg`"],
          ["**LD1**","Dose at which `1%` of the population experiences a lethal effect",""],
          ["**ED99**","Dose at which `99%` of the population shows the desired (maximal) therapeutic effect",""]
        ]},
        {t:"figrow", figs:[
          {slot:"m5-f32", label:"Figure No. 32", caption:"Quantal dose-effect curve.", describes:"Cumulative percent of individuals responding vs dose, with three cumulative curves (therapeutic, toxic, lethal effect) and their frequency distributions beneath; ED50, TD50 and LD50 sit at the 50% line in increasing order."},
          {slot:"m5-f33", label:"Figure No. 33", caption:"Quantal concentration- and dose-response curves.", describes:"A: cumulative frequency distribution with EC50 at about 10 mg/L. B: hypnosis and death curves vs dose (µg/kg) with ED50 100, ED99, LD1 and LD50 400; therapeutic index LD50/ED50 = 400/100 = 4."}
        ]},
        {t:"head", text:"Therapeutic index (TI)"},
        {t:"list", items:[
          "Used to ==establish the safety of a drug==; it helps determine the margin between an effective dose and a toxic or lethal dose.",
          "**TI = LD50 ÷ ED50** (or TD50 ÷ ED50): the ratio of the median lethal (or toxic) dose to the median effective dose.",
          "Example: LD50 = `400 µg/kg`, ED50 = `100 µg/kg` → `400/100` = `4`.",
          "Higher TI = ==greater margin of safety==."
        ]},
        {t:"head", text:"Therapeutic window"},
        {t:"list", items:[
          "**Therapeutic window**: range of doses in which the drug is effective without producing severe adverse effects; the dose range between the minimum effective concentration and the onset of toxicity, the target zone for dosing.",
          "Dose range: **sub-therapeutic** (too low for the desired effect) → **therapeutic window** (effective with acceptable safety) → **toxic** (high enough for toxic or adverse effects).",
          "Example: effective dose `100 µg/kg`, toxic or lethal dose `400 µg/kg`, therapeutic window `100–400 µg/kg`. Within this range the drug is expected to be effective; beyond `400 µg/kg`, the risk of severe adverse effects increases."
        ]},
        {t:"table", title:"Factors affecting the therapeutic window", head:["Factor","Meaning"], rows:[
          ["**Narrow therapeutic window**","Requires careful dose monitoring; small changes in dose may lead to toxicity"],
          ["**Certain safety factor**","A measure of the margin of safety; how much separation exists between effective and toxic doses"],
          ["**Individual variation**","Age, genetics and organ function (liver, kidney) affect the window; different patients may need different doses to stay in it"]
        ]},
        {t:"head", text:"Narrow (low) vs wide (high) therapeutic index"},
        {t:"list", items:[
          "**Narrow (low) TI**: requires greater caution when dosing; even a small dose increase may markedly raise the probability of adverse effects.",
          "Trans note: Doc said narrow index, but the more appropriate term is **low index**, since narrow and wide describe the window.",
          "Drugs with a low therapeutic index {OT}: carbamazepine, **warfarin**, **digoxin**, phenytoin, **lithium**, theophylline, immunosuppressants (cyclosporine)."
        ]},
        {t:"figtext", fig:{slot:"m5-f34", label:"Figure No. 34", caption:"Cumulative quantal curves: therapeutic effect vs toxic effect.", describes:"% of population responding vs log dose: a green therapeutic-effect curve and, to its right, a red toxic-effect curve; dashed lines mark each 50% point."}, head:"Reading Figure No. 34", paras:["X-axis: dose of the drug. Y-axis: responders or percentage of the population responding.","ED50: find `50%` on the Y-axis, draw a horizontal line to the therapeutic curve, and read the dose on the X-axis.","A wider TI means a larger separation between ED50 and TD50/LD50; the ==farther apart the curves, the safer the drug==."]},
        {t:"head", text:"Therapeutic index, therapeutic window and margin of safety"},
        {t:"table", title:"Comparison of safety measures", head:["Measure","Definition","Trans example"], rows:[
          ["**Therapeutic index**","Ratio of median lethal (or toxic) dose to median effective dose; a good estimate of safety, comparing median (`50%`) values","LD50 `400` ÷ ED50 `100` = `4`"],
          ["**Therapeutic window**","Range of doses in which a drug is effective without causing unacceptable effects. A small gap needs close monitoring; a slight dose increase may cause toxicity","ED50 `100` to LD50 `400` = `100–400`"],
          ["**Margin of safety (MOS)**","A **stricter** measure than TI: MOS = LD1 ÷ ED99. It looks at the first appearance of toxicity (`1%`) while ensuring efficacy in almost the entire population (`99%`)","LD1 `10` ÷ ED99 `0.1` = `100` (formula image in the trans)"]
        ]},
        {t:"list", items:[
          "Because MOS considers the earliest toxicity and near-maximal therapeutic response, it is a more conservative assessment: TI is a good estimate, MOS a ==better and stricter predictor== of safety.",
          "**Individual variation**: both TI and MOS can vary among individuals, so the safe and effective dose may differ from one person to another.",
          "Standard margin of safety (figure formula): (LD1 ÷ ED99 - `1`) x `100`."
        ]},
        {t:"figure", slot:"m5-f35", label:"Figure No. 35", caption:"Dose summary and cumulative quantal response curve.", describes:"Blue therapeutic-effect curve with ED1, ED50 and ED99; red lethal-effect curve with LD1, LD50 and LD99, on a log dose scale. The hatched gap between ED99 and LD1 is the margin of safety (Goodman & Gilman's, 13th ed.)."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 1: What is the therapeutic window in Figure No. 36?", answer:"Approximately `1.6–3.0 ng/mL`.", rationale:"Lower limit (about `1.6 ng/mL`): the **minimum effective concentration (MEC)**, where the desired effect begins. Upper limit (about `2.9–3.0 ng/mL`): the **minimum toxic concentration (MTC)**, where adverse effects begin."},
        {t:"figure", slot:"m5-f36", label:"Figure No. 36", caption:"Relation of the therapeutic window of drug concentrations to therapeutic and adverse effects in the population.", describes:"Percentage of patients responding vs plasma drug concentration (ng/mL, log scale): a red therapeutic-response curve and a black adverse-effects curve to its right; the bracketed therapeutic window runs between them, about 1.6 to 3 ng/mL."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 2: What are the therapeutic window and therapeutic index in Figure No. 38?", answer:"ED50 = `1`, TD50 = `5`, TI = `5/1` = `5`.", rationale:"TI = `5` is a narrower (lower) therapeutic index than TI = `10`. Lower TI = narrower therapeutic index = more caution when adjusting the dose."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 3: What is the therapeutic index in Figure No. 37? Compare it with the previous graph.", answer:"ED50 ≈ `1 μg`, TD50 ≈ `10 μg`. Therapeutic window `1-10 μg`; therapeutic index `10/1` = `10`.", rationale:"With TI `10`, this drug has a wider margin than the TI `5` drug of Question 2."},
        {t:"note", label:"AI suggests", text:"The trans writes the Question 3 index as `10/1 = 1`. `10 ÷ 1` = `10`, which Figure No. 37 itself labels (therapeutic index = `10`) and which Question 2 compares against."},
        {t:"figrow", figs:[
          {slot:"m5-f37", label:"Figure No. 37", caption:"Therapeutic window and therapeutic index (TI = 10).", describes:"Increase in heart rate vs drug dose: red beneficial-effect curve with ED50 = 1.0 µg and blue adverse-effect curve with TD50 = 10 µg; the therapeutic window lies between; therapeutic index = 10."},
          {slot:"m5-f38", label:"Figure No. 38", caption:"Therapeutic window and therapeutic index (TI = 5).", describes:"Quantal dose-response curves: therapeutic effect with ED50 = 1, toxic effect with TD50 = 5, TI = 5. A side list of low therapeutic index drugs: digoxin (atrial fibrillation), warfarin (stroke prophylaxis), phenytoin (seizure disorder), valproic acid (epilepsy), lithium (bipolar disorder); and carbamazepine, warfarin, digoxin, phenytoin, lithium, theophylline, immunosuppressant (cyclosporine)."}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is the margin of safety stricter than the therapeutic index? 2. Why does a low TI drug like digoxin need careful dosing?", answer:"1. MOS compares the dose that first kills `1%` (LD1) with the dose that helps `99%` (ED99); TI compares only the median (`50%`) values. 2. Its effective and toxic doses are close, so a small dose increase may cause toxicity."}
      ]
    },
    {
      id: "m5-s6",
      title: "VI. Agonists and Antagonists",
      blocks: [
        {t:"list", items:[
          "**Receptor-mediated drug action**: to produce an effect, a drug must bind a receptor. Approximately `40–47%` of drugs act through receptor-mediated mechanisms.",
          "**Agonist**: binds a receptor and activates (stimulates) it, producing a biologic or pharmacologic response.",
          "**Antagonist**: binds a receptor but does not activate it; it blocks or prevents the action of an agonist."
        ]},
        {t:"figrow", figs:[
          {slot:"m5-f39", label:"Figure No. 39", caption:"Types of drug action.", describes:"Drug action branches into agonist and antagonist; agonist further splits into orthosteric and allosteric."},
          {slot:"m5-f45", label:"Figure No. 45", caption:"Type of drug action (AI-enhanced).", describes:"Types of drug action: agonist and antagonist; antagonist splits into receptor antagonist (competitive, non-competitive) and non-receptor antagonist (chemical, physiologic)."}
        ]},
        {t:"head", text:"Agonist binding sites"},
        {t:"list", items:[
          "**Orthosteric**: same binding site as the endogenous ligand, e.g. norepinephrine binding the β receptor.",
          "**Allosteric**: binding of the drug to a different site."
        ]},
        {t:"head", text:"Allosteric modulation of receptor function"},
        {t:"list", items:[
          "In the absence of an endogenous ligand, allosteric modulators function as antagonists (no effect).",
          "Since they bind the other site, they only modify the binding effect of the endogenous ligand."
        ]},
        {t:"table", title:"Positive vs negative allosteric modulation", head:["Type","Effect","Examples"], rows:[
          ["**Positive allosteric modulation (PAM)**","Increases potency (by decreasing EC50) or efficacy","**Cinacalcet** (site different from calcium on the calcium-sensing receptor); **benzodiazepines** (site different from GABA on the GABA receptor); **barbiturates**"],
          ["**Negative allosteric modulation (NAM)**","Lowers potency or efficacy","**Maraviroc** (HIV envelope gp120 binding to the CCR5 chemokine receptor) {OT}; **ticagrelor** and **cangrelor** (ADP binding at the orthosteric site on platelet P2Y12) {OT}"]
        ]},
        {t:"head", text:"Full, partial and inverse agonists"},
        {t:"table", title:"Agonist types", head:["Type","Response","Intrinsic activity"], rows:[
          ["**Full agonist**","Produces maximal response, reaches maximal efficacy","`1`"],
          ["**Partial agonist**","Submaximal response even when `100%` of receptors are bound (the trans says half maximal)","More than `0` but less than `1`"],
          ["**Inverse agonist**","Opposite effect: produces a conformational change but prefers the inactive state, shifting the receptor from active to inactive {OT}","Below `0` {OT}"]
        ]},
        {t:"note", label:"AI suggests", text:"The trans defines a partial agonist as producing a \"half maximal\" response. Katzung defines it as a **submaximal** response at full occupancy: any fraction between `0` and `1` (Figure No. 42 shows `70%`, the trans's heart-rate example `50%`)."},
        {t:"figrow", figs:[
          {slot:"m5-f40", label:"Figure No. 40", caption:"Agonists: full, partial and inverse.", describes:"Receptor response vs drug concentration from a basal activity line: full agonist rises highest, partial agonist plateaus lower, antagonist stays at basal, inverse agonist falls below basal."},
          {slot:"m5-f42", label:"Figure No. 42", caption:"Full vs partial agonist.", describes:"Drug response vs dose: full agonist ED50 0.1, Emax 100%; partial agonist ED50 0.1, Emax 70%; same potency, different efficacy."}
        ]},
        {t:"figtext", fig:{slot:"m5-f41", label:"Figure No. 41", caption:"Varenicline MOA.", describes:"A: nicotine binds nicotinic receptors on the dopamine neuron in the ventral tegmental area, giving rapid burst firing and dopamine release in the nucleus accumbens. B: no nicotine, little firing. C: varenicline blocks nicotine binding while partially stimulating the receptor, giving moderate dopamine release."}, head:"Partial agonist example: varenicline", paras:["Acts at the **nicotinic receptor**; used in **smoking cessation**.","Nicotine binding stimulates dopamine release (pleasure). Without nicotine, with the receptor blocked and no dopamine released, the patient has withdrawal.","Varenicline still releases dopamine, but less than a full agonist (about `50%`), lessening withdrawal. The dose is titrated until the patient copes without nicotine stimulation."]},
        {t:"note", label:"AI suggests", text:"The trans says varenicline \"blocks the nicotinic receptor\". It is a **partial agonist** at the α4β2 nicotinic receptor: it occupies the receptor (blocking nicotine) while giving partial stimulation, as the trans's own mechanism describes."},
        {t:"figrow", figs:[
          {slot:"m5-f43", label:"Figure No. 43", caption:"Inverse agonist effects on different receptors (AI-enhanced).", describes:"An inverse agonist binds the same receptor as the endogenous agonist but reduces the receptor's constitutive activity below basal. Examples: histamine, β-adrenergic, GABA, 5-HT and dopamine receptors (Katzung & Trevor's Examination & Board Review)."},
          {slot:"m5-f44", label:"Figure No. 44", caption:"MOA of propranolol as an inverse agonist (AI-enhanced).", describes:"Four panels at β-adrenergic receptors: system at rest (some receptors constitutively active, low cAMP), agonist activation (high cAMP, ↑ heart rate and contractility, bronchodilation), neutral antagonist (blocks agonist, keeps basal cAMP), propranolol as inverse agonist (stabilizes the inactive conformation, cAMP below basal, ↓ heart rate below resting, bronchoconstriction)."}
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"1. Your inverse agonist may function as an antagonist in the presence of a full agonist? 2. Your partial agonist, given with a full agonist, may act as an antagonist?", answer:"1. True, because it lessens the efficacy of the agonist. 2. True.", rationale:"Full agonist A alone gives efficacy `100`. Given with partial agonist B, the two compete for the receptor, lowering the efficacy of the full agonist: a partial agonist may act as a **competitive antagonist**."},
        {t:"head", text:"Antagonists"},
        {t:"list", items:[
          "An **antagonist** binds the receptor and produces no effect in the absence of an agonist. {OT}",
          "Has an ==intrinsic activity of `0`==. {OT}",
          "Classified into **non-receptor antagonists** (non-pharmacological: chemical, physiologic or functional) and **receptor antagonists** (pharmacological: competitive, non-competitive)."
        ]},
        {t:"table", title:"Non-receptor antagonists", head:["Type","Mechanism","Trans examples"], rows:[
          ["**Chemical antagonist**","Binds the drug directly","Chelation of mercury by **dimercaprol**; **protamine** binding **heparin**; antacids"],
          ["**Physiologic antagonist**","Does not bind the same receptor; opposing effects through different receptors","**Epinephrine** bronchodilates via β2 while **histamine** bronchoconstricts via H1; **glucocorticoids** raise blood sugar and **insulin** counteracts it"]
        ]},
        {t:"head", text:"Receptor antagonists"},
        {t:"list", items:["Refer to the receptor itself; may bind the same site as the endogenous ligand (orthosteric) or a different site (allosteric antagonist)."]},
        {t:"head", text:"Competitive and reversible antagonist"},
        {t:"list", items:[
          "Competes with the ligand; could be orthosteric or allosteric. {OT}",
          "Shifts the agonist log concentration-effect curve to the right, without change of slope or maximum: ==increased EC50, Emax unaffected==. {OT}",
          "Linear relationship between agonist dose ratio and antagonist concentration. {OT}",
          "Evidence of competition from binding sites. {OT}",
          "**Reduced agonist potency**. {OT}",
          "Reversible because increasing the agonist concentration can overcome the antagonist; a higher agonist dose is needed to reach maximal response.",
          "Example {OT}: hypertensive patients A and B both get **propranolol** `50mg`, baseline heart rate `110`. Patient A falls to `80`; patient B, who went running, only to `100`. Running released more catecholamines (norepinephrine and epinephrine), the agonists, which outcompete the antagonist."
        ]},
        {t:"note", label:"AI suggests", text:"The propranolol example gives the heart rates in mm/Hg; heart rate is measured in beats per minute. The point of the example is that more agonist overcomes a competitive antagonist."},
        {t:"figrow", figs:[
          {slot:"m5-f46", label:"Figure No. 46", caption:"Competitive vs non-competitive antagonism (AI-enhanced).", describes:"Response vs agonist concentration: no antagonist (blue); competitive antagonist (green) shifted right to the same maximum; non-competitive antagonist (red) with a lower maximum. Competitive: same site, increases EC50, Emax unchanged, surmountable. Non-competitive: different (reversible or allosteric) site, increases EC50, decreases Emax, cannot be overcome. Key takeaway: both decrease potency, only non-competitive reduces Emax."},
          {slot:"m5-f47", label:"Figure No. 47", caption:"Competitive and reversible antagonists (AI-enhanced).", describes:"Agonist alone (blue) and agonist plus competitive antagonist (red, 10x Kd) shifted in parallel to the right with Emax unchanged; surmountable. Higher antagonist potency gives a greater rightward shift."}
        ]},
        {t:"figrow", figs:[
          {slot:"m5-f48", label:"Figure No. 48", caption:"Agonist with competitive antagonist.", describes:"Agonist alone ED50 = 0.1; agonist plus competitive antagonist ED50 = 1.0; parallel rightward shift to the same 100% maximum."},
          {slot:"m5-f48b", label:"Figure No. 48 (second)", caption:"Agonist with increasing competitive antagonist.", describes:"Agonist alone ED50 0.1, then three curves shifted progressively right by increasing antagonist concentrations, all reaching the same maximum."}
        ]},
        {t:"note", label:"Source note", text:"The trans captions two stacked graphs together as Figure No. 48; the second is kept as Figure No. 48 (second)."},
        {t:"figtext", fig:{slot:"m5-f49", label:"Figure No. 49", caption:"Competitive antagonist: atenolol and isoprenaline.", describes:"Isoprenaline response vs dose. Black curve: heart rate increase, ED50 0.3. Blue: bronchodilation, ED50 1. Red: ED50 10. A 3.3-fold difference between 0.3 and 1, and a 10-fold difference between 1 and 10 (potency, ED50)."}, head:"What is the selectivity of atenolol?", paras:["Red = heart (heart rate); green = lungs (bronchodilation). Which is more inhibited?","It requires more mg of **isoproterenol** to restore the heart rate: **atenolol is more selective to beta 1** (heart) than beta 2. Only a small amount of agonist overcomes the block of bronchodilation, but a higher dose of isoproterenol is needed for the heart rate.","Dose 1: without atenolol, isoproterenol increases heart rate and bronchodilation. With atenolol, it competes with isoproterenol.","At the same dose, beta 2 was inhibited but not beta 1, as printed; an increased dose of the agonist (isoproterenol) defeats the antagonist, so bronchodilation (beta 2) is still produced."]},
        {t:"note", label:"AI suggests", text:"The atenolol notes conflict: one line says bronchodilation (β2) is \"first to be inhibited\" and that atenolol has more affinity for β1. Atenolol is **β1-selective**, so the **heart-rate** (β1) response is the one shifted further right and needs more isoproterenol to overcome; bronchodilation (β2) is little affected. Take the conclusion \"atenolol is more selective to beta 1\"."},
        {t:"head", text:"Non-competitive and irreversible antagonist"},
        {t:"list", items:[
          "Irreversible: they form a **covalent bond**.",
          "E.g. **phenoxybenzamine** and **phentolamine** are α-adrenoceptor antagonists; phenoxybenzamine is irreversible. Once bound, it cannot detach until a new receptor is produced.",
          "Effect: increasing the agonist dose does NOT increase efficacy.",
          "In comparison: competitive reduces ==potency== but efficacy is maintained; non-competitive reduces ==efficacy==."
        ]},
        {t:"table", title:"Batch 2028 notes on irreversible antagonists {OT}", head:["Point","Detail"], rows:[
          ["Binding","Bind covalently to the active site, reducing the number of receptors available to the agonist"],
          ["Curve","**Downward shift of Emax**, no shift of EC50"],
          ["Overcoming","Cannot be overcome by adding more agonist; even with more agonist, maximal efficacy cannot be reached"],
          ["Potency vs efficacy","Does not affect potency; it affects maximal efficacy (reduced agonist efficacy)"],
          ["Allosteric","Negative allosteric modulators are classified as non-competitive because they do not bind the same site as the ligand"],
          ["Why permanent","Most form strong, usually permanent covalent bonds; the receptor is shut down until the body makes a new one"]
        ]},
        {t:"head", text:"Pheochromocytoma"},
        {t:"list", items:[
          "A rare **catecholamine-secreting tumor** (more on epinephrine) derived from **chromaffin cells**. Epinephrine has equal affinity for alpha 1, alpha 2, beta 1 and beta 2.",
          "The main concern is **hypertensive emergency**. Parameters: heart rate and peripheral vascular resistance.",
          "**Alpha 1 adrenoceptors** are in vascular smooth muscle: more epinephrine → more vasoconstriction → more increase in blood pressure. You need a drug that inhibits vasoconstriction.",
          "Two drugs: **phenoxybenzamine** and **phentolamine**, both non-selective alpha adrenoceptor antagonists. Phenoxybenzamine (irreversible) is preferred; phentolamine is reversible."
        ]},
        {t:"note", label:"AI suggests", text:"The trans says \"to lower the heart rate, you need a drug that would inhibit vasoconstriction\". Blocking α1 vasoconstriction lowers **blood pressure** (peripheral resistance), not heart rate."},
        {t:"case", label:"Question", kind:"question", prompt:"Why is phenoxybenzamine preferred over phentolamine in the management of pheochromocytoma?", answer:"Phenoxybenzamine is an irreversible antagonist that decreases the maximal efficacy of catecholamines; the tumor's continuous epinephrine secretion would outcompete the competitive phentolamine. {OT}", rationale:"Increased epinephrine causes hypertension from severe vasoconstriction, so alpha blockers are given; both are non-selective alpha adrenoceptor antagonists, but only phenoxybenzamine cannot be surmounted."},
        {t:"table", title:"Table No. 4 · Competitive vs non-competitive antagonist {OT}", head:["Feature","Competitive antagonist","Non-competitive antagonist"], rows:[
          ["Mechanism of action","Competes with the agonist for binding to the receptor; prevents the agonist from binding and activating it","Binds a site other than the agonist site, causing a conformational change that prevents activation, or binds the active site irreversibly"],
          ["Reversibility","Often reversible; overcome by increasing agonist concentration","Reversible (allosteric) or irreversible (covalent binding to active or allosteric site); increasing agonist cannot overcome it if irreversible"],
          ["Effect on agonist dose-response curve","Increased EC50, Emax unaffected, reduced agonist potency","Downward shift of Emax, no shift of EC50, reduced agonist potency (as printed)"],
          ["Clinical use","Reverse the effects of agonist overdose or modulate physiological responses","When prolonged or complete blockade is wanted even at high agonist concentrations"]
        ]},
        {t:"note", label:"AI suggests", text:"Table No. 4 lists \"reduced agonist potency\" under the non-competitive column too. With no shift of EC50, a non-competitive antagonist reduces agonist **efficacy**, as the Batch 2028 notes say."},
        {t:"head", text:"Case questions"},
        {t:"case", label:"Question", kind:"question", prompt:"1. A 67-year-old with DVT and pulmonary embolism is on an hourly heparin drip; due to a calculation error it runs `100` times faster than it should. Protamine sulfate is given. What is its mechanism? a. Chemical antagonist. b. Functional agonist. c. Partial agonist. d. Partial antagonist. e. Agonist.", answer:"a. Chemical antagonist.", rationale:"Protamine counters heparin by binding the heparin itself, not the receptor. Another chemical antagonist: antacid."},
        {t:"case", label:"Question", kind:"question", prompt:"2. With picrotoxin present, diazepam is less efficacious at causing sedation regardless of dose. Picrotoxin alone has no sedative effect even at high doses. Which is correct? a. Picrotoxin is a competitive antagonist. b. Diazepam is a full agonist, picrotoxin a partial agonist. c. Diazepam is less potent than picrotoxin. d. Picrotoxin is a non-competitive antagonist.", answer:"d. Picrotoxin is a non-competitive antagonist.", rationale:"Picrotoxin alone has no effect (a partial agonist would produce one). Diazepam's effect is lesser and does not reach the maximum."},
        {t:"case", label:"Question", kind:"question", prompt:"3. AJ, a 40-year-old diabetic in acute asthma exacerbation, receives salbutamol nebulization and hydrocortisone (glucocorticoid). Insulin is given to counteract the glucocorticoid's hyperglycemia. This is an example of? a. Chemical antagonism. b. Chemical antagonism. c. Partial agonist. d. Physiologic antagonism.", answer:"d. Physiologic antagonism.", rationale:"Glucocorticoid raises blood sugar and insulin lowers it: opposing effects."},
        {t:"case", label:"Question", kind:"question", prompt:"4. To achieve complete pain relief with naloxone present, a higher morphine concentration is needed. Naloxone alone has no effect. Which is correct? a. Naloxone is a competitive antagonist. b. Morphine is a full agonist and naloxone a partial agonist. c. Morphine is less efficacious than naloxone. d. Morphine is less potent than naloxone.", answer:"a. Naloxone is a competitive antagonist.", rationale:"Naloxone has no effect alone but competes with morphine for the same receptor; because the blockade is competitive (reversible), more morphine overcomes it and restores maximal relief."},
        {t:"ai", title:"Foundation: telling antagonists apart from the curve", items:[
          {p:"From the trans: competitive antagonists shift the agonist curve right with the same Emax; irreversible (non-competitive) antagonists lower Emax with no EC50 shift; chemical and physiologic antagonists do not act on the agonist's receptor. The rest of this box is an AI checklist."},
          {p:"Ask three questions. Does more agonist restore the full effect? Yes = competitive (naloxone vs morphine). No = non-competitive (picrotoxin vs diazepam, phenoxybenzamine vs epinephrine). Does the antagonist touch the agonist molecule itself? Yes = chemical (protamine and heparin). Does it act through a different receptor with an opposite effect? Yes = physiologic (insulin vs glucocorticoid, epinephrine vs histamine)."},
          {trick:"Competitive: Count on more agonist. Non-competitive: No amount of agonist helps.", label:"Memory trick"}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a runner on propranolol keep a higher heart rate than a walker on the same dose? 2. Why can a partial agonist act as an antagonist?", answer:"1. Running releases more catecholamines, the agonists, which outcompete the competitive antagonist. 2. It occupies receptors the full agonist would use but gives a smaller response, so the combined effect falls below the full agonist's maximum."}
      ]
    },
    {
      id: "m5-s7",
      title: "VII. Variations in Drug Responsiveness",
      blocks: [
        {t:"head", text:"Antimicrobial pharmacodynamics"},
        {t:"figtext", fig:{slot:"m5-f50", label:"Figure No. 50", caption:"Sulfonamides, trimethoprim and quinolones.", describes:"Folate pathway: p-aminobenzoic acid → (dihydropteroate synthase, blocked by sulfonamides, which compete with PABA) → dihydrofolic acid → (dihydrofolate reductase, blocked by trimethoprim) → tetrahydrofolic acid → purines → DNA."}, head:"Targets distinct from the host", paras:["Macromolecules that serve metabolic, replicative and structural needs distinct from the host are the targets.","The mechanism differs by drug class: inhibit an enzyme (**dihydropteroate synthase**, **dihydrofolate reductase**), inhibit protein synthesis, or inhibit the cell wall.","Not classified based on receptors."]},
        {t:"head", text:"Tolerance, tachyphylaxis and supersensitivity"},
        {t:"list", items:["Variations in drug responsiveness explain why drug responses are sometimes \"lost\"."]},
        {t:"table", title:"Variations in drug responsiveness", head:["Variation","Definition","Key features"], rows:[
          ["**Tolerance**","Responsiveness decreases as a consequence of continuous drug administration","Mechanism is desensitization; the decrease is seen over a longer time"],
          ["**Tachyphylaxis**","Responsiveness diminishes rapidly after administration","Decrease seen abruptly; over minutes to hours; ==not overcome by a higher dose==; mechanism is acute desensitization"],
          ["**Supersensitivity**","Adaptation to prolonged suppression of signaling, usually as enhanced receptor expression","Most noticeable when the inhibitor is abruptly withdrawn; causes **upregulation** of receptors, so more receptors are present to bind the agonist"]
        ]},
        {t:"list", items:[
          "Mechanisms of tachyphylaxis (acute desensitization): prolonged stimulation leads to inhibition of the GPCR (printed as \"betahistine\") → decreased response; **endocytosis of receptors** (down-regulation); **signaling cascade**: the substrate needed to stimulate the effector cells is decreased, so the response diminishes.",
          "Notes: both tolerance and tachyphylaxis decrease drug response. ==Long-term → tolerance. Abrupt → tachyphylaxis.==",
          "**Propranolol** given for a long period causes upregulation of receptors, being an antagonist. If withdrawn abruptly, more NE binds the receptors: a **rebound effect**, same as **clonidine**. Some drugs, especially antagonists, require **tapering** of the dose."
        ]},
        {t:"note", label:"AI suggests", text:"\"Betahistine\" in the tachyphylaxis list is almost certainly a mishearing of **β-arrestin**, which binds the phosphorylated GPCR and stops further signaling (Section III, Figure No. 53). Betahistine is an antivertigo drug."},
        {t:"note", label:"AI suggests", text:"The supersensitivity notes say it is seen \"when an agonist is given for a longer period\". The trans's own example and notes (propranolol, upregulation after prolonged **antagonist** use) show the intended meaning: supersensitivity follows prolonged antagonist (suppressed signaling) exposure."},
        {t:"table", title:"Receptor regulation notes", head:["Change","Cause"], rows:[
          ["**Down-regulation** of receptors","Prolonged administration of agonists"],
          ["**Up-regulation** of receptors","Prolonged administration of antagonists, leading to supersensitivity"],
          ["**Desensitization**","Receptor uncoupling, internalization, down-regulation"]
        ]},
        {t:"figrow", figs:[
          {slot:"m5-f51", label:"Figure No. 51", caption:"Upregulation and downregulation of receptors.", describes:"Three nerve terminals: before drug treatment (normal receptors), after chronic agonist (receptors down-regulated, fewer), after chronic antagonist (receptors up-regulated, more)."},
          {slot:"m5-f52", label:"Figure No. 52", caption:"Differences in drug response modulation: tolerance, tachyphylaxis and supersensitivity.", describes:"Tolerance (chronic desensitization): response shrinks over days to weeks with continuous agonist, via receptor adaptation and down-regulation. Tachyphylaxis (acute desensitization): response shrinks within seconds to minutes, via receptor decoupling (phosphorylation and arrestin). Supersensitivity (upregulation): after drug cessation, a new agonist exposure gives an exaggerated response because receptors were up-regulated."},
          {slot:"m5-f53", label:"Figure No. 53", caption:"Mechanisms of tachyphylaxis: acute desensitization.", describes:"I. Receptor desensitization: GRK phosphorylates the receptor and β-arrestin binds, decoupling it. II. Receptor down-regulation by endocytosis and lysosomal degradation. III. Signaling cascade desensitization with inhibitory feedback (reduced cAMP, increased PDE4). IV. Substrate or neurotransmitter depletion in the presynaptic terminal (e.g. amphetamine)."}
        ]},
        {t:"head", text:"Biased agonism"},
        {t:"figtext", fig:{slot:"m5-f54", label:"Figure No. 54", caption:"Biased agonism.", describes:"A: conventional agonism, two agonists at the same receptor each trigger response 1 and response 2 similarly. B: biased agonism, the red agonist favors response 1 and the green agonist favors response 2 at the same receptor."}, head:"One receptor, different outputs", paras:["**Biased agonism**: the property of an agonist to stabilize one receptor conformation relative to another and so set off a qualitatively distinct set of cellular events.","When a receptor is stimulated it may activate several pathways; in biased agonism, some receptors stimulate a certain G protein. Example: **carvedilol**.","There are only a few studies; research is ongoing."]},
        {t:"head", text:"General mechanisms of variation in drug responsiveness"},
        {t:"table", title:"Pharmacodynamic vs pharmacokinetic causes", head:["Cause","Mechanism","Trans examples"], rows:[
          ["**Pharmacodynamic**","Variation in the concentration of endogenous receptor ligand","Propranolol in pheochromocytoma; a walking patient on propranolol has a reduced heart rate, a running patient has more NE and a smaller decrease"],
          ["**Pharmacodynamic**","Alterations in the number or function of receptors (depends on receptor number and presence of antagonists)","**Clonidine** (HPN crisis) inhibits NE release → upregulation; abrupt removal may cause **rebound hypertension**"],
          ["**Pharmacokinetic**","Alteration in the concentration of drug reaching the receptor (absorption, distribution, metabolism, excretion); the same drug may give different responses","Age (elderly vs pediatric PK profile), weight, sex, disease state, liver and kidney function"],
          ["**Distal to the receptor**","Changes in components of response distal to the receptor","Patient characteristics that limit the response: age and general health, severity and pathophysiologic mechanism of the disease"]
        ]},
        {t:"note", label:"AI suggests", text:"The trans lists **clonidine** as an alpha-2 antagonist. Clonidine is a central alpha-2 agonist; that is why it inhibits NE release and why abrupt withdrawal causes rebound hypertension."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why must propranolol be tapered rather than stopped abruptly? 2. Why is a higher dose useless in tachyphylaxis?", answer:"1. Long-term antagonist use up-regulates receptors (supersensitivity); sudden withdrawal lets NE act on the extra receptors, causing rebound tachycardia and hypertension. 2. Acute desensitization (receptor phosphorylation, arrestin binding, endocytosis, substrate depletion) leaves too few working receptors or substrate, so more drug cannot restore the response."}
      ]
    },
    {
      id: "m5-s8",
      title: "VIII. Questions and Post-Test",
      blocks: [
        {t:"case", label:"Question", kind:"question", prompt:"A 45-year-old with chronic back pain has taken oxycodone for six months. Initially `5 mg` gave significant relief; now `20 mg` is needed for the same analgesia. Which term best describes this? Choices: tachyphylaxis, supersensitivity, drug tolerance.", answer:"Drug tolerance.", rationale:"Longer duration (`6` months); after chronic use the dose must be increased for relief."},
        {t:"case", label:"Question", kind:"question", prompt:"A patient with stable angina is prescribed isosorbide dinitrate, with a `10-12` hour nitrate-free interval each day. Without it, rapid development of tolerance, likely from oxidative stress and depletion of sulfhydryl groups, is termed: tolerance, tachyphylaxis or supersensitivity?", answer:"Tachyphylaxis.", rationale:"There is rapid development of tolerance."},
        {t:"case", label:"Question", kind:"question", prompt:"A patient on propranolol for hypertension for two years abruptly stops it. Within `24` hours: severe tachycardia and a spike in blood pressure. Best explanation: upregulation of receptors, downregulation of receptors, or tachyphylaxis?", answer:"Upregulation of receptors.", rationale:"Propranolol is an antagonist; antagonist → upregulation of receptors. There is supersensitivity of the receptor, causing withdrawal."},
        {t:"case", label:"Question", kind:"question", prompt:"An asthmatic frequently uses albuterol, a beta-2 agonist. Within minutes of repeated high-dose inhalations, bronchodilation diminishes due to receptor phosphorylation and sequestration. What is the cellular mechanism? Choices: desensitization, pharmacokinetic tolerance, enzyme induction, supersensitivity.", answer:"Desensitization.", rationale:"Pharmacokinetic tolerance is ruled out because there is no effect on ADME. Agonist exposure causes down-regulation of receptors."},
        {t:"figtext", fig:{slot:"m5-pt2", label:"Question graph", caption:"Graph for the full vs partial agonist questions.", describes:"Effect vs concentration (M): Drug 1 (blue) rises to a higher plateau; Drug 2 (red) plateaus lower; dashed lines mark their midpoints."}, head:"Which drug is partial, which is full?", paras:["Which drug is a partial agonist? **Red**: partial efficacy relative to the full agonist (blue).","Which drug is a full agonist? **Blue**: it produced the maximum possible response relative to red."]},
        {t:"case", label:"Question", kind:"question", prompt:"There are spare receptors if Kd < EC50. True or false?", answer:"False.", rationale:"Spare receptors exist when Kd > EC50: the response reaches `50%` of its maximum at a concentration lower than that needed to occupy `50%` of the receptors."},
        {t:"case", label:"Question", kind:"question", prompt:"It refers to the concentration (EC50) or dose (ED50) of a drug required to produce `50%` of that drug's maximal effect.", answer:"Potency."},
        {t:"figtext", fig:{slot:"m5-pt1", label:"Post-test graph", caption:"Post-test: which is more potent?", describes:"Effect vs dose: Drug B (blue) curve lies to the left of Drug A (red); both reach the same maximum."}, head:"Post-test", paras:["Which is more potent, Drug A (red) or Drug B (blue)?","**Drug B (blue)**: it has a lower EC50."]},
        {t:"figure", slot:"m5-f55", label:"Figure No. 55", caption:"Mechanism of action of naloxone.", describes:"Opioid molecules and naloxone compete for the same receptor binding site; naloxone occupies the active site without activating the receptor."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is the nitrate case tachyphylaxis and the oxycodone case tolerance? 2. Why is the albuterol case not pharmacokinetic tolerance?", answer:"1. Nitrate tolerance develops rapidly within the day, while oxycodone needs months of use. 2. Nothing changed in absorption, distribution, metabolism or excretion; the receptor itself was phosphorylated and sequestered."}
      ]
    },
    {
      id: "m5-s9",
      title: "IX. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "PD → what the drug does to the body; receptors are `47%` of drug targets.",
          "Higher affinity → lower Kd; EC50 < Kd → spare receptors.",
          "Gs ↑ cAMP (β), Gi ↓ cAMP (M2, α2, D2), Gq → PLC, IP3, DAG (M1, M3, α1).",
          "Potency → EC50 (dose questions); efficacy → Emax (effect questions); different targets → compare efficacy only.",
          "TI = LD50 ÷ ED50; MOS = LD1 ÷ ED99 is stricter; low TI → warfarin, digoxin, lithium, phenytoin.",
          "Intrinsic activity: full `1`, partial `0-1`, antagonist `0`, inverse below `0`.",
          "Competitive → EC50 up, Emax same (naloxone); irreversible → Emax down (phenoxybenzamine).",
          "Tolerance slow, tachyphylaxis rapid, antagonist withdrawal → upregulation and rebound."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Receptor Theory",
    "Pharmacodynamics → what the drug does to the body",
    "Targets → receptors `47%`, enzymes `24%`, transporters `7%`, other `15%`",
    "Hydrochlorothiazide → sodium-chloride transporter",
    "Statins → HMG-CoA reductase, amlodipine → calcium channel",
    "β1 selectivity lost at high doses",
    "Effector → adenylyl cyclase, nicotinic ACh channel",
    "Law of mass action → D + R ⇌ DR → effect",
    "Affinity ↑ → Kd ↓",
    "Kd → concentration that occupies `50%` of receptors",
    "## II. Receptor Classes",
    "Ligand-gated → milliseconds, nicotinic ACh, GABA-A",
    "GPCR → seconds, β-adrenergic, muscarinic, opioid",
    "Enzyme-linked → minutes, insulin, growth factors",
    "Nuclear → hours, steroid, thyroid, retinoid",
    "Corticosteroids → HSP90 released, gene transcription, delayed onset",
    "Receptor tyrosine kinase → dimerization, autophosphorylation",
    "Cytokine (EPO, interferon) → JAK-STAT",
    "Lidocaine → blocks voltage-gated Na⁺ channels",
    "GPCR activation → GDP replaced by GTP on α",
    "Gs → ↑ cAMP → PKA (β1, β2, D1)",
    "Gi → ↓ cAMP, MAD 2 (M2, α2, D2)",
    "Gq → PLC → IP3 (Ca²⁺) and DAG (PKC), M1, M3, α1",
    "Salbutamol → Gs, ↑ cAMP, bronchodilation",
    "## III. Coupling",
    "Signal amplification → longer, larger effect",
    "GRK phosphorylates GPCR → arrestin binds → no more G protein activation",
    "Drug stopped → GPCR recycled",
    "Homologous → same receptor, heterologous → different receptor pathway",
    "## IV. Dose Response",
    "Constitutive activity → baseline never `0`",
    "Emax → efficacy, EC50 → potency",
    "Bmax → all receptors bound",
    "EC50 < Kd → spare receptors",
    "- EC50 `1 mg`, Kd `10 mg` example",
    "Irreversible antagonist with spare receptors → right shift first, then Emax falls",
    "Dosage question → potency, effect question → efficacy",
    "Furosemide vs thiazide → different targets → compare efficacy only",
    "Fentanyl `0.1 mg` = morphine `10 mg` → `100x` more potent",
    "## V. Therapeutic Index",
    "Graded → individual, EC50 and Emax",
    "Quantal → population, ED50, TD50, LD50",
    "TI = LD50 ÷ ED50 → `400/100` = `4`",
    "Therapeutic window → `100–400 µg/kg`",
    "MOS = LD1 ÷ ED99 → stricter",
    "Low TI → carbamazepine, warfarin, digoxin, phenytoin, lithium, theophylline, cyclosporine",
    "MEC to MTC → `1.6–3.0 ng/mL`",
    "## VI. Agonists and Antagonists",
    "Orthosteric → same site, allosteric → different site",
    "PAM → cinacalcet, benzodiazepines, barbiturates",
    "NAM → maraviroc, ticagrelor, cangrelor",
    "Intrinsic activity → full `1`, partial `0-1`, antagonist `0`, inverse below `0`",
    "Varenicline → partial agonist for smoking cessation",
    "Propranolol → inverse agonist at β receptors",
    "Chemical antagonist → protamine-heparin, dimercaprol-mercury",
    "Physiologic antagonist → insulin vs glucocorticoid, epinephrine vs histamine",
    "Competitive → EC50 ↑, Emax unchanged, surmountable",
    "Irreversible → Emax ↓, EC50 unchanged, covalent",
    "Pheochromocytoma → phenoxybenzamine preferred over phentolamine",
    "Atenolol → β1 selective",
    "## VII. Variations",
    "Sulfonamides → dihydropteroate synthase, trimethoprim → dihydrofolate reductase",
    "Tolerance → slow, desensitization",
    "Tachyphylaxis → rapid, not overcome by higher dose",
    "Supersensitivity → upregulation after antagonist withdrawal",
    "Propranolol, clonidine → taper, rebound",
    "Biased agonism → carvedilol",
    "## VIII. Questions",
    "Oxycodone `5 mg` → `20 mg` over `6` months → tolerance",
    "Nitrate-free interval → prevents tachyphylaxis",
    "Albuterol overuse → desensitization",
    "Lower EC50 → more potent",
    "## Commonly confused",
    "Potency vs efficacy → EC50 vs Emax",
    "Kd vs EC50 → binding vs effect",
    "TI vs MOS → LD50/ED50 vs LD1/ED99",
    "Competitive vs irreversible → EC50 shift vs Emax drop",
    "Chemical vs physiologic antagonist → binds the drug vs opposite receptor",
    "Tolerance vs tachyphylaxis → slow vs rapid",
    "Downregulation vs upregulation → chronic agonist vs chronic antagonist"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Pharmacodynamics is best summarized as:", lvl:1, opts:["What the drug does to the body", "What the body does to the drug", "How the drug is excreted unchanged", "How the drug is named and sold"], a:0, r:"PD is what the drug does to the body. (Sec. I)"},
      {q:"What share of drugs act on receptors in Figure No. 2?", lvl:1, opts:["`7%`", "`15%`", "`24%`", "`47%`"], a:3, r:"Receptors `47%`, enzymes `24%`, other `15%`, transporters `7%`. (Sec. I)"},
      {q:"Hydrochlorothiazide targets a:", lvl:1, opts:["Nuclear receptor", "Voltage-gated channel", "Membrane transporter", "Tyrosine kinase receptor"], a:2, r:"It binds the sodium-chloride transporter. (Sec. I)"},
      {q:"Statins act on which type of target?", lvl:1, opts:["Receptor", "Ion channel", "Transporter", "Enzyme"], a:3, r:"HMG-CoA reductase inhibitors act on an enzyme. (Sec. I)"},
      {q:"Why do β1-selective drugs affect β2 receptors at high doses?", lvl:2, opts:["Selectivity is lost as dose rises", "They become irreversible at high doses", "They are converted to β2 agonists", "Their Kd rises with each dose"], a:0, r:"Selectivity is not absolute; it varies with the dose. (Sec. I)"},
      {q:"Which is an effector in the trans?", lvl:1, opts:["Heparin sodium", "Serum albumin", "Heat-shock protein 90", "Adenylyl cyclase"], a:3, r:"Effectors: adenylyl cyclase and the nicotinic ACh ion channel. (Sec. I)"},
      {q:"Drug-receptor binding follows the:", lvl:1, opts:["Fick's law of diffusion", "Henderson-Hasselbalch rule", "Law of mass action", "Michaelis-Menten kinetics"], a:2, r:"D and R combine reversibly by the law of mass action. (Sec. I)"},
      {q:"Kd is the concentration that:", lvl:1, opts:["Gives the maximal effect", "Kills `50%` of test animals", "Occupies `50%` of receptors", "Gives `50%` of the Emax"], a:2, r:"Kd is the concentration required to occupy `50%` of the receptors. (Sec. I)"},
      {q:"A drug with higher affinity has a:", lvl:1, opts:["Higher Kd", "Lower Kd", "Higher Bmax", "Lower Emax"], a:1, r:"Higher affinity, lower Kd. (Sec. I)"},
      {q:"Why does giving more drug eventually stop raising the effect?", lvl:2, opts:["All receptors are already bound", "The drug becomes an antagonist", "Clearance of the drug stops entirely", "Kd falls to zero"], a:0, r:"Receptors saturate; the maximal effect is reached. (Sec. I)"},
      {q:"Which receptor class acts in milliseconds?", lvl:1, opts:["Nuclear receptors", "Enzyme-linked receptors", "Ligand-gated ion channels", "G protein-coupled receptors"], a:2, r:"Ligand-gated ion channels act in milliseconds. (Sec. II)"},
      {q:"Which receptor class takes hours?", lvl:1, opts:["Ligand-gated ion channels", "Nuclear receptors", "GPCRs", "Enzyme-linked receptors"], a:1, r:"Nuclear (intracellular) receptors take hours. (Sec. II)"},
      {q:"Which protein releases the glucocorticoid receptor?", lvl:1, opts:["Arrestin", "STAT", "Calmodulin", "HSP90"], a:3, r:"The steroid binds, HSP90 is released, and the complex enters the nucleus. (Sec. II)"},
      {q:"Why are corticosteroids not used for immediate relief of acute asthma?", lvl:2, opts:["They are inactive when unbound", "They need new protein made first", "They block the β2 receptors directly", "They are cleared within minutes"], a:1, r:"Gene transcription and protein synthesis give a delayed onset. (Sec. II)"},
      {q:"Why do steroid effects persist after the drug is gone?", lvl:2, opts:["Proteins already made keep acting", "The drug binds covalently", "Spare receptors keep firing for days", "Arrestin prolongs the signaling"], a:0, r:"Gene-regulating hormones act for hours to days after the agonist falls to zero. (Sec. II)"},
      {q:"Insulin acts on which receptor class?", lvl:1, opts:["Ligand-gated ion channel", "Nuclear receptor", "Gq-coupled receptor", "Receptor tyrosine kinase"], a:3, r:"Insulin and growth factors use receptor tyrosine kinases. (Sec. II)"},
      {q:"Erythropoietin and interferon signal through:", lvl:1, opts:["JAK-STAT", "cAMP-PKA", "IP3-DAG", "Nuclear HSP90"], a:0, r:"Cytokine receptors activate JAKs, which phosphorylate STATs. (Sec. II)"},
      {q:"Lidocaine produces local anesthesia by blocking:", lvl:1, opts:["Voltage-gated Na⁺ channels", "Ligand-gated Cl⁻ channels", "Gs-coupled receptors", "Nicotinic receptors"], a:0, r:"It blocks voltage-gated Na⁺ channels, stopping action potentials. (Sec. II)"},
      {q:"ACh at the nicotinic receptor causes contraction because:", lvl:2, opts:["K⁺ entry hyperpolarizes it", "Na⁺ entry depolarizes the cell", "cAMP falls inside the muscle", "Cl⁻ entry inhibits the cell"], a:1, r:"Na⁺ influx depolarizes, triggering Ca²⁺ release from the SR. (Sec. II)"},
      {q:"When a GPCR is activated, the α subunit:", lvl:1, opts:["Binds arrestin first", "Is degraded at once", "Exchanges GDP for GTP", "Binds the nucleus"], a:2, r:"GDP is replaced by GTP and α dissociates from βγ. (Sec. II)"},
      {q:"Gs proteins:", lvl:1, opts:["Activate adenylyl cyclase", "Inhibit adenylyl cyclase", "Activate phospholipase C", "Open chloride channels in cells"], a:0, r:"Gs → adenylyl cyclase → ↑ cAMP → PKA. (Sec. II)"},
      {q:"\"MAD 2\" names receptors coupled to:", lvl:1, opts:["Gi", "Gs", "Gq", "Go"], a:0, r:"M2, α2 and D2 are Gi. (Sec. II)"},
      {q:"Which receptor uses Gq?", lvl:1, opts:["α1", "β1", "M2", "D2"], a:0, r:"M1, M3 and α1 are Gq. (Sec. II)"},
      {q:"IP3 from Gq signaling:", lvl:1, opts:["Lowers cAMP levels", "Activates PKA directly", "Raises cytosolic calcium", "Opens K⁺ channels"], a:2, r:"IP3 releases intracellular Ca²⁺; DAG activates PKC. (Sec. II)"},
      {q:"Salbutamol bronchodilates by:", lvl:1, opts:["Gi, lowering cAMP", "Gq, raising IP3", "Gs, raising cAMP", "Blocking M3"], a:2, r:"Salbutamol stimulates Gs → ↑ cAMP → bronchodilation. (Sec. II)"},
      {q:"Why does a G protein cascade prolong a drug's effect?", lvl:2, opts:["It slows drug clearance", "Effectors amplify the signal", "It increases receptor affinity", "It converts drug to its active form"], a:1, r:"If effectors are activated, duration is longer; amplification prolongs the effect. (Sec. II, III)"},
      {q:"Which enzyme phosphorylates the active GPCR in desensitization?", lvl:1, opts:["Phospholipase C", "Adenylyl cyclase", "GPCR kinase (GRK)", "Janus kinase"], a:2, r:"GRKs phosphorylate the active GPCR, letting arrestin bind. (Sec. III)"},
      {q:"Arrestin binding to the GPCR:", lvl:1, opts:["Raises cAMP output", "Blocks G protein activation", "Increases the receptor affinity", "Makes it constitutively active"], a:1, r:"It physically blocks the GPCR from activating other G proteins. (Sec. III)"},
      {q:"Heterologous desensitization is a decline caused by:", lvl:1, opts:["The same receptor's activity", "Drug metabolism in the liver", "Loss of the drug's own affinity", "A different receptor's pathway"], a:3, r:"Heterologous: a different receptor signaling pathway. (Sec. III)"},
      {q:"Constitutive activity means the baseline response is:", lvl:1, opts:["Exactly zero", "Always maximal", "Set by the antagonist", "Never zero"], a:3, r:"Inactive receptors still keep minimal baseline activity. (Sec. IV)"},
      {q:"Emax is a measure of:", lvl:1, opts:["Potency", "Efficacy", "Affinity", "Safety"], a:1, r:"Emax is the plateau, a measure of efficacy. (Sec. IV)"},
      {q:"EC50 is an index of:", lvl:1, opts:["Efficacy", "Safety", "Toxicity", "Potency"], a:3, r:"EC50 is the dose giving `50%` of Emax, an index of potency. (Sec. IV)"},
      {q:"Bmax is the concentration at which:", lvl:1, opts:["Half the receptors are bound", "All receptors are bound", "Half the effect appears", "Toxicity first appears"], a:1, r:"Bmax = total concentration at which all receptors are bound. (Sec. IV)"},
      {q:"Spare receptors are present when:", lvl:1, opts:["EC50 = Kd", "EC50 > Kd", "EC50 < Kd", "Bmax = Emax"], a:2, r:"If EC50 < Kd there are spare receptors; if equal, none. (Sec. IV)"},
      {q:"Why do spare receptors make a tissue more sensitive?", lvl:2, opts:["They raise the drug's affinity", "They slow the drug's clearance", "Few bound receptors give full effect", "They block all antagonists"], a:2, r:"A maximal response occurs with only a fraction occupied. (Sec. IV)"},
      {q:"Why may an irreversible antagonist not lower Emax at first?", lvl:2, opts:["It binds only for minutes", "It is really a partial agonist", "Spare receptors absorb the loss", "It raises the agonist's Kd value"], a:2, r:"Spare receptors absorb the loss; Emax falls only once the reserve is exhausted. (Sec. IV)"},
      {q:"Which question asks about potency?", lvl:2, opts:["Which lowers BP the most?", "Which drug needs the lower dose?", "Which raises heart rate most?", "Which gives the largest effect?"], a:1, r:"If the question is about dosage, it asks about potency. (Sec. IV)"},
      {q:"When choosing a drug, the trans says to prioritize:", lvl:1, opts:["Efficacy", "Potency", "Dissociation constant", "Bmax"], a:0, r:"Efficacy, because we are after the effect. (Sec. IV)"},
      {q:"Why can furosemide and thiazide potencies not be compared?", lvl:2, opts:["They act on different targets", "They have the same EC50 value", "One of them is a prodrug", "Both are partial agonists"], a:0, r:"Potency comparisons are valid only on the same receptor or target. (Sec. IV)"},
      {q:"Which diuretic class is most efficacious in Figure No. 31?", lvl:1, opts:["Loop diuretics", "Thiazide diuretics", "They are equal", "Cannot be told"], a:0, r:"Loop diuretics (furosemide), Emax `2.3` vs `0.8`. (Sec. IV)"},
      {q:"A quantal response is:", lvl:1, opts:["Graded in one person", "Measured only in isolated tissue", "All-or-none in a population", "Always a toxic effect"], a:2, r:"Quantal: binary response, % of population responding. (Sec. V)"},
      {q:"A graded dose-response curve yields:", lvl:1, opts:["ED50, TD50 and LD50", "LD1 and ED99", "EC50 and Emax", "MEC and MTC"], a:2, r:"Graded curves yield EC50 (or ED50) and Emax. (Sec. V)"},
      {q:"The therapeutic index is:", lvl:1, opts:["ED50 ÷ LD50", "LD1 ÷ ED99", "EC50 ÷ Kd", "LD50 ÷ ED50"], a:3, r:"TI = LD50 (or TD50) ÷ ED50. (Sec. V)"},
      {q:"The margin of safety compares:", lvl:1, opts:["LD50 and ED50", "TD50 and ED50", "EC50 and Kd", "LD1 and ED99"], a:3, r:"MOS = LD1 ÷ ED99. (Sec. V)"},
      {q:"Why is MOS a stricter safety measure than TI?", lvl:2, opts:["It uses median values only", "It ignores the lethal doses", "It is measured in one person", "It uses LD1 and ED99"], a:3, r:"MOS uses LD1 and ED99 instead of median values. (Sec. V)"},
      {q:"A higher therapeutic index means:", lvl:1, opts:["Greater potency", "Greater efficacy at all doses", "Narrower window", "Greater safety margin"], a:3, r:"Higher TI = greater margin of safety. (Sec. V)"},
      {q:"Which drug has a low therapeutic index?", lvl:1, opts:["Amoxicillin", "Paracetamol", "Lithium", "Salbutamol"], a:2, r:"Carbamazepine, warfarin, digoxin, phenytoin, lithium, theophylline, cyclosporine. (Sec. V)"},
      {q:"The lower limit of the therapeutic window is the:", lvl:1, opts:["Minimum toxic concentration", "Median lethal dose in animals", "Maximal effect", "Minimum effective concentration"], a:3, r:"Lower limit = MEC; upper limit = MTC. (Sec. V)"},
      {q:"An allosteric drug binds:", lvl:1, opts:["The same site as the ligand", "The drug itself in the plasma", "A site apart from the ligand's", "The nucleus directly"], a:2, r:"Allosteric = binding to a different site. (Sec. VI)"},
      {q:"Benzodiazepines are examples of:", lvl:1, opts:["Negative allosteric modulators", "Inverse agonists", "Chemical antagonists", "Positive allosteric modulators"], a:3, r:"Benzodiazepines bind a site different from GABA: PAM. (Sec. VI)"},
      {q:"Maraviroc is a:", lvl:1, opts:["Positive allosteric modulator", "Negative allosteric modulator", "Full agonist", "Chemical antagonist"], a:1, r:"Maraviroc is a NAM at CCR5. (Sec. VI)"},
      {q:"A full agonist has an intrinsic activity of:", lvl:1, opts:["`0`", "`0.5`", "Below `0`", "`1`"], a:3, r:"Full agonist = `1`. (Sec. VI)"},
      {q:"An inverse agonist has an intrinsic activity of:", lvl:1, opts:["`1`", "Below `0`", "Between `0` and `1`", "`0`"], a:1, r:"Inverse agonists shift receptors to inactive; intrinsic activity below `0`. (Sec. VI)"},
      {q:"Varenicline is used for:", lvl:1, opts:["Opioid overdose reversal", "Heparin overdose", "Smoking cessation", "Pheochromocytoma"], a:2, r:"Varenicline, a partial agonist at the nicotinic receptor, aids smoking cessation. (Sec. VI)"},
      {q:"Why does varenicline ease nicotine withdrawal?", lvl:2, opts:["It blocks dopamine fully", "It speeds nicotine clearance", "It is a chemical antagonist", "It releases some dopamine"], a:3, r:"It still releases dopamine, but less than a full agonist. (Sec. VI)"},
      {q:"Why can a partial agonist act as an antagonist?", lvl:2, opts:["It binds covalently to receptors", "It destroys the full agonist", "It acts on a different receptor", "It competes, with smaller effect"], a:3, r:"It competes with the full agonist, lowering the combined efficacy. (Sec. VI)"},
      {q:"An antagonist has an intrinsic activity of:", lvl:1, opts:["`0`", "`1`", "Below `0`", "`0.5`"], a:0, r:"Antagonist intrinsic activity = `0`. (Sec. VI)"},
      {q:"Protamine reversing heparin is:", lvl:1, opts:["Chemical antagonism", "Physiologic antagonism", "Competitive antagonism", "Inverse agonism"], a:0, r:"Protamine binds heparin itself: chemical antagonist. (Sec. VI)"},
      {q:"Insulin given against glucocorticoid hyperglycemia is:", lvl:1, opts:["Chemical antagonism", "Physiologic antagonism", "Competitive antagonism", "Partial agonism"], a:1, r:"Opposing effects through different receptors. (Sec. VI)"},
      {q:"A competitive antagonist changes the agonist curve by:", lvl:1, opts:["Lowering Emax, EC50 unchanged", "Lowering both EC50 and Emax", "Raising EC50, Emax unchanged", "No change at all"], a:2, r:"Rightward shift: increased EC50, no change in Emax. (Sec. VI)"},
      {q:"An irreversible antagonist changes the agonist curve by:", lvl:1, opts:["Raising EC50 only", "Raising the Emax", "Lowering EC50 only", "Lowering Emax only"], a:3, r:"Downward shift of Emax, no shift of EC50. (Sec. VI)"},
      {q:"Why can more agonist overcome a competitive antagonist?", lvl:2, opts:["It destroys the antagonist", "Binding is reversible", "It increases receptor number", "It raises intrinsic activity"], a:1, r:"Competitive antagonism is reversible; more agonist outcompetes it. (Sec. VI)"},
      {q:"Why is phenoxybenzamine preferred in pheochromocytoma?", lvl:2, opts:["It is β1 selective", "It is a partial agonist", "It is a chemical antagonist", "It cannot be outcompeted"], a:3, r:"Continuous epinephrine would outcompete the competitive phentolamine. (Sec. VI)"},
      {q:"Atenolol is selective for:", lvl:1, opts:["β1 receptors", "β2 receptors", "α1 receptors", "M2 receptors"], a:0, r:"Atenolol is more selective to beta 1 (heart). (Sec. VI)"},
      {q:"Sulfonamides inhibit:", lvl:1, opts:["Dihydrofolate reductase", "Dihydropteroate synthase", "Cell wall synthesis", "DNA gyrase"], a:1, r:"Sulfonamides compete with PABA at dihydropteroate synthase; trimethoprim inhibits DHFR. (Sec. VII)"},
      {q:"Tachyphylaxis differs from tolerance because it:", lvl:1, opts:["Develops over months", "Raises the response", "Develops rapidly", "Is pharmacokinetic"], a:2, r:"Abrupt → tachyphylaxis; long-term → tolerance. (Sec. VII)"},
      {q:"Prolonged antagonist use leads to:", lvl:1, opts:["Upregulation", "Downregulation", "Tachyphylaxis", "Inverse agonism"], a:0, r:"Prolonged antagonists up-regulate receptors (supersensitivity). (Sec. VII)"},
      {q:"Why must propranolol be tapered?", lvl:2, opts:["It accumulates in body fat", "It becomes an agonist", "Upregulated receptors rebound", "It causes tachyphylaxis"], a:2, r:"Abrupt withdrawal lets NE act on up-regulated receptors: rebound. (Sec. VII)"},
      {q:"Which drug does the trans give for biased agonism?", lvl:1, opts:["Carvedilol", "Atenolol", "Varenicline", "Naloxone"], a:0, r:"Carvedilol is the trans example. (Sec. VII)"},
      {q:"Why can a disease state change drug response pharmacokinetically?", lvl:2, opts:["It changes receptor intrinsic activity", "It converts agonists to antagonists", "It alters drug reaching the receptor", "It always lowers Kd"], a:2, r:"Age, weight, sex, disease, liver and kidney function alter the concentration reaching the receptor. (Sec. VII)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"`0.1 mg` fentanyl gives the same analgesia as `10 mg` morphine, with equal maximal relief. Which is correct?", lvl:3, opts:["Fentanyl is `100x` more potent", "Fentanyl has greater efficacy", "Morphine has the lower EC50", "Both have identical affinity"], a:0, r:"Same effect at a `100`-fold smaller dose = more potent; same maximum = same efficacy. (Sec. I, IV)"},
      {q:"Two loop diuretics reach the same maximum; EC50 is `2mg` for X and `20mg` for Y. Which conclusion is best?", lvl:3, opts:["Y is more potent than X", "X has greater efficacy", "X is always clinically superior", "X is about `10x` more potent"], a:3, r:"Same Emax, `10`-fold lower EC50 for X. (Sec. IV)"},
      {q:"Drug A `10mg` and Drug B `50mg` both lower BP by `20mmHg`; A maxes at `25`, B at `40mmHg`. Which is correct?", lvl:3, opts:["A more potent, B more efficacious", "B more potent, A more efficacious", "Same therapeutic index", "B more potent, higher maximum"], a:0, r:"Lower dose for the same effect = potency (A); bigger maximum = efficacy (B). (Sec. IV)"},
      {q:"A drug's EC50 is `1 mg` and its Kd is `10 mg`. What does this show?", lvl:3, opts:["No spare receptors", "Spare receptors present", "An inverse agonist", "A competitive antagonist"], a:1, r:"EC50 < Kd → spare receptors. (Sec. IV)"},
      {q:"An asthmatic in acute attack is given only IV hydrocortisone and is still wheezing an hour later. Why?", lvl:3, opts:["Steroids block β2 receptors", "Steroids are chemical antagonists", "Steroids have no receptor at all", "Gene transcription takes hours"], a:3, r:"Intracellular receptor action has a lag of `30` minutes to hours. (Sec. II)"},
      {q:"A dentist injects lidocaine and the lip goes numb. Which target explains it?", lvl:3, opts:["Voltage-gated Na⁺ channels", "Gs-coupled β2 receptors", "Nuclear steroid receptors", "JAK-STAT cytokine receptors"], a:0, r:"Lidocaine blocks voltage-gated Na⁺ channels. (Sec. II)"},
      {q:"A patient with anemia of kidney disease gets erythropoietin. Which pathway carries its signal?", lvl:3, opts:["JAK-STAT", "Gs-cAMP-PKA", "Gq-IP3-DAG", "Ligand-gated Na⁺ entry"], a:0, r:"EPO acts on cytokine receptors via JAK-STAT. (Sec. II)"},
      {q:"An asthmatic overuses albuterol; within minutes the response falls due to receptor phosphorylation. Mechanism?", lvl:3, opts:["Pharmacokinetic tolerance", "Enzyme induction", "Supersensitivity", "Desensitization"], a:3, r:"Receptor phosphorylation and sequestration = desensitization. (Sec. VIII)"},
      {q:"A heparin drip runs `100` times too fast; protamine is given. Mechanism?", lvl:3, opts:["Functional agonist", "Partial agonist", "Partial antagonist", "Chemical antagonist"], a:3, r:"Protamine binds heparin directly. (Sec. VI)"},
      {q:"With picrotoxin present, diazepam sedation is reduced at any dose; picrotoxin alone has no effect. Picrotoxin is:", lvl:3, opts:["A competitive antagonist", "A partial agonist of GABA receptor", "An inverse agonist", "A non-competitive antagonist"], a:3, r:"More diazepam cannot restore the maximum. (Sec. VI)"},
      {q:"A diabetic asthmatic gets hydrocortisone, then insulin for the hyperglycemia. This is:", lvl:3, opts:["Chemical antagonism", "Physiologic antagonism", "Partial agonism", "Competitive antagonism"], a:1, r:"Opposing effects through different receptors. (Sec. VI)"},
      {q:"With naloxone present, more morphine restores full pain relief; naloxone alone does nothing. Naloxone is:", lvl:3, opts:["A competitive antagonist", "A partial agonist", "A non-competitive antagonist", "A chemical antagonist"], a:0, r:"Surmountable by more agonist = competitive. (Sec. VI)"},
      {q:"Two patients take propranolol `50mg`; the one who went running has a higher heart rate. Why?", lvl:3, opts:["More catecholamines outcompete it", "Running speeds propranolol clearance", "Running causes tachyphylaxis", "Running makes it an agonist"], a:0, r:"More endogenous agonist overcomes a competitive antagonist. (Sec. VI, VII)"},
      {q:"A patient with pheochromocytoma needs alpha blockade before surgery. Which drug is preferred?", lvl:3, opts:["Phentolamine", "Atenolol", "Propranolol alone", "Phenoxybenzamine"], a:3, r:"Irreversible phenoxybenzamine is not outcompeted by continuous epinephrine. (Sec. VI)"},
      {q:"A smoker wants to quit; the doctor wants partial nicotinic stimulation to blunt withdrawal. Which drug?", lvl:3, opts:["Naloxone", "Varenicline", "Maraviroc", "Cinacalcet"], a:1, r:"Varenicline is a partial agonist at the nicotinic receptor. (Sec. VI)"},
      {q:"On oxycodone for `6` months, a patient now needs `20 mg` instead of `5 mg`. This is:", lvl:3, opts:["Tachyphylaxis", "Supersensitivity", "Drug tolerance", "Upregulation"], a:2, r:"Slow loss of response over months = tolerance. (Sec. VIII)"},
      {q:"A patient on isosorbide dinitrate needs a daily nitrate-free interval. What does it prevent?", lvl:3, opts:["Tolerance over months", "Supersensitivity", "Receptor upregulation", "Tachyphylaxis"], a:3, r:"Rapid development of tolerance = tachyphylaxis. (Sec. VIII)"},
      {q:"After two years on propranolol, a patient stops abruptly and gets tachycardia and a BP spike. Why?", lvl:3, opts:["Downregulation of receptors", "Upregulation of receptors", "Tachyphylaxis", "Enzyme induction"], a:1, r:"Antagonist → upregulation → supersensitivity on withdrawal. (Sec. VIII)"},
      {q:"A patient on clonidine stops it suddenly and develops severe hypertension. What is this?", lvl:3, opts:["Tachyphylaxis to clonidine", "Chemical antagonism", "Rebound from upregulation", "Biased agonism at α2"], a:2, r:"Clonidine inhibits NE release → upregulation; abrupt removal → rebound hypertension. (Sec. VII)"},
      {q:"Drug ED50 = `100 µg/kg` and LD50 = `400 µg/kg`. What is the TI?", lvl:3, opts:["`0.25`", "`40`", "`300`", "`4`"], a:3, r:"`400 ÷ 100` = `4`. (Sec. V)"},
      {q:"LD1 = `10` and ED99 = `0.1`. What is the margin of safety?", lvl:3, opts:["`100`", "`1`", "`10`", "`1000`"], a:0, r:"MOS = `10 ÷ 0.1` = `100`. (Sec. V)"},
      {q:"ED50 = `1` and TD50 = `5` for drug P; ED50 `1` and TD50 `10` for drug Q. Which is safer?", lvl:3, opts:["Drug Q (TI `10`)", "Drug P (TI `5`)", "Equal safety", "Cannot be compared"], a:0, r:"TI `10` > TI `5`: wider margin for Q. (Sec. V)"},
      {q:"Plasma levels below `1.6 ng/mL` give no effect, above `3.0 ng/mL` toxicity. What is `1.6–3.0 ng/mL`?", lvl:3, opts:["Therapeutic index", "Margin of safety", "Maximal binding (Bmax)", "Therapeutic window"], a:3, r:"MEC to MTC = therapeutic window. (Sec. V)"},
      {q:"In `140` students, `70` respond at `2 mg`. What does `2 mg` represent?", lvl:3, opts:["TD50", "LD50", "ED50", "EC50 of one student"], a:2, r:"`50%` of the population responding = ED50 (quantal). (Sec. V)"},
      {q:"A patient on warfarin starts a drug that slightly raises warfarin levels. Why is this dangerous?", lvl:3, opts:["Warfarin has spare receptors", "Warfarin is a partial agonist", "Warfarin causes tachyphylaxis", "Warfarin has a low TI"], a:3, r:"Low therapeutic index: small increases cause toxicity. (Sec. V)"},
      {q:"Isoproterenol is given with atenolol; heart rate needs far more agonist than bronchodilation. Why?", lvl:3, opts:["Atenolol blocks β2 more", "Atenolol is irreversible", "Atenolol blocks β1 more", "Isoproterenol is partial"], a:2, r:"Atenolol is more selective to beta 1. (Sec. VI)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"Pattern: potency vs efficacy. Drug C has EC50 `0.1`, Emax `68%`; Drug A EC50 `1.3`, Emax `100%`. Which is true?", lvl:3, opts:["A more potent, C more efficacious", "C more potent, A more efficacious", "C more potent and efficacious", "A more potent and efficacious"], a:1, r:"Lowest EC50 = most potent (C); highest Emax = most efficacious (A). (Sec. IV)"},
      {q:"Pattern: curve reading. An antagonist shifts the agonist curve right with the same maximum. It is:", lvl:2, opts:["Irreversible", "Chemical", "Competitive", "Physiologic"], a:2, r:"Parallel right shift, Emax unchanged = competitive. (Sec. VI)"},
      {q:"Pattern: curve reading. An antagonist lowers Emax without moving EC50. It is:", lvl:2, opts:["Competitive", "Non-competitive", "Partial agonist", "Physiologic antagonist"], a:1, r:"Downward Emax, no EC50 shift = non-competitive. (Sec. VI)"},
      {q:"Pattern: intrinsic activity ranking. Which order is correct, highest to lowest?", lvl:2, opts:["Partial, full, inverse, antagonist", "Antagonist, inverse, partial, full", "Full, partial, antagonist, inverse", "Full, antagonist, partial, inverse"], a:2, r:"`1`, `0-1`, `0`, below `0`. (Sec. VI)"},
      {q:"Pattern: G protein pairing. Which pair is correct?", lvl:2, opts:["M2 → Gq", "α1 → Gi", "β2 → Gs", "D2 → Gs"], a:2, r:"β → Gs; M2, α2, D2 → Gi; M1, M3, α1 → Gq. (Sec. II)"},
      {q:"Pattern: receptor time scale. Which receptor-time pair is correct?", lvl:2, opts:["Nuclear → hours", "GPCR → milliseconds", "Ion channel → hours", "Enzyme-linked → days"], a:0, r:"Ion channels ms, GPCR seconds, enzyme-linked minutes, nuclear hours. (Sec. II)"},
      {q:"Pattern: safety measure. Which ratio is the stricter predictor of safety?", lvl:2, opts:["LD50 ÷ ED50", "ED50 ÷ LD50", "EC50 ÷ Kd", "LD1 ÷ ED99"], a:3, r:"MOS uses LD1 and ED99. (Sec. V)"},
      {q:"Pattern: antagonist type. Dimercaprol given for mercury poisoning is:", lvl:3, opts:["A physiologic antagonist", "A chemical antagonist", "A competitive antagonist", "An inverse agonist"], a:1, r:"Chelation binds the toxic agent directly. (Sec. VI)"},
      {q:"Pattern: antagonist type. Epinephrine reversing histamine bronchospasm is:", lvl:3, opts:["Chemical antagonism", "Competitive antagonism", "Negative allosteric modulation", "Physiologic antagonism"], a:3, r:"β2 bronchodilation opposes H1 bronchoconstriction via different receptors. (Sec. VI)"},
      {q:"Pattern: response variation. Loss of response within minutes, not overcome by more drug, is:", lvl:2, opts:["Tachyphylaxis", "Tolerance", "Supersensitivity", "Upregulation"], a:0, r:"Rapid, not overcome by higher dose = tachyphylaxis. (Sec. VII)"},
      {q:"Pattern: not enough data. Drug X EC50 `2 mg`, Drug Y EC50 `5 mg`, Emax unknown. What can you say?", lvl:3, opts:["X is more efficacious", "X is more potent", "Y is safer", "Y has spare receptors"], a:1, r:"Lower EC50 = more potent; efficacy needs Emax. (Sec. IV)"},
      {q:"Pattern: integration. Salbutamol raises cAMP via Gs. Which M3 fact links to its adverse effects?", lvl:4, opts:["Palpitations and tremors", "Sedation and miosis", "Rash and diarrhea", "Cough and constipation"], a:0, r:"Integration: beta stimulation gives palpitations and tremors (M3 rational prescribing). (Sec. II)"},
      {q:"Pattern: integration. Phenoxybenzamine binds covalently. Which M1 bond type explains its irreversibility?", lvl:4, opts:["Ionic bond", "Hydrogen bond", "Covalent bond", "Van der Waals force"], a:2, r:"Integration: covalent bonds are the strongest, essentially irreversible (M1 drug-receptor bonds). (Sec. VI)"},
      {q:"Pattern: integration. Warfarin has a low TI. Which M4 concept also demands tighter bioavailability limits?", lvl:4, opts:["Large volume of distribution", "Narrow margin of safety", "First-order kinetics", "High oral bioavailability"], a:1, r:"Integration: narrow margin of safety drugs need tighter bioequivalence limits (M4). (Sec. V)"},
      {q:"Pattern: integration. Only free corticosteroid is active. Which M4 concept is this?", lvl:4, opts:["Plasma protein binding", "First-pass metabolism", "Zero-order kinetics", "Ion trapping"], a:0, r:"Integration: bound drug is a nondiffusible reservoir; only free drug acts (M4 distribution). (Sec. II)"},
      {q:"Pattern: integration. Sulfonamides block folate synthesis in bacteria. Why are human cells spared?", lvl:4, opts:["Humans lack folate receptors", "Humans lack DNA synthesis", "Humans use dietary folate", "Humans destroy sulfonamides quickly"], a:2, r:"Integration: the target is distinct from the host; humans use dietary folate (MIC20). (Sec. VII)"},
      {q:"Pattern: integration. Pheochromocytoma comes from chromaffin cells. Where are these found?", lvl:4, opts:["Adrenal cortex", "Thyroid follicles", "Adrenal medulla", "Pancreatic islets"], a:2, r:"Integration: chromaffin cells of the adrenal medulla secrete catecholamines (M7 ANS). (Sec. VI)"},
      {q:"Pattern: counseling. A patient asks why the doctor tapers propranolol. Best answer?", lvl:3, opts:["To prevent liver enzyme induction", "To reduce the drug's potency", "To build tolerance slowly", "To avoid rebound effects"], a:3, r:"Chronic antagonist use up-regulates receptors; abrupt stop causes rebound. (Sec. VII)"}
    ]}
  ],
  match: [
    {id:"m5-match1", title:"Receptor class and example", left:"Receptor class", right:"Example", pairs:[
      ["Ligand-gated ion channel","Nicotinic ACh receptor"],
      ["G protein-coupled receptor","β-adrenergic receptor"],
      ["Receptor tyrosine kinase","Insulin receptor"],
      ["Cytokine receptor","Erythropoietin, interferon"],
      ["Nuclear receptor","Corticosteroid receptor"],
      ["Voltage-gated channel","Lidocaine target"]
    ]},
    {id:"m5-match2", title:"G protein and action", left:"G protein", right:"Action", pairs:[
      ["Gs","Activates adenylyl cyclase"],
      ["Gi","Inhibits adenylyl cyclase"],
      ["Gq","Activates phospholipase C"],
      ["Go","Inhibits Ca²⁺"],
      ["G12/13","Ion transporter interaction"]
    ]},
    {id:"m5-match3", title:"Term and definition", left:"Term", right:"Definition", pairs:[
      ["Kd","Concentration occupying half the receptors"],
      ["EC50","Concentration giving half of Emax"],
      ["Emax","Maximal effect, measure of efficacy"],
      ["Bmax","Concentration binding all receptors"],
      ["Therapeutic index","LD50 divided by ED50"],
      ["Margin of safety","LD1 divided by ED99"]
    ]},
    {id:"m5-match4", title:"Drug and its role in the lecture", left:"Drug", right:"Role", pairs:[
      ["Fentanyl","About 100 times more potent than morphine"],
      ["Salbutamol","β2 agonist acting through Gs"],
      ["Lidocaine","Voltage-gated Na⁺ channel blocker"],
      ["Varenicline","Partial agonist for smoking cessation"],
      ["Propranolol","Inverse agonist that needs tapering"],
      ["Naloxone","Competitive antagonist of morphine"],
      ["Protamine","Chemical antagonist of heparin"],
      ["Phenoxybenzamine","Irreversible alpha blocker"],
      ["Phentolamine","Reversible alpha blocker"],
      ["Atenolol","β1-selective antagonist"],
      ["Picrotoxin","Non-competitive antagonist of diazepam"],
      ["Cinacalcet","Positive allosteric modulator"],
      ["Maraviroc","Negative allosteric modulator at CCR5"],
      ["Carvedilol","Biased agonism example"],
      ["Clonidine","Rebound hypertension on withdrawal"],
      ["Furosemide","Most efficacious diuretic"],
      ["Hydrochlorothiazide","Sodium-chloride transporter"],
      ["Isosorbide dinitrate","Needs a nitrate-free interval"]
    ]},
    {id:"m5-match5", title:"Antagonist type and example", left:"Type", right:"Example", pairs:[
      ["Chemical","Dimercaprol chelating mercury"],
      ["Physiologic","Insulin vs glucocorticoid"],
      ["Competitive","Naloxone vs morphine"],
      ["Non-competitive","Phenoxybenzamine vs epinephrine"]
    ]},
    {id:"m5-match6", title:"Response variation and feature", left:"Variation", right:"Feature", pairs:[
      ["Tolerance","Slow loss over long use"],
      ["Tachyphylaxis","Rapid loss, not fixed by more drug"],
      ["Supersensitivity","Upregulation after antagonist withdrawal"],
      ["Down-regulation","Prolonged agonist exposure"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PHARM20|m5", value: {
  title: "M5 · Pharmacodynamics",
  tables: [
    {title:"Receptor classes", head:["Class","Time scale","Example"], rows:[
      ["**Ligand-gated ion channel**","Milliseconds","Nicotinic ACh, GABA-A"],
      ["**GPCR**","Seconds","β-adrenergic, muscarinic, opioid"],
      ["**Enzyme-linked**","Minutes","Insulin, growth factors"],
      ["**Nuclear**","Hours","Steroid, thyroid, retinoid"]
    ]},
    {title:"G protein families", head:["G protein","Effect","Receptors"], rows:[
      ["**Gs**","↑ adenylyl cyclase, ↑ cAMP","β1, β2, D1"],
      ["**Gi**","↓ adenylyl cyclase, ↓ cAMP","M2, α2, D2"],
      ["**Gq**","Phospholipase C → IP3, DAG","M1, M3, α1"]
    ]},
    {title:"Potency vs efficacy", head:["Feature","Potency","Efficacy"], rows:[
      ["Parameter","EC50","Emax"],
      ["Question asks about","Dosage","Size of the effect"],
      ["Comparable across targets?","No, same target only","Yes"]
    ]},
    {title:"Safety measures", head:["Measure","Formula","Trans example"], rows:[
      ["**Therapeutic index**","LD50 ÷ ED50","`400 ÷ 100` = `4`"],
      ["**Margin of safety**","LD1 ÷ ED99","`10 ÷ 0.1` = `100`"],
      ["**Therapeutic window**","MEC to MTC","`1.6–3.0 ng/mL`"]
    ]},
    {title:"Agonists and antagonists", head:["Type","Intrinsic activity","Curve or example"], rows:[
      ["**Full agonist**","`1`","Maximal response"],
      ["**Partial agonist**","`0-1`","Varenicline"],
      ["**Antagonist**","`0`","Competitive: EC50 ↑ (naloxone); irreversible: Emax ↓ (phenoxybenzamine)"],
      ["**Inverse agonist**","Below `0`","Propranolol at β receptors"]
    ]},
    {title:"Variations in responsiveness", head:["Variation","Speed","Mechanism"], rows:[
      ["**Tolerance**","Slow","Desensitization over long use"],
      ["**Tachyphylaxis**","Rapid","Acute desensitization, not overcome by dose"],
      ["**Supersensitivity**","After withdrawal","Upregulation after chronic antagonist"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
