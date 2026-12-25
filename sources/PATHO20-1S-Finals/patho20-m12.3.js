// PATHO20 Finals M12.3 Heart II (IHD, Hypertension, Pericardium)
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", module:
{ id: "m12.3", short: "M12.3 · Heart II",
  meta: "Module 12.3 · Dr. Gonzalo Roman · October 21, 2026",
  look: "vivid",
  sections: [
  { id:"m12.3-s1", n:"I", title:"Opening Case and the Definition of Ischemia", blocks:[
    {t:"note", label:"Source note", text:"This module is built from the notes of the discussion by Dr. Gonzalo Roman and from Robbins, Cotran and Kumar (2025), Pathologic Basis of Disease, chapter 12, eleventh edition. The trans uses four legend icons, carried here as pills: brain for Must Know, notepad for Old Transes, book for Book, and a star for Highlighted."},
    {t:"case", label:"Case", prompt:"A 58 year old man feels a heavy crushing sensation under his breastbone while rushing to catch a bus. He stops, rests for four minutes, and the pain vanishes. Why did the pain start precisely when he ran, and why did it stop when he stood still?", findings:[
      ["Trigger","Running, which raises myocardial oxygen demand"],
      ["Relief","Four minutes of rest, which lowers demand again"],
      ["Character","Heavy and crushing, substernal"]
    ], answer:"Stable angina.", rationale:"The pain appears predictably when demand rises above what a fixed stenosis can supply, and disappears once demand falls back. During chest pain there is a tendency to sit down, and the pain disappears."},
    {t:"note", label:"Doc's aside", text:"Climbing the stairs is an exercise, and it is good for the heart. Going down the stairs, however, stresses the joints."},
    {t:"prose", text:"Chest pain can manifest as **crushing, stabbing or immediate** pain, and it can **radiate**. The whole module starts from one imbalance, so define its two halves before anything else."},
    {t:"key", label:"Ischemic heart disease", items:[
      "An imbalance between the supply and the demand of the heart for oxygenated blood.",
      "Also known as **coronary artery disease**, abbreviated CAD, or **coronary heart disease**, abbreviated CHD.",
      "In over `90%` of cases it is due to reduction in coronary blood flow because of **atherosclerotic coronary arteries**.",
      "It is a **slow progressive disease**."
    ]},
    {t:"table", title:"Ischemia against hypoxia", caption:"Two words that are not interchangeable.", head:["Term","Meaning"], rows:[
      ["**Ischemia**","**Decreased blood flow**"],
      ["**Hypoxia**","**Decreased or low oxygenation**"]
    ]},
    {t:"case", label:"Question", prompt:"Can you have hypoxia without ischemia? For example, with no coronary artery disease but still chest pain. Is that possible?", findings:[
      ["Scenario 1","Hemoglobin carries oxygen in the blood. If hemoglobin is very low, for example 6 to 7 grams per decilitre, hypoxia can occur even without ischemia, because the oxygen-carrying capacity is decreased despite normal blood flow"],
      ["Scenario 2","With normal hemoglobin and no atherosclerosis, if the oxygen tension in the environment is low, for example at high altitude like Mount Everest, less oxygen enters the lungs and bloodstream, so hypoxia occurs despite normal vessels"]
    ], answer:"Yes. Hypoxia can occur with or without ischemia.", rationale:"Ischemia usually leads to hypoxia, but hypoxia does not always result from ischemia. Ischemia is a delivery problem in the vessel, while hypoxia is an oxygen problem that can arise in the air, in the lung, or in the blood."}
  ]},
  { id:"m12.3-s2", n:"II", title:"Atherosclerosis: Where It Starts", blocks:[
    {t:"table", title:"Risk factors for atherosclerosis", caption:"Split by what the patient can change.", head:["Group","Factors"], rows:[
      ["**Modifiable**, the big ones","**Diet**, **hyperlipidemia**, **smoking**, **hypertension**, **diabetes**"],
      ["**Nonmodifiable**","**Age**, **sex**, **family history**"]
    ]},
    {t:"prose", text:"The process begins with the formation of **fatty streaks**, which are the **earliest recognizable lesions** of atherosclerosis. From there the lesion develops in a fixed order."},
    {t:"flow", nodes:[
      {t:"Fatty streak formation", sub:"The earliest recognizable lesion"},
      {t:"Development of an atheroma", sub:"A lipid-rich plaque forms in the intima"},
      {t:"Progression of atherosclerotic plaque", sub:"The plaque enlarges and organizes"},
      {t:"Narrowing of the arterial lumen", sub:"Flow becomes limited"}
    ]},
    {t:"key", label:"What drives it forward", items:[
      "**Risk factors contribute to endothelial damage** and plaque progression.",
      "**Stress** may contribute to cardiovascular risk through physiological and hormonal responses, and **stress-related chemical mediators** may affect endothelial function."
    ]},
    {t:"figure", slot:"m12.3-f1", caption:"Figure No. 1 Progression of coronary artery disease, from the PowerPoint. The normal vessel narrows through fixed coronary obstruction, then the plaque disrupts, and the outcome is either a mural thrombus or an occlusive thrombus."},
    {t:"figure", slot:"m12.3-f2", caption:"Figure No. 2 Progression of coronary artery disease, from Robbins, with the clinical syndrome produced at each stage."},
    {t:"prose", text:"Read Figure No. 2 as a single branching story. Normally the lumen is **patent**, that is wide open. When atherosclerosis sets in an **atheroma** forms and narrows the lumen, giving **fixed coronary obstruction** and so **typical or stable angina**. The plaque then ruptures, platelets aggregate at the site, and a **thrombus** forms. From there two things can happen."},
    {t:"table", title:"The two outcomes of plaque rupture", caption:"Figure No. 2, the branch point.", head:["Outcome","What happens","Clinical result"], rows:[
      ["**Total occlusion**","The thrombus completely blocks the lumen","**Acute transmural myocardial infarction** or **sudden death**"],
      ["**Partial occlusion with intermittent dissolution**","The fibrinolytic system tries to break down the clot, so the obstruction comes and goes","**Unstable angina**, or acute subendocardial myocardial infarction"],
      ["**Healing of the disrupted plaque**","The plaque heals by **fibrosis**, narrowing the lumen further","**Severe fixed coronary obstruction**, leading to **chronic ischemic heart disease**"]
    ]}
  ]},
  { id:"m12.3-s3", n:"III", title:"The Four Ischemic Heart Disease Syndromes", blocks:[
    {t:"prose", text:"Everything in the first half of the module is one of four syndromes. Fix the list before studying any of them in detail."},
    {t:"checks", label:"The four syndromes", items:[
      "Angina pectoris, which has three patterns: stable, Prinzmetal and unstable",
      "Myocardial infarction",
      "Chronic ischemic heart disease",
      "Sudden cardiac death"
    ]},
    {t:"table", title:"Each syndrome and its pathology", caption:"The trans's own summary table.", head:["Syndrome","Pathology"], rows:[
      ["**Stable angina**","Stenoses of over `70%`"],
      ["**Unstable angina**","**Plaque rupture**"],
      ["**Myocardial infarction**","**Plaque rupture with complete thrombosis**"],
      ["**Sudden death**","**Regional myocardial ischemia**"]
    ]},
    {t:"key", label:"Angina pectoris in one line", items:[
      "Chest pain or discomfort secondary to heart problems.",
      "Chest pain is not always cardiac in origin. Other possible causes include **pulmonary embolism**, **costochondritis** and **soft-tissue inflammation**."
    ]},
    {t:"table", title:"The three patterns of angina, as first introduced", caption:"The short definitions given early in the lecture.", head:["Pattern","Key features"], rows:[
      ["**Stable angina**","Chest pain occurs **predictably**, usually with physical exertion or emotional stress. Triggered by **increased myocardial oxygen demand**. Usually relieved by **rest** or **sublingual nitroglycerin**. Symptoms follow a consistent pattern"],
      ["**Prinzmetal angina**","Chest pain occurs **without physical exertion**. May occur during emotional situations or stress. The dramatic type of chest pain often portrayed in movies. The key point is that chest pain can occur even without physical activity"],
      ["**Unstable angina**","Chest pain occurs **unpredictably**. May occur with **minimal exertion or at rest**. It may **precede myocardial infarction** and requires urgent medical evaluation"]
    ]},
    {t:"table", title:"The other three syndromes, as first introduced", caption:"Short definitions, expanded later in the module.", head:["Syndrome","Definition"], rows:[
      ["**Myocardial infarction**","**Myocardial cell death**: death of heart muscle cells due to prolonged ischemia"],
      ["**Chronic ischemic heart disease**","Results from **prolonged or recurrent inadequate blood supply** to the myocardium. May develop gradually over many years, and some patients have few or no obvious symptoms"],
      ["**Sudden cardiac death**","**Unexpected death due to a cardiac cause.** Can occur in young people and athletes, and may be associated with previously undiagnosed cardiac disease"]
    ]}
  ]},
  { id:"m12.3-s4", n:"IV", title:"Pathogenesis: Fixed Obstruction, Plaque Change, Thrombus and Spasm", blocks:[
    {t:"key", label:"The dominant influence", items:[
      "**Diminished coronary perfusion relative to myocardial demand.** Oxygen supply must meet the heart muscle's oxygen requirements."
    ]},
    {t:"table", title:"Usual causes and the dynamic interaction", caption:"Four causes, and the three elements whose interaction produces the syndromes.", head:["Group","Items"], rows:[
      ["Usual causes","**Atherosclerosis**, **coronary emboli**, **myocardial blood vessel inflammation**, **vascular spasm**"],
      ["The dynamic interaction","Fixed atherosclerotic narrowing, intraluminal thrombosis on a disrupted plaque, and **platelet aggregation vasospasm**"]
    ]},
    {t:"key", label:"Fixed coronary obstruction {MK}", items:[
      "Over `90%` of patients with ischemic heart disease have **coronary atherosclerosis**.",
      "A fixed lesion obstructing `70%` of the vascular cross-sectional area is the threshold for symptomatic ischemia, called **critical stenosis**.",
      "When the lumen is narrowed by about `70%`, blood flow may become insufficient to meet the myocardium's oxygen demand, **particularly during exertion**.",
      "Although only a single major coronary trunk may be affected, two or all three are often involved: the **left anterior descending artery**, the **left circumflex artery** and the **right coronary artery**.",
      "The lesions are usually within the **first several centimetres**, that is the first few centimeters, of the left anterior descending artery, abbreviated LAD, and the left circumflex artery."
    ]},
    {t:"note", label:"Doc emphasized", text:"Memorize the areas of the heart supplied by the left anterior descending artery, the left circumflex artery and the right coronary artery. He gave three worked examples: a myocardial infarction involving the anterior wall of the left ventricle near the apex; where an infarction would be expected if the left circumflex artery is obstructed; and what electrocardiographic changes would be expected if the right coronary artery is obstructed."},
    {t:"key", label:"Role of acute plaque change", items:[
      "Most often the initiating event is disruption of a previously stenosing plaque, by **hemorrhage into the atheroma**, **rupture or fissuring**, or **erosion or ulceration**.",
      "The **adrenergic stimulation associated with awakening** induces a pronounced **circadian periodicity** for the time of onset of acute myocardial infarction, with peak incidence between **6 AM and 12 noon**.",
      "The **most dangerous lesions** are the **moderately stenotic** ones, of `50 to 70%`, which are **lipid-rich atheromas** and by themselves are insufficient to induce stable angina."
    ]},
    {t:"note", label:"Why the moderate plaque is the dangerous one", text:"A tightly stenotic plaque announces itself as stable angina and has usually grown a thick fibrous cap. The moderate lipid-rich plaque is silent, so the patient has no warning, and its thin cap is the one that tears."},
    {t:"prose", text:"**From atheroma to infarct, step by step.** The starting point is a coronary artery that already has an atheroma. The **plaque ruptures**, triggered either by problems in the vessel wall itself or by ongoing endothelial damage, for example from a poor diet. The rupture **exposes the subendothelial layer**, including collagen and the plaque's thrombogenic core. Platelets respond to this the way they respond to a wound, because the endothelial cells are damaged: they are drawn to the site, stick to it, and aggregate. A **thrombus** then forms inside the vessel lumen, and this clot is not protective because it sits within the blood vessel. If the clot is large enough it **blocks the coronary lumen**, blood flow to the heart muscle is cut off, ischemia follows, and the result is a **myocardial infarction**."},
    {t:"key", label:"Role of thrombus", items:[
      "A thrombus superimposed on a disrupted plaque can produce **total occlusion**.",
      "A **mural thrombus** can also **embolize**."
    ]},
    {t:"key", label:"Role of vasoconstriction", items:[
      "It **compromises lumen size** and **contributes to plaque fracture**.",
      "Stimulated by **circulating adrenergic agonists**, **locally released platelet contents**, impaired secretion of endothelial cell relaxing factors, and mediators released from perivascular inflammatory cells, that is mast cells."
    ]},
    {t:"figure", slot:"m12.3-f3", caption:"Figure No. 3 Section of arterial thrombi. (A) Plaque rupture: rupture of the thin fibrous cap, arrowed, exposing the lipid-rich necrotic core to the lumen without thrombosis. (B) Plaque rupture with thrombosis: fibrous cap rupture, arrowed, triggering a massive superimposed thrombus that occludes the vessel lumen. (C) Intraplaque hemorrhage: acute bleeding, red, into the plaque core, with blue collagen on Masson trichrome stain, causing rapid plaque expansion and luminal narrowing."},
    {t:"figure", slot:"m12.3-f4", caption:"Figure No. 4 Normal blood vessel against a blood vessel with plaque."},
    {t:"note", label:"Doc's reading of Figure No. 4", text:"A normal vessel means good blood flow. In a vessel with plaque the blood squeezes through the narrowed segment, which makes the blood flow faster, and the faster the flow the more damage occurs."},
    {t:"figure", slot:"m12.3-f5", caption:"Figure No. 5 Atherosclerosis, showing fatty deposit within the arterial wall."}
  ]},
  { id:"m12.3-s5", n:"V", title:"Angina Pectoris in Detail", blocks:[
    {t:"key", label:"The formal definition", items:[
      "Paroxysmal, recurrent attacks of substernal or precordial chest discomfort caused by **transient myocardial ischemia** that falls short of inducing the cellular necrosis that defines infarction.",
      "In short: angina means **no necrosis, only ischemia**, that is hypoxia of the muscle."
    ]},
    {t:"prose", text:"The pain itself is chemical. It is due to ischemia-induced release of adenosine, bradykinin and other molecules that stimulate **sympathetic and vagal afferent nerves**. The heart has no pain fibres of its own in the ordinary sense, so what the patient feels is the firing of those afferents."},
    {t:"table", title:"The three patterns of angina", caption:"Every detail the trans gives on each.", head:["Feature","Stable or typical","Prinzmetal or variant","Unstable or crescendo"], rows:[
      ["Frequency","**Most common form**","**Uncommon**","Progressively increasing frequency"],
      ["Cause","Chronic **stenosing coronary atherosclerosis**","**Coronary spasm**","**Fissuring, ulceration or rupture** of an atherosclerotic plaque with superimposed thrombosis, distal embolization of the thrombus, or vasospasm"],
      ["When it occurs","**Does not occur at rest**, but is reliably induced by activities that increase the energy requirements of the heart","**Occurs at rest**, generally unrelated to physical activity, heart rate or blood pressure","**Often occurs at rest**, precipitated by progressively less effort"],
      ["Character","Crushing or squeezing substernal sensation","Not specified","Longer duration, over `20 minutes`"],
      ["Ischemia","Most intense in the **subendocardial region**","Not specified","Not specified"],
      ["Relief","Generally relieved by **rest or nitroglycerin**","Responds promptly to **vasodilators**","Not relieved reliably"],
      ["Threshold","Over `70%` occlusion is dangerous, the threshold for obstructive coronary artery disease","Not applicable, since the lumen is normal between attacks","Not applicable"],
      ["Meaning","Stable disease","Spasm","**Forewarns the possibility of myocardial infarction**"]
    ]},
    {t:"note", label:"What triggers stable angina {BK}", text:"In a given patient, stable angina can be reliably induced by activities that increase the energy requirements of the heart, including physical activity, emotional excitement or psychological stress."},
    {t:"key", label:"Unstable angina is a warning {BK}", items:[
      "It is a **harbinger of myocardial infarction**, because it portends a high risk of complete vascular occlusion."
    ]},
    {t:"figure", slot:"m12.3-f6", caption:"Figure No. 6 Occluded coronary artery. The trans notes that artificial intelligence could not properly read the photograph for enhancement."},
    {t:"figure", slot:"m12.3-f7", caption:"Figure No. 7 Occluded coronary artery, second view. The trans notes the same limitation on image enhancement."},
    {t:"figure", slot:"m12.3-f8", caption:"Figure No. 8 Plaque build up in coronary artery disease, comparing the plaque that builds up in an artery, the narrowed artery of angina, and the cracked plaque with blood clot of a heart attack."},
    {t:"note", label:"Source note", text:"Figures No. 6 and No. 7 carry the same caption in the trans, Occluded coronary artery, with the parenthetical note that artificial intelligence could not properly read the photo for enhancement. Both are kept here as the trans has them, and they are described as what they show."}
  ]},
  { id:"m12.3-s6", n:"VI", title:"Myocardial Infarction: Epidemiology and Coronary Occlusion", blocks:[
    {t:"prose", text:"**Myocardial infarction** is commonly known as a heart attack. The usual cause of death of a patient with myocardial infarction is **arrhythmia**, specifically **ventricular fibrillation**, because the heart muscles are dead and cannot conduct electricity properly."},
    {t:"key", label:"Epidemiology", items:[
      "Generally, the risks are the same as those for **atherosclerosis**.",
      "It may occur at **any age**, but frequency rises with **increasing age** and with **atherosclerotic risk factors**.",
      "Men are more at risk than women, because of the **protective factor of estrogen**. In the **postmenopausal** stage, however, the incidence is the same."
    ]},
    {t:"figure", slot:"m12.3-f9", caption:"Figure No. 9 Carotid endarterectomy specimen, removed from within the lumen of the common carotid artery (bottom), the internal carotid artery (left) and the external carotid artery (right)."},
    {t:"figure", slot:"m12.3-f10", caption:"Figure No. 10 Acute coronary thrombosis superimposed on an atherosclerotic plaque with focal disruption of the fibrous cap, triggering fatal myocardial infarction."},
    {t:"prose", text:"**Coronary arterial occlusion, step by step.** The initial event is a **sudden atheromatous plaque change**, caused by **endothelial injury, intraplaque hemorrhage or mechanical forces**. **Platelets are exposed to subendothelial collagen** and undergo adhesion, aggregation, activation and the release of potent aggregators. The sequence then runs plaque rupture, clot formation, thrombosis, obstruction in the lumen, and so no blood flow in the distal areas."},
    {t:"key", label:"What the activated platelets release", items:[
      "**Thromboxane A2**, **adenosine diphosphate** and **serotonin**.",
      "**Activation of coagulation by tissue factors** adds to the thrombus.",
      "**Within minutes**, the thrombus can completely occlude the coronary lumen."
    ]},
    {t:"key", label:"When there is no thrombus", items:[
      "In `10%` of cases, **no thrombosis is seen**.",
      "Other mechanisms are **vasospasm** and **emboli**."
    ]},
    {t:"table", title:"Uncommon causes of myocardial infarction", caption:"Every uncommon cause the trans lists.", head:["Cause","Note"], rows:[
      ["**Disorders of small intramural coronary vessels**","That is, vasculitis"],
      ["**Hematologic problems**","Disorders of the blood itself"],
      ["**Amyloid deposition**","Infiltration of the vessel wall"],
      ["**Vascular dissection**","Splitting of the arterial wall"],
      ["**Marked cardiac hypertrophy**","Demand outgrows supply"],
      ["**Low systemic blood pressure**","Global underperfusion"],
      ["**Inadequate cardiac protection during cardiac surgery**","An iatrogenic cause"]
    ]},
    {t:"note", label:"Source note", text:"The trans writes amyloid disposition and vasopasm in this list. Both are transcription slips for amyloid deposition and vasospasm, and the corrected spellings are used here."}
  ]},
  { id:"m12.3-s7", n:"VII", title:"Myocardial Response to Ischemia", blocks:[
    {t:"key", label:"The principles", items:[
      "Ischemic effects largely depend on the severity and duration of flow deprivation.",
      "The principal early biochemical effect is **cessation of aerobic glycolysis**, leading to inadequate production of high energy phosphate and **accumulation of noxious breakdown products**, that is **lactic acid**.",
      "Striking loss of contractility occurs within `60 seconds` of ischemia.",
      "Myocardial function is more sensitive to ischemia than myocyte viability. The muscle stops working long before it dies."
    ]},
    {t:"key", label:"The therapeutic window {MK}", items:[
      "Severe ischemia lasting `20 to 30 minutes` or longer leads to **irreversible damage of cardiac myocytes**.",
      "If blood flow is restored immediately, in **under `20 minutes`**, loss of cell viability generally **does not result**.",
      "This is the **rationale for thrombolysis**, for example with **streptokinase**, to salvage as much ischemic but not yet dead myocardium as possible.",
      "Ischemia also contributes to **arrhythmias**."
    ]},
    {t:"table", title:"Table No. 1 Cardiac Ischemia", caption:"The timetable of ischemic injury, reproduced from the trans.", head:["Feature","Time"], rows:[
      ["Onset of **ATP depletion**","**Seconds**"],
      ["**Loss of contractility**","Under `2 minutes`"],
      ["ATP reduced to `50%` of normal","`10 minutes`"],
      ["ATP reduced to `10%` of normal","`40 minutes`"],
      ["**Irreversible cell injury**","`20 to 40 minutes`"],
      ["**Microvascular injury**","Over `1 hour`"]
    ]},
    {t:"note", label:"How to read the table", text:"Function fails first, within seconds to two minutes, when ATP falls. Structure fails later, at twenty to forty minutes, when ATP is nearly exhausted. The vessels themselves fail last, after an hour, which is why reperfusing a very late infarct damages rather than saves."},
    {t:"key", label:"Factors governing the morphology of an infarct", items:[
      "The **location, severity and rate of development** of the coronary obstruction.",
      "The **size of the vascular bed** perfused by the obstructed vessel.",
      "The **duration of occlusion**.",
      "The **metabolic and oxygen needs** of the myocardium at risk.",
      "The **extent of vascular collaterals**.",
      "**Coronary arterial spasm.**",
      "Other factors: **heart rate**, **rhythm**, **blood oxygen level**."
    ]},
    {t:"note", label:"Doc Roman on collaterals", text:"When you exercise regularly, it opens up collaterals. Once these collaterals are opened up, they protect the heart even at old age."}
  ]},
  { id:"m12.3-s8", n:"VIII", title:"Coronary Anatomy and Territories", blocks:[
    {t:"prose", text:"Dr. Roman asked that the three territories be memorized, because the territory tells you which wall will infarct and which leads will change on the electrocardiogram."},
    {t:"figure", slot:"m12.3-f11", caption:"Figure No. 11 Major coronary arteries of the heart, with the aorta, right coronary artery, left anterior descending artery and circumflex artery labelled."},
    {t:"table", title:"The three coronary territories {MK}", caption:"What each artery supplies and how often it is the culprit vessel.", head:["Artery","Territory supplied","Frequency of involvement"], rows:[
      ["**Left anterior descending**","**Most of the apex of the heart**, the **anterior wall of the left ventricle**, the **anterior two-thirds of the interventricular septum**. In infarction: the anterior wall of the left ventricle near the apex, the anterior portion of the ventricular septum, and the apex circumferentially","`40 to 50%`"],
      ["**Right coronary artery**","The **entire right ventricular free wall**, the **posterobasal wall of the left ventricle**, the **posterior third of the ventricular septum**. In infarction: the inferior or posterior wall of the left ventricle, the posterior portion of the ventricular septum, and the inferior or posterior right ventricular free wall","`30 to 40%`"],
      ["**Left circumflex**","Only the **lateral wall of the left ventricle**, **except the apex**","`15 to 20%`"]
    ]},
    {t:"key", label:"Dominance", items:[
      "The posterior third of the interventricular septum is supplied either by the **right coronary artery**, which is **right dominant** circulation, or by the **left circumflex**, which is **left dominant** circulation."
    ]},
    {t:"prose", text:"The **frequency of coronary involvement** is relevant to **coronary artery bypass grafting**, abbreviated CABG. Sometimes all three coronary arteries are affected. This is what the terms single-vessel bypass, double bypass and triple bypass refer to: the number refers to the **coronary vessels requiring bypass**, not to the number of infarctions."},
    {t:"key", label:"Naming the posterior vessel", items:[
      "The vessel running in the posterior interventricular groove is the **posterior interventricular artery**, abbreviated PIA, also called the posterior descending artery.",
      "It arises from the **right coronary artery** in a right dominant circulation and from the **left circumflex** in a left dominant one."
    ]}
  ]},
  { id:"m12.3-s9", n:"IX", title:"Why the Subendocardium Suffers First, and the Three Infarct Patterns", blocks:[
    {t:"prose", text:"The layers of the heart are the **epicardium**, the **myocardium** and the **endocardium**. The larger coronary vessels run on the surface and give off branches that penetrate the muscular layer, the myocardium, from the outside inward."},
    {t:"case", label:"Question {MK}", prompt:"When a coronary vessel is occluded, which portion of the heart suffers first?", answer:"The subendocardial region.", rationale:"You might think the most distant part, the endocardium, would suffer first. However the endocardium also receives oxygen and glucose by diffusion from the blood inside the cardiac chambers. The layer just deep to it has neither the surface vessels nor that diffusion, so the **subendocardial region** is the area most susceptible to ischemia."},
    {t:"table", title:"The three infarct patterns", caption:"Definition, extent and cause for each.", head:["Pattern","Extent","Cause"], rows:[
      ["**Transmural infarct**","Involves nearly the entire or full thickness of the ventricular wall. The **more common type**","**Coronary atherosclerosis, plaque rupture and superimposed thrombosis**"],
      ["**Subendocardial infarct**","Involves the **inner portion of the myocardium**, adjacent to the endocardium, that is the **inner one-third to one-half** of the ventricular wall","Plaque disruption followed by a coronary thrombus that is lysed before necrosis of the entire wall. It can also result from **prolonged, severe reduction in systemic blood pressure**, for example shock. The background is **diffuse stenosing coronary atherosclerosis**"],
      ["**Multifocal microinfarction**","**Multiple small areas** of injury, from occlusion of **smaller intramural vessels**","**Microembolization**, **vasculitis**, **vascular spasm**, and **drugs** such as cocaine or ephedrine"]
    ]},
    {t:"note", label:"Doc on drugs", text:"With drug addiction, the dangers are not limited to overdose. Vascular injury and ischemic complications may also occur."},
    {t:"figure", slot:"m12.3-f12", caption:"Figure No. 12 Distribution of myocardial ischemic necrosis correlates with the location and nature of the decreased perfusion, contrasting permanent occlusion of a branch, restoration of flow, and global hypotension."}
  ]},
  { id:"m12.3-s10", n:"X", title:"Gross Evolution of a Myocardial Infarct", blocks:[
    {t:"prose", text:"What the heart looks like depends entirely on **the interval between the infarction and death**. In the early stages there may be **no obvious gross findings**, particularly when death occurs suddenly. Even at autopsy the heart may appear normal to the naked eye, while **microscopic changes may already be present**, and **special techniques** may help demonstrate early myocardial injury."},
    {t:"figure", slot:"m12.3-f13", caption:"Figure No. 13 Evolution of morphologic changes in myocardial infarction, the Robbins table setting out gross and microscopic features by time."},
    {t:"table", title:"The gross timetable", caption:"Each interval with what can be seen.", head:["Interval","Gross appearance"], rows:[
      ["Under `12 hours`","**Usually not seen** on gross examination"],
      ["`2 to 3 hours` after","Necrosis can be highlighted by **triphenyltetrazolium chloride**"],
      ["`12 to 24 hours`","Seen grossly as a red-blue area of discoloration, caused by **congestion and extravasated blood**"],
      ["`3 to 7 days`","Rimmed by a hyperemic zone of highly vascularized **early wound healing**, that is granulation tissue"],
      ["Later","The infarct becomes **progressively more sharply defined, yellow-tan and soft**"],
      ["Eventually","Becomes a **fibrous scar**"]
    ]},
    {t:"figure", slot:"m12.3-f14", caption:"Figure No. 14 Triphenyltetrazolium chloride staining of myocardial tissue, comparing immediate full reperfusion with ischemic preconditioning. The unstained pale area is the infarct."},
    {t:"note", label:"Why the stain works", text:"Triphenyltetrazolium chloride is reduced to a red pigment by dehydrogenase enzymes that are present in living myocardium. Where the cells are dead the enzymes have leaked out, so that area stays pale. It marks necrosis hours before the naked eye can."},
    {t:"figure", slot:"m12.3-f15", caption:"Figure No. 15 Mottled areas of myocardial necrosis in the left ventricular and interventricular septal walls supplied by the left anterior descending artery and the posterior interventricular artery."},
    {t:"figure", slot:"m12.3-f16", caption:"Figure No. 16 Normal against infarcted papillary muscle, showing a pale necrotic centre and a hemorrhagic periphery, at 3 to 7 days. LV, left ventricle. RV, right ventricle."},
    {t:"figure", slot:"m12.3-f17", caption:"Figure No. 17 Healing or chronic myocardial infarction. The yellow arrow indicates pale, thinned fibrotic scar tissue in the anterior and septal left ventricular walls following chronic myocardial infarction."},
    {t:"key", label:"Why the scar matters {MK}", items:[
      "**Fibrous tissue does not contract.** Cardiac muscle contracts.",
      "Therefore scar tissue places a functional burden on the remaining healthy myocardium.",
      "Because the scar cannot contract normally, the viable myocardium must maintain cardiac pumping despite the loss of functional muscle tissue."
    ]}
  ]},
  { id:"m12.3-s11", n:"XI", title:"Microscopic Evolution of a Myocardial Infarct", blocks:[
    {t:"key", label:"The early microscopic findings", items:[
      "**Coagulative necrosis** becomes detectable in the first `6 to 12 hours`.",
      "**Wavy fibers** may be seen at the **periphery of the infarct**.",
      "**Myocyte vacuolization.**"
    ]},
    {t:"figure", slot:"m12.3-f18", caption:"Figure No. 18 Microscopy of early acute myocardial infarction at about one day. Hematoxylin and eosin shows wavy, necrotic myocardial fibers with early neutrophilic infiltration and cellular debris."},
    {t:"table", title:"Viable against necrotic cardiomyocytes", caption:"What to look for down the microscope.", head:["Feature","Viable cardiomyocyte","Necrotic cardiomyocyte"], rows:[
      ["Nucleus","**Intact**, with normal staining","**Karyolysis**, that is loss of nuclei, or **karyorrhexis**, that is nuclear fragmentation. Nuclei may initially shrink, which is **pyknosis**"],
      ["Cytoplasm","Retains its usual appearance, and **striations may be visible**","**Increased cytoplasmic eosinophilia**, producing **more intensely pink cells**"],
      ["Structure","Muscle fibers maintain their **structural integrity**","**Loss of normal cellular details** and eventually **loss of striations**"],
      ["Border of the infarct","Normal fibers","**Wavy fibers** may appear at the infarct border in early infarction"]
    ]},
    {t:"key", label:"Two warnings", items:[
      "Look for **coagulative necrosis**, characterized by **increased cytoplasmic eosinophilia** and nuclear changes or loss.",
      "During the **first few hours** of an infarct, irreversible injury **may not yet produce definitive light-microscopic changes**. The absence of visible nuclear changes alone does not prove that a cardiomyocyte is alive."
    ]},
    {t:"figure", slot:"m12.3-f19", caption:"Figure No. 19 Myocardial vacuolar degeneration and myocytolysis. Hematoxylin and eosin shows intracellular vacuoles and loss of myofibrils, indicating degenerative myocardial injury due to ischemia, hypoxia or toxic insults."},
    {t:"table", title:"The inflammatory and healing timetable", caption:"What cell dominates at each stage, and when.", head:["Stage","Timing","Detail"], rows:[
      ["**Acute inflammation**","Most prominent `1 to 3 days` after infarction","**Dense polymorphonuclear leukocytic infiltration**"],
      ["**Macrophage wave**","Most pronounced `3 to 7 days` after infarction","A wave of macrophages **removes necrotic myocytes and neutrophil fragments**"],
      ["**Granulation tissue**","Most prominent `7 to 10 days` after infarction","The infarcted zone is progressively replaced by granulation tissue, which forms the **provisional scaffolding** on which dense collagenous scar forms"],
      ["**Scarring**","Well advanced by the end of the sixth week","Dense collagenous scar"]
    ]},
    {t:"figure", slot:"m12.3-f20", caption:"Figure No. 20 Dense polymorphonuclear leukocytic infiltrates in an acute myocardial infarction that is 3 to 4 days old."},
    {t:"figure", slot:"m12.3-fphago", caption:"Figure No. (unnumbered) Removal of necrotic myocytes by phagocytosis."},
    {t:"figure", slot:"m12.3-f21", caption:"Figure No. 21 Myocardial infarction with necrotic tissue and inflammatory infiltrate."},
    {t:"figure", slot:"m12.3-f22", caption:"Figure No. 22 Infarcted area replaced by fibrous tissue."},
    {t:"key", label:"The four concepts Dr. Roman emphasized {MK}", items:[
      "**Transmural infarction**: involves the entire thickness of the ventricular wall.",
      "**Subendocardial infarction**: involves the inner portion of the ventricular wall.",
      "**Myocardial necrosis**: death of cardiac muscle cells.",
      "**Fibrous scar**: the eventual replacement of infarcted myocardium during healing."
    ]}
  ]},
  { id:"m12.3-s12", n:"XII", title:"Ischemia, the Brain Clock, and Thrombolytic Therapy", blocks:[
    {t:"key", label:"The master equation", items:[
      "Ischemia means oxygen demand is greater than oxygen supply.",
      "It is a **complete plumbing failure**: lack of oxygen, lack of nutrition delivery, and dangerous accumulation of metabolic waste products, particularly **lactic acid**.",
      "In clinical medicine, **time is critical**."
    ]},
    {t:"prose", text:"The timeline of oxygen deprivation on the brain. When the heart stops beating, blood flow to the brain ceases, resulting in oxygen deprivation, that is **anoxia**. This timetable is why resuscitation is measured in minutes rather than hours."},
    {t:"table", title:"Anoxia and the brain", caption:"Each interval and what happens in it.", head:["Interval","What happens"], rows:[
      ["`10 to 15 seconds`","**Loss of consciousness**, as the brain exhausts its remaining oxygen reserves"],
      ["`2 to 3 minutes`","Brain cells begin to experience **stress and initial damage**"],
      ["`4 to 6 minutes`","**Permanent brain cell death begins**, and the risk of severe, irreversible injury or coma increases sharply"],
      ["`6 to 10 minutes`","**Widespread neuronal death**, making severe permanent disability or a fatal outcome very likely"],
      ["Beyond `10 minutes`","Survival with significant neurological deficits is **rare**, and prolonged anoxia usually leads to a **persistent vegetative state or death**"]
    ]},
    {t:"key", label:"Thrombolytic therapy {MK}", items:[
      "**Time is myocardium.** The underlying problem must be corrected as soon as possible to preserve viable myocardium.",
      "**Streptokinase** or **tissue-type plasminogen activator** is usually used to dissolve thrombi and restore blood vessel patency.",
      "It re-establishes patency in `70%` of cases.",
      "It can at best **remove a thrombus**, but has insignificant effects on the underlying plaque.",
      "**Recurrent thrombosis may occur**, so patients require close monitoring, often in an intensive care unit.",
      "**Additional medications** may be given to reduce the risk of recurrent thrombus formation."
    ]},
    {t:"key", label:"Reperfusion injury", items:[
      "Late restoration of blood flow can be associated with **arrhythmias**, and can **incite greater local damage** than might otherwise have occurred. This is **reperfusion injury**.",
      "The factors are mitochondrial dysfunction, **myocyte hypercontracture**, **free radicals**, **leukocyte aggregation**, and platelet and complement activation."
    ]},
    {t:"figure", slot:"m12.3-f23", caption:"Figure No. 23 (A) Large, densely hemorrhagic anterior wall acute myocardial infarction in a patient with left anterior descending artery thrombus treated with streptokinase, a fibrinolytic agent. (B) Myocardial necrosis with hemorrhage and contraction bands, visible as dark bands spanning some myofibers, arrowed."},
    {t:"figure", slot:"m12.3-f23b", caption:"Figure No. 23 (continued) Higher power view of the reperfused myocardium, with hemorrhage between the myofibers."},
    {t:"figure", slot:"m12.3-f24", caption:"Figure No. 24 Myocardial necrosis with contraction bands, indicated by the yellow arrows."},
    {t:"note", label:"Why contraction bands mark reperfusion", text:"A myocyte that is dying has lost control of its calcium. When blood, and with it calcium, floods back into that cell, the surviving contractile proteins clamp down all at once and stay clamped. The dark transverse bands are hypercontracted sarcomeres, so they are the histologic fingerprint of reperfused rather than simply infarcted muscle."}
  ]},
  { id:"m12.3-s13", n:"XIII", title:"Clinical Diagnosis of Myocardial Infarction", blocks:[
    {t:"key", label:"Symptoms", items:[
      "**Prolonged chest pain**, of over `30 minutes`.",
      "**Rapid, weak pulse.**",
      "**Diaphoretic**, that is sweating.",
      "**Nausea and vomiting.**",
      "**Dyspneic**, that is short of breath.",
      "**Asymptomatic in as many as `25%`** of patients."
    ]},
    {t:"table", title:"Electrocardiographic changes", caption:"Each change and what it means.", head:["Change","Meaning"], rows:[
      ["**New Q waves**","Established infarction"],
      ["**ST elevation**, STEMI","**Transmural** myocardial infarction"],
      ["**Non-ST elevation**, NSTEMI","**Subendocardial** myocardial infarction"]
    ]},
    {t:"prose", text:"The third leg of the diagnosis is **elevation of specific enzymes**, above all **troponin**. The next section takes the cardiac markers one at a time."},
    {t:"key", label:"General rules about cardiac enzymes {MK}", items:[
      "In the **early stages of atherosclerosis** there is **no enzyme elevation**.",
      "Cardiac markers are not required for treatment decisions in Q-wave myocardial infarction.",
      "Most cardiac markers are not positive in a high percentage of cases at first presentation, because biomarker levels may take approximately `4 to 6 hours` to rise after an infarct. Electrocardiographic findings can identify infarction while awaiting biomarker elevation.",
      "A single normal cardiac marker at the time of presentation does not rule out myocardial infarction.",
      "Enzymes are released only if there is cell death, so they are not markers of ischemia but only of infarction.",
      "Cardiac cell death due to **myocarditis** and **cardiac surgery** can also elevate enzymes.",
      "AST and LD have little current use in the diagnosis of myocardial infarction."
    ]},
    {t:"table", title:"The three cardiac markers", caption:"Every detail the trans gives on each.", head:["Marker","Detail"], rows:[
      ["**Myoglobin**","The **earliest marker to become abnormal**. However there are significant differences in myoglobin levels among different individuals, so increasing levels are more specific than a single high value. **Skeletal muscle injury** can also increase myoglobin"],
      ["**Creatine kinase**","Found in small amounts throughout the body but in **high concentration in muscle and brain**. **Not stable at room temperature**, though stable when frozen for months. CK-MB is the fraction used for the heart"],
      ["**Troponin**","In many centres it is replacing CK-MB as the diagnostic test of choice. Cardiac **troponin I** was found increased in ischemic hearts of animals. It is **more sensitive than CK-MB** in coronary syndromes. It begins to rise `2 to 4 hours` after infarction, troponin T reaches `100%` sensitivity by `8 hours`, peak values occur at `24 to 48 hours`, then levels gradually decline, remaining positive for an average of `7 to 10 days`"]
    ]},
    {t:"figure", slot:"m12.3-f25", caption:"Figure No. 25 Creatine kinase values by tissue, showing the distribution of CK-BB, CK-MB and CK-MM in skeletal muscle, cardiac muscle, lung, brain and prostate."},
    {t:"table", title:"Creatine kinase isoenzyme distribution", caption:"Figure No. 25 typed out, in per cent.", fromFig:"m12.3-f25", head:["Tissue","CK-BB","CK-MB","CK-MM"], rows:[
      ["Skeletal muscle","0","0 to 1","99 to 100"],
      ["Cardiac muscle","0","10 to 15","85 to 90"],
      ["Lung","20 to 50","0 to 5","30 to 60"],
      ["Brain","97 to 98","2 to 3","0"],
      ["Prostate","95 to 100","0 to 2","0 to 5"]
    ]},
    {t:"note", label:"Why CK-MB and not total CK", text:"Skeletal muscle is almost pure CK-MM, and brain is almost pure CK-BB. Only cardiac muscle carries a substantial CK-MB fraction, which is what makes that fraction useful. Troponin is better still because its cardiac isoform is found in the heart alone."},
    {t:"key", label:"The diagnostic triad", items:[
      "**Unstable angina.**",
      "**NSTEMI.**",
      "**STEMI.**"
    ]},
    {t:"figure", slot:"m12.3-f26", caption:"Figure No. 26 STEMI, showing ST elevation on the electrocardiographic tracing."},
    {t:"figure", slot:"m12.3-f27", caption:"Figure No. 27 NSTEMI, with the normal tracing, ST depression and T-wave inversion beside a partially blocked coronary artery."},
    {t:"figure", slot:"m12.3-f28", caption:"Figure No. 28 Electrocardiographic tracings compared: normal, ST elevation, ST depression and T-wave inversion."},
    {t:"figure", slot:"m12.3-f29", caption:"Figure No. 29 Unstable angina, NSTEMI and STEMI compared by plaque and thrombus status, electrocardiographic findings, troponins and myocardial necrosis."},
    {t:"table", title:"The diagnostic triad in full", caption:"Figure No. 29 typed out.", fromFig:"m12.3-f29", head:["Condition","Plaque and thrombus status","ECG findings","Troponins","Myocardial necrosis"], rows:[
      ["**Unstable angina**","Partially occlusive or weak and non-occlusive thrombus","Normal, ST depression or T-wave inversion","**Negative**","**No**"],
      ["**NSTEMI**","Partially or intermittently occlusive thrombus","ST depression or T-wave inversion","**Positive**","**Yes**, limited to the inner third of the wall"],
      ["**STEMI**","**Completely occlusive thrombus**","**ST elevation in contiguous leads**","**Positive**","**Yes**, full thickness of the wall"]
    ]},
    {t:"note", label:"How the triad hangs together", text:"All three begin with a ruptured plaque. What separates them is how completely the thrombus blocks the lumen, and that single variable decides the tracing, the troponin and the depth of necrosis."}
  ]},
  { id:"m12.3-s14", n:"XIV", title:"The Golden Hour, Reperfusion Benchmarks and Initial Therapy", blocks:[
    {t:"key", label:"The golden hour", items:[
      "The **golden hour** in acute myocardial infarction refers to the first `60 minutes` after the onset of ischemic symptoms, during which immediate reperfusion saves the maximum amount of heart muscle.",
      "**Time is muscle.** Heart muscle cells begin to suffer irreversible damage within `20 to 30 minutes` of complete oxygen deprivation, and extensive necrosis spreads rapidly through the myocardium.",
      "Restoring blood flow within this window **dramatically lowers the risk** of cardiogenic shock, malignant arrhythmias, heart failure and death."
    ]},
    {t:"table", title:"Target reperfusion benchmarks", caption:"The two strategies and their time targets.", head:["Strategy","Target"], rows:[
      ["**Primary percutaneous coronary intervention**","The **preferred strategy**, ideally performed with a **door-to-balloon time within `90 minutes`** of hospital arrival, or within `60 to 90 minutes` of first medical contact"],
      ["**Fibrinolytic or thrombolytic therapy**","Used if a PCI-capable centre is **not immediately available**, with a target **door-to-needle time within `30 minutes`** of hospital arrival"]
    ]},
    {t:"key", label:"New tests for myocardial infarction", items:[
      "Markers of activation of the coagulation system are being investigated: **P-selectin**, **fibrin monomers** and **thrombus precursor proteins**.",
      "**Glycogen phosphorylase BB isoenzymes.**",
      "**Fatty acid-binding protein.**"
    ]},
    {t:"checks", label:"Recommended initial therapy", items:[
      "Oxygen supplementation",
      "Nitrates",
      "Antiplatelet agents",
      "Anticoagulant therapy",
      "Beta blockers",
      "Prompt reperfusion",
      "Improve balance of supply versus demand for oxygen",
      "Early arrhythmia monitoring"
    ]}
  ]},
  { id:"m12.3-s15", n:"XV", title:"Complications of Myocardial Infarction", blocks:[
    {t:"prose", text:"Ten complications are listed in the trans. Group them by the tissue that fails, and they become easier to hold."},
    {t:"table", title:"The ten complications", caption:"Grouped by the mechanism behind each.", head:["Complication","Why it happens"], rows:[
      ["**Contractile dysfunction**","Dead muscle does not contract"],
      ["**Papillary muscle dysfunction**","The infarct involves a papillary muscle, so the mitral valve leaks"],
      ["**Right ventricular infarction**","Right coronary artery territory is involved"],
      ["**Myocardial rupture**","The softened necrotic wall gives way, typically in the first week"],
      ["**Arrhythmias**","Dead and irritable muscle conducts abnormally"],
      ["**Pericarditis**","Inflammation spreads from a transmural infarct to the overlying pericardium"],
      ["**Chamber dilatation**","The weakened wall stretches under load"],
      ["**Mural thrombus**","Stasis over the akinetic infarcted endocardium"],
      ["**Ventricular aneurysm**","The healed scar bulges with each systole"],
      ["**Progressive heart failure**","The cumulative result of lost contractile muscle"]
    ]},
    {t:"key", label:"Arrhythmias", items:[
      "Coordinated cardiac contraction depends on orderly transmission of the electrical impulse.",
      "A common cause is **ischemia**, giving sick sinus syndrome, **atrial fibrillation** and **heart block**.",
      "Ischemia, myocyte hypertrophy and inflammation promote increased **irritability** of myocytes, which leads to **spontaneous aberrant myocyte depolarization**.",
      "**Channelopathies** are the most important of the **primary** abnormalities of the heart that predispose to arrhythmias, and **gene mutations for channel function** cause them."
    ]},
    {t:"key", label:"Chronic ischemic heart disease", items:[
      "**Insidious development of congestive heart failure.**",
      "Often due to **accumulated ischemic myocardial damage**.",
      "**Most cases are post-infarction cardiac decompensation.**",
      "Microscopic findings: **diffuse myocardial atrophy**, **subendocardial vacuolization**, and **diffuse interstitial fibrosis**."
    ]},
    {t:"key", label:"Sudden cardiac death", items:[
      "**Unexpected death from cardiac causes**, either without symptoms or within `1 to 24 hours` after symptom onset.",
      "Mostly due to **ischemic heart disease**, but it can also be due to **valve pathology, myocarditis, cardiomyopathies** and others.",
      "The ultimate mechanism of death is almost always a lethal arrhythmia.",
      "Coronary artery disease is the leading cause, typically with **severe atherosclerotic fixed critical stenoses**."
    ]},
    {t:"table", title:"Sudden cardiac death in younger patients", caption:"Different causes, and the patients in whom it is increasingly seen.", head:["Group","Content"], rows:[
      ["More common causes in the young","Cardiac conduction abnormalities, dilated or hypertrophic cardiomyopathy, congenital coronary artery abnormalities, **myocarditis**, **mitral valve prolapse**, **pulmonary hypertension**, and others including **tamponade**, **pulmonary embolism** and **drugs**"],
      ["Increasingly seen in","Individuals with hearts that are **hypertrophic and fibrotic**"],
      ["Patient profile","Those with **hypertension**, **obesity** and **substance abuse**"]
    ]}
  ]},
  { id:"m12.3-s16", n:"XVI", title:"Systemic Hypertensive Heart Disease", blocks:[
    {t:"prose", text:"**Hypertensive heart disease** comes in two forms, named for which side of the heart meets the raised pressure: **systemic**, that is left-sided, and **pulmonary**, that is right-sided, which is called **cor pulmonale**."},
    {t:"key", label:"Minimal criteria for systemic hypertensive heart disease {MK}", items:[
      "**Left ventricular hypertrophy**, usually **concentric**.",
      "A **history of hypertension**."
    ]},
    {t:"prose", text:"Hypertrophy of the heart is an adaptive response to pressure overload. It can lead to myocardial dysfunction, dilation, congestive heart failure and sudden death. The basic problem is the hypertension itself, and there are many possible causes: it could be **renal, metabolic, idiopathic, or essential hypertension**."},
    {t:"figure", slot:"m12.3-f30", caption:"Figure No. 30 Thickened left ventricle, concentric hypertrophy in hypertensive heart disease."},
    {t:"key", label:"Doc's reading of the gross {MK}", items:[
      "The blood supply here will have to supply a thicker ventricular wall.",
      "The blood supply cannot go up the thickened wall, which leads to **infarction**.",
      "The **ventricular chamber becomes smaller**."
    ]}
  ]},
  { id:"m12.3-s17", n:"XVII", title:"Hypertension: Definitions and Classification", blocks:[
    {t:"key", label:"There is no rigid threshold", items:[
      "There is **no rigidly defined threshold** of blood pressure above which an individual is certainly at risk of the complications of hypertension, or below which they are safe.",
      "Usually, in hypertension, the diastolic pressure is over `90 mmHg` and the **systolic pressure is over `140 mmHg`**, but it still depends on the patient."
    ]},
    {t:"table", title:"Table No. 2 Classification of blood pressure in adults", caption:"Reproduced from the trans. Values in millimetres of mercury.", head:["Category","Systolic","Diastolic"], rows:[
      ["**Normal**","Under 130","Under 85"],
      ["**High normal**","130 to 139","85 to 89"],
      ["**Hypertension, stage 1**","140 to 159","90 to 99"],
      ["**Hypertension, stage 2**","160 to 179","100 to 109"],
      ["**Hypertension, stage 3**","180 to 209","110 to 119"],
      ["**Hypertension, stage 4**","Over 210","Over 120"]
    ]},
    {t:"note", label:"Doc's patient in Mindoro", text:"An elderly lady of around `82` years old had a blood pressure of more than `220` and still felt nothing. Dr. Roman referred the patient to another specialist. Measurements still depend on the individual."},
    {t:"prose", text:"In **hypertensive encephalopathy**, blood vessels can **rupture in the brain** because of the increase in pressure."},
    {t:"table", title:"Types of hypertension", caption:"Three types, with the share and the subtypes.", head:["Type","Detail"], rows:[
      ["**Essential hypertension**","`90 to 95%` of cases"],
      ["**Secondary hypertension**","**Renal**, **endocrine** such as thyroid, **cardiovascular** such as cardiomyopathy, and **neurologic**"],
      ["**Accelerated or malignant hypertension**","A **rapid rise in blood pressure** which, if untreated, may lead to death within one or two years. Usually with a **diastolic pressure over `120 mmHg`**, with **renal failure** and retinal hemorrhages with or without papilledema"]
    ]},
    {t:"figure", slot:"m12.3-fbp", caption:"Figure No. (unnumbered) Blood pressure factors. Blood pressure is the product of cardiac output and peripheral resistance, acted on by blood volume, humoral factors with their constrictors and dilators, cardiac factors, neural factors and local factors."},
    {t:"key", label:"The central equation", items:[
      "Blood pressure is the balance between cardiac output and peripheral resistance.",
      "The factors shown in the figure are those that increase, decrease, or return blood pressure to normal."
    ]}
  ]},
  { id:"m12.3-s18", n:"XVIII", title:"The Kidney, the Renin-Angiotensin System and the Pathogenesis of Hypertension", blocks:[
    {t:"flow", nodes:[
      {t:"Renin", sub:"Released by the kidney"},
      {t:"Angiotensinogen to angiotensin I", sub:"Renin performs this conversion"},
      {t:"Angiotensin I to angiotensin II", sub:"Converted by angiotensin-converting enzyme"},
      {t:"Angiotensin II raises blood pressure", sub:"By increasing both peripheral resistance and blood volume"}
    ]},
    {t:"key", label:"The renin-angiotensin cascade in words", items:[
      "**Renin transforms angiotensinogen to angiotensin I.**",
      "Angiotensin I is converted to angiotensin II by ACE, the angiotensin-converting enzyme.",
      "Angiotensin II alters BP by increasing both peripheral resistance and blood volume."
    ]},
    {t:"key", label:"The kidney's opposing substances", items:[
      "The kidneys produce a variety of vasodepressor or antihypertensive substances: **prostaglandins**, the **urinary kallikrein-kinin system**, written kallikrein-kenin in the trans,, **platelet activating factor** and **nitric oxide**.",
      "When **blood volume is reduced**, the **glomerular filtration rate falls**.",
      "**GFR-independent natriuretic factors** inhibit **sodium reabsorption** and cause **vasodilation**."
    ]},
    {t:"table", title:"Pathogenesis of essential hypertension", caption:"Genetic and environmental halves.", head:["Group","Content"], rows:[
      ["**Genetic factors**","More likely **polygenic** rather than a single gene defect"],
      ["**Environmental factors**","**Stress**, **obesity**, **smoking**, **physical inactivity**, **heavy consumption of salt**"]
    ]},
    {t:"prose", text:"Proposed mechanism one: renal retention of excess sodium. A genetic defect results in reduced renal excretion of sodium, which increases fluid volume and cardiac output, which causes peripheral vasoconstriction by autoregulation, which increases peripheral resistance."},
    {t:"flow", nodes:[
      {t:"Reduced renal sodium excretion", sub:"From a genetic defect"},
      {t:"Increased fluid volume and cardiac output", sub:"More salt means more retained water"},
      {t:"Peripheral vasoconstriction", sub:"Autoregulation protects the tissues from overperfusion"},
      {t:"Increased peripheral resistance", sub:"And so sustained hypertension"}
    ]},
    {t:"key", label:"Proposed mechanism two: vasoconstriction and vascular hypertrophy", items:[
      "**Increased peripheral resistance is the primary cause.**",
      "It has been suggested that such **increased sensitivity of vessels** is caused by a **primary genetic defect**.",
      "It may lead to **thickening of vessel walls**."
    ]},
    {t:"note", label:"Why autoregulation raises pressure", text:"Each tissue bed constricts its own arterioles when it receives more flow than it needs. If cardiac output rises because of retained salt and water, every bed constricts to protect itself, and the sum of all that constriction is a raised systemic resistance. The pressure stays high even after the extra volume has gone."}
  ]},
  { id:"m12.3-s19", n:"XIX", title:"Morphology of Hypertension: The Two Arteriolosclerosis Patterns", blocks:[
    {t:"key", label:"Hyaline arteriolosclerosis", items:[
      "Homogeneous pink, hyaline thickening of the walls of arterioles, with **loss of structural details**.",
      "Believed to reflect **leakage of plasma components across the endothelium** and increased extracellular matrix production by smooth muscle cells.",
      "It is the **major morphologic characteristic of benign nephrosclerosis**.",
      "The wall is thickened because of the position of the hyaline, which causes the **lumen to narrow**."
    ]},
    {t:"figure", slot:"m12.3-f31", caption:"Figure No. 31 Hyaline arteriolosclerosis, with homogeneous pink thickening of the arteriolar wall and a narrowed lumen."},
    {t:"key", label:"Hyperplastic arteriolosclerosis", items:[
      "Generally related to more acute or severe elevations of blood pressure.",
      "It is the lesion of **malignant hypertension**.",
      "**Onion skin**, **concentric**, **laminated thickening** of the walls of arterioles.",
      "In the figure, the organ is the **kidney**, and the lumen is very small because of the onion skinning."
    ]},
    {t:"figure", slot:"m12.3-f32", caption:"Figure No. 32 Hyperplastic arteriosclerosis, with onion skinning causing luminal obliteration, in the kidney."},
    {t:"table", title:"Hyaline against hyperplastic arteriolosclerosis", caption:"The two patterns side by side.", head:["Feature","Hyaline","Hyperplastic"], rows:[
      ["Associated hypertension","**Benign**, long-standing","**Malignant**, acute or severe"],
      ["Appearance","**Homogeneous pink hyaline thickening**, with loss of structural detail","**Onion skin**, concentric, laminated thickening"],
      ["Mechanism","Leakage of plasma components and increased matrix production by smooth muscle","Marked proliferation of smooth muscle in response to severe pressure"],
      ["Named association","The major feature of **benign nephrosclerosis**","**Malignant hypertension**"],
      ["Lumen","Narrowed","**Obliterated**"]
    ]}
  ]},
  { id:"m12.3-s20", n:"XX", title:"Pulmonary Hypertensive Heart Disease: Cor Pulmonale", blocks:[
    {t:"key", label:"Cor pulmonale", items:[
      "The primary problem is in the lungs, not the heart, so the cardiac disease is **secondary**.",
      "It is **secondary to pulmonary hypertension**: the heart has a hard time pumping blood into the pulmonary circulation, producing **right ventricular hypertrophy** and later **right ventricular dilatation**."
    ]},
    {t:"table", title:"Acute against chronic cor pulmonale", caption:"The two types.", head:["Type","Change","Cause"], rows:[
      ["**Acute cor pulmonale**","**Right ventricular dilatation**","After **massive pulmonary embolism**"],
      ["**Chronic cor pulmonale**","**Right ventricular hypertrophy**","Owing to **obstruction of pulmonary arteries**"]
    ]},
    {t:"figure", slot:"m12.3-f33", caption:"Figure No. 33 Chronic cor pulmonale. The right ventricle is markedly dilated and hypertrophied, with a thickened free wall and hypertrophied trabeculae."},
    {t:"note", label:"Why acute gives dilation and chronic gives hypertrophy", text:"A sudden massive embolus raises right ventricular afterload in seconds, and the thin-walled chamber has no time to build muscle, so it stretches. A slowly rising pulmonary pressure gives the same chamber months or years, so it thickens instead. The principle is the same as in the rest of the cardiovascular system: time decides whether a chamber dilates or hypertrophies."}
  ]},
  { id:"m12.3-s21", n:"XXI", title:"Pericardial Effusion and Hemopericardium", blocks:[
    {t:"prose", text:"The **pericardial sac** houses the heart. It can also have pathology, but fortunately this is **not common**. The pericardial diseases in this module are **pericardial effusion and hemopericardium**, **pericarditis**, and **rheumatoid heart disease**."},
    {t:"key", label:"The normal pericardium", items:[
      "Normally contains `30 to 50 mL` of pericardial fluid, which allows the heart to contract and offers **lubrication**."
    ]},
    {t:"key", label:"What decides the consequences", items:[
      "The consequences depend on the ability of the parietal pericardium to stretch, which in turn depends on the **speed of accumulation** and the **amount of fluid**.",
      "Compression of the thin-walled atria and vena cava restricts **cardiac filling**, and can produce **cardiac tamponade**."
    ]},
    {t:"table", title:"Effusion against hemopericardium", caption:"Two accumulations in the same sac.", head:["Term","Content","Note"], rows:[
      ["**Pericardial effusion**","**Fluid that is more than normal** in the pericardial sac","Slow accumulation can be tolerated in large volume, because the sac stretches"],
      ["**Hemopericardium**","**Blood within the pericardial cavity**","**What usually causes cardiac tamponade**, because blood accumulates fast"]
    ]},
    {t:"note", label:"Source note", text:"The trans heads this section Pleural Effusion and Hemopericardium, and within the section writes that compression of the atria and vena cava can reduce cardiac tamponade. The subject throughout is the pericardium, not the pleura, and the sense of the second line is that compression can produce tamponade. Both slips are noted here and the corrected sense is used, as the rest of the section makes plain."},
    {t:"note", label:"Why speed matters more than volume", text:"The parietal pericardium is stiff over minutes but stretches over weeks. A litre of fluid accumulated slowly may cause nothing, while a hundred millilitres of blood accumulated in minutes can stop the heart filling. That is why hemopericardium, which is always sudden, is the usual cause of tamponade."}
  ]},
  { id:"m12.3-s22", n:"XXII", title:"Pericarditis: Post-Infarction and Dressler Syndrome", blocks:[
    {t:"key", label:"Post-infarction pericarditis {BK}", items:[
      "Typically appears `2 to 3 days` after infarction and then **gradually resolves over the next few days**.",
      "Extensive infarcts or severe pericardial inflammation can occasionally lead to **large effusions**, or can **organize to form dense adhesions** leading to a **constrictive lesion**.",
      "**Rarely**, pericarditis may develop **weeks later**, which is **Dressler syndrome**, due to the development of antibodies against injured myocardium."
    ]},
    {t:"table", title:"The five types of acute pericarditis", caption:"Each type with its usual cause.", head:["Type","Usual cause"], rows:[
      ["**Serous**","Usually **viral or autoimmune**"],
      ["**Fibrinous and serofibrinous**","Usually **viral or autoimmune**"],
      ["**Purulent or suppurative**","**Bacteria**"],
      ["**Hemorrhagic**","Usually secondary to **cancer**"],
      ["**Caseous**","**Tuberculosis**"]
    ]},
    {t:"note", label:"Why Dressler syndrome is late", text:"Pericarditis in the first days is the direct spread of inflammation from a transmural infarct. Dressler syndrome needs the immune system to raise antibodies against myocardial antigens released by the dead muscle, and that takes weeks. The same difference separates an infection from an autoimmune sequel anywhere in the body."}
  ]},
  { id:"m12.3-s23", n:"XXIII", title:"The Types of Pericarditis in Detail", blocks:[
    {t:"key", label:"Serous pericarditis", items:[
      "**Non-infectious inflammation.**",
      "Examples: **rheumatic fever**, **systemic lupus erythematosus**, **scleroderma**, **tumors**, **uremia**.",
      "There is an inflammatory reaction in the epicardial and pericardial surfaces.",
      "The **volume of fluid is usually not large** and **accumulates slowly**."
    ]},
    {t:"key", label:"Fibrinous and serofibrinous pericarditis", items:[
      "The **most frequent type** of pericarditis.",
      "There is **serous fluid and fibrinous exudate**, with **fibrin deposition**.",
      "Common causes: acute myocardial infarction, post-infarction or Dressler syndrome, **uremia**, **chest radiation**, **rheumatic fever**, systemic lupus erythematosus, **trauma**.",
      "A **pericardial friction rub** is heard when the heart is auscultated."
    ]},
    {t:"key", label:"Purulent or suppurative pericarditis", items:[
      "Defined by **pus formation**.",
      "Organisms reach the pericardial cavity by **direct extension**, seeding from the blood, that is hematogenous spread, **lymphatic extension**, or **direct introduction**.",
      "The exudate ranges from thin to a creamy pus.",
      "**Organization is the usual outcome**, producing **constrictive pericarditis**."
    ]},
    {t:"key", label:"Hemorrhagic pericarditis", items:[
      "Comes usually from either **tuberculosis** or **malignancy**.",
      "Also seen in **bacterial infections** or in patients with **bleeding disorders**.",
      "It **often follows cardiac surgery**."
    ]},
    {t:"key", label:"Caseous pericarditis", items:[
      "**Until proven otherwise, it is usually tuberculosis.**",
      "**Fungal infection** can evoke a similar pattern."
    ]},
    {t:"note", label:"Reading the exudate backwards", text:"The character of the exudate names the likely cause. Serous means non-infectious. Fibrinous means infarct, uremia or radiation. Purulent means bacteria. Hemorrhagic means tuberculosis or cancer. Caseous means tuberculosis until proven otherwise."}
  ]},
  { id:"m12.3-s24", n:"XXIV", title:"Healed Pericarditis and Its Constrictive Forms", blocks:[
    {t:"table", title:"The healed forms", caption:"Four named outcomes of a pericarditis that has healed.", head:["Form","Detail"], rows:[
      ["**Soldier's plaque**","**Fibrous thickening of the serosal membranes**"],
      ["**Adhesive pericarditis**","**Complete obliteration of the pericardial sac.** The sac is converted into a thick fibrous wall, making it hard for the heart to pump"],
      ["**Adhesive mediastinopericarditis**","Follows a **suppurative or caseous pericarditis**, **cardiac surgery**, or **irradiation**. The pericardial sac becomes **adherent to surrounding structures**, giving systolic retraction of the rib cage and diaphragm, and resulting in **cardiac hypertrophy and dilation**"],
      ["**Constrictive pericarditis**","The heart is encased in a dense fibrous or fibrocalcific scar that **limits diastolic expansion**. The pericardial space is obliterated and the heart is surrounded by a dense layer of scar, often `0.5 to 1.0 cm` thick"]
    ]},
    {t:"note", label:"Why adhesive and constrictive differ in their burden", text:"In adhesive mediastinopericarditis the sac is stuck to the chest wall, so every systole must also pull on the ribs and diaphragm. That extra work causes hypertrophy and dilation. In constrictive pericarditis the heart is encased rather than tethered, so it cannot fill and the chambers stay small. One overworks the heart, the other imprisons it."},
    {t:"key", label:"Rheumatoid heart disease", items:[
      "Mainly a disorder of joints, but it may involve other organs, with **subcutaneous nodules**, **vasculitis** and **Felty syndrome**.",
      "It causes a **fibrinous pericarditis**, but may also involve the myocardium, endocardium, valves of the heart, and root of the aorta.",
      "It **causes the heart to thicken**."
    ]},
    {t:"note", label:"Source note", text:"The module outline at the front of the trans carries the entry Rheumatic/rheumatoid heart disease heading requires verification. The body of the trans gives only rheumatoid heart disease, placed here among the pericardial diseases, and that is what is reproduced. Rheumatic heart disease is covered in Module 12.2."}
  ]},
  { id:"m12.3-s25", n:"XXV", title:"Neoplastic Heart Disease", blocks:[
    {t:"key", label:"The general picture {BK}", items:[
      "**Primary tumors of the heart are rare**, and **most are benign**.",
      "**Metastatic tumors are more common** than primary ones.",
      "**Myxoma** is the most common primary tumor of the adult heart, roughly `90%` atrial, with `80%` within the left atrium.",
      "Other primary tumors, in descending order of frequency: **fibromas**, **lipomas**, **papillary fibroelastomas**, **rhabdomyomas**, **angiosarcomas**, and other sarcomas.",
      "Angiosarcoma is the most common primary malignant tumor of the heart. {BK}"
    ]},
    {t:"table", title:"Myxoma", caption:"Everything the trans gives on the commonest adult primary tumor.", head:["Item","Detail"], rows:[
      ["Location","About `90%` are located in the **atria**, and the **region of the fossa ovalis** is the favored site"],
      ["Number","**Almost always solitary**"],
      ["Size","Range from under `1 cm` to `10 cm`"],
      ["Appearance","**Gelatinous**"],
      ["Behaviour","Can form **tumor emboli** or can **obstruct blood flow**"],
      ["Major clinical manifestations","**Valvular ball valve obstruction**, **embolization**, and a syndrome of **constitutional symptoms** such as fever and malaise due to the cytokine **interleukin 6**"],
      ["Treatment","**Surgical removal is usually curative**"],
      ["Familial form","Can be familial, as **Carney syndrome**"]
    ]},
    {t:"figure", slot:"m12.3-f34", caption:"Figure No. 34 Atrial myxoma. (A) A large pedunculated lesion. (B) Abundant amorphous extracellular matrix containing scattered multinucleated myxoma cells."},
    {t:"note", label:"Link back to Module 12.1", text:"Module 12.1 covered the same tumor in more detail under tumors of the heart, including the GNAS1 and PPKAR1A associations. Both modules agree on the essentials: most common adult primary cardiac tumor, atrial, favouring the fossa ovalis, causing ball valve obstruction, embolization and interleukin 6 fever, and cured by excision."}
  ]},
  { id:"m12.3-s26", n:"XXVI", title:"Cardiac Effects of Non-Cardiac Neoplasms and Cancer Therapy", blocks:[
    {t:"table", title:"How a cancer elsewhere reaches the heart", caption:"Direct consequences, indirect consequences, and treatment effects.", head:["Group","Content"], rows:[
      ["**Direct consequences of the tumor**","Pericardial and myocardial metastases, from carcinoma of the lungs, breast, melanomas, leukemias and lymphomas. **Large vessel obstruction.** **Pulmonary tumor emboli.**"],
      ["**Indirect consequences of the tumor**","**Nonbacterial thrombotic endocarditis.** **Carcinoid heart disease.** **Pheochromocytoma-associated heart disease.** **Myeloma-associated symptoms.**"],
      ["**Effects of tumor therapy**","**Chemotherapy** and **radiation therapy**"]
    ]},
    {t:"note", label:"Source note", text:"The trans's line under radiation therapy reads particularly affects the tumor of the heart, which is garbled in transcription. The sense in the source material is that radiation to the chest particularly affects the heart itself. It is recorded here as the trans has it, with the ambiguity noted."},
    {t:"note", label:"Link back to Module 12.2", text:"Nonbacterial thrombotic endocarditis was covered in Module 12.2 as marantic endocarditis, where malignancy, particularly mucinous adenocarcinoma, was the named precursor. This is the same association seen from the oncology side."}
  ]},
  { id:"m12.3-s27", n:"XXVII", title:"Final Review", blocks:[
    {t:"prose", text:"This section gathers what is most likely to be asked, and records where the source trans needs a note."},
    {t:"key", label:"The one-liners", items:[
      "Over `90%` of ischemic heart disease is due to **atherosclerotic coronary arteries**.",
      "**Critical stenosis** is a fixed lesion obstructing `70%` of the cross-sectional area.",
      "The **most dangerous plaques** are the moderately stenotic, lipid-rich ones of `50 to 70%`.",
      "Acute myocardial infarction peaks between **6 AM and 12 noon**, from the adrenergic stimulation of awakening.",
      "**Loss of contractility** occurs within `60 seconds`; **irreversible injury** at `20 to 30 minutes`.",
      "The **subendocardial region** is the area most susceptible to ischemia.",
      "The **left anterior descending** artery is the culprit in `40 to 50%` of infarcts.",
      "**Coagulative necrosis** becomes detectable at `6 to 12 hours`, and infarcts under `12 hours` old are not seen grossly.",
      "**STEMI** means transmural, **NSTEMI** means subendocardial.",
      "**Troponin** rises at `2 to 4 hours` and stays positive for `7 to 10 days`.",
      "**Fibrous tissue does not contract**, so the scar burdens the surviving muscle.",
      "The **usual cause of death** in myocardial infarction is **ventricular fibrillation**.",
      "**Essential hypertension** is `90 to 95%` of cases.",
      "**Hyaline** arteriolosclerosis goes with **benign** hypertension, **hyperplastic** with **malignant**.",
      "**Cor pulmonale** is right-sided disease whose primary problem is in the lungs.",
      "**Fibrinous and serofibrinous** pericarditis is the most frequent type.",
      "**Myxoma** is the most common primary tumor of the adult heart, and **angiosarcoma** the most common primary malignant one."
    ]},
    {t:"checks", label:"Numbers worth memorizing", items:[
      "Over 90 per cent of ischemic heart disease is atherosclerotic, and over 90 per cent of patients have coronary atherosclerosis",
      "70 per cent cross-sectional obstruction is critical stenosis",
      "50 to 70 per cent stenosis marks the most dangerous lipid-rich plaque",
      "6 AM to 12 noon is the peak incidence of acute myocardial infarction",
      "Contractility is lost within 60 seconds, ATP falls to half at 10 minutes and a tenth at 40 minutes",
      "Irreversible injury at 20 to 40 minutes, microvascular injury after 1 hour",
      "10 per cent of infarcts show no thrombosis",
      "LAD 40 to 50 per cent, right coronary 30 to 40 per cent, circumflex 15 to 20 per cent",
      "Infarcts under 12 hours are invisible grossly, red-blue at 12 to 24 hours, hyperemic rim at 3 to 7 days",
      "Coagulative necrosis at 6 to 12 hours, neutrophils 1 to 3 days, macrophages 3 to 7 days, granulation 7 to 10 days, scarring by week 6",
      "Brain: unconsciousness at 10 to 15 seconds, permanent death from 4 to 6 minutes, rarely survivable beyond 10 minutes",
      "Thrombolysis restores patency in 70 per cent of cases",
      "Chest pain over 30 minutes, and up to 25 per cent of infarcts are asymptomatic",
      "Biomarkers take 4 to 6 hours to rise, troponin rises at 2 to 4 hours, reaches full sensitivity by 8 hours, peaks at 24 to 48 hours, stays positive 7 to 10 days",
      "Door-to-balloon within 90 minutes, door-to-needle within 30 minutes, golden hour is 60 minutes",
      "Sudden cardiac death is within 1 to 24 hours of symptom onset",
      "Hypertension is diastolic over 90 and systolic over 140 millimetres of mercury",
      "Essential hypertension is 90 to 95 per cent of cases, malignant hypertension has diastolic over 120",
      "Normal pericardial fluid is 30 to 50 millilitres",
      "Post-infarction pericarditis appears at 2 to 3 days, Dressler syndrome weeks later",
      "Constrictive scar is often 0.5 to 1.0 centimetre thick",
      "Myxoma is 90 per cent atrial and 80 per cent left atrial, ranging from under 1 to 10 centimetres"
    ]},
    {t:"note", label:"Source note: headings and transcription slips", text:"Four slips are recorded in their own sections and collected here. The outline entry reads Rheumatic/rheumatoid heart disease heading requires verification, while the body gives only rheumatoid heart disease. The pericardial section is headed Pleural Effusion and Hemopericardium, although its subject is the pericardium throughout. Within that section the line can reduce cardiac tamponade should read can produce cardiac tamponade. The list of uncommon causes of infarction writes amyloid disposition and vasopasm for amyloid deposition and vasospasm."},
    {t:"note", label:"Source note: unnumbered and repeated figures", text:"Two figures in this trans carry the label Figure No. with no number: the phagocytosis image on page 9 and the blood pressure factors diagram on page 13. They are given their own slots here. Figures No. 6 and No. 7 share the same caption, Occluded coronary artery, with the note that artificial intelligence could not properly read the photo for enhancement."},
    {t:"key", label:"The traps", items:[
      "Ischemia is decreased blood flow; hypoxia is decreased oxygenation. Hypoxia can occur without ischemia.",
      "The **subendocardium**, not the endocardium, suffers first, because the endocardium is fed by diffusion from the chamber.",
      "**Angina is ischemia without necrosis.** The moment there is necrosis it is an infarct.",
      "Stable angina does not occur at rest. Prinzmetal angina occurs at rest and responds to vasodilators.",
      "**Enzymes mark infarction, not ischemia**, because they are released only when cells die.",
      "A single normal cardiac marker does not rule out myocardial infarction.",
      "**Transmural** goes with **ST elevation**; **subendocardial** goes with **non-ST elevation**.",
      "Acute cor pulmonale dilates; chronic cor pulmonale hypertrophies.",
      "**Hemopericardium**, not slow effusion, is what usually causes tamponade, because speed matters more than volume."
    ]}
  ]}
  ],
  summary: [
    "Ischemic heart disease is an imbalance between the supply and demand of the heart for oxygenated blood.",
    "It is also called coronary artery disease or coronary heart disease, and it is a slow progressive disease.",
    "In over 90 per cent of cases it is due to reduced coronary blood flow from atherosclerotic coronary arteries.",
    "Ischemia means decreased blood flow. Hypoxia means decreased or low oxygenation.",
    "Ischemia usually leads to hypoxia, but hypoxia does not always result from ischemia.",
    "Severe anaemia gives hypoxia without ischemia, because oxygen-carrying capacity is low despite normal flow.",
    "High altitude gives hypoxia without ischemia, because environmental oxygen tension is low.",
    "Modifiable risk factors for atherosclerosis are diet, hyperlipidemia, smoking, hypertension and diabetes.",
    "Nonmodifiable risk factors are age, sex and family history.",
    "Fatty streaks are the earliest recognizable lesions of atherosclerosis.",
    "The stages are fatty streak formation, development of an atheroma, plaque progression, and narrowing of the lumen.",
    "Risk factors contribute to endothelial damage, and stress may add risk through physiological and hormonal responses.",
    "The four ischemic heart disease syndromes are angina pectoris, myocardial infarction, chronic ischemic heart disease and sudden cardiac death.",
    "Stable angina goes with stenoses over 70 per cent. Unstable angina goes with plaque rupture.",
    "Myocardial infarction goes with plaque rupture and complete thrombosis. Sudden death goes with regional myocardial ischemia.",
    "Chest pain is not always cardiac. Other causes include pulmonary embolism, costochondritis and soft-tissue inflammation.",
    "The dominant influence in ischemic heart disease is diminished coronary perfusion relative to myocardial demand.",
    "The usual causes are atherosclerosis, coronary emboli, blood vessel inflammation and vascular spasm.",
    "The dynamic interaction is between fixed atherosclerotic narrowing, intraluminal thrombosis on a disrupted plaque, and platelet aggregation vasospasm.",
    "A fixed lesion obstructing 70 per cent of the cross-sectional area is critical stenosis, the threshold for symptomatic ischemia.",
    "The three major coronary trunks are the left anterior descending, the left circumflex and the right coronary artery.",
    "Lesions are usually within the first several centimetres of the left anterior descending and left circumflex arteries.",
    "Acute plaque change happens by hemorrhage into the atheroma, rupture or fissuring, and erosion or ulceration.",
    "Adrenergic stimulation on awakening gives a circadian peak of acute myocardial infarction between 6 AM and 12 noon.",
    "The most dangerous lesions are the moderately stenotic lipid-rich atheromas of 50 to 70 per cent.",
    "Plaque rupture exposes subendothelial collagen and the thrombogenic core, so platelets adhere and aggregate as if to a wound.",
    "A thrombus on a disrupted plaque can produce total occlusion, and a mural thrombus can embolize.",
    "Vasoconstriction compromises lumen size and contributes to plaque fracture.",
    "It is stimulated by adrenergic agonists, platelet contents, impaired endothelial relaxing factors, and mediators from mast cells.",
    "Angina pectoris is paroxysmal substernal chest discomfort from transient ischemia that falls short of necrosis.",
    "The pain comes from ischemia-induced release of adenosine and bradykinin, stimulating sympathetic and vagal afferents.",
    "Stable angina is the most common form, from chronic stenosing atherosclerosis, relieved by rest or nitroglycerin.",
    "Its ischemia is most intense in the subendocardial region, and over 70 per cent occlusion is the dangerous threshold.",
    "Prinzmetal angina is uncommon, occurs at rest, is due to coronary spasm, and responds promptly to vasodilators.",
    "Unstable angina has increasing frequency, occurs at rest, lasts over 20 minutes, and is a harbinger of myocardial infarction.",
    "It is induced by fissuring, ulceration or rupture with superimposed thrombosis, distal embolization or vasospasm.",
    "The usual cause of death in myocardial infarction is arrhythmia, specifically ventricular fibrillation.",
    "Men are more at risk than women because of the protective factor of estrogen, and after menopause the incidence is the same.",
    "Coronary occlusion begins with sudden plaque change from endothelial injury, intraplaque hemorrhage or mechanical forces.",
    "Activated platelets release thromboxane A2, adenosine diphosphate and serotonin.",
    "Activation of coagulation by tissue factors adds to the thrombus, which can occlude the lumen within minutes.",
    "In 10 per cent of cases no thrombosis is seen, and the mechanism is vasospasm or emboli.",
    "Uncommon causes include vasculitis of small intramural vessels, hematologic problems, amyloid deposition and vascular dissection.",
    "They also include marked cardiac hypertrophy, low systemic blood pressure, and inadequate protection during cardiac surgery.",
    "The principal early biochemical effect of ischemia is cessation of aerobic glycolysis with lactic acid accumulation.",
    "Striking loss of contractility occurs within 60 seconds of ischemia.",
    "Myocardial function is more sensitive to ischemia than myocyte viability.",
    "Severe ischemia lasting 20 to 30 minutes or longer leads to irreversible myocyte damage.",
    "If flow is restored in under 20 minutes, loss of cell viability generally does not result, which is the rationale for thrombolysis.",
    "ATP depletion begins in seconds, contractility is lost under 2 minutes, ATP is half normal at 10 minutes and a tenth at 40 minutes.",
    "Irreversible cell injury occurs at 20 to 40 minutes, and microvascular injury after 1 hour.",
    "Infarct morphology depends on location, severity, rate of development, size of the vascular bed, duration, metabolic needs, collaterals and spasm.",
    "Regular exercise opens up collaterals, and once opened they protect the heart even at old age.",
    "The left anterior descending supplies the apex, the anterior left ventricular wall and the anterior two-thirds of the septum.",
    "The right coronary supplies the entire right ventricular free wall, the posterobasal left ventricle and the posterior third of the septum.",
    "The left circumflex perfuses only the lateral wall of the left ventricle, except the apex.",
    "The posterior third of the septum comes from the right coronary in right dominant and the circumflex in left dominant circulation.",
    "The left anterior descending causes 40 to 50 per cent of infarcts, the right coronary 30 to 40, the circumflex 15 to 20.",
    "The number in single, double and triple bypass refers to the vessels bypassed, not the number of infarctions.",
    "The subendocardial region is the area most susceptible to ischemia, because the endocardium is fed by diffusion from the chamber.",
    "Transmural infarction involves nearly the full thickness of the wall and is the more common type.",
    "It follows coronary atherosclerosis, plaque rupture and superimposed thrombosis.",
    "Subendocardial infarction involves the inner one-third to one-half of the wall.",
    "It follows a thrombus lysed before the whole wall dies, or prolonged severe hypotension such as shock.",
    "Multifocal microinfarction follows occlusion of smaller intramural vessels by microembolization, vasculitis, spasm or drugs such as cocaine.",
    "Infarcts under 12 hours old are usually not seen on gross examination.",
    "At 2 to 3 hours, necrosis can be highlighted by triphenyltetrazolium chloride.",
    "At 12 to 24 hours the infarct is a red-blue area of discoloration from congestion and extravasated blood.",
    "At 3 to 7 days it is rimmed by a hyperemic zone of granulation tissue, and it later becomes yellow-tan and soft.",
    "Fibrous tissue does not contract, so the scar places a functional burden on the remaining healthy myocardium.",
    "Coagulative necrosis becomes detectable in the first 6 to 12 hours, with wavy fibers at the infarct periphery.",
    "Necrotic myocytes show karyolysis, karyorrhexis or pyknosis, increased cytoplasmic eosinophilia, and loss of striations.",
    "During the first few hours, irreversible injury may not yet produce definitive light-microscopic changes.",
    "The absence of visible nuclear changes alone does not prove that a cardiomyocyte is alive.",
    "Acute inflammation with dense neutrophilic infiltration is most prominent 1 to 3 days after infarction.",
    "Macrophages removing necrotic myocytes are most pronounced 3 to 7 days after infarction.",
    "Granulation tissue is most prominent 7 to 10 days after infarction, and scarring is well advanced by the end of the sixth week.",
    "Ischemia means oxygen demand greater than oxygen supply, a complete plumbing failure with lactic acid accumulation.",
    "After cardiac arrest, consciousness is lost in 10 to 15 seconds and brain cells are stressed at 2 to 3 minutes.",
    "Permanent brain cell death begins at 4 to 6 minutes and is widespread at 6 to 10 minutes.",
    "Beyond 10 minutes, survival without significant neurological deficit is rare.",
    "Time is myocardium. Streptokinase or tissue plasminogen activator dissolves thrombi and restores patency in 70 per cent of cases.",
    "Thrombolysis removes the thrombus but has insignificant effects on the underlying plaque, and recurrent thrombosis may occur.",
    "Reperfusion injury means late restoration of flow causes arrhythmias and greater local damage than would otherwise occur.",
    "Its factors are mitochondrial dysfunction, myocyte hypercontracture, free radicals, leukocyte aggregation, and platelet and complement activation.",
    "Contraction bands are dark bands spanning myofibers and mark reperfused myocardium.",
    "Myocardial infarction presents with prolonged chest pain over 30 minutes, rapid weak pulse, diaphoresis, nausea, vomiting and dyspnea.",
    "As many as 25 per cent of infarcts are asymptomatic.",
    "New Q waves indicate established infarction. ST elevation means transmural, and non-ST elevation means subendocardial.",
    "Cardiac enzymes are not elevated in the early stages of atherosclerosis.",
    "Biomarker levels may take 4 to 6 hours to rise, so electrocardiography identifies infarction while awaiting them.",
    "A single normal cardiac marker at presentation does not rule out myocardial infarction.",
    "Enzymes are released only if there is cell death, so they mark infarction rather than ischemia.",
    "Myocarditis and cardiac surgery can also elevate cardiac enzymes, and AST and LD have little current use.",
    "Myoglobin is the earliest marker to become abnormal, but it varies between individuals and rises with skeletal muscle injury.",
    "Creatine kinase is concentrated in muscle and brain, is unstable at room temperature, and CK-MB is the cardiac fraction.",
    "Cardiac muscle carries 10 to 15 per cent CK-MB, while skeletal muscle is almost pure CK-MM and brain almost pure CK-BB.",
    "Troponin is replacing CK-MB as the diagnostic test of choice and is more sensitive in coronary syndromes.",
    "Troponin begins to rise 2 to 4 hours after infarction, and troponin T reaches full sensitivity by 8 hours.",
    "Troponin peaks at 24 to 48 hours and remains positive for an average of 7 to 10 days.",
    "The diagnostic triad is unstable angina, NSTEMI and STEMI.",
    "Unstable angina has a partially occlusive thrombus, negative troponins and no necrosis.",
    "NSTEMI has an intermittently occlusive thrombus, positive troponins, and necrosis limited to the inner third of the wall.",
    "STEMI has a completely occlusive thrombus, ST elevation in contiguous leads, positive troponins and full thickness necrosis.",
    "The golden hour is the first 60 minutes after onset of ischemic symptoms, when reperfusion saves the most muscle.",
    "Primary percutaneous coronary intervention is preferred, with a door-to-balloon time within 90 minutes of arrival.",
    "Fibrinolytic therapy is used when a PCI-capable centre is not available, with a door-to-needle time within 30 minutes.",
    "New markers under investigation are P-selectin, fibrin monomers, thrombus precursor proteins, glycogen phosphorylase BB and fatty acid-binding protein.",
    "Initial therapy is oxygen, nitrates, antiplatelet agents, anticoagulants, beta blockers, prompt reperfusion and arrhythmia monitoring.",
    "Complications of infarction include contractile and papillary muscle dysfunction, right ventricular infarction and myocardial rupture.",
    "They also include arrhythmias, pericarditis, chamber dilatation, mural thrombus, ventricular aneurysm and progressive heart failure.",
    "Ischemia commonly causes sick sinus syndrome, atrial fibrillation and heart block.",
    "Ischemia, myocyte hypertrophy and inflammation increase myocyte irritability and cause spontaneous aberrant depolarization.",
    "Channelopathies are the most important primary abnormality predisposing to arrhythmias, caused by gene mutations for channel function.",
    "Chronic ischemic heart disease is insidious congestive heart failure, most often post-infarction cardiac decompensation.",
    "Its microscopic findings are diffuse myocardial atrophy, subendocardial vacuolization and diffuse interstitial fibrosis.",
    "Sudden cardiac death is unexpected cardiac death without symptoms or within 1 to 24 hours of symptom onset.",
    "Its ultimate mechanism is almost always a lethal arrhythmia, and coronary artery disease is the leading cause.",
    "In younger patients the causes are conduction abnormalities, cardiomyopathies and congenital coronary artery abnormalities.",
    "The minimal criteria for systemic hypertensive heart disease are left ventricular hypertrophy, usually concentric, and a history of hypertension.",
    "Hypertrophy of the heart is an adaptive response to pressure overload.",
    "It can lead to myocardial dysfunction, dilation, congestive heart failure and sudden death.",
    "In the thickened left ventricle the blood supply cannot reach through the thickened wall, which leads to infarction, and the chamber becomes smaller.",
    "There is no rigid blood pressure threshold above which a patient is at risk or below which they are safe.",
    "Hypertension is usually a diastolic pressure over 90 and a systolic pressure over 140 millimetres of mercury.",
    "Normal blood pressure is under 130 systolic and under 85 diastolic, and high normal is 130 to 139 over 85 to 89.",
    "Stage 1 is 140 to 159 over 90 to 99, stage 2 is 160 to 179 over 100 to 109.",
    "Stage 3 is 180 to 209 over 110 to 119, and stage 4 is over 210 over 120.",
    "In hypertensive encephalopathy, blood vessels can rupture in the brain because of the increased pressure.",
    "Essential hypertension is 90 to 95 per cent of cases.",
    "Secondary hypertension may be renal, endocrine such as thyroid, cardiovascular such as cardiomyopathy, or neurologic.",
    "Accelerated or malignant hypertension is a rapid rise in blood pressure that may lead to death within one or two years.",
    "It usually has a diastolic pressure over 120, with renal failure and retinal hemorrhages with or without papilledema.",
    "Blood pressure is the balance between cardiac output and peripheral resistance.",
    "Renin transforms angiotensinogen to angiotensin I, and angiotensin-converting enzyme converts that to angiotensin II.",
    "Angiotensin II raises blood pressure by increasing both peripheral resistance and blood volume.",
    "The kidney also produces vasodepressors such as prostaglandins, the kallikrein-kinin system, platelet activating factor and nitric oxide.",
    "When blood volume is reduced the glomerular filtration rate falls, and GFR-independent natriuretic factors inhibit sodium reabsorption and cause vasodilation.",
    "Essential hypertension is more likely polygenic than a single gene defect.",
    "Its environmental factors are stress, obesity, smoking, physical inactivity and heavy salt consumption.",
    "In renal sodium retention, reduced excretion raises fluid volume and cardiac output, then autoregulation raises peripheral resistance.",
    "In the second mechanism, increased peripheral resistance is the primary cause, possibly from a genetic defect, leading to thickened vessel walls.",
    "Hyaline arteriolosclerosis is homogeneous pink thickening of arteriolar walls with loss of structural detail.",
    "It reflects leakage of plasma components across the endothelium and increased matrix production by smooth muscle cells.",
    "It is the major morphologic characteristic of benign nephrosclerosis, and it narrows the lumen.",
    "Hyperplastic arteriolosclerosis is onion skin, concentric, laminated thickening related to more acute or severe hypertension.",
    "It is the lesion of malignant hypertension, and in the kidney the lumen is obliterated.",
    "Cor pulmonale is pulmonary hypertensive heart disease, where the primary problem is in the lungs rather than the heart.",
    "Acute cor pulmonale is right ventricular dilatation after massive pulmonary embolism.",
    "Chronic cor pulmonale is right ventricular hypertrophy owing to obstruction of pulmonary arteries.",
    "The normal pericardial sac holds 30 to 50 millilitres of fluid, allowing contraction and offering lubrication.",
    "The consequences of fluid depend on the speed of accumulation and the amount of fluid.",
    "Compression of the thin-walled atria and vena cava restricts cardiac filling and can produce tamponade.",
    "Hemopericardium is blood in the pericardial cavity, and it is what usually causes cardiac tamponade.",
    "Post-infarction pericarditis appears 2 to 3 days after infarction and gradually resolves over the next few days.",
    "Extensive infarcts can give large effusions or organize into dense adhesions and a constrictive lesion.",
    "Dressler syndrome is pericarditis developing weeks later, due to antibodies against injured myocardium.",
    "Serous pericarditis is non-infectious, from rheumatic fever, lupus, scleroderma, tumors or uremia, with a small slowly accumulating effusion.",
    "Fibrinous and serofibrinous pericarditis is the most frequent type, with serous fluid, fibrinous exudate and fibrin deposition.",
    "Its causes are acute infarction, Dressler syndrome, uremia, chest radiation, rheumatic fever, lupus and trauma, and it gives a friction rub.",
    "Purulent or suppurative pericarditis is pus formation, reached by direct extension, hematogenous seeding, lymphatics or direct introduction.",
    "Its exudate ranges from thin to creamy pus, and organization usually produces constrictive pericarditis.",
    "Hemorrhagic pericarditis comes usually from tuberculosis or malignancy, and often follows cardiac surgery.",
    "Caseous pericarditis is tuberculosis until proven otherwise, and fungal infection can evoke a similar pattern.",
    "Soldier's plaque is fibrous thickening of the serosal membranes.",
    "Adhesive pericarditis is complete obliteration of the pericardial sac, converting it into a thick fibrous wall.",
    "Adhesive mediastinopericarditis follows suppurative or caseous pericarditis, cardiac surgery or irradiation.",
    "It makes the sac adherent to surrounding structures, gives systolic retraction of the rib cage and diaphragm, and causes cardiac hypertrophy and dilation.",
    "Constrictive pericarditis encases the heart in a dense fibrous or fibrocalcific scar, often 0.5 to 1.0 centimetre thick, limiting diastolic expansion.",
    "Rheumatoid heart disease is mainly a disorder of joints, with subcutaneous nodules, vasculitis and Felty syndrome.",
    "It causes a fibrinous pericarditis but may also involve myocardium, endocardium, valves and the root of the aorta.",
    "Primary tumors of the heart are rare and most are benign, while metastatic tumors are more common.",
    "Myxoma is the most common primary tumor of the adult heart, roughly 90 per cent atrial and 80 per cent within the left atrium.",
    "The other primary tumors in descending frequency are fibromas, lipomas, papillary fibroelastomas, rhabdomyomas and angiosarcomas.",
    "Angiosarcoma is the most common primary malignant tumor of the heart.",
    "Myxomas are almost always solitary, favour the region of the fossa ovalis, range from under 1 to 10 centimetres, and look gelatinous.",
    "They cause valvular ball valve obstruction, embolization, and constitutional symptoms such as fever and malaise due to interleukin 6.",
    "Surgical removal of a myxoma is usually curative, and the familial form is Carney syndrome.",
    "Direct cardiac effects of non-cardiac tumors are pericardial and myocardial metastases, large vessel obstruction and pulmonary tumor emboli.",
    "Those metastases come from carcinoma of the lung and breast, melanomas, leukemias and lymphomas.",
    "Indirect effects are nonbacterial thrombotic endocarditis, carcinoid heart disease, pheochromocytoma-associated heart disease and myeloma-associated symptoms.",
    "Tumor therapy affects the heart through chemotherapy and radiation therapy."
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"How is ischemic heart disease defined?", lvl:1, opts:["Death of heart muscle cells caused by a prolonged occlusion", "Inflammation of the myocardium by an infectious organism", "Thickening of the ventricular wall in response to a sustained rise in afterload", "An imbalance between supply and demand of the heart for oxygenated blood"], a:3, r:"An imbalance between supply and demand for oxygenated blood. (Sec. I)"},
      {q:"What proportion of ischemic heart disease is due to atherosclerotic coronary arteries?", lvl:1, opts:["Over ninety per cent of all reported cases", "About half of the cases in most published series", "About ten per cent, with the rest from vasospasm", "Under one per cent, which makes it a rare cause"], a:0, r:"Over `90%` of cases. (Sec. I)"},
      {q:"What does ischemia mean?", lvl:1, opts:["Decreased or low oxygenation of the arterial blood", "Death of the tissue supplied by that artery", "Narrowing of a vessel by seventy per cent or more", "Decreased blood flow to the tissue concerned"], a:3, r:"Ischemia is decreased blood flow. (Sec. I)"},
      {q:"What does hypoxia mean?", lvl:1, opts:["Decreased blood flow through a narrowed artery", "Decreased or low oxygenation of the tissues", "Complete absence of blood flow to an organ", "Irreversible death of cardiac muscle cells"], a:1, r:"Hypoxia is decreased or low oxygenation. (Sec. I)"},
      {q:"Can hypoxia occur without ischemia?", lvl:1, opts:["No, ischemia is always required for hypoxia to develop", "No, the two words mean exactly the same thing", "Yes, but only in patients with coronary artery disease", "Yes, hypoxia can occur with or without ischemia"], a:3, r:"Ischemia usually leads to hypoxia, but hypoxia does not always result from ischemia. (Sec. I)"},
      {q:"Which modifiable risk factor for atherosclerosis is named in the trans?", lvl:1, opts:["Age, which rises steadily throughout life", "Hyperlipidemia, alongside diet, smoking, hypertension and diabetes", "Sex, which is fixed at conception", "Family history of premature coronary disease in a first degree relative"], a:1, r:"The modifiable factors are diet, hyperlipidemia, smoking, hypertension and diabetes. (Sec. II)"},
      {q:"What is the earliest recognizable lesion of atherosclerosis?", lvl:1, opts:["The fully formed fibrous atheroma", "The ruptured plaque with overlying thrombus", "The calcified nodule within the arterial wall", "The fatty streak"], a:3, r:"**Fatty streaks** are the earliest recognizable lesions. (Sec. II)"},
      {q:"Which syndrome goes with stenoses of over seventy per cent?", lvl:1, opts:["Unstable angina from plaque rupture", "Myocardial infarction with complete thrombosis", "Stable angina", "Sudden death from regional myocardial ischemia"], a:2, r:"**Stable angina** goes with stenoses over `70%`. (Sec. III)"},
      {q:"Which pathology goes with unstable angina?", lvl:1, opts:["Fixed stenosis of over seventy per cent of the lumen", "Complete thrombosis of the coronary lumen", "Plaque rupture", "Regional myocardial ischemia without any plaque change"], a:2, r:"**Plaque rupture** underlies unstable angina. (Sec. III)"},
      {q:"Which pathology goes with myocardial infarction?", lvl:1, opts:["Plaque rupture alone, without any thrombus forming", "Plaque rupture with complete thrombosis", "Fixed stenosis of seventy per cent without rupture", "Coronary spasm with an entirely normal vessel wall"], a:1, r:"Plaque rupture and complete thrombosis. (Sec. III)"},
      {q:"Which non-cardiac cause of chest pain is named in the trans?", lvl:1, opts:["Costochondritis, alongside pulmonary embolism and soft-tissue inflammation", "Acute pericarditis following a transmural infarction", "Dissection of the thoracic aorta with blood tracking into the false lumen created", "Oesophageal spasm after a heavy evening meal"], a:0, r:"**Pulmonary embolism, costochondritis and soft-tissue inflammation**. (Sec. III)"},
      {q:"What percentage of patients with ischemic heart disease have coronary atherosclerosis?", lvl:1, opts:["About seventy per cent, which is also the critical stenosis", "About fifty per cent in most published series", "About ten per cent, with the rest from other mechanisms", "Over ninety per cent of all such patients"], a:3, r:"Over `90%` of patients. {MK} (Sec. IV)"},
      {q:"What proportion of the vascular cross-sectional area defines critical stenosis?", lvl:1, opts:["Ninety per cent, which is the proportion with atherosclerosis", "Seventy per cent of the cross-sectional area", "Fifty per cent, the lower end of the dangerous range", "Twenty per cent, which is already symptomatic at rest"], a:1, r:"A fixed lesion obstructing `70%` is the threshold for symptomatic ischemia. {MK} (Sec. IV)"},
      {q:"Where are coronary lesions usually found?", lvl:1, opts:["Within the first several centimetres of the LAD and circumflex", "At the distal tip of each of the three major epicardial arteries", "Only within the intramural penetrating branches", "Exclusively at the coronary ostia in the aortic root"], a:0, r:"Usually within the **first several centimetres** of the left anterior descending and left circumflex. (Sec. IV)"},
      {q:"Which is not a listed way a plaque is disrupted?", lvl:1, opts:["Immune complex deposition within the fibrous cap", "Hemorrhage into the atheroma from a feeding vessel", "Rupture or fissuring of the overlying fibrous cap", "Erosion or ulceration of the plaque surface"], a:0, r:"The three are hemorrhage, rupture or fissuring, and erosion or ulceration. (Sec. IV)"},
      {q:"When does acute myocardial infarction peak during the day?", lvl:1, opts:["Between six and midnight in the evening hours", "During the deepest part of the night's sleep", "Between six in the morning and twelve noon", "Equally at all hours with no circadian pattern"], a:2, r:"Peak incidence 6 AM to 12 noon, from the adrenergic stimulation of awakening. (Sec. IV)"},
      {q:"Which lesions are described as the most dangerous?", lvl:1, opts:["Tightly stenotic and heavily calcified plaques of over ninety per cent", "Entirely normal vessels with no plaque at all", "Fatty streaks in the arteries of young adults", "Moderately stenotic lipid-rich atheromas of fifty to seventy per cent"], a:3, r:"The moderately stenotic, lipid-rich atheromas, insufficient by themselves to cause stable angina. (Sec. IV)"},
      {q:"What does the rupture expose to the circulating blood?", lvl:1, opts:["The subendothelial layer, including collagen and the thrombogenic core", "The adventitial layer together with the surrounding loose connective tissue", "The medial smooth muscle alone, with no collagen", "Calcified nodules that inhibit platelet adhesion"], a:0, r:"The **subendothelial layer**, including collagen and the plaque's thrombogenic core. (Sec. IV)"},
      {q:"What can a mural thrombus do besides narrowing the lumen?", lvl:1, opts:["Dissolve the underlying atherosclerotic plaque within days", "Stimulate the growth of new collateral vessels", "Embolize to a more distal part of the circulation", "Convert the lesion back into a fatty streak"], a:2, r:"A **mural thrombus can also embolize**. (Sec. IV)"},
      {q:"Which cell is named as the source of perivascular mediators causing vasoconstriction?", lvl:1, opts:["The neutrophil migrating into the vessel wall", "The Anitschkow cell found within the rheumatic granulomatous lesion", "The mast cell within the perivascular inflammatory infiltrate", "The cardiac myocyte adjacent to the artery"], a:2, r:"**Mast cells** among the perivascular inflammatory cells. (Sec. IV)"},
      {q:"How is angina pectoris formally defined?", lvl:1, opts:["Transient myocardial ischemia falling short of the necrosis defining infarction", "Necrosis of the full thickness of the ventricular wall", "Inflammation of the pericardium causing a friction rub", "Hypertrophy of the ventricular wall as an adaptive response to pressure overload"], a:0, r:"Transient ischemia short of cellular necrosis. Angina means ischemia without necrosis. (Sec. V)"},
      {q:"Which molecules are released in ischemia and stimulate the afferent nerves?", lvl:1, opts:["Thromboxane A2 and serotonin from activated platelets", "Adenosine and bradykinin, among other molecules", "Renin and angiotensin II from the kidney", "Interleukin 6 released by a cardiac myxoma"], a:1, r:"**Adenosine, bradykinin** and other molecules stimulate sympathetic and vagal afferents. (Sec. V)"},
      {q:"Which is the most common form of angina?", lvl:1, opts:["Prinzmetal or variant angina, which is uncommon", "Unstable or crescendo angina", "Stable or typical angina", "All three occur with equal frequency"], a:2, r:"**Stable angina** is the most common form. (Sec. V)"},
      {q:"Where is the ischemia of stable angina most intense?", lvl:1, opts:["In the epicardial region nearest the coronary arteries", "In the subendocardial region of the ventricular wall", "In the interventricular septum regardless of territory", "Evenly distributed across the whole wall thickness"], a:1, r:"Most intense in the **subendocardial region**. (Sec. V)"},
      {q:"What relieves stable angina?", lvl:1, opts:["Vasodilators alone, with rest having no effect", "Rest or nitroglycerin", "Only emergency percutaneous coronary intervention", "Nothing, since the pain continues beyond twenty minutes"], a:1, r:"Generally relieved by **rest or nitroglycerin**. (Sec. V)"},
      {q:"What causes Prinzmetal angina?", lvl:1, opts:["Coronary spasm", "Fixed stenosing coronary atherosclerosis", "Rupture of an atherosclerotic plaque with thrombosis", "Embolization of a fragment of a mural thrombus"], a:0, r:"Due to **coronary spasm**, and it occurs at rest. (Sec. V)"},
      {q:"What is Prinzmetal angina generally unrelated to?", lvl:1, opts:["The presence of any coronary artery at all", "Emotional stress of any kind experienced by the patient", "Physical activity, heart rate or blood pressure", "The administration of vasodilator drugs"], a:2, r:"Generally unrelated to physical activity, heart rate or blood pressure. (Sec. V)"},
      {q:"What is the duration of pain in unstable angina?", lvl:1, opts:["Under two minutes in almost every episode", "Exactly sixty seconds, matching the loss of contractility", "Several days continuously without any relief", "Longer duration, over twenty minutes"], a:3, r:"Of longer duration, over `20 minutes`. (Sec. V)"},
      {q:"What does unstable angina forewarn?", lvl:1, opts:["The possibility of myocardial infarction", "A forthcoming episode of acute pericarditis", "The development of cor pulmonale in the right heart", "A future diagnosis of hypertensive heart disease"], a:0, r:"It is a **harbinger of myocardial infarction**, portending complete vascular occlusion. {BK} (Sec. V)"},
      {q:"What is the usual cause of death of a patient with myocardial infarction?", lvl:1, opts:["Arrhythmia, specifically ventricular fibrillation", "Rupture of the ventricular free wall into the pericardium", "Progressive congestive heart failure over many months", "Systemic embolization from a mural thrombus"], a:0, r:"**Ventricular fibrillation**, because dead muscle cannot conduct electricity properly. (Sec. VI)"},
      {q:"Why are men more at risk of myocardial infarction than women?", lvl:1, opts:["Because of the protective factor of estrogen in women", "Because men have smaller coronary arteries at birth", "Because women only rarely develop coronary atherosclerosis", "Because the difference persists after the menopause"], a:0, r:"The **protective factor of estrogen**. After menopause the incidence is the same. (Sec. VI)"},
      {q:"What is the initial event in coronary arterial occlusion?", lvl:1, opts:["Complete thrombosis of a previously normal artery", "A sudden atheromatous plaque change", "Spasm of a vessel with no plaque present", "Embolization from a left atrial myxoma"], a:1, r:"A **sudden atheromatous plaque change**, from endothelial injury, intraplaque hemorrhage or mechanical forces. (Sec. VI)"},
      {q:"Which substances do activated platelets release?", lvl:1, opts:["Adenosine, bradykinin and other pain mediators", "Renin, angiotensin I and angiotensin II", "Interleukin 6 and the other constitutional cytokines", "Thromboxane A2, adenosine diphosphate and serotonin"], a:3, r:"Thromboxane A2, ADP and serotonin. (Sec. VI)"},
      {q:"In what proportion of infarcts is no thrombosis seen?", lvl:1, opts:["Ten per cent of cases", "Ninety per cent of cases in most series", "Half of all cases coming to autopsy", "Under one per cent in any reported series"], a:0, r:"In `10%` of cases, no thrombosis is seen. (Sec. VI)"},
      {q:"Which is an uncommon cause of myocardial infarction in the trans?", lvl:1, opts:["Rupture of a thin-capped lipid-rich atheroma", "Complete thrombosis of the left anterior descending artery", "Fixed stenosis of seventy per cent of the lumen", "Vasculitis of the small intramural coronary vessels"], a:3, r:"**Disorders of small intramural coronary vessels**, that is vasculitis. (Sec. VI)"},
      {q:"What is the principal early biochemical effect of ischemia?", lvl:1, opts:["Release of troponin I from the myocyte into the systemic circulation", "Deposition of hydroxyapatite within the myocyte", "Immediate fragmentation of the myocyte nucleus", "Cessation of aerobic glycolysis with accumulation of lactic acid"], a:3, r:"**Cessation of aerobic glycolysis**, with inadequate high energy phosphate and lactic acid accumulation. (Sec. VII)"},
      {q:"How quickly does striking loss of contractility occur?", lvl:1, opts:["Within twenty to thirty minutes of the occlusion", "After one hour, alongside microvascular injury", "Within sixty seconds of the onset of ischemia", "Only after six to twelve hours of total occlusion"], a:2, r:"Within `60 seconds` of ischemia. (Sec. VII)"},
      {q:"Which is more sensitive to ischemia?", lvl:1, opts:["Myocyte viability, which is always lost before function fails", "Both fail at exactly the same moment in every case", "Myocardial function, which fails before viability is lost", "Neither, since the myocyte is resistant to ischemia"], a:2, r:"Myocardial function is more sensitive to ischemia than myocyte viability. (Sec. VII)"},
      {q:"How long must severe ischemia last to cause irreversible myocyte damage?", lvl:1, opts:["Under sixty seconds from the moment of occlusion", "Six to twelve hours of complete coronary occlusion", "More than a full day of reduced coronary flow", "Twenty to thirty minutes or longer"], a:3, r:"`20 to 30 minutes` or longer. {MK} (Sec. VII)"},
      {q:"Within what time must flow be restored to avoid loss of cell viability?", lvl:1, opts:["Within ninety minutes of arrival at the hospital", "Within six hours of the first chest pain", "Within twenty-four hours of symptom onset", "Under twenty minutes from the onset of ischemia"], a:3, r:"Under `20 minutes`. This is the rationale for thrombolysis. (Sec. VII)"},
      {q:"When is ATP reduced to ten per cent of normal?", lvl:1, opts:["At ten minutes, when it falls to half of normal", "At forty minutes of ischemia", "Within the first few seconds of the occlusion", "Only after a full hour of complete occlusion"], a:1, r:"ATP falls to `10%` of normal at `40 minutes`. (Sec. VII)"},
      {q:"When does microvascular injury occur?", lvl:1, opts:["Within seconds, alongside the onset of ATP depletion", "At two minutes, with the loss of contractility", "At ten minutes, when ATP is half normal", "After more than one hour of ischemia"], a:3, r:"Microvascular injury occurs after **over `1 hour`**. (Sec. VII)"},
      {q:"What does regular exercise do to the coronary circulation?", lvl:1, opts:["It dissolves established atherosclerotic plaques", "It lowers the critical stenosis threshold below seventy per cent", "It prevents any thrombus from forming on a plaque", "It opens up collaterals that protect the heart even at old age"], a:3, r:"Doc Roman: exercise opens up collaterals, which protect the heart even at old age. (Sec. VII)"},
      {q:"What does the left anterior descending artery supply?", lvl:1, opts:["The entire right ventricular free wall with the whole of the posterior septum", "The apex, anterior left ventricular wall and anterior two-thirds of the septum", "The lateral wall of the left ventricle except the apex", "The posterobasal wall of the left ventricle alone"], a:1, r:"Apex, anterior wall of the left ventricle, **anterior two-thirds** of the septum. {MK} (Sec. VIII)"},
      {q:"What does the right coronary artery supply in a right dominant circulation?", lvl:1, opts:["The anterior two-thirds of the interventricular septum and also the apex", "The lateral wall of the left ventricle except the apex", "The apex of the heart circumferentially", "The entire right ventricular free wall and the posterior third of the septum"], a:3, r:"Entire right ventricular free wall, posterobasal left ventricle, posterior third of the septum. {MK} (Sec. VIII)"},
      {q:"What does the left circumflex artery perfuse?", lvl:1, opts:["The whole of the right ventricular free wall", "The anterior wall of the left ventricle near the apex", "Only the lateral wall of the left ventricle, except the apex", "The posterior third of the interventricular septum in every patient"], a:2, r:"Only the **lateral wall of the left ventricle**, except the apex. {MK} (Sec. VIII)"},
      {q:"What proportion of infarcts involve the left anterior descending artery?", lvl:1, opts:["Thirty to forty per cent, the right coronary figure", "Fifteen to twenty per cent, the circumflex figure", "Over ninety per cent in every reported series", "Forty to fifty per cent of all infarcts"], a:3, r:"`40 to 50%`. (Sec. VIII)"},
      {q:"What proportion of infarcts involve the left circumflex artery?", lvl:1, opts:["Fifteen to twenty per cent of all infarcts", "Forty to fifty per cent, the figure for the LAD", "Thirty to forty per cent, the right coronary figure", "Over seventy per cent in autopsy series"], a:0, r:"`15 to 20%`. (Sec. VIII)"},
      {q:"What does the number in triple bypass refer to?", lvl:1, opts:["The number of separate infarctions the patient has had", "The number of stents placed in a single vessel", "The number of coronary vessels requiring bypass", "The number of hours the operation is expected to take"], a:2, r:"The coronary vessels requiring bypass, not the number of infarctions. (Sec. VIII)"},
      {q:"Which region of the heart is most susceptible to ischemia?", lvl:1, opts:["The subendocardial region of the ventricular wall", "The endocardium, being furthest from the arteries", "The epicardium, where the vessels run on the surface", "The interventricular septum in every patient"], a:0, r:"The **subendocardial region**. The endocardium itself is fed by diffusion from the chamber. {MK} (Sec. IX)"},
      {q:"Which infarct pattern is the more common type?", lvl:1, opts:["Subendocardial infarction", "Transmural infarction", "Multifocal microinfarction", "All three occur equally often"], a:1, r:"**Transmural infarction** is the more common type. (Sec. IX)"},
      {q:"How much of the wall does a subendocardial infarct involve?", lvl:1, opts:["The full thickness of the ventricular wall", "The inner one-third to one-half of the ventricular wall", "The outer one-third nearest the epicardial surface of the wall", "Multiple scattered areas throughout the wall"], a:1, r:"The **inner one-third to one-half** of the wall. (Sec. IX)"},
      {q:"Which systemic event can cause a subendocardial infarct?", lvl:1, opts:["Rupture of a lipid-rich plaque in the left anterior descending artery", "Embolization from a left atrial myxoma", "Spasm of a single epicardial coronary artery", "Prolonged, severe reduction in systemic blood pressure, such as shock"], a:3, r:"Prolonged severe hypotension, for example shock. (Sec. IX)"},
      {q:"Which drug is named as a cause of multifocal microinfarction?", lvl:1, opts:["Streptokinase given as a thrombolytic agent", "Cocaine, alongside ephedrine", "Nitroglycerin given sublingually for angina", "Aspirin taken as an antiplatelet agent"], a:1, r:"**Cocaine or ephedrine**. (Sec. IX)"},
      {q:"How old must an infarct be before it is usually seen on gross examination?", lvl:1, opts:["More than six weeks old", "More than sixty seconds old", "More than twelve hours old", "More than twenty minutes old"], a:2, r:"Infarcts under `12 hours` old are usually **not seen** grossly. (Sec. X)"},
      {q:"What highlights necrosis two to three hours after an infarct?", lvl:1, opts:["Masson trichrome stain for collagen", "Congo red stain for amyloid deposits", "Periodic acid Schiff stain for glycogen", "Triphenyltetrazolium chloride"], a:3, r:"**Triphenyltetrazolium chloride**. (Sec. X)"},
      {q:"What does an infarct look like at twelve to twenty-four hours?", lvl:1, opts:["A sharply defined yellow-tan and soft area surrounded by a hyperemic border", "A red-blue area of discoloration from congestion and extravasated blood", "A pale thinned fibrotic scar in the wall", "Entirely normal to the naked eye"], a:1, r:"Red-blue discoloration from congestion and extravasated blood. (Sec. X)"},
      {q:"What rims an infarct at three to seven days?", lvl:1, opts:["A dense collagenous scar fully formed by then", "A zone of densely packed polymorphonuclear leukocytes alone", "A rim of calcified material within the wall", "A hyperemic zone of highly vascularized granulation tissue"], a:3, r:"A **hyperemic zone** of early wound healing, that is granulation tissue. (Sec. X)"},
      {q:"Why does a fibrous scar burden the heart?", lvl:1, opts:["Because the fibrous scar contracts too forcefully at each systole", "Because the scar consumes more oxygen than muscle", "Because the scar conducts the impulse too quickly", "Because fibrous tissue does not contract while cardiac muscle does"], a:3, r:"**Fibrous tissue does not contract**, so the surviving myocardium must do the work. {MK} (Sec. X)"},
      {q:"When does coagulative necrosis become detectable?", lvl:1, opts:["Within the first sixty seconds of ischemia", "Only after three to seven days have passed", "At the end of the sixth week after infarction", "In the first six to twelve hours"], a:3, r:"In the first `6 to 12 hours`. (Sec. XI)"},
      {q:"Where are wavy fibers seen?", lvl:1, opts:["At the exact centre of the necrotic zone", "At the periphery or border of the infarct", "Throughout the entire ventricular wall", "Only in the surviving contralateral ventricle"], a:1, r:"At the **periphery of the infarct**. (Sec. XI)"},
      {q:"What is karyolysis?", lvl:1, opts:["Loss of the nucleus in a dying cell", "Fragmentation of the nucleus into pieces", "Shrinkage and condensation of the nucleus", "Duplication of the nucleus before division"], a:0, r:"**Loss of nuclei**, against karyorrhexis which is fragmentation, and pyknosis which is shrinkage. (Sec. XI)"},
      {q:"What happens to the cytoplasm of a necrotic cardiomyocyte?", lvl:1, opts:["Increased basophilia, producing deeply blue staining cells", "Complete clearing of all cytoplasmic contents", "Accumulation of brown hemosiderin granules", "Increased eosinophilia, producing more intensely pink cells"], a:3, r:"**Increased cytoplasmic eosinophilia**, with loss of details and striations. (Sec. XI)"},
      {q:"Does the absence of nuclear changes prove a cardiomyocyte is alive?", lvl:1, opts:["Yes, an intact nucleus always means a viable cell", "Yes, provided the sample is taken within one hour", "No, because all of the nuclear changes appear within sixty seconds", "No, irreversible injury may not yet show light-microscopic changes"], a:3, r:"During the **first few hours**, irreversible injury may not yet produce definitive changes. (Sec. XI)"},
      {q:"When is acute neutrophilic inflammation most prominent after an infarct?", lvl:1, opts:["One to three days after the infarction", "Three to seven days after the infarction", "Seven to ten days after the infarction", "At the end of the sixth week after infarction"], a:0, r:"**`1 to 3 days`**, with dense polymorphonuclear infiltration. (Sec. XI)"},
      {q:"When is the macrophage wave most pronounced?", lvl:1, opts:["One to three days after the infarction", "Three to seven days after the infarction", "Seven to ten days after the infarction", "Within the first six hours after the infarction"], a:1, r:"**`3 to 7 days`**, removing necrotic myocytes and neutrophil fragments. (Sec. XI)"},
      {q:"When is granulation tissue most prominent?", lvl:1, opts:["Seven to ten days after the infarction", "One to three days after the infarction", "Three to four hours after the infarction", "At the end of the sixth week after infarction"], a:0, r:"**`7 to 10 days`**, forming the provisional scaffolding for collagen. (Sec. XI)"},
      {q:"By when is scarring well advanced?", lvl:1, opts:["By the end of the first day", "By the end of the sixth week", "By the end of the first week", "Only after six months have passed"], a:1, r:"Well advanced by the end of the sixth week. (Sec. XI)"},
      {q:"What is the master equation of ischemia?", lvl:1, opts:["Oxygen supply is greater than oxygen demand", "Cardiac output equals peripheral resistance", "Blood pressure equals output times resistance", "Oxygen demand is greater than oxygen supply"], a:3, r:"Ischemia means oxygen demand exceeds oxygen supply. (Sec. XII)"},
      {q:"Which waste product accumulates dangerously in ischemia?", lvl:1, opts:["Lactic acid", "Hydroxyapatite crystals in the myocyte", "Wild-type transthyretin in the interstitium", "Hemosiderin within resident macrophages"], a:0, r:"Particularly **lactic acid**. (Sec. XII)"},
      {q:"When is consciousness lost after the heart stops?", lvl:1, opts:["At two to three minutes after the arrest", "At four to six minutes", "At ten to fifteen seconds", "At six to ten minutes"], a:2, r:"`10 to 15 seconds`, as the brain exhausts its oxygen reserves. (Sec. XII)"},
      {q:"When does permanent brain cell death begin after cardiac arrest?", lvl:1, opts:["At ten to fifteen seconds", "At two to three minutes", "Only beyond ten minutes", "At four to six minutes"], a:3, r:"**`4 to 6 minutes`**, with sharply rising risk of irreversible injury or coma. (Sec. XII)"},
      {q:"What happens beyond ten minutes of anoxia?", lvl:1, opts:["Survival without significant neurological deficit is rare", "Brain cells have only begun to experience their first stress", "Consciousness is lost for the first time", "Full recovery is still expected in most patients"], a:0, r:"Survival with significant deficits is rare, and prolonged anoxia leads to a vegetative state or death. (Sec. XII)"},
      {q:"Which agents are used for thrombolysis?", lvl:1, opts:["Streptokinase or tissue-type plasminogen activator", "Nitroglycerin given by the sublingual route", "Beta blockers given intravenously on arrival at hospital", "Aspirin and clopidogrel in combination"], a:0, r:"**Streptokinase** or **tissue-type plasminogen activator**. {MK} (Sec. XII)"},
      {q:"In what proportion of cases does thrombolysis re-establish patency?", lvl:1, opts:["Seventy per cent of cases", "Ninety per cent of cases", "Fifty per cent of cases", "Twenty-five per cent of cases"], a:0, r:"Re-establishes patency in `70%` of cases. (Sec. XII)"},
      {q:"What is the main limitation of thrombolytic therapy?", lvl:1, opts:["It has insignificant effects on the underlying plaque", "It cannot dissolve a thrombus once it has formed", "It can only be given more than six hours after onset", "It works only in patients who have no atherosclerosis at all"], a:0, r:"It removes the thrombus but has **insignificant effects on the underlying plaque**. (Sec. XII)"},
      {q:"Which is a factor in reperfusion injury?", lvl:1, opts:["Complete absence of any inflammatory cells", "Deposition of amyloid within the myocardium", "Loss of the whole collateral circulation supplying the infarcted territory", "Free radicals, alongside mitochondrial dysfunction and hypercontracture"], a:3, r:"Mitochondrial dysfunction, myocyte hypercontracture, **free radicals**, leukocyte aggregation, platelet and complement activation. (Sec. XII)"},
      {q:"How long must chest pain last to suggest myocardial infarction?", lvl:1, opts:["More than sixty seconds", "More than twenty-four hours", "More than two minutes", "More than thirty minutes"], a:3, r:"**Prolonged chest pain of over `30 minutes`**. (Sec. XIII)"},
      {q:"What proportion of myocardial infarctions are asymptomatic?", lvl:1, opts:["As many as seventy per cent", "Under one per cent in every series", "Exactly ten per cent of all cases", "As many as twenty-five per cent"], a:3, r:"**As many as `25%`**. (Sec. XIII)"},
      {q:"What does ST elevation indicate?", lvl:1, opts:["Subendocardial myocardial infarction", "Transmural myocardial infarction", "Unstable angina with a negative troponin", "Chronic ischemic heart disease"], a:1, r:"STEMI means transmural. (Sec. XIII)"},
      {q:"What does non-ST elevation infarction indicate?", lvl:1, opts:["Transmural myocardial infarction", "Complete occlusion of the coronary lumen", "Absence of any myocardial necrosis at all", "Subendocardial myocardial infarction"], a:3, r:"NSTEMI means subendocardial. (Sec. XIII)"},
      {q:"How long do biomarker levels take to rise after an infarct?", lvl:1, opts:["Approximately sixty seconds", "Approximately four to six hours", "Approximately two to three days afterwards", "Approximately seven to ten days"], a:1, r:"Approximately `4 to 6 hours`. (Sec. XIII)"},
      {q:"Does a single normal cardiac marker rule out myocardial infarction?", lvl:1, opts:["Yes, a single normal marker excludes an infarction completely", "Yes, provided the marker measured was troponin", "No, a single normal marker at presentation does not rule it out", "No, because markers rise within sixty seconds"], a:2, r:"A single normal cardiac marker at presentation does not rule out myocardial infarction. (Sec. XIII)"},
      {q:"Why are cardiac enzymes not markers of ischemia?", lvl:1, opts:["Because they are destroyed by the ischemic process", "Because they are cleared from the blood far too quickly", "Because they are found only in skeletal muscle", "Because they are released only if there is cell death"], a:3, r:"Enzymes are released **only if there is cell death**, so they mark infarction. (Sec. XIII)"},
      {q:"Which is the earliest cardiac marker to become abnormal?", lvl:1, opts:["Troponin I measured in the serum", "CK-MB released from cardiac muscle", "Myoglobin", "Aspartate aminotransferase"], a:2, r:"**Myoglobin** is the earliest marker to become abnormal. (Sec. XIII)"},
      {q:"What limits the usefulness of a single myoglobin value?", lvl:1, opts:["Myoglobin is never raised in myocardial infarction", "Levels differ significantly between individuals, so rising values are more specific", "Myoglobin is found only within the brain", "Myoglobin cannot be measured reliably in any routine hospital laboratory setting"], a:1, r:"Increasing levels are more specific than a single high value, and skeletal muscle injury also raises it. (Sec. XIII)"},
      {q:"Which creatine kinase fraction is used for the heart?", lvl:1, opts:["CK-MB", "CK-MM, which predominates in skeletal muscle", "CK-BB, which predominates in the brain", "Total creatine kinase with no fractionation"], a:0, r:"**CK-MB** is used for the heart. (Sec. XIII)"},
      {q:"How stable is creatine kinase?", lvl:1, opts:["Completely stable at room temperature for an indefinite period", "Not stable at room temperature, though stable frozen for months", "Stable only in the presence of added anticoagulant", "Unstable even when frozen for a few hours"], a:1, r:"**Not stable at room temperature**, stable when frozen for months. (Sec. XIII)"},
      {q:"When does troponin begin to rise after an infarct?", lvl:1, opts:["Within sixty seconds of the occlusion", "Two to four hours after the infarction", "Twenty-four to forty-eight hours afterwards", "Seven to ten days after the infarction"], a:1, r:"Begins to rise `2 to 4 hours` after infarction. (Sec. XIII)"},
      {q:"When does troponin T reach full sensitivity?", lvl:1, opts:["By two hours after infarction", "By eight hours after infarction", "By forty-eight hours after infarction", "By ten days after infarction"], a:1, r:"Troponin T reaches `100%` sensitivity by `8 hours`. (Sec. XIII)"},
      {q:"When do troponin values peak?", lvl:1, opts:["At two to four hours after infarction", "At twenty-four to forty-eight hours", "At seven to ten days after infarction", "At six weeks after infarction"], a:1, r:"Peak at `24 to 48 hours`, then gradually decline. (Sec. XIII)"},
      {q:"For how long does troponin remain positive?", lvl:1, opts:["For an average of seven to ten days", "For an average of two to four hours", "For an average of six weeks after infarction", "For the remainder of the patient's life"], a:0, r:"Remains positive for an average of `7 to 10 days`. (Sec. XIII)"},
      {q:"Which tissue is almost pure CK-MM?", lvl:1, opts:["Skeletal muscle", "Brain, which is almost pure CK-BB", "Cardiac muscle, which carries the MB fraction", "Prostate, which is almost pure CK-BB"], a:0, r:"Skeletal muscle is `99 to 100%` CK-MM. (Sec. XIII)"},
      {q:"What proportion of cardiac muscle creatine kinase is CK-MB?", lvl:1, opts:["Eighty-five to ninety per cent", "Zero per cent in healthy myocardium", "Ninety-seven to ninety-eight per cent", "Ten to fifteen per cent"], a:3, r:"Cardiac muscle carries `10 to 15%` CK-MB. (Sec. XIII)"},
      {q:"What is the golden hour?", lvl:1, opts:["The first sixty minutes following arrival at the hospital", "The first sixty minutes after onset of ischemic symptoms", "The first hour after a thrombolytic agent is given", "The hour before the onset of any chest pain"], a:1, r:"The first `60 minutes` after the onset of ischemic symptoms. (Sec. XIV)"},
      {q:"What is the target door-to-balloon time?", lvl:1, opts:["Within thirty minutes of hospital arrival", "Within ninety minutes of hospital arrival", "Within six hours of symptom onset", "Within twenty-four hours of first medical contact"], a:1, r:"Within `90 minutes` of hospital arrival. (Sec. XIV)"},
      {q:"What is the target door-to-needle time for fibrinolytic therapy?", lvl:1, opts:["Within ninety minutes of hospital arrival", "Within thirty minutes of hospital arrival", "Within sixty minutes of symptom onset", "Within twelve hours of symptom onset"], a:1, r:"Within `30 minutes` of hospital arrival. (Sec. XIV)"},
      {q:"Which is the preferred reperfusion strategy?", lvl:1, opts:["Fibrinolytic therapy given at the bedside", "Immediate coronary artery bypass grafting", "Oxygen supplementation given with nitrates alone", "Primary percutaneous coronary intervention"], a:3, r:"**Primary percutaneous coronary intervention** is preferred. (Sec. XIV)"},
      {q:"Which is a new test for myocardial infarction under investigation?", lvl:1, opts:["Aspartate aminotransferase measured serially", "Lactate dehydrogenase isoenzyme ratios", "Total creatine kinase without fractionation", "Glycogen phosphorylase BB isoenzymes"], a:3, r:"P-selectin, fibrin monomers, thrombus precursor proteins, **glycogen phosphorylase BB** and fatty acid-binding protein. (Sec. XIV)"},
      {q:"Which is part of the recommended initial therapy?", lvl:1, opts:["Beta blockers, alongside oxygen, nitrates and antiplatelet agents", "Immediate surgical replacement of the diseased cardiac valve", "Long-term penicillin prophylaxis", "Chelation therapy for iron overload"], a:0, r:"Oxygen, nitrates, antiplatelet agents, anticoagulants, **beta blockers**, prompt reperfusion and arrhythmia monitoring. (Sec. XIV)"},
      {q:"Which complication of infarction causes the mitral valve to leak?", lvl:1, opts:["Papillary muscle dysfunction", "Right ventricular infarction", "Pericarditis of the overlying sac", "Ventricular aneurysm of the healed scar"], a:0, r:"**Papillary muscle dysfunction**. (Sec. XV)"},
      {q:"Which complication is a bulging of the healed scar?", lvl:1, opts:["Ventricular aneurysm", "Myocardial rupture into the pericardium", "Mural thrombus over the akinetic wall", "Chamber dilatation of the whole ventricle"], a:0, r:"**Ventricular aneurysm**. (Sec. XV)"},
      {q:"Which arrhythmia is named as caused by ischemia?", lvl:1, opts:["Rupture of the ventricular septum after a transmural infarct", "Pericardial friction rub heard on auscultation", "Carotid bruit heard over the neck vessels", "Atrial fibrillation, alongside sick sinus syndrome and heart block"], a:3, r:"Sick sinus syndrome, atrial fibrillation and heart block. (Sec. XV)"},
      {q:"Which are the most important primary abnormalities predisposing to arrhythmias?", lvl:1, opts:["Atherosclerotic plaques within the epicardial coronary arteries", "Channelopathies, caused by gene mutations for channel function", "Amyloid deposits within the conduction tissue", "Calcification of the mitral and aortic annuli"], a:1, r:"**Channelopathies**, from gene mutations for channel function. (Sec. XV)"},
      {q:"What are the microscopic findings of chronic ischemic heart disease?", lvl:1, opts:["Dense polymorphonuclear infiltration mixed with abundant necrotic cellular debris", "Hyaline eosinophilic deposits staining with Congo red", "Diffuse myocardial atrophy, subendocardial vacuolization and interstitial fibrosis", "Onion skin thickening of the arteriolar walls"], a:2, r:"Diffuse myocardial atrophy, subendocardial vacuolization, diffuse interstitial fibrosis. (Sec. XV)"},
      {q:"Within what interval does sudden cardiac death occur after symptom onset?", lvl:1, opts:["Within sixty seconds in every reported case", "Within two to three days of the first episode of chest pain", "Within one to twenty-four hours, or without any symptoms", "Within six weeks of a preceding infarction"], a:2, r:"Without symptoms, or within `1 to 24 hours` of symptom onset. (Sec. XV)"},
      {q:"What is the ultimate mechanism of sudden cardiac death?", lvl:1, opts:["Rupture of the free wall into the pericardium", "Almost always a lethal arrhythmia", "Progressive congestive heart failure over hours", "Massive systemic embolization from a thrombus"], a:1, r:"**Almost always a lethal arrhythmia.** (Sec. XV)"},
      {q:"What is the leading cause of sudden cardiac death?", lvl:1, opts:["Coronary artery disease", "Myocarditis of viral origin", "Mitral valve prolapse in young women", "Pulmonary hypertension with cor pulmonale"], a:0, r:"**Coronary artery disease**, typically with severe fixed critical stenoses. (Sec. XV)"},
      {q:"What are the minimal criteria for systemic hypertensive heart disease?", lvl:1, opts:["Right ventricular hypertrophy together with a history of chronic lung disease", "Left ventricular hypertrophy, usually concentric, and a history of hypertension", "Biatrial dilation with normal-sized ventricles", "Concentric hypertrophy alone with no history required"], a:1, r:"Left ventricular hypertrophy, usually concentric, plus a **history of hypertension**. {MK} (Sec. XVI)"},
      {q:"What is cardiac hypertrophy a response to?", lvl:1, opts:["Volume overload arising from a regurgitant valve", "Direct toxic injury from alcohol", "Immune complex deposition in the wall", "Pressure overload, as an adaptive response"], a:3, r:"An **adaptive response to pressure overload**. (Sec. XVI)"},
      {q:"Why does the thickened left ventricle become ischemic?", lvl:1, opts:["Because the coronary ostia gradually become occluded by calcium", "Because the chamber enlarges beyond its blood supply", "Because the blood supply cannot reach through the thickened wall", "Because the myocytes consume less oxygen than before"], a:2, r:"The blood supply cannot go up the thickened wall, leading to infarction. {MK} (Sec. XVI)"},
      {q:"What happens to the chamber in concentric hypertrophy?", lvl:1, opts:["The ventricular chamber becomes smaller", "The ventricular chamber dilates markedly", "The chamber size is entirely unchanged", "Both atria dilate while the ventricle shrinks"], a:0, r:"The **ventricular chamber becomes smaller**. (Sec. XVI)"},
      {q:"What diastolic pressure usually defines hypertension?", lvl:1, opts:["Over ninety millimetres of mercury", "Over one hundred and forty millimetres of mercury", "Over one hundred and twenty millimetres of mercury", "Over eighty-five millimetres of mercury"], a:0, r:"Diastolic over `90 mmHg`, systolic over `140 mmHg`. (Sec. XVII)"},
      {q:"What is normal blood pressure in the trans table?", lvl:1, opts:["130 to 139 over 85 to 89, which is high normal", "Under 130 systolic and under 85 diastolic", "140 to 159 over 90 to 99, which is stage 1", "Under 120 systolic and under 80 diastolic"], a:1, r:"Normal is under 130 over under 85. (Sec. XVII)"},
      {q:"What defines stage 2 hypertension in the table?", lvl:1, opts:["140 to 159 systolic over 90 to 99 diastolic", "180 to 209 systolic over 110 to 119 diastolic", "Over 210 systolic over over 120 diastolic", "160 to 179 systolic over 100 to 109 diastolic"], a:3, r:"Stage 2 is 160 to 179 over 100 to 109. (Sec. XVII)"},
      {q:"What defines stage 4 hypertension in the table?", lvl:1, opts:["180 to 209 systolic over 110 to 119 diastolic", "160 to 179 systolic over 100 to 109 diastolic", "Over 210 systolic over over 120 diastolic", "130 to 139 systolic over 85 to 89 diastolic"], a:2, r:"Stage 4 is over 210 over over 120. (Sec. XVII)"},
      {q:"What happens in hypertensive encephalopathy?", lvl:1, opts:["The brain loses consciousness within the first fifteen seconds", "Amyloid is deposited in the cerebral arterioles", "Blood vessels can rupture in the brain from the increased pressure", "Onion skin thickening occurs in the renal arterioles"], a:2, r:"Blood vessels can **rupture in the brain** because of the increased pressure. (Sec. XVII)"},
      {q:"What share of hypertension is essential hypertension?", lvl:1, opts:["Ten to fifteen per cent of cases", "Ninety to ninety-five per cent of cases", "Fifty per cent of cases in most series", "Under one per cent in any population"], a:1, r:"`90 to 95%` of cases. (Sec. XVII)"},
      {q:"Which is a named category of secondary hypertension?", lvl:1, opts:["Essential, which accounts for most cases", "Accelerated hypertension, which may kill within two years", "Renal, alongside endocrine, cardiovascular and neurologic", "Idiopathic, with no identifiable cause"], a:2, r:"Renal, endocrine, cardiovascular and neurologic. (Sec. XVII)"},
      {q:"What diastolic pressure usually accompanies malignant hypertension?", lvl:1, opts:["Over ninety millimetres of mercury", "Over eighty-five millimetres of mercury", "Over one hundred and twenty millimetres of mercury", "Over one hundred millimetres of mercury"], a:2, r:"Usually with diastolic pressure **over `120 mmHg`**. (Sec. XVII)"},
      {q:"What may untreated malignant hypertension lead to?", lvl:1, opts:["Complete spontaneous resolution within months", "Conversion into essential hypertension", "Death within one or two years", "Immediate rupture of the aortic root"], a:2, r:"**Death within one or two years**, with renal failure and retinal hemorrhages. (Sec. XVII)"},
      {q:"Blood pressure is the balance between which two quantities?", lvl:1, opts:["Blood volume and renal sodium excretion", "Systolic pressure and diastolic pressure", "Cardiac output and peripheral resistance", "Renin activity and angiotensin II level"], a:2, r:"**Cardiac output and peripheral resistance**. (Sec. XVII)"},
      {q:"What does renin do?", lvl:1, opts:["It converts angiotensin I into angiotensin II", "It directly constricts the peripheral arterioles", "It transforms angiotensinogen into angiotensin I", "It inhibits sodium reabsorption in the tubule"], a:2, r:"Renin transforms angiotensinogen to angiotensin I. (Sec. XVIII)"},
      {q:"What converts angiotensin I into angiotensin II?", lvl:1, opts:["Renin released from the kidney", "Angiotensin-converting enzyme", "Aldosterone from the adrenal cortex", "Atrial natriuretic peptide from the atrium"], a:1, r:"**Angiotensin-converting enzyme**. (Sec. XVIII)"},
      {q:"How does angiotensin II raise blood pressure?", lvl:1, opts:["By increasing both peripheral resistance and blood volume", "By increasing peripheral resistance alone", "By increasing blood volume alone", "By slowing the heart rate and raising stroke volume"], a:0, r:"By increasing **both peripheral resistance and blood volume**. (Sec. XVIII)"},
      {q:"Which is a renal vasodepressor substance named in the trans?", lvl:1, opts:["Angiotensin II produced within the capillary bed of the lung", "Nitric oxide, alongside prostaglandins and platelet activating factor", "Renin released from the juxtaglomerular cells", "Thromboxane A2 from activated platelets"], a:1, r:"Prostaglandins, the kallikrein-kinin system, platelet activating factor and **nitric oxide**. (Sec. XVIII)"},
      {q:"What do GFR-independent natriuretic factors do?", lvl:1, opts:["Promote sodium reabsorption and cause vasoconstriction", "Convert angiotensinogen into angiotensin I", "Raise the glomerular filtration rate directly", "Inhibit sodium reabsorption and cause vasodilation"], a:3, r:"They **inhibit sodium reabsorption and cause vasodilation**. (Sec. XVIII)"},
      {q:"How are the genetic factors in essential hypertension described?", lvl:1, opts:["A single dominant gene with complete penetrance", "An X-linked recessive defect affecting males", "A mitochondrial defect passed from the mother", "More likely polygenic than a single gene defect"], a:3, r:"**More likely polygenic** rather than a single gene defect. (Sec. XVIII)"},
      {q:"Which environmental factor in essential hypertension is named?", lvl:1, opts:["Heavy consumption of salt, alongside stress, obesity and smoking", "Chronic infection with a group A streptococcus", "Repeated blood transfusion leading to systemic iron overload", "Exposure to therapeutic chest radiation"], a:0, r:"Stress, obesity, smoking, physical inactivity and heavy salt consumption. (Sec. XVIII)"},
      {q:"In renal sodium retention, what follows the rise in fluid volume and cardiac output?", lvl:1, opts:["An immediate fall in systemic blood pressure", "Dilation of the peripheral arterioles throughout the whole body", "Peripheral vasoconstriction by autoregulation, raising resistance", "Increased renal excretion of sodium and water"], a:2, r:"**Peripheral vasoconstriction by autoregulation**, then increased peripheral resistance. (Sec. XVIII)"},
      {q:"In the second proposed mechanism, what is the primary cause?", lvl:1, opts:["Reduced renal excretion of sodium", "Excessive secretion of renin by the kidney", "A fall in the glomerular filtration rate", "Increased peripheral resistance"], a:3, r:"Increased peripheral resistance is the primary cause, possibly from a genetic defect. (Sec. XVIII)"},
      {q:"How is hyaline arteriolosclerosis described?", lvl:1, opts:["Onion skin concentric laminated thickening of the arteriolar wall", "Homogeneous pink hyaline thickening with loss of structural details", "Heaped calcified masses on the vessel surface", "Fibrinoid necrosis of the whole arteriolar wall"], a:1, r:"**Homogeneous pink hyaline thickening**, with loss of structural detail. (Sec. XIX)"},
      {q:"What is hyaline arteriolosclerosis thought to reflect?", lvl:1, opts:["Leakage of plasma components and increased matrix production by smooth muscle", "Proliferation of endothelial cells inward across the whole arteriolar lumen", "Deposition of hydroxyapatite within the media", "Infiltration by lymphocytes and plasma cells"], a:0, r:"Leakage of plasma components across the endothelium and increased matrix production. (Sec. XIX)"},
      {q:"Which condition has hyaline arteriolosclerosis as its major morphologic characteristic?", lvl:1, opts:["Malignant hypertension with papilledema", "Chronic cor pulmonale of the right ventricle", "Constrictive pericarditis after tuberculosis", "Benign nephrosclerosis"], a:3, r:"The major morphologic characteristic of **benign nephrosclerosis**. (Sec. XIX)"},
      {q:"How is hyperplastic arteriolosclerosis described?", lvl:1, opts:["Homogeneous pink hyaline thickening with loss of detail", "Onion skin, concentric, laminated thickening of arteriolar walls", "Fatty streaks within the intima of the arteriole", "Amyloid deposition within the vessel media"], a:1, r:"**Onion skin**, concentric, laminated thickening. (Sec. XIX)"},
      {q:"Which hypertension goes with hyperplastic arteriolosclerosis?", lvl:1, opts:["Malignant hypertension", "Benign long-standing hypertension", "High normal blood pressure", "Secondary hypertension of endocrine origin"], a:0, r:"**Malignant hypertension**, related to more acute or severe elevations. (Sec. XIX)"},
      {q:"Where is the primary problem in cor pulmonale?", lvl:1, opts:["In the left ventricle and its outflow", "In the mitral valve and its supports", "In the pericardial sac surrounding the heart", "In the lungs, not the heart"], a:3, r:"The primary problem is **in the lungs**, so the cardiac disease is secondary. (Sec. XX)"},
      {q:"What is acute cor pulmonale?", lvl:1, opts:["Right ventricular dilatation after massive pulmonary embolism", "Right ventricular hypertrophy from chronic pulmonary obstruction", "Left ventricular hypertrophy from systemic hypertension", "Biatrial dilation with normal-sized ventricles"], a:0, r:"**Right ventricular dilatation after massive pulmonary embolism**. (Sec. XX)"},
      {q:"What is chronic cor pulmonale?", lvl:1, opts:["Right ventricular dilatation after a massive embolism", "Right ventricular hypertrophy owing to obstruction of pulmonary arteries", "Concentric left ventricular hypertrophy from hypertension", "Fibrous encasement of the whole heart, limiting its diastolic filling"], a:1, r:"**Right ventricular hypertrophy** owing to obstruction of pulmonary arteries. (Sec. XX)"},
      {q:"How much fluid is normally in the pericardial sac?", lvl:1, opts:["Three hundred to five hundred millilitres", "One to five millilitres only", "None at all under normal circumstances", "Thirty to fifty millilitres"], a:3, r:"`30 to 50 mL`, allowing contraction and offering lubrication. (Sec. XXI)"},
      {q:"What determines the consequences of pericardial fluid accumulation?", lvl:1, opts:["The colour and the protein content of the fluid", "The patient's age and sex alone", "The speed of accumulation and the amount of fluid", "The presence or absence of a friction rub"], a:2, r:"The **speed of accumulation** and the **amount of fluid**. (Sec. XXI)"},
      {q:"Which structures are compressed, restricting cardiac filling?", lvl:1, opts:["The thin-walled atria and the vena cava", "The thick-walled left ventricle alone", "The aortic root and the coronary ostia", "The pulmonary veins within the lung"], a:0, r:"The **thin-walled atria and vena cava**. (Sec. XXI)"},
      {q:"What usually causes cardiac tamponade?", lvl:1, opts:["A slowly accumulating serous effusion within the pericardial sac", "Fibrous thickening of the serosal membranes", "Hemopericardium, that is blood within the pericardial cavity", "Onion skin thickening of the arterioles"], a:2, r:"**Hemopericardium** is what usually causes cardiac tamponade. (Sec. XXI)"},
      {q:"When does post-infarction pericarditis typically appear?", lvl:1, opts:["Within the first hour after infarction", "Six weeks after the infarction has healed", "Only after a second infarction has occurred", "Two to three days after infarction"], a:3, r:"Typically `2 to 3 days` after infarction, resolving over the next few days. {BK} (Sec. XXII)"},
      {q:"What causes Dressler syndrome?", lvl:1, opts:["Direct bacterial seeding of the pericardial sac", "Spread of necrosis from a transmural infarct", "Antibodies developing against injured myocardium", "Accumulation of blood in the pericardial cavity"], a:2, r:"**Antibodies against injured myocardium**, developing weeks later. {BK} (Sec. XXII)"},
      {q:"Which type of pericarditis is usually viral or autoimmune?", lvl:1, opts:["Purulent or suppurative pericarditis", "Serous pericarditis, and also fibrinous or serofibrinous", "Hemorrhagic pericarditis secondary to a disseminated malignancy", "Caseous pericarditis from tuberculosis"], a:1, r:"**Serous** and fibrinous or serofibrinous are usually viral or autoimmune. (Sec. XXII)"},
      {q:"Which type of pericarditis is caused by bacteria?", lvl:1, opts:["Serous pericarditis of autoimmune origin", "Hemorrhagic pericarditis from malignancy", "Caseous pericarditis from tuberculosis", "Purulent or suppurative pericarditis"], a:3, r:"**Purulent or suppurative** pericarditis. (Sec. XXII)"},
      {q:"Which type of pericarditis is usually secondary to cancer?", lvl:1, opts:["Serous pericarditis of viral origin", "Hemorrhagic pericarditis", "Purulent pericarditis from bacteria", "Caseous pericarditis from tuberculosis"], a:1, r:"**Hemorrhagic** pericarditis is usually secondary to cancer. (Sec. XXII)"},
      {q:"Which type of pericarditis is caused by tuberculosis?", lvl:1, opts:["Serous pericarditis of autoimmune origin", "Fibrinous pericarditis after an infarction", "Purulent pericarditis of bacterial origin", "Caseous pericarditis"], a:3, r:"**Caseous** pericarditis, and fungal infection can evoke a similar pattern. (Sec. XXII)"},
      {q:"Which is a named cause of serous pericarditis?", lvl:1, opts:["Staphylococcus aureus seeded into the sac from the bloodstream", "Tuberculosis spreading from the mediastinum", "Uremia, alongside rheumatic fever, lupus, scleroderma and tumors", "Metastatic adenocarcinoma of the breast"], a:2, r:"Rheumatic fever, lupus, scleroderma, tumors and **uremia**. (Sec. XXIII)"},
      {q:"Which is the most frequent type of pericarditis?", lvl:1, opts:["Serous pericarditis of viral origin", "Fibrinous and serofibrinous pericarditis", "Purulent or suppurative pericarditis", "Caseous pericarditis from tuberculosis"], a:1, r:"**Fibrinous and serofibrinous** is the most frequent type. (Sec. XXIII)"},
      {q:"What is heard on auscultation in fibrinous pericarditis?", lvl:1, opts:["A pericardial friction rub", "A harsh systolic ejection murmur", "A continuous machinery-like murmur", "A mid-systolic click without a murmur"], a:0, r:"A **pericardial friction rub**. (Sec. XXIII)"},
      {q:"How do organisms reach the pericardial cavity in suppurative pericarditis?", lvl:1, opts:["By direct extension, hematogenous seeding, lymphatics or direct introduction", "Only by direct extension from an adjacent lung abscess", "Only through the coronary circulation from an infected valvular vegetation", "Only by inoculation at the time of cardiac surgery"], a:0, r:"Direct extension, seeding from the blood, lymphatic extension or direct introduction. (Sec. XXIII)"},
      {q:"What is the usual outcome of purulent pericarditis?", lvl:1, opts:["Organization, producing constrictive pericarditis", "Complete resolution leaving no residual scarring at all", "Conversion into a serous effusion over weeks", "Rupture of the sac into the pleural cavity"], a:0, r:"**Organization is the usual outcome**, producing constrictive pericarditis. (Sec. XXIII)"},
      {q:"What is soldier's plaque?", lvl:1, opts:["Fibrous thickening of the serosal membranes", "Complete obliteration of the pericardial sac", "A dense fibrocalcific scar encasing the heart", "Adherence of the sac to surrounding structures"], a:0, r:"**Fibrous thickening of the serosal membranes**. (Sec. XXIV)"},
      {q:"What is adhesive pericarditis?", lvl:1, opts:["Complete obliteration of the pericardial sac by a thick fibrous wall", "Fibrous thickening of the serosal membranes only", "Adherence of the pericardial sac to the surrounding mediastinal structures", "Encasement of the heart in a fibrocalcific scar"], a:0, r:"**Complete obliteration of the pericardial sac**, converting it into a thick fibrous wall. (Sec. XXIV)"},
      {q:"What follows a suppurative or caseous pericarditis, cardiac surgery or irradiation?", lvl:1, opts:["Adhesive mediastinopericarditis", "Serous pericarditis of autoimmune origin", "Hemopericardium with cardiac tamponade", "Acute fibrinous pericarditis of the first days"], a:0, r:"**Adhesive mediastinopericarditis**. (Sec. XXIV)"},
      {q:"What physical sign goes with adhesive mediastinopericarditis?", lvl:1, opts:["A continuous machinery-like murmur heard over the apex", "Rib notching seen on the chest radiograph", "Systolic retraction of the rib cage and diaphragm", "Pulsus paradoxus during quiet inspiration"], a:2, r:"Systolic retraction of the rib cage and diaphragm, with cardiac hypertrophy and dilation. (Sec. XXIV)"},
      {q:"How thick is the scar in constrictive pericarditis?", lvl:1, opts:["Often five to ten centimetres thick", "Under one millimetre in every specimen", "Often half a centimetre to one centimetre thick", "It is not thickened at all, but is merely adherent"], a:2, r:"Often `0.5 to 1.0 cm` thick, limiting diastolic expansion. (Sec. XXIV)"},
      {q:"Which syndrome is named alongside subcutaneous nodules and vasculitis in rheumatoid heart disease?", lvl:1, opts:["Carney syndrome with familial myxoma", "Naxos syndrome with palmar hyperkeratosis", "Felty syndrome", "Dressler syndrome after infarction"], a:2, r:"**Felty syndrome**. (Sec. XXIV)"},
      {q:"What kind of pericarditis does rheumatoid disease cause?", lvl:1, opts:["Purulent pericarditis with creamy pus", "Caseous pericarditis resembling tuberculosis", "Hemorrhagic pericarditis from bleeding", "Fibrinous pericarditis"], a:3, r:"A **fibrinous pericarditis**, which may also involve myocardium, endocardium, valves and aortic root. (Sec. XXIV)"},
      {q:"Which is more common, primary or metastatic cardiac tumors?", lvl:1, opts:["Metastatic tumors are more common than primary ones", "Primary tumors are far more common than metastatic deposits", "They occur with exactly equal frequency", "Neither occurs in the heart at any age"], a:0, r:"**Metastatic tumors are more common.** Primary tumors are rare, and most are benign. {BK} (Sec. XXV)"},
      {q:"Which is the most common primary tumor of the adult heart?", lvl:1, opts:["Fibroma of the ventricular wall", "Lipoma of the atrial septum", "Myxoma", "Angiosarcoma of the right atrium"], a:2, r:"**Myxoma**, roughly `90%` atrial. {BK} (Sec. XXV)"},
      {q:"Which is the most common primary malignant tumor of the heart?", lvl:1, opts:["Angiosarcoma", "Myxoma arising at the fossa ovalis", "Rhabdomyoma of the pediatric ventricle", "Papillary fibroelastoma of a valve"], a:0, r:"**Angiosarcoma**. {BK} (Sec. XXV)"},
      {q:"Where is the favored site of a cardiac myxoma?", lvl:1, opts:["The region of the fossa ovalis", "The apex of the left ventricle", "The free edge of the aortic cusp", "The right ventricular free wall"], a:0, r:"The **region of the fossa ovalis**. (Sec. XXV)"},
      {q:"What size range do myxomas cover?", lvl:1, opts:["From one to five millimetres only", "From ten to twenty centimetres in every reported case", "From under one centimetre to ten centimetres", "Under one millimetre in every case"], a:2, r:"Range from under `1 cm` to `10 cm`, with a gelatinous appearance. (Sec. XXV)"},
      {q:"Which cytokine causes the constitutional symptoms of myxoma?", lvl:1, opts:["Interleukin 6", "Tumor necrosis factor alpha", "Interferon gamma from T cells", "Transforming growth factor beta"], a:0, r:"**Interleukin 6**, giving fever and malaise. (Sec. XXV)"},
      {q:"What is the familial form of cardiac myxoma called?", lvl:1, opts:["Naxos syndrome with hyperkeratosis", "Felty syndrome with splenomegaly", "Carney syndrome", "Dressler syndrome after infarction"], a:2, r:"**Carney syndrome**. (Sec. XXV)"},
      {q:"Which is a direct cardiac consequence of a non-cardiac tumor?", lvl:1, opts:["Nonbacterial thrombotic endocarditis", "Carcinoid heart disease of the right valves", "Pericardial and myocardial metastases", "Pheochromocytoma-associated heart disease"], a:2, r:"Direct consequences are metastases, large vessel obstruction and pulmonary tumor emboli. (Sec. XXVI)"},
      {q:"Which is an indirect cardiac consequence of a non-cardiac tumor?", lvl:1, opts:["Pericardial metastasis from a lung carcinoma", "Obstruction of the superior vena cava", "Nonbacterial thrombotic endocarditis", "Pulmonary tumor emboli in the lung vessels"], a:2, r:"Indirect consequences are nonbacterial thrombotic endocarditis, carcinoid heart disease, pheochromocytoma-associated heart disease and myeloma-associated symptoms. (Sec. XXVI)"},
      {q:"Which primary tumors of the heart are named as metastasizing to it most often?", lvl:1, opts:["Carcinoma of the lungs and breast, melanomas, leukemias and lymphomas", "Carcinoma of the prostate and the thyroid gland alone", "Primary bone sarcomas and brain gliomas only", "Renal cell carcinoma and hepatocellular carcinoma only"], a:0, r:"Lung and breast carcinoma, **melanomas, leukemias and lymphomas**. (Sec. XXVI)"}
    ]},
    {key:"exam2", label:"Application and Analysis", items:[
      {q:"A patient with severe anemia has entirely normal coronary arteries but complains of chest pain on exertion. Which term best describes the myocardial state?", lvl:3, opts:["Ischemia without hypoxia, since flow is reduced but oxygen content is high", "Infarction, since irreversible necrosis has certainly occurred already", "Neither, because chest pain requires a fixed coronary stenosis", "Hypoxia without ischemia, since flow is preserved but oxygenation is low"], a:3, r:"Hypoxia does not always result from ischemia. Anemia lowers oxygen content with flow preserved. (Sec. I)"},
      {q:"A plaque narrows a coronary lumen by 55% and the patient has never had angina, yet presents with a transmural infarct. Why?", lvl:3, opts:["A 55% plaque cannot cause an infarct, so another mechanism must be found", "Only plaques over 90% stenosis are capable of forming a thrombus", "The infarct must have been caused by prolonged systemic hypotension", "Moderately stenotic lipid-rich plaques are the most dangerous because they rupture"], a:3, r:"The most dangerous lesions are moderately stenotic and lipid-rich, insufficient alone to cause stable angina. (Sec. IV)"},
      {q:"A man wakes at 7 AM with crushing chest pain. Which mechanism best explains the timing?", lvl:3, opts:["Adrenergic stimulation on awakening raises pressure and platelet reactivity", "Vagal tone peaks on awakening and slows the coronary circulation", "Cardiac markers are only released during the early morning hours", "Plaque composition changes chemically during the night"], a:0, r:"Peak incidence is 6 AM to 12 noon, from adrenergic stimulation on awakening. (Sec. IV)"},
      {q:"Chest pain at rest, unrelated to exertion, fully relieved by nitroglycerin, with transient ST elevation and angiographically normal vessels. Which diagnosis fits?", lvl:3, opts:["Prinzmetal variant angina caused by coronary artery spasm", "Stable angina from a fixed stenosis of over seventy per cent", "Unstable angina from rupture of a lipid-rich atheroma", "Completed transmural myocardial infarction of the anterior wall"], a:0, r:"Prinzmetal angina occurs at rest, is caused by spasm and is unrelated to activity. (Sec. V)"},
      {q:"Angina episodes have become more frequent, longer and are now occurring at rest. What does this pattern signify?", lvl:3, opts:["Stable angina that has simply been poorly controlled by medication", "Prinzmetal angina developing in a previously healthy vessel", "Unstable angina, a harbinger of myocardial infarction", "Chronic ischemic heart disease with diffuse interstitial fibrosis"], a:2, r:"Crescendo pattern with pain at rest is unstable angina, portending complete occlusion. (Sec. V)"},
      {q:"A coronary artery is occluded and reopened at 15 minutes. What is the expected outcome for myocyte viability?", lvl:3, opts:["Irreversible necrosis is already complete throughout the whole territory", "Only the epicardial half of the wall survives the insult", "Cell viability is preserved, because irreversible injury needs 20 to 30 minutes", "Viability is lost but function recovers completely within the hour"], a:2, r:"Irreversible damage requires 20 to 30 minutes or longer, so flow restored under 20 minutes preserves viability. (Sec. VII)"},
      {q:"An infarct affects the apex, the anterior wall and the anterior two-thirds of the septum. Which artery was occluded?", lvl:3, opts:["Left circumflex, which supplies the lateral wall", "Left anterior descending", "Right coronary, which supplies the posterior third of the septum", "Left main, which would involve the entire left ventricle"], a:1, r:"That is the LAD territory, involved in 40 to 50% of infarcts. (Sec. VIII)"},
      {q:"An infarct involves the right ventricular free wall and the posterior third of the septum. Which artery was occluded?", lvl:3, opts:["Left anterior descending, which feeds the anterior septum", "Left circumflex, which feeds only the lateral wall", "Right coronary artery", "A small intramural penetrating branch affected by vasculitis"], a:2, r:"That is the right coronary territory, involved in 30 to 40% of infarcts. (Sec. VIII)"},
      {q:"A patient in prolonged hemorrhagic shock develops a circumferential band of necrosis in the inner third of the left ventricle. Which pattern is this?", lvl:3, opts:["Transmural infarction from a single epicardial occlusion", "Multifocal microinfarction from small vessel disease", "Chronic ischemic heart disease with subendocardial vacuolization", "Subendocardial infarction from global hypoperfusion"], a:3, r:"Prolonged severe hypotension gives a circumferential subendocardial infarct. (Sec. IX)"},
      {q:"A young man dies after cocaine use and the heart shows scattered tiny areas of necrosis without a large infarct. What explains this?", lvl:3, opts:["Transmural infarction of the left anterior descending territory", "Multifocal microinfarction from small vessel vasospasm", "Subendocardial infarction from prolonged systemic hypotension", "Acute cor pulmonale from a massive pulmonary embolism"], a:1, r:"Cocaine and ephedrine cause multifocal microinfarction. (Sec. IX)"},
      {q:"A heart at autopsy shows no gross abnormality but the patient died 6 hours after the onset of chest pain. What should be done?", lvl:3, opts:["Conclude no infarct occurred because the heart looks grossly normal", "Wait 12 hours and re-examine the same fixed specimen again", "Apply triphenyltetrazolium chloride, which highlights necrosis from 2 to 3 hours", "Stain with Congo red to look for deposits of amyloid protein"], a:2, r:"Infarcts under 12 hours are usually not seen grossly, so TTC is used. (Sec. X)"},
      {q:"Microscopy shows dense neutrophilic infiltration with coagulative necrosis and no granulation tissue. How old is the infarct?", lvl:3, opts:["Three to seven days old", "Seven to ten days old", "Six weeks old and well scarred", "One to three days old"], a:3, r:"Neutrophils peak at 1 to 3 days; macrophages come at 3 to 7 days and granulation at 7 to 10. (Sec. XI)"},
      {q:"Microscopy shows macrophages removing necrotic myocytes with early capillary ingrowth. How old is the infarct?", lvl:3, opts:["Within the first six hours", "One to three days old", "Three to seven days old", "Six weeks old with a dense collagen scar"], a:2, r:"The macrophage wave is most pronounced at 3 to 7 days. (Sec. XI)"},
      {q:"A patient is found collapsed and resuscitation begins at 8 minutes. What is the most likely neurological outcome?", lvl:3, opts:["Complete recovery is expected because the window is 20 minutes", "No injury at all, since consciousness returns on restoring the heartbeat", "Only the spinal cord is injured, with the brain entirely spared", "Irreversible injury is likely, since cell death begins at 4 to 6 minutes"], a:3, r:"Permanent brain cell death begins at 4 to 6 minutes, and beyond 10 minutes survival without deficit is rare. (Sec. XII)"},
      {q:"A patient receives streptokinase and the vessel reopens, yet reinfarcts two days later. Which limitation explains this?", lvl:3, opts:["Thrombolysis has insignificant effects on the underlying plaque", "Streptokinase cannot reach a thrombus in an epicardial artery", "Thrombolysis works only in patients with no atherosclerosis", "The marker rise was a false positive and no infarct occurred"], a:0, r:"Thrombolysis removes the thrombus but has insignificant effects on the plaque. (Sec. XII)"},
      {q:"Three hours after reperfusion the myocardium shows contraction band necrosis and leukocyte aggregation. What is this?", lvl:3, opts:["The normal evolution of a six-week-old healed infarct", "Hyaline arteriolosclerosis of the intramural vessels", "Reperfusion injury, from free radicals and myocyte hypercontracture", "Fibrinous pericarditis of the overlying pericardial sac"], a:2, r:"Reperfusion injury involves mitochondrial dysfunction, hypercontracture, free radicals, leukocytes and complement. (Sec. XII)"},
      {q:"A patient presents 2 hours after chest pain onset with a normal troponin. What is the correct interpretation?", lvl:3, opts:["Infarction is not excluded, since markers rise at about 4 to 6 hours", "Infarction is excluded, because troponin is highly sensitive", "The patient must have Prinzmetal angina with coronary spasm", "The chest pain is certainly musculoskeletal in origin"], a:0, r:"A single normal marker at presentation does not rule out infarction; markers rise at 4 to 6 hours. (Sec. XIII)"},
      {q:"A patient with raised myoglobin also has recent intramuscular injections and strenuous exercise. What limits the value of this result?", lvl:3, opts:["Myoglobin is never raised in skeletal muscle injury of any sort", "Myoglobin rises only after 24 hours, which excludes a recent event", "Skeletal muscle injury also raises myoglobin, so rising levels matter more", "Myoglobin is specific to cardiac muscle and is diagnostic here"], a:2, r:"Myoglobin is the earliest marker but is not cardiac specific; increasing levels are more specific than a single value. (Sec. XIII)"},
      {q:"A patient presents 8 days after an episode of unexplained chest pain. Which marker is most likely still positive?", lvl:3, opts:["Troponin, which stays positive for an average of 7 to 10 days", "Myoglobin, which is the earliest marker to become abnormal", "CK-MB, which is unstable at room temperature after sampling", "None of them, since all markers normalize within 48 hours"], a:0, r:"Troponin remains positive for an average of 7 to 10 days. (Sec. XIII)"},
      {q:"A STEMI patient arrives at a hospital with a catheterization laboratory. What is the time target?", lvl:3, opts:["Door to needle within 90 minutes of arrival at hospital", "Door to balloon within 30 minutes of symptom onset", "No target applies once the golden hour has already passed", "Door to balloon within 90 minutes of hospital arrival"], a:3, r:"Door to balloon under 90 minutes; door to needle for fibrinolysis under 30 minutes. (Sec. XIV)"},
      {q:"Days after an inferior infarct a patient develops a new loud mitral regurgitant murmur with pulmonary edema. What is the mechanism?", lvl:3, opts:["Ventricular aneurysm bulging during each systolic contraction", "Fibrinous pericarditis producing a friction rub over the apex", "Papillary muscle dysfunction from infarction of its blood supply", "Acute cor pulmonale following a massive pulmonary embolism"], a:2, r:"Papillary muscle dysfunction is a recognized complication of infarction. (Sec. XV)"},
      {q:"A heart shows concentric left ventricular hypertrophy with a small chamber and no valve disease. What is required for the diagnosis?", lvl:3, opts:["Only the hypertrophy itself, since no history is needed", "Right ventricular hypertrophy to be present as well", "Evidence of amyloid deposition within the interstitium", "A documented history of hypertension, which is the second criterion"], a:3, r:"The minimal criteria are left ventricular hypertrophy plus a history of hypertension. (Sec. XVI)"},
      {q:"A hypertensive patient with marked concentric hypertrophy develops angina with normal coronary arteries. Why?", lvl:3, opts:["The blood supply cannot reach through the thickened ventricular wall", "The coronary arteries must in fact be occluded by thrombus", "The myocytes have become resistant to circulating oxygen", "The chamber has dilated beyond its available blood supply"], a:0, r:"In hypertrophy the blood supply cannot go up the thickened wall, causing ischemia. (Sec. XVI)"},
      {q:"Blood pressure is 215 over 125 with papilledema and retinal hemorrhages. What is the diagnosis and prognosis?", lvl:3, opts:["Stage 1 hypertension, which needs only lifestyle change", "Malignant hypertension, which untreated kills within one or two years", "High normal blood pressure needing no treatment at all", "Benign essential hypertension of the long-standing type"], a:1, r:"Malignant hypertension has diastolic over 120 mmHg and leads to death within one or two years untreated. (Sec. XVII)"},
      {q:"A renal biopsy from this patient shows onion skin laminated arteriolar thickening. Which pattern is it?", lvl:3, opts:["Hyaline arteriolosclerosis, the hallmark of benign nephrosclerosis", "Atherosclerosis of the main renal artery at its origin", "Hyperplastic arteriolosclerosis, which accompanies malignant hypertension", "Amyloid deposition within the glomerular capillary walls"], a:2, r:"Onion skin concentric laminated thickening is hyperplastic arteriolosclerosis, seen in malignant hypertension. (Sec. XIX)"},
      {q:"A long-standing hypertensive has kidneys with homogeneous pink hyaline arteriolar thickening. What is the diagnosis?", lvl:3, opts:["Malignant nephrosclerosis with hyperplastic arteriolosclerosis", "Benign nephrosclerosis, whose hallmark is hyaline arteriolosclerosis", "Acute post-streptococcal glomerulonephritis of childhood", "Renal artery stenosis causing renovascular hypertension"], a:1, r:"Hyaline arteriolosclerosis is the major morphologic characteristic of benign nephrosclerosis. (Sec. XIX)"},
      {q:"A patient with decades of chronic obstructive pulmonary disease has a thick-walled right ventricle. What is the diagnosis?", lvl:3, opts:["Acute cor pulmonale following a massive pulmonary embolism", "Systemic hypertensive heart disease affecting the right side", "Chronic cor pulmonale from obstruction of the pulmonary arteries", "Constrictive pericarditis limiting right ventricular filling"], a:2, r:"Chronic cor pulmonale is right ventricular hypertrophy from pulmonary arterial obstruction. (Sec. XX)"},
      {q:"Two hundred millilitres of blood enters the pericardium within minutes after a ruptured ventricle. Why is this lethal?", lvl:3, opts:["Two hundred millilitres is far too little to affect filling at all", "The thick left ventricular wall collapses before the atria do", "The pericardium ruptures outward, relieving all the pressure", "Rapid accumulation compresses the thin-walled atria and vena cava"], a:3, r:"Consequences depend on the speed and amount; rapid blood compresses the thin-walled atria and vena cava. (Sec. XXI)"},
      {q:"Three days after a transmural infarct a patient develops pleuritic chest pain and a friction rub. What is this?", lvl:3, opts:["Dressler syndrome, which is antibody mediated weeks later", "Reinfarction of the same coronary artery territory", "Acute bacterial suppurative pericarditis of the sac", "Post-infarction fibrinous pericarditis over the necrotic segment"], a:3, r:"Post-infarction pericarditis appears 2 to 3 days after infarction. (Sec. XXII)"},
      {q:"Six weeks after an infarct a patient develops fever, pericarditis and a pericardial effusion. What is the mechanism?", lvl:3, opts:["Direct extension of necrosis from the original infarct", "Antibodies developing against injured myocardium, that is Dressler syndrome", "Hematogenous bacterial seeding of the pericardial cavity", "Metastatic spread of an occult lung carcinoma into the pericardial sac"], a:1, r:"Dressler syndrome is caused by antibodies against injured myocardium, developing weeks later. (Sec. XXII)"},
      {q:"A uremic patient has a pericardial rub and a clear straw-coloured effusion. Which type of pericarditis is this?", lvl:3, opts:["Purulent pericarditis caused by bacterial infection", "Hemorrhagic pericarditis secondary to malignancy", "Serous pericarditis, whose causes include uremia and lupus", "Caseous pericarditis caused by tuberculous infection"], a:2, r:"Serous pericarditis is caused by rheumatic fever, lupus, scleroderma, tumors and uremia. (Sec. XXIII)"},
      {q:"Pericardial fluid is frankly bloody and cytology shows malignant cells. Which type of pericarditis is this?", lvl:3, opts:["Serous pericarditis of viral or autoimmune origin", "Hemorrhagic pericarditis, usually secondary to cancer", "Fibrinous pericarditis after a transmural infarction", "Caseous pericarditis of tuberculous origin"], a:1, r:"Hemorrhagic pericarditis is usually secondary to cancer. (Sec. XXIII)"},
      {q:"After tuberculous pericarditis a patient has raised venous pressure and a small quiet heart. What happened?", lvl:3, opts:["Dilated cardiomyopathy following the infectious insult", "Concentric left ventricular hypertrophy from hypertension", "Constrictive pericarditis, with a scar limiting diastolic expansion", "Acute cardiac tamponade from a rapid hemopericardium"], a:2, r:"Caseous pericarditis organizes into constrictive pericarditis, with a 0.5 to 1.0 cm scar limiting diastolic expansion. (Sec. XXIV)"},
      {q:"A patient shows systolic retraction of the rib cage with cardiac hypertrophy and dilation after cardiac surgery. What is this?", lvl:3, opts:["Soldier's plaque, that is fibrous thickening of the serosal membranes", "Constrictive pericarditis with a dense fibrocalcific encasement", "Simple adhesive pericarditis obliterating only the sac itself", "Adhesive mediastinopericarditis, where the sac adheres to surrounding structures"], a:3, r:"Adhesive mediastinopericarditis gives systolic retraction of the rib cage and diaphragm with hypertrophy and dilation. (Sec. XXIV)"},
      {q:"A left atrial mass at the fossa ovalis causes intermittent syncope on positional change, with fever and malaise. What is it?", lvl:3, opts:["Angiosarcoma, the commonest primary malignant cardiac tumor", "Rhabdomyoma, which arises in the pediatric ventricle", "Myxoma, with interleukin 6 explaining the constitutional symptoms", "Metastatic melanoma deposit within the atrial wall"], a:2, r:"Myxoma favors the fossa ovalis, causes ball valve obstruction and secretes interleukin 6. (Sec. XXV)"},
      {q:"A patient has multiple cardiac myxomas and a family history of the same. What is the diagnosis?", lvl:3, opts:["Carney syndrome, the familial form of cardiac myxoma", "Felty syndrome, which accompanies rheumatoid disease", "Dressler syndrome following myocardial infarction", "Naxos syndrome with palmar and plantar hyperkeratosis"], a:0, r:"Carney syndrome is the familial form. (Sec. XXV)"},
      {q:"A patient with advanced lung carcinoma develops sterile verrucous vegetations on the mitral valve. How is this classified?", lvl:3, opts:["A direct cardiac consequence, that is a pericardial metastasis", "Acute rheumatic valvulitis from a streptococcal infection", "An indirect cardiac consequence, nonbacterial thrombotic endocarditis", "Infective endocarditis seeded from the malignant tumor"], a:2, r:"Nonbacterial thrombotic endocarditis is an indirect consequence of a non-cardiac tumor. (Sec. XXVI)"},
      {q:"A heart at autopsy shows diffuse myocardial atrophy with subendocardial vacuolization and interstitial fibrosis, without a discrete infarct. What is the diagnosis?", lvl:3, opts:["Acute myocardial infarction of under twelve hours duration", "Chronic ischemic heart disease from progressive long-standing ischemia", "Systemic hypertensive heart disease with concentric hypertrophy", "Chronic cor pulmonale from pulmonary arterial obstruction"], a:1, r:"Those are the microscopic findings of chronic ischemic heart disease. (Sec. XV)"},
      {q:"A patient on a treadmill has reproducible chest pain relieved by rest, with subendocardial ST depression. What is the pathologic basis?", lvl:3, opts:["A ruptured plaque with a non-occlusive overlying mural thrombus", "A complete thrombotic occlusion of the left anterior descending", "A fixed stenosis over seventy per cent that cannot meet raised demand", "Spasm of an angiographically normal epicardial coronary artery"], a:2, r:"Stable angina goes with fixed stenoses over 70%, with ischemia most intense subendocardially. (Sec. III, V)"},
      {q:"A patient's CK is normal on a sample left at room temperature overnight. What should be considered?", lvl:3, opts:["Creatine kinase is not stable at room temperature, so the result may be falsely low", "Creatine kinase is completely stable at room temperature in all conditions", "The result proves no cardiac injury occurred at any point", "Creatine kinase cannot be measured once the sample has clotted"], a:0, r:"CK is not stable at room temperature, though it is stable frozen for months. (Sec. XIII)"},
      {q:"An athlete with a lifetime of regular exercise survives a total LAD occlusion with a small infarct. What explains this?", lvl:3, opts:["Exercise dissolves the atherosclerotic plaque before it ruptures", "Exercise raises the critical stenosis threshold above ninety per cent", "Exercise opens up collaterals, which protect the heart even at old age", "Exercise prevents any thrombus from forming on a ruptured plaque"], a:2, r:"Doc Roman: regular exercise opens up collaterals, which protect the heart even at old age. (Sec. VII)"},
      {q:"A hypertensive patient is given an angiotensin-converting enzyme inhibitor. Which step is blocked?", lvl:3, opts:["Conversion of angiotensinogen to angiotensin I by renal renin", "Conversion of angiotensin I to angiotensin II, lowering resistance and volume", "Release of aldosterone directly from the adrenal cortical cells", "Reabsorption of sodium within the proximal renal tubule"], a:1, r:"ACE converts angiotensin I to II, which raises both peripheral resistance and blood volume. (Sec. XVIII)"},
      {q:"In the renal sodium retention model of essential hypertension, what sustains the raised pressure after the initial volume rise?", lvl:3, opts:["A permanent further rise in extracellular fluid volume alone", "Continuous excessive secretion of renin by the kidney", "Progressive failure of the glomerular filtration rate", "Autoregulatory peripheral vasoconstriction raising peripheral resistance"], a:3, r:"Rising volume raises cardiac output, then autoregulation causes peripheral vasoconstriction. (Sec. XVIII)"},
      {q:"A young patient has severe hypertension and a renal artery bruit. How is this classified?", lvl:3, opts:["Essential hypertension, which covers 90 to 95% of all cases", "Secondary hypertension of renal origin", "Malignant hypertension of unknown underlying cause", "High normal blood pressure needing no further workup"], a:1, r:"Secondary hypertension has renal, endocrine, cardiovascular and neurologic causes. (Sec. XVII)"},
      {q:"A patient dies 30 minutes after collapsing, and the heart shows severe fixed stenoses but no infarct. What was the mechanism?", lvl:3, opts:["Rupture of the ventricular free wall into the pericardial sac", "A lethal arrhythmia, which is almost always the final mechanism", "Progressive congestive heart failure over the preceding hour", "Massive systemic embolization from a left atrial myxoma"], a:1, r:"Sudden cardiac death is almost always from a lethal arrhythmia, and coronary artery disease is its leading cause. (Sec. XV)"},
      {q:"A young athlete with no atherosclerosis dies suddenly and a channel gene mutation is found. How is this explained?", lvl:3, opts:["An occult transmural infarct missed on gross examination", "Chronic cor pulmonale from unrecognized lung disease", "A channelopathy, the most important primary arrhythmic abnormality", "An undiagnosed cardiac myxoma obstructing the mitral orifice"], a:2, r:"Channelopathies, from gene mutations for channel function, are the most important primary predisposing abnormalities. (Sec. XV)"},
      {q:"A wall segment at the border of an infarct shows elongated, narrowed, wavy myocytes. What explains this appearance?", lvl:3, opts:["Contraction band necrosis caused by successful reperfusion therapy", "Granulation tissue that has begun to replace the necrotic muscle", "Hyaline arteriolosclerosis of the intramural coronary vessels", "Wavy fibers at the infarct periphery, stretched by adjacent contracting muscle"], a:3, r:"Wavy fibers are found at the periphery of the infarct. (Sec. XI)"},
      {q:"A pathologist sees coagulative necrosis but intact-looking nuclei in a heart from a patient who died at 4 hours. What is the correct reading?", lvl:3, opts:["The myocytes must all be viable because their nuclei look normal", "The specimen is too old for any meaningful microscopic assessment", "Irreversible injury may not yet show definitive light-microscopic changes", "The findings prove the death was not cardiac in origin"], a:2, r:"During the first few hours, irreversible injury may not produce definitive changes. (Sec. XI)"},
      {q:"An infarct is rimmed by a hyperemic zone of highly vascularized tissue and is yellow-tan centrally. How old is it?", lvl:3, opts:["Three to seven days, the stage of early wound healing", "Twelve to twenty-four hours, with red-blue discoloration", "Under twelve hours, when nothing is visible grossly", "Six weeks, with a fully formed pale fibrous scar"], a:0, r:"At 3 to 7 days the infarct is yellow-tan and soft, rimmed by a hyperemic granulation zone. (Sec. X)"},
      {q:"A cardiac surgeon reports a triple bypass. What does the number tell you?", lvl:3, opts:["The patient has had three separate myocardial infarctions", "Three coronary vessels required bypass grafting", "Three stents were placed within one coronary artery", "The operation is expected to take three hours"], a:1, r:"The number refers to the coronary vessels requiring bypass, not the number of infarctions. (Sec. VIII)"}
    ]},
    {key:"cases", label:"Clinical Integration", items:[
      {q:"A 58-year-old smoker with diabetes has 20 minutes of crushing substernal pain radiating to the left arm, with diaphoresis. ECG shows ST elevation in V1 to V4. Which vessel and territory?", lvl:4, opts:["Left anterior descending, supplying the apex, anterior wall and anterior septum", "Right coronary, supplying the right ventricle and posterior septum", "Left circumflex, supplying the lateral wall except the apex", "A small intramural branch affected by an unrecognized vasculitis"], a:0, r:"Anterior precordial ST elevation is the LAD territory: apex, anterior left ventricle, anterior two-thirds of the septum. (Sec. VIII, XIII)"},
      {q:"The same patient reaches a hospital with a catheterization laboratory 40 minutes after pain onset. What is the ideal management pathway?", lvl:4, opts:["Fibrinolysis with streptokinase, with door to needle under 90 minutes", "Observation for 6 hours until the cardiac markers become positive", "Primary percutaneous coronary intervention, with door to balloon under 90 minutes", "Immediate coronary artery bypass grafting without any imaging"], a:2, r:"Primary PCI is preferred, within 90 minutes of arrival, and the golden hour is the first 60 minutes after symptom onset. (Sec. XIV)"},
      {q:"Three days later the same patient develops pleuritic pain and a scratchy rub. The pericardial surface over the infarct is roughened and fibrin covered. What is the lesion?", lvl:4, opts:["Dressler syndrome, which would appear weeks rather than days later", "Fibrinous post-infarction pericarditis over the necrotic segment", "Purulent pericarditis from hematogenous bacterial seeding", "Hemorrhagic pericarditis secondary to an occult malignancy"], a:1, r:"Post-infarction pericarditis appears 2 to 3 days after infarction and resolves over the next few days. (Sec. XXII, XXIII)"},
      {q:"A 45-year-old woman has chest pain at rest at 3 AM with transient ST elevation that resolves spontaneously. Angiography is normal. What is the diagnosis and mechanism?", lvl:4, opts:["Stable angina from a fixed stenosis of over seventy per cent", "Prinzmetal angina from coronary artery spasm, unrelated to activity", "Unstable angina from rupture of a lipid-rich atherosclerotic plaque", "Subendocardial infarction from prolonged systemic hypotension"], a:1, r:"Prinzmetal angina is caused by coronary spasm, occurs at rest and is unrelated to activity, heart rate or pressure. (Sec. V)"},
      {q:"A 70-year-old man is found dead in bed. The heart shows a pale, thin, fibrotic anterior wall and severe LAD stenosis. There is no acute infarct. What killed him?", lvl:4, opts:["Acute transmural infarction under twelve hours old", "Cardiac tamponade from a rapidly accumulating hemopericardium", "A lethal arrhythmia on a background of chronic ischemic heart disease", "Acute cor pulmonale following a massive pulmonary embolism"], a:2, r:"Sudden cardiac death is almost always a lethal arrhythmia, and dead muscle cannot conduct electricity properly. (Sec. VI, XV)"},
      {q:"A patient arrives 3 hours after chest pain onset. Troponin is normal, myoglobin is raised, and the ECG shows ST depression without elevation. What is the best interpretation?", lvl:4, opts:["Possible subendocardial infarction, with troponin too early to have risen", "Confirmed transmural infarction based on the ST segment pattern", "Infarction excluded, since troponin is the most sensitive marker", "Prinzmetal angina, since the ST segment is not elevated"], a:0, r:"NSTEMI means subendocardial; troponin rises at 2 to 4 hours and reaches full sensitivity by 8 hours, and myoglobin is earliest. (Sec. XIII)"},
      {q:"A 62-year-old with 20 years of untreated hypertension has a left ventricle 2 cm thick with a small chamber, and dies of a myocardial infarct despite only moderate coronary disease. Explain.", lvl:4, opts:["Hypertrophy outgrows its supply, since blood cannot reach up the thickened wall", "Hypertrophy protects the heart, so the infarct must have another cause", "The small chamber proves the diagnosis was in fact a cardiomyopathy", "Concentric hypertrophy always indicates valvular aortic stenosis"], a:0, r:"In hypertensive heart disease the thickened wall outgrows its supply, leading to ischemia and infarction. (Sec. XVI)"},
      {q:"The kidneys of that patient show homogeneous pink hyaline arteriolar thickening with loss of structural detail. What is the renal diagnosis and its mechanism?", lvl:4, opts:["Benign nephrosclerosis, from plasma leakage and increased matrix production", "Malignant nephrosclerosis, from onion skin hyperplastic change", "Acute tubular necrosis following an episode of hypotension", "Amyloidosis of the kidney with Congo red positive deposits"], a:0, r:"Hyaline arteriolosclerosis is the hallmark of benign nephrosclerosis, from plasma leakage and smooth muscle matrix production. (Sec. XIX)"},
      {q:"A 34-year-old presents with blood pressure 220 over 130, headache, papilledema and renal failure. Biopsy shows onion skin arterioles. What is the course if untreated?", lvl:4, opts:["Death within one or two years from renal failure and vascular events", "Spontaneous resolution within several months without treatment", "Conversion into benign essential hypertension over time", "Immediate rupture of the aortic root in every such patient"], a:0, r:"Malignant hypertension with diastolic over 120 mmHg leads to death within one or two years untreated. (Sec. XVII, XIX)"},
      {q:"A patient with severe emphysema has distended neck veins, hepatomegaly and ankle edema, and the right ventricle is thick walled. Where is the primary problem?", lvl:4, opts:["In the left ventricle, with secondary right heart failure", "In the mitral valve, causing pulmonary venous congestion", "In the pericardium, limiting right ventricular filling", "In the lungs, making this chronic cor pulmonale"], a:3, r:"In cor pulmonale the primary problem is in the lungs; chronic cor pulmonale is right ventricular hypertrophy from pulmonary arterial obstruction. (Sec. XX)"},
      {q:"A stab wound to the chest causes 250 mL of blood to enter the pericardium within minutes. The patient has hypotension, distended neck veins and muffled heart sounds. Why?", lvl:4, opts:["The thick left ventricular wall collapses before any other chamber", "Rapid hemopericardium compresses the thin-walled atria and vena cava", "Two hundred and fifty millilitres cannot impair filling at all", "The blood has entered the pleural rather than the pericardial space"], a:1, r:"Consequences depend on the speed and amount; hemopericardium usually causes cardiac tamponade by compressing the thin-walled atria and vena cava. (Sec. XXI)"},
      {q:"A patient with pulmonary tuberculosis develops raised venous pressure and a small heart. At surgery the pericardium is a 1 cm thick fibrocalcific shell. What is the sequence?", lvl:4, opts:["Caseous pericarditis organizing into constrictive pericarditis", "Serous pericarditis resolving completely without any residue", "Acute hemopericardium causing immediate cardiac tamponade", "Adhesive mediastinopericarditis with systolic rib cage retraction"], a:0, r:"Caseous pericarditis is the tuberculous pattern; organization gives constrictive pericarditis with a 0.5 to 1.0 cm scar. (Sec. XXIII, XXIV)"},
      {q:"A 50-year-old woman has episodic syncope when she leans forward, plus fever, weight loss and a raised interleukin 6. Echocardiography shows a pedunculated left atrial mass. What is it?", lvl:4, opts:["Angiosarcoma, the commonest primary malignant cardiac tumor", "A vegetation of nonbacterial thrombotic endocarditis", "A metastatic deposit from an occult breast carcinoma", "Myxoma at the fossa ovalis, causing ball valve obstruction"], a:3, r:"Myxoma is the commonest adult primary cardiac tumor, roughly 90% atrial, favoring the fossa ovalis, and secretes interleukin 6. (Sec. XXV)"},
      {q:"A patient with metastatic melanoma develops a pericardial effusion with malignant cells and also sterile mitral vegetations. Classify both findings.", lvl:4, opts:["The effusion is a direct consequence and the vegetations an indirect one", "Both findings are direct consequences of the melanoma", "Both findings are indirect consequences mediated by antibodies", "The effusion is indirect and the vegetations are direct"], a:0, r:"Direct consequences include pericardial metastases; indirect ones include nonbacterial thrombotic endocarditis. Melanoma is among the tumors that most often metastasize to the heart. (Sec. XXVI)"},
      {q:"A patient's coronary artery is occluded for 45 minutes before successful PCI. What has happened to the myocardium and why?", lvl:4, opts:["Full recovery is assured because flow was restored within the hour", "Irreversible necrosis has begun, since ATP falls to 10% of normal at 40 minutes", "Only reversible stunning has occurred with no cell death at all", "Microvascular injury alone has occurred with myocytes intact"], a:1, r:"Irreversible damage begins at 20 to 30 minutes and ATP is 10% of normal at 40 minutes; microvascular injury follows after an hour. (Sec. VII)"},
      {q:"After reperfusion that patient's biopsy shows hypercontracted myocytes and dense leukocyte aggregates. What is this and what causes it?", lvl:4, opts:["The normal evolution of a one to three day old infarct", "Chronic ischemic heart disease with interstitial fibrosis", "Reperfusion injury from free radicals, hypercontracture and complement activation", "Hyperplastic arteriolosclerosis of the intramural coronary vessels"], a:2, r:"Reperfusion injury involves mitochondrial dysfunction, myocyte hypercontracture, free radicals, leukocyte aggregation and platelet and complement activation. (Sec. XII)"},
      {q:"A bystander begins CPR 7 minutes after a collapse. The patient regains a pulse but never regains consciousness. Explain the neurological outcome.", lvl:4, opts:["Consciousness loss at 15 seconds is always fully reversible on return of pulse", "Brain cells tolerate 20 minutes of anoxia without permanent injury", "Permanent brain cell death begins at 4 to 6 minutes, so injury was already set", "The deficit must be from the chest compressions rather than the anoxia"], a:2, r:"Consciousness is lost at 10 to 15 seconds and permanent brain cell death begins at 4 to 6 minutes, with a vegetative state or death beyond 10 minutes. (Sec. XII)"},
      {q:"A heart at autopsy shows a circumferential band of necrosis confined to the inner third of the left ventricle, with diffuse coronary atherosclerosis but no occlusive thrombus. What happened?", lvl:4, opts:["A transmural infarct from a single occlusive coronary thrombus", "Multifocal microinfarction from cocaine-induced vasospasm", "A subendocardial infarct from prolonged severe hypotension", "Chronic ischemic heart disease with no acute event at all"], a:2, r:"Prolonged severe hypotension on a background of diffuse stenosing disease gives a circumferential subendocardial infarct. (Sec. IX)"},
      {q:"A rheumatoid arthritis patient with subcutaneous nodules and splenomegaly develops a pericardial rub. What is the cardiac lesion?", lvl:4, opts:["Fibrinous pericarditis of rheumatoid heart disease, with Felty syndrome", "Caseous pericarditis of tuberculous origin", "Hemorrhagic pericarditis secondary to a malignancy", "Purulent pericarditis from bacterial seeding of the joint"], a:0, r:"Rheumatoid heart disease causes a fibrinous pericarditis, alongside subcutaneous nodules, vasculitis and Felty syndrome. (Sec. XXIV)"},
      {q:"A patient has had three weeks of angina now lasting over 20 minutes and occurring at rest, with a normal troponin. What is the diagnosis and what does it portend?", lvl:4, opts:["Stable angina, which needs only reassurance and rest", "Unstable angina from plaque rupture, portending complete occlusion and infarction", "Completed transmural infarction despite the normal cardiac marker", "Chronic ischemic heart disease with no acute risk at all"], a:1, r:"Unstable angina is caused by plaque rupture, lasts over 20 minutes and is a harbinger of myocardial infarction. (Sec. III, V)"},
      {q:"A patient with a healed anterior infarct develops a bulging akinetic segment on echocardiography with an overlying thrombus. What are the two complications?", lvl:4, opts:["Papillary muscle dysfunction with acute mitral regurgitation", "Dressler syndrome with an antibody mediated pericardial effusion", "Constrictive pericarditis limiting diastolic ventricular expansion", "Ventricular aneurysm of the healed scar with mural thrombus formation"], a:3, r:"Ventricular aneurysm is a bulging of the healed scar, and the mural thrombus over it can embolize. (Sec. IV, XV)"},
      {q:"A patient with chest pain has CK-MB raised but total CK largely CK-MM after a road traffic crash with limb fractures. How should this be read?", lvl:4, opts:["The CK-MM rise proves there was no cardiac injury of any kind", "CK-MM is the cardiac fraction, so the heart is the source", "Skeletal muscle is 99 to 100% CK-MM, so the MM rise reflects the fractures", "CK-BB would be the expected fraction after skeletal muscle injury"], a:2, r:"Skeletal muscle is 99 to 100% CK-MM while cardiac muscle carries 10 to 15% CK-MB. (Sec. XIII)"},
      {q:"A fatty streak is found in the aorta of a 15-year-old at autopsy after a road accident. What is its significance?", lvl:4, opts:["It is a fully formed fibrous atheroma causing critical stenosis", "It is the earliest recognizable lesion of atherosclerosis", "It represents a healed ruptured plaque with organized thrombus", "It is a normal finding with no relation to later disease"], a:1, r:"Fatty streaks are the earliest recognizable lesions of atherosclerosis. (Sec. II)"},
      {q:"A patient's plaque shows intraplaque hemorrhage from a feeding vessel, then fissuring of the cap and a thrombus. Place these events in sequence.", lvl:4, opts:["Hemorrhage expands the plaque, the cap fissures, then thrombus forms on exposed collagen", "Thrombus forms first and then causes the cap to fissure", "The cap fissures only after the thrombus has fully organized", "Hemorrhage occurs last of all, after the thrombus has already embolized"], a:0, r:"Plaques are disrupted by hemorrhage into the atheroma, rupture or fissuring, and erosion or ulceration; rupture exposes the subendothelial collagen and thrombogenic core. (Sec. IV)"},
      {q:"A patient receives fibrinolysis at a hospital without a catheterization laboratory. What is the target and the expected success rate?", lvl:4, opts:["Door to balloon under 90 minutes, with patency in 90% of cases", "Door to needle under 30 minutes, re-establishing patency in about 70% of cases", "Door to needle under 90 minutes, with patency in 50% of cases", "No time target applies, and patency is achieved in all cases"], a:1, r:"Door to needle under 30 minutes, and thrombolysis re-establishes patency in 70% of cases. (Sec. XII, XIV)"},
      {q:"A 55-year-old woman with no risk factors has her first infarct at 58, three years after menopause. Explain the timing.", lvl:4, opts:["Women never develop coronary atherosclerosis before the age of 70", "Estrogen was protective, and after menopause the incidence equals that of men", "Menopause itself causes plaque rupture by a direct mechanism", "The timing is coincidental, since sex has no bearing on risk"], a:1, r:"Estrogen is protective in women, and after menopause the incidence is the same as in men. (Sec. VI)"},
      {q:"A patient with an infarct of 10 hours' duration has a heart that looks grossly normal, yet TTC shows a pale zone. Reconcile these findings.", lvl:4, opts:["The TTC result must be a technical artifact since the heart looks normal", "Infarcts under 12 hours are usually invisible grossly, but TTC marks them from 2 to 3 hours", "The infarct is over six weeks old and has already scarred", "TTC only works on infarcts older than three days"], a:1, r:"Infarcts under 12 hours are usually not seen grossly, and TTC highlights necrosis 2 to 3 hours after infarction. (Sec. X)"},
      {q:"A heart shows granulation tissue with capillary ingrowth and early collagen but no neutrophils. How old is the infarct and what comes next?", lvl:4, opts:["Seven to ten days old, and scarring will be well advanced by six weeks", "One to three days old, and macrophages will arrive next", "Under twelve hours old, with nothing yet visible grossly", "Six weeks old, with the scar already fully mature"], a:0, r:"Granulation tissue is most prominent at 7 to 10 days, and scarring is well advanced by the end of the sixth week. (Sec. XI)"},
      {q:"A patient with a large healed infarct now has exertional dyspnea and a dilated ventricle. Explain the mechanism of the failure.", lvl:4, opts:["The fibrous scar contracts too forcefully and obstructs outflow", "The scar consumes more oxygen than the muscle it replaced", "The scar conducts the electrical impulse faster than normal muscle", "Fibrous tissue does not contract, so the surviving myocardium must do all the work"], a:3, r:"Fibrous tissue does not contract while cardiac muscle does, so the remaining myocardium carries the whole load. (Sec. X)"},
      {q:"A pathologist must distinguish ischemia from infarction on serum results alone. What principle applies?", lvl:4, opts:["Enzymes rise in proportion to the degree of ischemia without any cell death", "Enzymes are released only if there is cell death, so they mark infarction not ischemia", "Enzymes fall in infarction and rise in reversible ischemia", "Enzymes cannot distinguish cardiac from skeletal muscle in any case"], a:1, r:"Cardiac enzymes are not markers of ischemia, because they are released only if there is cell death. (Sec. XIII)"}
    ]}
  ],
  match: [
    {key:"m1", label:"Coronary territories", pairs:[
      ["Apex, anterior wall of left ventricle, anterior two-thirds of septum","Left anterior descending"],
      ["Lateral wall of left ventricle except the apex","Left circumflex"],
      ["Entire right ventricular free wall, posterobasal left ventricle, posterior third of septum","Right coronary artery"],
      ["Involved in 40 to 50% of infarcts","Left anterior descending"],
      ["Involved in 30 to 40% of infarcts","Right coronary artery"],
      ["Involved in 15 to 20% of infarcts","Left circumflex"]
    ]},
    {key:"m2", label:"Infarct timetable", pairs:[
      ["Loss of contractility","60 seconds"],
      ["Irreversible myocyte damage begins","20 to 30 minutes"],
      ["ATP falls to 10% of normal","40 minutes"],
      ["Microvascular injury","Over 1 hour"],
      ["Coagulative necrosis detectable","6 to 12 hours"],
      ["Neutrophilic infiltration most prominent","1 to 3 days"],
      ["Macrophage wave most pronounced","3 to 7 days"],
      ["Granulation tissue most prominent","7 to 10 days"],
      ["Scarring well advanced","End of 6 weeks"]
    ]},
    {key:"m3", label:"Cardiac markers", pairs:[
      ["Earliest marker to become abnormal","Myoglobin"],
      ["Creatine kinase fraction used for the heart","CK-MB"],
      ["Almost pure CK-MM","Skeletal muscle"],
      ["Reaches 100% sensitivity by 8 hours","Troponin T"],
      ["Peaks at 24 to 48 hours","Troponin"],
      ["Remains positive for 7 to 10 days","Troponin"],
      ["Not stable at room temperature","Creatine kinase"]
    ]},
    {key:"m4", label:"Ischemic syndromes", pairs:[
      ["Fixed stenosis over 70%","Stable angina"],
      ["Plaque rupture without complete occlusion","Unstable angina"],
      ["Plaque rupture with complete thrombosis","Myocardial infarction"],
      ["Regional myocardial ischemia with a lethal arrhythmia","Sudden death"],
      ["Coronary spasm at rest with normal vessels","Prinzmetal angina"],
      ["ST elevation","Transmural infarction"],
      ["No ST elevation","Subendocardial infarction"]
    ]},
    {key:"m5", label:"Hypertensive vascular patterns", pairs:[
      ["Homogeneous pink hyaline thickening with loss of detail","Hyaline arteriolosclerosis"],
      ["Onion skin concentric laminated thickening","Hyperplastic arteriolosclerosis"],
      ["Hallmark of benign nephrosclerosis","Hyaline arteriolosclerosis"],
      ["Accompanies malignant hypertension","Hyperplastic arteriolosclerosis"],
      ["From plasma leakage and increased matrix production","Hyaline arteriolosclerosis"],
      ["Diastolic over 120 mmHg with death in one or two years","Malignant hypertension"],
      ["Accounts for 90 to 95% of all hypertension","Essential hypertension"]
    ]},
    {key:"m6", label:"Pericardial disease", pairs:[
      ["Usually viral or autoimmune, caused by uremia and lupus","Serous pericarditis"],
      ["The most frequent type, giving a friction rub","Fibrinous pericarditis"],
      ["Caused by bacteria, usually organizing into constriction","Purulent pericarditis"],
      ["Usually secondary to cancer","Hemorrhagic pericarditis"],
      ["Caused by tuberculosis","Caseous pericarditis"],
      ["Fibrous thickening of the serosal membranes","Soldier's plaque"],
      ["Complete obliteration of the pericardial sac","Adhesive pericarditis"],
      ["Systolic retraction of the rib cage and diaphragm","Adhesive mediastinopericarditis"],
      ["Scar 0.5 to 1.0 cm thick limiting diastolic expansion","Constrictive pericarditis"]
    ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PATHO20|m12.3", value:{title:"M12.3 Summary Tables", tables:[
  {title:"Ischemia against hypoxia", caption:"Two words that are not interchangeable.", head:["Feature","Ischemia","Hypoxia"], rows:[
    ["Definition","Decreased blood flow","Decreased or low oxygenation"],
    ["What is lacking","Perfusion, and with it oxygen and nutrients","Oxygen alone"],
    ["Waste removal","Impaired, so lactic acid accumulates","Preserved, since flow continues"],
    ["Relationship","Ischemia usually leads to hypoxia","Hypoxia does not always result from ischemia"],
    ["Example","Coronary occlusion by a thrombus","Severe anemia with patent arteries"]
  ]},
  {title:"The four ischemic heart disease syndromes", caption:"Each syndrome with the lesion behind it.", head:["Syndrome","Pathology"], rows:[
    ["Stable angina","Stenoses over 70% of the lumen"],
    ["Unstable angina","Plaque rupture"],
    ["Myocardial infarction","Plaque rupture with complete thrombosis"],
    ["Sudden death","Regional myocardial ischemia leading to a lethal arrhythmia"]
  ]},
  {title:"The three forms of angina", caption:"Stable, Prinzmetal and unstable side by side.", head:["Feature","Stable","Prinzmetal","Unstable"], rows:[
    ["Frequency","The most common form","Uncommon","Crescendo pattern"],
    ["Cause","Fixed stenosis over 70%","Coronary spasm","Plaque rupture"],
    ["Trigger","Physical activity or emotional stress","Occurs at rest","Increasingly at rest"],
    ["Relation to activity","Directly related","Unrelated to activity, heart rate or pressure","Progressively less related"],
    ["Duration","Short, relieved by rest","Variable, relieved by vasodilators","Over 20 minutes"],
    ["Relief","Rest or nitroglycerin","Vasodilators","Poorly relieved"],
    ["Significance","Chronic stable disease","Spasm with often normal vessels","Harbinger of infarction"]
  ]},
  {title:"How a plaque is disrupted", caption:"Three mechanisms and what follows.", head:["Mechanism","Consequence"], rows:[
    ["Hemorrhage into the atheroma","Expands the plaque volume and narrows the lumen further"],
    ["Rupture or fissuring","Exposes subendothelial collagen and the thrombogenic core"],
    ["Erosion or ulceration","Exposes the thrombogenic basement membrane to blood"],
    ["After any of the three","Platelet adhesion and aggregation, thrombin generation, mural or occlusive thrombus"],
    ["Mural thrombus","Narrows the lumen and may also embolize distally"]
  ]},
  {title:"Coronary territories", caption:"Which wall belongs to which artery.", head:["Artery","Territory","Share of infarcts"], rows:[
    ["Left anterior descending","Apex, anterior wall of the left ventricle, anterior two-thirds of the septum","40 to 50%"],
    ["Right coronary artery","Entire right ventricular free wall, posterobasal left ventricle, posterior third of the septum","30 to 40%"],
    ["Left circumflex","Lateral wall of the left ventricle except the apex","15 to 20%"]
  ]},
  {title:"The three infarct patterns", caption:"Transmural, subendocardial and multifocal.", head:["Feature","Transmural","Subendocardial","Multifocal microinfarction"], rows:[
    ["Extent","Full thickness of the wall","Inner one-third to one-half","Scattered small foci"],
    ["Frequency","The more common type","Less common","Uncommon"],
    ["Usual cause","Occlusive thrombus on a ruptured plaque","Plaque disruption with prompt lysis, or prolonged severe hypotension","Small vessel vasospasm"],
    ["Distribution","Within a single arterial territory","Often circumferential when from hypotension","Across several territories"],
    ["Named triggers","Plaque change with thrombosis","Shock and global hypoperfusion","Cocaine or ephedrine"],
    ["ECG","ST elevation","No ST elevation","Variable or none"]
  ]},
  {title:"The timetable of cardiac ischemia", caption:"Table No. 1 from the trans, in order.", head:["Time","Event"], rows:[
    ["Seconds","Onset of ATP depletion and loss of aerobic glycolysis"],
    ["60 seconds","Striking loss of contractility"],
    ["2 minutes","Cell injury is still reversible"],
    ["10 minutes","ATP reduced to 50% of normal"],
    ["20 to 30 minutes","Irreversible myocyte damage begins"],
    ["40 minutes","ATP reduced to 10% of normal"],
    ["Over 1 hour","Microvascular injury"]
  ]},
  {title:"Gross evolution of an infarct", caption:"What the naked eye sees, stage by stage.", head:["Age","Gross appearance"], rows:[
    ["Under 12 hours","Usually no change seen; triphenyltetrazolium chloride marks necrosis from 2 to 3 hours"],
    ["12 to 24 hours","Red-blue discoloration from congestion and extravasated blood"],
    ["1 to 3 days","Becoming more sharply defined, yellow-tan and soft"],
    ["3 to 7 days","Yellow-tan and soft, rimmed by a hyperemic zone of granulation tissue"],
    ["7 to 10 days","Central yellow-tan softening with a depressed red-tan margin"],
    ["End of 6 weeks","Pale, firm, thinned fibrous scar"]
  ]},
  {title:"Microscopic evolution of an infarct", caption:"The cellular sequence.", head:["Age","Microscopic finding"], rows:[
    ["6 to 12 hours","Coagulative necrosis becomes detectable"],
    ["Periphery, early","Wavy fibers, elongated and narrowed by adjacent contracting muscle"],
    ["Early","Increased cytoplasmic eosinophilia with loss of striations"],
    ["Early","Nuclear change: pyknosis, karyorrhexis then karyolysis"],
    ["1 to 3 days","Dense polymorphonuclear infiltration, acute inflammation"],
    ["3 to 7 days","Macrophages removing necrotic myocytes and neutrophil fragments"],
    ["7 to 10 days","Granulation tissue, the provisional scaffolding for collagen"],
    ["End of 6 weeks","Dense collagenous scar, well advanced"]
  ]},
  {title:"Nuclear changes in cell death", caption:"Three words that are often confused.", head:["Term","Meaning"], rows:[
    ["Pyknosis","Shrinkage and condensation of the nucleus"],
    ["Karyorrhexis","Fragmentation of the nucleus"],
    ["Karyolysis","Loss of the nucleus"]
  ]},
  {title:"The brain clock after cardiac arrest", caption:"Why the heart and the brain share a deadline.", head:["Time without flow","What happens"], rows:[
    ["10 to 15 seconds","Loss of consciousness as the brain exhausts its oxygen reserves"],
    ["2 to 3 minutes","Brain cells begin to experience severe stress"],
    ["4 to 6 minutes","Permanent brain cell death begins"],
    ["6 to 10 minutes","Sharply rising risk of irreversible injury or coma"],
    ["Over 10 minutes","Survival without significant deficit is rare; vegetative state or death"]
  ]},
  {title:"Thrombolysis and reperfusion", caption:"What reopening the vessel does and does not do.", head:["Item","Detail"], rows:[
    ["Agents","Streptokinase or tissue-type plasminogen activator"],
    ["Success","Re-establishes patency in 70% of cases"],
    ["Rationale","Flow must be restored under 20 minutes to preserve cell viability"],
    ["Limitation","Insignificant effects on the underlying atherosclerotic plaque"],
    ["Reperfusion injury","Mitochondrial dysfunction, myocyte hypercontracture, free radicals, leukocyte aggregation, platelet and complement activation"]
  ]},
  {title:"Cardiac markers", caption:"Timing and tissue of origin for each.", head:["Marker","Timing","Note"], rows:[
    ["Myoglobin","Earliest marker to become abnormal","Also raised by skeletal muscle injury, so increasing levels are more specific than one high value"],
    ["CK-MB","Rises after cell death","Cardiac muscle carries 10 to 15% CK-MB; skeletal muscle is 99 to 100% CK-MM; brain is almost pure CK-BB"],
    ["Troponin","Rises 2 to 4 hours, full sensitivity by 8 hours, peaks 24 to 48 hours","Remains positive for an average of 7 to 10 days"],
    ["All markers","Levels take about 4 to 6 hours to rise","A single normal marker at presentation does not rule out infarction"],
    ["Principle","Released only if there is cell death","So they are markers of infarction, not of ischemia"]
  ]},
  {title:"The diagnostic triad", caption:"How the diagnosis is actually made.", head:["Pillar","Content"], rows:[
    ["Clinical","Prolonged chest pain over 30 minutes, with diaphoresis, nausea, dyspnea and weakness. As many as 25% are asymptomatic"],
    ["Electrocardiographic","ST elevation means transmural; no ST elevation means subendocardial"],
    ["Biochemical","Myoglobin, CK-MB and troponin, rising about 4 to 6 hours after the event"]
  ]},
  {title:"Time benchmarks in management", caption:"The numbers to quote.", head:["Benchmark","Target"], rows:[
    ["Golden hour","The first 60 minutes after the onset of ischemic symptoms"],
    ["Door to balloon","Within 90 minutes of hospital arrival"],
    ["Door to needle","Within 30 minutes of hospital arrival"],
    ["Preferred strategy","Primary percutaneous coronary intervention"],
    ["Initial therapy","Oxygen, nitrates, antiplatelet agents, anticoagulants, beta blockers, prompt reperfusion and arrhythmia monitoring"]
  ]},
  {title:"Complications of infarction", caption:"What can follow the event.", head:["Complication","Note"], rows:[
    ["Arrhythmia","Ventricular fibrillation is the usual cause of death, because dead muscle cannot conduct properly"],
    ["Papillary muscle dysfunction","Produces mitral regurgitation"],
    ["Ventricular aneurysm","A bulging of the healed scar"],
    ["Mural thrombus","Forms over an akinetic segment and may embolize"],
    ["Pericarditis","Fibrinous, 2 to 3 days after a transmural infarct"],
    ["Dressler syndrome","Antibodies against injured myocardium, weeks later"],
    ["Chronic ischemic heart disease","Diffuse myocardial atrophy, subendocardial vacuolization and interstitial fibrosis"]
  ]},
  {title:"Hypertension classification", caption:"Table No. 2 from the trans.", head:["Category","Systolic","Diastolic"], rows:[
    ["Normal","Under 130","Under 85"],
    ["High normal","130 to 139","85 to 89"],
    ["Stage 1, mild","140 to 159","90 to 99"],
    ["Stage 2, moderate","160 to 179","100 to 109"],
    ["Stage 3, severe","180 to 209","110 to 119"],
    ["Stage 4, very severe","Over 210","Over 120"]
  ]},
  {title:"Essential against malignant hypertension", caption:"Two courses of the same disease.", head:["Feature","Essential","Malignant"], rows:[
    ["Share of cases","90 to 95%","A small minority"],
    ["Diastolic pressure","Over 90 mmHg","Usually over 120 mmHg"],
    ["Course","Compatible with long life if controlled","Rapidly rising pressure"],
    ["Renal vessels","Hyaline arteriolosclerosis","Hyperplastic arteriolosclerosis, onion skin"],
    ["Kidney","Benign nephrosclerosis","Renal failure"],
    ["Eye","Usually quiet","Retinal hemorrhages and papilledema"],
    ["Untreated outcome","Slow organ damage over decades","Death within one or two years"]
  ]},
  {title:"The two arteriolosclerosis patterns", caption:"Hyaline and hyperplastic contrasted.", head:["Feature","Hyaline","Hyperplastic"], rows:[
    ["Appearance","Homogeneous pink hyaline thickening with loss of structural detail","Onion skin, concentric, laminated thickening"],
    ["Lumen","Narrowed","Narrowed"],
    ["Mechanism","Leakage of plasma components across the endothelium and increased matrix production by smooth muscle","Response to more acute or severe elevations in pressure"],
    ["Clinical setting","Benign nephrosclerosis in long-standing hypertension and diabetes","Malignant hypertension"]
  ]},
  {title:"Systemic hypertensive heart disease", caption:"The criteria and the consequence.", head:["Item","Detail"], rows:[
    ["Minimal criterion 1","Left ventricular hypertrophy, usually concentric, with no other cause"],
    ["Minimal criterion 2","A history of hypertension"],
    ["Nature of the change","An adaptive response to pressure overload"],
    ["Chamber","Becomes smaller as the wall thickens"],
    ["Consequence","Blood supply cannot reach up the thickened wall, so ischemia and infarction follow"]
  ]},
  {title:"Cor pulmonale", caption:"Right heart disease of pulmonary origin.", head:["Feature","Acute","Chronic"], rows:[
    ["Change","Right ventricular dilatation","Right ventricular hypertrophy"],
    ["Cause","Massive pulmonary embolism","Obstruction of the pulmonary arteries over time"],
    ["Primary problem","In the lungs","In the lungs"],
    ["Cardiac disease","Secondary to the lung disease","Secondary to the lung disease"]
  ]},
  {title:"The five types of pericarditis", caption:"Each pattern with its usual cause.", head:["Type","Usual cause","Note"], rows:[
    ["Serous","Viral or autoimmune: rheumatic fever, lupus, scleroderma, tumors, uremia","Clear straw-coloured fluid"],
    ["Fibrinous and serofibrinous","Viral or autoimmune, and post-infarction","The most frequent type, giving a friction rub"],
    ["Purulent or suppurative","Bacteria, by direct extension, hematogenous seeding, lymphatic extension or direct introduction","Organization is the usual outcome, giving constriction"],
    ["Hemorrhagic","Usually secondary to cancer","Bloody fluid, often with malignant cells"],
    ["Caseous","Tuberculosis, and fungal infection can mimic it","Organizes into constrictive pericarditis"]
  ]},
  {title:"Healed pericarditis", caption:"Four end states of a healed sac.", head:["Entity","Description"], rows:[
    ["Soldier's plaque","Fibrous thickening of the serosal membranes"],
    ["Adhesive pericarditis","Complete obliteration of the pericardial sac, converting it into a thick fibrous wall"],
    ["Adhesive mediastinopericarditis","The sac adheres to surrounding structures, giving systolic retraction of the rib cage and diaphragm, with cardiac hypertrophy and dilation"],
    ["Constrictive pericarditis","A dense fibrocalcific scar, often 0.5 to 1.0 cm thick, limiting diastolic expansion"]
  ]},
  {title:"Pericardial effusion and tamponade", caption:"Why speed matters more than volume.", head:["Item","Detail"], rows:[
    ["Normal fluid","30 to 50 mL, allowing contraction and offering lubrication"],
    ["Determinants of effect","The speed of accumulation and the amount of fluid"],
    ["Structures compressed","The thin-walled atria and the vena cava"],
    ["Result","Restricted cardiac filling, that is cardiac tamponade"],
    ["Usual cause of tamponade","Hemopericardium, blood within the pericardial cavity"]
  ]},
  {title:"Cardiac tumors", caption:"Primary and secondary disease of the heart.", head:["Item","Detail"], rows:[
    ["Overall","Metastatic tumors are more common than primary ones"],
    ["Primary tumors","Rare, and most are benign"],
    ["Commonest adult primary tumor","Myxoma, roughly 90% atrial"],
    ["Commonest primary malignant tumor","Angiosarcoma"],
    ["Myxoma site","Favors the region of the fossa ovalis"],
    ["Myxoma size","Under 1 cm to 10 cm, with a gelatinous appearance"],
    ["Myxoma symptoms","Ball valve obstruction, embolization, and fever and malaise from interleukin 6"],
    ["Familial form","Carney syndrome"]
  ]},
  {title:"Cardiac effects of non-cardiac neoplasms", caption:"Direct against indirect.", head:["Kind","Effects"], rows:[
    ["Direct","Pericardial and myocardial metastases, large vessel obstruction, pulmonary tumor emboli"],
    ["Indirect","Nonbacterial thrombotic endocarditis, carcinoid heart disease, pheochromocytoma-associated heart disease, myeloma-associated symptoms"],
    ["Commonest sources","Carcinoma of the lung and breast, melanomas, leukemias and lymphomas"]
  ]},
  {title:"Source notes for this module", caption:"Slips in the trans, kept as written with the correction noted.", head:["In the trans","What is meant"], rows:[
    ["Pericardial section headed as a pleural one","The subject of that section is the pericardium throughout"],
    ["Can reduce cardiac tamponade","Can produce cardiac tamponade"],
    ["Amyloid disposition","Amyloid deposition"],
    ["Vasopasm","Vasospasm"],
    ["Roughly 90% arterial, 80% within LA","Roughly 90% atrial, 80% within the left atrium"],
    ["Figures No. 6 and No. 7 share one caption","Both are labelled as an occluded coronary artery"],
    ["Two figures labelled Figure No. with no number","The phagocytosis diagram and the Blood Pressure Factors diagram"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
