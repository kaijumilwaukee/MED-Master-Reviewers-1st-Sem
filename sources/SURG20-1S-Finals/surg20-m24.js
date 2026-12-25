// SURG20 M24 Surgery in the Elderly
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "SURG20", module:
{ id:"m24", short:"M24 · Surgery in the Elderly",
  meta:"Module 24 · Dr. Jodell Coates · October 1, 2026", look:"vivid",
  sections: [
  { id:"m24-s1", title:"I. General Considerations", blocks:[
    {"t":"note","label":"Source note","text":"From the discussion of Dr. Jodell Coates, with notes from Batch 2028 tagged as Old Transes."},
    {"t":"key","label":"Physiologic age","items":["The condition of the organs, not the birthday. It is the **major predictor** of outcome, more than chronologic age."]},
    {"t":"list","items":["**Less functional reserve** in critical organs and **less ability to cope**. They may tolerate the operation but not the complications.","**Senescence** (biologic aging) starts at 70, and earlier in Filipinos, in the 60s."]},
    {"t":"flow","label":"Diagram 1","title":"Why diagnosis comes late","nodes":[{"t":"Weak immune response"},{"t":"Atypical signs"},{"t":"Delay in diagnosis"},{"t":"Emergency surgery"},{"t":"Higher mortality","sub":"3–4 times that of elective"}],"style":"line"},
    {"t":"table","title":"Acute appendicitis or cholecystitis in the elderly","head":["Missing sign","Share"],"rows":[["**No fever**","**One third**"],["**No leukocytosis**","**One third**"],["**No peritonitis** on exam","**One third**"]],"widths":[60,40],"pad":"snug","align":["left","center"],"caption":"Some have only vague abdominal discomfort."},
    {"t":"list","items":["**Biliary tract disease** is the most common reason for surgery.","Do not postpone elective surgery without reason. Elective is safer than emergency.","**Impaired heart function** causes more than half of postoperative deaths. Watch the **intravascular volume**.","**Reduce analgesic doses.** Laparoscopy gives fewer complications and faster recovery.","Frailty, dementia and functional impairment add to morbidity and death."]},
    {"t":"case","label":"Why?","prompt":"Why is a normal heart rate not reassuring in a bleeding 75-year-old?","answer":"The sinus node answers catecholamines poorly, and beta blockers blunt it further. Stroke volume cannot rise much either, so pressure falls suddenly with little warning."}
  ]},
  { id:"m24-s2", title:"II. Geriatric Syndromes, Frailty and Delirium", blocks:[
    {"t":"key","label":"Geriatric syndrome","items":["Many causes, one picture. Frailty, falls, delirium, malnutrition, dizziness, syncope, **urinary incontinence**, **pressure ulcers**."]},
    {"t":"table","title":"Frailty criteria","head":["Criterion","Look for"],"rows":[["**Weight loss**","Unplanned"],["**Exhaustion**","Tired on most days"],["**Physical activity**","Low"],["**Walk time**","Slow"],["**Grip strength**","Weak"]],"widths":[44,56],"pad":"snug","caption":"Thin, tired, idle, slow, weak. Three or more means frail."},
    {"t":"key","label":"Hip fracture question","items":["Was the patient mobile before the fall? If yes, a good candidate for surgery."]},
    {"t":"key","label":"Delirium","items":["A disorder of **attention and awareness**, **acute** and **fluctuating**. Found in **up to one third** of patients aged 70 or more admitted to hospital."]},
    {"t":"table","title":"Delirium vs dementia","head":["Feature","Delirium","Dementia"],"rows":[["Onset (key)","**Acute**, hours to days","Slow, months to years"],["Course","**Fluctuates**","Steady decline"],["Attention","**Lost early**","Kept early"],["After surgery","Look for a cause","Predicts **poor long-term survival**"]]},
    {"t":"note","label":"AI explains","text":"The number of criteria needed for frailty is from the Fried phenotype: three or more is frail, one or two is prefrail. The trans lists the five without the cutoff."},
    {"t":"case","label":"Why?","prompt":"What should you check first when an elderly patient is suddenly confused after surgery?","answer":"Oxygen, glucose, pain, a full bladder, infection, sodium, and drugs such as benzodiazepines and anticholinergics. Delirium is a sign of another problem, so sedation alone hides it."}
  ]},
  { id:"m24-s3", title:"III. Preoperative Assessment", blocks:[
    {"t":"table","title":"ASA physical status {MK}","head":["Class","Meaning"],"rows":[["1","Healthy"],["2","**Mild** systemic disease"],["3","**Severe, not incapacitating**"],["4","**Constant threat to life**"],["5","**Moribund**, under 24 hours with or without surgery"],["6","**Organ donor**"]],"widths":[18,82],"pad":"snug","align":["center","left"],"caption":"Same scale as in Preoperative Evaluation."},
    {"t":"table","title":"Aging organs and what to do","head":["System","Change","Action"],"rows":[["**Heart**","Less intravascular volume, weak answer to catecholamines, longer relaxation","**Regional anesthesia** is preferred to general with intubation"],["**Kidney**","**Smaller** size and volume","**Avoid nephrotoxic drugs**"],["**Lungs**","Immobility","Function predicts **lung and heart** complications, DVT, atelectasis"],["**Nutrition**","**Protein energy malnutrition**","Feed first if severe"],["**Mind**","Dementia","Poor long-term survival"]],"widths":[18,44,38],"pad":"snug","minW":560,"caption":"General anesthesia unmasks a heart with little reserve."},
    {"t":"table","title":"Nutrition cutoffs","head":["Finding","Meaning"],"rows":[["Albumin **<3.5 g/dL**","Hypoalbuminemia"],["**>10% weight loss and albumin <2.5 g/dL**","7–10 days of nutritional repletion before surgery"]],"widths":[52,48],"pad":"snug","caption":"Both together delay an elective case."},
    {"t":"case","label":"Sample computation","prompt":"A woman went from 60 to 52 kg. Albumin is 2.3 g/dL. Operate now?","answer":"Loss is 8 ÷ 60 = 13%, with albumin below 2.5. **Feed for 7–10 days first** if the case is elective."},
    {"t":"note","label":"AI suggests","text":"The trans writes albumin in g/L. The numbers fit g/dL (3.5 g/dL is 35 g/L)."},
    {"t":"case","label":"Why?","prompt":"Why can creatinine look normal in an old kidney that works poorly?","answer":"Creatinine comes from muscle, and the elderly have less. A value of 1.0 mg/dL may hide half the normal filtration. Use an estimated GFR before giving contrast or aminoglycosides."}
  ]},
  { id:"m24-s4", title:"IV. Heart Valves and Kidney Transplant", blocks:[
    {"t":"list","items":["**Coronary bypass** and **valve replacement** are done in selected elderly patients.","**Calcific aortic stenosis** is the most common valve disease.","**Neurologic complications** of valve surgery come from **emboli**."]},
    {"t":"key","label":"Kidney transplant","items":["For **end-stage renal disease (ESRD)**. Elderly patients have **less rejection** and less delayed graft function, since their immune system is weaker."]},
    {"t":"table","title":"Projected life span","head":["Treatment","Years"],"rows":[["Hemodialysis","6"],["**Transplant**","10"]],"widths":[60,40],"pad":"snug","align":["left","center"],"caption":"Transplant adds four years."},
    {"t":"figure","slot":"m24-f1","label":"Figure No. 1","caption":"Kidney transplant.","describes":"The graft placed in the iliac fossa."},
    {"t":"case","label":"Why?","prompt":"What triad marks severe aortic stenosis?","answer":"Angina, syncope on effort, and dyspnea. Once they appear, survival falls to about 5, 3 and 2 years without a new valve. Catheter valves (TAVI) now serve patients too weak for open surgery."}
  ]},
  { id:"m24-s5", title:"V. Cancer in the Elderly", blocks:[
    {"t":"key","label":"Question to ask","items":["Can a cure be reached safely, without losing function or quality of life?"]},
    {"t":"table","title":"Three cancers","head":["Cancer","Key facts"],"rows":[["**Breast**","**Surgery is standard.** **Tamoxifen** if ER or PR positive, at least 5 years: shorter use means more deaths. **No upper age limit for mammography** if life expectancy is **4 years or more**"],["**Colorectal**","90% are over 55. **<80: complete resection. >80: avoid a stoma.** Liver metastasis: resection, cryotherapy or **radiofrequency ablation**. Respect the patient's wishes"],["**Lung**","**Squamous cell** most common in this lecture {OT}. Care is conservative unless the patient wants more"]],"widths":[20,80],"pad":"snug","caption":"Age alone never rules out surgery."},
    {"t":"table","title":"Lung cancer survival","head":["Treatment","Months"],"rows":[["None","9"],["Palliative chemotherapy and radiation","18"],["**Resection**","31"]],"widths":[64,36],"pad":"snug","align":["left","center"],"caption":"Doubles with palliation, more than triples with resection."},
    {"t":"figrow","figs":[{"slot":"m24-f2","label":"Figure No. 2","caption":"Ulcerated breast cancer.","describes":"Ulcer over the nipple and areola, another in the axilla."},{"slot":"m24-f3","label":"Figure No. 3","caption":"Colon carcinoma.","describes":"Resected colon with its mesentery."},{"slot":"m24-f3b","label":"Figure No. 3, second picture","caption":"Rectal carcinoma.","describes":"Opened rectum with the tumor."}]},
    {"t":"list","items":["**Locally advanced breast cancer** with nodes and ulcer: **mastectomy only**, for comfort, no axillary dissection {OT}.","Untreated breast cancer may **ulcerate** {OT}.","Many elderly cannot tolerate chemotherapy, and the tumor may return in 2 or 3 months. Oral forms are easier {OT}.","A benign tumor may still need surgery. Operating on a relative is accepted here if another surgeon assists {OT}."]},
    {"t":"note","label":"AI suggests","text":"Adenocarcinoma is now the most common lung cancer worldwide, in the elderly too. Squamous cell cancer led in the older data used by the lecture."},
    {"t":"case","label":"Why?","prompt":"Why is an aromatase inhibitor often chosen over tamoxifen after menopause?","answer":"The ovary has stopped, and estrogen comes from fat by aromatase. Blocking it works better, and avoids the clots and endometrial cancer of tamoxifen. The price is bone loss."}
  ]},
  { id:"m24-s6", title:"VI. Trauma", blocks:[
    {"t":"list","items":["**Prone to injury**: unsteady gait, poor hearing and vision, confusion, dementia.","Tachycardia may be absent in hypovolemic shock. **Beta blockers** hide it, so **ask about medicines** in the secondary survey.","**Drugs** may block the stress response or worsen the injury (anticoagulants)."]},
    {"t":"flow","label":"Diagram 1","title":"After a hip or pelvic fracture","nodes":[{"t":"Bed rest"},{"t":"Stasis","sub":"DVT, atelectasis"},{"t":"Pneumonia, pulmonary embolism"}],"style":"line"},
    {"t":"figure","slot":"m24-f4","label":"Figure No. 4","caption":"Hip fracture and hip replacement.","describes":"Break at the femoral neck, then the metal joint on X-ray."},
    {"t":"case","label":"Why?","prompt":"Why should hip surgery be done within a day or two?","answer":"Each day in bed adds clots, pneumonia and pressure sores, and muscle melts quickly. Early surgery, within 24 to 48 hours, lets the patient sit and walk and lowers mortality."}
  ]},
  { id:"m24-s7", title:"VII. Minimally Invasive and Endocrine Surgery", blocks:[
    {"t":"list","items":["**Laparoscopy** allows early mobilization. Harm: **hypercarbia, acidosis**, less venous return."]},
    {"t":"table","title":"Open vs endovascular aneurysm repair (EVAR)","head":["Feature","Open","EVAR"],"rows":[["Entry (key)","Abdomen opened","**Femoral artery**"],["Graft","Sewn into the aorta","**Stent graft** released inside, blood flows through it"],["Complication","Heart, lungs","**Renal impairment**, endoleak"]]},
    {"t":"figrow","figs":[{"slot":"m24-f5","label":"Figure No. 5","caption":"Open abdominal aortic aneurysm repair.","describes":"The bulging aorta in the wound."},{"slot":"m24-f6","label":"Figure No. 6","caption":"Endovascular aortic repair (EVAR).","describes":"The graft opens and lines the aneurysm."}]},
    {"t":"table","title":"Thyroid in the elderly","head":["Disease","Key facts"],"rows":[["**Hyperthyroidism**","Often presents as **atrial fibrillation**"],["**Papillary**","Less common over 60, but **more recurrence and spread** from late referral. Slow"],["**Follicular**","Risk of death rises 2.2 times per 20 years of age"],["**Anaplastic**","**Painful, fast-growing** mass, dysphagia, **airway compression**"]],"widths":[28,72],"pad":"snug","caption":"Older patient, worse thyroid cancer."},
    {"t":"key","label":"Hyperparathyroidism","items":["May look like **dementia**. **Surgery** if: creatinine clearance **down 30%**, urine calcium >400 mg in 24 hours, or **low bone density**."]},
    {"t":"note","label":"AI suggests","text":"Endoleak, blood that still enters the sac, is the classic complication of EVAR. Kidney injury comes from contrast. The parathyroid cutoffs follow older criteria. The 2022 workshop uses calcium 1 mg/dL above normal, eGFR below 60, and urine calcium above 250 mg in women and 300 mg in men."},
    {"t":"case","label":"Why?","prompt":"Why does an elderly patient with new atrial fibrillation need a TSH?","answer":"Tremor, heat and weight loss may be missing, which is called apathetic hyperthyroidism. The heart is the only organ that complains, and treating the thyroid can restore the rhythm."}
  ]},
  { id:"m24-s8", title:"VIII. Palliation, Ethics and Goals", blocks:[
    {"t":"key","label":"Palliative surgery","items":["Surgery to **relieve symptoms and improve quality of life**, with little effect on survival. Not curative. Choose what gives **the most benefit with the least invasion**, and does not bring new symptoms."]},
    {"t":"table","title":"Examples","head":["Procedure","For"],"rows":[["**Pleurodesis**","Pleural fluid. An **irritant** through a chest tube sticks the pleura. Painful, but less invasive"],["**Biliary stent**","Unresectable **cholangiocarcinoma**"],["**Gastrostomy or jejunostomy tube**","Unresectable **gastric or esophageal** cancer. The jejunal tube **bypasses** a blocked stomach"]],"widths":[36,64],"pad":"snug","caption":"Dry the chest, drain the bile, feed the gut."},
    {"t":"figure","slot":"m24-f7","label":"Figure No. 7","caption":"Tube jejunostomy.","describes":"The feeding tube leaves the left abdomen."},
    {"t":"key","label":"Futility","items":["A treatment is **futile** when it is highly unlikely to give meaningful survival."]},
    {"t":"key","label":"Autonomy","items":["The patient's choice comes first, over relatives, spouse and doctor, if **GCS 15, oriented and aware**."]},
    {"t":"key","label":"DNR (do not resuscitate)","items":["**Temporarily suspended in the operating room.**"]},
    {"t":"list","ord":true,"items":["**Timely diagnosis**, without **ageism**.","**Careful assessment** of the changes of aging.","**Longer life without loss** of quality and independence.","**Palliation** when cure is not possible."]},
    {"t":"note","label":"AI suggests","text":"Current ASA and ACS statements advise against automatic suspension of a DNR order. The team should review it with the patient before surgery, called required reconsideration. For this exam, follow the lecture."},
    {"t":"case","label":"Why?","prompt":"What if the patient cannot decide?","answer":"Follow an advance directive if there is one. If none, the next of kin decides by what the patient would have wanted, not by what the family wants."}
  ]},
  { id:"m24-s9", title:"IX. Final Review", blocks:[
    {"t":"key","label":"Must remember","items":["Physiologic age predicts, not birthday","One third lack fever, leukocytosis or peritonitis","Emergency mortality is 3 to 4 times elective","Biliary disease is the top reason for surgery","Frailty: weight, exhaustion, activity, walk, grip","Delirium is acute and fluctuating","Loss above 10 percent and albumin below 2.5: feed 7 to 10 days","Dialysis 6 years, transplant 10","Lung cancer: 9, 18, 31 months","No tachycardia does not exclude shock","EVAR enters by the femoral artery","The patient decides if GCS 15"]}
  ]}
  ],
  summary: [
    "## I. General Considerations",
    "Senescence → 70, Filipinos 60s",
    "1/3 no fever, 1/3 no WBC rise, 1/3 no peritonitis",
    "## II. Geriatric Syndromes, Frailty and Delirium",
    "Mobile before → operate",
    "Delirium → 1/3 of admitted ≥70",
    "## III. Preoperative Assessment",
    "Albumin <2.5 + >10% loss → feed first",
    "Prefer regional anesthesia",
    "## IV. Heart Valves and Kidney Transplant",
    "Calcific aortic stenosis → top valve",
    "6 vs 10 years",
    "## V. Cancer in the Elderly",
    "Tamoxifen → 5 years",
    "Mammogram if ≥4 years to live",
    "Over 80 → avoid stoma",
    "## VI. Trauma",
    "Beta blocker hides shock",
    "Hip → DVT, pneumonia, PE",
    "## VII. Minimally Invasive and Endocrine Surgery",
    "EVAR → kidney, endoleak",
    "Thyroid → atrial fibrillation",
    "Parathyroid → like dementia",
    "## VIII. Palliation, Ethics and Goals",
    "Pleurodesis → irritant",
    "DNR suspended in the OR",
    "## Commonly confused",
    "Delirium acute vs dementia slow",
    "Physiologic vs chronologic age",
    "Palliative vs curative"
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
    {"q":"What best predicts surgical outcome in the elderly?","lvl":1,"opts":["Chronologic age counted from the birth date","Sex","Physiologic age","Height"],"a":2,"r":"The state of the **organs**. (Sec. I)","w":["Less important.","No.","","No."]},
    {"q":"What is the most common reason for surgery in the elderly?","lvl":1,"opts":["Acute appendicitis with perforation","Biliary tract disease","Hernia","Breast cancer"],"a":1,"r":"It often presents atypically. (Sec. I)","w":["Less common.","","Less common.","Less common."]},
    {"q":"How does emergency surgery compare with elective?","lvl":1,"opts":["The same mortality when done by experts","Half","20 times","3–4 times the mortality"],"a":3,"r":"So do not **delay** elective cases. (Sec. I)","w":["No.","Reverse.","Too high.",""]},
    {"q":"What causes more than half of postoperative deaths in the elderly?","lvl":1,"opts":["Impaired cardiac function","Wound infection at the incision site","Bleeding","Delirium"],"a":0,"r":"Watch the **volume**. (Sec. I)","w":["","Less.","Less.","Less."]},
    {"q":"Which is NOT a frailty criterion?","lvl":1,"opts":["Unplanned loss of body weight","Weak grip","Memory loss","Slow walk"],"a":2,"r":"The five are **physical**. (Sec. II)","w":["Criterion.","Criterion.","","Criterion."]},
    {"q":"Which feature marks delirium?","lvl":1,"opts":["Slow decline over a period of years","Acute, fluctuating course","Normal attention","Permanent state"],"a":1,"r":"**Attention** is lost. (Sec. II)","w":["Dementia.","","Lost early.","Often reversible."]},
    {"q":"What do you ask before hip surgery in an elderly patient?","lvl":1,"opts":["The number of children at home","Blood type only","Favorite food","Mobility before the fall"],"a":3,"r":"If **mobile**, operate. (Sec. II)","w":["Not decisive.","Routine.","No.",""]},
    {"q":"Which patient needs 7–10 days of feeding before surgery?","lvl":1,"opts":["Lost 12%, albumin 2.2 g/dL","Lost 3% of weight, albumin 3.8 g/dL","Lost 5%, albumin 3.6","No loss, albumin 4"],"a":0,"r":"**Both** cutoffs are met. (Sec. III)","w":["","Normal.","Mild.","Normal."]},
    {"q":"Which anesthesia is preferred when possible?","lvl":1,"opts":["General with tracheal intubation","None","Regional","Heavy sedation"],"a":2,"r":"The heart has little **reserve**. (Sec. III)","w":["Strains the heart.","No.","","Airway risk."]},
    {"q":"What is the most common valve disease in the elderly?","lvl":1,"opts":["Rheumatic mitral stenosis from childhood","Tricuspid regurgitation","Pulmonic stenosis","Calcific aortic stenosis"],"a":3,"r":"**Calcium** builds up. (Sec. IV)","w":["Younger.","Less.","Congenital.",""]},
    {"q":"What is the projected life span after kidney transplant?","lvl":1,"opts":["10 years","6 years, the same as with dialysis","2 years","25 years"],"a":0,"r":"**Four** more than dialysis. (Sec. IV)","w":["","Dialysis.","Too short.","Too long."]},
    {"q":"When may screening mammography continue in the elderly?","lvl":1,"opts":["Only until the age of 65 years, then it always stops","Life expectancy of 4 years or more","Never after 50","Only with a mass"],"a":1,"r":"There is **no upper age limit**. (Sec. V)","w":["No limit.","","Wrong.","Not screening."]},
    {"q":"What survival follows successful lung cancer resection?","lvl":1,"opts":["31 months","18 months, as with chemotherapy","9 months","6 months"],"a":0,"r":"9, 18, 31. (Sec. V)","w":["","Palliative.","Untreated.","Too short."]},
    {"q":"Which sign may be missing in elderly shock?","lvl":1,"opts":["Low blood pressure late in the course","Tachycardia","Cold skin","Low urine"],"a":1,"r":"**Beta blockers** hide it. (Sec. VI)","w":["Present.","","Present.","Present."]},
    {"q":"How does EVAR reach the aorta?","lvl":1,"opts":["Midline incision through the abdomen","Jugular vein","Femoral artery","Trachea"],"a":2,"r":"A **stent graft**. (Sec. VII)","w":["Open.","Vein.","","No."]},
    {"q":"A painful, fast-growing neck mass with stridor suggests what?","lvl":1,"opts":["Papillary cancer, slow to spread","Colloid goiter","Lipoma","Anaplastic cancer"],"a":3,"r":"The worst thyroid cancer. (Sec. VII)","w":["Slow.","Slow.","Painless.",""]},
    {"q":"Which is palliative?","lvl":1,"opts":["Resection of an early colon cancer with clear margins","Appendectomy","Hernia repair","Stent for unresectable cholangiocarcinoma"],"a":3,"r":"It relieves jaundice. (Sec. VIII)","w":["Curative.","Curative.","Curative.",""]}
  ]},
  { key:"cases", label:"Case-based", items:[
    {"q":"A 78-year-old has vague abdominal pain, no fever, normal WBC. Ultrasound shows a thick gallbladder with stones. Interpretation?","lvl":3,"opts":["No infection, since the WBC and the temperature are both normal","Acute cholecystitis can look like this","Gastritis","Send home"],"a":1,"r":"**Atypical** presentation. (Sec. I)","w":["One third lack each.","","Gallbladder is thick.","Dangerous."]},
    {"q":"An 82-year-old, GCS 15, wants colon surgery. The children refuse. What do you do?","lvl":3,"opts":["Operate as the patient wishes","Follow the children, since they will pay","Ask the court","Cancel"],"a":0,"r":"**Autonomy** comes first. (Sec. VIII)","w":["","Autonomy.","Not needed.","Ignores the patient."]},
    {"q":"After a fall, a man of 76 on metoprolol has BP 85/50 and pulse 72. What is likely?","lvl":3,"opts":["Vasovagal reaction, as the pulse is normal","Normal for age","Hemorrhagic shock","Anxiety"],"a":2,"r":"**Beta blocker** hides the pulse. (Sec. VI)","w":["Drug effect.","No.","","BP is low."]},
    {"q":"An 80-year-old is seen for memory loss. Calcium is high and bone density low. What may help?","lvl":3,"opts":["Parathyroidectomy","Lifelong care for untreatable dementia","Thyroidectomy","Calcium tablets"],"a":0,"r":"It can mimic dementia. (Sec. VII)","w":["","Treatable cause.","Wrong gland.","Worse."]},
    {"q":"A woman of 84 has an ulcerated breast cancer with axillary nodes and bleeds daily. What is the aim of surgery?","lvl":3,"opts":["Cure by removing all axillary nodes","Diagnosis only","Cosmetic repair","Relief of symptoms"],"a":3,"r":"**Mastectomy** only. (Sec. V)","w":["Too late.","Known.","No.",""]}
  ]},
  { key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {"q":"A man falls from 70 to 61 kg. What is the percent weight loss, and does it pass the cutoff?","lvl":4,"opts":["9%, no, since it is below ten","13%, yes","15%, yes","6%, no"],"a":1,"r":"Pattern: set up the formula. 9 ÷ 70, by the first weight. (Sec. III)","w":["Used kg as percent.","","Divided by 61.","Wrong."]},
    {"q":"All describe elderly appendicitis EXCEPT:","lvl":4,"opts":["Normal WBC count in one third","No peritonitis in one third","High fever in every case","Late diagnosis"],"a":2,"r":"Pattern: absolute word. **One third** have no fever. (Sec. I)","w":["True.","True.","","True."]},
    {"q":"Which is true but does NOT explain why the elderly reject a graft less?","lvl":4,"opts":["The immune response weakens with age","T cells answer less","Cytokines are lower","Dialysis patients live 6 years"],"a":3,"r":"Pattern: true, but answers another question. **Survival**, not rejection. (Sec. IV)","w":["Explains.","Explains.","Explains.",""]},
    {"q":"Which pair is wrong?","lvl":3,"opts":["Papillary, late referral, recurrence","Hyperthyroidism, atrial fibrillation","Follicular cancer, risk falls with age","Anaplastic, airway block"],"a":2,"r":"Pattern: reversed direction. Risk **rises 2.2 times** per 20 years. (Sec. VII)","w":["Correct.","Correct.","","Correct."]}
  ]}
  ],
  match: [
    {"id":"m24-match1","title":"Number to meaning","left":"Number","right":"Meaning","pairs":[["70","Start of senescence"],["One third","No fever"],["2.5 g/dL","Feed first"],["31 months","Resected lung cancer"],["400 mg","Urine calcium"]]},
    {"id":"m24-match2","title":"Palliative procedure to disease","left":"Procedure","right":"Disease","pairs":[["Pleurodesis","Pleural effusion"],["Biliary stent","Cholangiocarcinoma"],["Jejunostomy tube","Blocked stomach"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"SURG20|m24", value:{title:"M24 · Surgery in the Elderly", tables:[
  {"title":"Delirium and dementia","head":["Item","Delirium","Dementia"],"rows":[["Onset","Acute","Slow"],["Course","Fluctuates","Declines"]]},
  {"title":"Survival figures","head":["Situation","Survival"],"rows":[["Dialysis","6 years"],["Transplant","10 years"],["Lung cancer untreated","9 months"],["Palliative","18 months"],["Resected","31 months"]]},
  {"title":"Thyroid cancers in the elderly","head":["Type","Behavior"],"rows":[["Papillary","Slow, may recur"],["Follicular","2.2 times risk per 20 years"],["Anaplastic","Fast, painful"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
