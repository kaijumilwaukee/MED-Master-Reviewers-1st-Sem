// PED20 M16.1 · Pediatric Therapeutics 1
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m16.1", short: "M16.1 · Pediatric Therapeutics 1", meta: "Module 16.1 · Dr. Brian Tiopengco · July 21, 2026", look: "vivid", sections: [
  {id: "m16.1-s1", title: "I. A Child Is Not a Miniature Adult", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Tiopengco, notes from Batch 2028, and Nelson Textbook of Pediatrics, 22nd ed. (2024). Pictures of tables were typed out."},
    {t: "prose", text: "Pediatric patients are a **special population** for drug therapy, because anatomy and physiology change during childhood and alter **pharmacokinetics** (what the body does to the drug) and **pharmacodynamics** (what the drug does to the body)."},
    {t: "list", items: ["Doses must be **studied and calculated**, not extrapolated from the adult dose.", "Half of the adult dose is wrong. An adult takes 500 mg of paracetamol, but 250 mg is not automatically right for a child.", "Pediatrics covers birth to 18 years and 364 days, below 19 years. Some institutions include 19 years."]},
    {t: "table", title: "ICH E11 classification (the one used for uniformity)", head: ["Class", "Age"], rows: [
      ["**Preterm newborn**", "Born before term"],
      ["**Newborn**", "**0 to 28 days**"],
      ["**Infant**", "Above 28 days to **12 months**"],
      ["**Toddler**", "Above 12 to **23 months**"],
      ["**Preschool child**", "**2 to 5 years**"],
      ["**School age**", "**6 to 11 years**"],
      ["**Adolescent**", "**12 to 18 years**"]
    ], noFolders: true, widths: [45, 55], pad: "tight", fromFig: "Table No. 1", caption: "ICH, International Conference on Harmonization."},
    {t: "table", title: "Adolescent stages (WHO)", head: ["Stage", "Age"], rows: [
      ["Early", "9 to 13 years"],
      ["Middle", "13 to 16 years"],
      ["Late", "17 to 19 years"]
    ], noFolders: true, widths: [45, 55], pad: "tight", fromFig: "Table No. 2"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does ICH group by age and not weight? 2. Why must every health professional know these changes?", answer: "1. Organ maturity follows age. Two infants of the same weight, one preterm and one term, clear a drug very differently. 2. They change the drug level in plasma or tissue, so the same mg/kg can be too little or toxic."}
  ]},
  {id: "m16.1-s2", title: "II. Central Nervous System", blocks: [
    {t: "prose", text: "The **blood-brain barrier (BBB)** keeps many drugs and toxins out of the brain. It is **not well developed in children**, and is **underdeveloped in premature infants**, because connective tissue is not yet strong."},
    {t: "flow", title: "Why drugs reach a newborn's brain", nodes: [
      {t: "Immature barrier", sub: "Preterm and young infants"},
      {t: "Drug or toxin enters", sub: "More easily than in adults"},
      {t: "High brain level", sub: "At a usual dose"},
      {t: "Neurologic side effects", sub: "More common and stronger"}
    ]},
    {t: "list", items: ["Use **extreme caution**. Drugs with neurologic side effects need careful dose, frequency and duration.", "Side effects are **more pronounced in neonates**."]},
    {t: "note", label: "Source note", text: "The trans writes neonates as birth to 18 days. Its own table and ICH use 0 to 28 days."},
    {t: "note", label: "AI explains", text: "The same open barrier explains kernicterus from unbound bilirubin, and why penicillins and cephalosporins reach the cerebrospinal fluid well in neonatal meningitis."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is a sedating antihistamine unsafe in a young infant? 2. Is an open barrier ever useful?", answer: "1. More drug enters the brain, so drowsiness can turn into apnea. 2. Yes. Antibiotics for meningitis pass more easily."}
  ]},
  {id: "m16.1-s3", title: "III. Heart and Fetal Circulation", blocks: [
    {t: "prose", text: "At birth the **right ventricle** has been pumping against systemic pressure, so it is only **25% smaller** than the left. After the pulmonary circulation is established, the left grows fast and is about **twice the right by 2 years**."},
    {t: "table", title: "Fetal shunts and vessels", head: ["Structure", "Function before birth", "What closes it", "Remnant"], rows: [
      ["**Foramen ovale**", "Right atrium to left atrium, **bypasses the lungs**. At the level of the 3rd intercostal space, about 5 x 4 mm", "First breaths raise pulmonary venous flow and **left atrial pressure**, which pushes the septum primum shut", "**Fossa ovalis**"],
      ["**Ductus arteriosus**", "Pulmonary trunk to the arch of the aorta, 8 to 12 mm long", "**Oxygen** and ~~bradykinin~~ from the lungs constrict its smooth muscle", "**Ligamentum arteriosum**"],
      ["**Ductus venosus**", "Umbilical venous blood to the inferior vena cava, **bypasses the liver**", "Closes in the **first week** in term neonates, later in preterm", "**Ligamentum venosum**"],
      ["**Umbilical arteries**", "Continuation of the internal iliac arteries", "Smooth muscle constricts at birth", "**Medial umbilical ligaments**, under the medial umbilical folds"],
      ["**Umbilical vein**", "Umbilicus to the porta hepatis, within the falciform ligament", "Contracts after birth", "**Ligamentum teres** (round ligament of the liver)"]
    ], noFolders: true, widths: [19, 33, 29, 19], pad: "snug", minW: 680},
    {t: "figure", slot: "m16.1-m161-f1", label: "Figure No. 1", caption: "Ductus venosus.", describes: "Umbilical vein joins the portal vein and passes through the ductus venosus to the inferior vena cava."},
    {t: "flow", title: "Closing the foramen ovale", nodes: [
      {t: "First breath", sub: "Lungs open"},
      {t: "Pulmonary flow rises", sub: "More blood returns"},
      {t: "Left atrial pressure rises", sub: "Above the right"},
      {t: "Septum primum closes the flap", sub: "Functional closure"},
      {t: "Tissue seals", sub: "Fossa ovalis"}
    ]},
    {t: "list", items: ["The foramen is obliterated in 3% of infants by 2 weeks and 10% by 16 weeks. In some it never closes, leaving a congenital defect.", "**Ductus arteriosus**: a murmur may be heard. It may close on its own in days to weeks, so monitor for at least 6 weeks. No immediate treatment unless other problems need it."]},
    {t: "note", label: "AI suggests", text: "The trans lists the foramen ovale remnant as foramen ovalis in the summary and as fossa ovalis in the text. Fossa ovalis is correct. It also says an open foramen leads to congenital heart failure. Most are harmless patent foramen ovale, and a true defect is an atrial septal defect."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does indomethacin or ibuprofen close a ductus? 2. When do we want it open?", answer: "1. Prostaglandin E2 keeps it open. These drugs block its production. 2. In duct-dependent heart disease. Prostaglandin E1 is given until surgery."}
  ]},
  {id: "m16.1-s4", title: "IV. Vital Signs by Age", blocks: [
    {t: "prose", text: "Vital signs must be judged **by age**: what is normal for one patient may be abnormal for another."},
    {t: "table", title: "Pediatric vital signs", head: ["Age", "Heart rate", "Systolic BP (mmHg)", "Respiratory rate", "Blood volume (mL/kg)"], rows: [
      ["**Neonate**", "100 to 160", "60 to 90", "**30 to 60**", "90"],
      ["**Infant**", "90 to 120", "80 to 100", "30 to 40", "80"],
      ["2 to 5 years", "95 to 140", "80 to 120", "20 to 30", "80"],
      ["5 to 12 years", "80 to 120", "90 to 110", "15 to 20", "80"],
      ["**Above 12 years**", "60 to 100", "100 to 120", "12 to 15", "70"]
    ], noFolders: true, widths: [22, 18, 22, 18, 20], pad: "tight", fromFig: "Table No. 3", minW: 560},
    {t: "table", title: "AHA and AAP: heart rate", head: ["Age", "Awake", "Mean", "Sleeping"], rows: [
      ["Newborn to 3 months", "85 to 205", "140", "80 to 160"],
      ["3 months to 2 years", "100 to 190", "130", "75 to 160"],
      ["2 to 10 years", "60 to 140", "80", "60 to 90"],
      ["Above 10 years", "60 to 100", "75", "50 to 90"]
    ], noFolders: true, widths: [34, 24, 18, 24], pad: "tight", fromFig: "Figure No. 2"},
    {t: "table", title: "AHA and AAP: respiratory rate", head: ["Age", "Breaths per minute"], rows: [
      ["Infant, below 1 year", "30 to 60"],
      ["Toddler, 1 to 3 years", "24 to 40"],
      ["Preschooler, 4 to 5 years", "22 to 34"],
      ["School age, 6 to 12 years", "18 to 30"],
      ["Adolescent, 13 to 18 years", "12 to 16"]
    ], noFolders: true, widths: [56, 44], pad: "tight", fromFig: "Figure No. 2"},
    {t: "table", title: "Normal blood pressure by age (mmHg)", head: ["Age", "Systolic, female", "Systolic, male", "Diastolic, female", "Diastolic, male"], rows: [
      ["Neonate, 1 day", "60 to 76", "60 to 74", "31 to 45", "30 to 44"],
      ["Neonate, 4 days", "67 to 83", "68 to 84", "37 to 53", "35 to 53"],
      ["1 month", "73 to 91", "74 to 94", "36 to 56", "37 to 55"],
      ["3 months", "78 to 100", "81 to 103", "44 to 64", "45 to 65"],
      ["6 months", "82 to 102", "87 to 105", "46 to 66", "48 to 68"],
      ["1 year", "86 to 104", "85 to 103", "40 to 58", "37 to 56"],
      ["2 years", "88 to 105", "88 to 106", "45 to 63", "42 to 61"],
      ["7 years", "96 to 113", "97 to 115", "57 to 75", "57 to 76"],
      ["15 years", "110 to 127", "113 to 131", "65 to 83", "64 to 83"]
    ], noFolders: true, widths: [24, 19, 19, 19, 19], pad: "tight", fromFig: "Figure No. 2", minW: 560},
    {t: "table", title: "Systolic BP that means hypotension", head: ["Age", "Below"], rows: [
      ["**Term neonate, 0 to 28 days**", "**60 mmHg**"],
      ["**Infant, 1 to 12 months**", "**70 mmHg**"],
      ["**1 to 10 years**", "70 + (2 x age in years)"],
      ["**Above 10 years**", "**90 mmHg**"]
    ], noFolders: true, widths: [56, 44], pad: "snug", fromFig: "Figure No. 2"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is the infant heart rate so high? 2. Why is hypotension a late sign?", answer: "1. The small heart cannot raise its stroke volume much, so output depends on rate. Bradycardia means low output. 2. Children constrict vessels and raise heart rate well. BP falls only when these fail."}
  ]},
  {id: "m16.1-s5", title: "V. Respiratory System", blocks: [
    {t: "table", title: "Child vs adult airway", head: ["Feature", "Child", "Adult"], rows: [
      ["Narrowest point (key)", "**Cricoid cartilage**, below 5 years", "Vocal cords"],
      ["Larynx", "**Anterior and cephalad, C3 to C4**", "C6"],
      ["Tongue", "Relatively large", "In proportion"],
      ["Nares", "Small", "Larger"],
      ["Trachea and neck", "Short", "Longer"],
      ["Chest shape", "Rounder", "Flattened"]
    ]},
    {t: "figure", slot: "m16.1-m161-f3", label: "Figure No. 3", caption: "Neonatal thorax compared with an adult thorax.", describes: "Cross-sections: the infant chest is round, the adult chest is wide and flat."},
    {t: "list", items: ["Up to 5 years a child **may be an obligate nasal breather**, so even a small nasal blockage causes distress.", "**Alveoli** keep growing in number and size until about 8 years.", "At term, **surface-active proteins (surfactant)** keep the airways open. They are deficient in premature neonates.", "The chest wall is **very compliant** and collapses during negative intrathoracic pressure, so the **work of breathing** is greater.", "**Type 1 muscle fibers** resist fatigue. They are not prominent in the intercostals and diaphragm until about 2 years."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does 1 mm of swelling matter more in an infant? 2. Why do infants tire and stop breathing?", answer: "1. Resistance rises steeply as the radius falls. The same edema that an adult barely feels can block an infant. 2. They have few fatigue-resistant fibers and a soft chest wall that wastes effort."}
  ]},
  {id: "m16.1-s6", title: "VI. Mouth, Esophagus and Stomach", blocks: [
    {t: "list", items: ["**Tongue**: large, short and broad, all within the mouth. It starts to descend in the first year. By 4 years the posterior third forms part of the front wall of the pharynx.", "**Suckling**: the high larynx rises further, so fluid passes straight into the pharynx. The infant can feed and breathe at the same time."]},
    {t: "table", title: "Child vs adult upper GI tract", head: ["Feature", "Newborn", "Adult"], rows: [
      ["Esophagus level (key)", "**C4 to T9**, 8 to 10 cm", "**C6 to T11**"],
      ["Esophageal constrictions", "Same", "Same"],
      ["Stomach capacity", "About 5 mL at birth, 30 mL in a term baby, **100 mL by week 4**", "About **1 liter**"],
      ["Abdomen", "Broader than long", "Rectangular, long axis vertical"]
    ]},
    {t: "prose", text: "Open procedures use a **transverse supraumbilical incision**, because the abdomen is broad."},
    {t: "head", text: "Stomach", lvl: 1},
    {t: "list", items: ["Lies under the liver, with its front almost all covered by the **left lobe**.", "Distends **fivefold** in the first few days of feeding.", "Acid secretion starts on the first day.", "Average gastric emptying time is **4 hours**."]},
    {t: "figure", slot: "m16.1-m161-f4", label: "Figure No. 4", caption: "Newborn's stomach capacity.", describes: "Day 1 calamansi 5 to 7 mL, day 3 siniguelas 22 to 27 mL, 1 week kamatis 45 to 60 mL, 1 month egg 80 to 150 mL."},
    {t: "prose", text: "Do not force a baby to finish **1 oz (30 mL)** in the first 2 to 3 days. By the end of the first month the average is **100 mL or 3 oz**."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do newborns feed so often? 2. Why does overfeeding cause regurgitation?", answer: "1. A stomach that holds 5 to 7 mL on day 1 empties quickly. 2. Volume beyond capacity goes back up through a weak lower sphincter."}
  ]},
  {id: "m16.1-s7", title: "VII. Intestine, Liver and Peritoneal Cavity", blocks: [
    {t: "table", title: "Lower GI tract of the newborn", head: ["Organ", "Features"], rows: [
      ["**Small intestine**", "**300 to 350 cm** at term, fewer and less marked circular folds, little mesenteric fat, lies more transverse because the bladder is abdominal"],
      ["**Large intestine**", "About **60 cm**, poorly developed muscularis, long transverse colon, short ascending and descending colon, smooth outline. Haustra appear over the first 6 months"],
      ["**Liver**", "**4% of body weight** (adult 2.5 to 3%). Right lobe below the costal margin, near the iliac crest. Left lobe may reach the lateral wall, over stomach and spleen"],
      ["**Gallbladder**", "Mostly embedded in the liver, does not reach its edge. Like an adult's after 2 years"],
      ["**Peritoneal cavity**", "The anterior wall bulges to hold the bladder, uterus and ovaries, which are pelvic in adults. The flat diaphragm pushes down on the supracolic compartment"]
    ], noFolders: true, widths: [24, 76], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is a palpable liver edge normal in an infant? 2. Why does a smooth colon matter on X-ray?", answer: "1. The liver is large for the body and reaches below the ribs. 2. Without haustra, small and large bowel look alike in a newborn, so obstruction is hard to locate."}
  ]},
  {id: "m16.1-s8", title: "VIII. Genitourinary System", blocks: [
    {t: "table", title: "Genitourinary features of the newborn", head: ["Organ", "Features"], rows: [
      ["**Kidney**", "**Lobulated**, wide ureters, under relatively large adrenal glands"],
      ["**Bladder**", "Abdominal. Empty, its apex is midway between pubis and umbilicus. Full, it may reach the umbilicus. Only the back is covered with peritoneum. **Truly pelvic by about 6 years**"],
      ["**Ovaries**", "About 0.3 g, larger than the testes. In the iliac fossae at birth, pelvic in early childhood. All primary oocytes are present after the first trimester"],
      ["**Uterus**", "2.5 to 5 cm long, 2 cm wide, cervix is two-thirds. **Shrinks by a third after birth** as maternal hormones leave, until puberty"],
      ["**Testes**", "At the deep ring by the 6th month. Descended at birth in 98% of term and 80% of preterm babies"],
      ["**Processus vaginalis**", "Collapsed at birth. 80% obliterated 10 to 20 days after birth"],
      ["**Inguinal canal**", "Similar to the adult. The internal and external rings rarely overlap"]
    ], noFolders: true, widths: [24, 76], pad: "snug"},
    {t: "note", label: "AI suggests", text: "Most embryology texts place the full number of primary oocytes at about the fifth month of gestation, not after the first trimester."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why can urine be taken by suprapubic aspiration in an infant? 2. Why are hernias common in preterm boys? 3. Why may a newborn girl have slight vaginal bleeding?", answer: "1. The bladder is abdominal, right behind the lower wall. 2. The processus vaginalis has had no time to close. 3. Maternal estrogen is withdrawn and the uterus shrinks."}
  ]},
  {id: "m16.1-s9", title: "IX. Musculoskeletal System", blocks: [
    {t: "list", items: ["Before birth the fetus is weightless in the amniotic sac and can take any position and still develop normally.", "The normal skull is **circular** in cross-section. Many **premature skulls are elliptical**.", "**All bones make blood in children.** In adults this is limited to the red marrow of ribs, sternum, vertebrae, and proximal humerus and femur."]},
    {t: "table", title: "Spinal curves", head: ["Curve", "When"], rows: [
      ["**Thoracic**", "First, concave anteriorly"],
      ["**Cervical**", "About **3 months**, with head control"],
      ["**Lumbar**", "About 1 year, with walking"]
    ], noFolders: true, widths: [40, 60], pad: "snug"},
    {t: "table", title: "Upper vs lower limbs of the newborn", head: ["Feature", "Upper", "Lower"], rows: [
      ["Development (key)", "Well developed, long", "Under-developed"],
      ["Position", "Elbow lacks the last **15 degrees** of extension", "Flexed and abducted"],
      ["Note", "Strong **grasp reflex**, can support its own weight", "Look **bowed**: the medial head of the gastrocnemius is immature"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is the tibia used for intraosseous access? 2. Are bowed legs in an infant rickets?", answer: "1. It has red marrow with a rich blood supply in a child. 2. Usually not. They are physiologic and straighten after walking."}
  ]},
  {id: "m16.1-s10", title: "X. Pharmacokinetics: Oral Absorption", blocks: [
    {t: "figure", slot: "m16.1-m161-f5", label: "Figure No. 5", caption: "Developmental pharmacokinetics overview.", describes: "Panels: metabolic capacity, distribution sites, gastrointestinal function, renal function, integumentary development by age."},
    {t: "prose", text: "**Absorption** is mostly by **passive diffusion**, with some active transport or facilitated diffusion. Growth and disease (inflammatory bowel disease, diarrhea) change **bioavailability**, the share of the dose that reaches the blood."},
    {t: "table", title: "Gastric pH by age", head: ["Age", "Gastric pH"], rows: [
      ["**At birth**, term", "**6 to 8**"],
      ["Within a few hours", "2 to 3"],
      ["**After 24 hours**", "**Drifts upward**, since parietal cells are immature"],
      ["Next months", "Falls as parietal cells mature"],
      ["**3 to 7 years**", "**Adult level**"]
    ], noFolders: true, widths: [44, 56], pad: "snug"},
    {t: "table", title: "Effect of a high gastric pH", head: ["Drug", "Change", "Result"], rows: [
      ["**Acid-labile**: penicillin, ampicillin", "Less is destroyed", "**Higher** oral bioavailability"],
      ["**Weak acids**: phenobarbital, phenytoin", "More is ionized", "**Lower** absorption, may need a larger dose"]
    ], noFolders: true, widths: [38, 28, 34], pad: "snug"},
    {t: "list", items: ["**Gastric emptying** is prolonged from reduced motility, which delays the drug reaching the intestine. It reaches or exceeds adult rates by 6 to 8 months.", "**Intestinal transit** is faster in older infants and young children. Contact time is shorter, so **phenytoin and sustained-release forms** are absorbed less.", "**Bile**: neonates, more so if premature, have a small **bile acid pool**, so **lipophilic drugs** dissolve and absorb poorly."]},
    {t: "table", title: "Developmental changes in intestinal absorption", head: ["Factor", "Neonate", "Infant", "Children"], rows: [
      ["**Gastric pH**", "Above 5", "4 to 2", "2 to 3, normal"],
      ["**Gastric emptying time**", "Irregular", "Increased", "Slightly increased"],
      ["**Intestinal motility**", "Reduced", "Increased", "Slightly increased"],
      ["**Intestinal surface area**", "Reduced", "Near adult", "Adult"],
      ["**Microbial colonization**", "Reduced", "Near adult", "Adult"],
      ["**Biliary function**", "Immature", "Near adult", "Adult"]
    ], noFolders: true, widths: [28, 24, 24, 24], pad: "snug", fromFig: "Table No. 4", minW: 520},
    {t: "prose", text: "**Bottom line**: in neonates the oral route is **erratic**. In infants and children it is effective. {OT}"},
    {t: "note", label: "Source note", text: "Table No. 4 labels its last row serum free fatty acids. The lecture notes below it describe that row as biliary function. The notes also say to use the oral route as the primary route in neonates, which contradicts their own conclusion that oral absorption is erratic."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does an alkaline stomach reduce phenytoin absorption? 2. Why are sustained-release tablets a poor choice in toddlers?", answer: "1. A weak acid is ionized at high pH, and ionized drug crosses membranes poorly. 2. The tablet passes out before it finishes releasing the drug."}
  ]},
  {id: "m16.1-s11", title: "XI. Other Routes of Absorption", blocks: [
    {t: "prose", text: "IV is the most dependable route, with 100% bioavailability. Absorption by other routes also changes with development."},
    {t: "table", title: "Influence of age on absorption by route", head: ["Route", "Neonate", "Infant", "Children"], rows: [
      ["**Oral**", "**Erratic**", "Increased", "Near adult"],
      ["**Intramuscular**", "**Variable**", "Increased", "Near adult"],
      ["**Percutaneous**", "**Increased**", "Increased", "Near adult"],
      ["**Rectal**", "**Very efficient**", "Efficient", "Near adult"]
    ], noFolders: true, widths: [28, 24, 24, 24], pad: "snug", fromFig: "Table No. 5", minW: 520},
    {t: "table", title: "Why the neonate differs", head: ["Route", "Mechanism"], rows: [
      ["**Intramuscular**", "Low muscle blood flow in the first days, weak contractions to spread the drug, and more water per unit of muscle"],
      ["**Percutaneous**", "**More hydrated stratum corneum**, so more is absorbed"],
      ["**Rectal and buccal**", "**Higher mucosal permeability**"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "prose", text: "IM bioavailability becomes like that of children as muscle blood flow rises in infancy. A **disease** that changes a barrier, or the time the drug stays at the site, further changes bioavailability and effect. {OT}"},
    {t: "note", label: "AI explains", text: "The infant also has a large skin surface for its weight. That is why topical steroids, boric acid, hexachlorophene and povidone-iodine can cause systemic toxicity in newborns."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is rectal diazepam useful in a seizing infant? 2. Why avoid IM drugs in a shocked neonate?", answer: "1. The rectum absorbs it well and no vein is needed. 2. Poor muscle flow holds the drug, then releases it all at once when perfusion returns."}
  ]},
  {id: "m16.1-s12", title: "XII. Drug Distribution and Body Water", blocks: [
    {t: "prose", text: "**Distribution** depends on the drug (molecular size, partition coefficient, pKa) and on the body: transporters, protein binding, blood and tissue pH, perfusion. Changes with age come mainly from **body composition** and **plasma proteins**."},
    {t: "figure", slot: "m16.1-m161-f6", label: "Figure No. 6", caption: "Total body water by age.", describes: "TBW falls from fetus to 1 year. ECF is above ICF at birth and the lines cross in infancy."},
    {t: "table", title: "Body water by age", head: ["Age", "Total body water", "Notes"], rows: [
      ["**Birth**", "**80 to 90%** of body weight", "ECF 40 to 50%, ICF 30 to 40%"],
      ["**About 6 months**", "Falling", "Switch from mostly **ECF to mostly ICF**"],
      ["**12 months**", "60 to 70%", ""],
      ["**Adolescent**", "About 60%", "Differs by sex"]
    ], noFolders: true, widths: [26, 34, 40], pad: "snug"},
    {t: "table", title: "Water and solids", head: ["Group", "Water", "Solids"], rows: [
      ["Infant", "70 to 80%", "20 to 30%"],
      ["Adult", "50 to 60%", "40 to 50%"],
      ["Older adult", "45 to 55%", "45 to 55%"]
    ], noFolders: true, widths: [40, 30, 30], pad: "tight", fromFig: "Figure No. 7"},
    {t: "prose", text: "The **volume of distribution (Vd)** is the volume a drug seems to spread in. **Aminoglycosides** stay in the ECF: Vd is 0.4 to 0.7 L/kg in neonates and infants and **0.2 to 0.3 L/kg in adults**."},
    {t: "table", title: "Effect on dose in the neonate", head: ["Drug type", "Neonate", "Dose effect"], rows: [
      ["**Hydrophilic** (gentamicin)", "More water, **larger Vd**", "**Larger mg/kg dose**, longer interval"],
      ["**Lipophilic** (diazepam)", "Less fat, smaller Vd", "Lower dose may be enough"]
    ], noFolders: true, widths: [32, 34, 34], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why a larger mg/kg but a longer interval for gentamicin? 2. What happens to Vd in dehydration?", answer: "1. The larger water space dilutes each dose. The immature kidney clears it slowly. 2. It shrinks, so the peak level rises."}
  ]},
  {id: "m16.1-s13", title: "XIII. Protein Binding and Transporters", blocks: [
    {t: "prose", text: "Albumin, total proteins and total globulins (such as ~~alpha-1-acid glycoprotein~~) bind drugs in plasma. **Only free, unbound drug** leaves the vessels and reaches its receptor."},
    {t: "list", items: ["**Amount** of protein and available binding sites.", "**Shape** of the protein: less binding of acidic drugs to glycated albumin in poorly controlled diabetes.", "**Disease** that lowers protein (ascites, major burns, chronic malnutrition, liver failure) or changes it (diabetes, uremia).", "**Competitors** for binding, from the body or from outside."]},
    {t: "table", title: "Factors in drug binding by age", head: ["Factor", "Neonate", "Infant", "Children"], rows: [
      ["**Plasma albumin**", "**Reduced**", "Near adult", "Near adult"],
      ["**Fetal albumin**", "See note", "Absent", "Absent"],
      ["**Total proteins**", "Reduced", "Decreased", "Near adult"],
      ["**Total globulins**", "Reduced", "Decreased", "Near adult"],
      ["**Serum globulins**", "Increased", "Normal", "Adult"],
      ["**Serum free fatty acids**", "**Increased**", "Normal", "Adult"]
    ], noFolders: true, widths: [28, 24, 24, 24], pad: "snug", fromFig: "Table No. 7", minW: 520},
    {t: "note", label: "AI suggests", text: "The trans marks fetal albumin as reduced in the neonate. Nelson lists it as present, and it binds weakly. The row for serum globulins as increased conflicts with total globulins as reduced. In Nelson that row is serum bilirubin."},
    {t: "prose", text: "**Transporters** such as ~~P-glycoprotein~~, MDR1 and MDR2 (multidrug resistance) decide how far drugs cross membranes, and whether they enter or are pushed out of cancer cells, microorganisms and the blood-brain barrier."},
    {t: "flow", title: "Displacement in the newborn", nodes: [
      {t: "Low albumin", sub: "Few binding sites"},
      {t: "Drug competes", sub: "Sulfonamide, ceftriaxone"},
      {t: "Free bilirubin rises", sub: "Not bound"},
      {t: "Crosses the immature barrier", sub: "Kernicterus"}
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why can a normal total phenytoin level be toxic in a neonate? 2. Why are sulfonamides avoided in newborns?", answer: "1. Less is bound, so the free part is larger. 2. They displace bilirubin from albumin."}
  ]},
  {id: "m16.1-s14", title: "XIV. Drug Metabolism", blocks: [
    {t: "prose", text: "**Metabolism** changes a molecule into a **more hydrophilic** form that is easier to excrete. The **liver** is the main organ. The kidney, small intestine, lung, adrenals, blood (phosphatases, esterases) and skin also take part."},
    {t: "table", title: "Phase I vs phase II", head: ["Feature", "Phase I", "Phase II"], rows: [
      ["Type (key)", "**Non-synthetic**", "**Synthetic**"],
      ["Reactions", "Oxidation, reduction, hydrolysis, hydroxylation", "Conjugation: glucuronidation, sulfation"],
      ["Product", "Often not yet polar enough", "Hydrophilic, ready to excrete"],
      ["In the newborn", "Reduced", "Reduced, varies by substrate"]
    ]},
    {t: "prose", text: "The **cytochromes P450 (CYPs)** are the most important, with at least 16 primary enzymes. Most human drug metabolism is by ~~CYP1A2~~, ~~CYP2C9~~, ~~CYP2C19~~, ~~CYP2D6~~, ~~CYP2E1~~ and ~~CYP3A4~~."},
    {t: "flow", title: "Phase I activity by age", nodes: [
      {t: "Birth", sub: "Low"},
      {t: "First 6 months", sub: "Rises"},
      {t: "First few years", sub: "Exceeds adult for some drugs"},
      {t: "Adolescence", sub: "Slows"},
      {t: "Late puberty", sub: "Adult level"}
    ], style: "pills"},
    {t: "prose", text: "At birth the **amount** of enzyme per liver weight is similar to the adult, but the **activity is reduced**. Drugs such as **phenytoin, caffeine and diazepam** are cleared slowly and last longer."},
    {t: "table", title: "Impact of development on metabolism", head: ["Enzyme activity", "Neonate", "Infant", "Children"], rows: [
      ["**CYP450**", "Reduced", "Increased", "Slightly increased"],
      ["**Phase II**", "Reduced", "Increased", "Near adult"],
      ["**Blood esterase**", "Reduced", "Normal by 1 year", "Adult"],
      ["**Presystemic**", "Reduced", "Increased (efficient)", "Near adult"]
    ], noFolders: true, widths: [28, 24, 24, 24], pad: "snug", fromFig: "Table No. 6, Table No. 8", minW: 520, caption: "Relative to the normal adult pattern. Data from Marshall PL, as cited in the trans."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why can a 3-year-old need more mg/kg of theophylline than an adult? 2. Why is caffeine given only once a day in preterm infants?", answer: "1. CYP activity exceeds the adult level in the first years, so the drug is cleared faster. 2. CYP1A2 matures late, so its half-life is several days."}
  ]},
  {id: "m16.1-s15", title: "XV. Drugs That Show Immature Metabolism", blocks: [
    {t: "table", title: "Drug comparison grid", head: ["Drug or substance", "Process", "Newborn or child"], rows: [
      ["**Paracetamol** (acetaminophen)", "Conjugation is delayed", "**Below 6 years: sulfation** predominates, so less toxic ~~NAPQI~~. Above 6 years: more CYP450, so more NAPQI {OT}"],
      ["**Bilirubin**", "Glucuronidation is delayed", "Physiologic jaundice"],
      ["**Morphine**", "Conjugation", "**Fully mature, even in preterm**"],
      ["**Local anesthetics**", "Hydrolysis by **blood esterases**, reduced", "**Prolonged effect**, higher sensitivity"],
      ["**Phenytoin, caffeine, diazepam**", "CYP oxidation, reduced", "Slow clearance, long half-life"]
    ], noFolders: true, widths: [26, 32, 42], pad: "snug", minW: 560, fromFig: "Table No. 9"},
    {t: "table", title: "Toxic dose of paracetamol", head: ["Age", "Toxic single dose"], rows: [
      ["**Below 6 years**", "**200 mg/kg**"],
      ["**Above 6 years**", "**150 mg/kg**"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "flow", title: "Why young children tolerate more", nodes: [
      {t: "Below 6 years", sub: "CYP isoforms not fully functional"},
      {t: "Sulfation and glucuronidation", sub: "Main pathways"},
      {t: "Little NAPQI", sub: "Glutathione is enough"},
      {t: "Higher toxic dose", sub: "200 mg/kg"}
    ]},
    {t: "note", label: "AI suggests", text: "The trans writes the toxic dose below 6 years as 200 mg and the recommended dose as 10 to 50 mg. These should be 200 mg/kg and 10 to 15 mg/kg per dose, every 4 to 6 hours. It also names CYP1A4, but the main enzyme that makes NAPQI is CYP2E1. Many texts state that morphine glucuronidation is present but still reduced in preterm infants, so start low and watch for apnea."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What is NAPQI? 2. What is the antidote?", answer: "1. N-acetyl-p-benzoquinone imine, the toxic product of paracetamol. Glutathione neutralizes it. When glutathione runs out, liver cells die. 2. N-acetylcysteine, which restores glutathione."}
  ]},
  {id: "m16.1-s16", title: "XVI. Elimination", blocks: [
    {t: "prose", text: "The **kidney** is the main organ of excretion. Its function starts in early fetal life and is complete by early childhood."},
    {t: "prose", text: "Renal clearance = (GFR + ATS) - ATR: glomerular filtration rate, plus active tubular secretion, minus active tubular reabsorption. **Only free drug** is filtered, secreted or reabsorbed."},
    {t: "table", title: "Maturation of renal function", head: ["Measure", "Birth", "Later"], rows: [
      ["**GFR**", "**2 to 4 mL/min/1.73 m²**, term and preterm", "8 to 20 by 2 to 3 days. Adult 120 mL/min at 3 to 5 months, or by 10 to 12 months"],
      ["**Renal plasma flow**", "**12 mL/min**", "Adult 140 mL/min by 1 year"],
      ["**2 to 5 years**", "", "GFR **may exceed the adult**, as with fever"]
    ], noFolders: true, widths: [24, 32, 44], pad: "snug"},
    {t: "list", items: ["Elimination depends on protein binding, renal blood flow, GFR and tubular secretion, and all change in the **first 2 years**.", "This is why dosing recommendations differ by age."]},
    {t: "table", title: "Impact of development on renal elimination", head: ["Process", "Neonate", "Infant", "Children"], rows: [
      ["**Glomerular filtration**", "Reduced", "Normal by 1 year", "Adult"],
      ["**Active tubular secretion**", "Reduced", "Near normal", "Adult"],
      ["**Active tubular reabsorption**", "Reduced", "Near normal", "Adult"],
      ["**Passive drug secretion**", "Reduced", "Increased", "Adult"],
      ["**Excretion of basic drugs**", "Reduced", "Increased", "Near normal"]
    ], noFolders: true, widths: [28, 24, 24, 24], pad: "snug", fromFig: "Table No. 10", minW: 520},
    {t: "note", label: "Source note", text: "The trans gives two ages for adult GFR: 3 to 5 months, and 10 to 12 months. The second agrees with Table No. 10 and with Nelson."},
    {t: "case", label: "Question", prompt: "A drug has a GFR of 60 mL/min, tubular secretion of 40 mL/min and reabsorption of 30 mL/min. What is its renal clearance?", answer: "**70 mL/min**", rationale: "(60 + 40) - 30 = 70 mL/min."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is gentamicin given every 24 to 48 hours in a preterm infant? 2. Why does fever raise GFR in a toddler?", answer: "1. A GFR of 2 to 4 cannot clear it sooner, and levels that stay high damage the ear and kidney. 2. Cardiac output and renal blood flow rise with metabolic demand."}
  ]},
  {id: "m16.1-s17", title: "XVII. Protein-Energy Malnutrition", blocks: [
    {t: "prose", text: "**Protein-energy malnutrition (PEM)** results from varying deficiency of protein and calories in infants and young children of developing countries."},
    {t: "list", items: ["**Risk factors**: poverty, no access to quality food, cultural and religious food customs, poor maternal education, inadequate breastfeeding, lack of quality healthcare.", "**Clinical spectrum**: underweight, **marasmus**, marasmic-kwashiorkor, **kwashiorkor**."]},
    {t: "table", title: "Pathophysiology", head: ["Lack of", "Result"], rows: [
      ["**Protein and immune mediators**", "Weak humoral and cellular immunity, **infections**"],
      ["**Carbohydrate**", "Abnormal lipid metabolism, **marked loss of adipose tissue**"],
      ["**Tyrosine and coenzymes**", "Less pigment: **hair color change** and skin changes in kwashiorkor and marasmic-kwashiorkor"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "table", title: "Effect of PEM on drug handling", head: ["Step", "Change", "Effect"], rows: [
      ["**Absorption**", "Vomiting, diarrhea, short transit, **villous atrophy** of the jejunum", "**Less** absorbed: carbamazepine, chloroquine, sulfadiazine, chloramphenicol"],
      ["**Distribution, water**", "**TBW rises with severity**, highest in marasmus", "Larger Vd for hydrophilic drugs"],
      ["**Distribution, fat**", "Less adipose tissue", "**Lipid-soluble drugs** reach higher levels at the target, **longer action**"],
      ["**Protein binding**", "Less albumin and glycoprotein", "In theory more free drug and toxicity. In practice **not reported to rise significantly**"],
      ["**Elimination**", "**Lower GFR and renal blood flow**, worse with dehydration", "**Penicillin and aminoglycosides** accumulate"]
    ], noFolders: true, widths: [22, 38, 40], pad: "snug", minW: 600},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is a malnourished child at risk from gentamicin? 2. Why does TBW percentage rise in marasmus?", answer: "1. GFR is low and falls more with dehydration, so the drug builds up. 2. Fat and muscle are lost, so water becomes a larger share of what remains."}
  ]},
  {id: "m16.1-s18", title: "XVIII. Obesity and Impaired Renal Function", blocks: [
    {t: "table", title: "Effect of obesity on drug handling", head: ["Step", "Change", "Effect"], rows: [
      ["**Distribution, fat**", "More body fat", "**Larger Vd for lipophilic drugs**"],
      ["**Distribution, water**", "More lean mass and blood volume, lower TBW percentage", "Vd of **hydrophilic** drugs is altered"],
      ["**Metabolism**", "Fatty liver lowers hepatic clearance. Phase I and II reactions may increase", "Varies by drug"],
      ["**Elimination**", "Larger kidneys, **higher GFR**", "**More frequent doses** of renally cleared drugs may be needed"]
    ], noFolders: true, widths: [24, 42, 34], pad: "snug", minW: 560},
    {t: "prose", text: "In children, **chronic kidney disease (CKD)** is mainly from congenital disease and glomerular disorders."},
    {t: "list", items: ["**Lower GFR reduces renal clearance**, so drug effects last longer.", "**Toxicity** is likely if active metabolites are excreted unchanged by the kidney.", "CKD also changes absorption, distribution, transport and metabolism."]},
    {t: "prose", text: "**Adjust the dose** of renally cleared drugs by **creatinine clearance or GFR**: lower the dose, lengthen the interval, or both."},
    {t: "table", title: "PEM vs obesity", head: ["Feature", "PEM", "Obesity"], rows: [
      ["GFR (key)", "Lower", "Higher"],
      ["Body fat", "Lower", "Higher"],
      ["TBW percentage", "Higher", "Lower"],
      ["Lipophilic drugs", "Higher target level", "Larger Vd"],
      ["Renally cleared drugs", "Accumulate", "Cleared faster"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Dose reduction or longer interval? 2. Why not use total weight for every drug in obesity?", answer: "1. Keep the peak and lengthen the interval for concentration-dependent drugs such as gentamicin. Lower each dose when a steady level matters, as in seizures. 2. Fat has little water, so a hydrophilic drug dosed by total weight can overshoot."}
  ]},
  {id: "m16.1-final", title: "XIX. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["Never halve the adult dose; compute by age, weight and organ maturity.", "Newborn is 0 to 28 days, infant to 12 months, adolescent 12 to 18 years.", "Immature blood-brain barrier means more neurologic toxicity.", "Remnants: fossa ovalis, ligamentum arteriosum, ligamentum venosum, ligamentum teres.", "Child airway: anterior larynx at C3 to C4, cricoid narrowest.", "Neonate: oral erratic, IM variable, skin and rectal high.", "High gastric pH raises penicillin and lowers phenytoin absorption.", "High body water raises the Vd of aminoglycosides.", "Phase I and II are low at birth; phase I exceeds adult levels in early childhood.", "GFR is 2 to 4 at birth and adult by 1 year; adjust renal drugs in PEM and CKD."]}
  ]}
], summary: ["## I. Not a miniature adult", "ICH: newborn 0 to 28 days, infant to 12 months, toddler to 23 months", "Preschool 2 to 5, school 6 to 11, adolescent 12 to 18 years", "## II. CNS", "Immature blood-brain barrier, more neurotoxicity", "## III. Fetal circulation", "Left atrial pressure closes the foramen ovale", "Oxygen and bradykinin close the ductus arteriosus", "Umbilical vein becomes ligamentum teres", "## IV. Vital signs", "Hypotension from 1 to 10 years is below 70 + 2 x age", "Blood volume 90 mL/kg in neonates, 80 in infants", "## V. Respiratory", "C3 to C4, cricoid narrowest, alveoli until 8 years", "## VI. Upper GI", "Esophagus C4 to T9", "Stomach 5 to 7 mL on day 1", "## VII. Lower GI", "Liver 4% of body weight, haustra by 6 months", "## VIII. Genitourinary", "Bladder pelvic by 6 years", "Testes descended in 98% of term, 80% of preterm", "## IX. Musculoskeletal", "Cervical curve 3 months, lumbar 1 year", "## X. Oral absorption", "pH 6 to 8 at birth, adult by 3 to 7 years", "Emptying is adult by 6 to 8 months", "## XI. Other routes", "Hydrated skin absorbs more, IM is variable", "## XII. Distribution", "Aminoglycoside Vd 0.4 to 0.7 L/kg in infants", "## XIII. Protein binding", "Low albumin, more free drug", "## XIV. Metabolism", "Phase I oxidation, phase II conjugation", "## XV. Drugs", "Sulfation below 6 years, CYP above 6 years", "Toxic paracetamol 200 then 150 mg/kg", "## XVI. Elimination", "GFR 2 to 4 at birth", "Clearance is filtration plus secretion minus reabsorption", "## XVII. PEM", "High water, low fat, low GFR", "## XVIII. Obesity and CKD", "Obesity raises GFR, CKD lowers it", "Lower the dose or lengthen the interval", "## Commonly confused", "Ductus venosus bypasses the liver, foramen ovale bypasses the lungs", "High pH helps acid-labile drugs and hurts weak acids", "Enzyme amount is near adult at birth, activity is low", "PEM lowers GFR, obesity raises it"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "In the ICH E11 classification, a 20-month-old is a:", lvl: 1, opts: ["Toddler", "Infant", "Newborn", "Preschool child"], a: 0, r: "Above 12 to **23 months**. (Sec. I)", w: ["", "Up to 12 months.", "0 to 28 days.", "2 to 5 years."]},
    {q: "Why are neurologic side effects more common in neonates?", lvl: 1, opts: ["Immature blood-brain barrier", "Faster hepatic oxidation of the drug", "Higher albumin binding in the plasma", "Lower total body water than in adults"], a: 0, r: "More drug **enters the brain**. (Sec. II)", w: ["", "Oxidation is slow.", "Albumin is low.", "It is higher."]},
    {q: "What functionally closes the foramen ovale?", lvl: 1, opts: ["A rise in right atrial pressure from the cord", "Bradykinin released by the lungs", "A rise in left atrial pressure", "Withdrawal of maternal estrogen"], a: 2, r: "From more pulmonary venous return. (Sec. III)", w: ["Would keep it open.", "Acts on the ductus arteriosus.", "", "Affects the uterus."]},
    {q: "The ligamentum venosum is the remnant of the structure that bypasses which organ?", lvl: 2, opts: ["Lungs", "Kidneys", "Liver", "Spleen"], a: 2, r: "The **ductus venosus** leads to the inferior vena cava. (Sec. III)", w: ["Foramen ovale and ductus arteriosus.", "No fetal shunt.", "", "No fetal shunt."]},
    {q: "What is the estimated blood volume of a neonate?", lvl: 1, opts: ["90 mL/kg", "60 mL/kg", "70 mL/kg", "120 mL/kg"], a: 0, r: "It is 80 mL/kg in infants. (Sec. IV)", w: ["", "Too low.", "Above 12 years.", "Too high."]},
    {q: "What is the narrowest part of the airway below 5 years?", lvl: 1, opts: ["Cricoid cartilage", "Vocal cords", "Posterior nares", "Carina"], a: 0, r: "In adults it is the **vocal cords**. (Sec. V)", w: ["", "Adult.", "Small, but not the narrowest point named.", "Bifurcation of the trachea."]},
    {q: "About how much milk can a stomach hold on day 1?", lvl: 1, opts: ["22 to 27 mL", "45 to 60 mL", "5 to 7 mL", "80 to 150 mL"], a: 2, r: "The size of a **calamansi**. (Sec. VI)", w: ["Day 3.", "One week.", "", "One month."]},
    {q: "The liver is what share of a neonate's body weight?", lvl: 1, opts: ["1%", "4%", "2.5%", "10%"], a: 1, r: "The adult share is **2.5 to 3%**. (Sec. VII)", w: ["Too low.", "", "Adult.", "Too high."]},
    {q: "Why does the uterus shrink after birth?", lvl: 2, opts: ["Maternal hormones are withdrawn", "The ovaries descend into the pelvis", "The bladder moves out of the abdomen", "The processus vaginalis is obliterated"], a: 0, r: "It loses about a **third** of its size. (Sec. VIII)", w: ["", "Not the cause.", "Later, near 6 years.", "A male structure."]},
    {q: "Which spinal curve develops with head control?", lvl: 1, opts: ["Cervical", "Lumbar", "Thoracic", "Sacral"], a: 0, r: "At about **3 months**. (Sec. IX)", w: ["", "With walking.", "Present first.", "Not tied to head control."]},
    {q: "By what age does gastric acid secretion reach adult levels?", lvl: 1, opts: ["6 to 8 weeks", "6 to 8 months", "12 to 18 years", "3 to 7 years"], a: 3, r: "As **parietal cells** mature. (Sec. X)", w: ["Too early.", "Gastric emptying rate.", "Too late.", ""]},
    {q: "Which drug has HIGHER oral bioavailability in a neonate?", lvl: 2, opts: ["Phenytoin", "Phenobarbital", "Penicillin", "Any lipophilic drug"], a: 2, r: "It is **acid-labile** and the stomach is alkaline. (Sec. X)", w: ["Weak acid, lower absorption.", "Weak acid, lower absorption.", "", "Bile acids are low."]},
    {q: "Why is skin absorption higher in neonates?", lvl: 1, opts: ["More hydrated stratum corneum", "Thicker keratin layer than in adults", "Lower skin perfusion than in adults", "Smaller surface area for body weight"], a: 0, r: "So topical drugs can reach **systemic** levels. (Sec. XI)", w: ["", "It is thinner.", "Perfusion is higher.", "It is larger."]},
    {q: "At about what age does body water switch from mostly ECF to mostly ICF?", lvl: 2, opts: ["2 days", "5 years", "12 years", "6 months"], a: 3, r: "As cells grow. (Sec. XII)", w: ["Postnatal diuresis only begins.", "Long after.", "Long after.", ""]},
    {q: "Which part of a drug in plasma can act on tissue receptors?", lvl: 1, opts: ["Drug bound to albumin", "Drug bound to globulins", "Drug bound to glycated albumin", "Free, unbound drug"], a: 3, r: "Bound drug stays in the vessels. (Sec. XIII)", w: ["Cannot leave.", "Cannot leave.", "Cannot leave.", ""]},
    {q: "Which is a phase II reaction?", lvl: 1, opts: ["Oxidation", "Reduction", "Glucuronidation", "Hydrolysis"], a: 2, r: "A **synthetic** reaction. (Sec. XIV)", w: ["Phase I.", "Phase I.", "", "Phase I."]},
    {q: "Why is the toxic dose of paracetamol higher below 6 years?", lvl: 2, opts: ["Less NAPQI is made", "More NAPQI is excreted in the bile", "The liver has less glutathione to spare", "The drug is not absorbed from the gut"], a: 0, r: "**Sulfation** predominates over CYP450. (Sec. XV)", w: ["", "Not the reason.", "Would lower the toxic dose.", "It is absorbed."]},
    {q: "What is the GFR at birth?", lvl: 1, opts: ["8 to 20 mL/min/1.73 m²", "12 to 14 mL/min/1.73 m²", "100 to 120 mL/min/1.73 m²", "2 to 4 mL/min/1.73 m²"], a: 3, r: "It rises to **8 to 20** in 2 to 3 days. (Sec. XVI)", w: ["At 2 to 3 days.", "Close to renal plasma flow at birth.", "Adult.", ""]},
    {q: "What causes the hair color change in kwashiorkor?", lvl: 2, opts: ["Lack of iron in the hair follicle", "Loss of adipose tissue under the scalp", "Too much bilirubin in the skin", "Lack of tyrosine"], a: 3, r: "A substrate for **pigment**. (Sec. XVII)", w: ["Causes anemia.", "From lack of calories.", "Causes jaundice.", ""]},
    {q: "What are the main causes of CKD in children?", lvl: 1, opts: ["Diabetes and long-standing hypertension", "Congenital and glomerular disease", "Gout and analgesic abuse", "Kidney stones and prostate disease"], a: 1, r: "Unlike adults, not **diabetes**. (Sec. XVIII)", w: ["Adult causes.", "", "Adult causes.", "Adult causes."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A well 3-day-old term infant has a soft murmur and normal perfusion. What is the best plan?", lvl: 3, opts: ["Start prostaglandin E1 to close it", "Monitor for about 6 weeks", "Refer for ligation on the same day", "Tell the parents it is permanent"], a: 1, r: "The **ductus arteriosus** may close on its own. (Sec. III)", w: ["It keeps the ductus open.", "", "No urgent problem.", "Most close in days to weeks."]},
    {q: "A 4-year-old with sepsis has a systolic BP of 74 mmHg. How is it read?", lvl: 3, opts: ["Hypotension", "Normal for age", "Low but above the limit", "Hypertension"], a: 0, r: "The limit is 70 + 8, or 78 mmHg. (Sec. IV)", w: ["", "It is below 78.", "It is below the limit.", "Clearly low."]},
    {q: "A 2-month-old with a cold has distress when quiet and improves when crying. Which feature explains it?", lvl: 3, opts: ["Vocal cords as the narrowest point", "Fatigue-resistant diaphragm fibers", "Nasal breathing", "Low larynx at the level of C6"], a: 2, r: "The mouth opens when crying, which bypasses the blocked nose. (Sec. V)", w: ["Adult pattern.", "Not prominent until 2 years.", "", "Adult level."]},
    {q: "A nurse plans wide daily povidone-iodine painting on a preterm infant. What is the risk?", lvl: 3, opts: ["No effect, since preterm skin absorbs little", "Systemic absorption through the skin", "Local dryness only, since blood flow is low", "Faster clearance by the preterm kidney"], a: 1, r: "The **stratum corneum** is thin and hydrated. (Sec. XI)", w: ["It absorbs more.", "", "Systemic iodine is the risk.", "Clearance is slow."]},
    {q: "A term neonate and an adult get the same mg/kg of gentamicin. How does the first peak compare in the neonate?", lvl: 4, opts: ["Higher", "Lower", "The same", "Unmeasurable"], a: 1, r: "A **larger Vd** dilutes the dose. (Sec. XII)", w: ["Would need a smaller Vd.", "", "Vd differs.", "Levels are routinely measured."]},
    {q: "The same neonate needs a longer dosing interval than the adult. Why?", lvl: 4, opts: ["Vd is small", "Albumin is high", "CYP3A4 is fast", "GFR is low"], a: 3, r: "Clearance is **slow** at birth. (Sec. XII)", w: ["Vd is large.", "Albumin is low, and binding is small.", "It is not metabolized by CYP.", ""]},
    {q: "A jaundiced newborn is given a sulfonamide and becomes lethargic with a high-pitched cry. What is the mechanism?", lvl: 3, opts: ["Sulfonamide crystals block the renal tubules", "Sulfonamide speeds up bilirubin conjugation", "Sulfonamide binds bilirubin in the gut", "Bilirubin displaced from albumin"], a: 3, r: "Free bilirubin crosses the **blood-brain barrier**. (Sec. XIII)", w: ["Causes kidney injury.", "Would lower bilirubin.", "Would lower bilirubin.", ""]},
    {q: "An 8-year-old and a 3-year-old each took 160 mg/kg of paracetamol. Who is more likely to have liver injury?", lvl: 3, opts: ["The 3-year-old", "Both equally", "The 8-year-old", "Neither child"], a: 2, r: "The toxic dose is **150 mg/kg** above 6 years. (Sec. XV)", w: ["The toxic dose is 200 mg/kg.", "The limits differ.", "", "The older child exceeds the limit."]},
    {q: "A child with severe marasmus and dehydration needs gentamicin. Which change matters most for toxicity?", lvl: 3, opts: ["Lower adipose tissue", "Lower GFR", "Villous atrophy of the jejunum", "Loss of hair and skin pigment"], a: 1, r: "**Aminoglycosides** are cleared by the kidney. (Sec. XVII)", w: ["Matters for lipophilic drugs.", "", "Matters for oral drugs.", "No effect on kinetics."]},
    {q: "An obese 13-year-old has a low level of a renally cleared antibiotic on the usual schedule. What explains it?", lvl: 3, opts: ["Increased GFR", "Fatty infiltration of the liver", "Reduced lean body mass", "Smaller kidneys"], a: 0, r: "So **more frequent doses** may be needed. (Sec. XVIII)", w: ["", "Lowers hepatic clearance.", "It is increased.", "They are larger."]},
    {q: "A 2-month-old on oral phenobarbital has low levels despite correct dosing and no vomiting. What explains it?", lvl: 3, opts: ["Weak acids are ionized at high gastric pH", "Weak acids are destroyed by gastric acid", "Phenobarbital is cleared by a GFR above the adult level", "Phenobarbital is trapped in the large fat stores"], a: 0, r: "So a **larger dose** may be needed in the very young. (Sec. X)", w: ["", "The stomach is less acidic.", "GFR is still maturing.", "Fat is low."]},
    {q: "A neonate on diazepam for seizures stays drowsy for days after the last dose. What is the reason?", lvl: 3, opts: ["High blood esterase activity", "High albumin binding", "Rapid intestinal transit", "Low CYP activity"], a: 3, r: "**Diazepam** is cleared slowly. (Sec. XIV)", w: ["Would shorten some drug effects.", "Albumin is low.", "Would lower absorption.", ""]},
    {q: "A 3-year-old with fever clears a renally excreted drug faster than an adult. Why?", lvl: 3, opts: ["Tubular secretion is not yet developed", "Renal plasma flow is still 12 mL/min", "Albumin binding is higher than in adults", "GFR may exceed adult values"], a: 3, r: "From **2 to 5 years**, more so with fever. (Sec. XVI)", w: ["It is near normal by infancy.", "That is at birth.", "Would slow filtration.", ""]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "A parent gives a 10-kg child half of a 500 mg paracetamol tablet. What is wrong?", lvl: 3, opts: ["It gives 5 mg/kg, which is too low", "Half of the adult dose is the pediatric rule", "It gives 25 mg/kg", "Tablets are not absorbed below 12 years"], a: 2, r: "Pattern: calculation. The usual dose is 10 to 15 mg/kg. (Sec. I)", w: ["250 divided by 10 is 25.", "Never a rule.", "", "They are absorbed."]},
    {q: "What systolic BP is the lower limit for a 6-year-old?", lvl: 2, opts: ["70 mmHg", "82 mmHg", "76 mmHg", "90 mmHg"], a: 1, r: "Pattern: calculation. 70 + 12. (Sec. IV)", w: ["Infant.", "", "Used 70 + 6.", "Above 10 years."]},
    {q: "All reduce oral absorption in a neonate EXCEPT:", lvl: 4, opts: ["High pH for ampicillin", "Small bile acid pool for lipophilic drugs", "Reduced intestinal surface area", "Irregular gastric emptying time"], a: 0, r: "Pattern: NOT item. It protects acid-labile drugs. (Sec. X)", w: ["", "Reduces it.", "Reduces it.", "Makes it erratic."]},
    {q: "Which statement on CYP enzymes at birth is correct?", lvl: 4, opts: ["Amount low, activity above adult levels", "Both amount and activity are above adult", "Both are absent until late puberty", "Amount near adult, activity low"], a: 3, r: "Pattern: true but incomplete options. **Activity** decides clearance. (Sec. XIV)", w: ["Reversed.", "Exceeds only in early childhood.", "They are present at birth.", ""]},
    {q: "Which conjugation is described as fully mature even in preterm infants?", lvl: 3, opts: ["Bilirubin", "Acetaminophen", "Local anesthetics by esterase", "Morphine"], a: 3, r: "Pattern: exception to the rule. Bilirubin and paracetamol conjugation are delayed. (Sec. XV)", w: ["Delayed.", "Delayed.", "Reduced, and hydrolysis is not conjugation.", ""]},
    {q: "GFR is 100, tubular secretion 50 and reabsorption 30 mL/min. What is the renal clearance?", lvl: 3, opts: ["80 mL/min", "150 mL/min", "120 mL/min", "180 mL/min"], a: 2, r: "Pattern: calculation. (100 + 50) - 30. (Sec. XVI)", w: ["Swapped secretion and reabsorption.", "Forgot reabsorption.", "", "Added all three."]},
    {q: "Gentamicin has a Vd of 0.5 L/kg in a 3-kg neonate. What single dose gives a peak of 8 mg/L?", lvl: 3, opts: ["4 mg", "12 mg", "6 mg", "24 mg"], a: 1, r: "Pattern: calculation. Peak x **Vd** x weight. (Sec. XII)", w: ["Forgot the weight.", "", "Used 0.25 L/kg, as in adults.", "Forgot the volume of distribution."]}
  ]}
], match: [
  {id: "m16.1-match1", title: "Fetal structure and remnant", left: "Structure", right: "Remnant", pairs: [
    ["Foramen ovale", "Fossa ovalis"],
    ["Ductus arteriosus", "Ligamentum arteriosum"],
    ["Ductus venosus", "Ligamentum venosum"],
    ["Umbilical artery", "Medial umbilical ligament"],
    ["Umbilical vein", "Ligamentum teres"]
  ], extra: ["Falciform ligament"]},
  {id: "m16.1-match2", title: "Drug and developmental reason", left: "Drug", right: "Reason", pairs: [
    ["Ampicillin", "Less destroyed at high gastric pH"],
    ["Gentamicin", "Larger water space"],
    ["Sustained-release phenytoin", "Short intestinal transit"],
    ["Local anesthetics", "Low blood esterase"],
    ["Diazepam", "Low CYP activity"]
  ], extra: ["Mature conjugation"]},
  {id: "m16.1-match3", title: "Milestone and age", left: "Milestone", right: "Age", pairs: [
    ["Lumbar curve", "1 year"],
    ["Left ventricle twice the right", "2 years"],
    ["Bladder becomes pelvic", "6 years"],
    ["Alveoli reach adult number", "8 years"],
    ["Cervical curve", "3 months"]
  ], extra: ["12 years"]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m16.1", value: {title: "M16.1 · Pediatric Therapeutics 1", tables: [
  {title: "ICH age groups", head: ["Class", "Age"], rows: [
    ["Newborn", "0 to 28 days"],
    ["Infant", "To 12 months"],
    ["Toddler", "To 23 months"],
    ["Preschool", "2 to 5 years"],
    ["School age", "6 to 11 years"],
    ["Adolescent", "12 to 18 years"]
  ]},
  {title: "Fetal remnants", head: ["Fetal", "Remnant"], rows: [
    ["Foramen ovale", "Fossa ovalis"],
    ["Ductus arteriosus", "Ligamentum arteriosum"],
    ["Ductus venosus", "Ligamentum venosum"],
    ["Umbilical artery", "Medial umbilical ligament"],
    ["Umbilical vein", "Ligamentum teres"]
  ]},
  {title: "Neonate absorption", head: ["Route", "Pattern"], rows: [
    ["Oral", "Erratic"],
    ["IM", "Variable"],
    ["Skin", "Increased"],
    ["Rectal", "Very efficient"]
  ]},
  {title: "Neonate vs adult kinetics", head: ["Step", "Neonate"], rows: [
    ["Gastric pH", "High"],
    ["Body water", "High"],
    ["Albumin", "Low"],
    ["CYP450", "Low"],
    ["GFR", "Low"]
  ]},
  {title: "Hypotension", head: ["Age", "Systolic below"], rows: [
    ["Neonate", "60"],
    ["Infant", "70"],
    ["1 to 10 years", "70 + 2 x age"],
    ["Above 10 years", "90"]
  ]},
  {title: "PEM and obesity", head: ["Feature", "PEM", "Obesity"], rows: [
    ["GFR", "Low", "High"],
    ["Fat", "Low", "High"],
    ["Body water", "High", "Low"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
