/* PHARM20 1st Sem Prelims · M9 Cholinergic Agents
   Source: our batch's trans (Dr. Aileen Icban, July 28, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", after: "m8", module:
{
  id: "m9",
  short: "M9 · Cholinergic Agents",
  meta: "Module 9 · Dr. Aileen Icban · July 28, 2026",
  look: "vivid",
  sections: [
    {
      id: "m9-s1",
      title: "I. Cholinoceptors",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Aileen Icban; the Batch 2026 Notes; and Katzung's Basic and Clinical Pharmacology, 16th edition. One table is sourced from Goodman & Gilman's The Pharmacological Basis of Therapeutics, 14th edition, Chapter 74. Trans legend: brain = Must Know {MK}, notepad = Old Transes {OT}, book = Book {BK}, star = Highlighted {HL}."},
        {t:"case", label:"Question", kind:"question", prompt:"Opening case: an elderly woman from a farmhouse is brought in after drinking from an unlabelled bottle. She has diarrhea, frequent urination, convulsions, breathing difficulty, pinpoint pupils and drooling. What class of poison is this, which receptor family is over-stimulated, and what are the two drugs that treat it? A. An antimuscarinic; muscarinic blockade; physostigmine. B. An organophosphate; muscarinic and nicotinic over-stimulation; atropine and pralidoxime. C. A ganglion blocker; nicotinic blockade; neostigmine. D. A beta blocker; adrenergic blockade; glucagon.", answer:"B. An organophosphate; muscarinic and nicotinic over-stimulation; atropine and pralidoxime.", rationale:"Organophosphate insecticides irreversibly inhibit acetylcholinesterase, so acetylcholine piles up at every cholinoceptor. The muscarinic picture is DUMBBELS (diarrhea, urination, miosis, bronchoconstriction, bradycardia, emesis, lacrimation, salivation); atropine blocks the muscarinic excess and pralidoxime regenerates the enzyme if given before aging. This module builds that answer from the receptors upward."},
        {t:"prose", text:"Cholinoceptors are the receptors that **acetylcholine** binds to. Acetylcholine is the transmitter of the whole parasympathetic system, of every preganglionic autonomic fibre (sympathetic as well as parasympathetic), of the sympathetic fibres to the sweat glands, and of the somatic motor nerve at skeletal muscle. **Cholinomimetics** are drugs that mimic this endogenous ligand; **cholinoceptor blockers** are drugs that prevent acetylcholine from binding. Receptors are classified by which agonist activates them: **muscarinic** (M1 to M5) or **nicotinic** (NN and NM)."},
        {t:"note", label:"Source note", text:"The trans opens with the reminder that not all antagonists produce the opposite effect: some are inverse agonists and others are partial agonists. It also says the exam cases ask you to decide whether the patient has cholinergic excess, cholinergic deficiency, sympathetic excess, or a blockade."},
        {t:"figrow", figs:[
          {slot:"m9-f1", label:"Figure No. 1", caption:"Cholinoceptors: the two families and their subtypes.", describes:"A tree. Cholinoceptors split into muscarinic and nicotinic. Muscarinic branches into M1, M2, M3, M4 and M5; M1, M3 and M5 act through IP3 while M2 and M4 inhibit adenylyl cyclase. Beside it a memory device draws the letter M with the odd-numbered receptors M1, M3 and M5 as excitatory and the even-numbered M2 and M4 as inhibitory."},
          {slot:"m9-f3", label:"Figure No. 1 (second)", caption:"Cholinoceptors with the nicotinic subtypes named.", describes:"The same tree with the nicotinic side expanded: NN in the autonomic ganglia and adrenal medulla, NM at the skeletal neuromuscular junction (postjunctional)."}
        ]},
        {t:"note", label:"Source note", text:"The trans numbers two different figures as Figure No. 1 and two others as Figure No. 3. Both members of each pair are kept here; the second of each is labelled (second) so the trans numbering can still be followed."},
        {t:"head", text:"Muscarinic receptors"},
        {t:"prose", text:"All five muscarinic receptors are **G protein-coupled receptors**, that is, seven-transmembrane receptors that work through a G protein rather than through an ion channel. The odd-numbered receptors are excitatory and the even-numbered receptors are inhibitory, which is the quickest way to remember the family."},
        {t:"table", title:"The five muscarinic receptors", head:["Receptor","G protein and signal","Where it is","What it does"], rows:[
          ["**M1**","Gq → phospholipase C → ==increased IP3 and DAG== → more intracellular calcium","Central nervous system, gastric parietal cells, presynaptic nerve terminals","Synaptic plasticity, learning, memory, attention and cognitive flexibility; stimulates the parietal cell to secrete ==hydrochloric acid== after vagal stimulation"],
          ["**M2**","Gi → ==inhibits adenylyl cyclase== → less cAMP, plus increased K⁺ channel current","Heart (cardiac muscle), nerves, smooth muscle","Decreases heart rate (==bradycardia==) and contractility; hyperpolarizes the cell"],
          ["**M3**","Gq → phospholipase C → increased IP3 and DAG","Glands, smooth muscle, vascular endothelium","Peristalsis, defecation, emesis, miosis, bronchoconstriction, bladder contraction, salivation, lacrimation and sweating; releases ==endothelium-derived relaxing factor (nitric oxide)== from the endothelium"],
          ["**M4**","Gi → inhibits adenylyl cyclase","Central nervous system","Not well studied"],
          ["**M5**","Gq → phospholipase C → increased IP3 and DAG","Central nervous system","Not well studied"]
        ]},
        {t:"key", label:"Must remember: the M rule {MK}", items:[
          "**M1, M3 and M5** cause hydrolysis of phosphatidylinositol through **Gq**, which raises intracellular calcium and mediates contraction, secretion and neurotransmission. They are **excitatory**.",
          "**M2 and M4** inhibit adenylyl cyclase through **Gi**. Activation of M2 causes hyperpolarization, and so bradycardia. They are **inhibitory**."
        ]},
        {t:"ai", title:"Foundation: why muscarinic stimulation dilates vessels that have no cholinergic nerve supply", items:[
          {p:"From the trans: muscarinic receptors are not located directly in blood vessels, yet their activation causes vasodilation and hypotension through the release of endothelium-derived relaxing factor, which is nitric oxide. A low dose of acetylcholine causes vasodilation first, while a higher dose is required to slow the heart. The rest of this box is an AI explanation of the steps."},
          {why:[
            {icon:"1", tone:"teal", title:"The receptors sit on the endothelium", text:"M3 receptors are carried by the endothelial cells lining the vessel, not by the smooth muscle in its wall.", why:"That is why no parasympathetic nerve needs to reach the vessel for a circulating agonist to act on it."},
            {icon:"2", tone:"teal", title:"Calcium rises and nitric oxide is made", text:"Gq signalling raises endothelial calcium, which activates nitric oxide synthase.", why:"Nitric oxide is the endothelium-derived relaxing factor the trans names."},
            {icon:"3", tone:"violet", title:"Nitric oxide relaxes the muscle next door", text:"It diffuses into the smooth muscle, raises cGMP and relaxes it, so the vessel dilates and pressure falls.", why:"The signal is passed from one cell type to another, which is why the effect survives denervation."},
            {icon:"4", tone:"orange", title:"Dose decides what you see first", text:"The endothelial response appears at a low dose; the cardiac M2 response needs more drug.", why:"So a low dose of acetylcholine drops the pressure before it drops the heart rate."}
          ]}
        ]},
        {t:"figure", slot:"m9-f2", label:"Figure No. 2", caption:"Muscarinic receptor stimulation: location and effects of M1, M2 and M3.", describes:"A table. M1 in neural tissue, the CNS and gastric parietal cells: synaptic plasticity modulating excitatory and inhibitory neural circuits, learning, memory, attention and cognitive flexibility, and increased gastric acid secretion through the vagus. M2 in cardiac tissue: decreased heart rate and contractility. M3 in glandular tissue: contraction of the ciliary muscle and the iris circular muscle giving miosis; dilation of blood vessels through EDRF and nitric oxide, with contraction at a high direct dose; bronchoconstriction in the lungs; increased motility and secretion in the gastrointestinal tract giving diarrhea; bladder contraction with sphincter relaxation giving urination; and glandular salivation, lacrimation and sweating."},
        {t:"head", text:"Nicotinic receptors"},
        {t:"prose", text:"Nicotinic receptors are **ion-gated channels**, not G protein-coupled receptors. Agonist binding opens the channel, sodium flows in, the membrane depolarizes, and the response follows directly from that depolarization. There are two subtypes, named for where they sit."},
        {t:"table", title:"The two nicotinic receptors", head:["Feature","NN (nicotinic neural)","NM (nicotinic muscle)"], rows:[
          ["Location","**Autonomic ganglia and the adrenal medulla**","**Skeletal neuromuscular junction**, postjunctional"],
          ["Character","Excitatory","Excitatory"],
          ["Effects","Transmission of cholinergic signals; stimulates both the sympathetic and the parasympathetic nervous systems; firing of the postganglionic neuron; opening of Na⁺ and K⁺ channels; depolarization and secretion of catecholamines","Depolarization leads directly to muscle contraction; opening of Na⁺ and K⁺ channels; end-plate depolarization"],
          ["Consequence of stimulation","Excitatory depolarization that triggers secretion of catecholamines and other neurotransmitters, for example norepinephrine and serotonin","Skeletal muscle contraction"]
        ]},
        {t:"key", label:"Recall {MK}", items:[
          "**All preganglionic neurons release acetylcholine**, whether they are sympathetic or parasympathetic, and it acts on NN receptors in the ganglia.",
          "The **adrenal medulla** is a modified ganglion: preganglionic acetylcholine acting on NN receptors there makes it release epinephrine.",
          "**Blood vessels contain no nicotinic receptors**, so a ganglion blocker affects them only indirectly, by removing sympathetic tone."
        ]},
        {t:"ai", title:"Foundation: standing up, with and without a ganglion blocker", items:[
          {p:"From the trans Batch 2026 Notes: baroreceptors detect the fall in blood pressure on standing, the sympathetic system is activated, norepinephrine binds α1 adrenoceptors and vasoconstriction restores the pressure; a ganglion blocker prevents the release of norepinephrine from sympathetic postganglionic neurons, so vasoconstriction is impaired and orthostatic hypotension follows. The rest of this box is an AI explanation of the steps."},
          {why:[
            {icon:"1", tone:"teal", title:"Gravity pools blood in the legs", text:"Venous return and arterial pressure fall the moment a person stands.", why:"The baroreceptors in the carotid sinus and aortic arch fire less."},
            {icon:"2", tone:"teal", title:"The reflex answer is sympathetic", text:"Preganglionic fibres release acetylcholine onto NN receptors in the sympathetic ganglia, the postganglionic neuron fires and norepinephrine reaches α1 receptors.", why:"Every step of that chain passes through a nicotinic ganglionic synapse."},
            {icon:"3", tone:"red", title:"The blocker cuts the chain at the ganglion", text:"With NN receptors occupied, the postganglionic neuron never fires and no norepinephrine is released.", why:"Vasoconstriction cannot happen, so the pressure stays low and the patient faints on standing."},
            {icon:"4", tone:"orange", title:"The adrenal medulla is hit as well", text:"It is a modified ganglion reached by the same nicotinic synapse, so epinephrine release also falls.", why:"Both the neural and the hormonal arms of the pressor response are lost at once."}
          ]}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does an intravenous muscarinic agonist lower blood pressure although blood vessels have no parasympathetic innervation? 2. Why does blocking autonomic ganglia produce orthostatic hypotension rather than hypertension?", answer:"1. The M3 receptors are on the vascular endothelium, and their activation releases endothelium-derived relaxing factor, which is nitric oxide; the nitric oxide diffuses to the smooth muscle and relaxes it. 2. Resting vascular tone is maintained by sympathetic outflow through the ganglia; blocking NN receptors removes that tone, so the reflex vasoconstriction that normally follows standing cannot happen and the pressure falls."}
      ]
    },
    {
      id: "m9-s2",
      title: "II. Direct-Acting Cholinomimetics",
      blocks: [
        {t:"prose", text:"**Cholinomimetics** act at both muscarinic and nicotinic receptors in general, and are divided into **direct-acting** drugs, which bind the receptor themselves, and **indirect-acting** drugs, which raise the amount of acetylcholine already present. Direct-acting agents bind the nicotinic or muscarinic receptor and activate it, producing the effects of the parasympathetic system, that is, they mimic the endogenous ligand acetylcholine. They are subclassified by their affinity and selectivity for the receptor, and by their chemical structure into **choline esters** and **alkaloids**. Their pharmacodynamics are the same; they differ in chemical structure and in pharmacokinetics. Potassium antagonists may also be included among the direct-acting group."},
        {t:"figrow", figs:[
          {slot:"m9-f4", label:"Figure No. 3", caption:"Classification of the cholinomimetics.", describes:"A chart. Cholinomimetics split into direct-acting and indirect-acting. Direct-acting divides into muscarinic and nicotinic, each further into choline esters and alkaloids: acetylcholine, bethanechol, carbachol, carbamylcholine and methacholine as muscarinic choline esters; muscarine, pilocarpine (p.o.) and arecoline as muscarinic alkaloids; acetylcholine and carbachol as nicotinic choline esters; nicotine, lobeline, arecoline and varenicline as nicotinic alkaloids. Indirect-acting divides into reversible and irreversible, with the note that tertiary amines are lipid soluble and reach the GIT and CNS."},
          {slot:"m9-f6", label:"Figure No. 3 (second)", caption:"The same classification with the indirect-acting drugs named.", describes:"The chart repeated, with the reversible column listing edrophonium, neostigmine, pyridostigmine, physostigmine, tacrine, donepezil, galantamine and rivastigmine, and the irreversible column listing echothiophate, sarin, parathion and malathion."}
        ]},
        {t:"head", text:"Muscarinic choline esters: ABCCM"},
        {t:"key", label:"Mnemonic: ABCCM", items:[
          "**A**cetylcholine, **B**ethanechol, **C**arbachol, **C**evimeline, **M**ethacholine.",
          "Choline esters are **hydrophilic**, so they do not cross the blood-brain barrier."
        ]},
        {t:"table", title:"The five choline esters", head:["Drug","Point to remember"], rows:[
          ["**Acetylcholine**","Not used in clinical practice, because it is hydrolyzed almost at once by plasma acetylcholinesterase, so the effect lasts only a short time {OT}"],
          ["**Bethanechol**","Used for genitourinary and gastrointestinal ileus {OT}"],
          ["**Carbachol**","Completely resistant to acetylcholinesterase; retains strong nicotinic action"],
          ["**Cevimeline**","Selective for **M3**; used in Sjögren's syndrome {OT}"],
          ["**Methacholine**","Resistant to acetylcholinesterase; used for the methacholine challenge test {OT}"]
        ]},
        {t:"head", text:"Modification of structure and what it buys"},
        {t:"prose", text:"Every choline ester is built from acetylcholine, and the change made to the molecule decides both its receptor selectivity and its pharmacokinetics. Two modifications matter."},
        {t:"table", title:"Two structural changes and their consequences", head:["Modification","Effect on receptor selectivity","Effect on susceptibility to acetylcholinesterase"], rows:[
          ["Addition of a **β-methyl group** (beta-metha: **methacholine** and **bethanechol**)","==Reduces potency at nicotinic receptors==, so these two drugs bind only muscarinic receptors and do not activate NM or NN","The resulting methacholine is **much more resistant** to acetylcholinesterase than acetylcholine"],
          ["Substitution of a **carbamate (amine) group** for the methyl group (**carbachol**, **bethanechol**)","Nicotinic action is kept in carbachol; bethanechol, which also carries the β-methyl group, loses it","The resulting carbachol is **completely resistant** to acetylcholinesterase"]
        ]},
        {t:"figure", slot:"m9-f5", label:"Figure No. 4", caption:"Molecular structures of the four choline esters.", describes:"Four structures drawn one below the other: acetylcholine; methacholine, labelled acetyl-β-methylcholine, with the added CH3 highlighted; carbachol, labelled carbamoylcholine, with the carbamate group highlighted; and bethanechol, labelled carbamoyl-β-methylcholine, carrying both the carbamate group and the β-methyl group."},
        {t:"key", label:"Must remember: affinity and susceptibility {MK}", items:[
          "**All** of the choline esters have strong affinity for **muscarinic** receptors.",
          "Only **CAN**, that is **C**arbachol and **A**cetylcholine, have affinity for **N**icotinic receptors.",
          "Methacholine and bethanechol have **no nicotinic affinity**: they are purely muscarinic.",
          "Most susceptible to acetylcholinesterase: ==acetylcholine==. Least susceptible, most resistant: ==carbachol and bethanechol==, which is also why they have the longest duration of effect."
        ]},
        {t:"table", title:"Table No. 1 · Properties of the choline esters", head:["Choline ester","Susceptibility to cholinesterase","Muscarinic action","Nicotinic action"], rows:[
          ["Acetylcholine chloride","++++","+++","+++"],
          ["Methacholine chloride","+","++++","None"],
          ["Carbachol chloride","Negligible","++","+++"],
          ["Bethanechol chloride","Negligible","++","None"]
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Trans questions. 1. If a patient has weakness, can you give acetylcholine to induce muscle contraction? 2. Can you give methacholine or bethanechol for the same purpose?", answer:"1. Yes. 2. No.", rationale:"Muscle contraction needs the NM nicotinic receptor. Acetylcholine has nicotinic affinity, so it can act there; methacholine and bethanechol carry a β-methyl group, which removes nicotinic potency, so they are purely muscarinic and cannot drive skeletal muscle."},
        {t:"head", text:"Alkaloids"},
        {t:"prose", text:"The alkaloids are cholinomimetic too, but their structures are alkaloids rather than choline esters. The three in the trans are **pilocarpine, muscarine and arecoline**. Pilocarpine and arecoline are **tertiary amines**; muscarine is a **quaternary amine**. Tertiary amines are lipophilic, so they are lipid soluble, reach the gastrointestinal tract and the central nervous system, and cross the blood-brain barrier. They are well absorbed from most sites of administration and are excreted chiefly by the kidney; **acidification of the urine accelerates their clearance** by ion trapping, that is, the drug is protonated in acid urine and can no longer diffuse back across the tubular membrane."},
        {t:"key", label:"Which alkaloid binds which receptor {OT}", items:[
          "**Pilocarpine, muscarine and arecoline** bind the **muscarinic** receptors.",
          "**Nicotine, lobeline and arecoline** bind the **nicotinic** receptors. Arecoline appears in both lists.",
          "**Varenicline** is a **partial agonist** at the nicotinic receptor."
        ]},
        {t:"table", title:"Pilocarpine and muscarine", head:["Drug","Key points"], rows:[
          ["**Pilocarpine** {OT}","A natural product and a **partial agonist** with strong affinity for muscarinic receptors, especially in the salivary glands, sweat glands and bronchial smooth muscle. Its selectivity in stimulating secretion is mostly at the sweat, salivary, lacrimal and bronchial glands. It contracts the iris smooth muscle, with only a weak effect on gastrointestinal smooth muscle and on the heart"],
          ["**Muscarine** {OT}","A **quaternary amine**, less completely absorbed from the gastrointestinal tract than the tertiary amines. It is toxic when ingested, for example in certain mushrooms, and can enter the blood-brain barrier"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is acetylcholine itself useless as a drug? 2. Why does adding a β-methyl group abolish the nicotinic action of a choline ester?", answer:"1. Plasma acetylcholinesterase hydrolyzes it within seconds, so its effect lasts only moments and cannot be sustained or titrated. 2. The β-methyl group changes the shape of the molecule at the point that fits the nicotinic binding site, so potency at nicotinic receptors falls away while muscarinic binding is preserved; methacholine and bethanechol are the two drugs that carry it."}
      ]
    },
    {
      id: "m9-s3",
      title: "III. Indirect-Acting Cholinomimetics",
      blocks: [
        {t:"prose", text:"Indirect-acting cholinomimetics **do not bind the receptor themselves**. They produce a cholinomimetic effect by prolonging the availability of acetylcholine in the synaptic cleft, that is, by reducing its degradation: they inhibit acetylcholinesterase, so acetylcholine stays in the cleft for a longer period of time. For this reason they are described as **amplifiers** of the cholinergic effect: whatever acetylcholine is already being released is made to last. They are classified as **reversible** or **irreversible**, and the classification follows from the kind of bond formed with the enzyme. Potassium antagonists may also be grouped here."},
        {t:"head", text:"How acetylcholinesterase normally works, and how each inhibitor stops it"},
        {t:"prose", text:"The active site of the acetylcholinesterase enzyme contains an amino acid triad of **serine (Ser), histidine (His) and glutamate (Glu)**. In addition there are two aromatic cages that interact with positive charge: the **choline subsite**, which attracts the quaternary nitrogen of acetylcholine, and the **peripheral anionic site**, which attracts the positive charge of some cholinesterase inhibitors."},
        {t:"flow", label:"Diagram 1", title:"Hydrolysis of acetylcholine by acetylcholinesterase", nodes:[
          {t:"The quaternary nitrogen is attracted to the choline subsite", sub:"This positions the ester portion of acetylcholine close to the catalytic site"},
          {t:"The ester bond on acetylcholine is cleaved", sub:"The enzyme is acetylated and choline is released"},
          {t:"Hydrolysis of the acetylated enzyme liberates the acetate", sub:"This happens rapidly"},
          {t:"The free enzyme can hydrolyze another acetylcholine molecule", sub:"Turnover continues, so the transmitter signal is terminated within milliseconds"}
        ]},
        {t:"flow", label:"Diagram 2", title:"Interaction of a reversible inhibitor, neostigmine, with acetylcholinesterase", nodes:[
          {t:"The quaternary nitrogen of neostigmine is attracted to the peripheral anionic site", sub:"This positions the ester portion of the molecule close to the catalytic site"},
          {t:"The carbamic acid ester bond on neostigmine is cleaved", sub:"The enzyme is **carbamylated**, which prevents it from interacting with acetylcholine, and the remainder of the neostigmine molecule is released"},
          {t:"Hydrolysis of the carbamylated enzyme occurs slowly", sub:"Slowly, but it does occur"},
          {t:"The result is reversible inhibition of the enzyme", sub:"Medium duration of action, because the carbamyl bond is more resistant than a hydrogen bond but is still hydrolyzed"}
        ]},
        {t:"flow", label:"Diagram 3", title:"Interaction of an irreversible inhibitor, isoflurophate (DFP), with acetylcholinesterase", nodes:[
          {t:"The phosphate portion of DFP aligns with the catalytic site", sub:"The positive charge is not needed, because the phosphorus itself attacks the serine"},
          {t:"The enzyme is phosphorylated", sub:"A very stable moiety is formed; dephosphorylation, if it occurs at all, takes hours"},
          {t:"==AGING== occurs", sub:"With the passage of time the phosphorylated acetylcholinesterase-organophosphate complex loses one of its alkyl groups, by hydrolysis of one isopropyl group, which renders the complex unable to dissociate"},
          {t:"Restoration of cholinesterase activity now requires synthesis of new enzyme molecules", sub:"An oxime such as 2-PAM (pralidoxime), given **before** aging, can bind and release the phosphate moiety and reverse the inhibition; given after aging it cannot"}
        ]},
        {t:"figrow", figs:[
          {slot:"m9-f7", label:"Figure No. 5", caption:"Hydrolysis of acetylcholine by acetylcholinesterase, panels A to C.", describes:"Three stacked panels of the enzyme active site drawn with Glu, His and Ser, a choline subsite and a peripheral anionic site. A: acetylcholine is positioned over the active site. B: the ester bond is cleaved, the serine is acetylated and choline is released. C: the acetate is liberated and the free enzyme is ready again."},
          {slot:"m9-f8", label:"Figure No. 6", caption:"Interaction of neostigmine, a reversible inhibitor, with acetylcholinesterase.", describes:"Three stacked panels. A: neostigmine positioned over the active site, its quaternary nitrogen at the peripheral anionic site. B: the carbamic ester bond is cleaved and the enzyme is carbamylated, with the rest of the neostigmine molecule released. C: the carbamylated enzyme is hydrolyzed slowly, so inhibition is reversible."}
        ]},
        {t:"figure", slot:"m9-f9", label:"Figure No. 7", caption:"Interaction of isoflurophate (DFP), an irreversible inhibitor, with acetylcholinesterase.", describes:"Three stacked panels. A: the phosphate portion of DFP aligns with the catalytic site. B: the serine is phosphorylated, forming a very stable complex. C: aging has occurred, one alkyl group has been lost and the complex can no longer dissociate, so new enzyme must be synthesized."},
        {t:"note", label:"Source note", text:"The trans states that these three figure sets are lifted directly from Brody's Human Pharmacology: Mechanism-Based Therapeutics."},
        {t:"key", label:"Must remember: aging {MK}", items:[
          "When acetylcholinesterase binds an irreversible inhibitor such as an organophosphate, **phosphorylation** occurs and a strong covalent bond is formed.",
          "The phosphorylated enzyme-organophosphate complex then loses one of its alkyl groups: this is ==AGING==.",
          "**Pralidoxime given BEFORE aging** regenerates the enzyme. **Pralidoxime given AFTER aging** cannot: the bond is no longer reversible."
        ]},
        {t:"head", text:"Chemical classification of the indirect-acting cholinomimetics"},
        {t:"table", title:"Alcohols, carbamates and organophosphates", head:["Property","Alcohols","Carbamates","Organophosphates"], rows:[
          ["Drugs","**Edrophonium** (`5-10` minutes)","**Neostigmine**, ambenonium, **pyridostigmine**, **physostigmine**, rivastigmine","**Echothiophate**, sarin (a nerve gas), parathion and malathion (sulfur-containing phosphates)"],
          ["Reversibility","Reversible","Reversible","==Irreversible=="],
          ["Lipid solubility","–","Physostigmine has the greater lipid solubility","High, except echothiophate"],
          ["Absorption from skin, conjunctiva, gut and lungs","–","Poor, except physostigmine, which is given topically in the eye","Well absorbed, except echothiophate"],
          ["CNS distribution","No","Negligible, except physostigmine","Distributed to all parts of the body including the CNS, except echothiophate"]
        ]},
        {t:"table", title:"The three chemical groups in detail", head:["Group","Key points"], rows:[
          ["**Alcohols**","Among the alcohol group the only drug present here is **edrophonium**. It is short acting and has **no CNS effect**"],
          ["**Carbamates**","**Neostigmine, pyridostigmine and physostigmine (NPP)** have quaternary or tertiary ammonium groups. Among the carbamates, **physostigmine** is a naturally occurring **tertiary amine** with greater lipid solubility, so it can cross the blood-brain barrier; that is why it is the drug given for patients with ==CNS toxicity== from anticholinergic agents, being the only carbamate that can enter the brain {MK}"],
          ["**Organophosphates**","Derivatives of **phosphoric acid**. **Echothiophate** is of clinical value because of its very long duration of action compared with other organophosphates, and it is more stable in aqueous solution. **Sarin** is a potent nerve gas; **parathion and malathion** are sulfur-containing phosphates used as insecticides. All have very high lipid solubility, are well absorbed and are distributed to all parts of the body including the CNS, **except echothiophate** in each case"]
        ]},
        {t:"head", text:"The Alzheimer's group"},
        {t:"key", label:"Mnemonic: TanDaRaG", items:[
          "**Tan**: Tacrine. **Da**: Donepezil. **Ra**: Rivastigmine. **Ga**: Galantamine. The trans offers the memory line \"TanDaRaG, di makakalimutan\", that is, TanDaRaG will not be forgotten, for the drugs used in Alzheimer's disease.",
          "An alternative order given in the trans is **GaRiDoTa**: galantamine, rivastigmine, donepezil, tacrine.",
          "These are centrally acting, indirectly acting cholinomimetics."
        ]},
        {t:"note", label:"Source note", text:"The trans gives two slightly different mnemonics for the reversible group, PPENTanDaRaG and PENTANDARAG, and lists pyridostigmine, physostigmine, edrophonium, neostigmine, tacrine, donepezil, rivastigmine and galantamine under it. It also notes that Doc stated these medications are used for Alzheimer's disease, although in Katzung only tacrine, donepezil, rivastigmine and galantamine are indicated for Alzheimer's. The irreversible group is given the mnemonic SPEM: sarin, parathion, echothiophate, malathion."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is carbamate inhibition reversible while organophosphate inhibition is not? 2. Why must pralidoxime be given early in organophosphate poisoning?", answer:"1. A carbamate carbamylates the serine, and the carbamyl bond, although more resistant than a hydrogen bond, is still hydrolyzed over `30` minutes to `6` hours, so the enzyme recovers. An organophosphate phosphorylates the serine, forming a very stable covalent bond that is hydrolyzed only over hours or not at all. 2. Pralidoxime works by attacking the phosphorus and pulling the phosphate off the enzyme. Once the complex has aged, that is, lost an alkyl group, it can no longer dissociate, so the oxime has nothing it can remove and only new enzyme synthesis will restore activity."}
      ]
    },
    {
      id: "m9-s4",
      title: "IV. Duration of Action of the Indirect-Acting Drugs",
      blocks: [
        {t:"prose", text:"The same three chemical groups line up as three durations of action, and the duration follows directly from the bond each one forms with the enzyme. This is the single most useful table in the module, because it decides which drug is used for diagnosis, which for treatment, and which is a poison."},
        {t:"table", title:"Indirect-acting cholinomimetics by duration of action", head:["Short acting","Medium acting","Long acting"], rows:[
          ["**Edrophonium**","**Neostigmine**","**Echothiophate**"],
          ["–","**Physostigmine**","**Organophosphates**"],
          ["–","**Pyridostigmine**","–"]
        ]},
        {t:"key", label:"Bond, duration and reversibility {OT}", items:[
          "Alcohols and carbamates are both **reversible**. Alcohols are **short acting**, carbamates are **medium acting**; organophosphates and echothiophate are **irreversible** and **long acting**.",
          "**Reversible, short acting**: edrophonium. **Reversible, medium acting**: neostigmine, physostigmine and pyridostigmine.",
          "**Direct-acting choline esters**: acetylcholine, carbachol, bethanechol, cevimeline and methacholine.",
          "**Drug of choice for organophosphate poisoning**: ==pralidoxime==."
        ]},
        {t:"table", title:"Why each one lasts as long as it does", head:["Class","Bond formed with the enzyme","Duration and consequence"], rows:[
          ["**Short acting** {OT}","**Hydrogen bond** at the active site, which prevents the access of acetylcholine. No covalent bond is involved, and a hydrogen bond is very weak, so it is easily reversed","**Edrophonium** acts within `30` to `60` seconds and the effect lasts only about `10` minutes. It is short and rapid acting, which is why it is used for diagnosis rather than treatment"],
          ["**Medium acting** {OT}","**Carbamylation**: a two-step hydrolysis analogous to that of acetylcholine. The covalent bond of the carbamylated enzyme is considerably more resistant to hydration than a hydrogen bond","**Neostigmine, physostigmine and pyridostigmine (NPP)**. The effect lasts `30` minutes to `6` hours, longer than edrophonium"],
          ["**Long acting** {OT}","**Phosphorylation**, forming a covalent bond, hence irreversible. Initial binding and hydrolysis lead to phosphorylation of the active site; the covalent bond is stable and is hydrolyzed in water only very slowly","Effects last up to about `100` hours. Aging can occur within `10` minutes with chemical warfare agents. Agents such as pralidoxime, which are nucleophiles, break the bond and are used as cholinesterase regenerators for organophosphate insecticide poisoning"]
        ]},
        {t:"figure", slot:"m9-t1", label:"Table No. 2", caption:"Indirect-acting cholinomimetic agents: structure, duration, site of action and notes.", describes:"A table of drug, structure, duration of action, main site of action and notes. Edrophonium: short, neuromuscular junction, used mainly in the diagnosis of myasthenia gravis and too short-acting for therapeutic use. Neostigmine: medium, neuromuscular junction, used intravenously to reverse competitive neuromuscular block and orally in the treatment of myasthenia gravis, with visceral side effects. Physostigmine: medium, postganglionic parasympathetic, used as eye drops in the treatment of glaucoma. Pyridostigmine: medium, neuromuscular junction, used orally in the treatment of myasthenia gravis, better absorbed than neostigmine and with a longer duration of action. Dyflos: long, highly toxic organophosphate with a very prolonged action, used as eye drops for glaucoma. Echothiophate: long, used as eye drops in the treatment of glaucoma, with prolonged action that may cause systemic effects."},
        {t:"case", label:"Question", kind:"question", prompt:"Trans question: why is edrophonium the drug of choice in the diagnosis of myasthenia gravis?", answer:"Because it has no CNS effect and is short acting.", rationale:"A diagnostic test needs a drug whose effect appears within a minute, can be read at the bedside and then wears off, so the patient is not committed to a prolonged cholinergic state; edrophonium's `10` minute duration and its exclusion from the brain give exactly that."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can a drug that only slows the breakdown of acetylcholine be as powerful as one that binds the receptor? 2. Why does echothiophate break the organophosphate rule for absorption and CNS entry?", answer:"1. Because the amount of transmitter in the cleft is set by the balance between release and destruction; removing the destruction step lets each released quantum act for far longer, amplifying whatever cholinergic traffic is already present. 2. Echothiophate carries a charged quaternary group, so unlike the other, highly lipid-soluble organophosphates it is poorly absorbed through skin, conjunctiva, gut and lungs and is not distributed to the CNS, which is why it can be used as an eye drop."}
      ]
    },
    {
      id: "m9-s5",
      title: "V. Organ Effects: Neuromuscular Junction",
      blocks: [
        {t:"head", text:"Myasthenia gravis"},
        {t:"prose", text:"In **myasthenia gravis** there are autoantibodies that destroy or block the **nicotinic acetylcholine receptors at the neuromuscular junction**. Acetylcholine binds the **NM** receptor there. Normally that binding opens sodium channels, sodium flows in, the end plate depolarizes and the muscle contracts. If antibodies are present against the nicotinic receptors, then even when acetylcholine is released and tries to bind, the receptors cannot function properly, sufficient depolarization does not occur, and muscle contraction fails. The primary manifestation is **muscle weakness**; one of the earliest and most common signs is **drooping of the eyelids (ptosis)**, followed by progressive weakness."},
        {t:"key", label:"How the antibodies do the damage {OT}", items:[
          "They **reduce nicotinic receptor function**.",
          "They **cross-link receptors**, a process that stimulates their internalization and degradation.",
          "They cause **lysis of the postsynaptic membrane**.",
          "They bind the nicotinic receptors and **inhibit their function** directly."
        ]},
        {t:"figure", slot:"m9-f10", label:"Figure No. 8", caption:"Organ effects at the neuromuscular junction in myasthenia gravis.", describes:"An anatomical drawing of the spinal cord, a muscle and its nerve endings, with the nerve ending enlarged: the axon, the neuromuscular junction, the surface of the muscle fibre, acetylcholine in the cleft, acetylcholine receptors on the end plate, and antibodies bound to those receptors. The caption notes that the antibodies damage or block the nicotinic receptors, preventing acetylcholine from binding and acting on muscle, which leads to lesser contraction with weakness and fatigue."},
        {t:"head", text:"Edrophonium for diagnosis and for assessing the dose"},
        {t:"prose", text:"**Edrophonium** is an acetylcholinesterase inhibitor, so it prolongs the presence of acetylcholine in the synaptic cleft by preventing its breakdown. More acetylcholine is then available to bind the **remaining functional NM receptors**, which improves neuromuscular transmission and produces a stronger contraction."},
        {t:"flow", label:"Diagram 4", title:"The edrophonium test", nodes:[
          {t:"Assess the patient's baseline muscle strength", sub:"Before giving anything"},
          {t:"Give `2` mg intravenously", sub:"If there is no effect, a further dose may be given after `45` seconds to `1` minute, up to a total of `8` mg"},
          {t:"Read the response", sub:"If muscle strength ==improves==, this suggests myasthenia gravis; if there is no improvement, myasthenia gravis is unlikely"}
        ]},
        {t:"figrow", figs:[
          {slot:"m9-f11", label:"Figure No. 9", caption:"Edrophonium in the diagnosis and assessment of dosage of treatment.", describes:"A flowchart headed Edrophonium (Tensilon). Two branches, a `2` mg IV bolus and an `8` mg IV bolus, lead to two outcomes: improvement in muscle strength, suggestive of myasthenia gravis, and no improvement, making myasthenia gravis unlikely."},
          {slot:"m9-f12", label:"Figure No. 10", caption:"Edrophonium `1-2` mg used to judge whether the treatment dose is right.", describes:"A two-column chart. Weakness after edrophonium points to excess cholinesterase inhibitor; improvement after edrophonium points to an inadequate cholinesterase inhibitor dose."}
        ]},
        {t:"prose", text:"Besides its diagnostic use, edrophonium can also be used to assess whether the **dose of treatment** for myasthenia gravis is appropriate. Suppose a patient with myasthenia gravis is already receiving an acetylcholinesterase inhibitor such as neostigmine or pyridostigmine. If `1` to `2` mg of edrophonium is given and the patient develops **worsening weakness**, this means there is already **too much** acetylcholinesterase inhibitor, that is, overmedication, and the dose should be reduced. If strength **improves**, the dose is **too low** and should be increased."},
        {t:"figure", slot:"m9-f13", label:"Figure No. 11", caption:"Organ effects at the neuromuscular junction: reading the edrophonium response (AI enhanced figure in the trans).", describes:"A two-column chart under the heading Edrophonium `1-2` mg. Left, in red: too much effect, overdose, weakness, cause excess cholinesterase inhibitor. Right, in green: the right amount, therapeutic, improves, cause inadequate cholinesterase inhibitor dosage. A key point line reads: if edrophonium improves strength the dose is too low, increase it; if edrophonium worsens weakness the dose is too high, decrease it."},
        {t:"ai", title:"Foundation: why more acetylcholine can make a myasthenic weaker", items:[
          {p:"From the trans: excessive acetylcholine continuously stimulates the nicotinic receptors, the muscle membrane remains depolarized and cannot repolarize, and since repolarization is needed before another contraction can occur the muscle becomes weak, similar to a depolarizing neuromuscular blockade. The rest of this box is an AI explanation of the steps."},
          {why:[
            {icon:"1", tone:"teal", title:"Contraction needs a cycle, not a state", text:"Acetylcholine opens the nicotinic channel, sodium enters, the end plate depolarizes, an action potential spreads, calcium is released and the muscle contracts.", why:"The membrane must then repolarize before the next action potential can be generated."},
            {icon:"2", tone:"orange", title:"Too much transmitter holds the channel open", text:"With the enzyme heavily inhibited, acetylcholine is never cleared, so the end plate stays depolarized.", why:"A permanently depolarized membrane cannot fire again: this is depolarization block."},
            {icon:"3", tone:"red", title:"The result looks like the disease", text:"The patient becomes weaker, which is why adding edrophonium to an overmedicated myasthenic worsens the weakness.", why:"The same sign, weakness, has two opposite causes, and the edrophonium test is what tells them apart."},
            {icon:"4", tone:"violet", title:"The fix is to take drug away", text:"Reducing the acetylcholinesterase inhibitor lets acetylcholine be degraded again and the membrane repolarize.", why:"Normal contraction then resumes."}
          ]}
        ]},
        {t:"key", label:"Doc's explanation and analogy {HL}", items:[
          "\"Kung sobra ang acetylcholine nakabind sa nicotinic receptor, what would happen? It would affect the adjacent muscle, magkakaroon rin sila ng depolarization and neuromuscular blockade. Meron depolarizing neuromuscular blocker.\"",
          "Meron yung non-depolarizing like your succinylcholine that would inhibit the binding of acetylcholine to your receptor, while your depolarizing neuromuscular blocker, when they bind to the nicotinic receptor, they prolong binding and prolong depolarization, inhibiting or decreasing contraction, thus leading to weakness.",
          "Kaya yung kanina, sumobra siya ng acetylcholine, mataas na yung dose ng cholinesterase inhibitor: kung dati level 1 lang yung acetylcholine, dahil tumaas yung dose ng acetylcholinesterase inhibitor, naging level 2, so more nicotinic receptors would be depolarized or activated, causing more muscle depolarization.",
          "Pero yung kanina, kapag nag-improve, meaning kulang pa yung dose ng acetylcholinesterase inhibitor. For example, at dose 1 there are only 10 acetylcholine level, you need to increase the dose of acetylcholinesterase inhibitor to prolong the available acetylcholine in the synapse.",
          "Edrophonium can be used to evaluate whether the dose of acetylcholinesterase inhibitor is sufficient."
        ]},
        {t:"key", label:"Doc Icban acting with the F4s {HL}", items:[
          "When I bind to the nicotinic receptor, there would be sodium influx, depolarization, then muscle contraction.",
          "Paano dadami si acetylcholine? By inhibiting its degradation, kaya dadami na masstimulate niya at magiimprove ang contraction, by increasing the dose of cholinesterase inhibitor.",
          "But if sobra ang cholinesterase inhibitor, marami ng nastimulate, kaya lang nakabind lahat sa nicotinic receptor: there will be depolarization and no more muscle contraction.",
          "Ang next na gagawin ay bawasan ang cholinesterase inhibitor, para more nicotinic receptors would be available for contraction.",
          "Nicotine binding to receptors → Na⁺ influx → excitatory postsynaptic potential → K⁺ influx → action potential → release of Ca²⁺ → contraction. Prolonged depolarization → weakness; therefore, more stimulant would aggravate the weakness."
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Trans question: why can direct-acting cholinomimetics not be used for the diagnosis of myasthenia gravis, and why is edrophonium preferred?", answer:"Because the only direct-acting drugs with nicotinic affinity are acetylcholine and carbachol, and neither can be used: acetylcholine has a duration of only seconds, so it is impractical, and carbachol causes persistent depolarization that worsens the weakness by producing a depolarization block. Edrophonium does not stimulate the receptor itself; it raises the patient's own acetylcholine by inhibiting acetylcholinesterase, temporarily increasing transmitter in the cleft and improving strength.", rationale:"The test depends on amplifying the endogenous signal, not on flooding the junction with an exogenous agonist."},
        {t:"head", text:"Treatment of myasthenia gravis"},
        {t:"prose", text:"Among the acetylcholinesterase inhibitors, the ones with affinity for the neuromuscular junction are the **PENA** group {OT}: **P**yridostigmine, **E**drophonium, **N**eostigmine and **A**mbenonium. Edrophonium is kept for diagnosis and assessment; the carbamates are used for treatment."},
        {t:"table", title:"Drugs used in myasthenia gravis", head:["Drug","Dosing interval","Role"], rows:[
          ["**Edrophonium**","Effect lasts about `10` minutes","**Diagnosis and assessment** only. Its extremely short duration means the effect wears off quickly and weakness returns almost immediately, so it is not used for long-term treatment"],
          ["**Neostigmine**","Every `4` hours","Treatment. Doc gives its duration of action as approximately `4` hours"],
          ["**Pyridostigmine**","Every `6` hours","Treatment, and the more efficacious of the two: Doc gives its duration as approximately `12` hours, so it needs less frequent dosing and is more convenient for long-term management"],
          ["**Ambenonium**","Every `6` hours","Treatment"]
        ]},
        {t:"figure", slot:"m9-f14", label:"Figure No. 12", caption:"Treatment of myasthenia gravis.", describes:"A chart with neostigmine, duration under `2` hours, on one side and pyridostigmine and ambenonium, duration over `3` hours, on the other, both pointing to muscle strength and then down to myasthenia gravis."},
        {t:"key", label:"Trans questions and their answers {OT}", items:[
          "Why are **neostigmine and pyridostigmine** the drugs of choice for myasthenia gravis? Because edrophonium's effect is far too short to treat with; the carbamates (PAN: pyridostigmine, ambenonium, neostigmine) are medium acting, `30` minutes to `6` hours, and can be titrated.",
          "**Why is pyridostigmine more efficacious than neostigmine?** Longer duration of action.",
          "Why are **organophosphates** not used in the management of myasthenia? They are irreversible, so the dose cannot be titrated; once bound, the effect cannot simply be stopped, and excessive cholinergic stimulation such as fasciculations, excessive muscle contraction or cholinergic crisis cannot be undone because the drug stays permanently bound to acetylcholinesterase. The trans adds that this may lead to seizure.",
          "Why are **direct-acting drugs** not the drug of choice? They would aggravate the depolarization, and acetylcholine and carbachol are the only direct cholinomimetics with nicotinic selectivity and affinity."
        ]},
        {t:"figure", slot:"m9-t2", label:"Table No. 3", caption:"Group, drug, uses and approximate duration of action (Katzung, p. 120).", describes:"A table in two groups. Alcohols: edrophonium, used in myasthenia gravis, ileus and arrhythmias, duration `5-15` minutes. Carbamates and related agents: neostigmine, used in myasthenia gravis and ileus, duration `0.5-4` hours; pyridostigmine, used in myasthenia gravis, duration `4-6` hours."},
        {t:"head", text:"Lambert-Eaton myasthenic syndrome (LEMS)"},
        {t:"prose", text:"**Lambert-Eaton myasthenic syndrome** looks like myasthenia gravis but the lesion is on the other side of the cleft. Normally an action potential opens **voltage-gated calcium channels (VGCCs)** in the nerve terminal, calcium enters, calcium triggers fusion of the acetylcholine vesicles and acetylcholine is released into the cleft. In LEMS, autoantibodies **block the presynaptic voltage-gated calcium channels**, so less calcium enters, less acetylcholine is released, and muscle weakness develops. The problem is on the calcium, not on the nicotinic receptors {OT}."},
        {t:"table", title:"Treatment of LEMS: the potassium channel antagonists (FAD)", head:["Item","Detail"], rows:[
          ["Drugs","**F**ampridine, **A**mifampridine, **D**alfampridine"],
          ["Mechanism","Potassium channel blockade → prolonged depolarization and repolarization → increased calcium influx → increased acetylcholine release → improved neuromuscular transmission. Unlike the drugs for myasthenia gravis, these do not act on nicotinic receptors: they block **presynaptic potassium channels**, thereby prolonging repolarization, that is, the action potential duration, which keeps the voltage-gated calcium channels open longer so more calcium enters and more acetylcholine is released"],
          ["How to think of them","Because they increase acetylcholine availability without directly stimulating receptors, they can be thought of as **indirect cholinomimetic-like agents**, although they are not classified as acetylcholinesterase inhibitors"],
          ["Adverse effects","They are **not selective** for the neuromuscular junction. They can enter the CNS and may cause **seizures**. They also affect cardiac potassium channels and may cause **QT prolongation** and **cardiac arrhythmias**"],
          ["Contraindications","Seizure disorders such as epilepsy; significant cardiac disease or a prolonged QT interval"]
        ]},
        {t:"figure", slot:"m9-f15", label:"Figure No. 13", caption:"The neuromuscular junction, with the sites of Lambert-Eaton myasthenic syndrome and of the aminopyridines.", describes:"A drawing of the nerve terminal and skeletal muscle: the choline transporter, acetylcholine vesicles, voltage-gated calcium channels labelled as the target of Lambert-Eaton myasthenic syndrome antibodies, potassium channels labelled as the site of amifampridine and 4-aminopyridine, acetylcholinesterase in the cleft, and nicotinic channels on the muscle membrane."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does an acetylcholinesterase inhibitor help in myasthenia gravis but a potassium channel blocker is used in LEMS? 2. Why is improvement after edrophonium ambiguous in a patient already on pyridostigmine?", answer:"1. In myasthenia gravis the receptors are the problem, so raising the transmitter concentration lets what receptors remain be used; in LEMS the release step is the problem, so the treatment must restore release, which the aminopyridines do by keeping the terminal depolarized long enough for calcium to enter. 2. Because weakness in a treated patient can mean either too little drug or too much: improvement after edrophonium points to underdosing, while worsening points to overdosing and depolarization block."}
      ]
    },
    {
      id: "m9-s6",
      title: "VI. Organ Effects: Eyes, Respiratory Tract, Gut and Glands",
      blocks: [
        {t:"head", text:"Eyes"},
        {t:"table", title:"Pilocarpine in the eye", head:["Item","Detail"], rows:[
          ["Class","**Direct-acting** cholinomimetic, an **alkaloid**, an **M3** receptor agonist"],
          ["Mnemonic","Pi**LO**CARP**I**NE: the **i** stands for **eye**"],
          ["Mechanism","Stimulates M3 receptors → contracts the **iris circular muscle** (==miosis==) → contracts the **ciliary muscle** → opens the **trabecular meshwork** → increases **aqueous humor outflow** → lowers ==intraocular pressure=="],
          ["Use","Can be used in **glaucoma**, although it is **no longer the drug of choice**, because newer medications such as timolol are generally preferred for better efficacy and tolerability"]
        ]},
        {t:"figure", slot:"m9-f16", label:"Figure No. 14", caption:"Drug effects on miosis and mydriasis, with the drainage pathway of aqueous humor.", describes:"Left, three eyes in a column: an eye treated with pilocarpine or carbachol showing miosis, that is, contraction of the pupil; an untreated eye in the middle; and an eye treated with atropine showing mydriasis, that is, dilation of the pupil. Right, a cross-section of the anterior chamber showing the dilator muscle, constrictor muscle, iris, cornea, the pathway for aqueous humor, the canal of Schlemm, the ciliary muscle, the lens, the suspensory ligaments and the ciliary body."},
        {t:"head", text:"Respiratory tract"},
        {t:"prose", text:"**Muscarinic stimulation** in the airway causes **bronchoconstriction** and **increases bronchial secretions**, through the **M3** receptor. This is why cholinomimetics are contraindicated in asthma and chronic obstructive pulmonary disease, and it is also why one of them is used deliberately as a diagnostic provocation."},
        {t:"table", title:"Methacholine in the airway", head:["Item","Detail"], rows:[
          ["Class","Direct-acting cholinomimetic, a choline ester"],
          ["Pharmacokinetics","**Resistant to acetylcholinesterase** degradation because of its methyl group"],
          ["Receptor profile","**Minimal nicotinic receptor activity**"],
          ["Not used to treat asthma","Because it **causes** bronchoconstriction, worsens airway obstruction and decreases vital capacity"],
          ["Used instead for","The **methacholine challenge test**, to diagnose airway hyperresponsiveness, that is, hyperreactive airway disease"],
          ["Mechanism of the test","Inhaled methacholine stimulates **M3** receptors → bronchoconstriction → patients with hyperresponsive airways develop an **exaggerated** bronchoconstriction, which is what makes the test positive"]
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Doc's true or false. 1. Methacholine is easily degraded by acetylcholinesterase. 2. Methacholine has nicotinic receptor affinity.", answer:"1. False. 2. False.", rationale:"1. The methyl group attached to the molecule makes it resistant to acetylcholinesterase. 2. Only CAN, that is carbachol and acetylcholine, have affinity for the nicotinic receptor."},
        {t:"head", text:"Gastrointestinal and genitourinary tract"},
        {t:"prose", text:"**M3** receptors mediate the effects on urination and on diarrhea. For the conditions below, **bethanechol** and **neostigmine** are the two drugs used: post-operative ileus, congenital megacolon, neurogenic bladder (both drugs), increasing the tone of the **lower esophageal sphincter (LES)** in patients with reflux esophagitis, and increasing peristalsis."},
        {t:"table", title:"Bethanechol versus neostigmine in the gut and bladder", head:["Feature","Bethanechol","Neostigmine"], rows:[
          ["Class","**Direct acting**","**Indirect acting**"],
          ["Problems treated","Gastrointestinal and genitourinary","Genitourinary problems only"],
          ["Selectivity","**Selective**: binds only muscarinic receptors, which reduces the adverse effects of nicotinic stimulation","**Non-selective**: has affinity for all, so it binds both muscarinic and nicotinic receptors"],
          ["Preference","**Drug of choice** compared with neostigmine","Second choice here, because of the extra nicotinic effects"]
        ]},
        {t:"head", text:"Glands"},
        {t:"prose", text:"Cholinomimetics increase **salivary secretion** through the **M3** receptor. Two drugs are used for dry mouth."},
        {t:"table", title:"Pilocarpine and cevimeline for dry mouth", head:["Drug","Points"], rows:[
          ["**Pilocarpine**","Was considered the first drug; also used in the eye to decrease intraocular pressure"],
          ["**Cevimeline**","Has a **long duration of action** and fewer adverse effects, so it is better tolerated"],
          ["Shared indication","Both are used to treat dry mouth in **Sjögren's syndrome**, or dry mouth caused by radiation damage to the salivary glands. The effect is an **increase in secretion**"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a drug that constricts the pupil lower intraocular pressure? 2. Why is bethanechol, not neostigmine, preferred for post-operative ileus?", answer:"1. Contraction of the ciliary muscle pulls on the scleral spur and opens the trabecular meshwork, the sieve through which aqueous humor leaves the anterior chamber; more outflow at the same production rate means a lower pressure. The miosis is the visible sign of the same muscarinic contraction. 2. Bethanechol is purely muscarinic, so it stimulates gut and bladder smooth muscle without the nicotinic effects at ganglia and skeletal muscle that neostigmine, which raises acetylcholine everywhere, cannot avoid."}
      ]
    },
    {
      id: "m9-s7",
      title: "VII. Organ Effects: CNS, and the Toxicity of Cholinomimetics",
      blocks: [
        {t:"head", text:"Alzheimer's disease"},
        {t:"prose", text:"In **Alzheimer's disease** there is a **decrease in cholinergic activity**, which is linked to memory loss. To increase that activity, the drug inhibits the enzyme that would degrade acetylcholine. Doc's mnemonic for the drugs is **TanDaRaG**."},
        {t:"key", label:"Why the indirect drugs and not the direct ones {MK}", items:[
          "The TanDaRaG drugs have affinity for **M1** receptors and are **lipophilic**, so they can cross the blood-brain barrier.",
          "The direct-acting drugs are **choline esters**, and choline esters are **not lipophilic**, so they cannot enter the central nervous system."
        ]},
        {t:"table", title:"The Alzheimer's drugs", head:["Drug","Points"], rows:[
          ["**Tacrine**","The first drug studied for Alzheimer's disease, but **rarely used** now because of its adverse effects; the common one is that it is **hepatotoxic**"],
          ["**Donepezil**","Given **once a day (OD)**. The **recommended** drug: less hepatotoxic and lipophilic"],
          ["**Rivastigmine**","Part of the TanDaRaG group; a carbamate"],
          ["**Galantamine**","Part of the TanDaRaG group"]
        ]},
        {t:"prose", text:"The adverse effects of these drugs follow from excessive cholinergic stimulation: **nasopharyngitis, diarrhea, nausea and vomiting**."},
        {t:"case", label:"Question", kind:"question", prompt:"Trans question: can a person without Alzheimer's disease take these drugs to improve memory?", answer:"No.", rationale:"Their mechanism is indirect: they raise the level of acetylcholine in the synaptic cleft. In Alzheimer's there is a loss of cholinergic fibres, so raising acetylcholine restores something that is missing. In a normal person there is already an adequate amount of cholinergic fibres, so the same drug produces excess cholinergic stimulation, which would result in seizure and would not improve memory."},
        {t:"head", text:"Antimuscarinic drug intoxication: the role of atropine and physostigmine"},
        {t:"prose", text:"**Atropine** is antimuscarinic: it blocks the binding of acetylcholine to the receptor, and it blocks **all** of them, M1 to M5. Other drugs with antimuscarinic effects are the **antihistamines**, especially the first-generation ones, and the **tricyclic antidepressants**. The drug of choice for antimuscarinic intoxication is **physostigmine**, because it crosses the blood-brain barrier, unlike the other cholinomimetics; supportive treatment is also used."},
        {t:"head", text:"Toxicity of direct-acting muscarinic stimulants"},
        {t:"key", label:"Mnemonic: DUMBBELS", items:[
          "Diarrhea · Urination · Miosis · Bronchoconstriction · Bradycardia · Emesis · Lacrimation · Salivation, the eight signs of ==muscarinic excess==.",
          "Treatment of cholinergic toxicity from direct muscarinic stimulation: give an **antagonist such as atropine**."
        ]},
        {t:"head", text:"Toxicity of direct-acting nicotinic stimulation"},
        {t:"key", label:"Mnemonic: M-T-W-Th-F", items:[
          "Muscle cramps · Tachycardia · Weakness · Twitching · Fasciculations, the signs of ==nicotinic excess==."
        ]},
        {t:"table", title:"Nicotinic toxicity: acute and chronic", head:["Item","Acute toxicity","Chronic toxicity"], rows:[
          ["Features","Central stimulant actions; skeletal muscle end plate depolarization; hypertension and cardiac arrhythmias; the symptoms of M-T-W-Th-F","**Nicotine addiction**"],
          ["Management","**Symptomatic**; **atropine** for patients with severe nicotinic stimulation; **diazepam** for patients presenting with seizures","**Smoking cessation**: nicotine gum, patch or inhaler; **varenicline**, a partial agonist at the nicotinic receptor; **bupropion**, although varenicline is more preferred"],
          ["Note on varenicline","–","Binding of acetylcholine to the nicotinic receptor modulates the release of other transmitters, so binding of varenicline to nicotinic receptors causes release of dopamine, to a lesser extent. The dose is titrated until the desired effect is reached"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is physostigmine, and not neostigmine, used for anticholinergic delirium? 2. Why does the same poison produce both DUMBBELS and M-T-W-Th-F?", answer:"1. The delirium is a central effect, so the antidote must reach the brain; physostigmine is a tertiary amine with greater lipid solubility and is the only carbamate that crosses the blood-brain barrier, while neostigmine's quaternary nitrogen keeps it out. 2. Acetylcholine acts at both receptor families; when the enzyme that clears it is inhibited, the transmitter accumulates at muscarinic sites in glands, smooth muscle and heart, giving DUMBBELS, and at nicotinic sites in ganglia and skeletal muscle, giving the muscle signs."}
      ]
    },
    {
      id: "m9-s8",
      title: "VIII. Cholinesterase Inhibitor Poisoning and Contraindications",
      blocks: [
        {t:"prose", text:"**Cholinergic poisoning** is an excess of cholinergic stimulation. The commonest real-world cause is **organophosphate** exposure, mostly from pesticides, so the environment in the history matters as much as the signs."},
        {t:"table", title:"Management of cholinesterase inhibitor poisoning, in order", head:["Step","What is done and why"], rows:[
          ["**Maintenance of vital signs**","How do you know there is organophosphate poisoning? Check the signs and symptoms of muscarinic excess, and the environment in the history; for organophosphate poisoning it is mostly pesticides"],
          ["**Decontamination**","The **first thing to do** in management, since organophosphates are readily absorbed through all parts of the body"],
          ["**Atropine**","The **initial drug of choice**. It only addresses the **muscarinic** excess, so other drugs must also be given"],
          ["**Pralidoxime**","Administered **before aging**, while the alkylation of the phosphorus has yet to happen. It is an **acetylcholinesterase regenerator**: it reactivates the organophosphate-acetylcholinesterase conjugate by attacking the conjugated phosphorus to form a phospho-oxime, regenerating the active enzyme. Early treatment ensures the oxime reaches the phosphorylated enzyme before complete aging; once aging has occurred, even pralidoxime cannot reverse the poisoning. The trans adds that pralidoxime is unfortunately not available, which makes **atropine** the practical drug of choice for organophosphate inhibitor toxicity"],
          ["**Benzodiazepine**","Addresses the **seizure**"]
        ]},
        {t:"key", label:"What to give in cholinergic poisoning {MK}", items:[
          "**Atropine**: it blocks all of the muscarinic receptors.",
          "**Pralidoxime**: it regenerates acetylcholinesterase, but only **before aging**.",
          "**Pyridostigmine pre-treatment**: used as prophylaxis against organophosphate exposure, because pyridostigmine can bind the enzyme first and so prevent further binding of the organophosphate. The trans cites the Persian Gulf war zone syndrome, where soldiers exposed to organophosphate used prophylaxis such as pyridostigmine."
        ]},
        {t:"table", title:"Contraindications to the cholinomimetics", head:["Contraindication","Remarks"], rows:[
          ["**Asthma**","Due to aggravation of bronchoconstriction"],
          ["**COPD**","Aggravation of bronchoconstriction"],
          ["**Urinary or gastrointestinal obstruction**","**Bethanechol and neostigmine are contraindicated** in obstruction, because they would aggravate it. Cholinomimetic drugs increase motility, hence the obstruction worsens"],
          ["**Acid peptic disease**","Causes increased acid secretion by stimulation of **M1** receptors"],
          ["**Cardiovascular disease with bradycardia, hypotension and hyperthyroidism**","A muscarinic agonist may precipitate **atrial fibrillation** in a patient with hyperthyroidism, because of the increased risk of developing atrial fibrillation"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is atropine alone not enough in organophosphate poisoning? 2. Why would pyridostigmine, itself a cholinesterase inhibitor, protect against a nerve agent?", answer:"1. Atropine blocks only muscarinic receptors, so it reverses the DUMBBELS picture but does nothing for the nicotinic effects at the neuromuscular junction, where fasciculations, weakness and respiratory muscle failure arise; pralidoxime is needed to recover the enzyme itself, and a benzodiazepine for seizures. 2. It occupies the enzyme reversibly, so part of the enzyme pool is carbamylated and therefore unavailable for the irreversible organophosphate to phosphorylate; when the carbamate wears off, that protected enzyme is released intact."}
      ]
    },
    {
      id: "m9-s9",
      title: "IX. Cholinoceptor Blocking Drugs: the Nicotinic Blockers",
      blocks: [
        {t:"prose", text:"**Cholinoceptor blocking drugs** block the binding of acetylcholine to the receptor. They are divided into **muscarinic** and **nicotinic** blockers. The nicotinic blockers are in turn the **ganglion blockers**, which act at NN, and the **neuromuscular (NM) blockers**."},
        {t:"figure", slot:"m9-f17", label:"Figure No. 15", caption:"Classification of the cholinoceptor blockers.", describes:"A chart. Cholinoceptor-blockers split into muscarinic and nicotinic. Muscarinic divides into natural (atropine, scopolamine) and synthetic, and synthetic into tertiary amines (darifenacin, oxybutynin, solifenacin, tolterodine, benztropine for M1) and quaternary amines (clidinium, anisotropine, mepenzolate, methscopolamine, propantheline, oxyphenonium, trospium). Nicotinic divides into ganglion blockers and NM blockers."},
        {t:"head", text:"Ganglion blockers"},
        {t:"key", label:"Where the transmitters are, and why that matters {MK}", items:[
          "**All preganglionic neurons release acetylcholine.**",
          "**All sympathetic postganglionic neurons release norepinephrine**, except those to the sweat glands, which release acetylcholine.",
          "**All parasympathetic postganglionic neurons release acetylcholine.**",
          "Ganglion blockers block the ganglion, so they affect **both the sympathetic and the parasympathetic** systems, and the adrenal medulla as well."
        ]},
        {t:"prose", text:"The main effect is a **decrease in arteriolar blood pressure** from block of the sympathetic ganglia, giving arteriolar vasodilation and loss of cardiovascular reflexes. Normally, when a person stands, vasoconstriction normalizes the blood pressure; if the sympathetic ganglia are blocked no α1 adrenoceptor is stimulated, so there is no vasoconstriction, peripheral resistance falls, and the characteristic adverse effect is ==orthostatic hypotension==. The trans notes that the NM blockers will be discussed further in the finals."},
        {t:"figure", slot:"m9-f18", label:"Figure No. 16", caption:"Ganglionic transmitters in the autonomic and somatic systems.", describes:"A diagram comparing the autonomic and somatic outflows. On the autonomic side, sympathetic innervation of the adrenal medulla, the sympathetic and the parasympathetic pathways each start with a preganglionic neuron releasing acetylcholine onto a nicotinic receptor; the adrenal medulla then releases epinephrine into the blood, the sympathetic postganglionic neuron releases norepinephrine onto an adrenergic receptor, and the parasympathetic postganglionic neuron releases acetylcholine onto a muscarinic receptor. On the somatic side there is no ganglion: the neuron runs directly to striated muscle and releases acetylcholine onto a nicotinic receptor."},
        {t:"key", label:"Mnemonic: THM for the ganglion blockers {OT}", items:[
          "Site of action: the adrenal medulla and the **sympathetic and parasympathetic ganglia**.",
          "**T**etraethylammonium (TEA) · **H**examethonium · **M**ecamylamine."
        ]},
        {t:"table", title:"Table No. 4 · The ganglion blockers", head:["Agent","Note"], rows:[
          ["**Hexamethonium**","The **first antihypertensive class**; the prototype"],
          ["**Mecamylamine**","Oral; **CNS penetrant**; researched for nicotine dependence"],
          ["**Tetraethylammonium (TEA)**","Short-acting intravenous agent; used in hypertensive emergencies and for controlled hypotension"]
        ]},
        {t:"head", text:"Neuromuscular blockers"},
        {t:"table", title:"Table No. 5 · Non-depolarizing versus depolarizing NM blockers", head:["Feature","Non-depolarizing (competitive)","Depolarizing"], rows:[
          ["Examples","Rocuronium, vecuronium, atracurium, cisatracurium, tubocurarine","**Succinylcholine**"],
          ["Mechanism","**Competitive NN antagonist**: blocks acetylcholine from binding","**NN agonist**: persistent depolarization (Phase I)"],
          ["Fasciculations","Absent","Present initially, then flaccid paralysis"],
          ["Reversal","**Neostigmine**, with an antimuscarinic; **sugammadex** for rocuronium and vecuronium","None: it is metabolized by plasma cholinesterase"],
          ["Key hazards","Prolonged block; histamine release with some agents","**Malignant hyperthermia**, hyperkalemia and apnea"]
        ]},
        {t:"prose", text:"**Non-depolarizing NM blockers** are antagonists: they bind nicotinic receptors and compete with acetylcholine, causing weakness because they inhibit its binding. **Depolarizing NM blockers** are agonists: they bind the nicotinic receptor and prolong the depolarization, producing a neuromuscular blockade. That is why the initial effect is muscle contraction, but the later effect is weakness or flaccid paralysis. With **succinylcholine** the effect varies with the muscle: it affects the small muscles first and the large ones last. The cause of toxicity or death is **respiratory failure**."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a ganglion blocker lower blood pressure although it blocks the parasympathetic ganglia too? 2. Why does succinylcholine first make the muscle twitch and then paralyse it?", answer:"1. At rest the vasculature is held at a given tone almost entirely by sympathetic outflow, with no parasympathetic supply to most vessels, so removing both arms removes the sympathetic tone and nothing opposes the fall. 2. It is an agonist, so the first thing it does is depolarize the end plate, which produces fasciculations; because it is not cleared by acetylcholinesterase, the depolarization persists, the membrane cannot repolarize, and no further action potential can be generated, so flaccid paralysis follows."}
      ]
    },
    {
      id: "m9-s10",
      title: "X. Muscarinic Blockers and Atropine",
      blocks: [
        {t:"prose", text:"The muscarinic blockers are classified as **natural** or **synthetic**. The natural ones are **atropine** and **scopolamine**. The synthetic ones are divided into **tertiary amines**, which can cross the blood-brain barrier, and **quaternary amines**, which cannot."},
        {t:"key", label:"Mnemonic: DOSTb for the tertiary amines", items:[
          "**D**arifenacin · **O**xybutynin · **S**olifenacin · **T**olterodine · **b**enztropine (M1).",
          "Quaternary amines, which do not enter the CNS, include **trospium**, clidinium, anisotropine, mepenzolate, methscopolamine, propantheline and oxyphenonium."
        ]},
        {t:"table", title:"Muscarinic subtypes: properties and selective antagonists", head:["Subgroup","Primary locations","Dominant effector system","Antagonists"], rows:[
          ["**M1**","Nerves","↑IP3, ↑DAG","Pirenzepine, telenzepine, dicyclomine, trihexyphenidyl"],
          ["**M2**","Heart, nerves, smooth muscle","↓cAMP, ↑K⁺ channel current","Gallamine, 3-methoctramine, AF-DX 116"],
          ["**M3**","Glands, smooth muscle, endothelium","↑IP3, ↑DAG","4-DAMP, darifenacin, solifenacin, oxybutynin, tolterodine, tiotropium"],
          ["**M4**","Spleen, duodenum, small intestine, testis","↓cAMP, ↑K⁺ channel current","AF-DX 384, dicyclomine, PCS1055"],
          ["**M5**","Placenta, testis","↑IP3, ↑DAG","Xanomeline, ML381"]
        ]},
        {t:"key", label:"What each subtype is blocked for {MK}", items:[
          "**M1**: used in the management of **Parkinson's disease**, to reduce the tremor.",
          "**M2**: if M2 is inhibited → ==tachycardia==.",
          "**M3**: has selectivity. **Darifenacin and solifenacin**, selective for M3, are used for **overactive bladder**. M3 drives urination, so giving an antagonist causes retention of urine.",
          "**M4 and M5**: not well studied."
        ]},
        {t:"head", text:"Atropine"},
        {t:"table", title:"Atropine at a glance", head:["Item","Detail"], rows:[
          ["Class","**Natural** choline receptor blocker"],
          ["Selectivity","**Nonselective**: covers **M1 to M5**"],
          ["Mechanism","**Competitive** antagonism. Acetylcholine binds the muscarinic receptor; atropine and scopolamine bind the same receptor competitively and displace it. If the dose of acetylcholine is increased, the effect of atropine may be overcome: the **efficacy is maintained** and only the **potency** of the agonist appears changed"],
          ["Eye","**Mydriasis** and **cycloplegia**, that is, loss of accommodation. The trans line is that a cholinomimetic first causes miosis; give atropine and it causes dilation and cycloplegia"],
          ["Gut","Muscarinic stimulation increases motility; atropine **decreases** motility, so it is an **antispasmodic**"],
          ["Skin","Hyperthermia and dryness, because M3 drives gland secretion and inhibiting M3 stops it"]
        ]},
        {t:"ai", title:"Foundation: why atropine first slows the heart and then speeds it up", items:[
          {p:"From the trans: at a LOW DOSE atropine causes a slight decrease in heart rate, that is, bradycardia, because presynaptic M1 autoreceptors are blocked and more acetylcholine is released; at a HIGH DOSE it increases the heart rate by blocking M2 receptors, giving tachycardia. The rest of this box is an AI explanation of the steps."},
          {why:[
            {icon:"1", tone:"teal", title:"M1 on the nerve terminal is an autoreceptor", text:"Presynaptic M1 receptors are inhibitory: when acetylcholine activates them, further release of acetylcholine is damped down.", why:"The trans puts it as M1 sitting pre-synaptically, sa taas, and inhibiting release once stimulated."},
            {icon:"2", tone:"orange", title:"A small dose reaches the autoreceptor first", text:"Blocking M1 takes the brake off release, so **more** acetylcholine reaches the node.", why:"More transmitter at an unblocked M2 receptor means a slightly slower heart: bradycardia."},
            {icon:"3", tone:"violet", title:"A larger dose occupies the cardiac M2 receptor", text:"Once M2 at the sinoatrial node is blocked, the extra acetylcholine has nowhere to act.", why:"Vagal slowing is removed altogether and the rate rises: tachycardia."},
            {icon:"4", tone:"red", title:"So the sign depends on the dose", text:"The same drug produces opposite cardiac effects at opposite ends of its dose range.", why:"This is the classic exam trap, and it is why atropine is given in a full dose, not a timid one, for symptomatic bradycardia."}
          ]}
        ]},
        {t:"note", label:"AI suggests", text:"The trans writes in one place that \"as you increase the dose of Atropine, it would block the SA node thereby causing bradycardia\", and in another that a high dose blocks M2 and causes tachycardia. The second is the standard pharmacology and is what the rest of the trans teaches: blocking the inhibitory M2 receptor at the sinoatrial node removes vagal slowing and raises the rate. The first sentence looks like a typographical slip for tachycardia."},
        {t:"key", label:"Atropine toxicity: the Halloween picture", items:[
          "The trans line is \"Pag sumobra ka sa Atropine, magmumukhang Halloween\", that is, an overdose of atropine makes you look like Halloween.",
          "**Skin**: hyperthermia and dryness, from inhibition of M3 gland secretion.",
          "**Eye**: mydriasis and cycloplegia.",
          "**Heart**: bradycardia at a low dose, tachycardia at a high dose.",
          "**Gut and bladder**: the opposite of the muscarinic picture, so constipation and urinary retention instead of diarrhea and urination."
        ]},
        {t:"figure", slot:"m9-f19", label:"Figure No. 17", caption:"Atropine: its site of action and the dose-dependent toxic picture.", describes:"Left, scopolamine, atropine and acetylcholine drawn competing for the muscarinic receptor. Right, a skeleton figure with mydriasis labelled at the eyes and a dose scale rising from `0.5` mg to more than `10.0` mg: slight cardiac slowing and some dryness of the mouth with inhibition of sweating at the low end, then a rapid heart rate with palpitations, marked dryness of the mouth, dilation of the pupils and some blurring of near vision, and at the top hallucinations and delirium coma."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a competitive antagonist leave efficacy unchanged? 2. Why does atropine dry the skin and raise the temperature?", answer:"1. Because it occupies the receptor reversibly and can be displaced: adding more agonist restores the full maximal response, so only the apparent potency shifts, which is the definition of competitive antagonism. 2. Sweat glands are driven by muscarinic M3 receptors on sympathetic cholinergic fibres; blocking them stops sweating, so the skin is dry and the main route of heat loss is shut off, giving hyperthermia."}
      ]
    },
    {
      id: "m9-s11",
      title: "XI. Antimuscarinic Organ Effects and Clinical Applications",
      blocks: [
        {t:"head", text:"Central nervous system"},
        {t:"table", title:"Antimuscarinics in the CNS", head:["Indication","Detail"], rows:[
          ["**Parkinson's disease**","There is **excess cholinergic activity** and a **deficiency of dopaminergic activity**. The target is the **M1** receptor. Give **trihexyphenidyl** with levodopa, or **benztropine**, for the management of tremors"],
          ["**Antipsychotic-induced extrapyramidal effects (EPS)**","Managed with the same antimuscarinic approach"],
          ["**Motion sickness**","Through **M3 and M4** receptors: give **scopolamine**"]
        ]},
        {t:"head", text:"Eyes"},
        {t:"prose", text:"Antimuscarinics cause **mydriasis** and **cycloplegia** before retraction. Atropine is **not the primary drug of choice**; other drugs can be used to cause dilation, for example **phenylephrine**. **Homatropine** is used to prevent **synechia**, that is, adhesion of the iris."},
        {t:"table", title:"Table No. 6 · Antimuscarinic drugs used in ophthalmology", head:["Drug","Duration of effect","Usual concentration (%)"], rows:[
          ["**Atropine**","`5-6` days","`0.5-1`"],
          ["**Scopolamine**","`3-7` days","`0.25`"],
          ["**Homatropine**","`12-24` hours","`2-5`"],
          ["**Cyclopentolate**","`3-6` hours","`0.5-2`"],
          ["**Tropicamide**","`15-60` minutes","`0.5-1`"]
        ]},
        {t:"figure", slot:"m9-t3", label:"Table No. 7", caption:"Autonomic drugs for ophthalmic use (Goodman & Gilman, 14th edition, Chapter 74).", describes:"A table of drug class, formulation, indications and ocular side effects. Cholinergic agonists: acetylcholine `1%` solution for miosis in surgery, with corneal edema; carbachol `0.01%` for miosis in surgery and glaucoma, with corneal edema, miosis, induced myopia, decreased vision, brow ache and retinal detachment; pilocarpine `1`, `2` and `4%` for glaucoma, miosis induction and miosis in surgery. Anticholinesterase agents: echothiophate `0.03` to `0.25%` for glaucoma and accommodative esotropia, with retinal detachment, miosis, cataract, pupillary block, glaucoma, iris cysts, brow ache and punctal stenosis. Muscarinic antagonists: atropine, scopolamine, homatropine, cyclopentolate and tropicamide for cycloplegia, mydriasis, iritis and uveitis, with photosensitivity and blurred vision of differing durations. Alpha adrenergic agonists: phenylephrine, apraclonidine, brimonidine, naphazoline and tetrahydrozoline. Beta adrenergic antagonists: betaxolol, timolol, carteolol and levobunolol for glaucoma and ocular hypertension."},
        {t:"note", label:"Source note", text:"The trans marks this ophthalmic table with the line that Doc will include one question from it."},
        {t:"prose", text:"For the management of eye problems the autonomic drugs for ophthalmic use are the cholinergic agonists such as acetylcholine, carbachol and pilocarpine, and the acetylcholinesterase inhibitors; **echothiophate** can be used but its adverse effects include retinal detachment and glaucoma."},
        {t:"head", text:"Respiratory tract"},
        {t:"table", title:"Inhaled antimuscarinics", head:["Drug","Selectivity","Dosing and use"], rows:[
          ["**Ipratropium**","**Non-selective**: inhibits M1, M2 and M3","Short half-life, given **qid**, that is four times a day"],
          ["**Aclidinium**","–","Given **bid**, that is twice a day"],
          ["**Tiotropium**","**More selective for M3**","Long half-life, given **od**, that is once a day. The drug of choice for COPD"],
          ["**Umeclidinium**","–","Affects the lungs; used for the management of COPD"]
        ]},
        {t:"head", text:"Heart"},
        {t:"prose", text:"**Atropine** may be considered in the initial treatment of patients with acute myocardial infarction in whom excessive vagal tone causes **sinus bradycardia** or **AV nodal block**: it blocks the vagal stimulation and so reduces the bradycardia."},
        {t:"head", text:"Gastrointestinal tract"},
        {t:"table", title:"Antimuscarinics in the gut", head:["Drug","Use and note"], rows:[
          ["**Pirenzepine**","Peptic ulcer. **M1** blockade inhibits gastric acid secretion at higher doses"],
          ["**Telenzepine**","Peptic ulcer. M1 blockade inhibits gastric acid secretion at higher doses. **PPIs are preferred** for the management of peptic ulcer disease over telenzepine"],
          ["**Dicyclomine hydrochloride**","A **weak** muscarinic receptor antagonist with **nonspecific direct spasmolytic effects** on gastrointestinal smooth muscle; mostly antispasmodic. Occasionally used in the treatment of **diarrhea-predominant irritable bowel syndrome**. At therapeutic doses the incidence of xerostomia, blurred vision and central muscarinic disturbance is relatively low, because the drug has limited penetration into the CNS"]
        ]},
        {t:"head", text:"Genitourinary tract: overactive bladder"},
        {t:"prose", text:"Atropine and the antimuscarinic drugs have been used to provide symptomatic relief in the treatment of **urinary urgency** caused by minor inflammatory disorders. If a cholinomimetic causes urination, then an **anticholinergic acting at M3** is what treats an **overactive bladder**. These drugs are used with precaution in **benign prostatic hyperplasia**, because they might aggravate urinary incontinence in such a patient, although they can be used if the problem is urinary stasis."},
        {t:"key", label:"Mnemonic: DOST for overactive bladder", items:[
          "**D**arifenacin: once a day, **less CNS effects**.",
          "**O**xybutynin: has selectivity for M3 but **high adverse effects**.",
          "**S**olifenacin: once a day, **less CNS effects**.",
          "**T**olterodine, plus **trospium** (less CNS effects), **propiverine** and **fesoterodine**.",
          "**Darifenacin and solifenacin** have the **highest specificity for M3** and a long half-life, so they are **most preferred**, with fewer adverse effects. The trans notes that the drugs highlighted in green have less CNS effects and are more selective to M3."
        ]},
        {t:"figure", slot:"m9-f20", label:"Figure No. 18", caption:"The DOST drugs for overactive bladder, with the bladder they act on.", describes:"Left, a list with the shared -nacin and -ium endings highlighted: darifenacin, oxybutynin, solifenacin, tolterodine, trospium, propiverine, fesoterodine. Right, two bladders side by side: an overactive bladder with the urge to urinate although almost empty, and a normal bladder with the urge to urinate with a full bladder, labelled DOST : M3 : BLADDER."},
        {t:"head", text:"Adverse effects and the anticholinergic toxidrome"},
        {t:"key", label:"Mnemonic: ABCDS for the adverse effects", items:[
          "**A**gitation · **B**lurred vision · **C**onstipation and confusion · **D**ry mouth · **S**tasis of urine."
        ]},
        {t:"table", title:"The anticholinergic toxidrome", head:["Sign","The saying"], rows:[
          ["**Hyperthermia**","\"hot as a hare\""],
          ["**Dry mucosa**","\"dry as a bone\""],
          ["**Flushed skin**","\"red as a beet\""],
          ["**Dilated pupils**","\"blind as a bat\""],
          ["**Confusion and delirium**","\"mad as a hatter\""],
          ["**Ileus**","\"stuffed as a pipe\""],
          ["**Urinary retention**","\"full as a flask\""]
        ]},
        {t:"prose", text:"The trans ties the whole picture back to the Halloween image it uses for atropine toxicity, which it numbers Figure No. 1 under the toxidrome heading and which is shown in the previous section, and the treatment of the toxidrome is **supportive**; for the delirium specifically, **physostigmine** is the suggested drug, because it crosses the blood-brain barrier."},
        {t:"key", label:"Contraindications to the antimuscarinics", items:[
          "**Angle-closure glaucoma**, because mydriasis narrows the drainage angle further.",
          "**Benign prostatic hyperplasia**, because of urinary retention.",
          "**Gastric ulcer**."
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is tiotropium preferred over ipratropium in COPD? 2. Why are antimuscarinics contraindicated in angle-closure glaucoma when pilocarpine is used to treat glaucoma?", answer:"1. Tiotropium is more selective for M3 and has a long half-life, so it is given once a day rather than four times, which improves adherence and limits the M1 and M2 effects that ipratropium's non-selectivity brings. 2. They are opposites at the same receptor: pilocarpine contracts the iris and ciliary muscle, opening the trabecular meshwork and increasing outflow, whereas an antimuscarinic dilates the pupil, which crowds the iris into the drainage angle and can close it completely."}
      ]
    },
    {
      id: "m9-s12",
      title: "XII. Practice Questions and Post-Test from the Trans",
      blocks: [
        {t:"prose", text:"These are the questions printed in the trans itself, with the answers and the reasoning the trans gives. They are worth working through on their own, because they show the shape the examiner uses."},
        {t:"case", label:"Question", kind:"question", prompt:"1. Following abdominal surgery, a patient experiences urinary retention. Urinary obstruction was ruled out in this patient. Which strategy would be helpful in promoting urination? A. Activating nicotinic receptors. B. Inhibiting the release of acetylcholine. C. Inhibiting the cholinesterase enzyme. D. Blocking muscarinic receptors.", answer:"C. Inhibiting the cholinesterase enzyme. The drug is neostigmine.", rationale:"Urination needs muscarinic M3 activity: detrusor contraction with sphincter relaxation. Raising acetylcholine by inhibiting its breakdown supplies that; blocking muscarinic receptors would make the retention worse."},
        {t:"case", label:"Question", kind:"question", prompt:"2. After ingesting a liquid from an unlabelled bottle found next to her bed, apparently in an attempt to commit suicide, an elderly woman who lives in a farmhouse is brought to the emergency room in a critical condition. She had diarrhea, frequent urination, convulsions, breathing issues, miosis and excessive salivation when she first showed up. Which of the following is correct regarding this patient? A. She most likely consumed an organophosphate pesticide. B. The symptoms are consistent with sympathetic activation. C. Her symptoms can be treated using an anticholinesterase agent. D. Her symptoms can be treated using a cholinergic agonist.", answer:"A. She most likely consumed an organophosphate pesticide. The drug is atropine.", rationale:"The picture is DUMBBELS, that is, muscarinic excess, and the farmhouse setting points to a pesticide. An anticholinesterase or a cholinergic agonist would add to the excess rather than treat it."},
        {t:"case", label:"Question", kind:"question", prompt:"3. Radiation therapy was given to a 50-year-old woman who had a cancerous growth in her neck. Because of the radiation her salivary secretion decreased and she has a dry mouth (xerostomia). Which medication would be most effective in treating this patient's xerostomia? A. Acetylcholine. B. Pilocarpine. C. Echothiophate. D. Atropine.", answer:"B. Pilocarpine. The trans adds that another drug would be cevimeline.", rationale:"Salivary secretion is driven by M3 receptors. Pilocarpine is a muscarinic alkaloid with strong affinity for the salivary glands; acetylcholine is destroyed too quickly to use, and atropine would worsen the dryness."},
        {t:"case", label:"Question", kind:"question", prompt:"4. A 3-year-old child is admitted to the emergency department after taking a drug from her parents' medicine cabinet and swallowing multiple tablets. Signs suggest the drug is cholinomimetic with little or no vascular effect, little or no CNS effect, and a duration of action of about `2-4` hours. Which of the following is the most likely cause of these effects? A. Acetylcholine. B. Bethanechol. C. Neostigmine. D. Physostigmine.", answer:"C. Neostigmine.", rationale:"The trans reasons it out: little or no vascular effect means the drug does not directly activate the receptor, which excludes acetylcholine and bethanechol; little or no CNS effect with a duration of about `2-4` hours points to neostigmine, because physostigmine crosses the blood-brain barrier."},
        {t:"case", label:"Question", kind:"question", prompt:"5. A male patient, aged 50, has been identified as having chronic obstructive pulmonary disease. His doctor wants to give him a once- or twice-daily dose of an inhaled anticholinergic. What medication is best for this patient? A. Atropine. B. Ipratropium. C. Tiotropium. D. Trospium.", answer:"C. Tiotropium.", rationale:"The anticholinergic drugs for COPD are ipratropium, tiotropium, umeclidinium and aclidinium. Ipratropium is given four times a day; tiotropium is given once a day and is the drug of choice. Trospium in the same list is the M3 drug for the bladder, not the lung."},
        {t:"case", label:"Question", kind:"question", prompt:"6. Which is the most effective drug for motion sickness for a person planning to go on a cruise?", answer:"Scopolamine.", rationale:"Motion sickness is handled through M3 and M4 receptors in the central vestibular pathway, and scopolamine is the natural tertiary-amine antimuscarinic that reaches the brain."},
        {t:"table", title:"Drug of choice: the trans's own list", head:["Situation","Drug of choice","Why"], rows:[
          ["**Anticholinesterase poisoning**","**Atropine**","It blocks the muscarinic excess that is killing the patient"],
          ["Rapid-onset **mushroom poisoning** with predominant muscarinic excess symptoms","**Atropine**","Muscarine is a direct muscarinic agonist, so the antidote is a muscarinic antagonist"],
          ["**Organophosphate poisoning**","**Pralidoxime**","It regenerates acetylcholinesterase, provided it is given before aging"],
          ["**Delirium caused by anticholinergic agents**","**Physostigmine**","Because it crosses the blood-brain barrier"]
        ]},
        {t:"head", text:"Post-test"},
        {t:"case", label:"Question", kind:"question", prompt:"Post-test 1. True or false: the primary cardiovascular effects of muscarinic agonists are a reduction in peripheral vascular resistance and changes in heart rate.", answer:"True.", rationale:"The effects are through M2, which is inhibitory and decreases the heart rate, and M3, which gives vasodilation and so decreases peripheral resistance. The trans contrasts this with the adrenergic side: among the sympathomimetic-related drugs, bradycardia is caused by the -olol drugs, that is, the beta blockers, which are sympatholytic, and reduced peripheral resistance is produced by prazosin, an alpha-1 blocker. It also recalls that in BPH with hypertension the drugs of choice are the alpha adrenoceptor blockers, and the drug of choice for BPH alone is tamsulosin."},
        {t:"case", label:"Question", kind:"question", prompt:"Post-test 2. True or false: muscarinic stimulants dilate the smooth muscle of the bronchial tree.", answer:"False.", rationale:"Parasympathetic muscarinic stimulation with methacholine contracts bronchial smooth muscle, giving bronchoconstriction. Bronchodilation comes from the muscarinic antagonist ipratropium on the parasympathetic side, or from a β2 agonist such as salbutamol on the sympathetic side."},
        {t:"case", label:"Question", kind:"question", prompt:"Post-test 3 and 4. True or false: edrophonium is sometimes used as a diagnostic test for myasthenia. And: which drug is used in the diagnosis of myasthenia gravis?", answer:"True; edrophonium.", rationale:"Administer `2` and `8` mg: improvement suggests myasthenia. For the assessment of the adequacy of the acetylcholinesterase inhibitor in treating myasthenia, give `1-2` mg: if there is improvement, increase the dose; if there is weakness, reduce the dose."},
        {t:"case", label:"Question", kind:"question", prompt:"Post-test 5. Which of the following indirect-acting cholinomimetics is used for Alzheimer's disease? A. Pilocarpine. B. Donepezil. C. Neostigmine. D. Physostigmine.", answer:"B. Donepezil.", rationale:"The trans annotates the options: pilocarpine is direct acting and for the eye; neostigmine and physostigmine are indirect acting but are not the Alzheimer's drugs. The Alzheimer's group is TanDaRaG: tacrine, donepezil, rivastigmine and galantamine."}
      ]
    },
    {
      id: "m9-s13",
      title: "XIII. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "Muscarinic receptors are G protein-coupled: M1, M3 and M5 use Gq and raise IP3 and DAG and are excitatory; M2 and M4 use Gi, lower cAMP and are inhibitory, so M2 gives bradycardia. Nicotinic receptors are ion channels: NN in the autonomic ganglia and adrenal medulla, NM at the skeletal neuromuscular junction.",
          "Muscarinic agonists dilate vessels although vessels have no parasympathetic supply, because endothelial M3 releases nitric oxide; a low dose dilates before a higher dose slows the heart.",
          "Direct-acting choline esters are ABCCM: acetylcholine, bethanechol, carbachol, cevimeline and methacholine. All have muscarinic affinity, only CAN (carbachol and acetylcholine) have nicotinic affinity, a β-methyl group removes nicotinic potency, and carbachol and bethanechol are the most resistant to acetylcholinesterase and so the longest acting.",
          "Indirect-acting drugs inhibit acetylcholinesterase: alcohols bind by a hydrogen bond and are short acting (edrophonium, about `10` minutes), carbamates carbamylate the enzyme and are medium acting (neostigmine, physostigmine, pyridostigmine, `30` minutes to `6` hours), organophosphates phosphorylate it and are irreversible and long acting.",
          "Aging is the loss of an alkyl group from the phosphorylated enzyme. Pralidoxime before aging regenerates the enzyme; after aging nothing does, and only new enzyme synthesis restores activity.",
          "Myasthenia gravis: antibodies against the NM receptor. Edrophonium diagnoses and judges the dose (improvement means the dose is too low, worsening means it is too high); pyridostigmine, neostigmine and ambenonium treat; organophosphates never do, because they cannot be titrated. In LEMS the antibodies hit presynaptic calcium channels and the treatment is the potassium channel antagonists, FAD.",
          "Cholinergic excess is DUMBBELS for muscarinic and M-T-W-Th-F for nicotinic; treat with atropine first, then pralidoxime before aging, with decontamination first of all and a benzodiazepine for seizures. Physostigmine is the one antidote that reaches the brain, so it treats anticholinergic delirium.",
          "Blockers: ganglion blockers (hexamethonium, mecamylamine, TEA) hit both autonomic divisions and cause orthostatic hypotension; atropine blocks M1 to M5 competitively and gives the Halloween toxidrome; tiotropium once a day is the COPD drug of choice, and darifenacin and solifenacin are the most M3-selective drugs for overactive bladder."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Cholinoceptors",
    "Muscarinic receptors are G protein-coupled, nicotinic receptors are ion channels",
    "M1, M3, M5 → Gq → IP3 and DAG → excitatory",
    "M2, M4 → Gi → less cAMP → inhibitory, M2 gives bradycardia",
    "M1 → CNS and gastric parietal cells, acid secretion after vagal stimulation",
    "M2 → heart, lowers rate and contractility",
    "M3 → glands, smooth muscle, endothelium, miosis, bronchoconstriction, urination",
    "M3 on the endothelium releases nitric oxide, so vessels dilate without any nerve",
    "Low dose acetylcholine dilates first, a higher dose is needed to slow the heart",
    "NN → autonomic ganglia and adrenal medulla, excitatory",
    "NM → skeletal neuromuscular junction, depolarization then contraction",
    "All preganglionic neurons release acetylcholine, blood vessels have no nicotinic receptors",
    "## II. Direct-acting cholinomimetics",
    "Choline esters ABCCM → acetylcholine, bethanechol, carbachol, cevimeline, methacholine",
    "Choline esters are hydrophilic and do not cross the blood-brain barrier",
    "All choline esters bind muscarinic, only CAN (carbachol, acetylcholine) bind nicotinic",
    "β-methyl group reduces nicotinic potency → methacholine and bethanechol are purely muscarinic",
    "Carbamate substitution → carbachol is completely resistant to acetylcholinesterase",
    "Most susceptible to the enzyme is acetylcholine, least susceptible are carbachol and bethanechol",
    "Acetylcholine is not used clinically, it is hydrolyzed within seconds",
    "Bethanechol → genitourinary and gastrointestinal ileus, cevimeline → Sjögren's syndrome",
    "Alkaloids → pilocarpine, muscarine, arecoline",
    "Pilocarpine and arecoline are tertiary amines, muscarine is a quaternary amine",
    "Tertiary amines are lipophilic and cross the blood-brain barrier",
    "Acidification of urine speeds clearance of tertiary amines by ion trapping",
    "Varenicline is a partial agonist at the nicotinic receptor",
    "## III. Indirect-acting cholinomimetics",
    "They do not bind the receptor, they inhibit acetylcholinesterase and amplify acetylcholine",
    "The active site holds a triad of serine, histidine and glutamate",
    "Alcohols form a hydrogen bond → edrophonium, short acting",
    "Carbamates carbamylate the enzyme → neostigmine, physostigmine, pyridostigmine, medium acting",
    "Organophosphates phosphorylate the enzyme → echothiophate, sarin, parathion, malathion, irreversible",
    "Aging is loss of an alkyl group from the phosphorylated enzyme",
    "Pralidoxime before aging regenerates the enzyme, after aging it cannot",
    "Physostigmine is the only carbamate that crosses the blood-brain barrier",
    "Echothiophate breaks the organophosphate rule, it is poorly absorbed and stays out of the CNS",
    "TanDaRaG for Alzheimer's → tacrine, donepezil, rivastigmine, galantamine",
    "## IV. Duration of action",
    "Short acting → edrophonium, `30` to `60` second onset, about `10` minutes",
    "Medium acting → neostigmine, physostigmine, pyridostigmine, `30` minutes to `6` hours",
    "Long acting → echothiophate and the organophosphates, up to about `100` hours",
    "Aging can occur within `10` minutes with chemical warfare agents",
    "Edrophonium is the diagnostic drug because it is short acting with no CNS effect",
    "## V. Neuromuscular junction",
    "Myasthenia gravis → antibodies against the NM nicotinic receptor",
    "Antibodies reduce function, cross-link and internalize receptors, and lyse the membrane",
    "Earliest sign is ptosis, then progressive weakness",
    "Edrophonium test → `2` mg, then up to `8` mg, improvement suggests myasthenia",
    "Edrophonium `1-2` mg in a treated patient → improvement means the dose is too low",
    "Edrophonium `1-2` mg in a treated patient → weakness means the dose is too high",
    "Too much acetylcholine gives depolarization block, so the muscle cannot repolarize",
    "PENA have neuromuscular affinity → pyridostigmine, edrophonium, neostigmine, ambenonium",
    "Neostigmine every `4` hours, pyridostigmine and ambenonium every `6` hours",
    "Pyridostigmine is more efficacious because its duration is longer",
    "Organophosphates are never used in myasthenia because the dose cannot be titrated",
    "LEMS → antibodies block presynaptic voltage-gated calcium channels",
    "LEMS treatment FAD → fampridine, amifampridine, dalfampridine, potassium channel antagonists",
    "FAD risks are seizures, QT prolongation and arrhythmias",
    "## VI. Organ effects",
    "Pilocarpine → M3, miosis, ciliary contraction, opens the trabecular meshwork, lowers pressure",
    "Pilocarpine is no longer the drug of choice in glaucoma, timolol is preferred",
    "Muscarinic stimulation of the airway → bronchoconstriction and secretions through M3",
    "Methacholine is not used to treat asthma, it is used for the challenge test",
    "Bethanechol and neostigmine → post-op ileus, megacolon, neurogenic bladder, reflux, peristalsis",
    "Bethanechol is selective and muscarinic only, so it is the drug of choice over neostigmine",
    "Pilocarpine and cevimeline → dry mouth in Sjögren's syndrome and after radiation",
    "## VII. CNS and toxicity",
    "Alzheimer's has reduced cholinergic activity, so the enzyme is inhibited",
    "Tacrine is hepatotoxic and rarely used, donepezil is once a day and recommended",
    "Normal people must not take these drugs, excess stimulation causes seizures",
    "Physostigmine is the drug of choice for antimuscarinic intoxication",
    "Muscarinic excess DUMBBELS → diarrhea, urination, miosis, bronchoconstriction, bradycardia, emesis, lacrimation, salivation",
    "Nicotinic excess M-T-W-Th-F → muscle cramps, tachycardia, weakness, twitching, fasciculations",
    "Acute nicotinic toxicity → atropine for severe stimulation, diazepam for seizures",
    "Chronic nicotinic toxicity is addiction, treated with varenicline or bupropion",
    "## VIII. Poisoning and contraindications",
    "Order of management → vital signs, decontamination, atropine, pralidoxime, benzodiazepine",
    "Atropine is the initial drug of choice but covers only the muscarinic excess",
    "Pyridostigmine pre-treatment protects the enzyme from organophosphate binding",
    "Contraindicated in asthma and COPD because bronchoconstriction worsens",
    "Contraindicated in urinary or gastrointestinal obstruction because motility rises",
    "Contraindicated in acid peptic disease because M1 raises acid secretion",
    "Contraindicated in bradycardia, hypotension and hyperthyroidism, atrial fibrillation may follow",
    "## IX. Nicotinic blockers",
    "Ganglion blockers THM → tetraethylammonium, hexamethonium, mecamylamine",
    "They block sympathetic and parasympathetic ganglia and the adrenal medulla",
    "Main effect is arteriolar vasodilation with loss of reflexes, so orthostatic hypotension",
    "Hexamethonium was the first antihypertensive class, mecamylamine is CNS penetrant",
    "Non-depolarizing NM blockers are competitive antagonists, no fasciculations, reversed by neostigmine",
    "Depolarizing NM blocker succinylcholine is an agonist, fasciculations then flaccid paralysis",
    "Death from a neuromuscular blocker is by respiratory failure",
    "## X. Muscarinic blockers",
    "Natural → atropine and scopolamine, synthetic → tertiary and quaternary amines",
    "Tertiary amines DOSTb cross the blood-brain barrier, quaternary amines such as trospium do not",
    "Atropine is nonselective from M1 to M5 and acts competitively",
    "Low dose atropine blocks presynaptic M1 → more acetylcholine → bradycardia",
    "High dose atropine blocks M2 at the node → tachycardia",
    "Atropine gives mydriasis, cycloplegia, dry hot skin and reduced gut motility",
    "## XI. Antimuscarinic uses",
    "Parkinson's disease → M1, trihexyphenidyl with levodopa, or benztropine",
    "Motion sickness → M3 and M4, scopolamine",
    "Ophthalmic duration → atropine `5-6` days, tropicamide `15-60` minutes",
    "COPD → ipratropium qid, aclidinium bid, tiotropium od and most M3 selective",
    "Heart → atropine for vagal sinus bradycardia or AV block after myocardial infarction",
    "Gut → pirenzepine and telenzepine for M1 acid secretion, dicyclomine for IBS",
    "Overactive bladder DOST → darifenacin, oxybutynin, solifenacin, tolterodine",
    "Darifenacin and solifenacin are the most M3 specific with the fewest CNS effects",
    "Adverse effects ABCDS → agitation, blurred vision, constipation, dry mouth, stasis of urine",
    "Toxidrome → hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter",
    "Antimuscarinics are contraindicated in angle-closure glaucoma, BPH and gastric ulcer",
    "## Commonly confused",
    "Direct vs indirect → binds the receptor vs raises acetylcholine by blocking the enzyme",
    "Carbachol vs bethanechol → nicotinic as well vs muscarinic only",
    "Edrophonium vs pyridostigmine → diagnosis in minutes vs treatment for hours",
    "Myasthenia gravis vs LEMS → receptor antibodies vs calcium channel antibodies",
    "Reversible vs irreversible → carbamylation that hydrolyzes vs phosphorylation that ages",
    "Pralidoxime before vs after aging → enzyme regenerated vs enzyme lost for good",
    "Physostigmine vs neostigmine → crosses into the brain vs stays outside it",
    "Atropine low dose vs high dose → bradycardia from M1 block vs tachycardia from M2 block",
    "Pilocarpine vs atropine in the eye → miosis and lower pressure vs mydriasis and cycloplegia",
    "Tiotropium vs trospium → M3 in the lung once a day vs M3 in the bladder"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Muscarinic receptors belong to which structural family?", lvl:1, opts:["Ligand-gated ion channels", "G protein-coupled receptors", "Enzyme-linked receptors", "Intracellular nuclear receptors"], a:1, r:"All five muscarinic receptors are G protein-coupled receptors. (Sec. I)"},
      {q:"Nicotinic receptors are best described as:", lvl:1, opts:["Gq-coupled receptors", "Gi-coupled receptors", "Tyrosine kinase receptors", "Ion-gated channels"], a:3, r:"Nicotinic receptors are ion-gated channels; binding opens sodium channels and the membrane depolarizes. (Sec. I)"},
      {q:"Which muscarinic receptors couple to Gq?", lvl:1, opts:["M2 and M4 only", "M2, M3 and M4", "M4 and M5 only", "M1, M3 and M5"], a:3, r:"M1, M3 and M5 act through Gq, raising IP3 and DAG; they are the excitatory group. (Sec. I)"},
      {q:"Which muscarinic receptors inhibit adenylyl cyclase?", lvl:1, opts:["M1 and M3, the Gq pair", "M3 and M5", "M2 and M4", "M1 and M5"], a:2, r:"M2 and M4 couple to Gi, lowering cAMP; they are the inhibitory group. (Sec. I)"},
      {q:"Activation of the M2 receptor produces:", lvl:1, opts:["Tachycardia", "Mydriasis", "Bradycardia", "Bronchodilation"], a:2, r:"M2 is cardiac and inhibitory: it decreases heart rate and contractility. (Sec. I)"},
      {q:"Which receptor stimulates the gastric parietal cell to secrete hydrochloric acid?", lvl:1, opts:["M2 in the heart", "M3", "NN", "M1"], a:3, r:"M1 on the gastric parietal cell drives acid secretion after vagal stimulation. (Sec. I)"},
      {q:"Miosis, bronchoconstriction and salivation are mediated by:", lvl:1, opts:["M1 in the CNS", "M2", "M3", "M4"], a:2, r:"M3 is the glandular and smooth-muscle receptor responsible for all three. (Sec. I)"},
      {q:"Which muscarinic receptors are described in the trans as not well studied?", lvl:1, opts:["M1 and M2 together", "M2 and M3", "M3 and M5", "M4 and M5"], a:3, r:"The trans says M4 and M5 are not well studied. (Sec. I, X)"},
      {q:"Muscarinic vasodilation is mediated by the release of:", lvl:1, opts:["Histamine from tissue mast cells", "Prostacyclin from circulating platelets", "Nitric oxide from the endothelium", "Bradykinin from the plasma kininogens"], a:2, r:"M3 on the endothelium releases endothelium-derived relaxing factor, which is nitric oxide. (Sec. I)"},
      {q:"Why do blood vessels dilate to acetylcholine despite having no parasympathetic nerve supply?", lvl:2, opts:["Acetylcholine diffuses in from distant ganglia", "The receptors are on the endothelium, not the nerve", "Vessels contain nicotinic receptors instead", "Sympathetic tone is reflexly withdrawn"], a:1, r:"The M3 receptors are carried by the endothelial cells, so a circulating agonist can act without any nerve. (Sec. I)"},
      {q:"A low dose of acetylcholine causes which effect first?", lvl:2, opts:["A fall in heart rate through the M2 receptor", "Vasodilation through nitric oxide", "Bronchoconstriction through the M3 receptor", "Increased gastric acid through the M1 receptor"], a:1, r:"A low dose causes vasodilation first; a higher dose is required to decrease the heart rate. (Sec. I)"},
      {q:"NN receptors are located in the:", lvl:1, opts:["Skeletal neuromuscular junction", "Autonomic ganglia and adrenal medulla", "Vascular smooth muscle", "Gastric parietal cells"], a:1, r:"NN, the nicotinic neural receptor, sits in the autonomic ganglia and the adrenal medulla. (Sec. I)"},
      {q:"NM receptors are located at the:", lvl:1, opts:["Sympathetic autonomic ganglia", "Cardiac sinoatrial node", "Bronchial smooth muscle", "Skeletal neuromuscular junction"], a:3, r:"NM is the postjunctional nicotinic receptor at the skeletal neuromuscular junction. (Sec. I)"},
      {q:"Which transmitter is released by all preganglionic autonomic neurons?", lvl:1, opts:["Norepinephrine", "Dopamine", "Acetylcholine", "Serotonin"], a:2, r:"All preganglionic neurons release acetylcholine, sympathetic and parasympathetic alike. (Sec. I, IX)"},
      {q:"Which tissue contains no nicotinic receptors?", lvl:2, opts:["Blood vessels", "Autonomic ganglia", "Adrenal medulla", "Skeletal muscle"], a:0, r:"Blood vessels do not contain nicotinic receptors, so ganglion blockade affects them only through loss of sympathetic tone. (Sec. I)"},
      {q:"A ganglion blocker causes orthostatic hypotension because it:", lvl:2, opts:["Prevents reflex sympathetic vasoconstriction", "Dilates the vessels by a direct action on them", "Blocks the cardiac M2 receptors at the node", "Blocks nicotinic receptors in the vessel wall"], a:0, r:"NN blockade stops the postganglionic sympathetic neuron firing, so no norepinephrine reaches α1 receptors to restore pressure on standing. (Sec. I, IX)"},
      {q:"Cholinomimetics are best defined as drugs that:", lvl:1, opts:["Mimic the endogenous ligand acetylcholine", "Block acetylcholine at its receptor", "Deplete acetylcholine stores", "Prevent acetylcholine synthesis"], a:0, r:"Cholinomimetics mimic the endogenous ligand of the parasympathetic system, acetylcholine. (Sec. I)"},
      {q:"The mnemonic ABCCM lists the:", lvl:1, opts:["Ganglion blockers used in hypertension", "Muscarinic choline esters", "Alzheimer's disease drugs", "Irreversible organophosphates"], a:1, r:"ABCCM is acetylcholine, bethanechol, carbachol, cevimeline and methacholine. (Sec. II)"},
      {q:"Choline esters do not enter the central nervous system because they are:", lvl:1, opts:["Highly protein bound", "Rapidly conjugated", "Hydrophilic", "Actively secreted by the kidney"], a:2, r:"Choline esters are hydrophilic, so they do not cross the blood-brain barrier. (Sec. II)"},
      {q:"Acetylcholine is not used clinically because it is:", lvl:1, opts:["Hydrolyzed almost at once by plasma esterases", "Far too expensive to synthesize in bulk", "Unable to bind the muscarinic receptor", "Directly toxic to the renal tubule"], a:0, r:"Plasma acetylcholinesterase hydrolyzes it easily, so the effect lasts only a short time. (Sec. II)"},
      {q:"Bethanechol is used clinically for:", lvl:1, opts:["Genitourinary and gastrointestinal ileus", "Acute asthma and status asthmaticus", "Open-angle glaucoma and ocular hypertension", "Alzheimer's disease and vascular dementia"], a:0, r:"Bethanechol is given for genitourinary and gastrointestinal ileus. (Sec. II, VI)"},
      {q:"Cevimeline is selective for which receptor?", lvl:1, opts:["M3", "M1 in the CNS", "M2", "NM"], a:0, r:"Cevimeline is an M3 agonist, used in Sjögren's syndrome. (Sec. II)"},
      {q:"Adding a β-methyl group to acetylcholine:", lvl:2, opts:["Increases potency at nicotinic receptors", "Abolishes binding to muscarinic receptors", "Reduces potency at nicotinic receptors", "Makes the molecule lipid soluble"], a:2, r:"The β-methyl group reduces potency at nicotinic receptors, so methacholine and bethanechol are purely muscarinic. (Sec. II)"},
      {q:"Which two choline esters carry the β-methyl group?", lvl:1, opts:["Methacholine and bethanechol", "Acetylcholine and carbachol", "Carbachol and cevimeline", "Acetylcholine and methacholine"], a:0, r:"Beta-metha: methacholine and bethanechol. (Sec. II)"},
      {q:"Which choline esters have affinity for nicotinic receptors?", lvl:1, opts:["Methacholine and bethanechol", "Bethanechol and carbachol", "Carbachol and acetylcholine", "Cevimeline and methacholine"], a:2, r:"CAN: carbachol and acetylcholine are the two with nicotinic affinity. (Sec. II)"},
      {q:"Which choline ester is most susceptible to acetylcholinesterase?", lvl:1, opts:["Carbachol", "Bethanechol", "Acetylcholine", "Methacholine"], a:2, r:"Acetylcholine is the most susceptible; carbachol and bethanechol are the most resistant. (Sec. II)"},
      {q:"Which pair has the longest duration of effect among the choline esters?", lvl:2, opts:["Carbachol and bethanechol", "Acetylcholine and methacholine", "Cevimeline and acetylcholine", "Methacholine and cevimeline"], a:0, r:"Carbachol and bethanechol are resistant to acetylcholinesterase, so they last longest. (Sec. II)"},
      {q:"In Table No. 1, which choline ester has the strongest muscarinic action?", lvl:1, opts:["Acetylcholine chloride", "Methacholine chloride", "Carbachol chloride", "Bethanechol chloride"], a:1, r:"Methacholine is rated ++++ for muscarinic action and None for nicotinic. (Sec. II)"},
      {q:"Which alkaloid is a quaternary amine?", lvl:1, opts:["Pilocarpine", "Arecoline", "Muscarine", "Varenicline"], a:2, r:"Pilocarpine and arecoline are tertiary amines; muscarine is the quaternary amine. (Sec. II)"},
      {q:"Tertiary amine alkaloids differ from quaternary ones because they:", lvl:2, opts:["Resist acetylcholinesterase", "Cross the blood-brain barrier", "Bind nicotinic receptors exclusively", "Are excreted in bile"], a:1, r:"Tertiary amines are lipophilic, so they are lipid soluble and cross into the CNS. (Sec. II)"},
      {q:"Acidification of the urine affects the tertiary amines by:", lvl:2, opts:["Slowing their clearance by tubular reabsorption", "Preventing their filtration at the glomerulus", "Converting them into active metabolites", "Accelerating their clearance through ion trapping"], a:3, r:"Acidification accelerates clearance through ion trapping. (Sec. II)"},
      {q:"Which drug is a partial agonist at the nicotinic receptor?", lvl:1, opts:["Pilocarpine", "Varenicline", "Bethanechol, a choline ester", "Trospium"], a:1, r:"Varenicline is a partial agonist at the nicotinic receptor, used for smoking cessation. (Sec. II, VII)"},
      {q:"Pilocarpine is best described as:", lvl:2, opts:["A natural partial agonist with muscarinic affinity", "A full agonist at the nicotinic receptor", "A synthetic quaternary choline ester", "An irreversible cholinesterase inhibitor"], a:0, r:"Pilocarpine is a natural product and a partial agonist with strong muscarinic affinity. (Sec. II)"},
      {q:"Muscarine is clinically important mainly as:", lvl:1, opts:["A toxin in certain mushrooms", "A drug used in glaucoma", "A treatment for post-operative ileus", "An aid to smoking cessation"], a:0, r:"Muscarine is toxic when ingested, for example in certain mushrooms, and can enter the brain. (Sec. II)"},
      {q:"Indirect-acting cholinomimetics work by:", lvl:1, opts:["Prolonging the availability of acetylcholine", "Binding muscarinic receptors directly", "Blocking acetylcholine release", "Depleting vesicular acetylcholine"], a:0, r:"They reduce the degradation of acetylcholine, so it stays in the cleft longer. (Sec. III)"},
      {q:"The amino acid triad at the active site of acetylcholinesterase is:", lvl:1, opts:["Serine, lysine and aspartate", "Serine, histidine and glutamate", "Cysteine, histidine and glutamate", "Threonine, arginine and glycine"], a:1, r:"The triad is serine, histidine and glutamate. (Sec. III)"},
      {q:"The site that attracts the quaternary nitrogen of acetylcholine is the:", lvl:2, opts:["Choline subsite", "Peripheral anionic site", "Catalytic serine", "Allosteric pocket"], a:0, r:"The choline subsite attracts the quaternary nitrogen of acetylcholine; the peripheral anionic site attracts some inhibitors. (Sec. III)"},
      {q:"Neostigmine inhibits acetylcholinesterase by:", lvl:2, opts:["Phosphorylating the enzyme", "Forming a hydrogen bond only", "Alkylating the histidine", "Carbamylating the enzyme"], a:3, r:"The carbamic ester bond is cleaved and the enzyme is carbamylated, which is hydrolyzed slowly. (Sec. III)"},
      {q:"Which process makes organophosphate inhibition permanent?", lvl:1, opts:["Carbamylation", "Acetylation", "Hydration", "Aging"], a:3, r:"Aging is loss of an alkyl group from the phosphorylated enzyme, after which the complex cannot dissociate. (Sec. III)"},
      {q:"Pralidoxime can reverse organophosphate inhibition only if given:", lvl:1, opts:["After aging occurs", "With atropine only", "Before aging occurs", "Within 24 hours"], a:2, r:"An oxime such as 2-PAM binds and releases the phosphate moiety only before aging. (Sec. III, VIII)"},
      {q:"The mnemonic SPEM lists the:", lvl:1, opts:["Reversible carbamate inhibitors", "Alzheimer's disease drugs", "Ganglion blocking drugs", "Irreversible organophosphates"], a:3, r:"SPEM is sarin, parathion, echothiophate and malathion. (Sec. III)"},
      {q:"Which indirect-acting drug is the only alcohol in the trans?", lvl:1, opts:["Neostigmine", "Edrophonium", "Physostigmine", "Rivastigmine"], a:1, r:"Among the alcohol group the only drug present is edrophonium. (Sec. III)"},
      {q:"Which carbamate crosses the blood-brain barrier?", lvl:1, opts:["Physostigmine", "Neostigmine", "Pyridostigmine", "Ambenonium"], a:0, r:"Physostigmine is a naturally occurring tertiary amine with greater lipid solubility. (Sec. III)"},
      {q:"Which organophosphate is poorly absorbed and stays out of the CNS?", lvl:2, opts:["Sarin", "Parathion", "Malathion", "Echothiophate"], a:3, r:"The group is highly lipid soluble, well absorbed and CNS-distributed, except echothiophate in each case. (Sec. III)"},
      {q:"Sarin is best described as:", lvl:1, opts:["An insecticide", "An eye drop for glaucoma", "A potent nerve gas", "A smoking cessation aid"], a:2, r:"Sarin is a potent nerve gas; parathion and malathion are the sulfur-containing insecticides. (Sec. III)"},
      {q:"The mnemonic TanDaRaG covers drugs used for:", lvl:1, opts:["Alzheimer's disease", "Myasthenia gravis", "Glaucoma", "Overactive bladder"], a:0, r:"Tacrine, donepezil, rivastigmine and galantamine. (Sec. III, VII)"},
      {q:"Edrophonium binds the enzyme by forming:", lvl:2, opts:["A hydrogen bond", "A covalent phosphate bond", "A carbamyl ester bond", "A disulfide bridge"], a:0, r:"It binds reversibly by a hydrogen bond, which is weak and short-lived, hence short acting. (Sec. IV)"},
      {q:"The onset and duration of edrophonium are approximately:", lvl:1, opts:["`5` minutes, lasting `1` hour", "`30-60` seconds, lasting `10` minutes", "`30` minutes, lasting `6` hours", "`2` hours, lasting `100` hours"], a:1, r:"Its effect manifests within `30` to `60` seconds and lasts only about `10` minutes. (Sec. IV)"},
      {q:"The duration of the medium-acting carbamates is:", lvl:1, opts:["About `10` minutes", "`30` minutes to `6` hours", "`12` to `24` hours", "About `100` hours"], a:1, r:"Medium acting lasts `30` minutes to `6` hours. (Sec. IV)"},
      {q:"Long-acting cholinesterase inhibitors can act for up to about:", lvl:1, opts:["`6` hours", "`100` hours", "`24` hours", "`2` weeks"], a:1, r:"The covalent bond is hydrolyzed very slowly, so effects last up to about `100` hours. (Sec. IV)"},
      {q:"With chemical warfare agents, aging may occur within about:", lvl:1, opts:["`2` hours", "`12` hours", "`3` days", "`10` minutes"], a:3, r:"The trans gives aging within `10` minutes for chemical warfare agents. (Sec. IV)"},
      {q:"In myasthenia gravis the autoantibodies are directed against:", lvl:1, opts:["Nicotinic receptors at the neuromuscular junction", "Presynaptic voltage-gated calcium channels", "Muscarinic M3 receptors on smooth muscle", "Acetylcholinesterase in the synaptic cleft"], a:0, r:"Antibodies destroy or block the NM nicotinic receptors. (Sec. V)"},
      {q:"The earliest and most common sign of myasthenia gravis is:", lvl:1, opts:["Dysphagia", "Foot drop", "Facial numbness", "Ptosis"], a:3, r:"Drooping of the eyelids, that is ptosis, is the earliest common sign. (Sec. V)"},
      {q:"Which of these is NOT a mechanism by which myasthenic antibodies act?", lvl:2, opts:["Blocking presynaptic calcium entry", "Cross-linking and internalizing receptors", "Lysis of the postsynaptic membrane", "Binding and inhibiting receptor function"], a:0, r:"Blocking presynaptic calcium channels is the mechanism of Lambert-Eaton myasthenic syndrome, not myasthenia gravis. (Sec. V)"},
      {q:"In the edrophonium diagnostic test the initial dose is:", lvl:1, opts:["`8` mg", "`10` mg", "`2` mg", "`1` mg"], a:2, r:"Give `2` mg first; if there is no effect, add more after `45` seconds to `1` minute, up to a total of `8` mg. (Sec. V)"},
      {q:"The maximum total dose in the edrophonium diagnostic test is:", lvl:1, opts:["`4` mg", "`16` mg", "`8` mg", "`20` mg"], a:2, r:"Up to a total of `8` mg. (Sec. V)"},
      {q:"In a treated myasthenic, improvement after `1-2` mg of edrophonium means the inhibitor dose is:", lvl:2, opts:["Too low and should be increased", "Too high and should be reduced", "Correct and should be kept", "Irrelevant to the response"], a:0, r:"Improvement means acetylcholine is still inadequate, so the dose should be increased. (Sec. V)"},
      {q:"In a treated myasthenic, worsening weakness after edrophonium indicates:", lvl:2, opts:["Excess cholinesterase inhibition", "Inadequate cholinesterase inhibition", "A new myasthenic crisis", "An allergic reaction"], a:0, r:"Extra acetylcholine causes depolarization block, so the dose must be reduced. (Sec. V)"},
      {q:"Depolarization block causes weakness because the muscle membrane:", lvl:2, opts:["Loses its nicotinic receptors to internalization", "Runs out of acetylcholine at the nerve terminal", "Cannot repolarize before the next contraction", "Cannot release calcium from its stores"], a:2, r:"The membrane remains depolarized, and repolarization is needed before another contraction can occur. (Sec. V)"},
      {q:"The mnemonic PENA names the inhibitors with affinity for the:", lvl:1, opts:["Gastric parietal cell", "Ciliary muscle", "Neuromuscular junction", "Autonomic ganglia"], a:2, r:"Pyridostigmine, edrophonium, neostigmine and ambenonium act at the neuromuscular junction. (Sec. V)"},
      {q:"Neostigmine is given for myasthenia gravis every:", lvl:1, opts:["`4` hours", "`6` hours", "`8` hours", "`12` hours"], a:0, r:"Neostigmine is given every `4` hours; pyridostigmine and ambenonium every `6` hours. (Sec. V)"},
      {q:"Pyridostigmine is preferred over neostigmine because it has a:", lvl:1, opts:["Faster onset of action", "Central nervous system effect", "Lower cost", "Longer duration of action"], a:3, r:"Its longer duration means less frequent dosing and more convenient long-term management. (Sec. V)"},
      {q:"Why are organophosphates never used to treat myasthenia gravis?", lvl:2, opts:["They are too expensive", "Their effects cannot be titrated", "They do not reach the neuromuscular junction", "They block nicotinic receptors"], a:1, r:"They are irreversible, so excessive cholinergic stimulation cannot be undone by stopping the drug. (Sec. V)"},
      {q:"In Lambert-Eaton myasthenic syndrome the antibodies block:", lvl:1, opts:["Postsynaptic nicotinic receptors on the end plate", "Acetylcholinesterase in the synaptic cleft", "Presynaptic voltage-gated calcium channels", "Presynaptic potassium channels on the terminal"], a:2, r:"Less calcium enters, so less acetylcholine is released. (Sec. V)"},
      {q:"The mnemonic FAD for LEMS treatment stands for:", lvl:1, opts:["Fluoxetine, atropine and diazepam", "Furosemide, amiloride and digoxin", "Fampridine, amifampridine, dalfampridine", "Famotidine, atenolol and dopamine"], a:2, r:"The three potassium channel antagonists used in LEMS. (Sec. V)"},
      {q:"The aminopyridines increase acetylcholine release by:", lvl:2, opts:["Blocking acetylcholinesterase in the cleft", "Stimulating nicotinic receptors directly", "Blocking potassium channels and prolonging depolarization", "Opening voltage-gated calcium channels directly"], a:2, r:"Potassium channel blockade prolongs the action potential, keeping calcium channels open longer. (Sec. V)"},
      {q:"Which adverse effects limit the potassium channel antagonists?", lvl:2, opts:["Hepatotoxicity and jaundice", "Seizures and QT prolongation", "Nephrotoxicity and oliguria", "Agranulocytosis and sepsis"], a:1, r:"They are not selective for the neuromuscular junction, so they can cause seizures, QT prolongation and arrhythmias. (Sec. V)"},
      {q:"Pilocarpine lowers intraocular pressure by:", lvl:2, opts:["Decreasing the production of aqueous humor", "Dilating the pupil and flattening the iris", "Relaxing the ciliary muscle and the lens", "Opening the trabecular meshwork and increasing outflow"], a:3, r:"M3 stimulation contracts the ciliary muscle, opens the trabecular meshwork and increases outflow. (Sec. VI)"},
      {q:"Pilocarpine is no longer the drug of choice for glaucoma because:", lvl:2, opts:["Newer drugs such as timolol are better tolerated", "It causes mydriasis and crowds the angle", "It is no longer manufactured anywhere", "It raises rather than lowers the pressure"], a:0, r:"Newer medications are generally preferred for better efficacy and tolerability. (Sec. VI)"},
      {q:"Muscarinic stimulation of the airway causes:", lvl:1, opts:["Bronchodilation with drying of secretions", "Bronchoconstriction and increased secretions", "No change in airway caliber or secretion", "Alveolar collapse with ventilation mismatch"], a:1, r:"M3 stimulation causes bronchoconstriction and increases bronchial secretions. (Sec. VI)"},
      {q:"Methacholine is used clinically for:", lvl:1, opts:["Treatment of asthma", "Treatment of glaucoma", "The methacholine challenge test", "Reversal of competitive neuromuscular block"], a:2, r:"It is used to diagnose airway hyperresponsiveness, not to treat asthma. (Sec. VI)"},
      {q:"Methacholine resists acetylcholinesterase because of its:", lvl:1, opts:["Carbamate group", "Methyl group", "Phosphate group", "Quaternary nitrogen"], a:1, r:"The added methyl group makes it much more resistant to the enzyme. (Sec. II, VI)"},
      {q:"Which conditions are treated with bethanechol and neostigmine?", lvl:1, opts:["Acute asthma and chronic COPD", "Open-angle glaucoma and uveitis", "Post-op ileus and neurogenic bladder", "Parkinson's disease and essential tremor"], a:2, r:"Both are used for post-op ileus, congenital megacolon, neurogenic bladder, reflux esophagitis and increased peristalsis. (Sec. VI)"},
      {q:"Bethanechol is preferred over neostigmine in the gut because it is:", lvl:2, opts:["Longer acting at the ganglion", "Able to enter the brain", "Resistant to renal clearance", "Selective for muscarinic receptors"], a:3, r:"Being purely muscarinic, it avoids the adverse effects of nicotinic stimulation. (Sec. VI)"},
      {q:"Which two drugs treat dry mouth in Sjögren's syndrome?", lvl:1, opts:["Pilocarpine and cevimeline", "Atropine and scopolamine", "Neostigmine and edrophonium", "Tiotropium and trospium"], a:0, r:"Both increase secretion through M3; cevimeline is longer acting and better tolerated. (Sec. VI)"},
      {q:"In Alzheimer's disease the underlying change targeted by drugs is:", lvl:1, opts:["Excess cholinergic activity", "Excess dopaminergic activity", "Decreased adrenergic activity", "Decreased cholinergic activity"], a:3, r:"There is a decrease in cholinergic activity linked to memory loss, so the degrading enzyme is inhibited. (Sec. VII)"},
      {q:"Why are direct-acting drugs not used for Alzheimer's disease?", lvl:2, opts:["They are choline esters and are not lipophilic", "They have no muscarinic affinity at all", "They are too long acting to be titrated", "They are metabolized too slowly by the liver"], a:0, r:"Choline esters are not lipophilic, so they cannot enter the CNS; the TanDaRaG drugs are lipophilic and reach M1. (Sec. VII)"},
      {q:"The adverse effect that limits tacrine is:", lvl:1, opts:["Nephrotoxicity", "Retinal toxicity", "Hepatotoxicity", "Ototoxicity"], a:2, r:"Tacrine is rarely used now because it is hepatotoxic. (Sec. VII)"},
      {q:"Which Alzheimer's drug is given once a day and is recommended?", lvl:1, opts:["Tacrine", "Galantamine", "Donepezil", "Rivastigmine"], a:2, r:"Donepezil is given once a day, is less hepatotoxic and is lipophilic. (Sec. VII)"},
      {q:"Can a person without Alzheimer's use these drugs to improve memory?", lvl:2, opts:["Yes, memory improves in anyone", "Yes, but only at a low dose", "No, they are not absorbed orally", "No, excess stimulation causes seizures"], a:3, r:"A normal brain has adequate cholinergic fibres, so raising acetylcholine causes excess stimulation and seizures without improving memory. (Sec. VII)"},
      {q:"The mnemonic DUMBBELS describes toxicity from:", lvl:1, opts:["Direct muscarinic stimulation", "Direct nicotinic stimulation", "Muscarinic receptor blockade", "Autonomic ganglion blockade"], a:0, r:"Diarrhea, urination, miosis, bronchoconstriction, bradycardia, emesis, lacrimation, salivation. (Sec. VII)"},
      {q:"Which sign does NOT belong to DUMBBELS?", lvl:2, opts:["Mydriasis", "Miosis", "Bradycardia", "Lacrimation"], a:0, r:"Mydriasis is the antimuscarinic sign; muscarinic excess gives miosis. (Sec. VII, XI)"},
      {q:"The mnemonic M-T-W-Th-F describes:", lvl:1, opts:["Muscarinic stimulation", "Anticholinergic toxicity", "Nicotinic stimulation", "Ganglion blockade"], a:2, r:"Muscle cramps, tachycardia, weakness, twitching and fasciculations. (Sec. VII)"},
      {q:"Acute nicotinic toxicity presenting with seizures is treated with:", lvl:1, opts:["Atropine", "Diazepam", "Pralidoxime", "Physostigmine"], a:1, r:"Diazepam is given for seizures; atropine is for severe nicotinic stimulation. (Sec. VII)"},
      {q:"Which drug is the drug of choice for antimuscarinic intoxication?", lvl:1, opts:["Neostigmine", "Physostigmine", "Pyridostigmine", "Edrophonium"], a:1, r:"Physostigmine crosses the blood-brain barrier, unlike the other cholinomimetics. (Sec. VII, XII)"},
      {q:"Besides atropine, which drug classes have antimuscarinic effects?", lvl:1, opts:["Beta blockers and the statins used for cholesterol", "First-generation antihistamines and tricyclic antidepressants", "ACE inhibitors and the thiazide diuretics", "Opioid analgesics and the benzodiazepines"], a:1, r:"The trans names first-generation antihistamines and tricyclic antidepressants. (Sec. VII)"},
      {q:"The first step in managing organophosphate poisoning is:", lvl:2, opts:["Giving pralidoxime", "Giving a benzodiazepine", "Decontamination", "Intubation"], a:2, r:"Decontamination comes first, since organophosphates are readily absorbed through all parts of the body, after maintenance of vital signs. (Sec. VIII)"},
      {q:"Atropine in organophosphate poisoning addresses only the:", lvl:2, opts:["Nicotinic excess", "Muscarinic excess", "Central seizures and coma", "Enzyme inhibition"], a:1, r:"It is the initial drug of choice but covers only the muscarinic excess, so other drugs must be given. (Sec. VIII)"},
      {q:"Pralidoxime regenerates the enzyme by:", lvl:2, opts:["Attacking the conjugated phosphorus to form a phospho-oxime", "Carbamylating the serine residue of the active site", "Binding the choline subsite and displacing the inhibitor", "Inducing synthesis of new enzyme in the neuron"], a:0, r:"It reactivates the conjugate by attacking the phosphorus, forming a phospho-oxime and regenerating the active enzyme. (Sec. VIII)"},
      {q:"Pyridostigmine pre-treatment protects against nerve agents because it:", lvl:2, opts:["Binds the enzyme first and prevents further binding", "Destroys the organophosphate while it is in plasma", "Blocks the nicotinic receptors before exposure", "Speeds the renal clearance of the absorbed agent"], a:0, r:"It can initially bind the enzyme, preventing the organophosphate from binding there. (Sec. VIII)"},
      {q:"Cholinomimetics are contraindicated in asthma because they:", lvl:1, opts:["Cause pulmonary edema and hypoxia", "Reduce ciliary clearance of mucus", "Precipitate a spontaneous pneumothorax", "Aggravate bronchoconstriction"], a:3, r:"Muscarinic stimulation constricts the airway and increases secretions. (Sec. VIII)"},
      {q:"Why are bethanechol and neostigmine contraindicated in obstruction?", lvl:2, opts:["They increase motility and aggravate the obstruction", "They cause ileus by relaxing the smooth muscle", "They perforate the bowel wall by direct toxicity", "They reduce the blood flow to the obstructed gut"], a:0, r:"Cholinomimetic drugs increase motility, so an existing obstruction is made worse. (Sec. VIII)"},
      {q:"Cholinomimetics worsen acid peptic disease by stimulating:", lvl:1, opts:["M2 receptors in the heart", "M3 receptors", "M1 receptors", "NN receptors"], a:2, r:"M1 stimulation increases gastric acid secretion. (Sec. VIII)"},
      {q:"A muscarinic agonist may precipitate atrial fibrillation in patients with:", lvl:2, opts:["Hypothyroidism", "Hyperthyroidism", "Diabetes mellitus", "Chronic kidney disease"], a:1, r:"The trans lists the risk of atrial fibrillation in hyperthyroidism under the cardiovascular contraindication. (Sec. VIII)"},
      {q:"Which transmitter do sympathetic postganglionic fibres to sweat glands release?", lvl:2, opts:["Norepinephrine", "Epinephrine", "Acetylcholine", "Dopamine"], a:2, r:"All sympathetic postganglionic neurons release norepinephrine except those to the sweat glands, which release acetylcholine. (Sec. IX)"},
      {q:"The mnemonic THM names the:", lvl:1, opts:["NM blockers", "Choline esters", "Alzheimer's disease drugs", "Ganglion blockers"], a:3, r:"Tetraethylammonium, hexamethonium and mecamylamine. (Sec. IX)"},
      {q:"Hexamethonium is historically important as the:", lvl:1, opts:["First antibiotic class", "First general anesthetic", "First antihypertensive class", "First antiarrhythmic drug"], a:2, r:"The trans calls hexamethonium the first antihypertensive class and the prototype. (Sec. IX)"},
      {q:"Which ganglion blocker is CNS penetrant and researched for nicotine dependence?", lvl:1, opts:["Hexamethonium", "Tetraethylammonium", "Mecamylamine", "Trospium"], a:2, r:"Mecamylamine is oral and CNS penetrant. (Sec. IX)"},
      {q:"Which ganglion blocker is short-acting and intravenous?", lvl:1, opts:["Hexamethonium", "Tetraethylammonium", "Mecamylamine", "Succinylcholine"], a:1, r:"TEA is used in hypertensive emergencies and for controlled hypotension. (Sec. IX)"},
      {q:"Non-depolarizing neuromuscular blockers act as:", lvl:1, opts:["Agonists that prolong the end-plate depolarization", "Competitive antagonists at the nicotinic receptor", "Inhibitors of acetylcholinesterase in the cleft", "Blockers of presynaptic potassium channels"], a:1, r:"They compete with acetylcholine and cause weakness by inhibiting its binding. (Sec. IX)"},
      {q:"Fasciculations are characteristic of which neuromuscular blocker?", lvl:1, opts:["Succinylcholine", "Rocuronium", "Vecuronium", "Atracurium"], a:0, r:"Depolarizing blockade produces fasciculations; they are absent with the non-depolarizing agents. (Sec. IX)"},
      {q:"Which agent reverses rocuronium and vecuronium specifically?", lvl:1, opts:["Neostigmine", "Atropine", "Sugammadex", "Pralidoxime"], a:2, r:"Sugammadex is listed for rocuronium and vecuronium; neostigmine with an antimuscarinic reverses the class generally. (Sec. IX)"},
      {q:"Death from a neuromuscular blocker is caused by:", lvl:1, opts:["Cardiac arrhythmia", "Hepatic failure", "Renal failure", "Respiratory failure"], a:3, r:"The trans gives respiratory failure as the cause of toxicity or death. (Sec. IX)"},
      {q:"Which muscarinic antagonists are natural rather than synthetic?", lvl:1, opts:["Darifenacin and solifenacin", "Atropine and scopolamine", "Trospium and clidinium", "Ipratropium and tiotropium"], a:1, r:"The natural muscarinic blockers are atropine and scopolamine. (Sec. X)"},
      {q:"Atropine blocks which muscarinic receptors?", lvl:1, opts:["M1 only", "M1 to M5", "M1 and M2 only", "M3 only"], a:1, r:"Atropine is nonselective and covers M1 to M5. (Sec. X)"},
      {q:"Atropine antagonism is described as:", lvl:2, opts:["Competitive, so efficacy is maintained", "Noncompetitive, so efficacy falls", "Irreversible, needing new receptors", "Allosteric and insurmountable"], a:0, r:"More acetylcholine can overcome it, so efficacy is maintained and only apparent potency changes. (Sec. X)"},
      {q:"At a low dose, atropine causes bradycardia because it blocks:", lvl:2, opts:["Cardiac M2 receptors at the node", "Nicotinic NN receptors in the ganglion", "Presynaptic M1 autoreceptors", "Beta-1 adrenoceptors in the heart"], a:2, r:"Blocking the inhibitory presynaptic M1 autoreceptor increases acetylcholine release. (Sec. X)"},
      {q:"At a high dose, atropine causes tachycardia by blocking:", lvl:1, opts:["M1 receptors on nerve terminals", "M3 receptors", "M2 receptors", "NM receptors"], a:2, r:"M2 blockade at the node removes vagal slowing, so the rate rises. (Sec. X)"},
      {q:"Which antagonist pair is selective for M1?", lvl:1, opts:["Pirenzepine and telenzepine", "Gallamine and methoctramine", "Darifenacin and solifenacin, the bladder pair", "Tiotropium and ipratropium"], a:0, r:"Pirenzepine, telenzepine, dicyclomine and trihexyphenidyl are listed under M1. (Sec. X, XI)"},
      {q:"Which drugs are given for the tremor of Parkinson's disease?", lvl:1, opts:["Atropine and scopolamine", "Tiotropium and ipratropium", "Darifenacin and solifenacin", "Trihexyphenidyl and benztropine"], a:3, r:"The M1 target is treated with trihexyphenidyl plus levodopa, or benztropine. (Sec. XI)"},
      {q:"Which receptors are targeted in motion sickness?", lvl:1, opts:["M3 and M4", "M1 and M2 only", "NN and NM", "M5 only"], a:0, r:"The trans gives M3 and M4, treated with scopolamine. (Sec. XI)"},
      {q:"Which ophthalmic antimuscarinic has the shortest duration of effect?", lvl:1, opts:["Atropine", "Tropicamide", "Scopolamine drops", "Homatropine"], a:1, r:"Tropicamide lasts `15-60` minutes; atropine lasts `5-6` days. (Sec. XI)"},
      {q:"The duration of effect of ophthalmic atropine is:", lvl:1, opts:["`12-24` hours", "`5-6` days", "`3-6` hours", "`15-60` minutes"], a:1, r:"Atropine `5-6` days, scopolamine `3-7` days, homatropine `12-24` hours. (Sec. XI)"},
      {q:"Which drug is used to prevent synechia?", lvl:1, opts:["Pilocarpine", "Echothiophate", "Carbachol", "Homatropine"], a:3, r:"The trans names homatropine for the prevention of synechia. (Sec. XI)"},
      {q:"Ipratropium is dosed how often?", lvl:1, opts:["Four times a day", "Once every morning", "Twice a day", "Once a week"], a:0, r:"Ipratropium has a short half-life and is given qid. (Sec. XI)"},
      {q:"Which inhaled antimuscarinic is most selective for M3 and given once a day?", lvl:1, opts:["Ipratropium", "Aclidinium", "Tiotropium", "Umeclidinium"], a:2, r:"Tiotropium is more selective for M3, has a long half-life and is given od. (Sec. XI)"},
      {q:"Atropine is used in acute myocardial infarction when there is:", lvl:2, opts:["Sinus tachycardia from sympathetic surge", "Ventricular fibrillation needing defibrillation", "Excessive vagal tone causing bradycardia", "Hypertensive crisis with pulmonary edema"], a:2, r:"It is considered in patients in whom excessive vagal tone causes sinus bradycardia or AV nodal block. (Sec. XI)"},
      {q:"Pirenzepine and telenzepine reduce gastric acid by blocking:", lvl:1, opts:["M2 receptors in the heart", "M3 receptors", "H2 receptors", "M1 receptors"], a:3, r:"Both inhibit gastric acid secretion through M1 blockade at higher doses. (Sec. XI)"},
      {q:"Dicyclomine is occasionally used in the treatment of:", lvl:1, opts:["Constipation-predominant irritable bowel syndrome", "Diarrhea-predominant irritable bowel syndrome", "Peptic ulcer disease with Helicobacter pylori", "Acute infectious gastroenteritis in adults"], a:1, r:"It is a weak muscarinic antagonist with nonspecific spasmolytic effects, used in diarrhea-predominant IBS. (Sec. XI)"},
      {q:"The mnemonic DOST names drugs used for:", lvl:1, opts:["COPD", "Overactive bladder", "Glaucoma", "Myasthenia gravis"], a:1, r:"Darifenacin, oxybutynin, solifenacin and tolterodine. (Sec. XI)"},
      {q:"Which DOST drugs are most selective for M3 with the fewest CNS effects?", lvl:2, opts:["Darifenacin and solifenacin", "Oxybutynin and tolterodine", "Trospium and propiverine", "Fesoterodine and oxybutynin together"], a:0, r:"They have the highest specificity for M3 and a long half-life, so they are most preferred. (Sec. XI)"},
      {q:"Which DOST drug has the highest adverse effect burden?", lvl:1, opts:["Oxybutynin", "Darifenacin", "Solifenacin", "Trospium"], a:0, r:"The trans notes oxybutynin has selectivity to M3 but high adverse effects. (Sec. XI)"},
      {q:"The mnemonic ABCDS lists the adverse effects of:", lvl:1, opts:["Antimuscarinic drugs", "Cholinomimetic drugs", "Ganglion blockers", "Neuromuscular blockers"], a:0, r:"Agitation, blurred vision, constipation and confusion, dry mouth, stasis of urine. (Sec. XI)"},
      {q:"\"Blind as a bat\" in the anticholinergic toxidrome refers to:", lvl:1, opts:["Flushed skin", "Dry mucosa", "Dilated pupils", "Urinary retention"], a:2, r:"Dilated pupils with loss of accommodation. (Sec. XI)"},
      {q:"\"Stuffed as a pipe\" in the anticholinergic toxidrome refers to:", lvl:1, opts:["Hyperthermia", "Delirium", "Ileus", "Flushing"], a:2, r:"Ileus from loss of gut motility. (Sec. XI)"},
      {q:"Antimuscarinic drugs are contraindicated in:", lvl:1, opts:["Open-angle glaucoma only", "Angle-closure glaucoma", "Asthma", "Hyperthyroidism"], a:1, r:"The contraindications are angle-closure glaucoma, benign prostatic hyperplasia and gastric ulcer. (Sec. XI)"},
      {q:"Which drug is the drug of choice for organophosphate poisoning?", lvl:1, opts:["Atropine", "Physostigmine", "Pralidoxime", "Diazepam"], a:2, r:"The trans names pralidoxime, with atropine as the practical choice where pralidoxime is unavailable. (Sec. VIII, XII)"},
      {q:"Which drug is the drug of choice for rapid-onset mushroom poisoning with muscarinic excess?", lvl:1, opts:["Pralidoxime", "Atropine", "Edrophonium", "Scopolamine"], a:1, r:"Muscarine is a direct muscarinic agonist, so a muscarinic antagonist is the antidote. (Sec. XII)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A farmer is brought in with pinpoint pupils, drooling, wheezing, diarrhea and fasciculations after spraying his field. Which two drugs are given, and in what order?", lvl:3, opts:["Pralidoxime first, then neostigmine for the weakness", "Atropine first, then pralidoxime before aging", "Physostigmine first, then atropine for the secretions", "Edrophonium first, then diazepam for the seizures"], a:1, r:"After vital signs and decontamination, atropine is the initial drug of choice for the muscarinic excess and pralidoxime regenerates the enzyme if given before aging. (Sec. VIII)"},
      {q:"The same farmer arrives `6` hours after exposure and pralidoxime now has no effect. What has happened?", lvl:3, opts:["Complete renal clearance of the poison", "Aging of the phosphorylated enzyme", "Tachyphylaxis of the oxime", "Antibody formation against the enzyme"], a:1, r:"The phosphorylated enzyme has lost an alkyl group, so the complex can no longer dissociate and only new enzyme synthesis will restore activity. (Sec. III, VIII)"},
      {q:"A woman with ptosis and fatigable weakness is given `2` mg of edrophonium and her strength improves. What does this suggest?", lvl:3, opts:["Lambert-Eaton myasthenic syndrome", "Organophosphate poisoning", "Myasthenia gravis", "Anticholinergic toxidrome"], a:2, r:"Improvement in muscle strength after the edrophonium test suggests myasthenia gravis. (Sec. V)"},
      {q:"A known myasthenic on pyridostigmine becomes weaker after `1` mg of edrophonium. What should be done?", lvl:3, opts:["Increase the pyridostigmine dose", "Add an organophosphate", "Reduce the pyridostigmine dose", "Add a direct-acting cholinomimetic"], a:2, r:"Worsening weakness means excess cholinesterase inhibition and depolarization block, so the dose is too high. (Sec. V)"},
      {q:"A myasthenic patient's weakness improves after edrophonium while already on neostigmine. What does this mean?", lvl:3, opts:["The inhibitor dose is too high and should be reduced", "The diagnosis is wrong", "The inhibitor dose is too low and should be increased", "A depolarization block has developed"], a:2, r:"Improvement means acetylcholine is still inadequate at the junction, so more inhibitor is needed. (Sec. V)"},
      {q:"Why would giving carbachol to a myasthenic to improve strength be a mistake?", lvl:3, opts:["Prolonged nicotinic activation causes depolarization block", "It has no affinity for the nicotinic receptor at all", "It is destroyed before it ever reaches the junction", "It blocks the nicotinic receptor competitively instead"], a:0, r:"Carbachol has nicotinic affinity, but prolonged activation causes persistent depolarization that worsens the weakness. (Sec. V)"},
      {q:"A patient with proximal weakness has antibodies against presynaptic calcium channels. Which treatment fits?", lvl:3, opts:["Fampridine, a potassium channel antagonist", "Pyridostigmine, a carbamate", "Succinylcholine, a depolarizing blocker", "Atropine, a muscarinic antagonist"], a:0, r:"This is Lambert-Eaton myasthenic syndrome; the aminopyridines prolong depolarization so more calcium enters and more acetylcholine is released. (Sec. V)"},
      {q:"A patient on amifampridine for LEMS develops a seizure. What explains it?", lvl:3, opts:["The drug is not selective and enters the CNS", "The drug blocks nicotinic receptors centrally", "The drug raises intracranial pressure", "The drug causes hyponatremia"], a:0, r:"The potassium channel antagonists are not selective for the neuromuscular junction and can enter the CNS. (Sec. V)"},
      {q:"After abdominal surgery a patient cannot pass urine; obstruction has been ruled out. Which drug is given and why?", lvl:3, opts:["Atropine, a muscarinic antagonist", "Trospium, an M3 antagonist", "Bethanechol, a selective muscarinic agonist", "Scopolamine, a tertiary antimuscarinic"], a:2, r:"Urination needs M3 activity; bethanechol is muscarinic only, so it contracts the detrusor without nicotinic adverse effects. (Sec. VI)"},
      {q:"A woman with Sjögren's syndrome complains of a dry mouth. Which drug gives relief with the fewest adverse effects?", lvl:3, opts:["Atropine, a nonselective antagonist", "Cevimeline, a long-acting M3 agonist", "Oxybutynin, an M3 antagonist", "Ipratropium, an inhaled antagonist"], a:1, r:"Both pilocarpine and cevimeline raise secretion through M3; cevimeline is longer acting and better tolerated. (Sec. VI)"},
      {q:"A patient with suspected asthma is sent for a provocation test. Which inhaled drug is used and what is the expected positive result?", lvl:3, opts:["Methacholine, with exaggerated bronchoconstriction", "Salbutamol, with exaggerated bronchodilation", "Ipratropium, with reduced secretions", "Pilocarpine, with increased secretions"], a:0, r:"Inhaled methacholine stimulates M3 receptors; a hyperresponsive airway constricts far more than a normal one. (Sec. VI)"},
      {q:"A patient with glaucoma is started on an eye drop that constricts the pupil. How does it lower the pressure?", lvl:3, opts:["By reducing the production of aqueous humor", "By relaxing the ciliary muscle and the lens", "By opening the trabecular meshwork and increasing outflow", "By dilating the pupillary margin of the iris"], a:2, r:"Pilocarpine contracts the ciliary muscle, opens the trabecular meshwork and increases aqueous humor outflow. (Sec. VI)"},
      {q:"A patient with Alzheimer's disease is started on a once-daily drug that is less hepatotoxic than the first agent in the class. Which drug?", lvl:3, opts:["Tacrine", "Rivastigmine", "Donepezil", "Galantamine"], a:2, r:"Donepezil is given once a day, is recommended and is less hepatotoxic than tacrine. (Sec. VII)"},
      {q:"A healthy student takes a friend's donepezil before an exam and has a seizure. Why?", lvl:3, opts:["An allergic reaction to the drug itself", "Direct neurotoxicity of its active metabolite", "Excess cholinergic stimulation in a normal brain", "Hypoglycemia caused by the drug"], a:2, r:"A normal brain has adequate cholinergic fibres, so raising acetylcholine produces excess stimulation and seizures rather than better memory. (Sec. VII)"},
      {q:"A teenager who took a bottle of diphenhydramine is hot, dry, flushed, delirious and has dilated pupils. Which antidote is suggested?", lvl:3, opts:["Neostigmine", "Pralidoxime", "Edrophonium", "Physostigmine"], a:3, r:"The anticholinergic toxidrome needs an antidote that reaches the brain, and physostigmine is the one that crosses the blood-brain barrier. (Sec. VII, XI)"},
      {q:"A patient has eaten wild mushrooms and has rapid-onset salivation, lacrimation, diarrhea and bradycardia. Which drug is given?", lvl:3, opts:["Pralidoxime", "Pilocarpine", "Bethanechol", "Atropine"], a:3, r:"Muscarine is a direct muscarinic agonist, so the antidote is the muscarinic antagonist atropine. (Sec. XII)"},
      {q:"A patient with asthma is mistakenly given a cholinomimetic and becomes acutely short of breath. Which receptor explains it?", lvl:3, opts:["M3 on bronchial smooth muscle", "M2 on the sinoatrial node", "NM at the neuromuscular junction", "NN in the autonomic ganglia"], a:0, r:"Muscarinic stimulation causes bronchoconstriction and increased secretions through M3, which is why asthma is a contraindication. (Sec. VI, VIII)"},
      {q:"A hypertensive patient in the 1950s was given hexamethonium and fainted when standing. What is the mechanism?", lvl:3, opts:["Loss of reflex sympathetic vasoconstriction", "Direct dilation of arterioles by the drug", "Cardiac M2 blockade", "Beta-1 blockade in the heart"], a:0, r:"Ganglion blockade stops the sympathetic postganglionic neuron firing, so the reflex vasoconstriction of standing cannot happen. (Sec. IX)"},
      {q:"A patient given succinylcholine fasciculates and then becomes flaccid. Why does the paralysis persist?", lvl:3, opts:["The end plate stays depolarized and cannot repolarize", "The nicotinic receptor is irreversibly destroyed", "Acetylcholine release from the terminal is blocked", "Presynaptic calcium channels are blocked by the drug"], a:0, r:"Succinylcholine is an agonist not cleared by acetylcholinesterase, so the sustained depolarization becomes a block. (Sec. IX)"},
      {q:"After an operation a patient is still paralysed from rocuronium. Which agent reverses it specifically?", lvl:3, opts:["Sugammadex", "Atropine", "Pralidoxime", "Edrophonium"], a:0, r:"Sugammadex is listed as the specific reversal agent for rocuronium and vecuronium. (Sec. IX)"},
      {q:"A patient is given a small dose of atropine for a procedure and the heart rate falls slightly. What explains the paradox?", lvl:3, opts:["Blockade of presynaptic M1 autoreceptors increases acetylcholine release", "Blockade of M2 receptors at the sinoatrial node slows conduction", "Direct stimulation of the vagus nerve by the drug itself", "A reflex response to the rise in blood pressure it causes"], a:0, r:"M1 autoreceptors are inhibitory, so blocking them releases more acetylcholine onto an unblocked M2 receptor. (Sec. X)"},
      {q:"The same patient is given a full dose of atropine and the heart rate rises. Which receptor is now blocked?", lvl:3, opts:["M1 on the nerve terminal", "M3 in the gland", "NN in the ganglion", "M2 at the sinoatrial node"], a:3, r:"At a higher dose M2 blockade removes vagal slowing, so tachycardia follows. (Sec. X)"},
      {q:"A patient with acute myocardial infarction has sinus bradycardia from excessive vagal tone. Which drug is considered?", lvl:3, opts:["Neostigmine", "Pilocarpine", "Atropine", "Bethanechol"], a:2, r:"Atropine blocks the vagal stimulation and so reduces the bradycardia or AV nodal block. (Sec. XI)"},
      {q:"A man with Parkinson's disease has a prominent tremor. Which antimuscarinic is added, and at which receptor?", lvl:3, opts:["Trihexyphenidyl, acting at M1", "Tiotropium, acting at M3", "Trospium, acting at M3", "Scopolamine, acting at M4"], a:0, r:"Parkinson's has excess cholinergic and deficient dopaminergic activity; the M1 target is treated with trihexyphenidyl plus levodopa, or benztropine. (Sec. XI)"},
      {q:"A traveller wants prophylaxis against seasickness on a cruise. Which drug and why?", lvl:3, opts:["Trospium, a quaternary amine that stays out of the brain", "Scopolamine, a tertiary amine that reaches the brain", "Ipratropium, an inhaled agent for the airway", "Pilocarpine, a muscarinic agonist for the eye"], a:1, r:"Motion sickness works through central M3 and M4 receptors, so the antimuscarinic must cross the blood-brain barrier. (Sec. XI, XII)"},
      {q:"A 50-year-old with COPD needs a once-daily inhaled anticholinergic. Which drug fits?", lvl:3, opts:["Ipratropium", "Tiotropium", "Atropine", "Trospium"], a:1, r:"Tiotropium is more M3 selective with a long half-life, given once a day, and is the drug of choice; trospium is the bladder drug. (Sec. XI, XII)"},
      {q:"An older woman with overactive bladder is confused on oxybutynin. Which switch is most sensible?", lvl:3, opts:["Darifenacin, which is more M3 selective with fewer CNS effects", "Atropine, which blocks all five muscarinic subtypes", "Scopolamine, which crosses readily into the brain", "Benztropine, which is selective for the M1 receptor"], a:0, r:"Darifenacin and solifenacin have the highest M3 specificity and the fewest CNS effects, so they are preferred. (Sec. XI)"},
      {q:"A man with benign prostatic hyperplasia is prescribed an antimuscarinic for urgency. What is the concern?", lvl:3, opts:["It will worsen his blood pressure control", "It will cause bronchospasm and wheezing", "It will precipitate a generalized seizure", "It may aggravate his urinary incontinence or cause retention"], a:3, r:"The trans says these drugs are used with precaution in BPH because they might aggravate the incontinence, although they can be used if the problem is urinary stasis. (Sec. XI)"},
      {q:"A child swallows tablets and has a cholinomimetic picture with little vascular effect, no CNS effect and a `2-4` hour duration. Which drug?", lvl:3, opts:["Acetylcholine", "Bethanechol", "Physostigmine", "Neostigmine"], a:3, r:"Little or no vascular effect excludes the direct agonists; no CNS effect with that duration excludes physostigmine and points to neostigmine. (Sec. XII)"},
      {q:"A soldier is issued pyridostigmine tablets before deployment to an area with nerve agents. What is the rationale?", lvl:3, opts:["Reversible enzyme binding shields it from irreversible phosphorylation", "It destroys the nerve agent while still in the plasma", "It blocks nicotinic receptors before the agent arrives", "It accelerates renal clearance of the absorbed agent"], a:0, r:"Pyridostigmine binds the enzyme first, preventing the organophosphate from binding there; the trans cites the Persian Gulf war zone syndrome. (Sec. VIII)"},
      {q:"A patient on an antimuscarinic for IBS complains of very little dry mouth or blurred vision. Which drug is it likely to be?", lvl:3, opts:["Atropine, which blocks M1 to M5", "Scopolamine, which is a tertiary amine", "Dicyclomine, which penetrates the CNS poorly", "Benztropine, which targets M1"], a:2, r:"At therapeutic doses dicyclomine causes relatively little xerostomia, blurred vision or central disturbance, because its CNS penetration is limited. (Sec. XI)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"Pattern: receptor identification. Which receptor mediates gastric acid secretion?", lvl:2, opts:["M1", "M2 in the heart", "M3", "NN"], a:0, r:"M1 on the gastric parietal cell, triggered by vagal acetylcholine. (Sec. I)"},
      {q:"Pattern: receptor identification. Which receptor mediates bradycardia?", lvl:2, opts:["M1 in the CNS", "M2", "M3", "NM"], a:1, r:"M2 is the inhibitory cardiac receptor. (Sec. I)"},
      {q:"Pattern: receptor identification. Which receptor is found at the skeletal neuromuscular junction?", lvl:2, opts:["NN in the ganglia", "M3", "NM", "M4"], a:2, r:"NM is the postjunctional nicotinic receptor of skeletal muscle. (Sec. I)"},
      {q:"Pattern: G protein match. Which pairing is correct?", lvl:2, opts:["M1 with Gi, M2 with Gq, and M3 with Gs", "M1 with Gs, M2 with Gq, M3 with Gi", "M1 with Gq, M2 with Gs, M3 with Gi", "M1 with Gq, M2 with Gi, M3 with Gq"], a:3, r:"The odd-numbered receptors use Gq and are excitatory; the even-numbered ones use Gi and are inhibitory. (Sec. I)"},
      {q:"Pattern: block and reverse. Blocking M3 in the bladder produces which effect?", lvl:2, opts:["Urinary retention", "Increased urination", "No change in bladder tone", "Sphincter relaxation"], a:0, r:"M3 drives urination, so an antagonist produces retention, which is the basis of the overactive bladder drugs. (Sec. X, XI)"},
      {q:"Pattern: block and reverse. Blocking M3 in the airway produces which effect?", lvl:2, opts:["Bronchoconstriction", "Increased secretions", "Bronchodilation", "No airway change"], a:2, r:"Muscarinic stimulation constricts the airway, so blockade dilates it, which is how ipratropium and tiotropium work. (Sec. VI, XI)"},
      {q:"Pattern: odd one out. Which is NOT a choline ester?", lvl:2, opts:["Bethanechol", "Pilocarpine", "Carbachol", "Methacholine"], a:1, r:"Pilocarpine is an alkaloid; the choline esters are ABCCM. (Sec. II)"},
      {q:"Pattern: odd one out. Which is NOT an irreversible cholinesterase inhibitor?", lvl:2, opts:["Pyridostigmine", "Sarin", "Parathion", "Malathion"], a:0, r:"Pyridostigmine is a reversible carbamate; SPEM lists the irreversible organophosphates. (Sec. III)"},
      {q:"Pattern: step identification. Which step does an acetylcholinesterase inhibitor act on?", lvl:2, opts:["Synthesis of acetylcholine", "Degradation in the cleft", "Vesicular storage", "Choline reuptake"], a:1, r:"Indirect-acting drugs reduce the degradation of acetylcholine, so it remains in the cleft longer. (Sec. III)"},
      {q:"Pattern: step identification. Which step is blocked in Lambert-Eaton myasthenic syndrome?", lvl:2, opts:["Postsynaptic receptor binding", "Acetylcholine synthesis", "Presynaptic calcium entry", "Acetylcholinesterase activity"], a:2, r:"Antibodies block presynaptic voltage-gated calcium channels, so less acetylcholine is released. (Sec. V)"},
      {q:"Pattern: letter rule. In the choline ester rule, CAN names the drugs with affinity for which receptor?", lvl:2, opts:["Muscarinic M1", "Muscarinic M3", "Nicotinic", "Dopaminergic"], a:2, r:"Carbachol and acetylcholine are the two choline esters with nicotinic affinity. (Sec. II)"},
      {q:"Pattern: two-step. An organophosphate binds the enzyme. Step 1: what bond forms? Step 2: what happens with time?", lvl:3, opts:["A hydrogen bond; it is hydrolyzed in minutes", "A carbamyl bond; it is hydrolyzed slowly", "A covalent phosphate bond; aging makes it permanent", "An ionic bond; it dissociates spontaneously"], a:2, r:"Phosphorylation gives a very stable covalent bond, and aging, the loss of an alkyl group, leaves the complex unable to dissociate. (Sec. III)"},
      {q:"Pattern: two-step. A myasthenic is overmedicated. Step 1: what happens at the end plate? Step 2: what does the patient show?", lvl:3, opts:["Hyperpolarization; tremor and fasciculations follow", "Persistent depolarization; weakness that mimics the disease", "Receptor destruction; permanent flaccid paralysis", "Reduced acetylcholine release; dry mouth and ileus"], a:1, r:"Excess acetylcholine holds the membrane depolarized so it cannot repolarize, producing a depolarization block that looks like worsening myasthenia. (Sec. V)"},
      {q:"Pattern: not enough data. A patient on pyridostigmine becomes weaker. What can you conclude?", lvl:3, opts:["Nothing yet: an edrophonium test is needed to tell under- from over-dosing", "The dose must be too low, because weakness is the untreated state", "The dose must be too high, because weakness means depolarization block", "The diagnosis must be wrong, because the drug should have worked"], a:0, r:"Weakness has two opposite causes in a treated myasthenic, and only the response to edrophonium distinguishes them. (Sec. V)"},
      {q:"Pattern: integration. Which M7 concept explains why a ganglion blocker affects both autonomic divisions at once?", lvl:4, opts:["All postganglionic neurons release norepinephrine", "All preganglionic neurons use acetylcholine at nicotinic receptors", "Both divisions share the same postganglionic receptor", "The ganglia lie at the same distance from the cord"], a:1, r:"Integration: M7 mapped the autonomic outflow, and the shared preganglionic nicotinic synapse is the single point a ganglion blocker can shut down. (Sec. IX)"},
      {q:"Pattern: integration. Which M8 concept explains why a ganglion blocker causes orthostatic hypotension?", lvl:4, opts:["Alpha-1 mediated vasoconstriction maintains standing blood pressure", "Beta-2 receptors dilate the skeletal muscle vessels", "Beta-1 receptors release renin from the kidney", "Dopamine D1 receptors dilate the renal vessels"], a:0, r:"Integration: M8 taught that α1 vasoconstriction is the pressor arm of the baroreflex, and ganglion blockade removes the norepinephrine that drives it. (Sec. IX)"},
      {q:"Pattern: integration. Which M6 concept explains why acidifying the urine clears the tertiary amine alkaloids faster?", lvl:4, opts:["Induction of CYP2D6 by the acid load", "Ion trapping of the protonated drug in the tubule", "Saturation of hepatic conjugation", "Displacement from plasma protein binding"], a:1, r:"Integration: M6 and M4 taught pH partitioning; an acid urine protonates the amine so it cannot diffuse back across the tubular membrane. (Sec. II)"},
      {q:"Pattern: integration. Which M5 concept explains why extra acetylcholine can overcome atropine?", lvl:4, opts:["Noncompetitive antagonism lowers the maximal response", "Partial agonism caps the achievable response", "Irreversible binding requires new receptor synthesis", "Competitive antagonism shifts potency but preserves efficacy"], a:3, r:"Integration: M5 defined competitive antagonism, and the trans makes the same point for atropine: the efficacy is maintained and only the potency appears changed. (Sec. X)"},
      {q:"Pattern: integration. Which M4 concept explains why physostigmine and not neostigmine treats anticholinergic delirium?", lvl:4, opts:["A quaternary amine is the more lipid soluble of the two", "Plasma protein binding is what determines brain entry", "Renal clearance is what determines brain entry", "A tertiary amine is un-ionized enough to cross the blood-brain barrier"], a:3, r:"Integration: M4 taught that lipid solubility and ionization govern distribution; physostigmine is a tertiary amine and crosses, while neostigmine's permanent positive charge keeps it out. (Sec. III, VII)"},
      {q:"Pattern: integration. Which M8 concept explains why ipratropium and salbutamol both relieve bronchospasm?", lvl:4, opts:["Both drugs act on the same muscarinic receptor", "Opposing autonomic inputs converge on the same smooth muscle", "Both drugs inhibit acetylcholinesterase in the airway", "Both drugs are beta-2 agonists with different onsets"], a:1, r:"Integration: M8 taught β2-mediated relaxation; the airway is held between parasympathetic constriction and sympathetic relaxation, so blocking one or stimulating the other gives the same result. (Sec. XI, XII)"}
    ]}
  ],
  match: [
    {id:"m9-match1", title:"Cholinoceptor and its signal", left:"Receptor", right:"G protein and effect", pairs:[
      ["M1","Gq, raises IP3 and DAG, drives gastric acid secretion"],
      ["M2","Gi, lowers cAMP and raises K⁺ current, slows the heart"],
      ["M3","Gq, glands and smooth muscle, releases nitric oxide from the endothelium"],
      ["M4","Gi, in the central nervous system, not well studied"],
      ["M5","Gq, in the central nervous system, not well studied"],
      ["NN","An ion channel in the autonomic ganglia and the adrenal medulla"],
      ["NM","An ion channel at the skeletal neuromuscular junction"]
    ]},
    {id:"m9-match2", title:"Choline ester and its defining property", left:"Drug", right:"Defining property", pairs:[
      ["Acetylcholine","Most susceptible to acetylcholinesterase, so it is useless as a drug"],
      ["Methacholine","Resistant to the enzyme and purely muscarinic, used for the challenge test"],
      ["Carbachol","Completely resistant to the enzyme and retains nicotinic action"],
      ["Bethanechol","Resistant and purely muscarinic, used for ileus and neurogenic bladder"],
      ["Cevimeline","Selective for M3, used in Sjögren's syndrome"]
    ]},
    {id:"m9-match3", title:"Indirect-acting drug, bond and duration", left:"Drug", right:"Bond and duration", pairs:[
      ["Edrophonium","A hydrogen bond, short acting, about `10` minutes"],
      ["Neostigmine","Carbamylation, medium acting, given every `4` hours in myasthenia"],
      ["Pyridostigmine","Carbamylation, medium acting, given every `6` hours and longer lasting"],
      ["Physostigmine","Carbamylation, medium acting, and the one that reaches the brain"],
      ["Echothiophate","Phosphorylation, long acting, but poorly absorbed and not CNS distributed"],
      ["Sarin","Phosphorylation, long acting, a potent nerve gas"],
      ["Malathion","Phosphorylation, long acting, a sulfur-containing insecticide"]
    ]},
    {id:"m9-match4", title:"Mnemonic and what it covers", left:"Mnemonic", right:"What it lists", pairs:[
      ["ABCCM","The five muscarinic choline esters"],
      ["CAN","The choline esters with nicotinic affinity"],
      ["SPEM","The irreversible organophosphates"],
      ["TanDaRaG","The indirect drugs used in Alzheimer's disease"],
      ["PENA","The inhibitors with neuromuscular junction affinity"],
      ["FAD","The potassium channel antagonists for Lambert-Eaton syndrome"],
      ["THM","The ganglion blockers"],
      ["DOST","The antimuscarinics for overactive bladder"],
      ["DUMBBELS","The signs of muscarinic excess"],
      ["ABCDS","The adverse effects of the antimuscarinics"]
    ]},
    {id:"m9-match5", title:"Clinical problem and the drug for it", left:"Problem", right:"Drug", pairs:[
      ["Diagnosis of myasthenia gravis","Edrophonium"],
      ["Long-term treatment of myasthenia gravis","Pyridostigmine"],
      ["Lambert-Eaton myasthenic syndrome","Amifampridine"],
      ["Dry mouth in Sjögren's syndrome","Cevimeline"],
      ["Post-operative ileus and neurogenic bladder","Bethanechol"],
      ["Alzheimer's disease, once daily","Donepezil"],
      ["Organophosphate poisoning, enzyme regeneration","Pralidoxime"],
      ["Anticholinergic delirium","Physostigmine"],
      ["COPD, once-daily inhaler","Tiotropium"],
      ["Overactive bladder with fewest CNS effects","Darifenacin"]
    ]},
    {id:"m9-match6", title:"Nicotinic blocker and its mark", left:"Drug", right:"Mark", pairs:[
      ["Hexamethonium","The first antihypertensive class and the prototype ganglion blocker"],
      ["Mecamylamine","Oral and CNS penetrant, researched for nicotine dependence"],
      ["Tetraethylammonium","Short-acting intravenous, for hypertensive emergencies"],
      ["Rocuronium","Non-depolarizing, reversed specifically by sugammadex"],
      ["Tubocurarine","Non-depolarizing, with histamine release among its hazards"],
      ["Succinylcholine","Depolarizing, fasciculations first and flaccid paralysis after"]
    ]},
    {id:"m9-match7", title:"Antimuscarinic and its target", left:"Drug", right:"Target and use", pairs:[
      ["Atropine","M1 to M5, the nonselective natural blocker"],
      ["Scopolamine","Central M3 and M4, for motion sickness"],
      ["Benztropine","M1, for the tremor of Parkinson's disease"],
      ["Trihexyphenidyl","M1, given with levodopa for Parkinson's disease"],
      ["Pirenzepine","M1, to reduce gastric acid secretion"],
      ["Dicyclomine","A weak antagonist with spasmolytic action, for diarrhea-predominant IBS"],
      ["Ipratropium","M1, M2 and M3 in the airway, given four times a day"],
      ["Tiotropium","M3 in the airway, given once a day for COPD"],
      ["Solifenacin","M3 in the bladder, once daily with few CNS effects"],
      ["Homatropine","The eye, to prevent synechia, lasting `12-24` hours"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PHARM20|m9", value: {
  title: "M9 · Cholinergic Agents",
  tables: [
    {title:"The cholinoceptors", head:["Receptor","Signal","Main effects"], rows:[
      ["**M1**","Gq, ↑IP3 and DAG","CNS, gastric parietal cells, presynaptic nerve terminals; gastric acid secretion"],
      ["**M2**","Gi, ↓cAMP, ↑K⁺ current","Heart: bradycardia and reduced contractility"],
      ["**M3**","Gq, ↑IP3 and DAG","Glands, smooth muscle, endothelium: miosis, bronchoconstriction, urination, secretion, nitric oxide release"],
      ["**M4 and M5**","M4 Gi, M5 Gq","Central nervous system, not well studied"],
      ["**NN**","Ion channel","Autonomic ganglia and adrenal medulla: transmission and catecholamine release"],
      ["**NM**","Ion channel","Skeletal neuromuscular junction: end-plate depolarization and contraction"]
    ]},
    {title:"The choline esters", head:["Drug","Susceptibility to cholinesterase","Muscarinic","Nicotinic"], rows:[
      ["**Acetylcholine**","++++","+++","+++"],
      ["**Methacholine**","+","++++","None"],
      ["**Carbachol**","Negligible","++","+++"],
      ["**Bethanechol**","Negligible","++","None"],
      ["**Cevimeline**","–","M3 selective","None"]
    ]},
    {title:"Indirect-acting drugs: bond, duration and use", head:["Group","Bond with the enzyme","Drugs and duration"], rows:[
      ["**Alcohols**","Hydrogen bond, easily reversed","**Edrophonium**, about `10` minutes, for diagnosis only"],
      ["**Carbamates**","Carbamylation, hydrolyzed slowly","**Neostigmine**, **physostigmine** and **pyridostigmine**, `30` minutes to `6` hours"],
      ["**Organophosphates**","Phosphorylation, then aging","**Echothiophate**, **sarin**, **parathion** and **malathion**, up to about `100` hours"]
    ]},
    {title:"Myasthenia gravis versus Lambert-Eaton syndrome", head:["Feature","Myasthenia gravis","Lambert-Eaton (LEMS)"], rows:[
      ["Target of the antibodies","Postsynaptic **NM** nicotinic receptors","**Presynaptic voltage-gated calcium channels**"],
      ["Mechanism of weakness","Receptors cannot respond to acetylcholine","Too little acetylcholine is released"],
      ["Diagnosis","**Edrophonium** `2` to `8` mg","Clinical, with the calcium channel antibodies"],
      ["Treatment","**Pyridostigmine**, **neostigmine**, **ambenonium**","**Fampridine, amifampridine, dalfampridine** (FAD)"],
      ["Hazards of treatment","Depolarization block if overdosed","Seizures, QT prolongation, arrhythmias"]
    ]},
    {title:"Cholinergic excess versus antimuscarinic excess", head:["System","Cholinergic excess (DUMBBELS)","Antimuscarinic toxidrome"], rows:[
      ["Eye","Miosis","Mydriasis, cycloplegia, \"blind as a bat\""],
      ["Skin and glands","Lacrimation, salivation, sweating","Dry mucosa \"dry as a bone\", flushed \"red as a beet\", hyperthermia \"hot as a hare\""],
      ["Airway","Bronchoconstriction","Bronchodilation"],
      ["Heart","Bradycardia","Tachycardia at a high dose"],
      ["Gut and bladder","Diarrhea, urination, emesis","Ileus \"stuffed as a pipe\", urinary retention \"full as a flask\""],
      ["CNS","Convulsions in severe poisoning","Confusion and delirium, \"mad as a hatter\""],
      ["Antidote","**Atropine**, then **pralidoxime** before aging","**Physostigmine**, plus supportive care"]
    ]},
    {title:"Cholinoceptor blocking drugs", head:["Class","Drugs","Main point"], rows:[
      ["**Ganglion blockers** (THM)","Tetraethylammonium, hexamethonium, mecamylamine","Block both autonomic divisions and the adrenal medulla; orthostatic hypotension"],
      ["**Non-depolarizing NM blockers**","Rocuronium, vecuronium, atracurium, cisatracurium, tubocurarine","Competitive antagonists, no fasciculations, reversed by neostigmine or sugammadex"],
      ["**Depolarizing NM blocker**","Succinylcholine","Agonist, fasciculations then flaccid paralysis, hyperkalemia"],
      ["**Natural** muscarinic blockers","Atropine, scopolamine","Atropine covers M1 to M5 competitively"],
      ["**Tertiary amines** (DOSTb)","Darifenacin, oxybutynin, solifenacin, tolterodine, benztropine","Cross the blood-brain barrier"],
      ["**Quaternary amines**","Trospium, clidinium, propantheline, methscopolamine","Do not enter the CNS"]
    ]},
    {title:"Antimuscarinics by organ", head:["Organ","Drug","Use"], rows:[
      ["**CNS**","Trihexyphenidyl, benztropine, scopolamine","Parkinson's tremor, drug-induced extrapyramidal effects, motion sickness"],
      ["**Eye**","Atropine `5-6` days, tropicamide `15-60` minutes, homatropine","Cycloplegia and mydriasis; homatropine prevents synechia"],
      ["**Airway**","Ipratropium qid, aclidinium bid, tiotropium od, umeclidinium","COPD, with tiotropium the drug of choice"],
      ["**Heart**","Atropine","Vagal sinus bradycardia or AV block after myocardial infarction"],
      ["**Gut**","Pirenzepine, telenzepine, dicyclomine","Peptic ulcer through M1; dicyclomine for diarrhea-predominant IBS"],
      ["**Bladder** (DOST)","Darifenacin, oxybutynin, solifenacin, tolterodine, trospium","Overactive bladder; darifenacin and solifenacin are the most M3 selective"]
    ]}
  ]
}});
