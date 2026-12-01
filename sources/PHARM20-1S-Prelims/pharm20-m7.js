/* PHARM20 1st Sem Prelims · M7 Introduction to ANS
   Source: our batch's trans (Dr. Aileen Icban, July 21, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", after: "m6", module:
{
  id: "m7",
  short: "M7 · Introduction to ANS",
  meta: "Module 7 · Dr. Aileen Icban · July 21, 2026",
  look: "vivid",
  sections: [
    {
      id: "m7-s1",
      title: "I. The Nervous System and the ANS",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Aileen Icban, and Katzung's Basic & Clinical Pharmacology (16th edition). Trans legend: brain = Must Know {MK}, notepad = Old Transes {OT}, book = Book {BK}, star = Highlighted {HL}. The trans numbers two different figures as Figure No. 2 and two as Figure No. 5; the second of each is labelled (second) here."},
        {t:"case", label:"Question", kind:"question", prompt:"Opening case: a 24-year-old man is brought in after eating home-canned vegetables. He has ptosis, double vision, a dry mouth and a descending flaccid paralysis, with no fever. Which step of cholinergic transmission has been blocked? A. Choline uptake by CHT. B. Acetylcholine synthesis by ChAT. C. Vesicular storage by VAT. D. Calcium-triggered exocytosis of acetylcholine. E. Acetylcholinesterase breakdown of acetylcholine.", answer:"D. Calcium-triggered exocytosis of acetylcholine.", rationale:"Botulinum toxin blocks the release of acetylcholine at the vesicle fusion step, so acetylcholine cannot reach nicotinic receptors and the muscle relaxes (flaccid paralysis)."},
        {t:"list", items:[
          "**Central nervous system (CNS)**: the brain and the spinal cord.",
          "**Peripheral nervous system (PNS)**: divided into **motor neurons** and **sensory neurons**.",
          "**Autonomic nervous system (ANS)**: divided into **sympathetic** and **parasympathetic**.",
          "Both divisions are active in the body, but the predominant one is the ==parasympathetic== system (**rest and digest**)."
        ]},
        {t:"figrow", figs:[
          {slot:"m7-f1", label:"Figure No. 1", caption:"The nervous system.", describes:"A tree: nervous system divides into central nervous system (brain, which processes sensory information, initiates responses, stores memories, generates thoughts and emotions; and spinal cord, which conducts signals to and from the brain and controls reflex activities) and peripheral nervous system (motor neurons from CNS to muscles and glands; sensory neurons from sensory organs to CNS). Motor neurons divide into the somatic nervous system (voluntary movements) and the autonomic nervous system (involuntary responses), which divides into the sympathetic division (fight or flight) and the parasympathetic division (rest or digest)."},
          {slot:"m7-f2", label:"Figure No. 2", caption:"Neurotransmitters of autonomic and somatic motor nerves.", describes:"From the medulla and spinal cord: parasympathetic fibres use acetylcholine at the ganglion (N) and acetylcholine at the effector (M) on cardiac and smooth muscle, gland cells and nerve terminals. Sympathetic fibres use acetylcholine at the ganglion (N) and then acetylcholine (M) to sweat glands, norepinephrine (α, β) to cardiac and smooth muscle, gland cells and nerve terminals, and norepinephrine or dopamine (α, D) to renal vascular smooth muscle. A sympathetic fibre to the adrenal medulla uses acetylcholine (N) and the medulla releases epinephrine and norepinephrine. The voluntary motor nerve uses acetylcholine at nicotinic (N) receptors on skeletal muscle."}
        ]},
        {t:"table", title:"Table No. 1 Sympathetic vs parasympathetic", head:["Feature","Sympathetic","Parasympathetic"], rows:[
          ["Preganglionic neuron","**Short**, myelinated","**Long**, myelinated"],
          ["Postganglionic neuron","**Long**, unmyelinated","**Short**, unmyelinated"],
          ["Location of ganglia","Close to the **spinal cord**","Close to the **effector organ**"],
          ["Magnitude of postganglionic effect","==Diffuse==","==Discrete=="]
        ]},
        {t:"table", title:"Table No. 2 Neurotransmitters of the ANS", head:["Division","Neuron","Neurotransmitter"], rows:[
          ["**Sympathetic**","Preganglionic","**Acetylcholine**"],
          ["**Sympathetic**","Postganglionic","**Norepinephrine**, except **sweat glands**, which receive acetylcholine"],
          ["**Parasympathetic**","Preganglionic","**Acetylcholine**"],
          ["**Parasympathetic**","Postganglionic","**Acetylcholine**"]
        ]},
        {t:"list", items:[
          "**Epinephrine** is secreted by the ==adrenal medulla==.",
          "Acetylcholine carries sympathetic regulation to the **sweat glands**.",
          "Acetylcholine is also responsible for stimulating the **voluntary motor nerve** (skeletal muscle).",
          "Summary: ==all preganglionic neurons (both divisions) release acetylcholine==; sympathetic postganglionic neurons release norepinephrine (sweat glands excepted); parasympathetic postganglionic neurons release acetylcholine."
        ]},
        {t:"ai", title:"Foundation: why sympathetic effects are diffuse and parasympathetic effects discrete", items:[
          {p:"From the trans: sympathetic has short preganglionic and long postganglionic fibres with ganglia near the cord, and its effect is diffuse; parasympathetic is the reverse and its effect is discrete. The rest of this box is an AI explanation."},
          {p:"A sympathetic preganglionic fibre reaches a paravertebral ganglion close to the cord and there synapses with many postganglionic neurons, which then travel far to many organs; the adrenal medulla adds circulating epinephrine on top. One sympathetic signal therefore fans out over the whole body at once, which is what a fight-or-flight response needs. A parasympathetic preganglionic fibre instead runs all the way to a ganglion sitting on or in the target organ and synapses with only a few short postganglionic neurons there, so the signal reaches that one organ and nothing else."},
          {trick:"Ganglion near the cord = message spreads; ganglion on the organ = message stays.", label:"Memory trick"}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why do sweat glands break the sympathetic rule? 2. Why is the adrenal medulla treated like a sympathetic ganglion?", answer:"1. Their sympathetic postganglionic fibres are cholinergic, so they release acetylcholine and not norepinephrine. 2. Its chromaffin cells are the equivalent of postganglionic neurons: a preganglionic cholinergic fibre stimulates nicotinic receptors on them and they release epinephrine and norepinephrine into the blood."}
      ]
    },
    {
      id: "m7-s2",
      title: "II. Cholinergic Transmission",
      blocks: [
        {t:"figure", slot:"m7-f2b", label:"Figure No. 2 (second)", caption:"Cholinergic junction.", describes:"A nerve terminal: choline enters by the CHT transporter (inhibited by hemicholiniums); acetyl-CoA from the mitochondrion plus choline is made into ACh by ChAT; ACh is pumped into the vesicle by VAT (inhibited by vesamicol) and stored with ATP and peptides. A calcium channel opens, VAMPs and SNAPs fuse the vesicle (blocked by botulinum toxin), and ACh plus ATP and P are released. ACh acts on cholinoceptors of the postsynaptic cell, on presynaptic acetylcholine autoreceptors and on heteroreceptors, and acetylcholinesterase splits it into choline and acetate.", note:"The trans numbers this figure 2 as well; the first Figure No. 2 is the neurotransmitter map above."},
        {t:"note", label:"Source note", text:"The trans gives this cholinergic junction figure the number Figure No. 2, the same number as the neurotransmitter map in section I. Both are kept, and this one is marked (second)."},
        {t:"list", items:[
          "**Choline** is transported from the cytoplasm into the presynaptic nerve terminal by a ==sodium-dependent choline transporter (CHT)==; CHT is inhibited by **hemicholinium**.",
          "Inside the neuron, **acetylcholine** is synthesized from choline and **acetyl-CoA** by **choline acetyltransferase (ChAT)**. Acetyl-CoA is supplied by the mitochondria.",
          "Acetylcholine is transported into the storage vesicle by the **vesicle-associated transporter (VAT)**, which is inhibited by **vesamicol**. Peptides (P), **ATP** and proteoglycan are also stored in the vesicle.",
          "Release needs an **action potential**: voltage-sensitive calcium channels open → calcium influx → rise in intracellular calcium → ==exocytosis== and contraction of the vesicle → release of acetylcholine and cotransmitters into the junctional cleft.",
          "Calcium binds the **vesicle-associated membrane protein (VAMP)**, or fusion protein, which releases ACh. This step is blocked by **botulinum toxin**.",
          "Released acetylcholine binds **cholinergic receptors (cholinoceptors)**: muscarinic or nicotinic.",
          "**Termination**: acetylcholine is degraded into **choline and acetate** by ==acetylcholinesterase==; choline is taken back up by the neuron."
        ]},
        {t:"table", title:"Drugs that inhibit acetylcholine release, by step", head:["Drug","Step blocked","Result"], rows:[
          ["**Hemicholinium**","Entry of choline into the cytoplasm (CHT)","Blocks the **synthesis** of acetylcholine, so ACh levels fall"],
          ["**Vesamicol**","Entry of ACh into the vesicle (VAT)","Inhibits the **storage** of acetylcholine, so it cannot be released into the cleft"],
          ["**Botulinum toxin**","Vesicle fusion and exocytosis","Inhibits **release** of acetylcholine → flaccid paralysis"]
        ]},
        {t:"list", items:[
          "With **botulinum toxin**, paralysis takes place, while tetanus toxin causes spasm in the CNS.",
          "Normally ACh binds nicotinic receptors → sodium influx → muscle contraction. Because botulinum toxin stops ACh release at the neuromuscular junction, ==relaxation of the muscle== occurs instead."
        ]},
        {t:"flow", label:"Diagram 1", title:"Summary of acetylcholine synthesis (Batch 2028)", nodes:[
          {t:"Choline into cytoplasm", sub:"By CHT, the Na⁺-dependent choline transporter; inhibited by hemicholinium"},
          {t:"Acetylcholine made", sub:"Choline + acetyl-CoA by ChAT, choline acetyltransferase"},
          {t:"Acetylcholine into vesicle", sub:"By VAT, the vesicle-associated transporter; inhibited by vesamicol"},
          {t:"Release by exocytosis", sub:"Triggered by an action potential and calcium influx; blocked by botulinum toxin"},
          {t:"Binds cholinergic receptors", sub:"Muscarinic and nicotinic in the synapse; stimulation gives the parasympathetic effect"},
          {t:"Degraded", sub:"Into acetate and choline by acetylcholinesterase"}
        ]},
        {t:"list", items:[
          "**Cholinomimetic drugs** may act as a **direct agonist**, mimicking acetylcholine and binding the receptor themselves, or as an **indirect agonist**.",
          "An **indirect agonist** gives the same effect as acetylcholine but does ==not bind the receptor== directly.",
          "The effect of acetylcholine is prolonged by **inhibiting acetylcholinesterase**, which is why cholinesterase inhibitors are called indirect agonists."
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Batch 2028: which of these drugs would show a decreased effect in the presence of hemicholinium or vesamicol, the direct or the indirect agonist? {OT}", answer:"The indirect agonist.", rationale:"Indirect agonists only prolong the acetylcholine that has already been released, by inhibiting acetylcholinesterase. If synthesis or storage is blocked, there is no release, so there is nothing for the cholinesterase inhibitor to preserve. A direct agonist still binds the receptor and produces an effect even when less acetylcholine is released."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does botulinum toxin paralyze while tetanus toxin causes spasm? 2. Why does blocking acetylcholinesterase act like giving more acetylcholine?", answer:"1. Botulinum blocks acetylcholine release at the neuromuscular junction, so the muscle cannot contract and goes flaccid; tetanus toxin acts centrally and removes inhibition, giving spasm. 2. The transmitter that was released stays in the cleft longer and keeps stimulating receptors, so the effect is the same as more acetylcholine."}
      ]
    },
    {
      id: "m7-s3",
      title: "III. Cholinoceptors: Muscarinic Receptors",
      blocks: [
        {t:"list", items:[
          "Parasympathetic receptors are divided into **muscarinic** and **nicotinic** receptors, based on their affinity.",
          "Muscarinic receptors: **M1, M2, M3, M4, M5**."
        ]},
        {t:"table", title:"Muscarinic receptor groups", head:["Group","Coupling","Signal","Effects"], rows:[
          ["**M1, M3, M5**","==Stimulatory==, **Gq**","Activates **IP3 and DAG** → increased calcium mobilization","Contraction, secretion, neurotransmission"],
          ["**M2, M4**","==Inhibitory==, **Gi**","Inhibits adenylyl cyclase → decreased **cAMP**; hyperpolarization by increasing potassium conductance","Slowing, inhibition"]
        ]},
        {t:"figrow", figs:[
          {slot:"m7-c1", label:"Chart", caption:"Cholinoceptors: muscarinic and nicotinic, with the odd-even rule.", describes:"Cholinoceptors split into muscarinic (M1 to M5) and nicotinic. M1, M3 and M5 use IP3 and are excitatory; M2 and M4 inhibit adenylyl cyclase and are inhibitory. A memory aid writes M1, M3, M5 as excitatory and M2, M4 as inhibitory."},
          {slot:"m7-c2", label:"Chart", caption:"Muscarinic receptors by location.", describes:"M1 and M5 neural (CNS, peripheral neuron, gastric parietal cells), M2 cardiac, M3 glandular (salivary, bronchial, sweat), contraction of visceral smooth muscle and relaxation of vascular smooth muscle through nitric oxide."}
        ]},
        {t:"table", title:"Muscarinic receptors in detail", head:["Receptor","Location","Trans notes"], rows:[
          ["**M1**","Neural, CNS, gastric parietal cells","In the CNS, loss of cholinergic neurotransmission correlates with **dementia and Alzheimer's**. In the gastric parietal cells, vagal stimulation causes **acid secretion**"],
          ["**M2**","Heart","Hyperpolarization and potassium conductance, ==reducing the heart rate=="],
          ["**M3**","Glandular","Most parasympathetic receptors activate M3; responsible for **contraction and secretion**: salivary, bronchial and sweat glands → increased salivary secretion and bronchoconstriction; contraction of visceral smooth muscle; relaxation of vascular smooth muscle"]
        ]},
        {t:"note", label:"Source note", text:"The trans prints the heading M2 twice: once for the cardiac receptor and once, apparently in error, above the glandular description, which belongs to M3. The table above follows Table No. 3 of the trans and assigns the glandular effects to M3."},
        {t:"table", title:"Table No. 3 Muscarinic receptors", head:["Receptor","Location","Effects"], rows:[
          ["**M1**","Neural, CNS, gastric parietal cells","Synaptic plasticity → modulates excitatory and inhibitory neural circuits; learning, memory, attention, cognitive flexibility; increased gastric acid secretion (vagal)"],
          ["**M2**","Cardiac","Decreased heart rate and contractility"],
          ["**M3**","Glandular","**Eye**: contraction of ciliary muscle and iris circular muscle → ==miosis==. **Blood vessel**: dilation (EDRF and NO), contraction at high dose by direct effect. **Lungs**: bronchoconstriction. **GIT**: increased motility and secretion, sphincter relaxation → diarrhea. **Bladder**: contraction with sphincter relaxation → urination. **Glands**: salivation, lacrimation, sweating"]
        ]},
        {t:"key", label:"DUMBELSS: effects of muscarinic stimulation", items:[
          "**D** Diarrhea, from increased motility.",
          "**U** Urination, from increased contraction of the bladder.",
          "**M** Miosis, from contraction of the circular sphincter muscle.",
          "**B** Bronchoconstriction.",
          "**E** Emesis, by stimulating the brain's vomiting center.",
          "**L** Lacrimation, by stimulating the secretory acinar cells.",
          "**S** Salivation, by stimulating the salivary glands.",
          "**S** Sweating, as ACh binds M3 receptors of sweat glands."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does M2 stimulation slow the heart? 2. Why does M3 stimulation constrict the pupil but dilate blood vessels?", answer:"1. M2 is Gi-coupled: it inhibits adenylyl cyclase, lowers cAMP and raises potassium conductance, which hyperpolarizes the pacemaker cells. 2. In the iris, M3 contracts the circular sphincter muscle, giving miosis; in blood vessels, M3 on endothelium releases EDRF and nitric oxide, which relax the underlying smooth muscle."}
      ]
    },
    {
      id: "m7-s4",
      title: "IV. Cholinoceptors: Nicotinic Receptors",
      blocks: [
        {t:"figure", slot:"m7-c3", label:"Chart", caption:"Nicotinic receptors: NN and NM.", describes:"Cholinoceptors split into muscarinic (M1 to M5) and nicotinic (Nn and Nm). Nn sits in autonomic ganglia and the adrenal medulla and is excitatory, giving depolarization, firing of the postganglionic neuron and secretion of catecholamines. Nm sits at the skeletal neuromuscular junction (postjunctional) and is excitatory, giving end-plate depolarization and skeletal muscle contraction."},
        {t:"table", title:"NN vs NM", head:["Feature","NN (neuronal nicotinic)","NM (nicotinic muscular)"], rows:[
          ["Location","**Autonomic ganglia** and the **adrenal medulla**","**Skeletal neuromuscular junction** (postjunctional)"],
          ["Activity","==Excitatory==","==Excitatory=="],
          ["Immediate effect","Depolarization and secretion of catecholamines; firing of a postganglionic neuron","End-plate depolarization"],
          ["Overall role","Enhances the release of neurotransmitters; responsible for **neurotransmission and neuromodulation** {OT}","**Skeletal muscle contraction**"]
        ]},
        {t:"list", items:[
          "Note from the lecturer: both nicotinic receptors are ==ligand-gated ion channels==, so binding of acetylcholine causes depolarization; with NM this produces contraction."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a ganglion-blocking drug affect both sympathetic and parasympathetic organs? 2. Why does nicotine release catecholamines?", answer:"1. All autonomic ganglia of both divisions use nicotinic NN receptors, so blocking them removes both outflows. 2. NN receptors on adrenal medullary chromaffin cells depolarize when stimulated and the cells secrete epinephrine and norepinephrine."}
      ]
    },
    {
      id: "m7-s5",
      title: "V. Adrenergic Transmission",
      blocks: [
        {t:"list", items:[
          "Part of the **sympathetic nervous system**; the main neurotransmitter is ==norepinephrine (NE)=="
        ]},
        {t:"figure", slot:"m7-f3", label:"Figure No. 3", caption:"Adrenergic transmission.", describes:"A noradrenergic nerve terminal: tyrosine enters with sodium and is converted by tyrosine hydroxylase (inhibited by metyrosine) to dopa, then to dopamine, which VMAT pumps into the vesicle (inhibited by reserpine). Inside the vesicle dopamine becomes NE, stored with ATP and peptides. Calcium entry triggers exocytosis through VAMPs and SNAPs (blocked by bretylium and guanethidine). Released NE acts on adrenoceptors, on the norepinephrine autoreceptor and on heteroreceptors, and is taken back by NET (blocked by cocaine and tricyclic antidepressants) or lost by diffusion."},
        {t:"head", text:"Synthesis of norepinephrine"},
        {t:"table", title:"Steps of norepinephrine synthesis", head:["Step","Enzyme or transporter","Inhibited by"], rows:[
          ["Uptake of **tyrosine** into the nerve terminal cytoplasm","Sodium-dependent transporter","–"],
          ["Tyrosine → **DOPA** (==rate-limiting step==)","**Tyrosine hydroxylase**","**Metyrosine**"],
          ["DOPA → **dopamine**","DOPA decarboxylase","–"],
          ["Dopamine into the synaptic vesicle","Vesicular membrane-associated transporter (VMAT)","**Reserpine**"],
          ["Dopamine → **norepinephrine** (inside the vesicle)","**Dopamine β-hydroxylase**","–"]
        ]},
        {t:"list", items:[
          "**Vesicular contents**: norepinephrine, dopamine, **ATP** and **substance P**."
        ]},
        {t:"head", text:"Release and termination"},
        {t:"list", items:[
          "**Release trigger**: action potential → Na⁺ influx → depolarization → Ca²⁺ influx → fusion of vesicles with the membrane → **exocytosis** of NE.",
          "NE then binds **adrenergic receptors** (α and β).",
          "**Main termination**: ==reuptake via NET== (the norepinephrine transporter), which is fast and efficient.",
          "**Secondary termination**: metabolism by monoamine oxidase (**MAO**) inside the terminal and catechol-O-methyltransferase (**COMT**) outside.",
          "**Final metabolite**: ==vanillylmandelic acid (VMA)== in the urine."
        ]},
        {t:"table", title:"Drugs affecting adrenergic transmission", head:["Drug","Target","Effect"], rows:[
          ["**Metyrosine**","Tyrosine hydroxylase, the rate-limiting enzyme","Less DOPA → less dopamine → ==less NE synthesis=="],
          ["**Reserpine**","VMAT, the vesicular monoamine transporter","Stops NE and dopamine entering the vesicle, so it inhibits both **synthesis and storage**"],
          ["**Guanethidine**","Exocytotic release","Prevents NE from being released even though it is made and stored"]
        ]},
        {t:"table", title:"Drugs that prolong norepinephrine action", head:["Group","Drugs","How"], rows:[
          ["**NET inhibitors**","Cocaine, tricyclic antidepressants (TCAs), atomoxetine (ADHD), reboxetine (antidepressant), methylphenidate (blocks NET and DAT)","Block reuptake, so NE stays in the synapse longer"],
          ["**MAO inhibitors**","MAOIs","Stop NE breakdown inside the nerve terminal"],
          ["**COMT inhibitors**","COMT inhibitors","Stop NE breakdown in peripheral tissues such as the liver"]
        ]},
        {t:"table", title:"Direct vs indirect adrenergic drugs", head:["Type","Mechanism","Examples"], rows:[
          ["**Direct agonists**","Bind adrenergic receptors themselves","Phenylephrine, clonidine, salbutamol"],
          ["**Indirect agonists**","Do not bind receptors; they prolong NE's effect by blocking reuptake","Cocaine, TCAs"],
          ["**Releasing agents (TAE)**","**Tyramine** and **amphetamine** are substrates for NET; they are taken up, displace NE from storage vesicles and increase NE release. **Ephedrine** is a releasing agent that is also a direct agonist","Tyramine, amphetamine, ephedrine"]
        ]},
        {t:"ai", title:"Foundation: why reserpine and guanethidine differ from cocaine", items:[
          {p:"From the trans: reserpine blocks VMAT, guanethidine blocks exocytotic release, and cocaine blocks NET. The rest of this box is an AI explanation of what each does to the synapse."},
          {p:"Reserpine empties the vesicle, because transmitter that cannot be stored is destroyed by MAO in the cytoplasm; over days the terminal runs dry and sympathetic tone falls. Guanethidine leaves the stores full but jams the release step, so an action potential arrives and nothing comes out. Cocaine does neither: release is normal, but the transmitter that was released is not recovered, so it accumulates in the cleft and the sympathetic effect is exaggerated. This is why reserpine and guanethidine lower blood pressure while cocaine raises it."},
          {trick:"Reserpine empties the tank, guanethidine jams the valve, cocaine blocks the drain.", label:"Memory trick"}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a patient on an MAO inhibitor who eats aged cheese get a hypertensive crisis? 2. Why is VMA measured in urine?", answer:"1. Tyramine in the cheese is normally broken down by MAO; with MAO inhibited it is taken up by NET and displaces large amounts of norepinephrine from the vesicles. 2. VMA is the final metabolite of norepinephrine after MAO and COMT, so it reflects total catecholamine turnover."}
      ]
    },
    {
      id: "m7-s6",
      title: "VI. Alpha Adrenoceptors",
      blocks: [
        {t:"figrow", figs:[
          {slot:"m7-f4", label:"Figure No. 4", caption:"Alpha and beta receptors: signal transduction.", describes:"Two membrane diagrams. Left: an alpha-1 receptor coupled through Gq to phospholipase C, making IP3 and DAG, releasing stored calcium and activating protein kinase C. Right: beta and alpha-2 receptors coupled through Gs and Gi to adenylyl cyclase, raising or lowering cAMP and so the activity of protein kinase A."},
          {slot:"m7-f4b", label:"Figure No. 4 (tree)", caption:"The adrenoceptor family.", describes:"Adrenoceptors branch into alpha-1 (α1A vasoconstriction, α1B cardiac growth and structure, behaviour, sensitization and vulnerability to adrenergic agents, α1D vasoconstriction of the aorta and coronaries), alpha-2 (α2A sympatholytic and vasoconstriction in precapillary vessels of skeletal muscle, α2B dominant mediator of α2 vasoconstriction, α2C dominant receptor modulating dopamine neurotransmission and inhibiting hormone release from the adrenal medulla) and beta (β1, β2, β3)."}
        ]},
        {t:"head", text:"Alpha-1 receptors"},
        {t:"list", items:[
          "Activation of alpha-1 via **Gq** → activates the ==IP3 and DAG pathway== → increased intracellular Ca²⁺ → **contraction**.",
          "Most alpha-1 receptors are in **vascular smooth muscle**."
        ]},
        {t:"table", title:"Table No. 4 Alpha-1 receptor tissue and action", head:["Tissue","Action","Trans note"], rows:[
          ["Most **vascular smooth muscle** (innervated)","Contraction","Vasoconstriction → increased peripheral vascular resistance (PVR) and decreased venous capacitance → ==increased blood pressure==. **Phenylephrine** binds alpha-1 and constricts nasal vascular smooth muscle, giving decongestion"],
          ["**Pupillary dilator muscle**","Contraction","==Mydriasis== (pupil dilation)"],
          ["**Pilomotor smooth muscle**","Erects hair","Piloerection"],
          ["**Prostate**","Contraction and ejaculation","Promotes urinary continence, or may contribute to urinary obstruction"],
          ["**Heart**","Increases force of contraction","Positive inotropy"]
        ]},
        {t:"figure", slot:"m7-f5", label:"Figure No. 5", caption:"Effects of the alpha-1 receptor.", describes:"Alpha-1 receptor branches to vascular smooth muscle (contraction, constriction of vessels in nasal mucosa → increased TPR, decreased venous capacitance → increased BP, nasal decongestant), pupillary dilator muscle (contraction, dilates pupils), pilomotor smooth muscles (erects hair), prostate (contraction and ejaculation, promotes urinary continence) and heart (positive inotropy)."},
        {t:"head", text:"Alpha-2 receptors"},
        {t:"list", items:[
          "Location: mostly ==presynaptic nerve terminals==. Most other receptors are postsynaptic; alpha-2 is the exception.",
          "Considered **sympatholytic**, because they inhibit the release of norepinephrine and other neurotransmitters.",
          "**Clonidine** treats hypertension by inhibiting norepinephrine release.",
          "**Batch 2028**: Gi → inhibits adenylyl cyclase → decreased cAMP and hyperpolarization. Function: a ==negative feedback mechanism== that inhibits further norepinephrine release, a sympatholytic effect. Used when sympathetic activity is excessively high, as in hypertension. Clonidine (α2 agonist) → less NE release → less vasoconstriction → normalized blood pressure. Alpha-2 is also present in the **beta cells of the pancreas**, where it lowers insulin secretion. {OT}"
        ]},
        {t:"table", title:"Table No. 5 Alpha-2 receptor tissue and action", head:["Tissue","Action"], rows:[
          ["Postsynaptic CNS neurons","Probably multiple"],
          ["**Platelets**","Aggregation"],
          ["**Adrenergic and cholinergic nerve terminals**","Inhibits transmitter release"],
          ["Some vascular smooth muscle","Contraction"],
          ["Fat cells","Inhibits lipolysis"]
        ]},
        {t:"key", label:"Alpha-1 vs alpha-2 in one line {MK}", items:[
          "**Alpha-1**: main indication is ==restoration of blood pressure==, because it causes vasoconstriction.",
          "**Alpha-2**: treatment for ==hypertension==, because it inhibits norepinephrine release."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does an alpha-2 agonist lower blood pressure even though some alpha-2 receptors constrict vessels? 2. Why does phenylephrine relieve a blocked nose?", answer:"1. The dominant action is presynaptic: stimulating the autoreceptor inhibits further norepinephrine release, so overall sympathetic outflow and vasoconstriction fall. 2. It is an alpha-1 agonist, so it constricts the vascular smooth muscle of the nasal mucosa and reduces mucosal swelling."}
      ]
    },
    {
      id: "m7-s7",
      title: "VII. Beta Adrenoceptors",
      blocks: [
        {t:"list", items:[
          "Beta receptors are divided into **beta-1, beta-2 and beta-3**.",
          "All β receptors are coupled to **Gs** → increased adenylyl cyclase → increased **cAMP** → activation of **PKA**."
        ]},
        {t:"key", label:"Mnemonic from the lecturer {MK}", items:[
          "Betas: **1 heart, 2 lungs, 3 bladd3r**.",
          "Beta 1: in the heart (isa lang ang puso).",
          "Beta 2: lungs (dalawa ang baga).",
          "Beta 3: bladd3r (wi, wi, wi)."
        ]},
        {t:"head", text:"Beta-1 receptors"},
        {t:"list", items:[
          "Location: the **heart** and the **juxtaglomerular (JG) cells** of the kidney.",
          "**Heart** → increased heart rate (positive chronotropy), increased contractility (positive inotropy), increased conduction velocity (positive dromotropy) → increased cardiac output, stroke volume and pulse pressure.",
          "**Kidney (JG cells)** → increased renin secretion → activates ==RAAS== → angiotensin II → aldosterone → sodium reabsorption and potassium secretion.",
          "What stimulates juxtaglomerular secretion is a **low blood pressure**. Angiotensin is a potent vasoconstrictor, and aldosterone causes sodium reabsorption and potassium secretion, restoring blood pressure."
        ]},
        {t:"table", title:"Adverse effects of a beta-1 agonist", head:["Adverse effect","Why it matters"], rows:[
          ["Increased blood pressure, from increased cardiac output through higher heart rate and contractility","Unwanted in hypertension"],
          ["Increased **myocardial oxygen demand**","Beta-1 agonists should ==not be given in angina==, which comes from increased demand with decreased oxygen supply"]
        ]},
        {t:"head", text:"Beta-2 receptors"},
        {t:"list", items:[
          "**Bronchodilation** in the lungs: **salbutamol / albuterol** is the example of a beta-2 agonist.",
          "Promotes **smooth muscle relaxation**: **ritodrine**, a beta-2 agonist, is a ==tocolytic== for premature labour because it relaxes the uterus.",
          "**Skeletal muscle** → promotes potassium uptake.",
          "**Liver** → activates **glycogenolysis**, raising blood sugar; the beta receptor-induced hyperglycemia increases insulin secretion.",
          "Beta-2 receptors also ==decrease GI tract motility=="
        ]},
        {t:"table", title:"Adverse effects of a beta-2 agonist", head:["Adverse effect","Mechanism in the trans"], rows:[
          ["**Tachycardia**","Beta-1 activity at higher doses"],
          ["**Tolerance**","With repeated use"],
          ["==Tremor==","Beta stimulation in skeletal muscle causes vasodilation and increased blood supply, which causes tremor. Goodman and Gilman's attributes it to β receptor-mediated enhancement of discharge of muscle spindles (p. 197)"],
          ["==Hypokalemia==","Beta-2 promotes skeletal muscle potassium uptake, lowering blood potassium; monitor potassium in asthmatic patients on beta-2 agonists"],
          ["**Hyperglycemia**","From activation of glycogenolysis"]
        ]},
        {t:"head", text:"Beta-3 receptors"},
        {t:"list", items:[
          "**Bladder** → relax the detrusor muscle → increased bladder capacity.",
          "Relaxation of the detrusor promotes **urinary retention**, which may raise the risk of developing a ==UTI=="
        ]},
        {t:"table", title:"Table No. 6 Beta receptor location and actions", head:["Receptor","Tissue","Action"], rows:[
          ["**β1**","Heart, juxtaglomerular cells","Increases force and rate of contraction; increases renin release"],
          ["**β2**","Respiratory, uterine and vascular smooth muscle","Promotes smooth muscle relaxation"],
          ["**β2**","Skeletal muscle","Promotes potassium uptake"],
          ["**β2**","Human liver","Activates glycogenolysis"],
          ["**β3**","Bladder","Relaxes detrusor muscle"],
          ["**β3**","Fat cells","Activates lipolysis"]
        ]},
        {t:"figure", slot:"m7-f5b", label:"Figure No. 5 (second)", caption:"β-adrenergic receptor subtypes and their physiologic effects.", describes:"Beta-1: increased force of contraction and renin release, giving increased cardiac output, heart rate, stroke volume and pulse pressure. Beta-2: respiratory (lung) and vascular smooth muscle relaxation; skeletal muscle promotes potassium uptake; liver activates glycogenolysis. Beta-3: bladder, relax detrusor muscles, increased bladder capacity."},
        {t:"note", label:"Source note", text:"The trans gives this figure the number Figure No. 5 as well; the first Figure No. 5 is the alpha-1 effects chart in section VI."},
        {t:"note", label:"AI suggests", text:"The trans heading reads Review the concept of arrestin and the text explains β-arrestin, the regulatory protein that binds G protein-coupled receptors after an agonist has activated them and GRKs have phosphorylated them. Its main role is to stop further G protein signaling, preventing excessive receptor stimulation. This is the desensitization mechanism met in M5 Pharmacodynamics."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does salbutamol cause tremor and hypokalemia? 2. Why is a beta-1 agonist dangerous in angina? 3. Why is a beta-3 agonist used for an overactive bladder?", answer:"1. Beta-2 stimulation in skeletal muscle increases blood supply and spindle discharge, giving tremor, and drives potassium into muscle cells, lowering serum potassium. 2. It raises heart rate and contractility, so myocardial oxygen demand rises in a heart that already has reduced supply. 3. Beta-3 relaxes the detrusor muscle and increases bladder capacity, so urgency falls."}
      ]
    },
    {
      id: "m7-s8",
      title: "VIII. Glaucoma Treatment and Dopamine Receptors",
      blocks: [
        {t:"list", items:[
          "In **glaucoma** there is increased ==intraocular pressure (IOP)== due to either increased production of aqueous humor or obstruction of aqueous humor drainage."
        ]},
        {t:"table", title:"Two drug approaches in glaucoma", head:["Approach","Example","Mechanism","Result"], rows:[
          ["**Parasympathetic (cholinergic): M3 agonist**","**Pilocarpine**","Stimulates M3 muscarinic receptors in the eye → miosis and contraction of the ciliary muscle → opens the **trabecular meshwork** → ==increased aqueous humor drainage==","Decreased IOP"],
          ["**Sympathetic: β-blocker**","**Timolol**","β-receptor stimulation normally increases aqueous humor production, so blocking β receptors ==decreases aqueous humor formation==","Decreased IOP"]
        ]},
        {t:"figure", slot:"m7-f6", label:"Figure No. 6", caption:"Pharmacologic management of glaucoma.", describes:"A comparative chart of autonomic pupil control (parasympathetic miosis versus sympathetic mydriasis), glaucoma pathomechanisms (resistance to aqueous humor outflow and increased aqueous production raising intraocular pressure, damage to the optic nerve head, glaucoma the silent thief of sight) and drug mechanisms for lowering IOP by drug class, mechanism, examples and effect on IOP."},
        {t:"head", text:"Dopamine receptors"},
        {t:"list", items:[
          "The main receptor involved in autonomic nervous system regulation is ==D1==.",
          "Dopamine is a **catecholamine** that mediates adrenergic actions and is derived from **tyrosine**.",
          "**D1 and D2** receptors are the most studied.",
          "**D1 and D5** → stimulation of adenylyl cyclase.",
          "**D2, D3 and D4** → inhibition of adenylyl cyclase."
        ]},
        {t:"figure", slot:"m7-f7", label:"Figure No. 7", caption:"Dopamine receptor location and result of ligand binding (AI-enhanced screenshot in the trans).", describes:"Dopamine receptors split into D1-like (D1, D5) and D2-like (D2, D3, D4). A table gives the brain effects: D1 in brain and effector tissues, especially smooth muscle of the renal vascular bed, stimulates adenylyl cyclase and raises cAMP; D2 in brain and effector tissues, especially smooth muscle and presynaptic nerve terminals, inhibits adenylyl cyclase and increases potassium conductance; D3 in brain and D4 in brain and cardiovascular system inhibit adenylyl cyclase."},
        {t:"head", text:"Dopamine: dose-dependent effects"},
        {t:"table", title:"Effect of dopamine by dose", head:["Dose","Receptor activated","Effect"], rows:[
          ["**Low (`2.5–5`)**","Vascular **D1** receptors, especially renal, mesenteric and coronary beds","Activates adenylyl cyclase → ==vasodilation==; give a low dose to increase blood flow"],
          ["**Moderate to higher (`5–10`)**","**Beta** receptors","Increased release of NE from nerve terminals → effects on the heart (positive inotropy)"],
          ["**Very high**","Beta receptors saturate, so vascular **alpha-1** receptors are activated","==Vasoconstriction=="]
        ]},
        {t:"list", items:[
          "In patients with **dengue**, dopamine is given to restore blood pressure, but norepinephrine is now recommended because it has a lesser tachycardic effect.",
          "At low doses dopamine increases renal output by improving renal perfusion; raise the dose to increase cardiac output, and raise it further for vasoconstriction.",
          "Comparing the two, **norepinephrine** is preferred because it is a more potent vasoconstrictor. With dopamine you must pass through the β1 effects first, and those cause tachycardia and raise the heart's oxygen demand; norepinephrine gives stronger vasoconstriction with less rise in heart rate.",
          "**Why not epinephrine** to restore blood pressure and perfusion in shock? Epinephrine has ==equal affinity for all receptors==, so giving it activates all of them and may produce many adverse effects."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does pilocarpine lower intraocular pressure while timolol also lowers it by the opposite kind of drug? 2. Why does the same dopamine infusion dilate renal vessels at one rate and constrict them at another?", answer:"1. They act on different sides of the balance: pilocarpine opens the trabecular meshwork and increases outflow, timolol blocks beta receptors and decreases aqueous humor production. 2. Dopamine's affinity is highest for D1, then beta, then alpha-1, so as the dose rises each receptor class is recruited in turn and the vascular effect reverses."}
      ]
    },
    {
      id: "m7-s9",
      title: "IX. NANC Neurons and Autonomic Integration",
      blocks: [
        {t:"list", items:[
          "**Nonadrenergic, noncholinergic (NANC) neurons**: substances that are not purely sympathetic or parasympathetic but serve to ==modulate the ANS==.",
          "They also modulate neurotransmitter release; examples are **neuropeptide Y** and **substance P**."
        ]},
        {t:"table", title:"Table No. 6 NANC transmitters: non-peptides", head:["Transmitter","Location","Function"], rows:[
          ["**ATP**","Postganglionic neurons","Fast depolarization and contraction of smooth muscle cells, for example blood vessels and vas deferens"],
          ["**GABA, 5-hydroxytryptamine**","Enteric neurons","Peristaltic reflex"],
          ["**Dopamine**","Some sympathetic neurons, for example in the kidney","Vasodilation"],
          ["**Nitric oxide**","Pelvic nerves","Erection"]
        ]},
        {t:"table", title:"Table No. 6 NANC transmitters: peptides", head:["Transmitter","Location","Function"], rows:[
          ["**Neuropeptide Y**","Postganglionic sympathetic neurons","Facilitates the constrictor action of noradrenaline, inhibits noradrenaline release (blood vessels)"],
          ["**Vasoactive intestinal peptide (VIP)**","Parasympathetic nerves to salivary glands; NANC innervation of airway smooth muscle","Vasodilation, cotransmitter with acetylcholine, bronchodilation"],
          ["**Gonadotropin-releasing hormone**","Sympathetic ganglia","Slow depolarization, cotransmitter with acetylcholine"],
          ["**Substance P**","Sympathetic ganglia, enteric neurons","Slow depolarization, cotransmitter with acetylcholine"],
          ["**Calcitonin gene-related peptide**","Non-myelinated sensory neurons","Vasodilation, vascular leakage, neurogenic inflammation"]
        ]},
        {t:"note", label:"Source note", text:"The trans gives the NANC table the number Table No. 6, the same number as the beta receptor table in section VII. Both are kept with their original numbering."},
        {t:"head", text:"Functional organization of autonomic activity"},
        {t:"list", items:[
          "**Central integration** happens in the **midbrain and medulla**, with the endocrine system.",
          "**Parasympathetic** system: ==trophotropic==, rest and digest.",
          "**Sympathetic** system: ==ergotropic==, energy expenditure."
        ]},
        {t:"head", text:"Integration of cardiovascular function"},
        {t:"list", items:[
          "There are **two major regulators** of blood pressure: the autonomic feedback loop and the hormonal feedback loop."
        ]},
        {t:"table", title:"The two blood pressure loops", head:["Loop","How it works"], rows:[
          ["**Autonomic feedback loop**","Stimulated by both high and low BP. A rise in BP signals the **vasomotor center** to decrease sympathetic and increase parasympathetic stimulation → lower heart rate (via **M2**) and lower cardiac output, normalizing BP. A fall in BP stimulates the sympathetic system → higher heart rate (via **β1**) and higher PVR (via **alpha-1**). The parasympathetic system also has an indirect effect on peripheral vascular resistance: acetylcholine stimulates release of **nitric oxide** in the endothelial layer, causing vasodilation"],
          ["**Hormonal feedback loop**","The **RAAS** system: a signal to the kidney to secrete **renin** → angiotensinogen to angiotensin I → angiotensin I to angiotensin II by **ACE** → vasoconstriction (angiotensin II is a potent vasoconstrictor). Angiotensin II also stimulates **aldosterone** → increased sodium reabsorption and potassium secretion → fluid retention → increased blood volume and cardiac output, restoring BP"]
        ]},
        {t:"figure", slot:"m7-f8", label:"Figure No. 8", caption:"Integration of cardiovascular function.", describes:"A loop diagram. The autonomic feedback loop runs from baroreceptors to the vasomotor center, which drives the parasympathetic and sympathetic autonomic nervous systems, and from there with plus and minus signs to peripheral vascular resistance, heart rate, contractile force and venous tone, which set cardiac output, stroke volume, venous return and blood volume, and so mean arterial pressure. The hormonal feedback loop runs from renal blood flow and pressure to renin, angiotensin and aldosterone, and back to blood volume."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a vasodilator that does not touch autonomic receptors still cause tachycardia? 2. Why does acetylcholine dilate blood vessels that have no parasympathetic nerve supply?", answer:"1. The fall in blood pressure is sensed by the baroreceptors, the vasomotor center increases sympathetic outflow, and β1 stimulation raises heart rate and contractility. 2. It acts on muscarinic receptors on the vascular endothelium, which release nitric oxide (EDRF) and relax the smooth muscle beneath."}
      ]
    },
    {
      id: "m7-s10",
      title: "X. Presynaptic and Postsynaptic Regulation",
      blocks: [
        {t:"head", text:"Presynaptic regulation"},
        {t:"list", items:[
          "**Negative feedback**: for example, **alpha-2** inhibits the release of norepinephrine. Alpha-2 is an example of an ==autoreceptor=="
        ]},
        {t:"table", title:"Autoreceptors vs heteroreceptors", head:["Feature","Autoreceptors","Heteroreceptors"], rows:[
          ["Definition","Presynaptic receptors that respond to the **primary transmitter** released by that nerve ending","Activated by substances from **other nerve terminals** that synapse with the nerve ending"],
          ["Usual effect","Usually **inhibitory**","Varies"],
          ["Exceptions","**β receptors** on noradrenergic fibres and many **cholinergic fibres**, especially somatic motor fibres","–"],
          ["Examples","Alpha-2 on a noradrenergic terminal inhibiting its own NE release","**ACh inhibits NE release** via M2 and M4 activation; **NE inhibits ACh release** via alpha-2 activation, so alpha-2 can be an autoreceptor or a heteroreceptor depending on which transmitter's release it inhibits"]
        ]},
        {t:"list", items:[
          "**Vagal fibres in the myocardium**: nitric oxide (NO) mediates the release of acetylcholine from vagal nerve terminals, and NO is noncholinergic and nonadrenergic.",
          "NO produced in the terminal vagal nerve endings increases the release of ACh and decreases that of norepinephrine, an example of a heteroreceptor effect."
        ]},
        {t:"head", text:"Postsynaptic regulation"},
        {t:"list", items:[
          "**Modulation by the history of activity** at the primary receptor, which up- or downregulates receptor number.",
          "Continuous **agonist** → ==downregulation== of receptor density. Continuous **antagonist** → ==upregulation== and increased sensitivity.",
          "Example: in skeletal muscle the nicotinic receptor is normally restricted to the end plate; **surgical denervation** results in marked proliferation of nicotinic cholinergic receptors.",
          "**Reserpine**: increased sensitivity of smooth muscle and cardiac muscle effectors.",
          "**Clonidine**: upregulation and supersensitivity of the receptor to NE. Because storage of norepinephrine is inhibited, no norepinephrine is released; if the drug is removed there is **rebound hypertension**, as the receptors have become more sensitive.",
          "**Modulation by other associated events**, such as ganglionic transmission.",
          "The slow excitatory effect produced by mediators including acetylcholine and peptides such as substance P on peripheral and central neurons comes mainly from a ==decrease in K⁺ permeability==; the inhibitory effect of opioids comes mainly from an ==increase in K⁺ permeability==.",
          "**Neuromodulation**: another substance enhances the effect of a neurotransmitter, as **neuropeptide Y** enhances the effect of norepinephrine."
        ]},
        {t:"note", label:"AI suggests", text:"The trans attributes the rebound and supersensitivity line to clonidine in one clause and to reserpine in the next. Both are true for different reasons: reserpine depletes vesicular stores, and abrupt withdrawal of clonidine, an alpha-2 agonist, is the classic cause of rebound hypertension because sympathetic outflow returns against upregulated receptors."},
        {t:"head", text:"Basic principles of autonomic pharmacology"},
        {t:"table", title:"Principles", head:["Principle","Meaning in the trans"], rows:[
          ["**Agonists**","Stimulate the receptor, for example stimulating parasympathetic M1, M2 and M3, or sympathetic alpha-1 and alpha-2"],
          ["**Antagonists**","Block the effect of the agonist, including endogenous acetylcholine and norepinephrine"],
          ["**Direct-acting drugs**","Bind the receptor themselves"],
          ["**Indirect-acting drugs**","For norepinephrine: reuptake inhibitors, MAO inhibitors and COMT inhibitors. For acetylcholine: acetylcholinesterase (**AChE**) inhibitors"],
          ["**Receptor selectivity**","Drugs often prefer certain receptor subtypes at therapeutic doses, but selectivity is ==dose-dependent==: at higher doses a drug may affect other subtypes. Norepinephrine has roughly equal affinity for alpha-1, alpha-2, beta-1 and beta-2; **dobutamine** acts mostly on beta-1"],
          ["**Dose-response relationships**","The magnitude of a drug's effect is typically proportional to the dose, up to a maximal effect"]
        ]},
        {t:"note", label:"Links to", text:"PHARM20 M5 Pharmacodynamics supplies the receptor theory behind selectivity, downregulation and rebound; M8 Adrenergic Agents and M9 Cholinergic Agents apply every receptor in this module to actual drugs."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can alpha-2 be both an autoreceptor and a heteroreceptor? 2. Why does denervated skeletal muscle become supersensitive to acetylcholine?", answer:"1. On a noradrenergic terminal it responds to the neuron's own norepinephrine (autoreceptor); on a cholinergic terminal it responds to norepinephrine from a different neuron and inhibits acetylcholine release (heteroreceptor). 2. Loss of the nerve removes the agonist, so nicotinic receptors proliferate beyond the end plate and the muscle responds to far smaller amounts of acetylcholine."}
      ]
    },
    {
      id: "m7-s11",
      title: "XI. Case Studies and Lecture Questions",
      blocks: [
        {t:"head", text:"Case studies"},
        {t:"case", label:"Question", kind:"question", prompt:"Case 1. A 60-year-old is brought to the emergency room after ingesting a large quantity of prazosin tablets, a drug that blocks alpha-1 adrenergic receptors, which mediate the effects of epinephrine and norepinephrine on the blood vessels and urinary bladder. Which symptom is most likely to be seen? a. Reduced heart rate (bradycardia). b. Dilation of blood vessels (vasorelaxation). c. Increased blood pressure. d. Reduction in urinary frequency.", answer:"b. Dilation of blood vessels (vasorelaxation).", rationale:"The alpha-1 receptor is in the blood vessels (vascular smooth muscle). Stimulation of alpha-1 causes vasoconstriction, mydriasis, piloerection, continence and inotropy; blocking it gives the opposite effect, vasodilation."},
        {t:"case", label:"Question", kind:"question", prompt:"Case 2. A 3-year-old child swallowed the contents of two bottles of nasal decongestant whose primary ingredient is a potent alpha adrenoceptor agonist. Which is a sign of alpha receptor activation? a. Bronchodilation. b. Tachycardia. c. Pupillary dilation. d. Renin release from the kidneys. e. Vasodilation of the splanchnic vessels.", answer:"c. Pupillary dilation.", rationale:"Bronchodilation is beta-2; tachycardia is beta-1; pupillary dilation is alpha-1; renin release is beta-1; vasodilation of splanchnic vessels is beta-2."},
        {t:"case", label:"Question", kind:"question", prompt:"Case 3. An elderly man is brought to the ER after ingesting a large quantity of carvedilol tablets, a drug that blocks alpha-1, beta-1 and beta-2 adrenergic receptors. Which symptom would you expect? a. Increased heart rate. b. Reduced heart rate. c. Dilation of pupils (mydriasis). d. Increased BP.", answer:"b. Reduced heart rate.", rationale:"Alpha-1 blocked gives vasodilation instead of vasoconstriction; beta-1 blocked gives bradycardia instead of tachycardia; beta-2 blocked gives bronchoconstriction instead of bronchodilation."},
        {t:"case", label:"Question", kind:"question", prompt:"Case 4. A patient is prescribed a drug that inhibits the reuptake of norepinephrine and serotonin. Considering only its adrenergic effects, what acute cardiovascular effect might be observed? a. Decreased cardiac contractility and increased vagal tone. b. Tachycardia and hypertension. c. Bradycardia and orthostatic hypotension. d. Peripheral vasodilation with no change in heart rate.", answer:"b. Tachycardia and hypertension.", rationale:"Inhibiting reuptake means norepinephrine lasts longer in the synapse, so a lot of it binds all the receptors: alpha-1 vasoconstricts, alpha-2 inhibits, beta-1 gives tachycardia and beta-2 bronchodilates. When the question does not specify alpha or beta, work through both."},
        {t:"head", text:"Questions"},
        {t:"case", label:"Question", kind:"question", prompt:"Question 1. A drug that blocks both alpha and beta adrenergic receptors is administered. Which effect is most likely? a. Mydriasis and urinary retention. b. Bronchodilation and decreased gastrointestinal motility. c. Bradycardia and hypotension. d. Tachycardia and hypertension.", answer:"c. Bradycardia and hypotension.", rationale:"Blocking beta-1 causes bradycardia and blocking alpha-1 vasodilates, lowering blood pressure. Beta-2 blockade would not dilate; beta-3 blockade would not cause urinary stasis. Mydriasis needs an alpha-1 agonist, and here alpha-1 is blocked, so miosis is expected. Bronchodilation would need stimulation, and blocking the sympathetic system should increase GI motility."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 2. Which is the primary transmitter at most sympathetic postganglionic nerve endings? a. Acetylcholine. b. Dopamine. c. Epinephrine. d. Norepinephrine.", answer:"d. Norepinephrine.", rationale:"Sympathetic postganglionic = norepinephrine; parasympathetic = acetylcholine."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 3. A patient has profound hypotension and is in shock. The physician gives a drug that primarily stimulates alpha-1 adrenergic receptors. What is the intended therapeutic effect? a. Decreased peripheral vascular resistance. b. Vasoconstriction and increased blood pressure. c. Increased heart rate and contractility. d. Bronchodilation.", answer:"b. Vasoconstriction and increased blood pressure.", rationale:"Blood pressure can be raised by activating either beta-1 or alpha-1; alpha-1 does it by vasoconstriction."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 4. A drug that selectively stimulates beta-2 adrenergic receptors is prescribed for a patient with asthma. Which therapeutic effect is expected? a. Vasoconstriction. b. Increased gastrointestinal motility. c. Increased heart rate. d. Bronchodilation.", answer:"d. Bronchodilation.", rationale:"Certain beta blockers are contraindicated in asthma because blocking beta-2 causes bronchoconstriction. If a patient with asthma needs a beta blocker, give a cardioselective (beta-1 selective) one."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 5. Which statement best describes the synthesis and breakdown of neurotransmitters in the ANS? a. Acetylcholine is synthesized by choline acetyltransferase and degraded by acetylcholinesterase in the synaptic cleft. b. Norepinephrine is synthesized from tryptophan and degraded primarily by cholinesterase. c. Epinephrine is the primary neurotransmitter released by most postganglionic sympathetic neurons and is degraded by monoamine oxidase only. d. Tyrosine is the precursor for acetylcholine, while choline is the precursor for catecholamines.", answer:"a. Acetylcholine is synthesized by choline acetyltransferase and degraded by acetylcholinesterase in the synaptic cleft.", rationale:"B is wrong because norepinephrine is synthesized from tyrosine, not tryptophan. C is wrong because the transmitter is norepinephrine, not epinephrine. D is wrong because acetylcholine comes from choline."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 6. A patient with glaucoma receives a topical eye drop that acts as a muscarinic agonist. By what mechanism does this drug lower intraocular pressure? a. It increases aqueous humor outflow through the trabecular meshwork. b. It decreases the production of aqueous humor. c. It constricts the capillary blood vessels, reducing blood flow. d. It causes pupillary dilation, which improves fluid drainage.", answer:"a. It increases aqueous humor outflow through the trabecular meshwork.", rationale:"A muscarinic agonist lowers IOP by increasing outflow; if the aim were to decrease production, timolol would be given."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 7. A 60-year-old woman visits an ophthalmologist. Before the eye examination, she is given an eye drop to dilate her pupils. Which receptor is acted upon by the active ingredient? a. β1 adrenergic receptors. b. α1 adrenergic receptors. c. β2 adrenergic receptors. d. Nicotinic receptors.", answer:"b. α1 adrenergic receptors.", rationale:"To dilate the pupils (mydriasis), stimulate alpha-1 on the pupillary dilator muscle."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 8. Mr Green is a 60-year-old man with atherosclerosis and poorly controlled hypertension of `170/110 mmHg`. He takes several antihypertensives including minoxidil, a powerful arteriolar vasodilator that does not act on autonomic receptors. Which effect will be observed if no other drugs are used? a. Tachycardia and increased cardiac contractility. b. Tachycardia and decreased cardiac output. c. Decreased mean arterial pressure and decreased cardiac contractility. d. Decreased mean arterial pressure and increased salt and water excretion by the kidney. e. Bradycardia and decreased cardiac contractility.", answer:"a. Tachycardia and increased cardiac contractility.", rationale:"Minoxidil is a vasodilator, so blood pressure falls; the compensatory mechanism is sympathetic stimulation, giving tachycardia and increased cardiac contractility to restore blood pressure."},
        {t:"head", text:"Review of concepts from the lecturer"},
        {t:"table", title:"Which receptor does what", head:["Question","Receptor"], rows:[
          ["Relaxation of the detrusor muscle so the bladder holds more urine","**β3**"],
          ["Bronchodilation by relaxing bronchial smooth muscle","**β2**"],
          ["Tocolysis (uterine relaxation)","**β2**"],
          ["Tremors","**β2**"],
          ["Hyperglycemia","**β2**"],
          ["Vasodilation in blood vessels of skeletal muscle and liver","**β2**"],
          ["Tachycardia","**β1**, because the heart is β1"],
          ["Mydriasis (pupil dilation)","**α1**"],
          ["Vasoconstriction of vascular smooth muscle","**α1**"]
        ]},
        {t:"list", items:[
          "Just remember: ==β2 = relaxation=="
        ]},
        {t:"note", label:"Source note", text:"The lecturer's closing note: when you study pharmacology, correlate it to simple things and scenarios for retention, because patients do not speak in pharmacology jargon and simple correlations help them understand when and why a drug is prescribed."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does blocking alpha-1 give miosis rather than mydriasis? 2. Why is a cardioselective beta blocker chosen in a patient with asthma?", answer:"1. Mydriasis needs alpha-1 stimulation of the pupillary dilator; with alpha-1 blocked, the unopposed parasympathetic M3 contraction of the circular muscle gives miosis. 2. A beta-1 selective drug spares the beta-2 receptors in bronchial smooth muscle, so bronchoconstriction is avoided at usual doses."}
      ]
    },
    {
      id: "m7-s12",
      title: "XII. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "All preganglionic fibres are cholinergic; sympathetic postganglionic are noradrenergic except sweat glands; all parasympathetic postganglionic are cholinergic.",
          "Sympathetic: short preganglionic, long postganglionic, ganglia near the cord, diffuse effect. Parasympathetic: the reverse, discrete effect.",
          "ACh: CHT (hemicholinium) → ChAT → VAT (vesamicol) → exocytosis (botulinum toxin) → acetylcholinesterase.",
          "NE: tyrosine → DOPA by tyrosine hydroxylase (rate limiting, metyrosine) → dopamine → VMAT (reserpine) → NE by dopamine β-hydroxylase; terminated by NET (cocaine, TCAs), then MAO and COMT to VMA.",
          "M1, M3, M5 are Gq and excitatory; M2 and M4 are Gi and inhibitory. DUMBELSS lists the muscarinic effects.",
          "NN in autonomic ganglia and adrenal medulla; NM at the skeletal neuromuscular junction; both are ligand-gated ion channels.",
          "α1 (Gq) vasoconstriction, mydriasis, prostate contraction, inotropy; α2 (Gi) presynaptic, sympatholytic, clonidine for hypertension.",
          "β1 heart and renin, β2 lungs and smooth muscle relaxation (tremor, hypokalemia, hyperglycemia), β3 bladder detrusor relaxation."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Nervous system and ANS",
    "CNS → brain and spinal cord",
    "PNS → motor and sensory neurons",
    "ANS → sympathetic and parasympathetic, parasympathetic predominates (rest and digest)",
    "Sympathetic → short pre, long post, ganglia near cord, diffuse effect",
    "Parasympathetic → long pre, short post, ganglia near organ, discrete effect",
    "All preganglionic → acetylcholine",
    "Sympathetic postganglionic → norepinephrine, except sweat glands → acetylcholine",
    "Parasympathetic postganglionic → acetylcholine",
    "Adrenal medulla → epinephrine",
    "Somatic motor nerve → acetylcholine at nicotinic receptors",
    "## II. Cholinergic transmission",
    "CHT brings choline in, inhibited by hemicholinium",
    "ChAT makes ACh from choline and acetyl-CoA",
    "VAT loads the vesicle, inhibited by vesamicol",
    "Calcium and VAMP trigger exocytosis, blocked by botulinum toxin",
    "Acetylcholinesterase splits ACh into choline and acetate",
    "Direct agonist binds the receptor, indirect agonist blocks acetylcholinesterase",
    "Hemicholinium or vesamicol → indirect agonist loses effect",
    "## III. Muscarinic receptors",
    "M1, M3, M5 → Gq, IP3 and DAG, excitatory",
    "M2, M4 → Gi, less cAMP, more K⁺ conductance, inhibitory",
    "M1 → neural, CNS, gastric parietal cells, acid secretion",
    "M2 → heart, lower rate and contractility",
    "M3 → glandular, miosis, bronchoconstriction, GI motility, bladder contraction",
    "M3 on endothelium → EDRF and NO → vasodilation",
    "DUMBELSS → diarrhea, urination, miosis, bronchoconstriction, emesis, lacrimation, salivation, sweating",
    "## IV. Nicotinic receptors",
    "NN → autonomic ganglia and adrenal medulla, catecholamine secretion",
    "NM → skeletal neuromuscular junction, end-plate depolarization, contraction",
    "Both are ligand-gated ion channels",
    "## V. Adrenergic transmission",
    "Tyrosine → DOPA by tyrosine hydroxylase, rate limiting, blocked by metyrosine",
    "DOPA → dopamine by DOPA decarboxylase",
    "VMAT loads the vesicle, blocked by reserpine",
    "Dopamine → NE by dopamine β-hydroxylase inside the vesicle",
    "Guanethidine blocks exocytotic release",
    "NET reuptake is the main termination, blocked by cocaine, TCAs, atomoxetine, reboxetine, methylphenidate",
    "MAO inside and COMT outside, final metabolite VMA in urine",
    "TAE → tyramine, amphetamine, ephedrine",
    "Ephedrine is a releasing agent and also a direct agonist",
    "## VI. Alpha receptors",
    "α1 → Gq, IP3 and DAG, calcium, contraction",
    "α1 → vasoconstriction, mydriasis, piloerection, prostate contraction, inotropy",
    "Phenylephrine → α1 agonist, nasal decongestant",
    "α2 → presynaptic, Gi, sympatholytic, inhibits NE release",
    "Clonidine → α2 agonist for hypertension",
    "α2 also → platelet aggregation, inhibits lipolysis, lowers insulin secretion",
    "α1 restores blood pressure, α2 treats hypertension",
    "## VII. Beta receptors",
    "All β → Gs, adenylyl cyclase, cAMP, PKA",
    "β1 → heart and juxtaglomerular cells, renin and RAAS",
    "β1 agonist → raises myocardial oxygen demand, avoid in angina",
    "β2 → lungs, bronchodilation, salbutamol and albuterol",
    "β2 → ritodrine tocolysis, potassium uptake, glycogenolysis, less GI motility",
    "β2 agonist adverse effects → tachycardia, tolerance, tremor, hypokalemia, hyperglycemia",
    "β3 → bladder detrusor relaxation, more capacity, urinary retention risk",
    "Mnemonic → 1 heart, 2 lungs, 3 bladd3r",
    "β-arrestin stops further G protein signaling after GRK phosphorylation",
    "## VIII. Glaucoma and dopamine",
    "Pilocarpine → M3 agonist, miosis, opens trabecular meshwork, more outflow",
    "Timolol → β blocker, less aqueous humor production",
    "D1 and D5 stimulate adenylyl cyclase, D2, D3 and D4 inhibit it",
    "Dopamine low dose `2.5-5` → D1 vasodilation, renal and mesenteric",
    "Dopamine `5-10` → beta effects, positive inotropy",
    "Dopamine very high → alpha-1 vasoconstriction",
    "Norepinephrine preferred over dopamine, less tachycardia",
    "Epinephrine has equal affinity for all receptors",
    "## IX. NANC and integration",
    "NANC → ATP, GABA, 5-HT, dopamine, nitric oxide, neuropeptide Y, VIP, GnRH, substance P, CGRP",
    "Nitric oxide in pelvic nerves → erection",
    "Parasympathetic trophotropic, sympathetic ergotropic",
    "Central integration in midbrain and medulla",
    "Autonomic loop → baroreceptors and vasomotor center set heart rate and resistance",
    "Hormonal loop → renin, angiotensin II, aldosterone, blood volume",
    "## X. Pre and postsynaptic regulation",
    "Autoreceptor responds to the neuron's own transmitter, usually inhibitory",
    "Heteroreceptor responds to another neuron's transmitter",
    "ACh inhibits NE release via M2 and M4, NE inhibits ACh release via α2",
    "Chronic agonist → downregulation, chronic antagonist → upregulation",
    "Denervated skeletal muscle → nicotinic receptors proliferate",
    "Selectivity is dose dependent, dobutamine mostly β1",
    "## Commonly confused",
    "Hemicholinium vs vesamicol → blocks synthesis vs blocks storage",
    "Botulinum vs tetanus toxin → flaccid paralysis vs spasm",
    "M2 vs M3 → heart and slowing vs glands and contraction",
    "NN vs NM → ganglia and medulla vs neuromuscular junction",
    "Metyrosine vs reserpine vs guanethidine → synthesis vs storage vs release",
    "α1 vs α2 → raises blood pressure vs lowers it",
    "β1 vs β2 vs β3 → heart vs lungs vs bladder",
    "Autoreceptor vs heteroreceptor → own transmitter vs another neuron's",
    "Pilocarpine vs timolol → more outflow vs less production"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"The central nervous system consists of the:", lvl:1, opts:["Brain and cranial nerves", "Spinal cord and ganglia", "Motor and sensory neurons", "Brain and spinal cord"], a:3, r:"CNS = brain and spinal cord. (Sec. I)"},
      {q:"The peripheral nervous system is divided into:", lvl:1, opts:["Brain and the spinal cord", "Alpha and beta nerve fibres", "Ganglia and nerve plexuses", "Motor and sensory neurons"], a:3, r:"The PNS divides into motor and sensory neurons. (Sec. I)"},
      {q:"Which division predominates in the body at rest?", lvl:1, opts:["Sympathetic division", "Somatic division", "Parasympathetic", "Enteric division"], a:2, r:"The predominant system is the parasympathetic, rest and digest. (Sec. I)"},
      {q:"Which describes the sympathetic preganglionic neuron?", lvl:1, opts:["Long and myelinated", "Short and unmyelinated", "Short and myelinated", "Long and unmyelinated"], a:2, r:"Sympathetic: short myelinated preganglionic, long unmyelinated postganglionic. (Sec. I)"},
      {q:"Parasympathetic ganglia are located:", lvl:1, opts:["Close to the spinal cord", "Within the adrenal medulla", "Close to the effector organ", "In the dorsal root ganglion"], a:2, r:"Parasympathetic ganglia lie close to the effector organ. (Sec. I)"},
      {q:"The magnitude of the postganglionic sympathetic effect is:", lvl:1, opts:["Discrete", "Absent", "Purely local", "Diffuse"], a:3, r:"Sympathetic effect is diffuse; parasympathetic is discrete. (Sec. I)"},
      {q:"Which neurotransmitter is released by all preganglionic neurons?", lvl:1, opts:["Norepinephrine", "Dopamine", "Epinephrine", "Acetylcholine"], a:3, r:"All preganglionic neurons of both divisions release acetylcholine. (Sec. I)"},
      {q:"Which sympathetic postganglionic target receives acetylcholine?", lvl:1, opts:["Sweat glands", "Renal vasculature", "Heart", "Pupillary dilator"], a:0, r:"Sweat glands are the exception: their sympathetic fibres are cholinergic. (Sec. I)"},
      {q:"Epinephrine is secreted by the:", lvl:1, opts:["Adrenal medulla", "Adrenal cortex", "Sympathetic ganglia", "Pituitary gland"], a:0, r:"Epinephrine is secreted by the adrenal medulla. (Sec. I)"},
      {q:"Choline enters the nerve terminal by a transporter that is:", lvl:1, opts:["Sodium-dependent", "Calcium-dependent", "Potassium-dependent", "ATP-independent"], a:0, r:"CHT is a sodium-dependent choline transporter. (Sec. II)"},
      {q:"Which drug inhibits the choline transporter?", lvl:1, opts:["Vesamicol", "Botulinum toxin", "Hemicholinium", "Reserpine"], a:2, r:"Hemicholinium inhibits CHT and blocks ACh synthesis. (Sec. II)"},
      {q:"Which enzyme synthesizes acetylcholine?", lvl:1, opts:["Acetylcholinesterase", "Dopamine beta-hydroxylase", "Tyrosine hydroxylase enzyme", "Choline acetyltransferase"], a:3, r:"ChAT makes ACh from choline and acetyl-CoA. (Sec. II)"},
      {q:"Vesamicol inhibits which step?", lvl:1, opts:["Entry of choline into the cytoplasm", "Entry of acetylcholine into the vesicle", "Release of acetylcholine by exocytosis", "Breakdown of acetylcholine in the cleft"], a:1, r:"Vesamicol inhibits VAT, so acetylcholine is not stored. (Sec. II)"},
      {q:"Besides acetylcholine, what is stored in the cholinergic vesicle?", lvl:1, opts:["Norepinephrine and dopamine", "Serotonin and GABA", "Calcium and sodium", "ATP and peptides"], a:3, r:"Peptides, ATP and proteoglycan are also stored. (Sec. II)"},
      {q:"Which ion triggers exocytosis at the nerve terminal?", lvl:1, opts:["Sodium", "Potassium", "Calcium", "Chloride"], a:2, r:"Voltage-sensitive calcium channels open and calcium influx triggers exocytosis. (Sec. II)"},
      {q:"Calcium binds which protein to release acetylcholine?", lvl:1, opts:["ChAT", "CHT", "NET", "VAMP"], a:3, r:"Calcium binds the vesicle-associated membrane protein, or fusion protein. (Sec. II)"},
      {q:"Botulinum toxin blocks which step?", lvl:1, opts:["Release of acetylcholine", "Synthesis of acetylcholine", "Storage of acetylcholine", "Breakdown of acetylcholine"], a:0, r:"Botulinum toxin inhibits acetylcholine release. (Sec. II)"},
      {q:"Acetylcholine is degraded into:", lvl:1, opts:["Choline and acetyl-CoA", "Tyrosine and acetate", "VMA and choline", "Choline and acetate"], a:3, r:"Acetylcholinesterase splits ACh into choline and acetate. (Sec. II)"},
      {q:"Why does botulinum toxin cause muscle relaxation?", lvl:2, opts:["The nicotinic receptors are destroyed", "Muscle sodium channels are blocked", "Acetylcholinesterase has been inhibited", "Acetylcholine cannot reach the receptors"], a:3, r:"Without ACh release, nicotinic receptors are not stimulated, so there is no sodium influx or contraction. (Sec. II)"},
      {q:"An indirect cholinomimetic works by:", lvl:2, opts:["Binding the muscarinic receptor", "Blocking the choline transporter", "Releasing stored acetylcholine", "Inhibiting acetylcholinesterase"], a:3, r:"Inhibiting acetylcholinesterase prolongs the effect of acetylcholine. (Sec. II)"},
      {q:"Which muscarinic receptors are Gq-coupled and excitatory?", lvl:1, opts:["M1, M3 and M5", "M2 and M4 only", "M1 and M2 only", "M4 and M5 only"], a:0, r:"M1, M3 and M5 are stimulatory and activate IP3 and DAG. (Sec. III)"},
      {q:"M2 and M4 act by:", lvl:1, opts:["Inhibiting adenylyl cyclase", "Activating phospholipase C", "Opening calcium channels", "Activating protein kinase C"], a:0, r:"M2 and M4 are Gi-coupled: they inhibit adenylyl cyclase and lower cAMP. (Sec. III)"},
      {q:"M2 and M4 cause hyperpolarization by increasing conductance of which ion?", lvl:1, opts:["Sodium", "Calcium", "Chloride", "Potassium"], a:3, r:"They increase potassium conductance. (Sec. III)"},
      {q:"Which receptor is found in gastric parietal cells?", lvl:1, opts:["M2", "M1", "M3", "M4"], a:1, r:"M1 is neural, CNS and gastric parietal; vagal stimulation gives acid secretion. (Sec. III)"},
      {q:"Which muscarinic receptor is cardiac?", lvl:1, opts:["M1", "M3", "M2", "M5"], a:2, r:"M2 is cardiac and decreases heart rate and contractility. (Sec. III)"},
      {q:"Loss of cholinergic neurotransmission in the CNS is linked to:", lvl:1, opts:["Dementia and Alzheimer's", "Parkinson's disease", "Epilepsy", "Schizophrenia"], a:0, r:"The trans links loss of cholinergic neurotransmission to dementia and Alzheimer's. (Sec. III)"},
      {q:"M3 stimulation in the eye causes:", lvl:1, opts:["Mydriasis", "Miosis", "Lens opacity", "Scleral injection"], a:1, r:"Contraction of the ciliary muscle and iris circular muscle gives miosis. (Sec. III)"},
      {q:"M3 stimulation in the blood vessel causes dilation through:", lvl:2, opts:["Direct smooth muscle relaxation", "EDRF and nitric oxide", "Beta-2 receptor activation", "Inhibition of adenylyl cyclase"], a:1, r:"Blood vessel dilation is through EDRF and NO; contraction occurs at high dose by direct effect. (Sec. III)"},
      {q:"In DUMBELSS, the E stands for:", lvl:1, opts:["Erection", "Excitation", "Eructation", "Emesis"], a:3, r:"E is emesis, from stimulating the brain's vomiting center. (Sec. III)"},
      {q:"Sweating occurs because acetylcholine binds which receptor?", lvl:1, opts:["M2 on sweat glands", "NN on sweat glands", "M3 on sweat glands", "Alpha-1 on sweat glands"], a:2, r:"ACh binds M3 receptors of sweat glands. (Sec. III)"},
      {q:"NN receptors are present in the:", lvl:1, opts:["Skeletal neuromuscular junction only", "Cardiac muscle and conducting tissue", "Vascular smooth muscle of arterioles", "Autonomic ganglia and adrenal medulla"], a:3, r:"NN sits in autonomic ganglia and the adrenal medulla. (Sec. IV)"},
      {q:"NM receptors are present at the:", lvl:1, opts:["Autonomic ganglia of both divisions", "Adrenal medullary chromaffin cells", "Gastric parietal cells of the stomach", "Skeletal neuromuscular junction"], a:3, r:"NM is postjunctional at the skeletal neuromuscular junction. (Sec. IV)"},
      {q:"Both nicotinic receptors are:", lvl:1, opts:["G protein-coupled receptors", "Nuclear receptors", "Ligand-gated ion channels", "Enzyme-linked receptors"], a:2, r:"Both are ligand-gated ion channels; binding causes depolarization. (Sec. IV)"},
      {q:"The main neurotransmitter of adrenergic transmission is:", lvl:1, opts:["Acetylcholine", "Dopamine", "Norepinephrine", "Serotonin"], a:2, r:"Norepinephrine is the main transmitter of the sympathetic system. (Sec. V)"},
      {q:"The rate-limiting step of norepinephrine synthesis is:", lvl:1, opts:["DOPA to dopamine", "Tyrosine to DOPA", "Dopamine to norepinephrine", "Norepinephrine to epinephrine"], a:1, r:"Tyrosine to DOPA by tyrosine hydroxylase is rate limiting. (Sec. V)"},
      {q:"Which drug inhibits tyrosine hydroxylase?", lvl:1, opts:["Reserpine", "Guanethidine", "Metyrosine", "Cocaine"], a:2, r:"Metyrosine inhibits tyrosine hydroxylase. (Sec. V)"},
      {q:"Reserpine blocks which transporter?", lvl:1, opts:["VMAT", "NET", "CHT", "VAT"], a:0, r:"Reserpine blocks the vesicular monoamine transporter. (Sec. V)"},
      {q:"Dopamine is converted to norepinephrine by:", lvl:1, opts:["Dopamine β-hydroxylase", "DOPA decarboxylase", "Tyrosine hydroxylase", "COMT"], a:0, r:"Dopamine β-hydroxylase acts inside the vesicle. (Sec. V)"},
      {q:"Guanethidine acts by:", lvl:2, opts:["Blocking exocytotic release of NE", "Blocking the synthesis of NE", "Blocking reuptake of NE by NET", "Inhibiting MAO in the terminal"], a:0, r:"Guanethidine blocks the exocytotic release of stored NE. (Sec. V)"},
      {q:"The main route of termination of norepinephrine action is:", lvl:1, opts:["COMT metabolism", "MAO metabolism", "NET reuptake", "Renal excretion"], a:2, r:"Reuptake via NET is fast and efficient; MAO and COMT are secondary. (Sec. V)"},
      {q:"The final urinary metabolite of norepinephrine is:", lvl:1, opts:["Homovanillic acid", "Hydroxyindoleacetic acid", "Metanephrine sulfate", "Vanillylmandelic acid"], a:3, r:"All routes end as VMA in urine. (Sec. V)"},
      {q:"Which drug blocks NET and DAT and is used for ADHD?", lvl:1, opts:["Atomoxetine", "Reboxetine", "Cocaine", "Methylphenidate"], a:3, r:"Methylphenidate blocks both NET and DAT; atomoxetine is NET selective. (Sec. V)"},
      {q:"Tyramine and amphetamine raise NE by:", lvl:2, opts:["Displacing NE from storage vesicles", "Binding adrenergic receptors directly", "Inhibiting MAO irreversibly", "Blocking dopamine β-hydroxylase"], a:0, r:"They are NET substrates that displace NE from vesicles and increase its release. (Sec. V)"},
      {q:"Which drug in TAE also acts as a direct agonist?", lvl:1, opts:["Tyramine", "Amphetamine", "Ephedrine", "Cocaine"], a:2, r:"Ephedrine is a releasing agent and also a direct agonist. (Sec. V)"},
      {q:"Alpha-1 receptors signal through which G protein?", lvl:1, opts:["Gs", "Gi", "Gq", "G12"], a:2, r:"Alpha-1 is Gq-coupled: IP3 and DAG, raising calcium. (Sec. VI)"},
      {q:"Alpha-1 activation in vascular smooth muscle causes:", lvl:1, opts:["Vasodilation", "Vasoconstriction", "No change", "Reflex bradycardia only"], a:1, r:"Contraction gives vasoconstriction and raises peripheral vascular resistance. (Sec. VI)"},
      {q:"Phenylephrine relieves nasal congestion because it:", lvl:2, opts:["Dilates the vessels of the nasal mucosa", "Blocks histamine receptors in the nose", "Constricts nasal vascular smooth muscle", "Thins the secretions of the nasal glands"], a:2, r:"It is an alpha-1 agonist and constricts nasal vascular smooth muscle. (Sec. VI)"},
      {q:"Alpha-1 in the pupillary dilator muscle causes:", lvl:1, opts:["Mydriasis", "Miosis", "Accommodation", "Ptosis"], a:0, r:"Contraction of the dilator gives mydriasis. (Sec. VI)"},
      {q:"Alpha-1 in the prostate causes:", lvl:1, opts:["Relaxation and incontinence", "Glandular secretion only", "Contraction and ejaculation", "Capsular dilation"], a:2, r:"Contraction and ejaculation, promoting urinary continence or contributing to obstruction. (Sec. VI)"},
      {q:"Alpha-2 receptors are located mostly:", lvl:1, opts:["Postsynaptically", "Intracellularly", "Presynaptically", "On the nuclear membrane"], a:2, r:"Most receptors are postsynaptic; alpha-2 is mostly presynaptic. (Sec. VI)"},
      {q:"Alpha-2 receptors are described as:", lvl:1, opts:["Sympathomimetic", "Cholinomimetic", "Cholinolytic", "Sympatholytic"], a:3, r:"They inhibit the release of norepinephrine, a sympatholytic effect. (Sec. VI)"},
      {q:"Clonidine lowers blood pressure by:", lvl:2, opts:["Inhibiting norepinephrine release", "Blocking the alpha-1 receptors", "Blocking the beta-1 receptors", "Dilating the vessels directly"], a:0, r:"Clonidine is an alpha-2 agonist that reduces NE release. (Sec. VI)"},
      {q:"Alpha-2 receptors in platelets cause:", lvl:1, opts:["Aggregation", "Inhibition of aggregation", "Lysis", "No effect"], a:0, r:"Table No. 5 lists platelets and aggregation. (Sec. VI)"},
      {q:"Alpha-2 receptors in fat cells:", lvl:1, opts:["Activate lipolysis", "Inhibit lipolysis", "Promote glycogenolysis", "Raise glucose uptake"], a:1, r:"Fat cells: inhibits lipolysis. (Sec. VI)"},
      {q:"Alpha-2 in pancreatic beta cells:", lvl:1, opts:["Raises insulin secretion", "Raises glucagon only", "Has no effect", "Lowers insulin secretion"], a:3, r:"The Batch 2028 box notes alpha-2 lowers insulin secretion. (Sec. VI)"},
      {q:"All beta receptors are coupled to:", lvl:1, opts:["Gs", "Gq", "Gi", "G12"], a:0, r:"All β receptors use Gs: adenylyl cyclase, cAMP and PKA. (Sec. VII)"},
      {q:"Beta-1 receptors are found in the heart and:", lvl:1, opts:["Juxtaglomerular cells", "Bronchial smooth muscle", "Bladder detrusor", "Liver"], a:0, r:"Beta-1 sits in the heart and the JG cells of the kidney. (Sec. VII)"},
      {q:"Beta-1 stimulation of JG cells causes:", lvl:1, opts:["Aldosterone secretion directly", "Sodium excretion", "Renin secretion", "Potassium retention"], a:2, r:"Renin secretion activates RAAS. (Sec. VII)"},
      {q:"Why should a beta-1 agonist be avoided in angina?", lvl:2, opts:["It lowers coronary perfusion pressure directly", "It raises myocardial oxygen demand", "It causes coronary spasm", "It blocks collateral flow"], a:1, r:"Angina comes from increased demand with decreased supply; beta-1 agonists raise demand. (Sec. VII)"},
      {q:"Which beta-2 agonist is used as a tocolytic?", lvl:1, opts:["Salbutamol", "Dobutamine", "Ritodrine", "Timolol"], a:2, r:"Ritodrine relaxes the uterus in premature labour. (Sec. VII)"},
      {q:"Beta-2 stimulation in skeletal muscle causes:", lvl:1, opts:["Potassium uptake", "Potassium release", "Sodium loss", "Calcium release"], a:0, r:"Beta-2 promotes skeletal muscle potassium uptake, leading to hypokalemia. (Sec. VII)"},
      {q:"Beta-2 stimulation in the liver causes:", lvl:1, opts:["Glycogenesis", "Glycogenolysis", "Ketogenesis", "Gluconeogenesis only"], a:1, r:"Beta-2 activates glycogenolysis, raising blood sugar. (Sec. VII)"},
      {q:"Which is an adverse effect of salbutamol in the trans?", lvl:1, opts:["Bradycardia", "Tremor", "Hyperkalemia", "Hypoglycemia"], a:1, r:"Beta-2 agonist adverse effects: tachycardia, tolerance, tremor, hypokalemia, hyperglycemia. (Sec. VII)"},
      {q:"Beta-2 receptors affect GI motility by:", lvl:1, opts:["Increasing it", "Decreasing it", "Leaving it unchanged", "Causing spasm"], a:1, r:"Beta-2 receptors decrease GI tract motility. (Sec. VII)"},
      {q:"Beta-3 stimulation in the bladder:", lvl:1, opts:["Contracts the detrusor muscle", "Contracts the sphincter only", "Has no urinary effect", "Relaxes the detrusor muscle"], a:3, r:"Beta-3 relaxes the detrusor and increases bladder capacity. (Sec. VII)"},
      {q:"Beta-3 receptors in fat cells:", lvl:1, opts:["Inhibit lipolysis", "Promote glycogenolysis", "Activate lipolysis", "Promote potassium uptake"], a:2, r:"Table No. 6 lists fat cells and activation of lipolysis. (Sec. VII)"},
      {q:"β-arrestin binds the receptor after it has been:", lvl:2, opts:["Blocked by a competitive antagonist", "Internalized by clathrin endocytosis", "Activated and phosphorylated by GRK", "Coupled to Gq and then uncoupled"], a:2, r:"β-arrestin binds activated, GRK-phosphorylated GPCRs and stops further G protein signaling. (Sec. VII)"},
      {q:"Pilocarpine lowers intraocular pressure by:", lvl:1, opts:["Decreasing aqueous humor production", "Constricting ocular capillaries", "Dilating the pupil", "Increasing aqueous humor outflow"], a:3, r:"M3 stimulation opens the trabecular meshwork and increases drainage. (Sec. VIII)"},
      {q:"Timolol lowers intraocular pressure by:", lvl:1, opts:["Increasing outflow through the meshwork", "Decreasing aqueous humor production", "Causing miosis", "Blocking muscarinic receptors"], a:1, r:"Blocking beta receptors reduces aqueous humor formation. (Sec. VIII)"},
      {q:"Which dopamine receptors stimulate adenylyl cyclase?", lvl:1, opts:["D1 and D5", "D2 and D3", "D3 and D4", "D2 and D4"], a:0, r:"D1 and D5 stimulate; D2, D3 and D4 inhibit adenylyl cyclase. (Sec. VIII)"},
      {q:"At low doses, dopamine acts mainly on which receptor?", lvl:1, opts:["Beta-1", "Alpha-1", "Beta-2", "D1"], a:3, r:"At `2.5-5` it stimulates vascular D1 receptors, giving vasodilation. (Sec. VIII)"},
      {q:"At very high doses, dopamine causes:", lvl:2, opts:["Vasodilation via D1", "Bradycardia via M2", "Vasoconstriction via alpha-1", "Bronchodilation via beta-2"], a:2, r:"Beta receptors saturate and vascular alpha-1 receptors are activated. (Sec. VIII)"},
      {q:"Why is norepinephrine now preferred over dopamine as a vasopressor?", lvl:2, opts:["It is cheaper and more widely available", "It acts only on the beta receptors", "Less tachycardia with stronger vasoconstriction", "It does not need a central line to run"], a:2, r:"Dopamine must pass through β1 effects that cause tachycardia; NE gives stronger vasoconstriction with less rise in heart rate. (Sec. VIII)"},
      {q:"Why is epinephrine not the first choice to restore blood pressure in shock?", lvl:2, opts:["It has no vasoconstrictor action", "It is destroyed by COMT instantly", "It has equal affinity for all receptors", "It only acts on D1 receptors"], a:2, r:"Equal affinity for all receptors means many are activated, with many adverse effects. (Sec. VIII)"},
      {q:"Which NANC transmitter mediates erection?", lvl:1, opts:["ATP", "Substance P", "Neuropeptide Y", "Nitric oxide"], a:3, r:"Nitric oxide in pelvic nerves mediates erection. (Sec. IX)"},
      {q:"Neuropeptide Y in postganglionic sympathetic neurons:", lvl:2, opts:["Blocks the noradrenaline receptors on vessels", "Causes bronchodilation in airway muscle", "Mediates the peristaltic reflex in the gut", "Facilitates the constrictor action of noradrenaline"], a:3, r:"It facilitates the constrictor action of noradrenaline and inhibits its release. (Sec. IX)"},
      {q:"Vasoactive intestinal peptide is a cotransmitter with:", lvl:1, opts:["Norepinephrine", "Acetylcholine", "Dopamine", "Serotonin"], a:1, r:"VIP is a cotransmitter with acetylcholine; it causes vasodilation and bronchodilation. (Sec. IX)"},
      {q:"Which NANC transmitters mediate the peristaltic reflex?", lvl:1, opts:["ATP and substance P", "Nitric oxide and VIP", "GABA and 5-hydroxytryptamine", "Dopamine and CGRP"], a:2, r:"GABA and 5-HT in enteric neurons mediate the peristaltic reflex. (Sec. IX)"},
      {q:"The parasympathetic system is described as:", lvl:1, opts:["Trophotropic", "Ergotropic", "Chronotropic", "Dromotropic"], a:0, r:"Parasympathetic is trophotropic (rest and digest); sympathetic is ergotropic. (Sec. IX)"},
      {q:"Central integration of autonomic activity occurs in the:", lvl:1, opts:["Cerebellar vermis", "Basal ganglia", "Midbrain and medulla", "Thalamic nuclei"], a:2, r:"Central integration is in the midbrain and medulla, with the endocrine system. (Sec. IX)"},
      {q:"A rise in blood pressure causes the vasomotor center to:", lvl:2, opts:["Increase sympathetic and decrease parasympathetic output", "Decrease sympathetic and increase parasympathetic output", "Increase both outputs", "Decrease both outputs"], a:1, r:"The autonomic loop lowers heart rate via M2 and lowers cardiac output to normalize BP. (Sec. IX)"},
      {q:"Which enzyme converts angiotensin I to angiotensin II?", lvl:1, opts:["Renin", "Aldosterone synthase", "COMT", "Angiotensin converting enzyme"], a:3, r:"ACE converts angiotensin I to angiotensin II, a potent vasoconstrictor. (Sec. IX)"},
      {q:"Aldosterone causes:", lvl:1, opts:["Sodium secretion and potassium reabsorption", "Water loss and sodium loss", "Potassium reabsorption only", "Sodium reabsorption and potassium secretion"], a:3, r:"Aldosterone increases sodium reabsorption and potassium secretion. (Sec. IX)"},
      {q:"An autoreceptor responds to:", lvl:1, opts:["A transmitter from a different neuron", "Circulating hormones only", "The transmitter released by its own nerve ending", "Only nitric oxide"], a:2, r:"Autoreceptors respond to the primary transmitter released by that nerve ending. (Sec. X)"},
      {q:"Autoreceptors are usually:", lvl:1, opts:["Excitatory", "Silent", "Inhibitory", "Enzyme-linked"], a:2, r:"They are usually inhibitory, except β receptors on noradrenergic fibres and many cholinergic fibres. (Sec. X)"},
      {q:"Acetylcholine inhibits norepinephrine release through which receptors?", lvl:2, opts:["M1 and M3", "NN and NM", "M2 and M4", "Alpha-1 and beta-1"], a:2, r:"ACh inhibits NE release via M2 and M4 activation, a heteroreceptor effect. (Sec. X)"},
      {q:"Continuous agonist exposure leads to:", lvl:1, opts:["Downregulation of receptor density", "Upregulation of receptor density", "No change in receptors", "Receptor mutation"], a:0, r:"Agonist gives downregulation; antagonist gives upregulation and sensitivity. (Sec. X)"},
      {q:"Surgical denervation of skeletal muscle leads to:", lvl:2, opts:["Loss of all nicotinic receptors", "Conversion to muscarinic receptors", "Permanent depolarization", "Proliferation of nicotinic receptors"], a:3, r:"Nicotinic receptors spread beyond the end plate after denervation. (Sec. X)"},
      {q:"The slow excitatory effect of acetylcholine and substance P on neurons is due to:", lvl:2, opts:["Decreased potassium permeability", "Increased potassium permeability", "Increased chloride permeability", "Decreased sodium permeability"], a:0, r:"It results mainly from a decrease in K⁺ permeability; opioid inhibition comes from an increase. (Sec. X)"},
      {q:"Which drug acts mostly on beta-1 receptors?", lvl:1, opts:["Norepinephrine", "Epinephrine", "Clonidine", "Dobutamine"], a:3, r:"Dobutamine has affinity mostly for beta-1; norepinephrine has roughly equal affinity for several. (Sec. X)"},
      {q:"Receptor selectivity of autonomic drugs is:", lvl:2, opts:["Dose-dependent", "Absolute at all doses", "Independent of concentration", "Determined only by the route"], a:0, r:"Selectivity is often dose-dependent; at higher doses other subtypes are affected. (Sec. X)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A 60-year-old overdoses on prazosin, an alpha-1 blocker. Which finding is expected?", lvl:3, opts:["Vasodilation and hypotension", "Vasoconstriction and hypertension", "Bradycardia with normal blood pressure", "Reduced urinary frequency"], a:0, r:"Blocking alpha-1 reverses vasoconstriction, so blood vessels dilate. (Sec. XI, Case 1)"},
      {q:"A 3-year-old swallows a nasal decongestant containing a potent alpha agonist. Which sign of alpha activation appears?", lvl:3, opts:["Bronchodilation", "Renin release", "Pupillary dilation", "Splanchnic vasodilation"], a:2, r:"Pupillary dilation is alpha-1; bronchodilation, renin release and splanchnic vasodilation are beta. (Sec. XI, Case 2)"},
      {q:"An elderly man overdoses on carvedilol, which blocks alpha-1, beta-1 and beta-2. Which finding is expected?", lvl:3, opts:["Increased heart rate", "Mydriasis", "Reduced heart rate", "Increased blood pressure"], a:2, r:"Beta-1 blockade gives bradycardia; alpha-1 blockade gives vasodilation. (Sec. XI, Case 3)"},
      {q:"A patient is started on a drug that inhibits reuptake of norepinephrine and serotonin. Which acute cardiovascular effect is expected?", lvl:3, opts:["Bradycardia and orthostatic hypotension", "Decreased contractility and increased vagal tone", "Vasodilation with no heart rate change", "Tachycardia and hypertension"], a:3, r:"Blocking reuptake leaves more NE in the synapse to act at alpha-1 and beta-1. (Sec. XI, Case 4)"},
      {q:"A patient in septic shock is started on a drug that stimulates alpha-1 receptors. What is the intended effect?", lvl:3, opts:["Vasoconstriction and increased blood pressure", "Decreased peripheral vascular resistance", "Increased heart rate and contractility", "Bronchodilation"], a:0, r:"Alpha-1 agonists raise blood pressure by vasoconstriction. (Sec. XI, Question 3)"},
      {q:"A patient with asthma is prescribed a selective beta-2 agonist. Which effect is intended?", lvl:3, opts:["Vasoconstriction", "Increased GI motility", "Increased heart rate", "Bronchodilation"], a:3, r:"Beta-2 relaxes bronchial smooth muscle. (Sec. XI, Question 4)"},
      {q:"A patient with asthma also needs a beta blocker for hypertension. Which choice is safest?", lvl:3, opts:["A nonselective beta blocker", "A beta-2 selective blocker", "An alpha and beta blocker", "A cardioselective beta-1 blocker"], a:3, r:"Blocking beta-2 causes bronchoconstriction, so a beta-1 selective blocker is given. (Sec. XI, Question 4)"},
      {q:"A woman is given an eye drop to dilate the pupils before examination. Which receptor does the active ingredient act on?", lvl:3, opts:["Alpha-1 adrenergic", "Beta-1 adrenergic", "Beta-2 adrenergic", "Nicotinic"], a:0, r:"Mydriasis needs alpha-1 stimulation of the pupillary dilator muscle. (Sec. XI, Question 7)"},
      {q:"A patient with glaucoma is given a muscarinic agonist eye drop. How does it lower intraocular pressure?", lvl:3, opts:["Decreases the production of aqueous humor", "Increases outflow through the meshwork", "Constricts the ocular capillary vessels", "Dilates the pupil to improve the drainage"], a:1, r:"Pilocarpine contracts the ciliary muscle, opening the trabecular meshwork. (Sec. XI, Question 6)"},
      {q:"A hypertensive man is given minoxidil, a direct arteriolar vasodilator with no autonomic action. What happens next?", lvl:3, opts:["Bradycardia and decreased contractility", "Tachycardia and decreased cardiac output", "Increased salt and water excretion", "Tachycardia and increased contractility"], a:3, r:"The fall in blood pressure triggers reflex sympathetic stimulation. (Sec. XI, Question 8)"},
      {q:"A farmer sprayed with an organophosphate has pinpoint pupils, drooling, wheezing and diarrhea. Which mnemonic fits?", lvl:3, opts:["DUMBELSS from excess muscarinic stimulation", "TAE from excess norepinephrine release", "RAAS from renin release", "Beta-2 effects from a releasing agent"], a:0, r:"Excess acetylcholine at muscarinic receptors gives diarrhea, urination, miosis, bronchoconstriction, emesis, lacrimation, salivation and sweating. (Sec. III)"},
      {q:"A man on an MAO inhibitor eats aged cheese and becomes acutely hypertensive. Which agent is responsible?", lvl:3, opts:["Tyrosine blocking tyrosine hydroxylase", "Serotonin acting on D1 receptors", "Tyramine displacing stored norepinephrine", "Histamine acting on H1 receptors"], a:2, r:"Tyramine is a NET substrate that displaces NE from vesicles; MAO would normally destroy it. (Sec. V)"},
      {q:"A patient on long-term clonidine stops it abruptly and develops a hypertensive crisis. Why?", lvl:3, opts:["The drug permanently destroyed the alpha-2 receptors", "Beta-1 receptors in the heart were downregulated", "Renin secretion by the kidney was permanently lost", "Receptors upregulated and now supersensitive to NE"], a:3, r:"Chronic suppression of NE release upregulates the receptors; withdrawal gives rebound hypertension. (Sec. X)"},
      {q:"An asthmatic on frequent salbutamol nebulization has a potassium of `3.0 mmol/L`. Why?", lvl:3, opts:["Beta-2 increases renal potassium loss directly", "Beta-2 drives potassium into skeletal muscle", "Beta-1 blocks aldosterone", "Alpha-1 shifts potassium out of cells"], a:1, r:"Beta-2 promotes skeletal muscle potassium uptake, so serum potassium falls. (Sec. VII)"},
      {q:"A patient in dengue shock is given dopamine at a low rate to improve urine output. Which receptor is targeted?", lvl:3, opts:["Beta-1 receptors in the heart", "Vascular D1 receptors in the renal bed", "Alpha-1 receptors in the systemic vessels", "Beta-2 receptors in skeletal muscle"], a:1, r:"Low-dose dopamine stimulates vascular D1 receptors, especially renal, mesenteric and coronary beds. (Sec. VIII)"},
      {q:"A patient with a pheochromocytoma has episodic hypertension and palpitations. Which cells are responsible?", lvl:3, opts:["Chromaffin cells of the adrenal medulla", "Juxtaglomerular cells of the kidney", "Parietal cells of the stomach", "Endothelial cells of the aorta"], a:0, r:"The adrenal medulla secretes epinephrine and norepinephrine under NN stimulation. (Sec. I, IV)"},
      {q:"A man with benign prostatic hyperplasia has difficulty voiding and is given an alpha-1 blocker. Why does it help?", lvl:3, opts:["It contracts the detrusor muscle", "It relaxes prostatic smooth muscle", "It blocks muscarinic receptors in the bladder", "It increases renin secretion"], a:1, r:"Alpha-1 contracts prostate smooth muscle and may contribute to obstruction, so blocking it relieves the obstruction. (Sec. VI)"},
      {q:"A woman in premature labour is given ritodrine. Which receptor is being stimulated?", lvl:3, opts:["Beta-1", "Alpha-1", "Beta-2", "M3"], a:2, r:"Ritodrine is a beta-2 agonist used as a tocolytic, relaxing the uterus. (Sec. VII)"},
      {q:"A patient with an overactive bladder is given a drug that relaxes the detrusor muscle. Which receptor is stimulated?", lvl:3, opts:["Beta-2", "Beta-3", "M3", "Alpha-1"], a:1, r:"Beta-3 relaxes the detrusor and increases bladder capacity. (Sec. VII)"},
      {q:"A patient taking a drug for hypertension develops depression and nasal stuffiness, and tests show depleted catecholamine stores. Which drug is it?", lvl:3, opts:["Guanethidine", "Metyrosine", "Reserpine", "Cocaine"], a:2, r:"Reserpine blocks VMAT, so catecholamines cannot be stored and stores are depleted. (Sec. V)"},
      {q:"A patient is given an acetylcholinesterase inhibitor but has also been given hemicholinium. Why is the response poor?", lvl:3, opts:["No acetylcholine is being synthesized to preserve", "The receptors have been destroyed", "The enzyme is already saturated", "Acetylcholine is being released too fast"], a:0, r:"Indirect agonists only prolong acetylcholine that has been released; hemicholinium blocks its synthesis. (Sec. II)"},
      {q:"A child with botulism has descending flaccid paralysis. Which step is blocked?", lvl:3, opts:["Exocytotic release of acetylcholine", "Synthesis of acetylcholine by ChAT", "Uptake of choline by CHT", "Breakdown by acetylcholinesterase"], a:0, r:"Botulinum toxin blocks acetylcholine release, so the muscle cannot contract. (Sec. II)"},
      {q:"A patient's pupils are constricted after a muscarinic agonist. Which muscle contracted?", lvl:3, opts:["Iris radial (dilator) muscle", "Levator palpebrae", "Iris circular (sphincter) muscle", "Lateral rectus"], a:2, r:"M3 contracts the ciliary muscle and iris circular muscle, giving miosis. (Sec. III)"},
      {q:"A patient on a nonselective beta blocker for hypertension develops cold hands and wheeze. Which receptor blockade explains the wheeze?", lvl:3, opts:["Beta-2 in bronchial smooth muscle", "Beta-1 in the cardiac conducting tissue", "Alpha-1 in the peripheral vessels", "M3 in the airway glands and muscle"], a:0, r:"Blocking beta-2 removes bronchodilation and allows bronchoconstriction. (Sec. VII, XI)"},
      {q:"A patient is given a drug that blocks both alpha and beta receptors. Which pair of findings is expected?", lvl:3, opts:["Bradycardia and hypotension", "Tachycardia and hypertension", "Mydriasis and urinary retention", "Bronchodilation and reduced GI motility"], a:0, r:"Beta-1 blockade gives bradycardia and alpha-1 blockade gives vasodilation and hypotension. (Sec. XI, Question 1)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"Pattern: receptor identification. Which receptor causes mydriasis?", lvl:2, opts:["Beta-1", "Alpha-1", "Beta-2", "M3"], a:1, r:"Alpha-1 on the pupillary dilator muscle gives mydriasis; M3 gives miosis. (Sec. XI)"},
      {q:"Pattern: receptor identification. Which receptor causes tremor and hyperglycemia?", lvl:2, opts:["Beta-1", "Beta-3", "Beta-2", "Alpha-2"], a:2, r:"Both are beta-2 effects, from muscle spindle discharge and glycogenolysis. (Sec. XI)"},
      {q:"Pattern: receptor identification. Which receptor causes tachycardia?", lvl:2, opts:["Beta-1", "Beta-2", "Beta-3", "M2"], a:0, r:"The heart is beta-1. (Sec. XI)"},
      {q:"Pattern: block and reverse. Blocking alpha-1 produces which effect?", lvl:2, opts:["Vasoconstriction and mydriasis", "Vasodilation and miosis", "Bradycardia and bronchospasm", "Urinary retention and tremor"], a:1, r:"Blockade reverses the agonist effects of vasoconstriction and mydriasis. (Sec. XI)"},
      {q:"Pattern: step identification. Which drug blocks the storage step in a cholinergic terminal?", lvl:2, opts:["Hemicholinium", "Botulinum toxin", "Physostigmine", "Vesamicol"], a:3, r:"Vesamicol blocks VAT, the vesicular loading step. (Sec. II)"},
      {q:"Pattern: step identification. In a noradrenergic terminal, which drug empties the vesicle by blocking VMAT?", lvl:2, opts:["Metyrosine", "Guanethidine", "Reserpine", "Cocaine"], a:2, r:"Reserpine blocks VMAT, the vesicular loading step. (Sec. V)"},
      {q:"Pattern: G protein match. Which pairing is correct?", lvl:2, opts:["Alpha-1 with Gs, beta-1 with Gq, M2 with Gs", "Alpha-2 with Gq, M3 with Gi, beta-2 with Gi", "M1 with Gi, M3 with Gs, beta-3 with Gq", "Alpha-1 with Gq, beta-1 with Gs, M2 with Gi"], a:3, r:"Alpha-1 and M1, M3, M5 use Gq; all beta use Gs; alpha-2 and M2, M4 use Gi. (Sec. III, VI, VII)"},
      {q:"Pattern: odd one out. Which is not an effect of muscarinic stimulation?", lvl:2, opts:["Miosis", "Bronchoconstriction", "Mydriasis", "Salivation"], a:2, r:"Mydriasis is alpha-1; muscarinic stimulation gives miosis. (Sec. III)"},
      {q:"Pattern: two-step. A vasodilator lowers blood pressure. Step 1: what do baroreceptors do? Step 2: what follows?", lvl:3, opts:["Signal the vasomotor center; parasympathetic output rises and heart rate falls", "Release renin directly; aldosterone falls", "Signal the vasomotor center; sympathetic output rises and heart rate increases", "Release nitric oxide; vessels dilate further"], a:2, r:"The autonomic loop raises sympathetic output through β1 and alpha-1 to restore pressure. (Sec. IX)"},
      {q:"Pattern: not enough data. A drug raises blood pressure. What can you conclude about its receptor?", lvl:3, opts:["It must be an alpha-1 selective agonist", "It must be a beta-1 selective agonist", "It must be a muscarinic antagonist", "Nothing yet: alpha-1 or beta-1 can do it"], a:3, r:"Blood pressure can be raised by activating either beta-1 or alpha-1. (Sec. XI, Question 3)"},
      {q:"Pattern: integration. Which M5 concept explains why a beta-1 selective drug loses selectivity at a high dose?", lvl:4, opts:["Efficacy is independent of the receptor", "Kd is unrelated to affinity", "Spare receptors prevent any response", "Selectivity is not absolute and varies with dose"], a:3, r:"Integration: M5 taught that selectivity is dose-dependent, which this module repeats for autonomic drugs. (Sec. X)"},
      {q:"Pattern: integration. Chronic clonidine then abrupt withdrawal causes rebound. Which M5 concept is this?", lvl:4, opts:["Receptor upregulation and supersensitivity", "Tachyphylaxis to the agonist", "Competitive antagonism at the site", "Partial agonism at the receptor"], a:0, r:"Integration: removing chronic suppression leaves upregulated, supersensitive receptors (M5 variations in responsiveness). (Sec. X)"},
      {q:"Pattern: integration. Why does the first-pass effect matter for an orally given catecholamine?", lvl:4, opts:["It is far too polar to be absorbed at all", "It binds to plasma protein irreversibly", "It is excreted unchanged by the kidney", "COMT and MAO destroy it before it acts"], a:3, r:"Integration: M4 and M6 cover presystemic metabolism; catecholamines are degraded by MAO and COMT. (Sec. V)"},
      {q:"Pattern: integration. A patient taking an MAO inhibitor and a sympathomimetic has a crisis. Which M6 principle applies?", lvl:4, opts:["Enzyme induction lowers substrate levels", "Phase II conjugation is saturated", "Hapten formation triggers immunity", "Enzyme inhibition raises substrate levels"], a:3, r:"Integration: M6 taught that inhibiting the metabolizing enzyme raises the substrate and risks toxicity. (Sec. V)"},
      {q:"Pattern: integration. Which M5 receptor class do nicotinic receptors belong to, and what is their time scale?", lvl:4, opts:["GPCRs, seconds", "Enzyme-linked receptors, minutes", "Ligand-gated ion channels, milliseconds", "Nuclear receptors, hours"], a:2, r:"Integration: nicotinic receptors are ligand-gated ion channels, the fastest class in M5. (Sec. IV)"},
      {q:"Pattern: counseling. A patient asks why the inhaler makes their hands shake. Best answer?", lvl:3, opts:["It raises the blood sugar and causes shaking", "It stimulates receptors in skeletal muscle too", "It is a sign that the dose is too low", "It means an allergic reaction is starting"], a:1, r:"Beta-2 stimulation in skeletal muscle causes tremor. (Sec. VII)"},
      {q:"Pattern: counseling. A patient asks why the blood pressure medicine must not be stopped suddenly. Best answer?", lvl:3, opts:["Stopping suddenly causes permanent kidney damage", "Stopping suddenly makes the drug toxic", "Stopping suddenly can cause a rebound rise in pressure", "Stopping suddenly blocks the heart receptors"], a:2, r:"Chronic alpha-2 agonist use upregulates receptors; abrupt stop gives rebound hypertension. (Sec. X)"}
    ]}
  ],
  match: [
    {id:"m7-match1", title:"Cholinergic step and the drug that blocks it", left:"Step", right:"Blocker", pairs:[
      ["Choline uptake by CHT","Hemicholinium"],
      ["Vesicular storage by VAT","Vesamicol"],
      ["Exocytotic release","Botulinum toxin"],
      ["Breakdown in the cleft","Acetylcholinesterase inhibitors prolong it"],
      ["Synthesis from choline and acetyl-CoA","Choline acetyltransferase does it"]
    ]},
    {id:"m7-match2", title:"Adrenergic step and the drug that blocks it", left:"Step", right:"Blocker", pairs:[
      ["Tyrosine to DOPA","Metyrosine"],
      ["Vesicular storage by VMAT","Reserpine"],
      ["Exocytotic release of NE","Guanethidine"],
      ["Reuptake by NET","Cocaine and tricyclic antidepressants"],
      ["Breakdown inside the terminal","MAO inhibitors"],
      ["Breakdown in peripheral tissues","COMT inhibitors"]
    ]},
    {id:"m7-match3", title:"Muscarinic receptor and its effect", left:"Receptor", right:"Effect", pairs:[
      ["M1","Gastric acid secretion and CNS memory"],
      ["M2","Decreased heart rate and contractility"],
      ["M3 in the eye","Miosis"],
      ["M3 in the lungs","Bronchoconstriction"],
      ["M3 in the bladder","Contraction with sphincter relaxation"],
      ["M3 on endothelium","Vasodilation through EDRF and nitric oxide"]
    ]},
    {id:"m7-match4", title:"Adrenoceptor and its effect", left:"Receptor", right:"Effect", pairs:[
      ["Alpha-1","Vasoconstriction and mydriasis"],
      ["Alpha-2","Inhibits norepinephrine release"],
      ["Beta-1","Increased heart rate and renin release"],
      ["Beta-2","Bronchodilation and potassium uptake"],
      ["Beta-3","Detrusor relaxation and lipolysis"]
    ]},
    {id:"m7-match5", title:"Drug and its receptor target", left:"Drug", right:"Target", pairs:[
      ["Phenylephrine","Alpha-1 agonist"],
      ["Clonidine","Alpha-2 agonist"],
      ["Salbutamol","Beta-2 agonist"],
      ["Ritodrine","Beta-2 agonist used as a tocolytic"],
      ["Dobutamine","Mostly beta-1"],
      ["Pilocarpine","M3 agonist"],
      ["Timolol","Beta blocker in the eye"]
    ]},
    {id:"m7-match6", title:"NANC transmitter and its function", left:"Transmitter", right:"Function", pairs:[
      ["ATP","Depolarization and smooth muscle contraction"],
      ["GABA and 5-hydroxytryptamine","Peristaltic reflex"],
      ["Nitric oxide","Erection"],
      ["Neuropeptide Y","Facilitates the constrictor action of noradrenaline"],
      ["Vasoactive intestinal peptide","Vasodilation and bronchodilation"],
      ["Calcitonin gene-related peptide","Vasodilation and neurogenic inflammation"]
    ]},
    {id:"m7-match7", title:"Division and its features", left:"Feature", right:"Division", pairs:[
      ["Short preganglionic, long postganglionic","Sympathetic"],
      ["Long preganglionic, short postganglionic","Parasympathetic"],
      ["Ganglia near the spinal cord","Sympathetic"],
      ["Ganglia near the effector organ","Parasympathetic"],
      ["Ergotropic, energy expenditure","Sympathetic"],
      ["Trophotropic, rest and digest","Parasympathetic"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PHARM20|m7", value: {
  title: "M7 · Introduction to ANS",
  tables: [
    {title:"Sympathetic vs parasympathetic", head:["Feature","Sympathetic","Parasympathetic"], rows:[
      ["Preganglionic fibre","Short, myelinated","Long, myelinated"],
      ["Postganglionic fibre","Long, unmyelinated","Short, unmyelinated"],
      ["Ganglia","Near the spinal cord","Near the effector organ"],
      ["Effect","Diffuse","Discrete"],
      ["Postganglionic transmitter","Norepinephrine, except sweat glands","Acetylcholine"]
    ]},
    {title:"Cholinergic transmission and its blockers", head:["Step","Protein","Blocker"], rows:[
      ["Choline uptake","**CHT**","Hemicholinium"],
      ["Synthesis","**ChAT**","–"],
      ["Vesicular storage","**VAT**","Vesamicol"],
      ["Release","**VAMP** and calcium","Botulinum toxin"],
      ["Termination","**Acetylcholinesterase**","Cholinesterase inhibitors prolong the effect"]
    ]},
    {title:"Adrenergic transmission and its blockers", head:["Step","Enzyme or transporter","Blocker"], rows:[
      ["Tyrosine to DOPA (rate limiting)","**Tyrosine hydroxylase**","Metyrosine"],
      ["Vesicular storage","**VMAT**","Reserpine"],
      ["Release","Exocytosis","Guanethidine"],
      ["Reuptake","**NET**","Cocaine, TCAs, atomoxetine, methylphenidate"],
      ["Metabolism","**MAO** inside, **COMT** outside","MAOIs, COMT inhibitors; final metabolite VMA"]
    ]},
    {title:"Muscarinic receptors", head:["Receptor","Coupling","Main effects"], rows:[
      ["**M1**","Gq, excitatory","Neural, CNS memory, gastric acid secretion"],
      ["**M2**","Gi, inhibitory","Cardiac: lower rate and contractility"],
      ["**M3**","Gq, excitatory","Glands, miosis, bronchoconstriction, GI and bladder contraction, NO-mediated vasodilation"],
      ["**M4**","Gi, inhibitory","CNS inhibition"],
      ["**M5**","Gq, excitatory","CNS"]
    ]},
    {title:"Nicotinic receptors", head:["Feature","NN","NM"], rows:[
      ["Location","Autonomic ganglia, adrenal medulla","Skeletal neuromuscular junction"],
      ["Effect","Depolarization, catecholamine secretion","End-plate depolarization, contraction"],
      ["Type","Ligand-gated ion channel","Ligand-gated ion channel"]
    ]},
    {title:"Adrenoceptors at a glance", head:["Receptor","G protein","Key effects"], rows:[
      ["**Alpha-1**","Gq","Vasoconstriction, mydriasis, piloerection, prostate contraction, inotropy"],
      ["**Alpha-2**","Gi","Presynaptic inhibition of NE release, platelet aggregation, lower insulin"],
      ["**Beta-1**","Gs","Heart rate, contractility, conduction, renin release"],
      ["**Beta-2**","Gs","Bronchodilation, uterine relaxation, K⁺ uptake, glycogenolysis"],
      ["**Beta-3**","Gs","Detrusor relaxation, lipolysis"]
    ]},
    {title:"Dopamine by dose", head:["Dose","Receptor","Effect"], rows:[
      ["Low `2.5–5`","D1","Renal, mesenteric and coronary vasodilation"],
      ["Moderate `5–10`","Beta","Positive inotropy, more NE release"],
      ["Very high","Alpha-1","Vasoconstriction"]
    ]}
  ]
}});
