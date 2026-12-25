// SURG20 M23 Pelvic Viscera
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "SURG20", module:
{ id:"m23", short:"M23 · Pelvic Viscera",
  meta:"Module 23 · Dr. Jodell Coates · October 1, 2026", look:"vivid",
  sections: [
  { id:"m23-s1", title:"I. Blunt Pelvic Trauma", blocks:[
    {"t":"note","label":"Source note","text":"From the discussion of Dr. Jodell Coates, with notes from Batch 2028 tagged as Old Transes. Table No. 5 of the trans holds the wrong cancer: see Section V."},
    {"t":"prose","text":"The pelvis is a **bony ring**. Breaking it needs **high energy**, and the danger is **bleeding into the retroperitoneum**, a space that can hold several liters."},
    {"t":"flow","label":"Diagram 1","title":"How an open ring kills","nodes":[{"t":"High-energy force"},{"t":"Ring opens","sub":"Bone displaced by more than 0.5 cm"},{"t":"Pelvic veins shear"},{"t":"Retroperitoneum fills","sub":"Volume grows, no tamponade"},{"t":"Shock"}],"style":"line"},
    {"t":"key","label":"First step","items":["**Stabilize the ring.** This **shrinks the space**, so the blood presses on the vessels and slows itself."]},
    {"t":"table","title":"Ways to close the pelvis","head":["Device","Notes"],"rows":[["**Wide sheet or blanket**","**Most cost-effective**, always at hand {OT}"],["**Pelvic binder**","Fast, for early hemorrhage"],["**External fixator**","**Metal rods** fixed in the bone and adjusted {OT}"]],"widths":[36,64],"pad":"snug","caption":"Sheet, binder, rods."},
    {"t":"figrow","figs":[{"slot":"m23-f1","label":"Figure No. 1","caption":"External fixator.","describes":"Rods outside hold the iliac bones."},{"slot":"m23-f1b","label":"Figure No. 1, second picture","caption":"Pelvic binder and wide sheet.","describes":"Binders on the left, a sheet tied around the pelvis on the right."}]},
    {"t":"table","title":"Arterial vs venous bleeding","head":["Feature","Arterial","Venous"],"rows":[["Treatment (key)","**Embolization**","**Retroperitoneal packing** with laparotomy pads"],["Share","Fewer cases","**Most cases**, with bone bleeding"]]},
    {"t":"note","label":"AI suggests","text":"The trans says chemoembolization. That treats liver tumors. For a bleeding pelvic artery the procedure is angioembolization, with coils or gel and no drug. Binders belong over the greater trochanters, not the iliac crests."},
    {"t":"case","label":"Why?","prompt":"Why not open the abdomen first in a pelvic fracture?","answer":"The peritoneum helps hold the hematoma. Opening it releases the pressure and the veins bleed freely. Pack from in front of the peritoneum, or embolize, unless the FAST shows blood inside the abdomen."}
  ]},
  { id:"m23-s2", title:"II. Penetrating Pelvic Trauma", blocks:[
    {"t":"key","label":"Primary survey","items":["ATLS order: exsanguinating hemorrhage first, then Airway, Breathing, Circulation, Disability, Exposure."]},
    {"t":"list","items":["**Tests**: chest and abdominal X-ray, **FAST** (focused abdominal sonography in trauma), **CT with contrast if stable**, diagnostic laparoscopy."]},
    {"t":"table","title":"Stable vs unstable","head":["Feature","Unstable","Stable"],"rows":[["Signs (key)","**Hypotension, tachycardia**","Normal"],["Action","**Urgent laparotomy**","**CT with contrast**"]]},
    {"t":"key","label":"When surgery can be avoided","items":["**All three**: stable, minimal or no tenderness, no neurologic deficit."]},
    {"t":"table","title":"Vessel injuries","head":["Vessel","Treatment"],"rows":[["**Common and external iliac artery**","**Repair**, as the leg depends on them"],["**Hypogastric (internal iliac) artery**","**Ligate**"],["**Pelvic veins**","**Ligate**"],["All","**Proximal and distal control** first"]],"widths":[46,54],"pad":"snug","caption":"Repair what feeds the leg, tie the rest."},
    {"t":"list","items":["With heavy **fecal contamination**, bypass can be **staged**: control now, definitive bypass later."]},
    {"t":"case","label":"Why?","prompt":"Why can the internal iliac artery be tied safely?","answer":"It has rich connections with the other side and with the lumbar, sacral and rectal arteries. The external iliac is nearly the only supply of the leg, so tying it risks amputation."}
  ]},
  { id:"m23-s3", title:"III. Rectal Injuries", blocks:[
    {"t":"list","items":["The **rectum** is 12–15 cm, a **fecal reservoir**, part **intraperitoneal** and part **extraperitoneal**.","**Digital rectal exam** makes the diagnosis: look for blood.","**Proctosigmoidoscopy**, 25 cm, sees the injury and can be done in the clinic.","**CT scan** is ideal in a **stable** patient."]},
    {"t":"table","title":"Table No. 1 · AAST rectal injury grading","head":["Grade","Type","Description"],"rows":[["1","Hematoma","Contusion **without devascularization**"],["","Laceration","**Partial thickness**, no perforation"],["2","Laceration","**<50%** of circumference"],["3","Laceration","**>50%** of circumference"],["4","Laceration","**Full thickness with extension into the perineum**"],["5","Vascular","**Devascularized** segment"]],"widths":[14,24,62],"pad":"snug","align":["center","left","left"],"caption":"Bruise, less than half, more than half, perineum, dead."},
    {"t":"table","title":"Management by location","head":["Location","Treatment"],"rows":[["**Intraperitoneal**","**Primary repair**"],["**Extraperitoneal, upper two thirds**","Primary repair or resection, **with or without** proximal diversion"],["**Lower third, reachable**","Primary repair **with** proximal diversion"],["**Lower third, not reachable**","**Proximal diversion + presacral drainage**"]],"widths":[42,58],"pad":"snug","caption":"The deeper and harder to reach, the more you divert."},
    {"t":"figure","slot":"m23-f2","label":"Figure No. 2","caption":"Flowchart for penetrating rectal injury.","describes":"The same four routes by location."},
    {"t":"table","title":"Diversion vs presacral drainage","head":["Feature","Proximal diversion","Presacral drainage"],"rows":[["What (key)","**Colostomy** above the injury","Cut **between anus and coccyx** into the space behind the rectum"],["Aim","**Keep stool away** so it heals","Let pus out, **prevent abscess and sepsis**"]]},
    {"t":"note","label":"AI suggests","text":"The trans prints peritoneum for grade 4. The AAST scale says perineum. Presacral drainage is no longer routine: the 2016 EAST guideline advises against it for most extraperitoneal injuries, while still advising diversion. Know it for this exam."},
    {"t":"case","label":"Why?","prompt":"Why does the upper rectum heal better after simple repair?","answer":"It is covered by peritoneum, which seals a suture line within hours, and it can be reached and tested. The lower rectum has no such cover and lies in tight, dirty fat."}
  ]},
  { id:"m23-s4", title:"IV. Urologic Complications of Pelvic Fractures", blocks:[
    {"t":"table","title":"Bladder vs urethral injury","head":["Feature","Bladder","Urethra"],"rows":[["Best test (key)","**CT cystogram**","**Retrograde urethrogram** (male)"],["Signs","Leak of contrast from the round bladder","Blood at the meatus, high-riding prostate, cannot void, full bladder"],["Foley catheter","**Yes**, 10–14 days","**Contraindicated**"],["Treatment","Repair or drainage","**Endoscopic realignment**, catheter drainage"]]},
    {"t":"table","title":"Bladder rupture","head":["Type","Treatment"],"rows":[["**Intraperitoneal**","**Surgery**: 2 layers, **absorbable** sutures"],["**Extraperitoneal**","**Foley catheter** alone in most. Repair if surgery is done anyway"]],"widths":[36,64],"pad":"snug","caption":"Inside opens, outside drains."},
    {"t":"list","ord":true,"items":["Repair, then Foley for 10–14 days.","**Repeat cystogram** before removal.","Leak still there: keep the catheter **1–2 more weeks**."]},
    {"t":"list","items":["If a catheter was already passed in a urethral injury, **do not remove it**.","**Bladder and urethra both injured: suprapubic catheter.**","**Urethrogram**: dye into the penile urethra, then X-ray. The leak marks the injury {OT}."]},
    {"t":"key","label":"Late complications","items":["Stricture, fistula, incontinence, chronic pelvic pain, sexual dysfunction."]},
    {"t":"note","label":"AI explains","text":"The trans lists extraperitoneal rupture without its own treatment. Standard texts manage it with a catheter alone, unless the bladder neck, rectum or vagina is also injured or bone lies in the bladder."},
    {"t":"case","label":"Why?","prompt":"Why must an intraperitoneal rupture be repaired?","answer":"The dome tears, where urine pours over the bowel. It is absorbed, so creatinine and potassium rise, and peritonitis follows. Outside the peritoneum, pelvic fat contains the leak."}
  ]},
  { id:"m23-s5", title:"V. Rectal Carcinoma: Workup and Staging", blocks:[
    {"t":"list","items":["Change in stool habit, blood in the stool, incontinence of stool or gas, family history. Exam: abdomen and **digital rectal exam**."]},
    {"t":"table","title":"Tests","head":["Test","Use"],"rows":[["**Colonoscopy, proctosigmoidoscopy**","See and biopsy"],["**Pelvic MRI, endorectal ultrasound**","**T and N stage**, resectability"],["**CT of abdomen and pelvis**","**Metastasis** (liver, bladder, GI tract), perforation, obstruction"],["**PET-CT**","Distant metastasis, first staging"]],"widths":[42,58],"pad":"snug","caption":"MRI for local, CT for distant."},
    {"t":"figure","slot":"m23-f3","label":"Figure No. 3","caption":"Colonoscopy of a colorectal cancer patient.","describes":"A mass grows into the lumen."},
    {"t":"key","label":"Staging","items":["Treatment depends entirely on the stage at diagnosis. AJCC TNM: Tumor, Node, Metastasis."]},
    {"t":"table","title":"Table No. 2 · Tumor (T)","head":["T","Depth"],"rows":[["TX, T0","Cannot be assessed, no tumor"],["**Tis**","Intraepithelial or **lamina propria**"],["**T1**","**Submucosa**"],["**T2**","**Muscularis propria**"],["**T3**","**Through** it into pericolorectal tissue"],["**T4a**","Surface of the **visceral peritoneum**"],["**T4b**","**Other organs**"]],"widths":[20,80],"pad":"snug","align":["center","left"],"caption":"One layer deeper with each number."},
    {"t":"table","title":"Table No. 3 · Nodes (N)","head":["N","Regional nodes"],"rows":[["NX, N0","Cannot be assessed, none"],["**N1a**","1"],["**N1b**","2–3"],["**N1c**","**Tumor deposits** in fat, no nodes"],["**N2a**","4–6"],["**N2b**","**≥7**"]],"widths":[20,80],"pad":"snug","align":["center","left"],"caption":"N1 is up to 3, N2 starts at 4."},
    {"t":"table","title":"Table No. 4 · Metastasis (M)","head":["M","Spread"],"rows":[["**M0**","None"],["**M1a**","**One** organ or site (liver, lung, ovary, distant node)"],["**M1b**","**More than one** organ, or the peritoneum"]],"widths":[20,80],"pad":"snug","align":["center","left"],"caption":"In the 8th edition the peritoneum alone is M1c."},
    {"t":"table","title":"Rectal cancer stage groups, AJCC 8th edition","head":["Stage","TNM"],"rows":[["0","Tis N0 M0"],["**I**","**T1–T2** N0 M0"],["**II**","**T3–T4** N0 M0"],["**III**","Any T, **N1–N2**, M0"],["**IV**","Any T, any N, **M1**"]],"widths":[20,80],"pad":"snug","align":["center","left"],"caption":"Wall, through the wall, nodes, distant."},
    {"t":"note","label":"AI suggests","text":"Table No. 5 of the trans, titled Rectal Staging, uses age 45 and 55 as cutoffs. That is the staging of differentiated and medullary thyroid cancer, since age plays no part in rectal cancer. The correct groups are typed here in its place."},
    {"t":"case","label":"Why?","prompt":"Why is Tis not yet able to spread in the colon and rectum?","answer":"The lamina propria of the large bowel has almost no lymphatics. They begin at the submucosa, so T1 is the first stage with a risk of nodes."}
  ]},
  { id:"m23-s6", title:"VI. Rectal Carcinoma: Treatment by Stage", blocks:[
    {"t":"table","title":"Treatment by stage","head":["Stage","Treatment"],"rows":[["**Tis, T1N0**","**Local excision** with clear margins. Nodes are not removed"],["**T2N0**","**Radical resection with total mesorectal excision (TME)**. Adjuvant chemotherapy and radiotherapy if final stage is higher"],["**T3–T4 or N1–N2**","**Neoadjuvant** chemotherapy with or without radiotherapy, then **TME**"],["**M1**","**Team decision**. Chemotherapy, then resect primary and metastasis, then radiotherapy. Or surgery first if both are limited"]],"widths":[26,74],"pad":"snug","caption":"Scoop, resect, shrink then resect, chemotherapy."},
    {"t":"key","label":"Total mesorectal excision (TME)","items":["Removal of the rectum **with its fatty envelope** in one piece. The envelope holds the **nodes**."]},
    {"t":"key","label":"Neoadjuvant","items":["Treatment **before** surgery. It **downstages** a bulky tumor, makes it resectable and may **save the sphincter**. Adjuvant means after."]},
    {"t":"table","title":"Criteria for local excision","head":["Group","Criteria"],"rows":[["**Tumor**","**<3 cm**, less than one third of the circumference, **mobile**, near the anal verge"],["**Imaging**","**T1N0** on MRI or endorectal ultrasound (ERUS)"],["**Histology**","**Well or moderately differentiated**, **no** lymphovascular or perineural invasion, **no** mucinous or signet ring cells, T1 on final report"]],"widths":[24,76],"pad":"snug","caption":"Small, mobile, early, tame."},
    {"t":"note","label":"AI suggests","text":"The trans gives 15 cm from the anal verge, which is the whole rectum. The usual limit for transanal excision is 8 cm. Scopes for transanal microsurgery can go higher. The trans gives chemoradiation to all T2N0 cases, while guidelines give it only when the final report shows T3 or nodes."},
    {"t":"case","label":"Why?","prompt":"Why is chemoradiation given before and not after surgery?","answer":"The tumor still has its blood supply, and oxygen makes radiation work. The small bowel has not yet fallen into the pelvis, so it is spared. Local recurrence is lower."}
  ]},
  { id:"m23-s7", title:"VII. Rectal Prolapse", blocks:[
    {"t":"key","label":"Rectal prolapse","items":["**All layers** of the rectum slide out through the anus. **Circular folds** are seen."]},
    {"t":"table","title":"Two theories","head":["Theory","Mechanism"],"rows":[["**Moschcowitz**","**Sliding hernia** through a defect in the pelvic fascia"],["**Broden and Snellman**","**Circumferential intussusception** of the rectum"]],"widths":[38,62],"pad":"snug","caption":"Hernia or telescope."},
    {"t":"figure","slot":"m23-f4","label":"Figure No. 4","caption":"Rectal prolapse.","describes":"Red, full-thickness rectum outside the anus."},
    {"t":"list","items":["90% are women, over 50, with **many vaginal deliveries**.","**Risks**: deep pouch of Douglas, lax pelvic floor, weak sphincters, **pudendal neuropathy**, rectum **not fixed** to the sacrum.","**Symptoms**: tissue outside the anus, bleeding, **mucus**."]},
    {"t":"key","label":"Diagnosis","items":["History and exam. Best: let the patient sit on a commode and bear down. Also colonoscopy, MRI, barium enema."]},
    {"t":"table","title":"Prolapse vs prolapsed hemorrhoids","head":["Feature","Rectal prolapse","Hemorrhoids"],"rows":[["Folds (key)","**Circular**","**Radial**, separate lumps"],["Layers","All","Mucosa and vessels"]]},
    {"t":"list","items":["Stool softeners or bulk only relieve symptoms. **Surgery** is the treatment."]},
    {"t":"key","label":"Goals of surgery","items":["**Narrow** the anus, **close** the pouch of Douglas, **restore** the pelvic floor, **remove** extra rectosigmoid and **fix** the rectum to the sacrum."]},
    {"t":"case","label":"Why?","prompt":"Why is sugar put on a swollen prolapse before pushing it back?","answer":"Sugar draws water out of the edematous wall by osmosis. Once smaller, the rectum can be returned without tearing."}
  ]},
  { id:"m23-s8", title:"VIII. Final Review", blocks:[
    {"t":"key","label":"Must remember","items":["Stabilize the pelvic ring first, a sheet is the cheapest way","Artery is embolized, vein is packed","Repair the common and external iliac, ligate the hypogastric","AAST: under 50 percent is 2, over 50 percent is 3, dead segment is 5","Unreachable lower third: divert and drain","Blood at the meatus: no Foley, do a urethrogram","CT cystogram for the bladder","T1 submucosa, T2 muscle, T3 through, T4 beyond","N1 is 1 to 3 nodes, N2 is 4 or more","Local excision: under 3 cm, under one third, mobile, T1N0","Prolapse has circular folds"]}
  ]}
  ],
  summary: [
    "## I. Blunt Pelvic Trauma",
    "Close the ring → less space",
    "Artery → embolize. Vein → pack",
    "## II. Penetrating Pelvic Trauma",
    "Unstable → laparotomy",
    "External iliac → repair. Hypogastric → ligate",
    "## III. Rectal Injuries",
    "Intraperitoneal → primary repair",
    "Lower third not reachable → divert + drain",
    "## IV. Urologic Complications of Pelvic Fractures",
    "Bladder → CT cystogram",
    "Urethra → urethrogram, no Foley",
    "Both injured → suprapubic",
    "## V. Rectal Carcinoma: Workup and Staging",
    "I wall, II through, III nodes, IV distant",
    "N1a 1, N1b 2–3, N2a 4–6, N2b ≥7",
    "## VI. Rectal Carcinoma: Treatment by Stage",
    "T1 → local excision. T2 → TME",
    "T3–T4 or nodes → neoadjuvant",
    "## VII. Rectal Prolapse",
    "Moschcowitz hernia, Broden intussusception",
    "Commode + bear down",
    "## Commonly confused",
    "Perineum grade 4 vs peritoneum",
    "Neoadjuvant before vs adjuvant after",
    "Prolapse circular vs hemorrhoid radial"
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
    {"q":"What is the most cost-effective way to stabilize the pelvis early?","lvl":1,"opts":["Wide sheet","External fixator placed in the operating room","Internal plate","Leg traction"],"a":0,"r":"A **blanket** also works. (Sec. I)","w":["","Costly.","Later.","Does not close the ring."]},
    {"q":"How does closing the pelvic ring stop bleeding?","lvl":1,"opts":["Raises the platelet count in the clot","Reduces retroperitoneal volume","Opens the peritoneum","Narrows the aorta"],"a":1,"r":"Blood then **presses** on the vessels. (Sec. I)","w":["No effect.","","No.","No."]},
    {"q":"Which treatment suits arterial pelvic bleeding?","lvl":1,"opts":["Packing with laparotomy pads alone","Observation","Embolization","Ligating the aorta"],"a":2,"r":"**Packing** is for veins. (Sec. I)","w":["Venous.","Unsafe.","","No."]},
    {"q":"Which vessel is ligated and not repaired?","lvl":1,"opts":["External iliac artery on the right","Common iliac artery","Common femoral artery","Hypogastric artery"],"a":3,"r":"It has rich collaterals. (Sec. II)","w":["Repair.","Repair.","Repair.",""]},
    {"q":"Which is NOT needed for non-operative care of penetrating trauma?","lvl":1,"opts":["Negative chest X-ray","Hemodynamic stability on arrival","Minimal tenderness","No neurologic deficit"],"a":0,"r":"The list has **three**. (Sec. II)","w":["","Needed.","Needed.","Needed."]},
    {"q":"A rectal tear of 30% of the circumference is which AAST grade?","lvl":1,"opts":["1, since the wall is only bruised","3","5","2"],"a":3,"r":"Below 50%. (Sec. III)","w":["No tear.","Above 50%.","Devascularized.",""]},
    {"q":"An intraperitoneal rectal injury is treated how?","lvl":1,"opts":["Presacral drainage without any repair","Primary repair","Foley catheter","Observation"],"a":1,"r":"**Peritoneum** helps it heal. (Sec. III)","w":["Lower third.","","Bladder.","Peritonitis."]},
    {"q":"What does proximal diversion do?","lvl":1,"opts":["Removes pus from behind the rectum","Widens the anus","Keeps stool away","Repairs the tear"],"a":2,"r":"A **colostomy**. (Sec. III)","w":["Drainage.","No.","","No."]},
    {"q":"What is the best test for blunt bladder injury?","lvl":1,"opts":["Retrograde urethrogram before a Foley","FAST","CT cystogram","Cystoscopy"],"a":2,"r":"Look for extravasation. (Sec. IV)","w":["Urethra.","Free fluid only.","","Not first."]},
    {"q":"Blood at the meatus after a pelvic fracture. What must NOT be done?","lvl":1,"opts":["Retrograde urethrogram with contrast","Rectal exam","Suprapubic catheter","Insert a Foley catheter"],"a":3,"r":"May complete the tear. (Sec. IV)","w":["Correct test.","Checks prostate.","Allowed.",""]},
    {"q":"How long does the catheter stay after bladder repair?","lvl":1,"opts":["24 hours, until the patient can walk","10–14 days","3 days","3 months"],"a":1,"r":"Then repeat the **cystogram**. (Sec. IV)","w":["Too short.","","Too short.","Too long."]},
    {"q":"Rectal tumor in the muscularis propria is which T?","lvl":1,"opts":["T2","T1, limited to the submucosa","T3","T4a"],"a":0,"r":"One **layer** per number. (Sec. V)","w":["","Shallower.","Through it.","Peritoneal surface."]},
    {"q":"Five positive nodes are which N?","lvl":1,"opts":["N1b, for two or three nodes","N1c","N2b","N2a"],"a":3,"r":"4–6 nodes. (Sec. V)","w":["Fewer.","Deposits.","Seven or more.",""]},
    {"q":"T3 N0 M0 rectal cancer is which stage?","lvl":1,"opts":["II","I, since the nodes are negative","III","IV"],"a":0,"r":"**Through** the wall. (Sec. V)","w":["","T1–T2.","Needs nodes.","Needs M1."]},
    {"q":"What is the treatment of T1N0 rectal cancer with good features?","lvl":1,"opts":["Total mesorectal excision with chemoradiation","Local excision","Chemotherapy only","Colostomy only"],"a":1,"r":"Margins must be **clear**. (Sec. VI)","w":["T3 or nodes.","","M1.","No."]},
    {"q":"Which rules out local excision?","lvl":1,"opts":["Tumor of 2 cm that moves freely","Moderate differentiation","Signet ring cells","One quarter of circumference"],"a":2,"r":"A sign of aggressive tumor. (Sec. VI)","w":["Allowed.","Allowed.","","Allowed."]},
    {"q":"What theory calls prolapse a sliding hernia?","lvl":1,"opts":["Broden and Snellman, seen on defecography","Hinchey","Goodsall","Moschcowitz"],"a":3,"r":"A defect in the **pelvic fascia**. (Sec. VII)","w":["Intussusception.","Diverticulitis.","Fistula.",""]},
    {"q":"How is the degree of prolapse best shown?","lvl":1,"opts":["Lying flat and still for an X-ray","Bearing down on a commode","Blood test","Chest CT"],"a":1,"r":"It copies defecation. (Sec. VII)","w":["Hides it.","","No.","No."]}
  ]},
  { key:"cases", label:"Case-based", items:[
    {"q":"A driver has an open pelvis, BP 80/50, and a negative FAST. After fluids, what is the first control step?","lvl":3,"opts":["Pelvic binder","Midline laparotomy to find the bleeding","Foley catheter","MRI"],"a":0,"r":"Close the ring. (Sec. I)","w":["","FAST is negative.","Not bleeding control.","Unstable."]},
    {"q":"A stab wound tears the rectum 4 cm from the anus. The tear cannot be reached. What is done?","lvl":3,"opts":["Primary repair alone through the abdomen","Foley drainage","Colostomy and presacral drain","Antibiotics only"],"a":2,"r":"**Lower third, not reachable**. (Sec. III)","w":["Cannot reach.","Bladder.","","Sepsis."]},
    {"q":"A man with a pelvic fracture cannot void. The prostate is high. What is the next test?","lvl":3,"opts":["CT cystogram through a Foley catheter","Colonoscopy","PSA level","Retrograde urethrogram"],"a":3,"r":"**High-riding prostate**. (Sec. IV)","w":["No Foley yet.","Wrong organ.","Not trauma.",""]},
    {"q":"MRI shows a 5 cm fixed rectal tumor through the wall with 2 nodes, liver clear. First treatment?","lvl":3,"opts":["Neoadjuvant chemoradiation","Transanal local excision with margins","Palliative care","TME alone"],"a":0,"r":"Stage III, then TME. (Sec. VI)","w":["","Too deep.","Curable.","High recurrence."]},
    {"q":"A woman of 68 with 7 births has red tissue at the anus with circular folds. Diagnosis?","lvl":3,"opts":["Prolapsed internal hemorrhoids, grade 4","Rectal prolapse","Anal cancer","Skin tag"],"a":1,"r":"**Circular folds** mean all layers. (Sec. VII)","w":["Radial folds.","","Irregular mass.","Small."]}
  ]},
  { key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {"q":"T2 N1 M0 changes to T2 N0 M0. What happens to the stage?","lvl":4,"opts":["III to II, as nodes always take one stage","II to I","III to I","No change"],"a":2,"r":"Pattern: swap one letter. Without nodes, **T2** is stage I. (Sec. V)","w":["T decides then.","It was III.","","It changes."]},
    {"q":"All are signs of urethral injury EXCEPT:","lvl":4,"opts":["Blood at the tip of the penis","High-riding prostate","Urinary retention","Circular folds at the anus"],"a":3,"r":"Pattern: borrowed property. It is **prolapse**. (Sec. IV)","w":["A sign.","A sign.","A sign.",""]},
    {"q":"A rectal tumor covers 25% of the circumference. The rectum is 12 cm around. How wide is the tumor?","lvl":4,"opts":["4 cm, one third of the circumference","6 cm","3 cm","1.2 cm"],"a":2,"r":"Pattern: set up the formula. One quarter of 12 is 3 cm, at the size limit. (Sec. VI)","w":["33%.","Half.","","10%."]},
    {"q":"Which table feature shows that a rectal staging chart is wrong?","lvl":3,"opts":["Depth of invasion through the wall","Age cutoff","Number of nodes","Distant spread"],"a":1,"r":"Pattern: neighbor's rule. **Age** belongs to thyroid cancer. (Sec. V)","w":["Correct.","","Correct.","Correct."]},
    {"q":"Which pair is wrong?","lvl":3,"opts":["Extraperitoneal bladder rupture, urgent repair always","Intraperitoneal bladder rupture, surgical repair","Both bladder and urethra, suprapubic","Urethral injury, realignment"],"a":0,"r":"Pattern: absolute word. Most **drain** by catheter. (Sec. IV)","w":["","Correct.","Correct.","Correct."]}
  ]}
  ],
  match: [
    {"id":"m23-match1","title":"T stage to depth","left":"T","right":"Layer","pairs":[["Tis","Lamina propria"],["T1","Submucosa"],["T2","Muscularis propria"],["T3","Pericolorectal tissue"],["T4b","Other organs"]]},
    {"id":"m23-match2","title":"Injury to treatment","left":"Injury","right":"Treatment","pairs":[["Intraperitoneal rectum","Primary repair"],["Unreachable lower rectum","Diversion and drain"],["Intraperitoneal bladder","Two-layer repair"],["Pelvic artery bleed","Embolization"],["Pelvic vein bleed","Packing"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"SURG20|m23", value:{title:"M23 · Pelvic Viscera", tables:[
  {"title":"Rectal cancer treatment","head":["Stage","Treatment"],"rows":[["T1N0","Local excision"],["T2N0","TME"],["T3 to T4 or nodes","Neoadjuvant, then TME"],["M1","Chemotherapy, team plan"]]},
  {"title":"Bladder and urethra","head":["Item","Bladder","Urethra"],"rows":[["Test","CT cystogram","Retrograde urethrogram"],["Foley","Yes","No"]]},
  {"title":"AAST rectum","head":["Grade","Finding"],"rows":[["1","Hematoma, partial tear"],["2","Under 50%"],["3","Over 50%"],["4","Into perineum"],["5","Devascularized"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
