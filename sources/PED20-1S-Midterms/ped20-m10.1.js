// PED20 M10.1 · Hematology I
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m10.1", short: "M10.1 · Hematology I", meta: "Module 10.1 · Dr. Rosequile Villena · September 1, 2026", look: "vivid", sections: [
  {id: "m10.1-s1", title: "I. Hematopoiesis: Sites and Lineages", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Villena and notes from Batch 2028. Tables pasted as pictures were typed out. The photographs of a named patient (page 11) and of patients with hemophilia (Figure No. 31) are not reproduced."},
    {t: "prose", text: "**Hematopoiesis** is the production, development, differentiation and maturation of all blood cells. The name comes from haima (blood) and poiesis (making)."},
    {t: "figure", slot: "m10.1-f1", label: "Figure No. 1", caption: "Sites of hematopoiesis from fetus to adult.", describes: "The yolk sac falls early, the liver and spleen peak in mid-gestation, and the marrow takes over at birth. Distal long bones stop in adolescence, while the axial skeleton continues."},
    {t: "table", title: "Sites of blood formation by age", head: ["Age", "Main site"], rows: [
      ["2 weeks to 2 months fetal", "**Yolk sac**"],
      ["2 to 7 months fetal", "**Liver and spleen**"],
      ["7 months fetal to birth and after", "**Bone marrow**. Lymphoid cells also mature in the spleen, thymus and lymph nodes"],
      ["Children", "Marrow of **long bones**: femur, tibia"],
      ["Adults", "**Pelvis, cranium, vertebrae, sternum**"]
    ], noFolders: true, widths: [40, 60], pad: "snug"},
    {t: "prose", text: "The yolk sac, liver and spleen are the focal organs of fetal hematopoiesis. {OT}"},
    {t: "table", title: "Intramedullary vs extramedullary hematopoiesis", head: ["Feature", "Intramedullary", "Extramedullary"], rows: [
      ["Site (key)", "Inside the **bone marrow**", "Outside, mainly **liver and spleen**"],
      ["When", "Normal after birth", "Fetal life, or when the marrow fails"]
    ]},
    {t: "prose", text: "The liver and spleen keep their fetal hematopoietic memory. In **leukemia**, leukemic cells infiltrate the marrow, and blood formation moves to these organs, so they enlarge (**hepatosplenomegaly**). An enlarged liver and spleen may therefore signal a blood disorder. {OT}"},
    {t: "figure", slot: "m10.1-f3", label: "Figure No. 3", caption: "Differentiation of blood cells.", describes: "The hemocytoblast gives the common myeloid and the common lymphoid progenitor."},
    {t: "prose", text: "The **hematopoietic stem cell (hemocytoblast)** is **pluripotent** and can **self-renew**. It has two lineages, **myeloid** and **lymphoid**. The six major myeloid cells are erythrocytes, megakaryocytes, monocytes, neutrophils, basophils and eosinophils."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is the marrow tapped at the iliac crest in children but the tibia in infants? 2. Why does thalassemia deform the skull?", answer: "1. The pelvis stays active at all ages. The tibia has active marrow only in early life. 2. The marrow expands in the flat bones to make up for the destroyed red cells, which thickens the skull and causes bossing."}
  ]},
  {id: "m10.1-s2", title: "II. Granulopoiesis and Thrombopoiesis", blocks: [
    {t: "prose", text: "**Granulopoiesis** is the formation of granules in the developing neutrophil. It begins between the myeloblast and promyelocyte stages and takes **4 to 6 days**. Its two stages are neutrophil-lineage determination and committed granulopoiesis."},
    {t: "figure", slot: "m10.1-f4", label: "Figure No. 4", caption: "Percentage of total granulocytes in the marrow.", describes: "Myeloblast 2%, promyelocyte 5%, myelocyte 21%, metamyelocyte 24%, band 24%, segmented 24%."},
    {t: "table", title: "Granules by stage", head: ["Granule", "Stage", "Nucleus"], rows: [
      ["**Primary (azurophilic)**", "Myeloblast, **promyelocyte**", "Large and round {OT}"],
      ["**Secondary (specific)**", "**Myelocyte**, metamyelocyte", "Becomes kidney-shaped {OT}"],
      ["Tertiary", "Band", "Bent"],
      ["Secretory vesicles", "Segmented neutrophil", "Lobed"]
    ], noFolders: true, widths: [32, 36, 32], pad: "snug"},
    {t: "prose", text: "**Thrombopoiesis** is the formation of platelets in the marrow. The main regulator is ~~thrombopoietin (TPO)~~, which supports self-renewal of stem cells and expands the megakaryocyte progenitors that mature into platelet-producing cells."},
    {t: "figure", slot: "m10.1-f5", label: "Figure No. 5", caption: "The role of thrombopoietin in platelet production.", describes: "Stem cell, BFU-MK, CFU-MK, immature then mature megakaryocyte, platelets. The action of TPO is greatest in the later stages."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What does a left shift mean? 2. Why does a megakaryocyte have a giant nucleus?", answer: "1. More bands and metamyelocytes in blood. The marrow is releasing younger neutrophils because of infection. 2. It copies DNA without dividing (polyploidization), which gives enough cytoplasm to shed thousands of platelets."}
  ]},
  {id: "m10.1-s3", title: "III. Erythropoiesis and Hemoglobin", blocks: [
    {t: "figure", slot: "m10.1-f6", label: "Figure No. 6", caption: "Stages of erythropoiesis.", describes: "Megakaryocyte-erythroid progenitor, proerythroblast, early, intermediate and late erythroblast, nuclear extrusion, reticulocyte, red cell with a 120-day lifespan."},
    {t: "prose", text: "The stem cell becomes a common myeloid progenitor, then a **megakaryocyte-erythroid progenitor (MEP)**, then commits to the erythroid line. Most of this takes 3 weeks in the marrow. The **reticulocyte** keeps RNA to make hemoglobin for 1 to 2 days in the marrow, enters the blood, loses its RNA, and is a mature red cell in 1 to 2 days."},
    {t: "flow", title: "Control of erythropoiesis", nodes: [
      {t: "Anemia", sub: "Less oxygen reaches the tissue"},
      {t: "Hypoxia", sub: "Raises hypoxia-inducible factor (HIF)"},
      {t: "Kidney releases EPO", sub: "HIF is the signal"},
      {t: "Marrow precursors", sub: "Less apoptosis, more transferrin receptors"},
      {t: "More red cells", sub: "Oxygen delivery improves"},
      {t: "HIF and EPO fall", sub: "Negative feedback"}
    ]},
    {t: "prose", text: "~~Erythropoietin (EPO)~~ is made in the **kidneys**. It **prevents apoptosis** of erythroid precursors and upregulates transferrin receptors."},
    {t: "table", title: "EPO lack vs EPO excess", head: ["Feature", "Low EPO", "High EPO"], rows: [
      ["Cause (key)", "**Renal failure**, end-stage kidney disease", "Hypoxia, or an EPO-secreting tumor"],
      ["Result", "Anemia with very low reticulocytes", "**Erythrocytosis**"],
      ["Treatment", "Subcutaneous EPO corrects the anemia of chronic kidney disease (CKD) {OT}", "Treat the cause"]
    ]},
    {t: "prose", text: "Pallor with kidney problems should suggest kidney failure with low EPO."},
    {t: "prose", text: "**Hemoglobin** is a complex, oxygen-carrying protein made of iron-containing **heme** and the protein **globin**."},
    {t: "figure", slot: "m10.1-f8", label: "Figure No. 8", caption: "Fetal versus adult hemoglobin.", describes: "HbA has two alpha and two beta chains. HbF has two alpha and two gamma chains and its curve lies to the left."},
    {t: "table", title: "Adult vs fetal hemoglobin", head: ["Feature", "Adult (HbA)", "Fetal (HbF)"], rows: [
      ["Chains (key)", "2 alpha, **2 beta**", "2 alpha, **2 gamma**"],
      ["Oxygen affinity", "Lower", "**Higher**, so the fetus takes oxygen from the mother"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does HbF hold oxygen more tightly? 2. Why does beta thalassemia major appear only after 6 months?", answer: "1. Gamma chains bind 2,3-DPG poorly. Without that molecule, hemoglobin stays in its high-affinity form. 2. HbF covers the first months. The disease shows when gamma chains should be replaced by beta chains."}
  ]},
  {id: "m10.1-s4", title: "IV. Anemia: Presentation", blocks: [
    {t: "prose", text: "**Anemia** is the most common hematologic disorder. It is a reduction of red cell volume or hemoglobin concentration below the range of healthy persons. In children, normal values **vary with age**."},
    {t: "prose", text: "**Pallor** is inspected on the palms, nail beds, skin and palpebral conjunctiva."},
    {t: "table", title: "Reading pallor", head: ["Finding", "Consider"], rows: [
      ["**Pallor without anemia**", "Sallow complexion, rheumatic fever, acute glomerulonephritis, hypothyroidism, urinary tract infection, hypoglycemia"],
      ["**Pallor with organomegaly and lymphadenopathy**", "**Malignancy or hemolysis**"]
    ], noFolders: true, widths: [40, 60], pad: "snug"},
    {t: "note", label: "Source note", text: "Table No. 2 lists hypothyroidism among causes of pallor without anemia, while page 5 prints hyperthyroidism. Hypothyroidism is the usual cause."},
    {t: "prose", text: "Other signs depend on the cause, severity, speed and duration:"},
    {t: "table", title: "Clinical features of anemia", head: ["System", "Findings"], rows: [
      ["General", "Easy fatigability (sleepy, less playful), irritability, weakness"],
      ["**Cardiac**", "Palpitations, tachycardia. **Hemic murmur** at hemoglobin below **5 to 6 g/dL**"],
      ["Respiratory", "Shortness of breath, tachypnea"],
      ["Mouth", "**Cheilosis** (cracks at the corners), **angular stomatitis** (inflammation at the corners), **smooth tongue** in iron deficiency"],
      ["Bleeding", "Bloody stools and urine"],
      ["Skin", "Thin nails, brittle hair"],
      ["Growth", "Stunted growth"],
      ["Skull", "**Bossing** in thalassemia and hemoglobinopathies"]
    ], noFolders: true, widths: [22, 78], pad: "snug"},
    {t: "figure", slot: "m10.1-f9", label: "Figure No. 9", caption: "Smooth tongue in iron deficiency anemia.", describes: "The papillae are lost, and the corners of the mouth are inflamed."},
    {t: "head", text: "Physiologic adjustments", lvl: 1},
    {t: "list", items: ["Increased **cardiac output**, redistributed to the heart and brain at the expense of the splanchnic bed.", "Greater oxygen extraction and shunting to vital organs.", "Higher **2,3-diphosphoglycerate (2,3-DPG)** in red cells.", "Higher EPO through HIF, and more red cells from the marrow."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does a hemic murmur appear? 2. How does 2,3-DPG help? 3. Why may a child with hemoglobin of 5 still play?", answer: "1. Thin blood flows fast through normal valves and becomes turbulent. It disappears when the hemoglobin is corrected. 2. It shifts the oxygen curve to the right, so hemoglobin releases more oxygen to tissue. 3. A slow fall gives time to adjust. The same value after sudden bleeding causes shock."}
  ]},
  {id: "m10.1-s5", title: "V. Anemia: Laboratory Tests", blocks: [
    {t: "prose", text: "History and physical examination give the diagnosis 80 to 90% of the time. The tests depend on what you suspect."},
    {t: "table", title: "Laboratory tests", head: ["Test", "Use"], rows: [
      ["**Complete blood count (CBC)**", "Hemoglobin, hematocrit, white cells, differential, platelets. The platelet count is already part of it, though some laboratories charge separately"],
      ["Red cell indices", "Type of anemia. Request separately in some laboratories"],
      ["**Reticulocyte count**", "Marrow response"],
      ["Peripheral smear", "Morphology"],
      ["Total bilirubin", "Hemolysis"],
      ["Fecalysis, urinalysis", "Blood loss, parasites"],
      ["Iron studies", "Iron deficiency"],
      ["**Bone marrow aspiration**", "If the reticulocyte count is low, or for malignancy. **Not needed for iron deficiency alone**"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "table", title: "Red cell indices", head: ["Index", "Meaning", "Formula", "Normal", "Example"], rows: [
      ["**MCV**", "Average volume of a red cell", "Hct (%) x 10 / RBC", "90 to 94 fL", "42 x 10 / 4.2 = 100 fL"],
      ["**MCH**", "Average weight of hemoglobin per cell", "Hgb (g/dL) x 10 / RBC", "27 to 32 pg", "12.5 x 10 / 4.1 = 30.5 pg"],
      ["**MCHC**", "Average concentration in the cell", "Hgb x 100 / Hct (%)", "33 g/dL", "12.5 x 100 / 37 = 34 g/dL"]
    ], noFolders: true, widths: [12, 25, 24, 15, 24], pad: "snug", minW: 620, fromFig: "Figure No. 10", caption: "RBC in millions per microliter."},
    {t: "note", label: "AI suggests", text: "The usual adult range of MCV is 80 to 100 fL. In children it is lower and changes with age: the lower limit is about 70 + age in years."},
    {t: "prose", text: "The **reticulocyte count** shows how fast the marrow makes and releases red cells, as a percentage of red cells. The **reticulocyte production index (RPI)** corrects it for the anemia."},
    {t: "prose", text: "RPI = reticulocyte % x (Hct / 45) / maturation factor. RPI **above 3** is a normal marrow response. **Below 2** is inadequate."},
    {t: "table", title: "Maturation factor", head: ["Hematocrit", "Factor"], rows: [
      ["40% or more", "1.0"],
      ["30 to 39.9%", "1.5"],
      ["20 to 29.9%", "2.0"],
      ["Below 20%", "2.5"]
    ], noFolders: true, widths: [50, 50], pad: "snug", fromFig: "Figure No. 11"},
    {t: "case", label: "Question", prompt: "A child has a reticulocyte count of 9% and hematocrit of 25%. Is the marrow responding?", answer: "RPI = 9 x (25/45) / 2.0 = 2.5. It is between the two cutoffs: a partial response.", rationale: "The uncorrected 9% looks high, but the red cells are few and the reticulocytes leave the marrow early."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why divide by a maturation factor? 2. Why does hemolysis raise indirect bilirubin?", answer: "1. In severe anemia, reticulocytes are released early and circulate longer, so each is counted for more days. 2. Broken red cells release heme, which becomes unconjugated bilirubin faster than the liver can conjugate it."}
  ]},
  {id: "m10.1-s6", title: "VI. Classification of Anemia", blocks: [
    {t: "prose", text: "Classify by **morphology** (MCV and smear) and by **physiology** (production, or destruction and loss)."},
    {t: "figure", slot: "m10.1-f12", label: "Figure No. 12", caption: "Red blood cell morphology.", describes: "Variations in size, hemoglobin, shape, inclusions and distribution."},
    {t: "table", title: "Shapes worth knowing", head: ["Cell", "Seen in"], rows: [
      ["**Target cell**", "Thalassemia, iron deficiency, obstructive liver disease"],
      ["**Acanthocyte**", "Post-splenectomy, severe liver disease"],
      ["**Helmet cell**", "**Microangiopathic hemolytic anemia**"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "columns", head: ["Decreased production", "Increased destruction or loss"], cols: [
      ["Ineffective erythropoiesis", "Complete or relative failure of erythropoiesis"],
      ["Hemolysis", "Sequestration", "Bleeding"]
    ]},
    {t: "table", title: "Anemia by MCV and reticulocyte count", head: ["MCV", "Low or inadequate reticulocytes", "High reticulocytes"], rows: [
      ["**Microcytic**", "**Iron deficiency (most common)**, thalassemia trait, sideroblastic anemia, chronic disease (infection, cancer, inflammation, renal), lead poisoning, copper deficiency", "Thalassemia syndromes, hemoglobin C and E disorders"],
      ["**Normocytic**", "**Chronic disease**, acute blood loss, renal failure, endocrinopathies, malignancy, hypersplenism, RBC aplasia", "Antibody-mediated hemolysis, microangiopathy, membranopathies, enzymopathies, hemoglobinopathies"],
      ["**Macrocytic**", "**Folate and B12 deficiency**, acquired and congenital aplastic anemia, drugs, trisomy 21, hypothyroidism", "Active hemolysis with a very high reticulocyte count"]
    ], noFolders: true, widths: [16, 46, 38], pad: "roomy", minW: 560},
    {t: "list", items: ["**Anemia of chronic disease** is the most common normocytic anemia and the second most common anemia worldwide.", "Expanded newborn screening already includes thalassemia syndromes and hemoglobinopathies."]},
    {t: "note", label: "AI suggests", text: "The trans calls B12 deficiency a non-megaloblastic macrocytic anemia. Both folate and B12 deficiency are megaloblastic, because both slow DNA synthesis. Non-megaloblastic causes are liver disease, hypothyroidism, reticulocytosis and marrow failure."},
    {t: "head", text: "Anemia by age", lvl: 1},
    {t: "table", title: "Causes of anemia by age group", head: ["Age", "Causes"], rows: [
      ["**Newborn**", "**Hemolysis from blood group incompatibility**, G6PD deficiency, sepsis, hemorrhagic disease from **vitamin K deficiency** {OT}, congenital leukemia (seen only occasionally, high fatality, and very high relapse at 1 to 2 years even after complete treatment), TORCH infection"],
      ["**6 to 18 months**", "**Iron deficiency**, congenital hemolytic anemia (spherocytosis, thalassemia), sepsis, aplastic anemia, **lead poisoning**, acute leukemia"],
      ["**18 months to adolescence**", "Leukemia and other malignancies, infection, chronic inflammation (nephritis, lupus), iron deficiency in adolescents with heavy menses"]
    ], noFolders: true, widths: [26, 74], pad: "roomy"},
    {t: "prose", text: "Lead poisoning is seen at 6 to 18 months because these children explore with the mouth and may eat **paint chips** from peeling walls."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does hemolysis raise the MCV? 2. Why are cells large in folate deficiency? 3. Why are helmet cells formed?", answer: "1. Reticulocytes are larger than mature red cells. A flood of them raises the average. 2. DNA synthesis is slow while RNA and protein go on, so the cell grows but cannot divide. 3. Fibrin strands in small vessels slice the red cells as they pass."}
  ]},
  {id: "m10.1-s7", title: "VII. Iron Deficiency Anemia: Case, Causes and Stages", blocks: [
    {t: "prose", text: "**Case 1.** An 18-year-old female has had generalized weakness, lethargy and inability to work for 3 months, with excessive menstrual bleeding, lightheadedness, leg cramps, poor appetite and a desire to crunch on ice. No fever, drug intake or abdominal discomfort. She has pale gums and nail beds, a swollen tongue and tachycardia."},
    {t: "table", title: "Case 1: laboratory results", head: ["Test", "Result", "Reading"], rows: [
      ["Hemoglobin", "7 g/dL", "Low"],
      ["Hematocrit", "23%", "Low"],
      ["RBC", "3.2 million/mm³", "Low"],
      ["Platelets", "550,000", "**Thrombocytosis**"],
      ["MCV, MCHC, reticulocytes", "Low", "Microcytic, hypochromic"],
      ["Serum iron", "Low", ""],
      ["Total iron-binding capacity", "**High**", ""]
    ], noFolders: true, widths: [38, 30, 32], pad: "snug"},
    {t: "case", label: "Question", prompt: "What is the diagnosis?", answer: "Iron deficiency anemia secondary to abnormal uterine bleeding. The key datum is excessive bleeding during menstruation.", rationale: "MCV = 23 x 10 / 3.2 = 72 fL. MCH = 7 x 10 / 3.2 = 22 pg. MCHC = 7 x 100 / 23 = 30 g/dL. All are low."},
    {t: "prose", text: "**Iron deficiency anemia (IDA)** is anemia from lack of sufficient iron for the synthesis of hemoglobin. It is the most common hematologic disease of infancy and childhood and affects about 30% of the world. A child must absorb about **1 mg of iron a day**."},
    {t: "prose", text: "Philippine prevalence in 2019: infants 40.5%, pregnant women 26.4%, elderly males 23%, lactating women 16.7%."},
    {t: "list", items: ["Low birth weight, unusual perinatal hemorrhage", "**Inadequate dietary iron**, most common in toddlers", "Occult blood loss", "Hookworm, Trichuris, Plasmodium", "Chronic diarrhea", "Adolescence: growth spurt and menstrual loss"]},
    {t: "head", text: "Three stages", lvl: 1},
    {t: "table", title: "Stages of iron deficiency", head: ["Stage", "What is lost", "Laboratory", "Patient"], rows: [
      ["**1. Prelatent** (storage iron deficiency)", "Iron **stores** in liver, marrow, muscle", "**Ferritin low** (below 30 mcg/L partial, below 12 full). Serum iron and hemoglobin normal", "Asymptomatic"],
      ["**2. Latent** (iron-deficient erythropoiesis)", "**Transport** iron in plasma", "**Serum iron low, TIBC high**. Hemoglobin normal or low normal", "With or without symptoms"],
      ["**3. Frank IDA**", "**Hemoglobin** iron", "**Hemoglobin low**, microcytic, hypochromic", "Pallor, fatigue, tachycardia, anorexia, pica"]
    ], noFolders: true, widths: [24, 22, 32, 22], pad: "snug", minW: 600},
    {t: "figure", slot: "m10.1-f13", label: "Figure No. 13", caption: "Stages of iron deficiency as a draining tank.", describes: "The store empties first, then the transport pool, then hemoglobin."},
    {t: "prose", text: "**TIBC** is total iron-binding capacity, which reflects transferrin."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the platelet count rise? 2. Why does TIBC rise? 3. Why is ice craving a clue?", answer: "1. EPO is high and resembles thrombopoietin, so it also stimulates megakaryocytes. 2. The liver makes more transferrin to catch what little iron there is, and its sites are empty. 3. Pagophagia is a form of pica that is quite specific to iron deficiency and disappears within days of treatment."}
  ]},
  {id: "m10.1-s8", title: "VIII. Iron Deficiency Anemia: Findings and Treatment", blocks: [
    {t: "table", title: "Clinical manifestations by hemoglobin", head: ["Hemoglobin", "Manifestation"], rows: [
      ["7 to 8 g/dL", "**Pallor becomes visible**, the most common and important sign"],
      ["6 to 10 g/dL", "Mild irritability"],
      ["**Below 5 g/dL**", "Irritability, anorexia, lethargy, **systolic flow murmur**"],
      ["Lower, uncorrected", "Tachycardia, tachypnea, **high-output cardiac failure**"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "prose", text: "Other signs are pica, fatigue, palpitations and exertional tachypnea. Severe deficiency gives a **smooth tongue**, **koilonychia** and **cheilosis**."},
    {t: "figrow", figs: [
      {slot: "m10.1-f14", label: "Figure No. 14", caption: "Koilonychia (spoon nails).", describes: "Thin nails that have lost their convexity and are flat or concave."},
      {slot: "m10.1-f15", label: "Figure No. 15", caption: "Cheilosis.", describes: "Cracks at both labial commissures, which may bleed, ulcerate or crust."}
    ]},
    {t: "flow", title: "Biochemical events in iron deficiency", nodes: [
      {t: "Stores depleted", sub: "Low ferritin"},
      {t: "Serum iron falls", sub: "Transferrin rises"},
      {t: "Saturation falls", sub: "No iron for protoporphyrin"},
      {t: "Free erythrocyte protoporphyrin rises", sub: "Heme cannot form"},
      {t: "Hemoglobin falls", sub: "Small, pale cells"}
    ]},
    {t: "prose", text: "Laboratory: low MCV, MCH and RBC count, thrombocytosis of 600,000 to 1 million, and **hypochromic microcytic cells** on smear."},
    {t: "prose", text: "**Differential diagnosis**: alpha and beta thalassemia trait, hemoglobinopathies, anemia of chronic disease, lead poisoning."},
    {t: "note", label: "AI explains", text: "A quick aid is the Mentzer index, MCV divided by RBC. Above 13 suggests iron deficiency, and below 13 suggests thalassemia trait, which makes many small cells. Case 1: 72 / 3.2 = 22."},
    {t: "head", text: "Treatment", lvl: 1},
    {t: "table", title: "Iron therapy", head: ["Route", "Details"], rows: [
      ["**Oral ferrous salts**", "3 to 6 mg/kg/day of elemental iron in 3 divided doses for 8 weeks, up to 3 months {MK}"],
      ["**Parenteral iron**", "For malabsorption or poor compliance: iron sucrose, ferric gluconate"],
      ["Diet", "Heme and non-heme sources"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "prose", text: "Always compute with elemental iron and not the weight of the salt. For Sangobion Baby, 23.53 mg of iron polymaltose is only 8 mg of elemental iron per mL. Ferlin syrup has 30 mg of elemental iron per 5 mL (from 149.34 mg of ferrous sulfate)."},
    {t: "case", label: "Question", prompt: "How many mL a day of Sangobion Baby gives 4 mg/kg/day to a 10-kg child?", answer: "**5 mL a day.** 4 x 10 = 40 mg of elemental iron, divided by 8 mg/mL.", rationale: "With Ferlin, 40 mg would be 6.7 mL of the 30 mg per 5 mL syrup."},
    {t: "columns", head: ["Heme sources", "Non-heme sources"], cols: [
      ["Organ meat, beef, lamb, pork", "Fish, poultry, shellfish"],
      ["Nuts, eggs, raisins, beans", "Whole-grain bread, dark leafy greens, chocolate"]
    ], caption: "Typed from Figure No. 17. Heme iron is absorbed better."},
    {t: "table", title: "Response to iron", head: ["Time", "Response"], rows: [
      ["12 to 24 hours", "Intracellular iron enzymes replaced. **Less irritable, better appetite**"],
      ["36 to 48 hours", "Erythroid hyperplasia in the marrow"],
      ["**48 to 72 hours**", "**Reticulocytosis**, peak at **5 to 7 days**"],
      ["4 to 30 days", "Hemoglobin rises"],
      ["1 to 3 months", "**Stores are filled**"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "prose", text: "Repeat the CBC after **1 to 3 months** if on oral iron. If the cause is bleeding, repeat at once to decide on transfusion."},
    {t: "head", text: "Prevention", lvl: 1},
    {t: "list", items: ["Encourage breastfeeding.", "Iron-fortified formula after 4 to 6 months. For non-breastfed infants, fortified formula (**12 mg/L**) for the first year.", "After 1 year, limit cow's milk to below 20 to 24 oz a day.", "Routine hemoglobin or hematocrit at **12 months**."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why continue iron after the hemoglobin is normal? 2. What if there is no reticulocytosis after a week? 3. Why does appetite improve in a day?", answer: "1. The hemoglobin fills before the stores. Stopping early leaves no reserve, and the anemia returns. 2. Think of poor intake, wrong dose, malabsorption, ongoing bleeding, or a wrong diagnosis such as thalassemia trait. 3. Iron enzymes in brain and muscle recover before any new red cell is made."}
  ]},
  {id: "m10.1-s9", title: "IX. Pancytopenia and Fanconi Anemia", blocks: [
    {t: "prose", text: "**Pancytopenia** is a reduction below normal of all three lines: leukocytes, platelets and erythrocytes. Two lines is **bicytopenia**. It requires a bone marrow biopsy and aspirate for cellularity and morphology."},
    {t: "columns", head: ["Inherited", "Associated syndromes"], cols: [
      ["**Fanconi anemia (most common)**", "Dyskeratosis congenita", "Shwachman-Diamond syndrome", "Amegakaryocytic thrombocytopenia", "Diamond-Blackfan syndrome", "Familial aplastic anemia"],
      ["Down syndrome", "Dubowitz syndrome", "Seckel syndrome"]
    ]},
    {t: "prose", text: "**Constitutional pancytopenia** is a decrease in marrow production of the three lines, inherited as autosomal dominant, autosomal recessive or X-linked."},
    {t: "prose", text: "**Fanconi anemia (FA)** is **autosomal recessive**. About 75% of patients are 3 to 14 years old."},
    {t: "prose", text: "Presentation varies: physical anomalies with normal blood, normal body with abnormal blood, or **both (classic phenotype)**."},
    {t: "table", title: "Features of Fanconi anemia", head: ["Feature", "Frequency"], rows: [
      ["**Hyperpigmentation and cafe au lait spots**", "77%"],
      ["Small stature", "60%"],
      ["Low birth weight", "56%"],
      ["Microcephaly", "40%"],
      ["**Thumb anomalies**", "37%"],
      ["Other skeletal anomalies", "29%"],
      ["Renal anomalies", "28%"],
      ["Hypogenitalism", "24%"],
      ["Strabismus", "22%"],
      ["Hyperreflexia", "19%"],
      ["Mental deficiency", "17%"],
      ["Microphthalmia", "16%"],
      ["Ear anomalies, deafness", "7%"],
      ["Congenital heart disease", "6%"]
    ], noFolders: true, widths: [70, 30], pad: "snug", align: ["left", "center"], caption: "Table No. 7, which the trans titles by mistake as Response to therapy in IDA."},
    {t: "figrow", figs: [
      {slot: "m10.1-f18a", label: "Figure No. 18 (arm)", caption: "Absent radius and thumb.", describes: "The forearm is short and the hand deviates to the radial side."},
      {slot: "m10.1-f18b", label: "Figure No. 18 (hands)", caption: "Thumb anomalies.", describes: "Small, abnormally placed thumbs on both hands."}
    ]},
    {t: "list", items: ["Hyperpigmentation of the trunk, neck and skin folds is most common. Vitiligo may occur.", "Half have short stature, with abnormal growth hormone or hypothyroidism.", "**Absent radii and thumbs**, or supernumerary or bifid thumbs. Hip dislocation, foot and leg anomalies.", "Reproductive organs: underdeveloped penis, undescended, atrophic or absent testes, hypospadias or phimosis, and malformation of the vagina, uterus and ovary.", "**Fanconi facies**: microcephaly, small eyes, abnormal ears.", "About 10% have intellectual disability in the text, and 17% in the table."]},
    {t: "prose", text: "**Laboratory**: thrombocytopenia, granulocytopenia, **macrocytic anemia**, and a marrow that is progressively hypocellular and fatty."},
    {t: "figure", slot: "m10.1-f19", label: "Figure No. 19", caption: "Work-up of suspected Fanconi anemia.", describes: "Blood chromosome breakage test first. If normal but suspicion is high, do the skin fibroblast breakage test. If suspicion is low, consider other diagnoses."},
    {t: "note", label: "Source note", text: "Figure No. 19 is captioned Complications, but it is the diagnostic algorithm."},
    {t: "prose", text: "The diagnostic test is the **chromosome breakage test**. The long-term danger is **cancer**: about 15% develop leukemia."},
    {t: "table", title: "Treatment of Fanconi anemia", head: ["Treatment", "Key point"], rows: [
      ["**Hematopoietic stem cell transplant (HSCT)**", "The **only cure** for the blood abnormality. Survival above 80% if below 10 years with an HLA-identical sibling. Falls after 10 years"],
      ["Growth factor", "Raises neutrophils, platelets and hemoglobin, but may promote **monosomy 7** clones"],
      ["Gene therapy", "Corrected cells have a growth advantage. Encouraging clinical data"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "prose", text: "Median survival is above 30 years. Surveillance for cancer and early treatment improve it."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do Fanconi cells break? 2. Why is the radius affected along with the marrow? 3. Why test the skin if the blood is normal?", answer: "1. The genes repair DNA crosslinks. Without repair, chromosomes break on exposure to diepoxybutane or mitomycin C, which is the basis of the test. 2. Rapidly dividing limb buds and stem cells both need DNA repair in early pregnancy. 3. Some blood stem cells correct themselves (mosaicism) and hide the defect. Skin cells still show it."}
  ]},
  {id: "m10.1-s10", title: "X. Acquired Aplastic Anemia", blocks: [
    {t: "prose", text: "**Acquired aplastic anemia** has as its hallmark peripheral pancytopenia with a hypoplastic or aplastic marrow. It raises the risk of cardiac failure, infection and fatigue."},
    {t: "columns", head: ["Mechanisms"], cols: [
      ["Direct destruction of hematopoietic progenitors", "Disruption of the marrow microenvironment", "**Immune-mediated suppression** of marrow elements"]
    ]},
    {t: "table", title: "Causes of aplastic anemia", head: ["Type", "Causes"], rows: [
      ["**Idiopathic**", "No cause found"],
      ["**Drugs and chemicals**", "Cytotoxic agents, **benzene, chloramphenicol**, gold salts, NSAIDs, idiosyncratic reactions"],
      ["Radiation", "Irradiation"],
      ["**Viruses**", "Epstein-Barr virus, hepatitis, parvovirus B19, HIV"],
      ["Others", "Immune disease, pregnancy, paroxysmal nocturnal hemoglobinuria"],
      ["Inherited", "Fanconi anemia, dyskeratosis congenita, amegakaryocytic thrombocytopenia, Shwachman-Diamond syndrome"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "table", title: "Severity of aplastic anemia", head: ["Severity", "Criteria"], rows: [
      ["**Severe**", "Marrow cellularity below 25%, with neutrophils below 500/uL, platelets below 20,000/uL, corrected reticulocytes below 1%"],
      ["**Very severe**", "As severe, but neutrophils below 200/uL"],
      ["Non-severe", "Hypocellular marrow and cytopenia that do not meet the above"]
    ], noFolders: true, widths: [24, 76], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The trans line on residual cells is garbled. The Camitta criterion reads: marrow below 25%, or 25 to 50% with fewer than 30% residual hematopoietic cells, plus two of the three blood criteria."},
    {t: "head", text: "Treatment", lvl: 1},
    {t: "table", title: "Marrow transplant vs immunosuppression", head: ["Feature", "Bone marrow transplant", "Immunosuppression"], rows: [
      ["For whom (key)", "With an **HLA-identical sibling**", "**Without** a sibling donor"],
      ["Agents", "Donor marrow", "Antithymocyte globulin (ATG) and cyclophosphamide"],
      ["Result", "90% long-term survival", "60 to 80% response"]
    ]},
    {t: "note", label: "AI suggests", text: "The usual partner of ATG is cyclosporine. Eltrombopag is often added. Cyclophosphamide is used mainly in transplant conditioning."},
    {t: "prose", text: "**Complications**: life-threatening bleeding from prolonged thrombocytopenia, bacterial infection, and invasive fungal infection from prolonged **neutropenia** (the trans prints neutrophilia). Untreated, mortality is **50% in 6 months**, with 75% of deaths from infection and bleeding."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. How do you tell aplastic anemia from leukemia? 2. Why avoid transfusing blood from the family?", answer: "1. Both give pancytopenia. Aplastic anemia has no hepatosplenomegaly, lymph nodes, bone pain or blasts. 2. It may sensitize the patient to the antigens of the future sibling donor and cause graft rejection."}
  ]},
  {id: "m10.1-s11", title: "XI. Leukemia and Acute Lymphoblastic Leukemia", blocks: [
    {t: "prose", text: "**Case 2.** Alex, an energetic 8-year-old, has been less active for 7 days, with low-grade fever, nausea and tiredness. The first examination was normal and was called a virus. A week later he was pale with cervical lymphadenopathy and took co-amoxiclav for 10 days without improvement. He then had ecchymoses and slight splenomegaly. CBC: anemia and leukopenia. Chest X-ray normal."},
    {t: "case", label: "Question", prompt: "What is the diagnosis?", answer: "**Acute lymphoblastic leukemia.**", rationale: "Pallor, fever, bruises, nodes and spleen that persist for weeks mean marrow failure with infiltration. A normal X-ray excludes a large mediastinal mass."},
    {t: "prose", text: "**Leukemia** is the most common malignant neoplasm in children. It is a group of diseases in which genetic abnormalities in a hematopoietic cell cause unregulated clonal proliferation."},
    {t: "flow", title: "How leukemia harms the child", nodes: [
      {t: "Genetic change", sub: "In one hematopoietic cell"},
      {t: "Faster proliferation, less apoptosis", sub: "Blasts accumulate"},
      {t: "Marrow fails", sub: "Anemia, bleeding, infection"},
      {t: "Spread outside the marrow", sub: "Liver, spleen, nodes, brain, testis"}
    ]},
    {t: "table", title: "Types of leukemia in children", head: ["Type", "Share"], rows: [
      ["All leukemias", "41% of malignancies below 15 years"],
      ["**Acute lymphoblastic (ALL)**", "**77%, most common**"],
      ["Acute myelogenous (AML)", "11%"],
      ["Chronic myelogenous (CML)", "2 to 3%"],
      ["Juvenile myelomonocytic (JMML)", "1 to 2%"]
    ], noFolders: true, widths: [60, 40], pad: "snug"},
    {t: "note", label: "AI suggests", text: "Recent editions of Nelson give leukemia as about 31% of malignancies below 15 years, not 41%. Follow the lecture in its exam."},
    {t: "figure", slot: "m10.1-f11b", label: "Page 11 figure", caption: "Normal smear (left) and leukemic smear (right).", describes: "The right side is crowded with large, dark immature cells."},
    {t: "prose", text: "**Acute lymphoblastic leukemia (ALL)** was the first disseminated cancer known to be curable. It peaks at **2 to 3 years** and is more common in **boys** and in **Down syndrome, ataxia-telangiectasia and Fanconi anemia**. The cause is unknown, with a link to radiation."},
    {t: "prose", text: "Classification is by morphology, cell membrane markers, cytogenetics and molecular genetics."},
    {t: "table", title: "FAB classification of ALL", head: ["Type", "Description"], rows: [
      ["**L1**", "Small, monomorphic. Covered by the PhilHealth Z package"],
      ["L2", "Large, heterogeneous"],
      ["**L3**", "**Burkitt-cell type**"]
    ], noFolders: true, widths: [20, 80], pad: "snug", caption: "FAB is French-American-British."},
    {t: "head", text: "Clinical manifestations", lvl: 1},
    {t: "list", items: ["Often an upper respiratory infection 1 to 2 months before.", "Early: fatigue, anorexia, irritability, low fever.", "**Bone or joint pain** after days or weeks. {OT}", "Pallor, bruising, epistaxis, petechiae and purpura, pinpoint bleeding in the mucosa.", "**Lymphadenopathy and hepatosplenomegaly.**", "Signs of increased intracranial pressure if the central nervous system (CNS) is involved."]},
    {t: "prose", text: "The lecturer's tip: a pale child with **leg pain** may have leukemia, and the prognosis is not good above 10 years."},
    {t: "head", text: "Diagnosis", lvl: 1},
    {t: "table", title: "Diagnosis of ALL", head: ["Test", "Finding"], rows: [
      ["**CBC**", "Anemia, thrombocytopenia, or both. White cells may be below 10,000, and blasts may be missed or first reported as atypical lymphocytes {OT}"],
      ["**Bone marrow**", "**More than 25% lymphoblasts**, a homogeneous population"],
      ["**Cerebrospinal fluid (CSF)**", "Part of staging. Lymphoblasts with raised white cells mean meningeal leukemia"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does leukemia cause bone pain? 2. Why is a high white count no protection against infection? 3. Why must steroids not be given before the marrow study?", answer: "1. Blasts expand inside the rigid marrow and lift the periosteum. It often wakes the child at night. 2. The cells are blasts that cannot fight. Look at the absolute neutrophil count. 3. They kill lymphoblasts quickly and may hide the diagnosis."}
  ]},
  {id: "m10.1-s12", title: "XII. Treatment and Prognosis of ALL", blocks: [
    {t: "table", title: "Phases of treatment", head: ["Phase", "Duration", "Drugs"], rows: [
      ["**Induction**", "4 weeks", "Prednisone, **vincristine**, PEG-asparaginase, daunorubicin"],
      ["Consolidation", "8 weeks", "Cyclophosphamide, cytarabine, mercaptopurine, vincristine, PEG-asparaginase"],
      ["Interim maintenance", "8 weeks", "High-dose methotrexate, mercaptopurine, vincristine"],
      ["Delayed intensification", "8 weeks", "Dexamethasone, vincristine, PEG-asparaginase, doxorubicin, cyclophosphamide, cytarabine, thioguanine"],
      ["**Maintenance**", "2 to 3 years", "**Daily mercaptopurine, weekly oral methotrexate**, vincristine, dexamethasone"]
    ], noFolders: true, widths: [26, 16, 58], pad: "snug", minW: 540, caption: "Intrathecal methotrexate is given intermittently."},
    {t: "list", items: ["**Remission induction** eradicates leukemic cells from the marrow.", "**CNS therapy** prevents a later CNS relapse.", "**Maintenance** may take longer due to infections or hospitalization, since the immune system is weak. {OT}"]},
    {t: "prose", text: "**Prognosis**: survival is **above 80% at 5 years**. ALL, particularly pre-B cell, is highly curable. The most important factors are risk-directed therapy, stage, age, and **response to initial therapy**."},
    {t: "table", title: "Factors that worsen the outcome of ALL", head: ["Factor", "High risk"], rows: [
      ["**Age**", "Below 1 year or above 10 years"],
      ["**White cell count**", "Above 100,000 at diagnosis"],
      ["**Early response**", "Poor, may be a pre-T cell type"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The NCI criteria call a white cell count of 50,000 or more, or age 10 years or more, high risk in B-cell ALL. The lecture uses 100,000."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why treat the CNS when the CSF is clear? 2. What is tumor lysis syndrome, and when is it feared? 3. Which drug causes foot drop and constipation?", answer: "1. Drugs cross the blood-brain barrier poorly, so hidden blasts survive there and cause relapse. 2. In the first days of induction, dying blasts release potassium, phosphate and uric acid. Hydration and allopurinol protect the kidney. 3. Vincristine. It poisons the microtubules of nerves. It is fatal if given into the CSF."}
  ]},
  {id: "m10.1-s13", title: "XIII. Acute Myelogenous Leukemia", blocks: [
    {t: "prose", text: "**Acute myelogenous leukemia (AML)** becomes relatively more frequent in adolescence: 36% of cases at 15 to 19 years. Risk factors are ionizing radiation, chemotherapy, organic solvents, Down syndrome and Fanconi anemia. More than 30% of marrow cells are a homogeneous population of blasts."},
    {t: "note", label: "AI suggests", text: "The World Health Organization uses 20% blasts for AML. The FAB system used 30%."},
    {t: "table", title: "FAB classification of AML", head: ["Type", "Name", "Predominant cell"], rows: [
      ["M0", "Undifferentiated, minimally differentiated", "Myeloblasts"],
      ["M1", "Without maturation", "Myeloblasts"],
      ["M2", "With maturation", "Myeloblasts with differentiation"],
      ["**M3**", "**Promyelocytic**", "Hypergranular promyelocytes"],
      ["M4", "Myelomonocytic", "Myelomonoblasts"],
      ["M5a, M5b", "Monoblastic, monocytic", "Monoblasts"],
      ["M6", "Erythroleukemia", "Erythroblasts and myeloblasts"],
      ["**M7**", "**Megakaryocytic**", "Megakaryoblasts"]
    ], noFolders: true, widths: [18, 46, 36], pad: "snug", caption: "Merged from Tables No. 11 and 14, which label M0 and M1 slightly differently. Rare types: eosinophilic, natural killer."},
    {t: "prose", text: "AML presents with marrow failure as in ALL, plus **signs of tissue infiltration**:"},
    {t: "list", items: ["**Subcutaneous nodules or blueberry muffin lesions**, also seen in TORCH infection and congenital rubella. {OT}", "**Gingival hyperplasia.** {OT}", "**Disseminated intravascular coagulation (DIC).**", "Granulocytic sarcoma (chloroma), a solid mass of myeloblasts."]},
    {t: "figure", slot: "m10.1-f20", label: "Figure No. 20", caption: "Blueberry muffin lesions, gingival hyperplasia and a subcutaneous nodule.", describes: "Left to right. Consider AML when any of these is seen."},
    {t: "prose", text: "**Treatment**: aggressive multiagent chemotherapy, and matched sibling marrow or stem cell transplant. AML has a **poor prognosis**."},
    {t: "table", title: "ALL vs AML", head: ["Feature", "ALL", "AML"], rows: [
      ["Age (key)", "Peak **2 to 3 years**", "Rises in **adolescence**"],
      ["Share", "77%", "11%"],
      ["Clue", "Bone pain, nodes", "**Gum swelling, skin nodules, DIC**"],
      ["Blasts in marrow", "More than 25%", "More than 30%"],
      ["Prognosis", "Survival above 80%", "Poor"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Which AML type is linked to DIC, and what treats it? 2. Which type is typical of Down syndrome? 3. Why are the gums swollen in M4 and M5?", answer: "1. M3. The granules of promyelocytes release tissue factor. All-trans retinoic acid makes the cells mature. 2. M7, megakaryoblastic, usually before 5 years. It responds well to treatment. 3. Monocytes normally enter tissue, and so do their blasts."}
  ]},
  {id: "m10.1-s14", title: "XIV. Hemostasis", blocks: [
    {t: "prose", text: "**Hemostasis** keeps blood fluid in normal vessels and forms a localized plug at a site of injury. It depends on the vessel wall, platelets, coagulation proteins, anticoagulant proteins and the fibrinolytic system. Impaired clotting causes hemorrhage, and excess causes thrombosis."},
    {t: "table", title: "Primary vs secondary hemostasis", head: ["Feature", "Primary", "Secondary"], rows: [
      ["Result (key)", "**Weak platelet plug** (white clot)", "**Stable fibrin clot** (red clot)"],
      ["Players", "Vessel wall, platelets", "Clotting factors"],
      ["Steps", "Vasoconstriction, adhesion, activation, white clot", "Factor activation, prothrombin to thrombin, fibrinogen to fibrin"],
      ["If defective", "Mucocutaneous bleeding", "Deep bleeding"]
    ]},
    {t: "figure", slot: "m10.1-f22", label: "Figure No. 22", caption: "Coagulation cascade.", describes: "Intrinsic: XII, XI, IX with VIII. Extrinsic: tissue factor with VII. Both activate X, then prothrombin to thrombin, fibrinogen to fibrin, and XIII stabilizes it."},
    {t: "table", title: "Coagulation pathways", head: ["Pathway", "Trigger", "Factors"], rows: [
      ["**Extrinsic**", "Tissue damage releases **tissue factor**", "VII"],
      ["**Intrinsic**", "Contact with a negatively charged surface", "XII, XI, IX, VIII"],
      ["**Common**", "**Factor X**, the meeting point {OT}", "X, V, prothrombin, fibrinogen, XIII"]
    ], noFolders: true, widths: [22, 44, 34], pad: "snug"},
    {t: "prose", text: "**Fibrinolysis** is the enzymatic breakdown of fibrin. ~~Tissue plasminogen activator (tPA)~~ binds to fibrin and turns **plasminogen** into ~~plasmin~~, which cuts the mesh into fragments that other proteases clear. It is regulated, since systemic proteolysis would dissolve healthy tissue, and early lysis would endanger a needed clot. {OT}"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the plug need fibrin? 2. Which vitamin is needed by factors II, VII, IX and X?", answer: "1. Platelets hold for minutes. Without fibrin they wash away, which explains delayed bleeding in hemophilia. 2. Vitamin K. Factor VII has the shortest half-life, so the PT rises first."}
  ]},
  {id: "m10.1-s15", title: "XV. Evaluation of a Bleeding Child", blocks: [
    {t: "prose", text: "**History**: site, severity and duration, age of onset, spontaneous or after trauma, personal and family history, bleeding after surgery, and slow healing of superficial injury."},
    {t: "table", title: "Mucocutaneous vs deep bleeding", head: ["Feature", "Mucocutaneous", "Deep"], rows: [
      ["Defect (key)", "**Platelets or vessel wall**", "**Clotting factors** {OT}"],
      ["Signs", "Petechiae, ecchymoses, gum and nose bleeding", "**Hemarthrosis**, muscle hematoma {MK}"],
      ["Example", "Thrombocytopenia", "**Hemophilia**"]
    ]},
    {t: "table", title: "Petechiae, purpura and ecchymosis", head: ["Feature", "Petechiae and purpura", "Ecchymosis"], rows: [
      ["Size (key)", "Petechiae **1 to 3 mm**, purpura larger", "Above **3 mm**"],
      ["Color", "Deep red or purple, fades", "Purple, then green, yellow, brown"],
      ["Shape", "Rounded, flat", "Rounded or irregular, may have a central hematoma"],
      ["Pressure", "Does not blanch", "Does not blanch"],
      ["Meaning", "Bleeding disorder, emboli, **palpable purpura in vasculitis**", "Bruising, trauma, bleeding disorder"]
    ]},
    {t: "prose", text: "The text defines petechiae as 1 to 2 mm, ecchymosis as larger, and a **hematoma** as blood collected within the tissue."},
    {t: "figrow", figs: [
      {slot: "m10.1-f24", label: "Figure No. 24", caption: "Mucocutaneous bleeding.", describes: "Palatal and facial petechiae, and purpura of the foot."},
      {slot: "m10.1-f25", label: "Figure No. 25", caption: "Deep bleeding.", describes: "A swollen, bruised knee, and swelling of one knee compared with the other."}
    ]},
    {t: "figure", slot: "m10.1-f26", label: "Figure No. 26", caption: "Deep vein thrombosis.", describes: "One leg is red, warm and swollen."},
    {t: "prose", text: "**Warm, swollen, tender extremities** suggest venous thrombosis. {OT}"},
    {t: "table", title: "Screening tests", head: ["Test", "What it measures"], rows: [
      ["**Platelet count**", "Number of platelets"],
      ["**Prothrombin time (PT)**", "Clotting started by tissue factor: extrinsic and common"],
      ["**Partial thromboplastin time (PTT)**", "Intrinsic and common pathway"],
      ["Thrombin time", "Fibrinogen function"],
      ["Factor assay", "If a screening test is abnormal"]
    ], noFolders: true, widths: [38, 62], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The trans says that PTT measures factor XI. It screens the whole intrinsic and common pathway: XII, XI, IX, VIII, X, V, II and fibrinogen."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What does a prolonged PTT with normal PT mean? 2. Why are petechiae on the legs?", answer: "1. A defect in VIII, IX, XI or XII. In a bleeding boy, think of hemophilia. Factor XII lack does not cause bleeding. 2. Gravity raises the pressure in small vessels, so leaks show there first."}
  ]},
  {id: "m10.1-s16", title: "XVI. Hemophilia: Types, Inheritance and Severity", blocks: [
    {t: "prose", text: "**Hemophilia** is an inherited bleeding disorder caused by a mutation in a gene on the **X chromosome** for a clotting factor."},
    {t: "table", title: "Types of hemophilia", head: ["Type", "Factor", "Share"], rows: [
      ["**A**, classic", "**VIII**", "80%"],
      ["**B**, Christmas disease", "**IX**", "20%"],
      ["**C**", "**XI**", "Very rare"]
    ], noFolders: true, widths: [40, 30, 30], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The trans calls hemophilia C acquired. It is inherited, usually autosomal recessive, on chromosome 4. Acquired hemophilia is a different disease, with antibodies against factor VIII."},
    {t: "table", title: "X-linked inheritance: chance for each pregnancy", head: ["Parents", "Sons", "Daughters"], rows: [
      ["**Father affected**, mother normal", "**None affected**", "**All are carriers**"],
      ["Father normal, **mother carrier**", "**Half affected** (25% overall)", "Half are carriers (25% overall)"],
      ["**Father affected, mother carrier**", "Half affected (25% overall)", "Half **affected**, half carriers (25% each overall)"]
    ], noFolders: true, widths: [36, 30, 34], pad: "snug", fromFig: "Figures No. 27, 28 and 29"},
    {t: "prose", text: "An affected daughter is seen in **consanguineous marriage**, as in royal families, so draw the pedigree."},
    {t: "prose", text: "**Symptoms**: bleeding and bruises, joint pain, swelling and tightness, painful headache, neck pain. In a toddler, suspect hemophilia when a sutured wound keeps bleeding for days. Teens and adults bleed into muscles and joints and may need a wheelchair."},
    {t: "prose", text: "The hallmark is **hemarthrosis**: bleeding in a joint, spontaneous or after minor trauma. {MK}"},
    {t: "table", title: "Severity of hemophilia", head: ["Severity", "Factor activity", "Bleeding"], rows: [
      ["**Mild**", "Above 5%", "Needs significant trauma"],
      ["**Moderate**", "1 to 5%", "Mild trauma"],
      ["**Severe**", "**Below 1%**", "**Spontaneous**"]
    ], noFolders: true, widths: [28, 32, 40], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the joint bleed most? 2. Why can the son of a man with hemophilia not inherit it from him? 3. Can a carrier bleed?", answer: "1. Synovium has little tissue factor and depends on the intrinsic pathway, and it is stressed by every step. 2. The father gives the son his Y chromosome. The X comes from the mother. 3. Yes. If the normal X is inactivated in most liver cells, her factor level may be low enough for heavy menses or postoperative bleeding."}
  ]},
  {id: "m10.1-s17", title: "XVII. Hemophilia: Bleeds, Laboratory and Treatment", blocks: [
    {t: "table", title: "Bleeds by site", head: ["Site", "Findings", "Factor dose"], rows: [
      ["**Neck**", "Swelling, bleeding in the potential spaces of the neck, **airway compromise: emergency**", "**Major**"],
      ["**Iliopsoas**", "Flexed hip, pain, cannot extend the leg", "**Major**"],
      ["Deltoid, forearm", "Bruising, swelling", "Routine. Major if compartment syndrome"],
      ["Buttock", "Pain, with or without swelling", "Routine. Major if tingling or swelling of the leg"],
      ["Thigh, calf", "Pain, impaired mobility", "Routine. Major if compartment syndrome"],
      ["Soft tissue", "Tender, no loss of function", "None"]
    ], noFolders: true, widths: [22, 44, 34], pad: "snug", minW: 520, fromFig: "Figure No. 30"},
    {t: "prose", text: "**Laboratory**: prolonged aPTT, normal PT, normal bleeding time, and reduced factor VIII or IX on assay."},
    {t: "head", text: "Factor replacement", lvl: 1},
    {t: "table", title: "Target level and dose", head: ["Item", "Value"], rows: [
      ["Mild to moderate bleeding", "Raise the factor to **35 to 50%**"],
      ["Major bleeding", "Raise to 100%"],
      ["**Factor VIII dose (IU)**", "% desired x weight in kg x 0.5"],
      ["**Factor IX dose (IU)**", "% desired x weight in kg x 1.4"]
    ], noFolders: true, widths: [44, 56], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The trans prints a hematocrit of 35 to 50%. The target is the factor level. The 1.4 multiplier applies to recombinant factor IX, and 1.0 is used for the plasma-derived product."},
    {t: "case", label: "Question", prompt: "A 20-kg boy with hemophilia A has a neck bleed. What dose of factor VIII do you give?", answer: "**1,000 IU.** 100 x 20 x 0.5.", rationale: "The neck is a major bleed, so the target is 100%. For factor IX, the dose would be 100 x 20 x 1.4 = 2,800 IU."},
    {t: "prose", text: "Ideally, give the factor that is lacking. If there is no assay yet, **cryoprecipitate** may be given, which does not treat the disease itself. {OT}"},
    {t: "note", label: "AI explains", text: "Cryoprecipitate has factor VIII, von Willebrand factor, fibrinogen and factor XIII, but no factor IX. Fresh frozen plasma has factor IX."},
    {t: "prose", text: "**Complications**: chronic arthropathy, **inhibitors** (antibodies) to factor VIII or IX, and transfusion-transmitted infection."},
    {t: "list", items: ["**Supportive care**: car seats, seatbelts and bike helmets.", "Avoid violent contact sports and high-risk behavior in teens.", "**Avoid aspirin and NSAIDs**, which affect platelets.", "**Vaccinate against hepatitis B**, because of frequent transfusions."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does an iliopsoas bleed mimic appendicitis? 2. When do you suspect an inhibitor? 3. Why is factor IX given in a larger dose?", answer: "1. Pain is in the groin or right lower abdomen and the hip is flexed. The appendix is not cut before the factor is replaced. 2. When a proper dose fails to stop the bleeding. The PTT does not correct on mixing with normal plasma. 3. It is a small molecule that spreads outside the vessels, so half of the dose leaves the blood."}
  ]},
  {id: "m10.1-final", title: "XVIII. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["Yolk sac → liver and spleen → marrow.", "EPO from the kidney; gamma chains bind oxygen tightly.", "RPI above 3 is a good response, below 2 is poor.", "Iron deficiency: ferritin falls first; TIBC rises; platelets rise.", "Elemental iron 3 to 6 mg/kg/day; reticulocytes peak at 5 to 7 days.", "Fanconi: thumbs, cafe au lait, chromosome breakage test.", "ALL: 2 to 3 years, bone pain, above 25% blasts; bad below 1 or above 10 years.", "AML: gums, skin nodules, DIC.", "Hemophilia: hemarthrosis, long aPTT, normal PT; factor VIII dose is % x kg x 0.5."]}
  ]}
], summary: ["## I. Hematopoiesis", "Yolk sac to 2 months, liver and spleen to 7 months, marrow after", "Children → long bones, adults → axial", "## II. White cells and platelets", "Primary granules → promyelocyte", "Secondary granules → myelocyte", "TPO → platelets", "## III. Red cells", "Hypoxia → HIF → EPO → marrow", "HbA alpha beta, HbF alpha gamma", "## IV. Presentation", "Hemic murmur → below 5 to 6 g/dL", "Pallor plus organomegaly → malignancy or hemolysis", "## V. Tests", "MCV → Hct x 10 / RBC", "MCHC → Hgb x 100 / Hct", "RPI above 3 → good marrow", "## VI. Types", "Microcytic → iron, thalassemia, lead", "Normocytic → chronic disease", "Macrocytic → folate, B12, aplastic", "Helmet cell → microangiopathy", "## VII. Iron deficiency", "Ferritin → iron and TIBC → hemoglobin", "Ice craving → pica", "## VIII. Iron therapy", "3 to 6 mg/kg/day elemental, 8 weeks", "Appetite 1 day, reticulocytes 5 to 7 days, stores 3 months", "Screen at 12 months", "## IX. Fanconi", "Autosomal recessive, breakage test", "Skin spots 77%, thumbs 37%", "Transplant before 10 years", "## X. Aplastic anemia", "Chloramphenicol, benzene, viruses", "Severe → neutrophils below 500, very severe below 200", "## XI. ALL", "Most common child cancer", "L3 → Burkitt", "Marrow above 25% blasts", "## XII. ALL care", "Induction 4 weeks → vincristine, steroid, asparaginase", "Maintenance → mercaptopurine daily, methotrexate weekly", "WBC above 100,000 → poor", "## XIII. AML", "M3 → promyelocytic, DIC", "M7 → Down syndrome", "## XIV. Hemostasis", "Primary → platelet, secondary → fibrin", "Factor X → meeting point", "tPA → plasmin", "## XV. Bleeding", "Petechiae → platelet", "Joint → factor", "PT extrinsic, PTT intrinsic", "## XVI. Hemophilia", "A → VIII, B → IX, C → XI", "Severe → below 1%", "Affected father → carrier daughters, normal sons", "## XVII. Treatment", "Neck, iliopsoas → major dose", "VIII x 0.5, IX x 1.4", "No aspirin", "## Commonly confused", "TIBC is high in iron deficiency, low in chronic disease", "Aplastic anemia has no big spleen, leukemia does", "Hemophilia has long PTT, vitamin K lack has long PT first"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "Which is the main site of hematopoiesis at 5 months of fetal life?", lvl: 1, opts: ["Liver and spleen", "Yolk sac", "Bone marrow", "Lymph nodes"], a: 0, r: "The **yolk sac** works up to 2 months. (Sec. I)", w: ["", "Up to 2 months.", "From 7 months.", "Only lymphoid cells mature here."]},
    {q: "At which stage do specific granules appear?", lvl: 1, opts: ["Myeloblast", "Promyelocyte", "Segmented neutrophil", "Myelocyte"], a: 3, r: "**Primary** granules appear earlier. (Sec. II)", w: ["Primary granules begin.", "Primary granules.", "Secretory vesicles.", ""]},
    {q: "Which organ produces most erythropoietin after birth?", lvl: 1, opts: ["Spleen", "Bone marrow", "Adrenal gland", "Kidney"], a: 3, r: "In answer to **hypoxia**. (Sec. III)", w: ["Filters red cells.", "The target of EPO.", "Makes steroids.", ""]},
    {q: "Which chains form fetal hemoglobin?", lvl: 1, opts: ["Two alpha, two beta", "Two alpha, two gamma", "Two beta, two gamma", "Two alpha, two delta"], a: 1, r: "It has **higher** oxygen affinity. (Sec. III)", w: ["HbA.", "", "Not a normal form.", "HbA2."]},
    {q: "Below what hemoglobin is a hemic murmur usually heard?", lvl: 2, opts: ["5 to 6 g/dL", "7 to 8 g/dL", "9 to 10 g/dL", "11 to 12 g/dL"], a: 0, r: "In **severe** anemia. (Sec. IV)", w: ["", "Pallor becomes visible.", "Mild.", "Near normal."]},
    {q: "What RPI shows an adequate marrow response?", lvl: 1, opts: ["Above 3", "Below 2", "Exactly 1", "Below 1"], a: 0, r: "**Below 2** is inadequate. (Sec. V)", w: ["", "Inadequate.", "The normal state without anemia.", "Marrow failure."]},
    {q: "Which cell is typical of microangiopathic hemolysis?", lvl: 1, opts: ["Target cell", "Spherocyte", "Acanthocyte", "Helmet cell"], a: 3, r: "A fragmented cell. (Sec. VI)", w: ["Thalassemia, liver disease.", "Hereditary spherocytosis.", "Severe liver disease.", ""]},
    {q: "What is the most common normocytic anemia?", lvl: 2, opts: ["Iron deficiency anemia", "Anemia of chronic disease", "Folate deficiency anemia", "Congenital aplastic anemia"], a: 1, r: "It is the **second** most common anemia worldwide. (Sec. VI)", w: ["Microcytic.", "", "Macrocytic.", "Macrocytic."]},
    {q: "Which test is the first to become abnormal in iron deficiency?", lvl: 1, opts: ["Serum ferritin", "Serum iron", "Hemoglobin", "Mean corpuscular volume"], a: 0, r: "**Stores** empty first. (Sec. VII)", w: ["", "Second stage.", "Third stage.", "Third stage."]},
    {q: "When do reticulocytes peak after oral iron?", lvl: 1, opts: ["5 to 7 days", "12 to 24 hours", "4 to 6 weeks", "3 months"], a: 0, r: "They begin at **48 to 72 hours**. (Sec. VIII)", w: ["", "Appetite improves.", "Hemoglobin has risen.", "Stores are filled."]},
    {q: "What is the oral dose of elemental iron?", lvl: 1, opts: ["1 to 2 mg/kg/day", "8 to 10 mg/kg/day", "3 to 6 mg/kg/day", "10 to 15 mg/kg/day"], a: 2, r: "For 8 weeks or more. (Sec. VIII)", w: ["Prophylaxis.", "Too high.", "", "Too high."]},
    {q: "Which test diagnoses Fanconi anemia?", lvl: 1, opts: ["Hemoglobin electrophoresis", "Chromosome breakage", "Osmotic fragility", "Serum ferritin"], a: 1, r: "If negative with high suspicion, use skin fibroblasts. (Sec. IX)", w: ["Thalassemia.", "", "Spherocytosis.", "Iron stores."]},
    {q: "What is the only cure for the marrow failure of Fanconi anemia?", lvl: 2, opts: ["Growth factor injections", "Stem cell transplant", "Antithymocyte globulin", "Lifelong red cell transfusion"], a: 1, r: "Best before 10 years. (Sec. IX)", w: ["Risk of monosomy 7.", "", "For acquired disease.", "Supportive only."]},
    {q: "Which antibiotic is a classic cause of aplastic anemia?", lvl: 1, opts: ["Amoxicillin", "Gentamicin", "Azithromycin", "Chloramphenicol"], a: 3, r: "Benzene is a classic **chemical** cause. (Sec. X)", w: ["Rash.", "Kidney and ear.", "Gut upset.", ""]},
    {q: "At what age does ALL peak?", lvl: 1, opts: ["Below 1 year", "8 to 10 years", "2 to 3 years", "15 to 19 years"], a: 2, r: "More in **boys**. (Sec. XI)", w: ["Rare and high risk.", "After the peak.", "", "AML is relatively more frequent."]},
    {q: "What percentage of lymphoblasts in the marrow defines ALL?", lvl: 1, opts: ["Above 5%", "Above 25%", "Above 10%", "Above 75%"], a: 1, r: "A **homogeneous** population. (Sec. XI)", w: ["Relapse or residual disease.", "", "Too low.", "Too high."]},
    {q: "Which pair is used in maintenance of ALL?", lvl: 2, opts: ["Mercaptopurine and methotrexate", "Daunorubicin and prednisone", "Cyclophosphamide and cytarabine", "Doxorubicin and thioguanine"], a: 0, r: "**Daily** and **weekly**. (Sec. XII)", w: ["", "Induction.", "Consolidation.", "Delayed intensification."]},
    {q: "Which FAB type is promyelocytic?", lvl: 1, opts: ["M1", "M5", "M7", "M3"], a: 3, r: "Often with **DIC**. (Sec. XIII)", w: ["Without maturation.", "Monocytic.", "Megakaryocytic.", ""]},
    {q: "Where do the intrinsic and extrinsic pathways meet?", lvl: 1, opts: ["Factor VII", "Factor IX", "Factor XIII", "Factor X"], a: 3, r: "It turns **prothrombin** to thrombin. (Sec. XIV)", w: ["Extrinsic.", "Intrinsic.", "Stabilizes fibrin.", ""]},
    {q: "Which finding suggests a platelet problem?", lvl: 2, opts: ["Hemarthrosis", "Iliopsoas hematoma", "Petechiae", "Swollen warm leg"], a: 2, r: "**Deep** bleeding suggests factor deficiency. (Sec. XV)", w: ["Factor deficiency.", "Factor deficiency.", "", "Thrombosis."]},
    {q: "Which factor is lacking in Christmas disease?", lvl: 1, opts: ["IX", "VIII", "XI", "XII"], a: 0, r: "**Hemophilia B**. (Sec. XVI)", w: ["", "Hemophilia A.", "Hemophilia C.", "Not a cause of bleeding."]},
    {q: "Which screening result fits hemophilia A?", lvl: 1, opts: ["Long aPTT, normal PT", "Normal aPTT, long PT", "Both aPTT and PT long", "Both normal, long bleeding time"], a: 0, r: "The **bleeding time** is normal. (Sec. XVII)", w: ["", "Factor VII or early vitamin K lack.", "Liver disease or DIC.", "Platelet disorder."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A 15-month-old in an old house with peeling paint has anemia, constipation and irritability. Cells are microcytic. What must be tested?", lvl: 3, opts: ["Serum folate", "Direct Coombs test", "Blood lead level", "Vitamin B12 level"], a: 2, r: "Toddlers **mouth** paint chips. (Sec. VI)", w: ["Gives large cells.", "For immune hemolysis.", "", "Gives large cells."]},
    {q: "A 14-month-old drinks 1 liter of cow's milk a day. Ferritin is low, TIBC high, hemoglobin 11.5. Which stage is this?", lvl: 3, opts: ["Prelatent", "Latent", "Frank anemia", "Chronic disease"], a: 1, r: "Transport iron is reduced, but **hemoglobin** is still normal. (Sec. VII)", w: ["TIBC would still be normal.", "", "Hemoglobin would be low.", "Ferritin would be high."]},
    {q: "A child on proper iron for 4 weeks has no change in hemoglobin. MCV is 62 and RBC count 5.9 million. The mother is also mildly anemic. What is next?", lvl: 4, opts: ["Double the iron dose", "Hemoglobin electrophoresis", "Bone marrow aspiration", "Whole blood transfusion"], a: 1, r: "Many small cells suggest **thalassemia trait**. (Sec. VIII)", w: ["Iron is not lacking.", "", "Not needed yet.", "Not indicated."]},
    {q: "A short 7-year-old with brown skin patches and a missing left thumb has platelets of 40,000 and macrocytosis. What is the most likely diagnosis?", lvl: 3, opts: ["Diamond-Blackfan anemia", "Acquired aplastic anemia", "Immune thrombocytopenia", "Fanconi anemia"], a: 3, r: "Skin, thumb, short stature and marrow failure. (Sec. IX)", w: ["Mainly red cells, in infancy.", "No anomalies.", "Isolated low platelets.", ""]},
    {q: "A 10-year-old has pancytopenia 2 months after hepatitis. There are no nodes or organomegaly. Marrow is 10% cellular. She has an identical HLA brother. What is the best treatment?", lvl: 3, opts: ["ATG-based immunosuppression", "Oral iron with folate", "Bone marrow transplant", "Vincristine and prednisone"], a: 2, r: "About 90% long-term survival with a sibling donor. (Sec. X)", w: ["If there is no sibling donor.", "No deficiency.", "", "For ALL."]},
    {q: "A 3-year-old limps from leg pain for 3 weeks with pallor, bruises and a palpable spleen. CBC shows anemia and platelets of 30,000. Which test confirms the diagnosis?", lvl: 3, opts: ["Hip ultrasound", "Antinuclear antibody test", "Bone marrow aspiration", "Serum ferritin"], a: 2, r: "To count **lymphoblasts**. (Sec. XI)", w: ["Does not explain the blood count.", "Lupus is unlikely at this age.", "", "Not iron deficiency."]},
    {q: "A 16-year-old has swollen gums, skin nodules and bleeding with low fibrinogen. What is most likely?", lvl: 3, opts: ["Acute lymphoblastic leukemia", "Acute myelogenous leukemia", "Scurvy with poor diet", "Phenytoin gum overgrowth"], a: 1, r: "Infiltration and DIC. (Sec. XIII)", w: ["Gum swelling is unusual.", "", "No low fibrinogen or nodules.", "No bleeding disorder."]},
    {q: "A 6-year-old has bruises and leg petechiae 2 weeks after a cold. Platelets are 12,000, with normal hemoglobin, WBC, PT and PTT. Where is the defect?", lvl: 3, opts: ["Primary hemostasis", "Extrinsic pathway", "Intrinsic pathway", "Fibrinolytic system"], a: 0, r: "**Low platelets** cause mucocutaneous bleeding. (Sec. XV)", w: ["", "PT is normal.", "PTT is normal.", "No sign of it."]},
    {q: "An 11-month-old boy starting to walk has a swollen knee after a slight fall. His maternal uncle is in a wheelchair due to bleeding. What is his most likely factor level?", lvl: 3, opts: ["10%", "40%", "Below 1%", "100%"], a: 2, r: "**Severe** disease bleeds spontaneously or after trivial trauma. (Sec. XVI)", w: ["Mild, needs significant trauma.", "No disease.", "", "Normal."]},
    {q: "A 9-year-old with hemophilia A has right groin pain and holds the hip flexed. What is the best first step?", lvl: 4, opts: ["Immediate appendectomy", "Factor VIII to 100%", "Ibuprofen and rest", "Factor VIII to 10%"], a: 1, r: "An **iliopsoas bleed** needs a major dose. (Sec. XVII)", w: ["Could kill without factor.", "", "NSAIDs impair platelets.", "Too low."]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "Reticulocytes 6%, hematocrit 30%, maturation factor 1.5. What is the RPI?", lvl: 4, opts: ["4.0", "2.7", "6.0", "1.3"], a: 1, r: "Pattern: calculation. 6 x 30/45 / 1.5. (Sec. V)", w: ["The factor was left out.", "", "Not corrected.", "Divided by 3."]},
    {q: "Hematocrit is 24% and RBC count is 4 million. What is the MCV?", lvl: 3, opts: ["60 fL", "96 fL", "6 fL", "167 fL"], a: 0, r: "Pattern: calculation. 24 x 10 / 4. (Sec. V)", w: ["", "This multiplies.", "The 10 was left out.", "Inverted."]},
    {q: "Which set fits iron deficiency and not chronic disease?", lvl: 3, opts: ["High ferritin, low TIBC", "Low serum iron alone", "Normal ferritin and iron", "Low ferritin, high TIBC"], a: 3, r: "Pattern: compare. In **chronic disease**, ferritin is normal or high. (Sec. VII)", w: ["Chronic disease.", "Both have it.", "Neither.", ""]},
    {q: "Serial patient: Ben, 1 year old, 9 kg, needs 5 mg/kg/day of iron from a syrup with 30 mg elemental per 5 mL. How much per day?", lvl: 4, opts: ["1.5 mL", "9.0 mL", "7.5 mL", "45 mL"], a: 2, r: "Pattern: calculation. 45 mg / 6 mg per mL. (Sec. VIII)", w: ["Divided by 30.", "Used the weight alone.", "", "This is the dose in mg."]},
    {q: "Ben is seen after 3 days of iron. What improvement can the mother already report?", lvl: 3, opts: ["Better appetite", "Pink palms", "Flat nails becoming normal", "Taller stature"], a: 0, r: "Pattern: timeline. **Enzymes** recover in 12 to 24 hours. (Sec. VIII)", w: ["", "Needs weeks.", "Needs months.", "Needs months."]},
    {q: "Which child with ALL has the worst outlook?", lvl: 3, opts: ["3 years old, WBC 8,000", "5 years old, WBC 20,000", "9 years old, WBC 15,000", "8 months old, WBC 150,000"], a: 3, r: "Pattern: count the risks. **Infancy** and high count. (Sec. XII)", w: ["Standard risk.", "Standard risk.", "Standard risk.", ""]},
    {q: "All raise the risk of both ALL and AML EXCEPT:", lvl: 3, opts: ["Down syndrome", "Fanconi anemia", "Ionizing radiation", "Iron deficiency"], a: 3, r: "Pattern: NOT item. Syndromes and radiation are the risks. (Sec. XIII)", w: ["A risk for both.", "A risk for both.", "A risk for both.", ""]},
    {q: "A man with hemophilia A marries a woman who is not a carrier. Which statement is correct?", lvl: 3, opts: ["Half of the sons are affected", "All daughters are carriers", "All of the sons are affected", "Half of the daughters are affected"], a: 1, r: "Pattern: X-linked cross. **Sons** get his Y. (Sec. XVI)", w: ["If the mother is a carrier.", "", "Impossible from the father.", "If the mother is also a carrier."]},
    {q: "A 25-kg boy with hemophilia B needs a level of 40% for a knee bleed. What dose of factor IX by the lecture formula?", lvl: 4, opts: ["500 IU", "1,400 IU", "1,000 IU", "3,500 IU"], a: 1, r: "Pattern: calculation. 40 x 25 x 1.4. (Sec. XVII)", w: ["Used 0.5, for factor VIII.", "", "Left out the multiplier.", "Used 100%."]},
    {q: "Which vaccine is stressed in hemophilia because of blood products?", lvl: 3, opts: ["Hepatitis B", "Rotavirus", "Hepatitis A alone", "Varicella"], a: 0, r: "Pattern: reason to item. **Transfusion-transmitted** infection. (Sec. XVII)", w: ["", "Not blood-borne.", "Mostly from food.", "Not blood-borne."]}
  ]}
], match: [
  {id: "m10.1-match1", title: "Drug or agent and link", left: "Agent", right: "Link", pairs: [
    ["Chloramphenicol", "Aplastic anemia"],
    ["Vincristine", "Induction of ALL"],
    ["Mercaptopurine", "Daily maintenance"],
    ["Antithymocyte globulin", "No sibling donor"],
    ["Iron sucrose", "Malabsorption of iron"]
  ], extra: ["Hemophilia A"]},
  {id: "m10.1-match2", title: "Red cell and disease", left: "Cell", right: "Disease", pairs: [
    ["Target cell", "Thalassemia"],
    ["Acanthocyte", "Severe liver disease"],
    ["Helmet cell", "Microangiopathic hemolysis"],
    ["Small pale cell", "Iron deficiency"],
    ["Large cell", "Folate deficiency"]
  ], extra: ["Hemophilia"]},
  {id: "m10.1-match3", title: "FAB type and name", left: "Type", right: "Name", pairs: [
    ["L1", "Small, monomorphic"],
    ["L3", "Burkitt cell"],
    ["M3", "Promyelocytic"],
    ["M6", "Erythroleukemia"],
    ["M7", "Megakaryoblastic"]
  ], extra: ["Chronic myelogenous"]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m10.1", value: {title: "M10.1 · Hematology I", tables: [
  {title: "Anemia by size", head: ["Size", "Think of"], rows: [
    ["Microcytic", "Iron deficiency, thalassemia, lead"],
    ["Normocytic", "Chronic disease, bleeding, hemolysis"],
    ["Macrocytic", "Folate, B12, aplastic, Down syndrome"]
  ]},
  {title: "Iron response", head: ["Time", "Sign"], rows: [
    ["1 day", "Appetite"],
    ["2 to 3 days", "Reticulocytes start"],
    ["5 to 7 days", "Peak"],
    ["1 month", "Hemoglobin"],
    ["3 months", "Stores"]
  ]},
  {title: "Fanconi and acquired aplastic anemia", head: ["Feature", "Fanconi", "Acquired"], rows: [
    ["Cause", "Autosomal recessive", "Drug, virus, immune"],
    ["Body", "Thumb, skin spots, short", "Normal"],
    ["Test", "Chromosome breakage", "Marrow, history"]
  ]},
  {title: "ALL and AML", head: ["Feature", "ALL", "AML"], rows: [
    ["Age", "2 to 3 years", "Adolescent"],
    ["Clue", "Bone pain", "Gums, nodules, DIC"],
    ["Outcome", "Good", "Poor"]
  ]},
  {title: "Pattern of bleeding", head: ["Pattern", "Defect"], rows: [
    ["Petechiae", "Platelet"],
    ["Hemarthrosis", "Factor"],
    ["Long PT only", "Extrinsic"],
    ["Long PTT only", "Intrinsic"]
  ]},
  {title: "Hemophilia numbers", head: ["Item", "Value"], rows: [
    ["Severe", "Below 1%"],
    ["Moderate", "1 to 5%"],
    ["Factor VIII dose", "% x kg x 0.5"],
    ["Factor IX dose", "% x kg x 1.4"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
