// PED20 M9.2 · Pediatric Nutrition
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m9.2", short: "M9.2 · Pediatric Nutrition", meta: "Module 9.2 · Dr. Kristynelle D. Bonifacio · August 25, 2026", look: "vivid", sections: [
  {id: "m9.2-s1", title: "I. Case and the Five Segments", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Kristynelle Bonifacio. References of the trans: Nelson Textbook of Pediatrics 22nd edition, Part V, Chapters 60 and 61; DOH; DOST-FNRI; CDC Nutrition Packet. The Nelson tables pasted as pictures were typed out. Figure No. 18 is a joke picture and Figure No. 24 is described in the text."},
    {t: "prose", text: "**Case: Baby Liza Lady Liza** is a 4-year-old girl, 14 kg and 94 cm, brought by her father for her eating habits. She prefers sweets, cookies, junk food and packaged juices, refuses fruits and vegetables with tantrums, and uses a cellphone or tablet during meals."},
    {t: "case", label: "Question", prompt: "As her doctor, what will you advise her father?", answer: "Counsel the family on healthy eating behavior and a balanced diet for her age and developmental stage. An important first step is to **remove distractions during meals**, particularly gadgets, and let her focus on eating.", rationale: "The diet and the behavior are both treated, and the family changes with the child."},
    {t: "checks", title: "Five segments of pediatric nutrition", items: [
      {ic: "1", t: "Fuel the child", sub: "Energy and macronutrients"},
      {ic: "2", t: "Build the child", sub: "Vitamins and minerals"},
      {ic: "3", t: "Feed the child", sub: "First year of life"},
      {ic: "4", t: "Grow the child", sub: "Toddler to adolescent"},
      {ic: "5", t: "Assess the child", sub: "Measurements"}
    ], tone: "accent"},
    {t: "prose", text: "The five segments move from the nutritional foundation to assessment: **Fuel, Build, Feed, Grow, Assess**."},
    {t: "prose", text: "**Nutrition** is the intake of food in relation to the body's dietary needs. **Good nutrition** is a balanced diet combined with physical activity, the cornerstone of human health. Poor nutrition leads to disease and impaired development."},
    {t: "list", items: ["Nutrition affects growth, brain development, immune function, bone development, pubertal development, cognitive performance, disease susceptibility and long-term health.", "It is therefore an important component of **preventive medicine**."]},
    {t: "prose", text: "**Children are not small adults.** They have rapid growth, high metabolic demands, developing organs, changes in body composition, age-specific nutrient requirements and different feeding capabilities. Recommendations must be **age-specific and developmentally specific**, and cannot be made by shrinking an adult recommendation."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is the gadget removed first and not the junk food? 2. Why can a child's need not be scaled down from an adult's?", answer: "1. Screens mask hunger and fullness cues, so no change of menu will work until the child attends to the meal. 2. Per kilogram, a child needs far more energy and protein because growth is added to maintenance."}
  ]},
  {id: "m9.2-s2", title: "II. Fuel: Dietary Reference Intakes", blocks: [
    {t: "prose", text: "**Dietary Reference Intakes (DRI)** guide the nutrient requirements of individuals and groups across life stages and gender."},
    {t: "table", title: "The dietary reference values", head: ["Term", "Meaning", "Use"], rows: [
      ["**Estimated Average Requirement (EAR)**", "Average daily intake that meets the needs of 50% of the population", "Assess the intake of a **population**"],
      ["**Recommended Dietary Allowance (RDA)**", "Minimum daily average intake that meets the needs of **more than 97%** of individuals", "Guideline to **avoid deficiency**"],
      ["**Adequate Intake (AI)**", "Daily level based on observed or experimental intake of apparently **healthy people**", "Used if EAR and RDA **cannot be calculated**"],
      ["**Tolerable Upper Limit (UL)**", "Highest average daily intake with **no adverse effects** for almost all", "Safety ceiling. The lecturer called it the most important of the four {MK}"],
      ["**Estimated Energy Requirement (EER)**", "Intake predicted to maintain energy balance, growth and desirable activity", "Depends on age, gender, weight, stature and physical activity"],
      ["**Acceptable Macronutrient Distribution Range (AMDR)**", "Recommended **percentage** of daily calories from carbohydrate, fat and protein", "Lowers the risk of chronic disease"]
    ], noFolders: true, widths: [28, 42, 30], pad: "snug", minW: 560},
    {t: "table", title: "Equations to estimate energy requirement", head: ["Group", "EER (kcal/day)"], rows: [
      ["## Infants and young children"],
      ["0 to 3 months", "(89 x weight in kg - 100) + 175"],
      ["4 to 6 months", "(89 x weight - 100) + 56"],
      ["7 to 12 months", "(89 x weight - 100) + 22"],
      ["13 to 36 months", "(89 x weight - 100) + 20"],
      ["## 3 to 18 years. PA is the physical activity coefficient"],
      ["Boys", "88.5 - (61.9 x age) + PA x [(26.7 x weight) + (903 x height in m)] + 20 (3 to 8 years) or + 25 (9 to 18 years)"],
      ["Girls", "135.3 - (30.8 x age) + PA x [(10 x weight) + (934 x height in m)] + 20 (3 to 8 years) or + 25 (9 to 18 years)"]
    ], noFolders: true, widths: [24, 76], pad: "snug", paper: "slate", bookLabel: "Table 60.1", bookTitle: "Equations to Estimate Energy Requirements", fromFig: "Figure No. 1", caption: "Nelson, 22nd edition. The added number is the energy deposited in new tissue."},
    {t: "case", label: "Question", prompt: "Liza is 4 years old, 14 kg, 0.94 m. With a sedentary activity coefficient of 1, what is her EER?", answer: "About **1,050 kcal/day**.", rationale: "135.3 - (30.8 x 4 = 123.2) + 1 x [(10 x 14 = 140) + (934 x 0.94 = 878)] + 20 = 1,050."},
    {t: "table", title: "Philippine energy intakes and macronutrient ranges", head: ["Age", "Energy, male / female (kcal)", "Protein %", "Fat %", "Carbohydrate %"], rows: [
      ["0 to 5 months", "620 / 560", "5", "40 to 60", "35 to 55"],
      ["6 to 11 months", "720 / 630", "8 to 15", "30 to 40", "45 to 62"],
      ["1 to 2 years", "1,000 / 920", "6 to 15", "**25 to 35**", "50 to 69"],
      ["3 to 5 years", "1,350 / 1,260", "6 to 15", "15 to 30", "55 to 79"],
      ["6 to 9 years", "1,600 / 1,470", "6 to 15", "15 to 30", "55 to 79"],
      ["10 to 12 years", "2,060 / 1,980", "6 to 15", "15 to 30", "55 to 79"],
      ["13 to 15 years", "2,700 / 2,170", "6 to 15", "15 to 30", "55 to 79"],
      ["16 to 18 years", "3,010 / 2,280", "6 to 15", "15 to 30", "55 to 79"]
    ], noFolders: true, widths: [20, 28, 16, 16, 20], pad: "snug", minW: 560, fromFig: "Figure No. 2", caption: "FNRI, Philippine Dietary Reference Intakes 2015. Adults 19 and above: protein 10 to 15, fat 15 to 30, carbohydrate 55 to 75."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is the RDA higher than the EAR? 2. Why is the fat range highest in young infants?", answer: "1. The EAR covers half of the people. Adding a margin of two standard deviations raises coverage to more than 97%. 2. Fat packs the most energy in a small stomach and builds the myelin of a fast-growing brain."}
  ]},
  {id: "m9.2-s3", title: "III. Fuel: Energy", blocks: [
    {t: "prose", text: "**Energy balance** consists of caloric intake and metabolic caloric expenditure. At balance, **energy intake = energy expenditure**."},
    {t: "table", title: "What happens when energy is out of balance", head: ["Balance", "Result"], rows: [
      ["Positive", "**Weight gain**"],
      ["Negative", "**Weight loss** or growth failure"],
      ["Persistent positive", "**Excessive adiposity**"]
    ], noFolders: true, widths: [40, 60], pad: "snug", fromFig: "Figure No. 3"},
    {t: "list", items: ["**Basal metabolic rate (BMR)**, the energy to stay alive at rest", "Thermal effect of food", "Energy for thermoregulation", "Energy for physical activity"], ord: true},
    {t: "prose", text: "These four are the **components of energy expenditure**. A growing child also needs energy for new tissue."},
    {t: "table", title: "Energy density", head: ["Source", "kcal per gram"], rows: [
      ["**Fat**", "9, the most energy-dense {MK}"],
      ["Alcohol", "7"],
      ["Carbohydrate", "4"],
      ["Protein", "4"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "prose", text: "**Nutrients** are compounds that the body requires for normal growth, development and health but cannot make in sufficient quantity, so they come from the diet."},
    {t: "table", title: "Macronutrients vs micronutrients", head: ["Feature", "Macronutrients", "Micronutrients"], rows: [
      ["Role (key)", "Provide **energy** and support", "Do not primarily provide energy, essential for body functions"],
      ["Amount", "Large", "Small"],
      ["Members", "Carbohydrate, protein, fat", "Vitamins, minerals, trace elements"]
    ]},
    {t: "prose", text: "The **six major classes of nutrients** are carbohydrates, fats, minerals, proteins, vitamins and water."},
    {t: "note", label: "Source note", text: "The trans prints Vegetables in place of Vitamins among the six classes."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why must a growing child be in positive balance? 2. Which component of expenditure is the largest?", answer: "1. Growth stores energy as tissue. Zero balance in a child means no growth, though the weight looks stable. 2. The basal metabolic rate, about 60% or more in most children."}
  ]},
  {id: "m9.2-s4", title: "IV. Fuel: Carbohydrates and Fiber", blocks: [
    {t: "prose", text: "**Carbohydrates** are the ready and major source of energy and provide structural constituents. They include monosaccharides, disaccharides, oligosaccharides, polysaccharides and sugar alcohols."},
    {t: "flow", title: "Path of a dietary carbohydrate", nodes: [
      {t: "Dietary carbohydrate", sub: "Starch and sugars"},
      {t: "Intestinal epithelium", sub: "Absorbed as simple sugars"},
      {t: "Liver", sub: "Converted to glucose"},
      {t: "Red cells and brain", sub: "Glucose is essential to them"}
    ], style: "pills"},
    {t: "prose", text: "**Glucose** is the essential energy source of the **erythrocytes and the central nervous system**, and a major source for all other cells."},
    {t: "prose", text: "**Glycemic index** is a measure of the peak glucose concentration **2 hours** after eating a food, compared with a reference standard. Foods with a **low glycemic index** reduce the risk of insulin resistance and cardiovascular disease."},
    {t: "prose", text: "**Fiber** is nondigestible carbohydrate from plants that escapes digestion and reaches the colon almost 100% intact."},
    {t: "table", title: "Dietary vs functional fiber", head: ["Feature", "Dietary fiber", "Functional fiber"], rows: [
      ["Source (key)", "**Intrinsic** to plants, with lignin", "**Isolated** or manufactured as a supplement"],
      ["Fate", "Fermented by colonic bacteria", "Shown to benefit health"]
    ]},
    {t: "table", title: "Carbohydrate and fiber intakes", head: ["Item", "Digestible carbohydrate", "Total fiber"], rows: [
      ["Function", "Primary energy source of the **brain**. Keeps body weight", "Improves **laxation**, reduces risk of coronary artery disease, maintains glucose"],
      ["Needs (g/day)", "0 to 6 months 60, 7 to 12 months 95, above 1 year 130, pregnancy 175", "1 to 3 years 19, 4 to 8 years 25. Males: 9 to 13 years 31, 14 and above 38. Females: 26. Pregnancy 28. Not determined in infants"],
      ["Sources", "Starch: corn, pasta, rice, potatoes, bread. Natural sugar: fruits and juice. Added sugar: soft drinks, candy, desserts, syrup", "Oats, wheat, unmilled rice. Isolated or synthetic functional fiber"],
      ["Excess", "No defined level. Limit added sugar to **10% of energy**", "Occasional gut symptoms. Self-limiting, so no upper limit"]
    ], noFolders: true, widths: [16, 42, 42], pad: "snug", minW: 560, fromFig: "Figures No. 4 and 5", caption: "Nelson, Table 60.3. The lecturer said that functions and food sources may be asked in the exam."},
    {t: "prose", text: "Fiber requirement = age in years + 5 to 10 g per day. For Liza at 4 years: 4 + 5 to 10 = **9 to 14 g per day**."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the brain need a steady glucose supply? 2. Why does fiber help constipation?", answer: "1. It stores almost no glycogen and does not use fatty acids. Red cells have no mitochondria, so they live on glycolysis alone. 2. It holds water and adds bulk, which stretches the colon and triggers peristalsis."}
  ]},
  {id: "m9.2-s5", title: "V. Fuel: Protein and Fat", blocks: [
    {t: "prose", text: "**Protein** is necessary for growth, tissue formation, cell preparation, and the production of hormones, antibodies and enzymes. With low energy or protein intake, the body breaks down its own protein for energy and free amino acids."},
    {t: "prose", text: "Limit protein or specific amino acids in renal disease, decompensated liver disease, and metabolic diseases such as **phenylketonuria (PKU)** and **maple syrup urine disease (MSUD)**."},
    {t: "table", title: "Indispensable vs conditionally indispensable amino acids", head: ["Feature", "Indispensable", "Conditionally indispensable"], rows: [
      ["Source (key)", "**Diet only**", "Made by the body, but needed from outside in some diseases or life stages"],
      ["Priority", "Higher", "Lower"],
      ["Members", "Histidine, isoleucine, leucine, lysine, methionine, phenylalanine, threonine, tryptophan, valine", "Arginine, cysteine, glutamine, glycine, proline, tyrosine"]
    ]},
    {t: "table", title: "Precursors of the conditionally indispensable amino acids", head: ["Amino acid", "Made from"], rows: [
      ["Arginine", "Glutamine or glutamate, aspartate"],
      ["Cysteine", "Methionine, serine"],
      ["Glutamine", "Glutamic acid, ammonia"],
      ["Glycine", "Serine, choline"],
      ["Proline", "Glutamate"],
      ["**Tyrosine**", "**Phenylalanine**"],
      ["## Dispensable"],
      ["No dietary need", "Alanine, aspartic acid, asparagine, glutamic acid, serine"]
    ], noFolders: true, widths: [36, 64], pad: "snug", fromFig: "Figure No. 6", caption: "Nelson, Table 60.4."},
    {t: "prose", text: "**Complete proteins** from animal sources (meat, poultry, fish, eggs, milk, cheese, yogurt) have all nine indispensable amino acids. **Incomplete proteins** from legumes, grains, nuts, seeds and vegetables lack one or more. A vegan diet becomes complete by **combining** sources."},
    {t: "prose", text: "Protein needs: 9.1 g/day at 0 to 6 months, 11 g at 7 to 12 months, 13 g at 1 to 3 years, 19 g at 4 to 8 years, 34 g at 9 to 13 years, then 52 g in males and 46 g in females at 14 to 18 years. Pregnancy and lactation: 71 g."},
    {t: "head", text: "Fat", lvl: 1},
    {t: "prose", text: "**Fat** is the most calorie-dense macronutrient. It stores energy, supports cell growth, and facilitates absorption of vitamins A, D, E and K, one of its most important functions. {MK}"},
    {t: "list", items: ["Examples: phospholipids, free fatty acids, monoglycerides, diglycerides, triglycerides, sterols.", "**Essential fatty acids** are needed for eye and early brain development: ~~linoleic acid~~ (omega-6) and ~~alpha-linolenic acid~~ (omega-3).", "Long-chain derivatives are docosahexaenoic acid (**DHA**), eicosapentaenoic acid (**EPA**) and **arachidonic acid**.", "This is why milk is rich in fat. The lecturer linked it to the higher IQ of breastfed babies."]},
    {t: "table", title: "Fat intakes", head: ["Fat", "Function", "Needs (g/day)", "Sources", "Excess"], rows: [
      ["Total fat", "Energy, fat-soluble vitamins", "0 to 6 months 31, 7 to 12 months 30. No set value from 1 year", "Infants: human milk or formula. Older: butter, margarine, oils, whole milk, meat, nuts, bakery products", "Obesity. Very low fat raises triglycerides and lowers HDL"],
      ["**Omega-6**", "Membrane lipids, cell signaling, normal skin, eicosanoids", "4.4 to 4.6 in infants, 7 to 10 up to 8 years, 10 to 17 after", "Nuts, seeds, soybean, safflower and corn oil", "Lipid peroxidation"],
      ["**Omega-3**", "**Neurologic development**, growth, eicosanoids", "0.5 in infants, 0.7 to 0.9 up to 8 years, 1.0 to 1.6 after", "Soybean, canola and flaxseed oil, **fish oil, fatty fish**, walnuts", "Lipid peroxidation"],
      ["Saturated and trans", "Body can make its own", "No requirement", "Meat fat, butter, coconut and palm kernel oil. Trans: stick margarine, hydrogenated shortening", "Raises LDL. Saturated **below 10%**, no trans fat"],
      ["Cholesterol", "Body can make its own", "No requirement", "Liver, eggs", "See saturated fat"]
    ], noFolders: true, widths: [13, 20, 22, 27, 18], pad: "snug", minW: 760, fromFig: "Figures No. 8a and 8b", caption: "Nelson, Table 60.3."},
    {t: "figure", slot: "m9.2-f9", label: "Figure No. 9", caption: "Top sources of saturated fat, United States, age 1 year and above.", describes: "Sandwiches 19%, desserts and sweet snacks 11%, rice and pasta mixed dishes 7%, higher-fat milk and yogurt 6%. Average intake 239 calories a day."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does tyrosine become essential in phenylketonuria? 2. Why is low-fat milk avoided in the first 2 years? 3. How does rice with monggo make a complete protein?", answer: "1. Tyrosine is made from phenylalanine by the enzyme that is missing, so it must come from the diet. 2. The growing brain needs fat for myelin, and total energy falls if fat is removed. 3. Rice lacks lysine and monggo lacks methionine. Together they supply both."}
  ]},
  {id: "m9.2-s6", title: "VI. Build: Vitamins", blocks: [
    {t: "prose", text: "**Vitamins** are organic micronutrients required in small amounts for normal cell function, growth and development."},
    {t: "table", title: "Fat-soluble vs water-soluble vitamins", head: ["Feature", "Fat-soluble", "Water-soluble"], rows: [
      ["Members (key)", "**A, D, E, K**", "**C and B-complex**"],
      ["Storage", "Stored in body tissues", "Need regular dietary replacement"],
      ["Toxicity", "More likely", "Less likely"]
    ]},
    {t: "table", title: "Fat-soluble vitamins", head: ["Vitamin", "Function", "Deficiency", "Sources"], rows: [
      ["**A** (retinol)", "Visual transduction, epithelial differentiation, immune modulation", "**Night blindness** (nyctalopia), xerophthalmia, corneal squamous metaplasia, follicular hyperkeratosis", "Liver, fortified dairy, eggs, carrots and sweet potatoes (beta-carotene)"],
      ["**D** (cholecalciferol)", "Intestinal calcium absorption, bone mineralization", "**Rickets**, osteomalacia, hypocalcemic tetany", "Salmon, mackerel, egg yolk, liver, fortified milk"],
      ["**E** (tocopherol)", "Lipophilic antioxidant, prevents lipid peroxidation", "**Hemolytic anemia**, posterior column and spinocerebellar demyelination", "Soybean and sunflower oil, nuts, seeds, wheat germ"],
      ["**K** (phylloquinone)", "Gamma-glutamyl carboxylation for hemostasis", "Coagulopathy, bleeding, **hemorrhagic disease of the newborn**", "Kale, spinach, broccoli, soybean oil"]
    ], noFolders: true, widths: [18, 26, 30, 26], pad: "snug", minW: 620},
    {t: "table", title: "Water-soluble vitamins", head: ["Vitamin", "Function", "Deficiency", "Sources"], rows: [
      ["**C** (ascorbic acid)", "Collagen synthesis, iron absorption, antioxidant", "**Scurvy**", "Citrus, strawberries, bell pepper, broccoli, tomatoes"],
      ["**B1** (thiamine)", "Carbohydrate decarboxylation, neural energy", "**Dry and wet beriberi**, Wernicke-Korsakoff syndrome", "Pork, whole grains, enriched cereals, legumes, nuts"],
      ["**B2** (riboflavin)", "Redox reactions as FAD and FMN, cell respiration", "Ariboflavinosis: **angular cheilitis**, glossitis, corneal neovascularization", "Organ meats, milk, eggs, leafy greens, enriched grains"],
      ["**B9** (folate)", "One-carbon transfer, DNA and RNA synthesis, erythropoiesis", "**Megaloblastic anemia, neural tube defects**, glossitis", "Leafy greens, lentils, peas, liver, fortified grains"],
      ["**B12** (cobalamin)", "Methionine synthesis, **myelin**, DNA regulation", "Megaloblastic anemia, **subacute combined degeneration** of the spinal cord", "**Animal products only**: beef, fish, shellfish, eggs, dairy"]
    ], noFolders: true, widths: [18, 26, 30, 26], pad: "snug", minW: 620},
    {t: "case", label: "Why?", kind: "question", prompt: "1. How do you tell folate from B12 deficiency? 2. Why does every newborn receive vitamin K? 3. Why does vitamin E deficiency break red cells?", answer: "1. Both give large red cells. Only B12 deficiency damages the posterior columns, with loss of vibration sense and an unsteady gait. 2. Little crosses the placenta, the gut has no bacteria to make it, and breast milk is low in it. 3. Their membranes are rich in unsaturated fat, which is oxidized when no antioxidant protects it."}
  ]},
  {id: "m9.2-s7", title: "VII. Build: Minerals", blocks: [
    {t: "prose", text: "**Minerals** are naturally occurring inorganic elements that the body cannot break down. They are structural components of tissue, regulators of fluid balance, and participants in nerve conduction and muscle function."},
    {t: "table", title: "Macrominerals vs trace minerals", head: ["Feature", "Macrominerals", "Trace minerals"], rows: [
      ["Need (key)", "**More than 100 mg/day**", "**Less than 100 mg/day**"],
      ["Members", "Calcium, phosphorus, magnesium, sodium, potassium, chloride, sulfur", "Iron, zinc, iodine, fluoride, selenium, copper, manganese, chromium"]
    ]},
    {t: "table", title: "Macrominerals", head: ["Mineral", "Function", "Deficiency", "Sources"], rows: [
      ["**Calcium**", "Bone mineralization, excitation-contraction coupling, coagulation", "Osteoporosis (adults), rickets, tetany, **prolonged QT**", "Dairy, fortified plant milk, tofu, kale, bok choy"],
      ["**Magnesium**", "Cofactor of 300+ enzymes, neuromuscular transmission", "Hyperexcitability, **torsades de pointes**, hypokalemia", "Leafy greens, nuts, seeds, whole grains, legumes"],
      ["**Phosphorus**", "Hydroxyapatite, phospholipids, **ATP**", "Osteomalacia, rickets, proximal weakness, hemolysis, leukocyte dysfunction, tissue hypoxia", "Meat, poultry, fish, eggs, dairy, nuts, legumes"],
      ["**Potassium**", "Main **intracellular** cation, resting membrane potential, repolarization", "**U waves**, flat T waves, ventricular arrhythmia", "Bananas, potatoes, avocado, spinach, citrus, legumes"],
      ["**Sodium**", "Main **extracellular** cation, fluid volume, action potential", "Cerebral edema, headache, confusion, seizures, coma, orthostatic hypotension, cramps", "Table salt, processed food, celery, seafood"]
    ], noFolders: true, widths: [15, 28, 31, 26], pad: "snug", minW: 620},
    {t: "head", text: "Trace minerals", lvl: 1},
    {t: "table", title: "Trace minerals", head: ["Mineral", "Function", "Deficiency", "Sources"], rows: [
      ["**Iron**", "Hemoglobin, myoglobin, cytochromes", "**Microcytic hypochromic anemia**, pica, koilonychia, restless legs", "Heme: red meat, poultry, fish. Non-heme: lentils, spinach, fortified cereals"],
      ["**Zinc**", "Cofactor of 100+ zinc-finger factors, wound healing, cell-mediated immunity", "**Acrodermatitis enteropathica**, poor healing, dysgeusia, anosmia, hypogonadism", "Oysters, red meat, poultry, legumes, nuts"],
      ["**Iodine**", "Substrate of thyroid hormone", "Endemic **goiter**, hypothyroidism, cretinism", "Iodized salt, seafood, seaweed, dairy"],
      ["**Copper**", "Cofactor of ceruloplasmin, cytochrome c oxidase, lysyl oxidase", "Microcytic anemia, neutropenia, skeletal abnormality, ataxia and myelopathy", "Organ meats, shellfish, nuts, dark chocolate"],
      ["**Selenium**", "Cofactor of glutathione peroxidase", "**Keshan disease, Kashin-Beck disease**, impaired immunity", "Brazil nuts, seafood, organ meats"],
      ["**Chromium**", "Potentiates **insulin**", "Impaired glucose tolerance, neuropathy, high lipids", "Broccoli, whole grains, beef, grape juice"],
      ["**Fluoride**", "Stabilizes dental enamel", "**Dental caries**, weak skeletal matrix", "Fluoridated water, tea, marine fish with bones"]
    ], noFolders: true, widths: [14, 28, 32, 26], pad: "snug", minW: 620},
    {t: "note", label: "AI explains", text: "**Keshan disease** is a cardiomyopathy and **Kashin-Beck disease** is an osteoarthropathy, both seen in areas with selenium-poor soil. Dysgeusia is altered taste, and anosmia is loss of smell."},
    {t: "list", items: ["Iron deficiency anemia is the most common micronutrient deficiency in the world. Iron is low in breast milk while needs rise in infancy, so a breastfed baby needs supplemental iron.", "Menstruating females need more iron. The lecturer named Sangobion as an example of a supplement.", "**Zinc deficiency** in children raises the risk of stunting, respiratory disease and diarrhea. Zinc improves outcome in **pneumonia**. In **diarrhea**, stores are lost in stool, and zinc helps regenerate the gut lining.", "**Fluoride**: bring the baby to the dentist as early as **6 months**, to become familiar with the clinic and learn proper fluoride use."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does low magnesium cause low potassium that does not correct? 2. Why does copper deficiency look like iron deficiency? 3. Why does low phosphate cause hypoxia with a normal hemoglobin?", answer: "1. Magnesium normally blocks potassium channels in the kidney tubule. Without it, potassium keeps leaking into urine, so replace magnesium first. 2. Ceruloplasmin oxidizes iron so that transferrin can carry it. Without copper, iron is trapped in the stores. 3. Red cells make less 2,3-BPG, so hemoglobin holds its oxygen too tightly."}
  ]},
  {id: "m9.2-s8", title: "VIII. Feed: Breast Milk and Complementary Feeding", blocks: [
    {t: "flow", title: "Sequence of feeding in the first year", nodes: [
      {t: "Birth", sub: ""},
      {t: "Breast milk", sub: "Exclusive to 6 months"},
      {t: "Complementary feeding", sub: "Around 6 months"},
      {t: "Family diet", sub: "12 months"}
    ], style: "pills"},
    {t: "prose", text: "It is a sequence and not an abrupt transition. Exclusive breastfeeding is from birth to 6 months, continued to **2 years and beyond**. The lecturer gave 5 years as the usual maximum."},
    {t: "table", title: "Beneficial properties of human milk", head: ["Factor", "Action"], rows: [
      ["## Antibacterial factors"],
      ["**Secretory IgA**", "Antigen-targeted anti-infective action"],
      ["**Lactoferrin**", "Immunomodulation, **iron chelation**, antimicrobial, antiadhesive, trophic for the intestine"],
      ["Kappa-casein", "Antiadhesive, bacterial flora"],
      ["**Oligosaccharides**", "Prevent bacterial attachment"],
      ["Cytokines", "Anti-inflammatory, epithelial barrier"],
      ["## Growth factors"],
      ["Epidermal growth factor", "Luminal surveillance, repair of intestine"],
      ["Transforming growth factor", "Promotes epithelial growth, suppresses lymphocytes (TGF-beta)"],
      ["Nerve growth factor", "Neural growth"],
      ["## Enzymes"],
      ["PAF-acetylhydrolase", "Blocks platelet-activating factor (PAF)"],
      ["Glutathione peroxidase", "Prevents lipid oxidation"],
      ["Nucleotides", "Enhance antibody responses, bacterial flora"]
    ], noFolders: true, widths: [36, 64], pad: "snug", paper: "slate", bookLabel: "Table 61.1", bookTitle: "Selected Beneficial Properties of Human Milk Compared with Infant Formula", fromFig: "Figure No. 11"},
    {t: "table", title: "Conditions for which human milk may be protective", head: ["Who", "Conditions"], rows: [
      ["Infant, infections", "Diarrhea, otitis media, urinary tract infection, septicemia, infant botulism, respiratory hospitalization, **necrotizing enterocolitis**"],
      ["Infant, immune and metabolic", "Insulin-dependent diabetes, celiac disease, Crohn disease, atopy, obesity"],
      ["Infant, others", "Lymphoma, leukemia, **sudden infant death syndrome**"],
      ["**Mother**", "Uterine atony, breast cancer, **ovarian cancer**, cardiovascular disease, obesity, type 2 diabetes"]
    ], noFolders: true, widths: [30, 70], pad: "snug", fromFig: "Figure No. 12", caption: "Nelson, Table 61.3."},
    {t: "head", text: "Complementary feeding", lvl: 1},
    {t: "prose", text: "**Complementary feeding** is the timely introduction of solid and liquid foods other than breast milk or formula during infancy."},
    {t: "checks", title: "Four core features", items: [
      {ic: "1", t: "Timely", sub: "Introduced at the right age"},
      {ic: "2", t: "Adequate", sub: "Enough energy, macro- and micronutrients, in amounts the baby tolerates"},
      {ic: "3", t: "Safe", sub: "Prepared and stored with clean hands and utensils"},
      {ic: "4", t: "Properly fed", sub: "Respond to hunger and fullness cues"}
    ], tone: "good"},
    {t: "prose", text: "The four core features are **timely, adequate, safe and properly fed**. If all are met, the baby has a positive feeding experience and is less likely to become a picky eater."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is 6 months the right time? 2. Why does unsafe food matter most at this age?", answer: "1. Head control, loss of the tongue-thrust reflex and sitting appear, while iron stores from birth run out. 2. The baby loses the protection of exclusive breast milk just as contaminated food first enters the gut."}
  ]},
  {id: "m9.2-s9", title: "IX. Feed: Nine Tips in Complementary Feeding", blocks: [
    {t: "table", title: "General tips", head: ["Tip", "Details"], rows: [
      ["**1. Begin around 6 months**", "Continue breastfeeding to 2 years or beyond. Solid food is added and does not replace the breast"],
      ["2. One new food at a time", "Repeated exposure helps the baby recognize the taste and texture. Do not change foods too often at the start"],
      ["**3. Choose key nutrients**", "**Iron- and zinc-rich** foods, low phytate for better absorption, 5 of 8 food groups"],
      ["**4. Progress the consistency**", "Puree, mashed, finger food, table food"],
      ["**5. Increase the frequency**", "2 to 3 meals, then 3 to 4, plus 1 to 2 snacks"],
      ["**6. Choose fluids well**", "Water from 6 months. Breast milk is still more than water"],
      ["**7. Do not force feed**", "The baby will stop eating and become picky"],
      ["**8. Peanut and egg early**", "Around **4 to 6 months**, to prevent food allergy"],
      ["**9. No distractions**", "Eat as a family. The baby learns by watching the parents"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "prose", text: "**Never before 1 year**: honey (may contain spores of ~~Clostridium botulinum~~, which cause **infant botulism**), unpasteurized products, and food high in added sugar and sodium."},
    {t: "figrow", figs: [
      {slot: "m9.2-f14", label: "Figure No. 14", caption: "At least 5 of 8 food groups.", describes: "Breast milk, grains and tubers, legumes and nuts, dairy, flesh foods, eggs, vitamin A-rich fruits and vegetables, other fruits and vegetables."},
      {slot: "m9.2-f15", label: "Figure No. 15", caption: "Consistency progression.", describes: "6 months smooth puree, 7 to 8 months mashed or lumpy, 9 to 11 months chopped finger food, 12 months and above family food."}
    ]},
    {t: "prose", text: "At about **9 months**, the **pincer grasp** lets the baby pick up chopped food. From 12 months the baby shares the family table, with care for aspiration."},
    {t: "table", title: "Feeding frequency", head: ["Age", "Amount per meal", "Meals", "Advice"], rows: [
      ["6 to 8 months", "Start with 2 to 3 teaspoons (10 to 15 g), then about a quarter cup", "2 to 3 + 1 to 2 snacks", "Encourage animal-source foods"],
      ["9 to 11 months", "Half to 3/4 cup (4 to 6 oz, 125 to 180 mL)", "3 to 4 + 1 to 2 snacks", "Encourage finger foods"],
      ["12 to 23 months", "3/4 to 1 cup (6 to 8 oz, 180 to 250 mL)", "3 to 4 + 1 to 2 snacks", "Offer family foods"]
    ], noFolders: true, widths: [18, 38, 22, 22], pad: "snug", minW: 560, fromFig: "Figure No. 16"},
    {t: "note", label: "AI suggests", text: "The picture equates a quarter cup with 4 oz or 125 mL. A cup is about 240 mL, so 125 mL is half a cup. WHO advises to increase gradually to half a 250 mL cup at 6 to 8 months."},
    {t: "table", title: "Fluid choices", head: ["Fluid", "Rule"], rows: [
      ["**Water**", "From 6 months, in smaller volume than breast milk, which has the nutrients. Water rises as solids rise"],
      ["**Breast milk**", "Still the best milk. Decreases gradually as solids increase"],
      ["**Cow's milk**", "Only from **12 months**, maximum **24 oz a day**"],
      ["**100% fruit juice**", "From 12 months, freshly squeezed, maximum **4 oz a day**. Excess causes diarrhea"],
      ["**Sweetened drinks**", "None. Examples of the lecturer: Dutch Mill, Yakult, Mogu Mogu, Chuckie. They create a preference for sweet taste"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "head", text: "Responsive feeding", lvl: 1},
    {t: "prose", text: "**Responsive feeding** is watching for, and responding to, the hunger and satiety cues of the child. The parent decides what is served. The baby decides when to eat and how much. Do not force a baby who is not hungry, even at dinner time."},
    {t: "head", text: "Peanut and egg", lvl: 1},
    {t: "list", items: ["Safe to start whether or not the parents have asthma or allergy.", "A first reaction does not mean allergy for life. The lecturer advised to wait **6 to 8 weeks**, then reintroduce gradually.", "Egg allergy is usually outgrown. **Peanut allergy usually persists for life.**"]},
    {t: "note", label: "AI suggests", text: "Do not reintroduce at home after a severe reaction such as wheezing, vomiting with pallor, or collapse: refer first to an allergist. Fish allergy, listed in the trans as outgrown, usually persists, as with peanut and shellfish. Infants with severe eczema or egg allergy should be evaluated before the first peanut."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why limit cow's milk to 24 oz? 2. Why does early peanut prevent allergy? 3. Why can older children eat honey?", answer: "1. It is low in iron, its calcium and casein block iron absorption, and it fills the stomach. In infants it also causes small bleeding from the gut. 2. Food that enters through the gut teaches tolerance. Food that first enters through inflamed skin sensitizes. 3. Their mature gut flora stops the spores from germinating."}
  ]},
  {id: "m9.2-s10", title: "X. Feed: Feeding Skills by Age", blocks: [
    {t: "table", title: "Feeding skills, birth to 36 months", head: ["Age (months)", "Skills"], rows: [
      ["Birth to 4 to 6", "Nipple feeding. Hand on bottle at 2 to 4 months. Semiflexed posture. Infant-parent interaction"],
      ["**6 to 9** (transition)", "**Head and neck control**. Upright feeding. Spoon-feeding of thin puree. Both hands hold the bottle. Finger feeding of dissolvable solids. Vertical munching"],
      ["**9 to 12**", "**Cup drinking**. Lumpy, mashed food. Finger feeding. **Rotary jaw action**"],
      ["**12 to 18**", "**Self-feeding**, grasps spoon with the whole hand. Holds cup with two hands. Four to five swallows in a row. Tips the bottle"],
      ["**Above 18 to 24**", "Swallows with lip closure. Self-feeding predominates. Broad range of food. Up-down tongue movements"],
      ["**24 to 36**", "Circulatory jaw rotations. Lips closed. **One-handed cup, no spilling**. Fingers fill the spoon. Wide range of solids. **Total self-feeding with a fork**"]
    ], noFolders: true, widths: [24, 76], pad: "snug", paper: "slate", bookLabel: "Table 61.8", bookTitle: "Feeding Skills Birth to 36 Months", fromFig: "Figure No. 17"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does texture have to progress on time? 2. What does a child who still cannot chew at 18 months need?", answer: "1. Chewing is a learned skill. Babies who meet lumps only after 9 to 10 months refuse them more and stay picky. 2. A developmental and oral-motor evaluation, since delay may point to cerebral palsy or a sensory problem."}
  ]},
  {id: "m9.2-s11", title: "XI. Grow: Toddlers and Preschool Children", blocks: [
    {t: "prose", text: "This is a confusing period for parents. After the first year, growth **slows dramatically**, appetite falls, and motor activity rises, so children become picky and want only certain food."},
    {t: "prose", text: "Children naturally become leaner until the adiposity nadir at 4 to 6 years, which is physiologic."},
    {t: "head", text: "Picky eating", lvl: 1},
    {t: "table", title: "General approach to picky eating", head: ["Step", "Example"], rows: [
      ["**Repeated exposure**", "Serve the same broccoli boiled, buttered or in another form"],
      ["**Avoid pressure**", "Make broccoli a side dish and not the main dish"],
      ["**Offer variety**", "Different foods and colors"],
      ["**Model healthy eating**", "Parents eat the same food"],
      ["**Maintain structure**", "Fixed meals and snacks"]
    ], noFolders: true, widths: [38, 62], pad: "snug"},
    {t: "head", text: "Intake and serving size", lvl: 1},
    {t: "prose", text: "Give 3 healthy meals and 1 to 2 snacks a day, five in total. Milk: 2 to 3 cups a day (16 to 24 oz)."},
    {t: "figure", slot: "m9.2-f19", label: "Figure No. 19", caption: "The child's own hand as a measure.", describes: "Closed fist: carbohydrate. Open palm: protein. Fingers together: fruits and vegetables."},
    {t: "prose", text: "A **closed fist** measures carbohydrates, the **open palm** protein, and the hand with fingers together fruits and vegetables."},
    {t: "head", text: "Feeding practices", lvl: 1},
    {t: "list", items: ["Use a **highchair or booster seat**.", "Avoid soda, sports drinks, sweetened tea and fruit punch.", "Choking hazards before 4 years: hard candy, nuts, popcorn and raw carrots. Slice hot dogs, sausages and grapes **lengthwise**. {MK}", "No television, tablet or phone during meals. Avoid eating in a car with a television."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. What does an early adiposity nadir mean? 2. Why slice a hot dog lengthwise and not into coins? 3. What do you tell a parent whose toddler suddenly eats less?", answer: "1. If the BMI starts to rise before about 5 years (early adiposity rebound), the risk of later obesity is higher. 2. A round coin is the shape and size of a toddler's airway and seals it. A long strip does not. 3. If the growth curve is steady, it is normal: growth slows from about 7 kg in the first year to 2 kg a year."}
  ]},
  {id: "m9.2-s12", title: "XII. Grow: School-Aged Children and Adolescents", blocks: [
    {t: "prose", text: "Diet quality tends to decline with age."},
    {t: "columns", head: ["Eating habits", "Environment"], cols: [
      ["Larger than recommended portions", "Added fat, sugar or salt", "Skipping breakfast or lunch", "Grazing and packaged snacks", "**Fad diets**: not for a growing child, since they alter metabolism"],
      ["Food available at school", "Physical activity", "Screen time, which lowers activity", "Family eating patterns"]
    ]},
    {t: "prose", text: "**Iron, calcium and protein** are very important at this age."},
    {t: "table", title: "Recommended daily amounts for children", head: ["Food", "12 to 23 months", "2 to 8 years", "9 years and above"], rows: [
      ["Calories", "700 to 1,000", "1,000 to 1,400", "1,600 to 3,200"],
      ["Vegetables", "2/3 to 1 cup", "1 to 1 1/2 cups", "2 to 4 cups"],
      ["Fruits", "1/2 to 1 cup", "1 to 1 1/2 cups", "1 1/2 to 2 1/2 cups"],
      ["Grains", "1 3/4 to 3 oz", "3 to 5 oz", "5 to 10 oz"],
      ["Dairy", "1 2/3 to 2 cups", "2 to 2 1/2 cups", "3 cups"],
      ["Protein foods", "2 oz", "2 to 4 oz", "5 to 7 oz"],
      ["Oils", "9 to 13 g", "15 to 17 g", "22 to 51 g"]
    ], noFolders: true, widths: [22, 26, 26, 26], pad: "snug", minW: 540, paper: "slate", bookLabel: "Table 61.10", bookTitle: "Recommended Daily Amounts for Children", fromFig: "Figures No. 20 and 27"},
    {t: "head", text: "School meals (United States program)", lvl: 1},
    {t: "list", items: ["Portion sizes are based on age-grade groups.", "Minimum and maximum calories, maximum saturated fat and sodium.", "**Zero trans fat** per serving. Unsaturated vegetable oils are encouraged.", "Vegetables and fruits are not interchangeable. Lunch includes dark-green, bright-orange vegetables and legumes.", "No more than half of fruit as juice. At least half of grain is whole grain.", "Milk is fat-free if flavored, and fat-free or 1% fat if plain.", "Students must select a fruit at breakfast, and a fruit or vegetable at lunch."]},
    {t: "table", title: "Responsive feeding: do and avoid", head: ["Do", "Avoid"], rows: [
      ["Set meal and snack times and a consistent place", "Grazing through the day"],
      ["Select and provide healthful options", "Letting the child eat whatever they want"],
      ["Let the child decide what and how much to eat", "Making the child finish the plate"],
      ["Sit and eat with the child", "Leaving the child to eat alone"],
      ["Encourage trying what is on the plate", "**Food as a reward**"],
      ["Praise the act: You tried your broccoli", "Praising the person: You are a good person"]
    ], noFolders: true, widths: [50, 50], pad: "roomy", paper: "slate", bookLabel: "Table 61.12", bookTitle: "Responsive Feeding Recommendations", fromFig: "Figure No. 22"},
    {t: "head", text: "Physical activity", lvl: 1},
    {t: "table", title: "Physical activity by age", head: ["Feature", "3 to 5 years", "6 to 17 years"], rows: [
      ["Goal (key)", "Daily **play** and active movement", "**60 minutes** daily, moderate to vigorous"],
      ["Alternative", "Not specified", "Bouts of 10 to 15 minutes through the day"],
      ["Types", "Free play", "Aerobic, muscle- and bone-strengthening at least **3 days a week**"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is dessert a poor reward for eating vegetables? 2. Why do adolescents need calcium most?", answer: "1. It teaches that vegetables are a chore and dessert is the prize, so the liking for sweets grows. 2. Nearly half of adult bone mass is laid down in these years. What is missed is not fully regained."}
  ]},
  {id: "m9.2-s13", title: "XIII. Assess: Body Composition and Measurements", blocks: [
    {t: "prose", text: "**Body composition** is the relative proportion of the components of the body."},
    {t: "table", title: "Components of body composition", head: ["Component", "Definition"], rows: [
      ["**Adipose tissue, fat mass**", "Fat used to store energy"],
      ["**Fat-free mass**", "Organs, water and bone, excluding fat"],
      ["**Lean body mass**", "Muscle, lean tissue and essential cell fat"],
      ["**Bone mineral component**", "Total bone mineral in the skeleton"],
      ["**Total body water**", "Total water in the body"]
    ], noFolders: true, widths: [38, 62], pad: "snug"},
    {t: "table", title: "Body water", head: ["Person", "Total water", "Intracellular", "Extracellular", "Fat and solids"], rows: [
      ["**Infant**", "77%", "48%", "29%", "23%"],
      ["Adult male", "60%", "40%", "20%", "40%"],
      ["Adult female", "50%", "35%", "15%", "50%"]
    ], noFolders: true, widths: [24, 19, 19, 19, 19], pad: "snug", align: ["left", "center", "center", "center", "center"], fromFig: "Figure No. 23"},
    {t: "prose", text: "Infants have the **highest water content**."},
    {t: "prose", text: "**Anthropometrics** are basic body measurements: weight, height or length, and head circumference. Always plot them on the WHO or CDC growth charts."},
    {t: "table", title: "Expected weight and height", head: ["Age", "Weight", "Length or height"], rows: [
      ["Birth", "", "About **50 cm**"],
      ["4 months", "**2x** birth weight", ""],
      ["12 months", "**3x** birth weight", "About **75 cm**"],
      ["1 to 10 years", "Gains **2.3 kg a year**", ""],
      ["4 years", "", "**2x** birth length"],
      ["13 years", "", "**3x** birth length"],
      ["Adolescence", "Noticeable growth spurt", "Noticeable rapid increase"]
    ], noFolders: true, widths: [26, 36, 38], pad: "snug"},
    {t: "prose", text: "The growth spurt of males comes **2 years later** and is greater than that of females. Growth ends when the epiphyses close, about 4 years after the onset of puberty."},
    {t: "head", text: "Body proportions", lvl: 1},
    {t: "table", title: "Body proportions by age", head: ["Age", "Proportion"], rows: [
      ["2 months fetal", "Head is about half of the body"],
      ["**Newborn**", "Head is 1/4 of total length"],
      ["2 years", "Head becomes proportionally smaller"],
      ["12 years", "Lower body is 1/2 of total length"],
      ["**Adult**", "Head is 1/8 of total length"]
    ], noFolders: true, widths: [36, 64], pad: "snug", fromFig: "Figure No. 24"},
    {t: "prose", text: "A big head and big tummy (butad) are normal in infants and toddlers."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do infants dehydrate faster? 2. A baby weighed 3 kg at birth. What is expected at 4 and 12 months? 3. Why do boys end up taller?", answer: "1. A larger share of their water is extracellular, where it is lost first, and their surface area is large for weight. 2. 6 kg at 4 months and 9 kg at 12 months. 3. They have two more years of childhood growth before the spurt, and the spurt itself is larger."}
  ]},
  {id: "m9.2-s14", title: "XIV. Assess: BMI, Skinfold and MUAC", blocks: [
    {t: "prose", text: "Body mass index (BMI) = weight in kg divided by height in meters squared. For Liza: 14 / (0.94 x 0.94) = **15.8 kg/m²**."},
    {t: "note", label: "AI explains", text: "On the WHO charts for girls, 94 cm at 4 years is at about the -2 line, borderline for **stunting**, and 14 kg is between -2 and -1. Her BMI is in the normal range. A diet of sweets gives calories for weight but not the protein, zinc and iron for height."},
    {t: "head", text: "Skinfold thickness", lvl: 1},
    {t: "prose", text: "**Skinfold thickness** is measured with calipers that pinch a double layer of skin and subcutaneous fat. It is a simple, low-cost estimate of total and regional body fat. Human error causes large variation."},
    {t: "figure", slot: "m9.2-f26", label: "Figure No. 26", caption: "Skinfold caliper.", describes: "The jaws pinch the fold and the scale gives the thickness in mm."},
    {t: "table", title: "Sites of skinfold measurement", head: ["Site", "Location"], rows: [
      ["**Triceps**", "Back midpoint of the upper arm"],
      ["**Biceps**", "Front midpoint of the upper arm"],
      ["**Subscapular**", "Just below the bottom edge of the shoulder blade"],
      ["**Suprailiac**", "Just above the upper crest of the hip bone"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "list", items: ["The best areas are the **abdomen and upper arm**. Do not use the chest, because of breast fat.", "Pinch, read, repeat, get the average, and plot by age and sex.", "Not routine, but useful in overweight, obesity and metabolic syndrome."]},
    {t: "prose", text: "Other estimates are the waist-to-hip ratio and limb size."},
    {t: "table", title: "MUAC zones", head: ["Zone", "MUAC", "Meaning"], rows: [
      ["Green", "Above 12.5 cm", "Normal"],
      ["Yellow", "11.5 to 12.5 cm", "Borderline malnutrition"],
      ["**Red**", "**Below 11.5 cm**", "Severe malnutrition"]
    ], noFolders: true, widths: [24, 38, 38], pad: "snug"},
    {t: "prose", text: "**MUAC** is mid-upper arm circumference."},
    {t: "table", title: "Recommended energy and nutrient intakes per day, children", head: ["Age", "Weight (kg)", "Energy (kcal)", "Protein (g)", "Vit A (mcg)", "Vit C (mg)", "Folate (mcg)", "Calcium (mg)", "Iron (mg)", "Iodine (mcg)"], rows: [
      ["Birth to below 6 mo", "5", "560", "9", "375", "30", "65", "200", "0.38", "90"],
      ["6 to below 12 mo", "9", "720", "14", "400", "30", "80", "400", "10", "90"],
      ["1 to 3 y", "13", "1,070", "28", "400", "30", "160", "400", "8", "90"],
      ["4 to 6 y", "19", "1,410", "38", "400", "30", "200", "550", "9", "90"],
      ["7 to 9 y", "24", "1,690", "43", "400", "35", "300", "700", "11", "120"],
      ["## Males"],
      ["10 to 12 y", "34", "2,140", "54", "400", "45", "400", "1,000", "13", "120"],
      ["13 to 15 y", "50", "2,800", "71", "550", "65", "400", "1,000", "20", "150"],
      ["16 to 18 y", "58", "2,840", "73", "600", "75", "400", "1,000", "14", "150"],
      ["## Females"],
      ["10 to 12 y", "35", "1,920", "49", "400", "45", "400", "1,000", "19", "120"],
      ["13 to 15 y", "43", "2,250", "63", "450", "65", "400", "1,000", "21", "150"],
      ["16 to 18 y", "50", "2,050", "59", "450", "70", "400", "1,000", "27", "150"]
    ], noFolders: true, widths: [16, 9, 10, 9, 9, 9, 10, 10, 8, 10], pad: "tight", minW: 860, fromFig: "Figure No. 28", caption: "For reference. An older table than Figure No. 2, so the energy values differ slightly."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the iron need jump from 0.38 to 10 mg at 6 months? 2. When is BMI misleading?", answer: "1. Birth stores are used up and blood volume expands fast. Breast milk cannot supply this, so iron-rich solids are needed. 2. In a muscular adolescent or a child with edema or a large tumor. Skinfold or MUAC then shows the real fat and muscle."}
  ]},
  {id: "m9.2-s15", title: "XV. Food Guides and the Nutrition Care Process", blocks: [
    {t: "figrow", figs: [
      {slot: "m9.2-f29", label: "Figure No. 29", caption: "USDA MyPlate.", describes: "Fruits, vegetables, grains, protein, with dairy on the side."},
      {slot: "m9.2-f31", label: "Figure No. 31", caption: "Pinggang Pinoy for teens, 13 to 18 years.", describes: "Go and Grow on the left, Glow (fruit and vegetables) on the right, with a glass of water."}
    ]},
    {t: "table", title: "Pinggang Pinoy", head: ["Group", "Role", "Share", "Examples"], rows: [
      ["**Go**", "Energy-giving", "1/4", "Rice, root crops, bread, noodles"],
      ["**Grow**", "Body-building", "1/4", "Fish, meat, egg, beans. Fatty fish 2 to 3 times a week"],
      ["**Glow**", "Body-regulating", "1/2", "Vegetables and fruits"],
      ["Water", "Hydration", "Glass", "Limit sweet drinks"]
    ], noFolders: true, widths: [18, 26, 16, 40], pad: "snug"},
    {t: "prose", text: "Versions exist for ages 3 to 12, 13 to 18, and adults, each with sample meal plans."},
    {t: "table", title: "Sample one-day meal plan", head: ["Meal", "Kids and teens"], rows: [
      ["Breakfast", "Fried egg (kids) or fried bangus (teens), camote tops salad with tomatoes, rice, banana"],
      ["Lunch", "Chicken tinola with green papaya and malunggay, rice, mango"],
      ["Dinner", "Fried galunggong, pinakbet, rice, watermelon"],
      ["Snacks", "Suman in the morning, boiled camote in the afternoon"],
      ["Drinks", "1 glass of milk daily. Water for teens: 12 or more glasses (male), 9 or more (female)"]
    ], noFolders: true, widths: [22, 78], pad: "snug", fromFig: "Figure No. 32"},
    {t: "table", title: "Nutritional Guide Pyramid (per day)", head: ["Layer", "Young children", "Older children", "Adolescents"], rows: [
      ["Fats and oils (top)", "6 tsp", "6 to 8 tsp", "6 to 8 tsp"],
      ["Sugar and sweets", "4 to 5 tsp", "5 to 6 tsp", "5 to 6 tsp"],
      ["Fish, meat, beans", "1 to 1 1/3 servings", "2 1/3 to 2 servings, with eggs", "2 1/2 servings"],
      ["Egg", "1/2 piece", "Included above", "1 piece"],
      ["Milk", "1 glass", "1 glass", "1 glass"],
      ["Vegetables", "1/3 to 1/2 cup", "1/3 to 1/2 serving", "3 servings"],
      ["Fruits", "1 to 2 medium", "1 medium", "3 servings"],
      ["Rice, root crops, bread", "2 to 4 1/2 servings", "4 to 6 servings", "6 to 8 servings"],
      ["**Water (base)**", "4 to 7 glasses", "6 to 8 glasses", "6 to 8 glasses"]
    ], noFolders: true, widths: [25, 25, 25, 25], pad: "snug", minW: 580, fromFig: "Figure No. 33", caption: "The pictures do not print the ages. The columns follow the advice printed at the base of each pyramid."},
    {t: "prose", text: "The base (**water**) is taken the most, and the top (**fats and oils**) the least. Below all is exercise with personal and environmental hygiene."},
    {t: "head", text: "Nutrition care process", lvl: 1},
    {t: "prose", text: "**DOH Administrative Order No. 2019-0333** standardizes medical nutrition therapy in public and private health facilities."},
    {t: "flow", title: "Nutrition care process", nodes: [
      {t: "Screening", sub: "Finds the patient at risk"},
      {t: "Assessment", sub: "History, measurements, laboratory, intake"},
      {t: "Diagnosis", sub: "A nutrition problem, distinct from the medical diagnosis"},
      {t: "Intervention", sub: "Therapeutic diet and counseling"},
      {t: "Monitoring and evaluation", sub: "Goals met: process complete"}
    ]},
    {t: "prose", text: "The **Registered Nutritionist-Dietitian (RND)** is an accredited professional who applies evidence-based nutrition information for the health of individuals, groups and communities, and gives medical nutrition therapy as part of the team."},
    {t: "prose", text: "**Summary for parents**: Fuel, Build, Feed, Grow and Assess the child. Good nutrition is not simply about feeding a child today. Kids who are fed healthy foods grow up loving healthy foods."},
    {t: "prose", text: "**Baby Liza's results**: she now eats happily, uses no gadgets at meals, and is no longer sedentary."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. How does a nutrition diagnosis differ from a medical one? 2. Why does Glow take half of the plate?", answer: "1. The doctor writes type 2 diabetes. The dietitian writes excessive carbohydrate intake related to daily soda, which food can fix. 2. Vegetables and fruits have few calories and much fiber, so they fill the stomach and leave less room for rice and fat."}
  ]},
  {id: "m9.2-final", title: "XVI. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["EAR covers 50%, RDA more than 97%, UL is the safe maximum.", "Fat 9, alcohol 7, carbohydrate and protein 4 kcal per gram.", "Fiber = age + 5 to 10 g; Liza needs 9 to 14 g.", "Nine indispensable amino acids; tyrosine is essential in PKU.", "Complementary feeding: timely, adequate, safe, properly fed, at 6 months.", "No honey and no cow's milk before 1 year; milk 24 oz, juice 4 oz at most.", "No nuts, popcorn, hard candy or raw carrots before 4 years.", "Weight doubles at 4 months and triples at 12; height doubles at 4 years and triples at 13.", "Pinggang Pinoy: 1/4 Go, 1/4 Grow, 1/2 Glow."]}
  ]}
], summary: ["## I. Segments", "Fuel, Build, Feed, Grow, Assess", "First advice for Liza → no gadgets at meals", "## II. Reference intakes", "EAR → 50%, population", "RDA → above 97%, avoid deficiency", "AI → no EAR or RDA", "UL → no harm", "AMDR → percent of calories", "## III. Energy", "Fat 9, alcohol 7, others 4", "Balance → intake equals expenditure", "## IV. Carbohydrate", "Brain and red cells → glucose", "Glycemic index → 2 hours", "Dietary fiber intrinsic, functional isolated", "## V. Protein and fat", "PKU, MSUD, renal, liver → limit protein", "Omega-3 → brain, omega-6 → membrane and skin", "Fat → absorbs A, D, E, K", "## VI. Vitamins", "E → hemolysis, K → bleeding", "B12 → cord, animal food only", "B2 → cheilitis, cornea", "## VII. Minerals", "Magnesium → torsades", "Potassium → U waves", "Selenium → Keshan", "Chromium → insulin", "Zinc → taste, smell, wound", "## VIII. Complementary feeding", "Timely, adequate, safe, properly fed", "Lactoferrin → binds iron", "## IX. Tips", "6 puree, 7 to 8 mashed, 9 to 11 finger, 12 table", "Milk 24 oz, juice 4 oz, honey none", "Parent → what, baby → when and how much", "Peanut allergy → lifelong", "## X. Skills", "9 to 12 → cup and rotary jaw", "12 to 18 → spoon", "24 to 36 → fork", "## XI. Toddler", "Adiposity nadir → 4 to 6 years", "Fist carbohydrate, palm protein", "No nuts before 4 years", "## XII. School age", "60 minutes daily, bone and muscle 3 days", "No food rewards", "## XIII. Growth", "Weight x2 at 4 months, x3 at 12 months", "Height x2 at 4 years, x3 at 13 years", "Infant water 77%", "Head 1/4 newborn, 1/8 adult", "## XIV. Fat estimates", "BMI → kg per square meter", "Skinfold → triceps, biceps, subscapular, suprailiac", "MUAC red → below 11.5", "## XV. Guides", "Go 1/4, Grow 1/4, Glow 1/2", "AO 2019-0333 → nutrition care process", "## Commonly confused", "EAR is for groups, RDA is for a person", "Copper anemia has neutropenia, iron anemia does not", "Weight triples at 1 year, height triples at 13 years"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "Which segment of pediatric nutrition covers vitamins and minerals?", lvl: 1, opts: ["Build the child", "Fuel the child", "Feed the child", "Grow the child"], a: 0, r: "**Fuel** covers energy and macronutrients. (Sec. I)", w: ["", "Energy and macronutrients.", "First year of life.", "Toddler to adolescent."]},
    {q: "Which value meets the needs of more than 97% of individuals?", lvl: 1, opts: ["RDA", "EAR", "UL", "AMDR"], a: 0, r: "The **EAR** covers 50%. (Sec. II)", w: ["", "50%.", "A safety ceiling.", "A percent of calories."]},
    {q: "Which value is used when EAR and RDA cannot be calculated?", lvl: 1, opts: ["Tolerable Upper Limit", "Estimated Energy Requirement", "Adequate Intake", "Macronutrient Distribution Range"], a: 2, r: "Based on intake of **healthy people**. (Sec. II)", w: ["For safety.", "For calories.", "", "For percent of calories."]},
    {q: "Which nutrient is the most energy-dense?", lvl: 1, opts: ["Protein", "Carbohydrate", "Fat", "Alcohol"], a: 2, r: "9 kcal/g. (Sec. III)", w: ["4 kcal/g.", "4 kcal/g.", "", "7 kcal/g."]},
    {q: "Which cells depend entirely on glucose?", lvl: 2, opts: ["Erythrocytes", "Hepatocytes", "Cardiac myocytes", "Skeletal myocytes"], a: 0, r: "They have no **mitochondria**. (Sec. IV)", w: ["", "They also use fatty acids.", "Prefer fatty acids.", "Use fatty acids and glycogen."]},
    {q: "Which is an indispensable amino acid?", lvl: 1, opts: ["Alanine", "Glutamine", "Serine", "Lysine"], a: 3, r: "It comes from the **diet** only. (Sec. V)", w: ["Dispensable.", "Conditionally indispensable.", "Dispensable.", ""]},
    {q: "Which fat is most involved in neurologic development?", lvl: 2, opts: ["Trans fat", "Cholesterol", "Saturated fat", "Omega-3"], a: 3, r: "As **DHA**, from fatty fish. (Sec. V)", w: ["Harmful.", "No dietary requirement.", "No dietary requirement.", ""]},
    {q: "Lack of which vitamin causes subacute combined degeneration?", lvl: 1, opts: ["B9", "B12", "B1", "B2"], a: 1, r: "It maintains **myelin**. (Sec. VI)", w: ["Anemia without cord damage.", "", "Beriberi.", "Cheilitis."]},
    {q: "Which vitamin acts in gamma-glutamyl carboxylation?", lvl: 2, opts: ["Vitamin K", "Vitamin E", "Vitamin C", "Vitamin A"], a: 0, r: "It activates clotting factors. (Sec. VI)", w: ["", "An antioxidant.", "Collagen.", "Vision."]},
    {q: "Which mineral deficiency causes Keshan disease?", lvl: 1, opts: ["Chromium", "Copper", "Fluoride", "Selenium"], a: 3, r: "A cardiomyopathy. (Sec. VII)", w: ["Glucose intolerance.", "Anemia and neutropenia.", "Caries.", ""]},
    {q: "Low levels of which mineral cause torsades de pointes?", lvl: 2, opts: ["Zinc", "Iodine", "Sulfur", "Magnesium"], a: 3, r: "It also causes **hypokalemia**. (Sec. VII)", w: ["Skin and taste.", "Goiter.", "Not linked.", ""]},
    {q: "Which is NOT a core feature of complementary feeding?", lvl: 1, opts: ["Timely", "Adequate", "Expensive", "Safe"], a: 2, r: "Timely, adequate, safe, properly fed. (Sec. VIII)", w: ["A core feature.", "A core feature.", "", "A core feature."]},
    {q: "What texture is suited to a 10-month-old?", lvl: 1, opts: ["Chopped finger food", "Thin smooth puree", "Milk alone", "Whole nuts and grapes"], a: 0, r: "The **pincer grasp** is present. (Sec. IX)", w: ["", "For 6 months.", "Not enough.", "A choking hazard."]},
    {q: "What is the maximum daily cow's milk after 1 year?", lvl: 1, opts: ["4 oz", "48 oz", "8 oz", "24 oz"], a: 3, r: "More causes **iron deficiency**. (Sec. IX)", w: ["For juice.", "Too much.", "Below the limit.", ""]},
    {q: "At what age does total self-feeding with a fork appear?", lvl: 2, opts: ["12 to 18 months", "9 to 12 months", "6 to 9 months", "24 to 36 months"], a: 3, r: "With a **one-handed cup**. (Sec. X)", w: ["Spoon in the whole hand.", "Cup drinking begins.", "Spoon-fed.", ""]},
    {q: "When does the adiposity nadir occur?", lvl: 1, opts: ["1 to 2 years", "4 to 6 years", "8 to 10 years", "12 to 14 years"], a: 1, r: "It is **physiologic**. (Sec. XI)", w: ["Too early.", "", "Too late.", "Puberty."]},
    {q: "How much daily activity is advised at 6 to 17 years?", lvl: 1, opts: ["60 minutes", "30 minutes", "15 minutes", "180 minutes"], a: 0, r: "With **bone-strengthening** 3 days a week. (Sec. XII)", w: ["", "Not enough.", "One bout.", "Above the advice."]},
    {q: "At what age is the birth length tripled?", lvl: 1, opts: ["4 years", "1 year", "8 years", "13 years"], a: 3, r: "It is doubled at 4 years. (Sec. XIII)", w: ["Doubled.", "About 75 cm.", "Between the two.", ""]},
    {q: "What part of the body length is the head in a newborn?", lvl: 1, opts: ["One half", "One eighth", "One tenth", "One fourth"], a: 3, r: "In adults it is one eighth. (Sec. XIII)", w: ["The 2-month fetus.", "The adult.", "Not a listed value.", ""]},
    {q: "Why is the chest not used for skinfold thickness?", lvl: 2, opts: ["The ribs block the caliper", "The skin is too thin there", "Breast fat distorts it", "It has no subcutaneous fat"], a: 2, r: "The best areas are the **abdomen and upper arm**. (Sec. XIV)", w: ["Not the reason given.", "Not the reason given.", "", "It does."]},
    {q: "What share of Pinggang Pinoy is Glow food?", lvl: 1, opts: ["One fourth", "One half", "One third", "Three fourths"], a: 1, r: "**Vegetables and fruits**. (Sec. XV)", w: ["Go or Grow.", "", "Not used.", "Too much."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A 4-year-old eats only sweets while watching a tablet. What is the best first step?", lvl: 3, opts: ["Prescribe appetite stimulants", "Force vegetables at every meal", "Offer dessert for eating vegetables", "Remove gadgets at meals"], a: 3, r: "It restores attention to **hunger and fullness**. (Sec. I)", w: ["Do not treat the cause.", "Creates more refusal.", "Raises the liking for sweets.", ""]},
    {q: "A newborn with a musty odor has high phenylalanine. Which amino acid must be added to the special diet?", lvl: 3, opts: ["Leucine", "Alanine", "Tyrosine", "Phenylalanine in excess"], a: 2, r: "It cannot be made from **phenylalanine**. (Sec. V)", w: ["Limited in MSUD.", "Dispensable.", "", "It is the toxin."]},
    {q: "A 12-year-old vegan has tingling feet, loss of vibration sense and large red cells. Which vitamin is lacking?", lvl: 3, opts: ["Folate", "Pyridoxine", "Cobalamin", "Riboflavin"], a: 2, r: "Found in **animal products** only. (Sec. VI)", w: ["Plants are rich in it, and the cord is spared.", "Anemia with small cells.", "", "Mouth and cornea."]},
    {q: "A malnourished child has small pale red cells and neutropenia with normal ferritin. Iron has no effect. What is lacking?", lvl: 4, opts: ["Iron", "Copper", "Selenium", "Folate"], a: 1, r: "**Ceruloplasmin** needs copper to mobilize iron. (Sec. VII)", w: ["Ferritin is normal and iron failed.", "", "Affects the heart.", "Gives large cells."]},
    {q: "A 14-month-old has watery diarrhea for 2 days. Besides ORS, which mineral helps repair the gut?", lvl: 3, opts: ["Zinc", "Iron", "Iodine", "Fluoride"], a: 0, r: "Its stores are **lost in stool**. (Sec. VII)", w: ["", "May irritate the gut.", "For the thyroid.", "For the teeth."]},
    {q: "A 5-month-old given honey for cough becomes constipated, floppy, and has a weak cry. What is the likely cause?", lvl: 3, opts: ["Peanut protein", "Listeria from unpasteurized milk", "Excess fructose", "Botulinum toxin"], a: 3, r: "Spores germinate in the infant gut. (Sec. IX)", w: ["Would cause hives or wheeze.", "Causes sepsis or meningitis.", "Causes diarrhea.", ""]},
    {q: "A 20-month-old drinks 40 oz of cow's milk a day and is pale. What is the most likely laboratory finding?", lvl: 3, opts: ["High mean cell volume", "Low ferritin", "Low platelets", "High reticulocyte count"], a: 1, r: "Milk is **low in iron** and blocks its absorption. (Sec. IX)", w: ["From folate or B12 lack.", "", "Iron lack often raises platelets.", "A sign of hemolysis or bleeding."]},
    {q: "A healthy 2-year-old on a steady growth curve now eats half as much as before. What do you tell the parents?", lvl: 3, opts: ["Normal, since growth has slowed", "Start an appetite stimulant", "Give milk in place of all meals", "Work up for malabsorption at once"], a: 0, r: "Offer structured meals and avoid **pressure**. (Sec. XI)", w: ["", "Not needed.", "Worsens iron lack.", "Growth is steady."]},
    {q: "A 3-year-old suddenly coughs and is silent and blue while eating popcorn. Which advice could have prevented this?", lvl: 4, opts: ["No popcorn before 1 year", "Popcorn only with water", "Popcorn only in a highchair", "No popcorn before 4 years"], a: 3, r: "It is a **choking hazard**. (Sec. XI)", w: ["Too short.", "Does not prevent aspiration.", "Still a hazard.", ""]},
    {q: "A mother gives ice cream each time her son finishes his vegetables. Which responsive feeding rule is broken?", lvl: 3, opts: ["No grazing between meals", "No eating without the family", "No snacks during the day", "No food as a reward"], a: 3, r: "Praise the act of trying. (Sec. XII)", w: ["Not the issue here.", "Not the issue here.", "Snacks are allowed.", ""]},
    {q: "A muscular 16-year-old weightlifter has a BMI z-score of +1.3. Which test best shows whether he has excess fat?", lvl: 3, opts: ["Repeat BMI after a week", "Skinfold thickness", "Mid-upper arm circumference", "Head circumference"], a: 1, r: "BMI cannot separate muscle from fat. (Sec. XIV)", w: ["Same limit.", "", "Raised by muscle.", "Not useful at this age."]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "A 5-month-old weighs 7 kg. Using (89 x weight - 100) + 56, what is the EER?", lvl: 4, opts: ["523 kcal", "579 kcal", "698 kcal", "545 kcal"], a: 1, r: "Pattern: calculation. 623 - 100 + 56. (Sec. II)", w: ["The 56 was left out.", "", "Used 175, for 0 to 3 months.", "Used 22, for 7 to 12 months."]},
    {q: "A meal has 50 g carbohydrate, 20 g protein and 10 g fat. What percent of calories comes from fat?", lvl: 3, opts: ["24%", "12.5%", "11.8%", "33.0%"], a: 0, r: "Pattern: calculation. 200 + 80 + 90 = 370, and 90/370. (Sec. III)", w: ["", "This is percent by weight.", "This uses 4 kcal for fat.", "No basis."]},
    {q: "What is the fiber requirement of an 8-year-old by the age formula?", lvl: 3, opts: ["8 to 13 g/day", "40 to 80 g/day", "9 to 14 g/day", "13 to 18 g/day"], a: 3, r: "Pattern: calculation. 8 + 5 to 10. (Sec. IV)", w: ["Starts from the age alone.", "This multiplies.", "For age 4.", ""]},
    {q: "Which pair makes a complete protein for a vegan child?", lvl: 3, opts: ["Rice and corn", "Rice and egg", "Rice and monggo", "Butter and jam"], a: 2, r: "Pattern: combination. **Incomplete proteins** complement each other. (Sec. V)", w: ["Both grains.", "Egg is animal food.", "", "Fat and sugar."]},
    {q: "In responsive feeding, who decides what?", lvl: 3, opts: ["Parent: how much; baby: what", "Parent: what; baby: how much", "Parent decides both the food and the amount", "Baby decides both the food and the amount"], a: 1, r: "Pattern: division of roles. The **baby** also decides when. (Sec. IX)", w: ["Reversed.", "", "This is force feeding.", "No structure."]},
    {q: "Which food allergy usually persists for life?", lvl: 3, opts: ["Peanut", "Hen's egg", "Cow's milk", "Chicken"], a: 0, r: "Pattern: one that differs. **Egg** allergy is usually outgrown. (Sec. IX)", w: ["", "Outgrown.", "Outgrown.", "Outgrown according to the lecturer."]},
    {q: "Serial patient: Ana was born at 3.2 kg and 50 cm. What are her expected weight at 12 months and height at 4 years?", lvl: 3, opts: ["6.4 kg and 75 cm", "9.6 kg and 150 cm", "12.8 kg and 100 cm", "9.6 kg and 100 cm"], a: 3, r: "Pattern: growth rules. **3x** weight, 2x length. (Sec. XIII)", w: ["Weight at 4 months and length at 1 year.", "Height at 13 years.", "This is 4x.", ""]},
    {q: "Ana weighs 9.6 kg at 1 year. At a gain of 2.3 kg a year, what is her expected weight at 5 years?", lvl: 4, opts: ["21.1 kg", "11.9 kg", "18.8 kg", "14.2 kg"], a: 2, r: "Pattern: calculation. 4 years x 2.3 = 9.2, then add. (Sec. XIII)", w: ["Counts 5 years.", "Counts 1 year.", "", "Counts 2 years."]},
    {q: "Compared with an adult male, an infant has:", lvl: 3, opts: ["Less total and extracellular water", "More total and extracellular water", "Equal total, less extracellular water", "More total water, all of it intracellular"], a: 1, r: "Pattern: compare. 77% against 60%. (Sec. XIII)", w: ["Reversed.", "", "Both are higher.", "Extracellular is 29%."]},
    {q: "Ana, now 6 years old, weighs 20 kg and is 1.15 m tall. What is her BMI?", lvl: 3, opts: ["15.1", "17.4", "23.0", "13.2"], a: 0, r: "Pattern: calculation. 20 / 1.3225. (Sec. XIV)", w: ["", "Divided by height without squaring.", "Multiplied.", "This is the square of the height x 10."]},
    {q: "Which step of the nutrition care process names a problem distinct from the medical diagnosis?", lvl: 3, opts: ["Nutrition assessment", "Nutrition intervention", "Nutrition diagnosis", "Nutrition screening"], a: 2, r: "Pattern: sequence item. It follows **assessment**. (Sec. XV)", w: ["Collects data.", "Acts on the problem.", "", "Finds those at risk."]}
  ]}
], match: [
  {id: "m9.2-match1", title: "Mineral and deficiency", left: "Mineral", right: "Deficiency", pairs: [
    ["Selenium", "Keshan disease"],
    ["Chromium", "Glucose intolerance"],
    ["Zinc", "Loss of taste and smell"],
    ["Fluoride", "Dental caries"],
    ["Iodine", "Cretinism"],
    ["Magnesium", "Torsades de pointes"]
  ], extra: ["Night blindness"]},
  {id: "m9.2-match2", title: "Human milk factor and action", left: "Factor", right: "Action", pairs: [
    ["Lactoferrin", "Chelates iron"],
    ["Oligosaccharides", "Prevent bacterial attachment"],
    ["Nerve growth factor", "Neural growth"],
    ["Glutathione peroxidase", "Prevents lipid oxidation"]
  ], extra: ["Supplies vitamin K"]},
  {id: "m9.2-match3", title: "Hand measure and food", left: "Hand", right: "Food", pairs: [
    ["Closed fist", "Carbohydrate"],
    ["Open palm", "Protein"],
    ["Fingers together", "Fruits and vegetables"]
  ], extra: ["Fats and oils"]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m9.2", value: {title: "M9.2 · Pediatric Nutrition", tables: [
  {title: "Reference values", head: ["Term", "Key"], rows: [
    ["EAR", "50%"],
    ["RDA", "Above 97%"],
    ["AI", "From healthy people"],
    ["UL", "Highest safe"],
    ["AMDR", "Percent of calories"]
  ]},
  {title: "Vitamins at a glance", head: ["Vitamin", "Deficiency"], rows: [
    ["A", "Night blindness"],
    ["D", "Rickets"],
    ["E", "Hemolytic anemia"],
    ["K", "Bleeding"],
    ["C", "Scurvy"],
    ["B1", "Beriberi"],
    ["B2", "Cheilitis"],
    ["B9", "Neural tube defect"],
    ["B12", "Cord degeneration"]
  ]},
  {title: "Minerals at a glance", head: ["Mineral", "Deficiency"], rows: [
    ["Magnesium", "Torsades"],
    ["Potassium", "U waves"],
    ["Phosphorus", "Weakness, hemolysis"],
    ["Copper", "Anemia with neutropenia"],
    ["Selenium", "Keshan disease"],
    ["Fluoride", "Caries"]
  ]},
  {title: "Complementary food by age", head: ["Age", "Texture", "Meals"], rows: [
    ["6 months", "Puree", "2 to 3"],
    ["7 to 8 months", "Mashed", "2 to 3"],
    ["9 to 11 months", "Finger food", "3 to 4"],
    ["12 months", "Table food", "3 to 4"]
  ]},
  {title: "Growth rules", head: ["Age", "Rule"], rows: [
    ["4 months", "Weight x2"],
    ["12 months", "Weight x3, 75 cm"],
    ["4 years", "Height x2"],
    ["13 years", "Height x3"]
  ]},
  {title: "Limits to remember", head: ["Item", "Limit"], rows: [
    ["Honey", "None before 1 year"],
    ["Cow's milk", "From 1 year, 24 oz"],
    ["Juice", "From 1 year, 4 oz"],
    ["Nuts, popcorn", "None before 4 years"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
