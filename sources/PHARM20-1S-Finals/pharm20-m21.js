// PHARM20 Finals M21 Vasodilators and Treatment of Angina Pectoris
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m21", short: "M21 · Vasodilators and Treatment of Angina Pectoris",
  meta: "Module 21 · Dr. Rey Christian Cabreros · September 24, 2026",
  look: "vivid",
  sections: [
  {id:"s1", title:"I. Orientation, Legend and Shorthand", blocks:[
    {t:"prose", text:"This module is Module 21, Vasodilators and Treatment of Angina Pectoris, discussed by **Dr. Rey Christian Cabreros** on **September 24, 2026**. It moves from the disease (coronary artery disease and the three types of angina) through the physiology that explains why the drugs work (oxygen supply against oxygen demand), then through every drug class in turn, and finishes with a management flowchart and two worked cases."},
    {t:"key", label:"The trans's own icon legend", items:[
      "The brain icon marks a **Must Know** point, written here as {MK}.",
      "The notepad icon marks material carried over from the **Old Transes**, written here as {OT}.",
      "The book icon marks a point taken from a **Book**, written here as {BK}.",
      "The star icon marks a **Highlighted** point, written here as {HL}."
    ]},
    {t:"table", title:"Shorthand and abbreviations used in this trans", head:["Written as","Meaning"], rows:[
      ["CAD","Coronary artery disease"],
      ["ACS","Acute coronary syndrome"],
      ["NSTEMI","Non-ST-segment elevation myocardial infarction"],
      ["STEMI","ST-segment elevation myocardial infarction"],
      ["MI, AMI","Myocardial infarction and acute myocardial infarction"],
      ["NTG","Nitroglycerin"],
      ["CCB","Calcium channel blocker"],
      ["DHP, NDHP","Dihydropyridine and non-dihydropyridine"],
      ["VOC, ROC","Voltage-operated channel and receptor-operated channel"],
      ["BP, CO, TPR, PPR","Blood pressure, cardiac output and total peripheral resistance; the trans writes PPR once for TPR"],
      ["HR, SBP, MAP","Heart rate, systolic blood pressure and mean arterial pressure"],
      ["LV, LVH, LVEF, HFrEF","Left ventricle, left ventricular hypertrophy, left ventricular ejection fraction and heart failure with reduced ejection fraction"],
      ["EF","Ejection fraction"],
      ["SA, AV","Sinoatrial node and atrioventricular node"],
      ["WPW","Wolff Parkinson White syndrome"],
      ["ISA","Intrinsic sympathomimetic activity"],
      ["MSA","Membrane stabilizing activity"],
      ["PVD","Peripheral vascular disease"],
      ["RAAS","Renin angiotensin aldosterone system"],
      ["ACE, ADH","Angiotensin converting enzyme and antidiuretic hormone"],
      ["JG cells","Juxtaglomerular cells of the kidney"],
      ["eNOS, NO, cGMP, GMP","Endothelial nitric oxide synthase, nitric oxide, cyclic guanosine monophosphate and guanosine monophosphate"],
      ["mtALDH2, ALDH2","Mitochondrial aldehyde dehydrogenase 2, the nitrate bioactivating enzyme"],
      ["PDE5","Phosphodiesterase type 5, the enzyme sildenafil inhibits"],
      ["KATP","The ATP-sensitive potassium channel that nicorandil opens"],
      ["pFOX, FFA, FA, TAG","Partial fatty acid oxidation inhibitor, free fatty acid, fatty acid and triacylglycerol"],
      ["If","The funny current, the pacemaker current ivabradine blocks"],
      ["Na/K ATPase, Na/Ca exchanger","The sodium potassium pump and the sodium calcium exchanger of the myocyte"],
      ["VF, Vfib","Ventricular fibrillation"],
      ["PCI, PTCA, CABG","Percutaneous coronary intervention, percutaneous transluminal coronary angioplasty and coronary artery bypass grafting"],
      ["CK-MB","Creatine kinase MB fraction, a cardiac enzyme"],
      ["tPA, TPA","Tissue plasminogen activator, a thrombolytic"],
      ["q6h, OD, BID, TID, QID","Every six hours, once daily, twice daily, three times daily and four times daily"],
      ["SR, XL, CD","Sustained release, extended release and controlled delivery formulations"],
      ["T1/2","Elimination half-life"],
      ["COURAGE","Clinical Outcomes Utilizing Revascularization and Aggressive Drug Evaluation, the trial named in the trans"],
      ["ESC, ACC, AHA, ACEP, NAEMSP, SCAI","European Society of Cardiology, American College of Cardiology, American Heart Association, American College of Emergency Physicians, National Association of EMS Physicians and Society for Cardiovascular Angiography and Interventions"],
      ["EHJ","European Heart Journal, where the 2015 ESC guideline was published"],
      ["COR, LOE","Class of recommendation and level of evidence, the two columns of the guideline tables"],
      ["Di raw sure si Doc","Filipino aside meaning the lecturer is not sure, used where the trans warns that Dr. Icban might ask about duration or half-life"],
      ["Pero ST segment depression pa lang","Filipino aside meaning it is only ST-segment depression so far, said of the case patient"],
      ["Yun yung mga makikita mong events","Filipino aside meaning those are the events you would see happening"],
      ["Hindi agad-agad na magse-stress test","Filipino aside meaning the stress test is not done straight away"],
      ["Doon malalaman kung may residual ischemia","Filipino aside meaning that is when you will know whether there is residual ischemia"],
      ["deccreases, magtatanong, magstart magoccliude","Typographical slips in the trans for decreases, will ask and start to occlude"]
    ]},
    {t:"note", tone:"violet", title:"Source note", text:"The reference list for this module reads only: notes from the discussion by Dr. Cabreros. The trans numbers its figures 1 to 18 and its tables 1 to 4, then stops numbering: from page 9 onward many captions read Figure No. # or Figure No. x or simply Figure No. with no number at all. Those unnumbered figures are kept here and named by what they show. The DOME figure on page 4 and the one on page 18 are the same graphic, printed twice. Table No. 4, the calcium channel blocker table, is set as text in the trans rather than as an image, so it is typed out in full here. The Healthy Eating Plate graphic on page 18 has its caption at the foot of page 17."}
  ]},
  {id:"s2", title:"II. Coronary Artery Disease", blocks:[
    {t:"prose", text:"**Coronary artery disease, or CAD,** is a common heart condition in which the major blood vessels supplying the heart become **narrowed or blocked**. Narrowing of the blood vessels reduces blood flow, causing ischemia. **Ischemia** means an inadequate blood supply to a tissue, so that the oxygen delivered falls below what the tissue needs."},
    {t:"flow", style:"vertical", nodes:[
      {t:"Atherosclerosis", sub:"Plaque build-up in the arterial wall"},
      {t:"Reduced blood flow", sub:"The lumen of the coronary vessel narrows"},
      {t:"Limited oxygen-rich blood", sub:"Flow of oxygen-rich blood to the heart is limited"},
      {t:"Decreased oxygen supply", sub:"Myocardial oxygen supply falls below demand"}
    ]},
    {t:"key", label:"Cause and development", items:[
      "**Atherosclerosis**, meaning plaque build-up in the arterial wall, is the root cause.",
      "Atherosclerosis is closely associated with lipid metabolism, particularly an imbalance between LDL and HDL levels, which promotes **lipid accumulation in the arterial wall**.",
      "This is the point of contact with Module 20: the antilipidemic agents treat the process that produces the plaque, while this module treats what the plaque does to the heart."
    ]},
    {t:"key", label:"Possible outcome", items:[
      "Because of turbulent blood flow, plaque can rupture or tear, forming a **blood clot** that can further block or **completely stop blood flow**.",
      "Turbulent blood flow can also contribute to ischemia, depending on its severity."
    ]},
    {t:"key", label:"Common symptoms", items:[
      "**Angina, that is chest pain.** In angina, ischemia is mainly caused by narrowing of the coronary vessel lumen, which reduces blood flow to the myocardium.",
      "**Shortness of breath.**",
      "**Fatigue.**"
    ]}
  ]},
  {id:"s3", title:"III. Prevalence of Coronary Artery Disease", blocks:[
    {t:"figure", slot:"m21-f1", cap:"Figure No. 1 Global Prevalence Of Coronary Artery Disease"},
    {t:"key", label:"What the global map shows", items:[
      "Globally, CAD is a leading cause of mortality.",
      "It is **more noted in developing countries.**"
    ]},
    {t:"figure", slot:"m21-f2", cap:"Figure No. 2 Leading Causes of Death in the Philippines (2023)"},
    {t:"prose", text:"Since 2023, CAD has consistently been one of the leading causes of death, contributing significantly to both **mortality and morbidity**. In the Philippine chart, ischemic heart disease heads the list, ahead of neoplasms, cerebrovascular disease, diabetes mellitus, pneumonia, hypertensive diseases, chronic lower respiratory diseases, respiratory tuberculosis and the remainder of the digestive tract causes."}
  ]},
  {id:"s4", title:"IV. Signs and Symptoms of Acute Coronary Syndrome", blocks:[
    {t:"figure", slot:"m21-f3", cap:"Figure No. 3 Signs and Symptoms of Acute Coronary Syndrome (ACS)"},
    {t:"prose", text:"These are the common signs, symptoms and clinical findings associated with ACS. The figure groups them into the typical presentation (chest pain, sweating, breathlessness) and the atypical or nonspecific presentations that are easy to miss."},
    {t:"key", label:"Two findings the lecturer singled out", items:[
      "**Levine's sign:** a patient places a clenched fist over the center of the chest to describe ischemic chest pain or pressure.",
      "Nonspecific symptoms: **diaphoresis**, meaning cold sweating, **epigastric pain** and **shoulder pain** may also occur."
    ]},
    {t:"case", label:"Case", prompt:"Mr. CV, a 40-year-old executive, develops severe crushing substernal chest pain unrelieved with rest for more than 15 minutes after a stressful workday. At the ER, ECG confirmed ST-depression. What is your impression and how do we manage Mr. CV?", answer:"The class's initial impression was unstable angina, because the chest pain was not relieved by rest. The lecturer's caveat is the ST-segment depression.", why:"The ST segment represents the period between ventricular depolarization and repolarization, when the ventricles are fully depolarized. ST-segment depression indicates an abnormality at this level, and points toward a non-ST-elevation event rather than unstable angina alone. The case is worked through fully in the sections on ischemia and management."}
  ]},
  {id:"s5", title:"V. Stable Angina", blocks:[
    {t:"key", label:"Defining features {HL}", items:[
      "**Fixed stenosis from coronary atherosclerosis.** The narrowing is structural and does not come and go.",
      "Also known as typical, effort, classic or exertional angina.",
      "**The most common form.**",
      "Relieved with rest or nitroglycerin, beta blockers and calcium channel blockers."
    ]},
    {t:"key", label:"Why each drug relieves it", items:[
      "Nitroglycerin: it increases cGMP, which promotes dephosphorylation of the myosin light chain, causing smooth muscle relaxation and vasodilation.",
      "Beta blockers: they decrease heart rate and myocardial contractility, thereby reducing myocardial oxygen demand. Cardioselective beta-1 blockers are preferred because they primarily act on the heart."
    ]},
    {t:"note", tone:"teal", title:"From Batch 2028 {OT}", text:"Stable angina occurs most often during physical activity or stress. Diagnosis rests on history taking, stress testing, where chest pain during the test means the test is positive, and coronary angiography."}
  ]},
  {id:"s6", title:"VI. Variant Angina, also called Prinzmetal Angina", blocks:[
    {t:"key", label:"Defining features {BK} {HL}", items:[
      "**Transient coronary vasospasm.** A **vasospasm** is a sudden, reversible constriction of a blood vessel.",
      "Also known as Prinzmetal angina or vasospastic angina.",
      "Variant angina is transient and is not typically related to physical exertion.",
      "It can be triggered by emotional stress or sudden bursts of emotion due to coronary vasospasm.",
      "The sudden chest pain commonly portrayed in telenovelas and movies after an intense emotional event could represent vasospastic angina.",
      "**Uncommon form.**",
      "**Relieved with calcium channel blockers and nitroglycerin.**"
    ]},
    {t:"key", label:"Drug by drug", items:[
      "CCBs: first-line therapy, because they inhibit calcium influx into vascular smooth muscle, causing coronary vasodilation and preventing vasospasm.",
      "NTG: can be used initially to relieve acute episodes, but long-term prevention mainly relies on CCBs.",
      "Beta blockers are NOT first-line, because blocking beta-2 mediated vasodilation may leave alpha-1 mediated vasoconstriction unopposed, potentially worsening coronary vasospasm. This is especially concerning with nonselective beta blockers."
    ]},
    {t:"note", tone:"teal", title:"From Batch 2028 {OT}", text:"The main problem is a localized vasospasm of the coronary artery, secondary to transient vasospasm of localized portions of the coronary vessel. It is associated with underlying atheromas, which contribute to significant myocardial ischemia, so it is more severe because of atheromas plus vasospasms. Diagnosis is by history taking, asking whether it happens at rest, and by tests that provoke temporary spasm."}
  ]},
  {id:"s7", title:"VII. Unstable Angina", blocks:[
    {t:"key", label:"Defining features {BK} {HL}", items:[
      "**Increased frequency of chest pains.**",
      "Presents with episodes of angina occurring at rest, with increasing severity, frequency or duration in patients with previously stable angina. It may also occur as a new-onset event in patients with no prior history of angina.",
      "Caused by episodes of increased epicardial coronary artery resistance or small platelet clots occurring in the vicinity of an atheromatous plaque.",
      "Occurring at rest, it may lead to a myocardial infarction.",
      "**NOT relieved with rest or nitroglycerin.**"
    ]},
    {t:"figure", slot:"m21-f4", cap:"Figure No. 4 Demand and Supply Ischemia"},
    {t:"prose", text:"The figure separates the two ways ischemia arises. **Demand ischemia** comes from the heart asking for more oxygen than a narrowed vessel can deliver, as in effort angina. **Supply ischemia** comes from coronary artery spasm or occlusion cutting delivery, as in variant angina and acute coronary syndrome."}
  ]},
  {id:"s8", title:"VIII. Acute Coronary Syndrome", blocks:[
    {t:"figure", slot:"m21-f5", cap:"Figure No. 5 Types of Acute Coronary Syndrome"},
    {t:"table", title:"The three acute coronary syndromes", head:["Syndrome","Vessel state","ECG","Worked example"], rows:[
      ["Unstable angina","Increased epicardial resistance or small platelet clots near a plaque","May be normal or show nonspecific change","Increased frequency, severity or duration of chest pain, often at rest, not relieved by rest or NTG, may progress to MI"],
      ["NSTEMI","A partially occlusive coronary thrombus","ST-segment depression","Approximately `70%` stenosis, so around `30%` of the lumen remains available for blood flow"],
      ["STEMI","A severely stenotic or completely occlusive coronary thrombus","ST-segment elevation","Approximately `90%` stenosis, so only around `10%` of the lumen remains; a complete occlusion gives no blood flow at all"]
    ]},
    {t:"key", label:"The three definitions in the trans's own words", items:[
      "**Unstable angina** is characterized by an increased frequency, severity or duration of chest pain, often occurring at rest. Pain may not be relieved by rest or nitroglycerin and can progress to myocardial infarction.",
      "NSTEMI involves a partially occlusive coronary thrombus, causing significant reduction in coronary blood flow and myocardial ischemia. **ECG: ST-segment depression.**",
      "STEMI involves a severely stenotic or completely occlusive coronary thrombus, causing a more severe reduction or complete cessation of coronary blood flow. **ECG: ST-segment elevation.**"
    ]},
    {t:"figure", slot:"m21-f6", cap:"Figure No. 6 Main Problem during Ischemia"}
  ]},
  {id:"s9", title:"IX. The Haemodynamics behind the Treatment", blocks:[
    {t:"prose", text:"When ischemia occurs, blood vessel constriction increases blood pressure and the heart's workload, which in turn increases myocardial oxygen demand. These physiological stressors need to be reduced to prevent further myocardial injury. Every anti-anginal drug in this module works somewhere in this chain."},
    {t:"key", label:"Blood pressure", items:[
      "Blood pressure is determined by BP equals CO times TPR, where **CO is cardiac output** and **TPR is total peripheral resistance**.",
      "Both CO and TPR are directly proportional to BP, meaning that an increase in either one will increase blood pressure.",
      "However, TPR has a more significant effect on blood pressure regulation, because vascular resistance is highly sensitive to changes in vessel radius."
    ]},
    {t:"key", label:"Poiseuille's law", items:[
      "Resistance is proportional to viscosity times length, divided by the fourth power of the radius.",
      "Resistance is directly proportional to blood viscosity and vessel length, but inversely proportional to the fourth power of vessel radius.",
      "Therefore, even a small decrease in vessel radius can cause a large increase in resistance.",
      "As the vessel lumen narrows, TPR increases substantially, increasing the workload against which the heart must pump."
    ]},
    {t:"figure", slot:"m21-f7", cap:"Figure No. 7 Main Objective or Solution during Ischemia"},
    {t:"prose", text:"A healthy heart can normally increase coronary blood flow and oxygen delivery to meet its oxygen demands. However, coronary artery obstruction limits the maximum amount of oxygen that can be delivered, thereby restricting myocardial oxygen supply. When myocardial oxygen demand exceeds this limited supply, ischemia develops and produces anginal pain. The therapeutic goal is to restore adequate coronary blood flow and oxygen delivery to the myocardium while reducing myocardial workload and oxygen demand. In the graph the flat part of the oxygen delivery curve is the coronary obstruction, and the point at which the requirement line crosses it is where anginal pain begins; coronary vasodilation lifts the delivery curve, while reducing the requirement shifts the crossing point to the right."}
  ]},
  {id:"s10", title:"X. Angina Therapeutic Objectives and the DOME Mnemonic {HL}", blocks:[
    {t:"figure", slot:"m21-f8", cap:"Figure No. 8 Angina Therapeutic Objectives"},
    {t:"checks", title:"DOME, the mnemonic for teaching", items:[
      {k:"D", v:"Demand down, that is reduce myocardial oxygen demand"},
      {k:"O", v:"Oxygen supply up, that is increase myocardial oxygen supply"},
      {k:"M", v:"Metabolism optimized, that is optimize myocardial metabolism"},
      {k:"E", v:"Events prevented, that is prevent acute coronary events"}
    ]},
    {t:"table", title:"The five therapeutic objectives and the drugs that serve each", head:["Objective","Action","Drugs"], rows:[
      ["Reduce myocardial oxygen demand","Decrease heart rate","Beta blockers, ivabradine"],
      ["Reduce myocardial oxygen demand","Decrease contractility","Beta blockers, non-DHP CCBs"],
      ["Reduce myocardial oxygen demand","Decrease preload","Nitrates"],
      ["Reduce myocardial oxygen demand","Decrease afterload","CCBs, nitrates"],
      ["Increase myocardial oxygen supply","Coronary vasodilation","Nitrates, CCBs, nicorandil"],
      ["Increase myocardial oxygen supply","Improve blood flow","Ranolazine"],
      ["Increase myocardial oxygen supply","Relieve vasospasm","CCBs, nitrates"],
      ["Optimize myocardial metabolism","Shift to glucose","Trimetazidine"],
      ["Optimize myocardial metabolism","Inhibit late sodium current","Ranolazine"],
      ["Prevent acute coronary events","Antiplatelet therapy and reduce thrombosis","Aspirin, clopidogrel"],
      ["Improve long-term outcomes","Reduce mortality after MI","Beta blockers"],
      ["Improve long-term outcomes","Prevent remodeling and progression to heart failure","ACE inhibitors, beta blockers"],
      ["Improve long-term outcomes","Maintain exercise tolerance and quality of life","The programme as a whole"]
    ]},
    {t:"figure", slot:"m21-f9", cap:"Figure No. 9 Lecture Outline"},
    {t:"prose", text:"The outline figure sorts the **drugs used in angina pectoris** into **vasodilators** (the nitrates, split into short duration sublingual nitroglycerin, intermediate oral nitroglycerin and long duration isosorbide dinitrate), **cardiac depressants** (the calcium channel blockers such as verapamil and the beta blockers such as propranolol) and **other drugs** (the metabolism modifiers and rate inhibitors)."}
  ]},
  {id:"s11", title:"XI. Nitrates: Mechanism of Action", blocks:[
    {t:"key", label:"The headline facts", items:[
      "Nitric oxide is **synthesized by the body endogenously.**",
      "Nitrates give **rapid relief via venodilation and reduced preload.**",
      "They are **useful for acute angina and prophylaxis.**"
    ]},
    {t:"figure", slot:"m21-f10", cap:"Figure No. 10 Nitric Oxide"},
    {t:"flow", style:"vertical", nodes:[
      {t:"Nitrate given", sub:"Nitrates increase the availability of nitric oxide in vascular smooth muscle"},
      {t:"NO activates guanylyl cyclase", sub:"Guanylyl cyclase is the enzyme that makes cyclic GMP"},
      {t:"Cyclic GMP rises", sub:"Increased cGMP activates myosin light-chain phosphatase"},
      {t:"Myosin light chain dephosphorylated", sub:"Smooth muscle relaxation {BK}"},
      {t:"Vasodilation", sub:"Especially venodilation"}
    ]},
    {t:"key", label:"What increased cGMP causes", items:[
      "Vasodilation, especially venodilation, decreases venous return and preload, thereby reducing myocardial wall tension and oxygen demand. **Preload** is the stretch on the ventricle at the end of filling; **afterload** is the resistance the ventricle must pump against.",
      "**Antiplatelet effects by reducing platelet aggregation.**"
    ]},
    {t:"key", label:"Where the nitric oxide comes from", items:[
      "Endogenous NO is produced from L-arginine by endothelial nitric oxide synthase, eNOS.",
      "Organic nitrates such as nitroglycerin undergo bioactivation involving enzymes such as mitochondrial aldehyde dehydrogenase 2 and sulfhydryl-containing compounds, producing NO or NO-related signaling molecules."
    ]},
    {t:"key", label:"Sildenafil, sold as Viagra", items:[
      "A PDE5 inhibitor that prevents the breakdown of cGMP into GMP, resulting in increased cGMP levels.",
      "That shared end point is exactly why sildenafil and nitrates must never be combined."
    ]},
    {t:"figure", slot:"m21-f11", cap:"Figure No. 11 Effects of cGMP"},
    {t:"key", label:"cGMP has a dual purpose", items:[
      "In the blood vessel wall: increased cGMP gives smooth muscle relaxation and so vasorelaxation.",
      "In the blood: increased cGMP in platelets gives inhibition of platelet activation and aggregation, that is an antiplatelet effect."
    ]}
  ]},
  {id:"s12", title:"XII. Tolerance and Precautions of Nitrates {HL}", blocks:[
    {t:"key", label:"Tolerance", items:[
      "Watch for tolerance, which needs a nitrate-free interval.",
      "A major limitation of long-term nitrate therapy is tolerance, in which the response to the drug progressively decreases with continuous exposure.",
      "This is related in part to depletion or reduced availability of the enzymes and cofactors involved in nitrate bioactivation, including mtALDH2.",
      "To minimize tolerance, a nitrate-free interval is needed depending on the formulation and dosing regimen.",
      "For example, a transdermal nitroglycerin patch is removed for part of the day to allow responsiveness to recover.",
      "There should be at least `8 hours` off the medication to regenerate the needed enzymes for bioactivation."
    ]},
    {t:"table", title:"Two kinds of nitrate tolerance", head:["Kind","Also called","Time course","Mechanism given"], rows:[
      ["Acute tolerance","Tachyphylaxis","Develops rapidly, within days","Depletion of NO-activating enzymes"],
      ["Chronic tolerance","Long-term tolerance","Develops over days to weeks","Prolonged exposure"]
    ]},
    {t:"note", tone:"red", title:"Contraindication with PDE5 inhibitors", text:"Both increase cGMP, causing excessive vasodilation and severe hypotension when combined. Thus, nitrates are contraindicated with PDE5 inhibitors such as sildenafil."},
    {t:"table", title:"Short-acting against long-acting nitrates", head:["Class","Use","Examples","Point made"], rows:[
      ["Short-acting","Immediate symptom relief","Sublingual nitroglycerin","Rapid onset of action during acute anginal attacks, and it bypasses first-pass hepatic metabolism"],
      ["Long-acting","Maintenance therapy and prophylaxis","Isosorbide mononitrate, isosorbide dinitrate","Used between attacks rather than during one"]
    ]},
    {t:"prose", text:"The trans adds: consider short- against long-acting formulations and monitor blood pressure and symptom response."}
  ]},
  {id:"s13", title:"XIII. Adverse Effects of Nitrates", blocks:[
    {t:"key", label:"The alphabetical list as the trans gives it", items:[
      "**Diaphoresis.**",
      "**Flushing.**",
      "**Headache.** The most common is the throbbing type of headache.",
      "**Hypotension.**",
      "**Nausea and vomiting.**",
      "**Orthostatic hypotension.** The sinful drugs can also cause this effect, for example **terazoSIN**, the lecturer's play on the ending of the alpha-1 blocker names.",
      "**Palpitations**, **due to baroreceptor reflex.**",
      "**Rash.**",
      "**Sinus tachycardia.**",
      "**Syncope.**",
      "**Tolerance.**",
      "**Weakness.**"
    ]}
  ]},
  {id:"s14", title:"XIV. Effects of Nitrates on Coronary and Peripheral Circulation", blocks:[
    {t:"figure", slot:"m21-t1", cap:"Table No. 1 Effects of Nitrates"},
    {t:"table", title:"Table No. 1, typed out", head:["Effect","Mechanism and result"], fromFig:"m21-t1", rows:[
      ["Decreased ventricular volume","Decreased work and myocardial oxygen requirement"],
      ["Decreased arterial pressure","Decreased work and myocardial oxygen requirement"],
      ["Decreased ejection time","Decreased work and myocardial oxygen requirement"],
      ["Vasodilation of epicardial coronary arteries","Relief of coronary artery spasm"],
      ["Increased collateral flow","Improved perfusion of ischemic myocardium"],
      ["Decreased left ventricular diastolic pressure","Improved subendocardial perfusion"],
      ["Reflex tachycardia, a deleterious effect","Increased myocardial oxygen requirement, decreased diastolic perfusion time and coronary perfusion"],
      ["Reflex increase in contractility, a deleterious effect","Increased myocardial oxygen requirement"]
    ]},
    {t:"figure", slot:"m21-f12", cap:"Figure No. 12 Anti-Ischemic Mechanism"},
    {t:"key", label:"What the anti-ischemic figure shows", items:[
      "The goal is to ensure that the heart receives an adequate oxygen supply while reducing cardiac workload and promoting relaxation.",
      "It allows for adequate filling of blood into the chambers.",
      "At low doses the major anti-ischemic mechanism is venodilation, which decreases preload and so decreases myocardial oxygen demand.",
      "At high doses arteriolar dilation adds, which decreases afterload and again decreases myocardial oxygen demand.",
      "Dilation of the **large epicardial coronary arteries** adds to the oxygen supply side."
    ]}
  ]},
  {id:"s15", title:"XV. Duration of Nitrate Drugs and the AMI Recommendations", blocks:[
    {t:"figure", slot:"m21-t2", cap:"Table No. 2 Duration of Nitrates"},
    {t:"table", title:"Table No. 2, the duration groups", head:["Group","Members named in the table","Point"], fromFig:"m21-t2", rows:[
      ["Short-acting","Sublingual or buccal nitroglycerin, sublingual isosorbide dinitrate","Minutes of action, used in the attack itself"],
      ["Long-acting","Oral sustained-action nitroglycerin, transdermal nitroglycerin ointment and patch, oral isosorbide dinitrate and mononitrate","Hours of action, used for prophylaxis"],
      ["Very long-acting","Erythrityl tetranitrate and pentaerythritol tetranitrate","The longest acting preparations listed"]
    ]},
    {t:"key", label:"What the lecturer said about this table", items:[
      "Nitrates are highly effective in shortening or terminating episodes of angina on exertion or at rest.",
      "**It is highly effective if used prophylactically.**",
      "Di raw sure si Doc if magtatanong si Doc Icban about duration or half-life, meaning the lecturer was not sure whether Dr. Icban would ask about duration or half-life."
    ]},
    {t:"key", label:"The COURAGE trial", items:[
      "Clinical Outcomes Utilizing Revascularization and Aggressive Drug Evaluation, the COURAGE trial.",
      "`60` to `65%` of patients received combinations of short- and long-acting nitrates that relieved symptoms of chest pain."
    ]},
    {t:"figure", slot:"m21-t3", cap:"Table No. 3 AMI Recommendations"},
    {t:"table", title:"Table No. 3, the nitroglycerin recommendations in acute myocardial infarction", head:["Medication","Route","Suggested dosing","Considerations"], fromFig:"m21-t3", rows:[
      ["Nitroglycerin","Sublingual tablets or spray","`0.3` to `0.4 mg` every `5` minutes, up to a total of `3` doses","Use in hemodynamically stable patients with SBP above `90 mm Hg`"],
      ["Nitroglycerin","Intravenous","Start at `10` micrograms per minute and titrate to pain relief and hemodynamic tolerability","Consider for persistent anginal pain after one minute therapy, or if ACS is accompanied by hypertension or pulmonary edema. Avoid use in suspected RV infarction, SBP under `90 mm Hg`, or a change in SBP above `30 mm Hg` below baseline. Tachyphylaxis may occur after approximately `24 hours`"]
    ]}
  ]},
  {id:"s16", title:"XVI. Preventing and Treating Episodes of Angina", blocks:[
    {t:"key", label:"The counselling points", items:[
      "Offer a short-acting nitrate for preventing and treating episodes of angina.",
      "Advise people with stable angina how to administer the short-acting nitrate.",
      "To use the short-acting nitrate immediately before any planned exercise or exertion, as prophylaxis. This helps prevent an episode of chest pain or angina.",
      "Inform that side effects such as flushing, headache and light-headedness may occur.",
      "To sit down or find something to hold on to if feeling light-headed.",
      "When a short-acting nitrate is being used to treat episodes of angina, advise people to repeat the dose after `5` minutes if the pain has not subsided."
    ]},
    {t:"note", tone:"violet", title:"The lecturer's notes on counselling", text:"When advising the patient on how to use a short-acting nitrate, emphasize proper timing and administration. Educate the patient about nitrate tolerance, which can develop with continuous or frequent exposure. The medication should be used as prescribed, with an appropriate nitrate-free interval when indicated. This allows the body's nitrate-response mechanisms to recover and helps maintain the ability to bioactivate nitrates and generate NO."}
  ]},
  {id:"s17", title:"XVII. Other Nitro-Vasodilators: Nicorandil", blocks:[
    {t:"key", label:"The dual mechanism", items:[
      "**Nicorandil has a dual mechanism.**",
      "**It opens potassium ATP channels, causing vasodilation.**",
      "It has a nitrate-like NO and cGMP effect, resulting in arterial and venous dilation and reduced cardiac workload."
    ]},
    {t:"flow", style:"vertical", nodes:[
      {t:"KATP channel opens", sub:"Potassium leaves the vascular smooth muscle cell"},
      {t:"Membrane becomes more negative", sub:"Hyperpolarization"},
      {t:"Voltage-gated calcium channels close", sub:"Calcium entry into the cell falls"},
      {t:"Vasoconstriction prevented", sub:"The result is vasodilation"}
    ]},
    {t:"figure", slot:"m21-f13", cap:"Figure No. 13 Nicorandil"},
    {t:"table", title:"Nicorandil key features", head:["Feature","Detail"], rows:[
      ["Arterio- and veno-dilator","Reduces afterload and preload"],
      ["Venodilation","Acts as an NO donor, increasing cGMP and causing venous dilation, so preload falls"],
      ["Arteriolar dilation","Opens ATP-sensitive potassium channels, giving arterial smooth muscle relaxation, so afterload falls"],
      ["No tolerance","Comparable efficacy to existing agents; its potassium channel-opening effect does not depend on sulfhydryl groups, making it less susceptible to nitrate tolerance"],
      ["Haemodynamics","Decreases ventricular volume, decreases coronary vascular resistance and MAP, but heart rate and coronary blood flow are unchanged"]
    ]},
    {t:"table", title:"Nicorandil indications, adverse reactions and contraindications", head:["Heading","Detail"], rows:[
      ["Stable angina","Comparable to nitrates, calcium channel blockers and beta blockers"],
      ["Acute MI","More effective than isosorbide dinitrate in reperfusion"],
      ["Unstable angina","Some advantage over nitrates"],
      ["Adverse reactions","Headache, nausea and vomiting, dizziness, malaise and fatigue"],
      ["Metabolic profile","No significant effect on glucose or lipid metabolism, or on weight gain"],
      ["Contraindications","Hypersensitivity, left ventricular failure, systolic blood pressure under `100`, and concomitant use of PDE5 inhibitors such as sildenafil"]
    ]},
    {t:"figure", slot:"m21-f14", cap:"Figure No. 14 Nicorandil Mechanism of Action"},
    {t:"key", label:"What Figure No. 14 shows", items:[
      "On vascular smooth muscle: potassium channel opening gives hyperpolarization, giving vasodilatation.",
      "On the cardiomyocyte: potassium channel opening gives repolarization, giving decreased cardiac work."
    ]}
  ]},
  {id:"s18", title:"XVIII. Other Nitro-Vasodilators: Molsidomine", blocks:[
    {t:"table", title:"Molsidomine at a glance", head:["Heading","Detail"], rows:[
      ["Mechanism of action","A prodrug; it converts to linsidomine, which releases NO, increasing levels of cyclic GMP and decreasing intracellular calcium, giving vasodilation and inhibition of platelet aggregation"],
      ["Tolerance","No drug tolerance"],
      ["Use","Chronic stable angina; it may reduce cerebral vasospasm in stroke"],
      ["Pharmacokinetics","Long-acting, orally active, renal excretion"],
      ["Adverse effects","Headache, hypotension, dizziness, nausea, reflex tachycardia, hypersensitivity reactions, and thrombocytopenia in rare cases"]
    ]},
    {t:"prose", text:"A **prodrug** is an inactive compound that must be chemically converted in the body before it works. Molsidomine's active form is **linsidomine**. Because its NO release does not depend on the sulfhydryl-dependent bioactivation that nitroglycerin needs, it escapes the tolerance that limits the organic nitrates."}
  ]},
  {id:"s19", title:"XIX. Calcium Channel Blockers: Classes and Mechanism", blocks:[
    {t:"key", label:"Where they act", items:[
      "They act on **L-type voltage-operated channels and receptor-operated channels.**",
      "A **voltage-operated channel** opens in response to a change in membrane potential; a **receptor-operated channel** opens when an agonist binds its receptor."
    ]},
    {t:"table", title:"The two classes", head:["Class","Members","Main site and effect"], rows:[
      ["Dihydropyridines","Amlodipine, felodipine, isradipine, nicardipine, nifedipine, nisoldipine, nitrendipine","Primarily act on vascular smooth muscle, giving vasodilation and so decreased afterload"],
      ["Non-dihydropyridines","Verapamil, diltiazem","Primarily act on the heart, mainly on the conduction system at the SA and AV nodes, giving decreased heart rate and contractility"]
    ]},
    {t:"figure", slot:"m21-f15", cap:"Figure No. 15 Anti-anginals Mechanism of Action"},
    {t:"key", label:"Mechanism of action in detail", items:[
      "Binding to calcium channel protein, at a slightly different site for each class.",
      "Inhibits ionophoric activity of affected channels, for all agents. An **ionophore** is the ion-conducting part of a channel.",
      "Delays recovery of the affected voltage-operated channels, from the SA to the AV node.",
      "Cardio-selective order: verapamil is greater than diltiazem, which is much greater than nifedipine.",
      "Vaso-selective order: nifedipine is much greater than diltiazem, which is greater than verapamil."
    ]},
    {t:"key", label:"Other uses of CCBs", items:[
      "**Hypertension.**",
      "**Raynaud's disease.**",
      "**Migraine.**",
      "**Arrhythmias.** **CCBs are the class IV antiarrhythmics.**"
    ]}
  ]},
  {id:"s20", title:"XX. Calcium Channel Blocker Effects on Blood Vessels and Heart", blocks:[
    {t:"figure", slot:"m21-f16", cap:"Figure No. 16 Effects on blood vessels and heart"},
    {t:"key", label:"Why CCBs are arterial drugs", items:[
      "CCBs are primarily arterial drugs, so they mainly act on arterial smooth muscle, causing arteriolar dilation.",
      "In hypertension, reducing TPR has a major effect on blood pressure because BP equals CO times TPR.",
      "Arterioles are the major resistance vessels and have a much greater total cross-sectional area than arteries.",
      "Therefore, drugs that reduce TPR primarily act on the arterioles.",
      "This is why CCBs are commonly used as arterial vasodilators in the treatment of hypertension."
    ]},
    {t:"note", tone:"orange", title:"Sodium nitroprusside, the aside", text:"Sodium nitroprusside is used in hypertensive emergencies because it produces rapid arterial and venous vasodilation. It contains a cyanide group, which can lead to cyanide toxicity with prolonged or high-dose administration."},
    {t:"table", title:"Cardiac effects, site by site", head:["Site","Effect","Name of the effect","Consequence"], rows:[
      ["SA node","Decreased automaticity","Negative chronotropic effect","Lower heart rate, so reduced myocardial workload and oxygen demand"],
      ["AV node","Decreased conduction","Negative dromotropic effect","Slowed AV conduction, helping control rapid rhythms such as atrial fibrillation"],
      ["Cardiac myocytes","Decreased calcium entry and contractility","Negative inotropic effect","Reduced myocardial workload and oxygen demand"],
      ["Coronary arteries","Increased vasodilation","Coronary vasodilation","Increased coronary blood flow and myocardial oxygen supply"]
    ]},
    {t:"table", title:"Vascular effects", head:["Vessel","Effect","Consequence"], rows:[
      ["Peripheral arterioles","Increased vasodilation","Decreased TPR and decreased afterload, so the heart pumps against less resistance, reducing myocardial workload and oxygen demand"],
      ["Peripheral veins","Minimal venodilation","Preload is barely changed, which is why CCBs are not the preload drug of this module; the nitrates are"]
    ]},
    {t:"key", label:"The lecturer's summary of the cardiac effects", items:[
      "CCBs block calcium entry into vascular smooth muscle, causing arterial relaxation and vasodilation.",
      "In the coronary arteries, this helps prevent vasospasm and maintain coronary blood flow.",
      "In peripheral arteries, vasodilation lowers TPR and blood pressure, reducing afterload and myocardial oxygen demand.",
      "Thus, CCBs can improve myocardial oxygen supply while reducing oxygen demand, making them useful for both hypertension and angina.",
      "SA node: decreased automaticity and heart rate, except with nifedipine, which can cause reflex tachycardia due to strong vasodilation.",
      "AV node: decreased conduction, helping control rapid rhythms such as atrial fibrillation.",
      "Cardiac myocytes: decreased contractility, reducing cardiac workload and oxygen demand.",
      "These effects make CCBs useful for hypertension, angina and certain cardiac arrhythmias."
    ]}
  ]},
  {id:"s21", title:"XXI. Table No. 4: The Calcium Channel Blockers", blocks:[
    {t:"table", title:"Table No. 4 Calcium Channel Blockers, typed out in full", head:["Drug","Usual dose","Metabolism","Indication"], rows:[
      ["Nifedipine and nifedipine XL, a dihydropyridine","`20` to `40 mg` three times a day; XL `90 mg` once a day","Hepatic, half-life `4 hours`","Angina, hypertension, Raynaud's phenomenon"],
      ["Amlodipine, a dihydropyridine","`5` to `10 mg` a day","Hepatic, half-life `30` to `40 hours`","Angina, hypertension"],
      ["Felodipine, a dihydropyridine","`5` to `10 mg` a day","Hepatic, half-life `11` to `16 hours`","Hypertension, Raynaud's phenomenon"],
      ["Nicardipine and nicardipine SR, a dihydropyridine","`20` to `40 mg` three times a day; SR `30` to `60 mg` twice a day","Hepatic, half-life `2` to `4 hours`","Angina, hypertension"],
      ["Verapamil and verapamil SR, a non-dihydropyridine","`80` to `120 mg` three to four times a day; SR `180` to `480 mg` a day","Hepatic, half-life `6 hours`","Angina, hypertension, arrhythmias, migraine"],
      ["Diltiazem and diltiazem CD, a non-dihydropyridine","`30` to `90 mg` three to four times a day; CD `120` to `480 mg` a day","`60%` hepatic and `40%` renal, half-life `3` to `4 hours`","Angina, hypertension, Raynaud's phenomenon"]
    ]},
    {t:"note", tone:"teal", title:"The table's own footnote", text:"Doc said no need to memorize the dosages, just know the indications."},
    {t:"figure", slot:"m21-f17", cap:"Figure No. 17 DHP Effects"},
    {t:"prose", text:"**Nifedipine, amlodipine and felodipine, the dihydropyridines**, produce relaxation of vascular smooth muscle in arterial beds. The figure traces the chain from inhibition of coronary spasm and reduced peripheral resistance to lower blood pressure and lower afterload, and so to lower oxygen demand."},
    {t:"figure", slot:"m21-f18", cap:"Figure No. 18 Non-DHP Effects"},
    {t:"prose", text:"**Verapamil and diltiazem, the non-dihydropyridines**, produce **negative chronotropic, dromotropic and inotropic effects.** The figure follows the conduction pathway from the sinus node through impulse generation, the AV node and impulse conduction, to the ventricular muscle and electro-mechanical coupling, with heart rate falling and the note that nifedipine instead causes reflex tachycardia."}
  ]},
  {id:"s22", title:"XXII. Clinical Pearls: the Calcium Channel Blockers Drug by Drug", blocks:[
    {t:"table", title:"Amlodipine, nifedipine, felodipine and nicardipine", head:["Heading","Detail"], rows:[
      ["Site of action","Vascular smooth muscle"],
      ["Role in angina and hypertension","Potent arterial vasodilators, so afterload falls and myocardial oxygen demand falls"],
      ["Use","Hypertension and vasospastic, that is Prinzmetal, angina"],
      ["Side effects","Reflex tachycardia, gingival hyperplasia"],
      ["Note","Amlodipine is preferred for chronic use, because of its slow onset and long duration"]
    ]},
    {t:"table", title:"Verapamil", head:["Heading","Detail"], rows:[
      ["Site of action","Myocardium and AV node"],
      ["Role in angina and hypertension","Strong negative inotropic, dromotropic and chronotropic effects"],
      ["Use","Useful in stable angina and rate control, for example in atrial fibrillation"],
      ["Avoid in","HFrEF or AV block, because of the risk of bradycardia and heart block"],
      ["Unique side effect","Can cause constipation"]
    ]},
    {t:"table", title:"Diltiazem", head:["Heading","Detail"], rows:[
      ["Site of action","Both myocardium and vessels"],
      ["Role in angina and hypertension","Balanced effect: moderate vasodilation plus heart rate reduction"],
      ["Ideal for","Angina with hypertension, or vasospastic angina"],
      ["Safety","Safer than verapamil in mild left ventricular dysfunction"],
      ["Use","Useful when both blood pressure and heart rate control are desired"]
    ]}
  ]},
  {id:"s23", title:"XXIII. Non-DHP Contraindications", blocks:[
    {t:"figure", slot:"m21-n1", cap:"Figure (unnumbered in the trans) Non-DHP Contraindications, after Opie 2005"},
    {t:"prose", text:"Non-DHPs act heavily on the SA and AV nodes, so their contraindications cluster there."},
    {t:"table", title:"Where each contraindication sits", head:["Site","Contraindications","Why"], rows:[
      ["SA node","Sick sinus syndrome, digitalis toxicity, or concurrent beta-blockade","All of these already suppress the SA node, and adding a non-DHP risks dangerous bradycardia or sinus arrest"],
      ["AV node","Digitalis toxicity, beta-blockade, or existing AV block","Non-DHPs slow AV conduction and could worsen or cause complete heart block"],
      ["AV node, the rare exception","Antegrade conduction in WPW syndrome","Blocking the AV node could dangerously favor conduction through the accessory pathway"],
      ["Ventricle","Systolic heart failure","Their negative inotropic effect, meaning reduced contractility, can worsen an already weak, poorly contracting heart"]
    ]},
    {t:"note", tone:"teal", title:"Where non-DHPs are better suited", text:"They are better suited for diastolic failure with left ventricular hypertrophy, where the muscle is stiff but still contracts well."}
  ]},
  {id:"s24", title:"XXIV. DHP Contraindications", blocks:[
    {t:"figure", slot:"m21-n2", cap:"Figure (unnumbered in the trans) DHP Contraindications, after Opie 2005"},
    {t:"prose", text:"DHPs have little to no effect on the SA or AV node, which is why the figure prints **no SA nodal contraindications** and **no AV nodal contraindications**. Their risks come instead from their potent vasodilation and their lack of rate control."},
    {t:"table", title:"The four DHP contraindications", head:["Condition","Why DHPs are dangerous"], rows:[
      ["Aortic stenosis","Vasodilation can dangerously drop blood pressure when the heart already cannot increase output past the narrowed valve"],
      ["Hypertrophic obstructive cardiomyopathy","Vasodilation and reduced afterload can worsen the outflow obstruction typical of this condition"],
      ["Severe myocardial failure","Even though DHPs do not directly weaken contractility, the reflex tachycardia they cause increases oxygen demand, which is risky in a heart that is already failing"],
      ["Threatened myocardial infarction or unstable angina","Short-acting DHPs, especially immediate-release nifedipine, can cause reflex tachycardia and abrupt blood pressure swings, which can worsen ischemia in an unstable coronary situation"]
    ]},
    {t:"checks", title:"The one-line summary of both figures", items:[
      {k:"Non-DHPs", v:"Avoid when nodal suppression or reduced contractility is dangerous, that is conduction disease and systolic heart failure"},
      {k:"DHPs", v:"Avoid when vasodilation or reflex tachycardia is dangerous, that is fixed outflow obstruction and unstable ischemia"}
    ]}
  ]},
  {id:"s25", title:"XXV. Beta Blockers", blocks:[
    {t:"key", label:"The headline facts", items:[
      "Reduce myocardial oxygen demand by lowering heart rate and contractility, which decreases systolic blood pressure and afterload. They are a **cornerstone for stable and post-MI management.**",
      "Use cardioselective agents when possible; avoid in severe asthma or acute decompensated heart failure.",
      "Beta-1 adverse effects: bradycardia, heart block, heart failure.",
      "Beta-2 adverse effects: bronchospasm, worsening peripheral vascular disease, Raynaud's phenomenon."
    ]},
    {t:"figure", slot:"m21-n3", cap:"Figure (unnumbered in the trans) How Beta Blockers Reduce Cardiac Workload and Oxygen Demand"},
    {t:"table", title:"The five effects of beta blockers, as the trans numbers them", head:["Number","Effect","What it means"], rows:[
      ["1","Negative chronotropic at the SA node","Beta blockers reduce the firing rate of the SA node, the heart's pacemaker, slowing heart rate. This happens because they block sympathetic beta-1 stimulation, which normally speeds up the SA node"],
      ["2","Negative dromotropic at the AV node","They slow conduction through the AV node, meaning impulses take longer to pass from the atria to the ventricles. This is useful for controlling fast rhythms like atrial fibrillation"],
      ["3","Anti-arrhythmic","By suppressing excess sympathetic drive on both nodes and heart tissue, beta blockers help prevent or control abnormal rhythms, especially those triggered or worsened by adrenaline and sympathetic surges"],
      ["4","Negative inotropic at ventricular muscle","Beta blockers reduce the force of ventricular contraction, since beta-1 receptors normally boost contractile strength; blocking them weakens contraction"],
      ["5","Anti-ischemic","Because the heart is beating slower and contracting less forcefully, it needs less oxygen. This helps protect heart muscle that is not getting enough blood supply, as in coronary artery disease or angina"]
    ]}
  ]},
  {id:"s26", title:"XXVI. Additional Benefits of Beta Blockers and the RAAS", blocks:[
    {t:"key", label:"The listed additional benefits", items:[
      "Beta blockers are not commonly prescribed for angina, but they lessen the workload of the heart.",
      "**JG cells: decreased renin.** Cancelling out the beta-1 also cancels out renin production.",
      "**Membrane stabilizing activity, MSA:** stabilizes the cardiac action potential in the conducting system of the heart, giving decreased heart rate and conducting velocity, and **stabilization of the cell and lysosomal membrane.**",
      "**Antioxidant and antiproliferative effects.**",
      "Shift of the oxyhemoglobin curve to the right, which favours oxygen unloading to the tissue.",
      "**Inhibition of cardiac remodeling.**"
    ]},
    {t:"flow", style:"vertical", nodes:[
      {t:"Blood pressure drops", sub:"Negative feedback results in renin production in the JG cells"},
      {t:"Renin cleaves angiotensinogen", sub:"Giving angiotensin I"},
      {t:"Angiotensin I meets ACE", sub:"Giving angiotensin II"},
      {t:"Angiotensin II acts", sub:"On the blood vessel and on the zona glomerulosa of the adrenals"},
      {t:"Aldosterone secreted", sub:"Acts on the distal nephron and brings in water"},
      {t:"Cardiac output increases", sub:"And blood pressure is restored"}
    ]},
    {t:"key", label:"Two further actions of angiotensin II", items:[
      "Angiotensin II also stimulates the thirst center of the brain.",
      "Angiotensin II also stimulates aquaporin channels to retain more water."
    ]},
    {t:"prose", text:"A drop in blood pressure is sensed by two systems at once: the kidneys and the vasomotor center in the brainstem. In **pathway 1, the kidneys, which is hormonal**, a fall in blood pressure makes the kidneys release renin; **renin plus angiotensinogen gives angiotensin I**, and **angiotensin I plus ACE gives angiotensin II**, which raises blood pressure directly by vasoconstriction and indirectly through the adrenal gland, where more aldosterone retains sodium and water and so raises blood volume. In pathway 2, the vasomotor center, which is neural, a fall in blood pressure makes the vasomotor center in the brainstem send a sympathetic signal to the heart that raises the heart rate; beta blockers block the beta-1 receptors so the heart ignores that signal. The two meet where increased blood volume plus increased heart rate gives increased cardiac output, and increased cardiac output raises blood pressure, so the **compensatory loop is closed**. ACE inhibitors, blocking the hormonal arm, plus beta blockers, blocking the neural arm, give complete suppression of the compensatory mechanisms and the blood pressure falls."},
    {t:"figure", slot:"m21-n4", cap:"Figure (unnumbered in the trans) Effects of Beta Blockers"},
    {t:"note", tone:"violet", title:"Doc's notes on prescribing in hypertension", text:"If you come across two different patients with hypertension, they may not have the same prescription. This depends on the patients' systolic and diastolic blood pressure. Systolic is contraction, diastolic is relaxation. In the context of physics, blood pressure would refer either to resistance or to volume: systolic is a problem with resistance, diastolic a problem with volume. In the formula BP equals CO times PPR, cardiac output pertains to the volume and PPR is the resistance. For example, if you eat a high fatty meal you would have a problem with resistance, that is with your systolic BP, and you can prescribe alpha-1 blockers. If your patient enjoys salty meals, recommend diet modification with a low salt, low fat diet, because water follows sodium. If the diastolic BP is high, prescribe diuretics. If both diastolic and systolic are elevated, prescribe ACE inhibitors, recalling the RAAS system."},
    {t:"ai", title:"See AI explanation: why blocking two pathways at once lowers blood pressure", items:[
      {p:"The trans sets out the two compensatory pathways and the two drug classes that block them. This explanation joins the steps up, and is added by Claude rather than copied from the trans."},
      {h:"A drop in blood pressure is sensed by two systems at once"},
      {why:[
        {icon:"droplet", tone:"teal", title:"Pathway 1, the kidneys, hormonal", text:"A fall in blood pressure makes the kidneys release renin. Renin plus angiotensinogen gives angiotensin I; angiotensin I plus ACE gives angiotensin II.", why:"Angiotensin II then raises blood pressure two ways: directly by vasoconstriction, and indirectly through the adrenal gland, where increased aldosterone retains sodium and water and so raises blood volume."},
        {icon:"bolt", tone:"orange", title:"Pathway 2, the vasomotor center, neural", text:"A fall in blood pressure makes the vasomotor center in the brainstem send a sympathetic signal to the heart, and that signal raises the heart rate.", why:"Beta blockers block the beta-1 receptors, so the heart ignores the signal, which prevents the rise in heart rate."},
        {icon:"activity", tone:"violet", title:"Where the two pathways meet", text:"Increased blood volume plus increased heart rate gives increased cardiac output, and increased cardiac output raises blood pressure, closing the compensatory loop.", why:"ACE inhibitors block the hormonal arm and beta blockers block the neural arm, so together they give complete suppression of the compensatory mechanisms and the blood pressure falls."}
      ]}
    ]}
  ]},
  {id:"s27", title:"XXVII. Classification of Beta Blockers", blocks:[
    {t:"key", label:"What to take note of", items:[
      "Take note of which ones are beta-1 selective.",
      "In third generation beta blockers there are also drugs that block alpha receptor activity, that is non-selective. They are **valuable in heart failure** and will have an effect on both arteries and veins."
    ]},
    {t:"figure", slot:"m21-n5", cap:"Figure (unnumbered in the trans) Generations of Beta Blockers, after Manrique C. et al., J Clin Hypertens 2009"},
    {t:"table", title:"The three generations as the figure sets them out", head:["Generation","Character","Members named"], fromFig:"m21-n5", rows:[
      ["First generation","Nonselective","Nadolol, oxprenolol, penbutolol, pindolol, propranolol, sotalol, timolol"],
      ["Second generation","Beta-1 selective","Acebutolol, atenolol, betaxolol, bisoprolol, esmolol, metoprolol"],
      ["Third generation, nonselective","Vasodilatory","Carteolol, carvedilol, labetalol, bucindolol"],
      ["Third generation, beta-1 selective","Vasodilatory","Betaxolol, celiprolol, nebivolol"]
    ]},
    {t:"figure", slot:"m21-n6", cap:"Figure (unnumbered in the trans) Beta Blockers Classification Based on ISA"},
    {t:"key", label:"Intrinsic sympathomimetic activity", items:[
      "Avoid giving beta blockers with intrinsic sympathomimetic activity, that is ISA positive.",
      "They are NOT beneficial to a patient with angina.",
      "It will increase the workload of the heart, though only partially, since they are partial agonists.",
      "ISA negative beta blockers: atenolol, esmolol, metoprolol, bisoprolol."
    ]},
    {t:"figure", slot:"m21-n7", cap:"Figure (unnumbered in the trans) 3rd Generation Beta Blockers"},
    {t:"table", title:"The third generation agents table, typed out", head:["Drug","MSA","ISA","Beta blockade","Other properties"], fromFig:"m21-n7", rows:[
      ["Labetalol","None","None","Non selective","Alpha-1 blockade"],
      ["Carvedilol","Present","None","Non selective","Alpha-1 blockade, calcium channel blockade, antioxidant"],
      ["Bucindolol","None","None","Non selective","Alpha-1 blockade, beta-2 agonism, increases HDL cholesterol"],
      ["Celiprolol","None","Present","Beta-1 selective","Beta-2 agonism, nitric oxide release"],
      ["Nebivolol","None","None","Beta-1 selective","Nitric oxide release, inhibits platelet aggregation"]
    ]},
    {t:"key", label:"The two the lecturer told us to take note of", items:[
      "Carvedilol: has vasodilating activities, alpha-1 blockade, calcium channel blocker, antioxidant.",
      "Nebivolol: beta-1 selective, nitric oxide release giving vasodilation."
    ]},
    {t:"checks", title:"B1 MANBABE, the beta-1 selective mnemonic", items:[
      {k:"M", v:"Metoprolol"},
      {k:"A", v:"Atenolol"},
      {k:"N", v:"Nebivolol"},
      {k:"B", v:"Bisoprolol"},
      {k:"A", v:"Acebutolol"},
      {k:"BE", v:"Betaxolol and esmolol"}
    ]},
    {t:"key", label:"Two more points on the selective agents", items:[
      "They are preferred for angina, myocardial infarction and certain arrhythmias.",
      "Beta receptor locations: beta-1 is the heart, remembered as one heart; beta-2 is the lungs, remembered as two lungs."
    ]}
  ]},
  {id:"s28", title:"XXVIII. Adverse Effects of Beta Blockers", blocks:[
    {t:"key", label:"The list", items:[
      "Beta-1 effects: bradycardia, heart block, heart failure. The lecturer calls this the **tone down effect.**",
      "Beta-2 effects: bronchospasm, worsening peripheral vascular disease, Raynaud's phenomenon.",
      "**Fatigue, depression, nightmares, impotence.**",
      "**Erectile dysfunction**, which is a **reason for non compliance in males.**",
      "**Sleep disturbances.**"
    ]},
    {t:"note", tone:"red", title:"Who is most at risk", text:"These are common effects. Non-selective beta blockers carry significant risks for specific patient populations: the vasospastic, the diabetic and the asthmatic."}
  ]},
  {id:"s29", title:"XXIX. Recommendations and Combination Therapy", blocks:[
    {t:"figure", slot:"m21-n8", cap:"Figure (unnumbered in the trans) Routine therapies in acute, subacute and long term phases"},
    {t:"table", title:"The beta-blocker recommendations, typed out", head:["Recommendation","Class","Level"], fromFig:"m21-n8", rows:[
      ["Oral treatment with beta blockers is indicated in patients with heart failure or LVEF under `40%` unless contraindicated","I","A"],
      ["Intravenous treatment with beta blockers should be considered at the time of presentation in patients undergoing primary PCI without contraindications, with no signs of acute heart failure, and with SBP above `120 mm Hg`","IIa","A"],
      ["Routine oral treatment with beta blockers should be considered during hospital stay and continued thereafter in all patients without contraindications","IIa","B"],
      ["Intravenous beta blockers must be avoided in patients with hypotension, acute heart failure, or AV block, or severe bradycardia","III","B"]
    ]},
    {t:"figure", slot:"m21-n8b", cap:"Figure (unnumbered in the trans) Recommendation for Beta-Blocker Therapy, 2025 ACC and AHA and SCAI guidelines for ACS"},
    {t:"prose", text:"That second card states that in patients with ACS without contraindications, early, meaning within `24 hours`, initiation of oral beta-blocker therapy is recommended to reduce risk of reinfarction and ventricular arrhythmias, at class of recommendation 1 and level of evidence A."},
    {t:"note", tone:"violet", title:"What these guideline cards are", text:"This is the guideline recommended by European Cardiology in how they use beta blockers in acute, subacute and long term phases."},
    {t:"figure", slot:"m21-n9", cap:"Figure (unnumbered in the trans) Combination Therapy"},
    {t:"table", title:"Which drug class lowers which determinant of myocardial oxygen consumption", head:["Determinant of increased myocardial oxygen consumption","Drugs that lower it"], fromFig:"m21-n9", rows:[
      ["Heart rate","Beta blockers, calcium channel blockers"],
      ["Blood volume, that is preload","Beta blockers, nitrates, calcium channel blockers"],
      ["Blood pressure, that is afterload","Beta blockers, nitrates, calcium channel blockers"],
      ["Left ventricular muscle size","Beta blockers, calcium channel blockers"],
      ["Muscle contractility","Beta blockers, calcium channel blockers"]
    ]},
    {t:"figure", slot:"m21-n10", cap:"Figure (unnumbered in the trans) Guidelines for Combinations"},
    {t:"note", tone:"teal", title:"The lecturer on combining", text:"You can actually give nitrates, CCBs and beta blockers hand in hand depending on the drug and on how severe or how long the symptom of angina is. For a volume problem you could give all three, because all would cause vasodilation."}
  ]},
  {id:"s30", title:"XXX. Metabolism Modifiers: Trimetazidine", blocks:[
    {t:"key", label:"The three metabolism modifiers", items:[
      "**Trimetazidine.**",
      "**Ranolazine.**",
      "**Ivabradine.**",
      "**These are meant for preventive purposes.**"
    ]},
    {t:"key", label:"Metabolic modulation, the pFOX mechanism", items:[
      "Substrate utilization is shifted from fatty acid to carbohydrate metabolism.",
      "The oxygen requirement of the glucose pathway is lower than that of the free fatty acid pathway.",
      "During ischemia, oxidized free fatty acid levels rise, blunting the glucose pathway.",
      "Trimetazidine is a partial fatty acid oxidase inhibitor, which is what pFOX stands for."
    ]},
    {t:"figure", slot:"m21-n11", cap:"Figure (unnumbered in the trans) Mechanism of Trimetazidine"},
    {t:"prose", text:"The figure shows the myocyte with two fuel lines. On the left, free fatty acid goes through beta-oxidation to acetyl-CoA; on the right, **glucose goes through pyruvate to acetyl-CoA**. **Trimetazidine blocks the beta-oxidation step**, so acetyl-CoA, and so the energy for contraction, comes from the glucose line instead. The figure's own key reads **pFOX equals partial fatty acid oxidation** and **FFA equals free fatty acid**."},
    {t:"note", tone:"violet", title:"The lecturer's explanation", text:"In the stage of ischemia you need oxygen and ATP and then to generate energy as well. Utilizing fatty acid as a means of energy is very taxing to the heart. You need more ATP for it to work because the heart is already struggling. What trimetazidine does is shift the metabolism of fatty acid into carbohydrate metabolism. The oxygen requirement of the glucose pathway is the advantage and the reason why it is a protective drug."},
    {t:"figure", slot:"m21-n12", cap:"Figure (unnumbered in the trans) Benefits of Trimetazidine"},
    {t:"table", title:"Benefits of trimetazidine, with the lecturer's gloss", head:["What changes","Direction","The lecturer's gloss"], fromFig:"m21-n12", rows:[
      ["Vascular endothelial function","Up","The wall of the heart is still able to do its function as a pumping organ"],
      ["Mitochondrial function","Up",""],
      ["Adiponectin level","Up",""],
      ["Oxidative stress","Down","Less work is done by the heart"],
      ["Fatty acid oxidation","Down",""],
      ["Inflammation","Down",""],
      ["Insulin resistance","Down",""],
      ["Vascular smooth muscle cell proliferation","Down",""]
    ]},
    {t:"figure", slot:"m21-n13", cap:"Figure (unnumbered in the trans) Adverse Effects of Trimetazidine"},
    {t:"table", title:"Adverse effects compared with ranolazine, as frequencies with percentage", head:["Adverse effect","Ranolazine","Trimetazidine","P value"], fromFig:"m21-n13", rows:[
      ["Dizziness","`3` at `16.7%`","`5` at `45.5%`","`0.10`"],
      ["Constipation","`2` at `11.1%`","`1` at `9.1%`","`0.66`"],
      ["Nausea","`5` at `27.8%`","`2` at `18.1%`","`0.45`"],
      ["Weakness","`9` at `50.0%`","`10` at `100%`","`0.02`"],
      ["Headache","`3` at `16.7%`","`2` at `18.1%`","`0.64`"],
      ["Dyspepsia","`3` at `16.7%`","`2` at `18.1%`","`0.48`"],
      ["Abdominal pain","`3` at `16.7%`","`1` at `9.1%`","`0.48`"],
      ["Palpitation","`0`","`5` at `45.5%`","`0.02`"],
      ["Hypotension","`3` at `16.7%`","`2` at `18.1%`","`0.54`"],
      ["Angina","`5` at `27.8%`","`4` at `36.4%`","`0.62`"],
      ["Gastric discomfort","`8` at `44.8%`","`5` at `45.5%`","`0.62`"],
      ["Vertigo","`2` at `11.1%`","`3` at `27.3%`","`0.26`"],
      ["Tinnitus","`2` at `11.1%`","`1` at `9.1%`","`0.64`"],
      ["Others","`9` at `50.0%`","`4` at `36.4%`","`0.46`"]
    ]},
    {t:"note", tone:"teal", title:"The lecturer on tolerability", text:"Trimetazidine is a well tolerated drug. With the list on the table it is manageable, unlike nitroglycerine where you can have dizziness, throbbing headache, weakness and so on."}
  ]},
  {id:"s31", title:"XXXI. Metabolism Modifiers: Ranolazine", blocks:[
    {t:"key", label:"What ranolazine does", items:[
      "This drug would interfere with or stop the progression.",
      "Remember the ST segment depression: with ranolazine there would be prevention, delays, and reduction of ST-segment depression.",
      "According to Doc: with ranolazine there would be prevention of the progression of ST segment depression to ST segment elevation."
    ]},
    {t:"figure", slot:"m21-n14", cap:"Figure (unnumbered in the trans) Mechanism of Ranolazine"},
    {t:"note", tone:"violet", title:"How ranolazine differs from the conventional anti-ischemics", text:"While conventional anti-ischemic medications, that is beta blockers, nitrates and calcium channel blockers, prevent ischemia by adjusting hemodynamics to decrease oxygen demand and increase supply, ranolazine targets the downstream consequences of ischemia. It directly addresses myocardial dysfunction, diastolic stiffness, electrical instability, and the resulting compression of nutritive blood vessels, without relying on changes in heart rate or blood pressure."},
    {t:"checks", title:"Ranolazine effect, as the trans lists it", items:[
      {k:"Inhibits", v:"Late sodium entry into the myocyte"},
      {k:"Prevents overload", v:"Sodium and calcium overload inside the cell"},
      {k:"Prevents dysfunction", v:"Mechanical dysfunction, that is the diastolic stiffness"},
      {k:"Prevents instability", v:"Electrical instability, that is the arrhythmias"}
    ]},
    {t:"figure", slot:"m21-n16", cap:"Figure (unnumbered in the trans) Late sodium entry that causes ST segment elevation"},
    {t:"key", label:"What that drawing shows", items:[
      "This drawing illustrates the effects of late sodium entry, which causes ST-segment elevation.",
      "The speaker explains that the drug is protective because, without it, this process could lead to a STEMI-type of angina or an acute event.",
      "Consequently, the medication serves as an example of a treatment for chronic stable angina that does not alter blood pressure, cardiac output or heart rate.",
      "Because its mechanism of action occurs exclusively within the cell to prevent spontaneous episodes from recurring, it has no effect on the heart rate.",
      "Regarding side effects, constipation is noted, and the drug may potentially increase the QT interval; however, this effect is considered more tolerable compared to other medications in its class."
    ]}
  ]},
  {id:"s32", title:"XXXII. Ischemia and Cellular Physiology {HL}", blocks:[
    {t:"prose", text:"Ischemia is the most common reason for spontaneous depolarization causing MI. **Spontaneous depolarization** means the myocyte depolarizes without waiting for the normal conducted impulse, which is how the lethal arrhythmias of infarction begin."},
    {t:"table", title:"Early against late ischemia", head:["Stage","Occlusion","Ion event","ECG"], rows:[
      ["Early ischemia","Partial occlusion, about `70%`","Shutdown of the sodium potassium pump, with potassium leaking out of the cell","ST depression"],
      ["Late ischemia","Total occlusion, about `90%`","Sodium accumulates inside the cell","ST-segment elevation, that is STEMI"]
    ]},
    {t:"key", label:"Intracellular sodium accumulation", items:[
      "**More sodium accumulates inside the cell.**",
      "**Water follows sodium, giving cellular swelling.**",
      "**Ventricular arrhythmias follow, up to ventricular fibrillation.**"
    ]},
    {t:"key", label:"Intracellular calcium overload", items:[
      "To compensate, calcium then flows into the cell.",
      "**It can contribute to arrhythmias.**",
      "Later it causes calcification and tissue fibrosis, leading to cell death."
    ]},
    {t:"figure", slot:"m21-n15", cap:"Figure (unnumbered in the trans) Ischemic Muscle cell"},
    {t:"note", tone:"violet", title:"The lecturer's full walk-through of the ischemic muscle cell", text:"This is a muscle cell, and every cell has a sodium potassium pump. When there is ischemia or coronary heart disease there is narrowing; if it is NSTEMI there is 70 percent occlusion. Ischemia is the most common reason for spontaneous depolarization, meaning that any activity the heart has to do, it would just do spontaneously. In early ischemia, with 70 percent occlusion in the blood vessel or narrowed artery, you stop the sodium potassium ATPase. There is already a decrease in oxygen supply, and you need oxygen to generate ATP, so it shuts down the pump. In that pump sodium must go out and potassium must go in, and there are already existing ions inside the cell. Potassium, as the major intracellular cation, is regulated in two ways: voltage-gated channels and non-regulated leak, so potassium ions can leave the cell at any time. When the pump is shut down there would be no problem keeping it in. If potassium goes out of the cell it would make the muscle cell negative, and this is seen as ST depression, because potassium is leaking out of the cell. By this time you would be giving nitroglycerin, but if there is no intervention there would be late ischemia or total occlusion at 90 percent stenosis. The pump is already shut down, potassium has already done its job but sodium has not, so sodium gets trapped inside because it is not removed or pumped out, and it makes the cell positive. That means there is already spontaneous depolarization. When sodium accumulates, water follows, which is why ischemic events are often inflammatory, the first sign being swelling. You would see ventricular fibrillation on the ECG tracing because of the spontaneous depolarization."},
    {t:"note", tone:"orange", title:"The lecturer on the sodium calcium exchanger and the two questions he asked", text:"Our heart needs to modify; it needs to remove the sodium out through calcium. The heart will use the sodium calcium exchanger: sodium has to go out, calcium has to come in, to compensate or save itself. As calcium gets inside the cell you would have spontaneous depolarization. Calcium depolarizes the atrium; sodium depolarizes the ventricle. So if given a calcium channel blocker, which arrhythmia would be controlled, atrial or ventricular? The atrium. If a sodium blocker, which would it target? The ventricle. If the cell was not able to compensate or throw out sodium, this is its last resort to save itself. When the cell is dying, calcium accumulates inside, and on a histology slide you would see fibrosis and calcification due to calcium accumulation."},
    {t:"figure", slot:"m21-n21", cap:"Figure (unnumbered in the trans) Sodium-Potassium Exchange"}
  ]},
  {id:"s33", title:"XXXIII. Metabolism Modifiers: Ivabradine", blocks:[
    {t:"key", label:"Mechanism of action", items:[
      "Selectively blocking the funny current channels in the SA node.",
      "Inhibition of hyperpolarizing activation of sodium channels in the SA node."
    ]},
    {t:"figure", slot:"m21-n17", cap:"Figure (unnumbered in the trans) Ivabradine (mode of action), after Koruth J.S. et al., J Am Coll Cardiol 2017;70(14):1777 to 84"},
    {t:"note", tone:"teal", title:"Review: the funny current", text:"The funny current represents the pacemaker current in physiology and operates in the atrium on a slow response curve. Three primary ions are involved in this current: sodium, potassium and calcium. Ivabradine targets this funny current to prolong the action potential duration, resulting in a longer refractory period."},
    {t:"key", label:"Why that is protective", items:[
      "It prolongs the action potential duration and creates a prolonged refractory period, meaning it takes more time for the heart to generate another action potential, which qualifies it as an antiarrhythmic.",
      "The drug is protective because it slows down the heart rate, providing a bradycardic effect that reduces the heart's oxygen demand when it is overworked.",
      "This medication is typically prescribed for stable angina.",
      "However, caution is advised against combining it with other heart rate-lowering medications such as beta blockers or calcium channel blockers like verapamil and diltiazem, because those agents affect the same pacemaker mechanism while ivabradine acts on impulse generation."
    ]},
    {t:"key", label:"Adverse effects", items:[
      "**Chest pain or pressure.**",
      "**Dizziness or fainting.**",
      "**Slow or irregular heartbeat.**",
      "**Worsening shortness of breath.**",
      "**Severe or persistent headache.**",
      "**Severe tiredness or weakness.**",
      "**Difficulty swallowing or breathing.**",
      "**Hoarseness.**"
    ]},
    {t:"note", tone:"violet", title:"The naming mnemonic", text:"Noting the bradi in Ivabradine reflects its bradycardic action and its effect on the pacemaker current to lower the heart rate."}
  ]},
  {id:"s34", title:"XXXIV. ACE Inhibitors", blocks:[
    {t:"figure", slot:"m21-n18", cap:"Figure (unnumbered in the trans) ACE inhibitors (mode of action), Nature Reviews Disease Primers"},
    {t:"prose", text:"ACE inhibitors play a key role in hypertension and acute coronary syndrome guidelines because they address both resistance and volume problems within the renin-angiotensin-aldosterone system."},
    {t:"table", title:"The three points the trans makes", head:["Heading","Detail"], rows:[
      ["Mechanism and fluid balance","Aldosterone handles fluid volume, while angiotensin II manages vascular resistance and acts on the kidneys to increase ADH and aquaporin channels for fluid retention"],
      ["Balanced dilation","ACE inhibitors provide balanced dilation by widening both arterioles and veins"],
      ["Cardiac benefits","This dilation reduces both preload and afterload, easing the workload on the heart"]
    ]},
    {t:"prose", text:"Because of these actions, ACE inhibitors are effective for treating volume-related issues and are standard medications incorporated into the management of both essential hypertension and acute coronary syndrome."},
    {t:"figure", slot:"m21-n19", cap:"Figure (unnumbered in the trans) 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes"},
    {t:"table", title:"The RAAS inhibitor recommendations, typed out", head:["Class of recommendation","Level of evidence","Recommendation"], fromFig:"m21-n19", rows:[
      ["1","A","In patients with ACS, LVEF `40%` or less, hypertension, diabetes mellitus, or STEMI with anterior location, an oral angiotensin-converting enzyme inhibitor or an angiotensin receptor blocker is indicated to reduce all-cause death and major adverse cardiac events"],
      ["1","B-R","In patients with ACS and LVEF `40%` or less, with heart failure symptoms or diabetes mellitus, a mineralocorticoid receptor antagonist is indicated to reduce all-cause death and major adverse cardiac events"],
      ["2a","A","In patients with ACS who are not considered high risk, an oral ACE inhibitor or an angiotensin receptor blocker is reasonable to reduce major adverse cardiac events"]
    ]},
    {t:"checks", title:"The trans's boxed ACE inhibitor recommendation", items:[
      {k:"Class I", v:"An ACE inhibitor should be administered within the first `24 hours` to all patients with STEMI, heart failure, or ejection fraction under `0.40`, unless contraindicated"}
    ]}
  ]},
  {id:"s35", title:"XXXV. Eplerenone", blocks:[
    {t:"table", title:"Eplerenone at a glance", head:["Heading","Detail"], rows:[
      ["Mechanism of action","Binds to aldosterone receptors in both renal and non-epithelial tissue, that is the heart, blood vessel and brain, for the treatment of hypertension"],
      ["Pharmacokinetics","Absorbed in `1.5` to `2 hours`"],
      ["Half-life","`3` to `6 hours`"],
      ["Protein binding","`50%`"],
      ["Adverse effects","Diarrhea, cough, fatigue, dizziness, increased potassium"],
      ["Dose","`25` to `50 mg` once to twice a day"],
      ["Class","Classified as a potassium-sparing diuretic, or a mineralocorticoid receptor antagonist"]
    ]},
    {t:"key", label:"Why it helps the ischemic heart", items:[
      "It operates via a receptor-based mechanism that targets aldosterone receptors.",
      "Because aldosterone causes the body to retain water, excess volume leads to increased preload, forcing the heart to work harder to pump blood.",
      "By blocking aldosterone, eplerenone helps reduce fluid volume and preload, which decreases the workload on the heart.",
      "Consequently, this drug class plays a key role in managing heart failure, and mineralocorticoid receptor antagonists are specifically recommended for patients with reduced ventricular ejection fraction and other forms of heart failure."
    ]},
    {t:"note", tone:"teal", title:"2015 ESC guidelines for ACS without ST elevation, European Heart Journal, September 2015", text:"Mineralocorticoid receptor antagonists, preferably eplerenone, are recommended in patients with LVEF of 35 percent or less and either heart failure or diabetes after non-ST-elevation ACS, but no significant renal dysfunction or hyperkalaemia."}
  ]},
  {id:"s36", title:"XXXVI. The Case Worked Through, and Follow-Up", blocks:[
    {t:"case", label:"Case", prompt:"Mr. CV, a 40-year-old executive, develops severe crushing substernal chest pain unrelieved by rest for more than 15 minutes after a stressful workday. At the ER, ECG confirmed ST depression. What is your impression, and how do we manage Mr. CV?", answer:"Treat him as a possible unstable arrhythmia that has not yet been detected, and keep a high index of suspicion.", why:"So, how do we manage our patient right now? We know that the patient might be suffering from a possible unstable arrhythmia that has not yet been detected, so we just have to maintain a high index of suspicion in this case. Pero ST segment depression pa lang, maybe nagstart palang mag-occlude, meaning it is only ST-segment depression so far and the occlusion may just be starting: `70%` stenosis that probably leads to a `90%` occlusion. So, from a non-STEMI, it could lead to a STEMI-type of occlusion."},
    {t:"figure", slot:"m21-n20", cap:"Figure (unnumbered in the trans) ESC Diagram"},
    {t:"key", label:"How to read the ESC combination diagram", items:[
      "It depends on what your patient is presenting. If you see this diagram, it means you could use combinations of the drugs depending on the patient's presentation, whether the patient is having chest pain activated by effort and not relieved by rest.",
      "You could actually use either a calcium channel blocker or a beta blocker if we are dealing with stable patients.",
      "But if we are dealing with an unstable patient, then we might need more aggressive treatment.",
      "When we say aggressive, we may not only rely on medication but also consider intervention, such as surgical interventions."
    ]},
    {t:"key", label:"The lecturer's narration of the plaque rupture", items:[
      "Remember the patient already has ST-segment depression. So you should be alert and ready, because it is that particular thing that blocks your arteries; usually they are the ones that block, the plaques.",
      "Remember turbulence: the plaque may rupture. When that ruptures, the platelets would work overtime to close that coronary artery. So from ST-segment depression it might progress to ST-segment elevation.",
      "So, with sodium being trapped inside the cell, leading to spontaneous depolarization, and on the ECG tracing, ventricular fibrillation. Yun yung mga makikita mong events happening in a matter of minutes, meaning those are the events you would see happening, in front of you, as the patient develops them."
    ]},
    {t:"table", title:"ST wave depression against unstable angina with ST elevation", head:["Feature","ST wave depression","Unstable angina with ST elevation"], rows:[
      ["Ion event","Early ischemia, potassium leaks out","`90%` stenosis, sodium gets trapped within the cell"],
      ["Stenosis","`70%` stenosis","`90%` stenosis"],
      ["Stage","Symptoms begin","Events occur"],
      ["Location or lesion","Subendocardial ischemia","Plaque ruptured, and platelets are closing off the rest of the lumen"],
      ["Treatment","Vasodilators, because increasing the radius increases flow","Aspirin, then nitrates, then oxygen, then heparin, then tPA, then morphine, then beta blockers, and take to the cath lab for angiogram"]
    ]},
    {t:"key", label:"Stable angina, in the lecturer's shorthand", items:[
      "Comes on with exertion, goes away with rest.",
      "`30%` flow is enough at rest, but not on exertion.",
      "Look for cold areas, meaning no flow, meaning ischemic.",
      "Treatment: vasodilators, because increasing the radius increases flow.",
      "You just do not send the patients home. You have to monitor the patient. You have to move toward interventions with the patients."
    ]},
    {t:"key", label:"Follow-up for angina", items:[
      "**Pain goes away.**",
      "**Hospitalize for `24 hours`.**",
      "Do serial ECGs and cardiac enzymes, every `6 hours` for `24 hours`. If the workup is negative, then discharge home.",
      "Do a regular stress test in `6` weeks.",
      "Do a stress thallium test in `6` weeks. **Thallium flows through the coronary arteries.**",
      "Look for cold areas: no flow, that is ischemic.",
      "NOTE: if you think they might have had an MI, then do a calcium pyrophosphate scan. **Cells that die calcify**, and dead cells will take up the calcium pyrophosphate, so look for a hot spot."
    ]},
    {t:"note", tone:"violet", title:"Doc's note on the stress test {MK}", text:"The stress test is actually done 6 weeks after. You walk the patient inside with an ECG monitor and make sure that there is no more ST depression that could lead to ST elevation. Use cardiac enzymes to assess damage to the heart muscle wall, such as troponin and CK-MB levels. Hindi agad-agad na magse-stress test, meaning the stress test is not done straight away. After 6 weeks, doon malalaman kung may residual ischemia, meaning that is when you will know whether there is residual ischemia. An angiogram could also be used, referring to the cold spots."},
    {t:"note", tone:"violet", title:"Doc's note on monitoring the survivor {MK}", text:"The patient has survived. You should monitor them and make sure the cardiac enzymes are okay and not elevated. If elevated, that is okay, you have to do what you can to make them stay the same or, hopefully, go down. Then do a stress test after 6 weeks. The patient is hooked up to an ECG monitor to identify certain activity and determine whether it has triggered another anginal attack or arrhythmia, or what we call cardiac events or an occlusion."},
    {t:"note", tone:"violet", title:"Doc's note on the ST elevation patient {MK}", text:"Right in front of you, the patient had an elevated ST segment, probably because the arteries are already occluded by platelets. Spontaneous depolarization is already happening. The treatment would be, immediately when you admit the patient, give them aspirin, because the platelets are working hard. Give nitrates for vasodilation, then add or hook the patient up to oxygen. Then try to prevent further clotting, and the drug would be an anticoagulant. tPA, a thrombolytic, can be used to dissolve the clot. Give morphine. Why give morphine? For pain, and remember, workload: it can help decrease the workload of the heart. Beta blockers also lessen the workload of the heart. Hopefully there are no blockages, or the arteries are not totally blocked at all."},
    {t:"key", label:"Calcium pyrophosphate scan", items:[
      "Cells that die, then calcium gets trapped, leading to calcification.",
      "Dead cells will take up the calcium pyrophosphate, so look for a hot spot."
    ]},
    {t:"table", title:"Angiogram findings and what to do", head:["Finding","Treatment"], rows:[
      ["Any single- or double-vessel disease","Can be treated with PTCA, with a stent coated with clopidogrel"],
      ["Left main coronary artery occlusion","`70%` stenosis or more"],
      ["Three or more vessel disease","Go straight to surgery, that is CABG; you put another artery graft to bypass the blocked vessel"]
    ]},
    {t:"figure", slot:"m21-n22", cap:"Figure (unnumbered in the trans) Healthy Eating Plate"},
    {t:"prose", text:"As a point of always educating the patient, prevention is always better than cure. Eat well, live well, and avoid stress. The plate figure sets vegetables, whole grains, healthy protein and fruits around the plate, with healthy oils and water beside it, and the reminder to **sit less, move more**."}
  ]},
  {id:"s37", title:"XXXVII. Flowchart: Management of Angina in Coronary Artery Disease", blocks:[
    {t:"table", title:"Initial assessment and primary management", head:["Stage","Steps"], rows:[
      ["Initial assessment","Diagnose coronary artery disease. Grade severity by functional limitation, using the Goldman classification"],
      ["Primary management, lifestyle","Stop smoking, exercise, diet, manage depression"],
      ["Primary management, comorbidities","Control hypertension, diabetes and hyperlipidemia"],
      ["Primary management, drugs","Statins for aggressive lipid lowering; ACE inhibitors to reduce adverse cardiac events; antiplatelets, that is aspirin and clopidogrel, to prevent thrombosis"]
    ]},
    {t:"table", title:"Symptom control: pharmacologic anti-anginal therapy, with the goal of balancing oxygen supply and demand", head:["Objective","Drugs and how"], rows:[
      ["Reduce myocardial oxygen demand","Beta blockers, lowering heart rate and contractility; non-DHP CCBs, lowering heart rate and contractility; nitrates, lowering preload and afterload; ivabradine, lowering heart rate via funny current inhibition"],
      ["Increase myocardial oxygen supply","Nitrates and nicorandil for vasodilation; CCBs to relieve vasospasm; ranolazine to lower diastolic wall tension"],
      ["Optimize metabolism","Trimetazidine, shifting fatty acid to glucose; ranolazine, inhibiting the late sodium current"]
    ]},
    {t:"table", title:"Advanced and refractory cases, and long-term outcomes", head:["Stage","Steps"], rows:[
      ["Refractory angina or acute coronary syndromes","Percutaneous coronary intervention with stenting; coronary artery bypass grafting"],
      ["ACS standard of care","Urgent stenting plus antiplatelets plus statins plus heparin"],
      ["Prevent remodeling","ACE inhibitors, beta blockers"],
      ["Reduce mortality after MI","Beta blockers, ACE inhibitors"],
      ["Quality of life","Maintain exercise tolerance and quality of life"]
    ]},
    {t:"figure", slot:"m21-n23", cap:"Figure (unnumbered in the trans) DOME, the same Angina Therapeutic Objectives graphic printed again on the last page"}
  ]},
  {id:"s38", title:"XXXVIII. Final Review", blocks:[
    {t:"checks", title:"Disease and types", items:[
      {k:"CAD", v:"Narrowing or blockage of the major vessels supplying the heart, reducing blood flow and causing ischemia"},
      {k:"Cause", v:"Atherosclerosis, closely associated with an imbalance between LDL and HDL"},
      {k:"Outcome", v:"Turbulent flow ruptures or tears the plaque, forming a clot that further blocks or stops flow"},
      {k:"Prevalence", v:"Globally a leading cause of mortality, more noted in developing countries; a leading cause of death in the Philippines since `2023`"},
      {k:"Levine's sign", v:"A clenched fist over the center of the chest to describe ischemic chest pain"},
      {k:"Stable angina", v:"Fixed stenosis; typical, effort, classic or exertional; the most common form; relieved by rest or NTG"},
      {k:"Variant angina", v:"Transient coronary vasospasm; Prinzmetal or vasospastic; uncommon; relieved by CCBs and NTG"},
      {k:"Unstable angina", v:"Increased frequency of chest pain, at rest, not relieved by rest or NTG, may lead to MI"},
      {k:"NSTEMI", v:"Partially occlusive thrombus, ST depression, about `70%` stenosis leaving `30%` of lumen"},
      {k:"STEMI", v:"Severely stenotic or completely occlusive thrombus, ST elevation, about `90%` stenosis leaving `10%` of lumen"}
    ]},
    {t:"checks", title:"Physiology", items:[
      {k:"BP formula", v:"BP equals CO times TPR, and TPR has the greater effect because resistance is highly sensitive to vessel radius"},
      {k:"Poiseuille", v:"Resistance is proportional to viscosity times length over the fourth power of the radius"},
      {k:"Therapeutic goal", v:"Restore coronary flow and oxygen delivery while reducing workload and oxygen demand"},
      {k:"DOME", v:"Demand down, Oxygen supply up, Metabolism optimized, Events prevented"},
      {k:"Early ischemia", v:"About `70%` occlusion; the sodium potassium pump shuts down and potassium leaks out, giving ST depression"},
      {k:"Late ischemia", v:"About `90%` occlusion; sodium accumulates inside, giving ST elevation and STEMI"},
      {k:"Sodium accumulation", v:"Water follows sodium, giving cellular swelling, then ventricular arrhythmias and fibrillation"},
      {k:"Calcium overload", v:"Calcium enters to compensate, contributes to arrhythmias, then causes calcification and fibrosis and cell death"},
      {k:"Which ion depolarizes what", v:"Calcium depolarizes the atrium and sodium depolarizes the ventricle, so a CCB controls atrial and a sodium blocker ventricular arrhythmia"}
    ]},
    {t:"checks", title:"Nitrates", items:[
      {k:"Mechanism", v:"More NO, which activates guanylyl cyclase, raising cGMP, which activates myosin light-chain phosphatase and dephosphorylates the myosin light chain"},
      {k:"Two cGMP effects", v:"Vasodilation, especially venodilation, and an antiplatelet effect"},
      {k:"Endogenous NO", v:"Made from L-arginine by endothelial nitric oxide synthase"},
      {k:"Bioactivation", v:"Organic nitrates need mitochondrial aldehyde dehydrogenase 2 and sulfhydryl compounds"},
      {k:"Sildenafil", v:"A PDE5 inhibitor that stops the breakdown of cGMP, so it is absolutely contraindicated with nitrates"},
      {k:"Tolerance", v:"Acute tolerance, or tachyphylaxis, within days; chronic over days to weeks; needs at least `8 hours` nitrate-free"},
      {k:"Short-acting", v:"Sublingual nitroglycerin, which bypasses first-pass hepatic metabolism"},
      {k:"Long-acting", v:"Isosorbide mononitrate and dinitrate, used for prophylaxis"},
      {k:"Commonest adverse effect", v:"Headache, of the throbbing type"},
      {k:"Palpitations", v:"Due to the baroreceptor reflex"},
      {k:"AMI dosing", v:"Sublingual `0.3` to `0.4 mg` every `5` minutes up to `3` doses, in patients with SBP above `90 mm Hg`"},
      {k:"COURAGE", v:"`60` to `65%` of patients received combinations of short- and long-acting nitrates that relieved chest pain"}
    ]},
    {t:"checks", title:"Other nitro-vasodilators", items:[
      {k:"Nicorandil mechanism", v:"Dual: opens potassium ATP channels and gives a nitrate-like NO and cGMP effect"},
      {k:"Nicorandil haemodynamics", v:"Decreases ventricular volume, coronary vascular resistance and MAP, but heart rate and coronary blood flow are unchanged"},
      {k:"Nicorandil and tolerance", v:"No tolerance, because its potassium channel effect does not depend on sulfhydryl groups"},
      {k:"Nicorandil contraindications", v:"Hypersensitivity, LV failure, SBP under `100`, and PDE5 inhibitors"},
      {k:"Molsidomine", v:"A prodrug converted to linsidomine, which releases NO; no drug tolerance; long-acting, orally active, renally excreted"},
      {k:"Molsidomine uses", v:"Chronic stable angina, and it may reduce cerebral vasospasm in stroke"}
    ]},
    {t:"checks", title:"Calcium channel blockers", items:[
      {k:"Channels", v:"L-type voltage-operated channels and receptor-operated channels"},
      {k:"DHPs", v:"Amlodipine, felodipine, isradipine, nicardipine, nifedipine, nisoldipine, nitrendipine; vascular smooth muscle, so afterload falls"},
      {k:"Non-DHPs", v:"Verapamil and diltiazem; the heart and conduction system, so heart rate and contractility fall"},
      {k:"Cardio-selective order", v:"Verapamil greater than diltiazem, much greater than nifedipine"},
      {k:"Vaso-selective order", v:"Nifedipine much greater than diltiazem, greater than verapamil"},
      {k:"Other uses", v:"Hypertension, Raynaud's disease, migraine and arrhythmias, where CCBs are the class IV antiarrhythmics"},
      {k:"Nifedipine exception", v:"It can cause reflex tachycardia because of its strong vasodilation"},
      {k:"Verapamil side effect", v:"Constipation, which is unique to it"},
      {k:"Amlodipine", v:"Preferred for chronic use, because of slow onset and long duration"},
      {k:"Diltiazem", v:"Balanced, safer than verapamil in mild LV dysfunction, useful when both BP and heart rate control are wanted"},
      {k:"DHP side effects", v:"Reflex tachycardia and gingival hyperplasia"},
      {k:"Non-DHP contraindications", v:"Sick sinus syndrome, digitalis toxicity, beta-blockade, AV block, antegrade conduction in WPW, and systolic heart failure"},
      {k:"DHP contraindications", v:"Aortic stenosis, hypertrophic obstructive cardiomyopathy, severe myocardial failure, and threatened MI or unstable angina"},
      {k:"The one-line rule", v:"Non-DHPs are avoided when nodal suppression is dangerous; DHPs when vasodilation or reflex tachycardia is dangerous"}
    ]},
    {t:"checks", title:"Beta blockers", items:[
      {k:"Core action", v:"Lower heart rate and contractility, decreasing systolic BP and afterload"},
      {k:"Five effects", v:"Negative chronotropic, negative dromotropic, anti-arrhythmic, negative inotropic and anti-ischemic"},
      {k:"Renin", v:"Blocking beta-1 on the JG cells decreases renin production"},
      {k:"MSA", v:"Membrane stabilizing activity stabilizes the cardiac action potential and the cell and lysosomal membrane"},
      {k:"Other benefits", v:"Antioxidant and antiproliferative effects, a right shift of the oxyhemoglobin curve, and inhibition of cardiac remodeling"},
      {k:"B1 MANBABE", v:"Metoprolol, Atenolol, Nebivolol, Bisoprolol, Acebutolol, Betaxolol and Esmolol"},
      {k:"ISA", v:"Avoid ISA positive agents in angina, because they partially increase the workload of the heart"},
      {k:"ISA negative", v:"Atenolol, esmolol, metoprolol and bisoprolol"},
      {k:"Carvedilol", v:"Vasodilating, alpha-1 blockade, calcium channel blockade and antioxidant"},
      {k:"Nebivolol", v:"Beta-1 selective with nitric oxide release giving vasodilation"},
      {k:"Receptor locations", v:"Beta-1 is the heart, one heart; beta-2 is the lungs, two lungs"},
      {k:"Adverse effects", v:"Bradycardia, heart block and heart failure from beta-1; bronchospasm, worsening PVD and Raynaud's from beta-2; plus fatigue, depression, nightmares, impotence and sleep disturbance"},
      {k:"Highest risk groups", v:"The vasospastic, the diabetic and the asthmatic, with nonselective agents"},
      {k:"Early initiation", v:"Within `24 hours` in ACS without contraindications, to reduce reinfarction and ventricular arrhythmias"}
    ]},
    {t:"checks", title:"Metabolism modifiers and the RAAS drugs", items:[
      {k:"Trimetazidine", v:"A partial fatty acid oxidation inhibitor that shifts substrate from fatty acid to carbohydrate"},
      {k:"Why that helps", v:"The oxygen requirement of the glucose pathway is lower than that of the free fatty acid pathway"},
      {k:"Trimetazidine benefits", v:"Endothelial function, mitochondrial function and adiponectin up; oxidative stress, fatty acid oxidation, inflammation, insulin resistance and smooth muscle proliferation down"},
      {k:"Ranolazine", v:"Inhibits late sodium entry, preventing sodium and calcium overload, mechanical dysfunction and electrical instability"},
      {k:"Ranolazine haemodynamics", v:"It does not alter blood pressure, cardiac output or heart rate"},
      {k:"Ranolazine side effects", v:"Constipation, and it may increase the QT interval, though more tolerably than others in its class"},
      {k:"Ivabradine", v:"Selectively blocks the funny current channels in the SA node, prolonging action potential duration and the refractory period"},
      {k:"Ivabradine caution", v:"Avoid combining with beta blockers or with verapamil and diltiazem, which affect the same pacemaker mechanism"},
      {k:"ACE inhibitors", v:"Balanced dilation of arterioles and veins, so both preload and afterload fall"},
      {k:"ACE class I timing", v:"Within the first `24 hours` to all patients with STEMI, heart failure, or ejection fraction under `0.40`"},
      {k:"Eplerenone", v:"A mineralocorticoid receptor antagonist and potassium-sparing diuretic; half-life `3` to `6 hours`, `50%` protein bound, `25` to `50 mg` once to twice a day"},
      {k:"Eplerenone adverse effects", v:"Diarrhea, cough, fatigue, dizziness and increased potassium"},
      {k:"2015 ESC", v:"Eplerenone preferred in LVEF `35%` or less with heart failure or diabetes after non-ST-elevation ACS, without renal dysfunction or hyperkalaemia"}
    ]},
    {t:"checks", title:"Management and follow-up", items:[
      {k:"ST depression plan", v:"Vasodilators, because increasing the radius increases flow"},
      {k:"ST elevation plan", v:"Aspirin, nitrates, oxygen, heparin, tPA, morphine, beta blockers, then the cath lab for angiogram"},
      {k:"Why morphine", v:"For pain, and because it helps decrease the workload of the heart"},
      {k:"Admission", v:"Hospitalize for `24 hours`, with serial ECGs and cardiac enzymes every `6 hours` for `24 hours`"},
      {k:"Enzymes", v:"Troponin and CK-MB, used to assess damage to the heart muscle wall"},
      {k:"Stress test", v:"A regular stress test and a stress thallium test at `6` weeks, looking for cold areas meaning no flow"},
      {k:"Calcium pyrophosphate scan", v:"Used if you think they had an MI; dead cells calcify and take up the tracer, so look for a hot spot"},
      {k:"Single or double vessel", v:"PTCA with a stent coated with clopidogrel"},
      {k:"Left main occlusion", v:"`70%` stenosis or more"},
      {k:"Three or more vessels", v:"Go straight to surgery, that is CABG"},
      {k:"Goldman classification", v:"Used at initial assessment to grade severity by functional limitation"}
    ]}
  ]}
  ],
  summary: [
    "Coronary artery disease is narrowing or blockage of the major vessels supplying the heart.",
    "Narrowing reduces blood flow and causes ischemia.",
    "Atherosclerosis is the cause, tied to an imbalance between LDL and HDL.",
    "Turbulent flow can rupture a plaque, forming a clot that stops flow altogether.",
    "Angina is chest pain from narrowing of the coronary vessel lumen.",
    "Shortness of breath and fatigue are the other common symptoms.",
    "Coronary artery disease is a leading cause of mortality worldwide.",
    "It is more noted in developing countries.",
    "It has been a leading cause of death in the Philippines since two thousand and twenty three.",
    "Levine's sign is a clenched fist held over the center of the chest.",
    "Diaphoresis, epigastric pain and shoulder pain are nonspecific symptoms.",
    "Stable angina comes from fixed stenosis of coronary atherosclerosis.",
    "Stable angina is also called typical, effort, classic or exertional angina.",
    "Stable angina is the most common form.",
    "Stable angina is relieved with rest or nitroglycerin.",
    "Nitroglycerin increases cGMP and dephosphorylates the myosin light chain.",
    "Cardioselective beta-1 blockers are preferred because they act mainly on the heart.",
    "Variant angina is transient coronary vasospasm.",
    "Variant angina is also called Prinzmetal or vasospastic angina.",
    "Variant angina is not typically related to physical exertion.",
    "Emotional stress can trigger variant angina.",
    "Calcium channel blockers are first-line for variant angina.",
    "Nitroglycerin relieves the acute episode but prevention relies on calcium channel blockers.",
    "Beta blockers are not first-line in variant angina.",
    "Blocking beta-2 vasodilation leaves alpha-1 vasoconstriction unopposed.",
    "Unstable angina means an increased frequency of chest pains.",
    "Unstable angina occurs at rest and may lead to myocardial infarction.",
    "Unstable angina is not relieved with rest or nitroglycerin.",
    "NSTEMI involves a partially occlusive coronary thrombus.",
    "NSTEMI shows ST-segment depression on the ECG.",
    "About seventy percent stenosis leaves around thirty percent of the lumen.",
    "STEMI involves a severely stenotic or completely occlusive thrombus.",
    "STEMI shows ST-segment elevation on the ECG.",
    "About ninety percent stenosis leaves only around ten percent of the lumen.",
    "Blood pressure equals cardiac output times total peripheral resistance.",
    "Total peripheral resistance has the greater effect on blood pressure.",
    "Resistance is inversely proportional to the fourth power of vessel radius.",
    "A small decrease in radius causes a large increase in resistance.",
    "DOME stands for demand down, oxygen supply up, metabolism optimized, events prevented.",
    "Beta blockers and ivabradine lower heart rate.",
    "Beta blockers and non-dihydropyridine calcium channel blockers lower contractility.",
    "Nitrates lower preload.",
    "Calcium channel blockers and nitrates lower afterload.",
    "Nitrates, calcium channel blockers and nicorandil give coronary vasodilation.",
    "Ranolazine improves blood flow.",
    "Trimetazidine shifts metabolism to glucose.",
    "Ranolazine inhibits the late sodium current.",
    "Aspirin and clopidogrel prevent acute coronary events.",
    "Beta blockers reduce mortality after myocardial infarction.",
    "ACE inhibitors and beta blockers prevent remodeling.",
    "Nitrates increase the availability of nitric oxide in vascular smooth muscle.",
    "Nitric oxide activates guanylyl cyclase and increases cyclic GMP.",
    "Cyclic GMP activates myosin light-chain phosphatase.",
    "Dephosphorylation of the myosin light chain relaxes smooth muscle.",
    "Venodilation decreases venous return and preload.",
    "Cyclic GMP in platelets inhibits platelet activation and aggregation.",
    "Endogenous nitric oxide is made from L-arginine by endothelial nitric oxide synthase.",
    "Organic nitrates need mitochondrial aldehyde dehydrogenase two for bioactivation.",
    "Sildenafil is a PDE5 inhibitor that prevents the breakdown of cyclic GMP.",
    "Nitrates are contraindicated with PDE5 inhibitors.",
    "The combination causes excessive vasodilation and severe hypotension.",
    "Nitrate tolerance comes from depletion of the bioactivating enzymes.",
    "At least eight hours off the medication is needed to regenerate those enzymes.",
    "Acute nitrate tolerance is called tachyphylaxis and develops within days.",
    "Chronic nitrate tolerance develops over days to weeks.",
    "A transdermal patch is removed for part of the day.",
    "Sublingual nitroglycerin bypasses first-pass hepatic metabolism.",
    "Isosorbide mononitrate and dinitrate are the long-acting nitrates.",
    "The most common nitrate headache is the throbbing type.",
    "Nitrate palpitations are due to the baroreceptor reflex.",
    "Orthostatic hypotension is also caused by the drugs ending in sin.",
    "Nitrates decrease ventricular volume, arterial pressure and ejection time.",
    "Nitrates vasodilate the epicardial coronary arteries and relieve spasm.",
    "Increased collateral flow improves perfusion of ischemic myocardium.",
    "Lower left ventricular diastolic pressure improves subendocardial perfusion.",
    "Reflex tachycardia and increased contractility are the deleterious nitrate effects.",
    "At low doses the major anti-ischemic mechanism is venodilation.",
    "At high doses arteriolar dilation reduces afterload as well.",
    "Nitroglycerin is given sublingually at zero point three to zero point four milligrams.",
    "The sublingual dose is repeated every five minutes for up to three doses.",
    "Sublingual nitroglycerin needs a systolic blood pressure above ninety.",
    "Intravenous nitroglycerin starts at ten micrograms per minute.",
    "Tachyphylaxis to intravenous nitroglycerin may occur after about twenty four hours.",
    "In the COURAGE trial sixty to sixty five percent received combined nitrates.",
    "Repeat the short-acting nitrate dose after five minutes if pain has not subsided.",
    "Nicorandil opens potassium ATP channels and has a nitrate-like effect.",
    "Potassium leaving the cell causes hyperpolarization.",
    "Hyperpolarization closes voltage-gated calcium channels.",
    "Nicorandil reduces both afterload and preload.",
    "Nicorandil causes no tolerance because it does not need sulfhydryl groups.",
    "Nicorandil leaves heart rate and coronary blood flow unchanged.",
    "Nicorandil is contraindicated with sildenafil and in left ventricular failure.",
    "Molsidomine is a prodrug converted to linsidomine.",
    "Linsidomine releases nitric oxide and decreases intracellular calcium.",
    "Molsidomine causes no drug tolerance and is renally excreted.",
    "Molsidomine may reduce cerebral vasospasm in stroke.",
    "Calcium channel blockers act on L-type voltage-operated and receptor-operated channels.",
    "Dihydropyridines act primarily on vascular smooth muscle.",
    "Non-dihydropyridines act primarily on the heart and conduction system.",
    "Verapamil is the most cardio-selective and nifedipine the most vaso-selective.",
    "Calcium channel blockers are the class four antiarrhythmics.",
    "Calcium channel blockers also treat hypertension, Raynaud's disease and migraine.",
    "Arterioles are the major resistance vessels.",
    "Sodium nitroprusside is used in hypertensive emergencies.",
    "Sodium nitroprusside contains a cyanide group and can cause cyanide toxicity.",
    "At the sinoatrial node calcium channel blockers give a negative chronotropic effect.",
    "At the atrioventricular node they give a negative dromotropic effect.",
    "In cardiac myocytes they give a negative inotropic effect.",
    "In coronary arteries they give vasodilation and more oxygen supply.",
    "Peripheral veins show only minimal venodilation with calcium channel blockers.",
    "Nifedipine can cause reflex tachycardia because of strong vasodilation.",
    "Amlodipine has a half-life of thirty to forty hours.",
    "Nifedipine has a half-life of four hours.",
    "Diltiazem is sixty percent hepatic and forty percent renal.",
    "Verapamil is indicated for angina, hypertension, arrhythmias and migraine.",
    "Dihydropyridine side effects are reflex tachycardia and gingival hyperplasia.",
    "Amlodipine is preferred for chronic use because of slow onset and long duration.",
    "Verapamil causes constipation as a unique side effect.",
    "Verapamil is avoided in heart failure with reduced ejection fraction and in AV block.",
    "Diltiazem is safer than verapamil in mild left ventricular dysfunction.",
    "Non-dihydropyridines are avoided in sick sinus syndrome and digitalis toxicity.",
    "Non-dihydropyridines are avoided with beta-blockade and in AV block.",
    "The rare exception is antegrade conduction in Wolff Parkinson White syndrome.",
    "Non-dihydropyridines are contraindicated in systolic heart failure.",
    "They suit diastolic failure with left ventricular hypertrophy.",
    "Dihydropyridines have no sinoatrial or atrioventricular nodal contraindications.",
    "Dihydropyridines are avoided in aortic stenosis.",
    "Dihydropyridines are avoided in hypertrophic obstructive cardiomyopathy.",
    "Dihydropyridines are avoided in severe myocardial failure.",
    "Short-acting nifedipine is avoided in threatened infarction and unstable angina.",
    "Beta blockers lower heart rate, contractility, systolic pressure and afterload.",
    "Beta blockers are a cornerstone for stable and post-infarction management.",
    "Beta blockers give negative chronotropic and dromotropic effects.",
    "Beta blockers are anti-arrhythmic and anti-ischemic.",
    "Blocking beta-1 on juxtaglomerular cells decreases renin production.",
    "Membrane stabilizing activity stabilizes the cardiac action potential.",
    "Beta blockers shift the oxyhemoglobin curve to the right.",
    "Beta blockers inhibit cardiac remodeling.",
    "Angiotensin two stimulates the thirst center of the brain.",
    "Angiotensin two stimulates aquaporin channels to retain water.",
    "First generation beta blockers are nonselective.",
    "Second generation beta blockers are beta-one selective.",
    "Third generation beta blockers are vasodilatory.",
    "Beta blockers with intrinsic sympathomimetic activity are avoided in angina.",
    "Atenolol, esmolol, metoprolol and bisoprolol lack intrinsic sympathomimetic activity.",
    "Carvedilol adds alpha-one blockade, calcium channel blockade and antioxidant effect.",
    "Nebivolol is beta-one selective and releases nitric oxide.",
    "B1 MANBABE lists metoprolol, atenolol, nebivolol, bisoprolol, acebutolol, betaxolol and esmolol.",
    "Beta-one receptors are in the heart and beta-two in the lungs.",
    "Beta-one adverse effects are bradycardia, heart block and heart failure.",
    "Beta-two adverse effects are bronchospasm, worsening peripheral vascular disease and Raynaud's.",
    "Beta blockers also cause fatigue, depression, nightmares and impotence.",
    "Erectile dysfunction is a reason for non compliance in males.",
    "Nonselective beta blockers are riskiest in the vasospastic, diabetic and asthmatic.",
    "Early oral beta blockade within twenty four hours is recommended in acute coronary syndrome.",
    "Intravenous beta blockers are avoided in hypotension and acute heart failure.",
    "Trimetazidine is a partial fatty acid oxidation inhibitor.",
    "Trimetazidine shifts substrate from fatty acid to carbohydrate metabolism.",
    "The glucose pathway needs less oxygen than the free fatty acid pathway.",
    "During ischemia oxidized free fatty acid levels rise and blunt the glucose pathway.",
    "Trimetazidine raises endothelial function, mitochondrial function and adiponectin.",
    "Trimetazidine lowers oxidative stress, inflammation and insulin resistance.",
    "Trimetazidine is a well tolerated drug.",
    "Ranolazine prevents the progression of ST depression to ST elevation.",
    "Ranolazine inhibits late sodium entry into the myocyte.",
    "Ranolazine prevents sodium and calcium overload.",
    "Ranolazine prevents mechanical dysfunction and electrical instability.",
    "Ranolazine does not alter blood pressure, cardiac output or heart rate.",
    "Ranolazine causes constipation and may prolong the QT interval.",
    "Early ischemia is about seventy percent occlusion.",
    "In early ischemia the sodium potassium pump shuts down.",
    "Potassium leaking out gives ST depression.",
    "Late ischemia is about ninety percent occlusion.",
    "Sodium trapped inside the cell gives ST elevation.",
    "Water follows sodium and the cell swells.",
    "Cellular swelling leads to ventricular arrhythmias and fibrillation.",
    "Calcium entering to compensate causes calcification and fibrosis.",
    "Calcium depolarizes the atrium and sodium depolarizes the ventricle.",
    "Ivabradine selectively blocks the funny current channels in the sinoatrial node.",
    "The funny current is the pacemaker current.",
    "Sodium, potassium and calcium are the three ions of the funny current.",
    "Ivabradine prolongs the action potential duration and the refractory period.",
    "Ivabradine is typically prescribed for stable angina.",
    "Ivabradine should not be combined with beta blockers, verapamil or diltiazem.",
    "ACE inhibitors address both resistance and volume problems.",
    "Aldosterone handles fluid volume and angiotensin two handles vascular resistance.",
    "ACE inhibitors widen both arterioles and veins.",
    "ACE inhibitors reduce both preload and afterload.",
    "An ACE inhibitor is given within the first twenty four hours in STEMI.",
    "The ACE inhibitor indication covers heart failure or ejection fraction under zero point four zero.",
    "Eplerenone binds aldosterone receptors in renal and non-epithelial tissue.",
    "Eplerenone is a potassium-sparing diuretic and mineralocorticoid receptor antagonist.",
    "Eplerenone has a half-life of three to six hours and is fifty percent protein bound.",
    "Eplerenone is dosed at twenty five to fifty milligrams once to twice a day.",
    "Eplerenone causes diarrhea, cough, fatigue, dizziness and raised potassium.",
    "Eplerenone is preferred in low ejection fraction after non-ST-elevation acute coronary syndrome.",
    "ST depression means early ischemia with symptoms beginning.",
    "ST depression reflects subendocardial ischemia.",
    "Vasodilators treat ST depression because increasing radius increases flow.",
    "Unstable angina with ST elevation means the plaque has ruptured.",
    "Treatment runs aspirin, nitrates, oxygen, heparin, tPA, morphine then beta blockers.",
    "Morphine is given for pain and to decrease the workload of the heart.",
    "Hospitalize for twenty four hours with serial ECGs and cardiac enzymes.",
    "Cardiac enzymes are checked every six hours for twenty four hours.",
    "Troponin and CK-MB assess damage to the heart muscle wall.",
    "A regular stress test is done at six weeks.",
    "A stress thallium test is also done at six weeks.",
    "Thallium flows through the coronary arteries.",
    "Cold areas mean no flow and so ischemia.",
    "A calcium pyrophosphate scan is done if infarction is suspected.",
    "Dead cells take up calcium pyrophosphate, so look for a hot spot.",
    "Single or double vessel disease is treated with angioplasty and a clopidogrel-coated stent.",
    "Left main coronary artery occlusion means seventy percent stenosis or more.",
    "Three or more vessel disease goes straight to bypass surgery.",
    "The Goldman classification grades severity by functional limitation.",
    "Primary management includes stopping smoking, exercise, diet and managing depression.",
    "Statins give aggressive lipid lowering in coronary artery disease.",
    "Prevention is always better than cure: eat well, live well and avoid stress."
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
  {q:"What is coronary artery disease?", lvl:1, opts:["A condition in which the major vessels supplying the heart become narrowed or blocked", "A primary disorder of the cardiac conduction system of the heart at any dose in every patient", "An inflammatory disease of the pericardial sac and its lining", "A congenital malformation of the four cardiac valves"], a:0, r:"CAD is a common heart condition where the major blood vessels supplying the heart become narrowed or blocked (Sec. II)."},
  {q:"What does narrowing of the coronary vessels cause?", lvl:1, opts:["Increased blood flow with turbulent eddies", "Reduced heart rate without any ischemia", "Reduced blood flow, causing ischemia", "Increased oxygen supply to the myocardium"], a:2, r:"Narrowing of the blood vessels reduces blood flow, causing ischemia (Sec. II)."},
  {q:"What is atherosclerosis closely associated with?", lvl:1, opts:["Lipid metabolism, particularly an imbalance between LDL and HDL", "Potassium metabolism within the cardiac myocyte", "Iron metabolism and its storage in the liver", "Calcium metabolism in bone and parathyroid tissue in every patient"], a:0, r:"Atherosclerosis is closely associated with lipid metabolism, particularly an imbalance between LDL and HDL levels, which promote lipid accumulation in the arterial wall (Sec. II)."},
  {q:"What can turbulent blood flow do to a plaque?", lvl:1, opts:["Dissolve it slowly over several weeks", "Convert it into healthy endothelial tissue", "Rupture or tear it, forming a blood clot", "Push it harmlessly into a venous channel"], a:2, r:"Because of turbulent blood flow, plaque can rupture or tear, forming a blood clot that can further block or completely stop blood flow (Sec. II)."},
  {q:"Where is coronary artery disease more noted?", lvl:1, opts:["In the Arctic nations only", "In high-income countries alone", "Only in island nations of the Pacific", "In developing countries"], a:3, r:"Globally, CAD is a leading cause of mortality, more noted in developing countries (Sec. III)."},
  {q:"What is Levine's sign?", lvl:1, opts:["A flat palm pressed over the left shoulder", "A finger pointed at one small spot on the chest", "A clenched fist placed over the center of the chest", "A hand held over the epigastrium during exertion alone"], a:2, r:"Levine's sign: a patient places a clenched fist over the center of the chest to describe ischemic chest pain or pressure (Sec. IV)."},
  {q:"Which are the nonspecific symptoms the trans names?", lvl:1, opts:["Fever, rash and joint swelling", "Polyuria, polydipsia and weight loss in every patient", "Diaphoresis, epigastric pain and shoulder pain", "Tinnitus, vertigo and hearing loss"], a:2, r:"Nonspecific symptoms: diaphoresis, that is cold sweating, epigastric pain and shoulder pain may also occur (Sec. IV)."},
  {q:"What causes stable angina?", lvl:1, opts:["Fixed stenosis from coronary atherosclerosis", "Transient spasm of a localized coronary segment", "A completely occlusive coronary thrombus", "An inflammatory vasculitis of the coronary arteries"], a:0, r:"Stable angina is **fixed stenosis from coronary atherosclerosis** (Sec. V)."},
  {q:"Which are the other names for stable angina?", lvl:1, opts:["Typical, effort, classic or exertional angina", "Prinzmetal or vasospastic angina", "Crescendo or preinfarction angina in every patient", "Nocturnal or decubitus angina"], a:0, r:"AKA: typical, effort, classic or exertional angina (Sec. V)."},
  {q:"Which form of angina is the most common?", lvl:1, opts:["Variant angina", "Unstable angina", "Stable angina", "Microvascular angina"], a:2, r:"Stable angina is the **most common form** (Sec. V)."},
  {q:"Why are cardioselective beta-1 blockers preferred in stable angina?", lvl:1, opts:["Because they are absorbed faster from the gut", "Because they also dilate the coronary arteries", "Because they have no effect on heart rate at all", "Because they primarily act on the heart"], a:3, r:"Cardioselective beta-1 blockers are preferred because they primarily act on the heart (Sec. V)."},
  {q:"How is stable angina diagnosed, from Batch 2028?", lvl:1, opts:["Chest radiograph and serum potassium alone", "Echocardiography and thyroid function tests in every patient", "Blood culture and inflammatory markers", "History taking, stress testing and coronary angiography"], a:3, r:"{OT} Diagnosis is by history taking, stress testing, where chest pain means positive for the stress test, and coronary angiography (Sec. V)."},
  {q:"What causes variant angina?", lvl:1, opts:["Transient coronary vasospasm", "Fixed atherosclerotic stenosis only", "A completely occlusive thrombus", "Small platelet clots near a plaque"], a:0, r:"Variant angina is **transient coronary vasospasm** (Sec. VI)."},
  {q:"Which are the other names for variant angina?", lvl:1, opts:["Classic angina or effort angina", "Prinzmetal angina or vasospastic angina", "Crescendo angina or preinfarction angina", "Typical angina or exertional angina"], a:1, r:"AKA: Prinzmetal angina or vasospastic angina (Sec. VI)."},
  {q:"What can trigger variant angina?", lvl:1, opts:["Prolonged physical exertion only in every patient", "A high fat meal taken at night", "Emotional stress or sudden bursts of emotion", "Exposure to a high altitude"], a:2, r:"It can be triggered by emotional stress or sudden bursts of emotion due to coronary vasospasm (Sec. VI)."},
  {q:"Which class is first-line for variant angina?", lvl:1, opts:["Nonselective beta blockers", "Loop diuretics given orally", "Calcium channel blockers", "Antiplatelet drugs on their own"], a:2, r:"CCBs: first-line therapy, because they inhibit calcium influx into vascular smooth muscle, causing coronary vasodilation and preventing vasospasm (Sec. VI)."},
  {q:"Why are beta blockers not first-line in variant angina?", lvl:1, opts:["They have no effect on the coronary circulation at all in every patient", "Blocking beta-2 vasodilation leaves alpha-1 vasoconstriction unopposed", "They are far too slow in onset to be useful", "They cannot be given with any calcium channel blocker"], a:1, r:"Blocking beta-2 mediated vasodilation may leave alpha-1 mediated vasoconstriction unopposed, potentially worsening coronary vasospasm. This is especially concerning with nonselective beta blockers (Sec. VI)."},
  {q:"What is variant angina associated with, from Batch 2028?", lvl:1, opts:["Underlying atheromas, making it more severe", "A structurally normal coronary tree in every patient", "A congenital coronary anomaly", "An inherited channelopathy"], a:0, r:"{OT} It is associated with underlying atheromas, which contribute to significant myocardial ischemia, so it is more severe because of atheromas plus vasospasms (Sec. VI)."},
  {q:"What characterises unstable angina?", lvl:1, opts:["Increased frequency, severity or duration of chest pain, often at rest", "Pain only on exertion that goes away with rest at any dose in every patient", "Pain that is always relieved by nitroglycerin", "Pain confined to the early morning hours"], a:0, r:"Unstable angina presents with episodes of angina occurring at rest, with increasing severity, frequency or duration (Sec. VII)."},
  {q:"What causes unstable angina?", lvl:1, opts:["A fixed stenosis that never changes in size", "A complete thrombotic occlusion of the vessel at any dose, in every patient of this kind", "A spasm of the entire coronary tree at once", "Increased epicardial resistance or small platelet clots near an atheromatous plaque"], a:3, r:"It is caused by episodes of increased epicardial coronary artery resistance or small platelet clots occurring in the vicinity of an atheromatous plaque (Sec. VII)."},
  {q:"Is unstable angina relieved by rest or nitroglycerin?", lvl:1, opts:["No, it is not relieved by either", "Yes, by both reliably", "Yes, by rest but not nitroglycerin", "Yes, by nitroglycerin but not rest"], a:0, r:"Unstable angina is NOT relieved with rest or nitroglycerin {HL} (Sec. VII)."},
  {q:"What kind of thrombus is involved in NSTEMI?", lvl:1, opts:["A partially occlusive coronary thrombus", "A completely occlusive coronary thrombus", "A venous thrombus from the deep leg veins", "A septic embolus from a cardiac valve"], a:0, r:"NSTEMI involves a partially occlusive coronary thrombus, causing significant reduction in coronary blood flow and myocardial ischemia (Sec. VIII)."},
  {q:"Which ECG change goes with NSTEMI?", lvl:1, opts:["ST-segment depression", "ST-segment elevation", "A prolonged PR interval", "A widened QRS complex"], a:0, r:"**ECG: ST-segment depression** in NSTEMI (Sec. VIII)."},
  {q:"At about 70 percent stenosis, how much lumen remains?", lvl:1, opts:["Around `30%`", "Around `70%` alone", "Around `10%`", "None at all"], a:0, r:"Approximately `70%` stenosis, around `30%` of the lumen remains available for blood flow (Sec. VIII)."},
  {q:"Which ECG change goes with STEMI?", lvl:1, opts:["ST-segment depression", "T wave inversion only", "A shortened QT interval", "ST-segment elevation"], a:3, r:"**ECG: ST-segment elevation** in STEMI (Sec. VIII)."},
  {q:"At about 90 percent stenosis, how much lumen remains?", lvl:1, opts:["Only around `10%`", "Around `90%` alone", "Around `30%`", "Around `50%`"], a:0, r:"Approximately `90%` stenosis, only around `10%` of the lumen remains available for blood flow (Sec. VIII)."},
  {q:"What is the formula for blood pressure in this trans?", lvl:1, opts:["BP equals CO divided by TPR", "BP equals CO times TPR", "BP equals CO plus TPR", "BP equals TPR divided by CO"], a:1, r:"Blood pressure is determined by BP equals CO times TPR (Sec. IX)."},
  {q:"Why does TPR affect blood pressure more than cardiac output?", lvl:1, opts:["Vascular resistance is highly sensitive to changes in vessel radius", "Cardiac output is fixed and cannot change at all", "TPR is measured more accurately in the clinic", "Cardiac output does not contribute to blood pressure in every patient"], a:0, r:"TPR has a more significant effect on blood pressure regulation because vascular resistance is highly sensitive to changes in vessel radius (Sec. IX)."},
  {q:"In Poiseuille's law, resistance is inversely proportional to what?", lvl:1, opts:["The square of the vessel radius in every patient", "The length of the vessel", "The fourth power of the vessel radius", "The viscosity of the blood"], a:2, r:"Resistance is directly proportional to blood viscosity and vessel length, but inversely proportional to the fourth power of vessel radius (Sec. IX)."},
  {q:"What does the D in DOME stand for?", lvl:1, opts:["Diuresis, meaning remove excess fluid volume in every patient", "Demand down, meaning reduce myocardial oxygen demand", "Dilation of every systemic arteriole", "Digitalis as the first drug to be given"], a:1, r:"DOME: Demand down, Oxygen supply up, Metabolism optimized, Events prevented (Sec. X)."},
  {q:"Which two drugs lower heart rate in the DOME scheme?", lvl:1, opts:["Nitrates and nicorandil", "Trimetazidine and ranolazine alone", "Aspirin and clopidogrel", "Beta blockers and ivabradine"], a:3, r:"Decreased heart rate: beta blockers and ivabradine (Sec. X)."},
  {q:"Which class decreases preload in the DOME scheme?", lvl:1, opts:["Beta blockers", "Ivabradine", "Clopidogrel", "Nitrates"], a:3, r:"Decreased preload: nitrates (Sec. X)."},
  {q:"Which drug improves blood flow under increased oxygen supply?", lvl:1, opts:["Ranolazine", "Trimetazidine", "Ivabradine", "Aspirin"], a:0, r:"**Improve blood flow: ranolazine** (Sec. X)."},
  {q:"Which drug shifts myocardial metabolism to glucose?", lvl:1, opts:["Ranolazine alone", "Nicorandil", "Eplerenone", "Trimetazidine"], a:3, r:"**Shift to glucose: trimetazidine** (Sec. X)."},
  {q:"Which drugs prevent acute coronary events in the DOME scheme?", lvl:1, opts:["Nitrates and nicorandil", "Verapamil and diltiazem", "Ivabradine and ranolazine", "Aspirin and clopidogrel"], a:3, r:"Antiplatelet therapy: aspirin, clopidogrel (Sec. X)."},
  {q:"Which class reduces mortality after myocardial infarction?", lvl:1, opts:["Short-acting nitrates", "Beta blockers", "Dihydropyridine CCBs", "Potassium channel openers"], a:1, r:"Reduce mortality post-MI: beta blockers (Sec. X)."},
  {q:"What do nitrates increase in vascular smooth muscle?", lvl:1, opts:["The availability of intracellular calcium", "The activity of phosphodiesterase type 5", "The number of beta-1 receptors", "The availability of nitric oxide"], a:3, r:"Nitrates increase the availability of nitric oxide in vascular smooth muscle (Sec. XI)."},
  {q:"Which enzyme does nitric oxide activate?", lvl:1, opts:["Adenylyl cyclase", "Guanylyl cyclase", "Phosphodiesterase type 5", "Myosin light-chain kinase"], a:1, r:"NO activates guanylyl cyclase, increasing cyclic GMP (Sec. XI)."},
  {q:"Which enzyme does cyclic GMP activate?", lvl:1, opts:["Myosin light-chain phosphatase", "Myosin light-chain kinase alone", "Protein kinase A", "Guanylyl cyclase"], a:0, r:"**Increased cyclic GMP activates myosin light-chain phosphatase** (Sec. XI)."},
  {q:"What are the two effects of increased cGMP?", lvl:1, opts:["Vasoconstriction and a procoagulant effect", "Vasodilation and an antiplatelet effect", "Increased heart rate and contractility", "Diuresis and natriuresis"], a:1, r:"**Vasodilation, especially venodilation**, and antiplatelet effects by reducing platelet aggregation (Sec. XI)."},
  {q:"From what is endogenous nitric oxide produced?", lvl:1, opts:["L-lysine, by hepatic cytochrome enzymes in every patient", "L-arginine, by endothelial nitric oxide synthase", "Glutamine, by renal tubular cells", "Tyrosine, by the adrenal medulla"], a:1, r:"Endogenous NO is produced from L-arginine by endothelial nitric oxide synthase (Sec. XI)."},
  {q:"Which enzyme bioactivates organic nitrates?", lvl:1, opts:["Cytochrome P450 3A4 in the gut wall alone", "Catechol O-methyltransferase", "Mitochondrial aldehyde dehydrogenase 2", "Carbonic anhydrase in the red cell"], a:2, r:"Bioactivation involves **mitochondrial aldehyde dehydrogenase 2 and sulfhydryl-containing compounds** (Sec. XI)."},
  {q:"What does sildenafil inhibit?", lvl:1, opts:["Guanylyl cyclase directly", "Phosphodiesterase type 5", "Myosin light-chain phosphatase", "Endothelial nitric oxide synthase"], a:1, r:"Sildenafil is a PDE5 inhibitor that prevents the breakdown of cGMP into GMP (Sec. XI)."},
  {q:"How long should a nitrate-free interval be?", lvl:1, opts:["At least `8 hours`", "At least `30` minutes", "At least `48 hours`", "At least `2 hours`"], a:0, r:"There should be at least `8 hours` off the medication to regenerate the needed enzymes for bioactivation (Sec. XII)."},
  {q:"What is acute nitrate tolerance also called?", lvl:1, opts:["Anaphylaxis", "Idiosyncrasy", "Tachyphylaxis", "Desensitisation of receptors"], a:2, r:"Acute tolerance, or tachyphylaxis, develops rapidly, within days, due to depletion of NO-activating enzymes (Sec. XII)."},
  {q:"Why is sublingual nitroglycerin so fast?", lvl:1, opts:["It bypasses first-pass hepatic metabolism", "It is injected directly into the coronary artery", "It is stored in the myocardium beforehand", "It needs no bioactivation of any kind"], a:0, r:"Sublingual nitroglycerin has a rapid onset of action during acute anginal attacks and **bypasses first-pass hepatic metabolism** (Sec. XII)."},
  {q:"Which nitrates are used for maintenance and prophylaxis?", lvl:1, opts:["Sublingual nitroglycerin only", "Isosorbide mononitrate and isosorbide dinitrate", "Intravenous nitroglycerin only at any dose in every patient", "Sodium nitroprusside alone"], a:1, r:"Long-acting nitrates used for maintenance therapy and prophylaxis: isosorbide mononitrate and isosorbide dinitrate (Sec. XII)."},
  {q:"Which type of headache is most common with nitrates?", lvl:1, opts:["The throbbing type", "The band-like tension type", "The stabbing ice-pick type", "The morning occipital type"], a:0, r:"The most common is the throbbing type of headache (Sec. XIII)."},
  {q:"What causes the palpitations seen with nitrates?", lvl:1, opts:["The baroreceptor reflex", "Direct stimulation of the SA node", "Potassium loss from the myocyte", "Inhibition of the vagus nerve"], a:0, r:"**Palpitations, due to baroreceptor reflex** (Sec. XIII)."},
  {q:"Which drug ending does the trans link to orthostatic hypotension?", lvl:1, opts:["The drugs ending in sin, such as terazosin", "The drugs ending in olol, such as atenolol", "The drugs ending in pine, such as nifedipine", "The drugs ending in pril, such as captopril"], a:0, r:"The sinful drugs can also cause this effect, for example terazoSIN (Sec. XIII)."},
  {q:"Which deleterious effect of nitrates does Table No. 1 list?", lvl:1, opts:["Coronary vasospasm of the epicardial vessels", "Reflex tachycardia, which raises myocardial oxygen requirement", "A fall in collateral blood flow to ischemic muscle in every patient", "A rise in left ventricular diastolic pressure"], a:1, r:"Table No. 1 lists reflex tachycardia, increasing myocardial oxygen requirement and decreasing diastolic perfusion time and coronary perfusion as a deleterious effect (Sec. XIV)."},
  {q:"What is the major anti-ischemic mechanism of nitrates at low doses?", lvl:1, opts:["Venodilation, which reduces preload", "Arteriolar dilation, which reduces afterload", "Direct negative inotropy on the myocyte", "Blockade of the late sodium current"], a:0, r:"At low doses the major anti-ischemic mechanism is venodilation, which decreases preload (Sec. XIV)."},
  {q:"What is the sublingual nitroglycerin dose in acute MI?", lvl:1, opts:["`0.3` to `0.4 mg` every `5` minutes up to `3` doses", "`10 mg` every hour up to four doses in every patient", "`1 mg` once only, never repeated", "`5 mg` every `30` minutes as needed"], a:0, r:"Table No. 3 gives `0.3` to `0.4 mg` every `5` minutes, up to a total of `3` doses (Sec. XV)."},
  {q:"What systolic blood pressure is required for sublingual nitroglycerin?", lvl:1, opts:["Above `140 mm Hg`", "Above `60 mm Hg`", "Any pressure is acceptable", "Above `90 mm Hg`"], a:3, r:"Use in hemodynamically stable patients with SBP above `90 mm Hg` (Sec. XV)."},
  {q:"What proportion in the COURAGE trial received combined nitrates?", lvl:1, opts:["About `20` to `25%`", "`60` to `65%`", "`85` to `90%`", "Under `10%`"], a:1, r:"`60` to `65%` of patients received combinations of short- and long-acting nitrates that relieved symptoms of chest pain (Sec. XV)."},
  {q:"When should the short-acting nitrate dose be repeated?", lvl:1, opts:["After `30` minutes if the pain has not subsided", "After `5` minutes if the pain has not subsided", "Only the next day, never on the same day", "Immediately, with no interval at all"], a:1, r:"Repeat the dose after `5` minutes if the pain has not subsided (Sec. XVI)."},
  {q:"What is nicorandil's dual mechanism?", lvl:1, opts:["It blocks calcium channels and also blocks beta-1 receptors in every patient", "It inhibits ACE and also blocks the aldosterone receptor", "It blocks the funny current and inhibits late sodium entry", "It opens potassium ATP channels and has a nitrate-like NO and cGMP effect"], a:3, r:"Nicorandil opens potassium ATP channels and has a nitrate-like NO and cGMP effect (Sec. XVII)."},
  {q:"What happens when potassium leaves the vascular smooth muscle cell?", lvl:1, opts:["The membrane becomes more negative, causing hyperpolarization", "The membrane becomes more positive, causing depolarization alone", "Calcium channels open and calcium rushes in", "The cell swells because water follows the potassium"], a:0, r:"When potassium leaves the cell, the membrane becomes more negative, causing hyperpolarization, which closes voltage-gated calcium channels (Sec. XVII)."},
  {q:"What happens to heart rate and coronary blood flow with nicorandil?", lvl:1, opts:["Both rise sharply", "Both fall sharply", "They are unchanged", "Heart rate rises and flow falls"], a:2, r:"Nicorandil decreases ventricular volume, coronary vascular resistance and MAP, but heart rate and coronary blood flow are unchanged (Sec. XVII)."},
  {q:"Why does nicorandil not cause tolerance?", lvl:1, opts:["Its potassium channel effect does not depend on sulfhydryl groups", "It is not absorbed after the first few doses at any dose in every patient", "It is excreted unchanged in the urine", "It is given only once a week"], a:0, r:"Its potassium channel-opening effect does not depend on sulfhydryl groups, making it less susceptible to nitrate tolerance (Sec. XVII)."},
  {q:"Into what is molsidomine converted?", lvl:1, opts:["Nitroprusside", "Nicorandil", "Isosorbide mononitrate", "Linsidomine"], a:3, r:"Molsidomine is a prodrug that converts to linsidomine, which releases NO (Sec. XVIII)."},
  {q:"Besides angina, what may molsidomine reduce?", lvl:1, opts:["Cerebral vasospasm in stroke", "Pulmonary hypertension in infancy", "Renal artery stenosis of any cause", "Portal hypertension in cirrhosis"], a:0, r:"Molsidomine **may reduce cerebral vasospasm in stroke** (Sec. XVIII)."},
  {q:"Which channels do calcium channel blockers act on?", lvl:1, opts:["T-type channels in the renal tubule only", "L-type voltage-operated channels and receptor-operated channels", "Ligand-gated sodium channels of the myocyte at any dose in every patient", "ATP-sensitive potassium channels alone"], a:1, r:"CCBs act on **L-type voltage-operated channels and receptor-operated channels** (Sec. XIX)."},
  {q:"Which drugs are the non-dihydropyridines?", lvl:1, opts:["Amlodipine and nifedipine", "Verapamil and diltiazem", "Felodipine and nicardipine", "Isradipine and nitrendipine"], a:1, r:"**Non-dihydropyridines: verapamil, diltiazem** (Sec. XIX)."},
  {q:"Where do the dihydropyridines primarily act?", lvl:1, opts:["On the SA and AV nodes", "On the ventricular myocyte only", "On the renal collecting duct", "On vascular smooth muscle"], a:3, r:"DHPs primarily act on vascular smooth muscle, giving vasodilation and decreased afterload (Sec. XIX)."},
  {q:"What is the cardio-selective order of the CCBs?", lvl:1, opts:["Nifedipine greater than diltiazem, much greater than verapamil alone", "Diltiazem greater than verapamil, much greater than nifedipine", "Verapamil greater than diltiazem, much greater than nifedipine", "All three are exactly equal in selectivity"], a:2, r:"Cardio-selective: verapamil is greater than diltiazem, which is much greater than nifedipine (Sec. XIX)."},
  {q:"What is the vaso-selective order of the CCBs?", lvl:1, opts:["Verapamil much greater than diltiazem, greater than nifedipine alone", "Diltiazem much greater than nifedipine, greater than verapamil", "They are identical in vascular selectivity", "Nifedipine much greater than diltiazem, greater than verapamil"], a:3, r:"Vaso-selective: nifedipine is much greater than diltiazem, which is greater than verapamil (Sec. XIX)."},
  {q:"Which antiarrhythmic class are the calcium channel blockers?", lvl:1, opts:["Class I", "Class II", "Class IV", "Class III"], a:2, r:"**CCBs are the class IV antiarrhythmics** (Sec. XIX)."},
  {q:"Which drug is used in hypertensive emergencies and can cause cyanide toxicity?", lvl:1, opts:["Nicorandil given orally", "Isosorbide mononitrate", "Sodium nitroprusside", "Verapamil by slow infusion"], a:2, r:"Sodium nitroprusside is used in hypertensive emergencies because it produces rapid arterial and venous vasodilation. It contains a cyanide group, which can lead to cyanide toxicity (Sec. XX)."},
  {q:"What is the effect of a CCB at the SA node?", lvl:1, opts:["Increased automaticity, a positive chronotropic effect alone", "Decreased automaticity, a negative chronotropic effect", "Decreased conduction, a negative dromotropic effect", "Decreased contractility, a negative inotropic effect"], a:1, r:"SA node: decreased automaticity, producing a negative chronotropic effect and lower heart rate (Sec. XX)."},
  {q:"What is the effect of a CCB at the AV node?", lvl:1, opts:["Decreased automaticity, a negative chronotropic effect", "Increased contractility, a positive inotropic effect", "Decreased conduction, a negative dromotropic effect", "Increased conduction, a positive dromotropic effect"], a:2, r:"AV node: decreased conduction, producing a negative dromotropic effect and slowing AV conduction (Sec. XX)."},
  {q:"What happens to peripheral veins with a calcium channel blocker?", lvl:1, opts:["Marked venodilation with a large preload fall", "Minimal venodilation", "Venoconstriction with a rise in preload", "Complete collapse of the venous system"], a:1, r:"**Peripheral veins: minimal venodilation** (Sec. XX)."},
  {q:"Which CCB can cause reflex tachycardia?", lvl:1, opts:["Verapamil", "Diltiazem", "Nifedipine", "None of them can"], a:2, r:"Except with nifedipine, which can cause reflex tachycardia due to strong vasodilation (Sec. XX)."},
  {q:"What is the half-life of amlodipine in Table No. 4?", lvl:1, opts:["`4 hours`", "`30` to `40 hours`", "About `11` to `16 hours`", "`2` to `4 hours`"], a:1, r:"Table No. 4 gives amlodipine as **hepatic, half-life `30` to `40 hours`** (Sec. XXI)."},
  {q:"How is diltiazem metabolised and excreted?", lvl:1, opts:["`60%` hepatic and `40%` renal", "Entirely hepatic", "Entirely renal", "Mostly through the biliary tract"], a:0, r:"Table No. 4 gives diltiazem as `60%` hepatic and `40%` renal, half-life `3` to `4 hours` (Sec. XXI)."},
  {q:"Which CCB in Table No. 4 lists migraine as an indication?", lvl:1, opts:["Nifedipine", "Amlodipine", "Felodipine", "Verapamil"], a:3, r:"Verapamil is listed for angina, hypertension, arrhythmias and migraine (Sec. XXI)."},
  {q:"Which side effects belong to the dihydropyridines?", lvl:1, opts:["Constipation and bradycardia in every patient", "Reflex tachycardia and gingival hyperplasia", "Bronchospasm and nightmares", "Hyperkalaemia and cough"], a:1, r:"SE: reflex tachycardia, gingival hyperplasia (Sec. XXII)."},
  {q:"Why is amlodipine preferred for chronic use?", lvl:1, opts:["Because it is the cheapest of the class", "Because it has no hepatic metabolism", "Because it is given by the intravenous route", "Because of its slow onset and long duration"], a:3, r:"Amlodipine is preferred for chronic use, because of slow onset and long duration (Sec. XXII)."},
  {q:"Which side effect is unique to verapamil?", lvl:1, opts:["Gingival hyperplasia", "Reflex tachycardia", "Constipation", "Dry cough"], a:2, r:"Verapamil can cause constipation, a unique side effect (Sec. XXII)."},
  {q:"Where does diltiazem act?", lvl:1, opts:["On the myocardium alone", "On the vessels alone", "On both myocardium and vessels", "On the renal tubule alone alone"], a:2, r:"Diltiazem's site of action is both myocardium and vessels, giving a balanced effect (Sec. XXII)."},
  {q:"Which non-DHP contraindication sits at the SA node?", lvl:1, opts:["Aortic stenosis of the valve", "Hypertrophic obstructive cardiomyopathy", "Sick sinus syndrome", "Threatened myocardial infarction"], a:2, r:"At the SA node: avoid in sick sinus syndrome, digitalis toxicity, or with beta-blockade (Sec. XXIII)."},
  {q:"Why are non-DHPs contraindicated in systolic heart failure?", lvl:1, opts:["Their vasodilation drops blood pressure too far", "Their negative inotropic effect can worsen a weak, poorly contracting heart", "They cause reflex tachycardia and raise oxygen demand at any dose in every patient", "They block the aldosterone receptor in the ventricle"], a:1, r:"Non-DHPs are contraindicated in systolic heart failure because their negative inotropic effect can worsen an already weak, poorly contracting heart (Sec. XXIII)."},
  {q:"Which arrhythmia is the rare AV node exception for non-DHPs?", lvl:1, opts:["Atrial fibrillation with a fast response", "Sinus bradycardia of the athlete", "Antegrade conduction in WPW syndrome", "Ventricular ectopy after exercise"], a:2, r:"The rare exception noted is antegrade conduction in WPW syndrome, where blocking the AV node could dangerously favor conduction through the accessory pathway (Sec. XXIII)."},
  {q:"Which valve lesion is a DHP contraindication?", lvl:1, opts:["Mitral regurgitation", "Aortic stenosis", "Tricuspid stenosis", "Pulmonary regurgitation"], a:1, r:"Aortic stenosis: vasodilation can dangerously drop blood pressure when the heart already cannot increase output past the narrowed valve (Sec. XXIV)."},
  {q:"Why are DHPs avoided in severe myocardial failure?", lvl:1, opts:["They directly weaken the force of contraction in every patient", "They block conduction through the AV node", "The reflex tachycardia they cause increases oxygen demand", "They cause severe hyperkalaemia in failure"], a:2, r:"Even though DHPs do not directly weaken contractility, the reflex tachycardia they cause increases oxygen demand, which is risky in a heart that is already failing (Sec. XXIV)."},
  {q:"Which DHP formulation is singled out as risky in unstable angina?", lvl:1, opts:["Extended-release amlodipine", "Sustained-release nicardipine", "Long-acting felodipine", "Immediate-release nifedipine"], a:3, r:"Short-acting DHPs, especially immediate-release nifedipine, can cause reflex tachycardia and abrupt blood pressure swings (Sec. XXIV)."},
  {q:"Which beta blocker effect is the negative dromotropic one?", lvl:1, opts:["Slowed conduction through the AV node", "Slowed firing of the SA node", "Reduced force of ventricular contraction", "Reduced myocardial oxygen demand"], a:0, r:"Negative dromotropic at the AV node: they slow conduction through the AV node (Sec. XXV)."},
  {q:"What does blocking beta-1 on the juxtaglomerular cells do?", lvl:1, opts:["Increases renin production", "Decreases renin production", "Increases aldosterone directly", "Blocks the aldosterone receptor"], a:1, r:"JG cells: decreased renin. Cancelling out the beta-1 also cancels out renin production (Sec. XXVI)."},
  {q:"What does membrane stabilizing activity do?", lvl:1, opts:["Stabilizes the lipid bilayer of the red cell only at any dose, in every patient of this kind", "Stabilizes the cardiac action potential, lowering rate and conducting velocity", "Increases the force of ventricular contraction", "Opens the ATP-sensitive potassium channel"], a:1, r:"MSA stabilizes the cardiac action potential in the conducting system of the heart, giving decreased heart rate and conducting velocity, and **stabilization of the cell and lysosomal membrane** (Sec. XXVI)."},
  {q:"In which direction do beta blockers shift the oxyhemoglobin curve?", lvl:1, opts:["To the left", "They flatten it entirely", "They do not change it at all", "To the right"], a:3, r:"Beta blockers cause a shift of the oxyhemoglobin curve to the right (Sec. XXVI)."},
  {q:"What does angiotensin II do besides vasoconstrict?", lvl:1, opts:["Stimulates the release of insulin from the pancreas alone", "Stimulates the thirst center and the aquaporin channels", "Blocks aldosterone secretion from the adrenal", "Dilates the efferent arteriole of the glomerulus"], a:1, r:"Angiotensin II also stimulates the thirst center of the brain and also stimulates aquaporin channels to retain more water (Sec. XXVI)."},
  {q:"What characterises third generation beta blockers?", lvl:1, opts:["They are all nonselective only", "They are vasodilatory", "They have no beta blockade at all", "They are given only intravenously"], a:1, r:"The **third generation** agents are **vasodilatory**, with both nonselective and beta-1 selective members (Sec. XXVII)."},
  {q:"Which beta blockers lack intrinsic sympathomimetic activity?", lvl:1, opts:["Pindolol, acebutolol and celiprolol", "Atenolol, esmolol, metoprolol and bisoprolol", "Carvedilol, labetalol and bucindolol in every patient", "Sotalol, timolol and nadolol"], a:1, r:"ISA negative beta blockers: atenolol, esmolol, metoprolol, bisoprolol (Sec. XXVII)."},
  {q:"Why are ISA positive beta blockers avoided in angina?", lvl:1, opts:["They increase the workload of the heart, since they are partial agonists", "They block the coronary arteries completely at any dose, in every patient of this kind", "They are not absorbed from the gut at all", "They cause fatal hyperkalaemia in angina"], a:0, r:"They are NOT beneficial to a patient with angina. It will increase the workload of the heart, though only partially, since they are partial agonists (Sec. XXVII)."},
  {q:"Which four properties does carvedilol have?", lvl:1, opts:["Beta-1 selectivity, nitric oxide release and platelet inhibition at any dose in every patient", "Intrinsic sympathomimetic activity and beta-2 agonism", "Vasodilating activity, alpha-1 blockade, calcium channel blockade and antioxidant action", "Membrane stabilizing activity and HDL elevation"], a:2, r:"Carvedilol has vasodilating activities, alpha-1 blockade, calcium channel blocker action and antioxidant action (Sec. XXVII)."},
  {q:"What are nebivolol's two properties?", lvl:1, opts:["Nonselective blockade with alpha-1 blockade", "Beta-1 selective and nitric oxide release giving vasodilation", "Intrinsic sympathomimetic activity and beta-2 agonism in every patient", "Membrane stabilizing activity and calcium blockade"], a:1, r:"Nebivolol: beta-1 selective, nitric oxide release giving vasodilation (Sec. XXVII)."},
  {q:"Which letters make up the beta-1 selective mnemonic?", lvl:1, opts:["B1 MANBABE", "B2 SALMETEROL", "A1 TERAZOSIN", "B1 CARVEDILOL"], a:0, r:"REMEMBER: B1 MANBABE, for metoprolol, atenolol, nebivolol, bisoprolol, acebutolol, betaxolol and esmolol (Sec. XXVII)."},
  {q:"Where are the beta-1 and beta-2 receptors?", lvl:1, opts:["Beta-1 in the lungs; beta-2 in the heart at any dose in every patient", "Both in the heart, at different nodes", "Beta-1 in the heart, one heart; beta-2 in the lungs, two lungs", "Both in the kidney, at different tubules"], a:2, r:"Beta receptor locations: B1 is heart, one heart; B2 is lungs, two lungs (Sec. XXVII)."},
  {q:"Which beta-2 adverse effects does the trans list?", lvl:1, opts:["Bradycardia, heart block and heart failure", "Constipation, gingival hyperplasia and flushing at any dose, in every patient of this kind", "Bronchospasm, worsening peripheral vascular disease and Raynaud's phenomenon", "Hyperkalaemia, cough and angioedema"], a:2, r:"**Beta-2 effects: bronchospasm, worsening PVD, Raynaud's phenomenon** (Sec. XXVIII)."},
  {q:"Which beta blocker adverse effect is named as a reason for non compliance in males?", lvl:1, opts:["Nightmares at night alone", "Erectile dysfunction", "Fatigue on exertion", "Sleep disturbance"], a:1, r:"Erectile dysfunction, a reason for non compliance in males (Sec. XXVIII)."},
  {q:"Which three groups are most at risk from nonselective beta blockers?", lvl:1, opts:["The vasospastic, the diabetic and the asthmatic", "The elderly, the obese and the pregnant", "The anaemic, the uraemic and the cirrhotic", "The hypertensive, the hyperlipidemic and the smoker"], a:0, r:"Non-selective beta blockers carry significant risks for specific patient populations: vasospastic, diabetic, asthmatic (Sec. XXVIII)."},
  {q:"When should oral beta blockade start in acute coronary syndrome?", lvl:1, opts:["After the first week of admission", "Only after discharge from hospital", "Only once the ejection fraction has recovered", "Early, within `24 hours`"], a:3, r:"Early, that is within `24 hours`, initiation of oral beta-blocker therapy is recommended to reduce risk of reinfarction and ventricular arrhythmias (Sec. XXIX)."},
  {q:"What does pFOX stand for?", lvl:1, opts:["Partial fatty acid oxidation", "Peripheral fatty oxidase", "Phospholipid fatty oxidation alone", "Potassium flux oxidation"], a:0, r:"The figure's own key reads pFOX equals partial fatty acid oxidation (Sec. XXX)."},
  {q:"What does trimetazidine shift substrate utilization from and to?", lvl:1, opts:["From carbohydrate to fatty acid metabolism alone", "From fatty acid to carbohydrate metabolism", "From glucose to ketone body metabolism", "From protein to fatty acid metabolism"], a:1, r:"Substrate utilization is shifted from fatty acid to carbohydrate metabolism (Sec. XXX)."},
  {q:"Why is the glucose pathway an advantage in ischemia?", lvl:1, opts:["It produces more lactate for the heart to use at any dose in every patient", "Its oxygen requirement is lower than that of the free fatty acid pathway", "It requires no ATP at all to run", "It bypasses the mitochondria completely"], a:1, r:"The oxygen requirement of the glucose pathway is lower than that of the FFA pathway (Sec. XXX)."},
  {q:"Which three benefits of trimetazidine go up?", lvl:1, opts:["Oxidative stress, inflammation and insulin resistance at any dose in every patient", "Vascular endothelial function, mitochondrial function and adiponectin level", "Fatty acid oxidation, inflammation and proliferation", "Heart rate, blood pressure and cardiac output"], a:1, r:"Benefits: vascular endothelial function up, mitochondrial function up, adiponectin level up (Sec. XXX)."},
  {q:"What does ranolazine prevent the progression of?", lvl:1, opts:["Stable angina to variant angina", "Atrial fibrillation to atrial flutter in every patient", "Hypertension to heart failure", "ST segment depression to ST segment elevation"], a:3, r:"With ranolazine there would be prevention of the progression of ST segment depression to ST segment elevation (Sec. XXXI)."},
  {q:"Which current does ranolazine inhibit?", lvl:1, opts:["The late sodium current entering the myocyte", "The funny current in the SA node", "The L-type calcium current in the AV node alone", "The delayed rectifier potassium current"], a:0, r:"Ranolazine **inhibits late sodium entry** (Sec. XXXI)."},
  {q:"What does ranolazine do to blood pressure, cardiac output and heart rate?", lvl:1, opts:["It does not alter any of them", "It lowers all three significantly", "It raises all three significantly", "It lowers heart rate alone"], a:0, r:"It is a treatment for chronic stable angina that does not alter blood pressure, cardiac output or heart rate (Sec. XXXI)."},
  {q:"Which two side effects are noted for ranolazine?", lvl:1, opts:["Constipation and a potential increase in the QT interval", "Bronchospasm and nightmares at night", "Gingival hyperplasia and reflex tachycardia in every patient", "Hyperkalaemia and a dry persistent cough"], a:0, r:"Constipation is noted, and the drug may potentially increase the QT interval (Sec. XXXI)."},
  {q:"What happens to the sodium potassium pump in early ischemia?", lvl:1, opts:["It runs at double speed", "It shuts down", "It reverses its direction", "It is unaffected entirely"], a:1, r:"Early ischemia, partial occlusion about `70%`: shutdown of the sodium potassium pump (Sec. XXXII)."},
  {q:"Why does ST depression appear in early ischemia?", lvl:1, opts:["Sodium accumulates inside the cell", "Potassium leaks out of the cell", "Calcium floods into the myocyte", "Chloride is trapped inside the cell"], a:1, r:"ST depression on ECG due to potassium leaking out of the cell (Sec. XXXII)."},
  {q:"What ion event defines late ischemia?", lvl:1, opts:["Sodium accumulates inside the cell", "Potassium accumulates inside the cell", "Calcium leaves the cell rapidly", "Magnesium is lost from the myocyte"], a:0, r:"Late ischemia, total occlusion about `90%`: sodium accumulates inside the cell, giving ST-segment elevation and STEMI (Sec. XXXII)."},
  {q:"What follows sodium into the ischemic cell?", lvl:1, opts:["Potassium, restoring the resting potential", "Water, causing cellular swelling", "Chloride, neutralising the charge", "Protein, raising the oncotic pressure"], a:1, r:"**Water follows sodium, giving cellular swelling** (Sec. XXXII)."},
  {q:"What does calcium overload eventually cause?", lvl:1, opts:["Calcification and tissue fibrosis, leading to cell death", "Complete recovery of the ischemic myocyte in every patient", "A fall in intracellular sodium to normal", "Reversal of the ST segment change"], a:0, r:"Calcium later causes calcification and tissue fibrosis, leading to cell death (Sec. XXXII)."},
  {q:"Which ion depolarizes the atrium?", lvl:1, opts:["Sodium", "Potassium", "Chloride", "Calcium"], a:3, r:"Calcium depolarizes the atrium; sodium depolarizes the ventricle (Sec. XXXII)."},
  {q:"Which current does ivabradine block?", lvl:1, opts:["The late sodium current in the myocyte", "The L-type calcium current in the AV node", "The ATP-sensitive potassium current", "The funny current in the SA node"], a:3, r:"Ivabradine works by selectively blocking the funny current channels in the SA node (Sec. XXXIII)."},
  {q:"Which three ions are involved in the funny current?", lvl:1, opts:["Sodium, chloride and magnesium", "Potassium, calcium and chloride", "Sodium, potassium and calcium", "Calcium, magnesium and phosphate"], a:2, r:"Three primary ions are involved in this current: sodium, potassium and calcium (Sec. XXXIII)."},
  {q:"Which drugs should not be combined with ivabradine?", lvl:1, opts:["Nitrates and nicorandil", "Statins and antiplatelet agents in every patient", "Beta blockers, verapamil and diltiazem", "ACE inhibitors and eplerenone"], a:2, r:"Caution is advised against combining it with other heart rate-lowering medications such as beta blockers or calcium channel blockers like verapamil and diltiazem (Sec. XXXIII)."},
  {q:"What kind of dilation do ACE inhibitors provide?", lvl:1, opts:["Arterial dilation only, with no venous effect alone", "Venous dilation only, with no arterial effect", "Balanced dilation of both arterioles and veins", "Dilation of the coronary arteries alone"], a:2, r:"ACE inhibitors provide balanced dilation by widening both arterioles and veins (Sec. XXXIV)."},
  {q:"Within what time should an ACE inhibitor be given in STEMI?", lvl:1, opts:["Within the first `24 hours`", "Within the first `72 hours` alone", "Within the first week", "Only after `6` weeks"], a:0, r:"An ACE inhibitor should be administered within the first `24 hours` to all patients with STEMI, HF, or EF under `0.40`, unless contraindicated (Sec. XXXIV)."},
  {q:"How is eplerenone classified?", lvl:1, opts:["A thiazide diuretic acting on the distal tubule at any dose in every patient", "A loop diuretic acting on the ascending limb", "A potassium-sparing diuretic and mineralocorticoid receptor antagonist", "A carbonic anhydrase inhibitor"], a:2, r:"Eplerenone is classified as a potassium-sparing diuretic or a mineralocorticoid receptor antagonist (Sec. XXXV)."},
  {q:"What is eplerenone's half-life?", lvl:1, opts:["`30` to `40 hours`", "`1.5` to `2 hours`", "`12` to `24 hours`", "`3` to `6 hours`"], a:3, r:"Eplerenone's half-life is `3` to `6 hours`, with absorption in `1.5` to `2 hours` (Sec. XXXV)."},
  {q:"Which electrolyte disturbance does eplerenone cause?", lvl:1, opts:["Decreased potassium alone", "Increased potassium", "Increased sodium", "Decreased calcium"], a:1, r:"Adverse effects are diarrhea, cough, fatigue, dizziness and increased potassium (Sec. XXXV)."},
  {q:"What treatment order does the trans give for ST elevation?", lvl:1, opts:["Beta blockers, morphine, heparin then aspirin at any dose in every patient", "Aspirin, nitrates, oxygen, heparin, tPA, morphine then beta blockers", "Oxygen, statins, diuretics then aspirin", "Nitrates, digoxin, verapamil then aspirin"], a:1, r:"TX: aspirin, nitrates, oxygen, heparin, tPA, morphine, beta blockers; take to the cath lab for angiogram (Sec. XXXVI)."},
  {q:"Why is morphine given?", lvl:1, opts:["To dissolve the coronary thrombus directly at any dose in every patient", "To raise the blood pressure quickly", "To block the late sodium current", "For pain, and because it decreases the workload of the heart"], a:3, r:"Give morphine. Why give morphine? For pain, and remember, workload: it can help decrease the workload of the heart (Sec. XXXVI)."},
  {q:"How often are serial ECGs and cardiac enzymes done?", lvl:1, opts:["Every `6 hours` for `24 hours`", "Every hour for `12 hours`", "Once daily for `3` days", "Only on admission and discharge"], a:0, r:"Do serial ECGs and cardiac enzyme every `6 hours` for `24 hours` (Sec. XXXVI)."},
  {q:"Which two cardiac enzymes does the trans name?", lvl:1, opts:["Amylase and lipase", "AST and ALT", "Lactate dehydrogenase and ferritin", "Troponin and CK-MB"], a:3, r:"Use cardiac enzymes to assess damage to the heart muscle wall, such as troponin and CK-MB levels (Sec. XXXVI)."},
  {q:"When is the stress test done?", lvl:1, opts:["At `6` weeks", "At `6` days", "At `6` months", "On the day of discharge"], a:0, r:"Do a regular stress test in `6` weeks, and the same for the stress thallium test (Sec. XXXVI)."},
  {q:"What do cold areas on a thallium scan mean?", lvl:1, opts:["Excess flow, so healthy tissue", "Dead tissue that has calcified", "Normal perfusion in every case", "No flow, so ischemic tissue"], a:3, r:"Look for cold areas: no flow, that is ischemic (Sec. XXXVI)."},
  {q:"What does a calcium pyrophosphate scan show?", lvl:1, opts:["A cold spot, because dead cells reject the tracer alone", "A hot spot, because dead cells take up the tracer", "Nothing at all in the first six weeks", "The degree of coronary stenosis directly"], a:1, r:"Cells that die calcify, and dead cells will take up the calcium pyrophosphate, so look for a hot spot (Sec. XXXVI)."},
  {q:"How is single or double vessel disease treated?", lvl:1, opts:["Immediate coronary artery bypass grafting", "Medical therapy alone, with no intervention", "PTCA with a stent coated with clopidogrel", "Heart transplantation if refractory"], a:2, r:"Any single- or double-vessel disease can be treated with PTCA, with a stent coated with clopidogrel (Sec. XXXVI)."},
  {q:"What defines left main coronary artery occlusion?", lvl:1, opts:["`30%` stenosis or more", "`70%` stenosis or more", "`90%` stenosis or more", "Any measurable narrowing"], a:1, r:"Left main coronary artery occlusion: `70%` stenosis or more (Sec. XXXVI)."},
  {q:"How is three or more vessel disease treated?", lvl:1, opts:["Angioplasty with a drug-eluting stent", "Thrombolysis with tPA in the ward", "Go straight to surgery, that is CABG", "Medical therapy with a beta blocker alone"], a:2, r:"Three or more vessel disease: treatment is go straight to surgery, CABG. You put another artery graft to bypass the blocked vessel (Sec. XXXVI)."},
  {q:"Which classification grades severity at initial assessment?", lvl:1, opts:["The Goldman classification", "The Fredrickson classification", "The Killip classification", "The Vaughan Williams classification"], a:0, r:"Grade severity by functional limitation, using the Goldman classification (Sec. XXXVII)."}
  ]},
  {key:"exam2", label:"Application and Analysis", items:[
  {q:"Why does a small drop in coronary vessel radius matter so much?", lvl:3, opts:["Resistance is inversely proportional to the fourth power of the radius", "Resistance is inversely proportional to the length of the vessel in every patient", "Resistance falls as the viscosity of blood rises", "Radius does not affect resistance in the coronary tree"], a:0, r:"Even a small decrease in vessel radius can cause a large increase in resistance, because resistance varies with the fourth power of the radius (Sec. IX)."},
  {q:"Why is nitroglycerin given sublingually rather than swallowed in an attack?", lvl:3, opts:["The sublingual route bypasses first-pass hepatic metabolism and acts rapidly", "The swallowed tablet is destroyed by gastric acid", "The sublingual route avoids the need for bioactivation at any dose in every patient", "Swallowed nitroglycerin causes more headache"], a:0, r:"Sublingual nitroglycerin has a rapid onset of action during acute anginal attacks and **bypasses first-pass hepatic metabolism** (Sec. XII)."},
  {q:"Why do nitrates and sildenafil together cause severe hypotension?", lvl:3, opts:["Both raise cGMP, so the vasodilation they cause is additive", "Both block the same calcium channel in smooth muscle", "Both inhibit the same hepatic enzyme", "Sildenafil displaces nitroglycerin from protein binding alone"], a:0, r:"Both increase cGMP, causing excessive vasodilation and severe hypotension when combined (Sec. XII)."},
  {q:"Why does a transdermal nitroglycerin patch have to come off for part of the day?", lvl:3, opts:["To stop the skin under the patch from becoming irritated in every patient", "To let the drug be excreted by the kidney overnight", "To let the enzymes and cofactors of nitrate bioactivation recover", "To prevent the patch from losing adhesion"], a:2, r:"A transdermal nitroglycerin patch is removed for part of the day to allow responsiveness to recover, because tolerance reflects depletion of the enzymes and cofactors involved in nitrate bioactivation (Sec. XII)."},
  {q:"Why does venodilation reduce myocardial oxygen demand?", lvl:3, opts:["It decreases the heart rate directly at the SA node", "It decreases venous return and preload, so wall tension falls", "It dilates the coronary arteries and so increases supply alone", "It blocks the late sodium current in the myocyte"], a:1, r:"Vasodilation, especially venodilation, decreases venous return and preload, thereby reducing myocardial wall tension and oxygen demand (Sec. XI)."},
  {q:"Why do nitrates have an antiplatelet effect as well as a vascular one?", lvl:3, opts:["Nitrates bind directly to the platelet GP IIb IIIa receptor in every patient", "Nitrates reduce the number of circulating platelets", "Nitrates inhibit cyclooxygenase in the platelet", "cGMP rises in platelets too, inhibiting activation and aggregation"], a:3, r:"In the blood: increased cGMP in platelets gives inhibition of platelet activation and aggregation, an antiplatelet effect (Sec. XI)."},
  {q:"Why is reflex tachycardia listed as a deleterious effect of nitrates?", lvl:3, opts:["It lowers the blood pressure below a safe level in every patient", "It causes the plaque to rupture directly", "It blocks the coronary collateral circulation", "It raises oxygen requirement and cuts diastolic perfusion time"], a:3, r:"Table No. 1 lists reflex tachycardia: increased myocardial oxygen requirement, decreased diastolic perfusion time and coronary perfusion (Sec. XIV)."},
  {q:"Why can nicorandil be given long term where a nitrate cannot?", lvl:3, opts:["It is excreted unchanged so no enzyme is depleted at any dose, in every patient of this kind", "Its potassium channel action does not depend on the sulfhydryl groups nitrates need", "It is given only once a week in practice", "It does not cause any vasodilation at all"], a:1, r:"No tolerance; its potassium channel-opening effect does not depend on sulfhydryl groups, making it less susceptible to nitrate tolerance (Sec. XVII)."},
  {q:"How does hyperpolarization produce vasodilation?", lvl:3, opts:["It closes voltage-gated calcium channels, so calcium entry falls", "It opens voltage-gated calcium channels, so calcium entry rises alone", "It activates guanylyl cyclase inside the cell", "It phosphorylates the myosin light chain"], a:0, r:"Hyperpolarization closes voltage-gated calcium channels, reducing calcium entry into the vascular smooth muscle cell and preventing vasoconstriction, resulting in vasodilation (Sec. XVII)."},
  {q:"Why is nicorandil contraindicated with sildenafil, just as nitrates are?", lvl:3, opts:["It blocks the same calcium channel sildenafil opens at any dose in every patient", "Sildenafil blocks its potassium channel action", "Both are metabolised by the same hepatic enzyme", "Its nitrate-like arm raises cGMP, which sildenafil then cannot break down"], a:3, r:"Nicorandil has a **nitrate-like NO and cGMP effect**, and its contraindications include concomitant use of PDE5 inhibitors such as sildenafil (Sec. XVII)."},
  {q:"Why does molsidomine escape nitrate tolerance?", lvl:3, opts:["It is not a nitric oxide donor at any dose", "It is given by the intravenous route only", "It also blocks the calcium channel directly at any dose, in every patient of this kind", "It releases NO through linsidomine rather than sulfhydryl-dependent bioactivation"], a:3, r:"Molsidomine is a prodrug that converts to linsidomine, which releases NO, and the trans states plainly that there is **no drug tolerance** (Sec. XVIII)."},
  {q:"Why does nifedipine cause reflex tachycardia when verapamil does not?", lvl:3, opts:["Nifedipine blocks the SA node directly", "Verapamil also causes reflex tachycardia equally at any dose, in every patient of this kind", "Nifedipine is strongly vaso-selective with little nodal action to oppose the reflex", "Nifedipine stimulates beta-1 receptors directly"], a:2, r:"Nifedipine is much greater than diltiazem, which is greater than verapamil, in vaso-selectivity, and the trans notes nifedipine can cause reflex tachycardia due to strong vasodilation (Secs. XIX, XX)."},
  {q:"Why are CCBs useful for both hypertension and angina?", lvl:3, opts:["They raise the heart rate and so improve coronary filling in every patient", "They act only on the venous side of the circulation", "They block the renin angiotensin system directly", "They improve myocardial oxygen supply while reducing oxygen demand"], a:3, r:"CCBs can improve myocardial oxygen supply while reducing oxygen demand, making them useful for both hypertension and angina (Sec. XX)."},
  {q:"Why do drugs that reduce total peripheral resistance act on arterioles?", lvl:3, opts:["Arterioles carry the greatest volume of blood at any time at any dose in every patient", "Arterioles have no smooth muscle to oppose the drug", "Arterioles are the only vessels with calcium channels", "Arterioles are the major resistance vessels with a far greater cross-sectional area"], a:3, r:"Arterioles are the major resistance vessels and have a much greater total cross-sectional area than arteries. Therefore, drugs that reduce TPR primarily act on the arterioles (Sec. XX)."},
  {q:"Why is verapamil useful for rate control in atrial fibrillation?", lvl:3, opts:["Its negative dromotropic effect slows conduction at the AV node", "Its vasodilation lowers the blood pressure", "It blocks the funny current in the SA node", "It prolongs the QT interval in the ventricle at any dose in every patient"], a:0, r:"Verapamil has **strong negative inotropic, dromotropic and chronotropic effects** and is useful in rate control, for example atrial fibrillation (Sec. XXII)."},
  {q:"Why is diltiazem the better choice than verapamil in mild LV dysfunction?", lvl:3, opts:["It has no negative inotropic effect of any kind at any dose in every patient", "It is cleared entirely by the kidney", "It raises the ejection fraction directly", "It has a balanced effect and is safer than verapamil in that setting"], a:3, r:"Diltiazem gives a balanced effect, moderate vasodilation plus heart rate reduction, and is safer than verapamil in mild LV dysfunction (Sec. XXII)."},
  {q:"Why would adding verapamil to a beta blocker be dangerous?", lvl:3, opts:["Both raise the blood pressure through the same pathway in every patient", "Both cause reflex tachycardia that becomes additive", "Both are metabolised by the same renal transporter", "Both suppress the SA and AV nodes, risking bradycardia or heart block"], a:3, r:"Avoid in sick sinus syndrome, digitalis toxicity, or with beta-blockade, since all of these already suppress the SA node, and adding a non-DHP risks dangerous bradycardia or sinus arrest (Sec. XXIII)."},
  {q:"Why could a non-DHP be hazardous in Wolff Parkinson White syndrome?", lvl:3, opts:["It would block the accessory pathway and stop all conduction in every patient", "It would cause reflex tachycardia down the bypass tract", "It would prolong the QT interval dangerously", "Blocking the AV node could favour conduction through the accessory pathway"], a:3, r:"The rare exception noted is antegrade conduction in WPW syndrome, where blocking the AV node could dangerously favor conduction through the accessory pathway (Sec. XXIII)."},
  {q:"Why do non-DHPs suit diastolic failure but not systolic failure?", lvl:3, opts:["In systolic failure the muscle is stiff but contracts well in every patient", "Diastolic failure never involves the left ventricle", "In diastolic failure the muscle is stiff but still contracts well", "Non-DHPs improve contractility in systolic failure"], a:2, r:"They are better suited for diastolic failure with LVH, where the muscle is stiff but still contracts well, whereas in systolic failure their negative inotropy worsens a weak heart (Sec. XXIII)."},
  {q:"Why does a DHP endanger a patient with aortic stenosis?", lvl:3, opts:["The drug constricts the stenosed valve orifice further at any dose in every patient", "Reflex bradycardia lowers cardiac output too far", "Vasodilation drops blood pressure when output cannot rise past the valve", "The drug blocks conduction through the AV node"], a:2, r:"Vasodilation can dangerously drop blood pressure when the heart already cannot increase output past the narrowed valve (Sec. XXIV)."},
  {q:"Why does a DHP worsen hypertrophic obstructive cardiomyopathy?", lvl:3, opts:["Vasodilation and reduced afterload worsen the outflow obstruction", "It thickens the interventricular septum further", "It slows conduction through the hypertrophied septum in every patient", "It raises afterload and so the gradient rises"], a:0, r:"Vasodilation and reduced afterload can worsen the outflow obstruction typical of this condition (Sec. XXIV)."},
  {q:"Why does cancelling beta-1 also cancel renin?", lvl:3, opts:["Renin is made in the heart rather than the kidney", "Beta-1 receptors on the juxtaglomerular cells drive renin production", "Beta-1 blockade destroys the juxtaglomerular apparatus in every patient", "Renin needs catecholamines in the plasma to circulate"], a:1, r:"JG cells: decreased renin. Cancelling out the beta-1 also cancels out renin production (Sec. XXVI)."},
  {q:"Why do an ACE inhibitor and a beta blocker together suppress the compensatory response completely?", lvl:3, opts:["Both block the same angiotensin converting enzyme", "Both act only on the vasomotor center of the brainstem at any dose in every patient", "One blocks the hormonal arm and the other the neural arm of the response", "Both increase the renin released by the kidney"], a:2, r:"ACE inhibitors block the hormonal arm and beta blockers block the neural arm, giving complete suppression of compensatory mechanisms and so lower blood pressure (Sec. XXVI)."},
  {q:"Why would you choose an alpha-1 blocker for a patient whose systolic pressure is the problem?", lvl:3, opts:["A high systolic pressure is read as a volume problem", "Alpha-1 blockers act only on the venous capacitance vessels", "A high systolic pressure is read as a resistance problem", "Alpha-1 blockers raise cardiac output directly"], a:2, r:"Systolic is a problem with resistance and, in the lecturer's example of the high fatty meal, you can prescribe alpha-1 blockers (Sec. XXVI)."},
  {q:"Why would you prescribe a diuretic when the diastolic pressure is high?", lvl:3, opts:["A high diastolic pressure is read as a resistance problem", "A high diastolic pressure is read as a volume problem", "Diuretics are the only drugs that cross the renal tubule", "Diuretics raise the total peripheral resistance"], a:1, r:"Diastolic is a problem with volume, and if the diastolic BP is high, prescribe diuretics (Sec. XXVI)."},
  {q:"Why is a right shift of the oxyhemoglobin curve useful in ischemia?", lvl:3, opts:["It raises the oxygen carried by each red cell", "It lowers the oxygen demand of the myocyte", "It increases the number of red cells in the blood", "It favours unloading of oxygen to the tissue"], a:3, r:"Beta blockers cause a shift of the oxyhemoglobin curve to the right, which favours oxygen unloading to the tissue (Sec. XXVI)."},
  {q:"Why is a partial agonist at the beta receptor unhelpful in angina?", lvl:3, opts:["It blocks the beta-2 receptor and worsens vasospasm", "It cannot be absorbed from the gastrointestinal tract at any dose in every patient", "Its intrinsic sympathomimetic activity partly increases the heart's workload", "It abolishes the negative inotropic effect entirely"], a:2, r:"Avoid giving beta blockers with intrinsic sympathomimetic activity. They are NOT beneficial to a patient with angina. It will increase the workload of the heart, though only partially, since they are partial agonists (Sec. XXVII)."},
  {q:"Why is nebivolol attractive in a patient who also needs vasodilation?", lvl:3, opts:["It is nonselective with alpha-1 blockade", "It has strong intrinsic sympathomimetic activity alone", "It blocks the calcium channel as well", "It is beta-1 selective and releases nitric oxide"], a:3, r:"Nebivolol: beta-1 selective, nitric oxide release giving vasodilation (Sec. XXVII)."},
  {q:"Why must a nonselective beta blocker be avoided in asthma?", lvl:3, opts:["Beta-1 blockade in the lungs causes bronchospasm", "Beta-2 blockade in the lungs causes bronchospasm", "Beta blockers block the muscarinic receptor as well", "Beta blockers increase mucus secretion in the airway"], a:1, r:"Beta-2 effects: bronchospasm, worsening PVD, Raynaud's phenomenon, and the groups at risk are the vasospastic, the diabetic and the asthmatic (Sec. XXVIII)."},
  {q:"Why is shifting to glucose metabolism protective in ischemia?", lvl:3, opts:["Glucose needs less oxygen per unit of energy than fatty acid", "Glucose produces no carbon dioxide at all", "Fatty acid cannot enter the mitochondrion in ischemia in every patient", "Glucose bypasses the need for ATP entirely"], a:0, r:"The oxygen requirement of the glucose pathway is lower than that of the FFA pathway, and utilizing fatty acid as a means of energy is very taxing to the heart (Sec. XXX)."},
  {q:"Why does ischemia itself make the fuel problem worse?", lvl:3, opts:["Glucose cannot reach the myocyte at all", "Oxidized free fatty acid levels rise, blunting the glucose pathway", "Mitochondria multiply and demand more oxygen at any dose in every patient", "The myocyte switches to protein as a fuel"], a:1, r:"During ischemia, oxidized FFA levels rise, blunting the glucose pathway (Sec. XXX)."},
  {q:"Why is ranolazine described as acting downstream of ischemia?", lvl:3, opts:["It acts on the coronary artery wall rather than the myocyte in every patient", "It raises the oxygen supply to the subendocardium", "It addresses the consequences inside the cell rather than the haemodynamics", "It blocks the beta receptor in the conduction system"], a:2, r:"Ranolazine targets the downstream consequences of ischemia. It directly addresses myocardial dysfunction, diastolic stiffness, electrical instability, and the resulting compression of nutritive blood vessels without relying on changes in heart rate or blood pressure (Sec. XXXI)."},
  {q:"Why is ranolazine attractive in a patient whose blood pressure is already low?", lvl:3, opts:["It raises blood pressure by vasoconstriction", "It lowers only the diastolic pressure", "It works solely by dilating the coronary arteries in every patient", "It does not alter blood pressure, cardiac output or heart rate"], a:3, r:"It is a treatment for chronic stable angina that does not alter blood pressure, cardiac output or heart rate, because its mechanism of action occurs exclusively within the cell (Sec. XXXI)."},
  {q:"Why does potassium leaving the ischemic cell give ST depression?", lvl:3, opts:["Loss of the major intracellular cation makes the muscle cell negative", "Loss of potassium makes the muscle cell positive at any dose in every patient", "Potassium is replaced inside the cell by sodium", "Potassium blocks the sodium calcium exchanger"], a:0, r:"If potassium goes out of the cell, it would make the muscle cell negative. This would be seen as ST depression (Sec. XXXII)."},
  {q:"Why does sodium trapped inside the cell give ST elevation?", lvl:3, opts:["It makes the cell negative, so repolarization is delayed in every patient", "It makes the cell positive, so spontaneous depolarization occurs", "It draws potassium back into the cell", "It blocks the funny current in the SA node"], a:1, r:"Sodium gets trapped inside, it makes the cell positive. It means there is already spontaneous depolarization (Sec. XXXII)."},
  {q:"Why are ischemic events described as inflammatory?", lvl:3, opts:["Water follows the trapped sodium, so the first sign is swelling", "Neutrophils arrive within the first minute", "The plaque itself releases cytokines into the blood in every patient", "Potassium leaving the cell triggers complement"], a:0, r:"When sodium accumulates in, water follows, that is why ischemic events are often inflammatory as its first sign is swelling (Sec. XXXII)."},
  {q:"Why would a calcium channel blocker control an atrial rather than a ventricular arrhythmia?", lvl:3, opts:["Calcium channels exist only in the ventricular myocyte in every patient", "The atrium has no sodium channels at all", "Calcium depolarizes the atrium while sodium depolarizes the ventricle", "Calcium channel blockers act only on the His bundle"], a:2, r:"Calcium depolarizes the atrium; sodium depolarizes the ventricle. So a calcium channel blocker controls the atrium and a sodium blocker the **ventricle** (Sec. XXXII)."},
  {q:"Why does the dying myocyte show fibrosis and calcification on histology?", lvl:3, opts:["Calcium accumulates inside as a last compensatory resort", "Potassium precipitates with phosphate in the cytoplasm alone", "Sodium is converted into insoluble salts", "The cell takes up collagen from the interstitium"], a:0, r:"When the cell is dying, calcium is accumulating inside. In a histology slide you would see fibrosis and calcification due to calcium accumulation (Sec. XXXII)."},
  {q:"Why does ivabradine count as an antiarrhythmic?", lvl:3, opts:["It blocks the late sodium current in the ventricle at any dose in every patient", "It blocks the beta-1 receptor at the AV node", "It prolongs the action potential duration and the refractory period", "It shortens the QT interval markedly"], a:2, r:"It prolongs the action potential duration and creates a prolonged refractory period, meaning it takes more time for the heart to generate another action potential, which qualifies it as an antiarrhythmic (Sec. XXXIII)."},
  {q:"Why should ivabradine not be given with verapamil?", lvl:3, opts:["Both block the late sodium current in the myocyte at any dose in every patient", "Verapamil destroys ivabradine in the liver", "Verapamil blocks the absorption of ivabradine", "Both act on the same pacemaker mechanism, so bradycardia is additive"], a:3, r:"Caution is advised against combining it with other heart rate-lowering medications such as beta blockers or calcium channel blockers like verapamil and diltiazem, because those agents affect the same pacemaker mechanism while ivabradine acts on impulse generation (Sec. XXXIII)."},
  {q:"Why do ACE inhibitors help with both resistance and volume?", lvl:3, opts:["Angiotensin II drives volume while aldosterone drives resistance in every patient", "Both angiotensin II and aldosterone act only on the vessel", "Angiotensin II drives resistance while aldosterone drives fluid volume", "ACE inhibitors act directly on the renal tubule"], a:2, r:"Aldosterone handles fluid volume, while angiotensin II manages vascular resistance and acts on the kidneys to increase ADH and aquaporin channels for fluid retention (Sec. XXXIV)."},
  {q:"Why does blocking aldosterone lower the workload of the heart?", lvl:3, opts:["Less angiotensin II is made, so afterload falls alone", "Less water is retained, so volume and preload fall", "The heart rate falls directly at the SA node", "The coronary arteries dilate immediately"], a:1, r:"Because aldosterone causes the body to retain water, excess volume leads to increased preload, forcing the heart to work harder. By blocking aldosterone, eplerenone helps reduce fluid volume and preload (Sec. XXXV)."},
  {q:"Why must potassium be watched on eplerenone?", lvl:3, opts:["It is a loop diuretic and wastes potassium", "It blocks the sodium potassium pump of the myocyte in every patient", "It increases renal potassium excretion sharply", "It is a potassium-sparing agent and raises serum potassium"], a:3, r:"Eplerenone is a **potassium-sparing diuretic**, and its adverse effects include **increased potassium** (Sec. XXXV)."},
  {q:"Why does ST depression in the case worry the lecturer so much?", lvl:3, opts:["ST depression is always a sign of completed infarction at any dose in every patient", "A `70%` stenosis can progress to `90%`, turning a non-STEMI into a STEMI", "ST depression means the arrhythmia is already fatal", "ST depression excludes any coronary lesion"], a:1, r:"`70%` stenosis that probably leads to a `90%` occlusion. So, from a non-STEMI, it could lead to a STEMI-type of occlusion (Sec. XXXVI)."},
  {q:"Why does plaque rupture change the ECG picture so quickly?", lvl:3, opts:["The plaque itself blocks the conduction system at any dose, in every patient of this kind", "Rupture releases potassium into the blood", "Platelets work overtime to close the artery, so depression becomes elevation", "Rupture triggers a reflex bradycardia"], a:2, r:"Remember turbulence: the plaque may rupture. When that ruptures, the platelets would work overtime to close that coronary artery. So, from ST-segment depression, it might progress to ST-segment elevation (Sec. XXXVI)."},
  {q:"Why are vasodilators the treatment named for ST depression?", lvl:3, opts:["Decreasing the radius increases pressure", "They block the late sodium current", "They dissolve the platelet plug directly", "Increasing the radius increases flow"], a:3, r:"TX: vasodilators, increase radius increases flow (Sec. XXXVI)."},
  {q:"Why is the stress test deferred for six weeks?", lvl:3, opts:["So that the cardiac enzymes have time to rise", "Because the thallium tracer is unavailable sooner at any dose in every patient", "So that the test shows residual ischemia rather than the acute event", "Because the ECG cannot be read before then"], a:2, r:"Hindi agad-agad na magse-stress test. After `6` weeks, doon malalaman kung may residual ischemia, meaning the stress test is not done straight away and that is when residual ischemia shows (Sec. XXXVI)."},
  {q:"Why would you choose a calcium pyrophosphate scan rather than a thallium scan?", lvl:3, opts:["To measure the degree of stenosis in the left main artery at any dose in every patient", "To find dead, calcified muscle as a hot spot rather than ischemia as a cold spot", "To assess the ejection fraction of the left ventricle", "To locate the accessory pathway in WPW syndrome"], a:1, r:"If you think they might have had an MI, then do a calcium pyrophosphate scan. Cells that die calcify. Dead cells will take up the calcium pyrophosphate, so look for a hot spot (Sec. XXXVI)."},
  {q:"Why is a stable patient treated differently from an unstable one in the ESC diagram?", lvl:3, opts:["A stable patient needs surgery while an unstable one needs drugs at any dose, in every patient of this kind", "Both are treated with exactly the same drug combination", "A stable patient can take a CCB or a beta blocker, while an unstable one may need intervention", "A stable patient needs no treatment at all"], a:2, r:"You could actually use either a calcium channel blocker or a beta blocker if we are dealing with stable patients. But if we are dealing with an unstable patient, then we might need more aggressive treatment (Sec. XXXVI)."},
  {q:"Why can nitrates, CCBs and beta blockers be given hand in hand?", lvl:3, opts:["Each attacks a different determinant of myocardial oxygen consumption", "They all act on exactly the same receptor", "The three cancel out each other's side effects", "Only one of the three is ever absorbed at a time at any dose in every patient"], a:0, r:"You can actually give nitrates, CCB and beta blockers hand in hand depending on the drug and how severe or long the symptom of angina is. For a volume problem you could give the three because all would cause vasodilation (Sec. XXIX)."},
  {q:"Why does the same DOME graphic appear twice in the trans?", lvl:3, opts:["The second copy carries entirely different content", "The lecturer corrected an error in the first copy", "It is printed at the start of the drug sections and again on the last page", "It is a printing fault that dropped a different figure at any dose in every patient"], a:2, r:"The DOME figure on page 4 and the one on page 18 are the same graphic, printed twice, as the Source note records (Sec. I)."}
  ]},
  {key:"cases", label:"Clinical Integration", items:[
  {q:"A 40-year-old executive has crushing substernal chest pain for more than 15 minutes, unrelieved by rest, with ST depression on ECG. What is the immediate concern?", lvl:4, opts:["A completed transmural infarction that needs no further monitoring in every patient", "A musculoskeletal chest wall pain of no cardiac significance", "A possible unstable arrhythmia not yet detected, needing a high index of suspicion", "A pericarditis that will resolve with anti-inflammatory therapy"], a:2, r:"The patient might be suffering from a possible unstable arrhythmia that has not yet been detected, so we just have to maintain a high index of suspicion in this case (Sec. XXXVI)."},
  {q:"That same patient's ST depression corresponds to what ion event?", lvl:4, opts:["Sodium trapped inside the cell in late ischemia", "Calcium overload with fibrosis and calcification alone", "Chloride shifting into the myocyte", "Potassium leaking out of the cell in early ischemia"], a:3, r:"ST depression on ECG due to potassium leaking out of the cell, in early ischemia at about `70%` occlusion (Sec. XXXII)."},
  {q:"A patient with chest pain only on exertion that goes away with rest. What is the diagnosis and treatment?", lvl:4, opts:["Stable angina, treated with vasodilators", "Variant angina, treated with beta blockers", "Unstable angina, treated with thrombolysis", "STEMI, treated with urgent bypass surgery"], a:0, r:"Stable angina: comes on with exertion, goes away with rest. `30%` flow is enough at rest, but not on exertion. TX: vasodilators (Sec. XXXVI)."},
  {q:"A young woman has chest pain at rest after an emotional argument, with no exertional component. Which drug class is first-line?", lvl:4, opts:["A nonselective beta blocker", "A loop diuretic", "A calcium channel blocker", "An antiplatelet drug alone"], a:2, r:"This is **variant angina**, and CCBs are first-line therapy because they inhibit calcium influx into vascular smooth muscle, causing coronary vasodilation and preventing vasospasm (Sec. VI)."},
  {q:"Why would a nonselective beta blocker be the wrong choice in that woman?", lvl:4, opts:["It would dilate the coronary arteries too rapidly at any dose in every patient", "It may leave alpha-1 vasoconstriction unopposed and worsen coronary vasospasm", "It would prolong her QT interval dangerously", "It would cause reflex tachycardia and more pain"], a:1, r:"Blocking beta-2 mediated vasodilation may leave alpha-1 mediated vasoconstriction unopposed, potentially worsening coronary vasospasm. This is especially concerning with nonselective beta blockers (Sec. VI)."},
  {q:"A patient with stable angina also takes sildenafil for erectile dysfunction. What must you tell him?", lvl:4, opts:["Nitrates may be taken, provided they are sublingual at any dose, in every patient of this kind", "Nitrates are contraindicated, because both raise cGMP and cause severe hypotension", "Sildenafil should be doubled to offset the nitrate", "Both may be taken together with no precautions"], a:1, r:"Both increase cGMP, causing excessive vasodilation and severe hypotension when combined. Thus, nitrates are contraindicated with PDE5 inhibitors such as sildenafil (Sec. XII)."},
  {q:"A patient on a continuous nitrate patch finds it is no longer working. What has happened and what do you do?", lvl:4, opts:["The dose was too low, so double it immediately", "Tolerance has developed, so give at least `8 hours` nitrate-free each day", "He has become allergic, so switch to a beta blocker", "Absorption through the skin has failed, so give it orally in every patient"], a:1, r:"A major limitation of long-term nitrate therapy is tolerance. There should be at least `8 hours` off the medication to regenerate the needed enzymes for bioactivation (Sec. XII)."},
  {q:"A patient with stable angina plans a long walk. What do you advise about his short-acting nitrate?", lvl:4, opts:["Use it only once the chest pain has become severe", "Avoid it entirely before any planned exercise", "Use it immediately before the planned exertion, as prophylaxis", "Take a long-acting nitrate instead, one hour before in every patient"], a:2, r:"To use short-acting nitrate immediately before any planned exercise or exertion, as prophylaxis. This helps prevent an episode of chest pain or angina (Sec. XVI)."},
  {q:"That patient takes a sublingual nitrate and the pain has not gone after five minutes. What next?", lvl:4, opts:["Wait a further thirty minutes before acting", "Repeat the dose", "Take a long-acting nitrate instead", "Stop the nitrate entirely for the day"], a:1, r:"To repeat the dose after `5` minutes if the pain has not subsided (Sec. XVI)."},
  {q:"A patient is admitted with acute MI, systolic pressure 110, and ongoing pain. What is the sublingual nitroglycerin regimen?", lvl:4, opts:["`0.3` to `0.4 mg` every `5` minutes, up to a total of `3` doses", "`0.3` to `0.4 mg` once only, never repeated", "`10 mg` every `5` minutes until the pain goes at any dose in every patient", "`1 mg` every `30` minutes for three hours"], a:0, r:"Table No. 3 gives `0.3` to `0.4 mg` every `5` minutes, up to a total of `3` doses, for a hemodynamically stable patient with SBP above `90 mm Hg` (Sec. XV)."},
  {q:"A patient on intravenous nitroglycerin for 24 hours stops responding. What is this called?", lvl:4, opts:["Tachyphylaxis", "Anaphylaxis", "Idiosyncratic failure", "Pharmacogenetic non-response"], a:0, r:"Table No. 3 notes that **tachyphylaxis may occur after approximately `24 hours`**, and the trans defines acute tolerance as tachyphylaxis (Secs. XII, XV)."},
  {q:"A patient with angina has a systolic blood pressure of 95 and left ventricular failure. Is nicorandil suitable?", lvl:4, opts:["Yes, it is specifically indicated in LV failure in every patient", "Yes, provided the dose is halved", "No, it is contraindicated in LV failure and SBP under `100`", "Yes, provided it is combined with sildenafil"], a:2, r:"Nicorandil's contraindications are hypersensitivity, LV failure, SBP under `100`, and concomitant use of PDE5 inhibitors (Sec. XVII)."},
  {q:"A patient on nicorandil asks whether his pulse will slow. What do you say?", lvl:4, opts:["The heart rate falls markedly within an hour", "The heart rate rises sharply from reflex tachycardia in every patient", "The coronary blood flow falls by about half", "Heart rate and coronary blood flow are unchanged with nicorandil"], a:3, r:"Nicorandil decreases ventricular volume, decreases coronary vascular resistance and MAP, but heart rate and coronary blood flow are unchanged (Sec. XVII)."},
  {q:"A patient with chronic stable angina keeps developing nitrate tolerance. Which oral alternative releases NO without tolerance?", lvl:4, opts:["Isosorbide mononitrate", "Sublingual nitroglycerin", "Molsidomine", "Sodium nitroprusside"], a:2, r:"Molsidomine is long-acting, orally active, with **no drug tolerance**, and is used in **chronic stable angina** (Sec. XVIII)."},
  {q:"A patient on amlodipine develops swollen, overgrown gums. What is this?", lvl:4, opts:["An allergic reaction requiring immediate withdrawal in every patient", "A sign of calcium channel blocker overdose", "Gingival hyperplasia, a listed dihydropyridine side effect", "An unrelated periodontal infection"], a:2, r:"The DHP clinical pearls list SE: reflex tachycardia, gingival hyperplasia (Sec. XXII)."},
  {q:"A patient on verapamil complains of constipation. Is this expected?", lvl:4, opts:["No, constipation is unique to diltiazem", "No, it points to an unrelated bowel disease", "Yes, but only at doses above four grams a day in every patient", "Yes, constipation is the unique side effect of verapamil"], a:3, r:"Verapamil can cause constipation, a unique side effect (Sec. XXII)."},
  {q:"A patient has both hypertension and vasospastic angina and needs rate control too. Which CCB fits best?", lvl:4, opts:["Nifedipine, for its reflex tachycardia", "Verapamil, for its purely vascular action at any dose in every patient", "Diltiazem, for its balanced vasodilation and rate reduction", "Felodipine, for its nodal action"], a:2, r:"Diltiazem is ideal for angina with hypertension or vasospastic angina and useful when both BP and HR control are desired (Sec. XXII)."},
  {q:"A patient with heart failure with reduced ejection fraction and AV block needs an anti-anginal. Which do you avoid?", lvl:4, opts:["Verapamil, because of bradycardia and heart block risk", "Amlodipine, because of reflex tachycardia", "Isosorbide mononitrate, because of tolerance in every patient", "Nicorandil, because of its potassium effect"], a:0, r:"Verapamil should be avoided in HFrEF or AV block, because of the risk of bradycardia and heart block (Sec. XXII)."},
  {q:"A patient with sick sinus syndrome is already on digoxin. Which anti-anginal class is dangerous?", lvl:4, opts:["The dihydropyridines, which have no nodal action in every patient", "The nitrates, which act on the venous side", "The non-dihydropyridines, which suppress the SA node further", "The metabolism modifiers, which act in the cell"], a:2, r:"At the SA node: avoid in sick sinus syndrome, digitalis toxicity, or with beta-blockade, since all of these already suppress the SA node (Sec. XXIII)."},
  {q:"A patient with severe aortic stenosis is offered nifedipine for angina. What is your response?", lvl:4, opts:["Accept it, because it increases flow across the valve at any dose in every patient", "Accept it, provided the dose is halved", "Refuse it, because it blocks the AV node", "Refuse it, because vasodilation can dangerously drop the blood pressure"], a:3, r:"Aortic stenosis: vasodilation can dangerously drop blood pressure when the heart already cannot increase output past the narrowed valve (Sec. XXIV)."},
  {q:"A patient with unstable angina is given immediate-release nifedipine. Why is this wrong?", lvl:4, opts:["It blocks the AV node and causes heart block at any dose, in every patient of this kind", "It raises the blood pressure sharply", "It causes reflex tachycardia and abrupt pressure swings that worsen ischemia", "It prolongs the QT interval dangerously"], a:2, r:"Short-acting DHPs, especially immediate-release nifedipine, can cause reflex tachycardia and abrupt blood pressure swings, which can worsen ischemia in an unstable coronary situation (Sec. XXIV)."},
  {q:"A patient with asthma and angina needs a beta blocker. Which do you choose?", lvl:4, opts:["A nonselective agent such as propranolol", "A cardioselective beta-1 blocker such as metoprolol or bisoprolol", "An agent with intrinsic sympathomimetic activity at any dose in every patient", "No beta blocker is ever possible in asthma"], a:1, r:"Use cardioselective agents when possible; avoid in severe asthma or acute decompensated HF, and **B1 MANBABE** names the beta-1 selective agents (Secs. XXV, XXVII)."},
  {q:"A man on a beta blocker stops taking it and admits to erectile dysfunction. How do you read this?", lvl:4, opts:["It is unrelated to the beta blocker in every case at any dose in every patient", "It means the dose is far too low", "It is a listed adverse effect and a known reason for non compliance in males", "It is a sign of worsening coronary disease"], a:2, r:"The adverse effect list names **erectile dysfunction**, with the note that it is a **reason for non compliance in males** (Sec. XXVIII)."},
  {q:"A patient with ACS and no contraindications is admitted. When should the oral beta blocker start?", lvl:4, opts:["After `72 hours` of observation", "Only once the troponin has normalised", "Early, within `24 hours`", "Only at the six week follow-up"], a:2, r:"In patients with ACS without contraindications, early, within `24 hours`, initiation of oral beta-blocker therapy is recommended to reduce risk of reinfarction and ventricular arrhythmias (Sec. XXIX)."},
  {q:"A patient is hypotensive with acute heart failure and severe bradycardia. What does the guideline say about intravenous beta blockers?", lvl:4, opts:["They are indicated, at class I", "They should be considered, at class IIa", "They may be considered, at class IIb", "They must be avoided, at class III"], a:3, r:"Intravenous beta blockers must be avoided in patients with hypotension, acute heart failure, or AV block, or severe bradycardia, class III, level B (Sec. XXIX)."},
  {q:"A patient on nitroglycerine cannot tolerate the dizziness, throbbing headache and weakness. Which metabolism modifier is better tolerated?", lvl:4, opts:["Sublingual isosorbide dinitrate", "Sodium nitroprusside", "Trimetazidine", "Nicorandil at high dose"], a:2, r:"Trimetazidine is a well tolerated drug. With the list on the table it is manageable, unlike in nitroglycerine where you can have dizziness, throbbing headache, weakness (Sec. XXX)."},
  {q:"A patient with chronic stable angina has ST depression on exercise testing. Which drug prevents its progression to elevation?", lvl:4, opts:["Trimetazidine", "Ranolazine", "Nicorandil", "Eplerenone"], a:1, r:"With ranolazine there would be prevention of the progression of ST segment depression to ST segment elevation (Sec. XXXI)."},
  {q:"A patient on ranolazine develops constipation and a longer QT. How does the trans rate this?", lvl:4, opts:["Grounds for immediate permanent withdrawal", "More tolerable compared to other medications in its class", "Proof of an overdose requiring dialysis", "An idiosyncratic reaction never seen before in every patient"], a:1, r:"Regarding side effects, constipation is noted, and the drug may potentially increase the QT interval; however, this effect is considered more tolerable compared to other medications in its class (Sec. XXXI)."},
  {q:"A patient with ischemia develops ventricular fibrillation on the monitor. What is the underlying ion event?", lvl:4, opts:["Potassium trapped in the cell causing hyperpolarization in every patient", "Calcium leaving the cell through the exchanger", "Sodium trapped in the cell causing spontaneous depolarization", "Chloride accumulating in the interstitium"], a:2, r:"With sodium being trapped inside the cell, leading to spontaneous depolarization, and in the ECG tracing, ventricular fibrillation (Secs. XXXII, XXXVI)."},
  {q:"A patient with stable angina has a resting heart rate of 85 despite a beta blocker at maximum dose. Which drug adds rate control by another route?", lvl:4, opts:["Ivabradine, though the combination needs caution", "Nifedipine, which raises the rate further", "Nicorandil, which leaves the rate unchanged alone", "Trimetazidine, which has no rate effect"], a:0, r:"Ivabradine **is typically prescribed for stable angina**, but caution is advised against combining it with other heart rate-lowering medications such as beta blockers (Sec. XXXIII)."},
  {q:"A patient has STEMI with an ejection fraction of 0.35. When is the ACE inhibitor given?", lvl:4, opts:["Within the first `24 hours`, unless contraindicated", "Only after `6` weeks of beta blockade", "Only if the blood pressure is above `160` in every patient", "Only once the patient has been discharged"], a:0, r:"An ACE inhibitor should be administered within the first `24 hours` to all patients with STEMI, HF, or EF under `0.40`, unless contraindicated (Sec. XXXIV)."},
  {q:"A patient has LVEF of 32 percent with diabetes after a non-ST-elevation ACS, with normal renal function and potassium. Which agent does the 2015 ESC guideline name?", lvl:4, opts:["Ivabradine", "Nicorandil", "Trimetazidine", "Eplerenone"], a:3, r:"Mineralocorticoid receptor antagonists, preferably eplerenone, are recommended in patients with LVEF `35%` or less and either heart failure or diabetes after NSTE-ACS but no significant renal dysfunction or hyperkalaemia (Sec. XXXV)."},
  {q:"A patient presents with ST elevation and a ruptured plaque. What is the treatment sequence?", lvl:4, opts:["Beta blockers, aspirin, oxygen, then nitrates at any dose in every patient", "Aspirin, nitrates, oxygen, heparin, tPA, morphine, then beta blockers", "Oxygen, morphine, statins, then aspirin", "Heparin, digoxin, verapamil, then oxygen"], a:1, r:"TX: aspirin, nitrates, oxygen, heparin, tPA, morphine, beta blockers; take to the cath lab for angiogram (Sec. XXXVI)."},
  {q:"A patient's chest pain has settled in the ER. What is the admission plan?", lvl:4, opts:["Discharge immediately with outpatient follow-up", "Admit for `7` days with daily echocardiography", "Hospitalize for `24 hours` with serial ECGs and enzymes every `6 hours`", "Take straight to surgery without further testing at any dose in every patient"], a:2, r:"Pain goes away: hospitalize for `24 hours`. Do serial ECGs and cardiac enzyme every `6 hours` for `24 hours`. If negative workup, then discharge home (Sec. XXXVI)."},
  {q:"An angiogram shows disease in three coronary vessels. What is the treatment?", lvl:4, opts:["Angioplasty with a clopidogrel-coated stent at any dose in every patient", "Go straight to surgery, that is coronary artery bypass grafting", "Thrombolysis with tPA on the ward", "Medical therapy alone with a beta blocker"], a:1, r:"Three or more vessel disease: treatment, go straight to surgery, CABG (Sec. XXXVI)."},
  {q:"An angiogram shows a single vessel lesion. What is the treatment?", lvl:4, opts:["PTCA with a stent coated with clopidogrel", "Immediate bypass grafting of that vessel", "Lifelong nitrate therapy with no intervention", "Heart transplantation if symptoms persist"], a:0, r:"Any single- or double-vessel disease can be treated with PTCA, with a stent coated with clopidogrel (Sec. XXXVI)."},
  {q:"A patient survives an acute event with raised cardiac enzymes. What does the lecturer advise?", lvl:4, opts:["Discharge the patient at once with no follow-up at any dose, in every patient of this kind", "Repeat the thrombolysis the following morning", "Proceed directly to bypass surgery regardless", "Monitor and work to keep the enzymes stable or falling, then stress test at `6` weeks"], a:3, r:"Make sure the cardiac enzymes are okay and not elevated. If elevated, you have to do what you can to make them stay the same or, hopefully, go down. Then do a stress test after `6` weeks (Sec. XXXVI)."},
  {q:"A patient with newly diagnosed CAD asks what else matters besides tablets. What is the primary management?", lvl:4, opts:["Tablets alone are sufficient in modern practice at any dose and at any time, in every patient of this kind", "Bed rest for six weeks before any activity", "Stop smoking, exercise, diet, manage depression, and control hypertension, diabetes and hyperlipidemia", "Avoiding all physical exertion permanently"], a:2, r:"Primary management, risk factor modification: lifestyle, stop smoking, exercise, diet, manage depression; control comorbidities, hypertension, diabetes, hyperlipidemia (Sec. XXXVII)."},
  {q:"Which drugs in the flowchart prevent remodeling and reduce mortality after MI?", lvl:4, opts:["Nitrates and nicorandil", "ACE inhibitors and beta blockers", "Ivabradine and ranolazine in every patient", "Aspirin and clopidogrel"], a:1, r:"Prevent remodeling: ACE inhibitors, beta blockers. Reduce mortality post-MI: beta blockers, ACE inhibitors (Sec. XXXVII)."},
  {q:"What is the ACS standard of care in the flowchart?", lvl:4, opts:["Long-term nitrates with outpatient follow-up in every patient", "Urgent stenting plus antiplatelets plus statins plus heparin", "Beta blockers alone until symptoms settle", "Diuretics with a low salt diet"], a:1, r:"ACS standard of care: urgent stenting plus antiplatelets plus statins plus heparin (Sec. XXXVII)."}
  ]}
  ],
  match: [
  {key:"m1", label:"Types of angina", pairs:[
    ["Fixed stenosis from coronary atherosclerosis","Stable angina"],
    ["Transient coronary vasospasm","Variant angina"],
    ["Increased frequency of chest pain at rest","Unstable angina"],
    ["Partially occlusive thrombus with ST depression","NSTEMI"],
    ["Severely stenotic or occlusive thrombus with ST elevation","STEMI"],
    ["Also called typical, effort, classic or exertional","Stable angina"]
  ]},
  {key:"m2", label:"DOME", pairs:[
    ["Demand down","Beta blockers, non-DHP CCBs, nitrates and ivabradine"],
    ["Oxygen supply up","Nitrates, nicorandil, CCBs and ranolazine"],
    ["Metabolism optimized","Trimetazidine and ranolazine"],
    ["Events prevented","Aspirin and clopidogrel"],
    ["Mortality after infarction","Beta blockers"],
    ["Remodeling prevented","ACE inhibitors and beta blockers"]
  ]},
  {key:"m3", label:"Nitrate pharmacology", pairs:[
    ["Enzyme activated by nitric oxide","Guanylyl cyclase"],
    ["Enzyme activated by cyclic GMP","Myosin light-chain phosphatase"],
    ["Enzyme that bioactivates organic nitrates","Mitochondrial aldehyde dehydrogenase 2"],
    ["Enzyme that makes endogenous nitric oxide","Endothelial nitric oxide synthase"],
    ["Enzyme sildenafil inhibits","Phosphodiesterase type 5"],
    ["Amino acid precursor of nitric oxide","L-arginine"]
  ]},
  {key:"m4", label:"Nitrate preparations", pairs:[
    ["Bypasses first-pass hepatic metabolism","Sublingual nitroglycerin"],
    ["Removed for part of the day to limit tolerance","Transdermal nitroglycerin patch"],
    ["Long-acting nitrate for prophylaxis","Isosorbide mononitrate"],
    ["Tolerance within days, called tachyphylaxis","Acute nitrate tolerance"],
    ["Tolerance over days to weeks","Chronic nitrate tolerance"],
    ["Minimum nitrate-free interval","Eight hours"]
  ]},
  {key:"m5", label:"Calcium channel blockers", pairs:[
    ["Most cardio-selective","Verapamil"],
    ["Most vaso-selective","Nifedipine"],
    ["Balanced, acts on both myocardium and vessels","Diltiazem"],
    ["Preferred for chronic use, slow onset, long duration","Amlodipine"],
    ["Unique side effect of constipation","Verapamil"],
    ["Causes reflex tachycardia from strong vasodilation","Nifedipine"]
  ]},
  {key:"m6", label:"Contraindications", pairs:[
    ["Sick sinus syndrome","Non-dihydropyridines"],
    ["Antegrade conduction in Wolff Parkinson White","Non-dihydropyridines"],
    ["Systolic heart failure","Non-dihydropyridines"],
    ["Aortic stenosis","Dihydropyridines"],
    ["Hypertrophic obstructive cardiomyopathy","Dihydropyridines"],
    ["PDE5 inhibitors such as sildenafil","Nitrates and nicorandil"]
  ]},
  {key:"m7", label:"Beta blockers", pairs:[
    ["Slowed firing of the sinoatrial node","Negative chronotropic effect"],
    ["Slowed conduction at the atrioventricular node","Negative dromotropic effect"],
    ["Reduced force of ventricular contraction","Negative inotropic effect"],
    ["Alpha-1 blockade, calcium blockade and antioxidant","Carvedilol"],
    ["Beta-1 selective with nitric oxide release","Nebivolol"],
    ["Beta-1 selective mnemonic","B1 MANBABE"]
  ]},
  {key:"m8", label:"Metabolism modifiers", pairs:[
    ["Partial fatty acid oxidation inhibitor","Trimetazidine"],
    ["Inhibits late sodium entry into the myocyte","Ranolazine"],
    ["Blocks the funny current in the sinoatrial node","Ivabradine"],
    ["Does not alter blood pressure, output or rate","Ranolazine"],
    ["Prolongs action potential duration and refractory period","Ivabradine"],
    ["Raises adiponectin and lowers insulin resistance","Trimetazidine"]
  ]},
  {key:"m9", label:"Ischemia at the cell", pairs:[
    ["About seventy percent occlusion","Early ischemia"],
    ["About ninety percent occlusion","Late ischemia"],
    ["Potassium leaks out of the cell","ST depression"],
    ["Sodium is trapped inside the cell","ST elevation"],
    ["Water follows sodium","Cellular swelling"],
    ["Calcium accumulates in the dying cell","Calcification and fibrosis"]
  ]},
  {key:"m10", label:"Investigation and intervention", pairs:[
    ["Cold areas mean no flow","Stress thallium test"],
    ["Hot spot where dead cells take up the tracer","Calcium pyrophosphate scan"],
    ["Troponin and CK-MB","Cardiac enzymes"],
    ["Single or double vessel disease","Angioplasty with a clopidogrel-coated stent"],
    ["Three or more vessel disease","Coronary artery bypass grafting"],
    ["Grades severity by functional limitation","Goldman classification"]
  ]},
  {key:"m11", label:"The RAAS drugs", pairs:[
    ["Balanced dilation of arterioles and veins","ACE inhibitors"],
    ["Binds aldosterone receptors in renal and non-epithelial tissue","Eplerenone"],
    ["Half-life three to six hours, fifty percent protein bound","Eplerenone"],
    ["Within the first twenty four hours in STEMI","ACE inhibitor class I recommendation"],
    ["Stimulates thirst and aquaporin channels","Angiotensin II"],
    ["Released by the juxtaglomerular cells","Renin"]
  ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m21", value:{title:"M21 Summary Tables", tables:[
 {title:"Coronary artery disease", cols:["Item","Detail"], rows:[
  ["Definition","Narrowing or blockage of the major vessels supplying the heart"],
  ["Cause","Atherosclerosis, tied to an imbalance between LDL and HDL"],
  ["Consequence","Reduced blood flow, so ischemia"],
  ["Plaque event","Turbulent flow ruptures or tears the plaque, forming a clot"],
  ["Symptoms","Angina, shortness of breath, fatigue"],
  ["Epidemiology","A leading cause of mortality worldwide, more noted in developing countries"]
 ]},
 {title:"The three types of angina", cols:["Feature","Stable","Variant","Unstable"], rows:[
  ["Lesion","Fixed stenosis from atherosclerosis","Transient coronary vasospasm","Increased epicardial resistance or small platelet clots near a plaque"],
  ["Other names","Typical, effort, classic, exertional","Prinzmetal, vasospastic","None given"],
  ["Frequency","Most common form","Uncommon form","Rising frequency of attacks"],
  ["Trigger","Physical activity or stress","Emotional stress, not exertion","Occurs at rest"],
  ["Relief","Rest or nitroglycerin","Calcium channel blockers and nitroglycerin","Not relieved by rest or nitroglycerin"],
  ["Risk","Stable over time","More severe where atheromas coexist","May lead to myocardial infarction"]
 ]},
 {title:"The acute coronary syndromes", cols:["Syndrome","Thrombus","ECG","Stenosis example"], rows:[
  ["Unstable angina","Small platelet clots near a plaque","Nonspecific or normal","Not quantified"],
  ["NSTEMI","Partially occlusive","ST-segment depression","About `70%`, leaving `30%` of lumen"],
  ["STEMI","Severely stenotic or completely occlusive","ST-segment elevation","About `90%`, leaving `10%` of lumen"],
  ["Early ischemia","Partial occlusion","ST depression from potassium leaving","About `70%`"],
  ["Late ischemia","Total occlusion","ST elevation from sodium trapped inside","About `90%`"],
  ["Final event","Platelets close the lumen","Ventricular fibrillation","Complete occlusion, no flow"]
 ]},
 {title:"Haemodynamic principles", cols:["Principle","Statement"], rows:[
  ["Blood pressure","BP equals cardiac output times total peripheral resistance"],
  ["Which matters more","TPR, because resistance is highly sensitive to vessel radius"],
  ["Poiseuille","Resistance varies with viscosity times length over radius to the fourth power"],
  ["Consequence","A small fall in radius gives a large rise in resistance"],
  ["Systolic pressure","Read as a resistance problem"],
  ["Diastolic pressure","Read as a volume problem"]
 ]},
 {title:"DOME, the therapeutic objectives", cols:["Letter","Objective","Representative drugs"], rows:[
  ["D","Demand down, by lowering rate, contractility, preload and afterload","Beta blockers, ivabradine, non-DHP CCBs, nitrates"],
  ["O","Oxygen supply up, by coronary vasodilation and relief of spasm","Nitrates, nicorandil, CCBs, ranolazine"],
  ["M","Metabolism optimized","Trimetazidine, ranolazine"],
  ["E","Events prevented","Aspirin, clopidogrel"],
  ["Long term","Mortality after infarction reduced","Beta blockers"],
  ["Long term","Remodeling and progression to heart failure prevented","ACE inhibitors, beta blockers"]
 ]},
 {title:"Nitrate mechanism", cols:["Step","What happens"], rows:[
  ["Nitrate given","Availability of nitric oxide in vascular smooth muscle rises"],
  ["Guanylyl cyclase","Activated by nitric oxide, so cyclic GMP rises"],
  ["Myosin light-chain phosphatase","Activated by cyclic GMP"],
  ["Myosin light chain","Dephosphorylated, so smooth muscle relaxes"],
  ["Vascular result","Vasodilation, especially venodilation, so preload falls"],
  ["Platelet result","Inhibition of platelet activation and aggregation"]
 ]},
 {title:"Nitrate tolerance and the PDE5 interaction", cols:["Item","Detail"], rows:[
  ["Acute tolerance","Tachyphylaxis, within days, from depletion of NO-activating enzymes"],
  ["Chronic tolerance","Over days to weeks with prolonged exposure"],
  ["Enzyme depleted","Mitochondrial aldehyde dehydrogenase 2"],
  ["Nitrate-free interval","At least `8 hours`, for example a patch removed for part of the day"],
  ["PDE5 inhibitors","Sildenafil prevents breakdown of cGMP, so the combination is contraindicated"],
  ["Result if combined","Excessive vasodilation and severe hypotension"]
 ]},
 {title:"Short against long-acting nitrates", cols:["Class","Use","Examples"], rows:[
  ["Short-acting","Immediate symptom relief in the attack","Sublingual nitroglycerin"],
  ["Why sublingual","Rapid onset and it bypasses first-pass hepatic metabolism","Sublingual tablets or spray"],
  ["Long-acting","Maintenance therapy and prophylaxis","Isosorbide mononitrate and dinitrate"],
  ["Very long-acting","The longest preparations listed in Table No. 2","Erythrityl and pentaerythritol tetranitrate"],
  ["Prophylactic use","Taken immediately before planned exercise or exertion","Short-acting nitrate"],
  ["Repeat dose","After `5` minutes if the pain has not subsided","Short-acting nitrate"]
 ]},
 {title:"Adverse effects of nitrates", cols:["Effect","Note"], rows:[
  ["Headache","Most commonly the throbbing type"],
  ["Palpitations","Due to the baroreceptor reflex"],
  ["Orthostatic hypotension","Also caused by the drugs ending in sin, such as terazosin"],
  ["Flushing and diaphoresis","Listed in the trans's alphabetical list"],
  ["Hypotension, syncope, sinus tachycardia","All listed"],
  ["Nausea and vomiting, rash, weakness, tolerance","All listed"]
 ]},
 {title:"Table No. 1, the effects of nitrates", cols:["Effect","Result"], rows:[
  ["Decreased ventricular volume","Decreased work and myocardial oxygen requirement"],
  ["Decreased arterial pressure and ejection time","Decreased work and myocardial oxygen requirement"],
  ["Vasodilation of epicardial coronary arteries","Relief of coronary artery spasm"],
  ["Increased collateral flow","Improved perfusion of ischemic myocardium"],
  ["Decreased left ventricular diastolic pressure","Improved subendocardial perfusion"],
  ["Reflex tachycardia and increased contractility","The deleterious effects, raising oxygen requirement"]
 ]},
 {title:"Nicorandil and molsidomine", cols:["Item","Nicorandil","Molsidomine"], rows:[
  ["Mechanism","Opens potassium ATP channels plus a nitrate-like NO and cGMP effect","Prodrug converted to linsidomine, which releases NO"],
  ["Vascular effect","Arterio- and veno-dilator, so afterload and preload fall","Vasodilation and inhibition of platelet aggregation"],
  ["Tolerance","None, because it does not depend on sulfhydryl groups","None"],
  ["Haemodynamics","Ventricular volume, coronary resistance and MAP fall; rate and coronary flow unchanged","Long-acting and orally active"],
  ["Uses","Stable angina, acute MI, unstable angina","Chronic stable angina; may reduce cerebral vasospasm in stroke"],
  ["Cautions","Hypersensitivity, LV failure, SBP under `100`, PDE5 inhibitors","Headache, hypotension, dizziness, nausea, reflex tachycardia, rare thrombocytopenia"]
 ]},
 {title:"Calcium channel blocker classes", cols:["Item","Dihydropyridines","Non-dihydropyridines"], rows:[
  ["Members","Amlodipine, felodipine, isradipine, nicardipine, nifedipine, nisoldipine, nitrendipine","Verapamil and diltiazem"],
  ["Main site","Vascular smooth muscle","The heart, mainly the SA and AV nodes"],
  ["Main effect","Vasodilation, so afterload falls","Lower heart rate and contractility"],
  ["Selectivity order","Nifedipine much greater than diltiazem, greater than verapamil","Verapamil greater than diltiazem, much greater than nifedipine"],
  ["Side effects","Reflex tachycardia and gingival hyperplasia","Constipation with verapamil; bradycardia and heart block"],
  ["Avoid in","Aortic stenosis, HOCM, severe myocardial failure, unstable ischemia","Sick sinus syndrome, digitalis toxicity, beta-blockade, AV block, WPW, systolic failure"]
 ]},
 {title:"Table No. 4, the calcium channel blockers", cols:["Drug","Metabolism and half-life","Indication"], rows:[
  ["Nifedipine and nifedipine XL","Hepatic, `4 hours`","Angina, hypertension, Raynaud's phenomenon"],
  ["Amlodipine","Hepatic, `30` to `40 hours`","Angina, hypertension"],
  ["Felodipine","Hepatic, `11` to `16 hours`","Hypertension, Raynaud's phenomenon"],
  ["Nicardipine and nicardipine SR","Hepatic, `2` to `4 hours`","Angina, hypertension"],
  ["Verapamil and verapamil SR","Hepatic, `6 hours`","Angina, hypertension, arrhythmias, migraine"],
  ["Diltiazem and diltiazem CD","`60%` hepatic and `40%` renal, `3` to `4 hours`","Angina, hypertension, Raynaud's phenomenon"]
 ]},
 {title:"Calcium channel blocker effects by site", cols:["Site","Effect","Name"], rows:[
  ["SA node","Decreased automaticity","Negative chronotropic"],
  ["AV node","Decreased conduction","Negative dromotropic"],
  ["Cardiac myocytes","Decreased calcium entry and contractility","Negative inotropic"],
  ["Coronary arteries","Increased vasodilation","More oxygen supply"],
  ["Peripheral arterioles","Vasodilation, so TPR and afterload fall","Less oxygen demand"],
  ["Peripheral veins","Minimal venodilation","Preload barely changed"]
 ]},
 {title:"Beta blocker effects", cols:["Number","Effect","Meaning"], rows:[
  ["1","Negative chronotropic","Slower SA node firing"],
  ["2","Negative dromotropic","Slower AV conduction, useful in atrial fibrillation"],
  ["3","Anti-arrhythmic","Suppresses sympathetic drive on both nodes and tissue"],
  ["4","Negative inotropic","Weaker ventricular contraction"],
  ["5","Anti-ischemic","Slower and weaker beating needs less oxygen"],
  ["Extra","Renin, MSA, antioxidant, oxyhemoglobin shift, remodeling","Decreased renin from JG cells, membrane stabilizing activity, antioxidant and antiproliferative effects, right shift of the oxyhemoglobin curve, inhibition of cardiac remodeling"]
 ]},
 {title:"Beta blocker generations and ISA", cols:["Group","Character","Members named"], rows:[
  ["First generation","Nonselective","Nadolol, oxprenolol, penbutolol, pindolol, propranolol, sotalol, timolol"],
  ["Second generation","Beta-1 selective","Acebutolol, atenolol, betaxolol, bisoprolol, esmolol, metoprolol"],
  ["Third generation nonselective","Vasodilatory","Carteolol, carvedilol, labetalol, bucindolol"],
  ["Third generation beta-1 selective","Vasodilatory","Betaxolol, celiprolol, nebivolol"],
  ["ISA negative","Preferred in angina","Atenolol, esmolol, metoprolol, bisoprolol"],
  ["B1 MANBABE","Beta-1 selective mnemonic","Metoprolol, atenolol, nebivolol, bisoprolol, acebutolol, betaxolol, esmolol"]
 ]},
 {title:"Adverse effects of beta blockers", cols:["Group","Effects"], rows:[
  ["Beta-1","Bradycardia, heart block, heart failure"],
  ["Beta-2","Bronchospasm, worsening peripheral vascular disease, Raynaud's phenomenon"],
  ["Central","Fatigue, depression, nightmares, sleep disturbance"],
  ["Sexual","Impotence and erectile dysfunction, a reason for non compliance in males"],
  ["Highest risk groups","The vasospastic, the diabetic and the asthmatic"],
  ["Avoid altogether","Severe asthma and acute decompensated heart failure"]
 ]},
 {title:"The metabolism modifiers", cols:["Item","Trimetazidine","Ranolazine","Ivabradine"], rows:[
  ["Mechanism","Partial fatty acid oxidation inhibitor","Inhibits late sodium entry","Blocks the funny current in the SA node"],
  ["Effect","Shifts substrate from fatty acid to carbohydrate","Prevents sodium and calcium overload","Prolongs action potential duration and refractory period"],
  ["Why it helps","The glucose pathway needs less oxygen","Prevents mechanical dysfunction and electrical instability","Bradycardic effect lowers oxygen demand"],
  ["Haemodynamics","Not stated","No change in BP, cardiac output or heart rate","Heart rate falls"],
  ["Side effects","Well tolerated; weakness and palpitation in the comparison table","Constipation and a longer QT interval","Chest pain, dizziness, slow or irregular heartbeat, hoarseness"],
  ["Caution","None stated","None stated","Do not combine with beta blockers, verapamil or diltiazem"]
 ]},
 {title:"Ischemia at the cell", cols:["Stage","Ion event","ECG","Consequence"], rows:[
  ["Early ischemia, about `70%`","Sodium potassium pump shuts down, potassium leaks out","ST depression","Symptoms begin, subendocardial ischemia"],
  ["Late ischemia, about `90%`","Sodium accumulates inside","ST elevation","STEMI"],
  ["Sodium accumulation","Water follows sodium","Cellular swelling","Ventricular arrhythmias and fibrillation"],
  ["Calcium compensation","Sodium calcium exchanger brings calcium in","Spontaneous depolarization","Arrhythmias"],
  ["Cell death","Calcium accumulates","None","Calcification and tissue fibrosis"],
  ["Which ion where","Calcium depolarizes the atrium, sodium the ventricle","None","A CCB controls atrial, a sodium blocker ventricular arrhythmia"]
 ]},
 {title:"The RAAS drugs", cols:["Item","ACE inhibitors","Eplerenone"], rows:[
  ["Mechanism","Block ACE, so less angiotensin II","Binds aldosterone receptors in renal and non-epithelial tissue"],
  ["Vascular effect","Balanced dilation of arterioles and veins","Reduces fluid volume and preload"],
  ["Cardiac benefit","Both preload and afterload fall","Decreases the workload on the heart"],
  ["Class","Standard in essential hypertension and ACS","Potassium-sparing diuretic and mineralocorticoid receptor antagonist"],
  ["Timing or dose","Within the first `24 hours` in STEMI, HF or EF under `0.40`","`25` to `50 mg` once to twice a day, half-life `3` to `6 hours`"],
  ["Adverse effects","Not listed in this module","Diarrhea, cough, fatigue, dizziness, increased potassium"]
 ]},
 {title:"Management of the acute presentation", cols:["Finding","Plan"], rows:[
  ["ST depression, about `70%` stenosis","Vasodilators, because increasing the radius increases flow"],
  ["ST elevation, plaque ruptured","Aspirin, nitrates, oxygen, heparin, tPA, morphine, beta blockers, then the cath lab"],
  ["Why morphine","For pain, and because it decreases the workload of the heart"],
  ["Pain settles","Hospitalize for `24 hours`, serial ECGs and enzymes every `6 hours` for `24 hours`"],
  ["Negative workup","Discharge home"],
  ["Cardiac enzymes","Troponin and CK-MB, to assess damage to the heart muscle wall"]
 ]},
 {title:"Follow-up and intervention", cols:["Test or finding","Detail"], rows:[
  ["Regular stress test","At `6` weeks, with an ECG monitor, looking for residual ischemia"],
  ["Stress thallium test","At `6` weeks; thallium flows through the coronary arteries"],
  ["Cold areas","No flow, so ischemic"],
  ["Calcium pyrophosphate scan","Used where infarction is suspected; dead cells calcify and take up the tracer, so look for a hot spot"],
  ["Single or double vessel disease","Angioplasty with a stent coated with clopidogrel"],
  ["Three or more vessel disease, or left main at `70%` or more","Coronary artery bypass grafting"]
 ]},
 {title:"The management flowchart", cols:["Stage","Content"], rows:[
  ["Initial assessment","Diagnose CAD and grade severity by functional limitation, using the Goldman classification"],
  ["Risk factor modification","Stop smoking, exercise, diet, manage depression; control hypertension, diabetes and hyperlipidemia"],
  ["Primary drugs","Statins for lipid lowering, ACE inhibitors to reduce events, antiplatelets to prevent thrombosis"],
  ["Symptom control","Balance oxygen supply and demand with beta blockers, non-DHP CCBs, nitrates, ivabradine, nicorandil, ranolazine and trimetazidine"],
  ["Advanced cases","Percutaneous coronary intervention with stenting, or coronary artery bypass grafting"],
  ["Long-term outcomes","Prevent remodeling, reduce mortality after MI, maintain exercise tolerance and quality of life"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
