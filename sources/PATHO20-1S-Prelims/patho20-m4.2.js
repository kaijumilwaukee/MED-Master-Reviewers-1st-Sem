/* PATHO20 1st Sem Prelims · M4.2 Hemodynamic Disorders (Part 2): Edema, Effusions, Hyperemia and Congestion
   Source: our batch's trans (Dr. Kathryna Lesley Ayro, July 22, 2026). Legend: brain {MK}, notepad {OT}, book {BK}, star {HL}.
   The trans's "Notes from Batch 2028" boxes are old-trans material and are tagged {OT}. */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", after: "m4.1", module:
{
  id: "m4.2",
  short: "M4.2 · Edema, Effusions, Hyperemia and Congestion",
  meta: "Module 4.2 · Dr. Kathryna Lesley Ayro · July 22, 2026",
  look: "vivid",
  sections: [
    {
      id: "m4.2-s1",
      title: "I. Overview and Homeostasis",
      blocks: [
        {t:"note", label:"Source note", text:"References listed by the trans: notes from the discussion by Dr. Kathryna Lesley Ayro; Batch Transes 2028; Kumar, Abbas, Aster, Debnath and Das (Eds.), Robbins, Cotran and Kumar Pathologic Basis of Disease, 11th edition (2025). The trans's boxes titled Notes from Batch 2028 are old-trans material and carry the {OT} pill here."},
        {t:"prose", text:"**Hemodynamic disorders** are ==manifestations of local or systemic diseases rather than diseases themselves==. According to Doc, the discussion rests on understanding normal homeostasis and capillary fluid balance. **Homeostasis** here refers to the maintenance of a normal balance in the circulatory system, which allows proper blood flow, tissue perfusion, nutrient delivery, waste removal and fluid exchange."},
        {t:"figure", slot:"m4.2-f1", label:"Figure No. 1", caption:"Normal blood circulation and capillary fluid exchange.", describes:"Artery to arterioles to a capillary network around tissues, then venules to vein, with oxygen and nutrients leaving and waste products entering the capillaries."},
        {t:"table", head:["Concept","Key points"], rows:[
          ["**Normal blood circulation**","Blood flows from the heart (oxygenated blood) to tissues through arteries → arterioles → capillaries → venules → veins; it returns to the heart, then to the lungs for oxygenation; some blood also passes through the kidneys for waste excretion"],
          ["**Capillary fluid exchange**","The **capillary bed** is the critical site of fluid exchange. A balance of pressures lets oxygen and nutrients leave the blood and enter tissues and lets waste products return to the bloodstream for removal; proper capillary pressure maintains normal tissue function"],
          ["**Role of the lymphatic system**","Normally only a minimal amount of fluid remains in the interstitial space; excess fluid not reabsorbed by capillaries is removed by **lymphatic vessels**, which run alongside blood vessels and prevent excessive fluid accumulation in tissues and body cavities"],
          ["**Loss of homeostasis (fluid imbalance)**","An imbalance of forces within the capillaries causes abnormal fluid accumulation, producing the clinical manifestations of **edema and effusions**. The most common site is the **subcutaneous tissue**, which is very loose so fluid easily moves into its spaces"]
        ]},
        {t:"head", text:"Notes from Batch 2028 {OT}"},
        {t:"list", items:[
          "Characterized by a disturbance of perfusion that may result in organ and cellular injury depending on severity. {OT}",
          "Most body fluid is within cells; a smaller percentage is within the blood vessels and heart, and a very minimal amount is in the interstitial spaces. {OT}",
          "In the capillary bed there is normally little net movement of fluid out of vessels, because **intravascular hydrostatic pressure** (outward movement; “**Hout**” = hydrostatic pressure = fluid out) is balanced by **plasma colloid oncotic pressure** (pulls fluid into vessels). {OT}",
          "Lymphatics closely associated with the capillary bed remove much of the excess interstitial fluid → **thoracic duct** → **subclavian vein**; derangement of these structures and pressures causes edema or effusion. {OT}"
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is edema called a manifestation rather than a disease? 2. Why does edema appear first in subcutaneous tissue?", answer:"1. It is the visible result of a deranged capillary balance caused by an underlying cardiac, renal, hepatic or lymphatic problem. 2. Subcutaneous tissue is loose, so fluid easily moves into its spaces."}
      ]
    },
    {
      id: "m4.2-s2",
      title: "II. Edema and Effusions: Forces and Manifestations",
      blocks: [
        {t:"figure", slot:"m4.2-f2", label:"Figure No. 2", caption:"Factors influencing fluid movement across the capillary wall.", describes:"A capillary from arterial (red) to venous (blue) end: hydrostatic pressure pushes fluid out at the arterial end, plasma colloid osmotic pressure pulls it back at the venous end, and lymphatics carry excess interstitial fluid to the thoracic duct and left subclavian vein."},
        {t:"table", title:"Forces across the vessel wall", head:["Force","What controls it","When it causes edema"], rows:[
          ["**Hydrostatic pressure**","Related to the caliber of the blood vessels (increased hydrostatic pressure = increased size of blood vessels; seldom with vasoconstriction)","Usually seen in **blood stasis** and **increased blood volume**"],
          ["**Sodium and water balance**","Balance of secretion and excretion of sodium and water; when sodium leaves the vessel or cell, water goes with it","Retention expands volume"],
          ["**Plasma colloid osmotic pressure**","Controlled by the level of **albumin** in the blood","Anything that decreases serum albumin decreases colloid pressure"],
          ["**Lymphatics**","Clear excess fluid in the interstitial space","Obstruction leaves fluid behind"]
        ]},
        {t:"prose", text:"The trans states it as an equation: ==total extracellular tissue fluid volume = hydrostatic pressure − [colloid osmotic pressure + lymphatic drainage]==. When hydrostatic pressure rises and colloid pressure falls, fluid leaves the capillaries, leading to edema."},
        {t:"list", items:[
          "Disorders that perturb cardiovascular, renal or hepatic function are often marked by fluid accumulation in **tissues (edema)** or **body cavities (effusions)**. {OT}",
          "Vascular hydrostatic pressure pushing water and salts out is nearly balanced by plasma colloid osmotic pressure pulling them back; the small net movement into the interstitium drains into lymphatics and returns via the thoracic duct, keeping the tissues “dry”. {OT}",
          "Elevated hydrostatic pressure or diminished colloid osmotic pressure disrupts this balance and increases movement of fluid out of vessels. {OT}"
        ]},
        {t:"head", text:"Manifestations of edema"},
        {t:"table", head:["Manifestation","Key points"], rows:[
          ["**Periorbital edema**","Most common manifestation of imbalanced capillary forces; **puffy eyelids** from interstitial fluid; pathologic; usually a sign of **kidney problems**"],
          ["**Bipedal edema**","Fluid accumulates in the most **dependent areas** (feet); may result from standing long, or long travel with prolonged sitting and reduced movement; an early manifestation of fluid accumulation. Other sign: increased shoe size or feeling of tightness {OT}. First areas affected: loose areas with enough spaces {OT}"],
          ["**Body cavities**","Excess tissue fluid seeks body cavities: thoracic, abdominal, pleural, peritoneal, pericardial and synovial (joint spaces)"]
        ]},
        {t:"figrow", figs:[
          {slot:"m4.2-f3", label:"Figure No. 3", caption:"Periorbital edema.", describes:"A child with markedly swollen, puffy eyelids."},
          {slot:"m4.2-f4", label:"Figure No. 4", caption:"Bipedal edema.", describes:"Both feet swollen with stretched, shiny skin."}
        ]},
        {t:"head", text:"Pleural effusion {OT}"},
        {t:"list", items:[
          "Another manifestation of “edema” seen on radiographs (X-ray): fluid in the pleural space. Lungs filled with air appear “**black**”; an effusion makes the pleural cavity appear **opaque “white”**. {OT}",
          "Edema is also movement of fluid into the **third spaces**: thoracic, pleural, abdominal and synovial cavities, where fluid is normally only enough for lubrication and becomes pathologic in large amounts; in tissues, the interstitial spaces. {OT}",
          "In bilateral pleural effusion, the fluid is drained to let the lungs expand again. {OT}"
        ]},
        {t:"figure", slot:"m4.2-f5", label:"Figure No. 5", caption:"Pleural effusion.", describes:"Chest X-ray with white opacity filling the lower thorax where air should look black."},
        {t:"head", text:"Ascites {OT}"},
        {t:"prose", text:"**Ascites** is accumulation of excess fluid in the **peritoneal cavity**: a type of effusion (like pleural and pericardial effusion) specific to the abdomen. {OT}"},
        {t:"table", title:"Pathogenesis of ascites {OT}", head:["Mechanism","How it happens"], rows:[
          ["**Increased hydrostatic pressure**","**Portal hypertension** is the most common cause: in liver cirrhosis, scarring and fibrosis obstruct portal venous flow → increased sinusoidal and portal venous pressure → fluid transudation into the peritoneal cavity"],
          ["**Reduced plasma oncotic pressure**","Hypoalbuminemia from impaired hepatic synthesis (cirrhosis) or protein loss (nephrotic syndrome); without oncotic “pull”, fluid stays in interstitial and peritoneal spaces"],
          ["**Sodium and water retention**","Portal hypertension and low effective arterial volume activate **RAAS** and sympathetic outflow → renal sodium and water retention, expanding extracellular fluid and worsening ascites"],
          ["**Impaired lymphatic drainage**","Hepatic lymphatics normally return excess fluid; cirrhosis overwhelms or obstructs this pathway"]
        ]},
        {t:"figure", slot:"m4.2-f6", label:"Figure No. 6", caption:"Ascites.", describes:"A patient lying in bed with a massively distended abdomen."},
        {t:"head", text:"Edema in tissue: the lung"},
        {t:"list", items:[
          "Edema is increased fluid in the interstitial space. In normal lung (left), alveolar spaces are clear, occupied by air, which does not stain and is seen as empty spaces.",
          "When fluid leaves into the alveoli, air is replaced by fluid (right): **pulmonary edema**. Oxygen exchange cannot take place, so there is difficulty of breathing from failed exchange of oxygen and carbon dioxide.",
          "Seen in disorders of cardiovascular, renal and hepatic functions: heart failure, pulmonary failure, renal and hepatic failure (the major organs of circulation), which increase pressure and leakage of fluid."
        ]},
        {t:"figrow", figs:[
          {slot:"m4.2-f7", label:"Figure No. 7", caption:"Example of edema (lung tissue).", describes:"Left: normal alveoli with clear air spaces and type I and II pneumocytes. Right: alveoli filled with pink proteinaceous fluid."},
          {slot:"m4.2-f8", label:"Figure No. 8", caption:"Gross pleural effusion.", describes:"Opened thorax with fluid around the lungs, marked by arrows."}
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does an effusion look white on X-ray? 2. Why does a cirrhotic patient get ascites by several mechanisms at once?", answer:"1. Fluid is denser than air, so it blocks X-rays and looks opaque, while air-filled lung looks black. 2. Fibrosis raises portal pressure, the failing liver makes less albumin, low effective arterial volume activates RAAS, and hepatic lymphatics are overwhelmed."}
      ]
    },
    {
      id: "m4.2-s3",
      title: "III. Organs, Fluid Types and Pathophysiologic Categories",
      blocks: [
        {t:"table", title:"Table No. 1 · Organs involved in edema", head:["Organ","Remarks"], rows:[
          ["**Cardiovascular**","There should be a balance of pressure within blood vessels, and the heart must be in good condition to achieve this"],
          ["**Renal**","The kidneys control blood pressure by regulating sodium and water retention and excretion, which affects hydrostatic pressure"],
          ["**Liver**","Through the synthesis of **albumin**"]
        ]},
        {t:"table", title:"Table No. 2 · Edema fluids", head:["Feature","Transudative / non-inflammatory","Exudative / inflammatory"], rows:[
          ["Protein","**Protein-poor** fluid","**Protein-rich** fluid"],
          ["Cells","If any lymphocytes are present, they would most likely be lymphocytes (few cells)","A lot of inflammatory cells, particularly **neutrophils**"],
          ["Setting","Pressure or albumin imbalance","Commonly seen in inflammatory conditions"]
        ], caption:"Transudate is from pressure imbalance; exudate is from leaky inflamed vessels."},
        {t:"note", label:"AI suggests", text:"The transudate row is garbled in the trans (“if there are any lymphocytes present, it would most likely be lymphocytes”). It likely means a transudate has few cells, mostly mononuclear, unlike the neutrophil-rich exudate. Robbins defines a transudate by low protein and specific gravity below 1.012."},
        {t:"checks", label:"Diagram 1", title:"Mechanisms of edema fluids", tone:"accent", items:[
          {t:"1. Increased hydrostatic pressure"},{t:"2. Decreased oncotic pressure"},{t:"3. Sodium retention"},{t:"4. Lymphatic obstruction"},{t:"5. Inflammatory"}
        ]},
        {t:"figure", slot:"m4.2-t9", label:"Table No. 9 (image)", caption:"Pathophysiologic categories of edema (Robbins Table 4.1).", describes:"A Robbins table listing causes under increased hydrostatic pressure, reduced plasma osmotic pressure, lymphatic obstruction, sodium retention and inflammation. Typed out below."},
        {t:"table", fromFig:"Table No. 9", title:"Pathophysiologic categories of edema", head:["Category","Causes"], rows:[
          ["## Increased hydrostatic pressure",""],
          ["Impaired venous return","Congestive heart failure; constrictive pericarditis; ascites (liver cirrhosis); venous obstruction or compression (thrombosis, external pressure such as a mass); lower extremity inactivity with prolonged dependency"],
          ["Arteriolar dilation","Heat; neurohormonal dysregulation"],
          ["## Reduced plasma osmotic pressure (hypoproteinemia)",""],
          ["Causes","Protein-losing glomerulopathies (**nephrotic syndrome**); liver cirrhosis; malnutrition; protein-losing gastroenteropathy"],
          ["## Lymphatic obstruction",""],
          ["Causes","Inflammatory; neoplastic; postsurgical; postirradiation"],
          ["## Sodium retention",""],
          ["Causes","Excessive salt intake with renal insufficiency; increased tubular reabsorption of sodium (renal hypoperfusion; increased renin-angiotensin-aldosterone secretion)"],
          ["## Inflammation",""],
          ["Causes","Acute inflammation; chronic inflammation; angiogenesis"]
        ]},
        {t:"head", text:"1. Increased hydrostatic pressure"},
        {t:"table", head:["Mechanism","Explanation"], rows:[
          ["**Impaired venous return**","Good clinical example: **deep vein thrombosis**; less blood volume goes back to the heart, so blood is retained in dependent areas"],
          ["**Arteriolar dilation**","As simple as inflammation or heat exposure dilating arterioles to increase blood supply, which raises hydrostatic pressure; temporary"]
        ]},
        {t:"list", items:[
          "**Local**: small wound → increased vascular permeability → localized edema (tumor); also in insect bites and allergies.",
          "**Generalized**: involves the major organs (lungs, kidneys, heart), usually secondary to impaired venous return."
        ]},
        {t:"note", label:"Source note", text:"Figure No. 10 has a placeholder caption and repeats the image of Figure No. 2, so only Figure No. 2 is shown."},
        {t:"table", title:"Examples of impaired venous return", head:["Condition","Mechanism"], rows:[
          ["**Deep vein thrombosis**","(+) thrombi in the lower extremities prevent unidirectional flow back to the heart: ↑↑ hydrostatic pressure from increased blood volume in the affected area, and impaired venous return"],
          ["**Liver cirrhosis**","Extensive fibrosis of liver parenchyma narrows the lumen of vascular structures, impairing venous return; ↑↑ hydrostatic pressure; fluid in the peritoneal cavity manifests as **ascites**"]
        ]},
        {t:"figrow", figs:[
          {slot:"m4.2-f11", label:"Figure No. 11", caption:"Deep vein thrombosis (DVT).", describes:"One leg swollen and red compared with the other."},
          {slot:"m4.2-f12", label:"Figure No. 12", caption:"Ascites.", describes:"CT showing fluid around a shrunken liver, beside a photo of a distended abdomen."}
        ]},
        {t:"head", text:"Notes from Batch 2028: impaired venous return and categories {OT}"},
        {t:"list", items:[
          "Anything that impedes or decreases venous return leads to edema: **congestive heart failure (CHF)**, **constrictive pericarditis**, liver cirrhosis, venous obstruction and compression (tumor, thrombosis). {OT}",
          "**Epithelial damage** causes inflammation and increased vascular permeability: irritant gases (smoke), **near drowning** (huge volume of fluid). {OT}",
          "**Endothelial damage** lets fluid out of the vascular wall and can precede epithelial damage: **ARDS**, endotoxemia, fat embolism. {OT}",
          "Arteriolar dilatation from **heat** (increased blood flow, reddening of the skin) or neurohormonal dysregulation. {OT}"
        ]},
        {t:"head", text:"2. Reduced plasma oncotic pressure"},
        {t:"prose", text:"Caused by **decreased albumin**, through decreased synthesis (possible liver failure) or increased excretion, utilization or usage of protein."},
        {t:"table", head:["Example","Mechanism"], rows:[
          ["**Hypoproteinemia**","Any disease with decreased intake of protein (particularly albumin) decreases plasma oncotic pressure (e.g., malnutrition, **Kwashiorkor**)"],
          ["**Liver cirrhosis**","Albumin is synthesized in the liver; liver disease decreases albumin synthesis"],
          ["**Malnutrition**","Protein calorie malnutrition"],
          ["**Protein-losing gastroenteropathy**","Increased discarding or wastage; protein is not absorbed"],
          ["**Nephrotic syndrome**","Kidney leaks proteins, particularly albumin {OT}"]
        ]},
        {t:"figure", slot:"m4.2-f13", label:"Figure No. 13", caption:"Kwashiorkor.", describes:"A child with generalized edema and a protuberant abdomen."},
        {t:"head", text:"3. Sodium and water retention"},
        {t:"table", head:["Mechanism","Explanation"], rows:[
          ["**Salt retention followed by water retention**","**Volume expansion** (increased blood volume) and **hemodilution** (protein diluted: pseudohypoproteinemia or pseudohypoalbuminemia)"],
          ["**Renal hypoperfusion**","Triggers RAAS"],
          ["**Renal insufficiency**","**Intravascular fluid expansion** when RAAS is activated to conserve fluid; hemodilution from water reabsorption into the bloodstream"]
        ]},
        {t:"flow", label:"Diagram 2", title:"Low volume to edema through RAAS", nodes:[
          {t:"Decrease in blood volume", sub:"Transient hypovolemic shock"},
          {t:"Decreased blood supply of kidney"},
          {t:"RAAS activation"},
          {t:"Increased blood volume", sub:"Intravascular fluid expansion and hemodilution"}
        ]},
        {t:"figure", slot:"m4.2-f14", label:"Figure No. 14", caption:"Mechanisms of systemic edema.", describes:"Heart failure raises capillary hydrostatic pressure and lowers renal blood flow, activating renin-angiotensin, Na and water retention and higher blood volume; malnutrition, low hepatic synthesis and nephrotic syndrome lower plasma albumin and osmotic pressure; renal failure feeds into Na retention; all lead to edema."},
        {t:"head", text:"Heart failure as the model"},
        {t:"list", items:[
          "**Increased hydrostatic pressure** plus **decreased blood flow to the kidney**.",
          "The kidney is an **end-artery organ**: it has only one blood supply, with no collateral vessels to compensate when flow falls.",
          "The kidney is very sensitive to decreased flow and “thinks” blood volume is low → **RAAS activation** → water and sodium retention.",
          "Decreased plasma albumin → decreased plasma osmotic pressure = edema."
        ]},
        {t:"head", text:"Notes from Batch 2028: systemic edema {OT}"},
        {t:"table", head:["Mechanism","Causes"], rows:[
          ["**Increased hydrostatic pressure**","Gravity; CHF; venous obstruction (vena cava obstruction; cirrhosis backing up blood in the hepatic portal system; constrictive pericarditis, where like CHF the heart can’t pump) {OT}"],
          ["**Reduced osmotic pressure**","Liver failure (not making enough albumin); nephrotic syndrome (losing too much albumin) {OT}"],
          ["**Sodium and water retention**","Acute renal failure {OT}"]
        ], caption:"Systemic edema involves several organs and shows from head to toe."},
        {t:"head", text:"4. Lymphatic obstruction"},
        {t:"list", items:[
          "Mechanism: **lymph blockage**.",
          "Causes: trauma or repair by fibrosis; inflammation or infection (very common; seen in **filariasis**); neoplastic; post-treatment (surgical, radiation); **lymph node dissection in endometrial cancer** (pelvic dissection affects lower extremity drainage).",
          "Post-surgical care is given to patients who underwent **axillary dissection**."
        ]},
        {t:"figrow", figs:[
          {slot:"m4.2-f15", label:"Figure No. 15", caption:"Filariasis.", describes:"A massively swollen, thickened, darkened leg."},
          {slot:"m4.2-f16", label:"Figure No. 16", caption:"Post-axillary dissection edema (breast cancer).", describes:"A woman after mastectomy with a swollen arm on the operated side."}
        ]},
        {t:"note", label:"Source note", text:"The trans captions Figure No. 15 (Filariasis) as the right image and Figure No. 16 (post-axillary dissection) as the left, but the left image is the leg and the right is the arm, so the images are matched here by content."},
        {t:"head", text:"Notes from Batch 2028: localized edema {OT}"},
        {t:"list", items:[
          "**Inflammatory**: increased blood flow from arteriolar vasodilation; increased vascular permeability of capillary endothelium; venous stasis. {OT}",
          "**Mechanical**: blockage of lymph vessels by tumors (malignant tumors invade lymph vessels to spread to lymph nodes); breast cancer surgery removing axillary lymph nodes compromises drainage of that site (e.g., left arm), with fibrosis after surgery. Patients are advised not to overwork the arm and to wear stockings. Blockage by parasitic infection (filariasis). {OT}"
        ]},
        {t:"head", text:"5. Inflammatory"},
        {t:"list", items:[
          "Increased blood flow from **arteriolar vasodilation** and increased **vascular permeability** of the capillary endothelium: a localized rise in hydrostatic pressure lets fluid leak into surrounding tissues.",
          "A **localized** type of edema, most commonly seen in **acute inflammation**."
        ]},
        {t:"note", label:"Links to", text:"M3.1 Inflammation: vascular changes and exudate formation behind the swelling (tumor) of inflammation."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why does heart failure cause sodium retention? 2. Why does a nephrotic child get edema? 3. Why does the arm swell after axillary node dissection?", answer:"1. Low cardiac output reduces flow to the kidney, an end-artery organ; it senses low volume and activates RAAS. 2. The kidney leaks albumin, lowering plasma oncotic pressure so fluid stays in the interstitium. 3. Removing nodes and post-surgical fibrosis block lymph drainage of that limb."}
      ]
    },
    {
      id: "m4.2-s4",
      title: "IV. Morphology and Clinical Correlation",
      blocks: [
        {t:"table", title:"Morphology of edema", head:["Type","Features"], rows:[
          ["**Subcutaneous edema**","Common in feet and legs (most dependent areas); patients with CHF and renal failure are advised to elevate the legs and use pressure stockings; seen in **venous insufficiency** (difficulty of the vein to propel blood back to the heart). **Pitting**: finger pressure over markedly edematous subcutaneous tissue displaces interstitial fluid"],
          ["**Brain edema**","**Life-threatening**; caused by tumor, hemorrhage or inflammatory conditions. Sulci are narrowed, gyri widened and the surface flattened. The thick, non-pliable skull prevents expansion (unlike the liver in the abdomen), so increased pressure leads to **brain herniation**"],
          ["**Filariasis, lymphoedema**","Lymphatic obstruction by parasites, **Wuchereria bancrofti** or **Brugia malayi**, with predilection for inguinal and axillary vessels; can affect all four extremities. Massive enlargement is called **elephantiasis**; inguinal involvement causes **scrotal edema**; hardening of tissues; hyperpigmentation and hyperkeratosis of the extremities"],
          ["**Chylothorax**","Accumulation of fluid involving the lymphatic system (milky lymph in the pleural space)"],
          ["**Periorbital edema**","Usually seen in **nephrotic syndrome**; renal edema appears first in loose connective tissue such as the eyelids; characteristic of severe renal disease"]
        ]},
        {t:"note", label:"AI suggests", text:"The trans places the filarial worms in the blood vessels. Adult Wuchereria and Brugia live in the lymph vessels and lymph nodes, which is why they cause lymphatic obstruction."},
        {t:"figrow", figs:[
          {slot:"m4.2-f17", label:"Figure No. 17", caption:"Pitting edema.", describes:"Illustration of a normal foot and an edematous foot with a pit left after pressure."},
          {slot:"m4.2-f18", label:"Figure No. 18", caption:"Subcutaneous edema.", describes:"A thumb pressing into a swollen ankle."},
          {slot:"m4.2-f19", label:"Figure No. 19", caption:"Brain edema.", describes:"Coronal brain section with flattened gyri and narrowed sulci."}
        ]},
        {t:"figrow", figs:[
          {slot:"m4.2-f21", label:"Figure No. 21", caption:"Filariasis, lymphoedema.", describes:"Legs grossly enlarged with thickened skin (elephantiasis)."},
          {slot:"m4.2-f20", label:"Figure No. 20", caption:"Chylothorax.", describes:"A suction canister filled with milky yellow fluid."},
          {slot:"m4.2-f22", label:"Figure No. 22", caption:"Periorbital edema.", describes:"A swollen, shiny lower eyelid."}
        ]},
        {t:"head", text:"Clinical correlation"},
        {t:"table", head:["Point","Explanation"], rows:[
          ["Edema is a sign, not a disease","An important manifestation of a particular disease or systemic problem; common in renal, heart and liver failure"],
          ["Brain edema is life threatening","The cranium cannot expand (unlike the peritoneal cavity), so it leads to herniation"],
          ["**Impairs wound healing**","Edema should clear after the early stages; uncontrolled inflammatory edema, especially with abscess formation, impairs wound healing, so it must be prevented"],
          ["**Interrupts clearing of infection**","With fluid build-up, antibiotics may not reach the area {OT}"]
        ]},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is brain edema deadlier than ascites? 2. Why do we tell heart failure patients to elevate their legs?", answer:"1. The skull is rigid, so swelling raises intracranial pressure and causes herniation; the abdomen can distend. 2. Gravity pools fluid in dependent areas; elevation helps venous and lymphatic return."}
      ]
    },
    {
      id: "m4.2-s5",
      title: "V. Hyperemia and Congestion",
      blocks: [
        {t:"prose", text:"Both are associated with **increased blood volume** in tissues, but they have different mechanisms and consequences. Doc: you just have to ==differentiate hyperemia and congestion==."},
        {t:"table", head:["Feature","Hyperemia","Congestion"], rows:[
          ["Process (key)","**Active**: increased blood flow into an area","**Passive**: happening for a prolonged time, on and off"],
          ["Vessels","**Arteriolar dilatation**","**Venules**: blood stagnates"],
          ["Mechanism","Leads to increased blood flow (inflow)","**Reduced outflow** of blood: more comes in than goes out"],
          ["Color","Reddish: **erythema**","Darker from unoxygenated blood: **cyanosis**"],
          ["Setting","Acute inflammatory conditions (redness)","Systemic or local; systemic congestion is more important"]
        ], caption:"Hyperemia is arterial inflow; congestion is venous outflow failure."},
        {t:"figrow", figs:[
          {slot:"m4.2-f23", label:"Figure No. 23", caption:"Hyperemia.", describes:"Reddened conjunctivae of both eyes."},
          {slot:"m4.2-f24", label:"Figure No. 24", caption:"Hyperemia (histo slide not indicated).", describes:"Tissue packed with dilated vessels full of red blood cells."}
        ]},
        {t:"list", items:[
          "On histology the tissues are excavated with blood: dilated blood vessels heavily filled with red blood cells, kept inside the vessels because it is an active, acute process, like rubor in inflammation. {OT}"
        ]},
        {t:"head", text:"Morphology of congestion: lungs"},
        {t:"table", head:["Feature","Acute pulmonary congestion","Chronic pulmonary congestion"], rows:[
          ["Findings","**Engorged capillaries, alveolar septal edema, focal hemorrhages**","**Thickened septa** with **heart failure cells**; associated with fibrosis or signs of healing"],
          ["Course","Transient, usually temporary","Significant; usually more common"],
          ["Histology","Alveolar spaces filled with fluid (edema) with less inflammation; RBCs congest interstitial vessels","Fibrosis (on and off process), hemorrhage, and macrophages clearing the hemorrhagic area"]
        ]},
        {t:"figrow", figs:[
          {slot:"m4.2-f25", label:"Figure No. 25", caption:"Acute pulmonary congestion.", describes:"Alveolar septa with engorged red capillaries and pink edema fluid in the spaces."},
          {slot:"m4.2-f27", label:"Figure No. 27", caption:"Chronic pulmonary congestion.", describes:"Thickened septa with hemosiderin-laden macrophages (heart failure cells) in the alveoli, with an inset."},
          {slot:"m4.2-f26", label:"Figure (unnumbered)", caption:"Heart failure cells.", describes:"Alveolar macrophages packed with brown hemosiderin granules."}
        ]},
        {t:"list", items:[
          "**Heart failure cells** are alveolar macrophages laden with **hemosiderin** (brown pigment); their presence shows congestion in the lungs.",
          "They clear the congestion by degrading RBCs, leaving hemosiderin."
        ]},
        {t:"note", label:"Source note", text:"The trans has no Figure No. 26; the heart failure cell photos between Figures 25 and 27 are unnumbered."},
        {t:"head", text:"Morphology of congestion: liver"},
        {t:"table", head:["Feature","Acute hepatic congestion","Chronic passive hepatic congestion"], rows:[
          ["Findings","**Distended sinusoids and central vein**","**Nutmeg liver**: centrilobular regions red brown, surrounded by pale areas; centrilobular hemorrhage; hemosiderin-laden (HL) macrophages; cellular degeneration"],
          ["Importance","Less","More important"]
        ]},
        {t:"figure", slot:"m4.2-f28", label:"Figure No. 28", caption:"Gross (A) and microscopic (B) nutmeg liver.", describes:"A: cut liver with red, slightly depressed central areas against tan parenchyma. B: centrilobular necrosis with degenerating hepatocytes and hemorrhage, circled."},
        {t:"list", items:[
          "In **heart failure** there is usually chronic congestion of both the liver and lungs.",
          "Figure A: central areas are red and slightly depressed compared with the surrounding tan viable parenchyma, resembling the cut surface of a nutmeg.",
          "Figure B: **centrilobular necrosis** with degenerating hepatocytes and hemorrhage, with HL macrophages; the encircled part is the necrotic area."
        ]},
        {t:"note", label:"Links to", text:"M4.1 Infarction and shock: the same heart failure that congests the liver and lungs also lowers perfusion to the kidney."},
        {t:"case", label:"Why?", kind:"question", prompt:"1. Why is congestion bluish while hyperemia is red? 2. Why do heart failure cells appear in chronic but not acute congestion? 3. Why is the center of the liver lobule hit first?", answer:"1. Congestion is stagnant deoxygenated venous blood; hyperemia is fresh oxygenated arterial inflow. 2. Repeated small hemorrhages over time let macrophages eat RBCs and store hemosiderin. 3. The centrilobular zone drains into the central vein, so venous backflow distends it first, and it is the last to get oxygen."}
      ]
    },
    {
      id: "m4.2-s6",
      title: "VI. Final Review",
      blocks: [
        {t:"key", label:"Must remember", items:[
          "Edema = fluid in tissues; effusion = fluid in body cavities; both are manifestations, not diseases.",
          "Fluid out = hydrostatic pressure; fluid in = plasma colloid osmotic pressure (albumin); lymphatics drain the rest to the thoracic duct.",
          "Five mechanisms: increased hydrostatic pressure, decreased oncotic pressure, sodium retention, lymphatic obstruction, inflammation.",
          "Transudate = protein-poor; exudate = protein-rich with neutrophils.",
          "Heart failure: high venous pressure plus low renal flow → RAAS → sodium and water retention.",
          "Nephrotic syndrome and cirrhosis lower albumin; periorbital edema points to the kidney.",
          "Filariasis (Wuchereria bancrofti, Brugia malayi) → elephantiasis; axillary dissection → arm lymphedema.",
          "Brain edema: narrowed sulci, widened gyri, herniation risk.",
          "Hyperemia = active, arteriolar, erythema; congestion = passive, venular, cyanosis.",
          "Chronic congestion: heart failure cells in lung, nutmeg liver with centrilobular necrosis."
        ]}
      ]
    }
  ],
  summary: [
    "## I. Overview and Homeostasis",
    "Hemodynamic disorders → manifestations, not diseases",
    "Capillary bed → critical site of fluid exchange",
    "Lymphatics → excess fluid to thoracic duct → subclavian vein",
    "Most common edema site → subcutaneous tissue",
    "Hout → hydrostatic pressure pushes fluid out {OT}",
    "## II. Forces and Manifestations",
    "Plasma colloid osmotic pressure → set by albumin",
    "Hydrostatic pressure → stasis, increased blood volume",
    "Edema → tissues, Effusion → body cavities",
    "Periorbital edema → kidney problem",
    "Bipedal edema → dependent areas, early sign",
    "Pleural effusion → opaque white on X-ray {OT}",
    "Ascites → portal hypertension most common {OT}",
    "Pulmonary edema → failed O2 and CO2 exchange",
    "## III. Organs, Fluids and Categories",
    "Organs → cardiovascular, renal, liver (albumin)",
    "Transudate → protein-poor, non-inflammatory",
    "Exudate → protein-rich, neutrophils",
    "Impaired venous return → DVT, CHF, cirrhosis, constrictive pericarditis",
    "Arteriolar dilation → heat, inflammation",
    "Low albumin → cirrhosis, nephrotic syndrome, Kwashiorkor, protein-losing gastroenteropathy",
    "Sodium retention → volume expansion, hemodilution",
    "Heart failure → low renal flow, RAAS, sodium retention",
    "Kidney → end-artery organ, no collaterals",
    "Lymphatic obstruction → filariasis, tumor, surgery, radiation",
    "Inflammatory edema → localized, acute inflammation",
    "## IV. Morphology and Clinical Correlation",
    "Pitting edema → finger pressure displaces interstitial fluid",
    "Brain edema → narrow sulci, wide gyri, herniation",
    "Filariasis → Wuchereria bancrofti, Brugia malayi, elephantiasis",
    "Chylothorax → lymphatic fluid in pleural space",
    "Periorbital edema → nephrotic syndrome",
    "Edema → impairs wound healing, interrupts clearing of infection",
    "## V. Hyperemia and Congestion",
    "Hyperemia → active, arteriolar dilatation, erythema",
    "Congestion → passive, venules, reduced outflow, cyanosis",
    "Acute pulmonary congestion → engorged capillaries, septal edema",
    "Chronic pulmonary congestion → thickened septa, heart failure cells",
    "Heart failure cells → hemosiderin-laden macrophages",
    "Nutmeg liver → chronic passive hepatic congestion",
    "## Commonly confused",
    "Edema vs effusion → tissue vs cavity",
    "Transudate vs exudate → protein-poor vs protein-rich",
    "Hyperemia vs congestion → active arteriolar vs passive venular",
    "Acute vs chronic lung congestion → septal edema vs heart failure cells",
    "Periorbital vs bipedal edema → kidney vs dependent pooling"
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"Hemodynamic disorders are best described as:", lvl:1, opts:["Manifestations of local or systemic diseases","Primary inherited diseases of the capillary wall","Purely genetic disorders of the blood","Infections of the lymphatic vessels"], a:0, r:"They are **manifestations of local or systemic diseases** rather than diseases themselves. (Sec. I)"},
      {q:"The critical site where fluid exchange occurs is the:", lvl:1, opts:["Large arteries","Capillary bed","Thoracic duct","Right atrium"], a:1, r:"The **capillary bed** is the critical site of fluid exchange. (Sec. I)"},
      {q:"Excess interstitial fluid is returned to the blood via the thoracic duct into the:", lvl:1, opts:["Portal vein","Renal vein","Subclavian vein","Pulmonary vein"], a:2, r:"Lymphatics → **thoracic duct** → **subclavian vein**. (Sec. I)"},
      {q:"The most common site of edema is the:", lvl:1, opts:["Brain","Pericardial cavity","Synovial joint space","Subcutaneous tissue"], a:3, r:"The **subcutaneous tissue**, because it is loose. (Sec. I)"},
      {q:"Plasma colloid osmotic pressure is mainly controlled by the level of:", lvl:1, opts:["Albumin","Sodium","Glucose","Fibrinogen"], a:0, r:"It is controlled by the level of **albumin** in the blood. (Sec. II)"},
      {q:"Which force pushes fluid out of the capillaries?", lvl:1, opts:["Oncotic pressure","Hydrostatic pressure","Lymphatic drainage","Interstitial protein"], a:1, r:"“**Hout**”: hydrostatic pressure = fluid out. {OT} (Sec. I)"},
      {q:"Fluid in body cavities is termed:", lvl:1, opts:["Edema","Hyperemia","Effusion","Congestion"], a:2, r:"Fluid in **body cavities (effusions)**; in tissues, edema. {OT} (Sec. II)"},
      {q:"Periorbital edema usually signals a problem of the:", lvl:1, opts:["Lungs","Liver","Heart valves","Kidneys"], a:3, r:"It is usually a sign of **kidney problems**. (Sec. II)"},
      {q:"Bipedal edema reflects fluid accumulating in:", lvl:1, opts:["Dependent areas","The eyelids","The pleural space","The scrotum"], a:0, r:"Fluid accumulates in the most **dependent areas** of the body. (Sec. II)"},
      {q:"On X-ray, a pleural effusion appears:", lvl:1, opts:["Black like air","Opaque white","Normal","Hyperlucent"], a:1, r:"An effusion makes the pleural cavity appear **opaque “white”**. {OT} (Sec. II)"},
      {q:"The most common cause of ascites from increased hydrostatic pressure is:", lvl:1, opts:["Nephrotic syndrome","Kwashiorkor","Portal hypertension","Filariasis"], a:2, r:"**Portal hypertension** is the most common cause. {OT} (Sec. II)"},
      {q:"A transudate is:", lvl:1, opts:["Protein-rich with neutrophils","Pus with bacteria","Blood in a cavity","Protein-poor fluid"], a:3, r:"Transudative fluid is **protein-poor**. (Sec. III)"},
      {q:"An exudate is characterized by:", lvl:1, opts:["Protein-rich fluid with neutrophils","Protein-poor fluid with few cells","Clear fluid from low albumin","Lymph rich in chylomicrons"], a:0, r:"Exudate: **protein-rich** with **neutrophils**. (Sec. III)"},
      {q:"Which organ contributes to edema through albumin synthesis?", lvl:1, opts:["Kidney","Liver","Heart","Spleen"], a:1, r:"The **liver**, through the synthesis of **albumin**. (Sec. III)"},
      {q:"A good clinical example of impaired venous return is:", lvl:1, opts:["Kwashiorkor","Nephrotic syndrome","Deep vein thrombosis","Filariasis"], a:2, r:"**Deep vein thrombosis**. (Sec. III)"},
      {q:"Kwashiorkor causes edema mainly through:", lvl:2, opts:["Lymphatic blockage by protein","Arteriolar dilation","Sodium retention from RAAS activation","Reduced plasma oncotic pressure"], a:3, r:"Low protein intake lowers albumin: **reduced plasma oncotic pressure**. (Sec. III)"},
      {q:"Why is the kidney so sensitive to reduced flow in heart failure?", lvl:2, opts:["It is an end-artery organ","It has dual circulation","It stores albumin","It makes renin only at night"], a:0, r:"The kidney is an **end-artery organ** without collaterals. (Sec. III)"},
      {q:"Hemodilution from water retention can cause:", lvl:2, opts:["True hyperalbuminemia","Pseudohypoalbuminemia","Polycythemia","Hypernatremia"], a:1, r:"**Hemodilution**: pseudohypoproteinemia or pseudohypoalbuminemia. (Sec. III)"},
      {q:"A very common infectious cause of lymphatic obstruction is:", lvl:1, opts:["Tuberculosis","Malaria","Filariasis","Dengue"], a:2, r:"Very common; seen in **filariasis**. (Sec. III)"},
      {q:"Inflammatory edema is typically:", lvl:1, opts:["Generalized","Protein-poor","Painless","Localized"], a:3, r:"A **localized** type, most commonly in **acute inflammation**. (Sec. III)"},
      {q:"Brain edema shows:", lvl:1, opts:["Narrowed sulci and widened gyri","Widened sulci and narrow gyri","Normal surface","Cavitation"], a:0, r:"Sulci are narrowed, gyri widened, surface flattened. (Sec. IV)"},
      {q:"The filarial parasites named in the trans are:", lvl:1, opts:["Ascaris lumbricoides and Trichuris trichiura","Wuchereria bancrofti and Brugia malayi","Schistosoma japonicum and Fasciola","Plasmodium and Babesia"], a:1, r:"**Wuchereria bancrofti** or **Brugia malayi**. (Sec. IV)"},
      {q:"Hyperemia is:", lvl:1, opts:["Passive, venular","Due to reduced outflow","Active, arteriolar","Always chronic"], a:2, r:"**Active**, from **arteriolar dilatation**. (Sec. V)"},
      {q:"Congestion produces which color change?", lvl:1, opts:["Erythema","Pallor","Jaundice","Cyanosis"], a:3, r:"Stagnant unoxygenated blood: **cyanosis**. (Sec. V)"},
      {q:"Heart failure cells are:", lvl:1, opts:["Hemosiderin-laden alveolar macrophages","Neutrophils filling the alveoli","Type II pneumocytes","Fibroblasts in thickened alveolar septa"], a:0, r:"Alveolar macrophages laden with **hemosiderin**. (Sec. V)"},
      {q:"Nutmeg liver indicates:", lvl:1, opts:["Acute hepatitis","Chronic passive hepatic congestion","Fatty liver from alcohol use","Extrahepatic biliary obstruction"], a:1, r:"**Nutmeg liver**: chronic passive hepatic congestion. (Sec. V)"}
    ]},
    {key:"cases", label:"Case-based", items:[
      {q:"A 6-year-old has puffy eyelids every morning, frothy urine and very low serum albumin. Main mechanism of edema?", lvl:3, opts:["Increased hydrostatic pressure","Lymphatic obstruction","Reduced plasma oncotic pressure","Arteriolar dilation"], a:2, r:"**Nephrotic syndrome** loses albumin, lowering oncotic pressure; periorbital edema first. (Sec. III)"},
      {q:"A man with alcoholic cirrhosis has a massively distended abdomen with shifting dullness. Which combination best explains it?", lvl:3, opts:["Portal hypertension, low albumin, RAAS, lymph overload","Arteriolar dilation in the splanchnic bed alone","Filarial blockage alone","Pure bacterial inflammation of the peritoneum"], a:0, r:"**Ascites** in cirrhosis: portal hypertension, hypoalbuminemia, RAAS and impaired lymphatic drainage. {OT} (Sec. II)"},
      {q:"A heart failure patient has bilateral pitting leg edema and basal crackles. What drives the sodium retention?", lvl:3, opts:["Low albumin from the liver","Filarial worms","Low renal flow activating RAAS","Histamine release from mast cells"], a:2, r:"Reduced flow to an end-artery kidney → **RAAS activation** → sodium and water retention. (Sec. III)"},
      {q:"After a 14-hour flight, a woman has one swollen, warm, tender calf. Mechanism of edema?", lvl:3, opts:["Reduced oncotic pressure","Inflammatory exudate from cellulitis","Lymphatic obstruction","Impaired venous return from DVT"], a:3, r:"**Deep vein thrombosis** impairs venous return and raises hydrostatic pressure. (Sec. III)"},
      {q:"A Filipino farmer from an endemic area has massive, hard, darkened legs and scrotal swelling. Diagnosis and mechanism?", lvl:3, opts:["Filariasis, lymphatic obstruction","Kwashiorkor, low albumin","DVT, impaired venous return","Heart failure, RAAS"], a:0, r:"**Filariasis** obstructs lymphatics: **elephantiasis**, scrotal edema, hyperpigmentation, hyperkeratosis. (Sec. IV)"},
      {q:"A woman had mastectomy with axillary node dissection and now has a swollen left arm. Best advice?", lvl:3, opts:["Exercise the arm hard with heavy weights daily","Avoid overworking the arm, wear compression","Restrict all dietary protein","Take lifelong diuretics as the only treatment"], a:1, r:"Patients are advised not to overwork the arm and to wear stockings (compression). {OT} (Sec. III)"},
      {q:"A child from a famine area has generalized edema and a protuberant abdomen despite thin limbs. Diagnosis?", lvl:3, opts:["Marasmus","Nephritic syndrome","Kwashiorkor","Filariasis"], a:2, r:"**Kwashiorkor**: protein malnutrition lowers albumin and oncotic pressure. (Sec. III)"},
      {q:"A patient with a brain tumor becomes drowsy; CT shows flattened gyri and effaced sulci. The main danger?", lvl:3, opts:["Infarction of the liver","Pulmonary edema","Ascites","Brain herniation"], a:3, r:"**Brain edema** in a rigid skull leads to **brain herniation**. (Sec. IV)"},
      {q:"Pleural tap after thoracic duct injury yields milky fluid. Diagnosis?", lvl:3, opts:["Chylothorax","Hemothorax","Empyema","Transudate from CHF"], a:0, r:"**Chylothorax**: accumulation of fluid involving the lymphatic system. (Sec. IV)"},
      {q:"A patient's eyes are red from acute conjunctivitis. Which process?", lvl:3, opts:["Passive congestion","Active hyperemia","Chronic congestion","Infarction"], a:1, r:"Active **arteriolar dilatation** in acute inflammation: hyperemia with **erythema**. (Sec. V)"},
      {q:"Autopsy of a long-standing heart failure patient shows brown lungs with brown-pigmented alveolar macrophages and a liver with red centers and tan rims. Interpretation?", lvl:4, opts:["Acute hyperemia of both organs","Lobar pneumonia with viral hepatitis","Chronic passive congestion of lung and liver","Fat embolism to lungs and liver"], a:2, r:"**Heart failure cells** and **nutmeg liver**: chronic congestion of both organs. (Sec. V)"},
      {q:"Pleural fluid is cloudy, protein-rich and full of neutrophils. Classification?", lvl:3, opts:["Transudate from CHF","Transudate from nephrosis","Chyle","Exudate from inflammation"], a:3, r:"Protein-rich with **neutrophils**: exudative, inflammatory. (Sec. III)"}
    ]},
    {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
      {q:"A patient's hydrostatic pressure rises while albumin falls. Using the trans's equation, what happens to extracellular tissue fluid volume?", lvl:3, opts:["It increases","It decreases","It is unchanged","It depends on glucose"], a:0, r:"Pattern: interaction to consequence. Total tissue fluid = hydrostatic pressure − [colloid osmotic pressure + lymphatic drainage]; both changes push fluid out. (Sec. II)"},
      {q:"Which pair of conditions both lower plasma oncotic pressure?", lvl:3, opts:["DVT and congestive heart failure","Liver cirrhosis and nephrotic syndrome","Filariasis and axillary node dissection","Heat and inflammation"], a:1, r:"Pattern: same class. Liver failure makes too little albumin; **nephrotic syndrome** loses too much. {OT} (Sec. III)"},
      {q:"A CHF patient's serum albumin is slightly low though liver function is normal. Most likely explanation?", lvl:4, opts:["Hidden liver cirrhosis","Protein-losing gastroenteropathy","Hemodilution from water retention","Kwashiorkor"], a:2, r:"Pattern: test interpretation. Water retention causes **hemodilution**: pseudohypoalbuminemia. (Sec. III)"},
      {q:"Two patients have leg edema: one from DVT, one from nephrotic syndrome. Which single feature best discriminates the mechanism?", lvl:3, opts:["Edema in dependent areas","Pitting on pressure","Bilateral legs only","Serum albumin level"], a:3, r:"Pattern: same class, one discriminator. Nephrotic edema has low **albumin**; DVT has normal albumin with impaired venous return. (Sec. III)"},
      {q:"Which organ, when it fails, causes edema mainly by failing to regulate sodium and water?", lvl:3, opts:["Kidney","Liver","Spleen","Pancreas"], a:0, r:"Pattern: cause-directed. The kidneys control blood pressure by regulating sodium and water retention and excretion. (Sec. III)"},
      {q:"A patient's family asks why his feet swell after standing at work all day. Best explanation?", lvl:3, opts:["His kidneys are failing to excrete salt","Gravity pools fluid in dependent areas","He has a liver tumor making less albumin","He has filariasis"], a:1, r:"Pattern: counseling question. Prolonged standing pools fluid in the most **dependent areas**. (Sec. II)"},
      {q:"A patient with constrictive pericarditis has edema. Which category?", lvl:3, opts:["Reduced oncotic pressure","Lymphatic obstruction","Increased hydrostatic pressure","Inflammation"], a:2, r:"Pattern: classification. **Constrictive pericarditis** impairs venous return: increased hydrostatic pressure. {OT} (Sec. III)"},
      {q:"A burn patient has local swelling around the wound within hours. Which mechanism dominates?", lvl:3, opts:["Low albumin synthesis","RAAS activation from the kidney","Lymph node dissection","Increased vascular permeability"], a:3, r:"Pattern: cause-directed. Inflammatory edema: arteriolar vasodilation and increased **vascular permeability**. (Sec. III)"},
      {q:"Near drowning causes pulmonary edema mainly through which category in the Batch 2028 notes?", lvl:3, opts:["Epithelial damage","Lymphatic obstruction","Reduced oncotic pressure","Sodium retention"], a:0, r:"Pattern: less common indication. **Epithelial damage**: irritant gases and **near drowning**. {OT} (Sec. III)"},
      {q:"ARDS and endotoxemia cause edema through:", lvl:3, opts:["Epithelial damage first","Endothelial damage","Lymphatic blockage","Arteriolar dilation"], a:1, r:"Pattern: classification. **Endothelial damage**: ARDS, endotoxemia, fat embolism. {OT} (Sec. III)"},
      {q:"A pelvic lymph node dissection for endometrial cancer is followed by leg swelling. Why?", lvl:3, opts:["A DVT is certain after surgery","Hypoalbuminemia","Impaired lower extremity lymph drainage","Heart failure from the anesthesia"], a:2, r:"Pattern: adverse effect to culprit. **Lymph node dissection in endometrial cancer** affects drainage of the lower extremities. (Sec. III)"},
      {q:"A patient with renal failure and high salt intake develops edema. Which category from Table No. 9?", lvl:3, opts:["Lymphatic obstruction","Inflammation","Arteriolar dilation","Sodium retention"], a:3, r:"Pattern: classification. Excessive salt intake with renal insufficiency: **sodium retention**. (Sec. III)"},
      {q:"Why are pressure stockings advised for venous insufficiency?", lvl:3, opts:["They help fluid return from dependent areas","They raise serum albumin levels","They kill filarial worms","They block RAAS activation in the kidney"], a:0, r:"Pattern: safety. Stockings prevent stagnation of fluid in dependent areas. (Sec. IV)"},
      {q:"An edematous diabetic foot wound is slow to heal and antibiotics seem ineffective. Which correlation explains both?", lvl:4, opts:["Edema increases oxygen supply to the wound","Edema impairs healing and blocks antibiotic delivery","Edema is always protective","Edema raises albumin and antibodies locally"], a:1, r:"Pattern: symptom to serious outcome. Edema **impairs wound healing** and **interrupts clearing of infection** (antibiotics may not reach the area). {OT} (Sec. IV)"},
      {q:"A child with nephrotic syndrome first shows swelling where?", lvl:3, opts:["Brain","The scrotum only","Eyelids (periorbital)","The liver capsule"], a:2, r:"Pattern: symptom recognition. Renal edema appears first in loose connective tissue such as the eyelids. (Sec. IV)"},
      {q:"Which finding best distinguishes elephantiasis from simple venous edema?", lvl:3, opts:["Bilateral legs","Pitting that refills after pressure","Swelling that is worse at the end of the day","Hardening, hyperkeratosis, hyperpigmentation"], a:3, r:"Pattern: same class, one discriminator. Filarial lymphedema shows hardening of tissues, **hyperpigmentation** and **hyperkeratosis**. (Sec. IV)"},
      {q:"A patient's chest X-ray shows a white lower thorax on both sides with dyspnea. Next management described in the trans?", lvl:3, opts:["Drain the fluid","Give antihelminthics","Restrict protein","Observe only"], a:0, r:"Pattern: management. In bilateral pleural effusion, the fluid is drained to let the lungs expand. {OT} (Sec. II)"},
      {q:"Why does pulmonary edema cause dyspnea?", lvl:3, opts:["Fluid raises lung compliance","Fluid in alveoli blocks O2 and CO2 exchange","Fluid widens the airways","Fluid dissolves the surfactant layer only"], a:1, r:"Pattern: mechanism to symptom. Air is replaced by fluid; oxygen exchange cannot take place. (Sec. II)"},
      {q:"Which skin change suggests congestion rather than hyperemia?", lvl:3, opts:["Warm erythema","Bright red flush","Bluish cyanosis","Pallor with pain"], a:2, r:"Pattern: same class, one discriminator. Congestion: darker unoxygenated blood, **cyanosis**. (Sec. V)"},
      {q:"Hyperemia and congestion share which feature?", lvl:3, opts:["Both are passive","Both are driven by arteriolar dilation","Both cause cyanosis of the skin","Both increase blood volume in tissue"], a:3, r:"Pattern: same class. Both are associated with **increased blood volume**, with different mechanisms. (Sec. V)"},
      {q:"Lung biopsy shows engorged capillaries, alveolar septal edema and focal hemorrhage, without heart failure cells. Interpretation?", lvl:3, opts:["Acute pulmonary congestion","Chronic pulmonary congestion","Pneumonia","Infarction"], a:0, r:"Pattern: histology recognition. Engorged capillaries, septal edema and focal hemorrhages without heart failure cells: **acute pulmonary congestion**. (Sec. V)"},
      {q:"What do hemosiderin-laden macrophages in the lungs tell a pathologist?", lvl:3, opts:["Recent acute hyperemia of the lung","Chronic congestion with repeated bleeding","Active bacterial pneumonia with abscess","Fat embolism"], a:1, r:"Pattern: test interpretation. **Heart failure cells** show congestion with RBC breakdown over time. (Sec. V)"},
      {q:"Which liver zone shows necrosis in chronic passive congestion?", lvl:3, opts:["Periportal","Subcapsular rim","Centrilobular","Random"], a:2, r:"Pattern: tissue vulnerability. **Centrilobular necrosis** with hemorrhage and HL macrophages. (Sec. V)"},
      {q:"A heart failure patient's lungs and liver both show chronic changes. Which statement fits?", lvl:4, opts:["Only the lung is affected in heart failure","Only the liver is affected","Neither organ congests","Both congest chronically in heart failure"], a:3, r:"Pattern: integration. In **heart failure** there is usually chronic congestion of both the liver and lungs. Links to MED20. (Sec. V)"},
      {q:"A student calls ascites “edema of the abdomen.” What is the more precise term?", lvl:3, opts:["An effusion in the peritoneal cavity","Hyperemia of the bowel","Lymphedema of the abdominal wall","A transudate in the interstitial tissue"], a:0, r:"Pattern: definition. **Ascites** is an effusion specific to the **peritoneal cavity**. {OT} (Sec. II)"},
      {q:"Why does the trans call brain edema life threatening while ascites is tolerated?", lvl:3, opts:["The brain fluid is always infected","The skull cannot expand, so herniation follows","Ascites is always small","Brain edema lowers serum albumin and pressure"], a:1, r:"Pattern: symptom to serious outcome. The cranium cannot expand, unlike the peritoneal cavity, leading to **brain herniation**. (Sec. IV)"},
      {q:"In localized edema after breast cancer surgery, what happens to the operative site over time?", lvl:3, opts:["Lymph vessels regrow quickly and fully","Albumin rises","Fibrosis further compromises drainage","Arterioles constrict"], a:2, r:"Pattern: course. Post-surgery, there will be fibrosis that compromises drainage. {OT} (Sec. III)"},
      {q:"Exposure to heat reddens the skin and causes mild swelling. Which category?", lvl:3, opts:["Lymphatic obstruction","Reduced oncotic pressure","Sodium retention","Arteriolar dilation"], a:3, r:"Pattern: classification. **Heat** causes **arteriolar dilation**, raising hydrostatic pressure. (Sec. III)"}
    ]}
  ],
  match: [
    {id:"m4.2-match1", title:"Mechanism and example", left:"Mechanism", right:"Example", pairs:[
      ["Increased hydrostatic pressure","Deep vein thrombosis"],["Reduced plasma oncotic pressure","Nephrotic syndrome"],["Sodium retention","Renal insufficiency with salt intake"],["Lymphatic obstruction","Filariasis"],["Inflammatory","Acute inflammation"]
    ]},
    {id:"m4.2-match2", title:"Edema finding and clue", left:"Finding", right:"Clue", pairs:[
      ["Periorbital edema","Kidney problem"],["Bipedal edema","Dependent areas"],["Pleural effusion","Opaque white X-ray"],["Chylothorax","Lymphatic fluid in pleura"],["Brain edema","Narrowed sulci, widened gyri"]
    ]},
    {id:"m4.2-match3", title:"Hyperemia versus congestion", left:"Feature", right:"Process", pairs:[
      ["Active, arteriolar dilatation","Hyperemia"],["Passive, venules","Congestion"],["Heart failure cells","Chronic pulmonary congestion"],["Nutmeg liver","Chronic passive hepatic congestion"]
    ], extra:["Acute hepatitis"]}
  ]
}
});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PATHO20|m4.2", value: {
  title: "M4.2 · Edema, Effusions, Hyperemia and Congestion",
  tables: [
    {title: "Mechanisms of edema", head: ["Mechanism", "Examples"], rows: [
      ["Increased hydrostatic pressure", "DVT, CHF, cirrhosis, constrictive pericarditis, heat"], ["Reduced oncotic pressure", "Nephrotic syndrome, cirrhosis, Kwashiorkor"], ["Sodium retention", "Renal insufficiency, RAAS in heart failure"], ["Lymphatic obstruction", "Filariasis, tumor, surgery, radiation"], ["Inflammation", "Acute inflammation"]
    ]},
    {title: "Edema fluids", head: ["Feature", "Transudate", "Exudate"], rows: [
      ["Protein", "Poor", "Rich"], ["Cells", "Few", "Neutrophils"]
    ]},
    {title: "Hyperemia vs congestion", head: ["Feature", "Hyperemia", "Congestion"], rows: [
      ["Process", "Active", "Passive"], ["Vessel", "Arterioles", "Venules"], ["Color", "Erythema", "Cyanosis"]
    ]},
    {title: "Chronic congestion", head: ["Organ", "Hallmark"], rows: [
      ["Lung", "Thickened septa, heart failure cells"], ["Liver", "Nutmeg liver, centrilobular necrosis"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
