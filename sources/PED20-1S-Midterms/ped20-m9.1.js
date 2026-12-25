// PED20 M9.1 · Nutrition
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m9.1", short: "M9.1 · Nutrition", meta: "Module 9.1 · Dr. April P. Padua-Zamora · August 20, 2026", look: "vivid", sections: [
  {id: "m9.1-s1", title: "I. Malnutrition and the Triple Burden", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. April Padua-Zamora. Tables pasted as pictures were typed out. Small or non-instructional pictures (Figures No. 2, 7, 15, 17, 22, 23 and 24) are described in the text."},
    {t: "prose", text: "**Malnutrition** is a deficiency or excess in nutrient intake, an imbalance of essential nutrients, or impaired nutrient utilization. If supply is less than demand, the result is **undernutrition**. Some children take in nutrients but cannot use them well."},
    {t: "prose", text: "A common misconception is that malnutrition means only undernutrition. **Obesity and overnutrition are also malnutrition**: excessive calories do not equal appropriate nutrition."},
    {t: "table", title: "Forms of malnutrition", head: ["Type", "Form", "Meaning"], rows: [
      ["**Undernutrition**", "**Underweight**", "Low weight for age"],
      ["", "**Stunting**", "Low height for age"],
      ["", "**Wasting**", "Low weight for height"],
      ["", "**Micronutrient deficiencies**", "Lack of vitamins or minerals"],
      ["**Overnutrition**", "**Overweight**, **obesity**", "Excess weight for height or body mass index"]
    ], noFolders: true, widths: [26, 34, 40], pad: "snug", fromFig: "Figure No. 1"},
    {t: "prose", text: "The **triple burden of malnutrition** is undernutrition (underweight and wasting), micronutrient deficiency, and overnutrition. The Philippines now faces all three."},
    {t: "head", text: "Trends among Filipino children", lvl: 1},
    {t: "figure", slot: "m9.1-f3", label: "Figure No. 3", caption: "Prevalence of malnutrition, 0 to 59 months, 1989 to 2025.", describes: "2025: stunting 25.3%, underweight 16.2%, wasting 5.1%, overweight-for-height 3.8%. Stunting was 44.5% in 1989."},
    {t: "prose", text: "Stunting remains a significant public health problem: more than a quarter of children below 5 years, though slowly decreasing. It is followed by underweight, wasting, then overweight."},
    {t: "figrow", figs: [
      {slot: "m9.1-f4", label: "Figure No. 4", caption: "Above 5 to 10 years, 2003 to 2025.", describes: "2025: stunting 18.9%, underweight 18.6%, overweight and obesity 16.0%, wasting 6.1%."},
      {slot: "m9.1-f5", label: "Figure No. 5", caption: "Above 10 to 19 years, 2003 to 2025.", describes: "2025: stunting 21.4%, overweight and obesity 15.6%, wasting 9.6%."}
    ]},
    {t: "list", items: ["**Above 5 to 10 years**: stunting and underweight persist. Overweight and obesity are rising at 16%, projected to reach **30% by 2030** if not managed.", "**Above 10 to 19 years**: a heavier burden of overweight and obesity from lifestyle changes. Stunting is still the most prevalent form.", "In 2023, overweight and obesity in this age group had tripled, from 5% to about 15%, after the pandemic."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why can an obese child be malnourished? 2. Why does stunting stay high even when wasting falls?", answer: "1. Junk food gives many calories and few micronutrients. The child stores fat while lacking iron, zinc or vitamins. 2. Wasting responds in weeks to food. Stunting records years of poor intake and infection, mostly before 2 years, and does not reverse easily."}
  ]},
  {id: "m9.1-s2", title: "II. Nutritional Assessment: Anthropometry", blocks: [
    {t: "prose", text: "**Nutritional assessment** is an integral part of the evaluation of all children with acute and chronic disease. It is the primary step for a child whose growth differs from the norm."},
    {t: "checks", title: "Components of nutritional assessment", items: [
      {t: "A", sub: "Anthropometry"},
      {t: "B", sub: "Biochemical parameters"},
      {t: "C", sub: "Clinical evaluation"},
      {t: "D", sub: "Dietary intake"}
    ], tone: "accent"},
    {t: "prose", text: "Components: anthropometry, biochemical parameters, clinical evaluation (physical examination) and dietary intake. For the majority of children, **A, C and D are enough**. Only a subset, such as those suspected of micronutrient deficiency, needs laboratory tests (B)."},
    {t: "head", text: "Anthropometry", lvl: 1},
    {t: "prose", text: "**Anthropometry** is the measurement of the physical dimensions and gross composition of the body. It reflects **growth**. A single value is compared with a reference curve. Values should be **plotted over time**, at regular intervals, so primary care visits play a big part."},
    {t: "prose", text: "Calibrate the equipment: weighing scale to 0.1 kg (100 g), stadiometer to **0.1 cm**."},
    {t: "table", title: "Measuring weight and stature", head: ["Age", "Weight", "Stature"], rows: [
      ["**Below 2 years**", "Infant scale or **tared** scale (can be reset to zero). No clothes, or a clean diaper after zeroing the scale with a diaper on it", "**Recumbent length**. Headboard and movable footboard, **two workers**: one holds the head, the other moves the footboard to the flat soles"],
      ["**2 years and older**", "Alone, standing still, in light clothing without shoes", "**Standing height**. Back of the head, shoulders, buttocks and heels touch the wall. No slouching. Lower the bar to the top of the head"]
    ], noFolders: true, widths: [18, 40, 42], pad: "roomy"},
    {t: "prose", text: "For a child too big for the infant scale, weigh the caregiver, then the caregiver carrying the child, and **subtract**. With a tared scale, reset to zero with the caregiver on it, and it will show the child's weight directly."},
    {t: "figure", slot: "m9.1-f8", label: "Figure No. 8", caption: "Measuring recumbent length (left) and standing height (right).", describes: "Arrows on the right mark the head, shoulders, buttocks and heels against the wall."},
    {t: "head", text: "Length or height?", lvl: 1},
    {t: "prose", text: "Standing height is about **0.7 cm less** than recumbent length."},
    {t: "table", title: "Converting length and height", head: ["Situation", "Do", "Example"], rows: [
      ["Below 2 years, will not lie down", "Measure height, **add 0.7 cm**", "80 + 0.7 = 80.7 cm"],
      ["2 years or older, cannot stand", "Measure length, **subtract 0.7 cm**", "95 - 0.7 = 94.3 cm"]
    ], noFolders: true, widths: [36, 36, 28], pad: "snug"},
    {t: "head", text: "Relative weight and MUAC", lvl: 1},
    {t: "prose", text: "Weight relative to stature gives a more complete picture than either alone. Use **weight-for-length** (0 to 2 years), **weight-for-height** (2 to 5 years) or **body mass index, BMI** (5 years or older, kg/m²). A low value means **wasting**, from acute or subacute deprivation, or conditions such as diarrhea and malabsorption."},
    {t: "prose", text: "**Mid-upper arm circumference (MUAC)** is an indicator of soft tissue growth and an alternative measure of wasting. It is useful in children with **edema or organomegaly**, whose weight is misleading. It is used from **1 to 5 years** (DOH and guideline), extended to children above 6 months."},
    {t: "figure", slot: "m9.1-f9", label: "Figure No. 9", caption: "Measurement of arm circumference.", describes: "Locate the tip of the shoulder and the tip of the bent elbow, mark the midpoint, straighten the arm, and wrap the tape snugly, neither tight nor loose."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is MUAC reliable when the weight is not? 2. Why is standing height shorter than length? 3. Why plot over time and not once?", answer: "1. Edema and an enlarged liver add weight without tissue. The upper arm collects little edema and shows muscle and fat. 2. Gravity compresses the spine and joints on standing. 3. One point shows a position. The slope shows if growth is faltering before the child crosses a cutoff."}
  ]},
  {id: "m9.1-s3", title: "III. Growth Indicators", blocks: [
    {t: "table", title: "Interpretation of growth charts by z-score", head: ["Z-score", "Length or height for age", "Weight for age", "Weight for length or height", "BMI for age"], rows: [
      ["Above 3", "See note 1", "See note 2", "Morbidly obese", "Morbidly obese"],
      ["Above 2", "Normal", "See note 2", "Obese (note 4)", "**Obese** (note 4)"],
      ["Above 1", "Normal", "See note 2", "Overweight (note 3)", "**Overweight** (note 3)"],
      ["Median to below -1", "Normal", "Normal", "Normal", "Normal"],
      ["Below -2", "**Moderately stunted** (note 5)", "**Moderately underweight**", "**Moderately wasted**", "Wasted"],
      ["Below -3", "**Severely stunted** (note 5)", "**Severely underweight**", "**Severely wasted**", "Severely wasted"]
    ], noFolders: true, widths: [16, 22, 20, 22, 20], pad: "tight", minW: 620, fromFig: "Figure No. 10"},
    {t: "list", items: ["**Note 1**: very tall. Unless excessive, tallness may suggest an endocrine disorder, especially if parental heights are normal. Refer to a pediatric endocrinologist.", "**Note 2**: may be overweight or obese. Judge by weight-for-height or BMI-for-age.", "**Note 3**: overweight. Corresponds to a BMI of 25 kg/m² at 19 years.", "**Note 4**: obese. Corresponds to a BMI of 30 kg/m² at 19 years.", "**Note 5**: a stunted child can become overweight with over-aggressive nutritional rehabilitation.", "Children **below -1** are at risk. Follow them closely."]},
    {t: "note", label: "AI suggests", text: "For children below 5 years, WHO sets overweight at weight-for-height above +2 and obesity above +3, which this trans also uses in its obesity part. The +1 and +2 cutoffs apply to BMI-for-age at 5 to 19 years."},
    {t: "head", text: "Sample case: plotting", lvl: 1},
    {t: "prose", text: "A **3 years 6 months** old boy: weight 13 kg, height 92 cm, MUAC 14 cm."},
    {t: "figrow", figs: [
      {slot: "m9.1-f12", label: "Figure No. 12", caption: "WHO length or height-for-age, boys, birth to 5 years.", describes: "92 cm at 3 years 6 months falls near the -2 line."},
      {slot: "m9.1-f13", label: "Figure No. 13", caption: "WHO weight-for-height, boys, 2 to 5 years.", describes: "13 kg at 92 cm falls near the median."}
    ]},
    {t: "case", label: "Question", prompt: "How do you interpret the measurements of this boy?", answer: "Weight-for-age z-score 0, height-for-age -2, weight-for-height 0, MUAC normal. Conclusion of the lecture: **normal nutritional status**, with close follow-up of weight and height.", rationale: "Below -2 would already be moderate stunting, so he sits on the line."},
    {t: "note", label: "AI suggests", text: "On the WHO table, the median weight at 3 years 6 months is about 15 kg, so 13 kg lies between -2 and -1 and not at 0. The weight chart pasted as Figure No. 11 covers only birth to 2 years. The conclusion of close follow-up still holds."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why can weight-for-age mislead? 2. What does a low height with a normal weight-for-height mean?", answer: "1. It mixes height and thinness. A short child with normal proportions has a low weight-for-age but is not wasted. 2. The child is stunted but not wasted: long-standing poor growth, with present intake enough for the smaller body."}
  ]},
  {id: "m9.1-s4", title: "IV. Biochemical and Clinical Assessment", blocks: [
    {t: "prose", text: "Laboratory tests assist in the diagnosis of deficiencies. They are **not routine**, are guided by clinical assessment, and objectively confirm the deficiency."},
    {t: "table", title: "Biochemical parameters", head: ["Status", "Tests"], rows: [
      ["**Hematologic**", "Complete blood count (CBC), reticulocyte count, peripheral smear: iron, folate, B12"],
      ["**Protein**", "Albumin (half-life 21 days), transferrin (8 days), **prealbumin (2 days)**"],
      ["**Electrolytes**", "Sodium, potassium, calcium, phosphorus, magnesium"],
      ["**Specific nutrients**", "Vitamin D, vitamin K (PT-INR), iron indices (ferritin, total iron-binding capacity)"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "prose", text: "Albumin does not accurately reflect current protein status due to its long half-life. **Prealbumin** is best, but it is not widely available."},
    {t: "table", title: "Clinical signs of deficiency", head: ["Sign", "Deficiency", "Description"], rows: [
      ["**Bitot spot**", "**Vitamin A**", "Foamy white patch on the conjunctiva. Night blindness comes first. Blindness follows if untreated"],
      ["**Acrodermatitis enteropathica**", "**Zinc**", "Red rash around the mouth, anus and perineum"],
      ["**Scurvy**", "**Vitamin C**", "Inflamed gums that easily bleed"]
    ], noFolders: true, widths: [32, 20, 48], pad: "snug"},
    {t: "figrow", figs: [
      {slot: "m9.1-f14a", label: "Figure No. 14 (left)", caption: "Bitot spot and perioral acrodermatitis.", describes: "Left: white foamy patch on the conjunctiva (vitamin A). Right: red, crusted rash around the mouth (zinc)."},
      {slot: "m9.1-f14b", label: "Figure No. 14 (right)", caption: "Scurvy.", describes: "Swollen, bleeding gums from vitamin C deficiency."}
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does prealbumin show improvement first? 2. Why does albumin fall in a well-fed child with sepsis?", answer: "1. Its half-life is 2 days, so new synthesis changes the level within a week. Albumin takes three weeks to turn over by half. 2. Inflammation lowers its synthesis and makes capillaries leak. It is a marker of illness as well as of nutrition."}
  ]},
  {id: "m9.1-s5", title: "V. Undernutrition and Acute Malnutrition", blocks: [
    {t: "prose", text: "**Pediatric undernutrition** is an imbalance between requirement and intake. The cumulative deficits of energy, protein or micronutrients affect growth, development, recovery and other outcomes."},
    {t: "table", title: "Acute vs chronic undernutrition", head: ["Feature", "Acute", "Chronic"], rows: [
      ["Shows as (key)", "**Wasting**", "**Stunting**"],
      ["Measure", "Weight-for-height, MUAC", "Height-for-age"],
      ["Together?", "They usually coexist", "They usually coexist"]
    ]},
    {t: "head", text: "WHO and UNICEF nomenclature", lvl: 1},
    {t: "table", title: "Classification at 6 to 59 months", head: ["Category", "MUAC", "Weight-for-height z-score", "Edema", "Color"], rows: [
      ["Normal", "125 mm or more", "-2 to +2", "None", "Green"],
      ["**Moderate acute malnutrition (MAM)**", "115 to 124 mm", "Below -2 to -3", "None", "Yellow"],
      ["**Severe acute malnutrition (SAM)**", "**Below 115 mm**", "**Below -3**", "**Present**", "Red"]
    ], noFolders: true, widths: [30, 18, 24, 14, 14], pad: "snug", minW: 560},
    {t: "table", title: "Infants below 6 months", head: ["Category", "Weight-for-length z-score", "Edema"], rows: [
      ["Normal", "-2 to +2", "None"],
      ["MAM", "Below -2 to -3", "None"],
      ["SAM", "Below -3", "Present"]
    ], noFolders: true, widths: [30, 45, 25], pad: "snug"},
    {t: "note", label: "Source note", text: "Table No. 2 of the trans prints the normal MUAC as less than or equal to 125 mm. It should be 125 mm **or more**."},
    {t: "prose", text: "Any **one** criterion makes SAM: z-score below -3, **or** MUAC below 11.5 cm, **or** bilateral pitting edema. **Edema alone is already diagnostic.** Edema adds weight and may falsely raise the z-score. **Global acute malnutrition (GAM)** is the prevalence of SAM plus MAM in a population."},
    {t: "head", text: "Clinical forms of SAM", lvl: 1},
    {t: "table", title: "Marasmus vs kwashiorkor", head: ["Feature", "Marasmus", "Kwashiorkor"], rows: [
      ["Hallmark (key)", "**Severe wasting**", "**Edema**"],
      ["Fat", "No subcutaneous fat", "May be preserved"],
      ["Main lack", "Total calories", "**Protein**"],
      ["Abdomen", "Flat", "Distended by **ascites**"]
    ]},
    {t: "prose", text: "**Marasmus-kwashiorkor** combines wasting and edema. Children with SAM are **9 to 12 times** more likely to die than well-nourished children."},
    {t: "head", text: "Testing for edema", lvl: 1},
    {t: "prose", text: "Apply normal thumb pressure to **both feet** for at least **3 seconds**. If a shallow print persists on both, edema is present. Nutritional edema is **pitting and bilateral**. Otherwise, consider another diagnosis."},
    {t: "table", title: "Grading of bilateral pitting edema", head: ["Grade", "Extent"], rows: [
      ["+1", "Both feet"],
      ["+2", "Both feet, may include hands and lower arms"],
      ["+3", "Both feet, legs, hands, arms and **face**"]
    ], noFolders: true, widths: [20, 80], pad: "snug", align: ["center", "left"]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does low protein cause edema? 2. Why is a child with edema SAM even if the weight is normal?", answer: "1. Low albumin reduces oncotic pressure, so fluid leaves the vessels. Free radical damage, leaky cells and sodium retention add to it, which is why edema can clear before albumin rises. 2. The weight is water. The z-score is false, while the risk of death is real."}
  ]},
  {id: "m9.1-s6", title: "VI. Pathophysiology of SAM", blocks: [
    {t: "figure", slot: "m9.1-f16", label: "Figure No. 16", caption: "Pathophysiology of SAM.", describes: "Reduced intake leads to reduced mass (altered body composition) and reduced work (altered metabolism), then loss of reserve, brittle metabolism, and loss of homeostasis after a stress such as infection."},
    {t: "prose", text: "In SAM, the body adapts to low intake by lowering cellular activity. This is **reductive adaptation**. Energy is conserved, but reserve and homeostasis are lost, so infection, trauma, small bowel overgrowth or excess feeding tips the child over."},
    {t: "table", title: "Effects of SAM on the body", head: ["Function", "What happens", "Meaning for care"], rows: [
      ["**Muscle**", "Fibers thin and weak, used as energy. Also cardiac and smooth muscle", "Weakness, wasting"],
      ["**Intestine**", "Villi atrophy, fewer enzymes", "Lactose intolerance is common. High volume, concentrated or early feeds cause diarrhea"],
      ["**Heart**", "Reduced cardiac output", "Heart failure from fluid overload. In septic or hypovolemic shock, give fluids slowly (**5 to 10 mL/kg, reassess**)"],
      ["**Kidney**", "Lower renal blood flow, filtration and sodium excretion", "Too much sodium causes fluid retention"],
      ["**Immune**", "Low antibody- and cell-mediated immunity", "**95% have systemic infection** without symptoms. Give antibiotics. White cell count is unreliable"],
      ["**Temperature**", "Failure to regulate and to sweat", "No fever despite severe infection. Overheats easily"],
      ["**Electrolytes**", "Reduced **sodium-potassium pump** activity", "Standard ORS, high-sodium diets and IV fluids are dangerous. Use **ReSoMal**"]
    ], noFolders: true, widths: [16, 38, 46], pad: "snug", minW: 560},
    {t: "prose", text: "**ReSoMal** is a rehydration solution for malnutrition with lower sodium and higher potassium."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is potassium low inside the cell but sodium high in the body? 2. Why treat for infection without fever? 3. Why does a fast IV bolus kill?", answer: "1. The pump is slow, so potassium leaks out and is lost in urine while sodium enters cells. ReSoMal is built for this reversal. 2. The child cannot mount a fever or raise the white count. Waiting for signs means waiting for shock. 3. The thin heart cannot pump the load and the kidney cannot excrete it, so the lungs fill."}
  ]},
  {id: "m9.1-s7", title: "VII. PIMAM and the Appetite Test", blocks: [
    {t: "prose", text: "The **DOH Administrative Order No. 2015-0055** set the national guidelines on SAM for children under five. The lecturer called it already outdated. It focuses on those below 5 years because they are the ones who die from SAM."},
    {t: "prose", text: "**PIMAM** is the Philippine Integrated Management of Acute Malnutrition."},
    {t: "table", title: "Four components of PIMAM", head: ["Patient", "Component"], rows: [
      ["**SAM with complications**", "**Inpatient Therapeutic Care (ITC)**"],
      ["**SAM without complications**", "**Outpatient Therapeutic Care (OTC)**"],
      ["**MAM**", "**Supplementary Feeding Program**"],
      ["The community", "**Community outreach** and mobilization to prevent malnutrition"]
    ], noFolders: true, widths: [42, 58], pad: "snug", fromFig: "Figure No. 18"},
    {t: "figure", slot: "m9.1-f19", label: "Figure No. 19", caption: "Decision flowchart for OTC or ITC, 6 to 59 months.", describes: "Measurements and edema check, then appetite test, history and examination. Fails appetite, has a complication, or severe edema: ITC. Passes all: OTC."},
    {t: "table", title: "OTC or ITC?", head: ["Feature", "OTC", "ITC"], rows: [
      ["Appetite test (key)", "**Passes**", "**Fails**"],
      ["Medical complication", "None", "Present"],
      ["Edema", "No severe edema", "Grade +3, or marasmic kwashiorkor"]
    ]},
    {t: "prose", text: "The OTC needs all three to be favorable. **Any one** unfavorable finding sends the child to ITC. A child who worsens in OTC is transferred to ITC. When appetite returns, edema falls and complications resolve, the child moves back to OTC."},
    {t: "test", kind: "Test", name: "Appetite test", subtitle: "Uses ready-to-use therapeutic food to choose OTC or ITC", rows: [
      ["Pass", "Takes **3 to 4 mouthfuls** or more (more than half of the RUTF)", "plain"],
      ["Fail", "Takes less, so refer to **ITC**", "plain"],
      ["Meaning", "Loss of appetite is the best sign of severe metabolic malnutrition", "plain"],
      ["Limit", "Often theoretical, since RUTF is not widely available", "plain"]
    ]},
    {t: "prose", text: "**OTC flow**: admission, treatment with a week's supply of RUTF, **weekly** monitoring, and discharge once the child reaches MAM. Only government-designated centers are OTC or ITC sites. A child who passes but has a complication such as severe pneumonia still goes to ITC."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does appetite decide the place of care? 2. Why is home better when the child is stable?", answer: "1. Loss of appetite shows liver and metabolic failure or hidden infection. Such a child cannot handle RUTF at home. 2. It avoids hospital infection, keeps the family together, and RUTF needs no water or cooking."}
  ]},
  {id: "m9.1-s8", title: "VIII. Inpatient Care, Therapeutic Foods and the Ten Steps", blocks: [
    {t: "flow", title: "Three phases of ITC", nodes: [
      {t: "Phase 1, stabilization", sub: "Life-threatening problems, F-75, routine drugs"},
      {t: "Transition", sub: "Up to 3 days, start RUTF, monitor feeds"},
      {t: "Phase 2", sub: "Intensive feeding with RUTF or F-100"}
    ]},
    {t: "table", title: "Therapeutic foods", head: ["Food", "Phase", "Content"], rows: [
      ["**F-75**", "**Phase 1**", "**75 kcal** and 0.9 g protein per 100 mL. Low protein, fat and sodium, rich in carbohydrates. For the unstable child"],
      ["**F-100**", "Transition and Phase 2", "**100 kcal** and 2.9 g protein per 100 mL. For infants above 6 months"],
      ["**RUTF**", "Transition, or OTC", "Like F-100 **with iron**. 500 kcal per sachet (printed as 96 g). Peanut paste, sugar, vegetable fat, skimmed milk, vitamins and minerals. Child is stable and can eat"]
    ], noFolders: true, widths: [14, 24, 62], pad: "snug"},
    {t: "table", title: "What each phase does", head: ["Phase", "Care"], rows: [
      ["**Phase 1**", "Treat threats to life. Routine drugs. F-75. Monitor every 12 and 24 hours"],
      ["**Transition**", "Prepare for OTC, start RUTF. Continue drugs. Anthropometry. Weekly home follow-up, which also completes the PhilHealth package. Ideally discharge to OTC"],
      ["**Phase 2**", "Intensive feeding, emotional and physical stimulation, daily monitoring, assessment for discharge"]
    ], noFolders: true, widths: [22, 78], pad: "snug"},
    {t: "head", text: "WHO ten steps", lvl: 1},
    {t: "table", title: "Ten steps of treatment for SAM", head: ["Step", "Days 1 to 2", "Days 3 to 7", "Weeks 2 to 6"], rows: [
      ["1. Prevent and treat **hypoglycemia**", "Yes", "", ""],
      ["2. Prevent and treat **hypothermia**", "Yes", "", ""],
      ["3. Treat and prevent **dehydration**", "Yes", "", ""],
      ["4. Correct electrolytes", "Yes", "Yes", "Yes"],
      ["5. Treat **infection**", "Yes", "Yes", ""],
      ["6. Correct micronutrients", "**No iron**", "**No iron**", "**With iron**"],
      ["7. Start cautious feeding", "Yes", "Yes", ""],
      ["8. Rebuild tissue (catch-up growth)", "", "Late", "Yes"],
      ["9. Loving care and play", "Yes", "Yes", "Yes"],
      ["10. Prepare for follow-up", "", "Late", "Yes"]
    ], noFolders: true, widths: [43, 19, 19, 19], pad: "snug", align: ["left", "center", "center", "center"], fromFig: "Figure No. 20"},
    {t: "list", items: ["**Hypoglycemia**: feed early with F-75, check capillary glucose. {OT}", "**Hypothermia**: keep the child warm.", "**Dehydration**: use ReSoMal.", "**Infection**: IV antibiotics for inpatients. At least 7 days of **ampicillin or amoxicillin**. Cover for pneumonia if present. {OT}", "**Micronutrients**: do **not give iron** in stabilization. Start only after day 14, or by the **2nd week**. {MK}", "**Feeding**: F-75 first, then F-100 in rehabilitation. Do not give high calories early, because of **refeeding syndrome**.", "**Catch-up**: increase the volume of F-100 or RUTF, or refer to a dietitian.", "**Loving care and play**: sensory stimulation for emotions and cognition."]},
    {t: "prose", text: "**Refeeding syndrome** is a fall of phosphate, potassium and magnesium when a starved patient is fed fast. Insulin surges and drives them into cells, causing arrhythmia, heart failure and weakness."},
    {t: "prose", text: "**Summary**: causes of malnutrition act at societal, community and individual levels. The three main disorders are undernutrition, overnutrition and specific deficiencies."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is iron withheld early? 2. Why F-75 before F-100? 3. Why do hypoglycemia and hypothermia come together?", answer: "1. Transferrin is low, so free iron feeds bacteria and forms free radicals. Deaths rise if iron is given before infection is controlled. 2. The first goal is survival. The gut, liver and heart cannot process a high protein, sodium and energy load yet. 3. Without glucose there is no fuel for heat, and a cold child burns glucose faster. Both also signal infection."}
  ]},
  {id: "m9.1-s9", title: "IX. Hidden Hunger: Classification of Nutrients", blocks: [
    {t: "prose", text: "**Hidden hunger** is **micronutrient deficiency**. The child often shows no sign until the lack is severe. A Bitot spot already means a long and severe deficiency. {OT}"},
    {t: "columns", head: ["Causes", "Exacerbating factors", "Three basic assumptions"], cols: [
      ["Inadequate intake of vitamins and minerals", "Malabsorption", "Underutilization"],
      ["Frequent infection", "Increased requirements", "Reduced absorption, such as chronic diarrhea"],
      ["A deficiency seldom occurs alone (multinutrient malnutrition)", "Anatomic lesions indicate **chronicity**", "Children are most vulnerable"]
    ]},
    {t: "table", title: "Nutrients by quantity required", head: ["Group", "Members"], rows: [
      ["## Macronutrients"],
      ["Carbohydrate", "4 kcal/g"],
      ["Protein", "4 kcal/g"],
      ["**Fat**", "**9 kcal/g**, the most energy-dense, which is why RUTF is peanut-based"],
      ["## Micronutrients"],
      ["Water-soluble vitamins", "B1, B2, B3, B5, B6, B7, B9, B12, C"],
      ["**Fat-soluble vitamins**", "**A, D, E, K**"],
      ["Macrominerals (as listed)", "Calcium, iron, magnesium, potassium, selenium, sodium"],
      ["Trace elements", "Boron, chromium, cobalt, copper, fluoride, iodine, manganese, selenium, silicon, zinc"]
    ], noFolders: true, widths: [34, 66], pad: "snug", fromFig: "Figure No. 21"},
    {t: "note", label: "AI suggests", text: "Iron and selenium are usually classified as **trace elements**. The macrominerals are calcium, phosphorus, magnesium, sodium, potassium, chloride and sulfur."},
    {t: "head", text: "Type 1 and type 2 nutrients", lvl: 1},
    {t: "table", title: "Type 1 vs type 2 nutrient deficiency", head: ["Feature", "Type 1", "Type 2"], rows: [
      ["Effect of lack (key)", "**Specific clinical signs**", "**Growth failure**, child looks normal but small"],
      ["Members", "Vitamins A, C, D, E, K, thiamine, riboflavin, nicotinic acid, pyridoxine, folate, cobalamin, calcium, copper, iodine, iron, manganese, selenium", "Essential amino acids, nitrogen, **zinc**, magnesium, phosphorus, potassium, sodium, sulfur"],
      ["Examples", "Folate: neural tube defects. Thiamine: beriberi. Vitamin A: Bitot spots {OT}", "A stunted child with no other sign"]
    ]},
    {t: "columns", head: ["Impact on nations", "Impact on individuals"], cols: [
      ["10 to 15 points lower intellectual capacity from iodine deficiency", "Loss of more than 2% of the gross domestic product", "Heavy toll on health systems", "Many people condemned to poverty"],
      ["Full intellectual and physical potential is inhibited", "40 to 60% of children in developing countries had vitamin A deficiency", "About 200,000 preventable birth defects a year from folate deficiency"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do type 2 nutrients cause growth failure without signs? 2. Why are fat-soluble vitamins more toxic?", answer: "1. They are building blocks of every cell and have no stores. If one is missing, the body stops growing to keep tissue levels normal. 2. They are stored in liver and fat and are not excreted in urine, so doses add up."}
  ]},
  {id: "m9.1-s10", title: "X. Iron and Vitamin A", blocks: [
    {t: "prose", text: "**Iron deficiency anemia (IDA)** is the most common deficiency worldwide and a major cause of anemia. Prevalence was 14.3% at 6 months to 5 years, highest at **6 to 11 months, 48.2%** (FNRI, 2018)."},
    {t: "prose", text: "At 6 to 11 months, complementary feeding starts. Filipino families commonly give am (rice water), broth or mashed vegetables, which are low in iron and protein, and delay meat, seafood and even eggs to 9 to 10 months. **Nutrient-dense foods should be introduced earlier.**"},
    {t: "entity", kind: "Nutrient", name: "Iron", subtitle: "Needed for heme synthesis and red blood cells", rows: [
      ["Absorption", "Small bowel, mainly the **duodenum**. Improved by **vitamin C** and acid"],
      ["Sources", "Meat, poultry, fish. **Chicken liver** has the highest content"],
      ["Deficiency", "**Microcytic, hypochromic anemia**"],
      ["Toxicity", "Overdose: caustic gastritis, then scarring and small bowel obstruction"],
      ["Measures", "Iron, **ferritin** (stores), hemoglobin, **TIBC**, transferrin saturation"]
    ]},
    {t: "list", items: ["If the duodenum is bypassed, as in gastrojejunostomy, supplement iron. Most cases in children, however, are **nutritional**.", "**Ferritin** may be falsely high in inflammation or infection, masking IDA.", "**TIBC is increased** in IDA, because there is much empty capacity for binding.", "Management: iron-rich foods (liver, meat, poultry, fish, eggs) and **ferrous sulfate or fumarate**, together with vitamin C."]},
    {t: "prose", text: "**Vitamin A deficiency (VAD)** is the **top cause of preventable blindness**. National prevalence is 6.2% (mild), but 20.4% at 6 months to 5 years (severe): 27.9% at 6 months to 1 year, 19.6% at 1 to 5 years."},
    {t: "entity", kind: "Nutrient", name: "Vitamin A", subtitle: "Needed for vision, epithelial turnover and immunity", rows: [
      ["Absorption", "Small bowel"],
      ["Sources", "Carrots, sweet potatoes, dairy, leafy greens, liver"],
      ["Deficiency", "**Night blindness** (early), **Bitot spots**, xerophthalmia, **keratomalacia** (late)"],
      ["Toxicity", "Liver toxicity, hyperlipidemia, alopecia, ataxia, cheilitis, headache, **pseudotumor cerebri**"],
      ["Measures", "Retinol, retinol-binding protein"]
    ]},
    {t: "prose", text: "Vitamin A is also given in **measles**. The drops for children below 5 years come only from health centers and local government units, not from pharmacies."},
    {t: "flow", title: "Progress of vitamin A deficiency in the eye", nodes: [
      {t: "Night blindness", sub: "Low rhodopsin in rods"},
      {t: "Xerosis and Bitot spots", sub: "Dry, keratinized conjunctiva"},
      {t: "Corneal xerosis", sub: "Dull, dry cornea"},
      {t: "Keratomalacia", sub: "Soft, melting cornea and blindness"}
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does vitamin C help iron absorption? 2. Why does TIBC rise as iron falls? 3. Why is anemia most common at 6 to 11 months?", answer: "1. It reduces ferric to ferrous iron, the form that the duodenal transporter accepts. 2. The liver makes more transferrin when stores are empty, and most of its sites are free. 3. Stores from the mother run out at about 6 months, growth is fast, and breast milk alone holds little iron."}
  ]},
  {id: "m9.1-s11", title: "XI. Iodine, Zinc, Folate, B6 and Others", blocks: [
    {t: "table", title: "Key micronutrients", head: ["Item", "Iodine", "Zinc", "Folate (B9)", "Pyridoxine (B6)"], rows: [
      ["Absorbed in", "Stomach, small bowel", "Small bowel", "Small bowel", "Jejunum"],
      ["Sources", "Egg, fish, **iodized salt**, sea vegetables", "Pork, beef, shellfish", "Grains, fish, poultry, meat, dairy, leafy greens", "Grains, fish, poultry, meat, dairy, leafy greens"],
      ["Function", "Building block of thyroid hormone", "Enzyme cofactor, immunity, wound healing, antioxidant, growth", "DNA synthesis and repair, red cells, neural tube", "Hemoglobin synthesis, nerve function, glucose balance"],
      ["Deficiency", "**Goiter**, hypothyroidism", "**Acrodermatitis enteropathica**, poor growth, diarrhea, hair loss", "**Neural tube defects**, megaloblastic anemia, delayed growth, diarrhea, weakness", "Dermatitis, glossitis, **seizures**, anemia"],
      ["Toxicity", "Hyperthyroidism", "Nausea, vomiting", "Rare", "**Ataxia, sensory neuropathy**"],
      ["Measure", "TSH, free T4, 24-hour urine iodine", "Zinc level, red cell zinc, low alkaline phosphatase (not reliable)", "Folate, red cell folate", "Pyridoxal phosphate, 24-hour urine"]
    ], noFolders: true, widths: [14, 20, 23, 23, 20], pad: "snug", minW: 760},
    {t: "list", items: ["**Iodine deficiency** is a common cause of **preventable intellectual disability** and affects reproductive health. Screen pregnant women. The newborn test for congenital hypothyroidism can reveal maternal deficiency.", "It is highest in the elderly, lactating and pregnant women. In children it is 11.5% at above 10 to 12 years. It is now uncommon because of **iodized salt**, except in the mountains.", "**Zinc deficiency** may explain stunting: 17.9% at 6 months to 5 years, 23.6% at 13 to 19 years (FNRI, 2013). White rice has very little zinc. Serum levels are available only at FNRI.", "**Folate** deficiency at 13 to 19 years was 57.9% by serum and 48.45% by red cell assay (FNRI, 2010). It matters in the reproductive age to prevent **spina bifida**.", "**B6** deficiency was 78.3% by serum assay."]},
    {t: "table", title: "Other deficiencies", head: ["Vitamin", "Disease and signs"], rows: [
      ["**B3 (niacin)**", "**Pellagra**, the 3 Ds: dementia, dermatitis, diarrhea"],
      ["**B1 (thiamine)**", "**Beriberi**, dry and wet"],
      ["**D**", "**Rickets**: rachitic rosary, bowed legs, lordosis. Osteomalacia"],
      ["**C**", "**Scurvy**"],
      ["**B2 (riboflavin)**", "**Cheilitis** (lips), **glossitis** (tongue)"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does zinc deficiency cause both rash and diarrhea? 2. Why must folate be taken before pregnancy? 3. Why can isoniazid cause seizures in a child?", answer: "1. Skin and gut lining turn over fastest and need zinc enzymes to divide. Both barriers fail together. 2. The neural tube closes by day 28, often before the mother knows that she is pregnant. 3. It depletes pyridoxine, which is needed to make GABA, the inhibitory transmitter."}
  ]},
  {id: "m9.1-s12", title: "XII. Preventing and Treating Hidden Hunger", blocks: [
    {t: "prose", text: "Five approaches: dietary diversification, supplementation, food fortification, education, and treatment of the underlying problem."},
    {t: "head", text: "Dietary diversification", lvl: 1},
    {t: "prose", text: "Ideally, a child eats **4 of 7** food groups daily, or **5 of 8** if breast milk is included. Junk food is high in calories and low in micronutrients, so obese children often have deficiencies. Avoid eating it regularly, and feed a variety of nutrient-rich foods."},
    {t: "list", items: ["Grains, roots and tubers", "Legumes and nuts", "Dairy products", "Flesh foods: meat, fish, poultry, organ meats", "Eggs", "Vitamin A-rich fruits and vegetables", "Other fruits and vegetables", "Breast milk, added by the latest DOH recommendation"], ord: true},
    {t: "head", text: "Supplementation", lvl: 1},
    {t: "prose", text: "Iron, vitamin A, folic acid and multivitamins. Special groups are those in rapid growth, with eating or developmental disorders, on plant-based complementary food, or on restricted diets."},
    {t: "table", title: "Diet and the deficiency to expect", head: ["Diet", "Risk"], rows: [
      ["Plant-based complementary food", "Iron, zinc, vitamin B6"],
      ["**Vegan**", "**Vitamin B12**, also vitamin D, calcium and iron"],
      ["**Goat's milk**", "**Folic acid**"],
      ["**Rice milk**", "**Protein**"],
      ["Gluten-free (celiac disease)", "B complex and iron"]
    ], noFolders: true, widths: [46, 54], pad: "snug"},
    {t: "table", title: "Supplementation for normal children", head: ["Nutrient", "Dose"], rows: [
      ["## Iron: fortified food is preferred, not recommended in malaria-endemic areas"],
      ["Low birth weight", "Drops 15 mg elemental per 0.6 mL: 0.3 mL daily from 2 to 6 months"],
      ["6 to 11 months", "Drops 15 mg per 0.6 mL: 0.6 mL daily"],
      ["1 to 5 years", "Syrup 30 mg per 5 mL: 1 teaspoon daily for 3 months, or 30 mg weekly for 6 months"],
      ["Adolescent girls", "60 mg iron with 400 mcg folic acid, 1 tablet daily"],
      ["## Vitamin A"],
      ["6 to 12 months", "**100,000 IU** once, usually at 9 months"],
      ["Above 12 months", "**200,000 IU** every 6 months"],
      ["## Others"],
      ["Iodine", "Universal salt iodization. Supplement vulnerable groups where deficiency is severe"],
      ["**Zinc in diarrhea**", "10 to 14 days: **20 mg/day** at 6 months and above, **10 mg/day** below 6 months"]
    ], noFolders: true, widths: [34, 66], pad: "snug", fromFig: "Figure No. 25", caption: "The lecturer said there is no need to memorize the iron doses."},
    {t: "table", title: "Supplementation in SAM", head: ["Nutrient", "Dose"], rows: [
      ["Multivitamin", "Twice the recommendation for age"],
      ["**Vitamin A**", "Single dose if none in the last 6 months. Below 6 months: 50,000 IU. 6 to 12 months: 100,000 IU. Above 1 year: 200,000 IU"],
      ["Vitamin K", "1 mg/kg/day, maximum 10 mg"],
      ["Folic acid", "5 mcg/kg/day, or 5 mg loading then 1 mg/day"],
      ["Zinc", "2 mg/kg/day"],
      ["Copper", "0.3 mg/kg/day"],
      ["**Iron**", "**3 mg/kg/day from the second week**, when infection is controlled. Transfuse red cells 10 mL/kg over 3 hours only if hemoglobin is below 40 g/L"],
      ["Magnesium", "2 mL of 50% magnesium sulfate, single IM dose"],
      ["Potassium", "Potassium-rich foods"]
    ], noFolders: true, widths: [26, 74], pad: "snug", fromFig: "Figure No. 26"},
    {t: "prose", text: "Regular zinc need is only 5 to 10 mg a day, depending on age. Children on goat's or rice milk are often there because of an allergy to cow's milk, so ask what replaces it."},
    {t: "table", title: "Recommended vitamin intakes per day, birth to 18 years (male / female)", head: ["Age", "A (mcg RE)", "D (mcg)", "E (mg)", "K (mcg)", "B1 (mg)", "B2 (mg)", "B3 (mg)", "B6 (mg)", "B12 (mcg)", "Folate (mcg)", "C (mg)"], rows: [
      ["0 to 5 mo", "380 / 380", "5", "3", "7 / 6", "0.2", "0.3", "1", "0.1", "0.3", "65", "30"],
      ["6 to 11 mo", "400 / 400", "5", "4", "9 / 8", "0.4 / 0.3", "0.4 / 0.3", "5", "0.2 / 0.3", "0.4", "80 / 70", "40"],
      ["1 to 2 y", "400 / 400", "5", "4", "12", "0.5 / 0.4", "0.5 / 0.4", "6", "0.5", "0.9 / 1.0", "150", "45"],
      ["3 to 5 y", "400 / 400", "5", "5", "18 / 17", "0.5", "0.6 / 0.5", "7", "0.6 / 0.7", "1.1 / 1.2", "200", "45"],
      ["6 to 9 y", "400 / 400", "5", "6", "23", "0.7", "0.7", "9", "0.7 / 0.8", "1.3 / 1.5", "300", "45"],
      ["10 to 12 y", "500 / 500", "5", "7 / 9", "33 / 36", "0.9", "1.0 / 0.9", "11 / 12", "1.0 / 1.1", "1.8 / 2.1", "300", "45"],
      ["13 to 15 y", "700 / 500", "5", "10 / 9", "49 / 46", "1.2 / 1.0", "1.3 / 1.0", "15 / 13", "1.3 / 1.2", "2.3 / 2.2", "400", "60 / 55"],
      ["16 to 18 y", "800 / 600", "5", "11 / 10", "59 / 52", "1.4 / 1.1", "1.5 / 1.1", "18 / 14", "1.5 / 1.3", "2.7 / 2.4", "400", "70 / 60"]
    ], noFolders: true, widths: [11, 10, 6, 8, 9, 9, 9, 9, 9, 9, 6, 5], pad: "tight", minW: 980, fromFig: "Figure No. 27", caption: "Philippine Dietary Reference Intakes 2015, pediatric rows. For reference, not for memorizing. Vitamin D: 5 mcg is 200 IU."},
    {t: "head", text: "Food fortification and policies", lvl: 1},
    {t: "list", items: ["**Mass fortification**: salt, rice, noodles, chips, which reach the poor.", "**Home fortification**: micronutrient powders, not widely available."]},
    {t: "table", title: "Policies against micronutrient deficiency", head: ["Policy", "Title"], rows: [
      ["**RA 8172**", "Asin Law (iodized salt)"],
      ["**RA 8976**", "Food Fortification Law"],
      ["EO 382", "National Food Fortification Day, **November 7**"],
      ["**RA 11148**", "First 1000 Days of Life Act"],
      ["AO 2005-0014", "National Policies on Infant and Young Child Feeding"],
      ["**RA 11037**", "Comprehensive National Feeding Program"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "prose", text: "**RA 11037** includes supplemental feeding for day care children, the **school-based feeding program** (most effective based on studies, with better academic performance), milk feeding, micronutrient supplements, health examination with vaccination and deworming, Gulayan sa Paaralan, water sanitation and hygiene, and nutrition education."},
    {t: "prose", text: "Reminder: active people need more vitamins and minerals, but more does not mean healthier. Too much can be dangerous and lethal."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does a vegan child lack B12 and not folate? 2. Why put iodine in salt and not in a pill?", answer: "1. B12 comes only from animal products, while plants are rich in folate. The folate can hide the anemia while nerve damage goes on. 2. Everyone eats salt in small, steady amounts each day, so coverage does not depend on adherence."}
  ]},
  {id: "m9.1-s13", title: "XIII. Childhood Obesity: Causes and Assessment", blocks: [
    {t: "prose", text: "Obesity is now classified as a chronic disease, in line with diabetes, hypertension and dyslipidemia, and not just a risk factor. It needs medical attention, management and intervention."},
    {t: "table", title: "Contributing factors to pediatric obesity", head: ["Factor", "Details"], rows: [
      ["Genes", "Gut microbiota, heritability of BMI, rare genetic disorders"],
      ["Environment", "School, home, neighborhood, obesogenic environment"],
      ["Parenting", "High expectations with low support"],
      ["Hormones", "~~Leptin~~ signaling, hypothalamus-to-gut signaling"],
      ["Food", "Prices, food culture, policies"],
      ["Mental health", "Poor self-esteem, bullying, depression, binge eating disorder"],
      ["Health behaviors", "Screen time, sleep, low activity, stress, stigma"],
      ["Overeating behaviors", "Family history, epigenetics, single-gene disorders"]
    ], noFolders: true, widths: [28, 72], pad: "snug", fromFig: "Figure No. 28"},
    {t: "prose", text: "It is increasing because of familial diet, easy access to energy-dense fast food, inactivity during the pandemic, and obese parents."},
    {t: "flow", title: "The vicious cycle of childhood obesity", nodes: [
      {t: "Healthy child", sub: "Video games, high-fat food, all study and no action"},
      {t: "Mildly obese", sub: "Too tired to climb stairs"},
      {t: "Moderately obese", sub: "Exercise is uncomfortable and painful"},
      {t: "Severely obese", sub: "Asthma, diabetes, joint disease, depression"},
      {t: "Obese adult", sub: "Coronary disease, then raises children the same way"}
    ]},
    {t: "checks", title: "ACT on obesity", items: [
      {ic: "A", t: "Assess", sub: "At least annually, with growth charts for age and sex"},
      {ic: "C", t: "Comorbidities", sub: "Evaluate and treat concurrently"},
      {ic: "T", t: "Treat", sub: "Family-centered, non-stigmatizing"}
    ], tone: "accent"},
    {t: "prose", text: "Assess for overweight and obesity **at least annually**, even if the visit is for cough and colds. Parents seldom consult for obesity unless there is **acanthosis nigricans**. Tell them if the child is overweight or obese, with advice that is practical and understandable."},
    {t: "head", text: "Diagnosis with WHO charts, not CDC", lvl: 1},
    {t: "table", title: "Cutoffs for overweight and obesity", head: ["Feature", "2 to 5 years", "5 to 19 years"], rows: [
      ["Chart (key)", "**Weight-for-height**", "**BMI-for-age**"],
      ["Overweight", "Above **+2**", "Above **+1**"],
      ["Obese", "Above **+3**", "Above **+2**"]
    ]},
    {t: "figrow", figs: [
      {slot: "m9.1-f30", label: "Figure No. 30", caption: "Weight-for-height, boys 2 to 5 years.", describes: "Overweight begins above the +2 line, obesity above +3."},
      {slot: "m9.1-f31", label: "Figure No. 31", caption: "BMI-for-age, boys 5 to 19 years.", describes: "Overweight begins above the +1 line, obesity above +2."}
    ]},
    {t: "head", text: "Evaluating for comorbidities, 2 to 18 years", lvl: 1},
    {t: "prose", text: "Use a comprehensive history, mental and behavioral health screening, physical examination and diagnostic studies."},
    {t: "table", title: "Medical history", head: ["Part", "Ask about"], rows: [
      ["Chief complaint", "Open-ended: What concerns do you have about your child's growth and health?"],
      ["Present illness", "Maternal weight gain, **small for gestational age (SGA)** birth, onset of excess gain, weight loss attempts"],
      ["Family history", "Obesity across generations, hypertension, diabetes, dyslipidemia, polycystic ovarian syndrome (PCOS) in 1st to 2nd degree relatives"],
      ["Medications", "Antipsychotics, antidepressants, **steroids, anticonvulsants**, antihypertensives, diabetes drugs"],
      ["Diet", "Eating outside, sweet drinks, portion size, skipped meals, snacks, fruits and vegetables"],
      ["Physical activity", "**Physical literacy** (motivation, confidence and skill), screen time, moderate activity (can still talk), vigorous activity (sweating, faster breathing)"]
    ], noFolders: true, widths: [24, 76], pad: "snug"},
    {t: "prose", text: "**Thrifty phenotype hypothesis**: a fetus with limited nutrients adapts by conserving and storing energy. With abundant food later, the same program stores excess as fat, so SGA children are at higher risk of obesity."},
    {t: "head", text: "Physical examination", lvl: 1},
    {t: "table", title: "Findings to look for", head: ["System", "Finding"], rows: [
      ["Vital signs", "Elevated blood pressure"],
      ["Growth", "Early height velocity increase, then slowing at 8 to 18 years"],
      ["Head and neck", "Neck mass, **tonsillar hypertrophy** with snoring (obstructive sleep apnea, OSA)"],
      ["Chest and back", "Cervicodorsal hump, gynecomastia"],
      ["Abdomen", "**Hepatomegaly** (fatty liver)"],
      ["Genitourinary", "Buried penis"],
      ["Musculoskeletal", "Gait, lordosis, hip pain, genu varum or valgum, flat feet"],
      ["Skin", "**Acanthosis nigricans** (dark nape, a sign of insulin resistance), hirsutism, striae, intertrigo, pannus"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is height a clue to the cause of obesity? 2. Why does hip pain in an obese teenager need an X-ray? 3. Why does insulin resistance darken the nape?", answer: "1. In nutritional obesity the child is tall for age. A short obese child suggests hypothyroidism, Cushing syndrome or a genetic syndrome. 2. Weight can shear the growth plate: slipped capital femoral epiphysis. 3. High insulin stimulates growth factor receptors on skin cells, so the skin thickens and darkens."}
  ]},
  {id: "m9.1-s14", title: "XIV. Obesity: Tests and Lifestyle Treatment", blocks: [
    {t: "table", title: "Diagnostic tests by age and weight", head: ["Comorbidity", "Test", "Overweight, 2 to 9 y", "Overweight, 10 to 19 y", "Obese, 2 to 9 y", "Obese, 10 to 19 y"], rows: [
      ["**Dyslipidemia**", "Fasting lipid panel", "No", "**Yes**", "**Yes**", "**Yes**"],
      ["**Prediabetes, diabetes**", "Fasting glucose, 75 g glucose tolerance test, HbA1c", "No", "If with diabetes risk factor", "No", "**Yes**"],
      ["**Fatty liver disease**", "ALT. Ultrasound optional", "No", "If with fatty liver risk factor", "No", "**Yes**"]
    ], noFolders: true, widths: [19, 25, 13, 17, 12, 14], pad: "snug", minW: 680},
    {t: "prose", text: "Nonalcoholic fatty liver disease (NAFLD) is now called metabolic dysfunction-associated steatotic liver disease (MASLD)."},
    {t: "head", text: "Lifestyle", lvl: 1},
    {t: "checks", title: "5-2-1-0 every day", items: [
      {ic: "5", t: "Fruits and vegetables", sub: "Servings"},
      {ic: "2", t: "Hours or less of screen time", sub: ""},
      {ic: "1", t: "Hour or more of physical activity", sub: ""},
      {ic: "0", t: "Sugary drinks", sub: ""},
      {ic: "+", t: "9 or more hours of sleep", sub: ""}
    ], tone: "good"},
    {t: "prose", text: "5-2-1-0: 5 fruits and vegetables, 2 hours or less of screen time, 1 hour or more of activity, 0 sugary drinks, plus 9 or more hours of sleep."},
    {t: "figure", slot: "m9.1-f35", label: "Figure No. 35", caption: "Pinggang Pinoy for kids 3 to 12 years.", describes: "Quarters of the plate: Go (rice), Grow (fish), Glow (vegetables and fruit), with water."},
    {t: "table", title: "How to fill the kid's plate", head: ["Age", "Go (rice and alternatives)", "Grow (fish and alternatives)", "Glow vegetables", "Glow fruits"], rows: [
      ["3 to 5 years", "Half cup rice, or 2 small pandesal, or half cup noodles", "Half small fish, or 15 g lean meat, or half egg", "Half cup", "Half to 1 medium fruit"],
      ["6 to 9 years", "3/4 cup rice, or 3 small pandesal, or 3/4 cup noodles", "Half small fish, or 15 g lean meat, or half egg", "3/4 cup", "1 medium fruit"],
      ["10 to 12 years", "1 cup rice, or 4 small pandesal, or 1 cup noodles", "1 small fish, or 30 g lean meat, or 1 egg", "3/4 to 1 cup", "1 medium fruit"]
    ], noFolders: true, widths: [15, 28, 27, 14, 16], pad: "snug", minW: 620, fromFig: "Figure No. 35"},
    {t: "table", title: "Cardiovascular Health Integrated Lifestyle Diet (CHILD)", head: ["Diet", "For", "Content"], rows: [
      ["**CHILD-1**", "First step", "Total fat below 30% of calories, saturated fat below 10%, no trans fat, cholesterol below **300 mg/day**. In practice: 5 servings of fruits and vegetables, whole grain, 2 to 3 servings of fat-free dairy, lean protein, no juice, soda or fast food"],
      ["**CHILD-2-LDL**", "High LDL", "Saturated fat 7% or less, cholesterol below **200 mg/day**. Saturated fat comes from meat and deep-fried food {OT}"],
      ["**CHILD-2-TG**", "High triglycerides", "Fewer simple carbohydrates, no sugar-sweetened drinks. Only one source of carbohydrate per meal {OT}"]
    ], noFolders: true, widths: [18, 18, 64], pad: "snug"},
    {t: "prose", text: "**LDL** is low-density lipoprotein, and **TG** is triglyceride."},
    {t: "head", text: "Drugs for dyslipidemia", lvl: 1},
    {t: "list", items: ["Refer to a lipid specialist at LDL **250 mg/dL** or more, or TG **500 mg/dL** or more.", "**Statin** from 10 years, after 6 months of lifestyle treatment, when LDL is **190 mg/dL** or more.", "**Omega-3** fatty acids may be considered at TG above 200 mg/dL."]},
    {t: "head", text: "Hypertension", lvl: 1},
    {t: "prose", text: "Many adolescents are hypertensive or pre-hypertensive. Measure blood pressure **at every visit from 3 years** in children with overweight or obesity."},
    {t: "table", title: "Blood pressure categories", head: ["Category", "1 to below 13 years", "13 years and above", "Visits to diagnose"], rows: [
      ["Normal", "Below 90th percentile", "Below 120/80", "Not applicable"],
      ["Elevated", "90th to below 95th", "120 to 129 / below 80", "3"],
      ["**Stage 1**", "95th to below 95th + 12 mm Hg", "130/80 to 139/89", "3"],
      ["**Stage 2**", "95th + 12 mm Hg or more", "140/90 or more", "2"]
    ], noFolders: true, widths: [18, 32, 28, 22], pad: "snug", minW: 560, fromFig: "Figure No. 36"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why screen lipids in an overweight 10-year-old but not in an overweight 5-year-old? 2. Why must the family change and not only the child?", answer: "1. Insulin resistance and lipid changes rise with puberty, so the yield is higher from age 10. In obesity the risk is high enough to test early. 2. Parents buy and cook the food and set screen time. A lone diet in a family that eats fast food fails and shames the child."}
  ]},
  {id: "m9.1-s15", title: "XV. Obesity: Intensive Treatment, Drugs and Surgery", blocks: [
    {t: "prose", text: "Treatment is **family-centered and non-stigmatizing**, and acknowledges genetic, physiologic, socioeconomic and environmental drivers. Parents should be the first to choose healthy food."},
    {t: "table", title: "Intensive health behavior and lifestyle treatment (IHBLT)", head: ["Question", "Answer"], rows: [
      ["Who", "Patient and family with a multidisciplinary team"],
      ["When", "Promptly, once overweight or obese"],
      ["What", "Health education, skills, behavior change, counseling"],
      ["Where", "Healthcare setting, or community with a link to the medical home"],
      ["Dosage", "3 to 12 months, ideally **26 or more contact hours**"],
      ["Format", "Group, individual or both"],
      ["Channel", "Face-to-face (strongest evidence), virtual (growing)"]
    ], noFolders: true, widths: [20, 80], pad: "snug", fromFig: "Figure No. 37"},
    {t: "prose", text: "Drugs are an **adjunct** to lifestyle treatment."},
    {t: "note", label: "AI suggests", text: "The trans says to offer drugs at 8 through 11 years. The AAP guideline (2023) says that clinicians should offer drugs at 12 years and older, and may offer them at 8 through 11 years."},
    {t: "table", title: "Drugs for obesity in children", head: ["Item", "Metformin", "Orlistat", "GLP-1 receptor agonists"], rows: [
      ["Members", "Metformin", "Orlistat", "**Semaglutide**, **liraglutide**"],
      ["Mechanism", "Lowers liver glucose output, improves insulin sensitivity", "**Blocks pancreatic and gastric lipase**, so fat is not absorbed", "Slows gastric emptying and raises satiety"],
      ["Age", "10 years and above for type 2 diabetes. Off-label: prediabetes, PCOS, weight gain from antipsychotics", "12 years and above", "12 years and above. Not approved below 12"],
      ["Dose", "500 mg once or twice daily, up to 2,500 mg/day", "120 mg, 3 times a day", "See the next table"],
      ["Adverse effects", "Bloating, nausea, flatulence, diarrhea. **Lactic acidosis** (rare, fatal)", "**Steatorrhea**, fecal urgency, flatulence, which limit its use", "Nausea and vomiting"]
    ], noFolders: true, widths: [15, 27, 27, 31], pad: "snug", minW: 660},
    {t: "table", title: "GLP-1 receptor agonists: dose steps", head: ["Drug", "Weight loss", "Dose"], rows: [
      ["**Semaglutide** (Wegovy)", "About 15%", "Weekly: 0.25, 0.5, 1.0, 1.7 mg for 4 weeks each, then 2.4 mg"],
      ["**Liraglutide** (Saxenda)", "About 5 to 10%", "Daily: 0.6, 1.2, 1.8, 2.4 mg for 7 days each, then 3.0 mg"]
    ], noFolders: true, widths: [28, 20, 52], pad: "snug"},
    {t: "prose", text: "**GLP-1** is glucagon-like peptide-1. These were first used for type 2 diabetes. They are for morbid obesity that failed lifestyle change, and are usually given by an endocrinologist."},
    {t: "head", text: "Metabolic and bariatric surgery", lvl: 1},
    {t: "figure", slot: "m9.1-f38", label: "Figure No. 38", caption: "Roux-en-Y gastric bypass and vertical sleeve gastrectomy.", describes: "Left: a small gastric pouch joined to the jejunum, bypassing the stomach and duodenum. Right: most of the stomach is excised, leaving a sleeve."},
    {t: "list", items: ["Durable reduction in BMI, with improvement of hypertension, type 2 diabetes, dyslipidemia and quality of life.", "Works by lower gastric capacity and **early satiety**.", "Minor complications in up to 15%, mostly early nausea and dehydration."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Which deficiency follows a gastric bypass? 2. Why is orlistat taken with a multivitamin at another time? 3. Why raise the GLP-1 dose slowly?", answer: "1. The duodenum is skipped, so iron, calcium and folate fall. Less intrinsic factor and acid lowers B12. Lifelong supplements are needed. 2. It carries fat-soluble vitamins A, D, E and K out with the unabsorbed fat. 3. Nausea depends on dose. The gut adapts over weeks."}
  ]},
  {id: "m9.1-s16", title: "XVI. Eating Disorders: Overview and Anorexia Nervosa", blocks: [
    {t: "prose", text: "**Eating disorders (ED)** are complex biopsychosocial disorders. The hallmarks are severe disturbances in **eating behavior and body image**, with distress, functional impairment and physical symptoms. Medical complications come from adaptation to malnutrition or from vomiting, laxatives, diuretics and diet pills."},
    {t: "list", items: ["Onset usually in **adolescence**. Adolescent girls 5.7%, boys 1.2%.", "Males are **10 to 15%** of anorexia or bulimia patients.", "Anorexia nervosa 1%, bulimia nervosa 1 to 4%. These are probably underestimates.", "Children often do **not meet full criteria**. They may fail to gain weight rather than lose it, or deny body dissatisfaction. **Lower the threshold** for intervention, since early recognition improves prognosis."]},
    {t: "head", text: "Anorexia nervosa", lvl: 1},
    {t: "checks", title: "Key features of anorexia nervosa", items: [
      {ic: "1", t: "Persistent low body weight", sub: ""},
      {ic: "2", t: "Marked fear of weight gain", sub: ""},
      {ic: "3", t: "Disturbed body image", sub: ""}
    ], tone: "warn"},
    {t: "prose", text: "**Anorexia nervosa (AN)** has persistent low body weight, marked fear of weight gain, and disturbed perception of body image. The peak age at diagnosis is **13 to 15 years**. It has the **highest mortality of any mental disorder**, often with depression."},
    {t: "table", title: "Two types of AN", head: ["Feature", "Restricting", "Binge-eating and purging"], rows: [
      ["Behavior (key)", "Restricts food only", "Binges at times, then vomits or uses laxatives, still with a drive for thinness {BK}"],
      ["Personality", "Constricted affect", "Impulsive, substance use, cluster B, mood lability, suicidality"],
      ["Risk", "Wasting", "More severe, such as **electrolyte imbalance**"]
    ]},
    {t: "table", title: "Signs and complications of AN", head: ["System", "Features"], rows: [
      ["**Cardiac**", "**Bradycardia**, orthostatic hypotension, arrhythmia, mitral valve prolapse, decreased left ventricular force, **prolonged QTc**, increased vagal tone, pericardial effusion, heart failure"],
      ["**Endocrine and metabolic**", "**Amenorrhea**, hypothyroidism, delayed puberty, arrested growth, hypothermia, sick euthyroid syndrome, electrolyte disturbances, low testosterone or estradiol, hypercholesterolemia, hypercortisolism, weakness, reduced beard growth"],
      ["**Skeletal**", "Low bone mineral density, fractures"],
      ["Breasts, genitourinary", "Breast atrophy, atrophic vaginitis, atrophy of external genitalia"],
      ["**Skin**", "**Lanugo**, cheilosis, acrocyanosis, hypercarotenemia, alopecia, xerosis, acne, pallor"],
      ["Oral and dental", "Enamel erosion, gum recession, parotid swelling, elevated amylase, halitosis"],
      ["Gastrointestinal", "Constipation with palpable stool, rectal prolapse, scaphoid abdomen, esophagitis, chest pain, dyspepsia, reflux, esophageal rupture, hiatal hernia, irritable bowel, melanosis coli, cathartic colon"],
      ["Pulmonary", "Pneumothorax or aspiration from vomiting, pulmonary edema during refeeding"],
      ["Neurologic", "Neurocognitive deficit, weak muscles, peripheral neuropathy, movement disorder"],
      ["Hematologic, renal", "Anemia, leukopenia, thrombocytopenia. Raised blood urea nitrogen, stones"]
    ], noFolders: true, widths: [26, 74], pad: "snug", fromFig: "Figures No. 39 and 40"},
    {t: "prose", text: "**Cardiac complications are the most dangerous.** They increase with severe malnutrition, measured by absolute BMI or percent of median BMI. Most complications resolve with weight restoration, but low **bone mineral density (BMD)** may persist."},
    {t: "checks", title: "Female athlete triad", items: [
      {ic: "1", t: "Low energy availability", sub: "With or without an eating disorder"},
      {ic: "2", t: "Hypothalamic amenorrhea", sub: ""},
      {ic: "3", t: "Low bone density for age", sub: ""}
    ], tone: "accent"},
    {t: "prose", text: "The **female athlete triad** is low energy availability, hypothalamic amenorrhea and low BMD for age."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does starvation cause bradycardia? 2. Why does menstruation stop? 3. Why does lanugo grow?", answer: "1. The body saves energy by raising vagal tone, and the heart muscle shrinks. A pulse below 50 signals danger and not fitness. 2. Low fat lowers leptin, which silences gonadotropin-releasing hormone pulses. Estrogen falls, and bone is lost as well. 3. Fine hair insulates a body that has lost its fat."}
  ]},
  {id: "m9.1-s17", title: "XVII. Bulimia Nervosa", blocks: [
    {t: "prose", text: "**Bulimia nervosa (BN)** is a regular pattern of **binge eating with compensatory behavior**, with overvaluation of weight and shape, at least once a week for 3 months."},
    {t: "prose", text: "A **binge** is an objectively large amount of food with a feeling of **loss of control**."},
    {t: "columns", head: ["Purging", "Non-purging"], cols: [
      ["Self-induced vomiting", "Laxatives", "Diuretics", "Enemas"],
      ["Excessive exercise", "Fasting"]
    ]},
    {t: "table", title: "Signs and complications of BN", head: ["System", "Features"], rows: [
      ["**Skin**", "**Russell sign** (calluses over the knuckles from inducing vomiting), periorbital petechiae, swelling of hands and feet, dryness"],
      ["**Oral and dental**", "**Enamel erosion**, caries, palatal scratches, mouth sores, **parotid enlargement**, submandibular adenopathy, elevated amylase"],
      ["Gastrointestinal", "Gastric dilation, fullness, esophagitis, reflux, **Mallory-Weiss tear**, rupture, hiatal hernia, Barrett esophagus, irritable bowel, melanosis coli, cathartic colon"],
      ["Cardiovascular", "Arrhythmia, orthostasis, mitral valve prolapse, cardiomyopathy from **ipecac** poisoning"],
      ["**Metabolic**", "**Hypokalemia**, high or low sodium, chloride, bicarbonate and pH, edema, poor turgor, Chvostek and Trousseau signs"],
      ["Others", "Tetany, muscle myopathy, pneumomediastinum, aspiration, irregular menses, irritability, cognitive impairment"]
    ], noFolders: true, widths: [24, 76], pad: "snug", fromFig: "Figures No. 41 to 43"},
    {t: "table", title: "Anorexia vs bulimia nervosa", head: ["Feature", "Anorexia nervosa", "Bulimia nervosa"], rows: [
      ["Weight (key)", "**Low**", "Normal or above"],
      ["Core behavior", "Restriction", "Binge and compensation"],
      ["Skin sign", "Lanugo", "Russell sign"],
      ["Menses", "Amenorrhea", "Irregular"],
      ["First goal", "**Weight restoration**", "**Stop the binge-purge cycle**"],
      ["Course", "Highest mortality", "More favorable"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Which acid-base change follows vomiting, and which follows laxatives? 2. Why do the teeth reveal bulimia? 3. Why is bulimia easily missed?", answer: "1. Vomiting loses acid, giving metabolic alkalosis with low chloride and potassium. Laxatives lose bicarbonate in stool, giving metabolic acidosis. 2. Gastric acid erodes the inner surface of the upper teeth. A dentist may be the first to notice. 3. The weight is normal and the behavior is secret. Look for parotid swelling, knuckle calluses and low potassium."}
  ]},
  {id: "m9.1-s18", title: "XVIII. Eating Disorders: Assessment, Treatment and Outcome", blocks: [
    {t: "table", title: "Assessment", head: ["Step", "What to do"], rows: [
      ["**Ask**", "Directly, but caring and non-judgmental. Compensatory behavior. Screen for psychiatric disorders, substance abuse and **suicidal ideation**"],
      ["**Examine**", "Weight history (highest, lowest, current, desired), 24-hour diet, feeding pattern, typical signs"],
      ["**Work up**", "Urinalysis, CBC with ESR, sodium, potassium, chloride, **phosphorus**, magnesium, calcium, amylase, thyroid function, pregnancy test, baseline **ECG**"]
    ], noFolders: true, widths: [20, 80], pad: "snug"},
    {t: "prose", text: "A significantly underweight child should have a thyroid function test."},
    {t: "head", text: "Treatment", lvl: 1},
    {t: "prose", text: "Treatment is multimodal, by the family, pediatrician, nutritionist and psychiatrist. It covers medical management, psychiatric treatment and nutrition support, from outpatient to partial hospitalization, residential or inpatient care."},
    {t: "table", title: "Indications for hospitalization (one or more)", head: ["Group", "Finding"], rows: [
      ["Weight", "**75% or less** of median BMI for age and sex"],
      ["Fluids, electrolytes", "Dehydration. Hypokalemia, hyponatremia, hypophosphatemia"],
      ["ECG", "Prolonged QTc or severe bradycardia"],
      ["**Physiologic instability**", "Heart rate **below 50** in daytime or below 45 at night. Blood pressure below 90/45. Temperature below 35.6°C. Orthostatic pulse rise above 20, or pressure fall above 20 systolic or 10 diastolic"],
      ["Growth", "Arrested growth and development"],
      ["Treatment", "Failure of outpatient treatment, acute food refusal, uncontrollable binging and purging"],
      ["Complications", "Syncope, seizures, cardiac failure, pancreatitis"],
      ["Comorbidity", "Severe depression, obsessive-compulsive disorder, type 1 diabetes"]
    ], noFolders: true, widths: [28, 72], pad: "snug", fromFig: "Figure No. 44"},
    {t: "head", text: "Nutrition management", lvl: 1},
    {t: "list", items: ["The mainstay in low-weight patients is nutritional rehabilitation and weight restoration, done **slowly** to prevent **refeeding syndrome**.", "**AN**: focus first on weight restoration.", "**BN**: interrupt the binge-purge cycle with a **regular pattern of eating**."]},
    {t: "table", title: "Nutrient targets (skipped in class)", head: ["Nutrient", "Target"], rows: [
      ["Carbohydrate", "Initial goal not above 150 to 200 g/day, since carbohydrate drives refeeding syndrome. Slightly more fat and protein may protect"],
      ["Protein", "1.2 to 1.5 g/kg of ideal body weight"],
      ["Vitamin D, if deficient", "50,000 IU weekly, or 2,000 IU daily for 6 to 8 weeks, then 600 to 1,000 IU daily"],
      ["Calcium, 10 to 18 years", "1,000 mg/day"],
      ["Vitamin D, 10 to 18 years", "5 mcg/day or 200 IU/day"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The trans defines vitamin D deficiency as below 20 mg/dL. The correct unit is ng/mL."},
    {t: "flow", title: "Refeeding syndrome", nodes: [
      {t: "Starvation", sub: "Low total phosphate, potassium, magnesium"},
      {t: "Carbohydrate given", sub: "Insulin surge"},
      {t: "Shift into cells", sub: "Serum phosphate falls"},
      {t: "Low ATP", sub: "Arrhythmia, heart failure, weakness"}
    ]},
    {t: "head", text: "Recovery and outcome", lvl: 1},
    {t: "list", items: ["The goal weight is not necessarily that of the median BMI. Use the patient's **previous BMI trajectory**.", "In females, the weight at **return of menses** marks a healthy weight.", "Resolution of **cognitive distortions** about weight and shape is another indicator.", "A shorter duration of illness gives a more favorable outcome."]},
    {t: "table", title: "Long-term outcome of adolescents with AN", head: ["Outcome", "Percent"], rows: [
      ["Recovered", "57%"],
      ["Improved substantially", "26%"],
      ["Chronic course", "17%"],
      ["Died", "2%"]
    ], noFolders: true, widths: [60, 40], pad: "snug", caption: "As printed. The total is above 100% due to overlap or rounding."},
    {t: "prose", text: "**BN has a more favorable course.** Early detection and a multidisciplinary team are required, because eating disorders lead to severe medical and psychosocial consequences."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Which electrolyte is watched most closely in the first week of refeeding? 2. Why not aim for the median BMI in every patient?", answer: "1. Phosphate. It is needed for ATP, and its fall stops the heart and the diaphragm. 2. A girl who always grew along the 25th percentile will be healthy there. Forcing the median breaks trust and may be too much."}
  ]},
  {id: "m9.1-final", title: "XIX. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["Stunting is chronic, wasting is acute.", "SAM: MUAC below 11.5 cm, z-score below -3, or bilateral edema alone.", "Failed appetite test, complication or severe edema → inpatient care.", "F-75 first; no iron until the second week; ReSoMal, not standard ORS.", "Vitamin A: night blindness, Bitot spot, keratomalacia.", "Under 5: overweight above +2, obese above +3; 5 to 19: above +1 and +2.", "5-2-1-0 plus 9 hours of sleep; statin from 10 years at LDL 190.", "AN has low weight and the highest mortality; BN has Russell sign and hypokalemia.", "Refeeding syndrome → low phosphate."]}
  ]}
], summary: ["## I. Burden", "Triple burden → under, micronutrient, over", "Stunting → most prevalent at all ages", "## II. Anthropometry", "A, C and D are enough for most", "Length below 2 years, height from 2 years", "Length minus 0.7 cm → height", "MUAC → useful in edema", "## III. Growth", "Height-for-age → stunting", "Weight-for-height → wasting", "Weight-for-age → underweight", "## IV. Laboratory", "Albumin 21 days, transferrin 8, prealbumin 2", "Bitot → vitamin A, acrodermatitis → zinc, bleeding gums → vitamin C", "## V. Acute Malnutrition", "MAM → 115 to 124 mm", "SAM → below 115 mm or edema", "Marasmus → wasting, kwashiorkor → edema", "## VI. Pathophysiology", "Reductive adaptation", "95% have infection without signs", "ReSoMal → less sodium, more potassium", "## VII. PIMAM", "ITC, OTC, supplementary feeding, community", "Appetite pass → 3 to 4 mouthfuls", "## VIII. Inpatient", "F-75 → phase 1, F-100 → phase 2", "Iron → from week 2", "RUTF → 500 kcal with iron", "## IX. Nutrients", "Fat 9 kcal, protein and carbohydrate 4 kcal", "Type 1 → specific signs, type 2 → growth failure", "## X. Iron and A", "IDA → low ferritin, high TIBC", "Vitamin A → 100,000 IU then 200,000 IU", "## XI. Others", "Iodine → goiter", "Folate → neural tube", "B6 → seizures, toxicity ataxia", "Niacin → 3 Ds", "## XII. Prevention", "4 of 7 or 5 of 8 food groups", "Goat's milk → folate, vegan → B12", "RA 8172 salt, RA 8976 fortification, RA 11148 first 1000 days, RA 11037 feeding", "## XIII. Obesity", "Chronic disease, ACT", "SGA → thrifty phenotype", "Acanthosis → insulin resistance", "## XIV. Tests", "Obese 10 to 19 → lipids, glucose, ALT", "CHILD-1 saturated fat 10%, CHILD-2 7%", "## XV. Treatment", "26 contact hours", "Orlistat → lipase, 12 years", "Semaglutide weekly, liraglutide daily", "## XVI. Anorexia", "Low weight, fear, body image", "Peak 13 to 15 years", "Heart → most dangerous", "## XVII. Bulimia", "Once a week for 3 months", "Russell sign, parotid, hypokalemia", "## XVIII. Care", "Pulse below 50 → admit", "AN → restore weight, BN → regular meals", "## Commonly confused", "Stunting is height for age, wasting is weight for height", "F-75 stabilizes, F-100 rebuilds", "Vomiting → alkalosis, laxatives → acidosis", "Ferritin falls and TIBC rises in iron deficiency"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "Which form of malnutrition is most prevalent in Filipino children below 5 years?", lvl: 1, opts: ["Stunting", "Wasting", "Overweight", "Underweight"], a: 0, r: "25.3% in 2025, against 16.2% **underweight**. (Sec. I)", w: ["", "5.1%.", "3.8%.", "Second, 16.2%."]},
    {q: "How is stature measured below 2 years?", lvl: 1, opts: ["Standing height", "Arm span", "Sitting height", "Recumbent length"], a: 3, r: "From 2 years, measure **standing height**. (Sec. II)", w: ["For 2 years and older.", "For contractures.", "For body proportion.", ""]},
    {q: "Which measure of wasting is most useful in a child with ascites and edema?", lvl: 2, opts: ["Weight-for-age z-score", "Weight-for-height", "Mid-upper arm circumference", "Body mass index"], a: 2, r: "Weight is **misleading** in edema. (Sec. II)", w: ["Raised by fluid.", "Raised by fluid.", "", "Raised by fluid."]},
    {q: "Which indicator defines stunting?", lvl: 1, opts: ["Weight-for-height", "Weight-for-age", "Height-for-age", "BMI-for-age"], a: 2, r: "Below -2 is moderate, below -3 severe. (Sec. III)", w: ["Wasting.", "Underweight.", "", "Thinness or obesity."]},
    {q: "Which protein marker has the shortest half-life?", lvl: 1, opts: ["Prealbumin", "Albumin", "Transferrin", "Hemoglobin"], a: 0, r: "About 2 days. (Sec. IV)", w: ["", "21 days.", "8 days.", "Not a listed protein marker."]},
    {q: "Which finding alone is diagnostic of SAM?", lvl: 1, opts: ["Bilateral pitting edema", "MUAC of 120 mm", "Z-score of -2.5", "Hair loss"], a: 0, r: "No **z-score** is needed. (Sec. V)", w: ["", "MAM.", "MAM.", "Nonspecific."]},
    {q: "What grade is edema of both feet, legs, arms and face?", lvl: 2, opts: ["+1", "+2", "+3", "+4"], a: 2, r: "The **face** is involved. (Sec. V)", w: ["Feet only.", "Feet, hands and lower arms.", "", "Not in this scale."]},
    {q: "Why is ReSoMal used and not standard ORS in SAM?", lvl: 2, opts: ["More sodium and glucose, less potassium", "Less sodium, more potassium", "More protein and fat", "Less potassium, more iron"], a: 1, r: "The **sodium-potassium pump** is slow. (Sec. VI)", w: ["Dangerous in SAM.", "", "It is not a food.", "Potassium is needed."]},
    {q: "Where should a child with SAM who fails the appetite test go?", lvl: 1, opts: ["Inpatient Therapeutic Care", "Outpatient Therapeutic Care", "Supplementary Feeding Program", "School-based feeding program"], a: 0, r: "Loss of appetite shows **severe metabolic malnutrition**. (Sec. VII)", w: ["", "For those who pass.", "For MAM.", "A public program."]},
    {q: "Which food is used in the stabilization phase?", lvl: 1, opts: ["F-75", "F-100", "RUTF", "Whole cow's milk"], a: 0, r: "Low in protein, fat and **sodium**. (Sec. VIII)", w: ["", "Phase 2.", "Transition or OTC.", "Not a therapeutic food."]},
    {q: "When is iron started in SAM?", lvl: 2, opts: ["First hour", "Third day", "Second week", "After discharge"], a: 2, r: "After infection is **controlled**. (Sec. VIII)", w: ["Harmful.", "Still stabilization.", "", "Too late."]},
    {q: "Which is a type 2 nutrient?", lvl: 2, opts: ["Iron", "Iodine", "Zinc", "Vitamin A"], a: 2, r: "Lack gives **growth failure**. (Sec. IX)", w: ["Type 1.", "Type 1.", "", "Type 1."]},
    {q: "What is the earliest sign of vitamin A deficiency?", lvl: 1, opts: ["Keratomalacia", "Night blindness", "Bitot spot on the conjunctiva", "Corneal scar"], a: 1, r: "Then **Bitot spots** and keratomalacia. (Sec. X)", w: ["Late.", "", "After night blindness.", "End stage."]},
    {q: "Which iron study pattern fits iron deficiency anemia?", lvl: 2, opts: ["High ferritin, low TIBC", "Low ferritin, low TIBC", "High ferritin, high TIBC", "Low ferritin, high TIBC"], a: 3, r: "Empty binding sites raise TIBC. (Sec. X)", w: ["Inflammation.", "Not the pattern.", "Not the pattern.", ""]},
    {q: "Which vitamin lack causes pellagra?", lvl: 1, opts: ["Thiamine", "Riboflavin", "Niacin", "Pyridoxine"], a: 2, r: "**Dementia, dermatitis, diarrhea**. (Sec. XI)", w: ["Beriberi.", "Cheilitis and glossitis.", "", "Seizures and dermatitis."]},
    {q: "Which law requires iodized salt?", lvl: 1, opts: ["RA 8976", "RA 11148", "RA 8172", "RA 11037"], a: 2, r: "The **Asin Law**. (Sec. XII)", w: ["Food fortification in general.", "First 1000 days.", "", "Feeding program."]},
    {q: "What BMI-for-age z-score defines obesity at 12 years?", lvl: 1, opts: ["Above +2", "Above +1", "Above +3", "Above 0"], a: 0, r: "**Overweight** is above +1. (Sec. XIII)", w: ["", "Overweight.", "For weight-for-height below 5 years.", "The median."]},
    {q: "From what age is blood pressure measured at every visit in an obese child?", lvl: 2, opts: ["6 years", "10 years", "13 years", "3 years"], a: 3, r: "Elevated values start **early** in obesity. (Sec. XIV)", w: ["Too late.", "Age for lipid tests in overweight.", "Age when fixed cutoffs begin.", ""]},
    {q: "How does orlistat work?", lvl: 1, opts: ["Slows gastric emptying", "Lowers hepatic glucose output", "Reduces gastric capacity", "Inhibits lipase"], a: 3, r: "Fat is not absorbed, so **steatorrhea** follows. (Sec. XV)", w: ["GLP-1 receptor agonists.", "Metformin.", "Surgery.", ""]},
    {q: "What is the peak age at diagnosis of anorexia nervosa?", lvl: 1, opts: ["6 to 8 years", "20 to 25 years", "13 to 15 years", "30 to 35 years"], a: 2, r: "It has the highest **mortality** among mental disorders. (Sec. XVI)", w: ["Too early.", "Too late.", "", "Too late."]},
    {q: "Which complication of anorexia is most dangerous?", lvl: 2, opts: ["Cardiac arrhythmia", "Lanugo", "Constipation with palpable stool", "Dry skin"], a: 0, r: "With **prolonged QTc**. (Sec. XVI)", w: ["", "Harmless.", "Uncomfortable.", "Harmless."]},
    {q: "What is the Russell sign?", lvl: 1, opts: ["Calluses on the knuckles", "Erosion of the inner tooth enamel", "Fine body hair", "Parotid swelling"], a: 0, r: "From **self-induced vomiting**. (Sec. XVII)", w: ["", "Also in bulimia but not this sign.", "Lanugo.", "Also in bulimia but not this sign."]},
    {q: "Which daytime heart rate justifies admission in an eating disorder?", lvl: 2, opts: ["Below 60 with no symptoms", "Below 70", "Below 50", "Above 90"], a: 2, r: "At night, **below 45**. (Sec. XVIII)", w: ["Above the listed cutoff.", "Often normal.", "", "Not bradycardia."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A 2-year-old has a MUAC of 128 mm and pitting edema of both feet for a week. No heart or kidney disease. What is the classification?", lvl: 3, opts: ["Normal", "MAM", "SAM", "Stunting"], a: 2, r: "**Edema alone** is diagnostic. (Sec. V)", w: ["The MUAC does not exclude SAM.", "MAM has no edema.", "", "Height is not given."]},
    {q: "A severely wasted 18-month-old arrives in shock. The intern orders 20 mL/kg of saline over 10 minutes. What is the better plan?", lvl: 4, opts: ["40 mL/kg as fast as possible by two lines", "5 to 10 mL/kg slowly, then reassess", "Oral feeding with F-100 at once", "Furosemide first, then fluids"], a: 1, r: "The weak heart is easily overloaded. (Sec. VI)", w: ["Causes heart failure.", "", "The child is in shock.", "Worsens shock."]},
    {q: "A 14-month-old with MUAC 112 mm has no edema or illness and eagerly finishes the RUTF sample. Where is he treated?", lvl: 3, opts: ["Inpatient Therapeutic Care", "Supplementary Feeding Program", "No program is needed", "Outpatient Therapeutic Care"], a: 3, r: "**SAM without complications** who passes the appetite test. (Sec. VII)", w: ["No complication.", "For MAM.", "He has SAM.", ""]},
    {q: "On day 2 of care for SAM with pneumonia, hemoglobin is 8 g/dL. What do you do about the iron?", lvl: 3, opts: ["Give 3 mg/kg today", "Transfuse red cells now", "Give IV iron in place of oral", "Withhold it until week 2"], a: 3, r: "Early iron feeds **bacteria**. (Sec. VIII)", w: ["The dose is right but the time is wrong.", "Only if below 4 g/dL.", "More free iron.", ""]},
    {q: "A 9-month-old is fed breast milk and am only. He is pale. Smear shows small, pale red cells. What is the best plan?", lvl: 3, opts: ["Vitamin B12 injection", "Folic acid drops", "Oral iron, liver and meat", "Stop breastfeeding, give cow's milk"], a: 2, r: "**Iron deficiency** from poor complementary food. (Sec. X)", w: ["Causes macrocytosis.", "Causes macrocytosis.", "", "Continue it. Cow's milk is low in iron."]},
    {q: "A 10-month-old is fed only goat's milk because of advice from a neighbor. Smear shows large red cells and hypersegmented neutrophils. What is lacking?", lvl: 3, opts: ["Iron", "Folic acid", "Vitamin C", "Iodine"], a: 1, r: "**Goat's milk** is low in folate. (Sec. XII)", w: ["Gives small cells.", "", "Gives bleeding gums.", "Gives goiter."]},
    {q: "A 7-year-old has a BMI z-score of +2.4. Which test is recommended?", lvl: 3, opts: ["Fasting lipid panel", "HbA1c in all cases", "Routine ALT in all cases", "No laboratory test at all"], a: 0, r: "Obese, 2 to 9 years: check dyslipidemia. (Sec. XIV)", w: ["", "From 10 years.", "From 10 years.", "That is for overweight at this age."]},
    {q: "A 14-year-old with severe obesity has completed a year of lifestyle treatment without effect and prefers a weekly injection. Which drug fits?", lvl: 3, opts: ["Liraglutide", "Orlistat", "Metformin", "Semaglutide"], a: 3, r: "A **weekly** GLP-1 agonist, 12 years and above. (Sec. XV)", w: ["Daily injection.", "Oral, three times a day.", "Oral, for diabetes.", ""]},
    {q: "A 15-year-old ballet dancer has BMI z-score -2.6, no menses for 6 months, pulse 46, fine body hair, and says that she is fat. What is the diagnosis?", lvl: 3, opts: ["Bulimia nervosa", "Hyperthyroidism", "Anorexia nervosa", "Crohn disease"], a: 2, r: "Low weight, **body image** disturbance and amenorrhea. (Sec. XVI)", w: ["Weight is usually normal.", "The pulse would be fast.", "", "No bowel symptoms, and she fears fat."]},
    {q: "A 17-year-old of normal weight has swollen parotids, eroded inner tooth surfaces and potassium of 2.8. What is the likely acid-base state?", lvl: 3, opts: ["Metabolic acidosis", "Metabolic alkalosis", "Respiratory acidosis", "Respiratory alkalosis"], a: 1, r: "From **vomiting**: loss of acid and chloride. (Sec. XVII)", w: ["From laxatives.", "", "No lung failure.", "No hyperventilation."]},
    {q: "A 14-year-old with anorexia is started on 3,000 kcal a day. On day 3 she is weak with an arrhythmia. Which level is most likely low?", lvl: 4, opts: ["Sodium", "Glucose", "Amylase", "Phosphate"], a: 3, r: "**Refeeding syndrome**: insulin drives phosphate into cells. (Sec. XVIII)", w: ["Not the hallmark.", "High after feeding.", "An enzyme from vomiting.", ""]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "A 30-month-old cannot stand due to a cast. Recumbent length is 88 cm. What height do you plot?", lvl: 3, opts: ["88.7 cm (length plus 0.7)", "88.0 cm", "81.0 cm", "87.3 cm"], a: 3, r: "Pattern: calculation. 88 - 0.7. **Subtract** from 2 years up. (Sec. II)", w: ["This adds.", "No correction.", "This subtracts 7 cm.", ""]},
    {q: "Height-for-age is -3.2 and weight-for-height is 0. What is the interpretation?", lvl: 4, opts: ["Severely wasted, not stunted", "Severely stunted, not wasted", "Both stunted and wasted", "Normal, constitutionally small"], a: 1, r: "Pattern: read two indicators. **Chronic** undernutrition with present balance. (Sec. III)", w: ["Reversed.", "", "Weight-for-height is normal.", "Below -3 is severe."]},
    {q: "Which statement on SAM is false?", lvl: 3, opts: ["MUAC below 11.5 cm defines it", "A normal weight excludes it", "It raises death 9 to 12 times", "It may occur with edema alone"], a: 1, r: "Pattern: false statement. **Edema** adds weight. (Sec. V)", w: ["True.", "", "True.", "True."]},
    {q: "Which of the ten steps is done throughout, from day 1 to week 6?", lvl: 3, opts: ["Preventing hypothermia", "Treating infection", "Rebuilding of wasted tissue", "Loving care and play"], a: 3, r: "Pattern: table reading. Electrolyte correction also runs throughout. (Sec. VIII)", w: ["Days 1 to 2.", "Days 1 to 7.", "From the end of week 1.", ""]},
    {q: "An infant with SAM takes 400 mL of F-75 in a day. How many kcal is this?", lvl: 4, opts: ["400", "75", "300", "533.3"], a: 2, r: "Pattern: calculation. 4 x **75 kcal** per 100 mL. (Sec. VIII)", w: ["This uses F-100.", "For 100 mL.", "", "This divides by 75."]},
    {q: "A 100 g snack has 10 g fat, 20 g carbohydrate and 5 g protein. How many kcal?", lvl: 3, opts: ["140", "315.0", "190", "100"], a: 2, r: "Pattern: calculation. 9 x 10 + 4 x 20 + 4 x 5. (Sec. IX)", w: ["This uses 4 for fat.", "This uses 9 for all.", "", "This is the weight."]},
    {q: "Which pair is mismatched?", lvl: 3, opts: ["Pyridoxine excess: liver failure", "Vitamin A excess: pseudotumor cerebri", "Iodine excess: hyperthyroidism", "Iron overdose: caustic gastritis"], a: 0, r: "Pattern: incorrect pair. Excess B6 causes ataxia and sensory neuropathy. (Sec. XI)", w: ["", "Correct.", "Correct.", "Correct."]},
    {q: "Serial patient: Migs, 4 years old, has weight-for-height z-score +2.5. How is he classified, and what if he had the same BMI z-score at 9 years?", lvl: 4, opts: ["Obese now, overweight at 9", "Obese by the same cutoff at both ages", "Overweight at both ages", "Overweight now, obese at 9"], a: 3, r: "Pattern: age changes the cutoff. Below 5 years, obese is **above +3**. (Sec. XIII)", w: ["Reversed.", "At 4 years he is below +3.", "At 9 years, above +2 is obese.", ""]},
    {q: "Migs is now 11 years old with obesity. LDL is 196 mg/dL after 6 months of proper lifestyle treatment. What is next?", lvl: 3, opts: ["Repeat after 5 years", "Start omega-3 only", "Refer for bariatric surgery", "Start a statin"], a: 3, r: "Pattern: threshold item. 10 years and above with LDL 190 or more. (Sec. XIV)", w: ["Delays treatment.", "For triglycerides.", "Not for LDL.", ""]},
    {q: "All belong to the female athlete triad EXCEPT:", lvl: 3, opts: ["Low energy availability", "Hypothalamic amenorrhea", "Iron deficiency anemia", "Low bone mineral density"], a: 2, r: "Pattern: NOT item. Energy, menses, bone. (Sec. XVI)", w: ["Included.", "Included.", "", "Included."]},
    {q: "Two girls: A has BMI 70% of the median, B has normal weight and purges daily. What is the first nutrition goal of each?", lvl: 4, opts: ["A regular meals, B weight restoration", "A weight restoration, B regular meals", "Both need rapid weight gain in the first week", "Both need a low-calorie diet"], a: 1, r: "Pattern: compare goals. **AN** needs weight, and BN needs the cycle broken. (Sec. XVIII)", w: ["Reversed.", "", "B has normal weight.", "Harmful to A and feeds the cycle in B."]}
  ]}
], match: [
  {id: "m9.1-match1", title: "Nutrient and deficiency", left: "Nutrient", right: "Deficiency", pairs: [
    ["Vitamin A", "Keratomalacia"],
    ["Zinc", "Acrodermatitis enteropathica"],
    ["Niacin", "Pellagra"],
    ["Riboflavin", "Cheilitis"],
    ["Folate", "Neural tube defect"],
    ["Iodine", "Goiter"]
  ], extra: ["Polycythemia"]},
  {id: "m9.1-match2", title: "Diet and risk", left: "Diet", right: "Risk", pairs: [
    ["Vegan", "Vitamin B12"],
    ["Goat's milk", "Folic acid"],
    ["Rice milk", "Protein"],
    ["Gluten-free", "B complex and iron"]
  ], extra: ["Vitamin K excess"]},
  {id: "m9.1-match3", title: "Law and subject", left: "Law", right: "Subject", pairs: [
    ["RA 8172", "Iodized salt"],
    ["RA 8976", "Food fortification"],
    ["RA 11148", "First 1000 days"],
    ["RA 11037", "National feeding program"]
  ], extra: ["Milk Code"]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m9.1", value: {title: "M9.1 · Nutrition", tables: [
  {title: "SAM or MAM", head: ["Item", "MAM", "SAM"], rows: [
    ["MUAC", "115 to 124 mm", "Below 115 mm"],
    ["Z-score", "-2 to -3", "Below -3"],
    ["Edema", "None", "Present"],
    ["Care", "Supplementary feeding", "OTC or ITC"]
  ]},
  {title: "Therapeutic food", head: ["Food", "Energy", "Use"], rows: [
    ["F-75", "75 kcal/100 mL", "Stabilization"],
    ["F-100", "100 kcal/100 mL", "Recovery"],
    ["RUTF", "500 kcal/sachet", "OTC"]
  ]},
  {title: "Vitamin or mineral and sign", head: ["Nutrient", "Sign"], rows: [
    ["Vitamin A", "Bitot spot"],
    ["Zinc", "Acrodermatitis"],
    ["Vitamin C", "Bleeding gums"],
    ["Niacin", "Pellagra"],
    ["Thiamine", "Beriberi"],
    ["Folate", "Neural tube defect"],
    ["Iodine", "Goiter"]
  ]},
  {title: "Obesity cutoffs", head: ["Age", "Overweight", "Obese"], rows: [
    ["2 to 5 years, weight-for-height", "Above +2", "Above +3"],
    ["5 to 19 years, BMI-for-age", "Above +1", "Above +2"]
  ]},
  {title: "Anorexia and bulimia", head: ["Feature", "Anorexia", "Bulimia"], rows: [
    ["Weight", "Low", "Normal"],
    ["Sign", "Lanugo, bradycardia", "Russell sign, enamel erosion"],
    ["Goal", "Weight", "Regular meals"]
  ]},
  {title: "Drugs in pediatric obesity", head: ["Drug", "Age", "Note"], rows: [
    ["Metformin", "10 years", "Lactic acidosis"],
    ["Orlistat", "12 years", "Steatorrhea"],
    ["Semaglutide", "12 years", "Weekly, 15%"],
    ["Liraglutide", "12 years", "Daily"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
