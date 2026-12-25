// PHARM20 1st Sem Finals · M23 Drugs Used in Cardiac Arrhythmias
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m23", short: "M23 · Drugs Used in Cardiac Arrhythmias",
  meta: "Module 23 · Dr. Rey Cabreros · October 1, 2026",
  look: "vivid", sections: [

  {id:"m23-s1", num:"I", title:"Orientation: What This Module Covers", look:"plain", blocks:[
    {t:"prose", text:"An **arrhythmia** is any heart rhythm that departs from normal sinus rhythm, whether in **rate** (too fast or too slow), **regularity** or **site of origin**. This module works through the electrophysiology first, because every antiarrhythmic drug is named for the ion channel it blocks, and then walks the **Singh-Vaughan Williams classification** class by class."},
    {t:"key", label:"How the trans is organised", items:[
      "**I. Cardiac arrhythmias**: types (supraventricular versus ventricular) and mechanisms (abnormal impulse generation versus abnormal impulse conduction).",
      "**II. Cardiac action potential**: the SA node (pacemaker) action potential and the ventricular action potential, phase by phase.",
      "**III. Antiarrhythmic drug classification**: Class I sodium channel blockers (IA, IB, IC), Class II beta blockers, Class III potassium channel blockers, Class IV calcium channel blockers, and the others (adenosine, digoxin, magnesium sulfate).",
      "**IV. Clinical use**: supraventricular arrhythmias, ventricular arrhythmias, Wolff-Parkinson-White syndrome, and drug selection in low ejection fraction.",
      "**V. Adverse effects and monitoring**: major adverse effects, contraindications, and monitoring for toxicity."
    ]},
    {t:"table", title:"The trans legend, mapped to this reviewer's pills", head:["Trans icon","Meaning","Pill used here"], rows:[
      ["Brain","Must Know","{MK}"],
      ["Notepad","Old Transes","{OT}"],
      ["Book","Book","{BK}"],
      ["Star","Highlighted","{HL}"]
    ]},
    {t:"note", label:"Source note", text:"Reference: notes from the discussion by Dr. Rey Cabreros. The trans numbers its figures 1 to 24 but has no Figure No. 9: the numbering jumps from Figure No. 8 to Figure No. 10. Figure No. 14 and Figure No. 10 each carry two images, kept here as a and b. Three further images carry no figure number and are kept as m23-n1 (the Salty Diner mnemonic cartoon), m23-n2 and the two summary graphics on the last page."},
    {t:"table", title:"Shorthand used throughout the trans", head:["As written","What it means"], rows:[
      ["AP","Action potential"],
      ["APD","Action potential duration"],
      ["ERP","Effective refractory period"],
      ["AF or AFib","Atrial fibrillation"],
      ["VT","Ventricular tachycardia"],
      ["VF","Ventricular fibrillation"],
      ["SVT","Supraventricular tachycardia"],
      ["TdP","Torsades de pointes"],
      ["AVNRT","Atrioventricular nodal reentrant tachycardia"],
      ["AVRT","Atrioventricular reentrant tachycardia, through an accessory pathway"],
      ["WPW","Wolff-Parkinson-White syndrome"],
      ["LVEF","Left ventricular ejection fraction"],
      ["DOC","Drug of choice"],
      ["ISA","Intrinsic sympathomimetic activity"],
      ["MSA","Membrane stabilizing activity"],
      ["LVH","Left ventricular hypertrophy"],
      ["CAD","Coronary artery disease"],
      ["Doc","The lecturer speaking in his own words"]
    ], caption:"The trans mixes English and Filipino in the lecturer's asides; those are translated where they appear."},
    {t:"table", title:"Spelling in the trans, and the standard form", head:["As the trans writes it","Standard form"], rows:[
      ["Wolf Parkinson White","Wolff-Parkinson-White"],
      ["Atrio-Ventricular re-entry","Atrioventricular reentry"],
      ["CLASS II SYMPHATOLYTICS/BETA-BLOCKERS","Class II sympatholytics or beta blockers"],
      ["A non selective neta blocker","A nonselective beta blocker (sotalol)"],
      ["CLASS III (DRONADERONE)","Class III (dronedarone)"],
      ["Tirsades de pointes","Torsades de pointes"],
      ["Procainami, Disopyrami, Propafeno","Procainamide, disopyramide, propafenone, cut off by the table columns"],
      ["PHhx","Past medical history"],
      ["Ca+ depolarizes the SA Node","Ca2+ depolarizes the SA node"],
      ["MgSO4","Magnesium sulfate"],
      ["non-DHP CCBs","Non-dihydropyridine calcium channel blockers, that is verapamil and diltiazem"],
      ["Avoid beta blockers with ISA","Intrinsic sympathomimetic activity"],
      ["Ultra-short half-life (10 sec)","Adenosine's 10-second duration of action"]
    ], caption:"Typing slips and compressed table text in the source, written out in full so nothing is lost."},
    {t:"table", title:"The lecturer's Filipino asides, translated", head:["As said","What it means"], rows:[
      ["Ang binding niya is 1 second, and after less than a second aalis din siya agad","Its binding lasts one second, and in less than a second it leaves again straight away"],
      ["Mataas siya, matangkad siya","He is tall, he is high, said of the Class IA customer whose action potential duration is longest"],
      ["Kaya mababa o maliit siya","Which is why he is low or small, said of the Class IB customer, since IB shortens the action potential"],
      ["Binabagalan mo sila","You are slowing them down, said of the actively firing tissue that Class IB targets"],
      ["Sodium lang, but in reality there is a duality","Sodium only, but in reality these drugs touch more than one channel"],
      ["Nakakalito","Confusing, said of the extra properties beyond the class name"],
      ["Doon siya kumakapit","That is where it holds on, said of lidocaine binding fast-conducting cells"]
    ], caption:"Part of this trans is in Taglish; the asides carry real teaching points, so they are kept and translated."}
  ]},

  {id:"m23-s2", num:"II", title:"The Opening Case: Julie, 60/F", look:"plain", blocks:[
    {t:"case", label:"Case Study", prompt:"Julie, 60/F, presented to the ER complaining of palpitations for the past 3 hours. She was cooking when she felt her heart start racing. The symptoms were associated with chest tightness. She tried to rest, but the symptoms persisted. Past medical history: hypertension and hyperlipidemia, both risk factors significant for possible arrhythmia. Physical examination: HR 150 to 170, BP 140/85 mm Hg, irregular pulse, audible heart sounds with no murmur. ECG: irregular rhythm with no distinct P waves and narrow ventricular complexes. What is the diagnosis?", answer:"**Atrial fibrillation.** The irregular pulse, the absent P waves and the narrow ventricular complexes together place the problem **above the ventricles**. A **cardiac murmur** is an audible sound produced by turbulent blood flow, and its absence here argues against a structural valvular cause."},
    {t:"note", label:"Doc", text:"As general practitioners, you must determine where the arrhythmia originated, whether it started in the atria, the ventricles, or involves both, because management would depend on that."},
    {t:"prose", text:"That one question, **where did it start**, is the spine of the whole module. Drugs that are safe and useful above the ventricles can be useless or dangerous below them, and the reverse."}
  ]},

  {id:"m23-s3", num:"III", title:"Supraventricular Versus Ventricular Arrhythmias", look:"plain", blocks:[
    {t:"key", label:"The dividing line is the Bundle of His", items:[
      "A **supraventricular arrhythmia** is a group of cardiac arrhythmias that arise from the **Bundle of His or above**. **Supra** means superior to, or above, the ventricle.",
      "If the arrhythmia originates **below the Bundle of His**, it is referred to as a **ventricular arrhythmia**."
    ]},
    {t:"table", title:"Which rhythms sit on which side of the line", head:["Supraventricular","Ventricular"], rows:[
      ["Atrial fibrillation","Ventricular tachycardia"],
      ["Atrial flutter","Torsades de pointes"],
      ["Wolff-Parkinson-White (WPW) syndrome",""],
      ["Sinus bradycardia",""],
      ["Sinus tachycardia",""]
    ]},
    {t:"case", label:"Question", prompt:"What is more dangerous, an arrhythmia in the atrium or in the ventricle?", answer:"**The ventricle**, because there can be more blood accumulation, increasing the **preload**."},
    {t:"note", label:"Doc", text:"In some cases, for patients who have atrial fibrillation, the doctor does not treat the patient, as long as the ventricular rate is around 80 to 100 beats per minute. Even if you have fibrillation in the atrium, the impulses coming from the atrium to the AV node are not necessarily conducted one to one. As long as the heart rate in the ventricle is still okay, the patient may not need immediate treatment, but of course there are still complications."},
    {t:"flow", title:"Why untreated atrial fibrillation still matters", nodes:[
      {t:"Blood stasis", sub:"The fibrillating atrium does not empty properly"},
      {t:"Thrombus formation", sub:"A clot forms in the atrium"},
      {t:"Embolization", sub:"The clot travels, which is why some patients with atrial fibrillation are treated with anticoagulants"}
    ]},
    {t:"prose", text:"In the case given, Julie **is** treated, because she has risk factors and other symptoms such as chest pain."}
  ]},

  {id:"m23-s4", num:"IV", title:"Atrial Flutter Versus Atrial Fibrillation", look:"plain", blocks:[
    {t:"key", label:"Atrial flutter", items:[
      "An atrial arrhythmia with rates around `250 to 350` bpm, characterized by **repetitive P waves**. A **P wave** represents atrial depolarization.",
      "Atrial flutter has a **saw-tooth pattern**. There is spontaneous firing from the atrium, where the contraction starts (atrial depolarization), and it is **relatively organized** compared with atrial fibrillation."
    ]},
    {t:"figure", slot:"m23-f1", num:"Figure No. 1", caption:"Atrial flutter: the saw-tooth baseline of repetitive, organized atrial depolarizations."},
    {t:"key", label:"Atrial fibrillation", items:[
      "There is **no significant P wave**.",
      "There is **no pattern**: the atrial activity is **disorganized**."
    ]},
    {t:"figure", slot:"m23-f2", num:"Figure No. 2", caption:"Atrial fibrillation: an irregularly irregular rhythm with no discernible P waves."}
  ]},

  {id:"m23-s5", num:"V", title:"The SA Node (Pacemaker) Action Potential", look:"plain", blocks:[
    {t:"prose", text:"The **sinoatrial (SA) node** controls the **rate and rhythm** of the heart. Its action potential is driven by **three ions**: calcium (Ca2+), sodium (Na+) and potassium (K+)."},
    {t:"figure", slot:"m23-f3", num:"Figure No. 3", caption:"Pacemaker action potential, with phase 0 driven by calcium, phase 3 by potassium efflux, and phase 4 the funny current."},
    {t:"table", title:"Phases of the pacemaker action potential", head:["Phase","Ion movement"], rows:[
      ["**Phase 0**","**Calcium in** (this is what depolarizes the SA node)"],
      ["**Phase 3**","**Potassium out**"],
      ["**Phase 4**","**Sodium in** and **calcium in**, the funny current"]
    ]},
    {t:"key", label:"What follows from that", items:[
      "**Calcium depolarizes the SA node.** When calcium reaches its peak, the calcium channels close and the potassium channels open.",
      "**Repolarization is always potassium going out**: it makes the cell less positive, that is, more negative.",
      "The **funny current** is where the three ions work. This is where the autonomic nervous system medications act, particularly on **beta-1** and **M2** receptors."
    ]},
    {t:"checks", title:"Autonomic control of the funny current", items:[
      {k:"Sympathetic (beta-1)", v:"Adenylyl cyclase, then protein kinase A, so the cell is phosphorylated"},
      {k:"Exam tip", v:"Sympathetic is active when PHOSPHORYLATED, parasympathetic is active when DEPHOSPHORYLATED"},
      {k:"Phosphorylated myocyte", v:"Calcium and sodium channels open, potassium closes: calcium and sodium enter, potassium goes out"},
      {k:"M2 stimulation", v:"The opposite happens"}
    ]}
  ]},

  {id:"m23-s6", num:"VI", title:"The Ventricular Action Potential", look:"plain", blocks:[
    {t:"figure", slot:"m23-f4", num:"Figure No. 4", caption:"Ventricular action potential, phases 0 to 4 with the ion moving in each."},
    {t:"key", label:"Where it starts, and why sodium", items:[
      "The ventricular action potential starts at **`-90` mV**, and sodium depolarizes the ventricle.",
      "Why is there no sodium in the pacemaker? Because at `-60` mV, sodium is still in its **inactive state**. At `-90` mV is when sodium channels open."
    ]},
    {t:"table", title:"Phases of the ventricular action potential", head:["Phase","What happens"], rows:[
      ["**Phase 0**","**Sodium in** (upstroke)"],
      ["**Phase 1**","**Potassium out**"],
      ["**Phase 2 (plateau)**","**Calcium in, potassium out** (early repolarization): 1 calcium going in, 2 potassium out"],
      ["**Phase 3**","**Potassium out**"],
      ["**Phase 4**","**Resting membrane potential (RMP)**, reinstated by the **Na/K ATPase pump**"]
    ]},
    {t:"figure", slot:"m23-f5", num:"Figure No. 5", caption:"Ventricular action potential again, with the direction of each ion to be picked out phase by phase."},
    {t:"key", label:"Ions and their directions", items:[
      "**Sodium-potassium ATP pump**: reinstates `-90` mV.",
      "**Ions that go in**: sodium (phase 0) and calcium (phase 2).",
      "**Ions that go out**: potassium (phases 1, 2 and 3)."
    ]},
    {t:"note", label:"Video link provided by Doc", text:"Cardiac Action Potential, Animation."},
    {t:"figure", slot:"m23-f6", num:"Figure No. 6", caption:"SA node and ventricular action potentials side by side, showing how the two are linked in time."},
    {t:"prose", text:"**Atrium and ventricles fire simultaneously.** From `-60` mV, firing starts in the atrium, making the atrial cells more positive. The atrium and ventricles share the same issues, so when the atrium is depolarized, that positive charge flows down to the ventricles. This gives the ventricle time to start opening its channels."},
    {t:"key", label:"Drugs that affect the action potential", items:[
      "**Sodium channel blockers**: block the depolarization phase (phase 0), which **delays depolarization**.",
      "**Potassium channel blockers**: **increase repolarization** time, that is, they prolong phase 3.",
      "**Fast arrhythmias are more dangerous** and require stricter control."
    ]}
  ]},
  {id:"m23-s7", num:"VII", title:"Mechanisms I: Abnormal Impulse Generation", look:"plain", blocks:[
    {t:"prose", text:"Arrhythmias can either stem from problems of impulse generation or impulse conduction. Impulse generation comes first."},
    {t:"key", label:"Abnormal automaticity", items:[
      "Also called **abnormal automaticity** or **trigger automaticity**, such as from emotions like excitement.",
      "Abnormal automaticity is the disturbance of impulse formation, which could be related to the **pacemaker** or the **nonpacemaker**.",
      "**Nonpacemaker**: for example **myocardial infarction (MI)**, where sodium gets trapped inside the cell. This is the number one cause of spontaneous depolarization.",
      "**Pacemaker**: arrhythmia caused by strange activities like doing sports (running) that increase the heart rate at the pacemaker. The same goes for **caffeine** leading to palpitations, which is abnormal automaticity of the pacemaker."
    ]},
    {t:"prose", text:"**Triggered automaticity** is spontaneous depolarization that **requires a preceding impulse**. It comes in two forms, and the difference between them is the single most testable idea in this section."},
    {t:"table", title:"Delayed versus early afterdepolarizations", head:["Feature","Delayed afterdepolarization (DAD)","Early afterdepolarization (EAD)"], rows:[
      ["**Phase interrupted**","**Phase 4**","**Phase 2 or 3**"],
      ["**Underlying problem**","**Calcium overload**","A **net inward current** during a **prolonged action potential**"],
      ["**Made worse by**","**Fast rates**","**Slow rates**"],
      ["**Classic causes**","**Digitalis toxicity**, catecholamines, myocardial ischemia","Arrhythmias from **Class IA and Class III** antiarrhythmic drugs"],
      ["**Classic result**","Very fast heartbeats with premature firing","**Torsades de pointes**"]
    ]},
    {t:"prose", text:"For the DAD, this type of arrhythmia causes very fast heartbeats with interruptions in phase 4 causing **premature firing**. This might be due to drugs like **digoxin**, an antiarrhythmic medication and an inotropic agent. For the EAD, think of a heartbeat that is supposed to be at `-80` mV but slows down to `-60` mV: there is a chance for another impulse to fire, and the classic example is **torsades de pointes**."},
    {t:"figure", slot:"m23-f7", num:"Figure No. 7", caption:"Delayed afterdepolarization: the hump arises from the resting potential, driven by calcium overload."},
    {t:"figure", slot:"m23-f8", num:"Figure No. 8", caption:"Early afterdepolarization: the hump arises from the prolonged plateau, before repolarization is complete."},
    {t:"figrow", figs:[
      {slot:"m23-f10a", caption:"(A) the tracing on the left"},
      {slot:"m23-f10b", caption:"(B) the tracing on the right"}
    ]},
    {t:"case", label:"Activity", prompt:"Figure No. 10, Abnormal Impulse Generation, shows two tracings, (A) on the left and (B) on the right. Which figure illustrates Delayed Afterdepolarizations (DAD)?", answer:"DAD is represented by the right figure, (B). The afterdepolarization there rises out of the resting potential in phase 4, which is the signature of a DAD; in (A) it interrupts repolarization, which is an EAD."}
  ]},

  {id:"m23-s8", num:"VIII", title:"Mechanisms II: Abnormal Impulse Conduction and Reentry", look:"plain", blocks:[
    {t:"prose", text:"The second mechanism is heart block or re-entry of the conduction impulse. **Re-entry (circus movement)** is where there are **ectopic beats that fire simultaneously** with the one that fires regularly. It sometimes goes in a loop."},
    {t:"figure", slot:"m23-f11", num:"Figure No. 11", caption:"Reentry (circus movement): normal conduction on the right, a unidirectional block setting up a loop on the left."},
    {t:"key", label:"Normal conduction, for contrast", items:[
      "Electrical impulses are conducted from the **SA node** to the **AV node**, to the **Bundle of His**, to the **bundle branches**, to the **Purkinje fibers**.",
      "The electrical impulse is distributed through the heart in an **organized manner**.",
      "Conduction pathways eventually meet at the opposite side, where the impulses normally **collide and terminate**."
    ]},
    {t:"flow", title:"What happens during reentry", style:"vertical", nodes:[
      {t:"One pathway becomes blocked", sub:"Anterograde conduction on the right side remains intact; anterograde conduction on the left side is blocked"},
      {t:"The impulse takes the open route", sub:"Because the left pathway is blocked, the impulse travels down the right pathway instead"},
      {t:"Retrograde conduction", sub:"At the opposite end, it travels backward through the previously blocked pathway"},
      {t:"The loop closes", sub:"The impulse returns to the original area and can stimulate the tissue again, creating a continuous circuit"},
      {t:"Arrhythmia", sub:"The repeated stimulation produces rapid and abnormal cardiac rhythms"}
    ]},
    {t:"figure", slot:"m23-f12", num:"Figure No. 12", caption:"Reentry circuits as ectopic foci and arrhythmia generators, mapped onto the chambers where each circuit sits."},
    {t:"key", label:"Where the circuit sits decides the rhythm", items:[
      "Reentry can occur in **small or large areas** of the heart.",
      "**Atrial reentry**, **ventricular reentry**, atrioventricular nodal reentry and **atrioventricular reentry** are the four named locations."
    ]},
    {t:"key", label:"Atrioventricular reentry: Wolff-Parkinson-White", items:[
      "In **AV reentry**, an **accessory pathway** provides an additional route for electrical conduction between the atria and the ventricles.",
      "Normally the atria and ventricles are **electrically separated by the fibrous skeleton** of the heart, and the AV node provides the only normal pathway.",
      "In **WPW syndrome**, a person is **born with an accessory conduction pathway** connecting the atria and ventricles, so impulses can travel through **both** routes.",
      "**The normal pathway**: SA node, AV node, Bundle of His, bundle branches, Purkinje fibers. **The accessory pathway**: atria, accessory pathway, ventricles.",
      "The accessory pathway can allow the impulse to travel in a circuit and return to the original area, **producing reentry**."
    ]}
  ]},

  {id:"m23-s9", num:"IX", title:"Goals of Treatment and the Non-Pharmacologic Options", look:"plain", blocks:[
    {t:"key", label:"Goals of treatment", items:[
      "**To relieve or suppress symptoms**, by either **rate control** (target under `110` bpm for most patients, ESC 2024) or **rhythm control**.",
      "To prevent morbidity or mortality due to arrhythmias: **heart failure, thromboembolism, stroke**, and others such as **vascular dementia and depression**."
    ]},
    {t:"key", label:"Non-pharmacologic treatment, which is the most definitive", items:[
      "**Identify and manage reversible causes** of arrhythmia and risk factors.",
      "**Electrical cardioversion and defibrillation.**",
      "**Artificial pacemakers.**",
      "**Implantable cardioverter defibrillator (ICD)**, which detects a heart arrhythmia and can send a signal in response to an irregular rhythm.",
      "**Surgery**, for example ablation of bypass tracts.",
      "**Radiofrequency catheter ablation.**"
    ]},
    {t:"key", label:"Pharmacologic treatment, and why it is humbling", items:[
      "It is unsatisfactory in terms of both efficacy and safety, because the **effects are unpredictable**.",
      "Many, if not all, antiarrhythmic drugs are proarrhythmic: the drug given to stop an arrhythmia can cause one.",
      "**Most channel-blocking drugs are use-dependent.**"
    ]},
    {t:"ai", title:"See AI explanation", items:[
      {p:"The definitions of use dependence and reverse use dependence below are from the trans. The worked analogy is added here to make the idea concrete."},
      {h:"Use dependence"},
      {why:[
        {icon:"bolt", tone:"violet", title:"Use-dependent drugs work in fast firing cells", text:"They bind more readily to ACTIVE or INACTIVATED channels, and poorly to RESTED channels.", why:"A channel only presents its drug binding site while it is opening and closing. The faster the tissue fires, the more often that site is exposed, so the drug accumulates exactly where the rhythm is too fast and spares tissue beating normally."},
        {icon:"flask", tone:"teal", title:"Which classes are use-dependent", text:"Especially the sodium and calcium channel blockers, NOT the potassium channel blockers, except amiodarone.", why:"Sodium and calcium channels cycle through resting, open and inactivated states with every beat, which is what gives the drug its foothold. Potassium channels behave differently, which is why Class III drugs show the reverse behaviour."},
        {icon:"alert", tone:"orange", title:"Reverse use dependence", text:"Class III blockade is more marked at SLOW rates and less at fast rates.", why:"This is why Class III agents prolong the QT interval most in a slow heart, and why bradycardia plus a Class III drug is the setup for torsades de pointes."}
      ]}
    ]}
  ]},

  {id:"m23-s10", num:"X", title:"The Singh-Vaughan Williams Classification", look:"plain", blocks:[
    {t:"checks", title:"Mnemonic: Some Blocks Potassium Channels", items:[
      {k:"S", v:"Sodium channel blockers, Class I"},
      {k:"B", v:"Beta blockers, Class II"},
      {k:"P", v:"Potassium channel blockers, Class III"},
      {k:"C", v:"Calcium channel blockers, Class IV"}
    ]},
    {t:"table", title:"The four classes at a glance", head:["Class","What it blocks","Named agents in the trans"], rows:[
      ["**Class I**","**Sodium channels**, and it **works on the ventricles**","IA: procainamide, disopyramide, quinidine. IB: lidocaine, mexiletine, tocainide, phenytoin. IC: flecainide, propafenone, moricizine"],
      ["**Class II**","**Beta receptors** (sympatholytics)","Propranolol, metoprolol, esmolol, atenolol"],
      ["**Class III**","**Potassium channels**, prolonging action potential duration","Sotalol, amiodarone, dronedarone, dofetilide, ibutilide"],
      ["**Class IV**","**Calcium channels**","Verapamil, diltiazem"],
      ["**Others**","Mechanisms of their own","Digoxin, adenosine, magnesium sulfate"]
    ]},
    {t:"table", title:"The three Class I subclasses, by kinetics", head:["Subclass","Effect on action potential duration","Dissociation","Drugs"], rows:[
      ["**IA**","**Lengthens APD**","**Intermediate**, `1 to 10` seconds","Procainamide, disopyramide, quinidine"],
      ["**IB**","**No effect, or shortens APD** in some tissues","**Rapid**, under `1` second","Lidocaine (a local anesthetic), mexiletine, tocainide, phenytoin (more an anticonvulsant than an antiarrhythmic)"],
      ["**IC**","**No effect on APD**","**Slow**, over `10` seconds","Flecainide, propafenone, moricizine (already out of the market)"]
    ], caption:"Between the three Class IC agents, flecainide and propafenone are the ones used nowadays."},
    {t:"note", label:"Remember", text:"An antiarrhythmic drug has to lengthen the action potential duration because these are fast firing cells. The APD is the time for one impulse to start, during which it will not fire again until another impulse comes in. It is the effective refractory period (ERP): if you are in a refractory state, you cannot fire another impulse."}
  ]},
  {id:"m23-s11", num:"XI", title:"Class I: How Sodium Channel Blockade Works", look:"plain", blocks:[
    {t:"key", label:"The shared mechanism", items:[
      "Sodium and calcium channel blockers are use-dependent, binding firing or conducting cells.",
      "**Block sodium channels**, which **decreases the rate** (how fast) and the **magnitude** (how tall the conduction wave is) of depolarization, and **decreases conduction velocity**.",
      "**Decrease the slope of phase 4**, which **suppresses abnormal automaticity**.",
      "**Most Class I drugs are use-dependent**: they more selectively block channels that depolarize frequently, so they are more effective at fast rates.",
      "Within Class I, some subclasses decrease the slope of phase 4, some do not affect phase 4, and some prolong it."
    ]},
    {t:"note", label:"Doc", text:"This works in phase 0, the upstroke. But there are other unique properties that I mention that are confusing, because you would think the Singh-Vaughan Williams classification is only about sodium when it is about sodium. In reality, there is a duality: these drugs touch more than one channel."},
    {t:"figure", slot:"m23-f13", num:"Figure No. 13", caption:"Review and visualization of the fast sodium channel, with its resting, open and inactivated configurations."},
    {t:"key", label:"The three channel configurations", items:[
      "**Resting (ready)**, **active or open**, and **inactive or closed**.",
      "This starts with the depolarization phase at `-90` mV, so the channel is still at rest, waiting for calcium to depolarize the atrium. The positive charge slides from the atrium down to the ventricle (`-90` mV to `-85` mV to `-70` mV) because of the calcium that started the whole thing at the pacemaker. That **opens the sodium channels**, and the rush of sodium makes the cell more positive.",
      "When sodium comes in it is **not yet trapped inside the cell**, but it causes depolarization. In **ischemia or MI**, the cells can be stuck in that **inactive state**, continuously firing and not coming back to rest. That is where the drugs are used.",
      "In normal physiology, once sodium comes in the channel closes or inactivates: the **H gate closes**, sodium stops entering, and the cell must return to its resting membrane state. The **Na/K ATPase reinstates `-90` mV**. At `-50` mV the **M gate** closes, at `-85` mV the **H gate** closes. The sodium channel runs **resting, open, inactive**."
    ]},
    {t:"table", title:"Which subclass prefers which channel state", head:["Channel state","Subclass that binds it"], rows:[
      ["**Active (open)**","**Class IA**"],
      ["**Inactive**","**Class IB**, such as lidocaine"],
      ["**Resting**","**Class IC**"]
    ]}
  ]},

  {id:"m23-s12", num:"XII", title:"Class IA Sodium Channel Blockers", look:"plain", blocks:[
    {t:"checks", title:"Mnemonic: Double Quarter Pounder", items:[
      {k:"D", v:"Disopyramide"},
      {k:"Q", v:"Quinidine"},
      {k:"P", v:"Procainamide"}
    ]},
    {t:"key", label:"Class IA effects", items:[
      "**Block activated sodium channels**, with **intermediate kinetics**.",
      "Block the repolarizing potassium current, giving a **prolonged action potential**, a **prolonged ERP** and a **widened QT interval**.",
      "They inhibit the **open** sodium channels, but they also inhibit the **phase 3 ventricular potassium channels**, so they delay both the firing of phase 0 and the firing of phase 3.",
      "The **effective refractory period is prolonged**, so the next beat that would fire an action potential is delayed as well. That is why there is a possibility of a **prolonged QT interval**, and that also gives **ectopic beats** a chance to fire, which may lead to a **torsades rhythm**."
    ]},
    {t:"figrow", figs:[
      {slot:"m23-f14a", caption:"Figure No. 14 (first image): the long QT tracing, QTc over `480` ms"},
      {slot:"m23-f14b", caption:"Figure No. 14 (second image): blocking sodium slows the upstroke, blocking potassium widens the ERP"}
    ]},
    {t:"table", title:"Quinidine", head:["Heading","Detail"], rows:[
      ["**Other effects**","**Antimuscarinic actions on the heart**, which **increase the sinus rate**"],
      ["**Indication**","**AF, VT, VF**, rarely used now because of multiple effects and multiple drug interactions (it is a **CYP2D6 inhibitor**)"],
      ["**Pharmacokinetics**","Taken orally, readily absorbed, then **extensive hepatic oxidative metabolism**"],
      ["**Most common adverse effect**","**Gastrointestinal**: diarrhea, nausea, vomiting"],
      ["**Quinidine syncope**","The result of **torsades de pointes**, where early afterdepolarizations act as the trigger for TdP to initiate"],
      ["**Rare adverse effect**","**Thrombocytopenia**"],
      ["**Toxicity**","**Cinchonism**: headache, dizziness, tinnitus. This is its unique adverse effect"]
    ]},
    {t:"key", label:"Why an antiarrhythmic with an antimuscarinic effect is given at all", items:[
      "Class IA works in the fast sodium channels, the open type, but the drugs themselves **inherently have an antimuscarinic property**, which **makes the heart rate faster**.",
      "There is a step that has to be done first: the patient has to be **digitalized**. The drug referred to as digitalis is **digoxin**.",
      "**Digoxin exerts a vagomimetic effect** that acts primarily on the atria. So you digitalize the patient first, then give quinidine afterwards, so that the antimuscarinic effect of quinidine is counteracted.",
      "Doc stated that **quinidine is not used as frequently** due to its numerous adverse effects, but it is still available."
    ]},
    {t:"table", title:"Procainamide", head:["Heading","Detail"], rows:[
      ["**Other effects**","**Ganglionic blockade**, giving **vasodilation and hypotension with rapid IV infusion**"],
      ["**Indications**","**AF, VT, VF**, mainly **acute treatment**. It is the second drug of choice for sustained ventricular arrhythmia following MI"],
      ["**Pharmacokinetics**","**IV, IM, oral** (orally rarely used). **Hepatic metabolism, renal excretion.** Excreted unchanged, so in renal impairment toxicity may develop"],
      ["**Key metabolite**","**N-acetylprocainamide (NAPA)** has Class III activity, giving **torsades de pointes**, especially in renal failure"],
      ["**Adverse effects**","**Hypotension** (IV), **nausea** (oral), diarrhea, rash, **agranulocytosis**"],
      ["**Signature adverse effect**","**Drug-induced lupus erythematosus**, with a **malar butterfly rash**"],
      ["**ANA titers**","Increase in nearly all patients on long-term treatment, and this is **reversible**"]
    ]},
    {t:"key", label:"Why acetylator status matters for procainamide", items:[
      "The lupus-like picture is tied to the metabolite **NAPA (N-acetylprocainamide)**.",
      "NAPA undergoes acetylation, which is genotypically dependent: there are **slow and fast acetylators**.",
      "**Slow acetylators** have more toxicity. **Fast acetylators** have fast metabolism.",
      "There may also be a **hypersensitivity reaction**. The effect is **dose-dependent**: once the drug is stopped, the rashes go away."
    ]},
    {t:"table", title:"Disopyramide", head:["Heading","Detail"], rows:[
      ["**Pharmacodynamics**","Blocks sodium and potassium channels, with more marked anticholinergic effects, and a **negative inotropic effect**"],
      ["**What negative inotropism means**","The quality of contraction is slowed down: less contraction, therefore **heart failure is definitely a contraindication**"],
      ["**Pharmacokinetics**","**Oral**"],
      ["**Indications**","**AF, VT, VF**, for **chronic treatment**. Not often used"],
      ["**Associations to remember**","**Anticholinergic effects** and **torsades de pointes**"],
      ["**Contraindication**","**Heart failure**"]
    ]},
    {t:"key", label:"The three types of heart failure named in the trans", items:[
      "**Heart failure with reduced ejection fraction (HFrEF)**.",
      "**Heart failure with preserved ejection fraction (HFpEF)**.",
      "Heart failure with moderately reduced ejection fraction (HFmrEF).",
      "Disopyramide shares the same actions and effects as quinidine and procainamide."
    ]},
    {t:"note", label:"Note", text:"Among Class IA antiarrhythmics, two drugs have antimuscarinic effects: disopyramide and quinidine. Between the two, disopyramide has the stronger effect."}
  ]},

  {id:"m23-s13", num:"XIII", title:"Class IB Sodium Channel Blockers", look:"plain", blocks:[
    {t:"prose", text:"Class IB drugs have **moderate dissociation of less than 1 second**, and that single number explains their whole clinical personality."},
    {t:"checks", title:"Mnemonic: Mexican Taco with Lettuce", items:[
      {k:"M", v:"Mexiletine"},
      {k:"T", v:"Tocainide"},
      {k:"L", v:"Lidocaine"},
      {k:"P", v:"Phenytoin"}
    ]},
    {t:"key", label:"Lidocaine, the one actually used", items:[
      "Among the Class IB drugs, **lidocaine is commonly used**. It is a **local anesthetic**.",
      "It has an affinity for fast-firing, fast-conducting, spontaneously depolarizing cells, meaning it binds only to **ischemic or infarcted tissue**, which is rapidly firing. **It will not bind to normal cells.**"
    ]},
    {t:"note", label:"Doc, translated", text:"Why does it spare normal cells? Because its binding lasts one second, and in less than a second it leaves again. So by the time another beat comes in, the drug has already fallen off. It does not accumulate in the normal cells that fire the regular rhythm. But it finds those fast-conducting cells, and that is where it holds on, because the rate of its binding and dissociation coincides with theirs."},
    {t:"table", title:"Lidocaine in full", head:["Heading","Detail"], rows:[
      ["**Pharmacodynamics**","**Blocks both open and inactivated sodium channels**"],
      ["**Indication**","Ventricular arrhythmias, especially after MI: it is the drug of choice for acute management, because the rate of binding and dissociation coincides, and in MI the cells are spontaneously depolarized"],
      ["**Dissociation**","**Rapid**, so there is **no effect on conduction** and no significant effect on atrial cells or normal cells"],
      ["**Pharmacokinetics**","**Extensive first-pass liver metabolism** via **CYP1A2 and CYP3A4**. Half-life `1.5 to 2` hours, so it is **IV only**. The effect dissipates rapidly as the drug is distributed. **Excreted through the kidneys**"],
      ["**Lower the dose**","In **heart failure, liver disease**, and with **cimetidine or beta blockers**"],
      ["**Raise the dose**","In some patients with **MI or acute illness**, because **alpha-1-acid glycoprotein**, an acute phase plasma protein, **binds lidocaine** and it is excreted in the urine"],
      ["**Cardiotoxicity**","One of the least cardiotoxic of the Class I drugs, under `10%`"],
      ["**Most common adverse effects**","**Neurologic**: circumoral and tongue numbness, nystagmus, paresthesias, tremors, nausea, slurred speech, convulsions"]
    ]},
    {t:"prose", text:"The neurologic picture follows from the mechanism: **any sodium-conducting cells in the body** would be affected, and nerve tissue is full of them. Lidocaine **will not typically cause torsades de pointes** the way Class IA drugs do, because Class IB drugs do not prolong the QT interval."},
    {t:"figure", slot:"m23-f15", num:"Figure No. 15", caption:"Lidocaine toxicity as the SAMS mnemonic: Slurred or difficult Speech, Altered central nervous system, Muscle twitching, Seizures."},
    {t:"figure", slot:"m23-f16", num:"Figure No. 16", caption:"Lidocaine summary card: pharmacokinetics, mechanism, indications and the neurologic adverse effects on one page."},
    {t:"note", label:"Note", text:"Going back, in Class IA drugs phase 0 is slowed and phase 3 is prolonged. For Class IB drugs, instead of prolonging the action potential duration, they shorten it."},
    {t:"case", label:"Question", prompt:"If you have a cell that wants to go faster, how would you make sure that that part of the heart would be at the same rate as the healthy tissue around it?", answer:"**Give lidocaine** to suppress the abnormal, rapidly firing tissue and help bring its electrical activity closer to that of the surrounding healthy tissue. Since lidocaine dissociates rapidly from sodium channels, it does not actually have a dramatic effect on the phase 0 slope in normal cardiac tissue, because it has a relatively short binding time of less than one second."},
    {t:"key", label:"The contrast that gets examined", items:[
      "Class IB drugs shorten the action potential duration instead of prolonging it.",
      "Class IA drugs also block potassium channels, which **prolongs phase 3 (repolarization)** and therefore **prolongs the QT interval**.",
      "That is why Class IA drugs can cause torsades de pointes, whereas Class IB drugs generally do not."
    ]},
    {t:"figure", slot:"m23-f17", num:"Figure No. 17", caption:"Ventricular action potential of the Class I drugs, with the black curve normal and each coloured curve a subclass."},
    {t:"case", label:"Review", prompt:"In Figure No. 17, which curve represents the ventricular action potential expected with CLASS I-B drugs?", answer:"**BLUE.** It is only one second, so it does not change that much: it becomes **shortened** compared with the black curve, which is normal."}
  ]},
  {id:"m23-s14", num:"XIV", title:"Class IC Sodium Channel Blockers and the CAST Trial", look:"plain", blocks:[
    {t:"checks", title:"Mnemonic: More Fries Please", items:[
      {k:"M", v:"Moricizine, already pulled out from the market"},
      {k:"F", v:"Flecainide"},
      {k:"P", v:"Propafenone"}
    ]},
    {t:"table", title:"Flecainide versus propafenone", head:["Heading","Flecainide","Propafenone"], rows:[
      ["**Pharmacodynamics**","**Blocks sodium and potassium channels.** It also blocks certain potassium channels but does not prolong the AP or the QT. **Negative inotropic**","Blocks sodium channels, **dissociates slowly**, is a weak beta blocker, and is **negative inotropic**"],
      ["**Pharmacokinetics**","**Oral**, metabolized by **CYP2D6**","**Oral**, metabolized by **CYP2D6**"],
      ["**Indications**","**Refractory ventricular arrhythmias, SVT, AFib**","Refractory ventricular arrhythmias, SVT, AFib, given when **structural heart disease is absent** and the patient is **hemodynamically stable**"],
      ["**Contraindications**","**Heart failure**, **structural heart disease**","**Heart failure**, **structural heart disease**"],
      ["**Adverse effects**","**Dizziness, blurred vision, headache, nausea, arrhythmia**","**Metallic or unusual taste, nausea, constipation**"]
    ], caption:"Structural heart disease here means MI, heart failure, coronary artery disease, valvular heart disease or left ventricular hypertrophy."},
    {t:"key", label:"Why Class IC behaves as it does", items:[
      "IC drugs are seen in the resting stage because they **bind strongly** to the sodium channels and **dissociate very slowly**.",
      "Among the Class I antiarrhythmics, IC is sometimes referred to as the last-ditch drug, because it has a very strong sodium channel blocking effect. If IA drugs did not work, you would definitely go to the IC drugs.",
      "**Rate of dissociation: more than `10` seconds.** It has a long dissociation but **no significant potassium-blocking effect**, so it follows the same curve as the normal black one, with minimal to no effect on action potential duration.",
      "It **mainly lowers the slope of phase 0**, which decreases the rate of depolarization and therefore **slows conduction**. It does **not** significantly prolong the AP or the QT interval, but it **does have a negative inotropic effect**.",
      "**Propafenone**, in particular, has a **weak beta blocking effect**, so it acts in the **funny current**, controlling the heart rate. Its other signature is a **metallic or unusual taste**: remember the mnemonic Fries, Please, and imagine the fries tasting metallic."
    ]},
    {t:"note", label:"Why heart failure rules Class IC out", text:"Recall that disopyramide has a negative inotropic effect and thus cannot be used in heart failure. Following this, since IC drugs also have a negative inotropic effect, they also cannot be used in heart failure, especially when an individual has structural heart disease such as a patient with MI, coronary heart disease or valvular heart disease."},
    {t:"figure", slot:"m23-f18", num:"Figure No. 18", caption:"CAST, 1989: survival curves for placebo versus encainide or flecainide after myocardial infarction, P = 0.0006."},
    {t:"key", label:"The Cardiac Arrhythmia Suppression Trial (CAST)", items:[
      "In `1989`, a study called **CAST** was conducted, made specifically for **Class IC**.",
      "**For post-MI patients**, the thinking was that since Class IC drugs block sodium channels, they could be a good **prophylactic** drug. It turned out not to be the case.",
      "As the figure shows, a lot of patients who took flecainide died. This is the origin of the rule: **avoid Class IC in structural heart disease**."
    ]},
    {t:"figure", slot:"m23-f19", num:"Figure No. 19", caption:"Ventricular action potential of the Class I drugs again, this time with the Class IC curve to be identified."},
    {t:"case", label:"Review", prompt:"In Figure No. 19, which curve represents the ventricular action potential expected with CLASS I-C drugs?", answer:"**GREEN.** Its rate of dissociation takes `10` seconds or more, but the action potential duration does not change that much, so the curve tracks close to normal while the upstroke is blunted."},
    {t:"figure", slot:"m23-n1", caption:"The Salty Diner mnemonic cartoon, with one customer per Class I subclass."},
    {t:"table", title:"Reading the Salty Diner cartoon", head:["Customer","Subclass","What each detail encodes"], rows:[
      ["**The tallest man, leftmost**","**Class IA**","He is tall because the **action potential duration of IA is longer**. His burger is a **Double Quarter Pounder** (Disopyramide, Quinidine, Procainamide). He is smashing a **butterfly** and his face is red, for the **butterfly malar rash** of drug-induced lupus. In front of him are **Q tips**, for **QT prolongation**, with early afterdepolarizations from the potassium blocking effect"],
      ["**The middle man, shorter**","**Class IB**","He is short because IB **shortens** the action potential duration. He is specific for **actively firing tissue**, slowing it down. In front of him is a **taco with lettuce** (Mexiletine, Tocainide, Lidocaine)"],
      ["The rightmost man, normal height and good build","**Class IC**","He is healthy because Class IC drugs are given to healthy individuals: they are **contraindicated in structural heart disease**. In front of him are **more fries** (Moricizine, Flecainide, Propafenone)"]
    ], caption:"Below the Salty Diner sign, the upstroke is highlighted, because every Class I drug acts on phase 0. Remember: a drug that blocks potassium brings a chance of torsades de pointes."},
    {t:"figure", slot:"m23-n2", caption:"The small ventricular action potential key, labelling the IA, IB and IC curves; the trans links the YouTube video Sodium Channel Blockers, Easy Pharm."},
    {t:"table", title:"Class I summary, as the trans gives it", head:["Subclass","Key agents","Mechanism and kinetics","Effect on APD and ERP"], rows:[
      ["**IA**","Quinidine, procainamide, disopyramide","**Intermediate dissociation**, also **blocks potassium channels**","**Prolongs APD and ERP**, `1 to 10` sec"],
      ["**IB**","Lidocaine, mexiletine","**Rapid dissociation**, binds **ischemic tissue**, effective only at **faster heart rates**","**No effect or shortens APD**, under `1` sec"],
      ["**IC**","Flecainide, propafenone","**Slowest dissociation (strongest block)**, significantly **slows conduction**","**Minimal effect on APD**, over `10` sec"]
    ], caption:"Sodium channel blockade: IC is greater than IA, which is greater than IB. Increasing ERP: IA is far greater than IC, which is greater than IB."}
  ]},

  {id:"m23-s15", num:"XV", title:"Class II: Beta Blockers (Sympatholytics)", look:"plain", blocks:[
    {t:"key", label:"Pharmacodynamics", items:[
      "They **decrease sympathetic activity**, which **decreases pacemaker automaticity** and **prolongs conduction** by decreasing SA and AV nodal activity.",
      "They **decrease phase 4 depolarization**.",
      "They **decrease the calcium overload** that causes **delayed afterdepolarizations (DADs)**."
    ]},
    {t:"prose", text:"Class II drugs are used **for rate control**, and they work **with the funny current**. When you control the rate at the SA node, you also control the ventricle, because the ventricle matches the pacemaker."},
    {t:"key", label:"Indications", items:[
      "Atrial flutter, atrial fibrillation and AV nodal reentrant tachycardia.",
      "Beta-1 selective agents are the first-line rate-controlling agents in AF (ESC 2024).",
      "**Ventricular tachyarrhythmias**, but **less than Class I**.",
      "**Nonselective agents (propranolol, nadolol) are preferred** (ESC 2022).",
      "**Avoid beta blockers with ISA** (intrinsic sympathomimetic activity)."
    ]},
    {t:"table", title:"The agents named", head:["Drug","Point made in the trans"], rows:[
      ["**Propranolol**","**Nonselective**, so it blocks **beta-1** (rate control, controlling the ions coming in and going out, blocking sodium and calcium from entering) **and beta-2**. Because it is nonselective you give **higher doses** than for hypertension, which produces **membrane stabilizing activity (MSA)** and a **local anesthetic effect**"],
      ["**Metoprolol**","Beta-1 selective, a first-line rate-controlling agent"],
      ["**Esmolol**","Beta-1 selective, very short acting, used intravenously"],
      ["**Atenolol**","Beta-1 selective"]
    ]},
    {t:"prose", text:"**Membrane stabilizing activity** means the drug stabilizes the cell membrane of the actively firing cells, so that cells which should not be firing become stable and the firing is no longer erratic. That is what makes propranolol worthy of being called an antiarrhythmic drug."}
  ]},
  {id:"m23-s16", num:"XVI", title:"Class III: Potassium Channel Blockers", look:"plain", blocks:[
    {t:"checks", title:"Mnemonic: A Drunk Driver Is Scary", items:[
      {k:"A", v:"Amiodarone"},
      {k:"D", v:"Dronedarone, the non-iodinated analog"},
      {k:"D", v:"Dofetilide"},
      {k:"I", v:"Ibutilide"},
      {k:"S", v:"Sotalol"}
    ]},
    {t:"key", label:"Class effects", items:[
      "They act **primarily by blocking potassium channels**.",
      "They prolong phase 3 and the duration of the action potential.",
      "They **lengthen the effective refractory period**.",
      "They **increase the Q-T interval**.",
      "**Reverse use-dependence**: blockade is **more marked at slow rates**, less at fast rates, which depend on sodium currents. **Except amiodarone.**",
      "**Potassium going out is for repolarization**, making the cells more negative, so blocking it holds the cell depolarized for longer. Sotalol and amiodarone are mostly used in the clinics."
    ]},
    {t:"table", title:"Sotalol", head:["Heading","Detail"], rows:[
      ["**What it is**","A **nonselective beta blocker** that also **blocks the outward potassium current**"],
      ["**Effect**","Prolongs both repolarization (phase 3) and the duration of the AP, lengthening the **effective refractory period**"],
      ["**Pharmacokinetics**","**Oral**, **excreted unchanged in the urine**"],
      ["**Indications**","**Ventricular arrhythmias and SVT**, and **to decrease sudden death following MI**"],
      ["**Adverse effects**","**Bradycardia, dizziness, fatigue**, and **torsades de pointes especially at high doses**"]
    ]},
    {t:"table", title:"Amiodarone", head:["Heading","Detail"], rows:[
      ["**Pharmacodynamics**","Class I, II, III and IV actions all at once, with **no reverse use-dependent effect**"],
      ["**Dominant effect**","Prolongation of the AP and the refractory period of atrial, AV and ventricular tissues, so it covers **both supraventricular and ventricular arrhythmias**"],
      ["**Use**","Acute and chronic treatment of VF, VT and AF, and it may be used in the presence of CAD and heart failure"],
      ["**Pharmacokinetics**","**Extensively bound in tissues** (lung, liver, skin, heart). Very long half-life, `13 to 103` days, so **once daily dosing**. Onset is `1 hour` after IV and `3 weeks` orally"],
      ["**Metabolism**","Metabolized in the liver by **CYP3A4**, and it inhibits CYP3A4, CYP2C9, CYP2D6 and P-glycoprotein"],
      ["**Contraindications**","**Pregnancy** (fetal goiter, intrauterine growth restriction) and **iodine sensitivity**"]
    ]},
    {t:"key", label:"Amiodarone adverse effects, organ by organ", items:[
      "**Cardiac**: bradycardia, heart block, hypotension, and **torsades de pointes**.",
      "**Pulmonary**: **pulmonary fibrosis, fatal in `1%`**.",
      "**Skin**: **blue pigmentation**.",
      "**Eye**: **corneal deposits**.",
      "**Gastrointestinal**: constipation, hepatitis, hepatocellular necrosis.",
      "**Endocrine**: **thyroid dysfunction**.",
      "**Neurologic**: headache, paresthesia, tremor."
    ]},
    {t:"figure", slot:"m23-f20", num:"Figure No. 20", caption:"Amiodarone: the adverse effect profile down the left of the body and the therapeutic effects down the right."},
    {t:"checks", title:"Additional adverse effect mnemonic: LEG PANICS", items:[
      {k:"L", v:"Liver toxicity"},
      {k:"E", v:"Eye, corneal opacities"},
      {k:"G", v:"GIT, constipation"},
      {k:"P", v:"Pulmonary fibrosis"},
      {k:"A", v:"Abnormal thyroid function"},
      {k:"N", v:"Neurologic, headache and paresthesias"},
      {k:"I", v:"Interstitial lung disease (fibrosis)"},
      {k:"C", v:"Cardiac, bradycardia"},
      {k:"S", v:"Skin hyperpigmentation, blue"}
    ]},
    {t:"table", title:"Dronedarone", head:["Heading","Detail"], rows:[
      ["**Pharmacodynamics**","A **non-iodinated derivative of amiodarone** with **multiple effects**: it blocks potassium, sodium and calcium channels and is **antiadrenergic**. It is a **better version of amiodarone**, including its half-life"],
      ["**Pharmacokinetics**","**Substrate and inhibitor of CYP3A4**"],
      ["**Indications**","**Atrial flutter and atrial fibrillation**, for **rhythm control**"],
      ["**Contraindication**","**LVEF `40%` or less**"],
      ["**Adverse effects**","**Fewer adverse effects, mainly gastrointestinal**"]
    ]}
  ]},

  {id:"m23-s17", num:"XVII", title:"Class IV: Calcium Channel Blockers", look:"plain", blocks:[
    {t:"prose", text:"The two Class IV antiarrhythmics are **verapamil** and **diltiazem**. These two are **cardioselective**, which is why they work in the atrium."},
    {t:"key", label:"Indications", items:[
      "More effective against atrial than ventricular arrhythmia, because they **decrease SA and AV nodal activity**.",
      "**Supraventricular tachycardia.**",
      "**Atrial flutter and fibrillation**, as an alternative for rate control if LVEF is over `40%`.",
      "**Hypertension and angina.**"
    ]},
    {t:"key", label:"Contraindications", items:[
      "IV verapamil in ventricular tachycardia, because it causes **hypotension and ventricular fibrillation**.",
      "**Wolff-Parkinson-White syndrome.**",
      "**LVEF `40%` or less.**"
    ]}
  ]},

  {id:"m23-s18", num:"XVIII", title:"Others I: Adenosine", look:"plain", blocks:[
    {t:"figure", slot:"m23-f21", num:"Figure No. 21", caption:"Mechanism of action of adenosine on vascular smooth muscle (A2 receptors, raising cAMP, giving relaxation) and on the SA and AV nodes (A1 receptors, lowering cAMP, giving negative chronotropy and dromotropy)."},
    {t:"key", label:"Pharmacodynamics", items:[
      "**Inhibits cAMP-induced calcium influx** through **Gi**, which **suppresses calcium-dependent action potentials**.",
      "**Decreases heart rate and conduction velocity.**",
      "**Activates inward-rectifier potassium currents**, giving **hyperpolarization**.",
      "**Vasodilation**: relaxation of the vascular wall, which explains the **flushing** after administration, and can also contribute to the sensation of **chest pain**."
    ]},
    {t:"key", label:"Pharmacokinetics and use", items:[
      "**Very short duration of action: `10` seconds**, because it is taken up by nucleoside receptors in red blood cells and metabolized by deaminases on the luminal surface of the vascular epithelium. It is therefore given by **IV push**.",
      "**Drug of choice for abolishing SVT**, at **`6 mg` IV push**.",
      "Also for **reentrant arrhythmias involving the AV node**: **AVNRT** and **AVRT**."
    ]},
    {t:"key", label:"Adverse effects and interactions", items:[
      "**Low toxicity**: flushing, chest pain, dyspnea, hypotension. These are **generally short-lived** because adenosine is rapidly metabolized.",
      "**Theophylline and caffeine block adenosine receptors.** Both belong to the **methylxanthine** family and antagonize adenosine receptors, reducing its effect. Methylxanthines are also **phosphodiesterase inhibitors**, letting cyclic nucleotides stay active, which raises cardiac activity: caffeine can cause palpitations. **Theophylline** is associated with treatment of **nocturnal asthma** and is not routinely given to every patient with asthma.",
      "**Dipyridamole blocks the uptake mechanism and deaminase.** Since adenosine is normally metabolized by deaminases, inhibiting its uptake and metabolism results in a **higher adenosine concentration** and **potentiates its effect**.",
      "**Contraindication: asthma.** Adenosine binds adenosine receptors in mast cells, releasing histamine, promoting **bronchoconstriction or bronchospasm**."
    ]}
  ]},

  {id:"m23-s19", num:"XIX", title:"Others II: Magnesium Sulfate", look:"plain", blocks:[
    {t:"prose", text:"**Magnesium is Mg2+, while calcium is Ca2+.** Since both carry the same `+2` charge, **magnesium can compete with calcium** for movement into cells. The movement or flux of calcium and magnesium ions can therefore be viewed as **competitive**, and magnesium can counter some of the effects produced by calcium."},
    {t:"key", label:"Pharmacodynamics", items:[
      "**Mechanism of action unknown.**",
      "Necessary for the movement of calcium, sodium and potassium.",
      "**Likely blocks L-type calcium channels.** The exact mechanism is not completely established: magnesium is involved in the movement of Ca2+, Na+ and K+ and is thought to have an effect on L-type calcium channels."
    ]},
    {t:"key", label:"Indications", items:[
      "**Torsades de pointes**, for which magnesium sulfate is particularly important.",
      "Prevention and treatment of seizures in preeclampsia and eclampsia. Calcium contributes to neuronal depolarization and firing, and magnesium helps counter excessive neuronal activity.",
      "**Preterm labor.**"
    ]},
    {t:"key", label:"Adverse effects and monitoring", items:[
      "**Flushing**, **hypotension**, **depressed reflexes**, and **cardiac, respiratory and CNS depression**.",
      "Magnesium sulfate is given by **IV infusion**, so patients must be monitored for signs of excessive magnesium activity.",
      "An important sign of toxicity is depression or loss of the deep tendon reflexes. As toxicity progresses, respiratory, cardiac and CNS depression may occur."
    ]}
  ]},

  {id:"m23-s20", num:"XX", title:"Others III: Digoxin", look:"plain", blocks:[
    {t:"key", label:"Indications", items:[
      "Slows impulse propagation through the AV node by vagomimetic effects. By increasing vagal activity it acts on the AV node and slows AV nodal conduction.",
      "Used to control the ventricular response rate in atrial fibrillation and atrial flutter."
    ]},
    {t:"prose", text:"Digoxin is also the drug behind **digitalization** before quinidine, and, from the mechanisms section, **digitalis toxicity** is a classic cause of **delayed afterdepolarizations** through calcium overload. It is **contraindicated in WPW**, for the reason given in the next section."}
  ]},
  {id:"m23-s21", num:"XXI", title:"Wolff-Parkinson-White (Pre-Excitation Syndrome)", look:"plain", blocks:[
    {t:"figure", slot:"m23-f22", num:"Figure No. 22", caption:"Wolff-Parkinson-White syndrome showing ventricular pre-excitation through an accessory pathway (bundle of Kent) and its characteristic ECG findings."},
    {t:"key", label:"What WPW is", items:[
      "WPW is due to an accessory electrical conduction pathway, the bundle of Kent, running from atria to ventricles and **bypassing the AV node**.",
      "The accessory pathway can **conduct impulses more rapidly** than the normal pathway, so the ventricles may be **depolarized earlier than expected**, producing **ventricular pre-excitation**.",
      "This causes premature ventricular depolarization, or preexcitation, represented as a **delta wave**."
    ]},
    {t:"figure", slot:"m23-f23", num:"Figure No. 23", caption:"The three characteristic findings on ECG associated with WPW: short PR, wide QRS and a delta wave marked by the arrow."},
    {t:"table", title:"The three ECG findings, and why each appears", head:["Finding","Why"], rows:[
      ["**Short PR interval**","The impulse **bypasses the normal AV nodal delay**"],
      ["**Wide QRS**","Ventricular depolarization **begins prematurely** through the accessory pathway, before the normal conduction system completes ventricular activation"],
      ["**Delta wave**","The initial abnormal ventricular depolarization produces a characteristic bump at the beginning of the QRS complex, which makes the QRS appear wider while the PR interval becomes somewhat shortened"]
    ]},
    {t:"prose", text:"The two most common dysrhythmias associated with WPW are atrial fibrillation and SVT."},
    {t:"table", title:"The do and do not of WPW", head:["Do","Do not"], rows:[
      ["Block the accessory pathway with Class IA or Class III drugs","Slow AV conduction: avoid **digoxin**, **beta blockers**, calcium channel blockers and **adenosine**"]
    ]},
    {t:"figure", slot:"m23-f24", num:"Figure No. 24", caption:"Accessory conduction pathways in WPW syndrome: the fast muscle fibers of the accessory route against the slow conduction of the AV node."},
    {t:"key", label:"The reasoning behind that rule", items:[
      "In WPW the important issue is the **accessory pathway**. The goal is to **suppress conduction through this pathway** rather than simply slowing conduction through the AV node.",
      "Slowing the normal AV nodal pathway can make conduction through the rapidly conducting accessory pathway relatively more important, which is the danger.",
      "Instead, **Class IA or Class III drugs** can be used to suppress the accessory pathway. Class IA drugs have a **potassium channel blocking effect**, and Class III drugs also affect potassium channels. This suppresses the accessory pathway and allows the normal SA to AV node pathway to predominate."
    ]}
  ]},

  {id:"m23-s22", num:"XXII", title:"Clinical Correlates: Which Class for Which Site", look:"plain", blocks:[
    {t:"table", title:"Clinical correlates of antiarrhythmic drugs", head:["Supraventricular arrhythmias","Ventricular arrhythmias","Both"], rows:[
      ["**Class IV**","**Class IB**","**Class IA**"],
      ["**Digoxin**","","**Class IC**"],
      ["**Adenosine**","","**Class II**"],
      ["**Class III** (dronedarone, ibutilide, dofetilide)","","**Class III** (sotalol, amiodarone)"]
    ]},
    {t:"key", label:"How to use that table", items:[
      "For an appropriate **SVT**, drugs acting on the **nodal pathway**, such as **adenosine or digoxin**, may be used depending on the specific rhythm.",
      "Some antiarrhythmic drugs are **preferentially useful for ventricular arrhythmias**, while others can affect **both** supraventricular and ventricular rhythms.",
      "Note that **Class III splits across two columns**: dronedarone, ibutilide and dofetilide sit on the supraventricular side, while **sotalol and amiodarone** work on both."
    ]}
  ]},

  {id:"m23-s23", num:"XXIII", title:"Drug Selection in Low Ejection Fraction", look:"plain", blocks:[
    {t:"table", title:"Antiarrhythmic drug selection in patients with low ejection fraction", head:["Category","Classes","Note"], rows:[
      ["**Negatively inotropic, AVOID in low EF patients**","Class IA (especially disopyramide), Class IC, Class III (dronedarone), Class IV","These reduce contractility in a heart that cannot spare it"],
      ["**Safest in low EF patients**","Class III (especially amiodarone and dofetilide, NOT dronedarone)","For patients with structural heart disease and low ejection fraction, particularly an EF below `40%`, Class III drugs are safe"],
      ["**Negatively inotropic but may still be used**","**Class II**","Beta blockers decrease myocardial contractility, yet may still be used in low EF when the patient is hemodynamically stable"]
    ]},
    {t:"key", label:"Why amiodarone is the safe one", items:[
      "Amiodarone has multiple electrophysiologic effects, including effects on **sodium channels**, **beta-adrenergic activity** and **potassium channels**.",
      "This contributes to its **broad antiarrhythmic effects**, and it is the reason it can be used where almost everything else is contraindicated."
    ]}
  ]},

  {id:"m23-s24", num:"XXIV", title:"Adverse Effects, Monitoring and the Final Clinical Point", look:"plain", blocks:[
    {t:"table", title:"The master table the trans ends with", head:["Class and mnemonic","Key drugs","DOC or indications","Contraindications","High-yield adverse effects"], rows:[
      ["**Class IA, Double Quarter Pounder**","Quinidine, procainamide, disopyramide","AF, VT, VF (rarely used now)","**Heart failure** (disopyramide), **renal failure** (procainamide metabolite NAPA)","**TdP**, **lupus-like syndrome** (procainamide), **cinchonism** (quinidine), anticholinergic effects (quinidine, disopyramide)"],
      ["**Class IB, Mexican Taco with Lettuce**","Lidocaine, mexiletine, tocainide","**DOC for ventricular arrhythmias post-MI** (lidocaine)","Not useful for atrial arrhythmias","**Neurotoxicity** (paresthesias, tremor, seizures), rapid hepatic metabolism"],
      ["**Class IC, More Fries Please**","Flecainide, propafenone, moricizine","SVT, AFib **without** structural heart disease","**Structural heart disease** (MI, HF, CAD, LVH), from the **CAST trial**","Proarrhythmia, dizziness, blurred vision; propafenone gives a **metallic taste**"],
      ["**Class II, beta blockers**","Metoprolol, propranolol, atenolol, esmolol","DOC for rate control in AF (beta-1 selective preferred), AVNRT, atrial flutter","**Asthma or COPD** (nonselective), avoid beta blockers with **ISA**","Bradycardia, hypotension, fatigue"],
      ["**Class III, A Drunk Driver Is Scary**","Amiodarone, dronedarone, dofetilide, ibutilide, sotalol","AF, VT, VF; **amiodarone is safe in HF and CAD**","**LVEF `40%` or less** (dronedarone), renal impairment (dofetilide)","**Sotalol and ibutilide: TdP.** Amiodarone: pulmonary fibrosis, thyroid dysfunction, corneal deposits, blue skin hyperpigmentation"],
      ["**Class IV, calcium channel blockers**","Verapamil, diltiazem","SVT, AF or flutter (rate control if LVEF over `40%`), hypertension, angina","**WPW syndrome**, **LVEF `40%` or less**, IV verapamil in VT","Hypotension, bradycardia, constipation"],
      ["**Others**","Adenosine, digoxin, magnesium sulfate","Adenosine: DOC for AVNRT and AVRT. Digoxin: AF or flutter with heart failure. **Magnesium sulfate: DOC for TdP**","Adenosine: **asthma**. Digoxin: **WPW**","Adenosine: flushing, chest pain. Digoxin: arrhythmia, visual changes. Magnesium sulfate: hypotension, depressed reflexes"]
    ], caption:"TdP is torsades de pointes, from a prolonged QT. AVNRT is AV nodal reentrant tachycardia (an SVT). AVRT is atrioventricular reentrant tachycardia, through an accessory pathway, the bundle of Kent."},
    {t:"key", label:"Super high-yield exam buzzwords, as listed in the trans", items:[
      "**AF management.** Rate control: beta blockers, non-dihydropyridine calcium channel blockers, digoxin. Rhythm control: Class I or Class III agents, cardioversion, ablation (WPW).",
      "**CAST trial (1989)**: Class IC increases mortality post-MI, so avoid it in structural heart disease.",
      "**Lidocaine** is the drug of choice for acute ventricular arrhythmias post-MI.",
      "**Amiodarone** is the fat lover: a long half-life (`26 to 107` days as the summary writes it), broad spectrum, safe in heart failure and CAD, but multi-organ toxicity.",
      "**Adenosine** has an ultra-short half-life of `10` seconds and is the drug of choice for AVNRT and AVRT.",
      "**Antiarrhythmic drugs that cause TdP**: Class IA (quinidine, procainamide, disopyramide) and Class III (sotalol, dofetilide, ibutilide, amiodarone).",
      "**Drugs to avoid in WPW**: the AV node blocking drugs, remembered as A for adenosine, B for beta blocker, C for calcium channel blocker, D for digoxin.",
      "**Safe drugs for WPW**: procainamide (Class IA) or ibutilide (Class III).",
      "Drugs that control re-entrant tachycardia (SVT): beta blocker, calcium channel blocker, adenosine.",
      "**Use dependence blockers**: Class I sodium channel blockers, which suppress fast arrhythmias like reentrant tachycardias.",
      "**Reverse use-dependence blockers**: Class III potassium channel blockers like sotalol, except amiodarone, which has multiple effects."
    ]},
    {t:"note", label:"Source note on the half-life", text:"The body of the trans gives amiodarone's half-life as 13 to 103 days, while its own buzzword list writes 26 to 107 days. Both are kept here as the trans has them."},
    {t:"figrow", figs:[
      {slot:"m23-t1", caption:"The last page's action potential graphic, with the IA, IB and IC curves labelled"},
      {slot:"m23-t2", caption:"Sodium channel blockade IC over IA over IB, and increasing ERP IA far over IC over IB"}
    ]},
    {t:"key", label:"Final clinical point, in the lecturer's words", items:[
      "The cardiologist is generally responsible for starting the patient on an antiarrhythmic medication, but the patient requires monitoring by the primary care provider.",
      "Monitoring should allow adverse effects and toxicity to be detected as early as possible. For example, during magnesium sulfate administration, **monitoring the deep tendon reflexes** helps identify excessive magnesium effects before severe respiratory or cardiac depression develops.",
      "These medications are not benign, and all healthcare workers who look after patients on antiarrhythmic agents should be very familiar with the different antiarrhythmic agents."
    ]}
  ]
  }
  ],
  summary: [
    "An arrhythmia is a rhythm that departs from normal sinus rhythm in rate, regularity or site of origin.",
    "Supraventricular arrhythmias arise from the Bundle of His or above.",
    "Ventricular arrhythmias arise below the Bundle of His.",
    "Supraventricular rhythms: atrial fibrillation, atrial flutter, WPW, sinus bradycardia, sinus tachycardia.",
    "Ventricular rhythms: ventricular tachycardia and torsades de pointes.",
    "A ventricular arrhythmia is more dangerous because blood accumulates and preload rises.",
    "Atrial fibrillation may be left untreated if the ventricular rate stays around 80 to 100 bpm.",
    "Untreated atrial fibrillation risks blood stasis, then thrombus formation, then embolization.",
    "Anticoagulants are given in atrial fibrillation to prevent thrombus formation.",
    "Atrial flutter runs at 250 to 350 bpm with repetitive P waves and a saw-tooth pattern.",
    "Atrial fibrillation shows no significant P wave and no organized pattern.",
    "A P wave represents atrial depolarization.",
    "A cardiac murmur is an audible sound produced by turbulent blood flow.",
    "The SA node controls the rate and rhythm of the heart.",
    "Three ions drive conduction: calcium, sodium and potassium.",
    "Pacemaker phase 0 is calcium in.",
    "Pacemaker phase 3 is potassium out.",
    "Pacemaker phase 4 is sodium in and calcium in, the funny current.",
    "Calcium depolarizes the SA node.",
    "Repolarization is always potassium going out.",
    "The funny current is where the autonomic drugs act, on beta-1 and M2 receptors.",
    "Sympathetic beta-1 signalling runs adenylyl cyclase then protein kinase A.",
    "Sympathetic action is active when phosphorylated, parasympathetic when dephosphorylated.",
    "A phosphorylated myocyte opens calcium and sodium channels and closes potassium.",
    "The ventricular action potential starts at -90 mV.",
    "Sodium depolarizes the ventricle.",
    "At -60 mV sodium is still inactive, which is why the pacemaker has no sodium upstroke.",
    "Ventricular phase 0 is sodium in.",
    "Ventricular phase 1 is potassium out.",
    "Ventricular phase 2 is the plateau, calcium in and potassium out.",
    "Ventricular phase 3 is potassium out.",
    "Ventricular phase 4 is the resting membrane potential, reinstated by the Na/K ATPase pump.",
    "Ions that go in are sodium in phase 0 and calcium in phase 2.",
    "Ions that go out are potassium in phases 1, 2 and 3.",
    "Atrium and ventricles fire simultaneously, the atrial charge flowing down to the ventricle.",
    "Sodium channel blockers block phase 0 and delay depolarization.",
    "Potassium channel blockers increase repolarization time.",
    "Fast arrhythmias are more dangerous and require stricter control.",
    "Arrhythmias stem from abnormal impulse generation or abnormal impulse conduction.",
    "Abnormal automaticity is a disturbance of impulse formation, pacemaker or nonpacemaker.",
    "In MI, sodium trapped inside the cell is the number one cause of spontaneous depolarization.",
    "Caffeine and exercise cause abnormal automaticity of the pacemaker.",
    "Triggered automaticity requires a preceding impulse.",
    "Delayed afterdepolarizations interrupt phase 4 and are caused by calcium overload.",
    "Delayed afterdepolarizations are made worse by fast rates.",
    "Digitalis toxicity, catecholamines and myocardial ischemia cause delayed afterdepolarizations.",
    "Early afterdepolarizations interrupt phase 2 or 3 during a prolonged action potential.",
    "Early afterdepolarizations are made worse by slow rates.",
    "Class IA and Class III drugs cause early afterdepolarizations.",
    "Torsades de pointes is the classic result of an early afterdepolarization.",
    "Reentry or circus movement is an ectopic loop of conduction.",
    "Normal conduction runs SA node, AV node, Bundle of His, bundle branches, Purkinje fibers.",
    "Reentry needs one pathway blocked anterograde and open retrograde.",
    "Reentry can be atrial, ventricular, AV nodal or atrioventricular.",
    "In WPW an accessory pathway links atria and ventricles past the fibrous skeleton.",
    "Rate control targets under 110 bpm for most patients, per ESC 2024.",
    "Treatment aims to prevent heart failure, thromboembolism and stroke.",
    "Non-pharmacologic treatment is the most definitive.",
    "Non-pharmacologic options include cardioversion, defibrillation, pacemakers, ICD and ablation.",
    "An ICD detects arrhythmia and sends a signal in response.",
    "Pharmacologic treatment is unsatisfactory in efficacy and safety because effects are unpredictable.",
    "Many, if not all, antiarrhythmic drugs are proarrhythmic.",
    "Use-dependent drugs bind active or inactivated channels and poorly to rested channels.",
    "Use dependence applies to sodium and calcium blockers, not potassium blockers except amiodarone.",
    "The Singh-Vaughan Williams mnemonic is Some Blocks Potassium Channels.",
    "Class I blocks sodium and works on the ventricles.",
    "Class IA lengthens action potential duration with intermediate dissociation of 1 to 10 seconds.",
    "Class IB has no effect or shortens APD with rapid dissociation under 1 second.",
    "Class IC has no effect on APD with slow dissociation over 10 seconds.",
    "Moricizine is already out of the market, leaving flecainide and propafenone.",
    "Phenytoin is more an anticonvulsant than an antiarrhythmic.",
    "The effective refractory period is the time during which no further impulse can fire.",
    "Class I drugs decrease the rate and magnitude of depolarization and conduction velocity.",
    "Class I drugs decrease the slope of phase 4, suppressing abnormal automaticity.",
    "The sodium channel runs resting, open, then inactive.",
    "The M gate closes at -50 mV and the H gate at -85 mV.",
    "Class IA binds active channels, Class IB inactive channels, Class IC resting channels.",
    "The Class IA mnemonic is Double Quarter Pounder: disopyramide, quinidine, procainamide.",
    "Class IA blocks activated sodium channels and the repolarizing potassium current.",
    "Class IA prolongs the AP, prolongs the ERP and widens the QT interval.",
    "Quinidine has antimuscarinic actions that increase the sinus rate.",
    "Quinidine is a CYP2D6 inhibitor with extensive hepatic oxidative metabolism.",
    "Quinidine's most common adverse effects are gastrointestinal.",
    "Quinidine syncope results from torsades de pointes triggered by early afterdepolarizations.",
    "Cinchonism is quinidine's unique toxicity: headache, dizziness and tinnitus.",
    "The patient must be digitalized before quinidine to counter its antimuscarinic effect.",
    "Digoxin exerts a vagomimetic effect acting primarily on the atria.",
    "Procainamide causes ganglionic blockade with vasodilation and hypotension on rapid IV infusion.",
    "Procainamide is the second drug of choice for sustained ventricular arrhythmia after MI.",
    "Procainamide is excreted unchanged, so toxicity develops in renal impairment.",
    "NAPA is procainamide's metabolite and has Class III activity causing torsades de pointes.",
    "Procainamide causes drug-induced lupus erythematosus with a malar butterfly rash.",
    "ANA titers rise in nearly all patients on long-term procainamide, and this is reversible.",
    "Slow acetylators have more procainamide toxicity, fast acetylators faster metabolism.",
    "Disopyramide blocks sodium and potassium channels with marked anticholinergic effects.",
    "Disopyramide is negatively inotropic, so heart failure is a contraindication.",
    "The three types of heart failure are HFrEF, HFpEF and HFmrEF.",
    "Disopyramide has a stronger antimuscarinic effect than quinidine.",
    "The Class IB mnemonic is Mexican Taco with Lettuce: mexiletine, tocainide, lidocaine, phenytoin.",
    "Lidocaine is a local anesthetic with affinity for fast-firing, ischemic or infarcted tissue.",
    "Lidocaine blocks both open and inactivated sodium channels.",
    "Lidocaine is the drug of choice for ventricular arrhythmias especially after MI.",
    "Lidocaine undergoes first-pass metabolism via CYP1A2 and CYP3A4, so it is IV only.",
    "Lidocaine's half-life is 1.5 to 2 hours and it is excreted through the kidneys.",
    "Lower the lidocaine dose in heart failure, liver disease, and with cimetidine or beta blockers.",
    "Raise the lidocaine dose in acute MI because alpha-1-acid glycoprotein binds it.",
    "Lidocaine is one of the least cardiotoxic Class I drugs, under 10 percent.",
    "Lidocaine toxicity is neurologic: numbness, nystagmus, paresthesias, tremor, slurred speech, convulsions.",
    "The lidocaine toxicity mnemonic is SAMS: slurred speech, altered CNS, muscle twitching, seizures.",
    "Class IB shortens the action potential duration rather than prolonging it.",
    "Class IB drugs generally do not cause torsades de pointes because they do not prolong the QT.",
    "The blue curve is the Class IB ventricular action potential.",
    "The Class IC mnemonic is More Fries Please: moricizine, flecainide, propafenone.",
    "Flecainide blocks sodium and some potassium channels without prolonging the AP or QT.",
    "Propafenone blocks sodium channels, dissociates slowly and is a weak beta blocker.",
    "Propafenone gives a metallic or unusual taste.",
    "Both Class IC agents are negatively inotropic and metabolized by CYP2D6.",
    "Class IC is the last-ditch drug, with the strongest sodium channel block.",
    "The green curve is the Class IC ventricular action potential.",
    "The CAST trial of 1989 showed increased mortality with flecainide after MI.",
    "Class IC is contraindicated in structural heart disease: MI, HF, CAD, valvular disease, LVH.",
    "Sodium channel blockade ranks IC over IA over IB.",
    "Increasing ERP ranks IA far over IC over IB.",
    "Class II beta blockers decrease sympathetic activity and pacemaker automaticity.",
    "Class II decreases phase 4 depolarization and the calcium overload causing DADs.",
    "Beta-1 selective agents are first-line rate-controlling agents in AF per ESC 2024.",
    "Nonselective propranolol and nadolol are preferred per ESC 2022.",
    "Avoid beta blockers with intrinsic sympathomimetic activity.",
    "Propranolol at higher doses gives membrane stabilizing activity and a local anesthetic effect.",
    "The Class III mnemonic is A Drunk Driver Is Scary: amiodarone, dronedarone, dofetilide, ibutilide, sotalol.",
    "Class III prolongs phase 3, lengthens the ERP and increases the QT interval.",
    "Class III shows reverse use-dependence, stronger at slow rates, except amiodarone.",
    "Sotalol is a nonselective beta blocker that also blocks the outward potassium current.",
    "Sotalol is excreted unchanged in the urine.",
    "Sotalol decreases sudden death following MI but causes torsades at high doses.",
    "Amiodarone has Class I, II, III and IV actions with no reverse use-dependent effect.",
    "Amiodarone may be used in the presence of CAD and heart failure.",
    "Amiodarone is extensively tissue bound in lung, liver, skin and heart.",
    "Amiodarone's half-life is 13 to 103 days, allowing once daily dosing.",
    "Amiodarone onset is 1 hour intravenously and 3 weeks orally.",
    "Amiodarone inhibits CYP3A4, CYP2C9, CYP2D6 and P-glycoprotein.",
    "Amiodarone causes pulmonary fibrosis, fatal in 1 percent of patients.",
    "Amiodarone causes blue skin pigmentation and corneal deposits.",
    "Amiodarone causes thyroid dysfunction and is contraindicated in pregnancy and iodine sensitivity.",
    "The amiodarone mnemonic is LEG PANICS.",
    "Dronedarone is a non-iodinated derivative of amiodarone with fewer adverse effects.",
    "Dronedarone is contraindicated when LVEF is 40 percent or less.",
    "Verapamil and diltiazem are cardioselective calcium channel blockers that work in the atrium.",
    "Class IV is more effective against atrial than ventricular arrhythmia.",
    "Class IV is an alternative for rate control in AF if LVEF is over 40 percent.",
    "IV verapamil in ventricular tachycardia causes hypotension and ventricular fibrillation.",
    "Class IV is contraindicated in WPW and when LVEF is 40 percent or less.",
    "Adenosine inhibits cAMP-induced calcium influx through Gi.",
    "Adenosine activates inward-rectifier potassium currents, causing hyperpolarization.",
    "Adenosine causes vasodilation, which explains the flushing and chest pain.",
    "Adenosine has a duration of action of 10 seconds and is given by IV push.",
    "Adenosine 6 mg IV push is the drug of choice for abolishing SVT.",
    "Adenosine treats reentrant arrhythmias involving the AV node, AVNRT and AVRT.",
    "Theophylline and caffeine block adenosine receptors and are methylxanthines.",
    "Dipyridamole blocks adenosine uptake and deaminase, potentiating its effect.",
    "Adenosine is contraindicated in asthma because it releases histamine from mast cells.",
    "Magnesium competes with calcium because both carry a plus two charge.",
    "Magnesium sulfate likely blocks L-type calcium channels, though the mechanism is unknown.",
    "Magnesium sulfate is the drug of choice for torsades de pointes.",
    "Magnesium sulfate prevents and treats seizures in preeclampsia and eclampsia.",
    "Magnesium sulfate is also used in preterm labor.",
    "Loss of deep tendon reflexes is the important early sign of magnesium toxicity.",
    "Digoxin slows AV nodal conduction by vagomimetic effects.",
    "Digoxin controls the ventricular response rate in atrial fibrillation and flutter.",
    "WPW is caused by the bundle of Kent bypassing the AV node.",
    "WPW shows a short PR interval, a wide QRS and a delta wave.",
    "The delta wave is the bump at the start of the QRS from early ventricular depolarization.",
    "Atrial fibrillation and SVT are the two commonest dysrhythmias in WPW.",
    "In WPW, block the accessory pathway with Class IA or Class III drugs.",
    "In WPW, avoid digoxin, beta blockers, calcium channel blockers and adenosine.",
    "Procainamide and ibutilide are the safe choices in WPW.",
    "Class IV, digoxin, adenosine, dronedarone, ibutilide and dofetilide treat supraventricular arrhythmias.",
    "Class IB treats ventricular arrhythmias.",
    "Class IA, IC, II and Class III sotalol and amiodarone treat both.",
    "Avoid Class IA, IC, dronedarone and Class IV in low ejection fraction.",
    "Amiodarone and dofetilide are safest in low ejection fraction.",
    "Class II may still be used in low EF when the patient is hemodynamically stable.",
    "The cardiologist starts the antiarrhythmic but the primary care provider monitors the patient."
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
  {q:"Where do supraventricular arrhythmias arise?", lvl:1, opts:["From below the Bundle of His", "Only from the Purkinje fibers", "Only from the ventricular myocardium", "From the Bundle of His or above"], a:3, r:"A group of cardiac arrhythmias that arise from the Bundle of His or above (Sec. III)."},
  {q:"Which rhythm is ventricular rather than supraventricular?", lvl:1, opts:["Atrial flutter", "Torsades de pointes", "Sinus bradycardia", "Wolff-Parkinson-White syndrome"], a:1, r:"Ventricular: ventricular tachycardia and torsades de pointes (Sec. III)."},
  {q:"Which arrhythmia is more dangerous and why?", lvl:1, opts:["Atrial, because the atria contract first", "Ventricular, because blood accumulation increases preload", "Ventricular, because the atria stop contracting", "Atrial, because the P wave disappears"], a:1, r:"Ventricular, because there can be more blood accumulation, increasing the preload (Sec. III)."},
  {q:"At what ventricular rate may atrial fibrillation be left untreated?", lvl:1, opts:["Around 120 to 140 beats per minute", "Around 150 to 170 beats per minute", "Around 80 to 100 beats per minute", "Any rate at all, since treatment is never needed"], a:2, r:"As long as the ventricular rate is around 80 to 100 beats per minute the patient may not need immediate treatment (Sec. III)."},
  {q:"What is the complication sequence in untreated atrial fibrillation?", lvl:1, opts:["Thrombus formation, then valve damage, then stenosis", "Blood stasis, then hemolysis, then anemia", "Blood stasis, then thrombus formation, then embolization", "Embolization, then thrombus formation, then stasis"], a:2, r:"Blood stasis, then thrombus formation, then embolization (Sec. III)."},
  {q:"What rate characterizes atrial flutter?", lvl:1, opts:["Around 100 to 150 bpm at rest", "Around 250 to 350 bpm", "Around 400 to 600 bpm", "Around 60 to 100 bpm"], a:1, r:"An atrial arrhythmia with rates around 250 to 350 bpm characterized by repetitive P waves (Sec. IV)."},
  {q:"What pattern does atrial flutter show on ECG?", lvl:1, opts:["A saw-tooth pattern", "A delta wave at the start of the QRS", "A completely flat baseline", "A widened QRS with no P wave"], a:0, r:"**Atrial flutter has a saw-tooth pattern** (Sec. IV)."},
  {q:"What does a P wave represent?", lvl:1, opts:["Atrial depolarization", "Ventricular depolarization", "Ventricular repolarization", "Atrial repolarization only"], a:0, r:"P waves represent atrial depolarization (Sec. IV)."},
  {q:"What is a cardiac murmur?", lvl:1, opts:["A palpable thrill over the precordium", "An electrical finding on the ECG tracing", "A delay in atrioventricular nodal conduction", "An audible sound produced by turbulent blood flow"], a:3, r:"A cardiac murmur is an audible sound produced by turbulent blood flow (Sec. II)."},
  {q:"What does the SA node control?", lvl:1, opts:["The force of ventricular contraction only", "The rate and rhythm of the heart", "The duration of the QT interval only", "The speed of Purkinje conduction only"], a:1, r:"SA node: controls the rate and rhythm of the heart (Sec. V)."},
  {q:"Which ion carries phase 0 of the pacemaker action potential?", lvl:1, opts:["Sodium", "Calcium", "Potassium", "Chloride"], a:1, r:"**Phase 0: calcium in.** Calcium depolarizes the SA node (Sec. V)."},
  {q:"Which ion carries phase 3 of the pacemaker action potential?", lvl:1, opts:["Calcium in", "Sodium in", "Potassium out", "Magnesium out of the cell"], a:2, r:"**Phase 3: potassium out** (Sec. V)."},
  {q:"Which ions move in pacemaker phase 4?", lvl:1, opts:["Potassium out and chloride in", "Sodium in and calcium in", "Sodium out and calcium out", "Potassium in and calcium out"], a:1, r:"Phase 4: sodium in, calcium in, the funny current (Sec. V)."},
  {q:"What is repolarization always, in ionic terms?", lvl:1, opts:["Potassium going out", "Sodium going in", "Calcium going in", "Chloride going out of the cell"], a:0, r:"**Repolarization is always potassium going out**, which makes the cell more negative (Sec. V)."},
  {q:"Which receptors act on the funny current?", lvl:1, opts:["Alpha-1 and M3", "Beta-2 and H1", "Beta-1 and M2", "Alpha-2 and nicotinic"], a:2, r:"The funny current is where the ANS medications will work, particularly B1 and M2 (Sec. V)."},
  {q:"Which second messenger pathway does sympathetic beta-1 stimulation use?", lvl:1, opts:["Phospholipase C then inositol trisphosphate", "Guanylyl cyclase then protein kinase G", "Tyrosine kinase then MAP kinase", "Adenylyl cyclase then protein kinase A"], a:3, r:"Sympathetic (B1): adenylyl cyclase, then protein kinase A (Sec. V)."},
  {q:"Per the exam tip in the trans, when is sympathetic action active?", lvl:1, opts:["When dephosphorylated", "When hyperpolarized", "When the cell is at rest", "When phosphorylated"], a:3, r:"Sympathetic is active when phosphorylated, parasympathetic is active when dephosphorylated (Sec. V)."},
  {q:"What happens to the channels of a phosphorylated cardiac myocyte?", lvl:1, opts:["All three channels close at once", "Potassium opens while calcium and sodium close", "Calcium and sodium channels open while potassium closes", "Only the chloride channels open"], a:2, r:"When a cardiac myocyte is phosphorylated, the calcium and sodium channels open, but potassium closes (Sec. V)."},
  {q:"At what membrane potential does the ventricular action potential start?", lvl:1, opts:["Around -60 mV instead", "-40 mV", "0 mV", "-90 mV"], a:3, r:"The action potential starts at -90 mV (Sec. VI)."},
  {q:"Why is there no sodium upstroke in the pacemaker?", lvl:1, opts:["At -60 mV sodium is still in its inactive state", "Pacemaker cells have no sodium channels at all", "Sodium is pumped out faster than it enters there", "Sodium channels are permanently blocked by calcium"], a:0, r:"Because at -60 mV, sodium is still at its inactive state. At -90 mV that is when sodium channels open (Sec. VI)."},
  {q:"Which ion carries ventricular phase 0?", lvl:1, opts:["Calcium in", "Sodium in", "Potassium out", "Chloride in"], a:1, r:"**Phase 0: sodium in** (Sec. VI)."},
  {q:"What happens in ventricular phase 1?", lvl:1, opts:["Sodium in", "Calcium in", "Potassium out", "Nothing moves at all"], a:2, r:"**Phase 1: potassium out** (Sec. VI)."},
  {q:"What happens in ventricular phase 2, the plateau?", lvl:1, opts:["Calcium in and potassium out", "Sodium in and potassium in", "Calcium out and sodium in", "Potassium in and chloride out"], a:0, r:"**Phase 2 (plateau): calcium in, potassium out**, with 1 calcium in and 2 potassium out (Sec. VI)."},
  {q:"What restores the resting membrane potential in phase 4?", lvl:1, opts:["The L-type calcium channel", "The funny current channel", "The delayed rectifier alone", "The Na/K ATPase pump"], a:3, r:"Phase 4: resting membrane potential, reinstated by the Na/K ATP pump (Sec. VI)."},
  {q:"Which ions move INTO the ventricular cell?", lvl:1, opts:["Sodium in phase 0 and calcium in phase 2", "Potassium in phases 1 and 3", "Chloride in phase 2 and sodium in phase 4", "Magnesium in phase 0 and calcium in phase 3"], a:0, r:"Ions that go in: sodium (phase 0) and calcium (phase 2) (Sec. VI)."},
  {q:"In which phases does potassium leave the ventricular cell?", lvl:1, opts:["Phase 0 only", "Phases 0 and 4", "Phases 1, 2 and 3", "Phase 4 only"], a:2, r:"Ions that go out: potassium (phase 1, 2 and 3) (Sec. VI)."},
  {q:"Which phase do sodium channel blockers act on?", lvl:1, opts:["Phase 2, the plateau", "Phase 3, repolarization", "Phase 4, the resting potential", "Phase 0, the depolarization phase"], a:3, r:"Sodium channel blockers block the depolarization phase (phase 0), which delays depolarization (Sec. VI)."},
  {q:"What do potassium channel blockers do to repolarization?", lvl:1, opts:["They abolish repolarization completely", "They shorten it markedly", "They have no effect on it", "They increase its duration"], a:3, r:"**Potassium channel blockers increase repolarization** (Sec. VI)."},
  {q:"Which two mechanisms produce arrhythmias?", lvl:1, opts:["Valvular stenosis together with valvular regurgitation in the same heart", "Preload excess and afterload excess", "Abnormal impulse generation and abnormal impulse conduction", "Systolic failure and diastolic failure"], a:2, r:"Arrhythmias can either stem from problems of impulse generation or impulse conduction (Sec. VII)."},
  {q:"In a nonpacemaker cell, what is the number one cause of spontaneous depolarization?", lvl:1, opts:["Sodium trapped inside the cell, as in myocardial infarction", "Excess extracellular potassium from renal failure", "Loss of calcium from the sarcoplasmic reticulum", "Chloride accumulation during ischemia"], a:0, r:"Nonpacemaker: for example MI, where sodium gets trapped inside the cell, is the number one cause of spontaneous depolarization (Sec. VII)."},
  {q:"Which everyday exposure causes abnormal automaticity of the pacemaker?", lvl:1, opts:["Dietary fiber", "Antacids taken with meals", "Caffeine", "Low-sodium diets"], a:2, r:"Caffeine leading to palpitations, which is abnormal automaticity of the pacemaker (Sec. VII)."},
  {q:"What defines triggered automaticity?", lvl:1, opts:["Depolarization that needs no preceding impulse", "A complete block of impulse conduction", "Spontaneous depolarization requiring a preceding impulse", "A reentrant loop around scar tissue"], a:2, r:"Triggered automaticity is the spontaneous depolarizations requiring a preceding impulse (Sec. VII)."},
  {q:"Which phase do delayed afterdepolarizations interrupt?", lvl:1, opts:["Phase 0", "Phase 4", "Phase 1", "Phase 2 only"], a:1, r:"DADs interrupt phase 4 due to calcium overload (Sec. VII)."},
  {q:"What ionic problem underlies delayed afterdepolarizations?", lvl:1, opts:["Calcium overload", "Potassium depletion", "Sodium channel blockade", "Chloride accumulation"], a:0, r:"DADs interrupt phase 4 due to calcium overload, exacerbated by fast rates (Sec. VII)."},
  {q:"Which drug class classically causes delayed afterdepolarizations?", lvl:1, opts:["Class IB sodium channel blockers", "Beta-1 selective blockers", "Calcium channel blockers", "Digitalis, in toxicity"], a:3, r:"DADs arise from digitalis toxicity, catecholamines and myocardial ischemia (Sec. VII)."},
  {q:"Which phases do early afterdepolarizations interrupt?", lvl:1, opts:["Phase 2 or 3", "Phase 4 only", "Phase 0 only", "Phase 1 only"], a:0, r:"EADs: there is a net inward current interrupting phase 2 or 3 due to prolonged action potentials (Sec. VII)."},
  {q:"Early afterdepolarizations are made worse by which rates?", lvl:1, opts:["Fast rates", "Only perfectly regular rates", "Slow rates", "Rates are irrelevant to them"], a:2, r:"EADs are exacerbated by slow rates (Sec. VII)."},
  {q:"Which antiarrhythmic classes classically cause early afterdepolarizations?", lvl:1, opts:["Class IB and Class IV together", "Class II and Class IV", "Class IC alone", "Class IA and Class III"], a:3, r:"EADs come from arrhythmias from Class I-A and III antiarrhythmic drugs (Sec. VII)."},
  {q:"What is the classic arrhythmia produced by an early afterdepolarization?", lvl:1, opts:["Atrial flutter", "Torsades de pointes", "Sinus bradycardia", "First degree heart block"], a:1, r:"A classic example for this would be Torsades de Pointes (Sec. VII)."},
  {q:"What is reentry also called?", lvl:1, opts:["Triggered automaticity", "Circus movement", "Abnormal automaticity", "Pre-excitation"], a:1, r:"**Re-entry (circus movement)** (Sec. VIII)."},
  {q:"What is the normal order of cardiac conduction?", lvl:1, opts:["AV node, SA node, Purkinje fibers, bundle branches", "SA node, Purkinje fibers, AV node, Bundle of His", "Bundle of His, SA node, AV node, bundle branches", "SA node, AV node, Bundle of His, bundle branches, Purkinje fibers"], a:3, r:"SA node to AV node to Bundle of His to bundle branches to Purkinje fibers (Sec. VIII)."},
  {q:"What normally happens where two conduction pathways meet?", lvl:1, opts:["The impulses collide and terminate", "The impulses add together and amplify", "One impulse always reverses direction", "They form a permanent loop"], a:0, r:"Conduction pathways meet at the opposite side, where the impulses normally collide and terminate (Sec. VIII)."},
  {q:"What is the first requirement for a reentry circuit?", lvl:1, opts:["Both pathways conduct normally and equally", "The SA node stops firing entirely", "One pathway of electrical conduction becomes blocked", "The AV node conducts one to one"], a:2, r:"Reentry occurs when one pathway of electrical conduction becomes blocked (Sec. VIII)."},
  {q:"Which are the four named sites of reentry?", lvl:1, opts:["Sinus, atrial, septal and apical", "Nodal, valvular, septal and apical", "Atrial, ventricular, AV nodal and atrioventricular", "Atrial, septal, valvular and ventricular"], a:2, r:"Atrial reentry, ventricular reentry, atrio-ventricular nodal reentry, atrio-ventricular re-entry (Sec. VIII)."},
  {q:"What normally separates atria from ventricles electrically?", lvl:1, opts:["The fibrous skeleton of the heart", "The pericardial sac", "The coronary sinus", "The interatrial septum alone"], a:0, r:"Normally, the atria and ventricles are electrically separated by the fibrous skeleton of the heart (Sec. VIII)."},
  {q:"What rate control target does the trans give, citing ESC 2024?", lvl:1, opts:["Under 60 bpm for most patients", "Under 150 bpm for most patients", "Exactly 100 bpm for all patients", "Under 110 bpm for most patients"], a:3, r:"Rate control: under 110 bpm for most [ESC, 2024] (Sec. IX)."},
  {q:"Which treatment approach does the trans call the most definitive?", lvl:1, opts:["Oral Class I therapy", "Intravenous Class III therapy", "Long-term anticoagulation", "Non-pharmacologic treatment"], a:3, r:"Non-pharmacologic treatment: most definitive (Sec. IX)."},
  {q:"What does an implantable cardioverter defibrillator do?", lvl:1, opts:["Detects arrhythmia and sends a signal in response to an irregular rhythm", "Paces the atrium at a constant preset rate and does nothing whatsoever besides", "Measures ejection fraction continuously", "Delivers drugs directly into the coronary sinus"], a:0, r:"ICD: detects heart arrhythmia and can send a signal in response to irregular rhythm (Sec. IX)."},
  {q:"Why does the trans call pharmacologic treatment unsatisfactory?", lvl:1, opts:["Because the effects are unpredictable in efficacy and safety", "Because the drugs are all too expensive to use", "Because none of them reach therapeutic levels", "Because they all require intravenous administration"], a:0, r:"Unsatisfactory in terms of both efficacy and safety: effects are unpredictable (Sec. IX)."},
  {q:"What uncomfortable property do most antiarrhythmic drugs share?", lvl:1, opts:["They are all nephrotoxic", "They are proarrhythmic", "They all prolong the PR interval", "They are all contraindicated in pregnancy"], a:1, r:"Many, if not all, antiarrhythmic drugs are proarrhythmic (Sec. IX)."},
  {q:"Which channel states do use-dependent drugs bind best?", lvl:1, opts:["Rested channels only", "Active or inactivated channels", "Only channels at -90 mV", "Only channels in diastole"], a:1, r:"They bind more readily to active or inactivated channels, and poorly to rested channels (Sec. IX)."},
  {q:"Which classes are use-dependent?", lvl:1, opts:["Potassium blockers only", "Beta blockers only", "All four antiarrhythmic classes equally, whatever channel they happen to block", "Sodium and calcium blockers, not potassium blockers except amiodarone"], a:3, r:"Especially Na+ and Ca+ blockers, NOT K+ blockers (except amiodarone) (Sec. IX)."},
  {q:"What does the mnemonic Some Blocks Potassium Channels stand for?", lvl:1, opts:["Sotalol, bretylium, procainamide and captopril, given in that exact order", "Sinus, bundle, Purkinje, conduction", "Systole, bradycardia, pulse, contraction", "Sodium blockers, beta blockers, potassium blockers, calcium blockers"], a:3, r:"**Mnemonic: Some Blocks Potassium Channels**, for the four Singh-Vaughan Williams classes (Sec. X)."},
  {q:"What does Class I do to the action potential duration in subclass IA?", lvl:1, opts:["Shortens it, with rapid dissociation under 1 second", "Leaves it unchanged, with slow dissociation over 10 seconds", "Lengthens it, with intermediate dissociation of 1 to 10 seconds", "Abolishes the plateau phase entirely"], a:2, r:"IA: lengthen action potential duration (APD), intermediate dissociation (1-10 sec) (Sec. X)."},
  {q:"What is the dissociation time of Class IB drugs?", lvl:1, opts:["1 to 10 seconds", "Over 10 seconds", "Under 1 second", "Over 60 seconds"], a:2, r:"IB: no effect or shorten APD in some tissues, rapid dissociation (under 1 sec) (Sec. X)."},
  {q:"What is the dissociation time of Class IC drugs?", lvl:1, opts:["Under 1 second", "Over 10 seconds", "1 to 10 seconds", "About 5 seconds exactly"], a:1, r:"IC: no effect on APD, slow dissociation (over 10 sec) (Sec. X)."},
  {q:"Which Class IC drug is already out of the market?", lvl:1, opts:["Flecainide", "Moricizine", "Propafenone", "Mexiletine"], a:1, r:"**Moricizine: already out of the market** (Sec. X)."},
  {q:"Which Class IB agent is used more as an anticonvulsant?", lvl:1, opts:["Mexiletine", "Tocainide", "Phenytoin", "Lidocaine"], a:2, r:"Phenytoin: more for an anticonvulsant rather than for anti-arrhythmic (Sec. X)."},
  {q:"What is the effective refractory period?", lvl:1, opts:["The time from the P wave to the QRS complex", "The time taken for one full cardiac cycle", "The interval between two sinus beats", "The period during which no further impulse can be fired"], a:3, r:"The effective refractory period (ERP) means that if you are in a refractory state, you cannot fire another impulse (Sec. X)."},
  {q:"What do Class I drugs do to conduction velocity?", lvl:1, opts:["Increase it", "Decrease it", "Leave it unchanged", "Reverse its direction"], a:1, r:"Decrease conduction velocity, the use-dependent effect (Sec. XI)."},
  {q:"What does decreasing the slope of phase 4 accomplish?", lvl:1, opts:["It suppresses abnormal automaticity", "It prolongs the plateau phase", "It abolishes the QT interval", "It increases pacemaker firing"], a:0, r:"Decrease slope of phase 4: suppress abnormal automaticity (Sec. XI)."},
  {q:"What are the three sodium channel configurations?", lvl:1, opts:["Open, half-open and completely shut at the membrane", "Resting, active or open, and inactive or closed", "Polarized, neutral and depolarized", "Primed, firing and refractory"], a:1, r:"Resting or ready, active or open, inactive or closed (Sec. XI)."},
  {q:"At what potential does the M gate close?", lvl:1, opts:["Around -85 mV instead", "-90 mV", "-70 mV", "-50 mV"], a:3, r:"At -50 mV, the M gate closes, at -85 mV, the H gate closes (Sec. XI)."},
  {q:"Which channel state does Class IB prefer?", lvl:1, opts:["The resting state", "The open state only", "It has no state preference", "The inactive state"], a:3, r:"For inactive: Class IB drugs like lidocaine (Sec. XI)."},
  {q:"Which channel state does Class IC prefer?", lvl:1, opts:["The inactive state", "The open state", "The plateau state", "The resting state"], a:3, r:"For resting: Class IC drugs (Sec. XI)."},
  {q:"What does the mnemonic Double Quarter Pounder stand for?", lvl:1, opts:["Digoxin, quinine, propranolol", "Diltiazem, quinidine, phenytoin", "Dofetilide, quinidine, propafenone", "Disopyramide, quinidine, procainamide"], a:3, r:"**Mnemonic: Double Quarter Pounder: disopyramide, quinidine, procainamide** (Sec. XII)."},
  {q:"Besides sodium, which current do Class IA drugs block?", lvl:1, opts:["The repolarizing potassium current", "The L-type calcium current of the plateau phase", "The funny current", "The chloride current"], a:0, r:"Block repolarizing K+ current, giving prolonged AP, prolonged ERP, widened QT interval (Sec. XII)."},
  {q:"What cardiac effect do the antimuscarinic actions of quinidine produce?", lvl:1, opts:["An increased sinus rate", "A decreased sinus rate", "Complete heart block", "A markedly shortened QT interval"], a:0, r:"Antimuscarinic actions on the heart, increasing sinus rate (Sec. XII)."},
  {q:"Which enzyme does quinidine inhibit?", lvl:1, opts:["CYP1A2", "CYP2C19", "Monoamine oxidase", "CYP2D6"], a:3, r:"Quinidine is rarely used because of multiple effects and multiple drug interactions as a **CYP2D6 inhibitor** (Sec. XII)."},
  {q:"What are quinidine's most common adverse effects?", lvl:1, opts:["Gastrointestinal: diarrhea, nausea and vomiting", "Neurologic: tremor, nystagmus and generalized seizures", "Pulmonary: cough and fibrosis", "Renal: proteinuria and azotemia"], a:0, r:"Most common: GIT, diarrhea, nausea, vomiting (Sec. XII)."},
  {q:"What is quinidine syncope the result of?", lvl:1, opts:["Torsades de pointes", "Complete AV block", "Profound sinus bradycardia", "An anaphylactic reaction"], a:0, r:"Quinidine syncope: result of torsades de pointes (TdP) (Sec. XII)."},
  {q:"What is cinchonism?", lvl:1, opts:["A lupus-like rash from procainamide", "Headache, dizziness and tinnitus from quinidine", "Blue skin discolouration from amiodarone", "Metallic taste from propafenone"], a:1, r:"**Toxicity: cinchonism, headache, dizziness, tinnitus**, quinidine's unique adverse effect (Sec. XII)."},
  {q:"What must be done before giving quinidine, and why?", lvl:1, opts:["Give a beta blocker, to prevent hypotension on infusion", "Load with magnesium, to prevent torsades de pointes", "Digitalize the patient, to counteract quinidine's antimuscarinic effect", "Start an anticoagulant, to prevent embolization"], a:2, r:"Digitalize the patient first, and then give quinidine afterwards, so that the antimuscarinic effect of quinidine is counteracted (Sec. XII)."},
  {q:"Where does digoxin's vagomimetic effect act primarily?", lvl:1, opts:["On the atria", "On the ventricles", "On the Purkinje fibers", "On the coronary arteries"], a:0, r:"Digoxin exerts a vagomimetic effect that acts primarily on the atria (Sec. XII)."},
  {q:"What does procainamide's ganglionic blockade cause on rapid IV infusion?", lvl:1, opts:["Vasoconstriction and hypertension", "Bronchospasm and wheezing", "Marked tachycardia and flushing", "Vasodilation and hypotension"], a:3, r:"Ganglionic blockade, giving vasodilation and hypotension with rapid IV infusion (Sec. XII)."},
  {q:"Where does procainamide rank for sustained ventricular arrhythmia after MI?", lvl:1, opts:["First drug of choice", "Second drug of choice", "Third-line only", "Contraindicated entirely"], a:1, r:"2nd DOC for sustained ventricular arrhythmia following MI (Sec. XII)."},
  {q:"Which procainamide metabolite has Class III activity?", lvl:1, opts:["Desethylamiodarone, the active hepatic metabolite", "Normeperidine", "N-acetylprocainamide (NAPA)", "Procaine sulfate"], a:2, r:"Metabolite: N-acetylprocainamide (NAPA) has class III activity, giving torsades de pointes especially in renal failure (Sec. XII)."},
  {q:"Which syndrome is procainamide famous for causing?", lvl:1, opts:["Serotonin syndrome", "Neuroleptic malignant syndrome caused by the drug", "Drug-induced lupus erythematosus", "Stevens-Johnson syndrome"], a:2, r:"**Drug-induced lupus erythematosus**, with a malar butterfly rash (Sec. XII)."},
  {q:"Which acetylator phenotype has more procainamide toxicity?", lvl:1, opts:["Fast acetylators", "Both equally", "Slow acetylators", "Neither, acetylation is irrelevant"], a:2, r:"Slow acetylators give more toxicity, fast acetylators give fast metabolism (Sec. XII)."},
  {q:"Which Class IA drug has the strongest anticholinergic effect?", lvl:1, opts:["Quinidine", "Disopyramide", "Procainamide", "All three are equal"], a:1, r:"Between the two, disopyramide has a stronger effect than quinidine (Sec. XII)."},
  {q:"Why is heart failure a contraindication to disopyramide?", lvl:1, opts:["Because it is positively chronotropic", "Because it is negatively inotropic", "Because it causes fluid retention", "Because it blocks potassium excretion"], a:1, r:"Negative inotropism: less contraction, therefore heart failure is definitely a contraindication (Sec. XII)."},
  {q:"What are the three types of heart failure the trans names?", lvl:1, opts:["Acute, chronic and fulminant", "HFrEF, HFpEF and HFmrEF", "Left, right and biventricular", "Systolic, diastolic and valvular"], a:1, r:"HFrEF, HFpEF and HFmrEF (Sec. XII)."},
  {q:"What does the mnemonic Mexican Taco with Lettuce stand for?", lvl:1, opts:["Mexiletine, tocainide, lidocaine, phenytoin", "Mexiletine, tocainide, labetalol, propranolol", "Moricizine, tocainide, lidocaine, procainamide", "Metoprolol, timolol, labetalol, pindolol"], a:0, r:"Mnemonic: Mexican Taco with Lettuce: mexiletine, tocainide, lidocaine, phenytoin (Sec. XIII)."},
  {q:"Which tissues does lidocaine bind?", lvl:1, opts:["Ischemic or infarcted tissue that is rapidly firing", "Normal atrial tissue preferentially", "The conduction system of the healthy heart", "Any tissue, with no selectivity at all"], a:0, r:"It will only bind to ischemic or infarcted tissues, which are rapidly firing. It will not bind to normal cells (Sec. XIII)."},
  {q:"Which channel states does lidocaine block?", lvl:1, opts:["Only the resting sodium channels of normal myocardium", "Only calcium channels", "Both open and inactivated sodium channels", "Only potassium channels"], a:2, r:"Blocks both open and inactivated Na+ channels (Sec. XIII)."},
  {q:"What is lidocaine the drug of choice for?", lvl:1, opts:["Atrial fibrillation with a rapid ventricular response", "Chronic suppression of supraventricular tachycardia", "Ventricular arrhythmias especially after MI, for acute management", "Rate control in long-standing atrial flutter"], a:2, r:"Indication: ventricular arrhythmias especially after MI (DOC), acute management (Sec. XIII)."},
  {q:"Why is lidocaine given intravenously only?", lvl:1, opts:["It is destroyed by gastric acid in the stomach long before any absorption occurs", "Extensive first-pass liver metabolism and a half-life of 1.5 to 2 hours", "It is not absorbed from the small intestine", "It is too irritating to be given orally"], a:1, r:"Extensive first-pass liver metabolism via CYP1A2 and 3A4; half-life 1.5 to 2 hr, so IV only (Sec. XIII)."},
  {q:"When should the lidocaine dose be lowered?", lvl:1, opts:["In acute myocardial infarction and any other form of acute illness", "In heart failure, liver disease, and with cimetidine or beta blockers", "In young patients with normal renal function", "In patients taking antacids regularly"], a:1, r:"In HF, liver disease, with cimetidine and beta blockers, decrease the dose (Sec. XIII)."},
  {q:"Which plasma protein binds lidocaine in acute illness?", lvl:1, opts:["Serum albumin, the main plasma carrier", "Transferrin", "Haptoglobin", "Alpha-1-acid glycoprotein"], a:3, r:"Alpha-1-acid glycoprotein (acute phase plasma protein) binds lidocaine (Sec. XIII)."},
  {q:"How cardiotoxic is lidocaine compared with other Class I drugs?", lvl:1, opts:["The most cardiotoxic of the whole class", "One of the least cardiotoxic, under 10 percent", "Equal to procainamide in cardiotoxicity", "Cardiotoxic in over half of patients"], a:1, r:"One of the least cardiotoxic of Class I drugs: under 10% (Sec. XIII)."},
  {q:"What system do lidocaine's most common adverse effects involve?", lvl:1, opts:["The neurologic system", "The renal system", "The hematologic system", "The endocrine system"], a:0, r:"Most common: neurologic, because any sodium-conducting cells in the body would be affected (Sec. XIII)."},
  {q:"What does the SAMS mnemonic describe?", lvl:1, opts:["Amiodarone toxicity", "Quinidine toxicity", "Digoxin toxicity", "Lidocaine toxicity"], a:3, r:"**Figure No. 15 Lidocaine Toxicity**: Slurred or difficult Speech, Altered central nervous system, Muscle twitching, Seizures (Sec. XIII)."},
  {q:"What do Class IB drugs do to the action potential duration?", lvl:1, opts:["Prolong it markedly", "Shorten it", "Leave it exactly unchanged", "Abolish it completely"], a:1, r:"Class IB drugs shorten the action potential duration instead of prolonging it (Sec. XIII)."},
  {q:"Why do Class IB drugs generally not cause torsades de pointes?", lvl:1, opts:["Because they do not prolong the QT interval", "Because they also block the calcium channels as well", "Because they are given intravenously only", "Because they act only on atrial tissue"], a:0, r:"Class IB drugs do not prolong the QT interval (Sec. XIII)."},
  {q:"Which colour curve represents the Class IB ventricular action potential?", lvl:1, opts:["Red", "Green", "Blue", "Black"], a:2, r:"Which represents the ventricular AP expected with CLASS I-B drugs? BLUE (Sec. XIII)."},
  {q:"What does the mnemonic More Fries Please stand for?", lvl:1, opts:["Moricizine, flecainide, propafenone", "Mexiletine, flecainide, phenytoin", "Metoprolol, flecainide, propranolol", "Moricizine, furosemide, procainamide"], a:0, r:"**Mnemonic: More Fries Please: moricizine, flecainide, propafenone** (Sec. XIV)."},
  {q:"Which Class IC drug has a weak beta blocking effect?", lvl:1, opts:["Flecainide", "Propafenone", "Moricizine", "None of them"], a:1, r:"Propafenone, in particular, has a weak beta blocking effect, so it acts in the funny current (Sec. XIV)."},
  {q:"Which adverse effect is propafenone's signature?", lvl:1, opts:["Blue skin pigmentation", "A malar butterfly rash", "Tinnitus and dizziness", "A metallic or unusual taste"], a:3, r:"**Metallic or unusual taste** (Sec. XIV)."},
  {q:"Which enzyme metabolizes both flecainide and propafenone?", lvl:1, opts:["CYP3A4 in the liver", "CYP1A2", "CYP2C9", "CYP2D6"], a:3, r:"PK: oral, metabolized by CYP2D6 (Sec. XIV)."},
  {q:"Why is Class IC called the last-ditch drug?", lvl:1, opts:["Because it is by far the cheapest antiarrhythmic option available", "Because it is the only oral antiarrhythmic", "Because it works only after cardioversion", "Because it has a very strong sodium channel blocking effect"], a:3, r:"Among the Class I antiarrhythmics, IC is sometimes referred to as the last-ditch drug because it has a very strong sodium-channel blocking effect (Sec. XIV)."},
  {q:"Which colour curve represents the Class IC ventricular action potential?", lvl:1, opts:["Green", "Blue", "Red", "Black"], a:0, r:"Which represents the ventricular AP expected with CLASS I-C drugs? GREEN (Sec. XIV)."},
  {q:"What did the CAST trial of 1989 show?", lvl:1, opts:["Flecainide prevented sudden death after MI", "Flecainide was equal to placebo in every outcome", "Flecainide was safe in structural heart disease", "A lot of patients who took flecainide died"], a:3, r:"As seen in the figure, a lot of patients who took flecainide died (Sec. XIV)."},
  {q:"How does sodium channel blockade rank across the Class I subclasses?", lvl:1, opts:["IC greater than IA greater than IB", "IA greater than IB, which is greater than IC", "IB greater than IC greater than IA", "All three subclasses are equal"], a:0, r:"Sodium channel blockade: IC > IA > IB (Sec. XIV)."},
  {q:"How does the increase in effective refractory period rank?", lvl:1, opts:["IA far greater than IC greater than IB", "IC far greater than IA, which is greater than IB", "IB far greater than IA greater than IC", "All three subclasses are equal"], a:0, r:"Increasing ERP: IA >> IC > IB (Sec. XIV)."}
  ]},
  { key:"exam2", label:"Application and Analysis", items:[
  {q:"An ECG shows an irregular rhythm with no distinct P waves and narrow ventricular complexes. What does the narrow complex tell you?", lvl:3, opts:["The impulse is reaching the ventricles through the normal conduction system", "The impulse originates in the ventricular myocardium itself", "The patient has an accessory pathway conducting to the ventricle", "The AV node is completely blocked"], a:0, r:"Narrow complexes mean normal ventricular activation, so the problem sits **above the ventricles**: the diagnosis in the opening case was **atrial fibrillation** (Sec. II)."},
  {q:"Why does the lecturer insist on locating the arrhythmia before treating it?", lvl:3, opts:["Because management depends entirely on where it originated", "Because the prognosis is identical wherever it starts", "Because only ventricular rhythms need any treatment", "Because the ECG cannot otherwise be interpreted"], a:0, r:"You must determine where the arrhythmia originated, whether in the atria, the ventricles, or both, because management would depend on that (Sec. II)."},
  {q:"Why is anticoagulation, rather than an antiarrhythmic, often the key treatment in atrial fibrillation?", lvl:3, opts:["Because the real danger is thrombus formation in the stagnant atrium", "Because anticoagulants restore sinus rhythm directly", "Because antiarrhythmics cannot cross into atrial tissue", "Because the ventricular rate is never a problem"], a:0, r:"Blood stasis leads to thrombus formation, then embolization, which is why some patients with atrial fibrillation **are treated with anticoagulants** (Sec. III)."},
  {q:"What does the saw-tooth baseline of atrial flutter tell you about the atrial activity?", lvl:3, opts:["It is completely disorganized and entirely chaotic", "It is spontaneous but relatively organized", "It has stopped altogether", "It is being driven by the ventricle"], a:1, r:"There is spontaneous firing from the atrium and it is **relatively organized compared with atrial fibrillation** (Sec. IV)."},
  {q:"Why does blocking potassium channels prolong the QT interval?", lvl:3, opts:["Potassium efflux is repolarization, so blocking it delays phase 3", "Potassium influx shortens the plateau when unblocked", "Potassium channels control the sodium upstroke directly", "Potassium blockade removes the resting potential"], a:0, r:"**Repolarization is always potassium going out** (Sec. V), and Class IA blocks the repolarizing K+ current, giving prolonged AP, prolonged ERP and a widened QT interval (Sec. XII)."},
  {q:"A patient's cardiac myocyte is phosphorylated by sympathetic stimulation. What happens to the ions?", lvl:3, opts:["All three ions enter the cell at once", "Calcium and sodium enter while potassium leaves", "Calcium leaves while potassium enters the very same cell", "Sodium leaves while calcium stays unchanged"], a:1, r:"When a cardiac myocyte is phosphorylated, the calcium and sodium channels open but potassium closes: calcium and sodium enter, potassium goes out (Sec. V)."},
  {q:"Why does the ventricle depolarize with sodium while the pacemaker uses calcium?", lvl:3, opts:["The ventricle has no calcium channels at all", "The ventricle rests at -90 mV where sodium channels can open", "The pacemaker lacks any potassium channels", "The ventricle depends on the Na/K pump for its upstroke"], a:1, r:"At -60 mV sodium is still inactive. At -90 mV is when sodium channels open (Sec. VI)."},
  {q:"Why does atrial depolarization help the ventricle prepare to fire?", lvl:3, opts:["The atrium physically pushes blood into the ventricle before anything else happens", "The atrium releases calcium into the ventricular cells", "The atrium blocks the AV node until the ventricle is ready", "The positive charge flows down and gives the ventricle time to open its channels"], a:3, r:"When the atrium is depolarized, that positive charge would flow down to the ventricles, which gives time for the ventricle to start opening its channels (Sec. VI)."},
  {q:"A patient on digoxin develops very fast beats with premature firing. Which mechanism is at work?", lvl:3, opts:["An early afterdepolarization from a prolonged action potential", "A reentry circuit around an old infarct scar", "Complete failure of the SA node", "A delayed afterdepolarization from calcium overload"], a:3, r:"DADs interrupt phase 4 due to calcium overload, exacerbated by fast rates, as in **digitalis toxicity** (Sec. VII)."},
  {q:"Why do early afterdepolarizations get worse when the heart slows?", lvl:3, opts:["A slow rate lengthens the action potential, giving the inward current time to fire", "A slow rate raises the intracellular calcium concentration sharply in every myocyte", "A slow rate closes the potassium channels entirely", "A slow rate blocks the sodium channels completely"], a:0, r:"EADs arise from a net inward current interrupting phase 2 or 3 due to prolonged action potentials, exacerbated by slow rates (Sec. VII)."},
  {q:"A beat that should reach -80 mV only reaches -60 mV. What may follow?", lvl:3, opts:["Another impulse may fire, classically torsades de pointes", "Complete atrioventricular dissociation always develops in that setting", "The sinus node will stop firing permanently", "The QT interval will shorten considerably"], a:0, r:"There is a chance for another impulse to fire. A classic example would be Torsades de Pointes (Sec. VII)."},
  {q:"Why does a unidirectional block set up a reentry loop?", lvl:3, opts:["Both conduction paths carry the impulse forward at exactly the same moment", "The blocked path generates its own impulse", "The impulse travels down the open path and back up the blocked one", "The AV node fires twice for every atrial beat"], a:2, r:"The impulse travels down the intact pathway, then travels retrogradely through the previously blocked pathway, returning to the original area (Sec. VIII)."},
  {q:"Why is a use-dependent drug useful in a fast arrhythmia but gentle on normal tissue?", lvl:3, opts:["It is only absorbed when the heart rate is high", "It is metabolized faster in normal cardiac cells", "It binds channels that depolarize frequently and spares rested ones", "It binds only to atrial rather than ventricular channels"], a:2, r:"They bind more readily to active or inactivated channels, and poorly to rested channels, and are **more effective at fast rates** (Sec. IX, Sec. XI)."},
  {q:"What is the practical danger of reverse use-dependence in Class III drugs?", lvl:3, opts:["QT prolongation is greatest when the heart is slow, inviting torsades", "The drug stops working entirely at any slow heart rate whatsoever", "The drug accumulates only in fast-firing tissue", "The drug shortens the refractory period at rest"], a:0, r:"Reverse use-dependence: blockade is more marked at slow rates, less on fast rates (Sec. XVI)."},
  {q:"Why can a Class IA drug both treat and cause an arrhythmia?", lvl:3, opts:["It blocks sodium in the atrium and calcium in the ventricle", "It shortens the action potential in healthy tissue only", "Prolonging the ERP also widens the QT and lets ectopic beats fire", "It has no effect on the refractory period at all"], a:2, r:"The ERP is prolonged, which is the reason why there is a possibility of having a prolonged QT interval, and would also give a chance for ectopic beats to fire that may lead to torsades rhythm (Sec. XII)."},
  {q:"Why does the patient need digitalizing before quinidine?", lvl:3, opts:["Digoxin increases the absorption of oral quinidine", "Digoxin prevents the gastrointestinal upset that oral quinidine so very commonly produces", "Digoxin's vagomimetic effect offsets quinidine's antimuscarinic speeding of the heart", "Digoxin blocks the formation of quinidine metabolites"], a:2, r:"Quinidine's antimuscarinic property makes the HR faster, so digitalize the patient first, then give quinidine, so that the antimuscarinic effect is counteracted (Sec. XII)."},
  {q:"Why does renal impairment make procainamide dangerous?", lvl:3, opts:["Procainamide is converted to lidocaine in the failing kidney", "NAPA accumulates and its Class III activity brings torsades de pointes", "Procainamide chelates potassium in the renal tubule", "The drug cannot reach the heart at all in renal failure"], a:1, r:"They are excreted unchanged, so in patients with renal impairment toxicity may develop, and NAPA has class III activity, giving torsades de pointes especially in renal failure (Sec. XII)."},
  {q:"Why does acetylator genotype matter for drug-induced lupus on procainamide?", lvl:3, opts:["Slow acetylators clear NAPA poorly, so toxicity is greater", "Fast acetylators produce no NAPA at all", "Acetylation converts procainamide into quinidine", "Acetylators differ in renal excretion of sodium"], a:0, r:"NAPA undergoes acetylation, which is genotypically dependent. Slow acetylators give more toxicity, fast acetylators give fast metabolism (Sec. XII)."},
  {q:"Why does lidocaine spare healthy myocardium?", lvl:3, opts:["It cannot reach normal cells through the coronary circulation", "It is inactivated by healthy cardiac enzymes on contact", "It binds only to calcium channels in normal tissue", "Its binding lasts under a second, so it falls off before the next normal beat"], a:3, r:"Its binding is 1 second and it leaves again in under a second, so by the time another beat comes in the drug has already fallen off. It does not accumulate in normal cells (Sec. XIII)."},
  {q:"Why is lidocaine ideal after a myocardial infarction?", lvl:3, opts:["Infarcted cells concentrate the drug through damaged membranes", "Lidocaine dilates the infarct-related coronary artery", "Infarcted cells are spontaneously depolarized, which is what lidocaine binds", "Lidocaine prevents the infarct from extending further"], a:2, r:"In MI, cells are spontaneously depolarized, and the rate of binding and dissociation coincides, so lidocaine is the DOC for ventricular arrhythmias especially after MI (Sec. XIII)."},
  {q:"Why is lidocaine toxicity neurologic rather than cardiac?", lvl:3, opts:["Lidocaine crosses only into the central nervous system", "Lidocaine cannot reach any cardiac tissue at the usual therapeutic doses given to patients", "Any sodium-conducting cell in the body is affected, and nerves are full of them", "Neurons lack the enzymes that metabolize the drug"], a:2, r:"Any sodium-conducting cells in the body would be affected, particularly causing neurologic effects (Sec. XIII)."},
  {q:"A patient in acute MI needs a higher lidocaine dose. Why?", lvl:3, opts:["The liver stops metabolizing the drug in acute illness", "The kidneys excrete the drug faster during an infarct", "Alpha-1-acid glycoprotein rises and binds the drug", "The infarcted tissue destroys the drug on contact"], a:2, r:"Alpha-1-acid glycoprotein, an acute phase plasma protein, binds lidocaine, so in some patients with MI or acute illness the dose must be increased (Sec. XIII)."},
  {q:"Why does cimetidine force a lidocaine dose reduction?", lvl:3, opts:["It increases renal reabsorption of lidocaine", "It displaces lidocaine from its sodium channel binding site", "It converts lidocaine into an active metabolite", "It slows the hepatic metabolism lidocaine depends on"], a:3, r:"In HF, liver disease, with cimetidine and beta blockers, decrease the dose (Sec. XIII), since lidocaine is cleared by **CYP1A2 and CYP3A4**."},
  {q:"A rapidly firing focus must be brought back in line with the tissue around it. What is given?", lvl:3, opts:["Lidocaine, which suppresses only the abnormal fast tissue", "Quinidine, which prolongs every action potential equally well", "Verapamil, which blocks the ventricular calcium channels", "Digoxin, which slows the AV node instead"], a:0, r:"Give lidocaine to suppress the abnormal, rapidly firing tissue and bring its electrical activity closer to the surrounding healthy tissue (Sec. XIII)."},
  {q:"Why does Class IA cause torsades while Class IB does not?", lvl:3, opts:["Class IB blocks potassium more strongly than Class IA", "Class IA also blocks potassium and prolongs the QT, which Class IB does not", "Class IA acts only on atrial tissue, Class IB on ventricular", "Class IB has a slower dissociation from its channel"], a:1, r:"Class IA drugs also block potassium channels, which prolongs phase 3 and therefore prolongs the QT interval. That is why Class IA drugs can cause torsades de pointes, whereas Class IB drugs generally do not (Sec. XIII)."},
  {q:"Why does Class IC slow conduction without prolonging the QT?", lvl:3, opts:["It blocks potassium so strongly that the effects cancel out", "It lowers the slope of phase 0 but has no significant potassium block", "It acts only during the plateau of the action potential", "It shortens the action potential as Class IB does"], a:1, r:"It mainly lowers the slope of phase 0, which decreases the rate of depolarization and slows conduction. It does not significantly prolong the AP or the QT interval (Sec. XIV)."},
  {q:"Why is Class IC forbidden after a myocardial infarction?", lvl:3, opts:["Class IC is inactivated by infarcted myocardium", "Class IC cannot be given alongside any anticoagulant in that particular setting", "Class IC shortens the QT interval dangerously", "The CAST trial showed increased mortality with flecainide in that setting"], a:3, r:"CAST trial (1989): Class IC increases mortality post-MI, so avoid in structural heart disease (Sec. XIV, Sec. XXIV)."},
  {q:"Why do both Class IC agents share the heart failure contraindication with disopyramide?", lvl:3, opts:["All of them block potassium channels strongly", "All of them are cleared only by the failing kidney", "All of them are negatively inotropic", "All of them prolong the QT interval markedly"], a:2, r:"Since IC drugs also have a negative inotropic effect, they also cannot be used in heart failure, as with disopyramide (Sec. XIV)."},
  {q:"Why does controlling the SA node also control the ventricle?", lvl:3, opts:["The ventricle has its own beta-1 receptors to block", "The ventricular rate matches the pacemaker that drives it", "Beta blockers reach the ventricle before the atrium", "The AV node always conducts one to one"], a:1, r:"When you control the rate at the SA node, you will also control the ventricular because it matches, since it is the pacemaker (Sec. XV)."},
  {q:"Why must propranolol be given at higher doses to act as an antiarrhythmic?", lvl:3, opts:["Higher doses are needed to reach the atrium at all", "Higher doses produce membrane stabilizing activity beyond beta blockade", "Higher doses convert propranolol into a selective beta-1 blocking agent instead", "Lower doses would block only the potassium channels"], a:1, r:"Non-selective, so you give higher doses, not doses for hypertension, so it will produce membrane stabilizing activity (MSA) and a local anesthetic effect (Sec. XV)."},
  {q:"How does Class II reduce delayed afterdepolarizations?", lvl:3, opts:["By decreasing the calcium overload that causes them", "By blocking the potassium channels that prolong phase 3", "By shortening the plateau of the action potential", "By speeding conduction through the AV node"], a:0, r:"Class II decreases calcium overload which causes delayed afterdepolarizations (DAD) (Sec. XV)."},
  {q:"Why is amiodarone exempt from reverse use-dependence?", lvl:3, opts:["It is excreted unchanged in the urine", "It binds only to the inactivated sodium channels found in ventricular tissue", "It has Class I, II, III and IV actions rather than potassium block alone", "It has an extremely short half-life"], a:2, r:"Class I, II, III and IV actions, with no reverse use-dependent effect (Sec. XVI); the class rule holds **except amiodarone**."},
  {q:"Why does amiodarone need only once daily dosing?", lvl:3, opts:["It is excreted unchanged within hours of a dose", "Its half-life is 13 to 103 days with extensive tissue binding", "It is given as a sustained-release preparation only", "It is activated slowly by hepatic CYP2D6"], a:1, r:"Extensively bound in tissues (lung, liver, skin, heart). Very long half-life, 13 to 103 days, so once daily dosing (Sec. XVI)."},
  {q:"Why does oral amiodarone take three weeks to work?", lvl:3, opts:["The drug must first be converted into an active metabolite beforehand", "Oral absorption is blocked by food for the first weeks", "The tissue compartments must load before plasma levels act", "The drug is destroyed by first-pass metabolism initially"], a:2, r:"Onset: 1 hour of IV, 3 weeks oral, with the drug **extensively bound in tissues** (Sec. XVI)."},
  {q:"Why is amiodarone contraindicated in pregnancy?", lvl:3, opts:["It crosses the placenta and blocks fetal sodium channels", "It causes maternal pulmonary fibrosis in pregnancy", "Its iodine content causes fetal goiter and growth restriction", "It is metabolized only by the fetal liver"], a:2, r:"Contraindications: pregnancy, giving fetal goiter and IUGR, and iodine sensitivity (Sec. XVI)."},
  {q:"Why does dronedarone have fewer adverse effects than amiodarone?", lvl:3, opts:["It is given only intravenously", "It blocks potassium channels alone", "It is excreted unchanged in the bile", "It is a non-iodinated derivative"], a:3, r:"A non-iodinated derivative of amiodarone, with fewer adverse effects, mainly GI (Sec. XVI)."},
  {q:"Why is dronedarone forbidden when the LVEF is 40 percent or less?", lvl:3, opts:["It is cleared only by a myocardium with normal contractile function", "It is negatively inotropic and unsafe in low ejection fraction", "It raises the ejection fraction too abruptly", "It cannot be combined with any beta blocker"], a:1, r:"Contraindications: LVEF 40% or less (Sec. XVI), and the low-EF table lists **Class III (dronedarone)** among the negatively inotropic agents to avoid (Sec. XXIII)."},
  {q:"Why do verapamil and diltiazem work better in the atrium?", lvl:3, opts:["They are cardioselective and decrease SA and AV nodal activity", "They cannot reach ventricular tissue at all", "The ventricle has no calcium channels", "They are inactivated on contact by normal ventricular myocardium"], a:0, r:"These two are cardioselective, that is why they work in the atrium, and they are more effective against atrial than ventricular arrhythmia, decreasing SA and AV nodal activity (Sec. XVII)."},
  {q:"Why is IV verapamil dangerous in ventricular tachycardia?", lvl:3, opts:["It converts the rhythm into atrial flutter", "It prolongs the QT interval severely", "It blocks the accessory pathway too strongly", "It causes hypotension and ventricular fibrillation"], a:3, r:"CI: IV verapamil in VTach, giving hypotension and ventricular fibrillation (Sec. XVII)."},
  {q:"Why does adenosine cause flushing and chest pain?", lvl:3, opts:["It releases histamine from gastric cells", "It constricts the coronary arteries sharply", "It raises intracellular calcium in the skin", "Vasodilation relaxes the vascular wall"], a:3, r:"The vasodilation produced by adenosine causes relaxation of the vascular wall, which explains the flushing, and vasodilation can also contribute to the sensation of chest pain (Sec. XVIII)."},
  {q:"Why must adenosine be given as an IV push?", lvl:3, opts:["It is destroyed by gastric acid if swallowed", "It is too painful to give any other way", "Its duration of action is only 10 seconds", "It must reach the AV node before the next beat"], a:2, r:"Very short duration of action: 10 sec, taken up by nucleoside receptors in RBCs and metabolized by deaminases, so IV push (Sec. XVIII)."},
  {q:"Why do caffeine and theophylline blunt adenosine's effect?", lvl:3, opts:["Methylxanthines speed adenosine metabolism in the liver", "Methylxanthines bind adenosine in the plasma", "Methylxanthines block adenosine receptors", "Methylxanthines close the potassium channels adenosine opens"], a:2, r:"Theophylline and caffeine block adenosine receptors: both belong to the **methylxanthine family** (Sec. XVIII)."},
  {q:"Why does dipyridamole potentiate adenosine?", lvl:3, opts:["It blocks the A1 receptor and leaves A2 free", "It slows the heart independently of adenosine", "It converts adenosine into a much longer-acting circulating form", "It blocks adenosine uptake and deaminase, raising its concentration"], a:3, r:"**Dipyridamole blocks the uptake mechanism and deaminase**, so inhibiting uptake and metabolism results in a higher adenosine concentration and potentiates its effect (Sec. XVIII)."},
  {q:"Why is adenosine contraindicated in asthma?", lvl:3, opts:["It inhibits the hepatic clearance of the inhaled steroids being used", "It blocks the beta-2 receptors in the airway", "It binds mast cell receptors, releasing histamine and causing bronchospasm", "It dries the bronchial secretions dangerously"], a:2, r:"Asthma: it binds to adenosine receptors in mast cells, releasing histamine, promoting **bronchoconstriction or bronchospasm** (Sec. XVIII)."},
  {q:"Why can magnesium oppose calcium in cardiac and neuronal tissue?", lvl:3, opts:["Magnesium is actively transported by the calcium pump", "Magnesium binds calcium directly in the plasma", "Magnesium is converted to calcium intracellularly", "Both carry a plus two charge, so their movement is competitive"], a:3, r:"Since both have the same +2 charge, magnesium can compete with calcium for movement into cells (Sec. XIX)."},
  {q:"Why are deep tendon reflexes checked during a magnesium infusion?", lvl:3, opts:["Their loss is an early sign before respiratory and cardiac depression", "They predict the antiarrhythmic response to the infusion", "They confirm the magnesium has reached the heart", "They rule out an accompanying calcium deficiency"], a:0, r:"An important sign of toxicity is depression or loss of deep tendon reflexes. As toxicity progresses, respiratory, cardiac and CNS depression may occur (Sec. XIX)."},
  {q:"How does digoxin slow the ventricular rate in atrial fibrillation?", lvl:3, opts:["By blocking sodium channels in the atrium", "By a vagomimetic effect that slows AV nodal conduction", "By prolonging the ventricular action potential", "By blocking the accessory pathway directly"], a:1, r:"Slows impulse propagation through the AV node by vagomimetic effects, used to control the ventricular response rate in AF and flutter (Sec. XX)."},
  {q:"Why is the PR interval short in Wolff-Parkinson-White syndrome?", lvl:3, opts:["The atrium depolarizes far more slowly than it usually does", "The impulse bypasses the normal AV nodal delay", "The ventricle repolarizes before the atrium", "The SA node fires earlier than normal"], a:1, r:"The short PR interval occurs because the impulse bypasses the normal AV nodal delay (Sec. XXI)."},
  {q:"Why is the QRS wide in WPW?", lvl:3, opts:["The bundle branches are blocked bilaterally", "The ventricle is hypertrophied in every case", "Ventricular repolarization begins well before depolarization has ended", "Ventricular depolarization starts early through the accessory pathway"], a:3, r:"Ventricular depolarization begins prematurely through the accessory pathway before the normal conduction system completes ventricular activation (Sec. XXI)."},
  {q:"Why are AV nodal blocking drugs dangerous in WPW?", lvl:3, opts:["They block the accessory pathway too completely", "They shorten the refractory period of the atrium", "They convert the rhythm to ventricular fibrillation directly", "Slowing the normal route makes the accessory pathway relatively more important"], a:3, r:"Slowing the normal AV nodal pathway can make conduction through the rapidly conducting accessory pathway relatively more important (Sec. XXI)."},
  {q:"Why do Class IA and Class III drugs suit WPW?", lvl:3, opts:["Their potassium channel block suppresses the accessory pathway", "They speed conduction through the AV node", "They shorten the QT interval throughout the whole ventricle", "They act only on the SA node itself"], a:0, r:"Class IA drugs have a potassium-channel-blocking effect, while Class III drugs also affect potassium channels. This helps suppress the accessory pathway and allows the normal SA to AV node pathway to predominate (Sec. XXI)."},
  {q:"Which Class III agents sit on the supraventricular side of the clinical correlates table?", lvl:3, opts:["Sotalol and amiodarone", "Amiodarone and dofetilide, taken as a pair", "Dronedarone, ibutilide and dofetilide", "Sotalol and ibutilide"], a:2, r:"Supraventricular: Class III (dronedarone, ibutilide, dofetilide), while both: Class III (sotalol, amiodarone) (Sec. XXII)."},
  {q:"Why is amiodarone safe in a patient with an ejection fraction of 30 percent?", lvl:3, opts:["It raises contractility through a positive inotropic action", "It is cleared entirely by the kidneys in heart failure", "Class III agents are the safest group in low ejection fraction", "It has no effect on the sodium channels at all"], a:2, r:"Safest in low EF patients: Class III, especially amiodarone and dofetilide, not dronedarone (Sec. XXIII)."},
  {q:"Why may a beta blocker still be used in low ejection fraction despite being negatively inotropic?", lvl:3, opts:["It may be used when the patient is hemodynamically stable", "It becomes positively inotropic at low doses", "It is the only drug that controls the rate at all", "Its negative inotropy is reversed by digoxin"], a:0, r:"Despite this, they may still be used in patients with low EF when the patient is hemodynamically stable (Sec. XXIII)."},
  {q:"Why does the trans say the primary care provider, not only the cardiologist, must know these drugs?", lvl:3, opts:["Because monitoring should detect adverse effects and toxicity as early as possible", "Because only the primary care provider is permitted to adjust the dose", "Because cardiologists do not prescribe antiarrhythmics", "Because the drugs are dispensed in primary care only"], a:0, r:"The cardiologist is generally responsible for starting the patient on an antiarrhythmic medication, but the patient requires monitoring by the primary care provider, so that adverse effects are **detected as early as possible** (Sec. XXIV)."}
  ]},
  { key:"cases", label:"Clinical Integration", items:[
  {q:"Julie, 60/F, has 3 hours of palpitations, chest tightness, HR 150 to 170, an irregular pulse, and an ECG with no distinct P waves and narrow complexes. What is the diagnosis?", lvl:4, opts:["Atrial flutter", "Atrial fibrillation", "Ventricular tachycardia", "Torsades de pointes"], a:1, r:"Dx: atrial fibrillation. Irregular rhythm with no distinct P waves and narrow ventricular complexes (Sec. II)."},
  {q:"Why is Julie treated rather than observed?", lvl:4, opts:["Her ventricular rate is below 100 beats per minute right now", "She has risk factors and symptoms such as chest pain", "She has a murmur on examination", "Her blood pressure is dangerously low"], a:1, r:"In the case given, we will treat her because she has risk factors and other symptoms, such as chest pain (Sec. III)."},
  {q:"A 70-year-old in atrial fibrillation has a ventricular rate of 90 and no symptoms. What does the lecturer say?", lvl:4, opts:["The patient must be cardioverted the same day", "The patient needs intravenous amiodarone started at once, without delay", "The patient needs an implantable defibrillator", "Immediate rhythm treatment may not be needed, but complications remain"], a:3, r:"As long as the ventricular rate is around 80 to 100 beats per minute, the patient may not need immediate treatment, but of course there are still complications (Sec. III)."},
  {q:"A post-MI patient develops ventricular tachycardia. What is the acute drug of choice?", lvl:4, opts:["Quinidine", "Flecainide", "Lidocaine", "Verapamil"], a:2, r:"Lidocaine is the drug of choice for ventricular arrhythmias especially after MI, for acute management (Sec. XIII, Sec. XXIV)."},
  {q:"That same patient's infusion is running and he develops tongue numbness and tremor. What is happening?", lvl:4, opts:["Lidocaine neurotoxicity, since all sodium-conducting cells are affected", "An extension of the infarct into the conduction system of the ventricle itself", "An allergic reaction requiring epinephrine", "Hypomagnesemia from the infusion fluid"], a:0, r:"Most common: neurologic. Circumoral and tongue numbness, nystagmus, paresthesias, tremors, nausea, slurred speech, convulsions (Sec. XIII)."},
  {q:"A patient on procainamide develops a malar butterfly rash and arthralgia. What is the diagnosis?", lvl:4, opts:["Acute rheumatic fever", "Amiodarone photosensitivity", "Quinidine hypersensitivity", "Drug-induced lupus erythematosus"], a:3, r:"**Drug-induced lupus erythematosus** with a **malar butterfly rash** (Sec. XII)."},
  {q:"What happens to that rash when the drug is stopped?", lvl:4, opts:["It persists permanently once established", "It goes away, since the effect is dose-dependent", "It converts into a fixed drug eruption", "It needs lifelong corticosteroid treatment"], a:1, r:"Dose-dependent: once the drug is stopped, the rashes go away (Sec. XII)."},
  {q:"A patient on long-term procainamide has a rising ANA titer but no symptoms. What does this mean?", lvl:4, opts:["It always signals active systemic lupus erythematosus needing treatment", "It occurs in nearly all patients on long-term treatment and is reversible", "It means the drug has been under-dosed", "It predicts torsades de pointes within days"], a:1, r:"Increase in ANA titers in nearly all patients with long term treatment, and this is reversible (Sec. XII)."},
  {q:"A patient in renal failure is started on procainamide. What is the specific hazard?", lvl:4, opts:["The parent drug causes immediate agranulocytosis", "The drug becomes completely inactive and the arrhythmia simply persists unchanged", "NAPA accumulates, and its Class III activity causes torsades de pointes", "The drug chelates calcium in the renal tubule"], a:2, r:"Metabolite: NAPA has class III activity, giving torsades de pointes especially in renal failure (Sec. XII)."},
  {q:"A patient on quinidine reports headache, dizziness and ringing in the ears. What is this?", lvl:4, opts:["Lidocaine toxicity", "Digitalis toxicity", "Cinchonism", "Magnesium toxicity"], a:2, r:"**Toxicity: cinchonism, headache, dizziness, tinnitus**, quinidine's unique adverse effect (Sec. XII)."},
  {q:"A patient with heart failure needs a Class IA drug. Which one must be avoided above all?", lvl:4, opts:["Quinidine, because of its gastrointestinal effects", "Disopyramide, because of its negative inotropism", "Procainamide, because of its lupus risk", "All Class IA agents are equally safe here"], a:1, r:"Contraindications: heart failure (disopyramide), because of its **negative inotropism** (Sec. XII, Sec. XXIV)."},
  {q:"A healthy 45-year-old with no structural heart disease has symptomatic SVT. Which Class I subclass fits?", lvl:4, opts:["Class IA, given its potassium blocking effect", "Class IC, given that structural heart disease is absent", "Class IB, given its ventricular selectivity", "No Class I agent may be used at all"], a:1, r:"Refractory ventricular arrhythmias, SVT, AFib: give when structural heart disease is absent and the patient is hemodynamically stable (Sec. XIV)."},
  {q:"A patient on propafenone complains that food tastes of metal. What should you do?", lvl:4, opts:["Stop the drug immediately on suspicion of serious systemic toxicity", "Check an urgent serum zinc level", "Recognise it as the known metallic or unusual taste of propafenone", "Switch to flecainide for the same reason"], a:2, r:"One thing to remember about propafenone is its metallic or unusual taste (Sec. XIV)."},
  {q:"A post-MI patient is started on flecainide for prophylaxis. What does the evidence say?", lvl:4, opts:["CAST showed a clear survival benefit, so this choice is right", "CAST showed increased mortality, so this is wrong", "CAST was inconclusive, so either choice is fine", "CAST studied only Class IA agents"], a:1, r:"In 1989 CAST was conducted specifically for Class IC. For post-MI patients they thought Class IC could be a good prophylactic drug. It turned out not to be the case: a lot of patients who took flecainide died (Sec. XIV)."},
  {q:"A patient with atrial fibrillation needs rate control and has no asthma. What is first line per ESC 2024?", lvl:4, opts:["A beta-1 selective blocker", "Intravenous amiodarone", "Oral flecainide", "Adenosine by IV push"], a:0, r:"Beta-1 selective: 1st line rate-controlling agents in AF [ESC 2024] (Sec. XV)."},
  {q:"A patient on amiodarone develops a dry cough and progressive breathlessness. What must be excluded?", lvl:4, opts:["Pneumocystis pneumonia from immunosuppression", "Pulmonary fibrosis, which is fatal in 1 percent", "Pulmonary embolism from the arrhythmia", "Bronchospasm from adenosine receptor binding"], a:1, r:"**Pulmonary fibrosis, fatal in 1%** (Sec. XVI)."},
  {q:"A patient on amiodarone has blue-grey skin and halos around lights. What are these?", lvl:4, opts:["Blue pigmentation of the skin and corneal deposits", "Cyanosis from heart failure and cataracts", "Argyria and a vitreous hemorrhage", "Jaundice and retinal detachment"], a:0, r:"Blue pigmentation of the skin and **corneal deposits** (Sec. XVI)."},
  {q:"A patient on amiodarone has an abnormal TSH. Why?", lvl:4, opts:["Amiodarone causes thyroid dysfunction, and it is iodinated", "Amiodarone destroys the pituitary gland directly", "Amiodarone displaces thyroxine from albumin only", "Amiodarone blocks the TSH receptor permanently"], a:0, r:"**Thyroid dysfunction** is a listed adverse effect, and amiodarone is contraindicated in **iodine sensitivity** (Sec. XVI)."},
  {q:"A patient on amiodarone is also on warfarin and a statin. Why does this matter?", lvl:4, opts:["Amiodarone inhibits CYP3A4, CYP2C9, CYP2D6 and P-glycoprotein", "Amiodarone induces every hepatic enzyme it touches", "Amiodarone binds warfarin directly in the plasma", "Amiodarone is excreted unchanged and cannot interact"], a:0, r:"Metabolized in liver by CYP3A4, inhibits CYP3A4, 2C9, 2D6 and P-gp (Sec. XVI)."},
  {q:"A patient on sotalol at a high dose develops polymorphic ventricular tachycardia. What is it?", lvl:4, opts:["An acute coronary syndrome in evolution", "Digitalis toxicity from a drug interaction", "Torsades de pointes, a known effect at high doses", "Lidocaine-induced ventricular fibrillation"], a:2, r:"**Torsades de pointes especially at high doses** (Sec. XVI)."},
  {q:"That patient's torsades needs immediate drug treatment. What is the drug of choice?", lvl:4, opts:["Adenosine by IV push", "Magnesium sulfate", "Oral digoxin", "Intravenous verapamil"], a:1, r:"**Magnesium sulfate: DOC for TdP** (Sec. XIX, Sec. XXIV)."},
  {q:"A pregnant woman with preeclampsia is given magnesium sulfate and her reflexes become sluggish. What now?", lvl:4, opts:["Increase the magnesium infusion rate further to control the seizures", "Give calcium to improve the antiarrhythmic effect", "Recognise early magnesium toxicity before respiratory depression develops", "Ignore it, since reflexes always fall in pregnancy"], a:2, r:"An important sign of toxicity is depression or loss of deep tendon reflexes. As toxicity progresses, respiratory, cardiac and CNS depression may occur (Sec. XIX)."},
  {q:"A patient with narrow complex SVT is given a drug that abolishes it within seconds, with transient flushing. What was it?", lvl:4, opts:["Adenosine 6 mg IV push", "Verapamil 5 mg intravenously", "Digoxin 0.5 mg intravenously", "Lidocaine 100 mg intravenously"], a:0, r:"DOC for abolishing SVT (6 mg IV push), with **flushing** from vasodilation (Sec. XVIII)."},
  {q:"That patient turns out to be asthmatic. What should have been considered?", lvl:4, opts:["Adenosine needs a doubled dose in asthma", "Adenosine must be given with theophylline cover", "Adenosine should be given by a slow continuous infusion instead of a push", "Adenosine is contraindicated because it releases mast cell histamine"], a:3, r:"CI: asthma. It binds to adenosine receptors in mast cells, releasing histamine, promoting bronchospasm (Sec. XVIII)."},
  {q:"A patient on dipyridamole is given adenosine. What should you expect?", lvl:4, opts:["No effect from the adenosine at all", "An immediate hypertensive crisis", "Complete blockade of the AV node for several minutes", "An exaggerated and prolonged adenosine effect"], a:3, r:"Dipyridamole blocks the uptake mechanism and deaminase, resulting in a **higher adenosine concentration** that **potentiates its effect** (Sec. XVIII)."},
  {q:"A coffee drinker needs adenosine for SVT. Why might it work poorly?", lvl:4, opts:["Caffeine speeds hepatic metabolism of adenosine", "Caffeine binds adenosine directly in the plasma", "Caffeine prevents the IV push from reaching the heart", "Caffeine is a methylxanthine that blocks adenosine receptors"], a:3, r:"Theophylline, caffeine block adenosine receptors, and both are **methylxanthines** (Sec. XVIII)."},
  {q:"A patient has a short PR interval, a wide QRS and a delta wave. What is the diagnosis?", lvl:4, opts:["Complete heart block", "Left bundle branch block", "Wolff-Parkinson-White syndrome", "Atrial flutter with 2 to 1 conduction"], a:2, r:"3 characteristic findings on EKG associated with WPW: short PR interval, wide QRS, presence of delta wave (Sec. XXI)."},
  {q:"That patient develops atrial fibrillation. Which four drugs must be avoided?", lvl:4, opts:["Procainamide, ibutilide, sotalol and amiodarone", "Lidocaine, mexiletine, tocainide and phenytoin", "Magnesium sulfate, potassium, calcium and sodium bicarbonate", "Adenosine, beta blockers, calcium channel blockers and digoxin"], a:3, r:"Drugs to avoid in patients with WPW: AV node blocking drugs, A for adenosine, B for beta blocker, C for calcium channel blocker, D for digoxin (Sec. XXI, Sec. XXIV)."},
  {q:"Which two drugs are explicitly named as safe in WPW?", lvl:4, opts:["Verapamil and diltiazem", "Procainamide and ibutilide", "Digoxin and adenosine", "Metoprolol and esmolol"], a:1, r:"Safe drug for WPW: procainamide (Class IA) or ibutilide (Class III) (Sec. XXIV)."},
  {q:"A patient with an ejection fraction of 30 percent needs an antiarrhythmic. Which is safest?", lvl:4, opts:["Amiodarone", "Disopyramide", "Flecainide", "Verapamil"], a:0, r:"Safest in low EF patients: Class III, especially amiodarone and dofetilide, not dronedarone (Sec. XXIII)."},
  {q:"Which four groups must be avoided in that same low ejection fraction patient?", lvl:4, opts:["Class IA especially disopyramide, Class IC, dronedarone and Class IV", "Class IB, Class II, amiodarone and dofetilide, all four taken together", "Class II, adenosine, digoxin and magnesium", "Only the Class III agents as a whole group"], a:0, r:"Negatively inotropic, AVOID in low EF patients: Class IA (especially disopyramide), Class IC, Class III (dronedarone), Class IV (Sec. XXIII)."},
  {q:"A patient in atrial flutter with an LVEF of 55 percent needs rate control and cannot take a beta blocker. What is the alternative?", lvl:4, opts:["Flecainide for rhythm control instead of any rate control whatsoever here", "Lidocaine by continuous infusion", "Dronedarone as a first choice", "A cardioselective calcium channel blocker such as verapamil or diltiazem"], a:3, r:"Atrial flutter and fibrillation: alternative for rate control if LVEF is over 40% (Sec. XVII)."},
  {q:"A patient with ischemic cardiomyopathy and recurrent VT asks why amiodarone suits a damaged heart. What is the answer?", lvl:4, opts:["It has no effect on contractility because it is a pure vasodilator", "It is cleared only by the kidneys, sparing the liver", "It is the only drug that shortens the QT interval", "It has Class I, II, III and IV actions and may be used in CAD and heart failure"], a:3, r:"**Class I, II, III and IV actions**, and it may be used in the presence of CAD and HF (Sec. XVI)."},
  {q:"A patient has an arrhythmia only above the Bundle of His. Which groups does the clinical correlates table offer?", lvl:4, opts:["Class IB alone", "Class IA and Class IC alone, with no role at all for any of the other drug groups", "Class IV, digoxin, adenosine and Class III dronedarone, ibutilide or dofetilide", "Class II alone"], a:2, r:"Supraventricular arrhythmias: Class IV, digoxin, adenosine, Class III (dronedarone, ibutilide, dofetilide) (Sec. XXII)."},
  {q:"Which classes work on both supraventricular and ventricular arrhythmias?", lvl:4, opts:["Class IB and Class IV only", "Digoxin and adenosine only", "Class IA, Class IC, Class II and Class III sotalol or amiodarone", "Class III dronedarone and ibutilide only, and no other class at all"], a:2, r:"Both: Class I-A, Class I-C, Class II, Class III (sotalol, amiodarone) (Sec. XXII)."}
  ]}
  ],
  match: [
  { key:"m1", label:"Class I subclasses", pairs:[
    ["Class IA","Lengthens APD, intermediate dissociation of 1 to 10 seconds"],
    ["Class IB","Shortens APD, rapid dissociation under 1 second"],
    ["Class IC","No effect on APD, slow dissociation over 10 seconds"],
    ["Double Quarter Pounder","Disopyramide, quinidine, procainamide"],
    ["Mexican Taco with Lettuce","Mexiletine, tocainide, lidocaine, phenytoin"],
    ["More Fries Please","Moricizine, flecainide, propafenone"]
  ]},
  { key:"m2", label:"Signature toxicities", pairs:[
    ["Quinidine","Cinchonism with headache, dizziness and tinnitus"],
    ["Procainamide","Drug-induced lupus with a malar butterfly rash"],
    ["Lidocaine","Neurotoxicity with paresthesias, tremor and seizures"],
    ["Propafenone","Metallic or unusual taste"],
    ["Amiodarone","Pulmonary fibrosis and blue skin pigmentation"],
    ["Magnesium sulfate","Depressed deep tendon reflexes"]
  ]},
  { key:"m3", label:"Action potential phases", pairs:[
    ["Ventricular phase 0","Sodium in"],
    ["Ventricular phase 1","Potassium out"],
    ["Ventricular phase 2","Calcium in and potassium out"],
    ["Ventricular phase 3","Potassium out"],
    ["Ventricular phase 4","Resting potential held by the Na/K ATPase"],
    ["Pacemaker phase 0","Calcium in"]
  ]},
  { key:"m4", label:"Mechanisms of arrhythmia", pairs:[
    ["Delayed afterdepolarization","Phase 4 interrupted by calcium overload at fast rates"],
    ["Early afterdepolarization","Phase 2 or 3 interrupted during a prolonged action potential"],
    ["Abnormal automaticity","Disturbance of impulse formation in pacemaker or nonpacemaker"],
    ["Reentry","A conduction loop around a unidirectional block"],
    ["Pre-excitation","Early ventricular depolarization through the bundle of Kent"],
    ["Use dependence","Preferential block of frequently depolarizing channels"]
  ]},
  { key:"m5", label:"Drugs of choice", pairs:[
    ["Lidocaine","Ventricular arrhythmias after myocardial infarction"],
    ["Adenosine 6 mg IV push","Abolishing supraventricular tachycardia"],
    ["Magnesium sulfate","Torsades de pointes"],
    ["Beta-1 selective blockers","Rate control in atrial fibrillation"],
    ["Digoxin","Ventricular rate control in atrial fibrillation with heart failure"],
    ["Procainamide","Second choice for sustained ventricular arrhythmia after MI"]
  ]},
  { key:"m6", label:"Class III agents", pairs:[
    ["Amiodarone","Class I, II, III and IV actions with no reverse use-dependence"],
    ["Dronedarone","Non-iodinated analog contraindicated when LVEF is 40 percent or less"],
    ["Sotalol","Nonselective beta blocker that also blocks outward potassium current"],
    ["Dofetilide","Safe with amiodarone in low ejection fraction"],
    ["Ibutilide","Class III agent named as safe in WPW"],
    ["A Drunk Driver Is Scary","The Class III mnemonic"]
  ]},
  { key:"m7", label:"Contraindications", pairs:[
    ["Disopyramide","Heart failure, because of negative inotropism"],
    ["Class IC","Structural heart disease, after the CAST trial"],
    ["Adenosine","Asthma, through mast cell histamine release"],
    ["Digoxin","Wolff-Parkinson-White syndrome"],
    ["IV verapamil","Ventricular tachycardia"],
    ["Amiodarone","Pregnancy and iodine sensitivity"]
  ]},
  { key:"m8", label:"Pharmacokinetic facts", pairs:[
    ["Adenosine","Duration of action of 10 seconds, given by IV push"],
    ["Lidocaine","Half-life of 1.5 to 2 hours, intravenous only"],
    ["Amiodarone","Half-life of 13 to 103 days, once daily dosing"],
    ["Sotalol","Excreted unchanged in the urine"],
    ["Flecainide and propafenone","Oral, metabolized by CYP2D6"],
    ["Procainamide","Hepatic metabolism with renal excretion, and the NAPA metabolite"]
  ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m23", value:{title:"M23 Summary Tables", tables:[
 {title:"Singh-Vaughan Williams at a glance", head:["Class","Target","Key drugs"], rows:[
  ["I","Sodium channels","Quinidine, procainamide, disopyramide, lidocaine, mexiletine, flecainide, propafenone"],
  ["II","Beta receptors","Propranolol, metoprolol, esmolol, atenolol"],
  ["III","Potassium channels","Amiodarone, dronedarone, dofetilide, ibutilide, sotalol"],
  ["IV","Calcium channels","Verapamil, diltiazem"],
  ["Others","Varied","Adenosine, digoxin, magnesium sulfate"]
 ]},
 {title:"Class I subclasses compared", head:["Subclass","Dissociation","Effect on APD","Channel state preferred"], rows:[
  ["IA","Intermediate, 1 to 10 seconds","Prolongs","Active or open"],
  ["IB","Rapid, under 1 second","Shortens or no effect","Inactive"],
  ["IC","Slow, over 10 seconds","Minimal effect","Resting"]
 ]},
 {title:"Ventricular action potential phases", head:["Phase","Ion","Direction"], rows:[
  ["0","Sodium","In"],
  ["1","Potassium","Out"],
  ["2 plateau","Calcium in, potassium out","Both"],
  ["3","Potassium","Out"],
  ["4","Na/K ATPase restores the resting potential","Pump"]
 ]},
 {title:"Pacemaker action potential phases", head:["Phase","Ion"], rows:[
  ["0","Calcium in"],
  ["3","Potassium out"],
  ["4","Sodium in and calcium in, the funny current"]
 ]},
 {title:"DAD versus EAD", head:["Feature","DAD","EAD"], rows:[
  ["Phase interrupted","Phase 4","Phase 2 or 3"],
  ["Cause","Calcium overload","Net inward current in a prolonged AP"],
  ["Worse at","Fast rates","Slow rates"],
  ["Classic trigger","Digitalis toxicity, catecholamines, ischemia","Class IA and Class III drugs"],
  ["Classic result","Premature rapid beats","Torsades de pointes"]
 ]},
 {title:"Class IA drugs", head:["Drug","Signature","Contraindication or caution"], rows:[
  ["Quinidine","Cinchonism, antimuscarinic, CYP2D6 inhibitor","Digitalize first; torsades de pointes"],
  ["Procainamide","Drug-induced lupus, NAPA metabolite","Renal impairment"],
  ["Disopyramide","Strongest anticholinergic, negative inotropy","Heart failure"]
 ]},
 {title:"Lidocaine in one table", head:["Item","Detail"], rows:[
  ["Class","IB sodium channel blocker and local anesthetic"],
  ["Binds","Open and inactivated channels in ischemic tissue"],
  ["Indication","Ventricular arrhythmias after MI, drug of choice"],
  ["Route","IV only, half-life 1.5 to 2 hours"],
  ["Metabolism","CYP1A2 and CYP3A4, renal excretion"],
  ["Toxicity","Neurologic, remembered as SAMS"]
 ]},
 {title:"Class IC and the CAST trial", head:["Item","Detail"], rows:[
  ["Agents","Flecainide and propafenone, moricizine withdrawn"],
  ["Mechanism","Strongest sodium block, slows conduction, minimal APD change"],
  ["Propafenone extra","Weak beta blockade and metallic taste"],
  ["CAST 1989","Increased mortality with flecainide after MI"],
  ["Rule","Avoid in structural heart disease: MI, HF, CAD, valvular disease, LVH"]
 ]},
 {title:"Class II beta blockers", head:["Item","Detail"], rows:[
  ["Effect","Decrease pacemaker automaticity and phase 4 depolarization"],
  ["First line","Beta-1 selective agents for rate control in AF, ESC 2024"],
  ["Preferred nonselective","Propranolol and nadolol, ESC 2022"],
  ["Avoid","Beta blockers with intrinsic sympathomimetic activity"],
  ["Propranolol extra","Membrane stabilizing activity at higher doses"]
 ]},
 {title:"Amiodarone profile", head:["Item","Detail"], rows:[
  ["Actions","Class I, II, III and IV"],
  ["Half-life","13 to 103 days"],
  ["Onset","1 hour IV, 3 weeks oral"],
  ["Enzymes","CYP3A4 substrate; inhibits CYP3A4, 2C9, 2D6 and P-glycoprotein"],
  ["Toxicity mnemonic","LEG PANICS"],
  ["Contraindications","Pregnancy and iodine sensitivity"]
 ]},
 {title:"Adenosine profile", head:["Item","Detail"], rows:[
  ["Mechanism","Inhibits cAMP-induced calcium influx through Gi; activates inward rectifier potassium currents"],
  ["Duration","10 seconds, IV push"],
  ["Indication","Drug of choice for SVT, AVNRT and AVRT, 6 mg"],
  ["Adverse effects","Flushing, chest pain, dyspnea, hypotension"],
  ["Interactions","Blocked by theophylline and caffeine, potentiated by dipyridamole"],
  ["Contraindication","Asthma"]
 ]},
 {title:"Magnesium sulfate", head:["Item","Detail"], rows:[
  ["Mechanism","Unknown; likely blocks L-type calcium channels"],
  ["Indications","Torsades de pointes, eclamptic seizures, preterm labor"],
  ["Adverse effects","Flushing, hypotension, depressed reflexes, cardiorespiratory depression"],
  ["Monitoring","Deep tendon reflexes during the infusion"]
 ]},
 {title:"Wolff-Parkinson-White", head:["Item","Detail"], rows:[
  ["Anatomy","Accessory pathway, the bundle of Kent, bypassing the AV node"],
  ["ECG","Short PR, wide QRS, delta wave"],
  ["Common rhythms","Atrial fibrillation and SVT"],
  ["Do","Block the accessory pathway with Class IA or Class III"],
  ["Do not","Slow AV conduction with adenosine, beta blockers, calcium blockers or digoxin"]
 ]},
 {title:"Which class for which site", head:["Supraventricular","Ventricular","Both"], rows:[
  ["Class IV, digoxin, adenosine","Class IB","Class IA and Class IC"],
  ["Class III: dronedarone, ibutilide, dofetilide","","Class II and Class III sotalol, amiodarone"]
 ]},
 {title:"Low ejection fraction selection", head:["Category","Classes"], rows:[
  ["Avoid","Class IA especially disopyramide, Class IC, dronedarone, Class IV"],
  ["Safest","Class III, especially amiodarone and dofetilide"],
  ["May still be used if stable","Class II"]
 ]},
 {title:"Potency rankings", head:["Ranking","Order"], rows:[
  ["Sodium channel blockade","IC greater than IA greater than IB"],
  ["Increasing effective refractory period","IA far greater than IC greater than IB"]
 ]},
 {title:"Exam buzzword list", head:["Buzzword","Answer"], rows:[
  ["Drug of choice after MI for ventricular arrhythmia","Lidocaine"],
  ["Trial that banned Class IC after MI","CAST, 1989"],
  ["Ultra-short half-life of 10 seconds","Adenosine"],
  ["Drugs that cause torsades de pointes","Class IA and Class III"],
  ["Use dependence","Class I sodium channel blockers"],
  ["Reverse use dependence","Class III, except amiodarone"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
