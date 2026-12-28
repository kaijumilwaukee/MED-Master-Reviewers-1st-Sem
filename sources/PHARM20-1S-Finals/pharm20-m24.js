// PHARM20 Finals M24 Antihypertensive Agents
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m24", short: "M24 · Antihypertensive Agents",
  meta: "Module 24 · Dr. Aileen Icban · October 6, 2026",
  look: "vivid",
  sections: [
  {id:"s1", title:"I. Orientation, Legend and Shorthand", blocks:[
    {t:"prose", text:"This is **Module 24, Antihypertensive Agents**, discussed by **Dr. Aileen Icban** on **October 6, 2026**. The whole module hangs on one equation, **BP equals CO times PVR**, and on one habit of the body: every drug that lowers blood pressure provokes a compensatory response that tries to put it back. Learn each drug by asking two questions. Which half of the equation does it attack, the cardiac output or the peripheral resistance? And what does the body do to fight back, so what second drug must be added?"},
    {t:"key", label:"The trans's own icon legend", items:[
      "The brain icon marks a **Must Know** point, written here as {MK}.",
      "The notepad icon marks material from the **Old Transes**, written here as {OT}.",
      "The book icon marks a point from a **Book**, written here as {BK}.",
      "The star icon marks a **Highlighted** point, written here as {HL}."
    ]},
    {t:"table", title:"Shorthand and abbreviations used in this trans", head:["Written as","Meaning"], rows:[
      ["BP","Blood pressure"],
      ["CO","Cardiac output"],
      ["PVR, PR, TPR, SVR","Peripheral vascular resistance, also written peripheral resistance, total peripheral resistance and systemic vascular resistance"],
      ["SV","Stroke volume"],
      ["Attached at the end of this transcription for clearer resolution","How the trans introduces Tables 8 to 12: each is an image attached at the end, and the note says it summarizes the material in a clearer resolution than the body text could"],
      ["McGraw Hill","The publisher of both Goodman and Gilman's The Pharmacological Basis of Therapeutics and Katzung's Basic and Clinical Pharmacology"],
      ["Wolters Kluwer","The publisher of Lippincott Illustrated Reviews Pharmacology"],
      ["mcg/k/min","Micrograms per kilogram per minute, the unit for the nitroprusside infusion rate above which cyanide accumulates"],
      ["alpha-adrenoceptor, written in the trans as the Greek alpha","The alpha adrenergic receptor, as in Figure No. 16 Alpha-Adrenoceptor Antagonist"],
      ["K+ sparing diuretics","Potassium-sparing diuretics, the spironolactone and amiloride group"],
      ["In the absence of clonidine","The phrasing the trans uses when describing what happens to the compensatory response once a central sympatholytic is withdrawn"],
      ["Refer to the figure to visualize","The trans's instruction to read a mechanism off the figure rather than from the text, used for Figure 24 and aliskiren"],
      ["HR","Heart rate"],
      ["HPN, HTN","Hypertension"],
      ["ANS","Autonomic nervous system"],
      ["SNS","Sympathetic nervous system"],
      ["NE","Norepinephrine"],
      ["RAAS, RAS","Renin angiotensin aldosterone system"],
      ["ACE","Angiotensin converting enzyme"],
      ["ARB, AT1","Angiotensin receptor blocker, and the angiotensin II type 1 receptor"],
      ["MRA","Mineralocorticoid receptor antagonist"],
      ["CCB","Calcium channel blocker"],
      ["DHP, non-DHP","Dihydropyridine and non-dihydropyridine calcium channel blockers"],
      ["ISA","Intrinsic sympathomimetic activity"],
      ["NO, cGMP","Nitric oxide and cyclic guanosine monophosphate"],
      ["CN-, SCN-","Cyanide and thiocyanate"],
      ["DCT","Distal convoluted tubule"],
      ["NCC","The sodium chloride cotransporter of the distal convoluted tubule"],
      ["GFR","Glomerular filtration rate, in mL per minute per 1.73 square metres"],
      ["CKD","Chronic kidney disease"],
      ["MI","Myocardial infarction"],
      ["BPH","Benign prostatic hyperplasia"],
      ["PPH","Written in the trans for benign prostatic hyperplasia in the prazosin line"],
      ["ANA","Antinuclear antibody"],
      ["IOP","Intraocular pressure"],
      ["ECM, SMC, EC","Extracellular matrix, smooth muscle cell and endothelial cell"],
      ["AV block grade 2 to 3","Second or third degree atrioventricular block"],
      ["BID","Twice daily"],
      ["LFT","Liver function test"],
      ["AHA","American Heart Association"],
      ["s/sx","Signs and symptoms"],
      ["Nitrogleceine, Ibesartan, Metaprolol, Fibristat, Quinaril, Enalaprileptor, hyponatrremia","Typographical slips in the trans for nitroglycerin, irbesartan, metoprolol, firibastat, quinapril, enalapril and hyponatremia"],
      ["hyperGLUC","The thiazide adverse-effect mnemonic: hyperglycemia, hyperlipidemia, hyperuricemia and hypercalcemia"],
      ["CHAMaD","The nitroprusside toxicity mnemonic: cyanide, hypotension, arrhythmias, metabolic acidosis, death"],
      ["CAPTOPRIL","The ACE inhibitor adverse-effect mnemonic"],
      ["Fenoldopam, DOPA, Avoided in Glaucoma","The lecturer's memory line for fenoldopam raising intraocular pressure"]
    ]},
    {t:"note", tone:"violet", title:"Source note", text:"The reference list for this module is Dr. Icban's own discussion plus Goodman and Gilman's The Pharmacological Basis of Therapeutics, 14th edition, 2022, edited by Brunton and Knollmann; Katzung's Basic and Clinical Pharmacology, 16th edition, 2024, edited by Vanderah; and Lippincott Illustrated Reviews Pharmacology, 8th edition, 2022, by Whalen, Lerchenfeldt and Giordano. Three things are worth knowing before reading. The trans numbers its figures as Figure 1 to 3 and then Figure No. 4 to 28, and one figure on page 7 carries no number at all, so it is named here for its content, Compensatory Responses to Vasodilators. Tables 8 to 12 are printed as images at the end of the trans rather than as text, and all five are typed out in full in this reviewer. And the trans itself flags one disagreement: the lecturer says the main effect of the sympatholytics is to lower cardiac output, while Katzung says a fall in cardiac output is not the main mechanism of every sympatholytic. Both readings are kept, as the trans keeps them."}
  ]},
  {id:"s2", title:"II. Factors Affecting Blood Pressure: Cardiac Output", blocks:[
    {t:"figure", slot:"m24-f1", cap:"Figure 1. Determinants of Blood Pressure"},
    {t:"prose", text:"**BP equals CO times PVR** {MK}. Blood pressure is directly proportional to the cardiac output, as well as to the peripheral vascular resistance. Everything in this module follows from that one line: a drug can only lower blood pressure by lowering one of the two terms, or both."},
    {t:"key", label:"Cardiac output {MK}", items:[
      "The determinants of cardiac output are the stroke volume and the heart rate.",
      "Stroke volume is the volume of blood ejected from either ventricle with each heartbeat. It is also related to the myocardial contractility and to the size of the vascular compartment {OT}.",
      "Cardiac output is defined as the quantity of blood pumped by the heart each minute {BK}.",
      "An increase in cardiac output gives an increase in blood pressure."
    ]},
    {t:"table", title:"Doc's question: how do we attack cardiac output in a hypertensive patient?", head:["Target","How","Drug class"], rows:[
      ["Heart rate","Slow the heart rate","Beta blockers {OT}"],
      ["Stroke volume","Reduce the blood volume, which reduces the filling of the heart and so the stroke volume","Diuretics {OT}"]
    ]}
  ]},
  {id:"s3", title:"III. Factors Affecting Blood Pressure: Peripheral Vascular Resistance", blocks:[
    {t:"key", label:"Peripheral vascular resistance {MK}", items:[
      "The determinants of PVR are the vascular structure and the vascular function.",
      "**Vasoconstriction raises peripheral resistance.**",
      "**Vasodilation lowers peripheral resistance.**",
      "In treating patients with hypertension, we can treat them by decreasing the PVR with the use of vasodilators {OT}."
    ]},
    {t:"table", title:"Table No. 1 Reflective Goal of Managing Hypertension", head:["Doc's question","The reasoning"], rows:[
      ["So in managing hypertension, what is your goal? What do you think will be the mechanism of action of this antihypertensive agent?","Work backwards from the equation: whatever is raised must be lowered"],
      ["If in hypertension there is a change in cardiac output and an increase in peripheral resistance, what will be the mechanism of action of these drugs?","To lower either the cardiac output, the peripheral resistance, or both"]
    ]}
  ]},
  {id:"s4", title:"IV. Blood Pressure Regulators", blocks:[
    {t:"figure", slot:"m24-f2", cap:"Figure 2. Autonomic and Hormonal Control of Cardiovascular Function"},
    {t:"table", title:"Table No. 2 Blood Pressure Regulators", head:["Number","Regulator","Timescale"], rows:[
      ["1","Baroreceptor","Rapid regulation"],
      ["2","Renin angiotensin aldosterone system","Hormonal, long-term regulator of blood pressure"]
    ]},
    {t:"prose", text:"The two regulators are the reason **every antihypertensive drug provokes a counter-move**. The baroreflex answers within seconds with tachycardia and vasoconstriction. The RAAS answers over hours and days with salt and water retention. Knowing which of the two a given drug awakens tells you which second drug to add: a **beta blocker** for the reflex tachycardia, a **diuretic** for the fluid retention."}
  ]},
  {id:"s5", title:"V. The Baroreceptor Reflex", blocks:[
    {t:"figure", slot:"m24-f3", cap:"Figure 3. Baroreceptor Reflex Arc"},
    {t:"key", label:"How the rapid loop works {MK}", items:[
      "Rapid blood pressure adjustment is mediated by the baroreceptor.",
      "Carotid baroreceptors are stimulated by the stretch of the blood vessel.",
      "Example, the postural baroreflex: hypotension lowers blood pressure, which lowers stretch, and the baroreceptors respond.",
      "A decrease in blood pressure reduces the stimulation to the brainstem, giving inhibition of the parasympathetic and increased sympathetic output {MK}.",
      "Sympathetic stimulation then gives vasoconstriction through alpha-1 receptors, raising PVR, and an increased heart rate through beta-1 receptors, raising cardiac output, and so returning the blood pressure to normal {MK}.",
      "Postural baroreflex, in the book's words: in the case of a transition to upright posture, baroreceptors sense the reduction in arterial pressure that results from pooling of blood in the veins below the level of the heart as reduced wall stretch, and sympathetic discharge is disinhibited {BK}."
    ]}
  ]},
  {id:"s6", title:"VI. The Renin Angiotensin Aldosterone System", blocks:[
    {t:"figure", slot:"m24-f4", cap:"Figure No. 4 Mediation of SNS and RAAS"},
    {t:"prose", text:"The kidney is responsible for the long-term hormonal feedback loop."},
    {t:"key", label:"RAAS is activated by three things {MK}", items:[
      "**A decrease in blood pressure.**",
      "**Stimulation of the beta-1 receptors.**",
      "A decrease in sodium delivery to the DCT. When there is decreased blood pressure, there is decreased sodium delivery. Recall: sodium delivery stimulates renin secretion in the macula densa. When there is a fall in sodium and beta-1 receptor stimulation, renin is secreted."
    ]},
    {t:"flow", style:"vertical", nodes:[
      {t:"RAAS activation", sub:"Renin is secreted by the kidney"},
      {t:"Angiotensinogen to angiotensin I", sub:"Renin acts on angiotensinogen, an alpha-2 globulin, giving the inactive precursor decapeptide angiotensin I"},
      {t:"Angiotensin I to angiotensin II", sub:"Converted primarily by endothelial ACE to the arterial vasoconstrictor octapeptide angiotensin II"},
      {t:"Angiotensin II to angiotensin III", sub:"Converted in the adrenal gland, and also in the brain by aminopeptidases"},
      {t:"Aldosterone released", sub:"Angiotensin II stimulates aldosterone secretion"},
      {t:"Salt and water retained", sub:"Aldosterone stimulates sodium reabsorption and potassium secretion; water follows sodium"},
      {t:"Blood pressure restored", sub:"Raised blood volume raises cardiac output, restoring blood pressure"}
    ]},
    {t:"prose", text:"Summary, as the trans writes it: a fall in blood pressure lowers renal blood flow, which activates RAAS and raises sympathetic activity at beta-1 receptors, raising heart rate and alpha-1 vasoconstriction, restoring the blood pressure {MK}."},
    {t:"table", title:"Batch 2028 additions on the RAAS {OT}", head:["Point","Detail"], rows:[
      ["The brain pathway","Angiotensin II can also be converted to angiotensin III in the brain by the enzyme aminopeptidases {BK}"],
      ["An experimental drug","There is an experimental drug, written Fibristat in the trans and named Firibastat elsewhere in it, that inhibits brain aminopeptidases and can also lower the blood pressure of overweight patients {BK}"],
      ["Why so many drug classes target RAAS","Angiotensin II is a potent vasoconstrictor, which is why ACE inhibitors, ARBs, renin inhibitors and also beta blockers, which inhibit renin secretion, are used to lower blood pressure"],
      ["Aldosterone's site","Aldosterone acts in the collecting tubules. Mineralocorticoid inhibitors such as spironolactone are used in the treatment of resistant hypertension, which is mostly caused by hyperaldosteronism"],
      ["The point about ACE inhibitors and ARBs","In hypertension, on giving an ARB or an ACE inhibitor the blood volume decreases. It should be noted though that the MAIN effect of these drugs is a decreased peripheral resistance"]
    ]}
  ]},
  {id:"s7", title:"VII. Antihypertensive Agents: the Map", blocks:[
    {t:"figure", slot:"m24-f5", cap:"Figure No. 5 Mechanisms of Antihypertensive Action"},
    {t:"table", title:"The four mechanisms, typed out from Figure No. 5", head:["Group","What it lowers","Effect written in the figure"], rows:[
      ["01 Diuretics","Volume","Lowered sodium, lowered blood volume, lowered cardiac output"],
      ["02 Renin angiotensin blockers","Resistance and volume","Lowered peripheral resistance, lowered blood volume potentially"],
      ["03 Direct vasodilators","Resistance","Lowered peripheral resistance"],
      ["04 Sympatholytic agents","Resistance and output","Lowered peripheral resistance, lowered cardiac output"]
    ], fromFig:"m24-f5"},
    {t:"table", title:"Doc's general effects, class by class", head:["Class","Immediate effect","Longer-term effect"], rows:[
      ["Diuretics","Lowered cardiac output","Lowered peripheral resistance"],
      ["RAAS drugs","Lowered peripheral resistance","The same"],
      ["Direct vasodilators","Lowered peripheral resistance","Some fall in cardiac output as well"],
      ["Sympatholytic agents","Lowered cardiac output by the lecturer's reading; see the Source note","Salt and water retention as the compensatory response"]
    ]},
    {t:"figure", slot:"m24-f6", cap:"Figure No. 6 Drugs Used in Hypertension"},
    {t:"figure", slot:"m24-f7", cap:"Figure No. 7 Drugs used in Hypertension"},
    {t:"table", title:"The organising tree these figures draw", head:["Branch","Sub-branch","Drugs"], rows:[
      ["ANS","Vasomotor centre","Methyldopa, clonidine, guanabenz, guanfacine"],
      ["ANS","Sympathetic nerve terminal","Guanethidine, guanadrel, reserpine"],
      ["ANS","Sympathetic ganglia","Trimethaphan"],
      ["ANS","Sympathetic receptor antagonists","Beta antagonists, alpha-1 antagonists, alpha-2 agonists"],
      ["Vascular smooth muscle","Calcium influx, nitric oxide, potassium channels, dopamine","Nifedipine, nicardipine, amlodipine, felodipine, isradipine, nitrendipine, verapamil, diltiazem, nitroprusside, hydralazine, minoxidil sulfate, diazoxide, fenoldopam"],
      ["Kidney","Diuretics and RAAS","Thiazides, loop diuretics, potassium-sparing diuretics, ACE inhibitors, ARBs, renin inhibitors, aldosterone antagonists"]
    ], fromFig:"m24-f6"}
  ]},
  {id:"s8", title:"VIII. ANS: the Vasomotor Centre", blocks:[
    {t:"figure", slot:"m24-f8", cap:"Figure No. 8 Vasomotor Center Drugs"},
    {t:"key", label:"Methyldopa and clonidine", items:[
      "They are centrally acting, and since they are centrally acting most of the adverse effect would be sedation.",
      "They are alpha-2 agonists, located presynaptically, and they inhibit the release of norepinephrine.",
      "Recall: alpha-1 gives vasoconstriction, beta-1 gives an increase in heart rate, and beta-2 is located in the lungs.",
      "They reduce blood pressure because they have an effect on both cardiac output and total peripheral resistance, by decreasing the release of norepinephrine, so fewer receptors would be stimulated.",
      "Norepinephrine acts on both beta-1 in the heart, raising heart rate, and alpha-1 in the vessels, raising total peripheral resistance.",
      "Therefore alpha-2 agonists, which inhibit the release of norepinephrine, decrease heart rate and total peripheral resistance.",
      "All agents can elicit a compensatory effect: their effect would be a decrease in blood pressure, but that hypotensive effect should not last for too long, so there would be a compensatory response to restore the blood pressure.",
      "They may cause sodium retention and expansion of blood volume, so add diuretics."
    ]},
    {t:"prose", text:"Centrally acting alpha-2A adrenergic receptor agonist: less sympathetic outflow gives lower blood pressure, by lowering both cardiac output and peripheral resistance."}
  ]},
  {id:"s9", title:"IX. Why Sympatholytics Do Not Cause Reflex Tachycardia", blocks:[
    {t:"case", label:"Question", prompt:"Do sympatholytic drugs such as methyldopa and clonidine cause reflex tachycardia?", answer:"No.", why:"They are sympatholytic, so they suppress sympathetic outflow, which blunts the baroreceptor reflex that causes reflex tachycardia. Clonidine and methyldopa are alpha-2 agonists which bind presynaptically and inhibit the release of norepinephrine, so the reflex arm itself is switched off."},
    {t:"table", title:"The lecturer's arithmetic example", head:["Setting","Norepinephrine released","Heart rate","Peripheral vascular resistance"], rows:[
      ["Without clonidine or methyldopa","`100%` is released","`100`","`90%`, so it will constrict and bind to alpha"],
      ["With clonidine","`80%` is released","`80`","Lowered norepinephrine, so less vasoconstriction"],
      ["With methyldopa","`80%` is released","Lowered in the same way","Lowered in the same way"]
    ]},
    {t:"flow", style:"vertical", nodes:[
      {t:"Clonidine inhibits norepinephrine", sub:"There will be nothing to stimulate"},
      {t:"Less vasoconstriction, lower cardiac output", sub:"The net effect of clonidine and the vasomotor centre is a fall in blood pressure"},
      {t:"No reflex tachycardia", sub:"Tachycardia is caused by stimulation of beta-1, and that stimulation is removed"},
      {t:"But renin is still secreted", sub:"One stimulus for renin secretion is decreased blood pressure, so the kidney activates RAAS"},
      {t:"Aldosterone raises blood volume", sub:"The only compensatory effect left is sodium and water retention"},
      {t:"Pulmonary congestion and edema", sub:"Raised blood volume can cause both, so give a diuretic"}
    ]},
    {t:"note", tone:"orange", title:"{MK} The one exception", text:"All of these sympatholytics do not have reflex tachycardia except for one drug class, and that is the alpha-1 antagonists such as prazosin, whose clinical indication is hypertension with benign prostatic hyperplasia. Alpha-1 blockers only inhibit alpha-1, so inhibition gives vasodilation, which lowers blood pressure, which the sympathetic system senses. Since beta-1 is NOT inhibited, the heart rate will still increase. Therefore there IS reflex tachycardia with alpha blockers."}
  ]},
  {id:"s10", title:"X. Methyldopa in Detail", blocks:[
    {t:"prose", text:"**Methyldopa is used for hypertension during pregnancy.**"},
    {t:"table", title:"Doc's explanation of the three effects of methyldopa", head:["Effect","How it works"], rows:[
      ["It acts as an alpha-2 agonist","Presynaptic inhibition of norepinephrine release"],
      ["It is converted to alpha methylnorepinephrine","This false transmitter replaces the norepinephrine in the stores; replacing the norepinephrine in the vesicle reduces the norepinephrine stores, so it reduces the amount that will be released"],
      ["It inhibits dopa decarboxylase","The enzyme that converts dopa to norepinephrine, so less transmitter is made"],
      ["In summary","It would reduce norepinephrine"]
    ]},
    {t:"key", label:"Safety and the rebound problem", items:[
      "**It is safely given among pregnant women.**",
      "Remember: methyldopa, and labetalol, for hypertension in pregnancy.",
      "Adverse effect: they would cause rebound hypertension because of supersensitivity. Why does supersensitivity occur? Because there will be down regulation initially, so once norepinephrine is released, supersensitivity occurs."
    ]},
    {t:"table", title:"Toxicity, mediated by inhibition of the dopaminergic mechanism in the hypothalamus", head:["Toxicity","Note"], rows:[
      ["Transient sedation","The expected effect of a centrally acting drug"],
      ["Mental depression","The reason depression is a contraindication"],
      ["Dry mouth, or xerostomia","Also listed in Table No. 11 as a precaution"],
      ["Decreased libido and erectile dysfunction","A common reason for silent non-compliance"],
      ["Parkinsonism signs and symptoms","From the dopaminergic blockade"],
      ["Hyperprolactinemia","Dopamine normally restrains prolactin release"],
      ["Rebound hypertension","From receptor supersensitivity on withdrawal"]
    ]},
    {t:"key", label:"Contraindications", items:[
      "**Depression.**",
      "**AV block, grade 2 to 3.**",
      "Clonidine is not recommended in a patient with hypertension and mental depression."
    ]}
  ]},
  {id:"s11", title:"XI. ANS: the Sympathetic Nerve Terminal", blocks:[
    {t:"figure", slot:"m24-f9", cap:"Figure No. 9 Sympathetic Nerve Terminal Drugs"},
    {t:"prose", text:"The shared pathway for this group is lowered sympathetic outflow, which lowers blood pressure by lowering both cardiac output and peripheral resistance."},
    {t:"table", title:"Guanethidine", head:["Point","Detail"], rows:[
      ["Mechanism","Inhibits the RELEASE of norepinephrine"],
      ["Blood pressure effect","Guanethidine lowers blood pressure by blocking norepinephrine release"],
      ["Dependency","Its effect relies on neuronal uptake"],
      ["Drug interactions","Substances that block or displace catecholamines, like cocaine or antidepressants, can block guanethidine's action"]
    ]},
    {t:"table", title:"Reserpine", head:["Point","Detail"], rows:[
      ["Mechanism","Inhibits the STORAGE of norepinephrine"],
      ["Blood pressure reduction","Effects are mainly due to depletion of peripheral and cerebral amines"],
      ["Antihypertensive use","Low doses are used to manage mild hypertension"],
      ["Central side effects","It can cause sedation, mental depression and parkinsonism by depleting brain amines"]
    ]},
    {t:"note", tone:"teal", title:"{MK} How to keep the two apart", text:"Guanethidine blocks RELEASE; reserpine blocks STORAGE. Both end in less norepinephrine at the receptor, but only reserpine depletes the brain amines as well, which is why the psychiatric toxicity belongs to reserpine."}
  ]},
  {id:"s12", title:"XII. ANS: the Sympathetic Ganglia", blocks:[
    {t:"figure", slot:"m24-f10", cap:"Figure No. 10 Sympathetic Ganglia Drug"},
    {t:"key", label:"Trimethaphan", items:[
      "**It is a ganglion blocking agent.**",
      "It acts as a competitive antagonist at nicotinic acetylcholine receptors in autonomic ganglia.",
      "A sympathetic pathway consists of a presynaptic neuron, a ganglion, a postsynaptic neuron and an effector organ. All presynaptic neurons release acetylcholine, which typically binds to nicotinic receptors on the postsynaptic neuron. Inhibiting these acetylcholine nicotinic receptors blocks signal transmission at the ganglionic level, effectively shutting down autonomic output.",
      "It is not commonly used in managing hypertension because of its adverse effects."
    ]},
    {t:"table", title:"Adverse effects: the price of blocking BOTH limbs of the autonomic system", head:["Group","Effects"], rows:[
      ["Sympathoplegia","Orthostatic hypotension; sexual dysfunction"],
      ["Parasympathoplegia","Constipation; urinary retention; blurred vision"]
    ]},
    {t:"note", tone:"violet", title:"Why a ganglion blocker is obsolete", text:"The ganglion is the one place where the sympathetic and the parasympathetic systems share a receptor. Blocking it therefore cannot be selective: every autonomic function goes at once. Table No. 9 lists ganglion blockers as obsolete for exactly this reason."}
  ]},
  {id:"s13", title:"XIII. ANS: Beta Receptor Antagonists", blocks:[
    {t:"figure", slot:"m24-f11", cap:"Figure No. 11 Sympathetic Receptor Beta Antagonist Drugs"},
    {t:"figure", slot:"m24-f12", cap:"Figure No. 12 Actions of beta-adrenoceptor blocking agents"},
    {t:"table", title:"What beta-1 and beta-2 blockade each do", head:["Receptor blocked","Consequences"], rows:[
      ["Beta-1","Lowered heart rate, lowered stroke volume, lowered cardiac output; lowered renin release"],
      ["Beta-2","May precipitate bronchospasm in asthmatics and vasospasm in patients with vasospastic disorders; lowered aqueous humor production; metabolic effects, blocking glycogenolysis and gluconeogenesis; lowered HDL with raised LDL and triglycerides"]
    ]},
    {t:"key", label:"The blood pressure effect", items:[
      "Decrease in blood pressure due to decrease in cardiac output, which is the main effect.",
      "However, for certain beta blockers with intrinsic sympathomimetic activity, or those with additional alpha-blocking activity, they may reduce peripheral resistance in addition to decreasing cardiac output."
    ]},
    {t:"ai", title:"See AI explanation: why beta-2 blockade produces that exact list", items:[
      {p:"The trans lists bronchospasm, lowered aqueous humor, blocked glycogenolysis and an adverse lipid shift under beta-2 blockade. The reason each one appears is Claude's expansion, not extra lecture material."},
      {h:"One receptor, four tissues"},
      {why:[
        {icon:"1", tone:"orange", title:"Airway smooth muscle", text:"Beta-2 stimulation normally relaxes bronchial smooth muscle; blocking it removes that brake.", why:"In a patient whose airways are already twitchy, this is enough to precipitate bronchospasm, which is why asthma is a compelling contraindication."},
        {icon:"2", tone:"teal", title:"Ciliary epithelium", text:"Beta receptors in the eye drive aqueous humor formation.", why:"Blocking them lowers production, which is useful rather than harmful: it is why timolol is a glaucoma drug."},
        {icon:"3", tone:"violet", title:"Liver and muscle", text:"Beta-2 stimulation drives glycogenolysis and gluconeogenesis, the body's emergency glucose supply.", why:"Blocking it both lowers glucose recovery and masks the adrenergic warning signs of hypoglycemia, which is why glucose intolerance is a listed precaution."},
        {icon:"4", tone:"red", title:"Adipose tissue and lipoproteins", text:"Beta blockade shifts lipolysis and lipoprotein handling.", why:"The result is lower HDL with higher LDL and triglycerides, the reason metabolic syndrome is a listed precaution in Table No. 11."}
      ]}
    ]}
  ]},
  {id:"s14", title:"XIV. Propranolol", blocks:[
    {t:"key", label:"What makes propranolol the reference drug", items:[
      "Propranolol is the prototype of the non-selective beta blockers.",
      "**Non-selective beta blockers are contraindicated in asthma.**",
      "For example, in a patient with both asthma and hypertension post-myocardial infarction, you cannot give a non-selective beta blocker like propranolol, but should instead give a cardioselective one like metoprolol.",
      "Generally, beta blockers are not considered first-line drugs for managing uncomplicated hypertension; they are typically indicated for post-MI patients or those with other compelling indications."
    ]},
    {t:"table", title:"Propranolol at a glance", head:["Heading","Detail"], rows:[
      ["Therapeutic use","Hypertension; migraine"],
      ["Contraindicated","Asthma; AV block grade 2 to 3, because bradycardia is the therapeutic efficacy of propranolol but it could aggravate the AV block"],
      ["Precautions","Metabolic syndrome; glucose intolerance; athletes and physically active patients; chronic obstructive lung disease; psoriasis; depression"],
      ["Indicators that the drug is working","Resting bradycardia; decreased heart rate during exercise"],
      ["Adverse effect","Withdrawal symptoms: similar to clonidine, abrupt discontinuation of beta blockers like propranolol can cause receptor upregulation and a rebound withdrawal syndrome. Therefore both clonidine and propranolol must always be tapered off gradually rather than stopped abruptly"]
    ]}
  ]},
  {id:"s15", title:"XV. The Other Beta Blockers", blocks:[
    {t:"table", title:"Which beta blocker for which patient", head:["Drugs","Property","Patient"], rows:[
      ["Metoprolol and atenolol","Cardioselective beta-1 blockers","Hypertension with asthma, diabetes, or peripheral vascular disease"],
      ["Pindolol, acebutolol and penbutolol","Partial agonists, that is with intrinsic sympathomimetic activity","Particularly beneficial for patients with bradyarrhythmias or peripheral vascular disease"],
      ["Labetalol","Beta blocker with additional alpha-1 blocking activity","Used to treat hypertension during pregnancy"],
      ["Carvedilol","Beta blocker with additional alpha-1 blocking activity","Used in peripheral artery disease"],
      ["Esmolol","Very short acting, given intravenously","Hypertensive emergencies"],
      ["Nebivolol","Also releases nitric oxide, as Table No. 12 notes","Listed among the beta blockers in the summary table"]
    ]},
    {t:"note", tone:"teal", title:"Why a partial agonist helps a slow heart", text:"A beta blocker with intrinsic sympathomimetic activity still gives a small amount of receptor stimulation of its own while blocking the much larger stimulation of circulating catecholamines. In a patient whose resting heart rate is already low, or whose peripheral vessels are already poorly perfused, that residual activity prevents the drug from pushing them further."}
  ]},
  {id:"s16", title:"XVI. Major Indications for Beta Blockers", blocks:[
    {t:"table", title:"The compelling indications", head:["Indication","Named drug"], rows:[
      ["Hypertension with heart failure","Any of the evidence-based beta blockers"],
      ["Hypertension with myocardial infarction","Metoprolol in the trans's own example"],
      ["Hypertension with ischemic heart disease","The beta blockers as a class"],
      ["Hypertensive emergencies","Esmolol"],
      ["Hypertension in pregnancy","Labetalol"],
      ["Hypertension with peripheral artery disease","Carvedilol"]
    ]},
    {t:"note", tone:"orange", title:"{MK} The reasoning behind the rule", text:"Beta blockers are given to hypertensive patients to decrease cardiac workload. If a vasodilator were given instead, it could cause reflex tachycardia, which increases cardiac workload and aggravates the condition. Therefore, in a NEWLY diagnosed hypertensive patient, do not give a beta blocker unless there is a compelling indication."}
  ]},
  {id:"s17", title:"XVII. ANS: Alpha Receptor Antagonists", blocks:[
    {t:"figure", slot:"m24-f13", cap:"Figure No. 13 Sympathetic Receptor Alpha Antagonist Drugs"},
    {t:"figure", slot:"m24-f14", cap:"Figure No. 14 Responses by SNS and RAAS"},
    {t:"key", label:"The mechanism", items:[
      "Decrease in blood pressure due to decrease in peripheral resistance.",
      "They block alpha-1 receptors found on the blood vessels, which decreases peripheral vascular resistance.",
      "Prazosin is used primarily in men with concurrent hypertension and benign prostatic hyperplasia."
    ]},
    {t:"figure", slot:"m24-f15", cap:"Figure No. 15 Alpha-Adrenoceptor Antagonist"},
    {t:"table", title:"The non-selective alpha blockers", head:["Point","Detail"], rows:[
      ["Drugs","Phenoxybenzamine and phentolamine, both blocking alpha-1 and alpha-2"],
      ["Indication","Indicated ONLY in hypertension with pheochromocytoma"],
      ["Which agent","Phenoxybenzamine is preferred because it is irreversible"],
      ["Effects","Lowered PVR and lowered blood pressure; venodilation"],
      ["Adverse effects","Postural hypotension; failure of ejaculation"]
    ]},
    {t:"note", tone:"violet", title:"The lecturer's aside on compliance", text:"Treatment duration varies. Due to these adverse effects, some patients may discontinue the medication on their own. Therefore, when you prescribe a drug, factor this into your management plan and always inform patients beforehand about potential side effects to ensure compliance."}
  ]},
  {id:"s18", title:"XVIII. Selective Alpha-1 Blockers", blocks:[
    {t:"figure", slot:"m24-f16", cap:"Figure No. 16 Alpha-Adrenoceptor Antagonist"},
    {t:"key", label:"What selectivity buys", items:[
      "Alpha-1 selective means that the drug preferentially blocks alpha-1 receptors, not alpha-2 receptors.",
      "Blocking alpha-2 receptors would increase norepinephrine release, which is the undesired effect being avoided.",
      "Selective alpha-1 blockers are used to relieve urinary obstruction associated with benign prostatic hyperplasia.",
      "Tamsulosin is a uroselective alpha-1 blocker with preferential activity at alpha-1A receptors, improving urine flow by relaxing smooth muscle in the prostate and bladder neck.",
      "Labetalol and carvedilol are beta blockers with additional alpha-1 blocking activity."
    ]},
    {t:"figure", slot:"m24-f17", cap:"Figure No. 17 Alpha-Adrenoceptor Antagonist"},
    {t:"table", title:"The alpha-1 selective agents and their adverse effects, typed out from Figure No. 17", head:["Item","Detail"], rows:[
      ["Alpha-1 selective drugs listed","Tamsulosin, which is alpha-1A selective; alfuzosin; prazosin; silodosin; indoramin"],
      ["Adverse effect 1","Postural hypotension"],
      ["Adverse effect 2","First-dose effect, particularly with prazosin and doxazosin"],
      ["Adverse effect 3","Headache"],
      ["Adverse effect 4","Nasal congestion"]
    ], fromFig:"m24-f17"}
  ]},
  {id:"s19", title:"XIX. The First-Dose Effect", blocks:[
    {t:"flow", style:"vertical", nodes:[
      {t:"Alpha-1 blockade", sub:"Decreased vasoconstriction"},
      {t:"Vasodilation", sub:"Resistance and venous tone both fall"},
      {t:"Blood pressure falls markedly", sub:"Especially upon standing"},
      {t:"Orthostatic hypotension", sub:"Dizziness or fainting; associated with prazosin and doxazosin, particularly when the starting dose is too high"}
    ]},
    {t:"table", title:"How to minimize the first-dose effect", head:["Measure","Why it works"], rows:[
      ["Start with a low dose","Limits the size of the first fall in pressure"],
      ["Take the first dose at bedtime","The patient is already lying down when the drop occurs"],
      ["Rise slowly when getting out of bed or standing up","Gives the remaining reflexes time to act"],
      ["Gradually increase the dose until the desired therapeutic effect is achieved","Allows the vasculature to adapt between increments"]
    ]}
  ]},
  {id:"s20", title:"XX. Vascular Smooth Muscle: the Four Mechanisms", blocks:[
    {t:"figure", slot:"m24-f18", cap:"Figure No. 18 Drugs used in Hypertension"},
    {t:"key", label:"The physics behind every vasodilator", items:[
      "Drugs acting on vascular smooth muscle lower blood pressure by causing vasodilation.",
      "Mean arterial pressure is approximately cardiac output times peripheral vascular resistance.",
      "**Peripheral resistance depends mainly on arteriolar radius.**",
      "Vasodilation gives an increased arteriolar radius, which gives a decreased PVR, which gives a decreased blood pressure.",
      "**Main antihypertensive effect: decreased peripheral vascular resistance.**"
    ]},
    {t:"table", title:"Classification according to the mechanism of vasodilation", head:["Mechanism","Drugs"], rows:[
      ["Reduction of calcium influx via L-type channels","Nifedipine, amlodipine, felodipine, nicardipine, isradipine, nitrendipine, lacidipine, verapamil, diltiazem"],
      ["Release of nitric oxide from drug or vascular endothelium","Nitroprusside, hydralazine, and nitroglycerin"],
      ["Hyperpolarization of vascular smooth muscle through opening of potassium channels","Minoxidil sulfate, diazoxide"],
      ["Dopamine agonist","Fenoldopam"]
    ], fromFig:"m24-f18"},
    {t:"note", tone:"teal", title:"Recall box from the trans", text:"Sympatholytics lower blood pressure by reducing sympathetic activity, and their main effect depends on the drug class. According to Doc, the main effect of sympatholytics is to lower blood pressure by decreasing the cardiac output; however, upon checking Katzung, it is said that a decrease in cardiac output is NOT the main mechanism of every sympatholytic. Alpha-1 blockers lower blood pressure mainly by decreasing peripheral vascular resistance through vasodilation, and their compensatory response is sodium and water retention, which may reduce the antihypertensive effect. Centrally acting sympatholytics reduce sympathetic outflow from the central nervous system, and their adverse effect may be sedation."}
  ]},
  {id:"s21", title:"XXI. Compensatory Responses to Vasodilators", blocks:[
    {t:"figure", slot:"m24-fcomp", cap:"Figure No. [unnumbered in the trans] Compensatory Responses to Vasodilators"},
    {t:"prose", text:"Vasodilators decrease systemic vascular resistance, which decreases blood pressure. This triggers compensatory baroreceptor-mediated sympathetic activation and renin angiotensin aldosterone system activation."},
    {t:"table", title:"The two compensations, fast and slow", head:["Timescale","Loop","Steps","Net effect"], rows:[
      ["Rapid","Baroreceptor reflex","Decreased blood pressure gives decreased baroreceptor firing, giving increased sympathetic outflow. Beta-1 stimulation increases heart rate and contractility, raising cardiac output. Alpha-1 stimulation causes vasoconstriction, raising vascular resistance","Opposes the fall in blood pressure"],
      ["More sustained","RAAS","Increased renin gives increased angiotensin II, giving vasoconstriction and increased aldosterone. Aldosterone increases renal sodium retention, so water retention, so increased blood volume","Fluid retention, which may cause edema"]
    ]},
    {t:"table", title:"What to add, and why", head:["Problem","Added drug"], rows:[
      ["Excessive blood pressure reduction, that is hypotension","Reduce the vasodilator dose"],
      ["Reflex tachycardia","A beta blocker controls reflex tachycardia"],
      ["Sodium and water retention","A diuretic controls sodium and water retention"]
    ]},
    {t:"note", tone:"orange", title:"The chain in one line", text:"Vasodilators lower PVR, which lowers blood pressure, which gives compensatory reflex tachycardia plus sodium and water retention, which gives edema. This single chain explains why hydralazine, minoxidil and nitroprusside are almost never used alone."}
  ]},
  {id:"s22", title:"XXII. Calcium Channel Blockers: Nifedipine", blocks:[
    {t:"figure", slot:"m24-f19", cap:"Figure No. 19 Drug Used in Hypertension"},
    {t:"key", label:"Why short-acting nifedipine is a problem", items:[
      "Short-acting dihydropyridines such as nifedipine can cause rapid hypotension and so reflex tachycardia, which is why short-acting forms are not recommended for long-term hypertension management.",
      "Short-acting nifedipine causes a rapid fall in peripheral vascular resistance and blood pressure. The rapid blood pressure reduction activates the baroreceptor reflex, producing sympathetic activation and reflex tachycardia.",
      "The concern is therefore the rapid onset and rapid blood pressure reduction, and the resulting compensatory cardiovascular responses."
    ]}
  ]},
  {id:"s23", title:"XXIII. Amlodipine, Felodipine and the DHP Adverse Effects", blocks:[
    {t:"key", label:"Why long-acting dihydropyridines are preferred", items:[
      "**Long-acting DHPs are PREFERRED.**",
      "They provide more sustained vasodilation and blood pressure reduction, avoiding the abrupt blood pressure changes associated with short-acting preparations.",
      "Extended-release nifedipine is the formulation used for hypertension.",
      "**Examples: amlodipine and felodipine.**"
    ]},
    {t:"table", title:"Adverse effects of the long-acting dihydropyridines", head:["Effect","Mechanism or note"], rows:[
      ["Peripheral edema, very characteristic","Due to arteriolar dilation, increasing capillary hydrostatic pressure; the trans calls it bipedal edema"],
      ["Headache","From cerebral vasodilation"],
      ["Flushing","From cutaneous vasodilation"],
      ["Dizziness","From the fall in pressure"],
      ["Palpitations and reflex tachycardia","Generally less prominent with long-acting preparations than with short-acting nifedipine"],
      ["Gingival hyperplasia","Can occur with chronic calcium channel blocker use"]
    ]},
    {t:"note", tone:"violet", title:"Lacidipine", text:"Lacidipine is a long-acting dihydropyridine; peripheral edema can occur, but it may be less prominent compared with some other dihydropyridine calcium channel blockers."},
    {t:"figure", slot:"m24-f28", cap:"Figure No. 28 CCB Induced Pedal Edema"},
    {t:"table", title:"The mechanism of calcium channel blocker pedal edema, typed out from Figure No. 28", head:["Step","What happens"], rows:[
      ["1","Amlodipine dilates ONLY arterioles, and not the venules"],
      ["2","Increased capillary pressure and capillary permeability"],
      ["3","Expulsion of fluid into the surrounding tissue"],
      ["4","Pedal edema"]
    ], fromFig:"m24-f28"}
  ]},
  {id:"s24", title:"XXIV. Verapamil, Diltiazem and DHP versus Non-DHP", blocks:[
    {t:"key", label:"The non-dihydropyridine calcium channel blockers", items:[
      "They are particularly useful when you want to reduce myocardial oxygen demand and workload, such as in angina.",
      "Reduced calcium entry gives reduced contractility and reduced heart rate, which lowers cardiac work and oxygen demand.",
      "Because cardiac output equals heart rate times stroke volume, if these drugs significantly decrease heart rate and contractility, cardiac output can decrease.",
      "The main purpose is not simply to reduce workload to reduce cardiac output: the reduction in workload and oxygen demand is particularly important in angina, while the reduction in cardiac output contributes to their blood pressure lowering effect."
    ]},
    {t:"table", title:"DHP versus non-DHP effect on blood pressure", head:["Group","Drugs","Where it acts","Chain to lower blood pressure"], rows:[
      ["Dihydropyridines","Amlodipine, nifedipine","Mainly on vascular smooth muscle","Arteriolar vasodilation, so lowered PVR, so lowered blood pressure"],
      ["Non-dihydropyridines","Verapamil and diltiazem","More on the heart","Lowered heart rate and contractility, so lowered cardiac output, so lowered blood pressure"]
    ]},
    {t:"figure", slot:"m24-f20", cap:"Figure No. 20 Calcium Channel Blockers"},
    {t:"table", title:"The comparison table typed out from Figure No. 20", head:["Compare by","Dihydropyridines","Diltiazem","Verapamil"], rows:[
      ["Vascular selectivity","Most","Intermediate","Least"],
      ["Cardiac depression","Least","Intermediate","Greatest"],
      ["Reflex response","Sympathetic activation","No reflex tachycardia","No reflex tachycardia"],
      ["Primary site","Blood vessels","Blood vessels and heart","Blood vessels and heart"],
      ["Memory line","DHP equals vessels","Diltiazem equals middle","Verapamil equals heart"],
      ["IV options named in the figure","Nicardipine, clevidipine, diltiazem, verapamil","","" ]
    ], fromFig:"m24-f20"},
    {t:"note", tone:"red", title:"{MK} Precautions with verapamil and diltiazem", text:"They inhibit CYP3A4 and P-glycoprotein, so they can increase levels and toxicity of drugs such as digoxin and other CYP3A4 substrates. CYP3A4 inducers like rifampin, carbamazepine and phenytoin can decrease their effect."}
  ]},
  {id:"s25", title:"XXV. Nitroprusside", blocks:[
    {t:"figure", slot:"m24-f21", cap:"Figure No. 21 Nitroprusside"},
    {t:"key", label:"Mechanism", items:[
      "Nitric oxide activates soluble guanylyl cyclase in vascular smooth muscle, increasing cGMP, which promotes smooth muscle relaxation and vasodilation, thereby decreasing peripheral vascular resistance and blood pressure.",
      "The two nitric oxide mediated vasodilator drugs to focus on are nitroprusside and nitroglycerin.",
      "All of the vasodilators would dilate the artery; ONLY NITROPRUSSIDE would dilate BOTH the arteries and the veins.",
      "**Nitroprusside is sensitive to light.**"
    ]},
    {t:"table", title:"Same compensatory responses as other vasodilators", head:["Timescale","Chain"], rows:[
      ["Rapid","Lowered blood pressure gives the baroreceptor reflex, raising sympathetic activity, giving reflex tachycardia"],
      ["Long-term","Lowered blood pressure gives RAAS activation, raising aldosterone, giving sodium and water retention and renal fluid retention"]
    ]},
    {t:"table", title:"The toxic metabolites", head:["Metabolite","Problem","Treatment"], rows:[
      ["Cyanide","The major toxicity; can cause cyanide poisoning, especially with prolonged or high-dose infusion","Sodium thiosulfate provides a sulfur donor that helps convert cyanide into the less toxic thiocyanate. Hydroxocobalamin binds cyanide to form cyanocobalamin, which is nontoxic"],
      ["Thiocyanate","Forms from cyanide metabolism and can accumulate with prolonged use, especially in renal impairment","Stop the infusion; consider dialysis in renal impairment"]
    ]},
    {t:"checks", title:"The CHAMaD mnemonic for nitroprusside adverse effects", items:[
      {k:"C", v:"Cyanide accumulation and toxicity"},
      {k:"H", v:"Hypotension, excessive"},
      {k:"A", v:"Arrhythmias"},
      {k:"Ma", v:"Metabolic acidosis"},
      {k:"D", v:"Death"}
    ]}
  ]},
  {id:"s26", title:"XXVI. Hydralazine", blocks:[
    {t:"key", label:"What hydralazine is for", items:[
      "Hydralazine is used as an antihypertensive, mainly for severe hypertension and hypertension in pregnancy.",
      "It produces arteriolar vasodilation, lowering PVR and so lowering blood pressure.",
      "Plasma half-life: about `1` hour according to Goodman, or `1.5` to `3` hours according to Katzung.",
      "Peak hypotensive effect: `30` to `120` minutes after oral administration.",
      "Duration of hypotensive effect: up to about `12` hours according to Goodman.",
      "This longer effect despite the short half-life may be due to binding to vascular tissue."
    ]},
    {t:"table", title:"Adverse effects of hydralazine", head:["Effect","Note"], rows:[
      ["Sweating","Part of the sympathetic compensatory response"],
      ["Headache","From vasodilation"],
      ["Anorexia","A general systemic effect"],
      ["Palpitations","Reflex tachycardia"],
      ["Flushing","From cutaneous vasodilation"],
      ["Ischemic arrhythmias","From the raised cardiac work on a compromised coronary supply"],
      ["Lupus-like syndrome","The classic answer in a case of a positive antinuclear antibody on an antihypertensive"]
    ]},
    {t:"table", title:"Table No. 3 Nitroprusside versus Hydralazine, from Goodman", head:["Drug","Onset","Effect duration"], rows:[
      ["Nitroprusside","About `30` seconds","Disappears within about `3` minutes after stopping the infusion"],
      ["Hydralazine","`30` to `120` minutes to peak","Up to about `12` hours"]
    ]}
  ]},
  {id:"s27", title:"XXVII. Potassium Channel Openers: Minoxidil and Diazoxide", blocks:[
    {t:"table", title:"Minoxidil sulfate", head:["Point","Detail"], rows:[
      ["Route","It is an orally available vasodilator"],
      ["Effect","Lowered PVR"],
      ["Mechanism","The effect results from the opening of potassium channels in smooth muscle membranes by minoxidil sulfate"],
      ["Why that lowers tone","Increased potassium permeability stabilizes the membrane at its resting potential and makes contraction less likely"],
      ["When it is used","Not commonly used as an antihypertensive, but is given when drugs such as hydralazine have been maximized and the condition does not normalize {OT}"],
      ["Adverse effect","Hypertrichosis {OT}"],
      ["Most common use","Hair regrowth"]
    ]},
    {t:"table", title:"Diazoxide", head:["Point","Detail"], rows:[
      ["Effect","Lowered PVR"],
      ["What it is","An effective and relatively long acting parenterally administered arteriolar dilator that is occasionally used to treat hypertensive emergencies"],
      ["Why it fell out of use","It would cause severe hypotension, which is why it is not commonly used in managing hypertension, because of the rapid vasodilation"],
      ["Its main indication now","To treat hypoglycemia secondary to insulinoma, since it also inhibits the release of insulin; it would increase the blood sugar level"]
    ]}
  ]},
  {id:"s28", title:"XXVIII. Dopamine 1 Agonist: Fenoldopam", blocks:[
    {t:"key", label:"Fenoldopam", items:[
      "A peripheral arteriolar dilator used for hypertensive emergencies and postoperative hypertension.",
      "It acts primarily as an agonist of dopamine D1 receptors, resulting in dilation of peripheral arteries and natriuresis.",
      "It increases intraocular pressure, so it is avoided in patients with glaucoma."
    ]},
    {t:"note", tone:"orange", title:"The lecturer's memory line", text:"Fenoldopam, DOPA, Avoided in Glaucoma."}
  ]},
  {id:"s29", title:"XXIX. Diuretics in Hypertension", blocks:[
    {t:"figure", slot:"m24-f22", cap:"Figure No. 22 Drugs that have an Effect on the Kidneys"},
    {t:"key", label:"How a diuretic lowers blood pressure, and how that changes over time", items:[
      "It reduces blood pressure by initially reducing the cardiac output, since blood volume is also reduced {OT}.",
      "After `6` to `8` weeks, cardiac output returns to normal.",
      "Diuretics cause a decreased blood pressure by decreasing cardiac output. After a while, the main mechanism of diuretics becomes decreased peripheral vascular resistance {OT}.",
      "The most common adverse effect of diuretics is hyponatremia: sodium is responsible for vessel activity, and with less sodium the vessel activity diminishes, causing a decrease in the peripheral vascular resistance {OT}."
    ]},
    {t:"table", title:"Recall box: which diuretics are used, and which is not", head:["Question","Answer"], rows:[
      ["Which diuretics are used for hypertension?","Thiazides, loop diuretics and potassium-sparing diuretics"],
      ["Why are carbonic anhydrase inhibitors not used in hypertension?","Because sodium can still be reabsorbed in other parts of the kidney, so its efficacy as a diuretic diminishes"]
    ]}
  ]},
  {id:"s30", title:"XXX. Thiazides for Hypertension", blocks:[
    {t:"figure", slot:"m24-f23", cap:"Figure No. 23 Thiazide Diuretics"},
    {t:"key", label:"The thiazide facts as this module states them", items:[
      "The effect is on the DCT, inhibiting NCC.",
      "**Indication aside from hypertension: idiopathic hypercalciuria.**",
      'Adverse effects: the **"hyperGLUC"** mnemonic, for **hyperglycemia, hyperlipidemia, hyperuricemia giving gout, and hypercalcemia.**',
      "Thiazides lower both cardiac output and peripheral vascular resistance.",
      "Initially they decrease cardiac output because of sodium loss: sodium is not reabsorbed, it is excreted together with water, reducing blood volume and so decreasing cardiac output. However, because of the increase in sodium loss, the peripheral vascular resistance also decreases."
    ]},
    {t:"table", title:"Thiazide versus loop diuretic in hypertension", head:["Question","Answer"], rows:[
      ["Why is a thiazide preferred over a loop diuretic?","Thiazides provide longer-lasting blood pressure reduction; they are better for chronic and maintenance treatment of uncomplicated hypertension; loop diuretics have a shorter duration of action and are less effective for routine hypertension"],
      ["When are loop diuretics preferred?","Hypertension with significant edema or volume overload; pulmonary edema or congestion; heart failure with edema; renal insufficiency with fluid overload"],
      ["Which thiazide is preferred, and why?","Chlorthalidone, because it has a long half-life giving a prolonged duration of action and long-lasting blood pressure control"],
      ["What happens at low GFR?","Thiazide efficacy is reduced when GFR is under `30` mL per minute per 1.73 square metres. The exception is the thiazide-like drugs such as indapamide, which may still be effective at low GFR. If significant diuresis is needed in renal failure or low GFR, loop diuretics are preferred"]
    ]},
    {t:"table", title:"The thiazide chain, typed out from Figure No. 23", head:["Step","What happens"], rows:[
      ["1","Thiazide diuretics are given"],
      ["2","Sodium and water retention falls"],
      ["3","Blood volume falls"],
      ["4","Peripheral resistance and cardiac output both fall"],
      ["5","Blood pressure decreases"]
    ], fromFig:"m24-f23"}
  ]},
  {id:"s31", title:"XXXI. Potassium-Sparing Diuretics for Hypertension", blocks:[
    {t:"prose", text:"Potassium-sparing diuretics are only indicated for resistant hypertension, or in cases with hyperaldosteronemia. Everywhere else in hypertension they are an add-on rather than a first choice, which is why Table No. 11 lists hyperkalemia and a serum creatinine over `2.5` mg per dL in men, or over `2.0` mg per dL in women, as compelling contraindications to a mineralocorticoid receptor antagonist."}
  ]},
  {id:"s32", title:"XXXII. RAAS: the Drug Classes", blocks:[
    {t:"key", label:"The goal", items:[
      "The main goal of RAAS-targeting drugs in hypertension is to inhibit RAAS activity.",
      "This helps decrease vasoconstriction and decrease sodium and water retention, so blood pressure falls."
    ]},
    {t:"table", title:"The main drug classes, by suffix", head:["Class","Suffix","Examples"], rows:[
      ["ACE inhibitors","-pril","Captopril, the prototype drug; lisinopril; moexipril"],
      ["Angiotensin receptor blockers","-tan, usually written -sartan","Losartan, the prototype drug; valsartan; telmisartan"],
      ["Renin antagonists","-kiren","Aliskiren, the prototype drug"],
      ["Aldosterone receptor antagonists","-one","Spironolactone, the prototype drug; eplerenone"],
      ["Beta blockers acting on beta-1","-olol","Metoprolol. Beta blockers block beta-1 receptors in the kidney, lowering renin release, lowering RAAS activity, lowering blood pressure"],
      ["Brain aminopeptidase inhibitors","None established","Firibastat, briefly mentioned in Katzung 16th edition. It causes decreased formation of angiotensin III in the brain, lowering sympathetic activity and blood pressure"]
    ]}
  ]},
  {id:"s33", title:"XXXIII. ACE Inhibitors and ARBs: Mechanism", blocks:[
    {t:"figure", slot:"m24-f24", cap:"Figure No. 24 Mechanism of ACE Inhibitors and ARBs"},
    {t:"key", label:"The pathway, step by step", items:[
      "Renin release is stimulated by beta-1 adrenergic receptors, by decreased sodium delivery detected by the macula densa, and by hypotension.",
      "**Renin converts angiotensinogen to angiotensin I.**",
      "Angiotensin converting enzyme converts angiotensin I to angiotensin II.",
      "Angiotensin II causes vasoconstriction, raising peripheral vascular resistance and so raising blood pressure.",
      "Angiotensin II also stimulates aldosterone secretion, raising sodium and water retention, raising blood volume and so blood pressure.",
      "ACE inhibitors reduce conversion of angiotensin I to angiotensin II, lowering vasoconstriction and aldosterone secretion, lowering blood pressure."
    ]},
    {t:"table", title:"The bradykinin arm, which is where ACE inhibitors and ARBs part company", head:["Step","ACE inhibitor","ARB"], rows:[
      ["Effect on bradykinin","Another effect of ACE is to break down bradykinin, so an ACE inhibitor reduces bradykinin degradation, raising bradykinin","No effect on the conversion or metabolism of bradykinin"],
      ["What bradykinin does","Bradykinin raises nitric oxide and prostaglandin synthesis, giving vasodilation, lowering peripheral resistance and so blood pressure","Not applicable"],
      ["The cost","Increased bradykinin causes dry cough, the common adverse effect of ACE inhibitors","Less cough, because the receptor is blocked directly and bradykinin is untouched"],
      ["The site of block","The enzyme that makes angiotensin II","The angiotensin II type 1 receptor itself"]
    ]},
    {t:"case", label:"Question", prompt:"If you have a diabetic, hypertensive patient who was given antihypertensive medication and after taking it complained of cough, what was the drug given, and how would you relieve the cough?", answer:"An ACE inhibitor was given. Shift to an ARB.", why:"The cough is bradykinin-mediated and ACE inhibitors prevent bradykinin breakdown. Note that the efficacy of both ACE inhibitors and ARBs is the same, so nothing is lost by switching. Figure No. 24 also shows where aliskiren, the renin antagonist, and spironolactone, the aldosterone antagonist, block the same pathway."}
  ]},
  {id:"s34", title:"XXXIV. Major Physiologic Effects of Angiotensin II", blocks:[
    {t:"figure", slot:"m24-f25", cap:"Figure No. 25 Major Physiologic Effects of Angiotensin II"},
    {t:"prose", text:"The effects of angiotensin II branch into three pathways: peripheral resistance, renal function and cardiovascular structure {BK}."},
    {t:"table", title:"The three branches", head:["Branch","Effects","Result"], rows:[
      ["Peripheral resistance","Vasoconstriction; endothelial dysfunction with reduced nitric oxide production; increased peripheral norepinephrine neurotransmission, with increased norepinephrine release and decreased reuptake; increased sympathetic discharge and increased catecholamine release from chromaffin cells such as the adrenal medulla","Acute pressor response"],
      ["Renal function","Increased sodium reabsorption in the proximal tubule; increased aldosterone release from the adrenal cortex, giving increased sodium reabsorption and potassium excretion in distal nephrons; altered renal hemodynamics with renal vasoconstriction, increased norepinephrine signaling and increased renal sympathetic tone; decreased renin release; increased renal inflammation and fibrosis","Delayed pressor response"],
      ["Cardiovascular structure","Non-hemodynamic effects: increased growth and inflammatory factor production in cardiomyocytes, smooth muscle cells and endothelial cells; increased structural proteins such as myosin; increased inflammatory cell adhesion to endothelial cells; increased extracellular matrix protein production, especially by fibroblasts transforming to myofibroblasts; angiogenesis with increased proliferation of smooth muscle cells, fibroblasts and endothelial cells. Hemodynamic effects: increased cardiac afterload and increased vascular wall tension and tone","Cardiac and vascular remodeling"]
    ]},
    {t:"note", tone:"violet", title:"Why the third branch matters clinically", text:"The first two branches explain why angiotensin II raises blood pressure now and over the next days. The third explains why ACE inhibitors and ARBs improve outcomes in heart failure and chronic kidney disease even beyond the pressure they remove: they interrupt the remodeling that angiotensin II drives in the heart, vessels and kidney."}
  ]},
  {id:"s35", title:"XXXV. Effects of ACE Inhibitors", blocks:[
    {t:"figure", slot:"m24-f26", cap:"Figure No. 26 Effects of ACE Inhibitors"},
    {t:"table", title:"The normal pathway and where the drug acts", head:["Step","Detail"], rows:[
      ["Normal RAS pathway","Angiotensinogen, an alpha-2 globulin in blood, is converted by renin from the kidney into angiotensin I, which is inactive. ACE normally converts angiotensin I into angiotensin II, which is active and raises blood pressure"],
      ["Where ACE inhibitors act","ACE inhibitors block ACE, shown as the red minus sign on the diagram. The result is decreased angiotensin II"]
    ]},
    {t:"table", title:"The four effects that lower blood pressure", head:["Effect","Why"], rows:[
      ["Decreased output of the sympathetic nervous system","Less angiotensin II means less sympathetic stimulation, so less norepinephrine release and less vasoconstriction"],
      ["Increased vasodilation of vascular smooth muscle","Loss of angiotensin II's constricting effect lowers peripheral resistance"],
      ["Decreased retention of sodium and water","Decreased angiotensin II leads to decreased aldosterone production, so less sodium and water retention and lower blood volume"],
      ["Increased levels of bradykinin","ACE inhibitors inhibit bradykinin degradation, and bradykinin is a vasodilator, which adds to the blood pressure lowering effect"],
      ["Outcome","All four effects converge into decreased blood pressure"]
    ]},
    {t:"table", title:"Table No. 4 Effects of ACE inhibitors, with ACE as the mnemonic", head:["Letter","Effects"], rows:[
      ["A","Lowered angiotensin II, so lowered PVR. Lowered aldosterone, so lowered sodium and water reabsorption, so lowered stroke volume. Lowered ADH, so lowered water reabsorption, so lowered stroke volume. Lowered adrenal medulla stimulation, so lowered catecholamines, so lowered blood pressure"],
      ["C","Lowered constriction"],
      ["E","Lowered endovascular volume, so lowered sodium and water reabsorption"]
    ]},
    {t:"note", tone:"orange", title:"{MK} Why ACE inhibitors do not cause reflex tachycardia", text:"ACE inhibitors, even though they have effects on the peripheral resistance, would NOT cause reflex tachycardia, because of the downregulation of the baroreceptor. As a review, vasodilators can cause reflex tachycardia; ACE inhibitors behave differently, and Table No. 9 accordingly lists their compensatory response as minimal."}
  ]},
  {id:"s36", title:"XXXVI. ACE Inhibitors: Indications, Adverse Effects and Pharmacokinetics", blocks:[
    {t:"table", title:"Indications of ACE inhibitors", head:["Indication","Why"], rows:[
      ["Hypertension","The primary indication"],
      ["Patients with chronic kidney disease","Renal protection beyond pressure reduction"],
      ["Diabetic patients; first line for diabetes","They lower intraglomerular pressure and proteinuria and retard the progression of renal insufficiency"],
      ["Heart failure","They lower cardiac preload and afterload, so lowering cardiac workload and oxygen demand"],
      ["Myocardial infarction","Limits remodeling after infarction"]
    ]},
    {t:"checks", title:"CAPTOPRIL: the adverse effects and contraindications of ACE inhibitors", items:[
      {k:"C", v:"Cough, bradykinin mediated"},
      {k:"A", v:"Angioedema, bradykinin mediated"},
      {k:"P", v:"Pregnancy problem: teratogenic when given in the second or third trimester, with oliguria, anuria and renal problems in the fetus"},
      {k:"T", v:"Taste changes"},
      {k:"O", v:"Others, such as rash, fatigue and drug fever"},
      {k:"P", v:"Proteinuria, which may be aggravated if there is bilateral renal artery stenosis"},
      {k:"R", v:"Renal insufficiency"},
      {k:"I", v:"Increased potassium: potassium is not secreted because aldosterone is not stimulated, which would aggravate hyperkalemia"},
      {k:"L", v:"Low blood pressure"}
    ]},
    {t:"note", tone:"red", title:"The combination rule {OT}", text:"ACE inhibitors, ARBs, beta blockers and aliskiren should not be given concomitantly, because each of them suppresses the same axis and the hyperkalemia and renal risk become additive."},
    {t:"table", title:"Table No. 5 Pharmacokinetics of ACE inhibitors", head:["Drug","Half life","Needs hepatic conversion to an active metabolite","Kidney elimination"], rows:[
      ["Captopril","`2.2` hours","No","Yes"],
      ["Lisinopril","`12` hours","No","Yes"],
      ["Enalapril, twice daily","`11` to `12` hours","Yes","Yes"],
      ["Benazepril","`0.62` hours","Yes","Yes"],
      ["Perindopril","Not given in the table","Yes","Yes"],
      ["Quinapril, written Quinaril in the trans","Not given in the table","Yes","Yes"],
      ["Ramipril, twice daily","Not given in the table","Yes","Yes"],
      ["Trandolapril","Not given in the table","Yes","Yes"],
      ["Fosinopril","Not given in the table","Yes","No"],
      ["Moexipril","Not given in the table","Yes","No"]
    ]},
    {t:"key", label:"How to read Table No. 5 clinically", items:[
      "All of the listed drugs would have hepatic metabolites, EXCEPT captopril and lisinopril.",
      "These two drugs would be the drug of choice for liver insufficiency patients in need of an ACE inhibitor.",
      "Captopril is not indicated for hypertension itself. Instead, what are more commonly used are enalapril and lisinopril, because of their longer half-life.",
      "That is to account for patient compliance: giving drugs with a longer half-life would require a lesser amount of dosing per day."
    ]}
  ]},
  {id:"s37", title:"XXXVII. Angiotensin Receptor Blocking Agents", blocks:[
    {t:"key", label:"What an ARB does", items:[
      "They directly block the receptor where angiotensin would bind.",
      "They have no effect on the conversion or metabolism of bradykinin, so there is less coughing.",
      "Since RAAS is blocked, there would be a similar effect to an ACE inhibitor: decreased cardiac output, and decreased PVR, which is the main mechanism.",
      "The efficacy of ACE inhibitors and ARBs is almost the same; they only differ in the adverse effects."
    ]},
    {t:"table", title:"The ARB drugs and their particular uses", head:["Drug","Note from the trans"], rows:[
      ["Azilsartan","One of the two with higher oral bioavailability"],
      ["Candesartan","For heart failure"],
      ["Eprosartan","Listed without a special indication"],
      ["Irbesartan, written Ibesartan in the trans","For diabetes mellitus; also one of the two with higher oral bioavailability"],
      ["Losartan","Stroke prophylaxis and diabetes mellitus; the prototype"],
      ["Olmesartan","Does not require dosage adjustment in either renal or biliary insufficiency"],
      ["Telmisartan","Clearance affected by hepatic and not by renal insufficiency"],
      ["Valsartan","Listed without a special indication"]
    ]},
    {t:"table", title:"Notes from Batch 2028 on the ARBs {OT}", head:["Point","Detail"], rows:[
      ["Bioavailability","Oral bioavailability of these drugs is low, except for azilsartan and irbesartan"],
      ["Clearance","Plasma clearance is unaffected by either renal or mild to moderate hepatic insufficiency, except for azilsartan and irbesartan"],
      ["Protein binding","All are highly protein bound"],
      ["Hepatic clearance","Losartan and telmisartan clearance is affected by hepatic and not by renal insufficiency"],
      ["No adjustment needed","Olmesartan does not require dosage adjustment in either renal or biliary insufficiency"],
      ["Why they can beat an ACE inhibitor","They are preferable to an ACE inhibitor in reducing the risk of renal failure in a diabetic patient with albuminuria"],
      ["The pharmacological argument","They have the potential for more complete inhibition of angiotensin action compared with ACE inhibitors, because there are other enzymes that can generate angiotensin aside from ACE"]
    ]},
    {t:"table", title:"Therapeutic uses and contraindications shared by ACE inhibitors and ARBs", head:["Heading","Detail"], rows:[
      ["Therapeutic use","Hypertension; heart failure; diabetic nephropathy"],
      ["Contraindicated","Pregnancy, because they are teratogenic; angioneurotic edema; hyperkalemia; bilateral renal artery stenosis"]
    ]}
  ]},
  {id:"s38", title:"XXXVIII. Table No. 8 Hemodynamic Effects of Long-Term Administration", blocks:[
    {t:"figure", slot:"m24-t8", cap:"Table No. 8 Hemodynamic Effects of Long-term Administration of Antihypertensive Agents"},
    {t:"table", title:"Table No. 8, typed out from the image", head:["Drug class","Heart rate","Cardiac output","Total peripheral resistance","Plasma volume","Plasma renin activity"], rows:[
      ["ACE inhibitors","Unchanged","Unchanged","Decreased","Unchanged","Increased"],
      ["AT1 receptor blockers","Unchanged","Unchanged","Decreased","Unchanged","Increased"],
      ["Renin inhibitor","Unchanged","Unchanged","Decreased","Unchanged","Decreased, but renin itself increased"],
      ["Calcium channel blockers","Decreased or increased","Decreased or increased","Decreased","Decreased or no change","Decreased or no change"],
      ["Diuretics","Unchanged","Unchanged","Decreased","Decreased or no change","Increased"],
      ["Sympatholytics, centrally acting","Decreased or no change","Decreased or no change","Decreased","Increased or no change","Decreased or no change"],
      ["Sympatholytics, alpha-1 blockers","Increased or no change","Increased or no change","Decreased","Increased or no change","Unchanged"],
      ["Beta blockers without intrinsic sympathomimetic activity","Decreased","Decreased","Decreased or no change","Increased or no change","Decreased"],
      ["Beta blockers with intrinsic sympathomimetic activity","Decreased or increased","Unchanged","Decreased","Increased or no change","Decreased or no change"],
      ["Arteriolar vasodilators","Increased","Increased","Decreased","Increased","Increased"]
    ], fromFig:"m24-t8"},
    {t:"note", tone:"violet", title:"The table's own footnote on intrinsic sympathomimetic activity", text:"During rest, intrinsic sympathomimetic activity may increase resting heart rate; during exercise, beta adrenergic antagonism predominates, attenuating heart rate acceleration by norepinephrine. The profile has long-term adverse effects on the cardiovascular system, making these beta blockers with intrinsic sympathomimetic activity obsolete."},
    {t:"note", tone:"orange", title:"{MK} The one row that is different from all the others", text:"Every row in this table shows a fall in total peripheral resistance, which is the common endpoint of all antihypertensive treatment. The arteriolar vasodilator row is the only one where heart rate, cardiac output, plasma volume AND renin all rise: that single row is the compensatory response in numerical form, and it is the reason a vasodilator is almost never given alone."}
  ]},
  {id:"s39", title:"XXXIX. Table No. 9 Compensatory Responses to Antihypertensive Drugs", blocks:[
    {t:"figure", slot:"m24-t9", cap:"Table No. 9 Compensatory Responses to Antihypertensive Drugs"},
    {t:"table", title:"Table No. 9, typed out from the image", head:["Class and drug","Compensatory responses"], rows:[
      ["Diuretics, that is thiazides and loop agents","Minimal"],
      ["Sympathoplegics, centrally acting: clonidine, methyldopa","Salt and water retention"],
      ["Sympathoplegics: ganglion blockers, obsolete","Salt and water retention"],
      ["Sympathoplegics: alpha-1 selective blockers","Salt and water retention, slight tachycardia"],
      ["Sympathoplegics: beta blockers","Minimal"],
      ["Vasodilators: hydralazine","Salt and water retention, moderate tachycardia"],
      ["Vasodilators: minoxidil","MARKED salt and water retention, marked tachycardia"],
      ["Vasodilators: nifedipine and the other calcium channel blockers","Minor salt and water retention"],
      ["Vasodilators: nitroprusside","Salt and water retention"],
      ["Vasodilators: fenoldopam","Salt and water retention, tachycardia"],
      ["Angiotensin and renin antagonists: ACE inhibitors, ARBs, aliskiren","Minimal"]
    ], fromFig:"m24-t9"},
    {t:"note", tone:"teal", title:"How to read this table in one glance", text:"Three groups provoke MINIMAL compensation: the diuretics, the beta blockers and the RAAS drugs. Those three are exactly the classes that can be used alone for long-term control. Everything that provokes salt and water retention needs a diuretic beside it, and everything that provokes tachycardia needs a beta blocker beside it. Minoxidil, which provokes both in marked degree, needs both."}
  ]},
  {id:"s40", title:"XL. Table No. 10 Adverse Effects and Table No. 11 Contraindications", blocks:[
    {t:"figure", slot:"m24-t10", cap:"Table No. 10 Common Antihypertensive Drugs and their Adverse Effects"},
    {t:"table", title:"Table No. 10, typed out from the image", head:["Drug","Postural hypotension","Impotence","Other adverse effects"], rows:[
      ["Thiazide diuretics, for example bendroflumethiazide","Only in special circumstances","Common","Urinary frequency, gout, glucose intolerance, hypokalemia, hyponatremia"],
      ["ACE inhibitors, for example enalapril","Only in special circumstances","No","Cough, first-dose hypotension, teratogenicity, reversible renal dysfunction in the presence of renal artery stenosis"],
      ["AT1 antagonists, for example losartan","No","No","Teratogenicity, reversible renal dysfunction in the presence of renal artery stenosis"],
      ["Calcium antagonists, for example nifedipine","No","Only in special circumstances","Ankle oedema"],
      ["Beta-adrenoceptor antagonists, for example metoprolol","No","Yes","Bronchospasm, fatigue, cold hands and feet, bradycardia"],
      ["Alpha-1 adrenoceptor antagonists, for example doxazosin","Common","No","First-dose hypotension"]
    ], fromFig:"m24-t10"},
    {t:"note", tone:"violet", title:"The table's own footnote", text:"The plus or minus symbol indicates that the adverse effect occurs in special circumstances only. For example, postural hypotension occurs with a thiazide diuretic only if the patient is dehydrated for some other reason or is taking some additional drug."},
    {t:"figure", slot:"m24-t11", cap:"Table No. 11 Compelling and Possible Contraindications to Antihypertensive Drugs"},
    {t:"table", title:"Table No. 11, typed out from the image", head:["Drug class","Compelling contraindication","Possible contraindication or precaution"], rows:[
      ["ACE inhibitors","Pregnancy; angioneurotic edema; hyperkalemia; bilateral renal artery stenosis","Women with childbearing potential"],
      ["Angiotensin receptor blockers","Pregnancy; hyperkalemia; bilateral renal artery stenosis","Women with childbearing potential"],
      ["Calcium channel blockers, dihydropyridines","None listed","Tachycardia or arrhythmia; heart failure"],
      ["Calcium channel blockers, verapamil and diltiazem","AV block grade 2 to 3; severe left ventricular dysfunction; heart failure","Co-medication with CYP3A4 or P-glycoprotein dependent drugs, such as statins and digoxin"],
      ["Diuretics, thiazides","Gout","Metabolic syndrome; glucose intolerance; pregnancy; hypercalcemia; hypokalemia; erectile dysfunction"],
      ["Mineralocorticoid receptor antagonists","Hyperkalemia; serum creatinine over `2.5` mg per dL in men, over `2.0` mg per dL in women","Situations associated with higher risk of hyperkalemia, such as an ACE inhibitor, an ARB or diabetes"],
      ["Beta blockers","Asthma; AV block grade 2 to 3","Metabolic syndrome; glucose intolerance; athletes and physically active patients; chronic obstructive lung disease; psoriasis; depression"],
      ["Alpha blockers","Heart failure","None listed"],
      ["Central sympatholytic drugs","Depression; AV block grade 2 to 3","Erectile dysfunction; xerostomia"]
    ], fromFig:"m24-t11"},
    {t:"note", tone:"violet", title:"The table's own footnote on what possible means", text:"Possible contraindications and precautions noted in the third column are not formal contraindications, but rather patient characteristics that should be considered on an individual basis and that may mitigate against use of a class of drugs, for example metabolic syndrome and glucose intolerance for diuretics and beta blockers. Similarly, some patients with chronic obstructive lung disease can be treated with beta-1 blockers without deterioration of lung function, whereas other patients may experience significant bronchoconstriction with beta blockers."}
  ]},
  {id:"s41", title:"XLI. Outpatient Therapy of Hypertension", blocks:[
    {t:"table", title:"Table No. 6 Outpatient Therapy of Hypertension", head:["Nonpharmacologic","Pharmacologic"], rows:[
      ["Weight reduction even without sodium restriction; regular exercise","Thiazide diuretics; beta blockers; ACE inhibitors; angiotensin receptor blockers"]
    ]},
    {t:"key", label:"The practical rules", items:[
      "There has been concern that diuretics, by adversely affecting the serum lipid profile or impairing glucose tolerance, may add to the risk of coronary disease, thereby offsetting the benefit of blood pressure reduction {OT}.",
      "Based on the 2025 AHA guideline, the first-line drugs would still be ACE inhibitors, ARBs, thiazides and calcium channel blockers.",
      "If the blood pressure is at or above `140` over `90`, combination therapy with two drugs would be indicated.",
      "Make sure that the chosen combined drugs have different mechanisms."
    ]},
    {t:"note", tone:"teal", title:"Why different mechanisms", text:"Two drugs that attack the same term of the equation, or the same hormonal axis, add toxicity faster than they add effect, and they leave the untouched compensatory loop free to work against both. Pairing a RAAS drug with a diuretic or a calcium channel blocker blocks the fall in pressure AND its compensation at the same time."}
  ]},
  {id:"s42", title:"XLII. Hypertensive Crises", blocks:[
    {t:"figure", slot:"m24-f27", cap:"Figure No. 27 Hypertensive Crises"},
    {t:"key", label:"Hypertensive encephalopathy", items:[
      "Hypertensive encephalopathy is a classic feature of malignant hypertension.",
      "**Severe headache, mental confusion and apprehension.**",
      "Blurred vision, nausea and vomiting, and focal neurologic deficits are common.",
      "If untreated, the syndrome may progress over a period of `12` to `48` hours to convulsions, stupor, coma and even death."
    ]},
    {t:"table", title:"Management of hypertensive crisis", head:["Rule","Detail"], rows:[
      ["Gradual reduction","Lower blood pressure by about `25%` initially"],
      ["Target diastolic","Keep diastolic blood pressure above `100` to `110` mm Hg"],
      ["Risk of a rapid drop","Quick normalization can lead to brain injury due to decreased cerebral blood flow"]
    ]},
    {t:"table", title:"Table No. 7 Drugs Commonly Used for Hypertensive Emergencies", head:["Drug class","Drugs"], rows:[
      ["Calcium channel blockers","Nicardipine and clevidipine"],
      ["Nitric oxide vasodilators","Parenteral nitroprusside"],
      ["Adrenergic receptor antagonists","Phentolamine, esmolol and labetalol"],
      ["Dopamine agonist","Fenoldopam"]
    ]},
    {t:"table", title:"Urgency versus emergency, as Figure No. 27 sets it out", head:["Term","Definition in the figure"], rows:[
      ["Hypertensive urgency","Severely elevated blood pressure, at or above `180` over `120` mm Hg, WITHOUT target-organ damage"],
      ["Hypertensive emergency","Severe elevation of blood pressure with acute, ongoing target-organ damage"]
    ], fromFig:"m24-f27"},
    {t:"note", tone:"red", title:"Why the pressure is lowered only partly", text:"A chronically hypertensive brain has shifted its autoregulatory range upward. Bringing the pressure to a normal value removes perfusion that the shifted range now depends on, so the patient can infarct while the number on the monitor looks correct. That is the whole reason for the `25%` rule and the diastolic floor."}
  ]},
  {id:"s43", title:"XLIII. The Nine Cases", blocks:[
    {t:"case", label:"Introduction case", prompt:"A 32-year-old woman with hypertension wishes to become pregnant. Her physician informs her that she will have to switch to another antihypertensive drug. Which of the following drugs is absolutely contraindicated in pregnancy? A. Losartan. B. Methyldopa. C. Nifedipine. D. Propranolol.", answer:"A. Losartan.", why:"Losartan is an angiotensin II receptor blocker that is contraindicated during pregnancy because it can cause fetal harm, particularly by impairing fetal kidney development and reducing amniotic fluid, which may lead to serious fetal complications. Women who are planning to become pregnant should be switched to a suitable alternative under medical supervision, and methyldopa and labetalol are the named safe choices."},
    {t:"case", label:"Case 1", prompt:"A 58-year-old female reports that she recently stopped taking her blood pressure medications because of swelling in her feet that began shortly after she started treatment. Which is most likely to cause peripheral edema? Atenolol, a beta blocker. Amlodipine, a calcium channel blocker. Hydralazine, a vasodilator acting via nitric oxide. Prazosin, an alpha-1 blocker.", answer:"Amlodipine, the calcium channel blocker.", why:"Amlodipine is a dihydropyridine calcium channel blocker. It dilates only the arterioles and not the venules, which raises capillary hydrostatic pressure and permeability, expelling fluid into the surrounding tissue and producing pedal edema. This is the mechanism drawn in Figure No. 28."},
    {t:"case", label:"Case 2", prompt:"A 73-year-old man with a history of a recent change in his treatment for moderately severe hypertension is brought to the emergency department because of a fall at home. Which of the following drug groups is most likely to cause postural hypotension and thus an increased risk of falls? A. ACE inhibitors. B. Alpha-1 selective receptor blocker. C. Arteriolar dilators. D. Beta-1 selective receptor blockers.", answer:"B. Alpha-1 selective receptor blocker.", why:"Drug-induced postural or orthostatic hypotension is usually due to venous pooling or excessive diuresis and inadequate blood volume. Venous pooling is normally prevented by alpha-receptor activation in vascular smooth muscle; thus orthostatic hypotension is caused or exacerbated by an alpha-1 blocker such as prazosin {OT}."},
    {t:"case", label:"Case 3", prompt:"Which one of the following is the most appropriate drug to use for the patient described in parentheses? A. Captopril, for a 70-year-old woman with diabetic nephropathy. B. Losartan, for a 25-year-old pregnant woman. C. Nitroprusside, for a 40-year-old man with a blood pressure of 140 over 95. D. Propranolol, for a 50-year-old patient with asthma.", answer:"A. Captopril for the 70-year-old woman with diabetic nephropathy.", why:"Captopril is right because the woman is diabetic, and ACE inhibitors are first line in diabetes, lowering intraglomerular pressure and proteinuria. Not losartan, since that patient is pregnant {OT}. Not nitroprusside, since that is not a hypertensive emergency {OT}. Not propranolol, since the asthma would be exacerbated {OT}."},
    {t:"case", label:"Case 4", prompt:"A 45-year-old man has hypertension. A thiazide diuretic agent had been prescribed with continued elevated blood pressure. The inclusion of spironolactone to the thiazide diuretic is done to achieve which of the following? A. Reduce hyperuricemia. B. Reduce magnesium loss. C. Decrease the loss of sodium. D. Reduce potassium loss.", answer:"D. Reduce potassium loss.", why:"The thiazide will cause hypokalemia, and spironolactone was added to reduce potassium loss from the thiazide. Spironolactone also addresses the secondary aldosterone response that limits the thiazide's own effect."},
    {t:"case", label:"Case 5", prompt:"A 33-year-old man is diagnosed with essential hypertension. He is started on a blood pressure medication, and after 6 weeks he notes fatigue, rash over his face, joint aches and effusions. A serum antinuclear antibody test is positive. Which of the following is the most likely agent? A. Hydralazine. B. Propranolol. C. Thiazide diuretic. D. Nifedipine. E. Enalapril.", answer:"A. Hydralazine.", why:"The adverse effects of hydralazine are sweating, headache, anorexia, palpitations, flushing, ischemic arrhythmias and a lupus-like syndrome. A positive antinuclear antibody with a malar rash and arthritis in a patient newly started on an antihypertensive is the classic presentation of drug-induced lupus from hydralazine."},
    {t:"case", label:"Case 6", prompt:"A 52-year-old female has uncontrolled hypertension at 154 over 82 mmHg on treatment with lisinopril. She recently had a myocardial infarction and her past medical history includes diabetes, hypertension, hyperlipidemia and osteoarthritis. Considering her compelling indications, which agent may be appropriate to add to her antihypertensive therapy? A. Clonidine. B. Olmesartan. C. Furosemide. D. Metoprolol.", answer:"D. Metoprolol.", why:"The compelling indication is the recent myocardial infarction, and a cardioselective beta blocker is indicated post-MI. Metoprolol is also the agent named for hypertension with asthma, diabetes or peripheral vascular disease, so her diabetes does not exclude it. Olmesartan would be adding a second RAAS drug to lisinopril, which the trans says should not be done concomitantly."},
    {t:"case", label:"Case 7", prompt:"A 53-year-old man presents to the emergency department complaining of a cough and runny nose for a week. The blood pressure is 230 over 120 mmHg, and an antihypertensive is immediately administered. Later he developed metabolic acidosis, headache, vertigo and confusion. Which antihypertensive was given to him?", answer:"Nitroprusside.", why:"The most serious toxicity of nitroprusside is related to accumulation of cyanide, at a rate over `5` micrograms per kilogram per minute, giving metabolic acidosis, arrhythmias, excessive hypotension and death. The presentation at a pressure of 230 over 120 is a hypertensive emergency, which is where parenteral nitroprusside is used."},
    {t:"case", label:"Case 8", prompt:"A patient is admitted to the emergency department with severe tachycardia after a drug overdose. His family reports that he has been depressed and that one of the following drugs increases the heart rate in a dose-dependent manner. A. Captopril. B. Hydrochlorothiazide. C. Losartan. D. Minoxidil. E. Verapamil.", answer:"D. Minoxidil.", why:"Minoxidil opens potassium channels in vascular smooth muscle, causing hyperpolarization and relaxation of the arterioles. This leads to vasodilation and decreased peripheral vascular resistance, which lowers blood pressure. The sudden decrease in blood pressure activates the sympathetic nervous system, resulting in reflex tachycardia. Table No. 9 lists minoxidil as causing MARKED tachycardia, more than any other vasodilator."}
  ]},
  {id:"s44", title:"XLIV. Table No. 12 Summary of Drugs Used in Hypertension", blocks:[
    {t:"figure", slot:"m24-t12", cap:"Table No. 12 Summary of Drugs Used in Hypertension"},
    {t:"table", title:"Table No. 12, typed out from the image", head:["Subclass and drug","Mechanism of action","Effects","Clinical applications","Pharmacokinetics and toxicities"], rows:[
      ["Diuretics: thiazides, hydrochlorothiazide, chlorthalidone","Block the sodium chloride transporter in the renal distal convoluted tubule","Reduce blood volume and poorly understood vascular effects","Hypertension, mild heart failure",""],
      ["Diuretics: loop diuretics, furosemide","Block the sodium potassium two chloride transporter in the renal loop of Henle","Like thiazides but with greater efficacy","Severe hypertension, heart failure",""],
      ["Diuretics: spironolactone, eplerenone","Block the aldosterone receptor in the renal collecting tubule","Increase sodium and decrease potassium excretion; poorly understood reduction in heart failure mortality","Aldosteronism, heart failure, hypertension",""],
      ["ACE inhibitors: captopril and many others","Inhibit angiotensin converting enzyme","Reduce angiotensin II levels; reduce vasoconstriction and aldosterone secretion; increase bradykinin","Hypertension, heart failure, diabetes","Oral. Toxicity: cough, angioedema, hyperkalemia, renal impairment, teratogenic"],
      ["ARBs: losartan and many others","Block AT1 angiotensin receptors","Same as ACE inhibitors but no increase in bradykinin","Hypertension, heart failure","Oral. Toxicity: same as ACE inhibitors but less cough and angioedema"],
      ["Renin inhibitor: aliskiren","Inhibits the enzyme activity of renin","Reduces angiotensin I and II and aldosterone","Hypertension","Oral. Toxicity: hyperkalemia, renal impairment, potential teratogen"],
      ["Sympathoplegics, centrally acting: clonidine, methyldopa","Activate alpha-2 adrenoceptors","Reduce central sympathetic outflow; reduce norepinephrine release from noradrenergic nerve endings","Hypertension; clonidine also used in withdrawal from abused drugs","Oral; clonidine also as a patch. Toxicity: sedation; methyldopa hemolytic anemia; withdrawal syndrome with sudden discontinuation of high-dose clonidine treatment"],
      ["Sympathetic nerve terminal blockers: reserpine","Blocks the vesicular amine transporter in noradrenergic nerves and depletes transmitter stores","Reduces all sympathetic effects, especially cardiovascular, and reduces blood pressure","Hypertension, but rarely used","Oral, long duration of days. Toxicity: psychiatric depression, gastrointestinal disturbances"],
      ["Sympathetic nerve terminal blockers: guanethidine, guanadrel","Interferes with amine release and replaces norepinephrine in vesicles","Same as reserpine","Same as reserpine","Severe orthostatic hypotension, sexual dysfunction, availability limited"],
      ["Alpha blockers: prazosin, terazosin, doxazosin","Selectively block alpha-1 adrenoceptors","Prevent sympathetic vasoconstriction; reduce prostatic smooth muscle tone","Hypertension, benign prostatic hyperplasia","Oral. Toxicity: orthostatic hypotension"],
      ["Beta blockers: metoprolol and others, carvedilol, nebivolol","Block beta-1 receptors; carvedilol also blocks alpha receptors; nebivolol also releases nitric oxide","Prevent sympathetic cardiac stimulation; reduce renin secretion","Hypertension, heart failure, coronary disease","Propranolol is the nonselective prototype beta blocker. Metoprolol and atenolol are very widely used beta-1 selective blockers"],
      ["Vasodilators: verapamil, diltiazem","Nonselective block of L-type calcium channels","Reduce cardiac rate and output; reduce vascular resistance","Hypertension, angina, arrhythmias",""],
      ["Vasodilators: nifedipine, amlodipine, other dihydropyridines","Block vascular calcium channels more than cardiac calcium channels","Reduce vascular resistance","Hypertension, angina",""],
      ["Vasodilators: hydralazine, minoxidil","Hydralazine causes nitric oxide release; the minoxidil metabolite opens potassium channels in vascular smooth muscle","Vasodilation; reduces vascular resistance; arterioles more sensitive than veins; reflex tachycardia","Hypertension; minoxidil also used to treat hair loss","Oral. Toxicity: angina, tachycardia; hydralazine lupus-like syndrome; minoxidil hypertrichosis"],
      ["Parenteral agents: nitroprusside, fenoldopam, diazoxide, labetalol","Nitroprusside releases nitric oxide; fenoldopam activates D1 receptors; diazoxide opens potassium channels; labetalol is an alpha and beta blocker","Powerful vasodilation","Hypertensive emergencies; diazoxide now used only in hypoglycemia","Parenteral, short duration. Toxicity: excessive hypotension, shock"]
    ], fromFig:"m24-t12"}
  ]},
  {id:"s45", title:"XLV. Final Review", blocks:[
    {t:"key", label:"The twenty-five facts that carry this module", items:[
      "BP equals CO times PVR; every antihypertensive drug lowers one term or both.",
      "Cardiac output is heart rate times stroke volume: beta blockers attack the rate, diuretics attack the volume and so the stroke volume.",
      "The two blood pressure regulators are the baroreceptor, which is rapid, and the RAAS, which is hormonal and long-term.",
      "RAAS is activated by a fall in blood pressure, by beta-1 stimulation, and by decreased sodium delivery to the DCT.",
      "Clonidine and methyldopa are presynaptic alpha-2 agonists: they lower norepinephrine, so they lower both heart rate and peripheral resistance, and they do NOT cause reflex tachycardia.",
      "The one sympatholytic class that DOES cause reflex tachycardia is the alpha-1 antagonists, because beta-1 is left untouched.",
      "Methyldopa and labetalol are the drugs for hypertension in pregnancy; both methyldopa and clonidine cause rebound hypertension from supersensitivity.",
      "Guanethidine blocks norepinephrine RELEASE; reserpine blocks norepinephrine STORAGE and depletes brain amines, causing sedation, depression and parkinsonism.",
      "Trimethaphan blocks nicotinic receptors in the autonomic ganglia, giving both sympathoplegia and parasympathoplegia, which is why it is obsolete.",
      "Propranolol is the non-selective prototype, contraindicated in asthma and in AV block grade 2 to 3; metoprolol and atenolol are the cardioselective agents for hypertension with asthma, diabetes or peripheral vascular disease.",
      "Beta blockers are NOT first line in uncomplicated hypertension: they need a compelling indication, such as heart failure, myocardial infarction or ischemic heart disease.",
      "Esmolol is for hypertensive emergencies, labetalol for pregnancy, and carvedilol for peripheral artery disease.",
      "Both clonidine and propranolol must be tapered, never stopped abruptly, because of receptor upregulation and rebound.",
      "Phenoxybenzamine and phentolamine are non-selective alpha blockers used only in hypertension with pheochromocytoma; phenoxybenzamine is preferred because it is irreversible.",
      "The first-dose effect belongs to prazosin and doxazosin: start low, dose at bedtime, rise slowly, titrate up.",
      "Vasodilators work in four ways: L-type calcium blockade, nitric oxide release, potassium channel opening, and dopamine D1 agonism.",
      "Every vasodilator provokes reflex tachycardia, which needs a beta blocker, and salt and water retention, which needs a diuretic.",
      "Dihydropyridines act on vessels and cause pedal edema by dilating arterioles but not venules; verapamil and diltiazem act on the heart and inhibit CYP3A4 and P-glycoprotein.",
      "Short-acting nifedipine is avoided for chronic treatment; amlodipine, felodipine and extended-release nifedipine are preferred.",
      "Nitroprusside is the only vasodilator that dilates BOTH arteries and veins; it is light-sensitive, and its toxicity is CHAMaD, treated with sodium thiosulfate or hydroxocobalamin.",
      "Hydralazine causes a lupus-like syndrome with a positive antinuclear antibody; minoxidil causes hypertrichosis and marked tachycardia; diazoxide is now mainly used for insulinoma hypoglycemia; fenoldopam raises intraocular pressure and is avoided in glaucoma.",
      "Thiazides lower cardiac output first and peripheral resistance later; chlorthalidone is preferred for its long half-life; the adverse effects are hyperGLUC.",
      "ACE inhibitors raise bradykinin, which gives the cough and the angioedema; ARBs do not, which is why the switch relieves the cough with no loss of efficacy.",
      "ACE inhibitor adverse effects spell CAPTOPRIL, and ACE inhibitors, ARBs, beta blockers and aliskiren must not be given together.",
      "Captopril and lisinopril need no hepatic conversion, so they are the choice in liver insufficiency; enalapril and lisinopril are preferred in practice for their longer half-life and better compliance."
    ]},
    {t:"table", title:"The classic traps in this module", head:["Trap","The right answer"], rows:[
      ["Which sympatholytic causes reflex tachycardia","The alpha-1 antagonists, because beta-1 is not blocked"],
      ["A hypertensive woman planning pregnancy on losartan","Switch: ARBs and ACE inhibitors are both teratogenic"],
      ["New peripheral edema soon after starting treatment","A dihydropyridine calcium channel blocker"],
      ["Positive antinuclear antibody six weeks into treatment","Hydralazine, giving drug-induced lupus"],
      ["Metabolic acidosis and confusion after emergency treatment","Nitroprusside, from cyanide accumulation"],
      ["Falls in an elderly man after a treatment change","An alpha-1 selective blocker, through postural hypotension"],
      ["Asthma plus post-MI hypertension","A cardioselective agent such as metoprolol, never propranolol"],
      ["Adding a drug to lisinopril in a post-MI diabetic","Metoprolol, because a second RAAS drug is not combined with the first"],
      ["Tachycardia after an overdose in a depressed patient","Minoxidil, whose tachycardia is dose-dependent and marked"],
      ["Which diuretic class is NOT used in hypertension","Carbonic anhydrase inhibitors, because sodium is reclaimed downstream"]
    ]},
    {t:"note", tone:"teal", title:"How to revise this module in ten minutes", text:"Write the equation BP equals CO times PVR at the top of a page. Under CO write beta blockers and diuretics; under PVR write vasodilators, alpha blockers, calcium channel blockers and RAAS drugs. Beside each, write its compensation from Table No. 9 in two words: minimal, salt and water, or tachycardia. Then add the one drug that fixes that compensation. Finally write the four pregnancy-safe and pregnancy-forbidden drugs on the margin. Those four lines are most of what an exam on this module can ask."}
  ]}
  ],
  summary: [
    "Blood pressure equals cardiac output times peripheral vascular resistance.",
    "Cardiac output is determined by stroke volume and heart rate.",
    "Stroke volume is the blood ejected from either ventricle with each heartbeat.",
    "Cardiac output is the quantity of blood pumped by the heart each minute.",
    "Beta blockers lower blood pressure by slowing the heart rate.",
    "Diuretics lower blood pressure by reducing blood volume and so stroke volume.",
    "Peripheral vascular resistance is determined by vascular structure and vascular function.",
    "Vasoconstriction raises peripheral resistance and vasodilation lowers it.",
    "Vasodilators lower blood pressure by lowering peripheral resistance.",
    "The two blood pressure regulators are the baroreceptor and the renin angiotensin aldosterone system.",
    "The baroreceptor gives rapid regulation and the RAAS gives long term hormonal regulation.",
    "Carotid baroreceptors are stimulated by stretch of the blood vessel.",
    "A fall in blood pressure reduces brainstem stimulation and raises sympathetic output.",
    "Sympathetic stimulation gives alpha one vasoconstriction and beta one tachycardia.",
    "The postural baroreflex senses venous pooling below the heart as reduced wall stretch.",
    "RAAS is activated by a fall in blood pressure.",
    "RAAS is activated by stimulation of beta one receptors.",
    "RAAS is activated by decreased sodium delivery to the distal convoluted tubule.",
    "Sodium delivery stimulates renin secretion at the macula densa.",
    "Renin converts angiotensinogen to the inactive decapeptide angiotensin one.",
    "Endothelial converting enzyme converts angiotensin one to the octapeptide angiotensin two.",
    "Angiotensin two is converted to angiotensin three in the adrenal gland.",
    "Brain aminopeptidases also convert angiotensin two to angiotensin three.",
    "Firibastat is an experimental brain aminopeptidase inhibitor.",
    "Angiotensin two is a potent vasoconstrictor and stimulates aldosterone release.",
    "Aldosterone stimulates sodium reabsorption and potassium secretion.",
    "Water follows sodium, so blood volume and cardiac output rise.",
    "The main effect of ACE inhibitors and ARBs is a fall in peripheral resistance.",
    "Aldosterone acts in the collecting tubules.",
    "Spironolactone is used for resistant hypertension caused by hyperaldosteronism.",
    "Diuretics lower cardiac output first and peripheral resistance later.",
    "Direct vasodilators lower peripheral resistance and some cardiac output.",
    "Methyldopa and clonidine are centrally acting alpha two agonists.",
    "Alpha two agonists bind presynaptically and inhibit norepinephrine release.",
    "Alpha one receptors give vasoconstriction and beta one receptors raise heart rate.",
    "Beta two receptors are located in the lungs.",
    "Sedation is the expected adverse effect of a centrally acting drug.",
    "Sympatholytics do not cause reflex tachycardia because they blunt the baroreflex.",
    "Alpha one antagonists are the one sympatholytic class that does cause reflex tachycardia.",
    "Prazosin is indicated for hypertension with benign prostatic hyperplasia.",
    "Sympatholytics cause sodium and water retention, so add a diuretic.",
    "Raised blood volume can cause pulmonary congestion and edema.",
    "Methyldopa is used for hypertension during pregnancy.",
    "Methyldopa is converted to alpha methylnorepinephrine, a false transmitter.",
    "Methyldopa also inhibits dopa decarboxylase.",
    "Methyldopa and labetalol are the drugs for hypertension in pregnancy.",
    "Methyldopa and clonidine cause rebound hypertension through supersensitivity.",
    "Methyldopa toxicity includes sedation, depression, dry mouth and erectile dysfunction.",
    "Methyldopa also causes parkinsonism and hyperprolactinemia.",
    "Depression and second or third degree AV block contraindicate central sympatholytics.",
    "Guanethidine inhibits the release of norepinephrine.",
    "Guanethidine depends on neuronal uptake, so cocaine and antidepressants block it.",
    "Reserpine inhibits the storage of norepinephrine.",
    "Reserpine depletes peripheral and cerebral amines.",
    "Reserpine causes sedation, mental depression and parkinsonism.",
    "Trimethaphan is a ganglion blocking agent.",
    "Trimethaphan competitively antagonises nicotinic acetylcholine receptors in autonomic ganglia.",
    "Trimethaphan causes orthostatic hypotension and sexual dysfunction.",
    "Trimethaphan also causes constipation, urinary retention and blurred vision.",
    "Beta one blockade lowers heart rate, stroke volume, cardiac output and renin release.",
    "Beta two blockade may precipitate bronchospasm in asthmatics.",
    "Beta two blockade lowers aqueous humor production.",
    "Beta two blockade blocks glycogenolysis and gluconeogenesis.",
    "Beta two blockade lowers HDL and raises LDL and triglycerides.",
    "Propranolol is the non selective prototype beta blocker.",
    "Non selective beta blockers are contraindicated in asthma.",
    "Propranolol is contraindicated in second or third degree AV block.",
    "Propranolol is used for hypertension and for migraine.",
    "Resting bradycardia indicates that propranolol is working.",
    "Abrupt withdrawal of propranolol or clonidine causes a rebound syndrome.",
    "Metoprolol and atenolol suit hypertension with asthma, diabetes or peripheral vascular disease.",
    "Pindolol, acebutolol and penbutolol are partial agonists with intrinsic sympathomimetic activity.",
    "Partial agonists suit patients with bradyarrhythmias or peripheral vascular disease.",
    "Esmolol is the beta blocker for hypertensive emergencies.",
    "Labetalol is the beta blocker for hypertension in pregnancy.",
    "Carvedilol is the beta blocker for peripheral artery disease.",
    "Nebivolol also releases nitric oxide.",
    "Beta blockers are not first line for uncomplicated hypertension.",
    "Do not give a beta blocker to a newly diagnosed hypertensive without a compelling indication.",
    "Alpha one blockade lowers peripheral resistance and so blood pressure.",
    "Phenoxybenzamine and phentolamine are the non selective alpha blockers.",
    "Non selective alpha blockers are indicated only in hypertension with pheochromocytoma.",
    "Phenoxybenzamine is preferred because it is irreversible.",
    "Non selective alpha blockers cause postural hypotension and failure of ejaculation.",
    "Blocking alpha two receptors would increase norepinephrine release.",
    "Tamsulosin is a uroselective alpha one A blocker.",
    "Selective alpha one blockers relieve urinary obstruction in benign prostatic hyperplasia.",
    "Labetalol and carvedilol are beta blockers with added alpha one blocking activity.",
    "The first dose effect is associated with prazosin and doxazosin.",
    "Start low, dose at bedtime, rise slowly and titrate up to avoid the first dose effect.",
    "Mean arterial pressure is approximately cardiac output times peripheral vascular resistance.",
    "Peripheral resistance depends mainly on arteriolar radius.",
    "Vasodilators are classified by calcium influx, nitric oxide, potassium channels and dopamine.",
    "Vasodilators trigger baroreceptor and RAAS compensation.",
    "A beta blocker controls the reflex tachycardia of a vasodilator.",
    "A diuretic controls the salt and water retention of a vasodilator.",
    "Short acting nifedipine causes rapid hypotension and reflex tachycardia.",
    "Short acting dihydropyridines are not recommended for long term hypertension.",
    "Amlodipine and felodipine are the preferred long acting dihydropyridines.",
    "Extended release nifedipine is the formulation used for hypertension.",
    "Peripheral edema is the characteristic adverse effect of dihydropyridines.",
    "Amlodipine dilates only arterioles and not venules, raising capillary pressure.",
    "Dihydropyridines also cause headache, flushing, dizziness and gingival hyperplasia.",
    "Lacidipine is a long acting dihydropyridine with possibly less edema.",
    "Verapamil and diltiazem act more on the heart than on the vessels.",
    "Verapamil and diltiazem lower heart rate, AV conduction and contractility.",
    "Verapamil and diltiazem inhibit CYP three A four and P glycoprotein.",
    "Rifampin, carbamazepine and phenytoin reduce the effect of verapamil and diltiazem.",
    "Dihydropyridines have the greatest vascular selectivity and verapamil the least.",
    "Verapamil has the greatest cardiac depression and dihydropyridines the least.",
    "Nicardipine and clevidipine are the intravenous calcium channel blockers for emergencies.",
    "Nitric oxide activates soluble guanylyl cyclase and raises cyclic GMP.",
    "Nitroprusside and nitroglycerin are the two nitric oxide mediated vasodilators.",
    "Nitroprusside alone dilates both the arteries and the veins.",
    "Nitroprusside is sensitive to light.",
    "Cyanide is the major toxicity of nitroprusside.",
    "Sodium thiosulfate treats cyanide toxicity by donating sulfur.",
    "Hydroxocobalamin binds cyanide to form nontoxic cyanocobalamin.",
    "Thiocyanate accumulates with prolonged use, especially in renal impairment.",
    "The nitroprusside toxicity mnemonic is cyanide, hypotension, arrhythmias, metabolic acidosis and death.",
    "Nitroprusside acts within about thirty seconds and wears off within about three minutes.",
    "Hydralazine is used for severe hypertension and hypertension in pregnancy.",
    "Hydralazine produces arteriolar vasodilation.",
    "Hydralazine peaks thirty to one hundred twenty minutes after an oral dose.",
    "Hydralazine acts for up to about twelve hours despite a short half life.",
    "Hydralazine causes a lupus like syndrome with a positive antinuclear antibody.",
    "Hydralazine also causes sweating, headache, anorexia, palpitations and flushing.",
    "Minoxidil sulfate opens potassium channels in smooth muscle membranes.",
    "Potassium permeability stabilises the membrane and makes contraction less likely.",
    "Minoxidil is used when hydralazine has been maximised.",
    "Hypertrichosis is the adverse effect of minoxidil and the basis of its hair use.",
    "Diazoxide is a parenteral arteriolar dilator that opens potassium channels.",
    "Diazoxide causes severe hypotension, so it is rarely used for hypertension.",
    "Diazoxide is now mainly used for hypoglycemia from insulinoma.",
    "Diazoxide inhibits insulin release and raises blood sugar.",
    "Fenoldopam is a dopamine D one agonist used in hypertensive emergencies.",
    "Fenoldopam dilates peripheral arteries and causes natriuresis.",
    "Fenoldopam raises intraocular pressure and is avoided in glaucoma.",
    "Diuretics lower blood pressure by lowering cardiac output at first.",
    "After six to eight weeks the cardiac output returns to normal.",
    "The long term mechanism of diuretics is a fall in peripheral vascular resistance.",
    "Hyponatremia is the most common adverse effect of diuretics.",
    "Thiazides, loop diuretics and potassium sparing diuretics are used in hypertension.",
    "Carbonic anhydrase inhibitors are not used because sodium is reclaimed downstream.",
    "Thiazides act in the distal convoluted tubule and inhibit the sodium chloride cotransporter.",
    "Thiazides also treat idiopathic hypercalciuria.",
    "The thiazide adverse effect mnemonic covers hyperglycemia, hyperlipidemia, hyperuricemia and hypercalcemia.",
    "Thiazides give longer lasting blood pressure reduction than loop diuretics.",
    "Loop diuretics are preferred with edema, pulmonary congestion, heart failure or renal insufficiency.",
    "Chlorthalidone is the preferred thiazide because of its long half life.",
    "Thiazide efficacy falls when the filtration rate is under thirty.",
    "Indapamide may still work at a low filtration rate.",
    "Potassium sparing diuretics are only for resistant hypertension or hyperaldosteronemia.",
    "ACE inhibitors end in pril and captopril is the prototype.",
    "Angiotensin receptor blockers end in sartan and losartan is the prototype.",
    "Renin antagonists end in kiren and aliskiren is the prototype.",
    "Aldosterone receptor antagonists end in one and spironolactone is the prototype.",
    "Beta blockers lower renin release from the kidney through beta one blockade.",
    "ACE inhibitors reduce conversion of angiotensin one to angiotensin two.",
    "ACE also degrades bradykinin, so ACE inhibitors raise bradykinin levels.",
    "Bradykinin raises nitric oxide and prostaglandins and causes vasodilation.",
    "Raised bradykinin causes the dry cough of ACE inhibitors.",
    "ARBs block the angiotensin two type one receptor and do not raise bradykinin.",
    "Shift from an ACE inhibitor to an ARB to relieve the cough.",
    "Angiotensin two acts on peripheral resistance, renal function and cardiovascular structure.",
    "The peripheral resistance branch gives the acute pressor response.",
    "The renal function branch gives the delayed pressor response.",
    "The cardiovascular structure branch gives cardiac and vascular remodeling.",
    "ACE inhibitors lower sympathetic output, cause vasodilation, reduce sodium retention and raise bradykinin.",
    "ACE inhibitors do not cause reflex tachycardia because of baroreceptor downregulation.",
    "ACE inhibitors are indicated in hypertension, chronic kidney disease, diabetes, heart failure and myocardial infarction.",
    "ACE inhibitors are first line in diabetes and lower intraglomerular pressure and proteinuria.",
    "The ACE inhibitor adverse effect mnemonic begins with cough and angioedema.",
    "ACE inhibitors are teratogenic in the second and third trimester.",
    "ACE inhibitors cause taste changes, rash, fatigue and drug fever.",
    "ACE inhibitors cause proteinuria, renal insufficiency, hyperkalemia and hypotension.",
    "ACE inhibitors, ARBs, beta blockers and aliskiren are not given together.",
    "Captopril has a half life of about two point two hours.",
    "Lisinopril has a half life of about twelve hours.",
    "Captopril and lisinopril need no hepatic conversion to an active metabolite.",
    "Captopril and lisinopril are the choice in liver insufficiency.",
    "Enalapril and lisinopril are preferred in practice for their longer half life.",
    "Fosinopril and moexipril are not eliminated by the kidney.",
    "Candesartan is listed for heart failure and irbesartan for diabetes.",
    "Losartan is listed for stroke prophylaxis and diabetes.",
    "Olmesartan needs no dose adjustment in renal or biliary insufficiency.",
    "ARBs are preferable to ACE inhibitors in diabetic albuminuria.",
    "ARBs can inhibit angiotensin action more completely because other enzymes also make angiotensin.",
    "ACE inhibitors and ARBs are contraindicated in pregnancy, angioedema, hyperkalemia and bilateral renal artery stenosis.",
    "Every antihypertensive class lowers total peripheral resistance in the long term.",
    "Arteriolar vasodilators raise heart rate, cardiac output, plasma volume and renin.",
    "Diuretics, beta blockers and RAAS drugs provoke minimal compensation.",
    "Minoxidil provokes marked salt and water retention and marked tachycardia.",
    "Alpha one blockers provoke salt and water retention and slight tachycardia.",
    "Nonpharmacologic therapy is weight reduction even without sodium restriction, plus regular exercise.",
    "The first line drugs under the two thousand twenty five guideline are ACE inhibitors, ARBs, thiazides and calcium channel blockers.",
    "Combination therapy is indicated when the pressure is at or above one hundred forty over ninety.",
    "Combined drugs must have different mechanisms.",
    "Hypertensive encephalopathy is a classic feature of malignant hypertension.",
    "Untreated hypertensive encephalopathy may progress over twelve to forty eight hours to coma and death.",
    "Lower the blood pressure by about twenty five per cent initially in a crisis.",
    "Keep the diastolic pressure above one hundred to one hundred ten in a crisis.",
    "Rapid normalisation can injure the brain by lowering cerebral blood flow.",
    "The emergency drugs are nicardipine, clevidipine, nitroprusside, phentolamine, esmolol, labetalol and fenoldopam.",
    "Losartan is absolutely contraindicated in pregnancy.",
    "Amlodipine is the usual cause of new peripheral edema on treatment.",
    "An alpha one blocker is the usual cause of falls from postural hypotension.",
    "Spironolactone is added to a thiazide to reduce potassium loss.",
    "Hydralazine is the usual cause of a positive antinuclear antibody on treatment.",
    "Metoprolol is added for a post infarction patient already on lisinopril.",
    "Nitroprusside is the usual cause of metabolic acidosis and confusion after emergency treatment.",
    "Minoxidil raises the heart rate in a dose dependent manner.",
    "Lecturer Doctor Aileen Icban discussed Module twenty four Antihypertensive Agents on October six, two thousand and twenty six.",
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
  {q:"What is the equation that governs blood pressure?", lvl:1, opts:["Blood pressure equals heart rate times stroke volume alone", "Blood pressure equals plasma volume divided by vascular radius in every patient", "Blood pressure equals cardiac output times peripheral vascular resistance", "Blood pressure equals renin activity times aldosterone level"], a:2, r:"**BP equals CO times PVR** {MK} (Sec. II)."},
  {q:"What are the two determinants of cardiac output?", lvl:1, opts:["Vascular structure and vascular function", "Stroke volume and heart rate", "Plasma renin and aldosterone concentration", "Arteriolar radius and venous capacitance"], a:1, r:"The determinants of cardiac output are the stroke volume and the heart rate {MK} (Sec. II)."},
  {q:"What is stroke volume?", lvl:1, opts:["The volume of blood pumped by the heart in one whole minute in every patient", "The volume of blood held in the venous system at any moment", "The volume of blood ejected from either ventricle with each heartbeat", "The volume of blood filtered by both kidneys each minute"], a:2, r:"Stroke volume is the volume of blood ejected from either ventricle with each heartbeat {OT} (Sec. II)."},
  {q:"What are the two determinants of peripheral vascular resistance?", lvl:1, opts:["Stroke volume and the resting heart rate alone", "Plasma volume and the plasma osmolality", "Vascular structure and vascular function", "Renin activity and the aldosterone level"], a:2, r:"The determinants of PVR are the vascular structure and the vascular function {MK} (Sec. III)."},
  {q:"Which drug class is used to slow the heart rate in hypertension?", lvl:1, opts:["Thiazide diuretics given each morning", "Beta blockers", "Dihydropyridine calcium channel blockers", "Direct arteriolar vasodilating agents"], a:1, r:"We can target and slow the heart rate with beta blockers {OT} (Sec. II)."},
  {q:"Which drug class reduces blood volume and so stroke volume?", lvl:1, opts:["Beta blockers given once each day", "Alpha-1 antagonists given at bedtime", "Diuretics", "Central alpha-2 agonists such as clonidine"], a:2, r:"We can also reduce the blood volume, which would reduce the filling of the heart and stroke volume, with the use of diuretics {OT} (Sec. II)."},
  {q:"Which blood pressure regulator provides RAPID regulation?", lvl:1, opts:["The renin angiotensin aldosterone system", "The atrial natriuretic peptide pathway", "The hypothalamic antidiuretic hormone", "The baroreceptor"], a:3, r:"Table No. 2: the baroreceptor gives rapid regulation; the RAAS is the hormonal, long-term regulator (Sec. IV)."},
  {q:"Which organ is responsible for the long-term hormonal feedback loop?", lvl:1, opts:["The heart, through atrial stretch receptors", "The adrenal medulla, through catecholamines", "The carotid sinus, through its baroreceptors", "The kidney"], a:3, r:"The kidney is responsible for the long-term hormonal feedback loop (Sec. VI)."},
  {q:"What stimulates the carotid baroreceptors?", lvl:1, opts:["A fall in the plasma sodium concentration", "Stretch of the blood vessel wall", "A rise in the circulating angiotensin level", "A fall in the arterial oxygen saturation"], a:1, r:"Carotid baroreceptors are stimulated by the stretch of the blood vessel {MK} (Sec. V)."},
  {q:"What happens to sympathetic output when blood pressure falls?", lvl:1, opts:["It decreases, while the parasympathetic is stimulated", "It increases, while the parasympathetic is inhibited", "It is unchanged, since the reflex works only on the vagus", "It increases, and the parasympathetic increases with it"], a:1, r:"A decrease in blood pressure reduces the stimulation to the brainstem, giving inhibition of the parasympathetic and increased sympathetic output {MK} (Sec. V)."},
  {q:"Which receptor mediates the vasoconstriction of the baroreflex?", lvl:1, opts:["Beta-1, found on the cardiac muscle", "Beta-2, found in the bronchial muscle", "Alpha-1", "The dopamine D1 receptor of the kidney"], a:2, r:"Sympathetic stimulation gives vasoconstriction through alpha-1 receptors, raising PVR {MK} (Sec. V)."},
  {q:"What are the three activators of the RAAS?", lvl:1, opts:["High blood pressure, alpha-1 stimulation and high sodium delivery in every patient", "Low potassium, high calcium and raised plasma osmolality", "Low blood pressure, beta-1 stimulation and low sodium delivery to the DCT", "High blood volume, vagal stimulation and raised bradykinin"], a:2, r:"RAAS is activated by a decrease in blood pressure, stimulation of the beta-1 receptors, and a decrease in sodium delivery to the DCT {MK} (Sec. VI)."},
  {q:"What does renin act on?", lvl:1, opts:["Angiotensinogen, giving angiotensin I", "Angiotensin I, giving angiotensin II", "Angiotensin II, giving angiotensin III", "Bradykinin, giving inactive fragments"], a:0, r:"**Renin converts angiotensinogen to angiotensin I** (Sec. XXXIII)."},
  {q:"Which enzyme converts angiotensin I to angiotensin II?", lvl:1, opts:["Renin, released from the juxtaglomerular cells alone", "Aminopeptidase, acting mainly in the brain", "Aldosterone synthase in the adrenal cortex", "Angiotensin converting enzyme, mainly endothelial"], a:3, r:"Converted primarily by endothelial ACE to the arterial vasoconstrictor octapeptide angiotensin II (Sec. VI)."},
  {q:"Where is angiotensin II converted to angiotensin III?", lvl:1, opts:["Only in the lung capillary endothelium", "In the adrenal gland, and in the brain by aminopeptidases", "Only in the proximal tubule of the kidney", "Only in the hepatic sinusoidal endothelium in every patient"], a:1, r:"Converted in the adrenal gland to angiotensin III; angiotensin II can also be converted to angiotensin III in the brain by aminopeptidases {BK} (Sec. VI)."},
  {q:"Which experimental drug inhibits brain aminopeptidases?", lvl:1, opts:["Aliskiren, the renin antagonist", "Firibastat", "Captopril, the prototype ACE inhibitor", "Losartan, the prototype ARB agent"], a:1, r:"There is an experimental drug that inhibits brain aminopeptidases, which can also lower the blood pressure of overweight patients {BK} (Sec. VI)."},
  {q:"What does aldosterone do in the collecting tubule?", lvl:1, opts:["Stimulates potassium reabsorption and sodium secretion alone", "Stimulates sodium reabsorption and potassium secretion", "Stimulates calcium reabsorption and phosphate loss", "Stimulates bicarbonate secretion and chloride uptake"], a:1, r:"**Aldosterone stimulates sodium reabsorption and potassium secretion** (Sec. VI)."},
  {q:"What is the MAIN effect of ACE inhibitors and ARBs?", lvl:1, opts:["A decrease in heart rate alone", "A decrease in peripheral resistance", "An increase in plasma renin alone alone", "A decrease in stroke volume alone"], a:1, r:"It should be noted that the main effect of these drugs is a decreased peripheral resistance (Sec. VI)."},
  {q:"Which four mechanisms does Figure No. 5 give for antihypertensive action?", lvl:1, opts:["Diuretics, antiplatelets, statins and anticoagulant agents", "Diuretics, renin angiotensin blockers, direct vasodilators, sympatholytic agents", "Vasodilators, antiarrhythmics, inotropes and anticoagulants at any dose in every patient", "Beta blockers, nitrates, statins and antiplatelet agents"], a:1, r:"Figure No. 5: diuretics for volume, renin angiotensin blockers, direct vasodilators, and sympatholytic agents (Sec. VII)."},
  {q:"Which receptor type are clonidine and methyldopa?", lvl:1, opts:["Presynaptic alpha-2 agonists", "Postsynaptic alpha-1 antagonists", "Non-selective beta antagonists", "Nicotinic receptor antagonists"], a:0, r:"They are alpha-2 agonists, located presynaptically, and they inhibit the release of norepinephrine (Sec. VIII)."},
  {q:"Why is sedation the common adverse effect of clonidine and methyldopa?", lvl:1, opts:["Because they block peripheral alpha receptors", "Because they are centrally acting", "Because they deplete the stores of serotonin", "Because they lower the cerebral perfusion pressure"], a:1, r:"They are centrally acting, and since they are centrally acting most of the adverse effect would be sedation (Sec. VIII)."},
  {q:"Do methyldopa and clonidine cause reflex tachycardia?", lvl:1, opts:["No, because they blunt the baroreceptor reflex itself", "Yes, severely, in nearly every treated patient", "Yes, but only at the highest doses given", "Yes, which is why a beta blocker is always added alone"], a:0, r:"They are sympatholytic, so they suppress sympathetic outflow, which blunts the baroreceptor reflex that causes reflex tachycardia (Sec. IX)."},
  {q:"Which sympatholytic class DOES cause reflex tachycardia?", lvl:1, opts:["Central alpha-2 agonists such as clonidine", "Beta blockers such as the drug propranolol", "Alpha-1 antagonists such as prazosin", "Ganglion blockers such as trimethaphan"], a:2, r:"All of these sympatholytics do not have reflex tachycardia except for one drug class, and that is the alpha-1 antagonists such as prazosin {MK} (Sec. IX)."},
  {q:"What compensatory effect is left when clonidine blocks the reflex tachycardia?", lvl:1, opts:["A rise in the resting heart rate", "A rise in the peripheral resistance", "Sodium and water retention", "A fall in the plasma renin activity"], a:2, r:"The only effect would be sodium and water retention, as a compensatory mechanism to restore blood pressure (Sec. IX)."},
  {q:"Which antihypertensive is specifically used during pregnancy among the central agents?", lvl:1, opts:["Clonidine given as a patch", "Methyldopa", "Reserpine given at low dose", "Guanethidine given by mouth"], a:1, r:"Methyldopa: hypertension during pregnancy (Sec. X)."},
  {q:"What is methyldopa converted to?", lvl:1, opts:["Alpha methyldopamine only", "Normetanephrine and nothing else", "Alpha methylnorepinephrine", "Vanillylmandelic acid directly"], a:2, r:"**It is converted to alpha methylnorepinephrine**, a false transmitter that replaces norepinephrine in the stores (Sec. X)."},
  {q:"Which enzyme does methyldopa inhibit?", lvl:1, opts:["Monoamine oxidase in the nerve", "Catechol O methyltransferase", "Dopa decarboxylase", "Dopamine beta hydroxylase only"], a:2, r:"It would inhibit dopa decarboxylase, which converts dopa to norepinephrine (Sec. X)."},
  {q:"Which two drugs are named for hypertension in pregnancy?", lvl:1, opts:["Losartan and enalapril together", "Nitroprusside and diazoxide", "Methyldopa and labetalol", "Reserpine and guanethidine"], a:2, r:"Remember: methyldopa, and labetalol, for hypertension in pregnancy (Sec. X)."},
  {q:"Why do methyldopa and clonidine cause rebound hypertension?", lvl:1, opts:["Because they are stored and released again days later", "Because they stimulate renin release on withdrawal", "Because they cause permanent damage to the baroreceptor in every patient", "Because of receptor supersensitivity after initial downregulation"], a:3, r:"They would cause rebound hypertension because of supersensitivity: there will be downregulation initially, so once norepinephrine is released, supersensitivity occurs (Sec. X)."},
  {q:"Where is methyldopa's toxicity mediated?", lvl:1, opts:["By direct toxicity to the proximal tubular epithelium in every patient", "By inhibition of the dopaminergic mechanism in the hypothalamus", "By accumulation of cyanide in the circulating blood", "By blockade of the nicotinic receptors in the ganglia"], a:1, r:"Toxicity is mediated by the inhibition of the dopaminergic mechanism in the hypothalamus (Sec. X)."},
  {q:"Which two conditions contraindicate the central sympatholytics?", lvl:1, opts:["Asthma and chronic obstructive lung disease", "Pregnancy and bilateral renal artery stenosis", "Depression and AV block grade 2 to 3", "Gout and the metabolic syndrome generally"], a:2, r:"Contraindications: depression; AV block, grade 2 to 3 (Sec. X)."},
  {q:"What does guanethidine inhibit?", lvl:1, opts:["The STORAGE of norepinephrine", "The synthesis of norepinephrine", "The reuptake of norepinephrine", "The RELEASE of norepinephrine"], a:3, r:"Guanethidine inhibits the release of norepinephrine (Sec. XI)."},
  {q:"What does reserpine inhibit?", lvl:1, opts:["The STORAGE of norepinephrine", "The RELEASE of norepinephrine", "The breakdown of norepinephrine", "The reuptake of norepinephrine"], a:0, r:"Reserpine inhibits the storage of norepinephrine (Sec. XI)."},
  {q:"Which drugs can block guanethidine's action?", lvl:1, opts:["Aspirin and the other non-steroidal anti-inflammatories in every patient", "Thiazide diuretics and the loop diuretic agents", "Cocaine and antidepressants, which block catecholamine uptake", "Statins and the other lipid lowering medications"], a:2, r:"Substances that block or displace catecholamines, like cocaine or antidepressants, can block guanethidine's action (Sec. XI)."},
  {q:"Which central side effects does reserpine cause?", lvl:1, opts:["Euphoria, insomnia and visual hallucinations", "Sedation, mental depression and parkinsonism", "Seizures, tremor and peripheral neuropathy", "Ototoxicity, tinnitus and reversible deafness"], a:1, r:"It can cause sedation, mental depression and parkinsonism by depleting brain amines (Sec. XI)."},
  {q:"At which receptor does trimethaphan act?", lvl:1, opts:["The muscarinic receptor of the cardiac tissue", "The alpha-1 receptor of the vascular smooth muscle", "The beta-1 receptor of the cardiac conducting tissue alone", "The nicotinic acetylcholine receptor of autonomic ganglia"], a:3, r:"It acts as a competitive antagonist at nicotinic acetylcholine receptors in autonomic ganglia (Sec. XII)."},
  {q:"Which adverse effects of trimethaphan reflect parasympathoplegia?", lvl:1, opts:["Orthostatic hypotension and sexual dysfunction alone", "Constipation, urinary retention and blurred vision", "Bronchospasm and a marked fall in heart rate", "Hyperkalemia and a normal anion gap acidosis"], a:1, r:"**Parasympathoplegia: constipation, urinary retention, blurred vision** (Sec. XII)."},
  {q:"What does beta-1 blockade do?", lvl:1, opts:["Lowers peripheral resistance by direct arteriolar dilation", "Raises heart rate and contractility through partial agonism in every patient", "Blocks bradykinin degradation and so raises bradykinin", "Lowers heart rate, stroke volume, cardiac output and renin release"], a:3, r:"Beta-1 blockade: lowered heart rate, lowered stroke volume, lowered cardiac output; lowered renin release (Sec. XIII)."},
  {q:"What does beta-2 blockade do to the airways?", lvl:1, opts:["It dilates the airways and relieves wheeze", "It has no effect on bronchial smooth muscle alone", "It may precipitate bronchospasm in asthmatics", "It thins secretions and improves clearance"], a:2, r:"Beta-2 blockade may precipitate bronchospasm in asthmatics and vasospasm in patients with vasospastic disorders (Sec. XIII)."},
  {q:"What does beta-2 blockade do to the lipid profile?", lvl:1, opts:["Raises HDL and lowers LDL and triglycerides alone", "Lowers HDL and raises LDL and triglycerides", "Leaves the whole lipid profile unchanged", "Lowers every lipid fraction proportionally"], a:1, r:"Lowered HDL, raised LDL and triglycerides (Sec. XIII)."},
  {q:"Which beta blocker is the non-selective prototype?", lvl:1, opts:["Metoprolol, the cardioselective agent", "Propranolol", "Atenolol, the cardioselective agent", "Pindolol, the partial agonist agent"], a:1, r:"Propranolol is the prototype of the non-selective beta blockers (Sec. XIV)."},
  {q:"Why is propranolol contraindicated in AV block grade 2 to 3?", lvl:1, opts:["It causes a tachyarrhythmia that destabilises the conduction in every patient", "Bradycardia is its therapeutic efficacy, so it could aggravate the block", "It directly damages the atrioventricular node tissue", "It raises the potassium and so slows conduction further"], a:1, r:"Because bradycardia is the therapeutic efficacy of propranolol, but it could aggravate the AV block (Sec. XIV)."},
  {q:"Besides hypertension, what is propranolol used for?", lvl:1, opts:["Asthma with wheeze", "Migraine", "Peripheral neuropathy", "Benign prostatic disease"], a:1, r:"**Therapeutic use: hypertension; migraine** (Sec. XIV)."},
  {q:"Which two findings indicate that propranolol is working?", lvl:1, opts:["A rise in the resting pulse and a fall during exercise in every patient", "Resting bradycardia and a decreased heart rate during exercise", "Postural hypotension and a dry irritating cough", "A fall in the serum potassium and a rise in urate"], a:1, r:"Indicators of propranolol's effect: resting bradycardia; decreased heart rate during exercise (Sec. XIV)."},
  {q:"Why must beta blockers be tapered rather than stopped?", lvl:1, opts:["Abrupt stopping causes an immediate and severe hypotension in every patient", "Abrupt stopping causes receptor upregulation and a rebound syndrome", "Abrupt stopping causes an irreversible bronchospasm", "Abrupt stopping causes permanent renal impairment"], a:1, r:"Similar to clonidine, abrupt discontinuation of beta blockers like propranolol can cause receptor upregulation and a rebound withdrawal syndrome (Sec. XIV)."},
  {q:"Which beta blockers suit hypertension with asthma, diabetes or peripheral vascular disease?", lvl:1, opts:["Propranolol and timolol", "Pindolol and acebutolol", "Labetalol and carvedilol", "Metoprolol and atenolol"], a:3, r:"Metoprolol and atenolol: hypertension with asthma, diabetes, or peripheral vascular disease (Sec. XV)."},
  {q:"Which beta blockers are partial agonists?", lvl:1, opts:["Pindolol, acebutolol and penbutolol", "Propranolol, metoprolol and atenolol", "Labetalol, carvedilol and nebivolol", "Esmolol, timolol and bisoprolol"], a:0, r:"Pindolol, acebutolol and penbutolol: partial agonist, particularly beneficial for patients with bradyarrhythmias or peripheral vascular disease (Sec. XV)."},
  {q:"Which beta blocker is used for hypertensive emergencies?", lvl:1, opts:["Atenolol given by mouth", "Pindolol given by mouth", "Carvedilol given by mouth", "Esmolol"], a:3, r:"**Hypertensive emergencies: esmolol** (Sec. XVI)."},
  {q:"Which beta blocker is used for hypertension with peripheral artery disease?", lvl:1, opts:["Carvedilol", "Propranolol given by mouth", "Atenolol given once each day", "Esmolol given intravenously"], a:0, r:"**Hypertension with peripheral artery disease: carvedilol** (Sec. XVI)."},
  {q:"Why should a beta blocker not be given to a newly diagnosed hypertensive without a compelling indication?", lvl:1, opts:["They cause an immediate and dangerous hypotension alone", "They are not first line in uncomplicated hypertension", "They provoke marked salt and water retention", "They are teratogenic in women of childbearing age"], a:1, r:"Generally, beta blockers are not considered first-line drugs for managing uncomplicated hypertension; they are typically indicated for post-MI patients or those with other compelling indications (Sec. XIV, XVI)."},
  {q:"Where do alpha-1 blockers act to lower blood pressure?", lvl:1, opts:["On alpha-1 receptors found on the blood vessels", "On beta-1 receptors found on cardiac muscle", "On nicotinic receptors in autonomic ganglia", "On dopamine D1 receptors in the renal vessels alone"], a:0, r:"They block alpha-1 receptors found on the blood vessels, which decreases peripheral vascular resistance (Sec. XVII)."},
  {q:"What is the only indication for a NON-selective alpha blocker?", lvl:1, opts:["Hypertension with benign prostatic hyperplasia", "Hypertension with pheochromocytoma", "Hypertension during the second trimester", "Hypertension with asthma and diabetes"], a:1, r:"**Indicated only in hypertension with pheochromocytoma** (Sec. XVII)."},
  {q:"Why is phenoxybenzamine preferred over phentolamine?", lvl:1, opts:["Because it is far more selective", "Because it can be given by mouth", "Because it is irreversible", "Because it has no postural effect"], a:2, r:"**Phenoxybenzamine is preferred because it is irreversible** (Sec. XVII)."},
  {q:"What would blocking alpha-2 receptors do?", lvl:1, opts:["Decrease norepinephrine release", "Have no effect on the transmitter", "Increase norepinephrine release", "Block the baroreceptor reflex arc"], a:2, r:"Blocking alpha-2 receptors would increase norepinephrine release, which is why alpha-1 selectivity matters (Sec. XVIII)."},
  {q:"Which alpha blocker is uroselective?", lvl:1, opts:["Prazosin, used in hypertension", "Doxazosin, used once each day", "Phenoxybenzamine, given orally", "Tamsulosin"], a:3, r:"Tamsulosin: a uroselective alpha-1 blocker with preferential activity at alpha-1A receptors (Sec. XVIII)."},
  {q:"Which two beta blockers have additional alpha-1 blocking activity?", lvl:1, opts:["Metoprolol and atenolol alone", "Pindolol and acebutolol", "Labetalol and carvedilol", "Esmolol and propranolol"], a:2, r:"Labetalol and carvedilol are beta blockers with additional alpha-1 blocking activity (Sec. XVIII)."},
  {q:"Which two drugs are particularly associated with the first-dose effect?", lvl:1, opts:["Clonidine and methyldopa", "Verapamil and diltiazem", "Prazosin and doxazosin", "Captopril and lisinopril"], a:2, r:"This effect is associated with prazosin and doxazosin, particularly when the starting dose is too high (Sec. XIX)."},
  {q:"Which measure best prevents the first-dose effect?", lvl:1, opts:["Take the first dose at bedtime and start with a low dose", "Take the first dose standing to test the response in every patient", "Start with the full maintenance dose immediately", "Take the first dose together with a loop diuretic"], a:0, r:"Start with a low dose; take the first dose at bedtime; rise slowly; gradually increase the dose (Sec. XIX)."},
  {q:"Peripheral resistance depends mainly on what?", lvl:1, opts:["Venous capacitance volume", "Arteriolar radius", "Total circulating blood volume", "The haematocrit of the blood"], a:1, r:"**Peripheral resistance depends mainly on arteriolar radius** (Sec. XX)."},
  {q:"What are the four mechanisms of vasodilation in this module?", lvl:1, opts:["Beta blockade, alpha blockade, ganglion blockade and ACE inhibition", "Sodium blockade, chloride blockade, potassium blockade and calcium blockade in every patient", "Renin inhibition, ACE inhibition, ARB blockade and aldosterone blockade", "Calcium influx reduction, nitric oxide release, potassium channel opening, dopamine agonism"], a:3, r:"Classification according to the mechanism of vasodilation: reduction of calcium influx via L-type channels; release of nitric oxide; hyperpolarization through opening of potassium channels; dopamine agonist (Sec. XX)."},
  {q:"Which two compensations follow every vasodilator?", lvl:1, opts:["Baroreceptor-mediated sympathetic activation and RAAS activation", "Vagal withdrawal and natriuretic peptide suppression in every patient", "Thyroid stimulation and catecholamine depletion", "Bradykinin accumulation and prostaglandin loss"], a:0, r:"This triggers compensatory baroreceptor-mediated sympathetic activation and renin angiotensin aldosterone system activation (Sec. XXI)."},
  {q:"Which drug controls the reflex tachycardia caused by a vasodilator?", lvl:1, opts:["A thiazide diuretic agent", "An ACE inhibitor by mouth", "An alpha-1 antagonist agent", "A beta blocker"], a:3, r:"Beta blocker: controls reflex tachycardia. Diuretic: controls sodium and water retention (Sec. XXI)."},
  {q:"Why is short-acting nifedipine avoided for long-term hypertension?", lvl:1, opts:["It causes an irreversible fall in cardiac contractility", "It causes rapid hypotension and so reflex tachycardia", "It causes severe hyperkalemia with prolonged use", "It cannot be absorbed when taken by mouth daily"], a:1, r:"Short-acting dihydropyridines such as nifedipine can cause rapid hypotension and so reflex tachycardia (Sec. XXII)."},
  {q:"Which formulation of nifedipine IS used for hypertension?", lvl:1, opts:["Sublingual nifedipine capsules", "Extended-release nifedipine", "Intravenous nifedipine infusion", "Nifedipine as a transdermal patch"], a:1, r:"Extended-release nifedipine is the formulation used for hypertension (Sec. XXIII)."},
  {q:"What is the most characteristic adverse effect of the long-acting dihydropyridines?", lvl:1, opts:["Peripheral edema", "A dry persistent cough", "Hyperkalemia with acidosis", "Bronchospasm and wheeze"], a:0, r:"Peripheral edema, very characteristic, due to arteriolar dilation increasing capillary hydrostatic pressure (Sec. XXIII)."},
  {q:"Why does amlodipine cause pedal edema?", lvl:1, opts:["It causes sodium and water retention at the kidney", "It damages the lymphatic drainage of the lower limbs", "It dilates only arterioles and not the venules", "It raises the plasma oncotic pressure substantially"], a:2, r:"Amlodipine dilates only arterioles and not the venules, giving increased capillary pressure and permeability, so fluid is expelled into the surrounding tissue (Sec. XXIII)."},
  {q:"Which oral adverse effect can occur with chronic calcium channel blocker use?", lvl:1, opts:["Xerostomia and taste loss", "Angioedema of the tongue", "Gingival hyperplasia", "Oral candidal infection"], a:2, r:"Gingival hyperplasia: can occur with chronic calcium channel blocker use (Sec. XXIII)."},
  {q:"Which calcium channel blockers act more on the heart than on the vessels?", lvl:1, opts:["Verapamil and diltiazem", "Amlodipine and felodipine", "Nifedipine and nicardipine", "Lacidipine and isradipine"], a:0, r:"Verapamil and diltiazem, the non-DHPs, act more on the heart (Sec. XXIV)."},
  {q:"Which calcium channel blocker has the GREATEST cardiac depression?", lvl:1, opts:["Diltiazem, the intermediate agent", "Nifedipine, a dihydropyridine agent", "Amlodipine, a dihydropyridine agent", "Verapamil"], a:3, r:"Figure No. 20: cardiac depression is least with the dihydropyridines, intermediate with diltiazem and greatest with verapamil (Sec. XXIV)."},
  {q:"Which two enzymes or transporters do verapamil and diltiazem inhibit?", lvl:1, opts:["CYP11b2 and aldosterone synthase", "Carbonic anhydrase and NKCC2", "CYP3A4 and P-glycoprotein", "Monoamine oxidase and COMT"], a:2, r:"They inhibit CYP3A4 and P-glycoprotein, so they can increase levels and toxicity of drugs such as digoxin (Sec. XXIV)."},
  {q:"Which drugs reduce the effect of verapamil and diltiazem?", lvl:1, opts:["Erythromycin, fluconazole and grapefruit juice", "Aspirin, ibuprofen and the other NSAIDs", "Furosemide, thiazides and spironolactone", "Rifampin, carbamazepine and phenytoin"], a:3, r:"CYP3A4 inducers like rifampin, carbamazepine and phenytoin can decrease their effect (Sec. XXIV)."},
  {q:"What does nitric oxide activate in vascular smooth muscle?", lvl:1, opts:["Soluble guanylyl cyclase, raising cGMP", "Adenylyl cyclase, raising cyclic AMP", "Phospholipase C, raising inositol phosphate", "The L-type calcium channel, raising calcium"], a:0, r:"Nitric oxide activates soluble guanylyl cyclase in vascular smooth muscle, increasing cGMP (Sec. XXV)."},
  {q:"Which vasodilator dilates BOTH arteries and veins?", lvl:1, opts:["Hydralazine given by mouth", "Nitroprusside", "Minoxidil given by mouth", "Fenoldopam given intravenously"], a:1, r:"All of the vasodilators would dilate the artery; ONLY NITROPRUSSIDE would dilate BOTH the arteries and the veins (Sec. XXV)."},
  {q:"What is the major toxicity of nitroprusside?", lvl:1, opts:["A lupus-like drug reaction", "Hypertrichosis of the face", "Cyanide accumulation", "Raised intraocular pressure"], a:2, r:"Cyanide: the major toxicity; can cause cyanide poisoning, especially with prolonged or high-dose infusion (Sec. XXV)."},
  {q:"How is cyanide toxicity from nitroprusside treated?", lvl:1, opts:["Sodium bicarbonate or calcium gluconate", "Naloxone or flumazenil given promptly", "Activated charcoal given by mouth", "Sodium thiosulfate or hydroxocobalamin"], a:3, r:"Sodium thiosulfate provides a sulfur donor; hydroxocobalamin binds cyanide to form cyanocobalamin, which is nontoxic (Sec. XXV)."},
  {q:"What does the CHAMaD mnemonic stand for?", lvl:1, opts:["Cyanide, hypotension, arrhythmias, metabolic acidosis, death", "Cough, angioedema, headache, anorexia, dizziness", "Calcium, hyperkalemia, acidosis, myopathy, diarrhoea", "Cardiac, hepatic, adrenal, muscular and dermal effects in every patient"], a:0, r:"Adverse effects, CHAMaD: cyanide, hypotension, arrhythmias, metabolic acidosis, death (Sec. XXV)."},
  {q:"What is the onset of nitroprusside?", lvl:1, opts:["About `30` minutes alone", "About `3` hours", "About `12` hours", "About `30` seconds"], a:3, r:"Table No. 3: nitroprusside onset about `30` seconds, with the effect disappearing within about `3` minutes after stopping the infusion (Sec. XXVI)."},
  {q:"Which antihypertensive causes a lupus-like syndrome?", lvl:1, opts:["Minoxidil given by mouth", "Hydralazine", "Nitroprusside given by infusion", "Fenoldopam given by infusion"], a:1, r:"Hydralazine adverse effects include a lupus-like syndrome (Sec. XXVI)."},
  {q:"How long does the hypotensive effect of hydralazine last?", lvl:1, opts:["Up to about `3` minutes", "Up to about `12` hours", "Up to about `30` seconds", "Up to about `48` hours"], a:1, r:"Duration of hypotensive effect: up to about `12` hours according to Goodman, despite a short half-life, because of binding to vascular tissue (Sec. XXVI)."},
  {q:"How does minoxidil sulfate relax vascular smooth muscle?", lvl:1, opts:["By blocking L-type calcium channels directly", "By releasing nitric oxide from the endothelium in every patient", "By opening potassium channels, hyperpolarizing the membrane", "By blocking alpha-1 receptors on the vessel"], a:2, r:"The effect results from the opening of potassium channels in smooth muscle membranes by minoxidil sulfate (Sec. XXVII)."},
  {q:"What is the characteristic adverse effect of minoxidil?", lvl:1, opts:["A lupus-like syndrome", "A dry persistent cough", "Gingival hyperplasia", "Hypertrichosis"], a:3, r:"Adverse effect is hypertrichosis; the most common use is for hair regrowth {OT} (Sec. XXVII)."},
  {q:"What is the main present-day indication for diazoxide?", lvl:1, opts:["Long-term control of essential hypertension", "Prevention of recurrent calcium stones", "Hypertension during the third trimester", "Hypoglycemia secondary to insulinoma"], a:3, r:"The main indication would be to treat hypoglycemia secondary to insulinoma, since it also inhibits the release of insulin (Sec. XXVII)."},
  {q:"Which receptor does fenoldopam act on?", lvl:1, opts:["The dopamine D2 receptor alone", "The dopamine D1 receptor", "The alpha-2 adrenoceptor", "The beta-2 adrenoceptor"], a:1, r:"It acts primarily as an agonist of dopamine D1 receptors, resulting in dilation of peripheral arteries and natriuresis (Sec. XXVIII)."},
  {q:"In which condition must fenoldopam be avoided?", lvl:1, opts:["Asthma with wheeze", "Pregnancy at any stage", "Bilateral renal artery stenosis", "Glaucoma"], a:3, r:"It increases intraocular pressure, so avoid in patients with glaucoma: Fenoldopam, DOPA, Avoided in Glaucoma (Sec. XXVIII)."},
  {q:"How does a diuretic lower blood pressure in the first weeks?", lvl:1, opts:["By directly dilating the arterioles throughout the body alone", "By blocking the angiotensin receptor in the vessel wall", "By reducing cardiac output, since blood volume is reduced", "By slowing the heart rate through beta-1 blockade"], a:2, r:"It reduces blood pressure by initially reducing the cardiac output, since blood volume is also reduced {OT} (Sec. XXIX)."},
  {q:"After how long does cardiac output return to normal on a diuretic?", lvl:1, opts:["`6` to `8` hours", "`6` to `8` months", "`6` to `8` weeks", "It never returns to normal"], a:2, r:"After `6` to `8` weeks, cardiac output returns to normal, and the main mechanism becomes a lowered peripheral vascular resistance (Sec. XXIX)."},
  {q:"What is the most common adverse effect of diuretics named in this module?", lvl:1, opts:["Hyponatremia", "Hyperkalemia with acidosis", "Hypercalcemia with stones", "Hyperglycemia with ketosis"], a:0, r:"The most common adverse effect of diuretics is hyponatremia {OT} (Sec. XXIX)."},
  {q:"Why are carbonic anhydrase inhibitors not used in hypertension?", lvl:1, opts:["Because they cause a dangerous and immediate hyperkalemia in every patient", "Because sodium can still be reabsorbed in other parts of the kidney", "Because they cannot be absorbed when given by mouth", "Because they raise blood pressure rather than lowering it"], a:1, r:"Because sodium can still be reabsorbed in other parts of the kidney, so its efficacy as a diuretic diminishes (Sec. XXIX)."},
  {q:"What does hyperGLUC stand for?", lvl:1, opts:["Hyperglycemia, hypoglycemia, hyperuricemia and hypocalcemia", "Hyperglycemia, hyperlipidemia, hyperuricemia and hypercalcemia", "Hyperkalemia, hyperlipidemia, hyperuricemia and hypercalcemia alone", "Hyperglycemia, hyperlipidemia, hyperkalemia and hypercalcemia"], a:1, r:'**Adverse effect: "hyperGLUC", for hyperglycemia, hyperlipidemia, hyperuricemia giving gout, and hypercalcemia** (Sec. XXX).'},
  {q:"Why is a thiazide preferred over a loop diuretic in uncomplicated hypertension?", lvl:1, opts:["Thiazides remove far more sodium per dose given in every patient", "Thiazides have no effect on the serum potassium", "Loop diuretics cannot be given by mouth at all", "Thiazides provide longer-lasting blood pressure reduction"], a:3, r:"Thiazides provide longer-lasting blood pressure reduction and are better for chronic and maintenance treatment (Sec. XXX)."},
  {q:"Which thiazide is preferred, and why?", lvl:1, opts:["Chlorthalidone, for its long half-life", "Hydrochlorothiazide, for its low cost alone", "Indapamide, for its renal selectivity", "Bendroflumethiazide, for its potency"], a:0, r:"Among thiazides, chlorthalidone is preferred because it has a long half-life giving a prolonged duration of action (Sec. XXX)."},
  {q:"When are potassium-sparing diuretics indicated in hypertension?", lvl:1, opts:["Only for resistant hypertension or with hyperaldosteronemia", "As the first-line agent for every hypertensive patient", "Only during the second and third trimester of pregnancy alone", "Only when the serum potassium is already above normal"], a:0, r:"Potassium-sparing diuretics are only indicated for resistant hypertension or in cases with hyperaldosteronemia (Sec. XXXI)."},
  {q:"Which suffix belongs to the renin antagonists?", lvl:1, opts:["-pril, as in captopril", "-sartan, as in losartan", "-olol, as in metoprolol", "-kiren"], a:3, r:"Renin antagonists: -kiren, for example aliskiren, the prototype drug (Sec. XXXII)."},
  {q:"Which suffix belongs to the ACE inhibitors?", lvl:1, opts:["-sartan, as in losartan", "-kiren, as in aliskiren", "-pril", "-dipine, as in nifedipine"], a:2, r:"ACE inhibitors: -pril, for example captopril, the prototype drug (Sec. XXXII)."},
  {q:"How do beta blockers fit into the RAAS drug classes?", lvl:1, opts:["They block the angiotensin receptor directly in the vessel in every patient", "They block beta-1 receptors in the kidney, lowering renin release", "They inhibit the converting enzyme in the lung endothelium", "They antagonise aldosterone at its cytoplasmic receptor"], a:1, r:"Beta blockers block beta-1 receptors in the kidney, lowering renin release, lowering RAAS activity, lowering blood pressure (Sec. XXXII)."},
  {q:"Which other substance does ACE break down?", lvl:1, opts:["Aldosterone itself", "Norepinephrine", "Atrial natriuretic peptide", "Bradykinin"], a:3, r:"Another effect of ACE is to break down bradykinin (Sec. XXXIII)."},
  {q:"Why do ACE inhibitors cause a dry cough?", lvl:1, opts:["Decreased bradykinin, since its synthesis is blocked alone", "Direct irritation of the bronchial epithelium", "Increased bradykinin, since its degradation is blocked", "Reflex stimulation from the fall in blood pressure"], a:2, r:"Increased bradykinin causes dry cough, the common adverse effect of ACE inhibitors (Sec. XXXIII)."},
  {q:"Why do ARBs cause less cough than ACE inhibitors?", lvl:1, opts:["They block the cough reflex at the brainstem", "They do not affect bradykinin metabolism at all", "They are not absorbed from the gastrointestinal tract", "They raise prostaglandins and so suppress the cough"], a:1, r:"For ARBs, they directly block angiotensin II type 1 receptors, having no effect with bradykinin, leading to less cough (Sec. XXXIII)."},
  {q:"Into which three pathways do the effects of angiotensin II branch?", lvl:1, opts:["Cardiac, pulmonary and hepatic function systems", "Sympathetic, parasympathetic and enteric nerves", "Glomerular, tubular and collecting duct function at any dose in every patient", "Peripheral resistance, renal function and cardiovascular structure"], a:3, r:"The effects of angiotensin II branch into three pathways: peripheral resistance, renal function and cardiovascular structure {BK} (Sec. XXXIV)."},
  {q:"Which branch of angiotensin II action gives the ACUTE pressor response?", lvl:1, opts:["The peripheral resistance branch", "The renal function branch", "The cardiovascular structure branch", "The bradykinin degradation branch"], a:0, r:"Peripheral resistance: result, acute pressor response (Sec. XXXIV)."},
  {q:"Which branch of angiotensin II action gives cardiac and vascular remodeling?", lvl:1, opts:["The peripheral resistance branch", "The cardiovascular structure branch", "The renal function branch of the system", "The adrenal medullary branch of the system"], a:1, r:"**Cardiovascular structure: result, cardiac and vascular remodeling** (Sec. XXXIV)."},
  {q:"Which four effects of ACE inhibition converge to lower blood pressure?", lvl:1, opts:["More sympathetic output, vasoconstriction, more sodium retention, less bradykinin in every patient", "Less sympathetic output, vasodilation, less sodium and water retention, more bradykinin", "Less heart rate, less contractility, less renin, less aldosterone secretion", "More renin, more angiotensin, more aldosterone and more bradykinin together"], a:1, r:"The four effects: decreased sympathetic output, increased vasodilation, decreased sodium and water retention, increased bradykinin (Sec. XXXV)."},
  {q:"Why do ACE inhibitors NOT cause reflex tachycardia?", lvl:1, opts:["Because they block beta-1 receptors as well", "Because they raise the heart rate directly", "Because of downregulation of the baroreceptor", "Because they do not lower the blood pressure alone"], a:2, r:"ACE inhibitors would not cause reflex tachycardia because of the downregulation of the baroreceptor (Sec. XXXV)."},
  {q:"What does the C stand for in the CAPTOPRIL mnemonic?", lvl:1, opts:["Calcium rise, from tubular effects alone", "Cough, which is bradykinin mediated", "Cardiac failure as a complication", "Confusion from a cerebral effect"], a:1, r:"**C: cough, bradykinin mediated** (Sec. XXXVI)."},
  {q:"When is an ACE inhibitor teratogenic?", lvl:1, opts:["Only in the first two weeks after conception", "In the second or third trimester of pregnancy", "Only during breastfeeding after delivery", "At no stage, since they are safe in pregnancy alone"], a:1, r:"Teratogenic when given on the second or third trimester of pregnancy, with oliguria, anuria and renal problems in the fetus (Sec. XXXVI)."},
  {q:"Which four drug classes must not be given concomitantly?", lvl:1, opts:["ACE inhibitors, ARBs, beta blockers and aliskiren", "Thiazides, loop diuretics, spironolactone and amiloride", "Calcium channel blockers, nitrates, statins and aspirin", "Clonidine, methyldopa, reserpine and guanethidine"], a:0, r:"ACE, ARB, beta blockers and aliskiren should not be given concomitantly {OT} (Sec. XXXVI)."},
  {q:"Which two ACE inhibitors need NO hepatic conversion to an active metabolite?", lvl:1, opts:["Enalapril and ramipril", "Benazepril and fosinopril", "Perindopril and moexipril", "Captopril and lisinopril"], a:3, r:"All of the listed drugs would have hepatic metabolites, except captopril and lisinopril (Sec. XXXVI)."},
  {q:"Why are enalapril and lisinopril more commonly used than captopril?", lvl:1, opts:["They are the only two that are eliminated by the kidney", "They are the only two safe during pregnancy at any stage in every patient", "Their longer half-life means fewer doses per day and better compliance", "They are the only two that do not cause a dry cough"], a:2, r:"What are more commonly used are enalapril and lisinopril, due to their longer half-life, in order to account for patient compliance (Sec. XXXVI)."},
  {q:"What is the half-life of lisinopril?", lvl:1, opts:["`2.2` hours", "`0.62` hours", "`48` hours", "`12` hours"], a:3, r:"Table No. 5: lisinopril, half life `12` hours (Sec. XXXVI)."},
  {q:"Which ARB is listed for heart failure?", lvl:1, opts:["Olmesartan given daily", "Eprosartan given daily", "Azilsartan given daily", "Candesartan"], a:3, r:"**Candesartan, for heart failure** (Sec. XXXVII)."},
  {q:"Which ARB is listed for stroke prophylaxis and diabetes?", lvl:1, opts:["Telmisartan given daily", "Valsartan given daily", "Losartan", "Eprosartan given daily"], a:2, r:"Losartan, for stroke prophylaxis and diabetes mellitus (Sec. XXXVII)."},
  {q:"Which ARB needs no dosage adjustment in renal or biliary insufficiency?", lvl:1, opts:["Olmesartan", "Losartan given once daily", "Telmisartan given once daily", "Candesartan given once daily"], a:0, r:"Olmesartan does not require dosage adjustment in either renal or biliary insufficiency {OT} (Sec. XXXVII)."},
  {q:"Why might an ARB inhibit angiotensin action more completely than an ACE inhibitor?", lvl:1, opts:["Because other enzymes besides ACE can generate angiotensin", "Because an ARB is absorbed far more completely by mouth alone", "Because an ARB also blocks the renin enzyme directly", "Because an ARB prevents aldosterone synthesis entirely"], a:0, r:"It has the potential for more complete inhibition of angiotensin action compared to ACE inhibitors, because there are other enzymes that can generate angiotensin aside from ACE {OT} (Sec. XXXVII)."},
  {q:"According to Table No. 8, what happens to total peripheral resistance with every class?", lvl:1, opts:["It rises in every single class listed", "It falls", "It is unchanged in every class listed", "It falls only with the vasodilator classes"], a:1, r:"Every row in Table No. 8 shows a fall in total peripheral resistance, which is the common endpoint of all antihypertensive treatment (Sec. XXXVIII)."},
  {q:"According to Table No. 8, what happens to plasma renin activity on a diuretic?", lvl:1, opts:["It decreases markedly", "It remains unchanged", "It increases", "It falls to zero entirely"], a:2, r:"Table No. 8, diuretics row: plasma renin activity increased (Sec. XXXVIII)."},
  {q:"According to Table No. 9, which three groups provoke MINIMAL compensation?", lvl:1, opts:["Vasodilators, alpha blockers and ganglion blockers", "Calcium channel blockers, nitrates and alpha agonists", "Centrally acting agents, minoxidil and fenoldopam", "Diuretics, beta blockers and the RAAS drugs"], a:3, r:"Table No. 9: diuretics, beta blockers and the angiotensin and renin antagonists all show minimal compensation (Sec. XXXIX)."},
  {q:"Which vasodilator provokes MARKED salt and water retention and marked tachycardia?", lvl:1, opts:["Hydralazine given by mouth", "Nifedipine given by mouth", "Nitroprusside given by infusion", "Minoxidil"], a:3, r:"Table No. 9: minoxidil, marked salt and water retention, marked tachycardia (Sec. XXXIX)."},
  {q:"According to Table No. 10, which class most commonly causes postural hypotension?", lvl:1, opts:["Thiazide diuretics such as bendroflumethiazide", "AT1 antagonists such as the drug losartan", "Calcium antagonists such as the drug nifedipine alone", "Alpha-1 adrenoceptor antagonists such as doxazosin"], a:3, r:"Table No. 10: alpha-1 adrenoceptor antagonists, for example doxazosin, postural hypotension common (Sec. XL)."},
  {q:"According to Table No. 11, what is a COMPELLING contraindication to a beta blocker?", lvl:1, opts:["Metabolic syndrome and glucose intolerance", "Psoriasis and depression in the patient", "Being an athlete or physically active person", "Asthma, and AV block grade 2 to 3"], a:3, r:"Table No. 11, beta blockers: compelling contraindications are asthma and AV block grade 2 to 3; the rest are possible contraindications (Sec. XL)."},
  {q:"According to Table No. 11, what is the compelling contraindication to a thiazide?", lvl:1, opts:["Pregnancy at any stage", "Hypokalemia alone", "Erectile dysfunction", "Gout"], a:3, r:"Table No. 11, diuretics, thiazides: compelling contraindication is gout (Sec. XL)."},
  {q:"What nonpharmacologic measures does Table No. 6 give?", lvl:1, opts:["Weight reduction even without sodium restriction, and regular exercise", "Strict sodium restriction alone without any weight change in every patient", "Complete bed rest with no exercise permitted at all", "Fluid restriction to under one litre each day"], a:0, r:"Table No. 6: weight reduction even without sodium restriction; regular exercise (Sec. XLI)."},
  {q:"What are the first-line drugs under the 2025 AHA guideline, as the trans gives them?", lvl:1, opts:["Beta blockers, alpha blockers, nitrates and statins", "Loop diuretics, spironolactone, clonidine and hydralazine alone", "Minoxidil, diazoxide, fenoldopam and nitroprusside", "ACE inhibitors, ARBs, thiazides and calcium channel blockers"], a:3, r:"Based on the 2025 AHA guideline, the first-line drugs would still be ACE, ARB, thiazide and CCB (Sec. XLI)."},
  {q:"At what blood pressure is combination therapy indicated?", lvl:1, opts:["At or above `120` over `80`", "At or above `180` over `120`", "Only above `200` over `130`", "At or above `140` over `90`"], a:3, r:"If the blood pressure is at or above `140` over `90`, combination therapy with two drugs would be indicated (Sec. XLI)."},
  {q:"What is a classic feature of malignant hypertension?", lvl:1, opts:["Peripheral pedal edema alone", "Hypertensive encephalopathy", "A dry persistent nocturnal cough", "Hypertrichosis of the face and arms"], a:1, r:"Hypertensive encephalopathy is a classic feature of malignant hypertension (Sec. XLII)."},
  {q:"By how much should blood pressure be lowered initially in a hypertensive crisis?", lvl:1, opts:["About `75%` of the reading", "To an entirely normal value", "By at least half of the reading", "About `25%`"], a:3, r:"Gradual reduction: lower blood pressure by about `25%` initially (Sec. XLII)."},
  {q:"Above what level should the diastolic pressure be kept in a crisis?", lvl:1, opts:["`60` to `70` mm Hg", "`130` to `140` mm Hg alone", "`100` to `110` mm Hg", "`80` to `85` mm Hg"], a:2, r:"Target diastolic: keep diastolic blood pressure above `100` to `110` mm Hg (Sec. XLII)."},
  {q:"Why is a rapid drop in pressure dangerous in a crisis?", lvl:1, opts:["Quick normalization causes an immediate cardiac arrhythmia", "Quick normalization precipitates acute renal tubular necrosis in every patient", "Quick normalization can injure the brain by lowering cerebral blood flow", "Quick normalization causes a rebound hypertensive surge"], a:2, r:"Risk of rapid drop: quick normalization can lead to brain injury due to decreased cerebral blood flow (Sec. XLII)."},
  {q:"Which calcium channel blockers are used for hypertensive emergencies?", lvl:1, opts:["Amlodipine and felodipine alone", "Verapamil and diltiazem", "Nicardipine and clevidipine", "Nifedipine and lacidipine"], a:2, r:"Table No. 7: calcium channel blockers, nicardipine and clevidipine (Sec. XLII)."},
  {q:"Which adrenergic antagonists are listed for hypertensive emergencies?", lvl:1, opts:["Propranolol, atenolol and pindolol", "Prazosin, doxazosin and terazosin", "Phentolamine, esmolol and labetalol", "Clonidine, methyldopa and reserpine alone"], a:2, r:"Table No. 7: adrenergic receptor antagonists, phentolamine, esmolol and labetalol (Sec. XLII)."}
  ]},
  {key:"exam2", label:"Application and Analysis", items:[
  {q:"A patient's blood pressure is high because peripheral resistance is raised. Which class attacks that term most directly?", lvl:3, opts:["Vasodilators, which widen the arteriolar radius", "Beta blockers, which slow the heart rate", "Loop diuretics, which lower the blood volume alone", "Digoxin, which raises cardiac contractility"], a:0, r:"Vasodilation gives an increased arteriolar radius, which gives a decreased PVR, which gives a decreased blood pressure (Sec. XX)."},
  {q:"Why does a fall in sodium delivery to the DCT raise blood pressure?", lvl:3, opts:["The DCT directly senses pressure and constricts the arteriole in every patient", "Sodium itself is the vasoconstrictor that the tubule releases", "Less sodium delivery means more water is lost in the urine", "The macula densa senses it and renin is secreted, activating the RAAS"], a:3, r:"Sodium delivery will stimulate renin secretion in the macula densa; when there is a fall in sodium and beta-1 receptor stimulation, renin is secreted {MK} (Sec. VI)."},
  {q:"A patient on clonidine has a heart rate of 80 instead of 100. What has happened?", lvl:3, opts:["The drug directly blocks the beta-1 receptor on the heart in every patient", "Only `80%` of norepinephrine is released, so less beta-1 stimulation", "The drug has slowed conduction through the AV node", "The baroreceptor has been destroyed by the treatment"], a:1, r:"Without clonidine, `100%` is released; in the presence of clonidine, `80%` is released; in the absence of clonidine the heart rate is `100`, and in its presence `80` (Sec. IX)."},
  {q:"A patient on clonidine develops ankle edema and breathlessness. What should be added?", lvl:3, opts:["A diuretic, because the compensatory response is salt and water retention", "A beta blocker, because the problem is reflex tachycardia in every patient", "A second alpha-2 agonist at a higher daily dose", "Nothing, since the symptoms will settle on their own"], a:0, r:"The only effect would be sodium and water retention; raised blood volume can cause pulmonary congestion and edema. To address this compensatory effect, give a diuretic (Sec. IX)."},
  {q:"Why does an alpha-1 blocker, unlike clonidine, produce reflex tachycardia?", lvl:3, opts:["It directly stimulates the beta-1 receptors of the heart", "Beta-1 is left unblocked, so the reflex rise in heart rate still happens", "It abolishes the baroreceptor reflex at the brainstem level in every patient", "It raises circulating catecholamines by a central action"], a:1, r:"Alpha-1 blockers only inhibit alpha-1; since beta-1 is not inhibited, the heart rate will still increase, so there IS reflex tachycardia with alpha blockers {MK} (Sec. IX)."},
  {q:"A pregnant woman with hypertension is on an ACE inhibitor. What should be done?", lvl:3, opts:["Continue the ACE inhibitor until delivery", "Switch to methyldopa or labetalol", "Add an ARB to improve blood pressure control", "Switch to a thiazide diuretic given each morning"], a:1, r:"Methyldopa is used for hypertension during pregnancy, and methyldopa and labetalol are the two named drugs; ACE inhibitors are teratogenic in the second and third trimester (Sec. X, XXXVI)."},
  {q:"A patient stops clonidine abruptly and the blood pressure rebounds higher than before. Why?", lvl:3, opts:["Downregulation during treatment leaves the receptors supersensitive", "The drug has accumulated and is now being released", "The kidney has permanently increased its renin output in every patient", "The baroreceptors have been reset to a higher level"], a:0, r:"They would cause rebound hypertension because of supersensitivity: there will be downregulation initially, so once norepinephrine is released, supersensitivity occurs (Sec. X)."},
  {q:"A patient on reserpine becomes profoundly depressed. Which property explains this?", lvl:3, opts:["It depletes cerebral as well as peripheral amines", "It blocks nicotinic receptors in the brain directly", "It raises bradykinin levels in the central nervous system", "It causes a profound and sustained hypoglycemia"], a:0, r:"Blood pressure reduction: effects are mainly due to depletion of peripheral and cerebral amines. It can cause sedation, mental depression and parkinsonism by depleting brain amines (Sec. XI)."},
  {q:"Why does a ganglion blocker cause BOTH constipation and orthostatic hypotension?", lvl:3, opts:["It blocks only the parasympathetic supply to the gut in every patient", "The ganglion is shared, so both autonomic limbs are blocked", "It blocks only the sympathetic supply to the vessels", "It acts directly on gut and vascular smooth muscle"], a:1, r:"Inhibiting these acetylcholine nicotinic receptors blocks signal transmission at the ganglionic level, effectively shutting down autonomic output, giving both sympathoplegia and parasympathoplegia (Sec. XII)."},
  {q:"A diabetic hypertensive needs a beta blocker after a myocardial infarction. Which is appropriate?", lvl:3, opts:["Propranolol, the non-selective prototype agent", "Pindolol, a partial agonist beta blocker", "Metoprolol, a cardioselective beta-1 blocker", "Timolol, as eye drops for the blood pressure"], a:2, r:"Metoprolol and atenolol: hypertension with asthma, diabetes, or peripheral vascular disease (Sec. XV)."},
  {q:"Why can beta blockade mask hypoglycemia in a diabetic?", lvl:3, opts:["Beta-1 blockade lowers the renal clearance of insulin at any dose in every patient", "Beta-2 blockade blocks glycogenolysis and the adrenergic warning signs", "The drug raises insulin secretion from the pancreas", "The drug directly lowers the blood glucose level"], a:1, r:"Metabolic effects: blocks glycogenolysis, gluconeogenesis, which is why glucose intolerance is a listed precaution (Sec. XIII)."},
  {q:"A patient with bradyarrhythmia needs a beta blocker. Which group fits best?", lvl:3, opts:["A non-selective agent such as propranolol by mouth", "A partial agonist such as pindolol, acebutolol or penbutolol", "An ultra-short acting agent such as intravenous esmolol alone", "An alpha and beta blocker such as oral labetalol"], a:1, r:"Pindolol, acebutolol and penbutolol: partial agonist, particularly beneficial for patients with bradyarrhythmias or peripheral vascular disease (Sec. XV)."},
  {q:"Why is a vasodilator alone a poor first choice in a newly diagnosed hypertensive?", lvl:3, opts:["It cannot lower the blood pressure without a diuretic present", "It causes an immediate and irreversible fall in renal function in every patient", "Reflex tachycardia raises cardiac workload and aggravates the condition", "It is contraindicated in every patient under sixty years old"], a:2, r:"If you were to give a vasodilator instead, it could cause reflex tachycardia, which increases cardiac workload and aggravates the condition (Sec. XVI)."},
  {q:"A man with hypertension and benign prostatic hyperplasia needs one drug for both. Which?", lvl:3, opts:["Metoprolol, a beta-1 blocker", "Prazosin, an alpha-1 blocker", "Spironolactone, an aldosterone antagonist", "Hydralazine, a direct vasodilator agent"], a:1, r:"Prazosin is used primarily in men with concurrent hypertension and benign prostatic hyperplasia (Sec. XVII)."},
  {q:"A patient with pheochromocytoma needs an alpha blocker. Which is preferred and why?", lvl:3, opts:["Prazosin, because it is alpha-1 selective alone", "Tamsulosin, because it is uroselective", "Phenoxybenzamine, because it is irreversible", "Labetalol, because it blocks beta as well"], a:2, r:"Indicated only in hypertension with pheochromocytoma; phenoxybenzamine is preferred because it is irreversible (Sec. XVII)."},
  {q:"Why would a non-selective alpha blocker raise norepinephrine release?", lvl:3, opts:["It stimulates the adrenal medulla to release more alone", "It prevents the reuptake of released transmitter", "It inhibits the enzyme that breaks down the amine", "It also blocks the presynaptic alpha-2 autoreceptor"], a:3, r:"**Blocking alpha-2 receptors would increase norepinephrine release**, which is why alpha-1 selective agents are preferred for hypertension (Sec. XVIII)."},
  {q:"An elderly man faints after his first dose of doxazosin at breakfast. What went wrong?", lvl:3, opts:["The dose was too low to control his blood pressure at any dose in every patient", "He developed an allergic reaction to the drug", "The drug caused a sudden hyperkalemic arrhythmia", "The first-dose effect: he should have taken it at bedtime and started lower"], a:3, r:"After the first dose, blood pressure may fall markedly, especially upon standing. Start with a low dose; take the first dose at bedtime; rise slowly (Sec. XIX)."},
  {q:"A patient on a vasodilator has a rising heart rate AND ankle edema. What combination is needed?", lvl:3, opts:["A beta blocker for the tachycardia and a diuretic for the fluid", "Two more vasodilators at a lower dose each", "A second alpha blocker added at bedtime", "Nothing: both will settle within a few weeks at any dose in every patient"], a:0, r:"Beta blocker: controls reflex tachycardia. Diuretic: controls sodium and water retention (Sec. XXI)."},
  {q:"Why does short-acting nifedipine provoke reflex tachycardia more than amlodipine?", lvl:3, opts:["Amlodipine blocks the beta-1 receptor as well as calcium in every patient", "Nifedipine acts on cardiac rather than vascular channels", "The rapid fall in pressure activates the baroreceptor reflex strongly", "Amlodipine causes a rise in blood pressure at first"], a:2, r:"The concern is the rapid onset and rapid blood pressure reduction, and the resulting compensatory cardiovascular responses (Sec. XXII)."},
  {q:"A patient on amlodipine has bilateral ankle swelling with no breathlessness. What is the mechanism?", lvl:3, opts:["Salt and water retention from aldosterone activation at any dose in every patient", "Left ventricular failure from negative inotropy", "Hypoalbuminemia from a renal protein loss", "Arteriolar dilation raises capillary hydrostatic pressure, pushing fluid out"], a:3, r:"Amlodipine dilates only arterioles and not the venules, giving increased capillary pressure and permeability, giving expulsion of fluid into the surrounding tissue (Sec. XXIII)."},
  {q:"A patient on verapamil is started on digoxin. What is the concern?", lvl:3, opts:["Verapamil inhibits CYP3A4 and P-glycoprotein, raising digoxin levels", "Verapamil increases the renal clearance of digoxin", "Digoxin blocks the absorption of verapamil from the gut", "The two drugs antagonise each other at the calcium channel in every patient"], a:0, r:"They inhibit CYP3A4 and P-glycoprotein, so they can increase levels and toxicity of drugs such as digoxin and other CYP3A4 substrates (Sec. XXIV)."},
  {q:"A patient on diltiazem is started on rifampin for tuberculosis. What happens?", lvl:3, opts:["Rifampin inhibits CYP3A4, so diltiazem levels rise", "Rifampin displaces diltiazem from its protein binding", "Rifampin induces CYP3A4, so the diltiazem effect falls", "Rifampin and diltiazem have no clinically relevant link"], a:2, r:"CYP3A4 inducers like rifampin, carbamazepine and phenytoin can decrease their effect (Sec. XXIV)."},
  {q:"Why does verapamil lower cardiac output more than nifedipine does?", lvl:3, opts:["It is absorbed far more completely than nifedipine is at any dose in every patient", "It has the greatest cardiac depression and the least vascular selectivity", "It also blocks the beta-1 receptor on the myocardium", "It raises peripheral resistance while lowering output"], a:1, r:"Figure No. 20: vascular selectivity is least with verapamil and cardiac depression is greatest with it (Sec. XXIV)."},
  {q:"A patient on a prolonged nitroprusside infusion develops acidosis and confusion. What should be given?", lvl:3, opts:["Sodium bicarbonate and nothing more", "An increased rate of the same infusion alone", "Intravenous potassium replacement", "Sodium thiosulfate or hydroxocobalamin"], a:3, r:"Cyanide is the major toxicity. Sodium thiosulfate provides a sulfur donor; hydroxocobalamin binds cyanide to form cyanocobalamin, which is nontoxic (Sec. XXV)."},
  {q:"Why does thiocyanate accumulate particularly in renal impairment?", lvl:3, opts:["It is made only in the kidney in renal disease", "It is cleared by the kidney, so impaired clearance lets it build up", "It binds to the renal tubular cells and is retained in every patient", "It is synthesised faster when the kidney is damaged"], a:1, r:"Thiocyanate forms from cyanide metabolism and can accumulate with prolonged use, especially in renal impairment (Sec. XXV)."},
  {q:"Why does nitroprusside lower preload as well as afterload?", lvl:3, opts:["It is the only vasodilator that dilates veins as well as arteries", "It directly reduces blood volume by a renal effect in every patient", "It slows the heart rate, giving more filling time", "It blocks the alpha-1 receptor of the venous wall"], a:0, r:"All of the vasodilators would dilate the artery; ONLY NITROPRUSSIDE would dilate BOTH the arteries and the veins (Sec. XXV)."},
  {q:"Why does hydralazine act for 12 hours when its half-life is about 1 hour?", lvl:3, opts:["It is stored in fat and released slowly over the day", "Its metabolite is more potent than the parent drug", "It induces a lasting change in the arteriolar structure at any dose in every patient", "It binds to vascular tissue, so the tissue effect outlasts the plasma level"], a:3, r:"This longer effect despite the short half-life may be due to binding to vascular tissue (Sec. XXVI)."},
  {q:"Why does hyperpolarization of the vascular smooth muscle cell relax it?", lvl:3, opts:["Hyperpolarization directly empties the calcium stores in every patient", "A stabilised resting membrane makes contraction less likely", "It activates guanylyl cyclase and raises cyclic GMP", "It blocks the alpha-1 receptor on the cell surface"], a:1, r:"Increased potassium permeability stabilizes the membrane at its resting potential and makes contraction less likely (Sec. XXVII)."},
  {q:"A patient with an insulinoma has recurrent hypoglycemia. Which antihypertensive-class drug is used?", lvl:3, opts:["Minoxidil, because it opens the same channels", "Diazoxide, because it inhibits insulin release", "Fenoldopam, because it is a dopamine agonist", "Nitroprusside, because it releases nitric oxide"], a:1, r:"The main indication would be to treat hypoglycemia secondary to insulinoma since it also inhibits the release of insulin; it would increase the blood sugar level (Sec. XXVII)."},
  {q:"A glaucoma patient is in a hypertensive emergency. Which parenteral agent should be avoided?", lvl:3, opts:["Fenoldopam, because it raises intraocular pressure", "Nitroprusside, because it is light sensitive in every patient", "Labetalol, because it blocks beta receptors", "Nicardipine, because it dilates arterioles"], a:0, r:"It increases intraocular pressure, so avoid in patients with glaucoma: Fenoldopam, DOPA, Avoided in Glaucoma (Sec. XXVIII)."},
  {q:"A hypertensive patient has been on a thiazide for three months. Which mechanism now predominates?", lvl:3, opts:["A fall in cardiac output from volume loss", "A fall in the resting heart rate", "A fall in peripheral vascular resistance", "A rise in the plasma renin activity"], a:2, r:"After `6` to `8` weeks cardiac output returns to normal, and the main mechanism of diuretics becomes decreased peripheral vascular resistance {OT} (Sec. XXIX)."},
  {q:"Why does a lower serum sodium lower peripheral resistance?", lvl:3, opts:["Sodium directly constricts the arterioles as an ion at any dose in every patient", "Low sodium raises the plasma oncotic pressure", "Sodium is responsible for vessel activity, so less sodium means less tone", "Low sodium blocks the angiotensin receptor"], a:2, r:"Hyponatremia: sodium is responsible for vessel activity; with less sodium, vessel activity diminishes, causing a decrease in the peripheral vascular resistance {OT} (Sec. XXIX)."},
  {q:"A hypertensive patient with an eGFR of 25 is on hydrochlorothiazide with no effect. What follows from the trans?", lvl:3, opts:["Double the hydrochlorothiazide dose and review at any dose in every patient", "Add a carbonic anhydrase inhibitor to help it", "Add a second thiazide from a different maker", "Switch to a loop diuretic, or to indapamide if a thiazide-type is wanted"], a:3, r:"Thiazide efficacy is reduced when GFR is under `30`. The exception is indapamide. If significant diuresis is needed in renal failure or low GFR, loop diuretics are preferred (Sec. XXX)."},
  {q:"Why does adding spironolactone to a thiazide help the blood pressure as well as the potassium?", lvl:3, opts:["It blocks the secondary aldosterone response that limits the thiazide", "It directly dilates the arterioles throughout the body", "It raises the thiazide level by blocking its metabolism in every patient", "It replaces the sodium that the thiazide has removed"], a:0, r:"Potassium-sparing diuretics are only indicated for resistant hypertension or hyperaldosteronemia, and the thiazide's own volume loss raises aldosterone (Sec. XXXI, and Case 4)."},
  {q:"A patient develops a dry cough three weeks after starting enalapril. What is the best next step?", lvl:3, opts:["Shift to an ARB, since efficacy is the same without the bradykinin effect", "Add a cough suppressant and continue the enalapril at any dose in every patient", "Stop all antihypertensive treatment immediately", "Double the enalapril dose to overcome the cough"], a:0, r:"How would you relieve the cough? Shift to ARB. Note that the efficacy of both ACE inhibitors and ARBs is the same (Sec. XXXIII)."},
  {q:"Why does an ACE inhibitor help diabetic nephropathy beyond lowering pressure?", lvl:3, opts:["It lowers intraglomerular pressure and proteinuria, retarding renal decline", "It directly repairs the glomerular basement membrane", "It raises the glomerular filtration rate substantially at any dose in every patient", "It replaces the insulin that the pancreas cannot make"], a:0, r:"Diabetic patients, first line for diabetes: it lowers intraglomerular pressure and proteinuria and retards the progression of renal insufficiency (Sec. XXXVI)."},
  {q:"A patient on an ACE inhibitor has a rising potassium. What is the mechanism?", lvl:3, opts:["The drug directly blocks the renal potassium channel", "Less angiotensin II means less aldosterone, so potassium is not secreted", "The drug shifts potassium out of cells into the plasma at any dose in every patient", "The drug impairs potassium absorption from the gut"], a:1, r:"Increased potassium: potassium is not secreted because aldosterone is not stimulated, which would aggravate hyperkalemia (Sec. XXXVI)."},
  {q:"A hypertensive patient with bilateral renal artery stenosis is given an ACE inhibitor. What is the risk?", lvl:3, opts:["Immediate and severe bronchospasm in the airways", "An irreversible fall in the serum potassium level", "A sudden rise in the plasma renin with no renal effect in every patient", "Reversible renal dysfunction, because efferent tone is removed"], a:3, r:"Bilateral renal artery stenosis is a compelling contraindication, and Table No. 10 lists reversible renal dysfunction in the presence of renal artery stenosis (Sec. XXXVII, XL)."},
  {q:"A patient with liver insufficiency needs an ACE inhibitor. Which two are suitable?", lvl:3, opts:["Enalapril and ramipril, which are converted hepatically", "Captopril and lisinopril, which need no hepatic conversion", "Benazepril and fosinopril, which are hepatically cleared alone", "Perindopril and trandolapril, which are long acting"], a:1, r:"All of the listed drugs would have hepatic metabolites, except captopril and lisinopril; these two would be the drug of choice for liver insufficiency patients (Sec. XXXVI)."},
  {q:"Why is captopril less used than lisinopril in day-to-day hypertension?", lvl:3, opts:["It is not absorbed when taken by mouth with food at any dose in every patient", "Its short half-life means more doses per day and worse compliance", "It is the only ACE inhibitor that causes cough", "It cannot be given to any patient with diabetes"], a:1, r:"Captopril is not indicated for hypertension; what are more commonly used are enalapril and lisinopril due to their longer half-life, to account for patient compliance (Sec. XXXVI)."},
  {q:"Why should an ACE inhibitor and an ARB not be combined?", lvl:3, opts:["They suppress the same axis, so hyperkalemia and renal risk add up", "They antagonise each other and cancel the effect", "The combination causes a severe and immediate cough", "The combination is teratogenic only when used together in every patient"], a:0, r:"ACE, ARB, beta blockers and aliskiren should not be given concomitantly {OT} (Sec. XXXVI)."},
  {q:"Which single row of Table No. 8 is the compensatory response written in numbers?", lvl:3, opts:["Arteriolar vasodilators, where rate, output, volume and renin all rise", "ACE inhibitors, where nothing changes but resistance", "Diuretics, where plasma volume falls and renin rises", "Beta blockers without intrinsic sympathomimetic activity in every patient"], a:0, r:"The arteriolar vasodilator row is the only one where heart rate, cardiac output, plasma volume AND renin all rise (Sec. XXXVIII)."},
  {q:"Why can diuretics, beta blockers and RAAS drugs be used alone long term?", lvl:3, opts:["They are the only classes that lower peripheral resistance alone", "Table No. 9 shows their compensatory responses are minimal", "They are the only classes that are safe in pregnancy", "They are the only classes that are given once daily"], a:1, r:"Table No. 9: diuretics, beta blockers and the angiotensin and renin antagonists all show minimal compensation (Sec. XXXIX)."},
  {q:"A patient on bendroflumethiazide has urinary frequency, gout and a low potassium. What does Table No. 10 call this?", lvl:3, opts:["An allergic reaction to the sulfonamide group", "Evidence of an underlying renal tubular disorder", "The expected thiazide adverse effect profile", "A sign of concurrent primary hyperaldosteronism"], a:2, r:"Table No. 10, thiazide diuretics: urinary frequency, gout, glucose intolerance, hypokalemia, hyponatremia (Sec. XL)."},
  {q:"Which patient characteristic is a POSSIBLE rather than a compelling contraindication to a beta blocker?", lvl:3, opts:["Asthma with documented bronchospasm", "AV block of the second or third degree in every patient", "Pregnancy in the second trimester", "Being an athlete or physically active person"], a:3, r:"Table No. 11: the compelling contraindications are asthma and AV block grade 2 to 3; athletes and physically active patients are a possible contraindication (Sec. XL)."},
  {q:"Why must the two drugs in a combination have different mechanisms?", lvl:3, opts:["Otherwise the two drugs will chemically react in the blood in every patient", "Otherwise the patient cannot take them at the same time", "Otherwise toxicity adds faster than effect and one loop is left free", "Otherwise the cost of treatment doubles with no benefit"], a:2, r:"Make sure that the chosen combined drugs have different mechanisms (Sec. XLI)."},
  {q:"Why is the diastolic kept above 100 to 110 in a hypertensive crisis?", lvl:3, opts:["Lower values would stop the kidney from filtering at all in every patient", "A chronically hypertensive brain needs the higher perfusion pressure", "Lower values would precipitate an immediate arrhythmia", "Lower values would cause rebound hypertension later"], a:1, r:"Risk of rapid drop: quick normalization can lead to brain injury due to decreased cerebral blood flow (Sec. XLII)."},
  {q:"A patient has a blood pressure of 190 over 125 with no evidence of organ damage. What is this called?", lvl:3, opts:["Hypertensive emergency", "Malignant hypertension", "Hypertensive urgency", "Hypertensive encephalopathy"], a:2, r:"Figure No. 27: hypertensive urgency is severely elevated blood pressure WITHOUT target-organ damage; emergency is with acute ongoing damage (Sec. XLII)."},
  {q:"Why does hypertensive encephalopathy need treating within hours?", lvl:3, opts:["It causes irreversible renal failure within two hours", "It always converts to a haemorrhagic stroke overnight", "It causes permanent blindness within six to eight hours in every patient", "Untreated it may progress over `12` to `48` hours to coma and death"], a:3, r:"If untreated, the syndrome may progress over a period of `12` to `48` hours to convulsions, stupor, coma, and even death (Sec. XLII)."},
  {q:"An asthmatic in a hypertensive emergency needs an adrenergic antagonist. Which is listed?", lvl:3, opts:["Labetalol or phentolamine, rather than a pure beta blocker", "Propranolol given as a slow intravenous push in every patient", "Atenolol given as a single oral loading dose", "Pindolol given as an intravenous infusion"], a:0, r:"Table No. 7: adrenergic receptor antagonists, phentolamine, esmolol and labetalol, and the asthma rules out a non-selective pure beta blocker (Sec. XLII)."},
  {q:"Why does an ACE inhibitor cause angioedema as well as cough?", lvl:3, opts:["Both are bradykinin mediated, since its degradation is blocked", "Both are immune reactions to the drug molecule", "Both result from the fall in angiotensin II itself in every patient", "Both result from the rise in the serum potassium"], a:0, r:"Cough, bradykinin mediated; angioedema, bradykinin mediated (Sec. XXXVI)."}
  ]},
  {key:"cases", label:"Clinical Integration", items:[
  {q:"A 32-year-old woman with hypertension wishes to become pregnant. Which drug is absolutely contraindicated in pregnancy?", lvl:4, opts:["Losartan", "Methyldopa taken twice each day", "Nifedipine taken once each day", "Propranolol taken twice each day"], a:0, r:"Losartan is an ARB, contraindicated in pregnancy because it can cause fetal harm, particularly by impairing fetal kidney development and reducing amniotic fluid (Sec. XLIII, introduction case)."},
  {q:"A 58-year-old woman stopped her blood pressure medication because of foot swelling that began shortly after starting it. Which drug is most likely?", lvl:4, opts:["Amlodipine", "Atenolol taken once each day", "Hydralazine taken twice each day", "Prazosin taken at night only"], a:0, r:"Amlodipine is a dihydropyridine calcium channel blocker, which dilates only arterioles and not venules, raising capillary pressure and giving pedal edema (Sec. XLIII, Case 1)."},
  {q:"A 73-year-old man falls at home after a recent change in his hypertension treatment. Which drug group is most likely responsible?", lvl:4, opts:["ACE inhibitors taken each morning", "Alpha-1 selective receptor blockers", "Arteriolar dilators taken each day alone", "Beta-1 selective receptor blockers"], a:1, r:"Venous pooling is normally prevented by alpha-receptor activation in vascular smooth muscle; thus orthostatic hypotension is caused or exacerbated by an alpha-1 blocker such as prazosin (Sec. XLIII, Case 2)."},
  {q:"Which drug and patient pairing is correct: captopril for a 70-year-old with diabetic nephropathy, losartan for a pregnant woman, nitroprusside for a pressure of 140 over 95, or propranolol for an asthmatic?", lvl:4, opts:["Losartan for the 25-year-old pregnant woman in every patient", "Nitroprusside for the man at 140 over 95", "Propranolol for the 50-year-old with asthma", "Captopril for the 70-year-old with diabetic nephropathy"], a:3, r:"Captopril is right because the woman is diabetic. Not losartan since the patient is pregnant. Not nitroprusside since it is not a hypertensive emergency. Not propranolol since the asthma would be exacerbated (Sec. XLIII, Case 3)."},
  {q:"A 45-year-old man on a thiazide has persistent hypertension, and spironolactone is added. What does that addition achieve?", lvl:4, opts:["It reduces the hyperuricemia caused", "It reduces the magnesium loss caused", "It reduces potassium loss", "It reduces sodium loss in the urine"], a:2, r:"The thiazide will cause hypokalemia; spironolactone was added to reduce potassium loss from the thiazide (Sec. XLIII, Case 4)."},
  {q:"A 33-year-old man started on an antihypertensive develops fatigue, a facial rash, joint aches, effusions and a positive antinuclear antibody. Which drug?", lvl:4, opts:["Hydralazine", "Propranolol given twice each day", "A thiazide diuretic each morning", "Nifedipine given once each day"], a:0, r:"The adverse effects of hydralazine include a lupus-like syndrome, along with sweating, headache, anorexia, palpitations, flushing and ischemic arrhythmias (Sec. XLIII, Case 5)."},
  {q:"A 52-year-old diabetic woman on lisinopril remains at 154 over 82 after a recent myocardial infarction. Which agent should be added?", lvl:4, opts:["Olmesartan added once daily", "Furosemide added each morning", "Clonidine added twice each day", "Metoprolol"], a:3, r:"The compelling indication is the recent myocardial infarction, and metoprolol is the named agent for hypertension with asthma, diabetes or peripheral vascular disease (Sec. XLIII, Case 6)."},
  {q:"A 53-year-old man at 230 over 120 is given an antihypertensive and then develops metabolic acidosis, headache, vertigo and confusion. Which drug?", lvl:4, opts:["Nitroprusside", "Clonidine given by mouth", "Furosemide given by infusion", "Metoprolol given intravenously"], a:0, r:"The most serious toxicity is related to accumulation of cyanide at a rate over `5` micrograms per kilogram per minute, giving metabolic acidosis, arrhythmias, excessive hypotension and death (Sec. XLIII, Case 7)."},
  {q:"A depressed patient is admitted with severe tachycardia after an overdose. Which of his drugs raises heart rate in a dose-dependent manner?", lvl:4, opts:["Minoxidil", "Captopril taken once each day", "Hydrochlorothiazide each morning", "Verapamil taken three times daily"], a:0, r:"Minoxidil opens potassium channels in vascular smooth muscle, and the sudden fall in blood pressure activates the sympathetic nervous system, giving reflex tachycardia (Sec. XLIII, Case 8)."},
  {q:"A hypertensive asthmatic who has had a myocardial infarction needs a beta blocker. Which do you give?", lvl:4, opts:["Propranolol, the non-selective prototype", "Metoprolol, a cardioselective agent", "Any beta blocker, since the class is equivalent", "No beta blocker at all, under any circumstance"], a:1, r:"You cannot give a non-selective beta blocker like propranolol, but should instead give a cardioselective one like metoprolol (Sec. XIV)."},
  {q:"A patient on methyldopa develops a tremor and a shuffling gait. What explains this?", lvl:4, opts:["A direct toxic effect on the cerebellar cortex", "Accumulation of the drug in the basal ganglia only in every patient", "An unrelated and coincidental Parkinson disease", "Inhibition of the dopaminergic mechanism in the hypothalamus"], a:3, r:"Toxicity is mediated by the inhibition of the dopaminergic mechanism in the hypothalamus, giving transient sedation, mental depression, dry mouth, decreased libido, parkinsonism signs and symptoms, and hyperprolactinemia (Sec. X)."},
  {q:"A woman on methyldopa has galactorrhoea. What is the mechanism?", lvl:4, opts:["An unrelated prolactin-secreting pituitary tumour", "Hyperprolactinemia from the dopaminergic blockade", "Direct stimulation of the breast tissue by the drug", "Fluid retention producing breast enlargement only"], a:1, r:"Toxicity is mediated by the inhibition of the dopaminergic mechanism in the hypothalamus, which includes hyperprolactinemia (Sec. X)."},
  {q:"A patient on guanethidine is started on an antidepressant and the blood pressure rises again. Why?", lvl:4, opts:["Antidepressants block catecholamine uptake, which guanethidine depends on", "The antidepressant directly raises the cardiac output", "The antidepressant displaces guanethidine from albumin", "The antidepressant increases renal clearance of the drug at any dose in every patient"], a:0, r:"Its effect relies on neuronal uptake. Substances that block or displace catecholamines, like cocaine or antidepressants, can block guanethidine's action (Sec. XI)."},
  {q:"A patient on a non-selective beta blocker reports cold hands and feet. Which blockade explains it?", lvl:4, opts:["Beta-1 blockade, which lowers the cardiac output only", "Alpha-1 blockade, which dilates the peripheral vessels in every patient", "Beta-2 blockade, which permits vasospasm in peripheral vessels", "The drug has nothing to do with this symptom"], a:2, r:"Beta-2 blockade may precipitate bronchospasm in asthmatics and vasospasm in patients with vasospastic disorders, and Table No. 10 lists cold hands and feet under beta blockers (Sec. XIII, XL)."},
  {q:"A patient with a pheochromocytoma is given a beta blocker first and becomes more hypertensive. What principle was missed?", lvl:4, opts:["Beta blockers are never used in any hypertensive patient in every patient", "A diuretic should always precede any other agent", "Nitroprusside should have been infused beforehand", "Alpha blockade with phenoxybenzamine is the indicated first step"], a:3, r:"Indicated only in hypertension with pheochromocytoma; phenoxybenzamine is preferred because it is irreversible, and unopposed alpha stimulation is what raises the pressure (Sec. XVII)."},
  {q:"A patient on a calcium channel blocker complains that his gums are swollen. What is this?", lvl:4, opts:["An allergic reaction requiring immediate withdrawal", "Gingival hyperplasia, which can occur with chronic use", "An unrelated periodontal infection needing antibiotics alone", "Angioedema from an unrecognised ACE inhibitor dose"], a:1, r:"Gingival hyperplasia: can occur with chronic calcium channel blocker use (Sec. XXIII)."},
  {q:"A patient with angina and hypertension needs one agent for both. Which calcium channel blocker group fits best?", lvl:4, opts:["The dihydropyridines, which raise heart rate by reflex in every patient", "The non-dihydropyridines, which lower myocardial oxygen demand", "The parenteral agents, which are for emergencies only", "None, because calcium channel blockers worsen angina"], a:1, r:"Non-DHP calcium channel blockers are particularly useful when you want to reduce myocardial oxygen demand and workload, such as in angina (Sec. XXIV)."},
  {q:"A patient is started on minoxidil for refractory hypertension. Which two drugs must usually accompany it?", lvl:4, opts:["A beta blocker and a diuretic", "Two different calcium channel blockers", "An ACE inhibitor and an ARB together", "An alpha blocker and a second vasodilator"], a:0, r:"Table No. 9: minoxidil causes marked salt and water retention and marked tachycardia, so both the beta blocker and the diuretic are required (Sec. XXXIX)."},
  {q:"A woman on minoxidil develops coarse hair growth on her face. What is this?", lvl:4, opts:["An endocrine effect of androgen excess", "An allergic dermatitis from the drug", "Hypertrichosis, the expected adverse effect", "Evidence of an underlying adrenal tumour alone"], a:2, r:"Adverse effect is hypertrichosis; the most common use is for hair regrowth {OT} (Sec. XXVII)."},
  {q:"A patient is admitted with a pressure of 240 over 130, blurred vision, confusion and vomiting. What is the target for the first hours?", lvl:4, opts:["An immediate fall to a completely normal value in every patient", "A fall of about `25%`, keeping diastolic above `100` to `110`", "A fall of about `75%` within the first hour", "No reduction at all until imaging is complete"], a:1, r:"Gradual reduction: lower blood pressure by about `25%` initially; target diastolic: keep diastolic blood pressure above `100` to `110` mm Hg (Sec. XLII)."},
  {q:"A patient's blood pressure is 142 over 92 at diagnosis. What does the trans advise?", lvl:4, opts:["A single drug at the lowest available dose", "Nonpharmacologic measures alone for one year in every patient", "Immediate admission for parenteral treatment", "Combination therapy with two drugs of different mechanisms"], a:3, r:"If the blood pressure is at or above `140` over `90`, combination therapy with two drugs would be indicated, and the chosen combined drugs must have different mechanisms (Sec. XLI)."},
  {q:"A patient with gout and hypertension is offered a thiazide. What does Table No. 11 say?", lvl:4, opts:["Gout is only a possible contraindication to a thiazide", "Gout is a COMPELLING contraindication to a thiazide", "Gout is unrelated to thiazide treatment entirely", "Thiazides are the drug of choice in gouty patients"], a:1, r:"Table No. 11, diuretics, thiazides: compelling contraindication is gout (Sec. XL)."},
  {q:"A patient on spironolactone has a creatinine of 2.8 mg per dL. What does Table No. 11 say?", lvl:4, opts:["This is a compelling contraindication for a man", "This is only a possible contraindication for anyone", "This value is irrelevant to the drug choice here", "Spironolactone becomes first line at this creatinine"], a:0, r:"Table No. 11, mineralocorticoid receptor antagonists: compelling contraindications are hyperkalemia and a serum creatinine over `2.5` mg per dL in men, over `2.0` mg per dL in women (Sec. XL)."},
  {q:"A patient on verapamil for hypertension develops severe left ventricular dysfunction. What does Table No. 11 say?", lvl:4, opts:["It is a compelling contraindication to the dihydropyridines alone", "It is only a possible contraindication to all the agents", "It has no bearing on calcium channel blocker choice", "It is a compelling contraindication to verapamil and diltiazem"], a:3, r:"Table No. 11, calcium channel blockers verapamil and diltiazem: compelling contraindications are AV block grade 2 to 3, severe left ventricular dysfunction and heart failure (Sec. XL)."},
  {q:"An athlete with mild hypertension is offered a beta blocker. How should that be weighed?", lvl:4, opts:["It is an absolute bar to beta blockade in every athlete", "It makes the beta blocker the preferred first-line choice alone", "It is a possible contraindication, to be judged case by case", "It is irrelevant, since exercise does not affect the drug"], a:2, r:"Possible contraindications and precautions are not formal contraindications, but rather patient characteristics that should be considered on an individual basis (Sec. XL)."},
  {q:"A patient on an ACE inhibitor develops swelling of the lips and tongue. What is the next step?", lvl:4, opts:["Reduce the dose and continue with close monitoring", "Switch to a different ACE inhibitor of the same class in every patient", "Stop it permanently: angioedema is a compelling contraindication", "Add an antihistamine and continue the same drug"], a:2, r:"Angioneurotic edema is a compelling contraindication to ACE inhibitors and ARBs alike (Sec. XXXVII, XL)."},
  {q:"A hypertensive patient with heart failure is being considered for an alpha blocker. What does Table No. 11 say?", lvl:4, opts:["Heart failure is the main indication for alpha blockers in every patient", "Heart failure is only a possible contraindication here", "Alpha blockers have no entry in that table at all", "Heart failure is a compelling contraindication to alpha blockers"], a:3, r:"Table No. 11, alpha blockers: compelling contraindication is heart failure (Sec. XL)."},
  {q:"A patient with depression needs an antihypertensive. Which two classes should be avoided?", lvl:4, opts:["ACE inhibitors and the angiotensin receptor blockers in every patient", "Dihydropyridines and the loop diuretic agents", "Alpha-1 blockers and the thiazide diuretic agents", "Central sympatholytics, and reserpine among the terminal blockers"], a:3, r:"Contraindications: depression. Clonidine is not recommended in a patient with hypertension and mental depression, and reserpine causes mental depression by depleting brain amines (Sec. X, XI, XL)."},
  {q:"A patient asks why he must come back for a potassium check after starting lisinopril. What is the reason?", lvl:4, opts:["The drug directly destroys potassium in the bloodstream in every patient", "Lisinopril causes severe potassium loss in the urine", "Less aldosterone means potassium is retained, so hyperkalemia can occur", "Potassium determines the correct dose of the drug"], a:2, r:"Increased potassium: potassium is not secreted because aldosterone is not stimulated, which would aggravate hyperkalemia (Sec. XXXVI)."},
  {q:"A patient with hypertension and chronic kidney disease is started on an ACE inhibitor. Why, despite the renal risk?", lvl:4, opts:["It is the only class that can be used at any eGFR", "It has no renal adverse effects in any patient", "It is specifically indicated in chronic kidney disease", "Kidney disease makes the cough less likely to occur alone"], a:2, r:"Indications of ACE inhibitors: hypertension; patients with chronic kidney disease; diabetic patients, first line for diabetes; heart failure; myocardial infarction (Sec. XXXVI)."},
  {q:"A diabetic with albuminuria is being chosen between an ACE inhibitor and an ARB. What does Batch 2028 say?", lvl:4, opts:["ACE inhibitors are always preferable in every diabetic", "Neither class should be used when albuminuria is present in every patient", "ARBs are preferable for reducing the risk of renal failure here", "Both should be given together for maximum protection"], a:2, r:"They are preferable to an ACE inhibitor in reducing the risk of renal failure in a diabetic patient with albuminuria {OT} (Sec. XXXVII)."},
  {q:"A patient on telmisartan develops hepatic impairment. What does the trans note?", lvl:4, opts:["Losartan and telmisartan clearance is affected by hepatic insufficiency", "Telmisartan is the one ARB cleared only by the kidney", "Telmisartan needs no adjustment in any form of impairment in every patient", "Telmisartan must be combined with an ACE inhibitor"], a:0, r:"Losartan and telmisartan clearance is affected by hepatic and not by renal insufficiency {OT} (Sec. XXXVII)."},
  {q:"A hypertensive patient is already on four drugs and remains uncontrolled. Which addition addresses the likely cause?", lvl:4, opts:["A fifth vasodilator at the maximum tolerated dose at any dose in every patient", "Spironolactone, since resistant hypertension is mostly hyperaldosteronism", "A second beta blocker from a different subclass", "Doubling the existing thiazide dose each morning"], a:1, r:"Mineralocorticoid inhibitors such as spironolactone are used in the treatment of resistant hypertension, which is mostly caused by hyperaldosteronism (Sec. VI)."},
  {q:"A nurse asks why the nitroprusside bag is wrapped in foil. What is the reason?", lvl:4, opts:["It is to prevent contamination of the line", "It is to keep the solution warm during infusion", "Nitroprusside is sensitive to light", "It is to hide the dose from the patient's view"], a:2, r:"**Nitroprusside is sensitive to light** (Sec. XXV)."},
  {q:"A patient in a hypertensive emergency also has acute pulmonary edema. Which parenteral agent gives both preload and afterload reduction?", lvl:4, opts:["Nitroprusside, the only agent that dilates veins as well as arteries", "Fenoldopam, which acts on dopamine D1 receptors at any dose in every patient", "Nicardipine, a parenteral dihydropyridine agent", "Esmolol, a very short acting beta blocker"], a:0, r:"All of the vasodilators would dilate the artery; ONLY NITROPRUSSIDE would dilate BOTH the arteries and the veins (Sec. XXV)."},
  {q:"A patient with hypertension develops hyperkalemia on an ACE inhibitor and is also on spironolactone. What is the mechanism?", lvl:4, opts:["Both reduce aldosterone action, so the effects on potassium add up", "Spironolactone raises the ACE inhibitor plasma level in every patient", "The ACE inhibitor blocks renal potassium filtration", "Hyperkalemia is unrelated to either of these drugs"], a:0, r:"Situations associated with higher risk of hyperkalemia, such as an ACE inhibitor, an ARB or diabetes, are a listed precaution for mineralocorticoid receptor antagonists (Sec. XL)."},
  {q:"A patient's chart lists an antihypertensive that causes first-dose hypotension and nothing else of note in Table No. 10. Which class?", lvl:4, opts:["Beta-adrenoceptor antagonists such as metoprolol alone", "AT1 antagonists such as the drug losartan", "Alpha-1 adrenoceptor antagonists such as doxazosin", "Calcium antagonists such as the drug nifedipine"], a:2, r:"Table No. 10: alpha-1 adrenoceptor antagonists, for example doxazosin, with postural hypotension common and first-dose hypotension listed as the other effect (Sec. XL)."},
  {q:"A patient on an antihypertensive develops ankle oedema and Table No. 10 is consulted. Which class is listed with exactly that?", lvl:4, opts:["Thiazide diuretics such as bendroflumethiazide", "Calcium antagonists such as nifedipine", "ACE inhibitors such as the drug enalapril", "Beta blockers such as the drug metoprolol"], a:1, r:"Table No. 10: calcium antagonists, for example nifedipine, other adverse effect ankle oedema (Sec. XL)."},
  {q:"A patient with chronic obstructive lung disease is being considered for a beta-1 blocker. What does the Table No. 11 footnote allow?", lvl:4, opts:["No patient with lung disease may ever receive a beta blocker in every patient", "Some such patients tolerate a beta-1 blocker without losing lung function", "Every such patient should receive a non-selective agent", "Lung function testing is unnecessary before prescribing"], a:1, r:"Some patients with chronic obstructive lung disease can be treated with beta-1 blockers without deterioration of lung function, whereas other patients may experience significant bronchoconstriction (Sec. XL)."},
  {q:"A patient has been told to taper rather than stop his propranolol. What is the risk of stopping abruptly?", lvl:4, opts:["Permanent loss of the antihypertensive effect", "An immediate and severe bronchospastic attack", "An irreversible atrioventricular conduction block in every patient", "Receptor upregulation and a rebound withdrawal syndrome"], a:3, r:"Abrupt discontinuation of beta blockers like propranolol can cause receptor upregulation and a rebound withdrawal syndrome. Both clonidine and propranolol must always be tapered off gradually (Sec. XIV)."}
  ]}
  ],
  match: [
  {key:"m1", label:"The blood pressure equation", pairs:[
    ["Blood pressure","Cardiac output times peripheral vascular resistance"],
    ["Determinants of cardiac output","Stroke volume and heart rate"],
    ["Determinants of peripheral resistance","Vascular structure and vascular function"],
    ["Rapid blood pressure regulator","The baroreceptor"],
    ["Long-term hormonal regulator","The renin angiotensin aldosterone system"],
    ["Main determinant of peripheral resistance","Arteriolar radius"]
  ]},
  {key:"m2", label:"Drug class to the ANS site it acts on", pairs:[
    ["Vasomotor centre","Methyldopa and clonidine"],
    ["Sympathetic nerve terminal","Guanethidine and reserpine"],
    ["Sympathetic ganglia","Trimethaphan"],
    ["Beta receptor","Propranolol and metoprolol"],
    ["Alpha-1 receptor","Prazosin and doxazosin"],
    ["Alpha-1 and alpha-2 receptors","Phenoxybenzamine and phentolamine"]
  ]},
  {key:"m3", label:"The central and terminal sympatholytics", pairs:[
    ["Inhibits the RELEASE of norepinephrine","Guanethidine"],
    ["Inhibits the STORAGE of norepinephrine","Reserpine"],
    ["Converted to a false transmitter in the vesicles","Methyldopa"],
    ["Blocks nicotinic receptors in the ganglia","Trimethaphan"],
    ["Named for hypertension in pregnancy, with labetalol","Methyldopa"],
    ["Not recommended with mental depression","Clonidine"],
    ["Blocked in action by cocaine and antidepressants","Guanethidine"],
    ["Causes sedation, depression and parkinsonism by depleting brain amines","Reserpine"]
  ]},
  {key:"m4", label:"Beta blocker to its patient", pairs:[
    ["The non-selective prototype, contraindicated in asthma","Propranolol"],
    ["Hypertension with asthma, diabetes or peripheral vascular disease","Metoprolol and atenolol"],
    ["Bradyarrhythmias or peripheral vascular disease","Pindolol, acebutolol and penbutolol"],
    ["Hypertensive emergencies","Esmolol"],
    ["Hypertension in pregnancy","Labetalol"],
    ["Peripheral artery disease","Carvedilol"],
    ["Also releases nitric oxide","Nebivolol"],
    ["Hypertension with migraine","Propranolol"]
  ]},
  {key:"m5", label:"Vasodilator to its mechanism", pairs:[
    ["Blocks L-type calcium channels in vessels","Nifedipine and amlodipine"],
    ["Blocks L-type calcium channels more in the heart","Verapamil and diltiazem"],
    ["Releases nitric oxide and dilates arteries and veins","Nitroprusside"],
    ["Arteriolar dilator causing a lupus-like syndrome","Hydralazine"],
    ["Opens potassium channels and causes hypertrichosis","Minoxidil sulfate"],
    ["Opens potassium channels and inhibits insulin release","Diazoxide"],
    ["Dopamine D1 agonist avoided in glaucoma","Fenoldopam"]
  ]},
  {key:"m6", label:"Toxicity to its drug", pairs:[
    ["Cyanide accumulation and metabolic acidosis","Nitroprusside"],
    ["A lupus-like syndrome with a positive antinuclear antibody","Hydralazine"],
    ["Hypertrichosis and marked reflex tachycardia","Minoxidil"],
    ["Raised intraocular pressure","Fenoldopam"],
    ["Pedal edema from arteriolar but not venular dilation","Amlodipine"],
    ["Gingival hyperplasia with chronic use","Calcium channel blockers"],
    ["Dry cough and angioedema, both bradykinin mediated","ACE inhibitors"],
    ["First-dose hypotension on standing","Prazosin and doxazosin"]
  ]},
  {key:"m7", label:"RAAS drug class to its suffix and prototype", pairs:[
    ["-pril","Captopril, the ACE inhibitor prototype"],
    ["-sartan","Losartan, the ARB prototype"],
    ["-kiren","Aliskiren, the renin antagonist prototype"],
    ["-one","Spironolactone, the aldosterone antagonist prototype"],
    ["-olol acting on renal beta-1","Metoprolol, lowering renin release"],
    ["Brain aminopeptidase inhibitor","Firibastat"]
  ]},
  {key:"m8", label:"ACE inhibitor pharmacokinetics, Table No. 5", pairs:[
    ["Half-life `2.2` hours, no hepatic conversion","Captopril"],
    ["Half-life `12` hours, no hepatic conversion","Lisinopril"],
    ["Half-life `11` to `12` hours, given twice daily","Enalapril"],
    ["Half-life `0.62` hours, hepatically converted","Benazepril"],
    ["Hepatically converted and NOT eliminated by the kidney","Fosinopril and moexipril"],
    ["The two choices in liver insufficiency","Captopril and lisinopril"]
  ]},
  {key:"m9", label:"ARB to its listed use", pairs:[
    ["Heart failure","Candesartan"],
    ["Diabetes mellitus","Irbesartan"],
    ["Stroke prophylaxis and diabetes","Losartan"],
    ["No dose adjustment in renal or biliary insufficiency","Olmesartan"],
    ["Clearance affected by hepatic and not renal insufficiency","Losartan and telmisartan"],
    ["Higher oral bioavailability than the rest","Azilsartan and irbesartan"]
  ]},
  {key:"m10", label:"Compensatory response, Table No. 9", pairs:[
    ["Minimal compensation","Diuretics, beta blockers and the RAAS drugs"],
    ["Salt and water retention","Clonidine and methyldopa"],
    ["Salt and water retention with slight tachycardia","Alpha-1 selective blockers"],
    ["Salt and water retention with moderate tachycardia","Hydralazine"],
    ["MARKED salt and water retention with marked tachycardia","Minoxidil"],
    ["Minor salt and water retention","Nifedipine and the calcium channel blockers"],
    ["Salt and water retention with tachycardia","Fenoldopam"]
  ]},
  {key:"m11", label:"Compelling contraindications, Table No. 11", pairs:[
    ["Pregnancy, angioedema, hyperkalemia, bilateral renal artery stenosis","ACE inhibitors"],
    ["Asthma, and AV block grade 2 to 3","Beta blockers"],
    ["Gout","Thiazide diuretics"],
    ["Heart failure","Alpha blockers"],
    ["Depression, and AV block grade 2 to 3","Central sympatholytic drugs"],
    ["AV block, severe left ventricular dysfunction, heart failure","Verapamil and diltiazem"],
    ["Hyperkalemia and a raised serum creatinine","Mineralocorticoid receptor antagonists"]
  ]},
  {key:"m12", label:"Hypertensive emergency drugs, Table No. 7", pairs:[
    ["Calcium channel blockers","Nicardipine and clevidipine"],
    ["Nitric oxide vasodilators","Parenteral nitroprusside"],
    ["Adrenergic receptor antagonists","Phentolamine, esmolol and labetalol"],
    ["Dopamine agonist","Fenoldopam"]
  ]},
  {key:"m13", label:"The nine cases and their answers", pairs:[
    ["Hypertensive woman planning pregnancy","Losartan is absolutely contraindicated"],
    ["New foot swelling soon after starting treatment","Amlodipine"],
    ["Falls at home after a treatment change","An alpha-1 selective blocker"],
    ["Diabetic nephropathy in a 70-year-old","Captopril"],
    ["Spironolactone added to a thiazide","To reduce potassium loss"],
    ["Facial rash, arthralgia and a positive antinuclear antibody","Hydralazine"],
    ["Post-infarction diabetic still hypertensive on lisinopril","Metoprolol"],
    ["Metabolic acidosis and confusion after emergency treatment","Nitroprusside"],
    ["Dose-dependent tachycardia after an overdose","Minoxidil"]
  ]},
  {key:"m14", label:"Numbers from this module", pairs:[
    ["Time for cardiac output to normalise on a diuretic","`6` to `8` weeks"],
    ["Nitroprusside onset","About `30` seconds"],
    ["Nitroprusside offset after stopping the infusion","About `3` minutes"],
    ["Hydralazine time to peak effect","`30` to `120` minutes"],
    ["Hydralazine duration of effect","Up to about `12` hours"],
    ["Lisinopril half-life","`12` hours"],
    ["Captopril half-life","`2.2` hours"],
    ["Initial reduction in a hypertensive crisis","About `25%`"],
    ["Diastolic floor in a hypertensive crisis","`100` to `110` mm Hg"],
    ["Pressure at which combination therapy is indicated","`140` over `90`"]
  ]}
  ],
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m24", value:{title:"M24 Summary Tables", tables:[
 {title:"The blood pressure equation", cols:["Term","Determinants","Drugs that attack it"], rows:[
  ["Cardiac output","Stroke volume and heart rate","Beta blockers for rate; diuretics for volume and so stroke volume"],
  ["Peripheral vascular resistance","Vascular structure and vascular function","Vasodilators, calcium channel blockers, alpha blockers, RAAS drugs"]
 ]},
 {title:"The two blood pressure regulators", cols:["Regulator","Speed","Mechanism"], rows:[
  ["Baroreceptor","Rapid","Carotid stretch; a fall in pressure disinhibits sympathetic discharge, giving alpha-1 vasoconstriction and beta-1 tachycardia"],
  ["RAAS","Hormonal and long term","Renin to angiotensin I to angiotensin II to aldosterone, giving vasoconstriction and salt and water retention"]
 ]},
 {title:"RAAS activators and the chain", cols:["Item","Detail"], rows:[
  ["Activator 1","A fall in blood pressure"],
  ["Activator 2","Stimulation of beta-1 receptors"],
  ["Activator 3","Decreased sodium delivery to the DCT, sensed by the macula densa"],
  ["Step 1","Renin converts angiotensinogen to angiotensin I"],
  ["Step 2","Endothelial ACE converts angiotensin I to angiotensin II"],
  ["Step 3","Angiotensin II is converted to angiotensin III in the adrenal gland and in the brain"],
  ["Step 4","Angiotensin II vasoconstricts and stimulates aldosterone"],
  ["Step 5","Aldosterone retains sodium and water, raising blood volume and cardiac output"]
 ]},
 {title:"Central sympatholytics", cols:["Item","Detail"], rows:[
  ["Drugs","Methyldopa and clonidine"],
  ["Mechanism","Presynaptic alpha-2 agonists that inhibit norepinephrine release"],
  ["Effect","Lowered cardiac output and lowered peripheral resistance"],
  ["Reflex tachycardia","None, because the reflex arm itself is suppressed"],
  ["Compensation","Salt and water retention, so add a diuretic"],
  ["Methyldopa's three actions","Alpha-2 agonism; conversion to alpha methylnorepinephrine; inhibition of dopa decarboxylase"],
  ["Pregnancy","Methyldopa and labetalol are the two named drugs"],
  ["Toxicity","Sedation, depression, dry mouth, decreased libido, parkinsonism, hyperprolactinemia, rebound hypertension"],
  ["Contraindications","Depression; AV block grade 2 to 3"]
 ]},
 {title:"Terminal and ganglionic sympatholytics", cols:["Drug","Mechanism","Key point"], rows:[
  ["Guanethidine","Inhibits norepinephrine RELEASE","Depends on neuronal uptake; blocked by cocaine and antidepressants"],
  ["Reserpine","Inhibits norepinephrine STORAGE","Depletes peripheral and cerebral amines; sedation, depression, parkinsonism"],
  ["Trimethaphan","Competitive antagonist at ganglionic nicotinic receptors","Both sympathoplegia and parasympathoplegia; obsolete"]
 ]},
 {title:"Beta blockade: what each receptor does", cols:["Receptor","Consequences of blockade"], rows:[
  ["Beta-1","Lowered heart rate, stroke volume, cardiac output and renin release"],
  ["Beta-2","Bronchospasm in asthmatics; vasospasm; lowered aqueous humor; blocked glycogenolysis and gluconeogenesis; lowered HDL with raised LDL and triglycerides"]
 ]},
 {title:"Which beta blocker for which patient", cols:["Drug","Indication"], rows:[
  ["Propranolol","Non-selective prototype; hypertension and migraine; contraindicated in asthma and AV block"],
  ["Metoprolol and atenolol","Hypertension with asthma, diabetes or peripheral vascular disease"],
  ["Pindolol, acebutolol, penbutolol","Partial agonists for bradyarrhythmias or peripheral vascular disease"],
  ["Esmolol","Hypertensive emergencies"],
  ["Labetalol","Hypertension in pregnancy"],
  ["Carvedilol","Hypertension with peripheral artery disease"]
 ]},
 {title:"Alpha blockers", cols:["Group","Drugs","Points"], rows:[
  ["Non-selective","Phenoxybenzamine, phentolamine","Only for hypertension with pheochromocytoma; phenoxybenzamine preferred because irreversible; postural hypotension and failure of ejaculation"],
  ["Alpha-1 selective","Prazosin, doxazosin, terazosin, alfuzosin, silodosin, indoramin","Hypertension with benign prostatic hyperplasia; first-dose effect with prazosin and doxazosin"],
  ["Uroselective","Tamsulosin","Alpha-1A preferential, improving urine flow"],
  ["Combined alpha and beta","Labetalol, carvedilol","Pregnancy and peripheral artery disease respectively"]
 ]},
 {title:"The four vasodilator mechanisms", cols:["Mechanism","Drugs"], rows:[
  ["Reduced calcium influx via L-type channels","Nifedipine, amlodipine, felodipine, lacidipine, verapamil, diltiazem"],
  ["Nitric oxide release","Nitroprusside, hydralazine, nitroglycerin"],
  ["Potassium channel opening","Minoxidil sulfate, diazoxide"],
  ["Dopamine D1 agonism","Fenoldopam"]
 ]},
 {title:"DHP versus non-DHP calcium channel blockers", cols:["Compare by","Dihydropyridines","Diltiazem","Verapamil"], rows:[
  ["Vascular selectivity","Most","Intermediate","Least"],
  ["Cardiac depression","Least","Intermediate","Greatest"],
  ["Reflex response","Sympathetic activation","No reflex tachycardia","No reflex tachycardia"],
  ["Primary site","Blood vessels","Blood vessels and heart","Blood vessels and heart"],
  ["Blood pressure chain","Arteriolar dilation, lowered PVR","Lowered rate and contractility","Lowered rate and contractility"]
 ]},
 {title:"Nitroprusside and hydralazine, Table No. 3", cols:["Drug","Onset","Duration","Signature toxicity"], rows:[
  ["Nitroprusside","About `30` seconds","Gone within about `3` minutes of stopping","Cyanide: the CHAMaD mnemonic"],
  ["Hydralazine","`30` to `120` minutes to peak","Up to about `12` hours","Lupus-like syndrome"]
 ]},
 {title:"Diuretics in hypertension", cols:["Item","Detail"], rows:[
  ["Early mechanism","Lowered cardiac output from lowered blood volume"],
  ["After `6` to `8` weeks","Cardiac output normalises; the mechanism becomes lowered peripheral resistance"],
  ["Most common adverse effect","Hyponatremia"],
  ["Classes used","Thiazides, loop diuretics, potassium-sparing diuretics"],
  ["Class NOT used","Carbonic anhydrase inhibitors, because sodium is reclaimed downstream"],
  ["Thiazide adverse effects","hyperGLUC: hyperglycemia, hyperlipidemia, hyperuricemia, hypercalcemia"],
  ["Preferred thiazide","Chlorthalidone, for its long half-life"],
  ["Low GFR","Thiazides fail under `30`; indapamide may still work; otherwise use a loop diuretic"],
  ["Potassium-sparing agents","Only for resistant hypertension or hyperaldosteronemia"]
 ]},
 {title:"ACE inhibitors versus ARBs", cols:["Feature","ACE inhibitor","ARB"], rows:[
  ["Site of block","The converting enzyme","The AT1 receptor"],
  ["Bradykinin","Degradation blocked, so bradykinin rises","Unaffected"],
  ["Cough and angioedema","Common, both bradykinin mediated","Much less common"],
  ["Main haemodynamic effect","Lowered peripheral resistance","Lowered peripheral resistance"],
  ["Reflex tachycardia","None, from baroreceptor downregulation","None"],
  ["Shared contraindications","Pregnancy, angioedema, hyperkalemia, bilateral renal artery stenosis","The same"],
  ["Shared uses","Hypertension, heart failure, diabetic nephropathy","The same"]
 ]},
 {title:"Table No. 4 Effects of ACE inhibitors, the ACE mnemonic", cols:["Letter","Effects"], rows:[
  ["A","Lowered angiotensin II so lowered PVR; lowered aldosterone so lowered sodium and water, so lowered stroke volume; lowered ADH; lowered adrenal medulla stimulation so lowered catecholamines"],
  ["C","Lowered constriction"],
  ["E","Lowered endovascular volume, so lowered sodium and water reabsorption"]
 ]},
 {title:"Table No. 5 Pharmacokinetics of ACE inhibitors", cols:["Drug","Half life","Hepatic conversion needed","Kidney elimination"], rows:[
  ["Captopril","`2.2` hours","No","Yes"],
  ["Lisinopril","`12` hours","No","Yes"],
  ["Enalapril, twice daily","`11` to `12` hours","Yes","Yes"],
  ["Benazepril","`0.62` hours","Yes","Yes"],
  ["Perindopril, quinapril, ramipril, trandolapril","Not given","Yes","Yes"],
  ["Fosinopril and moexipril","Not given","Yes","No"]
 ]},
 {title:"CAPTOPRIL: ACE inhibitor adverse effects", cols:["Letter","Effect"], rows:[
  ["C","Cough, bradykinin mediated"],
  ["A","Angioedema, bradykinin mediated"],
  ["P","Pregnancy problem, teratogenic in the second and third trimester"],
  ["T","Taste changes"],
  ["O","Others: rash, fatigue, drug fever"],
  ["P","Proteinuria"],
  ["R","Renal insufficiency"],
  ["I","Increased potassium"],
  ["L","Low blood pressure"]
 ]},
 {title:"Table No. 8 Hemodynamic effects of long-term administration", cols:["Class","Heart rate","Cardiac output","Resistance","Plasma volume","Renin activity"], rows:[
  ["ACE inhibitors","Unchanged","Unchanged","Decreased","Unchanged","Increased"],
  ["AT1 receptor blockers","Unchanged","Unchanged","Decreased","Unchanged","Increased"],
  ["Renin inhibitor","Unchanged","Unchanged","Decreased","Unchanged","Decreased activity but renin raised"],
  ["Calcium channel blockers","Variable","Variable","Decreased","Decreased or no change","Decreased or no change"],
  ["Diuretics","Unchanged","Unchanged","Decreased","Decreased or no change","Increased"],
  ["Centrally acting sympatholytics","Decreased or no change","Decreased or no change","Decreased","Increased or no change","Decreased or no change"],
  ["Alpha-1 blockers","Increased or no change","Increased or no change","Decreased","Increased or no change","Unchanged"],
  ["Beta blockers, no ISA","Decreased","Decreased","Decreased or no change","Increased or no change","Decreased"],
  ["Beta blockers with ISA","Variable","Unchanged","Decreased","Increased or no change","Decreased or no change"],
  ["Arteriolar vasodilators","Increased","Increased","Decreased","Increased","Increased"]
 ]},
 {title:"Table No. 9 Compensatory responses", cols:["Class and drug","Compensatory response"], rows:[
  ["Diuretics","Minimal"],
  ["Clonidine and methyldopa","Salt and water retention"],
  ["Ganglion blockers, obsolete","Salt and water retention"],
  ["Alpha-1 selective blockers","Salt and water retention, slight tachycardia"],
  ["Beta blockers","Minimal"],
  ["Hydralazine","Salt and water retention, moderate tachycardia"],
  ["Minoxidil","Marked salt and water retention, marked tachycardia"],
  ["Nifedipine and other calcium channel blockers","Minor salt and water retention"],
  ["Nitroprusside","Salt and water retention"],
  ["Fenoldopam","Salt and water retention, tachycardia"],
  ["ACE inhibitors, ARBs, aliskiren","Minimal"]
 ]},
 {title:"Table No. 10 Adverse effects of common antihypertensives", cols:["Drug","Postural hypotension","Impotence","Other"], rows:[
  ["Thiazide diuretics","Special circumstances only","Common","Urinary frequency, gout, glucose intolerance, hypokalemia, hyponatremia"],
  ["ACE inhibitors","Special circumstances only","No","Cough, first-dose hypotension, teratogenicity, reversible renal dysfunction with renal artery stenosis"],
  ["AT1 antagonists","No","No","Teratogenicity, reversible renal dysfunction with renal artery stenosis"],
  ["Calcium antagonists","No","Special circumstances only","Ankle oedema"],
  ["Beta blockers","No","Yes","Bronchospasm, fatigue, cold hands and feet, bradycardia"],
  ["Alpha-1 antagonists","Common","No","First-dose hypotension"]
 ]},
 {title:"Table No. 11 Compelling contraindications", cols:["Class","Compelling","Possible"], rows:[
  ["ACE inhibitors","Pregnancy, angioneurotic edema, hyperkalemia, bilateral renal artery stenosis","Women with childbearing potential"],
  ["ARBs","Pregnancy, hyperkalemia, bilateral renal artery stenosis","Women with childbearing potential"],
  ["Dihydropyridines","None listed","Tachycardia or arrhythmia, heart failure"],
  ["Verapamil and diltiazem","AV block grade 2 to 3, severe left ventricular dysfunction, heart failure","CYP3A4 or P-glycoprotein dependent drugs such as statins and digoxin"],
  ["Thiazides","Gout","Metabolic syndrome, glucose intolerance, pregnancy, hypercalcemia, hypokalemia, erectile dysfunction"],
  ["Mineralocorticoid receptor antagonists","Hyperkalemia, creatinine over `2.5` in men or over `2.0` in women","Situations with higher hyperkalemia risk"],
  ["Beta blockers","Asthma, AV block grade 2 to 3","Metabolic syndrome, glucose intolerance, athletes, chronic obstructive lung disease, psoriasis, depression"],
  ["Alpha blockers","Heart failure","None listed"],
  ["Central sympatholytics","Depression, AV block grade 2 to 3","Erectile dysfunction, xerostomia"]
 ]},
 {title:"Table No. 6 and the outpatient rules", cols:["Item","Detail"], rows:[
  ["Nonpharmacologic","Weight reduction even without sodium restriction; regular exercise"],
  ["Pharmacologic listed in the table","Thiazide diuretics, beta blockers, ACE inhibitors, angiotensin receptor blockers"],
  ["First line under the 2025 AHA guideline","ACE inhibitors, ARBs, thiazides, calcium channel blockers"],
  ["When to combine","At or above `140` over `90`, with two drugs of different mechanisms"],
  ["The concern about diuretics","Adverse lipid and glucose effects may offset the benefit of pressure reduction"]
 ]},
 {title:"Hypertensive crises", cols:["Item","Detail"], rows:[
  ["Urgency","Severely elevated pressure WITHOUT target-organ damage"],
  ["Emergency","Severe elevation WITH acute ongoing target-organ damage"],
  ["Encephalopathy","Severe headache, confusion, apprehension, blurred vision, nausea, vomiting, focal deficits"],
  ["If untreated","Convulsions, stupor, coma and death over `12` to `48` hours"],
  ["Initial reduction","About `25%`"],
  ["Diastolic floor","`100` to `110` mm Hg"],
  ["Why","Rapid normalization can injure the brain by lowering cerebral blood flow"],
  ["Table No. 7 drugs","Nicardipine and clevidipine; parenteral nitroprusside; phentolamine, esmolol and labetalol; fenoldopam"]
 ]},
 {title:"The nine cases", cols:["Case","Scenario","Answer"], rows:[
  ["Introduction","Hypertensive woman planning pregnancy","Losartan is absolutely contraindicated"],
  ["1","New foot swelling after starting treatment","Amlodipine"],
  ["2","Falls after a treatment change in a 73-year-old","Alpha-1 selective receptor blocker"],
  ["3","Best drug-patient pairing","Captopril for diabetic nephropathy"],
  ["4","Spironolactone added to a thiazide","To reduce potassium loss"],
  ["5","Rash, arthralgia and positive antinuclear antibody","Hydralazine"],
  ["6","Post-infarction diabetic on lisinopril","Metoprolol"],
  ["7","Acidosis and confusion after emergency treatment","Nitroprusside"],
  ["8","Dose-dependent tachycardia after overdose","Minoxidil"]
 ]},
 {title:"Source slips in this trans", cols:["Where","What it says","What is meant"], rows:[
  ["Page 7 figure caption","Figure No. with no number","The Compensatory Responses to Vasodilators figure"],
  ["Nitric oxide section","Nitrogleceine","Nitroglycerin"],
  ["ARB list","Ibesartan","Irbesartan"],
  ["RAAS drug list","Metaprolol","Metoprolol"],
  ["Batch 2028 note","Fibristat","Firibastat"],
  ["Table No. 5","Quinaril","Quinapril"],
  ["Case 5 option E","Enalaprileptor blockers","Enalapril"],
  ["Prazosin line","Hypertension with PPH","Hypertension with benign prostatic hyperplasia"],
  ["Diuretics section","Main effect of sympatholytics is lowered cardiac output","Katzung says this is not the main mechanism of every sympatholytic; both readings are kept"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
