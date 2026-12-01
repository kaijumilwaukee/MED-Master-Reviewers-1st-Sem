/* PHARM20 1st Sem Prelims · M8 Adrenergic Agents
   Source: our batch's trans (Dr. Brian Tiopengco, July 23, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", after: "m7", module:
{
  id: "m8",
  short: "M8 · Adrenergic Agents",
  meta: "Module 8 · Dr. Brian Tiopengco · July 23, 2026",
  look: "vivid",
  sections: [
    {
      id: "m8-s1",
      title: "I. Norepinephrine: Synthesis to Removal",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Brian Tiopengco; Brunton, Hilal-Dandan & Knollmann (2018), Goodman & Gilman's The Pharmacological Basis of Therapeutics (13th ed.), McGraw-Hill Education; Katzung (2018), Basic & Clinical Pharmacology (14th ed.); and Rosenfeld & Loose (2014), Pharmacology, Lippincott Williams & Wilkins. Trans legend: brain = Must Know {MK}, notepad = Old Transes {OT}, book = Book {BK}, star = Highlighted {HL}."},
        {t:"case", label:"Question", kind:"question", prompt:"Opening case: a 45-year-old man in septic shock stays hypotensive after fluids. The team must choose a vasopressor. Which drug raises blood pressure mainly by intense alpha-1 vasoconstriction without the compensatory beta-2 vasodilation that limits another catecholamine? A. Epinephrine. B. Norepinephrine. C. Isoproterenol. D. Dobutamine. E. Fenoldopam.", answer:"B. Norepinephrine.", rationale:"Norepinephrine has little beta-2 effect, so both systolic and diastolic pressures rise; epinephrine's beta-2 vasodilation in skeletal muscle lowers diastolic pressure, isoproterenol lowers mean arterial pressure, dobutamine is mainly inotropic and fenoldopam is a vasodilator."},
        {t:"figure", slot:"m8-f1", label:"Figure No. 1", caption:"Synthesis and release of norepinephrine.", describes:"A six-step diagram of the adrenergic neuron: 1 synthesis of norepinephrine, with hydroxylation of tyrosine as the rate-limiting step; 2 uptake into storage vesicles, blocked by reserpine; 3 release of neurotransmitter, blocked by guanethidine; 4 binding to the postsynaptic receptor; 5 removal of norepinephrine by reuptake, inhibited by SSRIs, cocaine and imipramine; 6 metabolism by COMT in the synaptic space and MAO in the neuron."},
        {t:"list", items:[
          "The key steps run from **synthesis** to **storage in vesicles**, then **release** into the synaptic cleft and **binding** to postsynaptic receptors.",
          "The effect is terminated either by **reuptake** back into the presynaptic neuron or by **biotransformation**, for example degradation by **catechol-O-methyltransferase**.",
          "Biotransformation is the mechanism by which the activity of the neurotransmitter is terminated."
        ]},
        {t:"head", text:"Synthesis of norepinephrine"},
        {t:"list", items:[
          "**Tyrosine** is transported by a carrier into the adrenergic neuron, where it is hydroxylated to **dihydroxyphenylalanine (DOPA)** by **tyrosine hydroxylase**.",
          "This is the ==rate-limiting step== in the formation of norepinephrine.",
          "DOPA is then decarboxylated by **aromatic L-amino acid decarboxylase** to form **dopamine** in the presynaptic neuron."
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f2", label:"Figure No. 2", caption:"Synthesis of norepinephrine.", describes:"Panel 1: synthesis of norepinephrine. Tyrosine is carried in by a sodium-dependent transporter and hydroxylated to DOPA by tyrosine hydroxylase, the rate-limiting step; DOPA is then decarboxylated to dopamine. Metyrosine inhibits the hydroxylation step."},
          {slot:"m8-f3", label:"Figure No. 3", caption:"Storage of norepinephrine.", describes:"Panel 2: uptake into storage vesicles. Dopamine enters the vesicle by the amine transporter, a step blocked by reserpine, and is protected from degradation inside the vesicle, where dopamine β-hydroxylase converts it to norepinephrine."}
        ]},
        {t:"head", text:"Storage of norepinephrine in vesicles"},
        {t:"list", items:[
          "Dopamine is transported into synaptic vesicles by an **amine transporter system**.",
          "This carrier system is blocked by ==reserpine==.",
          "Dopamine is then hydroxylated to norepinephrine by **dopamine β-hydroxylase**."
        ]},
        {t:"head", text:"Release of norepinephrine"},
        {t:"list", items:[
          "An action potential arriving at the nerve junction triggers an influx of **calcium** ions from the extracellular fluid into the cytoplasm of the neuron.",
          "The rise in calcium causes synaptic vesicles to **fuse with the cell membrane**, undergo ==exocytosis== and expel their contents into the synapse."
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f4", label:"Figure No. 4", caption:"Release of norepinephrine.", describes:"Panel 3: release of neurotransmitter. Influx of calcium causes fusion of the vesicle with the cell membrane and exocytosis; the step is blocked by guanethidine and bretylium."},
          {slot:"m8-f5", label:"Figure No. 5", caption:"Binding of norepinephrine to the receptor.", describes:"Panel 4: binding to the receptor. Norepinephrine crosses the synaptic space and activates the postsynaptic receptor, producing the intracellular response."}
        ]},
        {t:"head", text:"Binding to receptors"},
        {t:"list", items:[
          "Norepinephrine released from the vesicles diffuses into the synaptic space and binds **postsynaptic receptors** on the effector organ, or **presynaptic receptors** on the nerve ending.",
          "**Adrenergic receptors**: alpha-1 (**Gq**), alpha-2 (**Gi**, inhibitory), and beta-1, beta-2, beta-3 (**Gs**, stimulatory).",
          "All of these are coupled with **G protein**: a heterotrimer of three subunits (alpha, beta and gamma); the ==alpha subunit== is what differentiates one G protein from another.",
          "The adrenergic receptor is a **seven-transmembrane receptor**, with an extracellular N-terminus and an intracellular C-terminus attached to the G protein.",
          "Binding triggers a cascade producing **intracellular second messengers** that act as transducers between the neurotransmitter and the action in the effector cell.",
          "Adrenergic receptors use both the **cAMP** second messenger system and the **phosphatidylinositol cycle**.",
          "Norepinephrine also binds presynaptic receptors (mainly the **α2 subtype**) that modulate transmitter release; these are the target of many of the medications in this lecture."
        ]},
        {t:"head", text:"Removal of norepinephrine"},
        {t:"table", title:"Three fates of released norepinephrine", head:["Fate","Detail"], rows:[
          ["**Diffusion**","Diffuses out of the synaptic space and enters the systemic circulation"],
          ["**Metabolism**","Metabolized to inactive metabolites by **COMT** in the synaptic space"],
          ["**Reuptake**","Undergoes reuptake back into the neuron: the ==primary mechanism for termination== of its effects"]
        ]},
        {t:"list", items:[
          "Reuptake uses a **sodium-chloride (Na⁺/Cl⁻)-dependent norepinephrine transporter**, inhibited by **tricyclic antidepressants** such as imipramine, by **serotonin-norepinephrine reuptake inhibitors** such as duloxetine, or by **cocaine**."
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f6", label:"Figure No. 6", caption:"Removal and reuptake of norepinephrine.", describes:"Panel 5: removal of norepinephrine. Released norepinephrine is rapidly taken back into the neuron, and the reuptake is inhibited by SSRIs, cocaine and imipramine."},
          {slot:"m8-f7", label:"Figure No. 7", caption:"Metabolism of norepinephrine.", describes:"Panel 6: metabolism. Norepinephrine is methylated by COMT in the synaptic space and oxidized by MAO in the neuron, and the inactive metabolites are excreted in the urine."}
        ]},
        {t:"head", text:"Potential fates of recaptured norepinephrine"},
        {t:"list", items:[
          "Once back inside the adrenergic neuron, norepinephrine may be taken up into synaptic vesicles by the amine transporter and **sequestered for release** by another action potential, or it may persist in a **protected pool** in the cytoplasm.",
          "Alternatively it can be oxidized by **monoamine oxidase (MAO)** in the neuronal mitochondria."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is reuptake, not metabolism, the main way the norepinephrine signal stops? 2. Why does reserpine deplete catecholamine stores?", answer:"1. Reuptake by NET is fast and efficient and clears the cleft quickly; COMT and MAO work more slowly and mostly on transmitter that has already escaped or re-entered. 2. It blocks the vesicular amine transporter, so dopamine and norepinephrine cannot be protected inside vesicles and are exposed to MAO in the cytoplasm."}
      ]
    },
    {
      id: "m8-s2",
      title: "II. Adrenergic Receptors and Their Actions",
      blocks: [
        {t:"figure", slot:"m8-f8", label:"Figure No. 8", caption:"Adrenergic receptors overview.", describes:"A tree: adrenergic receptors divide into beta (β1, β2, β3, all coupled to Gs), alpha-2 (α2A, α2B, α2C, coupled to Gi) and alpha-1 (α1A, α1B, α1D, coupled to Gq)."},
        {t:"key", label:"Receptor and G protein summary {HL}", items:[
          "**α1** is coupled with **Gq** → stimulates phospholipase C → increases **IP3 and DAG**.",
          "**α2** is coupled with **Gi** (inhibitory) → inhibits adenylyl cyclase → decreases **cAMP**.",
          "**β1, β2 and β3** are all coupled with **Gs** (stimulatory) → stimulates adenylyl cyclase → increases **cAMP**."
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f9", label:"Figure No. 9", caption:"Alpha adrenergic receptors.", describes:"A membrane diagram: an alpha-1 receptor coupled through Gq activates phospholipase C, producing IP3 and DAG; IP3 releases stored calcium and DAG activates protein kinase C."},
          {slot:"m8-f10", label:"Figure No. 10", caption:"Beta adrenergic receptors.", describes:"A membrane diagram: beta receptors coupled through Gs activate adenylyl cyclase, raising cAMP and activating protein kinase A, which phosphorylates target enzymes to give the biologic effect."}
        ]},
        {t:"table", title:"Lecture questions on receptor signaling", head:["Question","Answer"], rows:[
          ["What happens when norepinephrine binds the N terminus of the α1 receptor, coupled with Gq?","The agonist activates the G protein: GDP is exchanged for GTP, the activated alpha subunit attached to GTP dissociates from the beta and gamma subunits, and for α1 it stimulates **phospholipase C**, increasing IP3 and DAG"],
          ["Where does the activated α2-associated subunit bind?","**Adenylyl cyclase**"],
          ["What is the effect of agonist binding at α2?","G protein activation → inhibition of adenylyl cyclase → decrease in cAMP → net effect ==inhibition=="],
          ["What happens at β1, β2 and β3?","All are coupled with Gs; the activated subunit stimulates adenylyl cyclase → ==increase in cAMP=="]
        ]},
        {t:"figure", slot:"m8-c1", label:"Adrenergic receptor family", caption:"The adrenergic receptor family and the G protein each subtype uses (unnumbered figure under the trans heading ADRENERGIC RECEPTORS).", describes:"A tree from adrenergic receptors into alpha-1, alpha-2 and beta. Alpha-1 branches into alpha-1A, alpha-1B and alpha-1D, all feeding a Gq/11 protein coupled signaling pathway. Alpha-2 branches into alpha-2A, alpha-2B and alpha-2C, all feeding a Gi protein coupled signaling pathway. Beta branches into beta-1, beta-2 and beta-3, all feeding a Gs protein coupled signaling pathway."},
        {t:"figure", slot:"m8-f11", label:"Figure No. 11", caption:"Locations of adrenergic receptors (Katzung Table 9-1: types of adrenoceptors outside the CNS).", describes:"A table of receptor type, tissue and action: alpha-1 in most vascular smooth muscle (contraction), pupillary dilator (mydriasis), pilomotor smooth muscle, bladder trigone and prostate, liver; alpha-2 in nerve terminals, platelets, some vascular smooth muscle, adipocytes, pancreatic beta cells; beta-1 in heart and juxtaglomerular cells; beta-2 in airway, uterine and vascular smooth muscle, human liver, pancreatic beta cells, somatic motor nerve terminals and heart; beta-3 in adipocytes; dopamine D1 in renal and splanchnic vessels and D2 in nerve terminals."},
        {t:"table", title:"Alpha-1 receptor locations and actions", head:["Location","Action"], rows:[
          ["Most **vascular smooth muscle** (more on the peripheral side)","Contraction: increased vascular resistance"],
          ["**Pupillary dilator muscle**","Contraction: increases dilation (==mydriasis==)"],
          ["**Pilomotor smooth muscle**","Contraction: erects hair (goosebumps)"],
          ["**Bladder trigone, prostatic smooth muscle**","Contraction of trigone: decreased urinary flow (urinary retention)"],
          ["**Liver** (in some species, e.g. rat)","Stimulates glycogenolysis"]
        ]},
        {t:"table", title:"Alpha-2 receptor locations and actions", head:["Location","Action"], rows:[
          ["**Adrenergic and cholinergic nerve terminals** (presynaptic)","Inhibits transmitter release; as an ==autoreceptor== it inhibits its own release"],
          ["**Platelets**","Stimulates aggregation"],
          ["Some vascular smooth muscle","Contraction"],
          ["**Adipocytes**","Inhibits lipolysis"],
          ["**Pancreatic β cells**","Inhibits insulin release"],
          ["**Vascular wall in skeletal muscle**","Relaxation, so resistance falls; important for the mechanism of non-specific sympathomimetics {HL}"]
        ]},
        {t:"table", title:"Beta and dopamine receptor locations and actions", head:["Receptor","Location","Action"], rows:[
          ["**Beta-1**","Heart","Stimulates rate (chronotropy) and force of contraction (inotropy)"],
          ["**Beta-1**","Juxtaglomerular cells of the kidney","Stimulates renin release"],
          ["**Beta-2**","Airway, uterine and vascular smooth muscle","Relaxation"],
          ["**Beta-2**","Human liver","Stimulates glycogenolysis"],
          ["**Beta-2**","Pancreatic β cells","Stimulates insulin release"],
          ["**Beta-2**","Somatic motor neuron terminals (voluntary muscle)","Causes tremor"],
          ["**Beta-2**","Heart","Stimulates rate and force"],
          ["**Beta-3**","Adipocytes","Stimulates lipolysis"],
          ["**Dopamine D1**","Renal and other splanchnic blood vessels","Dilates, lowering resistance"],
          ["**Dopamine D2**","Nerve terminals","Inhibits adenylyl cyclase"]
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f12", label:"Figure No. 12", caption:"Summary of adrenergic receptors.", describes:"Four boxes. Alpha-1: vasoconstriction, increased peripheral resistance and blood pressure, mydriasis, closure of bladder sphincters. Alpha-2: inhibits norepinephrine, acetylcholine and insulin release. Beta-1: increased heart rate, contractility, lipolysis, myocardial contractility and renin release. Beta-2: vasodilation, decreased peripheral resistance, bronchodilation, glycogenolysis in muscle and liver, glucagon release and relaxed uterine smooth muscle. Below, a relative affinity row: alpha-1 and alpha-2 NE greater than or equal to E, beta-1 E equals NE, beta-2 E much greater than NE."},
          {slot:"m8-f13", label:"Figure No. 13", caption:"Major effects mediated by alpha and beta adrenoceptors.", describes:"A chart of adrenoceptors: alpha-1 gives increased vascular resistance, blood pressure, mydriasis and bladder sphincter closure; alpha-2 inhibits norepinephrine, acetylcholine and insulin release; beta-1 gives tachycardia, lipolysis, increased myocardial contractility and renin release; beta-2 gives vasodilation, decreased peripheral resistance, bronchodilation, glycogenolysis, glucagon release and relaxed uterine smooth muscle."}
        ]},
        {t:"figure", slot:"m8-c2", label:"Beta receptor subtypes", caption:"Beta-1, beta-2 and beta-3 receptors side by side, one of the repetition figures the trans says to memorize by heart.", describes:"Three seven-transmembrane receptors in a membrane. Beta-1: increased chronotropy, dromotropy, inotropy, lusitropy, renin secretion, ghrelin and lipolysis; predominant tissue heart; predominant activator norepinephrine; Gs; effector adenylyl cyclase. Beta-2: vasodilation, slight change in peripheral resistance, bronchodilation, glycogenolysis, glucagon release and lipolysis; predominant tissue lungs; predominant activator epinephrine; Gs and Gi; effector adenylyl cyclase. Beta-3: lipolysis in adipose tissue, thermogenesis in skeletal muscle, bladder relaxation, inotropy and vasodilatation; predominant tissue adipose tissue; predominant activator norepinephrine; Gs and Gi; effectors adenylyl cyclase and NO synthase."},
        {t:"note", label:"Source note", text:"The trans places this figure and the structure figure in the next section under the line \"Figures shown below are only for repetitions because repetition is the key and memorize them by heart\", so they repeat material already given rather than adding new facts."},
        {t:"key", label:"Summary of the effects of adrenoceptors {HL}", items:[
          "**Alpha-1**: major effect in vascular smooth muscle is ==increase in contraction (vasoconstriction)== → increased peripheral resistance and blood pressure; mydriasis from the pupillary dilator; closure of bladder sphincters (decreased urination) from contraction of the trigone.",
          "**Alpha-2**: inhibits the release of **norepinephrine, acetylcholine and insulin**.",
          "**Beta-1**: increases heart rate and myocardial contractility.",
          "**Beta-2**: vasodilation, decrease in peripheral resistance, bronchodilation, increased glycogenolysis in muscle and liver, increased glucagon release, and relaxation of uterine smooth muscle."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does the alpha subunit decide which G protein a receptor uses? 2. Why do alpha-2 receptors on the vascular wall of skeletal muscle matter for non-specific sympathomimetics?", answer:"1. The beta and gamma subunits are shared; the alpha subunit is the one that dissociates with GTP and determines whether phospholipase C is stimulated or adenylyl cyclase is stimulated or inhibited. 2. Relaxation there lowers resistance, so a drug acting at several receptors can raise systolic pressure through alpha-1 and beta-1 while diastolic pressure falls from that vasodilation."}
      ]
    },
    {
      id: "m8-s3",
      title: "III. Adrenergic Agonists: Overview",
      blocks: [
        {t:"head", text:"Catecholamines"},
        {t:"list", items:[
          "Synthetic amines containing the **3,4-dihydroxybenzene (catechol)** group.",
          "**High potency**: the highest potency in directly activating α or β receptors.",
          "**Rapid inactivation**: metabolized by **COMT** postsynaptically and by **MAO** intraneuronally; COMT and MAO are also in the gut wall, and MAO in the liver.",
          "**Poor CNS penetration**: they are polar and do not readily enter the CNS.",
          "**Phenylethylamine** is the parent compound: a phenyl ring, an ethyl side chain and an amine terminal. Substitution at carbons 3 and 4 with hydroxyl groups yields the **catechol ring**, and further modification gives norepinephrine, epinephrine, isoproterenol and dopamine."
        ]},
        {t:"figure", slot:"m8-c3", label:"Chemical structures", caption:"Phenylethylamine, catechol and the catecholamines.", describes:"Structures of catechol and phenylethylamine side by side, then norepinephrine, epinephrine, isoproterenol and dopamine, each built on the catechol ring with different amine substitutions."},
        {t:"head", text:"Non-catecholamines"},
        {t:"list", items:[
          "Lack the **catechol hydroxyl group**.",
          "**Longer half lives**, because they are not inactivated by COMT, which hydrolyzes and degrades the catecholamines.",
          "**Poor substrates for MAO**, so the duration of action is prolonged.",
          "Increased lipid solubility from the lack of polar hydroxyl groups, giving ==greater access to the CNS=="
        ]},
        {t:"table", title:"Catecholamines vs non-catecholamines", head:["Feature","Catecholamines","Non-catecholamines"], rows:[
          ["Catechol ring","**Present**","**Absent**"],
          ["Metabolism","Rapidly destroyed by COMT and MAO","Resistant to COMT"],
          ["Half-life","Short","Long"],
          ["Potency","High potency","Lower potency but longer action"],
          ["Oral absorption","Poor","Better oral effectiveness"],
          ["Blood-brain barrier","Do not cross (polar, hydroxyl group present)","Cross more readily (lack the polar hydroxyl group)"]
        ]},
        {t:"head", text:"Three main groups of adrenergic agonists"},
        {t:"table", title:"Mechanisms of action", head:["Group","Mechanism","Examples"], rows:[
          ["**Direct acting**","Act directly on α or β receptors, producing effects like sympathetic nerve stimulation or epinephrine release from the adrenal medulla; they work the same way as endogenous catecholamines","Epinephrine, norepinephrine, isoproterenol, dopamine, phenylephrine"],
          ["**Indirect acting**","Increase the availability of norepinephrine or epinephrine by releasing or displacing NE from sympathetic nerve varicosities, by inhibiting transport of NE into the neuron (increasing dwell time at the receptor), or by blocking the metabolizing enzymes (MAO or COMT)","Cocaine, amphetamine, selegiline, entacapone"],
          ["**Mixed acting**","Indirectly release NE and also directly activate receptors: stimulate the receptor, facilitate NE release and prevent degradation of catecholamines","Ephedrine"]
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f14", label:"Figure No. 14", caption:"Adrenergic agonists.", describes:"A classification tree of adrenergic agonists into direct-acting, mixed-acting and indirect-acting groups, each with its listed drugs."},
          {slot:"m8-f15", label:"Figure No. 15", caption:"Sites of action of direct-, indirect- and mixed-acting adrenergic agonists.", describes:"A nerve terminal with three labelled sites: direct action at the postsynaptic receptor, indirect action at the vesicle and transporter that release or retain norepinephrine, and mixed action at both."}
        ]},
        {t:"table", title:"Selective vs non-selective direct-acting agonists", head:["Receptor(s)","Drug"], rows:[
          ["**α1**","Phenylephrine"],
          ["**α2**","Clonidine"],
          ["**β1**","Dobutamine"],
          ["**β2**","Terbutaline"],
          ["**α1, α2**","Oxymetazoline"],
          ["**β1, β2**","Isoproterenol"],
          ["**α1, α2, β1, β2**","Epinephrine"],
          ["**α1, α2, β1**","Norepinephrine"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can catecholamines not be given orally? 2. Why does ephedrine last longer than epinephrine?", answer:"1. They are polar and are destroyed rapidly by COMT and MAO in the gut wall and liver, so little reaches the circulation. 2. Ephedrine is a non-catecholamine: it lacks the catechol hydroxyls, so it resists COMT and is a poor MAO substrate."}
      ]
    },
    {
      id: "m8-s4",
      title: "IV. Epinephrine, Norepinephrine and Isoproterenol",
      blocks: [
        {t:"head", text:"Epinephrine"},
        {t:"list", items:[
          "One of the four **catecholamines** used in therapy.",
          "In the adrenal medulla, norepinephrine is **methylated** to yield epinephrine, which is stored in **chromaffin cells**.",
          "Interacts with both α and β receptors: it is **non-selective**.",
          "**Low dose**: ==β effects (vasodilation) on the vascular system predominate==. {HL}",
          "**High dose**: ==α effects (vasoconstriction) are strongest==. {HL}"
        ]},
        {t:"table", title:"Epinephrine: cardiovascular effects", head:["Effect","Receptor","Result"], rows:[
          ["Strengthens myocardial contractility (positive inotrope)","β1","Increased stroke volume"],
          ["Increases rate of contraction (positive chronotrope)","β1","Increased cardiac output"],
          ["Activates renal receptors","β1","Renin release"],
          ["Vasoconstricts arterioles in skin, mucous membranes and viscera","α","Increased resistance in those beds"],
          ["Dilates vessels to liver and skeletal muscle","β2","Decreased resistance in those beds"]
        ]},
        {t:"list", items:[
          "Mean arterial pressure = **cardiac output × peripheral vascular resistance**; cardiac output is determined by contractility, heart rate and preload.",
          "**Cumulative effect**: an increase in **systolic** blood pressure with a slight ==decrease in diastolic== pressure, from β2-mediated vasodilation in the skeletal muscle vascular bed."
        ]},
        {t:"figure", slot:"m8-f16", label:"Figure No. 16", caption:"Cardiovascular effects of epinephrine.", describes:"Traces of pulse rate, blood pressure and peripheral resistance during an epinephrine infusion: pulse rate rises, systolic pressure rises while diastolic pressure falls slightly, and peripheral resistance falls."},
        {t:"table", title:"Epinephrine: other effects", head:["System","Effect","Mechanism"], rows:[
          ["**Respiratory**","Powerful ==bronchodilation== by direct action on bronchial smooth muscle; inhibits the release of allergy mediators such as histamine from mast cells","β2"],
          ["**Metabolic**","Significant ==hyperglycemia==","Increased glycogenolysis in the liver (β2), increased glucagon release (β2), and decreased insulin release (α2)"],
          ["**Adipose**","Lipolysis","Agonist activity on β receptors of adipose tissue; increased cAMP stimulates a hormone-sensitive lipase that hydrolyzes triglycerides to free fatty acids and glycerol"]
        ]},
        {t:"table", title:"Epinephrine: pharmacokinetics", head:["Feature","Detail"], rows:[
          ["Onset and duration","Rapid onset, brief duration of action"],
          ["Preferred route in anaphylaxis","==Intramuscular==, because of rapid absorption; its bronchodilator effect makes it useful in anaphylaxis"],
          ["Metabolism","Rapidly metabolized by **MAO and COMT** into **metanephrine** and **vanillylmandelic acid**, the urinary metabolites"],
          ["Other routes","IV, subcutaneous and endotracheal tube"]
        ]},
        {t:"figure", slot:"m8-f17", label:"Figure No. 17", caption:"Routes of epinephrine.", describes:"A figure of an EpiPen and an aerosol, showing the intramuscular route for anaphylaxis and the inhaled route, with metabolism by MAO and COMT indicated."},
        {t:"table", title:"Epinephrine: therapeutic uses", head:["Use","Why"], rows:[
          ["**Bronchospasm**","Primary drug in emergency treatment of respiratory conditions where bronchoconstriction has reduced respiratory function, through its direct β2 effect"],
          ["**Anaphylactic shock**","==Drug of choice== for type I hypersensitivity reactions"],
          ["**Cardiac arrest**","May restore cardiac rhythm because of increased rate and force of contraction"],
          ["**Local anesthesia**","Greatly increases the duration of local anesthesia by vasoconstriction at the injection site, reduces systemic absorption of the anesthetic and promotes local hemostasis. For example, lidocaine with epinephrine when suturing an avulsed wound"]
        ]},
        {t:"table", title:"Epinephrine: adverse effects", head:["Adverse effect","Note"], rows:[
          ["**CNS**","Anxiety, fear, tension, headache, tremor"],
          ["**Cardiac arrhythmias**","Can be triggered"],
          ["**Pulmonary edema**","From increased afterload caused by its vasoconstrictive properties"],
          ["**Hyperthyroidism**","Enhanced response to epinephrine from increased production of adrenergic receptors"],
          ["**Glucose**","Increases the release of endogenous stores of glucose"],
          ["**Inhalational anesthetics**","Sensitize the heart to epinephrine, which may lead to tachycardia"],
          ["**Non-selective β-blockers**","Prevent the β2 vasodilatory effect, leaving α stimulation unopposed → increased peripheral resistance and increased blood pressure"]
        ]},
        {t:"head", text:"Norepinephrine"},
        {t:"list", items:[
          "As the neurotransmitter of adrenergic neurons it should theoretically stimulate all adrenergic receptors, but at therapeutic doses the ==α adrenergic receptor is most affected==.",
          "Agonist at both **α1 and α2**; activates **β1** with similar potency to epinephrine; relatively **little effect on β2**."
        ]},
        {t:"table", title:"Norepinephrine: cardiovascular effects", head:["Effect","Explanation"], rows:[
          ["**Vasoconstriction**","A rise in peripheral resistance from intense vasoconstriction of most vascular beds, including the kidney (α1 effect)"],
          ["**Both systolic and diastolic pressures rise**","NE causes greater vasoconstriction than epinephrine because it does not induce compensatory β2 vasodilation in vessels supplying skeletal muscle"],
          ["**Baroreceptor reflex**","The rise in blood pressure stimulates baroreceptors → rise in vagal activity → ==reflex bradycardia=="]
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f18", label:"Figure No. 18", caption:"Cardiovascular effect of norepinephrine.", describes:"Traces during a norepinephrine infusion with three labels: norepinephrine induces reflex bradycardia, so pulse rate falls; it causes increased systolic and diastolic pressure; and it constricts all blood vessels, causing increased peripheral resistance."},
          {slot:"m8-f19", label:"Figure No. 19", caption:"Comparative effects of infusions of epinephrine and norepinephrine in human beings (Katzung Table 12-2).", describes:"A table comparing EPI and NE on cardiac effects (heart rate rises with EPI but falls with NE after atropine, stroke volume, cardiac output, arrhythmias, coronary blood flow), blood pressure (systolic, mean, diastolic, mean pulmonary), peripheral circulation (total peripheral resistance falls with EPI and rises with NE; cerebral, muscle, cutaneous, renal and splanchnic blood flow), metabolic effects (oxygen consumption, blood glucose, blood lactic acid, eosinopenic response) and CNS effects."}
        ]},
        {t:"table", title:"Norepinephrine: pharmacokinetics, uses and adverse effects", head:["Item","Detail"], rows:[
          ["Route and onset","Given **IV** for rapid onset; duration `1-2` minutes after the end of infusion"],
          ["Metabolism","Rapidly metabolized by MAO and COMT; inactive metabolites excreted in urine"],
          ["Therapeutic use","Treatment of **shock**, for example septic shock: increases vascular resistance and so blood pressure"],
          ["Adverse effects","Similar to epinephrine. A potent vasoconstrictor that may cause **bleeding and sloughing of skin** along an injected vein; **extravasation** can cause ==tissue necrosis=="]
        ]},
        {t:"head", text:"Isoproterenol"},
        {t:"list", items:[
          "Stimulates both **β1 and β2** receptors; action on α receptors is insignificant.",
          "Its **non-selectivity** is a disadvantage and the reason it is rarely used therapeutically.",
          "Produces intense stimulation of the heart (β1) → increased heart rate, contractility and cardiac output.",
          "Dilates arterioles of skeletal muscle (β2) → decreased peripheral resistance.",
          "May increase systolic blood pressure slightly, but greatly reduces ==mean arterial and diastolic pressure==.",
          "Also a potent **bronchodilator** (β2).",
          "Adverse effects: similar to the β receptor-related side effects of epinephrine."
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f20", label:"Figure No. 20", caption:"Cardiovascular effects of isoproterenol.", describes:"Traces during an isoproterenol infusion: pulse rate rises steeply, systolic pressure rises slightly while diastolic and mean pressures fall markedly, and peripheral resistance falls."},
          {slot:"m8-f21", label:"Figure No. 21", caption:"Comparative effects of intravenous infusion of norepinephrine, epinephrine and isoproterenol.", describes:"Three side-by-side traces at `10 µg/min` each. Pulse rate: little change with norepinephrine, rising with epinephrine and isoproterenol. Blood pressure: norepinephrine raises systolic and diastolic, epinephrine raises systolic and lowers diastolic, isoproterenol raises systolic slightly and lowers diastolic. Peripheral resistance: rises with norepinephrine, falls with epinephrine and isoproterenol."}
        ]},
        {t:"list", items:[
          "In terms of **pulse rate**, epinephrine and isoproterenol have a greater effect than norepinephrine.",
          "For **diastolic pressure**, the β effect of epinephrine and isoproterenol produces a significant decrease.",
          "**Peripheral resistance** is greater with norepinephrine."
        ]},
        {t:"ai", title:"Foundation: reading the three infusion traces", items:[
          {p:"From the trans: norepinephrine raises peripheral resistance and causes reflex bradycardia; epinephrine raises systolic and lowers diastolic pressure; isoproterenol raises heart rate and lowers mean arterial pressure. The rest of this box is an AI explanation of how to derive those traces."},
          {p:"Work from the receptors each drug reaches. Norepinephrine has almost no β2 action, so every vascular bed constricts: resistance and both pressures rise, and the baroreflex answers with vagal slowing, which overcomes its own β1 effect on rate. Epinephrine reaches β2 as well, so skeletal muscle vessels dilate while skin and splanchnic vessels constrict; net resistance falls a little, diastolic pressure dips, and with no baroreflex brake the β1 effect shows as tachycardia. Isoproterenol is β only: nothing constricts, so resistance and diastolic pressure fall furthest and the heart races."},
          {trick:"Count the β2: none means resistance up and rate down, some means diastolic down, all means pressure down and rate up.", label:"Memory trick"}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does norepinephrine slow the heart although it activates β1? 2. Why is a non-selective beta blocker dangerous in a patient receiving epinephrine?", answer:"1. The sharp rise in blood pressure triggers the baroreceptor reflex, which raises vagal activity and gives reflex bradycardia that overrides the direct β1 effect. 2. Blocking β2 removes the vasodilation, so epinephrine's alpha vasoconstriction is unopposed and peripheral resistance and blood pressure rise sharply."}
      ]
    },
    {
      id: "m8-s5",
      title: "V. Dopamine, Fenoldopam, Dobutamine and the Alpha Agonists",
      blocks: [
        {t:"head", text:"Dopamine"},
        {t:"list", items:[
          "The immediate **metabolic precursor of norepinephrine** and the catecholamine that occurs naturally in the CNS basal ganglia, where it is a neurotransmitter, and in the adrenal medulla.",
          "Can activate **α and β** adrenergic receptors as well as dopamine receptors.",
          "**Lower doses** {HL}: vascular **D1** receptors in renal, mesenteric and coronary beds → increase in GFR, renal blood flow and Na⁺ excretion.",
          "**Higher doses** {HL}: acts on **β1** receptors → positive inotropic effect; activates **α1** receptors → vasoconstriction.",
          "**D1 and D2** receptors in peripheral mesenteric and renal vascular beds → vasodilation.",
          "**D2** receptors on presynaptic adrenergic neurons → interferes with NE release."
        ]},
        {t:"note", label:"AI suggests", text:"The trans calls dopamine the immediate metabolic precursor of epinephrine. In the pathway dopamine is the immediate precursor of norepinephrine, which is then methylated to epinephrine in the adrenal medulla, as section I of this module states."},
        {t:"table", title:"Dopamine: effects, uses and adverse effects", head:["Item","Detail"], rows:[
          ["**Cardiovascular**","Stimulatory effect on β1 receptors of the heart → positive inotropic and chronotropic effects. At very high doses, activates α1 receptors of the vasculature → vasoconstriction"],
          ["**Renal and visceral**","Dilates renal and splanchnic arterioles → increased blood flow to the kidneys and other viscera"],
          ["**Therapeutic uses**","Cardiogenic and septic shock by continuous infusion; raises blood pressure through β1 on the heart (more cardiac output) and α1 on vessels (more total peripheral resistance); enhances perfusion to the kidney and splanchnic area, so GFR rises and diuresis follows. Also used for hypotension, severe heart failure and bradycardia unresponsive to other treatment"],
          ["**Adverse effects**","Same as sympathetic stimulation; rapidly metabolized by MAO or COMT, so adverse effects (nausea, hypertension, arrhythmia) are short-lived"]
        ]},
        {t:"figure", slot:"m8-f22", label:"Figure No. 22", caption:"Clinically important actions of isoproterenol and dopamine.", describes:"A figure contrasting isoproterenol, which stimulates the heart and dilates skeletal muscle vessels, with dopamine, which at increasing doses dilates renal vessels, stimulates the heart and then constricts vessels."},
        {t:"head", text:"Fenoldopam"},
        {t:"list", items:[
          "Agonist of peripheral **dopamine D1** receptors.",
          "A **rapid-acting vasodilator** for severe hypertension in hospitalized patients, acting on coronary arteries, kidney arterioles and mesenteric arteries.",
          "Administered as a **racemic mixture**; the **R-isomer** is the active component.",
          "Undergoes extensive **first-pass metabolism**; elimination half-life about `10` minutes after IV infusion.",
          "Adverse effects: headache, flushing, dizziness, nausea, vomiting, tachycardia from vasodilation."
        ]},
        {t:"head", text:"Dobutamine"},
        {t:"list", items:[
          "A **synthetic, direct-acting catecholamine**, primarily a **β1 receptor agonist** with minor β2 and α1 effects.",
          "Increases heart rate and cardiac output with **few vascular effects**.",
          "Used to increase cardiac output in **acute heart failure** and for inotropic support after cardiac surgery.",
          "Increases cardiac output and does not elevate ==myocardial oxygen demand== as much as other sympathomimetics.",
          "Adverse effects: used with caution in **atrial fibrillation** because it increases AV conduction; other adverse effects similar to epinephrine."
        ]},
        {t:"head", text:"Oxymetazoline"},
        {t:"list", items:[
          "A direct-acting synthetic adrenergic agonist that stimulates both **α1 and α2** receptors.",
          "Found in many over-the-counter **nasal spray decongestants** and in ophthalmic drops for redness of the eyes from swimming, colds and contact lenses.",
          "Directly stimulates α receptors on blood vessels supplying the nasal mucosa and conjunctiva → vasoconstriction and decreased congestion.",
          "Absorbed into the systemic circulation regardless of the route of administration.",
          "Adverse effects: nervousness, headache, trouble sleeping. Use for more than `3` days is not recommended, as ==rebound congestion== and dependence may occur.",
          "Special precaution in **hypertension**, because its α1 vasoconstriction can raise the blood pressure."
        ]},
        {t:"head", text:"Alpha-1 receptor agonists: phenylephrine and midodrine"},
        {t:"table", title:"Alpha-1 agonists", head:["Drug","Key points"], rows:[
          ["**Phenylephrine**","Direct-acting synthetic drug binding primarily **α1** receptors. A vasoconstrictor that raises both systolic and diastolic blood pressure; used for hypotension in hospitalized and surgical patients. Large doses cause hypertensive headache and cardiac irregularities. Also a nasal decongestant topically or orally, and an ophthalmic solution for mydriasis"],
          ["**Midodrine**","A **prodrug** metabolized to the active **desglymidodrine**; a selective α1 agonist acting in the periphery to increase arterial and venous tone. Indicated for ==orthostatic hypotension==, three times daily at `3` or `4`-hour intervals"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does low-dose dopamine improve urine output? 2. Why is dobutamine preferred over dopamine for inotropic support after cardiac surgery? 3. Why must oxymetazoline nasal spray be limited to three days?", answer:"1. It stimulates vascular D1 receptors in the renal bed, dilating renal arterioles and raising renal blood flow and GFR. 2. It is largely β1 selective, so it raises cardiac output with few vascular effects and a smaller rise in myocardial oxygen demand. 3. Longer use causes rebound congestion and dependence."}
      ]
    },
    {
      id: "m8-s6",
      title: "VI. Alpha-2 Agonists",
      blocks: [
        {t:"list", items:[
          "The α2 agonists in the trans are clonidine, apraclonidine, brimonidine, guanfacine, guanabenz, methyldopa, tizanidine and moxonidine."
        ]},
        {t:"table", title:"Clonidine", head:["Item","Detail"], rows:[
          ["Class and use","α2 agonist for **hypertension**; also minimizes withdrawal symptoms from opiates, tobacco smoking and benzodiazepines"],
          ["Mechanism","Acts centrally on **presynaptic α2** receptors to inhibit the sympathetic vasomotor center, decreasing sympathetic outflow to the periphery; presynaptic α2 also decreases catecholamine release"],
          ["Adverse effects","Lethargy, sedation, constipation, xerostomia; bradycardia, orthostatic hypotension, impotence"],
          ["Caution","==Abrupt discontinuance must be avoided== to prevent rebound hypertension"]
        ]},
        {t:"table", title:"Ophthalmic alpha-2 agonists", head:["Drug","Key points"], rows:[
          ["**Apraclonidine**","Relatively selective α2 agonist used **topically** to reduce intraocular pressure with minimal systemic effects. Does **not cross the blood-brain barrier**, so it is more useful than clonidine for ophthalmic therapy. Short-term adjunctive therapy in glaucoma not controlled by other agents; it decreases aqueous secretion and increases outflow. Also used to control or prevent IOP elevations after laser trabeculoplasty or iridotomy"],
          ["**Brimonidine**","Selective α2 agonist and a **clonidine derivative**, given ocularly to lower IOP in ocular hypertension or open-angle glaucoma. ==Can cross the blood-brain barrier== and produce hypotension and sedation"]
        ]},
        {t:"table", title:"Centrally acting alpha-2 agonists", head:["Drug","Key points"], rows:[
          ["**Guanfacine**","α2 agonist **more selective than clonidine**; lowers blood pressure by activating brainstem receptors and suppressing sympathetic activity. A sustained-release form is FDA-approved for **ADHD** in children aged `6` to `17` years {HL}, but is still unavailable in the Philippines"],
          ["**Guanabenz**","Centrally acting α2 agonist; lowers blood pressure like clonidine and guanfacine. Extensively metabolized by the liver, half-life `4-6` hours. Adverse effects: dry mouth and sedation, as with clonidine"],
          ["**Methyldopa**","Centrally acting antihypertensive metabolized to **α-methylnorepinephrine** in the brain, which activates central α2 receptors and lowers blood pressure like clonidine. Maximal effect in `4-6` hours, persisting up to `24` hours. Toxicity: sedation at the onset of treatment. Adverse effect: **positive Coombs test**, reversed on discontinuing the drug"],
          ["**Tizanidine**","α2 agonist with properties similar to clonidine (a short-acting central sympatholytic); a **muscle relaxant** for spasticity associated with cerebral and spinal disorders"],
          ["**Moxonidine**","α2 receptor and **imidazole I1 receptor** agonist that reduces sympathetic outflow from the CNS and so blood pressure. Has analgesic activity, interacts synergistically with opioid agonists, and is used in **neuropathic pain**"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is apraclonidine preferred to clonidine for the eye? 2. Why does methyldopa need a Coombs test?", answer:"1. It does not cross the blood-brain barrier, so intraocular pressure falls with minimal systemic and central effects. 2. It can cause a positive direct Coombs test and, rarely, hemolytic anemia; the abnormality reverses when the drug is stopped."}
      ]
    },
    {
      id: "m8-s7",
      title: "VII. Beta Agonists: SABA, LABA and Beta-3",
      blocks: [
        {t:"head", text:"Short-acting beta-2 agonists (SABA)"},
        {t:"list", items:[
          "**Albuterol, metaproterenol and terbutaline** are short-acting β2 agonists, used primarily as **bronchodilators** and given by metered-dose inhaler.",
          "**Albuterol** is the ==SABA of choice for acute asthma symptoms==, being more selective for β2 receptors than metaproterenol.",
          "**Terbutaline** is no longer available in the US but is still used in other countries; injectable terbutaline is used off-label as a **uterine relaxant** to suppress premature labour, and use for this indication should not exceed `72` hours.",
          "Adverse effects: tremors, restlessness, apprehension, anxiety; tachycardia and arrhythmia from β1 receptor activation.",
          "**MAOIs** increase the risk of adverse cardiovascular effects, so concomitant use should be avoided."
        ]},
        {t:"head", text:"Long-acting beta-2 agonists (LABA)"},
        {t:"list", items:[
          "**Salmeterol, formoterol and indacaterol** are long-acting β2 selective agonists.",
          "Used for **asthma** and **chronic obstructive pulmonary disease**.",
          "LABAs are ==not recommended as monotherapy for asthma==, because they increase the risk of asthma-related deaths; they are highly efficacious combined with a controller medication such as an **inhaled corticosteroid**."
        ]},
        {t:"head", text:"Beta-3 agonist"},
        {t:"list", items:[
          "**Mirabegron** is a β3 agonist that relaxes the **detrusor smooth muscle** and increases bladder capacity.",
          "Used for patients with **overactive bladder**.",
          "May increase blood pressure and should not be used in **uncontrolled hypertension**.",
          "Increases levels of **digoxin** and inhibits the **CYP2D6** isozyme, which may enhance the effects of other drugs metabolized by that pathway."
        ]},
        {t:"note", label:"Links to", text:"PHARM20 M6 Biotransformation explains why a CYP2D6 inhibitor such as mirabegron raises the levels of CYP2D6 substrates; M7 Introduction to ANS gives the receptor locations these drugs act on."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a beta-2 agonist cause tachycardia if it is selective? 2. Why is a LABA never used alone in asthma?", answer:"1. Selectivity is dose-dependent and beta-2 receptors are also present in the heart, so β1 activation appears as the dose rises. 2. It relieves symptoms without treating the underlying inflammation, and monotherapy has been shown to increase asthma-related deaths."}
      ]
    },
    {
      id: "m8-s8",
      title: "VIII. Indirect- and Mixed-Acting Agonists",
      blocks: [
        {t:"list", items:[
          "Indirect-acting agonists cause the **release** of endogenous catecholamine, or increase fusion of the storage vesicle with the presynaptic membrane so exocytosis rises; **inhibit the reuptake** that normally terminates transmitter activity; or **inhibit the degradation** of epinephrine or norepinephrine.",
          "Net effect: an increase in the activity of the agonist at the receptor.",
          "They potentiate the effects of endogenous epinephrine or norepinephrine but ==do not directly affect postsynaptic receptors=="
        ]},
        {t:"table", title:"Amphetamine and methamphetamine: four mechanisms", head:["Mechanism","Effect"], rows:[
          ["Inhibits **monoamine oxidase**","Less of the enzyme that metabolizes monoamine neurotransmitters including dopamine, norepinephrine and serotonin"],
          ["Increases fusion of the storage vesicle with the membrane","Increased exocytosis of dopamine"],
          ["Blocks reuptake of the neurotransmitter","Transmitter stays in the cleft"],
          ["Reverses the transporter","Produces the opposite effect on the transporter that normally recaptures catecholamine, so transmitter is pumped out"]
        ]},
        {t:"list", items:[
          "Net effect: an increase in the concentration of **dopamine, norepinephrine and serotonin**, and therefore increased activation of the postsynaptic receptor."
        ]},
        {t:"figure", slot:"m8-f23", label:"Figure No. 23", caption:"Mechanism of action of amphetamine and methamphetamine.", describes:"A nerve terminal: tyrosine hydroxylase and MAO are inhibited, storage vesicles are redistributed from synaptic vesicles, the monoamine transporter is blocked and reverse transport of neurotransmitter occurs, giving a high concentration of dopamine, norepinephrine and serotonin in the cleft."},
        {t:"table", title:"Tyramine and cocaine", head:["Drug","Key points"], rows:[
          ["**Tyramine**","Not a clinically useful drug, but important because it is found in **fermented foods** (aged cheese, Chianti wine). A normal by-product of tyrosine metabolism, normally oxidized by **MAO in the GIT**; in a patient taking **MAOIs** it can precipitate serious ==vasopressor episodes==. Like amphetamines it enters the nerve terminal and displaces stored norepinephrine, and the released catecholamine then acts on adrenoceptors"],
          ["**Cocaine**","Blocks the **Na⁺/Cl⁻-dependent norepinephrine transporter (NET)** required for cellular uptake of norepinephrine into the adrenergic neuron. Norepinephrine accumulates in the synaptic space → enhanced sympathetic activity and potentiation of epinephrine and norepinephrine, whose duration of action is increased. Like amphetamine it can raise blood pressure by α1 agonist actions and β stimulatory effects"]
        ]},
        {t:"flow", label:"Diagram 1", title:"Cocaine: from NET block to hypertension", nodes:[
          {t:"NET inhibition", sub:"The reuptake transporter is blocked"},
          {t:"Less NE reuptake", sub:"Norepinephrine accumulates in the synaptic cleft"},
          {t:"α1 and β1 stimulation", sub:"Both receptor families are driven harder"},
          {t:"Vasoconstriction and increased cardiac output", sub:"Marked hypertension, a vasopressor response"}
        ]},
        {t:"head", text:"Mixed-action adrenergic agonists"},
        {t:"table", title:"Metaraminol, ephedrine and pseudoephedrine", head:["Drug","Key points"], rows:[
          ["**Metaraminol**","A mixed-acting sympathomimetic: **direct** effects by stimulating vascular α-adrenergic receptors and **indirect** effects by stimulating the release of stored norepinephrine. Clinical uses: hypotensive states; off-label, relief of paroxysmal atrial tachycardia (PAT), especially when associated with hypotension"],
          ["**Ephedrine and pseudoephedrine**","Enhance the release of stored norepinephrine from nerve endings and also **directly stimulate both α and β** receptors. They are **not catecholamines** and are poor substrates for COMT and MAO, so they have a long duration of action. Excellent oral absorption and they penetrate the CNS; pseudoephedrine has fewer CNS effects. Ephedrine is eliminated largely unchanged in the urine; pseudoephedrine undergoes incomplete hepatic metabolism before urinary elimination"],
          ["**Ephedrine** specifically","Raises systolic and diastolic blood pressure by vasoconstriction and cardiac stimulation. Produces bronchodilation but is less potent and slower acting, and was previously used to prevent asthma attacks. Produces mild CNS stimulation: increases alertness, decreases fatigue and prevents sleep"],
          ["**Pseudoephedrine** specifically","Primarily used for nasal and sinus congestion; has been illegally used to produce methamphetamine"]
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f24", label:"Figure No. 24", caption:"Cardiovascular responses to sympathomimetic amines (skipped by the lecturer but present in the deck).", describes:"A table comparing phenylephrine, epinephrine and isoproterenol on vascular resistance in skin and mucous membranes, skeletal muscle, renal and splanchnic beds, total peripheral resistance, venous tone, cardiac contractility, heart rate, stroke volume, cardiac output, and systolic, diastolic, mean and pulse blood pressures."},
          {slot:"m8-f25", label:"Figure No. 25", caption:"Relative receptor affinities (Katzung Table 9-2).", describes:"Alpha agonists: phenylephrine and methoxamine α1 greater than α2 much greater than β; clonidine and methylnorepinephrine α2 greater than α1 much greater than β. Mixed alpha and beta agonists: norepinephrine α1 equals α2, β1 greater than β2; epinephrine α1 equals α2, β1 equals β2. Beta agonists: dobutamine β1 greater than β2 much greater than α; isoproterenol β1 equals β2 much greater than α; albuterol, terbutaline, metaproterenol and ritodrine β2 greater than β1 much greater than α. Dopamine agonists: dopamine D1 equals D2 greater than β greater than α; fenoldopam D1 much greater than D2."}
        ]},
        {t:"table", title:"Relative receptor affinities in words", head:["Drug","Affinity pattern"], rows:[
          ["**Phenylephrine**","Greater affinity for α1 than α2 (α1 selective)"],
          ["**Clonidine**","Greater affinity for α2 than α1 (α2 selective)"],
          ["**Norepinephrine**","Equal affinity for α1 and α2; greater for β1 than β2"],
          ["**Epinephrine**","Equal affinity for α1, α2, β1 and β2; β2 activation causes vasodilation and a fall in diastolic pressure"],
          ["**Isoproterenol**","Equal affinity for β1 and β2"]
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f26", label:"Figure No. 26", caption:"Summary of the therapeutic uses of adrenergic agonists (skipped by the lecturer).", describes:"A table of drug, receptor specificity and therapeutic uses: epinephrine for anaphylactic shock and with local anesthetics; norepinephrine for shock; isoproterenol as a cardiac stimulant; dopamine for shock and congestive heart failure and to raise blood pressure; dobutamine for acute heart failure; oxymetazoline and phenylephrine as nasal decongestants; clonidine for hypertension; albuterol, metaproterenol and terbutaline for bronchospasm; amphetamine for narcolepsy, attention-deficit disorder and appetite control."},
          {slot:"m8-f27", label:"Figure No. 27", caption:"Drug summary table: sympathomimetics.", describes:"A summary table of the sympathomimetic drugs with their class, actions and main clinical applications."}
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f28", label:"Figure No. 28", caption:"Summary: sympathomimetic drugs (part 1).", describes:"A Katzung summary table listing subclass and drug, mechanism of action, effects, clinical applications, and pharmacokinetics, toxicities and interactions, for the direct-acting catecholamines epinephrine, norepinephrine and dopamine, and for the non-catecholamine alpha-1, alpha-2, beta-1, beta-2 and beta-3 selective agonists."},
          {slot:"m8-f29", label:"Figure No. 29", caption:"Summary: sympathomimetic drugs (part 2).", describes:"The continuation of the same table, covering dopamine receptor agonists (D1 and D2 agonists) and the indirect-acting sympathomimetics cocaine and amphetamine."}
        ]},
        {t:"list", items:[
          "These tables summarize the major sympathomimetic drugs, with their receptor selectivity, clinical applications, pharmacokinetics, toxicities and interactions.",
          "**Direct-acting catecholamines**: epinephrine, norepinephrine, dopamine.",
          "**Non-catecholamine agents**: α1-selective agonists (phenylephrine), α2 agonists, β1 agonists, β2 agonists, β3 agonists (mirabegron).",
          "**Dopamine receptor agonists**: D1 agonists and D2 agonists.",
          "**Indirect-acting sympathomimetics**: cocaine and amphetamine."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is aged cheese dangerous on an MAO inhibitor? 2. Why does pseudoephedrine have fewer CNS effects than ephedrine?", answer:"1. Tyramine in the cheese is normally destroyed by MAO in the gut; with MAO inhibited it reaches the nerve terminal, displaces stored norepinephrine and causes a vasopressor crisis. 2. It penetrates the CNS less, so the alerting and sleep-preventing effects are smaller."}
      ]
    },
    {
      id: "m8-s9",
      title: "IX. Adrenergic Antagonists and Alpha Blockers",
      blocks: [
        {t:"list", items:[
          "**Adrenergic antagonists** (adrenergic blockers, **sympatholytics**) bind adrenoceptors but do not trigger the usual receptor-mediated intracellular effects.",
          "They attach **reversibly or irreversibly** to the adrenoceptor, preventing activation by endogenous or exogenous agonists.",
          "Classified by their relative affinities for **α or β** receptors."
        ]},
        {t:"figure", slot:"m8-f30", label:"Figure No. 30", caption:"Adrenergic receptor antagonists.", describes:"A classification tree: adrenergic receptor antagonists split into alpha receptor antagonists (non-selective such as phenoxybenzamine and phentolamine, alpha-1 selective such as prazosin, terazosin, doxazosin, alfuzosin, tamsulosin and silodosin, and alpha-2 selective such as yohimbine) and beta receptor antagonists (non-selective first generation, beta-1 selective second generation, and third generation with additional actions)."},
        {t:"key", label:"Naming shortcut for beta blockers {MK}", items:[
          "Most β-blockers beginning with **A to M** are ==β1-selective==, except those beginning with C: acebutolol, atenolol, bisoprolol, esmolol, metoprolol, betaxolol, nebivolol. Celiprolol is the exception, because it starts with C.",
          "Most β-blockers from **N to Z** are ==non-selective==: nadolol, penbutolol, pindolol, propranolol, timolol, sotalol."
        ]},
        {t:"table", title:"Classes of adrenergic antagonists", head:["Class","Subclass","Drugs"], rows:[
          ["**α-blockers**","Non-selective","Phenoxybenzamine, phentolamine"],
          ["**α-blockers**","α1-selective","Prazosin, terazosin, doxazosin, alfuzosin, tamsulosin, silodosin, urapidil, indoramin"],
          ["**α-blockers**","α2-selective","Yohimbine"],
          ["**β-blockers**","Non-selective","Propranolol, timolol, nadolol and others"],
          ["**β-blockers**","β1-selective","Atenolol, metoprolol, esmolol, bisoprolol, acebutolol and others"],
          ["**β-blockers**","Newer generation","Carvedilol, labetalol, bucindolol, carteolol"]
        ]},
        {t:"head", text:"Alpha adrenergic blocking agents"},
        {t:"list", items:[
          "They antagonize the **α1 or α2** subtypes depending on the specificity of the agent.",
          "Drugs that block **α1** adrenoceptors profoundly affect blood pressure: normal sympathetic control of the vasculature occurs largely through α1, so blockade reduces the sympathetic tone of blood vessels → ==decreased peripheral vascular resistance== → lowered blood pressure, which induces **reflex tachycardia**.",
          "α1 blockade therefore gives **vasodilation**, decreased peripheral vascular resistance and decreased blood pressure, with compensatory reflex tachycardia.",
          "Selective **α2** blockers have limited clinical utility, for example yohimbine."
        ]},
        {t:"table", title:"Non-selective alpha antagonists", head:["Feature","Phenoxybenzamine","Phentolamine"], rows:[
          ["Type of blockade","Nonselective, ==irreversible, noncompetitive== blocker of α1 and α2","Nonselective, ==competitive== blocker of α1 and α2"],
          ["Cardiovascular effects","Prevents α1 vasoconstriction of peripheral vessels by endogenous catecholamines → decreased peripheral resistance and reflex tachycardia; blocks presynaptic α2 on sympathetic nerve terminals in the heart → more NE, higher heart rate and cardiac output → may cause arrhythmias and anginal pain","The same as phenoxybenzamine"],
          ["Therapeutic use","Treatment of **pheochromocytoma**, a catecholamine-secreting tumor of cells derived from the adrenal medulla","Short-term control of hypertension in **pheochromocytoma**; locally to prevent necrosis after inadvertent extravasation of an α agonist; hypertensive crises after abrupt withdrawal of clonidine"],
          ["Adverse effects","Postural hypotension, nasal stuffiness, nausea, vomiting; may inhibit ejaculation; may induce reflex tachycardia; CNS effects (fatigue, sedation, nausea)","Postural hypotension, nasal stuffiness, nausea, vomiting; may inhibit ejaculation; may induce reflex tachycardia. Use with caution in patients with a history of peptic ulcer"]
        ]},
        {t:"note", label:"Source note", text:"The trans describes phentolamine as nonselective, irreversible, competitive. Competitive blockade is by definition reversible, and phentolamine is the reversible competitive agent contrasted with irreversible phenoxybenzamine; the table above keeps the competitive label."},
        {t:"figure", slot:"m8-f31", label:"Figure No. 31", caption:"Adverse effects observed with nonselective alpha adrenergic blocking agents.", describes:"A figure of a patient with labels for the adverse effects: postural hypotension, nasal stuffiness, nausea and vomiting, inhibition of ejaculation and reflex tachycardia."},
        {t:"head", text:"Alpha-1 selective antagonists"},
        {t:"table", title:"Prazosin, the prototype", head:["Item","Detail"], rows:[
          ["**Effects**","Blocks α1 receptors in arterioles and veins → fall in peripheral vascular resistance and venous return; decreases cardiac **preload** with little effect on cardiac output and rate; acts in the CNS to suppress sympathetic outflow; depresses baroreflex function in hypertensive patients; decreases LDL and triglycerides and increases HDL; relaxes smooth muscle in the prostate"],
          ["**Pharmacokinetics**","Well absorbed orally; bioavailability `50-70%`; peak at `1-3` hours; tightly bound to plasma proteins (α1 acid glycoprotein); extensively metabolized in the liver with little unchanged drug in urine; half-life about `3` hours; duration `7-10` hours"],
          ["**Therapeutic use**","Hypertension; off-label for benign prostatic hyperplasia (BPH)"],
          ["**Adverse effects**","Dizziness, lack of energy, nasal congestion, headache, drowsiness, orthostatic hypotension. Major adverse effect: the ==first dose effect==, marked postural hypotension and syncope `30-90` minutes after the initial dose"]
        ]},
        {t:"table", title:"The other alpha-1 selective antagonists", head:["Drug","Pharmacokinetics","Use and notes"], rows:[
          ["**Terazosin**","Structural analog of prazosin; bioavailability over `90%`; half-life `9-12` hours; duration beyond `18` hours","High specificity for α1, reversible antagonist. Hypertension and BPH"],
          ["**Doxazosin**","Congener of prazosin; half-life `20` hours (`22` hours); duration up to `36` hours; bioavailability and metabolism similar to prazosin","Highly selective α1 antagonist. Hypertension and BPH"],
          ["**Alfuzosin**","Quinazoline-based; half-life `3-5` hours; substrate of **CYP3A4**","Used extensively for BPH; ==not approved for hypertension==. Avoid in patients at risk for prolonged QT syndrome, which triggers arrhythmia"],
          ["**Tamsulosin**","Benzenesulfonamide; half-life `5-10` hours (`9-15` hours); extensively metabolized by CYPs","Competitive α1 antagonist with some selectivity for **α1A** (and α1D). Efficacious in BPH with little effect on blood pressure; ==not approved for hypertension==. Adverse effect: abnormal ejaculation in about `18%` of patients on higher doses"],
          ["**Silodosin**","Metabolized by several pathways; the main metabolite is a glucuronide formed by UGT2B7","Selective **α1A** antagonist, approved for BPH, with lesser effects on blood pressure than non-subtype-selective antagonists. Adverse effects: dizziness, orthostatic hypotension; chief adverse effect is **retrograde ejaculation** in `28%` of those treated"]
        ]},
        {t:"head", text:"Alpha-2 selective antagonist: yohimbine"},
        {t:"list", items:[
          "An **indolealkylamine alkaloid** obtained from the plants *Pausinystalia yohimbe* and Rauwolfia root.",
          "A **competitive antagonist selective for α2** receptors.",
          "Readily enters the CNS, where it **increases blood pressure and heart rate**, enhances motor activity and produces tremors; antagonizes the effects of 5-HT.",
          "Previously used for male sexual dysfunction, no longer used because of its safety profile; some studies suggested use in diabetic neuropathy and postural hypotension."
        ]},
        {t:"ai", title:"Foundation: why an alpha-1 blocker gives a first-dose effect", items:[
          {p:"From the trans: prazosin's major adverse effect is marked postural hypotension and syncope `30` to `90` minutes after the first dose. The rest of this box is an AI explanation."},
          {p:"Standing up normally drops venous return; the baroreflex answers with alpha-1 venoconstriction and arteriolar constriction. The first dose of an alpha-1 blocker removes exactly that response while the patient is still volume-replete and used to a certain sympathetic tone, so blood pools in the legs and cerebral perfusion falls. With continued dosing the reflex adapts and the effect fades, which is why the drug is started at a low dose at bedtime."},
          {trick:"The first dose takes away the reflex that keeps you upright.", label:"Memory trick"}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does phenoxybenzamine cause tachycardia and even anginal pain? 2. Why is tamsulosin preferred over prazosin for BPH in a normotensive man?", answer:"1. It blocks α1, so blood pressure falls and the baroreflex drives the heart; it also blocks presynaptic α2 autoreceptors, so more norepinephrine is released, raising rate and oxygen demand further. 2. Tamsulosin is α1A selective, so it relaxes prostatic smooth muscle with little effect on blood pressure, avoiding orthostatic hypotension."}
      ]
    },
    {
      id: "m8-s10",
      title: "X. Beta Blockers: Non-selective and Beta-1 Selective",
      blocks: [
        {t:"list", items:[
          "All clinically available β-blockers are **competitive antagonists**: non-selective blockers act at both β1 and β2, while **cardioselective** antagonists primarily block β1.",
          "They differ in **intrinsic sympathomimetic activity**, CNS effects, blockade of sympathetic receptors, vasodilation and pharmacokinetics.",
          "Although all β-blockers lower blood pressure, they ==do not induce postural hypotension==, because the α adrenoceptors remain functional and normal sympathetic control of the vasculature is maintained. β-blockers have **no effect on alpha receptors**.",
          "Effective in systemic and portal hypertension, angina, cardiac arrhythmias, myocardial infarction, heart failure, hyperthyroidism and glaucoma, and for the **prophylaxis of migraine** headache."
        ]},
        {t:"key", label:"Beta blockers with intrinsic sympathomimetic activity (ISA) {HL}", items:[
          "Besides blocking the beta receptor, they also have **residual agonist activity**.",
          "**Acebutolol, celiprolol, pindolol, penbutolol, labetalol, carteolol**.",
          "Mnemonic: ==Ace Sells Pins and Pens in a Labelled Cart=="
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f32", label:"Figure No. 32", caption:"Chemical structures of some β-blockers.", describes:"Structural formulas of several beta blockers, each built on an aryloxypropanolamine backbone with different ring substitutions."},
          {slot:"m8-f33", label:"Figure No. 33", caption:"Properties of several β-blockers (Katzung Table 10-2).", describes:"A table of beta receptor-blocking drugs with their selectivity, partial agonist activity, local anesthetic action, lipid solubility, elimination half-life and approximate bioavailability, covering acebutolol, atenolol, betaxolol, bisoprolol, carteolol, carvedilol, celiprolol, esmolol, labetalol, metoprolol, nadolol, nebivolol, penbutolol, pindolol, propranolol, sotalol and timolol."}
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f34", label:"Figure No. 34", caption:"Pharmacologic and pharmacokinetic properties of β adrenergic receptor blocking agents.", describes:"A table grouping the drugs into classical non-selective beta blockers (first generation), beta-1 selective blockers (second generation), non-selective blockers with additional actions (third generation) and beta-1 selective blockers with additional actions, giving membrane-stabilizing activity, intrinsic sympathomimetic activity, lipid solubility, extent of absorption, oral bioavailability, plasma half-life and protein binding."},
          {slot:"m8-f35", label:"Figure No. 35", caption:"β blockers with additional mechanisms.", describes:"A table of beta blockers with their extra properties: nitric oxide production, beta-2 agonist activity, alpha-1 antagonism, calcium entry blockade, potassium channel opening and antioxidant activity."}
        ]},
        {t:"table", title:"Beta blockers with additional effects (Figure No. 35)", head:["Additional effect","Drugs"], rows:[
          ["**Nitric oxide production**","Celiprolol, nebivolol, carteolol, bopindolol, nipradilol"],
          ["**β2 agonist or sympathomimetic activity**","Celiprolol, carteolol, bopindolol"],
          ["**α1 receptor antagonism**","Carvedilol, bucindolol, bevantolol, nipradilol, labetalol"],
          ["**Calcium entry blockade**","Carvedilol, betaxolol, bevantolol"],
          ["**Potassium channel opening**","Timolol"],
          ["**Antioxidant activity**","Carvedilol"]
        ]},
        {t:"note", label:"Source note", text:"The lecturer called Figure No. 34 and this list nice-to-know, but asked the class to remember the six beta blockers with intrinsic sympathomimetic effect."},
        {t:"head", text:"Propranolol, the prototype"},
        {t:"list", items:[
          "Prototype β-adrenergic antagonist; blocks both **β1 and β2 with equal affinity**; lacks intrinsic sympathomimetic activity and does not block α receptors."
        ]},
        {t:"table", title:"Propranolol: effects", head:["System","Effect"], rows:[
          ["**Cardiovascular**","Diminishes cardiac output (negative inotropic and chronotropic effects); directly depresses sinoatrial and atrioventricular nodal activity → **bradycardia**; cardiac output, workload and oxygen consumption all fall (β1 blockade)"],
          ["**Peripheral vasoconstriction**","Non-selective blockade prevents β2-mediated vasodilation in skeletal muscle, increasing peripheral vascular resistance; the fall in cardiac output lowers blood pressure, triggering reflex peripheral vasoconstriction and reduced blood flow to the periphery. With long-term use in hypertension, total peripheral resistance returns to normal or decreases through ==down-regulation of β receptors==, and both systolic and diastolic pressures fall gradually"],
          ["**Bronchoconstriction**","Blocking β2 in the lungs of susceptible patients contracts bronchiolar smooth muscle → exacerbation in COPD or asthma. Non-selective β-blockers are ==contraindicated in asthma== and should be avoided in COPD"],
          ["**Glucose metabolism**","β blockade decreases glycogenolysis and glucagon secretion. In a diabetic patient on insulin, careful blood glucose monitoring is essential because pronounced **hypoglycemia** may follow an insulin injection; β-blockers also attenuate the normal physiologic response to hypoglycemia"]
        ]},
        {t:"table", title:"Propranolol: therapeutic uses", head:["Use","Mechanism"], rows:[
          ["**Hypertension**","Decreased cardiac output, inhibition of renin release, decreased total peripheral resistance with long-term use, decreased sympathetic outflow from the CNS"],
          ["**Angina pectoris**","Decreased oxygen requirement of heart muscle, reducing chest pain on exertion"],
          ["**Myocardial infarction**","Protective effect on the myocardium by reducing the actions of circulating catecholamines that raise oxygen demand in already ischemic muscle"],
          ["**Migraine**","Prophylaxis"],
          ["**Hyperthyroidism**","Blunts the widespread sympathetic stimulation of hyperthyroidism"]
        ]},
        {t:"table", title:"Propranolol: pharmacokinetics and adverse effects", head:["Item","Detail"], rows:[
          ["Absorption","Almost completely absorbed orally, but subject to the **first-pass effect**, so only about `25%` reaches the systemic circulation"],
          ["Distribution","Large volume of distribution (`4 L/kg`); lipophilic, so it readily crosses the blood-brain barrier"],
          ["Elimination","Extensively metabolized and excreted in the urine"],
          ["Adverse effects","Bronchoconstriction with asthma exacerbation; arrhythmias; sexual impairment; metabolic disturbances (fasting hypoglycemia, increased LDL, increased triglycerides, reduced HDL); CNS effects (depression, dizziness, lethargy, fatigue, weakness, visual disturbances, hallucinations, short-term memory loss, emotional lability, vivid dreams)"],
          ["Drug interactions","**Inhibit** its metabolism: cimetidine, fluoxetine, paroxetine. **Induce** its metabolism: barbiturates, phenytoin, rifampin"]
        ]},
        {t:"table", title:"The other non-selective beta blockers", head:["Drug","Key points"], rows:[
          ["**Nadolol**","Long-acting, equal affinity for β1 and β2; devoid of membrane-stabilizing and intrinsic sympathomimetic activity. Half-life `20` hours; very water soluble and incompletely absorbed from the gut, bioavailability `35%`. Used for hypertension and angina pectoris; off-label for migraine prophylaxis, parkinsonian tremors and variceal bleeding in portal hypertension"],
          ["**Timolol**","Potent non-selective antagonist with no intrinsic sympathomimetic or membrane-stabilizing activity. Well absorbed, metabolized extensively by **CYP2D6**, half-life `4` hours. Used for hypertension, congestive heart failure, acute myocardial infarction and migraine prophylaxis. In ophthalmology {HL}: open-angle glaucoma and intraocular hypertension"],
          ["**Pindolol**","Non-selective antagonist ==with intrinsic sympathomimetic activity==; low membrane-stabilizing activity and low lipid solubility. Completely absorbed orally, moderately high bioavailability, half-life `4` hours, `50%` metabolized in the liver with the rest excreted unchanged. Used for angina pectoris and hypertension. In patients with diminished cardiac reserve or a propensity for bradycardia, β blockers with slight partial agonist activity may be preferred"]
        ]},
        {t:"head", text:"Beta-1 selective antagonists"},
        {t:"table", title:"The cardioselective beta blockers", head:["Drug","Pharmacokinetics","Uses and notes"], rows:[
          ["**Metoprolol**","Almost completely absorbed but bioavailability only about `40%` from first-pass metabolism; half-life `3-4` hours, rising to `7-8` hours in **CYP2D6 poor metabolizers**","Devoid of intrinsic sympathomimetic and membrane-stabilizing activity. Essential hypertension, angina pectoris, tachycardia, heart failure, vasovagal syncope; secondary prevention after MI; adjunct in hyperthyroidism; migraine prophylaxis"],
          ["**Atenolol**","Very hydrophilic, penetrating the CNS only to a limited extent; incompletely absorbed (about `50%`); excreted largely unchanged in urine; half-life `5-8` hours","Hypertension, coronary heart disease, arrhythmias, angina pectoris, reducing cardiac complications after MI, and Graves disease until antithyroid medication takes effect. Efficacious with a diuretic in elderly patients with isolated systolic hypertension. Fewer CNS side effects (depression, nightmares) than most β blockers and few bronchospastic reactions"],
          ["**Esmolol**","Hydrolyzed rapidly by esterases in erythrocytes; half-life `8` minutes, with a carboxylic acid metabolite of about `4` hours","Rapid onset and very short duration; a **class II antiarrhythmic**. Given IV when short β blockade is wanted or in critically ill patients where bradycardia, heart failure or hypotension may force rapid withdrawal. Common in surgery to prevent or treat tachycardia, in supraventricular tachycardia, and in severe postoperative hypertension"],
          ["**Acebutolol**","Well absorbed with significant first-pass metabolism to the active metabolite **diacetolol**; bioavailability `35-50%`; half-life `3` hours, diacetolol `8-12` hours; excreted largely in urine","β1-selective with some intrinsic sympathomimetic and membrane-stabilizing activity. Hypertension, ventricular and atrial arrhythmias, acute MI in high-risk patients, Smith-Magenis syndrome"],
          ["**Bisoprolol**","Well absorbed; bioavailability `80%`; `50%` renal excretion and `50%` liver metabolism to an inactive metabolite; half-life `11-17` hours","Highly selective β1 antagonist without intrinsic sympathomimetic or membrane-stabilizing activity; higher β1 selectivity than atenolol, metoprolol or betaxolol, but less than nebivolol. Hypertension, arrhythmias, ischemic heart disease"],
          ["**Betaxolol**","Well absorbed with high bioavailability; half-life `14-22` hours","Selective β1 antagonist with no partial agonist activity and slight membrane-stabilizing properties. Hypertension, angina pectoris, glaucoma"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why do beta blockers lower blood pressure without causing postural hypotension? 2. Why is esmolol the beta blocker of choice in an unstable critically ill patient?", answer:"1. They do not touch alpha receptors, so the reflex alpha-1 vasoconstriction that maintains pressure on standing is intact. 2. Its half-life is about `8` minutes because red cell esterases hydrolyze it, so the effect disappears quickly if bradycardia or hypotension develops."}
      ]
    },
    {
      id: "m8-s11",
      title: "XI. Beta Blockers with Additional Cardiovascular Effects",
      blocks: [
        {t:"table", title:"Labetalol and carvedilol", head:["Item","Labetalol","Carvedilol"], rows:[
          ["Receptors","Competitive antagonist at both **α1 and β** receptors","Blocks **β1, β2 and α1** receptors"],
          ["Extra properties","–","**Antioxidant and anti-inflammatory** properties, beneficial in congestive heart failure; membrane-stabilizing activity but no intrinsic sympathomimetic activity"],
          ["Pharmacokinetics","Completely absorbed from the gut with extensive first-pass clearance; bioavailability `20-40%`; rapidly metabolized in the liver with very little unchanged drug in urine; half-life `8` hours","Rapidly absorbed, peak plasma `1-2` hours; metabolized by **CYP2D6 and CYP2C9**; half-life `7-10` hours; highly lipophilic and more than `95%` protein-bound"],
          ["Effects","α1 blockade relaxes arterial smooth muscle and gives vasodilation; β1 blockade lowers blood pressure partly by blocking reflex sympathetic stimulation of the heart","Reduces arterial blood pressure by lowering vascular resistance while maintaining cardiac output and lowering sympathetic vascular tone; renoprotective with favorable effects in diabetes or metabolic syndrome; antioxidant properties bind and scavenge reactive oxygen species and suppress their biosynthesis; at high dose it exerts **calcium channel-blocking** activity"],
          ["Use","Can be used in ==pregnancy-induced hypertensive crisis==, because little crosses the placenta due to poor lipid solubility","FDA-approved for hypertension, congestive heart failure and left ventricular dysfunction after myocardial infarction"]
        ]},
        {t:"table", title:"Bucindolol, celiprolol and nebivolol", head:["Drug","Key points"], rows:[
          ["**Bucindolol**","Nonselective β antagonist with **α1 blocking** properties. Increases left ventricular systolic ejection fraction and decreases peripheral resistance, so afterload falls. Raises HDL but does not affect plasma triglycerides"],
          ["**Celiprolol**","Third-generation **cardioselective** β antagonist with weak vasodilating and bronchodilating effects, attributed to partial selective **β2 agonist** activity and possibly papaverine-like relaxant effects on smooth muscle. Antagonizes peripheral α2 activity, promoting NO production and inhibiting oxidative stress. Has intrinsic sympathomimetic activity at the β2 receptor and is devoid of membrane-stabilizing activity. Low lipid solubility; bioavailability `30-70%`; peak plasma `2-4` hours; excreted largely unchanged in urine and feces, predominantly renal. Reduces heart rate and blood pressure and can increase the functional refractory period of the AV node. Used for hypertension and angina pectoris"],
          ["**Nebivolol**","Third-generation, long-acting, **highly selective β1** antagonist that stimulates **NO-mediated vasodilation via β3 agonism**. Devoid of intrinsic sympathomimetic activity, membrane-stabilizing activity and α1 blocking properties. Given as a racemate: the **D-isomer** is the active β blocking component and the **l-isomer** produces NO. Extensive first-pass metabolism, primarily by **CYP2D6**, to the active metabolite 4-OH nebivolol. Approved for hypertension, with potential utility in heart failure with reduced ejection fraction, lowering blood pressure by reducing peripheral vascular resistance while significantly increasing stroke volume and preserving cardiac output and blood flow to target organs"]
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f36", label:"Figure No. 36", caption:"Summary of beta receptor antagonists.", describes:"A table of drug, receptor specificity and therapeutic uses: propranolol (β1 and β2) for hypertension, migraine, hyperthyroidism, angina pectoris and myocardial infarction; nadolol and timolol (β1 and β2) for hypertension, with timolol also for glaucoma; acebutolol, atenolol, esmolol and metoprolol (β1) for hypertension; pindolol (β1 and β2 with intrinsic sympathomimetic activity) for hypertension; carvedilol (α1, β1 and β2) for hypertension and congestive heart failure."},
          {slot:"m8-f37", label:"Figure No. 37", caption:"Summary of sympathetic antagonists: alpha adrenoceptor antagonists.", describes:"A table of subclass and drug, mechanism of action, effects, clinical applications, and pharmacokinetics, toxicities and interactions, covering phenoxybenzamine (irreversible blockade of α1 and α2), phentolamine (competitive blockade), prazosin (α1 selective), tamsulosin (α1A selective) and yohimbine (α2 selective)."}
        ]},
        {t:"figrow", figs:[
          {slot:"m8-f37b", label:"Figure No. 37 (continued)", caption:"Summary of sympathetic antagonists: beta blockers.", describes:"The continuation of the same summary table, listing the beta receptor antagonists with their mechanisms, effects, clinical applications and toxicities."},
          {slot:"m8-f37c", label:"Figure No. 37 (continued)", caption:"Summary of sympathetic antagonists: tyrosine hydroxylase inhibitors and related agents.", describes:"The final rows of the table, covering agents that block catecholamine synthesis or storage, with their mechanisms and clinical applications."}
        ]},
        {t:"note", label:"Links to", text:"PHARM20 M7 Introduction to ANS supplies the receptor map these drugs act on, and M6 Biotransformation explains the CYP2D6 interactions that change metoprolol, timolol, carvedilol and nebivolol levels."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is labetalol used in hypertensive crisis of pregnancy? 2. Why does nebivolol vasodilate although it is highly β1 selective?", answer:"1. It blocks α1 and β receptors, lowering pressure quickly, and its poor lipid solubility means little placental transfer. 2. Its l-isomer stimulates nitric oxide production through β3 agonism, which dilates vessels independently of β1 blockade."}
      ]
    },
    {
      id: "m8-s12",
      title: "XII. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "NE synthesis: tyrosine → DOPA (tyrosine hydroxylase, rate limiting) → dopamine → vesicle (amine transporter, blocked by reserpine) → NE (dopamine β-hydroxylase); release blocked by guanethidine, reuptake by NET blocked by cocaine, TCAs and SNRIs.",
          "α1 Gq (vasoconstriction, mydriasis, trigone), α2 Gi (inhibits NE, ACh and insulin release), β1 Gs (rate, force, renin), β2 Gs (relaxation, glycogenolysis, insulin, tremor), β3 Gs (lipolysis), D1 (renal and splanchnic dilation).",
          "Catecholamines are potent, short-acting, poorly absorbed orally and kept out of the CNS; non-catecholamines are longer acting, orally effective and enter the CNS.",
          "Epinephrine: low dose β predominates, high dose α predominates; systolic rises, diastolic falls slightly; drug of choice in anaphylaxis, given IM.",
          "Norepinephrine: α1 and α2 with β1, almost no β2, so both pressures rise and the baroreflex gives bradycardia; used in shock; extravasation causes necrosis.",
          "Isoproterenol β1 = β2: heart races, mean arterial and diastolic pressure fall. Dobutamine is β1 for acute heart failure, fenoldopam is a D1 vasodilator.",
          "α blockers: phenoxybenzamine irreversible and phentolamine competitive for pheochromocytoma; prazosin and relatives for hypertension and BPH, with a first-dose effect; tamsulosin and silodosin for BPH only; yohimbine blocks α2.",
          "β blockers: A to M are β1 selective except celiprolol, N to Z are non-selective; ISA in acebutolol, celiprolol, pindolol, penbutolol, labetalol and carteolol; labetalol and carvedilol add α1 blockade; nebivolol adds NO through β3."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Norepinephrine lifecycle",
    "Tyrosine → DOPA by tyrosine hydroxylase, the rate-limiting step",
    "DOPA → dopamine by aromatic L-amino acid decarboxylase",
    "Dopamine into vesicle by the amine transporter, blocked by reserpine",
    "Dopamine → NE by dopamine β-hydroxylase inside the vesicle",
    "Calcium influx → vesicle fusion → exocytosis, blocked by guanethidine",
    "Three fates → diffusion, COMT metabolism, reuptake",
    "Reuptake by the Na⁺/Cl⁻ dependent NET is the main termination",
    "NET blocked by TCAs (imipramine), SNRIs (duloxetine) and cocaine",
    "Recaptured NE → back into vesicles, cytoplasmic pool, or MAO in mitochondria",
    "## II. Receptors",
    "α1 Gq → phospholipase C → IP3 and DAG",
    "α2 Gi → inhibits adenylyl cyclase → less cAMP",
    "β1, β2, β3 Gs → stimulates adenylyl cyclase → more cAMP",
    "G protein is a heterotrimer, the alpha subunit distinguishes it",
    "Receptor is seven-transmembrane, N-terminus outside, C-terminus inside",
    "α1 → vasoconstriction, mydriasis, piloerection, trigone contraction, liver glycogenolysis",
    "α2 → inhibits transmitter release, platelet aggregation, inhibits lipolysis and insulin",
    "α2 on skeletal muscle vessels → relaxation",
    "β1 → heart rate and force, renin release",
    "β2 → airway, uterine and vascular relaxation, glycogenolysis, insulin release, tremor",
    "β3 → adipocyte lipolysis",
    "D1 → renal and splanchnic dilation, D2 → inhibits adenylyl cyclase at nerve terminals",
    "## III. Agonist classes",
    "Catecholamines → catechol ring, high potency, COMT and MAO, no CNS entry",
    "Non-catecholamines → no catechol ring, long half-life, oral, cross the BBB",
    "Phenylethylamine is the parent compound",
    "Direct acting → epinephrine, norepinephrine, isoproterenol, dopamine, phenylephrine",
    "Indirect acting → cocaine, amphetamine, selegiline, entacapone",
    "Mixed acting → ephedrine",
    "Selective → phenylephrine α1, clonidine α2, dobutamine β1, terbutaline β2",
    "Non-selective → oxymetazoline α1 α2, isoproterenol β1 β2, epinephrine all four",
    "## IV. Catecholamines in therapy",
    "Epinephrine low dose β predominates, high dose α predominates",
    "Epinephrine → systolic up, diastolic slightly down from β2 in skeletal muscle",
    "Epinephrine → bronchodilation, hyperglycemia, lipolysis",
    "Epinephrine hyperglycemia → β2 glycogenolysis, β2 glucagon, α2 less insulin",
    "Epinephrine in anaphylaxis → intramuscular, drug of choice",
    "Epinephrine metabolites → metanephrine and vanillylmandelic acid",
    "Norepinephrine → α1 and α2 with β1, little β2",
    "Norepinephrine → both pressures rise, baroreflex gives bradycardia",
    "Norepinephrine for shock, extravasation causes tissue necrosis",
    "Isoproterenol β1 equals β2 → heart races, mean and diastolic pressure fall",
    "## V. Other direct agonists",
    "Dopamine low dose D1 renal, moderate β1 inotropy, very high α1 vasoconstriction",
    "Fenoldopam → D1 agonist, severe hypertension, half-life `10` minutes",
    "Dobutamine → β1, acute heart failure, less oxygen demand",
    "Oxymetazoline → α1 and α2 nasal decongestant, rebound after `3` days",
    "Phenylephrine → α1, hypotension, decongestant, mydriasis",
    "Midodrine → prodrug of desglymidodrine, orthostatic hypotension",
    "## VI. Alpha-2 agonists",
    "Clonidine → hypertension and withdrawal symptoms, avoid abrupt stop",
    "Apraclonidine → topical, does not cross the BBB",
    "Brimonidine → topical, crosses the BBB, hypotension and sedation",
    "Guanfacine → more selective than clonidine, ADHD in children `6` to `17`",
    "Guanabenz → like clonidine, half-life `4-6` hours",
    "Methyldopa → α-methylnorepinephrine centrally, positive Coombs test",
    "Tizanidine → muscle relaxant for spasticity",
    "Moxonidine → α2 and imidazole I1, neuropathic pain",
    "## VII. Beta agonists",
    "SABA → albuterol, metaproterenol, terbutaline, with albuterol first line in acute asthma",
    "Terbutaline injectable off-label as a tocolytic, not beyond `72` hours",
    "LABA → salmeterol, formoterol, indacaterol, never monotherapy in asthma",
    "Mirabegron → β3 for overactive bladder, raises digoxin, inhibits CYP2D6",
    "## VIII. Indirect and mixed agonists",
    "Amphetamine → inhibits MAO, increases exocytosis, blocks and reverses the transporter",
    "Tyramine → in aged cheese and Chianti, dangerous with MAOIs",
    "Cocaine → blocks NET, NE accumulates, α1 and β1 stimulation, hypertension",
    "Metaraminol → direct α plus release of stored NE, hypotensive states and PAT",
    "Ephedrine → releases NE and directly stimulates α and β, CNS stimulation",
    "Pseudoephedrine → nasal and sinus congestion, fewer CNS effects",
    "## IX. Alpha blockers",
    "α1 blockade → vasodilation, less resistance, lower BP, reflex tachycardia",
    "Phenoxybenzamine → irreversible, noncompetitive, pheochromocytoma",
    "Phentolamine → competitive, pheochromocytoma, extravasation, clonidine withdrawal",
    "Prazosin → prototype, first dose effect at `30-90` minutes",
    "Terazosin and doxazosin → hypertension and BPH, longer acting",
    "Alfuzosin, tamsulosin, silodosin → BPH only, not approved for hypertension",
    "Silodosin → retrograde ejaculation in `28%`",
    "Yohimbine → α2 selective, raises BP and heart rate",
    "## X. Beta blockers",
    "All are competitive antagonists, none causes postural hypotension",
    "A to M are β1 selective except celiprolol, N to Z are non-selective",
    "ISA → acebutolol, celiprolol, pindolol, penbutolol, labetalol, carteolol",
    "Propranolol → first-pass effect, only `25%` reaches the circulation",
    "Propranolol contraindicated in asthma, masks hypoglycemia in diabetics",
    "Nadolol → half-life `20` hours, variceal bleeding off-label",
    "Timolol → CYP2D6, open-angle glaucoma",
    "Esmolol → esterases in erythrocytes, half-life `8` minutes, class II antiarrhythmic",
    "Acebutolol → active metabolite diacetolol",
    "Bisoprolol → bioavailability `80%`, half-life `11-17` hours",
    "## XI. Third-generation beta blockers",
    "Labetalol → α1 and β, pregnancy hypertensive crisis",
    "Carvedilol → α1, β1, β2 plus antioxidant, heart failure",
    "Bucindolol → nonselective plus α1 block, raises HDL",
    "Celiprolol → cardioselective with β2 agonist activity and NO",
    "Nebivolol → highly β1 selective, NO through β3, racemate",
    "## Commonly confused",
    "Epinephrine vs norepinephrine → diastolic falls vs diastolic rises",
    "Norepinephrine vs isoproterenol → resistance up vs resistance down",
    "Phenoxybenzamine vs phentolamine → irreversible vs competitive",
    "Prazosin vs tamsulosin → hypertension and BPH vs BPH only",
    "Clonidine vs yohimbine → α2 agonist vs α2 antagonist",
    "SABA vs LABA → acute relief vs maintenance with a corticosteroid",
    "Dobutamine vs dopamine → β1 only vs dose-dependent D1, β1 then α1",
    "Selective vs non-selective beta blocker → safe in asthma vs contraindicated"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"The rate-limiting step in norepinephrine synthesis is catalyzed by:", lvl:1, opts:["DOPA decarboxylase", "Dopamine β-hydroxylase", "Phenylethanolamine N-methyltransferase", "Tyrosine hydroxylase"], a:3, r:"Tyrosine is hydroxylated to DOPA by tyrosine hydroxylase, the rate-limiting step. (Sec. I)"},
      {q:"DOPA is converted to dopamine by:", lvl:1, opts:["Tyrosine hydroxylase, the rate-limiting enzyme", "Monoamine oxidase in the mitochondrion", "Catechol-O-methyltransferase outside the cell", "Aromatic L-amino acid decarboxylase"], a:3, r:"DOPA is decarboxylated by aromatic L-amino acid decarboxylase. (Sec. I)"},
      {q:"The vesicular amine transporter is blocked by:", lvl:1, opts:["Reserpine", "Guanethidine", "Cocaine", "Metyrosine"], a:0, r:"Reserpine blocks the amine transporter that loads dopamine into the vesicle. (Sec. I)"},
      {q:"Dopamine is converted to norepinephrine inside the vesicle by:", lvl:1, opts:["Dopamine β-hydroxylase", "Aromatic L-amino acid decarboxylase", "Tyrosine hydroxylase", "Monoamine oxidase"], a:0, r:"Dopamine β-hydroxylase acts inside the vesicle. (Sec. I)"},
      {q:"Which ion influx triggers exocytosis of norepinephrine?", lvl:1, opts:["Sodium", "Potassium", "Magnesium", "Calcium"], a:3, r:"An action potential triggers calcium influx, which causes vesicle fusion. (Sec. I)"},
      {q:"Which is not one of the three fates of released norepinephrine?", lvl:2, opts:["Hydrolysis by acetylcholinesterase", "Diffusion into the circulation", "Metabolism by COMT", "Reuptake into the neuron"], a:0, r:"Acetylcholinesterase acts on acetylcholine, not norepinephrine. (Sec. I)"},
      {q:"The primary mechanism of termination of norepinephrine action is:", lvl:1, opts:["Reuptake into the presynaptic neuron", "COMT metabolism in the cleft", "MAO metabolism in mitochondria", "Renal excretion unchanged"], a:0, r:"Reuptake is the primary mechanism for termination. (Sec. I)"},
      {q:"The norepinephrine transporter is dependent on which ions?", lvl:1, opts:["Potassium and calcium", "Sodium and potassium", "Sodium and chloride", "Calcium and chloride"], a:2, r:"It is a Na⁺/Cl⁻-dependent norepinephrine transporter. (Sec. I)"},
      {q:"Which drug class inhibits the norepinephrine transporter?", lvl:1, opts:["Beta blockers", "Tricyclic antidepressants", "ACE inhibitors", "Calcium channel blockers"], a:1, r:"TCAs such as imipramine, SNRIs such as duloxetine, and cocaine inhibit NET. (Sec. I)"},
      {q:"Recaptured norepinephrine inside the neuron may be oxidized by:", lvl:1, opts:["Monoamine oxidase", "COMT", "Dopamine β-hydroxylase", "Tyrosine hydroxylase"], a:0, r:"MAO in neuronal mitochondria oxidizes it. (Sec. I)"},
      {q:"Alpha-1 receptors are coupled to which G protein?", lvl:1, opts:["Gs", "Gi", "Gq", "G12"], a:2, r:"α1 is Gq-coupled and stimulates phospholipase C. (Sec. II)"},
      {q:"Alpha-2 receptor activation leads to:", lvl:1, opts:["Decreased cAMP", "Increased cAMP and PKA activity", "Increased IP3", "Increased DAG"], a:0, r:"α2 is Gi-coupled, inhibiting adenylyl cyclase and lowering cAMP. (Sec. II)"},
      {q:"All beta receptors are coupled to:", lvl:1, opts:["Gq, which raises IP3 and DAG", "Gi, which lowers cAMP", "Go", "Gs"], a:3, r:"β1, β2 and β3 are all Gs-coupled. (Sec. II)"},
      {q:"Which G protein subunit distinguishes one G protein from another?", lvl:1, opts:["The beta subunit of the trimer", "Gamma", "Delta", "Alpha"], a:3, r:"The alpha subunit differentiates one G protein from another. (Sec. II)"},
      {q:"The adrenergic receptor structure is:", lvl:1, opts:["Four transmembrane domains", "Seven transmembrane domains", "A ligand-gated ion channel", "An intracellular nuclear receptor"], a:1, r:"It is a seven-transmembrane receptor with an extracellular N-terminus. (Sec. II)"},
      {q:"Alpha-1 receptors in the pupillary dilator muscle produce:", lvl:1, opts:["Mydriasis", "Miosis", "Accommodation", "Ptosis"], a:0, r:"Contraction of the dilator increases pupil dilation. (Sec. II)"},
      {q:"Alpha-1 in the bladder trigone and prostate causes:", lvl:1, opts:["Urinary frequency", "Urinary retention", "Detrusor contraction", "Diuresis"], a:1, r:"Contraction of the trigone decreases urinary flow, giving retention. (Sec. II)"},
      {q:"Alpha-2 receptors on platelets:", lvl:1, opts:["Stimulate aggregation", "Inhibit aggregation", "Cause lysis", "Have no effect"], a:0, r:"Alpha-2 on platelets stimulates aggregation. (Sec. II)"},
      {q:"Alpha-2 receptors on pancreatic beta cells:", lvl:1, opts:["Stimulate insulin release", "Stimulate glucagon only", "Inhibit glucagon only", "Inhibit insulin release"], a:3, r:"Alpha-2 inhibits insulin release; beta-2 stimulates it. (Sec. II)"},
      {q:"Beta-2 receptors in human liver:", lvl:1, opts:["Inhibit glycogenolysis", "Stimulate lipolysis", "Stimulate glycogenolysis", "Inhibit gluconeogenesis"], a:2, r:"Beta-2 stimulates glycogenolysis in the human liver. (Sec. II)"},
      {q:"Beta-2 receptors on somatic motor neuron terminals cause:", lvl:1, opts:["Tremor", "Paralysis", "Fasciculation only", "Cramping"], a:0, r:"Beta-2 at somatic motor neuron terminals causes tremor. (Sec. II)"},
      {q:"Beta-3 receptors in adipocytes:", lvl:1, opts:["Inhibit lipolysis", "Stimulate glycogenolysis", "Stimulate lipolysis", "Promote potassium uptake"], a:2, r:"Beta-3 in adipocytes stimulates lipolysis. (Sec. II)"},
      {q:"Dopamine D1 receptors in renal vessels:", lvl:1, opts:["Dilate and lower resistance", "Constrict and raise resistance", "Have no vascular effect", "Inhibit renin release"], a:0, r:"D1 in renal and other splanchnic vessels dilates, lowering resistance. (Sec. II)"},
      {q:"Catecholamines contain which chemical group?", lvl:1, opts:["A benzodiazepine ring", "An imidazole ring", "3,4-dihydroxybenzene", "A quinazoline ring"], a:2, r:"Catecholamines contain the 3,4-dihydroxybenzene (catechol) group. (Sec. III)"},
      {q:"Why do catecholamines penetrate the CNS poorly?", lvl:2, opts:["They are too large", "They are polar", "They bind plasma protein completely", "They are destroyed in the blood"], a:1, r:"They are polar and do not readily enter the CNS. (Sec. III)"},
      {q:"The parent compound of the catecholamines is:", lvl:1, opts:["Tryptamine", "Imidazoline", "Quinazoline", "Phenylethylamine"], a:3, r:"Phenylethylamine: a phenyl ring, ethyl side chain and amine terminal. (Sec. III)"},
      {q:"Non-catecholamines have longer half-lives because they are:", lvl:2, opts:["Not inactivated by COMT", "Not absorbed from the gut", "Bound to albumin permanently", "Stored in vesicles"], a:0, r:"They lack the catechol hydroxyls, so COMT cannot act and they are poor MAO substrates. (Sec. III)"},
      {q:"Which agonist is α1 selective?", lvl:1, opts:["Clonidine", "Phenylephrine", "Dobutamine", "Terbutaline"], a:1, r:"Phenylephrine α1, clonidine α2, dobutamine β1, terbutaline β2. (Sec. III)"},
      {q:"Which agonist binds α1, α2, β1 and β2?", lvl:1, opts:["Norepinephrine", "Epinephrine", "Isoproterenol", "Oxymetazoline"], a:1, r:"Epinephrine is the fully non-selective catecholamine. (Sec. III)"},
      {q:"Which agonist is indirect acting?", lvl:1, opts:["Phenylephrine", "Cocaine", "Dobutamine", "Isoproterenol"], a:1, r:"Indirect acting: cocaine, amphetamine, selegiline, entacapone. (Sec. III)"},
      {q:"Which agonist has a mixed action?", lvl:1, opts:["Dopamine", "Terbutaline", "Ephedrine", "Clonidine"], a:2, r:"Ephedrine releases NE and also directly activates receptors. (Sec. III)"},
      {q:"At low doses, which epinephrine effect predominates?", lvl:2, opts:["Alpha effects with vasoconstriction", "Beta effects with vasodilation", "Dopaminergic vasodilation", "No vascular effect"], a:1, r:"Low dose: β effects on the vascular system predominate; high dose: α effects are strongest. (Sec. IV)"},
      {q:"Epinephrine is stored in which cells of the adrenal medulla?", lvl:1, opts:["Juxtaglomerular cells", "Parietal cells", "Chromaffin cells", "Zona glomerulosa cells"], a:2, r:"Norepinephrine is methylated to epinephrine and stored in chromaffin cells. (Sec. IV)"},
      {q:"Epinephrine's effect on diastolic blood pressure is usually:", lvl:2, opts:["A marked increase", "A slight decrease", "No change at all", "A marked decrease to zero"], a:1, r:"β2 vasodilation in the skeletal muscle bed gives a slight fall in diastolic pressure. (Sec. IV)"},
      {q:"Epinephrine causes hyperglycemia by all of the following except:", lvl:2, opts:["Increasing hepatic glycogenolysis", "Increasing insulin release", "Increasing glucagon release", "Decreasing insulin release"], a:1, r:"It decreases insulin release through α2; the other three raise glucose. (Sec. IV)"},
      {q:"The preferred route of epinephrine in anaphylaxis is:", lvl:1, opts:["Subcutaneous", "Intramuscular", "Oral", "Intradermal"], a:1, r:"Intramuscular, because of rapid absorption. (Sec. IV)"},
      {q:"The urinary metabolites of epinephrine are:", lvl:1, opts:["Homovanillic acid and 5-HIAA", "Normetanephrine and uric acid", "Metanephrine and vanillylmandelic acid", "Creatinine and urea"], a:2, r:"MAO and COMT give metanephrine and vanillylmandelic acid. (Sec. IV)"},
      {q:"Epinephrine with a local anesthetic is used to:", lvl:2, opts:["Prolong anesthesia and reduce systemic absorption", "Speed the onset of the anesthetic block", "Reverse the anesthetic effect once surgery ends", "Prevent an allergic reaction to the anesthetic"], a:0, r:"Vasoconstriction at the injection site prolongs anesthesia, reduces systemic absorption and promotes hemostasis. (Sec. IV)"},
      {q:"Why do non-selective beta blockers make epinephrine raise blood pressure sharply?", lvl:3, opts:["Beta-1 stimulation is left unopposed", "Alpha stimulation is left unopposed", "Epinephrine is not metabolized", "Baroreceptors are blocked"], a:1, r:"Blocking β2 removes vasodilation, leaving alpha vasoconstriction unopposed. (Sec. IV)"},
      {q:"Norepinephrine has relatively little effect on which receptor?", lvl:1, opts:["α1 in vascular smooth muscle", "α2", "β2", "β1"], a:2, r:"NE is an agonist at α1, α2 and β1 with relatively little β2 effect. (Sec. IV)"},
      {q:"Why does norepinephrine cause reflex bradycardia?", lvl:2, opts:["The rise in blood pressure raises vagal activity", "It blocks β1 receptors in the heart", "It activates M2 receptors directly", "It depletes cardiac norepinephrine"], a:0, r:"Increased blood pressure stimulates baroreceptors and raises vagal activity. (Sec. IV)"},
      {q:"The duration of action of norepinephrine after an infusion ends is:", lvl:1, opts:["`10-20` minutes", "`1-2` hours", "`1-2` minutes", "`8` hours"], a:2, r:"Duration is `1-2` minutes after the end of infusion. (Sec. IV)"},
      {q:"Extravasation of norepinephrine can cause:", lvl:1, opts:["Local bronchospasm", "Hyperkalemia", "Tissue necrosis", "Pupil constriction"], a:2, r:"It is a potent vasoconstrictor; extravasation causes tissue necrosis. (Sec. IV)"},
      {q:"Isoproterenol acts on:", lvl:1, opts:["β1 and β2 receptors", "α1 and α2 receptors only", "β1 receptors only", "D1 receptors only"], a:0, r:"Isoproterenol stimulates β1 and β2; its α action is insignificant. (Sec. IV)"},
      {q:"Isoproterenol's effect on mean arterial pressure is:", lvl:2, opts:["A marked increase", "A marked reduction", "No change", "A biphasic rise"], a:1, r:"It greatly reduces mean arterial and diastolic pressure. (Sec. IV)"},
      {q:"At low doses, dopamine acts on:", lvl:1, opts:["Alpha-1 receptors", "Vascular D1 receptors", "Beta-2 receptors", "Muscarinic receptors"], a:1, r:"Low doses act on vascular D1 receptors in renal, mesenteric and coronary beds. (Sec. V)"},
      {q:"Low-dose dopamine increases all of the following except:", lvl:2, opts:["Glomerular filtration rate", "Renal blood flow through D1 receptors", "Sodium excretion in the urine", "Peripheral vascular resistance"], a:3, r:"Low-dose dopamine dilates renal vessels; resistance rises only at very high doses. (Sec. V)"},
      {q:"Dopamine at very high doses causes vasoconstriction through:", lvl:1, opts:["D1 receptors", "D2 receptors", "Beta-2 receptors", "Alpha-1 receptors"], a:3, r:"At very high doses it activates α1 receptors of the vasculature. (Sec. V)"},
      {q:"Fenoldopam is an agonist at:", lvl:1, opts:["D2 receptors", "Beta-1 receptors", "Alpha-2 receptors", "Peripheral D1 receptors"], a:3, r:"Fenoldopam is a peripheral D1 agonist used in severe hypertension. (Sec. V)"},
      {q:"The elimination half-life of fenoldopam after IV infusion is about:", lvl:1, opts:["`1` hour", "`4` hours", "`10` minutes", "`12` hours"], a:2, r:"About `10` minutes after IV infusion. (Sec. V)"},
      {q:"Dobutamine is primarily an agonist at:", lvl:1, opts:["β2 receptors", "α1 receptors", "D1 receptors", "β1 receptors"], a:3, r:"Dobutamine is primarily β1 with minor β2 and α1 effects. (Sec. V)"},
      {q:"Dobutamine should be used with caution in:", lvl:2, opts:["Asthma, because airway β2 receptors are blocked", "Atrial fibrillation, because conduction is enhanced", "Glaucoma, because intraocular pressure rises", "Peptic ulcer, because acid secretion rises"], a:1, r:"It increases AV conduction, so caution is needed in atrial fibrillation. (Sec. V)"},
      {q:"Oxymetazoline nasal spray should not be used beyond:", lvl:1, opts:["`3` days", "`7` days", "`14` days", "`30` days"], a:0, r:"Beyond `3` days, rebound congestion and dependence may occur. (Sec. V)"},
      {q:"Midodrine is a prodrug of:", lvl:1, opts:["Methylnorepinephrine", "Desglymidodrine", "Diacetolol", "Enalaprilat"], a:1, r:"Midodrine is metabolized to the active desglymidodrine. (Sec. V)"},
      {q:"Midodrine is indicated for:", lvl:1, opts:["Hypertensive crisis", "Orthostatic hypotension", "Benign prostatic hyperplasia", "Glaucoma"], a:1, r:"A selective α1 agonist for orthostatic hypotension. (Sec. V)"},
      {q:"Clonidine lowers blood pressure by acting on:", lvl:1, opts:["Postsynaptic α1 receptors", "Beta-1 receptors in the kidney", "D1 receptors in the renal bed", "Presynaptic α2 receptors centrally"], a:3, r:"It inhibits the sympathetic vasomotor center through presynaptic α2 receptors. (Sec. VI)"},
      {q:"Abrupt discontinuation of clonidine causes:", lvl:1, opts:["Rebound bradycardia", "Hypoglycemia", "Bronchospasm", "Rebound hypertension"], a:3, r:"Abrupt discontinuance must be avoided to prevent rebound hypertension. (Sec. VI)"},
      {q:"Which α2 agonist does not cross the blood-brain barrier?", lvl:2, opts:["Brimonidine", "Apraclonidine", "Clonidine", "Guanfacine"], a:1, r:"Apraclonidine does not cross the BBB, making it more useful for ophthalmic therapy. (Sec. VI)"},
      {q:"Brimonidine differs from apraclonidine because it:", lvl:2, opts:["Is not used in the eye", "Is a beta blocker", "Crosses the blood-brain barrier", "Raises intraocular pressure"], a:2, r:"Brimonidine can cross the BBB and produce hypotension and sedation. (Sec. VI)"},
      {q:"Which α2 agonist has an FDA-approved sustained-release form for ADHD?", lvl:1, opts:["Guanabenz acetate", "Tizanidine", "Guanfacine", "Moxonidine"], a:2, r:"Sustained-release guanfacine is approved for ADHD in children aged `6` to `17`. (Sec. VI)"},
      {q:"Methyldopa is metabolized in the brain to:", lvl:1, opts:["Desglymidodrine", "Diacetolol", "α-methylnorepinephrine", "Normetanephrine"], a:2, r:"It is converted to α-methylnorepinephrine, which activates central α2 receptors. (Sec. VI)"},
      {q:"A characteristic adverse effect of methyldopa is:", lvl:1, opts:["Positive ANA with rash", "Retrograde ejaculation", "Hyperkalemia", "Positive Coombs test"], a:3, r:"A positive Coombs test that reverses on discontinuation. (Sec. VI)"},
      {q:"Tizanidine is used clinically as a:", lvl:1, opts:["Muscle relaxant for spasticity", "Nasal decongestant for sinus blockage", "Antiarrhythmic for supraventricular tachycardia", "Bronchodilator for acute asthma"], a:0, r:"Tizanidine is an α2 agonist used for spasticity of cerebral and spinal disorders. (Sec. VI)"},
      {q:"Moxonidine also acts on which receptor?", lvl:1, opts:["Dopamine D2", "Serotonin 5-HT3", "Histamine H2", "Imidazole I1"], a:3, r:"Moxonidine is an α2 and imidazole I1 receptor agonist. (Sec. VI)"},
      {q:"The SABA of choice for acute asthma symptoms is:", lvl:1, opts:["Metaproterenol", "Albuterol", "Salmeterol", "Indacaterol"], a:1, r:"Albuterol is more selective for β2 than metaproterenol. (Sec. VII)"},
      {q:"Injectable terbutaline is used off-label to:", lvl:1, opts:["Treat glaucoma", "Suppress premature labour", "Treat orthostatic hypotension", "Reverse anaphylaxis"], a:1, r:"As a uterine relaxant, for no more than `72` hours. (Sec. VII)"},
      {q:"Which drug is a LABA?", lvl:1, opts:["Albuterol", "Salmeterol", "Terbutaline", "Metaproterenol"], a:1, r:"LABAs: salmeterol, formoterol, indacaterol. (Sec. VII)"},
      {q:"Why are LABAs not used as monotherapy in asthma?", lvl:2, opts:["They increase the risk of asthma-related deaths", "They are not absorbed by inhalation", "They cause rebound bronchoconstriction immediately", "They block beta-2 receptors over time"], a:0, r:"LABA monotherapy has been shown to increase asthma-related deaths. (Sec. VII)"},
      {q:"Mirabegron acts at which receptor?", lvl:1, opts:["Beta-2", "Alpha-1", "Beta-3", "M3"], a:2, r:"Mirabegron is a β3 agonist for overactive bladder. (Sec. VII)"},
      {q:"Mirabegron inhibits which isozyme?", lvl:1, opts:["CYP3A4 and CYP3A5", "CYP1A2", "CYP2D6", "CYP2C9"], a:2, r:"It inhibits CYP2D6 and increases digoxin levels. (Sec. VII)"},
      {q:"Which is not a mechanism of amphetamine?", lvl:2, opts:["Direct binding of the postsynaptic receptor", "Inhibition of monoamine oxidase", "Increased exocytosis of dopamine", "Blockade and reversal of the transporter"], a:0, r:"Indirect agonists do not directly affect postsynaptic receptors. (Sec. VIII)"},
      {q:"Tyramine is found in:", lvl:1, opts:["Fresh milk and bread", "Citrus fruits", "Aged cheese and Chianti wine", "Green leafy vegetables"], a:2, r:"Tyramine is found in fermented foods such as aged cheese and Chianti wine. (Sec. VIII)"},
      {q:"Tyramine is normally oxidized by:", lvl:1, opts:["MAO in the GIT", "COMT in the liver", "Esterases in plasma", "CYP3A4 in the gut wall"], a:0, r:"MAO in the GIT normally oxidizes tyramine. (Sec. VIII)"},
      {q:"Cocaine raises blood pressure by:", lvl:2, opts:["Blocking alpha-1 receptors", "Blocking the norepinephrine transporter", "Stimulating D1 receptors", "Inhibiting renin release"], a:1, r:"NET blockade leaves NE in the cleft to stimulate α1 and β1. (Sec. VIII)"},
      {q:"Metaraminol works by:", lvl:2, opts:["Direct beta-2 stimulation of vascular smooth muscle", "Blocking the norepinephrine transporter alone", "Inhibiting monoamine oxidase in the terminal", "Direct alpha stimulation plus release of stored NE"], a:3, r:"It is a mixed-acting sympathomimetic with direct and indirect effects. (Sec. VIII)"},
      {q:"Why do ephedrine and pseudoephedrine have a long duration of action?", lvl:2, opts:["They are stored in vesicles", "They are poor substrates for COMT and MAO", "They bind receptors irreversibly", "They are not filtered by the kidney"], a:1, r:"They are non-catecholamines and poor substrates for COMT and MAO. (Sec. VIII)"},
      {q:"Pseudoephedrine is primarily used to treat:", lvl:1, opts:["Acute asthma attacks", "Orthostatic hypotension", "Nasal and sinus congestion", "Open-angle glaucoma"], a:2, r:"Pseudoephedrine is used for nasal and sinus congestion. (Sec. VIII)"},
      {q:"In Katzung's affinity table, dobutamine is:", lvl:1, opts:["β1 greater than β2, much greater than α", "β2 greater than β1, with no alpha activity", "α1 greater than α2, with no beta activity", "D1 greater than D2, with no beta activity"], a:0, r:"Dobutamine: β1 greater than β2, much greater than α. (Sec. VIII)"},
      {q:"Alpha-1 blockade produces all of the following except:", lvl:2, opts:["Vasodilation", "Decreased peripheral vascular resistance", "Reflex bradycardia", "Decreased blood pressure"], a:2, r:"The fall in blood pressure produces compensatory reflex tachycardia, not bradycardia. (Sec. IX)"},
      {q:"Phenoxybenzamine blocks alpha receptors:", lvl:1, opts:["Competitively and reversibly", "Irreversibly and noncompetitively", "Only the α1 subtype", "Only the α2 subtype"], a:1, r:"Phenoxybenzamine is a nonselective irreversible noncompetitive blocker. (Sec. IX)"},
      {q:"The main therapeutic use of phenoxybenzamine is:", lvl:1, opts:["Asthma", "Chronic heart failure with reduced ejection fraction", "Glaucoma", "Pheochromocytoma"], a:3, r:"It is used for pheochromocytoma, a catecholamine-secreting tumor. (Sec. IX)"},
      {q:"Phentolamine is used locally to:", lvl:2, opts:["Prevent necrosis after extravasation of an alpha agonist", "Induce local anesthesia before a minor procedure", "Stop local bleeding by constricting small vessels", "Reduce intraocular pressure in acute glaucoma"], a:0, r:"It is used locally to prevent necrosis after inadvertent extravasation of an α agonist. (Sec. IX)"},
      {q:"The major adverse effect of the first prazosin dose is:", lvl:1, opts:["Postural hypotension and syncope", "Hypertensive crisis", "Bronchospasm", "Acute urinary retention"], a:0, r:"The first dose effect: marked postural hypotension and syncope `30-90` minutes after the initial dose. (Sec. IX)"},
      {q:"Which alpha-1 blocker has the longest duration of action?", lvl:2, opts:["Doxazosin", "Prazosin", "Terazosin hydrochloride", "Alfuzosin"], a:0, r:"Doxazosin: half-life `20` hours, duration up to `36` hours. (Sec. IX)"},
      {q:"Which alpha-1 blocker is a CYP3A4 substrate and must be avoided in prolonged QT syndrome?", lvl:2, opts:["Prazosin", "Alfuzosin", "Terazosin", "Silodosin, the α1A selective agent"], a:1, r:"Alfuzosin is a CYP3A4 substrate and should be avoided in patients at risk of prolonged QT. (Sec. IX)"},
      {q:"Tamsulosin has some selectivity for which subtype?", lvl:1, opts:["α1B in vascular smooth muscle", "α1A", "α2A", "β1"], a:1, r:"Tamsulosin has some selectivity for α1A and α1D. (Sec. IX)"},
      {q:"The chief adverse effect of silodosin is:", lvl:1, opts:["Bronchospasm with wheezing", "Retrograde ejaculation", "Hyperkalemia with arrhythmia", "Hepatitis with jaundice"], a:1, r:"Retrograde ejaculation occurs in `28%` of those treated. (Sec. IX)"},
      {q:"Yohimbine is a selective antagonist at:", lvl:1, opts:["α2 receptors", "α1 receptors", "β1 receptors in the heart", "D2 receptors"], a:0, r:"Yohimbine is a competitive antagonist selective for α2 receptors. (Sec. IX)"},
      {q:"Why do beta blockers not cause postural hypotension?", lvl:2, opts:["They raise blood volume", "Alpha adrenoceptors remain functional", "They block baroreceptors", "They cause fluid retention"], a:1, r:"Normal sympathetic control of the vasculature through alpha receptors is maintained. (Sec. X)"},
      {q:"Which beta blocker has intrinsic sympathomimetic activity?", lvl:1, opts:["Propranolol", "Atenolol", "Pindolol", "Metoprolol"], a:2, r:"ISA: acebutolol, celiprolol, pindolol, penbutolol, labetalol, carteolol. (Sec. X)"},
      {q:"Only about what fraction of oral propranolol reaches the systemic circulation?", lvl:1, opts:["`50%`", "`25%`", "`75%`", "`95%`, nearly the whole dose"], a:1, r:"Propranolol is subject to the first-pass effect; only about `25%` reaches the circulation. (Sec. X)"},
      {q:"Propranolol is contraindicated in:", lvl:1, opts:["Hypertension", "Asthma", "Migraine", "Hyperthyroidism"], a:1, r:"Non-selective β-blockers are contraindicated in asthma and avoided in COPD. (Sec. X)"},
      {q:"Why must glucose be monitored in a diabetic on propranolol and insulin?", lvl:2, opts:["It raises insulin requirements sharply", "It causes ketoacidosis", "It blunts the response to hypoglycemia", "It destroys injected insulin in the subcutaneous tissue"], a:2, r:"β blockade decreases glycogenolysis and glucagon secretion and attenuates the normal physiologic response to hypoglycemia. (Sec. X)"},
      {q:"Which drug induces propranolol metabolism?", lvl:2, opts:["Rifampin", "Cimetidine", "Fluoxetine", "Paroxetine"], a:0, r:"Barbiturates, phenytoin and rifampin induce; cimetidine, fluoxetine and paroxetine inhibit. (Sec. X)"},
      {q:"Nadolol's half-life is about:", lvl:1, opts:["`4` hours", "`20` hours", "`8` minutes", "`3` hours"], a:1, r:"Nadolol is long-acting with a half-life of `20` hours. (Sec. X)"},
      {q:"Timolol is metabolized extensively by:", lvl:1, opts:["CYP3A4", "CYP2C9", "Plasma esterases", "CYP2D6"], a:3, r:"Timolol is metabolized by CYP2D6, with a half-life of `4` hours. (Sec. X)"},
      {q:"Esmolol is hydrolyzed by:", lvl:1, opts:["CYP2D6 in the liver", "MAO in mitochondria", "COMT in plasma", "Esterases in erythrocytes"], a:3, r:"Red cell esterases give it a half-life of `8` minutes. (Sec. X)"},
      {q:"The active metabolite of acebutolol is:", lvl:1, opts:["Desglymidodrine", "4-OH nebivolol", "Enalaprilat", "Diacetolol"], a:3, r:"Acebutolol undergoes first-pass metabolism to diacetolol. (Sec. X)"},
      {q:"Which beta blocker is very hydrophilic with few CNS side effects?", lvl:2, opts:["Propranolol", "Metoprolol", "Atenolol", "Carvedilol"], a:2, r:"Atenolol is very hydrophilic and penetrates the CNS only to a limited extent. (Sec. X)"},
      {q:"Labetalol is useful in pregnancy-induced hypertensive crisis because:", lvl:2, opts:["It raises uterine blood flow directly", "It is a pure beta-2 agonist", "It is not absorbed orally", "Little crosses the placenta"], a:3, r:"Poor lipid solubility means little placental transfer. (Sec. XI)"},
      {q:"Carvedilol blocks which receptors?", lvl:1, opts:["β1, β2 and α1", "β1 only", "α1 and α2", "β2 and β3"], a:0, r:"Carvedilol blocks β1, β2 and α1 receptors. (Sec. XI)"},
      {q:"Nebivolol produces vasodilation through:", lvl:2, opts:["Alpha-1 blockade", "NO release via β3 agonism", "Calcium channel blockade in arterioles", "Potassium channel opening"], a:1, r:"Its l-isomer stimulates NO-mediated vasodilation via β3 agonism. (Sec. XI)"},
      {q:"Which beta blocker has antioxidant activity?", lvl:1, opts:["Nadolol, a nonselective agent", "Atenolol", "Esmolol", "Carvedilol"], a:3, r:"Carvedilol has antioxidant and anti-inflammatory properties. (Sec. XI)"},
      {q:"Celiprolol's vasodilating effect is attributed to:", lvl:2, opts:["Alpha-1 blockade", "Calcium entry blockade", "Partial selective β2 agonist activity", "Potassium channel opening"], a:2, r:"Weak vasodilating and bronchodilating effects from partial selective β2 agonist activity. (Sec. XI)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A 24-year-old develops lip swelling, wheezing and hypotension minutes after eating shellfish. Which drug is given first, and by which route?", lvl:3, opts:["Intravenous norepinephrine", "Oral prednisone", "Intramuscular epinephrine", "Inhaled albuterol"], a:2, r:"Epinephrine is the drug of choice in anaphylaxis, given intramuscularly; it reverses bronchospasm and vasodilation and stabilizes mast cells. (Sec. IV)"},
      {q:"A 58-year-old in septic shock has a mean arterial pressure of `55` mmHg despite fluids. The intensivist starts a drug that raises both systolic and diastolic pressure and causes reflex bradycardia. Which drug is it?", lvl:3, opts:["Isoproterenol", "Dobutamine", "Terbutaline", "Norepinephrine"], a:3, r:"Norepinephrine acts at α1, α2 and β1 with almost no β2, so both pressures rise and the baroreflex slows the heart. (Sec. IV)"},
      {q:"A norepinephrine infusion leaks out of a peripheral line and the surrounding skin turns pale and cold. What is the mechanism of the injury, and which drug is infiltrated locally?", lvl:3, opts:["Intense local α1 vasoconstriction causing ischemic necrosis; phentolamine", "Local β2 vasodilation causing interstitial edema; propranolol", "Direct cytotoxic injury to keratinocytes; N-acetylcysteine", "Local platelet aggregation and microthrombi; aspirin"], a:0, r:"Extravasated norepinephrine constricts local vessels through α1 and causes tissue necrosis; phentolamine, a competitive α blocker, is infiltrated to reverse it. (Sec. IV, IX)"},
      {q:"A patient on an infusion has a systolic pressure that rises, a diastolic pressure that falls slightly and a heart rate that increases. Which catecholamine is running?", lvl:3, opts:["Norepinephrine", "Phenylephrine", "Epinephrine", "Methoxamine"], a:2, r:"Epinephrine raises systolic pressure through β1 and α1 while β2 dilation in skeletal muscle lets diastolic pressure fall slightly. (Sec. IV)"},
      {q:"An infusion lowers both mean arterial and diastolic pressure while the heart rate climbs steeply. Which drug is it?", lvl:3, opts:["Isoproterenol", "Norepinephrine", "Phenylephrine", "Clonidine"], a:0, r:"Isoproterenol is an equal β1 and β2 agonist: β2 vasodilation drops resistance and diastolic pressure while β1 drives the heart. (Sec. IV)"},
      {q:"A patient with decompensated heart failure needs inotropic support without much extra myocardial oxygen demand. Which drug fits?", lvl:3, opts:["Isoproterenol", "Epinephrine", "Dobutamine", "Phenylephrine"], a:2, r:"Dobutamine is a relatively selective β1 agonist used in acute heart failure, increasing contractility with a smaller rise in oxygen demand. (Sec. V)"},
      {q:"A hypertensive emergency in a patient with renal impairment is treated with an intravenous drug whose half-life is about `10` minutes and which dilates renal and splanchnic vessels. Which drug is it?", lvl:3, opts:["Dobutamine", "Nadolol", "Fenoldopam", "Midodrine, an α1 prodrug"], a:2, r:"Fenoldopam is a selective D1 agonist for severe hypertension, with a half-life of about `10` minutes and renal vasodilation. (Sec. V)"},
      {q:"A dopamine infusion is increased from a low to a very high rate. What happens to the peripheral vessels?", lvl:3, opts:["Renal vasodilation gives way to α1 vasoconstriction", "Vasodilation deepens as the dose rises", "Resistance does not change with dose", "β2 dilation replaces α1 constriction"], a:0, r:"Dopamine is dose-dependent: low dose D1 renal vasodilation, moderate dose β1 inotropy, very high dose α1 vasoconstriction. (Sec. V)"},
      {q:"A patient who has used a nasal spray for `10` straight days complains that the blockage is now worse than before. What happened?", lvl:3, opts:["Rebound congestion from prolonged α agonist use", "Tachyphylaxis of β2 receptors", "An allergic reaction to the preservative", "Nasal mucosal atrophy from vasodilation"], a:0, r:"Oxymetazoline and other topical α agonists cause rebound congestion when used beyond about `3` days. (Sec. V)"},
      {q:"A 72-year-old with autonomic failure faints on standing. He is given a prodrug converted to desglymidodrine. Which drug is it, and which receptor does the active form hit?", lvl:3, opts:["Clonidine, α2", "Dobutamine, β1", "Mirabegron, β3", "Midodrine, α1"], a:3, r:"Midodrine is a prodrug of desglymidodrine, an α1 agonist used for orthostatic hypotension. (Sec. V)"},
      {q:"A hypertensive patient on clonidine stops it abruptly and develops severe hypertension, tachycardia and sweating. What explains this?", lvl:3, opts:["Rebound sympathetic outflow when central α2 inhibition is withdrawn", "Accumulation of an active metabolite with direct β1 agonism", "Loss of the drug's β2 agonist activity in the vasculature", "Direct α1 agonism by the drug on vascular smooth muscle"], a:0, r:"Clonidine suppresses central sympathetic outflow through α2; abrupt withdrawal releases that suppression, so it must never be stopped suddenly. (Sec. VI)"},
      {q:"A pregnant woman with hypertension is started on a drug that is converted centrally to α-methylnorepinephrine. Which laboratory finding may appear?", lvl:3, opts:["A positive Coombs test", "A prolonged prothrombin time", "Hypokalemia", "A raised uric acid"], a:0, r:"Methyldopa acts through α-methylnorepinephrine centrally and can give a positive Coombs test. (Sec. VI)"},
      {q:"A child of `9` with attention-deficit hyperactivity disorder is given a non-stimulant α2 agonist more selective than clonidine. Which drug is it?", lvl:3, opts:["Guanabenz", "Tizanidine", "Brimonidine", "Guanfacine"], a:3, r:"Guanfacine is more α2 selective than clonidine and is approved for ADHD in children `6` to `17` years old. (Sec. VI)"},
      {q:"Two topical α2 agonists are available for glaucoma. One causes sedation and hypotension and the other does not. Which pair matches?", lvl:3, opts:["Apraclonidine crosses the BBB, brimonidine does not", "Brimonidine crosses the BBB, apraclonidine does not", "Both cross the blood-brain barrier to the same degree", "Neither crosses the BBB"], a:1, r:"Brimonidine is lipophilic enough to cross the blood-brain barrier, giving sedation and hypotension; apraclonidine does not cross. (Sec. VI)"},
      {q:"A patient with multiple sclerosis has painful spasticity and is given an α2 agonist used as a muscle relaxant. Which drug is it?", lvl:3, opts:["Moxonidine", "Methyldopa", "Tizanidine", "Clonidine, the prototype α2 agonist"], a:2, r:"Tizanidine is the α2 agonist used as a centrally acting muscle relaxant for spasticity. (Sec. VI)"},
      {q:"An asthmatic in the emergency department is wheezing acutely. Which inhaled drug is first line, and why not salmeterol?", lvl:3, opts:["Albuterol, because salmeterol has too slow an onset for rescue", "Salmeterol, because it lasts longer", "Albuterol, because salmeterol is a β1 agonist", "Salmeterol, because it is more selective"], a:0, r:"Albuterol is the first-line short-acting β2 agonist in acute asthma; long-acting agents are maintenance drugs and are never used as monotherapy. (Sec. VII)"},
      {q:"A woman in preterm labour is given a β2 agonist off-label to relax the uterus. Which drug, and what limit applies?", lvl:3, opts:["Inhaled albuterol, not beyond `7` days", "Oral salmeterol, not beyond `48` hours", "Injectable terbutaline, not beyond `72` hours", "Intravenous mirabegron, no limit"], a:2, r:"Injectable terbutaline is used off-label as a tocolytic but must not be continued beyond `72` hours because of maternal cardiac risk. (Sec. VII)"},
      {q:"An older woman with overactive bladder and atrial fibrillation on digoxin is started on a β3 agonist. What must be watched?", lvl:3, opts:["Potassium, which the drug lowers", "Blood glucose, which the drug raises", "Thyroid function", "Digoxin levels, which the drug raises"], a:3, r:"Mirabegron raises digoxin concentrations and inhibits CYP2D6, so interacting drugs must be reviewed. (Sec. VII)"},
      {q:"A patient on an MAO inhibitor eats aged cheese and drinks Chianti, then develops a severe headache and a blood pressure of `220/120`. What is the mechanism?", lvl:3, opts:["Tyramine is not degraded, so it displaces stored norepinephrine", "Tyramine blocks the norepinephrine transporter directly", "Tyramine is a direct α1 agonist", "Tyramine inhibits COMT"], a:0, r:"Tyramine in aged cheese and Chianti is normally destroyed by MAO; with an MAOI it reaches the terminal and releases stored norepinephrine. (Sec. VIII)"},
      {q:"A young man presents with chest pain, hypertension and tachycardia after using an illicit drug that blocks the norepinephrine transporter. Which drug?", lvl:3, opts:["Reserpine", "Guanethidine", "Cocaine", "Clonidine"], a:2, r:"Cocaine blocks NET, so norepinephrine accumulates in the cleft and over-stimulates α1 and β1. (Sec. VIII)"},
      {q:"A decongestant tablet works partly by releasing stored norepinephrine and partly by stimulating α and β receptors directly, and it also stimulates the CNS. Which drug is it?", lvl:3, opts:["Phenylephrine", "Oxymetazoline", "Ephedrine", "Dobutamine"], a:2, r:"Ephedrine is a mixed-acting agent: it releases norepinephrine and also acts directly at α and β receptors, with CNS stimulation. (Sec. VIII)"},
      {q:"A patient with pheochromocytoma is prepared for surgery with a drug that binds α receptors covalently so the blockade outlasts the drug in plasma. Which drug is it?", lvl:3, opts:["Phentolamine", "Prazosin", "Phenoxybenzamine", "Yohimbine"], a:2, r:"Phenoxybenzamine is an irreversible, noncompetitive α blocker, so blockade persists until new receptors are made. (Sec. IX)"},
      {q:"An elderly man takes his first dose of prazosin at bedtime and faints when he gets up `45` minutes later. What is this called, and why does it happen?", lvl:3, opts:["Reflex tachycardia from unopposed β1 stimulation of the heart", "An anaphylactic reaction to the quinazoline nucleus of the drug", "The first-dose effect, from sudden α1 blockade with no compensation yet", "Tachyphylaxis of α1 receptors after a single exposure"], a:2, r:"Prazosin's first-dose effect appears `30` to `90` minutes after the first dose, when α1 blockade drops venous return before reflexes adapt. (Sec. IX)"},
      {q:"A man treated for benign prostatic hyperplasia reports that he ejaculates very little semen. Which α blocker most often does this?", lvl:3, opts:["Prazosin", "Terazosin", "Silodosin", "Doxazosin mesylate"], a:2, r:"Silodosin causes retrograde ejaculation in about `28%` of patients because of its high α1A selectivity in the prostate and ejaculatory ducts. (Sec. IX)"},
      {q:"A man of 65 has both hypertension and benign prostatic hyperplasia. Which single drug treats both?", lvl:3, opts:["Tamsulosin", "Silodosin", "Doxazosin", "Alfuzosin"], a:2, r:"Terazosin and doxazosin are approved for both hypertension and BPH; tamsulosin, silodosin and alfuzosin are for BPH only. (Sec. IX)"},
      {q:"An asthmatic with hypertension is given propranolol and becomes acutely short of breath. What happened, and which class should have been used?", lvl:3, opts:["β1 blockade caused bronchoconstriction; a nonselective blocker should have been used", "α1 blockade caused mucosal swelling; an α agonist was needed", "β3 blockade caused airway oedema; a β3 agonist was needed", "β2 blockade caused bronchoconstriction; a β1 selective blocker was needed"], a:3, r:"Propranolol is nonselective, so it blocks airway β2 receptors and is contraindicated in asthma; cardioselective agents are preferred. (Sec. X)"},
      {q:"A diabetic on insulin is started on propranolol. Which specific danger must be explained?", lvl:3, opts:["Insulin will no longer be absorbed", "Blood glucose will rise uncontrollably", "Ketoacidosis becomes more likely", "The warning signs of hypoglycemia will be masked"], a:3, r:"Propranolol masks the adrenergic warning signs of hypoglycemia, such as tremor and tachycardia, in insulin-treated diabetics. (Sec. X)"},
      {q:"A patient with supraventricular tachycardia during surgery needs a beta blocker that can be stopped almost at once. Which drug, and why is it so short-acting?", lvl:3, opts:["Metoprolol, cleared by CYP2D6", "Nadolol, excreted unchanged in urine", "Acebutolol, converted to diacetolol", "Esmolol, hydrolyzed by esterases in erythrocytes"], a:3, r:"Esmolol is hydrolyzed by red-cell esterases, giving a half-life of about `8` minutes; it is a class II antiarrhythmic. (Sec. X)"},
      {q:"A pregnant woman at `34` weeks has a blood pressure of `180/115`. Which intravenous blocker is preferred, and why?", lvl:3, opts:["Propranolol, because nonselective blockade works faster", "Atenolol, because renal clearance avoids hepatic load", "Labetalol, because poor lipid solubility limits placental transfer", "Carvedilol, because antioxidant activity protects the fetus"], a:2, r:"Labetalol blocks α1 and β and crosses the placenta poorly because of low lipid solubility, so it is used in hypertensive crisis of pregnancy. (Sec. XI)"},
      {q:"A man with heart failure and reduced ejection fraction is started on a blocker with α1, β1 and β2 blockade plus antioxidant properties. Which drug?", lvl:3, opts:["Nadolol", "Carvedilol", "Esmolol", "Pindolol"], a:1, r:"Carvedilol blocks α1, β1 and β2 and has antioxidant and anti-inflammatory properties, and is approved for heart failure. (Sec. XI)"},
      {q:"A patient with cirrhosis and oesophageal varices is given a long-acting nonselective blocker off-label to lower portal pressure. Which drug?", lvl:3, opts:["Nadolol", "Atenolol", "Betaxolol", "Esmolol"], a:0, r:"Nadolol, with a half-life of about `20` hours, is used off-label in variceal bleeding; nonselective blockade lowers portal pressure. (Sec. X)"},
      {q:"A patient with open-angle glaucoma is given a topical beta blocker metabolized by CYP2D6. Which drug is it?", lvl:3, opts:["Timolol", "Prazosin", "Mirabegron", "Fenoldopam"], a:0, r:"Timolol is metabolized by CYP2D6 and is used topically for open-angle glaucoma. (Sec. X)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"Pattern: receptor identification. Which receptor mediates contraction of the bladder trigone and sphincter?", lvl:2, opts:["β2 on the detrusor", "α1", "β3", "α2"], a:1, r:"α1 contracts the trigone and sphincter; β3 relaxes the detrusor. (Sec. II)"},
      {q:"Pattern: receptor identification. Which receptor mediates lipolysis in adipose tissue?", lvl:2, opts:["α1", "β3", "β1", "D1 on renal vessels"], a:1, r:"β3 on adipocytes stimulates lipolysis; α2 inhibits it. (Sec. II)"},
      {q:"Pattern: second messenger. Activation of α1 leads to which pair of second messengers?", lvl:2, opts:["Increased cAMP and decreased IP3", "IP3 and DAG through phospholipase C", "Decreased cAMP only", "cGMP and nitric oxide"], a:1, r:"α1 couples to Gq, which activates phospholipase C to make IP3 and DAG. (Sec. II)"},
      {q:"Pattern: block and reverse. Blocking α1 in a vessel produces which combination?", lvl:2, opts:["Vasoconstriction, higher resistance and reflex bradycardia", "Vasodilation, lower resistance and reflex tachycardia", "No vascular change with bronchospasm", "Vasodilation with reflex bradycardia"], a:1, r:"Removing α1 tone dilates vessels and lowers pressure, and the baroreflex raises heart rate. (Sec. IX)"},
      {q:"Pattern: step identification. Which drug blocks the vesicular loading step in a noradrenergic terminal?", lvl:2, opts:["Guanethidine", "Reserpine", "Cocaine", "Entacapone"], a:1, r:"Reserpine blocks the vesicular amine transporter, so dopamine cannot enter the vesicle. (Sec. I)"},
      {q:"Pattern: step identification. Which drug blocks the exocytotic release step?", lvl:2, opts:["Reserpine", "Imipramine", "Guanethidine", "Selegiline, an MAO inhibitor"], a:2, r:"Guanethidine blocks the calcium-dependent fusion and release step. (Sec. I)"},
      {q:"Pattern: odd one out. Which is not a property of a catecholamine?", lvl:2, opts:["Good oral absorption and a long half-life", "High potency at adrenergic receptors", "Metabolism by COMT and MAO", "Poor entry into the central nervous system"], a:0, r:"Catecholamines are poorly absorbed orally and short-acting; it is the non-catecholamines that are orally effective and long-lasting. (Sec. III)"},
      {q:"Pattern: odd one out. Which agent is not an α2 agonist?", lvl:2, opts:["Clonidine", "Yohimbine", "Guanfacine", "Brimonidine"], a:1, r:"Yohimbine is a selective α2 antagonist, which raises blood pressure and heart rate. (Sec. VI, IX)"},
      {q:"Pattern: letter rule. Using the alphabet rule for beta blockers, which drug breaks the pattern?", lvl:2, opts:["Metoprolol", "Nadolol, the long-acting agent", "Atenolol", "Celiprolol"], a:3, r:"Names from A to M are β1 selective except celiprolol, and names from N to Z are nonselective. (Sec. X)"},
      {q:"Pattern: two-step. A patient is given epinephrine. Step 1: what does β2 do to skeletal muscle vessels? Step 2: what happens to diastolic pressure?", lvl:3, opts:["Constricts them; diastolic pressure rises sharply", "Dilates them; diastolic pressure rises sharply", "No effect; diastolic pressure is unchanged", "Dilates them; diastolic pressure falls slightly"], a:3, r:"β2 dilation in skeletal muscle offsets α1 constriction elsewhere, so diastolic pressure falls slightly while systolic pressure rises. (Sec. IV)"},
      {q:"Pattern: two-step. Amphetamine enters a noradrenergic terminal. Step 1: what does it do to the transporter? Step 2: what is the net flux of norepinephrine?", lvl:3, opts:["Blocks and reverses it; norepinephrine flows out into the cleft", "Blocks it only; norepinephrine stays inside the terminal", "Speeds uptake; norepinephrine is cleared faster", "Destroys it; norepinephrine is degraded by MAO"], a:0, r:"Amphetamine blocks and then reverses the transporter, so carrier-mediated efflux pours norepinephrine into the synapse; it also inhibits MAO and increases exocytosis. (Sec. VIII)"},
      {q:"Pattern: not enough data. An infusion raises systolic pressure and slows the heart. What can you conclude?", lvl:3, opts:["It must be a pure α1 agonist, because the heart slowed down", "It must be a β1 selective agonist, because the pressure rose", "It must be a muscarinic agonist, because vagal tone increased", "Nothing yet: any agent raising resistance can slow the heart by baroreflex"], a:3, r:"Reflex bradycardia follows any rise in pressure, so the slowing does not identify the receptor; norepinephrine does this despite having β1 activity. (Sec. IV)"},
      {q:"Pattern: integration. Which M7 concept explains why α2 stimulation reduces norepinephrine release from the same terminal that released it?", lvl:4, opts:["Presynaptic autoreceptor negative feedback", "Spare receptor reserve", "Competitive antagonism at the postsynaptic site", "Enzyme induction of COMT"], a:0, r:"Integration: M7 taught presynaptic regulation, and α2 is the noradrenergic autoreceptor that feeds back to inhibit further release. (Sec. II, VI)"},
      {q:"Pattern: integration. Which M6 concept explains why timolol, metoprolol, carvedilol and nebivolol levels change in a poor metabolizer?", lvl:4, opts:["They are all cleared by CYP2D6, a polymorphic enzyme", "They are all conjugated by UGT1A1", "They are all excreted unchanged in bile", "They are all hydrolyzed by plasma esterases"], a:0, r:"Integration: M6 taught CYP2D6 polymorphism, and these four beta blockers are CYP2D6 substrates, so poor metabolizers accumulate drug. (Sec. X, XI)"},
      {q:"Pattern: integration. Which M6 concept explains why midodrine has no activity until after absorption?", lvl:4, opts:["It is a prodrug, converted to active desglymidodrine", "It is highly protein bound in plasma", "It undergoes enterohepatic recycling", "It saturates its own transporter"], a:0, r:"Integration: M6 taught prodrugs; midodrine itself is inactive and must be converted to desglymidodrine. (Sec. V)"},
      {q:"Pattern: integration. Which M6 concept explains why only about `25%` of an oral propranolol dose reaches the systemic circulation?", lvl:4, opts:["Poor aqueous solubility in the gut", "Active renal secretion", "Irreversible plasma protein binding", "Extensive first-pass hepatic metabolism"], a:3, r:"Integration: M6 taught first-pass metabolism; propranolol is heavily extracted by the liver before reaching the circulation. (Sec. X)"},
      {q:"Pattern: integration. Which M7 concept explains why isoproterenol lowers mean arterial pressure while norepinephrine raises it?", lvl:4, opts:["Isoproterenol behaves as a partial agonist at vascular α1 receptors", "Norepinephrine is metabolized faster, so its effect is briefer", "Which receptor subtype predominates in the vasculature decides the net effect", "Isoproterenol blocks the baroreflex arc at the vasomotor center"], a:2, r:"Integration: M7 mapped receptor distribution; isoproterenol's β2 dilation dominates the vessels whereas norepinephrine's α1 constriction does. (Sec. IV)"},
      {q:"Pattern: integration. Which M5 concept explains why a β1 selective blocker causes bronchospasm at a high dose?", lvl:4, opts:["Efficacy rises indefinitely with dose", "Selectivity is relative and is lost as the dose rises", "The drug becomes an agonist at high dose", "Receptor affinity changes with plasma concentration"], a:1, r:"Integration: M5 taught that selectivity is dose-dependent, so a cardioselective blocker reaches airway β2 receptors at high concentrations. (Sec. X)"}
    ]}
  ],
  match: [
    {id:"m8-match1", title:"Noradrenergic step and the drug that blocks it", left:"Step", right:"Blocker", pairs:[
      ["Tyrosine to DOPA, the rate-limiting step","Metyrosine inhibits tyrosine hydroxylase"],
      ["Loading of dopamine into the vesicle","Reserpine blocks the vesicular amine transporter"],
      ["Calcium-dependent exocytotic release","Guanethidine blocks the fusion step"],
      ["Reuptake of norepinephrine into the terminal","Cocaine blocks the norepinephrine transporter"],
      ["Oxidative deamination inside the mitochondrion","Selegiline inhibits monoamine oxidase"],
      ["Methylation of catecholamines outside the terminal","Entacapone inhibits catechol-O-methyltransferase"]
    ]},
    {id:"m8-match2", title:"Receptor and its G protein and second messenger", left:"Receptor", right:"Coupling", pairs:[
      ["α1","Gq, phospholipase C, IP3 and DAG"],
      ["α2","Gi, inhibition of adenylyl cyclase, less cAMP"],
      ["β1","Gs, more cAMP, rate and force of the heart"],
      ["β2","Gs, more cAMP, relaxation of smooth muscle"],
      ["β3","Gs, more cAMP, lipolysis in adipocytes"],
      ["D1","Gs, renal and splanchnic vasodilation"]
    ]},
    {id:"m8-match3", title:"Direct agonist and its receptor profile", left:"Drug", right:"Receptor profile", pairs:[
      ["Phenylephrine","α1 selective"],
      ["Clonidine","α2 selective"],
      ["Dobutamine","β1 selective"],
      ["Terbutaline","β2 selective"],
      ["Mirabegron","β3 selective"],
      ["Isoproterenol","β1 and β2 equally, no α"],
      ["Epinephrine","All four adrenoceptors"],
      ["Oxymetazoline","α1 and α2, used topically"],
      ["Fenoldopam","D1 selective"]
    ]},
    {id:"m8-match4", title:"Catecholamine infusion and its haemodynamic trace", left:"Drug", right:"What the trace shows", pairs:[
      ["Epinephrine","Systolic rises, diastolic falls slightly, heart rate rises"],
      ["Norepinephrine","Both pressures rise, reflex bradycardia follows"],
      ["Isoproterenol","Mean and diastolic pressure fall, heart rate climbs steeply"],
      ["Dopamine at a low rate","Renal and splanchnic vessels dilate through D1"],
      ["Dopamine at a very high rate","Peripheral vessels constrict through α1"]
    ]},
    {id:"m8-match5", title:"Indirect and mixed agonist and its mechanism", left:"Drug", right:"Mechanism", pairs:[
      ["Amphetamine","Inhibits MAO, raises exocytosis, and blocks then reverses the transporter"],
      ["Tyramine","Displaces stored norepinephrine, dangerous with an MAO inhibitor"],
      ["Cocaine","Blocks the norepinephrine transporter so transmitter accumulates"],
      ["Ephedrine","Releases norepinephrine and also stimulates α and β directly"],
      ["Metaraminol","Direct α action plus release of stored norepinephrine"],
      ["Pseudoephedrine","Decongestant with fewer central effects than ephedrine"]
    ]},
    {id:"m8-match6", title:"Alpha blocker and its defining feature", left:"Drug", right:"Defining feature", pairs:[
      ["Phenoxybenzamine","Irreversible and noncompetitive blockade"],
      ["Phentolamine","Competitive blockade, infiltrated for extravasation"],
      ["Prazosin","Prototype α1 blocker with a first-dose effect at `30-90` minutes"],
      ["Doxazosin","Longer acting, approved for hypertension and BPH"],
      ["Tamsulosin","Approved for BPH only, not for hypertension"],
      ["Silodosin","Retrograde ejaculation in about `28%` of patients"],
      ["Yohimbine","Selective α2 antagonist that raises blood pressure"]
    ]},
    {id:"m8-match7", title:"Beta blocker and its distinguishing property", left:"Drug", right:"Distinguishing property", pairs:[
      ["Propranolol","Nonselective, heavy first-pass loss, only about `25%` reaches the circulation"],
      ["Nadolol","Half-life about `20` hours, used off-label in variceal bleeding"],
      ["Timolol","CYP2D6 substrate used topically in open-angle glaucoma"],
      ["Esmolol","Hydrolyzed by red-cell esterases, half-life about `8` minutes"],
      ["Acebutolol","Has intrinsic sympathomimetic activity and the active metabolite diacetolol"],
      ["Labetalol","Blocks α1 and β, preferred in hypertensive crisis of pregnancy"],
      ["Carvedilol","Blocks α1, β1 and β2 and adds antioxidant properties"],
      ["Nebivolol","Highly β1 selective and releases nitric oxide through β3"],
      ["Celiprolol","Cardioselective yet vasodilating through partial β2 agonism"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PHARM20|m8", value: {
  title: "M8 · Adrenergic Agents",
  tables: [
    {title:"Norepinephrine lifecycle and the drugs that interrupt it", head:["Step","Protein","Blocker"], rows:[
      ["Tyrosine to DOPA (rate limiting)","**Tyrosine hydroxylase**","Metyrosine"],
      ["DOPA to dopamine","**Aromatic L-amino acid decarboxylase**","–"],
      ["Dopamine into the vesicle","**Amine transporter**","Reserpine"],
      ["Dopamine to norepinephrine","**Dopamine β-hydroxylase**","–"],
      ["Calcium-dependent release","Exocytosis","Guanethidine"],
      ["Reuptake into the terminal","**NET**","Cocaine, imipramine, duloxetine"],
      ["Intraneuronal breakdown","**MAO**","Selegiline"],
      ["Extraneuronal breakdown","**COMT**","Entacapone"]
    ]},
    {title:"Adrenoceptors at a glance", head:["Receptor","G protein","Main effects"], rows:[
      ["α1","Gq","Vasoconstriction, mydriasis, piloerection, trigone contraction, hepatic glycogenolysis"],
      ["α2","Gi","Inhibits transmitter release, platelet aggregation, inhibits lipolysis and insulin release"],
      ["β1","Gs","Heart rate and force, renin release"],
      ["β2","Gs","Airway, uterine and vascular relaxation, glycogenolysis, insulin release, tremor"],
      ["β3","Gs","Lipolysis in adipocytes, detrusor relaxation"],
      ["D1","Gs","Renal and splanchnic vasodilation"]
    ]},
    {title:"Catecholamines versus non-catecholamines", head:["Feature","Catecholamines","Non-catecholamines"], rows:[
      ["Catechol ring","Present","Absent"],
      ["Potency at adrenoceptors","High","Lower"],
      ["Metabolism","**COMT** and **MAO**","Resistant, so longer acting"],
      ["Oral use","Poorly absorbed","Orally effective"],
      ["CNS entry","Poor","Cross the blood-brain barrier"]
    ]},
    {title:"The three catecholamine infusion traces", head:["Drug","Receptors","Pressure and rate"], rows:[
      ["**Epinephrine**","α1, α2, β1, β2","Systolic rises, diastolic falls slightly, rate rises"],
      ["**Norepinephrine**","α1, α2, β1 with little β2","Both pressures rise, reflex bradycardia"],
      ["**Isoproterenol**","β1 = β2","Mean and diastolic pressure fall, rate climbs"]
    ]},
    {title:"Selective adrenergic agonists", head:["Receptor","Drugs","Main use"], rows:[
      ["α1","Phenylephrine, midodrine, oxymetazoline","Hypotension, decongestion, mydriasis"],
      ["α2","Clonidine, guanfacine, brimonidine, methyldopa, tizanidine","Hypertension, ADHD, glaucoma, spasticity"],
      ["β1","Dobutamine","Acute heart failure"],
      ["β2","Albuterol, terbutaline, salmeterol, formoterol","Asthma, tocolysis"],
      ["β3","Mirabegron","Overactive bladder"],
      ["D1","Fenoldopam","Severe hypertension"]
    ]},
    {title:"Alpha blockers", head:["Drug","Type","Approved use"], rows:[
      ["**Phenoxybenzamine**","Irreversible, noncompetitive","Pheochromocytoma"],
      ["**Phentolamine**","Competitive","Pheochromocytoma, extravasation, clonidine withdrawal"],
      ["**Prazosin**","α1 competitive","Hypertension, with a first-dose effect"],
      ["**Terazosin, doxazosin**","α1 competitive, longer acting","Hypertension and BPH"],
      ["**Alfuzosin, tamsulosin, silodosin**","α1A selective","BPH only"],
      ["**Yohimbine**","α2 selective antagonist","Raises blood pressure and heart rate"]
    ]},
    {title:"Beta blockers worth memorizing", head:["Drug","Selectivity","Point to remember"], rows:[
      ["**Propranolol**","β1 and β2","First-pass loss, only about `25%` reaches the circulation; contraindicated in asthma"],
      ["**Nadolol**","β1 and β2","Half-life about `20` hours, off-label in variceal bleeding"],
      ["**Timolol**","β1 and β2","CYP2D6, topical in open-angle glaucoma"],
      ["**Pindolol**","β1 and β2 with ISA","Less bradycardia than a blocker without ISA"],
      ["**Metoprolol**","β1","CYP2D6 substrate"],
      ["**Atenolol**","β1","Largely renal clearance"],
      ["**Esmolol**","β1","Red-cell esterases, half-life about `8` minutes, class II antiarrhythmic"],
      ["**Acebutolol**","β1 with ISA","Active metabolite diacetolol"],
      ["**Bisoprolol**","β1","Bioavailability about `80%`, half-life `11-17` hours"],
      ["**Labetalol**","α1 and β","Hypertensive crisis of pregnancy"],
      ["**Carvedilol**","α1, β1, β2","Antioxidant, approved for heart failure"],
      ["**Celiprolol**","β1 with β2 agonism","Cardioselective yet vasodilating"],
      ["**Nebivolol**","β1, highly selective","Nitric oxide through β3"]
    ]}
  ]
}});
