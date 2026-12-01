/* PHARM20 1st Sem Prelims · M1 Introduction to Pharmacology
   Source: our batch's trans (Dr. Aileen T. Icban, June 30, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}.
   The trans leaves its figures unnumbered; they are numbered here in reading order. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{
  id: "m1",
  short: "M1 · Introduction to Pharmacology",
  meta: "Module 1 · Dr. Aileen T. Icban · June 30, 2026",
  look: "vivid",
  sections: [
    {
      id: "m1-s1",
      title: "I. Pharmacology and Its Branches",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Aileen T. Icban and Katzung's Basic and Clinical Pharmacology, 16th edition. Trans legend: brain icon = Must Know {MK}, notepad icon = Old Transes {OT}, book icon = Book {BK}, star icon = Highlighted {HL}. The trans prints its figures without numbers, so they are numbered here in reading order (Figure 1 to Figure 19)."},
        {t:"prose", text:"**Pharmacology** is the study of drug actions: it examines how drugs interact with living organisms and influence their biological functions. It looks at both the **therapeutic uses** and the potential **side (toxic) effects** of medications to ensure patient safety. ==When giving a drug, you weigh the benefits over the adverse effects.== Pharmacology also plays a role in drug development: it is essential for creating new treatments and guaranteeing that drugs are safe and effective."},
        {t:"prose", text:"The concept of drug effects and clinical effects is divided into **medical pharmacology** and **toxicology**."},
        {t:"table", title:"Medical pharmacology and the toxicology branches", head:["Branch","Definition","Trans note"], rows:[
          ["**Medical pharmacology**","The science of substances used to ==prevent, diagnose, and treat disease==","The therapeutic side of drug effects"],
          ["**Toxicology**","A branch of pharmacology that deals with the ==undesirable effects of chemicals on living systems==, from individual cells to humans to complex ecosystems","Needed because overuse of drugs or an increased dose may lead to adverse effects"],
          ["**Environmental toxicology**","Effects of chemicals on ==all organisms== and their survival in groups and as species","Follows chemicals through other organisms and the food chain"]
        ]},
        {t:"figrow", figs:[
          {slot:"m1-f1", label:"Figure 1", caption:"Major areas of study in pharmacology: a chemical acts on the patient and on the environment.", describes:"Left track: a chemical reaches the patient, acts on intended target tissues (therapeutic effects) and on unintended targets (toxic effects); together these are medical pharmacology and toxicology. Right track: the same chemical reaches the environment, other organisms and the food chain, the field of environmental toxicology."},
          {slot:"m1-f2", label:"Figure 2", caption:"Pharmacology at the centre of its related disciplines.", describes:"The central hexagon is pharmacology, with pharmacokinetics or drug metabolism, biochemical pharmacology, molecular pharmacology, chemotherapy and systems pharmacology (neuro, cardiovascular, gastrointestinal, immuno and respiratory pharmacology). Fields above feed in: psychology (psychopharmacology), clinical medicine and therapeutics (clinical pharmacology), veterinary medicine, pharmacy (pharmaceutical sciences), biotechnology (biopharmaceuticals), pathology (toxicology) and chemistry (medicinal chemistry). Below: genetics (pharmacogenetics), genomics (pharmacogenomics), clinical epidemiology (pharmacoepidemiology) and health economics (pharmacoeconomics)."}
        ]},
        {t:"head", text:"Pharmacogenomics"},
        {t:"prose", text:"**Pharmacogenomics** is the study of genetic factors that underlie variation in drug response; it is the ==modern term for pharmacogenetics==, the study of genetic influences on responses to drugs. Pharmacogenetics originally focused on **familial idiosyncratic drug reactions**, where affected individuals show an abnormal, usually adverse, response to a class of drugs. It now covers broader variations in drug response, where the genetic basis is more complex."},
        {t:"head", text:"Example: codeine and its conversion to morphine", lvl:2},
        {t:"prose", text:"**Codeine** is metabolized to **morphine**; both are analgesics, but ==morphine is the more potent analgesic==. Adverse effects of morphine are **sedation** and **respiratory depression**. How fast a patient converts codeine to morphine depends on their metabolizer status."},
        {t:"table", title:"Codeine metabolizer status (trans example)", head:["Metabolizer status","Conversion time in the example","Consequence"], rows:[
          ["**Normal**","About `5 mins`","Expected analgesia"],
          ["**Poor metabolizer**","About `10 mins`","==Decreased analgesia==, because codeine metabolism is prolonged"],
          ["**Ultra (ultra rapid) metabolizer**","Only `1 min`","Codeine is quickly converted to morphine, so `200%` relief, with risk of toxicity"]
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"a. What will you do for the patient who is a poor metabolizer?", answer:"Increase the dose."},
        {t:"case", label:"Question", kind:"question", prompt:"b.1. What will you do for the patient who is an ultra rapid metabolizer?", answer:"Decrease the dose."},
        {t:"case", label:"Question", kind:"question", prompt:"b.2. What will be the effect in the ultra rapid metabolizer?", answer:"Risk for toxicity; choose another drug and weigh the adverse effect."},
        {t:"note", label:"AI suggests", text:"The trans answers \"increase the dose\" for a poor metabolizer. Raising the codeine dose does not fix a slow conversion step, and current dosing guidance generally favours **choosing a non-codeine analgesic** for poor metabolizers rather than a higher dose. Keep the trans answer for the lecturer's exam, but know that the safer clinical choice is a different drug."},
        {t:"prose", text:"Another example of pharmacogenomics is **isoniazid**, whose metabolism undergoes **acetylation**: there are **slow and fast acetylators**. The trans adds that this \"would affect the CYP2D6 (slow effect)\"."},
        {t:"note", label:"AI suggests", text:"The trans links isoniazid to \"CYP2D6\". Isoniazid acetylation is done by ~~N-acetyltransferase 2 (NAT2)~~, not by ~~CYP2D6~~; CYP2D6 is the enzyme behind the codeine example above. Read the line as: slow acetylators clear isoniazid slowly."},
        {t:"key", label:"Mnemonic of Doc", text:"~~CYP2D6~~", items:["`2, 4, 6`: D is the 4th letter in the alphabet, so CYP2D6 reads as 2-4-6."]},
        {t:"prose", text:"A third example is the side effect of a drug given to a patient: you need to ask if the patient is positive for **G6PD deficiency** (glucose-6-phosphate dehydrogenase deficiency). Some drugs are ==contraindicated because the risk for hemolysis is increased==."},
        {t:"head", text:"Pharmacoepidemiology"},
        {t:"prose", text:"**Pharmacoepidemiology** is the study of drug effects ==at the population level==. It is concerned with the variability of drug effects between individuals in a population and between populations. It also takes into account patients' **compliance** and other factors that apply when the drug is used under real-life situations."},
        {t:"case", label:"Example", kind:"study", prompt:"A drug is given to a group of individuals, and researchers monitor for any adverse effects or therapeutic outcomes. When the drug produces an adverse effect in `50%` of the population, this data illustrates the role of pharmacoepidemiology: evaluating both the efficacy and safety of drugs at the population level."},
        {t:"head", text:"Pharmacoeconomics"},
        {t:"prose", text:"**Pharmacoeconomics** is the branch of health economics that aims to ==quantify in economic terms the cost and benefit of drugs used therapeutically==. It considers the **safety, efficacy and the cost**. You should know what drug to describe before you prescribe, and if you compute the cost, it should be for the ==whole duration of the treatment==."},
        {t:"note", label:"Links to", text:"PHARM20 M6 Biotransformation and M4 Pharmacokinetics return to metabolizer status and acetylation; PATHO20 covers G6PD deficiency hemolysis in the red cell disorders."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does an ultra rapid metabolizer of codeine risk toxicity? 2. Why must you ask about G6PD deficiency before giving certain drugs? 3. Why is pharmacoepidemiology needed even after a drug passed controlled trials?", answer:"1. Codeine is converted to the more potent morphine very quickly, so more morphine forms in less time, adding sedation and respiratory depression. 2. In G6PD deficiency some drugs raise the risk of hemolysis, so those drugs are contraindicated. 3. It measures effects at the population level, between individuals and populations, including compliance and real-life use, which a trial does not capture."}
      ]
    },
    {
      id: "m1-s2",
      title: "II. General Principles in Pharmacology",
      blocks: [
        {t:"prose", text:"==All substances can, under certain circumstances, be toxic.== Even food supplements and herbal drugs have adverse effects. If the benefits outweigh the adverse effects, you can still prescribe it."},
        {t:"case", label:"Example", kind:"study", prompt:"A commonly prescribed drug in September is **azithromycin** (a macrolide), because of the increased risk of pneumonia. Its adverse effect is **QT prolongation**, so the benefit is weighed against this risk."},
        {t:"prose", text:"The chemicals in **botanicals** (herbs and plant extracts, \"**nutraceuticals**\") are ==no different from chemicals in manufactured drugs== except for the much greater proportion of **impurities** in botanicals."},
        {t:"prose", text:"All dietary supplements and all therapies promoted as health-enhancing should meet the ==same standards of efficacy and safety== as conventional drugs and medical therapies. There should be no artificial separation between scientific medicine and \"alternative\" or \"complementary\" medicine. {OT} Ideally, all nutritional and botanical substances should be tested by the same types of **randomized controlled trials (RCTs)** as synthetic compounds."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why can a herbal product cause harm even though it is natural? 2. Why should botanicals go through RCTs?", answer:"1. Its chemicals are no different from manufactured drug chemicals, and botanicals carry a much greater proportion of impurities. 2. Health-enhancing therapies should meet the same efficacy and safety standards as conventional drugs, and RCTs are the test used for synthetic compounds."}
      ]
    },
    {
      id: "m1-s3",
      title: "III. Nature of Drugs",
      blocks: [
        {t:"prose", text:"**Drugs** are substances that produce an effect when they bind to a receptor. A drug brings about a change in biologic function through its chemical actions. {BK} In most cases, the drug molecule interacts as an **agonist** (activator) or **antagonist** (inhibitor) with a specific target molecule that plays a regulatory role in the biologic system. {BK}"},
        {t:"head", text:"Physical nature of drugs"},
        {t:"prose", text:"The physical state of a drug helps determine the best **route of administration**."},
        {t:"columns", head:["Solid at room temperature","Liquid","Gas"], cols:[["**Aspirin**","**Atropine**"],["**Ethanol**","**Nicotine**"],["**Nitric oxide**","Administered via inhalation"]], caption:"The state of the drug points to the route: a gas such as nitric oxide is given by inhalation."},
        {t:"head", text:"Chemical nature of drugs"},
        {t:"prose", text:"A change in the chemical structure of a drug affects its properties. Example: **acetylcholine** (parasympathetic effect). Acetylcholine, a neurotransmitter, is released into the synapse, binds to a receptor, and its effect does not last because it is degraded by ~~acetylcholinesterase~~. ==Adding a methyl group gives methacholine; adding an amino group gives carbachol.== With these changes, the ==sensitivity to acetylcholinesterase diminishes==."},
        {t:"figure", slot:"m1-f3", label:"Figure 3", caption:"Chemical structure changes of acetylcholine.", describes:"Three structures: acetylcholine; methacholine, with an added CH3 (boxed in red) on the choline chain; carbachol, with NH2 (boxed in green) replacing the acetyl methyl. Each change makes the molecule a poorer substrate for acetylcholinesterase."},
        {t:"case", label:"Question", kind:"question", prompt:"Based on the structure, which of these 3 drugs would have a long parasympathetic effect: acetylcholine, methacholine or carbachol?", answer:"Carbachol."},
        {t:"head", text:"Drug size"},
        {t:"prose", text:"For a drug to produce its effect, it must be **absorbed**, and one parameter for drug absorption is **penetration**. Most drugs penetrate by **passive diffusion** and weigh between `100-1000` MW (molecular weight). ==The higher the MW, the lesser its absorption; the smaller the MW, the faster the drug is absorbed.=="},
        {t:"list", items:[
          "Small: MW `7` (**lithium**).",
          "Large: **alteplase**.",
          "About `100` MW is needed to achieve selective binding.",
          "Lipophilicity should also be considered: a highly **lipophilic** drug has a factor for increased absorption."
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Why do we need to know the molecular weight (MW)?", answer:"The larger the MW, the lesser the chance that the drug would cross the placental barrier. It is also involved with breastfeeding."},
        {t:"head", text:"Drug reactivity and receptor bonds"},
        {t:"prose", text:"For most drugs to produce an effect, they bind to a receptor, and the binding forms a bond: **covalent**, **electrostatic** or **hydrophobic**. Drugs interact with receptors by means of chemical forces or bonds. {OT}"},
        {t:"figure", slot:"m1-f4", label:"Figure 4", caption:"Drug reactivity and receptor bonds, from strongest to weakest.", describes:"A strength bar from strong (top) to weak (bottom): covalent bonds are irreversible; the reversible, noncovalent bonds below are electrostatic (ionic, hydrogen bonds, van der Waals) and hydrophobic, the weakest."},
        {t:"table", title:"The 3 major types of bonds", head:["Bond","Strength","Examples and notes"], rows:[
          ["**Covalent**","==Strong and irreversible==; advantage: the drug's effect lasts longer","**Aspirin** (cyclooxygenase), **proton pump inhibitors**, **phenoxybenzamine** (alpha 1 receptor)"],
          ["**Electrostatic**","More common but ==weaker than covalent==","**Edrophonium**, a short-acting ~~acetylcholinesterase~~ inhibitor"],
          ["**Hydrophobic**","==Weakest bond==","Important in the interaction of highly lipid-soluble drugs with lipids of cell membranes {OT}"]
        ]},
        {t:"head", text:"Covalent bond examples", lvl:2},
        {t:"list", items:[
          "**Aspirin** binding to ~~cyclooxygenase~~: unless new receptors are formed, the effect of aspirin remains. {OT}",
          "**Proton pump inhibitors (PPI)** such as **omeprazole**, **esomeprazole**, **lansoprazole**: unless the receptor produces another set of receptors, the effect of the drug lasts. With PPIs, the effect may last up to `18 hours`, which is why PPIs are mostly given ==once daily==.",
          "**Omeprazole** inhibits the ~~hydrogen-potassium ATPase~~. HCl acid is secreted by the parietal cells of the stomach, where the action of the hydrogen-potassium ATPase increases acid synthesis. Once the PPI forms a covalent bond, it is strong and irreversible, leading to a prolonged effect. {OT}",
          "There is a lag time of `1-2 days` before complete suppression of acid is appreciated. {OT}",
          "It often takes `24 to 48 hours` for the hydrogen-potassium ATPase to regenerate; this is the reason PPIs are usually given once a day. {OT}",
          "Contrast: **H2 blockers** such as **ranitidine** are given ==twice a day==.",
          "**Alpha blockers** such as **phenoxybenzamine**: it binds to the alpha 1 receptor."
        ]},
        {t:"figure", slot:"m1-f5", label:"Figure 5", caption:"PPI covalent bond with the proton pump.", describes:"A molecular model of a proton pump inhibitor; the arrow marks the covalent bond it forms with the pump (the hydrogen-potassium ATPase), which is why acid suppression outlasts the drug in plasma."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 1: When the alpha 1 receptor binds to phenoxybenzamine and forms covalent bonds, what would happen? Will it reduce or increase the efficacy or effect of alpha 1 stimulation? Why?", answer:"Trans answer: it is increased. Because of the covalent bond, it binds for a long time; when it is bound, it will continue to stimulate the receptor."},
        {t:"note", label:"AI suggests", text:"The trans answer \"increased\" conflicts with its own Questions 3 and the antagonist section, which call **phenoxybenzamine** an alpha 1 **antagonist** that inhibits vasoconstriction. Because it binds covalently and blocks the receptor for a long time, the effect of alpha 1 stimulation is ==reduced==, and stays reduced until new receptors are made."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 2: What will be the effect of alpha 1 receptor stimulation? {OT}", answer:"The alpha 1 receptor is found in the vessel. Since alpha 1 is sympathetic, stimulating it causes vasoconstriction."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 3: What will happen if phenoxybenzamine binds to the alpha 1 adrenoceptor?", answer:"It would inhibit vasoconstriction by decreasing the total peripheral resistance, causing vasodilation."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 4: How is the phenoxybenzamine effect terminated?", answer:"By the production of the receptor (new receptors must be synthesized)."},
        {t:"key", label:"Mnemonic of Doc", text:"SNR (S Negative Receptor)", items:["\"Pag pumunta ka ng SNR, ma-minus credit card mo\": when you go to S&R (the warehouse store), your credit card gets a minus. Doc used it as a memory hook in the bonds discussion."]},
        {t:"case", label:"Question", kind:"question", prompt:"It refers to the actions of a drug on the body, including receptor interactions, dose-response phenomena, and mechanisms of therapeutic and toxic actions.", answer:"Pharmacodynamics."},
        {t:"head", text:"Drug shape"},
        {t:"prose", text:"The drug's shape is ==complementary to that of the receptor site==; the shape should fit into the receptor. **Chirality (stereoisomerism)** means the same drug exists in two orientations (left and right). The same drug A can have different orientations, but only one orientation (isomer) may specifically fit the receptor site. Thus in stereoisomerism one isomer may be beneficial, while the other may have less effect or may even contribute to adverse effects."},
        {t:"prose", text:"More than half of all useful drugs are **chiral molecules**: they can exist as **enantiomeric pairs**. {OT} Drugs given that contain both chiral forms are referred to as **racemic mixtures**."},
        {t:"table", title:"Chirality examples", head:["Drug","Isomers","Clinical point"], rows:[
          ["**Cetirizine**","Some preparations are racemic; its isomer is **levocetirizine**","Levocetirizine has more affinity for the histamine receptor and is ==less sedating== than the parent drug cetirizine"],
          ["**Carvedilol**","(S)(-) isomer: potent beta receptor blockade; (R)(+) isomer: `100 x` weaker at the beta receptor","A non-selective beta blocker with an inhibitory effect on both alpha and beta receptors; a racemic preparation contains both the R and the S portion"],
          ["**Omeprazole**","Racemic mixture; its isomer **esomeprazole** is the S-isomer","Esomeprazole has ==improved effectiveness=="]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does a covalently bound drug act long after it leaves the plasma? 2. Why is a PPI given once daily but ranitidine twice daily? 3. Why can one isomer of a racemic drug help while the other harms?", answer:"1. The bond is strong and irreversible, so the effect ends only when the body makes new receptor or enzyme. 2. The PPI's covalent block lasts until the H-K ATPase regenerates (24 to 48 hours), while the H2 blocker binds reversibly and must be redosed. 3. Only the orientation that fits the receptor site acts there; the other fits poorly and may add adverse effects."}
      ]
    },
    {
      id: "m1-s4",
      title: "IV. Drug-Body Interactions and Pharmacodynamic Principles",
      blocks: [
        {t:"figtext", fig:{slot:"m1-f6", label:"Figure 6", caption:"Drug-body interaction: from dose to effect.", describes:"Drug, then drug concentration in plasma, then drug concentration around the site of action, then drug effect. The first two arrows are pharmacokinetics; the last is pharmacodynamics."}, head:"Pharmacokinetics vs pharmacodynamics", paras:["**Pharmacokinetics** is ==what the body does to the drug==: it will be absorbed, distributed, metabolized and eliminated (**ADME** = absorption, distribution, metabolism and excretion).","**Pharmacodynamics** is ==what the drug does to the body==: the therapeutic effect and adverse effect of the drug. Example: how is **acetaminophen (paracetamol)** given? Oral, suppository or rectal, and IV. Ask how it is given (route of administration) and what the suitability is (Doc refers to the frequency)."]},
        {t:"head", text:"Pharmacodynamic principles"},
        {t:"prose", text:"For a drug to produce its effect, it should bind to a receptor. The trans gives three chains:"},
        {t:"flow", label:"Diagram 1", title:"Three ways drug binding reaches an effect", groups:[
          {label:"Receptor-effector", nodes:[{t:"Drug + receptor-effector"},{t:"Drug-receptor-effector complex"},{t:"Effect"}]},
          {label:"Second messenger", nodes:[{t:"Drug + receptor"},{t:"Drug-receptor complex"},{t:"Second messenger activated"},{t:"Effector molecule"},{t:"Effect"}]},
          {label:"Coupling molecule", nodes:[{t:"Drug + receptor"},{t:"Coupling molecule activated"},{t:"Effector molecule"},{t:"Effect"}]}
        ], caption:"Read each lane top to bottom; the second and third lanes add relay steps between binding and effect."},
        {t:"figure", slot:"m1-f7", label:"Figure 7", caption:"Drug-receptor effect.", describes:"A receptor shifts between inactive (Ri) and active (Ra) forms; drug D binds either form (Ri-D, Ra-D), and the active drug-receptor complex produces the effect."},
        {t:"head", text:"Factors affecting the ability to bind to target receptors", lvl:2},
        {t:"checks", label:"Diagram 2", title:"Factors that set binding", tone:"accent", items:[
          {t:"Drug's conformation", sub:"Size, shape and the activity"},
          {t:"Hydrophobicity", sub:"Membranes are lipid bilayers, so most drugs must be lipophilic to be absorbed easily; the more lipophilic, the better the absorption"},
          {t:"Ionization state", sub:"Most drugs are weak acids or weak bases; pH changes their ionization status. More ionized = more water soluble; more non-ionized = more lipid soluble"},
          {t:"Stereochemistry", sub:"Isomer"}
        ]},
        {t:"key", label:"Mnemonic", items:["**I W** = more **I**onized, more **W**ater soluble."]},
        {t:"figure", slot:"m1-f8", label:"Figure 8", caption:"Receptors and inert binding sites: how agonists, competitive inhibitors and allosteric drugs act on one receptor.", describes:"A drug acting at the receptor: A agonist at the agonist site; B competitive inhibitor at the same site; C allosteric activator and D allosteric inhibitor at a separate site. The inset log dose curves show the agonist alone (A), A plus allosteric activator (shifted up), A plus competitive inhibitor (shifted right), and A plus allosteric inhibitor (lower maximum)."},
        {t:"head", text:"Inert binding sites", lvl:2},
        {t:"prose", text:"Binding of a drug to a non-regulatory molecule such as **albumin** results in ==no detectable change in the function of the biologic system==. It refers to the binding of a substance to a drug that produces no effect. Example: albumin binds a drug without producing an effect, but binding to albumin affects the drug's distribution, because ==only the free (unbound) drug produces the pharmacologic effect==. Inert binding sites therefore affect the **distribution** of drugs within the body and determine the amount of **free drug** in the circulation."},
        {t:"note", label:"AI suggests", text:"The trans heading reads \"INSERT BINDING SITES\"; the text that follows describes **inert binding sites** (Katzung's term), so the heading here uses that wording."},
        {t:"head", text:"Intrinsic activity: agonists, partial agonists, inverse agonists, antagonists", lvl:2},
        {t:"prose", text:"Drugs differ by **intrinsic activity**, the ==ability of the drug to activate a receptor==. When an agonist binds to a receptor, it activates the receptor and produces an effect."},
        {t:"table", title:"Drug types by intrinsic activity", head:["Type","Intrinsic activity (trans wording)","What happens"], rows:[
          ["**Full agonist**","\"More than 1\"","Activates the receptor and produces the maximal effect"],
          ["**Partial agonist**","\"More than 1 but less than 100 compared with full agonist\"","Binds and produces an effect, but not the same effect as a full agonist. Example: Drug A raises heart rate by `100` (full agonist); Drug B binds the same receptor but raises it by only `50` (partial agonist)"],
          ["**Inverse agonist**","\"Less than 1\" (later: less than zero)","Binds and shifts the equilibrium from the **active** state to the **inactive** state, so the effect decreases below baseline"],
          ["**Antagonist**","Zero","Binds the receptor but produces no effect in the **absence of an agonist**"]
        ]},
        {t:"note", label:"AI suggests", text:"The trans's intrinsic activity numbers are garbled. On the usual scale a **full agonist** has intrinsic activity of `1` (100%), a **partial agonist** lies between `0` and `1`, an **antagonist** is `0`, and an **inverse agonist** is ==less than zero==, which the trans itself states in the agonist section."},
        {t:"prose", text:"Receptors exist in two forms, **active and inactive**; at equilibrium most receptors are in the inactive form. Even in the inactive state there is **constitutive activity**, which is why the effect is not zero and a small amount of activity remains. An inverse agonist removes even this constitutive activity."},
        {t:"prose", text:"Antagonist example: **phenoxybenzamine** is an adrenergic alpha 1 antagonist that binds to the receptor, but in the absence of **norepinephrine** it does not affect vascular tone, because there is no agonist-induced vasoconstriction to block. This means the intrinsic activity of an antagonist is zero."},
        {t:"head", text:"Receptor selectivity: norepinephrine dose-response", lvl:2},
        {t:"prose", text:"Agonist selectivity for two receptor subtypes is the ratio of the **ED50** values from the dose-response curves plotted for responses mediated through each subtype. **ED50** is the concentration of the drug that produces ==half maximal effect==. Not all drugs bind to every receptor: **NE** (norepinephrine) binds alpha and beta 1 and 2 receptors but not nicotinic and muscarinic receptors, so it is selective."},
        {t:"figtext", fig:{slot:"m1-f9", label:"Figure 9", caption:"NE's dose-response curve: heart rate (beta 1) responds at a tenfold lower dose than bronchodilation (beta 2).", describes:"Noradrenaline response (% maximum) against noradrenaline dose (µg, log scale). The heart rate increase curve (ED50 = 0.1) lies to the left of the bronchodilation curve (ED50 = 1.0); the gap between them is the selectivity ratio."}, head:"Reading the curve", paras:["NE: ==α1 = α2, β1 > β2== (NE is sympathetic). At `0.1ug` heart rate increases, while at `1ug` bronchodilation happens. NE is more selective for the **beta 1 receptor** because it needed only a small amount (`0.1ug`) to elicit an effect.","There is a difference of `10ug` for bronchodilation to be seen (the trans's wording; the curve shows a tenfold dose ratio). ==Receptor selectivity can be overcome by adjusting the dose.==","NE has equal affinity for alpha 1 and alpha 2 receptors, then binds beta 1, then beta 2: at `0.01ug` it affects the alpha receptors, at `0.1ug` alpha plus beta 1, and at `1ug` alpha plus beta 1 plus beta 2. Beta 1 = **heart**, beta 2 = **lungs**."]},
        {t:"head", text:"Allosteric modulators"},
        {t:"prose", text:"Drugs that bind to the same receptor ==without blocking the agonist== are called **allosteric modulators**; they can enhance or inhibit the agonist's effect. They bind to a site away from or different from the region of the main receptor. ==Allosteric inhibition usually cannot be reversed by increasing the agonist dose.=="},
        {t:"table", head:["Feature","Positive allosteric modulator","Negative allosteric modulator"], rows:[
          ["Effect on the main ligand","Enhances or potentiates its activity; promotes its effect","Inhibits the activity of the ligand and its receptor; downregulates its effect"],
          ["Mechanism (key)","Binds a separate site and potentiates the endogenous ligand","Binds a different site and decreases the effect of the endogenous ligand"],
          ["Example","**Benzodiazepine** at the gamma domain of the ~~GABA receptor~~","**Flumazenil**"]
        ]},
        {t:"prose", text:"How the benzodiazepine example works: when **GABA** binds to its receptor, **chloride channels** open and allow chloride to flow in. This causes **hyperpolarization** of the cell, making it less responsive to neurotransmitters (epinephrine, NE, serotonin), which can manifest as **sedation**. **Benzodiazepine** binds to the region of the **gamma domain** and has a ==potentiating effect on GABA==."},
        {t:"figure", slot:"m1-f10", label:"Figure 10", caption:"GABA and benzodiazepines at the GABA-A receptor.", describes:"A chloride ion channel in the membrane with GABA binding between subunits and a separate benzodiazepine site (boxed) that also binds flumazenil and zolpidem; barbiturates bind elsewhere on the channel."},
        {t:"head", text:"Receptor selectivity and receptor subtypes"},
        {t:"prose", text:"**Selectivity** means that a drug preferentially activates one subgroup of receptors at concentrations that have little or no effect on another subgroup. At higher concentrations a drug may also interact with related classes of receptors. Multiple receptor subtypes for a single transmitter can coexist on a single cell, allowing one transmitter to deliver ==multiple opposing, complementary or independent messages== on the same cell."},
        {t:"figure", slot:"m1-f12", label:"Figure 12", caption:"Different actions of NE on different receptors: opposing, additive and independent.", describes:"Three panels of NE acting on two receptor subtypes on one cell. Opposing: one subtype raises cAMP while the other lowers it. Additive: both subtypes raise cAMP through Gs. Independent: one raises cAMP while the other activates the PIP2 to IP3 and DAG pathway."},
        {t:"table", title:"Table · Different actions of NE on different receptors", fromFig:"Figure 12", head:["Activity","Definition","Example"], rows:[
          ["**Opposing effect**","The ligand has a contrasting effect depending on the receptor subtype it interacts with","NE binds ~~beta 1~~ (increasing cAMP) and ~~alpha 2~~ (stimulating Gi, which decreases ~~adenylyl cyclase~~)"],
          ["**Additive response**","When the ligand binds, both activities are promoted","Beta 1 stimulates Gs together with beta 2"],
          ["**Independent response**","Separate and independent effects depending on subtype and location, with a different signal transduction pathway","NE on beta receptors in the heart increases cardiac activity via the cAMP pathway; on alpha receptors in vascular smooth muscle it causes vasoconstriction via the ~~phospholipase C~~ pathway"]
        ]},
        {t:"head", text:"Receptor nomenclature"},
        {t:"prose", text:"Receptors are named after their ==natural agonist==. **Cholinergic receptors** (nicotinic and muscarinic) are for **acetylcholine** (parasympathetic function). **Adrenergic receptors** (alpha and beta) are for **noradrenaline or norepinephrine** (sympathetic function)."},
        {t:"note", label:"AI suggests", text:"The trans lists cholinergic receptors as \"Nicotinic, Muscarinic and Serotonergic\". **Serotonergic** receptors are named after serotonin (5-HT), not acetylcholine, as the receptor table below shows; only nicotinic and muscarinic receptors are cholinergic."},
        {t:"figure", slot:"m1-f11", label:"Figure 11", caption:"Receptors: types, families, subtypes and endogenous ligands.", describes:"A four-column table (receptor type, family, subfamily or subtype, endogenous ligand) with handwritten notes: LGICs = ligand-gated ion channels, GPCRs = G-protein coupled, NHRs = nuclear hormone receptors, RTKs = receptor tyrosine kinases. Typed out below."},
        {t:"table", title:"Receptor types and their natural ligands", fromFig:"Figure 11", head:["Family","Subtypes","Endogenous ligand"], rows:[
          ["## Ligand-gated ion channels (LGICs)"],
          ["Cholinergic nicotinic","Neuromuscular, ganglionic, neuronal, immune","ACh"],
          ["GABAergic","GABAA, GABAC","GABA"],
          ["Ionotropic glutamate","NMDA, kainite, AMPA","Glutamate"],
          ["Serotonergic","5-HT3","5-HT"],
          ["## G-protein coupled receptors (GPCRs)"],
          ["Cholinergic muscarinic","M1 to M5","ACh"],
          ["Dopaminergic","D1 to D5","DA"],
          ["Adrenergic","α1, α2, β1 to β3","NE and Epi"],
          ["GABAergic","GABAB","GABA"],
          ["Metabotropic glutamatergic","mglu1-8","Glutamate"],
          ["Serotonergic","5-HT1 family, 5-HT2 family, 5-HT4, 5-HT5 family, 5-HT6, 5-HT7","5-HT"],
          ["## Nuclear hormone receptors (NHRs)"],
          ["Estrogen (3-hydroxy steroid)","α, β","Estrone, 17β-estradiol"],
          ["3-ketosteroid: androgen","Androgen","Testosterone, dihydrotestosterone"],
          ["3-ketosteroid: glucocorticoid","Glucocorticoid","Cortisol, corticosterone"],
          ["3-ketosteroid: mineralocorticoid","Mineralocorticoid","Aldosterone"],
          ["3-ketosteroid: progesterone","Progesterone","Progesterone"],
          ["## Catalytic receptors: receptor tyrosine kinases (RTKs)"],
          ["RTK type I","EGF (EGFR, HER2-4)","EGF"],
          ["RTK type II","Insulin (InsR, IGF1R, IRR)","Insulin, IGFs"]
        ]},
        {t:"head", text:"Agonists, antagonists and indirect agonists"},
        {t:"prose", text:"An **agonist** ==activates the receptor==. Example: **acetylcholine** binding to M1, M2, M3 muscarinic receptors, producing a parasympathetic effect."},
        {t:"figtext", fig:{slot:"m1-f13", label:"Figure 13", caption:"Log dose-response of agonist types against constitutive activity.", describes:"Activity against log dose. Ra + Da (full agonist) rises highest; partial agonist plateaus lower; antagonist stays flat at the constitutive activity level (Ra + Ri); inverse agonist (Ri + Di) falls below constitutive activity."}, head:"Log dose response", paras:["**Full agonist**: produces the ==maximal response==.","**Partial agonist**: produces an effect ==less than the maximal response==.","**Inverse agonist**: intrinsic activity is ==less than zero==."]},
        {t:"prose", text:"An **antagonist** competes with and prevents the binding of other molecules. Example: **phenoxybenzamine** binding to the alpha 1 receptor, decreasing vasoconstriction. Antagonists can be subdivided into **competitive** and **non-competitive**."},
        {t:"prose", text:"Drugs that mimic agonist molecules (**indirect agonists**) inhibit metabolic molecules and do **not** bind to the receptor. Example: **edrophonium** inhibits ~~acetylcholinesterase~~, which reduces the degradation of acetylcholine, thereby prolonging its effect."},
        {t:"case", label:"Question", kind:"question", prompt:"It refers to the actions of the body on the drug, including absorption, distribution, metabolism, and elimination.", answer:"Pharmacokinetics."},
        {t:"note", label:"Links to", text:"PHARM20 M5 Pharmacodynamics expands receptors, dose-response curves and antagonism; M7 Introduction to ANS, M8 Adrenergic Agents and M9 Cholinergic Agents use the alpha, beta, nicotinic and muscarinic receptors named here."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does albumin binding change how much effect a dose gives, even though albumin binding itself has no effect? 2. Why does NE raise heart rate before it bronchodilates? 3. Why can extra agonist not overcome an allosteric inhibitor?", answer:"1. Only free drug acts; drug held on albumin is not available at the receptor, so binding sets the free amount and the distribution. 2. NE prefers beta 1 over beta 2: the heart (beta 1) responds at 0.1 µg, the lungs (beta 2) need about tenfold more. 3. The allosteric inhibitor binds a different site, not the agonist site, so adding agonist does not displace it."}
      ]
    },
    {
      id: "m1-s5",
      title: "V. Pharmacokinetics: Absorption and Membrane Transport",
      blocks: [
        {t:"figure", slot:"m1-f14", label:"Figure 14", caption:"Pharmacokinetics: the principles of ADME.", describes:"A body outline: absorption (how will it get in?), distribution through the circulation to tissues, metabolism in the liver (how is it broken down?), and excretion through the kidneys (how does it leave?)."},
        {t:"table", title:"Pharmacokinetic principles", fromFig:"Figure 15", head:["Phase","Points in the trans table"], rows:[
          ["**Absorption**","Route of administration; blood flow; concentration"],
          ["**Distribution**","Determinants of distribution: site of the organ (concentration gradient), blood flow (rate of uptake of drug), solubility (drug's concentration in ECF), binding (warfarin bound to albumin). **Apparent volume of distribution** and physical volumes: relates the amount of drug in the body to the concentration in the plasma"],
          ["**Metabolism**","A. Drug metabolism as a mechanism of activation or termination of drug action. B. Drug elimination without metabolism"],
          ["**Elimination**","Drug elimination is ==not the same as drug excretion==: a drug may be eliminated by metabolism long before the modified molecules are excreted. For most drugs and their metabolites, excretion is primarily by way of the **kidney**. **Volatile anesthetic gases**, a major exception, are excreted primarily by the **lungs**"]
        ]},
        {t:"figure", slot:"m1-f15", label:"Figure 15", caption:"Pharmacokinetic principles table as printed in the trans.", describes:"Four columns: absorption, distribution, metabolism, elimination; typed out in the table above."},
        {t:"head", text:"Four ways drugs cross membranes"},
        {t:"flow", label:"Diagram 3", title:"Four ways drugs cross membranes", nodes:[
          {t:"Aqueous diffusion", sub:"Small, water-soluble molecules through aqueous pores down their concentration gradient"},
          {t:"Lipid diffusion", sub:"Lipid-soluble, nonionized drugs dissolve through the bilayer; most important and common route"},
          {t:"Carrier transport", sub:"Specialized carriers: facilitated diffusion or energy-dependent active transport"},
          {t:"Endocytosis and exocytosis", sub:"Very large molecules engulfed in vesicles and released on the other side"}
        ]},
        {t:"head", text:"Absorption"},
        {t:"prose", text:"==Most drugs are absorbed via passive diffusion.== Hydrophilic drugs, however, may pass through **aqueous channels** such as **aquaporins**. Another mechanism is **carrier-mediated transport**, either **facilitated diffusion** or **active transport**; this needs specific transport proteins to move drugs across cell membranes."},
        {t:"figure", slot:"m1-f16", label:"Figure 16", caption:"Routes by which solutes can traverse cell membranes (molecules can also cross cellular barriers by pinocytosis).", describes:"Extracellular, membrane and intracellular layers: diffusion through lipid (straight through the bilayer), diffusion through an aqueous channel, and a carrier protein."},
        {t:"table", title:"Table · Drug transport across membranes", head:["Mechanism","Direction","Energy required","Carrier","Saturable"], rows:[
          ["**Passive diffusion**","Down gradient","No","No","No"],
          ["**Facilitated diffusion**","Down gradient","No","Yes","Yes"],
          ["**Active transport**","Against gradient","Yes","Yes","Yes"]
        ], caption:"Passive diffusion applies to both aqueous and lipid diffusion; only carrier-based routes saturate."},
        {t:"list", items:[
          "Passive diffusion is ==not saturable==: the rate of absorption does not decrease as drug concentration increases. Active transport occurs against the concentration gradient and ==is saturable==, because it depends on a limited number of transport proteins. {OT}",
          "Example: a drug that requires **albumin** for transport may be affected when albumin becomes depleted, which reflects the saturable nature of carrier-mediated transport, unlike passive diffusion. {OT}"
        ]},
        {t:"head", text:"Fick's law of diffusion"},
        {t:"prose", text:"The passive flux of molecules down a concentration gradient is given by **Fick's law** (from Katzung, Chapter 1, page 9): ==Flux (moles per unit time) = (C1 − C2) × (Area × Permeability coefficient) ÷ Thickness==."},
        {t:"figure", slot:"m1-f17", label:"Figure 17", caption:"Fick's law of diffusion.", describes:"Flux (moles per unit time) equals the concentration difference (C1 − C2) times area times permeability coefficient, divided by thickness."},
        {t:"table", title:"Table · Factors involved in Fick's law of diffusion", head:["Relationship","Factors"], rows:[
          ["**Directly proportional**","Concentration gradient, surface area, and permeability coefficient"],
          ["**Inversely proportional**","Thickness (length) of the diffusion path"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is lipid diffusion the main route for most drugs? 2. Why does active transport reach a maximum rate while passive diffusion does not? 3. Why does a thicker membrane slow absorption?", answer:"1. Membranes are lipid bilayers, so lipid-soluble, nonionized drug dissolves straight through without a carrier. 2. Active transport depends on a limited number of transport proteins that can all become occupied; passive diffusion uses no carrier. 3. In Fick's law flux is inversely proportional to the thickness of the diffusion path."}
      ]
    },
    {
      id: "m1-s6",
      title: "VI. Ionization of Weak Acids and Bases, and Ion Trapping",
      blocks: [
        {t:"ai", title:"Foundation: the Henderson-Hasselbalch logic", items:[
          {p:"From the trans: weak acids and weak bases change their ionization with pH, and only the nonionized form crosses lipid membranes. The rest of this box is an AI refresher of the 1st year chemistry behind it."},
          {p:"A weak acid (HA) gives up a proton to become A minus; a weak base (B) picks up a proton to become BH plus. The pKa is the pH at which half the molecules are ionized. When the surrounding pH moves below the pKa, protons are plentiful: a weak acid stays protonated and uncharged, while a weak base becomes protonated and charged. When the pH moves above the pKa, the reverse happens."},
          {trick:"Acid in acid, base in base: each is uncharged, so lipid soluble, in its own kind of environment.", label:"Memory trick"}
        ]},
        {t:"figure", slot:"m1-f18", label:"Figure 18", caption:"Ionization of weak acid and base under alkaline and acidic conditions.", describes:"Alkaline conditions (blue): weak acids are ionized (water soluble), weak bases are unionized (lipid soluble). Acidic conditions (red): weak acids are unionized (lipid soluble), weak bases are ionized (water soluble). The Henderson-Hasselbalch equations sit below."},
        {t:"list", items:[
          "==Only unionized drug molecules are readily absorbed==, since they are hydrophobic and lipid soluble; the opposite holds for ionized molecules. Mnemonic: Ionized = \"-Indi\" (hindi, \"not\") absorbed.",
          "If ==pH = pKa==, `50%` of the drug is unionized and the other `50%` is ionized.",
          "A weak acid is better absorbed in an ==acidic environment==; a weak base is better absorbed in a ==basic environment==. {OT}"
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Question 1: In which region would metoprolol, a weak base with a pKa of 9.8, be most readily absorbed?", answer:"Small intestine (pH `7.58 - 8`).", rationale:"At pH `9.8`, `50%` would be ionized and the other `50%` unionized. For a weak base, the higher the pH, the greater the unionized molecules, so the alkaline small intestine favours absorption over the acidic stomach."},
        {t:"note", label:"AI suggests", text:"The trans spells the drug \"Metaprolol\"; the beta blocker is **metoprolol**."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 2: A patient is given phenobarbital (sedative), a weak acid with a pKa of 7.4, per orem (gastric pH 2.5) instead of IV. Will it be absorbed and induce sleep?", answer:"Yes, because a weak acid is best absorbed in an acidic environment.", rationale:"Trans: it will produce more sedation per orem compared to parenteral, since it goes to a much more acidic environment (the stomach). {OT}"},
        {t:"note", label:"AI suggests", text:"The ionization reasoning holds (a weak acid is mostly nonionized at gastric pH `2.5`), but \"more sedation per orem compared to parenteral\" is doubtful: an IV dose enters the blood completely, so oral dosing cannot exceed it. Learn the absorption logic; do not rely on the oral-beats-IV comparison."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 3: A pregnant woman with a blood pH of 7.4 sought consultation for arrhythmia and was prescribed amiodarone, a weak base, pKa 6.6. Will it cross the placental barrier? What would be the effect on the fetus if the fetal pH is 7.2?", answer:"Yes, it will cross the placental barrier, because it is a weak base absorbed in a basic environment. At fetal pH 7.2 more of it becomes ionized and is trapped in the baby.", rationale:"Trans: at `7.2`, only `80%` will be in unionized form and the remaining `6%` will be trapped in the baby. Amiodarone would have an adverse effect on the fetus: it may cause **anemia** as well as **goiter**. Also, in patients with **acidosis**, the drug would produce an adverse effect compared to another patient with normal pH."},
        {t:"note", label:"AI suggests", text:"The trans's percentages (\"80%\" unionized, \"6%\" trapped) do not add up and cannot be checked from the lecture. The principle is what matters: fetal blood (pH `7.2`) is more acidic than maternal blood (`7.4`), so a weak base crossing to the fetus picks up protons, becomes ionized and cannot diffuse back (**ion trapping**). Goiter fits amiodarone's iodine load; \"anemia\" is not a recognized amiodarone fetal effect."},
        {t:"head", text:"Ion trapping"},
        {t:"prose", text:"A drug ==accumulates on the side of a membrane where the pH pushes it into its ionized, membrane-impermeant form==. Ion trapping is also used for therapeutic purposes in **overdosage**, where the clearance of the drug is increased: the ionized form is favoured because it is not absorbed (reabsorbed). For a **weak acid**, to increase excretion, ==make the environment more basic==."},
        {t:"table", title:"Ion trapping examples", head:["Drug or measure","What happens"], rows:[
          ["**Salicylate** (weak acid)","Ionizes and is trapped in ==alkaline urine==: the basis for treating overdose"],
          ["**Morphine** (weak base)","Becomes ionized and trapped in the ==acidic stomach==, unable to diffuse back"],
          ["**Urinary acidification** (**NH4Cl**)","Accelerates the excretion of ==weak bases=="],
          ["**Urinary alkalinization** (**NaHCO3**)","Increases the excretion of ==weak acids=="]
        ]},
        {t:"figure", slot:"m1-f19", label:"Figure 19", caption:"Theoretical partition of a weak acid (aspirin) and a weak base (pethidine) between aqueous compartments according to the pH difference between them.", describes:"Gastric juice (pH 3), plasma (pH 7.4) and urine (pH 8). Aspirin (weak acid, pKa 3.5) piles up as ionized drug in plasma and even more in alkaline urine. Pethidine (weak base, pKa 8.6) concentrates as ionized drug in acidic gastric juice, with little in urine."},
        {t:"table", title:"Table · Effects of urine pH on renal clearance for drugs that undergo tubular reabsorption", head:["Bases cleared rapidly by making urine more acidic","Acids cleared rapidly by making urine more alkaline"], rows:[
          ["**Amphetamine**","**Acetazolamide**"],
          ["**Chloroquine**","**Nitrofurantoin**"],
          ["**Imipramine**","**Phenobarbital**"],
          ["**Levorphanol**","**Probenecid**"],
          ["**Mecamylamine**","**Salicylates**"],
          ["**Quinine**","**Sulfathiazole**"]
        ]},
        {t:"list", items:[
          "Trans: \"Bases are used to make urine more acidic so that they will not be absorbed.\" Read as: making the urine acidic ionizes a weak base, so it is not reabsorbed and is cleared.",
          "Weak acids are reabsorbed in an acidic environment but will not be reabsorbed in a basic environment."
        ]},
        {t:"table", title:"Table · Acidity of different body compartments", head:["Body compartment","pH"], rows:[
          ["Plasma","`7.4`"],
          ["Stomach","`1.9-3`"],
          ["Small intestine","`7.5-8`"],
          ["Breast milk","`6.4-7.6`"],
          ["Aqueous humor","`6.4-7.5`"],
          ["Vaginal and prostatic secretions","`3.5-7`"]
        ]},
        {t:"case", label:"Question", kind:"question", prompt:"Question 5: A 4-year-old son ate a handful of his mother's amitriptyline (a weak acid, per the trans). You instruct the mother to take her son to the emergency department, where he is given bicarbonate (in addition to other measures). What is the most likely explanation for bicarbonate administration in this case?", answer:"Ion trapping the amitriptyline in the urine to hasten elimination.", rationale:"Bicarbonate is given to alkalinize the urine, which ionizes the weakly acidic drug, preventing its reabsorption in the renal tubules and promoting excretion (\"ion trapping\")."},
        {t:"note", label:"AI suggests", text:"**Amitriptyline** is a tricyclic antidepressant and a ==weak base==, not a weak acid, so alkalinizing urine would not trap it. In tricyclic overdose, bicarbonate is given mainly to protect the heart (sodium channel effects), not to hasten urinary excretion. Use the trans's logic only for a true weak acid such as **phenobarbital** or **salicylates**, which appear in the urine pH table."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 6: A drug has a pKa of 7.4 and is present in the plasma at pH 7.4. For a weak acid, which statement best describes the ratio of ionized to nonionized drug?", answer:"Approximately equal ionized and nonionized forms.", rationale:"Because pKa = pH, `50%` is ionized and `50%` is nonionized."},
        {t:"case", label:"Question", kind:"question", prompt:"Question 7: A 23-year-old patient takes aspirin, a weak acid, for a headache. In which environment will aspirin be more nonionized and therefore more able to diffuse across lipid membranes?", answer:"Acidic gastric fluid.", rationale:"A weak acid is better absorbed in an acidic environment."},
        {t:"note", label:"Links to", text:"PHARM20 M4 Pharmacokinetics builds on absorption, distribution and renal clearance; PFCM21 and MED20 toxicology cases use urinary alkalinization for salicylate overdose."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does sodium bicarbonate speed salicylate excretion? 2. Why does morphine collect in the stomach? 3. Why does a weak base given to a pregnant woman build up in the fetus?", answer:"1. Alkaline urine ionizes the weak acid; the charged form cannot be reabsorbed across the tubule, so it is excreted. 2. In the acidic stomach the weak base picks up a proton, becomes ionized and cannot diffuse back. 3. Fetal blood is more acidic than maternal blood, so the base becomes ionized on the fetal side and is trapped."}
      ]
    },
    {
      id: "m1-s7",
      title: "VII. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "Pharmacokinetics → what the body does to the drug (ADME); pharmacodynamics → what the drug does to the body.",
          "Codeine → morphine via ~~CYP2D6~~: poor metabolizer = less analgesia, ultra rapid = toxicity.",
          "Covalent bonds (aspirin, PPIs, phenoxybenzamine) → irreversible, effect ends only with new receptor or enzyme.",
          "Only free (unbound) drug acts; albumin is an inert binding site that shapes distribution.",
          "NE → α1 = α2, β1 > β2; ED50 heart rate `0.1` vs bronchodilation `1.0`.",
          "Allosteric modulators bind a separate site; allosteric inhibition is not overcome by more agonist.",
          "Nonionized = lipid soluble = absorbed; pH = pKa → `50%` ionized.",
          "Alkalinize urine (NaHCO3) for weak acids; acidify urine (NH4Cl) for weak bases."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Pharmacology and Its Branches",
    "**Pharmacology** → study of drug actions, therapeutic uses and side (toxic) effects",
    "**Medical pharmacology** → substances used to prevent, diagnose and treat disease",
    "**Toxicology** → undesirable effects of chemicals on living systems",
    "**Environmental toxicology** → effects of chemicals on all organisms and species",
    "**Pharmacogenomics** → genetic factors behind variation in drug response (modern term for pharmacogenetics)",
    "- Codeine → morphine (more potent), poor metabolizer `10 mins` vs normal `5 mins` vs ultra `1 min`",
    "- Isoniazid → slow and fast acetylators",
    "- G6PD deficiency → some drugs contraindicated for hemolysis risk",
    "**Pharmacoepidemiology** → drug effects at the population level, includes compliance",
    "**Pharmacoeconomics** → cost and benefit, considers safety, efficacy and cost for the whole duration",
    "## II. General Principles",
    "All substances can be toxic, including supplements and herbal drugs",
    "Azithromycin (macrolide) → QT prolongation",
    "Botanicals → same chemicals as drugs but more impurities",
    "Supplements → same efficacy and safety standards and RCTs as conventional drugs",
    "## III. Nature of Drugs",
    "Physical state sets the route → nitric oxide (gas) by inhalation",
    "ACh + methyl → methacholine, ACh + amino → carbachol (longest acting)",
    "Drug size → most drugs `100-1000` MW, lithium MW `7`, alteplase large",
    "- Larger MW → less absorption, less placental crossing",
    "Covalent → strong, irreversible (aspirin, PPIs, phenoxybenzamine)",
    "- PPI effect up to `18 hours`, H-K ATPase regenerates in `24 to 48 hours` → once daily",
    "Electrostatic → more common, weaker (edrophonium)",
    "Hydrophobic → weakest, lipid-soluble drugs with membrane lipids",
    "Chirality → levocetirizine less sedating, (S)(-) carvedilol potent beta blockade, esomeprazole S-isomer",
    "## IV. Drug-Body Interactions",
    "Factors for binding → conformation, hydrophobicity, ionization state, stereochemistry",
    "Inert binding sites (albumin) → no effect but set free drug and distribution",
    "Intrinsic activity → full agonist maximal, partial less than maximal, antagonist zero, inverse agonist below zero",
    "Constitutive activity → small activity of inactive receptors, removed by inverse agonists",
    "ED50 → concentration giving half maximal effect",
    "NE selectivity → β1 (heart) at `0.1ug`, β2 (lungs) at `1ug`",
    "Positive allosteric modulator → benzodiazepine at the GABA gamma domain",
    "Negative allosteric modulator → flumazenil",
    "Opposing (β1 vs α2), additive (β1 with β2), independent (β cAMP vs α phospholipase C)",
    "Receptors named after the natural agonist → cholinergic for ACh, adrenergic for NE",
    "Indirect agonist → edrophonium inhibits acetylcholinesterase, does not bind the receptor",
    "## V. Absorption and Membrane Transport",
    "Four ways → aqueous diffusion, lipid diffusion (most common), carrier transport, endocytosis",
    "Passive diffusion → down gradient, no energy, no carrier, not saturable",
    "Facilitated diffusion → down gradient, carrier, saturable",
    "Active transport → against gradient, energy, carrier, saturable",
    "Fick's law → flux up with gradient, area, permeability, down with thickness",
    "Elimination ≠ excretion → kidney for most, lungs for volatile anesthetic gases",
    "## VI. Ionization and Ion Trapping",
    "Weak acid → nonionized in acid, weak base → nonionized in base",
    "pH = pKa → `50%` ionized",
    "Metoprolol (weak base, pKa `9.8`) → small intestine",
    "Salicylate trapped in alkaline urine, morphine trapped in acidic stomach",
    "NH4Cl → clears weak bases, NaHCO3 → clears weak acids",
    "Plasma `7.4`, stomach `1.9-3`, small intestine `7.5-8`, breast milk `6.4-7.6`",
    "## Commonly confused",
    "Pharmacogenetics vs pharmacogenomics → original familial reactions vs broader modern term",
    "Pharmacokinetics vs pharmacodynamics → body on drug vs drug on body",
    "Partial agonist vs antagonist → submaximal effect vs no effect without agonist",
    "Inverse agonist vs antagonist → lowers constitutive activity vs leaves it unchanged",
    "Competitive vs allosteric inhibition → overcome by more agonist vs not overcome",
    "Elimination vs excretion → metabolism can eliminate before the kidney excretes"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Which branch studies substances used to prevent, diagnose and treat disease?", lvl:1, opts:["Toxicology", "Pharmacoeconomics", "Environmental toxicology", "Medical pharmacology"], a:3, r:"**Medical pharmacology** is the therapeutic science; toxicology covers undesirable effects; environmental toxicology covers effects on organisms and species. (Sec. I)"},
      {q:"Which field deals with the effects of chemicals on all organisms and their survival as species?", lvl:1, opts:["Pharmacoepidemiology of populations", "Environmental toxicology", "Medical pharmacology", "Pharmacogenomics"], a:1, r:"**Environmental toxicology** follows chemicals through organisms and the food chain. Pharmacoepidemiology is drug effects in human populations. (Sec. I)"},
      {q:"Pharmacogenomics is best described as the study of:", lvl:1, opts:["Drug costs computed over a whole course of treatment", "Drug effects measured at the population level", "Genetic factors behind variation in drug response", "Chemicals harming organisms and ecosystems"], a:2, r:"**Pharmacogenomics** is the modern term for pharmacogenetics: genetic factors underlying variation in drug response. Population level is pharmacoepidemiology; cost is pharmacoeconomics. (Sec. I)"},
      {q:"Why does a poor metabolizer get less analgesia from codeine?", lvl:2, opts:["Codeine is excreted unchanged at once by the kidney", "Morphine binds albumin more tightly", "Conversion to the more potent morphine is slow", "Codeine blocks opioid receptors"], a:2, r:"Codeine is converted to **morphine**, the more potent analgesic. A poor metabolizer converts slowly (prolonged codeine metabolism), so less morphine forms. (Sec. I)"},
      {q:"Which enzyme does Doc's \"2, 4, 6\" mnemonic help you remember?", lvl:1, opts:["CYP3A4", "CYP2C9", "CYP1A2 enzyme", "CYP2D6"], a:3, r:"D is the 4th letter, so ~~CYP2D6~~ reads 2-4-6. It is the enzyme in the codeine example. (Sec. I)"},
      {q:"Which field considers safety, efficacy and cost, and computes cost for the whole duration of treatment?", lvl:1, opts:["Pharmacoeconomics", "Pharmacogenomics", "Toxicology", "Pharmacodynamics and kinetics"], a:0, r:"**Pharmacoeconomics** is the branch of health economics that quantifies the cost and benefit of drugs. (Sec. I)"},
      {q:"Which statement is a general principle of pharmacology from the lecture?", lvl:1, opts:["All substances can be toxic under certain circumstances", "Natural products never have any adverse effects at any dose", "Botanicals need no randomized clinical trials", "Only synthetic drugs can cause QT prolongation"], a:0, r:"==All substances can be toxic==, even food supplements and herbal drugs. Botanicals should meet the same RCT standards. (Sec. II)"},
      {q:"How do the chemicals in botanicals differ from manufactured drug chemicals?", lvl:1, opts:["They act on entirely different receptors in the body", "They are always less potent than drugs", "They carry a greater proportion of impurities", "They cannot be metabolized by the liver"], a:2, r:"Botanical chemicals are no different from manufactured drug chemicals except for the much greater proportion of **impurities**. (Sec. II)"},
      {q:"Which drug is given by inhalation because it is a gas?", lvl:1, opts:["Nicotine", "Atropine", "Nitric oxide", "Ethanol", "Acetaminophen"], a:2, r:"**Nitric oxide** is a gas, so it is inhaled. Aspirin and atropine are solids; ethanol and nicotine are liquids. (Sec. III)"},
      {q:"Why does carbachol act longer than acetylcholine?", lvl:2, opts:["It binds plasma albumin very strongly", "It forms permanent covalent bonds with the receptor protein", "It is a poorer substrate for acetylcholinesterase", "It is excreted unchanged by the lungs"], a:2, r:"Adding the amino group gives **carbachol**; the structural change diminishes its sensitivity to ~~acetylcholinesterase~~, so it is degraded slowly. (Sec. III)"},
      {q:"Most drugs that penetrate by passive diffusion weigh about:", lvl:1, opts:["`7-50` MW", "`2000-5000` MW", "`100-1000` MW", "Over `10000` MW"], a:2, r:"Most drugs weigh between `100-1000` MW. Lithium (MW `7`) is the small example; alteplase is large. (Sec. III)"},
      {q:"Why does molecular weight matter in pregnancy and breastfeeding?", lvl:2, opts:["Smaller MW is never absorbed from the gut", "MW sets the drug's pKa", "MW decides the bond type", "Larger MW crosses the placenta less"], a:3, r:"The larger the MW, the lesser the chance the drug crosses the placental barrier; MW is also involved in breastfeeding. (Sec. III)"},
      {q:"Which bond type is the weakest?", lvl:1, opts:["Hydrophobic", "Covalent", "Electrostatic", "Ionic"], a:0, r:"**Hydrophobic** bonds are the weakest and matter for lipid-soluble drugs in membranes. Covalent is strongest; electrostatic is more common but weaker than covalent. (Sec. III)"},
      {q:"Why are PPIs usually given once daily?", lvl:2, opts:["They are excreted very slowly by the kidney over days", "Their covalent block lasts until the pump regenerates", "They are stored in body fat and released slowly", "They act as long-acting allosteric modulators"], a:1, r:"PPIs bind the ~~hydrogen-potassium ATPase~~ covalently; the pump takes `24 to 48 hours` to regenerate, so one daily dose suffices. Ranitidine binds reversibly and is given twice daily. (Sec. III)"},
      {q:"Edrophonium is the trans's example of which bond type?", lvl:1, opts:["Covalent", "Electrostatic", "Hydrophobic", "Disulfide bridge"], a:1, r:"**Edrophonium**, a short-acting acetylcholinesterase inhibitor, illustrates the electrostatic bond. (Sec. III)"},
      {q:"Which isomer of carvedilol gives potent beta receptor blockade?", lvl:1, opts:["(R)(+) isomer", "Both equally", "(S)(-) isomer", "Neither isomer"], a:2, r:"The **(S)(-)** isomer blocks beta receptors potently; the (R)(+) isomer is `100 x` weaker there. (Sec. III)"},
      {q:"A drug preparation containing both chiral forms is called a:", lvl:1, opts:["Racemic mixture", "Prodrug", "Partial agonist", "Inert binding site drug"], a:0, r:"A **racemic mixture** contains both enantiomers, as in omeprazole or some cetirizine preparations. (Sec. III)"},
      {q:"Why is levocetirizine preferred over cetirizine for some patients?", lvl:2, opts:["It binds the histamine receptor covalently", "It is excreted mainly through the lungs", "It has more receptor affinity and less sedation", "It is a negative allosteric modulator"], a:2, r:"**Levocetirizine**, the active isomer, has more affinity for the histamine receptor and is less sedating than cetirizine. (Sec. III)"},
      {q:"Pharmacokinetics refers to:", lvl:1, opts:["What the drug does to the body", "Drug costs for the whole treatment course", "What the body does to the drug", "Drug effects in populations"], a:2, r:"**Pharmacokinetics** = absorption, distribution, metabolism and excretion. Pharmacodynamics is what the drug does to the body. (Sec. IV)"},
      {q:"Why does albumin binding change a drug's effect even though albumin binding itself causes no response?", lvl:2, opts:["Only free drug reaches and acts on the receptor", "Albumin itself activates the receptor it carries drug to", "Albumin converts the drug into morphine", "Albumin raises the pKa of the drug"], a:0, r:"Albumin is an **inert binding site**: binding gives no change in function, but only the free drug produces the effect, so binding sets the free amount and distribution. (Sec. IV)"},
      {q:"Which drug type shifts receptors from the active to the inactive state, lowering constitutive activity?", lvl:1, opts:["Full agonist", "Partial agonist", "Indirect agonist", "Inverse agonist"], a:3, r:"An **inverse agonist** shifts the equilibrium toward the inactive state, so the effect falls below the constitutive level. An antagonist leaves constitutive activity unchanged. (Sec. IV)"},
      {q:"Drug B binds the same receptor as Drug A but raises heart rate by only `50` instead of `100`. Drug B is a:", lvl:1, opts:["Partial agonist", "Full agonist", "Inverse agonist", "Competitive antagonist"], a:0, r:"A **partial agonist** produces an effect less than the full agonist's maximal response. (Sec. IV)"},
      {q:"ED50 is defined as the concentration that produces:", lvl:1, opts:["Maximal effect", "Toxicity in half the population", "Half maximal effect", "No effect"], a:2, r:"**ED50** is the concentration giving half maximal effect; selectivity is the ratio of ED50 values for two subtypes. (Sec. IV)"},
      {q:"Why does norepinephrine raise heart rate at a lower dose than it causes bronchodilation?", lvl:2, opts:["It binds muscarinic receptors in the lung", "It is more selective for beta 1 than beta 2", "It is metabolized in the lung", "It acts allosterically on beta 2"], a:1, r:"NE: β1 > β2. The heart (β1) responds at `0.1ug`, the lungs (β2) at `1ug`. Selectivity can be overcome by raising the dose. (Sec. IV)"},
      {q:"Which drug is the trans's negative allosteric modulator?", lvl:1, opts:["Benzodiazepine", "Edrophonium", "Phenoxybenzamine", "Flumazenil"], a:3, r:"**Flumazenil** is the negative allosteric modulator example; benzodiazepine is the positive one. (Sec. IV)"},
      {q:"Why does benzodiazepine binding cause sedation?", lvl:2, opts:["It potentiates GABA, so the cell hyperpolarizes", "It blocks GABA from binding its own site", "It opens sodium channels and depolarizes", "It inhibits acetylcholinesterase in the brain"], a:0, r:"Benzodiazepine binds the gamma domain and potentiates GABA; chloride channels open, the cell hyperpolarizes and becomes less responsive, giving **sedation**. (Sec. IV)"},
      {q:"NE acting on beta 1 (raising cAMP) and alpha 2 (lowering adenylyl cyclase via Gi) on one cell is an example of:", lvl:1, opts:["Additive response", "Independent response", "Opposing effect", "Inverse agonism"], a:2, r:"An **opposing effect**: the same ligand gives contrasting effects through two subtypes. (Sec. IV)"},
      {q:"NE raising cardiac activity through cAMP while constricting vessels through phospholipase C illustrates:", lvl:1, opts:["Independent response", "Opposing effect", "Additive response", "Allosteric modulation"], a:0, r:"An **independent response**: separate effects by subtype and location, through different signal transduction pathways. (Sec. IV)"},
      {q:"Receptors are named after their:", lvl:1, opts:["Discoverer", "Main antagonist drug", "Natural agonist", "Target organ"], a:2, r:"Receptors are named after their natural agonist: cholinergic for acetylcholine, adrenergic for norepinephrine. (Sec. IV)"},
      {q:"In the receptor table, the muscarinic receptors belong to which receptor type?", lvl:1, opts:["Ligand-gated ion channels", "G-protein coupled receptors", "Nuclear hormone receptors", "Receptor tyrosine kinases"], a:1, r:"Cholinergic muscarinic M1 to M5 are **GPCRs**; cholinergic nicotinic receptors are ligand-gated ion channels. (Sec. IV)"},
      {q:"Why is edrophonium called an indirect agonist?", lvl:2, opts:["It binds the receptor weakly and briefly", "It slows ACh breakdown without binding the receptor", "It is a partial agonist at muscarinic receptors", "It is a racemic mixture of two isomers"], a:1, r:"Edrophonium inhibits ~~acetylcholinesterase~~, so acetylcholine lasts longer; it does not bind the receptor itself. (Sec. IV)"},
      {q:"Which is the most important and common route for drugs crossing membranes?", lvl:1, opts:["Aqueous diffusion", "Lipid diffusion", "Endocytosis", "Active transport"], a:1, r:"**Lipid diffusion** of lipid-soluble, nonionized drugs is the most important route. (Sec. V)"},
      {q:"Which transport mechanism moves a drug against its gradient?", lvl:1, opts:["Passive diffusion", "Active transport", "Facilitated diffusion", "Aqueous diffusion"], a:1, r:"**Active transport** goes against the gradient, needs energy and a carrier, and is saturable. (Sec. V)"},
      {q:"Why is facilitated diffusion saturable while passive diffusion is not?", lvl:2, opts:["It needs ATP for each molecule", "It relies on a limited number of carriers", "It moves drugs against the gradient", "It only moves charged ions"], a:1, r:"Facilitated diffusion uses a carrier, and carriers are limited; passive diffusion uses none. Facilitated diffusion still runs down the gradient without energy. (Sec. V)"},
      {q:"In Fick's law, which factor is inversely proportional to flux?", lvl:1, opts:["Thickness of the diffusion path", "Surface area of the membrane", "Permeability coefficient", "Concentration gradient across it"], a:0, r:"Flux falls as the **thickness** of the path increases; gradient, area and permeability raise flux. (Sec. V)"},
      {q:"Which drugs are a major exception to renal excretion, leaving mainly by the lungs?", lvl:1, opts:["Weak bases", "Proton pump inhibitors given once daily", "Volatile anesthetic gases", "Albumin-bound drugs"], a:2, r:"For most drugs excretion is by the kidney; **volatile anesthetic gases** are excreted primarily by the lungs. (Sec. V)"},
      {q:"If pH equals pKa, what fraction of the drug is unionized?", lvl:1, opts:["`10%`", "`50%`", "`25%`", "`90%`"], a:1, r:"pH = pKa means `50%` unionized and `50%` ionized. (Sec. VI)"},
      {q:"Why is only the unionized form of a drug readily absorbed?", lvl:2, opts:["It is water soluble and dissolves in plasma", "It binds membrane carriers more tightly", "It is larger and resists filtration", "It is lipid soluble and crosses the bilayer"], a:3, r:"Unionized molecules are hydrophobic and lipid soluble, so they cross lipid membranes; ionized molecules are water soluble (I W). (Sec. VI)"},
      {q:"Urinary alkalinization with NaHCO3 increases the excretion of:", lvl:1, opts:["Weak bases", "Volatile gases", "Proteins", "Weak acids"], a:3, r:"**NaHCO3** alkalinizes urine and clears **weak acids**; NH4Cl acidifies urine and clears weak bases. (Sec. VI)"},
      {q:"Which drug in the urine pH table is cleared faster by acidifying the urine?", lvl:1, opts:["Phenobarbital", "Salicylates", "Nitrofurantoin", "Amphetamine"], a:3, r:"**Amphetamine** is a base, cleared by acidic urine. Phenobarbital, salicylates and nitrofurantoin are acids cleared by alkaline urine. (Sec. VI)"},
      {q:"Why does morphine accumulate in the stomach?", lvl:2, opts:["It is a weak acid trapped in gastric acid", "It binds gastric albumin", "It forms covalent bonds with the gastric mucosa", "It is a weak base ionized and trapped in acid"], a:3, r:"**Morphine** is a weak base; in the acidic stomach it becomes ionized and cannot diffuse back. (Sec. VI)"},
      {q:"What is the pH range of the stomach in the trans table?", lvl:1, opts:["`3.5-7`", "`6.4-7.6`", "`1.9-3`", "`7.5-8`"], a:2, r:"Stomach `1.9-3`; vaginal and prostatic secretions `3.5-7`; breast milk `6.4-7.6`; small intestine `7.5-8`. (Sec. VI)"},
      {q:"Why does a G6PD-deficient patient need a drug history before certain prescriptions?", lvl:2, opts:["The enzyme converts codeine to morphine", "The deficiency speeds acetylation", "Some drugs raise the risk of hemolysis", "The deficiency lowers albumin"], a:2, r:"In **G6PD deficiency** some drugs are contraindicated because the risk for hemolysis is increased. G6PD has nothing to do with codeine conversion or acetylation. (Sec. I)"},
      {q:"Why are dietary supplements expected to pass the same trials as conventional drugs?", lvl:2, opts:["They are always more potent than prescribed drugs", "Their chemicals act like drug chemicals and can be toxic", "They cannot be safely given with any other drugs", "They are excreted only by the lungs, not the kidney"], a:1, r:"Botanical chemicals are no different from drug chemicals, all substances can be toxic, so supplements should meet the same efficacy and safety standards (RCTs). (Sec. II)"},
      {q:"How does a drug's physical state guide its use?", lvl:2, opts:["It sets the drug's receptor subtype at the target", "It decides which isomer of the drug is active", "It fixes the drug's pKa and its ionization", "It points to the best route of administration"], a:3, r:"The physical nature (solid, liquid, gas) determines the best **route of administration**: a gas like nitric oxide is inhaled. (Sec. III)"},
      {q:"Why does a covalently bound drug's effect outlast its plasma level?", lvl:2, opts:["The bond holds until new target protein is made", "The drug is reabsorbed from the urine for days", "The drug is stored in fat and slowly released", "The drug acts as a long-acting partial agonist"], a:0, r:"A **covalent** bond is strong and irreversible; the effect ends only when new receptor or enzyme forms (aspirin, PPIs, phenoxybenzamine). (Sec. III)"},
      {q:"How does lipophilicity affect absorption?", lvl:2, opts:["More lipophilic drugs stay in plasma", "Lipophilicity blocks passive diffusion", "Lipophilicity only matters for gases", "More lipophilic drugs are absorbed better"], a:3, r:"Membranes are lipid bilayers; the more lipophilic the drug, the better the absorption. (Sec. III)"},
      {q:"Why can an antagonist have no visible effect when given alone?", lvl:2, opts:["It activates the receptor fully at any dose", "It is degraded at once by plasma enzymes", "With no agonist present there is nothing to block", "It binds only albumin and never the receptor"], a:2, r:"An antagonist has zero intrinsic activity: phenoxybenzamine does not change vascular tone without norepinephrine, because there is no agonist-induced vasoconstriction to block. (Sec. IV)"},
      {q:"How does an inverse agonist differ from a neutral antagonist at a receptor with constitutive activity?", lvl:2, opts:["It raises activity to the full maximum", "It acts only at separate allosteric sites", "It lowers activity below the constitutive level", "It binds covalently and permanently"], a:2, r:"Inverse agonists shift receptors to the inactive state, lowering constitutive activity; an antagonist alone leaves it unchanged. (Sec. IV)"},
      {q:"How can one transmitter send opposing messages to the same cell?", lvl:2, opts:["It changes its own structure inside the synapse", "It binds albumin first and then the receptor", "It is converted into a second, different drug", "Several receptor subtypes for it sit on the cell"], a:3, r:"Multiple receptor subtypes for one transmitter can coexist on a single cell, allowing opposing, complementary or independent messages (NE at beta 1 and alpha 2). (Sec. IV)"},
      {q:"Why does making urine alkaline speed the clearance of a weak acid?", lvl:2, opts:["The acid becomes more lipid soluble", "The acid ionizes and cannot be reabsorbed", "The acid binds albumin in urine", "The acid is exhaled"], a:1, r:"In alkaline urine a weak acid is ionized; the charged form cannot cross back across the tubule, so it is excreted (ion trapping). (Sec. VI)"},
      {q:"Why does a weak base absorb better in the small intestine than the stomach?", lvl:2, opts:["It is more ionized at the higher pH", "It is less ionized at the higher intestinal pH", "The stomach lacks carriers", "The intestine is thinner than the stomach"], a:1, r:"For a weak base, the higher the pH the more unionized molecules; the small intestine (`7.5-8`) beats the stomach (`1.9-3`). (Sec. VI)"},
      {q:"Why does the trans warn that elimination is not the same as excretion?", lvl:2, opts:["Excretion always happens before any metabolism", "Only the lungs eliminate drugs from the body", "Elimination happens only inside the kidney", "Metabolism can end action before molecules leave"], a:3, r:"A drug may be eliminated by metabolism long before the modified molecules are excreted. (Sec. V)"},
      {q:"How does surface area change passive drug flux under Fick's law?", lvl:2, opts:["Larger area lowers flux", "Larger area raises flux", "Area has no effect", "Area only affects active transport"], a:1, r:"Flux is directly proportional to concentration gradient, surface area and permeability coefficient. (Sec. V)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A patient on codeine for pain gets almost no relief. Genotyping shows slow conversion by CYP2D6. What explains the poor response?", lvl:3, opts:["Codeine acts as an inverse agonist at the receptor", "Morphine is trapped in alkaline urine", "Codeine is fully bound to albumin", "Little codeine becomes the more potent morphine"], a:3, r:"A **poor metabolizer** converts codeine to morphine slowly, so analgesia falls. (Sec. I)"},
      {q:"A child given usual codeine doses becomes very drowsy with slow breathing. Which metabolizer status fits?", lvl:3, opts:["Ultra rapid metabolizer", "Poor metabolizer", "Normal metabolizer", "Slow acetylator status for codeine"], a:0, r:"An **ultra rapid metabolizer** converts codeine to morphine in about `1 min`, giving `200%` relief and risk of toxicity: sedation and respiratory depression. Choose another drug. (Sec. I)"},
      {q:"Before prescribing a drug known to raise hemolysis risk, which history item matters most?", lvl:3, opts:["Acetylator status", "Albumin level", "G6PD deficiency", "Urine pH"], a:2, r:"In **G6PD deficiency** some drugs are contraindicated because hemolysis risk is increased. (Sec. I)"},
      {q:"A new drug causes an adverse effect in `50%` of a monitored community after release. Which field produced this data?", lvl:3, opts:["Pharmacoeconomics", "Pharmacogenomics", "Medical pharmacology and therapeutics", "Pharmacoepidemiology"], a:3, r:"**Pharmacoepidemiology** studies drug effects at the population level in real-life use. (Sec. I)"},
      {q:"In September a patient with pneumonia risk is prescribed azithromycin. Which adverse effect must you weigh?", lvl:3, opts:["Hemolysis", "Respiratory depression", "QT prolongation", "Goiter"], a:2, r:"**Azithromycin** (a macrolide) causes **QT prolongation**; prescribe when benefit outweighs risk. (Sec. II)"},
      {q:"A patient insists his herbal capsule is harmless because it is natural. The best reply rests on which principle?", lvl:3, opts:["Botanicals lack any active chemicals at all", "Herbals are tested more strictly than drugs", "Botanicals hold drug-like chemicals plus more impurities", "Herbals act only through allosteric receptor sites"], a:2, r:"Botanical chemicals are no different from manufactured ones except for more **impurities**, and all substances can be toxic. (Sec. II)"},
      {q:"A patient took aspirin 2 days ago. Platelet cyclooxygenase is still inhibited. Why?", lvl:3, opts:["Aspirin is stored in body fat for days", "Aspirin acts as a long-acting allosteric modulator", "Aspirin is reabsorbed from alkaline urine for days", "Aspirin bound the enzyme covalently; new enzyme is needed"], a:3, r:"Aspirin forms a **covalent** bond with ~~cyclooxygenase~~: unless new enzyme forms, the effect remains. (Sec. III)"},
      {q:"A patient starts omeprazole and complains acid symptoms persist on day 1. What do you tell him?", lvl:3, opts:["Switch to IV omeprazole right now", "Double the dose every 6 hours", "Complete suppression takes `1-2 days`", "Add an allosteric modulator to it"], a:2, r:"There is a lag time of `1-2 days` before complete acid suppression; the pump regenerates in `24 to 48 hours`. (Sec. III)"},
      {q:"A patient on phenoxybenzamine has low blood pressure. Which mechanism explains it?", lvl:3, opts:["Alpha 1 stimulation causing more vasoconstriction", "Alpha 1 blockade lowering peripheral resistance", "Beta 1 stimulation", "Muscarinic activation"], a:1, r:"Phenoxybenzamine binds the alpha 1 receptor and inhibits vasoconstriction, lowering total peripheral resistance and causing vasodilation. (Sec. III)"},
      {q:"After a dose of phenoxybenzamine, its blood pressure effect lasts long after the drug clears. What ends the effect?", lvl:3, opts:["Synthesis of new alpha 1 receptors", "Hepatic metabolism of the remaining drug in plasma", "Urinary alkalinization", "Flumazenil"], a:0, r:"Its covalent bond is terminated only by the production of new receptors. (Sec. III)"},
      {q:"An allergic patient on cetirizine is sleepy at work. Which switch fits the lecture?", lvl:3, opts:["Racemic carvedilol", "Esomeprazole", "Edrophonium", "Levocetirizine"], a:3, r:"**Levocetirizine** has more histamine receptor affinity and is less sedating than cetirizine. (Sec. III)"},
      {q:"Two patients take the same dose of a drug. One has low albumin and shows a stronger effect. Why?", lvl:3, opts:["More of the drug is ionized", "The drug has become covalent", "Albumin is the drug's receptor", "More of the drug is free to act"], a:3, r:"Albumin is an inert binding site; with less albumin more drug is free, and only free drug acts. (Sec. IV)"},
      {q:"A patient given norepinephrine at `0.1ug` has a raised heart rate but no bronchodilation. Increasing to `1ug` causes bronchodilation. What does this show?", lvl:3, opts:["NE acts as an inverse agonist at beta 2", "Beta 1 selectivity is overcome by higher dose", "NE acts on muscarinic receptors in the lung", "Beta 2 is more sensitive to NE than beta 1"], a:1, r:"NE prefers β1 (heart) over β2 (lungs), and receptor selectivity can be ==overcome by adjusting the dose==. (Sec. IV)"},
      {q:"A sedated patient after benzodiazepine overdose is given flumazenil and wakes. Which mechanism is involved?", lvl:3, opts:["Positive allosteric modulation of GABA", "Covalent blockade of the GABA receptor", "Ion trapping of the drug in urine", "Negative allosteric modulation at that site"], a:3, r:"**Flumazenil** is the negative allosteric modulator; it decreases the potentiation of GABA. (Sec. IV)"},
      {q:"A receptor shows small baseline activity with no ligand. Drug X lowers it further; drug Y blocks agonists but leaves baseline unchanged. X and Y are:", lvl:4, opts:["Partial agonist and full agonist", "Antagonist and inverse agonist", "Allosteric activator and agonist", "Inverse agonist and antagonist"], a:3, r:"Baseline is **constitutive activity**. An inverse agonist lowers it; an antagonist produces no effect without an agonist. (Sec. IV)"},
      {q:"A drug is taken up by a carrier in the gut. Doubling the dose barely raises absorption. Which mechanism and property explain it?", lvl:3, opts:["Passive diffusion, which is not saturable", "Carrier-mediated transport, saturable", "Lipid diffusion, unlimited", "Aqueous diffusion, not saturable"], a:1, r:"Carrier-mediated transport (facilitated or active) is **saturable** because transport proteins are limited. (Sec. V)"},
      {q:"Inflamed bowel thickens the absorptive barrier and reduces surface area. By Fick's law, what happens to drug flux?", lvl:3, opts:["It falls", "It rises", "It is unchanged", "It reverses direction"], a:0, r:"Flux is directly proportional to surface area and inversely proportional to thickness; both changes lower flux. (Sec. V)"},
      {q:"A drug is fully metabolized in the liver, yet its metabolites appear in urine days later. Which statement fits?", lvl:3, opts:["Elimination and excretion are the same process", "The drug was ion-trapped in the stomach first", "The drug is a volatile gas excreted by the lungs", "Metabolism can eliminate a drug before excretion"], a:3, r:"Drug elimination is not the same as excretion: metabolism can end its action before the kidney excretes the metabolites. (Sec. V)"},
      {q:"Metoprolol is a weak base with a pKa of 9.8. Where is it most readily absorbed?", lvl:3, opts:["Small intestine", "Stomach", "Oral cavity", "Vaginal and prostatic mucosa"], a:0, r:"A weak base is better absorbed in a basic environment: the small intestine (pH `7.58 - 8`) over the stomach. (Sec. VI)"},
      {q:"An aspirin overdose patient is given IV sodium bicarbonate. What is the goal?", lvl:3, opts:["Keep salicylate nonionized so it is reabsorbed", "Acidify the urine to protonate salicylate", "Ionize salicylate in urine so it is not reabsorbed", "Bind salicylate to albumin in the plasma"], a:2, r:"**Salicylate** (weak acid) ionizes and is trapped in alkaline urine, the basis for treating overdose. (Sec. VI)"},
      {q:"An amphetamine overdose patient would have renal clearance hastened by:", lvl:3, opts:["NH4Cl", "NaHCO3", "Albumin", "Flumazenil"], a:0, r:"Amphetamine is a base; **urinary acidification (NH4Cl)** ionizes it and speeds its excretion. (Sec. VI)"},
      {q:"A pregnant woman (blood pH `7.4`) takes amiodarone, a weak base with pKa `6.6`. Fetal blood pH is `7.2`. Where does the drug accumulate and why?", lvl:4, opts:["Mother, because the base is ionized at pH 7.4", "Neither, because pKa is below both pH values", "Mother, because amiodarone binds plasma albumin", "Fetus, because the base ionizes in more acidic blood"], a:3, r:"The weak base crosses the placenta, then in the more acidic fetal blood it picks up protons, becomes ionized and is trapped: **ion trapping**. The trans adds possible goiter. (Sec. VI)"},
      {q:"A drug with pKa `7.4` is in plasma at pH `7.4`. Which ratio fits for a weak acid?", lvl:3, opts:["Mostly ionized", "Mostly nonionized", "Entirely ionized with none nonionized", "About equal ionized and nonionized"], a:3, r:"pKa = pH, so `50%` ionized and `50%` nonionized. (Sec. VI)"},
      {q:"A 23-year-old takes aspirin (weak acid) for headache. Where is aspirin most nonionized?", lvl:3, opts:["Acidic gastric fluid", "Plasma at pH 7.4", "Alkaline urine", "Small intestine lumen"], a:0, r:"A weak acid is nonionized in an acidic environment: gastric fluid. In alkaline urine it is ionized and trapped. (Sec. VI)"},
      {q:"A patient on phenobarbital (weak acid) overdose has acidic urine. A resident suggests NH4Cl. What is the problem?", lvl:4, opts:["Acid urine keeps it nonionized and reabsorbed; alkalinize", "NH4Cl will ionize phenobarbital and speed excretion", "NH4Cl binds phenobarbital and blocks reabsorption", "Phenobarbital leaves by the lungs, so urine pH is irrelevant"], a:0, r:"Weak acids are reabsorbed in acidic urine. **Phenobarbital** is cleared faster by making urine more alkaline (NaHCO3). (Sec. VI)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"A 40-year-old needs analgesia. He is a known ultra rapid CYP2D6 metabolizer with no renal or hepatic disease. Codeine is on the ward stock. What is the most appropriate step?", lvl:3, opts:["Give standard codeine and monitor", "Increase the codeine dose", "Give codeine together with bicarbonate", "Choose another analgesic, weigh adverse effects"], a:3, r:"Pattern: safety and dose adjustment. Ultra rapid conversion to morphine risks toxicity; the trans says choose another drug and weigh the adverse effect. (Sec. I)"},
      {q:"A patient with a known enzyme deficiency develops dark urine and jaundice after a new drug. No bleeding or infection. Which history would have prevented this?", lvl:3, opts:["G6PD deficiency", "Acetylator status", "Albumin level", "Gastric pH"], a:0, r:"Pattern: adverse effect to culprit. Some drugs are contraindicated in **G6PD deficiency** because hemolysis risk is increased. (Sec. I)"},
      {q:"A TB patient on isoniazid develops toxicity at standard doses while his brother tolerates it well. No liver disease. Which concept explains the difference?", lvl:3, opts:["Fast vs slow acetylation", "Ion trapping in the urine", "Allosteric inhibition", "Racemic mixture"], a:0, r:"Pattern: barrier to response. Isoniazid metabolism undergoes **acetylation**, and people are slow or fast acetylators: a pharmacogenomic difference. (Sec. I)"},
      {q:"A hospital must choose between two equally safe antibiotics for a 14-day course. One has a lower daily price but needs twice the days. What should drive the choice?", lvl:3, opts:["Lowest price per daily dose", "Cost for the whole duration", "Brand recognition of the drug", "Shortest half-life of the two"], a:1, r:"Pattern: counseling. **Pharmacoeconomics** weighs safety, efficacy and cost, and the cost is computed for the whole duration. (Sec. I)"},
      {q:"A patient asks why her omeprazole is taken once daily while her old ranitidine was twice daily. What is the best mechanistic answer?", lvl:3, opts:["Omeprazole is absorbed much faster from the gut", "Ranitidine is a weak acid that is trapped in the urine", "Omeprazole blocks the pump covalently until new pumps form", "Ranitidine is a racemic mixture with a weak isomer"], a:2, r:"Pattern: counseling question. The PPI's covalent bond with the H-K ATPase lasts until the pump regenerates (`24 to 48 hours`); ranitidine binds reversibly. (Sec. III)"},
      {q:"Which pair belongs to the same class but differs by one discriminator, the S-isomer with improved effectiveness?", lvl:3, opts:["Cetirizine vs levocetirizine", "Omeprazole vs esomeprazole", "Carvedilol (R) vs (S)", "Codeine vs morphine"], a:1, r:"Pattern: same class, one discriminator. Omeprazole is racemic; **esomeprazole** is the S-isomer with improved effectiveness. (Sec. III)"},
      {q:"A patient with pheochromocytoma is given phenoxybenzamine. Two days later the drug is undetectable, yet BP stays controlled. No other drugs. Best explanation?", lvl:4, opts:["The drug is stored in fat and released slowly", "The drug acts as a long-acting allosteric activator", "Its active metabolite is a long-acting beta blocker", "Covalent alpha 1 block lasts until new receptors form"], a:3, r:"Pattern: interaction to consequence. Phenoxybenzamine binds the alpha 1 receptor covalently; the effect ends with production of the receptor. (Sec. III)"},
      {q:"A nursing mother needs a drug. Two options are equally effective; one has a much larger molecular weight. No other differences. Which is preferred and why?", lvl:3, opts:["The smaller one, since it is absorbed faster", "The larger one, less likely to reach the infant", "Either one, since MW does not affect transfer", "The smaller one, since it is less sedating"], a:1, r:"Pattern: safety. The larger the MW, the less the drug crosses the placental barrier; MW also matters in breastfeeding. (Sec. III)"},
      {q:"A drug produces a smaller maximum than ACh at the same receptor even at very high doses. No other drug is present. How is it classified?", lvl:3, opts:["Full agonist", "Partial agonist", "Antagonist", "Indirect agonist"], a:1, r:"Pattern: same class, one discriminator. A **partial agonist** produces an effect less than the maximal response. (Sec. IV)"},
      {q:"A drug binds the same receptor as an agonist but at a separate site, and adding more agonist cannot restore the full response. Which drug type is this?", lvl:3, opts:["Negative allosteric modulator", "Competitive antagonist at the agonist site", "Partial agonist at the site", "Inverse agonist at the site"], a:0, r:"Pattern: barrier to response. Allosteric inhibition usually cannot be reversed by increasing the agonist dose. (Sec. IV)"},
      {q:"An anxious patient on a benzodiazepine asks why she feels drowsy. What is the most accurate counseling answer?", lvl:3, opts:["It blocks serotonin release in the brain", "It binds albumin and frees other sedatives", "It stimulates beta 1 receptors in the heart", "It boosts GABA, so chloride calms neurons"], a:3, r:"Pattern: counseling question. Benzodiazepine is a positive allosteric modulator of GABA: chloride inflow hyperpolarizes neurons, causing **sedation**. (Sec. IV)"},
      {q:"A patient on a beta 1-preferring agonist develops wheezing relief only after the dose is raised tenfold. Which concept is shown?", lvl:3, opts:["Inverse agonism at beta 2", "Ion trapping in the airway", "Selectivity overcome by dose", "Constitutive receptor activity"], a:2, r:"Pattern: less common indication. Like NE (heart at `0.1ug`, lungs at `1ug`), receptor selectivity can be overcome by adjusting the dose. (Sec. IV)"},
      {q:"A patient's drug response is weaker than expected. Which statement best explains why albumin binding matters?", lvl:3, opts:["Albumin is the drug's true receptor", "Bound drug cannot act; only free drug acts", "Albumin converts the drug to an active form", "Albumin causes ion trapping of the drug"], a:1, r:"Pattern: interaction to consequence. **Inert binding sites** do not change function but determine the free drug and distribution. (Sec. IV)"},
      {q:"An unknown overdose arrives with no label. The resident asks whether to alkalinize or acidify the urine. Which answer fits?", lvl:4, opts:["Always alkalinize the urine first", "Always acidify the urine first", "Cannot choose until acid or base is known", "Give albumin to bind the free drug"], a:2, r:"Pattern: not enough data. NaHCO3 clears weak acids and NH4Cl clears weak bases, so the choice depends on the drug. (Sec. VI)"},
      {q:"A salicylate overdose patient, no renal failure. Which measure most directly increases salicylate excretion?", lvl:3, opts:["Ammonium chloride", "Flumazenil", "Edrophonium", "Sodium bicarbonate"], a:3, r:"Pattern: cause-directed drug. Urinary alkalinization (**NaHCO3**) ionizes the weak acid and traps it in urine. (Sec. VI)"},
      {q:"An amphetamine overdose, normal kidneys, no acidosis. Which urine measure speeds clearance?", lvl:3, opts:["Ammonium chloride", "Sodium bicarbonate", "Albumin infusion", "Inhaled nitric oxide"], a:0, r:"Pattern: cause-directed drug. Amphetamine is a base cleared rapidly by acidic urine (**NH4Cl**). (Sec. VI)"},
      {q:"A woman with arrhythmia is pregnant. Amiodarone (weak base, pKa `6.6`) is considered. Maternal pH `7.4`, fetal pH `7.2`. What is the main concern?", lvl:4, opts:["It crosses and is ion-trapped in the fetus", "It will not cross the placenta at all at this pH", "It is ion-trapped in maternal urine", "It is excreted by the lungs"], a:0, r:"Pattern: symptom to serious adverse effect. The weak base becomes ionized in the more acidic fetal blood and is trapped; the trans warns of fetal goiter. (Sec. VI)"},
      {q:"Morphine given IV is later found in high concentration in gastric aspirate. No oral dose was given. Which mechanism explains this?", lvl:3, opts:["Covalent binding to the gastric mucosa", "Albumin secretion carrying it into the stomach", "Weak base ionized and trapped in gastric acid", "Active transport of morphine into the bile"], a:2, r:"Pattern: interaction to consequence. **Morphine** (weak base) becomes ionized and trapped in the acidic stomach. (Sec. VI)"},
      {q:"A drug crosses membranes only via a carrier, without energy, down its gradient. Which property should you expect at high doses?", lvl:3, opts:["Unlimited absorption", "Absorption against the gradient", "Excretion by the lungs", "Saturation of absorption"], a:3, r:"Pattern: same class, one discriminator. **Facilitated diffusion** is down the gradient without energy but uses a carrier, so it saturates. (Sec. V)"},
      {q:"Integration: an ultra rapid CYP2D6 metabolizer receives codeine. Which PATHO-PHARM chain explains respiratory depression?", lvl:4, opts:["Codeine accumulates unchanged and blocks GABA", "Rapid morphine formation adds sedation and apnea", "Codeine is ion-trapped in alkaline urine", "Codeine binds and blocks alpha 1 receptors"], a:1, r:"Pattern: integration. Pharmacogenomics (CYP2D6 status) changes how fast morphine forms; morphine's adverse effects are sedation and respiratory depression. (Sec. I)"},
      {q:"Integration: a patient with G6PD deficiency receives a drug that triggers hemolysis. Which pairing of disciplines explains the event?", lvl:4, opts:["Pharmacoeconomics and toxicology", "Pharmacoepidemiology and pharmacokinetics", "Pharmacogenomics and red cell pathology", "Environmental toxicology and chemistry"], a:2, r:"Pattern: integration. A genetic enzyme deficiency changes drug response (pharmacogenomics) and leads to hemolysis (red cell pathology). (Sec. I)"},
      {q:"Integration: a patient takes a PPI and an H2 blocker. Which comparison links bond type to dosing frequency?", lvl:4, opts:["Both covalent, so both once daily", "PPI covalent once daily, H2 blocker twice", "H2 blocker covalent, PPI reversible", "Both hydrophobic, so both twice daily"], a:1, r:"Pattern: integration. Bond type (Sec. III chemistry) sets duration and dosing: PPIs are covalent and given once daily; ranitidine twice daily. (Sec. III)"},
      {q:"Integration: a patient on high-dose aspirin develops overdose. Which chain ties ionization to management?", lvl:4, opts:["Weak base, so acidify the urine", "Weak acid, so acidify the urine", "Weak base, so give albumin", "Weak acid, so alkalinize the urine"], a:3, r:"Pattern: integration. Salicylate is a weak acid; alkaline urine ionizes it, preventing tubular reabsorption. (Sec. VI)"},
      {q:"Integration: a benzodiazepine overdose patient is drowsy. Which pair of drugs illustrates opposite allosteric actions at the same receptor?", lvl:4, opts:["Benzodiazepine and flumazenil", "Edrophonium and phenoxybenzamine", "Codeine and morphine", "Omeprazole and ranitidine"], a:0, r:"Pattern: integration. Benzodiazepine is the positive allosteric modulator of GABA; **flumazenil** is the negative one. (Sec. IV)"},
      {q:"Integration: NE is given to a patient. Which receptor-pathway pair explains vasoconstriction?", lvl:4, opts:["Alpha 1 in vessels via phospholipase C", "Beta 1 receptors in the heart via cAMP", "Beta 2 receptors in the bronchial lung via Gs", "Muscarinic receptors in vessels via Gi"], a:0, r:"Pattern: integration. NE on alpha receptors in vascular smooth muscle causes vasoconstriction via the phospholipase C pathway (independent response). (Sec. IV)"},
      {q:"A patient with acidosis receives a weak base. Compared with a patient at normal pH, what does the trans warn?", lvl:3, opts:["More adverse effect is expected", "Less adverse effect than normal", "No difference from normal pH", "Faster excretion through the lungs"], a:0, r:"Pattern: safety and dose adjustment. The trans notes that in acidosis the drug would produce an adverse effect compared with normal pH. (Sec. VI)"},
      {q:"A hydrophilic drug with low lipid solubility is still absorbed in small amounts. Which route most likely explains this?", lvl:3, opts:["Lipid diffusion through the bilayer", "Covalent bonding to the membrane", "Aqueous channels such as aquaporins", "Ion trapping inside the cell"], a:2, r:"Pattern: barrier to response. Hydrophilic drugs may pass through aqueous channels such as **aquaporins**. (Sec. V)"},
      {q:"An anesthesiologist asks how sevoflurane-type volatile anesthetics leave the body. Which is correct?", lvl:3, opts:["Mainly by the kidney", "Mainly in bile", "Mainly by sweat", "Mainly by the lungs"], a:3, r:"Pattern: less common indication. Volatile anesthetic gases are a major exception, excreted primarily by the lungs. (Sec. V)"},
      {q:"A drug works by slowing acetylcholine breakdown and never touches the receptor. Which class and example fit?", lvl:3, opts:["Indirect agonist, edrophonium", "Direct agonist, carbachol", "Antagonist, phenoxybenzamine", "Inverse agonist, flumazenil at GABA"], a:0, r:"Pattern: same class, one discriminator. **Edrophonium** is an indirect agonist: it inhibits acetylcholinesterase and does not bind the receptor. (Sec. IV)"},
      {q:"A student claims receptors are named after their antagonists. What is the correct statement?", lvl:3, opts:["Named after the natural agonist", "Named after the organ", "Named after the discoverer", "Named after the second messenger"], a:0, r:"Pattern: counseling. Receptors are named after their natural agonist: cholinergic (ACh), adrenergic (NE). (Sec. IV)"}
    ]}
  ],
  match: [
    {id:"m1-match1", title:"Branch and its focus", left:"Branch", right:"Focus", pairs:[
      ["Medical pharmacology","Substances that prevent, diagnose and treat disease"],
      ["Toxicology","Undesirable effects of chemicals on living systems"],
      ["Environmental toxicology","Chemicals and the survival of organisms as species"],
      ["Pharmacogenomics","Genetic factors behind variation in drug response"],
      ["Pharmacoepidemiology","Drug effects at the population level"],
      ["Pharmacoeconomics","Cost and benefit of drugs used therapeutically"]
    ]},
    {id:"m1-match2", title:"Drug and its example role in the lecture", left:"Drug", right:"Role", pairs:[
      ["Aspirin","Covalent binding to cyclooxygenase"],
      ["Omeprazole","Covalent H-K ATPase block, racemic mixture"],
      ["Esomeprazole","S-isomer with improved effectiveness"],
      ["Edrophonium","Electrostatic bond, indirect agonist"],
      ["Phenoxybenzamine","Covalent alpha 1 antagonist"],
      ["Levocetirizine","Less sedating isomer of cetirizine"],
      ["Flumazenil","Negative allosteric modulator"],
      ["Benzodiazepine","Positive allosteric modulator of GABA"]
    ], extra:["Inverse agonist at beta 2"]},
    {id:"m1-match3", title:"Drug type and intrinsic activity", left:"Drug type", right:"Effect", pairs:[
      ["Full agonist","Maximal response"],
      ["Partial agonist","Less than maximal response"],
      ["Antagonist","No effect without an agonist"],
      ["Inverse agonist","Lowers constitutive activity"],
      ["Indirect agonist","Acts without binding the receptor"]
    ]},
    {id:"m1-match4", title:"Drug and urine pH that clears it", left:"Drug", right:"Urine", pairs:[
      ["Amphetamine","Acidic urine"],
      ["Quinine","Acidic urine (base)"],
      ["Salicylates","Alkaline urine"],
      ["Phenobarbital","Alkaline urine (acid)"],
      ["Imipramine","Acidic urine, NH4Cl"],
      ["Probenecid","Alkaline urine, NaHCO3"]
    ]},
    {id:"m1-match5", title:"Transport mechanism and property", left:"Mechanism", right:"Property", pairs:[
      ["Passive diffusion","Down gradient, no carrier, not saturable"],
      ["Facilitated diffusion","Down gradient, carrier, saturable"],
      ["Active transport","Against gradient, needs energy"],
      ["Endocytosis","Very large molecules in vesicles"]
    ]},
    {id:"m1-match6", title:"Other drugs in the lecture", left:"Drug", right:"Point", pairs:[
      ["Codeine","Converted to morphine by CYP2D6"],
      ["Morphine","Weak base trapped in the stomach"],
      ["Isoniazid","Slow and fast acetylators"],
      ["Azithromycin","QT prolongation"],
      ["Carvedilol","(S)(-) isomer blocks beta receptors"],
      ["Ranitidine","H2 blocker given twice a day"],
      ["Metoprolol","Weak base absorbed in small intestine"],
      ["Amiodarone","Weak base trapped in the fetus"]
    ]},
    {id:"m1-match7", title:"Small and gas examples", left:"Drug", right:"Point", pairs:[
      ["Lithium","Small drug, MW 7"],
      ["Alteplase","Large molecule"],
      ["Nitric oxide","Gas given by inhalation"],
      ["Carbachol","Longest parasympathetic effect of the three"],
      ["Methacholine","Acetylcholine plus a methyl group"],
      ["Atropine","Solid at room temperature"],
      ["Ethanol and nicotine","Liquid drugs"]
    ]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PHARM20|m1", value: {
  title: "M1 · Introduction to Pharmacology",
  tables: [
    {title:"Branches of pharmacology", head:["Branch","Focus"], rows:[
      ["**Medical pharmacology**","Prevent, diagnose and treat disease"],
      ["**Toxicology**","Undesirable effects of chemicals on living systems"],
      ["**Environmental toxicology**","Chemicals and all organisms as species"],
      ["**Pharmacogenomics**","Genetic variation in drug response (codeine, isoniazid, G6PD)"],
      ["**Pharmacoepidemiology**","Drug effects at the population level"],
      ["**Pharmacoeconomics**","Safety, efficacy and cost for the whole duration"]
    ]},
    {title:"Receptor bonds", head:["Bond","Strength","Example"], rows:[
      ["**Covalent**","Strong, irreversible","Aspirin, PPIs, phenoxybenzamine"],
      ["**Electrostatic**","More common, weaker","Edrophonium"],
      ["**Hydrophobic**","Weakest","Lipid-soluble drugs in membranes"]
    ]},
    {title:"Drug types by intrinsic activity", head:["Type","Effect"], rows:[
      ["**Full agonist**","Maximal response"],
      ["**Partial agonist**","Less than maximal"],
      ["**Antagonist**","None without agonist (intrinsic activity zero)"],
      ["**Inverse agonist**","Below constitutive activity"],
      ["**Indirect agonist**","Edrophonium, no receptor binding"]
    ]},
    {title:"Membrane transport", head:["Mechanism","Direction","Energy","Carrier","Saturable"], rows:[
      ["**Passive diffusion**","Down gradient","No","No","No"],
      ["**Facilitated diffusion**","Down gradient","No","Yes","Yes"],
      ["**Active transport**","Against gradient","Yes","Yes","Yes"]
    ]},
    {title:"Ionization and ion trapping", head:["Situation","Result"], rows:[
      ["Weak acid in acid","Nonionized, absorbed"],
      ["Weak base in base","Nonionized, absorbed"],
      ["pH = pKa","`50%` ionized"],
      ["**NaHCO3** (alkaline urine)","Clears weak acids (salicylates, phenobarbital)"],
      ["**NH4Cl** (acidic urine)","Clears weak bases (amphetamine, quinine)"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
