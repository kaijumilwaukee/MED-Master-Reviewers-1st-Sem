// PED20 M1 · Introduction to Pediatrics
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m1", short: "M1 · Introduction to Pediatrics", meta: "Module 1 · Dr. Angelita Ramos · July 2, 2026", look: "vivid", sections: [
  {id: "m1-s1", title: "I. What Pediatrics Is and the Child's World", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Angelita Ramos and the Batch 2028 notes. Trans legend: the brain icon (Must Know) is shown as MUST KNOW, the notepad (Old Transes) as OLD TRANS and the book as BOOK."},
    {t: "prose", text: "**Pediatrics** is the field of medicine concerned with the health of infants, children and adolescents, their **growth and development**, and their opportunity to achieve full potential as adults."},
    {t: "list", items: ["Pediatric patients range from neonates up to 18 years, 11 months and 29 days old.", "The goal is to help prevent or reduce the burden of chronic diseases later in life, and to help the child grow and develop holistically.", "It is not only concerned with particular organ systems and biological processes, but also with **environmental and social influences**, which have a major impact on the total development of the child.", "Unlike specialties concerned with particular organ systems, such as ophthalmology, gastroenterology and nephrology, it can be considered the whole of medicine applied to a distinct individual below 20 years of age."]},
    {t: "note", label: "Doc said", text: "For our pedia patients we also engage with the relatives and caregivers. They are part of the child's environment and may influence health outcomes, such as poor weight gain or obesity. {OT}"},
    {t: "note", label: "Doc said", text: "According to the WHO, adolescence may extend up to 21 years old (late adolescence). Strictly speaking, pediatrics commonly covers patients below 19 years old, although the exact age cutoff is less important than the patient's **developmental stage**."},
    {t: "head", text: "Children are not miniature adults", lvl: 1},
    {t: "prose", text: "Children have many biologic and physiologic characteristics, disease peculiarities and health problems that are **different from those of adults**. Four practical consequences follow."},
    {t: "checks", title: "Why a child cannot be managed as a small adult", items: [
      {t: "The brain is still developing", sub: "Especially the prefrontal cortex, so the adolescent brain functions differently from the adult brain"},
      {t: "Drugs behave differently", sub: "There is variation in drug tolerance, interaction and toxicity in the developing child; not all medicines given to adults can be safely given to pediatric patients"},
      {t: "The history is second hand", sub: "Presenting features do not come directly from the child but from the caregiver, so know what questions to ask and who can give the most accurate history"},
      {t: "Signs and symptoms are few", sub: "Paucity of signs and symptoms in infants and children makes diagnosis difficult"}
    ], tone: "accent"},
    {t: "list", items: ["While the physical examination is performed on the child, the history of present illness often comes from the **caregiver**. {OT}", "Example of paucity of signs: a child with **meningitis** may present only with fever and seizures rather than classic findings such as **nuchal rigidity** (neck stiffness on passive flexion)."]},
    {t: "head", text: "A child's world: four rings of influence", lvl: 1},
    {t: "prose", text: "Pediatric patients are complex because multiple factors influence their health and development. The pediatrician must also remember that the patient may stay a patient for the next 18 years. Figure No. 1 shows the variables, from the child outward."},
    {t: "figure", slot: "m1-f1", label: "Figure No. 1", caption: "A child's world: the child at the center, surrounded by three widening environments.", describes: "Read it from the center outward: child, immediate social environment, local social fabric, then the national and international environment. Each ring can help or harm the ring inside it."},
    {t: "table", title: "The four rings and what sits in each", head: ["Ring", "Factors in the figure", "What Doc added"], rows: [
      ["**Child**", "Age, gender, genes, health and development", "Age is always considered, especially for medication dosage and frequency. A child with a congenital abnormality cannot be compared with one without, as they differ in growth and development. {OT} Gender matters because some illnesses favor one sex, for example inborn errors of metabolism with sex-linked inheritance"],
      ["**Immediate social environment**", "Friends and relatives, family structure, housing, pets, media, parental health, parenting styles and education, cultural attitudes, siblings, religion, socioeconomic status or social class", "Type of parenting (for example gentle parenting). Children raised as only children may have developmental experiences different from those raised with siblings. Religion may influence health practices, particularly dietary restrictions and healthcare decisions"],
      ["**Local social fabric**", "Pollution and environment, play facilities, health service delivery, school and preschool, transport, social services, neighbourhood", "Will the child attend a public or private school? Educating a child with a mental disorder differs from the approach in big, populated schools. If the school is too far, the child's sleep may be inadequate"],
      ["**National and international environment**", "Gross national product, overall health spending, population structure, media, communication and transport infrastructure, culture and lifestyle, national legal framework, social and political leadership, social class, war and natural disasters", "War affects children: no schooling, no access to good healthcare, and trauma, as in Israel and the Middle East. Violence seen in the media, like school shootings that usually take place in the USA, has now also happened in the Philippines because of media influence"]
    ], noFolders: true, widths: [18, 38, 44], minW: 680, pad: "snug", fromFig: "Figure No. 1"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why must the pediatrician interview the caregiver as carefully as the child is examined? 2. Why can the same drug dose per kilogram not simply be copied from adult practice? 3. Why does a school far from home become a health question?", answer: "1. The infant or young child cannot describe symptoms, so the history is second hand. Its accuracy depends on who is asked and what is asked, and it carries more weight because signs are few in this age group. 2. Drug tolerance, interaction and toxicity vary in a developing child, because organs and body systems are still maturing. Age therefore changes both the dose and the frequency. 3. Long travel shortens sleep. The local social fabric then acts on the child's health and development even though no organ is diseased."}
  ]},
  {id: "m1-s2", title: "II. Pediatric Age Groups", blocks: [
    {t: "prose", text: "Each age group has its own expected growth, its own risks and its own talk with the parents. Learn the age limits first, then the weight and height rules attached to each."},
    {t: "scale", title: "Pediatric age groups in order", from: "Before birth", to: "Below 19 years", stops: ["Perinatal: 20th week to 7 days", "Neonatal: birth to 28 days", "Infancy: birth to 2 years", "Preschool: 2 to 5 years", "Middle childhood: 6 to 10 years", "Adolescence: 10 to below 19 years"]},
    {t: "head", text: "Perinatal period", lvl: 1},
    {t: "prose", text: "The **perinatal period** runs from the 20th week of gestation to the first seven days after birth. It is subject to prenatal, maternal and fetal influences and to circumstances before, during and after delivery, so anything that occurs during this period is crucial. Exposure to **teratogenic drugs** or a maternal infection may entail many problems for the child."},
    {t: "note", label: "AI suggests", text: "The trans says exposure to \"keratogenic drugs\". The intended word is **teratogenic drugs**, meaning drugs that cause fetal malformation. Not book-verified here."},
    {t: "head", text: "Newborn or neonatal period", lvl: 1},
    {t: "prose", text: "The **neonatal period** is birth to 28 days. {MK} It is marked by physiological changes in all organs and by increased vulnerability to infections."},
    {t: "table", title: "Subdivisions of the neonatal period {MK}", head: ["Subdivision", "Age"], rows: [
      ["Very early neonatal", "Less than 24 hours"],
      ["Early neonatal", "24 hours to 7 days"],
      ["Late neonatal", "7 to 28 days"]
    ], widths: [50, 50], pad: "snug"},
    {t: "list", items: ["Average weight: **3 kilograms**. For Filipinos strictly 2.7 to 3 kg; 3 kg is used for easy computation.", "Average length: **50 centimeters**.", "Neonatal deaths account for **more than half** of the mortalities in the first year of life.", "The high mortality rate is due to low birth weight (LBW) and **congenital conditions**."]},
    {t: "head", text: "Infancy", lvl: 1},
    {t: "prose", text: "**Infancy** is birth to 2 years old. {MK} It has two halves with very different growth speeds."},
    {t: "table", title: "Infant proper against late infant or toddler", head: ["Feature", "Infant proper", "Late infant or toddler"], rows: [
      ["Age (key)", "0 to 12 months", "12 to 24 months"],
      ["Growth speed", "Very rapid physical growth and maturation", "Growth slows down"],
      ["Weight rule", "**Triples** the birth weight", "**Quadruples** the birth weight"],
      ["Worked example", "3 kg x 3 = 9 kg", "9 kg + 3 kg = 12 kg, or 3 kg x 4 = 12 kg"],
      ["Length", "Increases by 50%: 50 cm + 25 cm = 75 cm", "Not stated in the trans"],
      ["Behavior", "Not stated in the trans", "Marked improvement in language (50 to 100 words); more interest in play, so appetite decreases"]
    ]},
    {t: "list", items: ["The total weight gain in the **2nd year equals the birth weight**, which is why the weight quadruples at 24 months.", "Expected weight gain is 2 to 2.5 kg per year up to 4 years old."]},
    {t: "key", label: "Weight formula for 2 to 12 years old", items: ["Weight in kg = (age in years x 2) + 8", "Example: a 4-year-old is expected to weigh (4 x 2) + 8 = 16 kg."]},
    {t: "head", text: "Preschool", lvl: 1},
    {t: "prose", text: "**Preschool** covers 2 to 5 years old, with further deceleration of physical growth."},
    {t: "list", items: ["It is sometimes referred to as a \"growth gap\", but there is still an expected number of centimeters to gain, which should be measured. {OT}", "Average weight gain: 2 kg a year. Average height increase: 7 to 8 cm annually.", "For families who do not bring their child regularly, take the last recorded height, add 7 cm, and compare with the actual height.", "Gross and fine motor skills become more enhanced. **Bladder and bowel control** are achieved.", "From literature, bladder control for males comes later than females, at around 5 to 6 years old.", "The child is introduced to gadgets and fast foods. The average gadget cut-off is 1 hour; ideally no gadgets during the first 2 years of life."]},
    {t: "case", label: "Question", prompt: "A patient aged 2 years weighed 11 kg when last seen on March 14, 2020. What would the weight be on March 14, 2021?", answer: "13 kg", rationale: "Preschool weight gain averages 2 kg a year, so 11 kg + 2 kg = 13 kg. {OT}"},
    {t: "head", text: "Middle childhood", lvl: 1},
    {t: "prose", text: "**Middle childhood** covers 6 to 10 years old. Average annual weight gain is 3 to 3.5 kg and average height increase is 6 to 7 cm."},
    {t: "list", items: ["The child is more independent and performs higher order motor skills. **Self-esteem** is very important.", "**Deciduous teeth** (milk teeth) start to fall off.", "**Lymphoid tissues are normally hypertrophied**, with enlarged tonsils and adenoids. Below 2 years there are no visible tonsils yet; tonsils grow before 4 years; enlargement or hypertrophy usually occurs between 4 and 7 years of age.", "**Tonsillitis** is common among 6 to 10 years old. **Rheumatic heart disease** may also be seen."]},
    {t: "head", text: "Adolescence", lvl: 1},
    {t: "prose", text: "**Adolescence** is 10 to below 19 years old, the transition from childhood to adulthood: no longer a child, not yet an adult, with rapid growth and marked physical and psychological changes."},
    {t: "table", title: "Stages of adolescence", head: ["Stage", "Age"], rows: [
      ["Early", "10 to 13 years"],
      ["Middle", "14 to 16 years"],
      ["Late", "17 to below 19 years"]
    ], widths: [40, 60], pad: "snug"},
    {t: "prose", text: "Among pediatric populations adolescence is critical because many physical and physiologic changes manifest. An example is **sleep latency**: adolescents usually sleep at a later time, around 10 PM. Knowing this helps in educating parents."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does an infant's weight only quadruple by 2 years after it already tripled at 1 year? 2. Why does a healthy toddler eat less, to the worry of parents? 3. Why are large tonsils in a well 6-year-old not automatically a disease?", answer: "1. Growth slows down in the second year. The whole second-year gain equals only one birth weight, compared with two birth weights gained in the first year. 2. Growth velocity falls and interest shifts to play, so the appetite decreases along with the need. 3. Lymphoid tissue is normally hypertrophied in middle childhood, with tonsil enlargement usually at 4 to 7 years. Symptoms, not size alone, suggest tonsillitis."}
  ]},
  {id: "m1-s3", title: "III. Pediatrics in the Philippines", blocks: [
    {t: "prose", text: "Pediatrics started as a part or section of **Internal Medicine** during the 1930s and 1940s. It was later considered a separate subject or discipline in the curriculum of two Colleges of Medicine."},
    {t: "flow", title: "How Philippine pediatrics became a specialty", nodes: [
      {t: "1930s to 1940s", sub: "A section of Internal Medicine"},
      {t: "Separate discipline", sub: "In the curriculum of two Colleges of Medicine"},
      {t: "1947", sub: "Philippine Pediatric Society founded; start of modern Philippine pediatrics"},
      {t: "Standardized knowledge", sub: "Local textbook, scientific meetings, annual conventions, examinations and membership"}
    ]},
    {t: "list", items: ["The giants of early Philippine pediatrics were Jose Albert, **Joaquin Quintos** and **Luis Guerrero**.", "Modern Philippine pediatrics started with the birth of the **Philippine Pediatric Society (PPS)** in 1947. It standardizes the practice of pediatricians through examinations, membership and accreditation.", "The society keeps pace with the rapid advances of science through its scientific meetings and annual conventions.", "It standardized pediatric knowledge through a textbook, **Fundamentals of Pediatrics**, with local orientation, which has gone through 4 editions in 25 years."]},
    {t: "entity", kind: "Condition", name: "Dr. Fe del Mundo", subtitle: "National Scientist · doctor of countless kids", rows: [
      ["Known as", "Doctor of countless kids", "plain"],
      ["Honor", "**National Scientist**", "plain"],
      ["Death", "August 6, 2011, at 99 years old", "plain"]
    ]},
    {t: "table", title: "Pediatric organizations by year", head: ["Organization", "Year founded"], rows: [
      ["Canadian Pediatric Society", "1922"],
      ["American Academy of Pediatrics", "1930"],
      ["**Philippine Pediatric Society**", "1947"],
      ["Indian Academy of Pediatrics", "1963"],
      ["Pakistani Pediatrics Association", "1970"],
      ["Malaysian Pediatric Association", "1982"]
    ], widths: [65, 35], pad: "snug"},
    {t: "head", text: "Pediatric subspecialties", lvl: 1},
    {t: "columns", head: ["Medical", "Medical, continued", "Surgical, diagnostic and others"], cols: [
      ["Neonatology", "Adolescent Medicine", "Pediatric Cardiology", "Pediatric Neurology", "Pediatric Allergy and Immunology", "Developmental and Behavioral Pediatrics", "Pediatric Critical Care", "Pediatric Pulmonology"],
      ["Pediatric Endocrinology and Metabolism", "Pediatric Gastroenterology", "Pediatric Hematology and Oncology", "Pediatric Dermatology", "Pediatric Nephrology", "Pediatric Infectious Disease", "Clinical Genetics", "Child Psychiatry"],
      ["Pediatric Radiology", "Pediatric Surgery", "Pediatric Dentistry", "Pediatric Ophthalmology", "Pediatric Otolaryngology", "Pediatric Urology", "Child Protection Specialist"]
    ], caption: "The whole of medicine is mirrored in pediatric form."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is 1947 treated as the start of modern Philippine pediatrics and not the 1930s? 2. Why did the society publish its own textbook?", answer: "1. In the 1930s pediatrics was only a section of Internal Medicine. In 1947 the Philippine Pediatric Society gave it its own standards, examinations and accreditation. 2. A local textbook, Fundamentals of Pediatrics, standardizes knowledge with a local orientation, so training matches the diseases and conditions Filipino children actually have."}
  ]},
  {id: "m1-s4", title: "IV. Child Mortality in the Philippines", blocks: [
    {t: "prose", text: "Mortality rates are read by their **age window** and their **denominator**. All three rates below are expressed per 1,000 live births; only the age window changes."},
    {t: "table", title: "Three mortality rates compared", head: ["Rate", "Who is counted", "Philippine figures"], rows: [
      ["**Neonatal mortality rate**", "Neonates dying before reaching 28 days of age, per 1,000 live births in a given year", "25.7 in 1970 down to 13.3 in 2019. In every 1,000 live births about 13 neonates die. Doc said recent data are down to 11 or 12, without giving a source"],
      ["**Infant mortality rate**", "Infants dying before reaching 1 year of age, per 1,000 live births in a given year", "54.8 in 1971 down to 20.9 in 2020; 18.392 in 2021 (a 2.25% decline from 2020); 17.968 in 2022 (a 2.31% decline from 2021)"],
      ["**Under-five mortality rate**", "Probability per 1,000 that a newborn baby will die before reaching the age of five", "26.22 as of 2020. UNICEF data for 2025: 26.5. Recent 2025 data show a decline because neonatal mortality is being addressed"]
    ], noFolders: true, widths: [22, 38, 40], minW: 620, pad: "snug", caption: "Same denominator, different age ceiling: 28 days, 1 year, 5 years."},
    {t: "note", label: "AI suggests", text: "The trans line on infant mortality ends with \"2019 deaths per 1,000 live births in 2020\". The same paragraph gives the 2020 rate as 20.9 deaths per 1,000 **live births**, which is what the table uses."},
    {t: "prose", text: "The decline shows an improvement in healthcare, especially since the guidelines of the **Small Baby Advocacy** of the DOH are now used, which capture and educate high-risk groups (mothers)."},
    {t: "figure", slot: "m1-f2", label: "Figure No. 2", caption: "Trends in the under-five mortality rate in the Philippines, 1990 to 2019.", describes: "The curve falls from about 57 deaths per 1,000 live births in 1990 to about 27 in 2019, steep in the 1990s and flatter afterwards."},
    {t: "head", text: "What children die from", lvl: 1},
    {t: "prose", text: "**Pneumonia** is still the leading cause of death among **postneonatal** children (more than 1 month of age), whereas for **neonates** it is **prematurity**. The smaller the baby, the higher the risk of death: a baby below 2 kg has a higher mortality risk than one born at 3 kg. This is not always the case, so always talk to the parents and do proper history taking."},
    {t: "figure", slot: "m1-f3", label: "Figure No. 3", caption: "Causes of deaths among children under 5 years, 2016: neonatal half (yellow) and postneonatal half (blue).", describes: "Find the largest slice on each side: prematurity in the neonatal half, pneumonia in the postneonatal half."},
    {t: "table", title: "Causes of death under 5 years, 2016", head: ["Neonatal (0 to 27 days)", "Share", "Postneonatal (1 to 59 months)", "Share"], rows: [
      ["**Prematurity**", "15%", "**Pneumonia**", "13%"],
      ["Intrapartum-related complications, including birth asphyxia", "11%", "Other group 1 conditions", "10%"],
      ["Neonatal sepsis", "7%", "Diarrhoea", "9%"],
      ["Congenital anomalies", "4%", "Malaria", "7%"],
      ["Other", "4%", "Congenital anomalies and other non-communicable diseases", "7%"],
      ["Pneumonia", "2%", "Injuries", "5%"],
      ["Neonatal tetanus", "1%", "HIV/AIDS; measles; prematurity", "2% each"]
    ], widths: [36, 12, 40, 12], minW: 560, pad: "snug", fromFig: "Figure No. 3"},
    {t: "figure", slot: "m1-f4", label: "Figure No. 4", caption: "Causes of child deaths worldwide, 1990 against 2017.", describes: "The dark box inside each block is 2017 and the full block is 1990. Every infectious block shrank: infectious diseases fell from 6,531,000 to 2,428,000 child deaths."},
    {t: "prose", text: "In the 1990s the causes were more on congenital defects and infections (malaria, tetanus). Today these problems are addressed."},
    {t: "head", text: "Unang Yakap in brief", lvl: 1},
    {t: "prose", text: "**Unang Yakap** is a DOH advocacy in which the pediatrician and the obstetrician work together to decrease maternal and neonatal deaths."},
    {t: "flow", title: "What the team does at birth", nodes: [
      {t: "Do not clamp the cord prematurely", sub: "Wait until it stops pulsating"},
      {t: "Skin-to-skin contact", sub: "Baby on the mother"},
      {t: "Breastfeed in the OR", sub: "Initiate breastfeeding before delivering the placenta"}
    ]},
    {t: "note", label: "Source note", text: "The point on starting to **breastfeed** in the OR, before delivery of the placenta, comes from the old transes. {OT}"},
    {t: "head", text: "Fetal deaths", lvl: 1},
    {t: "figrow", figs: [
      {slot: "m1-f5", label: "Figure No. 5", caption: "Fetal deaths by attendance.", describes: "Physician 97.7%, midwife 1.2%, hilot or unlicensed midwife 0.9%, nurse 0.1%, not stated 0.1%."},
      {slot: "m1-f6", label: "Figure No. 6", caption: "Fetal deaths by age of the mother (ratio).", describes: "The longest bar is 40 to 44 years (8.2). The lowest is 15 to 19 years (3.1)."}
    ]},
    {t: "list", items: ["At present more fetal deliveries are attended by **physicians** (97.7% in Figure No. 5), ahead of midwives (1.2%), hilot or unlicensed midwives (0.9%), nurses (0.1%) and not stated (0.1%).", "For mothers aged **40 to 44 years** the number of fetal deaths is relatively high (ratio 8.2) because of higher comorbidities, for example diabetes and hypertension. The ratio for all ages is 4.2."]},
    {t: "head", text: "Leading causes at 1 to 4 years, and the prevention lesson", lvl: 1},
    {t: "figure", slot: "m1-f7", label: "Figure No. 7", caption: "Leading causes of death, 1 to 4 years old, 2018.", describes: "Pneumonia leads by a wide margin (1,291), about twice the next bar."},
    {t: "table", title: "Leading causes of death, 1 to 4 years old, 2018", head: ["Cause", "Deaths"], rows: [
      ["**Pneumonia**", "1,291"],
      ["Remainder of diseases of the nervous system", "626"],
      ["**Diarrhea and gastroenteritis** of presumed infectious origin", "596"],
      ["Other arthropod-borne viral fevers and viral haemorrhagic fevers", "344"],
      ["Chronic lower respiratory infections", "333"],
      ["Sepsis", "270"],
      ["All other external causes", "267"],
      ["Malnutrition", "264"],
      ["Remainder of diseases of the respiratory system", "200"],
      ["Remainder of certain infectious and parasitic diseases", "195"]
    ], widths: [76, 24], pad: "tight", align: ["left", "center"], fromFig: "Figure No. 7"},
    {t: "figrow", figs: [
      {slot: "m1-f8", label: "Figure No. 8", caption: "Philippines: demographics, health and infant mortality (UNICEF, 2025).", describes: "Under-five mortality rate 26.5 deaths per 1,000 live births; population 116,786,962."},
      {slot: "m1-f9", label: "Figure No. 9", caption: "Leading causes of death among children: campaign poster.", describes: "Lost to pneumonia, lost to diarrhea. Almost 50 Filipino children die of pneumonia and diarrhea every day."}
    ]},
    {t: "list", items: ["Last year the under-5 mortality in the Philippines was 26.5, near our **Millennium Development Goal**. Education and advocacies are bringing us nearer the target.", "The top two leading causes of death among children under 5 are **pneumonia and diarrhea**. This is why the WHO encourages **pneumococcal conjugate vaccines (PCV)**.", "Vaccines considered a necessity in the first few months of life but usually **not available in health centers** include **Japanese encephalitis** and **rotavirus** vaccines. Rotavirus is given at 6 and 10 weeks."]},
    {t: "head", text: "Developed against developing countries", lvl: 1},
    {t: "prose", text: "In developed countries, non-infectious diseases are the main problem. In developing countries like ours, there are still problems with infections and poor sanitation."},
    {t: "columns", head: ["Developed countries", "Problems in both", "Developing countries"], cols: [
      ["Severe, often previously fatal chronic disorders: malignant disease, cystic fibrosis", "Provision of pediatric and neonatal intensive care, organ transplantation and other specialist services", "Behavioral and emotional disorders: attention deficit hyperactivity disorder, anorexia nervosa", "Neurodevelopmental disorders: language delay, reading difficulties, clumsiness, cerebral palsy", "Excessive consumption: obesity", "Drug and alcohol abuse, smoking, teenage pregnancies"],
      ["Relative socioeconomic disadvantage among the \"have-nots\": lack of money, unemployment, inadequate housing and education", "Lack of family cohesion", "Healthcare: not available, poor quality or inequality of access"],
      ["High mortality rate for children, especially infants", "Infection: respiratory tract, diarrhea, malaria, tuberculosis, HIV", "Malnutrition: marasmus, kwashiorkor, severe iron deficiency anemia", "Poor sanitation, water supply, food hygiene", "Road traffic and other accidents", "Developmental and learning problems of organic pathology: Down syndrome, congenital anomalies", "High birth rate: large number of children requiring health care relative to population"]
    ], caption: "Main child health problems, typed out from Figure No. 10."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does lowering neonatal deaths also pull down the infant and under-five rates? 2. Why does the leading cause of death change from prematurity to pneumonia after the first month? 3. Why are fetal deaths relatively high in mothers aged 40 to 44?", answer: "1. The three rates share the same denominator and the wider windows contain the narrower one. Neonatal deaths make up more than half of first-year deaths, so a fall there shows in all three. 2. Neonatal deaths come from being born too early or too small. Once that window is survived, exposure to infection dominates. 3. Comorbidities such as diabetes and hypertension are more frequent at that age, and they compromise the pregnancy."}
  ]},
  {id: "m1-s5", title: "V. Current Nutrition Situation and Infant Feeding", blocks: [
    {t: "prose", text: "**Malnutrition** is common among Filipino children, and the micronutrient picture is mixed: vitamin A deficiency fell while anemia rose."},
    {t: "table", title: "Nutrition numbers to know", head: ["Problem", "Figure"], rows: [
      ["Underweight for age, 0 to 5 years", "26.2%"],
      ["Short for age, 0 to 5 years", "27.9% (8,000 kids malnourished in Pampanga, 2014)"],
      ["**Vitamin A deficiency**", "Prevalence decreased from 40.1% in 2003 to 15.2% in 2008"],
      ["**Anemia**", "Prevalence increased; highest among 6 months to less than 1 year old (55.7%)"]
    ], widths: [42, 58], pad: "snug"},
    {t: "list", items: ["**Physiologic anemia of infants** (5 to 24 months): give iron supplementation for 2 to 3 months, as per the Philippine Pediatric Society's Anticipatory Care Guidelines."]},
    {t: "note", label: "AI suggests", text: "The trans dates **physiologic anemia** at 5 to 24 months. In standard pediatric teaching the physiologic nadir of hemoglobin in term infants comes at about 2 to 3 months, while 5 to 24 months is the window of iron deficiency anemia, which is the one that iron supplementation treats. Keep the trans figure for the lecture and the distinction for the wards."},
    {t: "checks", title: "Diagnostic criteria for severe acute malnutrition (6 months to 5 years old)", items: [
      {t: "Weight for length"},
      {t: "Mid-upper arm circumference"},
      {t: "Presence of edema"}
    ], tone: "accent"},
    {t: "prose", text: "These three criteria for **severe acute malnutrition** are from the old transes, which write the second one as \"middle arm circumference\". {OT}"},
    {t: "figrow", figs: [
      {slot: "m1-f11", label: "Figure No. 11", caption: "Signs and symptoms of vitamin A deficiency.", describes: "Go around the ring: dry skin, dry eyes, night blindness, infertility and trouble conceiving, poor wound healing, acne and breakouts, delayed growth, throat and chest infections."},
      {slot: "m1-f12", label: "Figure No. 12", caption: "Symptoms that suggest iron deficiency anemia (IDA).", describes: "Four signs: pallor, lethargy, irritability, poor feeding."}
    ]},
    {t: "table", title: "Vitamin A deficiency against iron deficiency anemia", head: ["Feature", "Vitamin A deficiency", "Iron deficiency anemia"], rows: [
      ["Hallmark signs (key)", "Dry eyes, **night blindness**, dry skin", "**Pallor**, lethargy, irritability, poor feeding"],
      ["Other signs", "Throat and chest infections, delayed growth, poor wound healing, acne and breakouts, infertility and trouble conceiving", "None listed in the figure"],
      ["Trend in the trans", "Decreased", "Increased"]
    ]},
    {t: "head", text: "Feeding and language", lvl: 1},
    {t: "prose", text: "An increasing trend was noticed during the pandemic: children with poor language development, children with expressive language delays, and children with autism. Feeding of the baby and language development are interconnected, because the muscles for mastication are the same muscles used for phonation and speech."},
    {t: "figure", slot: "m1-f13", label: "Figure No. 13", caption: "Infant feeding: \"Closing the word gap, feeding your baby a good language diet\".", describes: "The mother faces and talks to the infant. The message pairs feeding time with talking time."},
    {t: "head", text: "WHO order of infant feeding", lvl: 1},
    {t: "prose", text: "For a child, the most important thing is to have breast milk from the mother. The WHO ranks the choices."},
    {t: "flow", title: "WHO guidelines to optimal infant feeding, best first", nodes: [
      {t: "Breastfeeding directly", sub: "At the mother's breast"},
      {t: "Expressed breast milk", sub: "From the mother"},
      {t: "Expressed breast milk", sub: "From a donor"},
      {t: "Artificial infant milk", sub: "Formula milk, last choice"}
    ], fromFig: "Figure No. 14"},
    {t: "head", text: "What formula feeding costs the country", lvl: 1},
    {t: "figure", slot: "m1-f15", label: "Figure No. 15", caption: "Annual cost of infant formula feeding in the Philippines.", describes: "The four steps add up to roughly the 994 million US dollars printed at the top of the slide; almost all of it is the milk itself."},
    {t: "table", title: "Annual cost of formula feeding", head: ["Item", "Cost (US dollars)"], rows: [
      ["Spent by Filipinos to formula feed their babies", "922 million"],
      ["Funeral cost of 16,000 child deaths", "11,000"],
      ["Outpatient treatment for acute respiratory infections", "1.2 million"],
      ["Hospitalization costs for formula-fed infants", "557,000"]
    ], widths: [66, 34], pad: "snug", fromFig: "Figure No. 15"},
    {t: "list", items: ["Mothers from low economic status are often the ones who insist on feeding their babies formula milk.", "A Filipino family spends approximately ₱8,000 to ₱10,000 per month on infant formula.", "Physicians must therefore strengthen the family's belief that breastfeeding is still the best for their babies."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why can a feeding problem show up later as a speech problem? 2. Why is formula especially harmful for a poor family? 3. Why is donor milk ranked above formula?", answer: "1. The muscles used in mastication are the same muscles used for phonation and speech. Poor feeding practice means those muscles are less trained. 2. It takes ₱8,000 to ₱10,000 a month from the budget, and formula-fed infants also incur costs for respiratory infections and hospitalization. 3. It is still human breast milk, only from another mother. Artificial milk is the last choice in the WHO order."}
  ]},
  {id: "m1-s6", title: "VI. Breastfeeding: Interventions, Practice and Barriers", blocks: [
    {t: "figrow", figs: [
      {slot: "m1-f16", label: "Figure No. 16", caption: "UNICEF breastfeeding posters.", describes: "Left: the baby knows when milk is needed, keep tummy against tummy, let the baby suck as long as wanted; the more you breastfeed, the more milk you have. Right: breast milk is the first and only food, breastfeed within the first hour after birth."},
      {slot: "m1-f17", label: "Figure No. 17", caption: "Breastfeeding at Dr. Jose Fabella Memorial Hospital.", describes: "Mothers breastfeed together in a shared ward, the rooming-in idea in practice."}
    ]},
    {t: "list", items: ["Dr. Jose Fabella Memorial Hospital is known as the **National Maternity Hospital**.", "It also has a Lactation Clinic for addressing breastfeeding problems and a **Milk Bank**."]},
    {t: "head", text: "Prenatal and immediate postpartum care", lvl: 1},
    {t: "list", items: ["**Antenatal counseling**: breastfeeding advocates actively counsel mothers during pregnancy to prepare them for breastfeeding before delivery.", "**Rooming-in**: immediately after birth the baby is kept in the same room as the mother instead of being sent to the nursery. This encourages immediate bonding and early breastfeeding initiation.", "**Healthcare role**: regardless of a doctor's gender, all medical professionals should strongly advocate for breastfeeding due to its massive health benefits. Ultimately, breastfeeding saves lives."]},
    {t: "head", text: "Key actions and positions", lvl: 1},
    {t: "list", items: ["**Latching**: the specific action of the baby attaching to the breast to feed.", "**Skin-to-skin contact** (stomach to stomach): the advised positioning immediately after birth."]},
    {t: "checks", title: "Benefits of skin-to-skin contact", items: [
      {t: "Immune system", sub: "Stimulates and improves the immune system of both mother and baby"},
      {t: "Infant development", sub: "Promotes increased weight gain in newborns"},
      {t: "Clinical outcomes", sub: "Shorter hospital stays and a much higher rate of breastfeeding success"}
    ], tone: "accent"},
    {t: "head", text: "Kangaroo Mother Care", lvl: 1},
    {t: "prose", text: "**Kangaroo Mother Care (KMC)** is the specialized medical counterpart of standard skin-to-skin contact, designed for **Small for Gestational Age (SGA)** infants (for example newborns weighing 2.5 kg or less) or **premature babies**."},
    {t: "list", items: ["**KMC centers** are a mandated room in all hospitals dedicated to premature infants and their mothers. Healthcare providers there teach mothers how to feed, as premature infants often have an **underdeveloped sucking reflex**.", "**Inclusivity**: KMC and skin-to-skin contact are not strictly for mothers. Fathers and other close relatives can perform it, with the exact same physiological benefits for the baby."]},
    {t: "figure", slot: "m1-f18", label: "Figure No. 18", caption: "Effects of breastfeeding (skipped in the lecture): a model of forces acting on infant feeding.", describes: "Read top to bottom, cultural to proximal factors. Benefits and supports push toward breastfeeding while constraints and maternal burden push against it, along a timeline of exclusive breastfeeding, supplementation, then weaning or severance."},
    {t: "head", text: "Why Filipino mothers stop breastfeeding", lvl: 1},
    {t: "table", title: "Table No. 1 · Main reason of mothers why breastfeeding was stopped, Philippines, 2008", head: ["Reason", "Percent (%)"], rows: [
      ["**Inadequate milk flow**", "34.5"],
      ["**Working outside home or too busy**", "25.5"],
      ["Another pregnancy", "9.1"],
      ["Child refused", "7.8"],
      ["Mother ill, weak or underwent surgery", "7.6"],
      ["Cracked nipple or breast infection", "5.4"],
      ["Others", "2.9"],
      ["Child old enough for weaning", "2.8"],
      ["Child ill or weak", "2.5"],
      ["Child abandoned or separated from mother", "1.5"],
      ["As advised by health personnel, relatives or friends", "0.5"],
      ["Child not gaining weight", "0.1"]
    ], widths: [74, 26], pad: "tight", align: ["left", "center"], foot: ["Updated results for this year have the same data."]},
    {t: "head", text: "What Doc tells the anxious mother", lvl: 1},
    {t: "flow", title: "Milk supply in the first days", nodes: [
      {t: "First 48 hours", sub: "Usually no true milk flow; the newborn lives on its glycogen reserve"},
      {t: "Baby suckles anyway", sub: "Sucking is the primary stimulus for milk production and the let-down reflex"},
      {t: "Day 3 checkup", sub: "Two weeks is too long to wait for the first postpartum visit"},
      {t: "Day 3 to Day 5", sub: "Actual milk production and noticeable flow begin"}
    ], style: "vertical"},
    {t: "list", items: ["Usually there is no true milk flow during the first 48 hours of life. Actual milk production and noticeable flow typically begin between **Day 3 and Day 5** postpartum.", "~~Glycogen~~ serves as the baby's \"advanced food supply\" upon birth: an immediate energy reserve, so the newborn does not starve while waiting for the mother's milk to come in.", "Even if milk is not flowing yet, the baby must suckle. The **physical act of sucking** is the primary stimulus that triggers milk production and the ~~let-down reflex~~.", "If a mother immediately uses formula out of anxiety or lack of milk flow, reassure her that she can still **transition back to breastfeeding**. Do not discourage her; guide and support her on how to initiate breastfeeding correctly and stimulate production.", "Waiting two weeks for the first postpartum checkup is too long. Schedule follow-up much earlier, for example around Day 3 after birth, because mothers face a steep learning curve and have many urgent inquiries.", "**Pacifiers** are not allowed in the early stages, and long-term use is discouraged altogether, to prevent **nipple confusion** and structural issues."]},
    {t: "note", label: "AI suggests", text: "The trans names this carbohydrate \"glycogenin\". Glycogenin is the primer protein that starts glycogen synthesis; the stored carbohydrate that feeds the newborn is ~~glycogen~~."},
    {t: "head", text: "If supplemental feeding is necessary", lvl: 2},
    {t: "list", items: ["**Cup feeding** is the highly recommended method.", "If the ideal situation is not possible, such as when the mother is ill and anxious guardians (like grandmothers) are afraid to cup-feed, a **peristaltic bottle** may be recommended: its nipple closely mimics the natural sucking and tongue movement of breastfeeding."]},
    {t: "head", text: "Handling three common barriers", lvl: 1},
    {t: "table", title: "Barrier and advice {OT}", head: ["Barrier", "Advice", "Reason"], rows: [
      ["**Working outside home or too busy**", "There are other ways to express milk, but avoid pumping during the first eight days of life", "Pumping too early may place unnecessary pressure on the lactiferous ducts"],
      ["**Another pregnancy**", "The Philippine Obstetrical and Gynecological Society (POGS) suggests continuing breastfeeding", "The lecturer noted little can be done if the ducts are contracted"],
      ["**Cracked nipples or breast infection**", "Teach the techniques for a proper latch", "It usually indicates poor latch: the baby is latched only on the nipple instead of the **areola**"]
    ], noFolders: true, widths: [26, 38, 36], pad: "snug", minW: 560},
    {t: "note", label: "Source note", text: "The trans puts a question mark after \"eight days\", so the exact number of days to avoid **pumping** is uncertain in the notes."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why should a newborn suckle even when no milk comes out? 2. Why does a term newborn not starve in the first 48 hours without milk? 3. Why do cracked nipples point to the latch and not to the milk? 4. Why do premature infants need a special center for feeding?", answer: "1. Sucking is the main stimulus for milk production and the let-down reflex. Without the stimulus, supply does not build, and the mother concludes that her milk is inadequate. 2. It draws on glycogen stored before birth as an immediate energy reserve until milk flows on Day 3 to Day 5. 3. The baby is sucking on the nipple alone instead of the areola, which traumatizes the skin. Correcting the latch treats the cause. 4. Their sucking reflex is often underdeveloped, so mothers must be taught how to feed them while keeping skin-to-skin contact."}
  ]},
  {id: "m1-s7", title: "VII. Early Child Health Programs in the Philippines", blocks: [
    {t: "head", text: "Unang Yakap (First Embrace)", lvl: 1},
    {t: "figtext", fig: {slot: "m1-f19", label: "Figure No. 19", caption: "Unang Yakap: the newborn lies on the mother's chest right after birth.", describes: "Note the direct skin contact and the bonnet that keeps the head warm."}, head: "Essential newborn care", paras: ["**Unang Yakap** (\"First Embrace\") is a video with the step-by-step **essential newborn care** protocol developed by the Department of Health. {OT}", "It is a program with the OB-Gyne, pediatrician and nurses, emphasizing early sucking and cord care. It adapts international evidence-based standards set by the World Health Organization. {OT}", "It directly addresses the Millennium Development Goal of reducing child mortality. {OT}"]},
    {t: "list", items: ["The Philippines is among **42 countries** that account for 90% of deaths among children below 5 years of age globally. {OT}", "Studies have shown that **70% of newborn deaths** may be averted during labor, delivery and postpartum. {OT}"]},
    {t: "head", text: "10 Kumainments (National Nutrition Council)", lvl: 1},
    {t: "figure", slot: "m1-f20", label: "Figure No. 20", caption: "The 10 Kumainments of the National Nutrition Council.", describes: "Ten numbered commandments on eating well, in Filipino. The English version is listed below."},
    {t: "list", items: ["Eat a variety of food.", "Breastfeed the baby during the first 6 months after birth; afterwards, complementary foods may be given as well.", "Eat fruits and vegetables every day.", "Eat fish, meat and other protein-rich food.", "Drink milk and eat calcium-rich food.", "Ensure clean and safe food and water.", "Use iodized salt.", "Limit salty, fatty and sweet foods.", "Maintain the appropriate body weight.", "Be active. Avoid alcohol. Do not smoke."], ord: true},
    {t: "head", text: "Immunization programs", lvl: 1},
    {t: "prose", text: "The **Expanded Program of Immunization (EPI)** covers BCG, DPT, OPV, hepatitis B, measles, rotavirus and Hib. The DOH poster in Figure No. 21 gives the schedule for children 1 year and below."},
    {t: "table", title: "DOH schedule for children 1 year and below", head: ["Vaccine", "Disease prevented", "Birth", "1½ mo", "2½ mo", "3½ mo", "9 mo", "1 yr"], rows: [
      ["**BCG**", "Tuberculosis", "Yes", "", "", "", "", ""],
      ["**Hepatitis B**", "Hepatitis B", "Yes", "", "", "", "", ""],
      ["**Pentavalent** (DPT-HepB-Hib)", "Diphtheria, tetanus, hepatitis B, pertussis, pneumonia, meningitis", "", "Yes", "Yes", "Yes", "", ""],
      ["**Oral polio** (OPV)", "Polio", "", "Yes", "Yes", "Yes", "", ""],
      ["**Inactivated polio** (IPV)", "Polio", "", "", "", "Yes", "", ""],
      ["**Pneumococcal conjugate** (PCV)", "Pneumonia, meningitis", "", "Yes", "Yes", "Yes", "", ""],
      ["**Measles, mumps, rubella** (MMR)", "Measles, mumps, German measles", "", "", "", "", "Yes", "Yes"]
    ], widths: [22, 26, 8, 9, 9, 9, 8, 9], pad: "tight", minW: 720, align: ["left", "left", "center", "center", "center", "center", "center", "center"], fromFig: "Figure No. 21", caption: "Two at birth, three-dose series at 1½, 2½ and 3½ months, MMR at 9 months and 1 year."},
    {t: "note", label: "According to Doc", text: "Must know as pediatricians and 2nd years: the vaccines given in the health centers, their timing, doses and boosters, and which are recommended but not available in the health centers."},
    {t: "list", items: ["The government typically launches advocacy campaigns, especially during outbreaks such as measles or polio. {OT}", "The **2019 measles outbreak** began in early 2019 and was officially declared in February 2019 in select administrative regions in Luzon and Visayas, including Metro Manila. {OT}", "In health centers the measles vaccine is given at **9 months**, but the pure measles vaccine can be given as early as **6 months**. {OT}"]},
    {t: "figure", slot: "m1-f22", label: "Figure No. 22", caption: "Sabayang Patak Kontra Polio campaign poster.", describes: "Round 0 ran October 14 to 27, 2019 in Davao City, Davao del Sur, Lanao del Sur and Marawi City; round 1 (November 25 to December 7, 2019) and round 2 (January 6 to 18, 2020) were Mindanao wide. All children below 5 years were covered regardless of previous doses."},
    {t: "case", label: "Question", prompt: "What is the rationale for administering polio vaccine drops from the health center during an epidemic?", answer: "Because the circulating poliovirus during an epidemic is the wild-type virus.", rationale: "This is the lecturer's answer. The drops protect the child against the virus that is circulating in the community at that time."},
    {t: "note", label: "AI suggests", text: "The 2019 to 2020 Philippine polio outbreak behind the Sabayang Patak campaign was reported by the WHO as vaccine-derived poliovirus rather than wild-type. Oral drops are used in an epidemic mainly because they build gut immunity and stop spread. For the exam, keep the lecturer's answer: the circulating **poliovirus** is the wild-type virus."},
    {t: "head", text: "Oral rehydration solution for diarrheas", lvl: 1},
    {t: "flow", title: "Homemade ORESOL", nodes: [
      {t: "1 liter", sub: "Clean drinking or boiled water"},
      {t: "4 to 5 teaspoons", sub: "Sugar"},
      {t: "1/2 teaspoon", sub: "Salt"}
    ], style: "pills"},
    {t: "figure", slot: "m1-f23", label: "Figure No. 23", caption: "Homemade ORESOL, how to mix it correctly.", describes: "One liter of clean water, plus four to five teaspoons of sugar, plus half a teaspoon of salt."},
    {t: "prose", text: "**ORESOL** or oral rehydration solution (ORS) is given for diarrhea. The recipe above is from the old transes. {OT}"},
    {t: "head", text: "Mother-Baby Friendly Hospital Initiative", lvl: 1},
    {t: "prose", text: "All **PhilHealth-accredited hospitals are mother-baby friendly**. {OT} Breastfeeding promotion through the initiative is also an intervention for babies who have diarrhea, whose mothers are encouraged to breastfeed."},
    {t: "head", text: "Control of Acute Respiratory Infections (CARI)", lvl: 1},
    {t: "prose", text: "**CARI** is the national program for controlling acute respiratory infections. {OT} The assessment is by looking and listening, without laboratory tests."},
    {t: "checks", title: "Look and listen for ARI", items: [
      {t: "Count the breaths in one minute"},
      {t: "Look for chest indrawing"},
      {t: "Look and listen for stridor"},
      {t: "Look and listen for wheeze"},
      {t: "See if the child is abnormally sleepy or difficult to wake"},
      {t: "Feel for fever or low body temperature"},
      {t: "Look for severe malnutrition"}
    ], tone: "danger", fromFig: "Figure No. 24"},
    {t: "head", text: "Micronutrient awareness", lvl: 1},
    {t: "prose", text: "Deficiencies of iodine, iron, vitamin A, zinc and folate are rampant in the Philippines, and these are given as supplementation. {OT} **Folic acid** is used to prevent **neural tube defects**. **Zinc** boosts the immune system."},
    {t: "figure", slot: "m1-f25", label: "Figure No. 25", caption: "DOH micronutrient awareness banner on iodized salt.", describes: "The slogan: \"Goiter sugpuin, isip patalinuhin, iodized salt gamitin\" (stop goiter, sharpen the mind, use iodized salt)."},
    {t: "head", text: "Expanded Newborn Screening", lvl: 1},
    {t: "prose", text: "The **Expanded Newborn Screening (NBS) Program** includes **28 disorders**, up from the 6 disorders of the basic panel."},
    {t: "columns", head: ["Basic panel (6)", "Added in the expanded panel (28 in all)"], cols: [
      ["Congenital hypothyroidism (CH)", "Congenital adrenal hyperplasia (CAH)", "Galactosemia (GAL)", "G6PD deficiency (G6PDD)", "Phenylketonuria (PKU)", "Maple syrup urine disease (MSUD)"],
      ["Cystic fibrosis", "Biotinidase disease", "Organic acid disorders", "Fatty acid oxidation disorders", "Amino acid disorders", "Urea cycle disorder", "Hemoglobin disorders"]
    ], caption: "Typed out from Figure No. 26."},
    {t: "head", text: "Hearing screening at birth", lvl: 1},
    {t: "prose", text: "**Hearing screening** is included in the **PhilHealth Newborn Package** (newborn screening, first dose of hepatitis B vaccine, ECG) if the mother is a member. {OT}"},
    {t: "head", text: "COVID-19 in children registry", lvl: 1},
    {t: "prose", text: "**SALVACION** stands for Surveillance and Analysis of COVID-19 in Children Nationwide. It is named after **Dr. Salvacion Rodriguez Gatchalian**, among the first doctors who died while serving during the COVID pandemic. {OT}"},
    {t: "figrow", figs: [
      {slot: "m1-f27", label: "Figure No. 27", caption: "SALVACION case bulletin 1, April 30, 2021.", describes: "559 reported cases, July 3, 2020 to April 3, 2021. Look at the age bars (1 to 5 years is the largest group) and at the outcome pie (81.4% recovered)."},
      {slot: "m1-f28", label: "Figure No. 28", caption: "SALVACION case bulletin 2, June 30, 2021.", describes: "Clinical manifestations: 79.4% symptomatic, fever first at 49.3%, then cough at 38%. The laboratory grid shows inflammatory markers rising with severity."}
    ]},
    {t: "table", title: "SALVACION bulletins in numbers", head: ["Item", "Finding"], rows: [
      ["Outcome", "Recovered 81.4%, died 7.7%, unknown 10.9%"],
      ["Sex", "Male 56.2%, female 43.5%, unspecified 0.3%"],
      ["Setting", "Hospitalized 89.6%, outpatient 10.4%"],
      ["Severity", "Asymptomatic 22.2%, mild 40.6%, moderate 23.6%, severe 6.8%, critical 6.8%"],
      ["Top symptoms", "Fever 49.3%, cough 38%, difficulty breathing 24.7%, colds 23.4%, decreased appetite 20.6%, vomiting 16.1%"],
      ["Top comorbidities", "Hematologic or oncologic disease 5.2%, cardiac disease 4.3%, neurologic or developmental disease 3.8%, kidney disease 3.2%"],
      ["Co-infections", "Dengue 2.0%, tuberculosis 2.0%"],
      ["Chest X-ray", "Normal 46.5%, abnormal 53.5%"],
      ["Oxygen", "No oxygen support 72.3%, with support 27.7%"]
    ], widths: [26, 74], pad: "snug", fromFig: "Figure No. 27"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why wait for the cord to stop pulsating before clamping? 2. Why does ORESOL contain sugar as well as salt? 3. Why does the measles schedule of the health center not stop at 9 months? 4. Why screen a normal-looking newborn for metabolic disorders?", answer: "1. Pulsation means blood is still flowing to the baby from the placenta. Clamping too early cuts that supply, which is why the protocol names premature clamping as something to avoid. 2. Glucose is absorbed together with sodium in the intestine and water follows. Salt water alone would not be absorbed as well during diarrhea. 3. The DOH schedule repeats the measles-containing vaccine as MMR at 1 year, so a child who did not respond to the first dose gets a second chance. 4. Disorders such as congenital hypothyroidism or galactosemia look normal at birth but harm the child before signs are obvious. Screening finds them while treatment still prevents damage."},
    {t: "note", label: "AI explains", text: "The mechanisms in the **ORESOL**, second-dose and newborn screening answers above are standard explanations added to the trans facts. They are not from the lecture."}
  ]},
  {id: "m1-s8", title: "VIII. Under-Five Clinic and IMCI", blocks: [
    {t: "head", text: "Under-Five Clinic (UFC)", lvl: 1},
    {t: "prose", text: "The **Under-Five Clinic (UFC)** is designed to meet the major demands for child health in both urban and rural areas of the country. It is a **low-cost comprehensive child care** service with four tasks."},
    {t: "table", title: "What the UFC does", head: ["Task", "Contents"], rows: [
      ["**Treatment of common childhood illnesses**", "ARI, diarrheas, malnutrition, micronutrient deficiency"],
      ["**Primary prevention**", "Growth surveillance; immunization; promotion of breastfeeding, oral rehydration therapy (ORT) and family planning; environmental sanitation; counselling mothers on health matters, safety, protection of the child's psychosocial environment and how to set priorities for health"],
      ["**Identification of at-risk children**", "Prompt management of recognized problems or disease and its possible complications"],
      ["**Parent-child relations**", "Promotion of the relationship"]
    ], noFolders: true, widths: [34, 66], pad: "roomy"},
    {t: "head", text: "Integrated Management of Childhood Illness (IMCI)", lvl: 1},
    {t: "prose", text: "**IMCI** is one of the **most cost-effective interventions** to ensure child survival recommended by the WHO. It is a more integrated approach to managing sick children."},
    {t: "list", items: ["Integrates management of the most common childhood problems: pneumonia, diarrhea, measles, malaria, dengue hemorrhagic fever (DHF), malnutrition, anemia and ear problems.", "Includes **preventive interventions**.", "Based on **simple clinical signs**, identified as most sensitive and specific in arriving at a clinical diagnosis **without laboratory tests**.", "Guidelines are presented as wall charts in the clinic or as booklets, handy manuals to guide the health workers."]},
    {t: "key", label: "Objectives of IMCI", items: ["Reduce deaths and the frequency and severity of illness and disability.", "Contribute to improved growth and development."]},
    {t: "table", title: "Under-Five Clinic against IMCI", head: ["Feature", "Under-Five Clinic", "IMCI"], rows: [
      ["What it is (key)", "A low-cost **service** for all children under five", "A **case management strategy** for the sick child"],
      ["Focus", "Growth, prevention, common illness, at-risk children, parent-child relations", "Pneumonia, diarrhea, measles, malaria, DHF, malnutrition, anemia, ear problems"],
      ["Tools", "Growth surveillance, immunization, counselling", "Clinical signs on wall charts and booklets, no laboratory tests"]
    ]},
    {t: "note", label: "Links to", text: "PED20 M14 Integrated Management of Childhood Illness (Finals) covers the full charts, color-coded classifications and treatments."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why can IMCI be used by a health worker without a laboratory? 2. Why is IMCI called integrated?", answer: "1. It rests on simple clinical signs chosen because they are the most sensitive and specific for a clinical diagnosis. 2. A sick child often has more than one problem, such as pneumonia with malnutrition. The approach checks all the common killers in one visit and adds prevention."}
  ]},
  {id: "m1-s9", title: "IX. Digital Media, Exercise and Child Development", blocks: [
    {t: "head", text: "Harmful learning", lvl: 1},
    {t: "prose", text: "The American Academy of Pediatrics and the Canadian Society of Pediatrics set limits on screen exposure by age."},
    {t: "table", title: "Screen time by age", head: ["Age", "Limit"], rows: [
      ["0 to 2 years", "No exposure to technology"],
      ["3 to 5 years", "Restricted to 1 hour per day"],
      ["6 to 18 years", "Restricted to 2 hours per day"]
    ], widths: [40, 60], pad: "snug"},
    {t: "note", label: "According to Doc", text: "The general or average limit is 2 hours a day, if asked in the choices. {OT} Children 16 years and below are not recommended to use social media, and parents should supervise children whenever they are using gadgets."},
    {t: "figure", slot: "m1-f29", label: "Figure No. 29", caption: "PPS position statement on social media use in children and adolescents.", describes: "Headline: PPS does not recommend social media use for children aged 16 years and below. If access is allowed it should never be independent: accounts are co-managed by a parent or guardian."},
    {t: "table", title: "Inside the PPS statement", head: ["Part", "Content"], rows: [
      ["Why 16", "Children's brains and emotional regulation are still maturing. Early unsupervised use raises risks to mental health (anxiety, depression, low self-esteem), sleep, social and emotional development, online safety (cyberbullying, predators, exploitation) and exposure to harmful content"],
      ["Roles that protect", "Parents and caregivers guide, set boundaries and co-manage. Schools teach digital literacy. Pediatricians screen, counsel, support and refer early. Government enacts and enforces child protection"],
      ["Pediatricians in action", "Anticipatory guidance at every well-child visit, screening for problematic social media use, evidence-based advice and motivational support, referral to specialists when needed, advocacy"]
    ], noFolders: true, widths: [24, 76], pad: "snug", fromFig: "Figure No. 29"},
    {t: "head", text: "Let's get physical", lvl: 1},
    {t: "list", items: ["**Oxford University** researchers (2014): kids who spend more than 3 hours a day playing computer games have more emotional, behavioral and social problems than those who do not spend as much time.", "**Chaddock-Herman, University of Illinois** (2014): kids who do not exercise will not have the same amount of ~~white matter~~ in the brain, which is important in the development of memory, attention and critical thinking.", "Exercise is important in the development of the ~~hippocampus~~, which is vital for memory."]},
    {t: "figure", slot: "m1-f30", label: "Figure No. 30", caption: "E-learning, more challenging during the pandemic.", describes: "Two children learning through screens. Doc skipped this picture during the discussion."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the PPS draw the line at 16 years? 2. Why does exercise belong in advice about school performance?", answer: "1. The brain and emotional regulation are still maturing, so early unsupervised use exposes a child to anxiety, poor sleep, cyberbullying and harmful content before self-control is developed. 2. Exercise supports white matter and the hippocampus, which serve attention, critical thinking and memory."}
  ]},
  {id: "m1-s10", title: "X. Suicide in the Young and the Role of the Primary Physician", blocks: [
    {t: "prose", text: "There are rising rates of **suicide** among the young. It is a public health issue rather than a mere event."},
    {t: "list", items: ["3rd leading cause of death among adolescents.", "In the Philippines there are 5 deaths per 100,000 (WHO Western Pacific Regional data).", "**Seven Filipinos** commit suicide every day."]},
    {t: "prose", text: "According to Doc, a screening tool called **HEADS** is used to detect possible red flags in adolescents, supposedly every 6 months."},
    {t: "checks", title: "HEADS screening, every 6 months", items: [
      {ic: "H", t: "Home", sub: ""},
      {ic: "E", t: "Education", sub: ""},
      {ic: "A", t: "Abuse, Alcohol", sub: ""},
      {ic: "D", t: "Depression, Drugs", sub: ""},
      {ic: "S", t: "Suicide, Substance, Sexuality", sub: ""}
    ], style: "letters"},
    {t: "prose", text: "Reading HEADS in order: **home**, **education**, **abuse and alcohol**, **depression and drugs**, then **suicide, substance and sexuality**. Doc also mentioned the Adolescent Health Education and Practical Training (ADEPT), a DOH program that teaches how to counsel adolescents."},
    {t: "head", text: "Pediatricians and primary care physicians", lvl: 1},
    {t: "list", items: ["They are the **gateway** in the assessment and treatment of mental health concerns.", "They are the first contact of patients.", "They need awareness and preparedness to detect **subtle signs** of anxiety, depression and mood changes."]},
    {t: "note", label: "Links to", text: "PED20 M5 Adolescent Medicine and M6 Mental Health expand the HEADS interview and the mental health gap."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is suicide called a public health issue rather than an event? 2. Why does HEADS begin with home and end with suicide?", answer: "1. The rates are rising across the young population and it is the 3rd leading cause of death in adolescents, so it needs screening and programs, not only care of one patient. 2. The order moves from the least to the most sensitive topics, which lets rapport build before the hard questions."},
    {t: "note", label: "AI explains", text: "The reason given for the order of the HEADS questions is a standard interview principle, not a line from this trans."}
  ]},
  {id: "m1-s11", title: "XI. Rights of the Child and Community Pediatrics", blocks: [
    {t: "head", text: "The United Nations Convention on the Rights of the Child", lvl: 1},
    {t: "prose", text: "The UN Convention on the Rights of the Child groups children's rights into four."},
    {t: "table", title: "Four groups of rights", head: ["Right", "What it covers"], rows: [
      ["**Survival rights**", "The child's right to life and to the most basic needs: food, shelter, access to healthcare"],
      ["**Developmental rights**", "What is needed to achieve full potential: education, play, freedom of thought, conscience and religion. Those with disabilities receive special services"],
      ["**Protection rights**", "Against all forms of abuse, neglect, exploitation and discrimination"],
      ["**Participation rights**", "To take an active role in their communities and nations"]
    ], noFolders: true, widths: [30, 70], pad: "roomy"},
    {t: "head", text: "Community pediatrics", lvl: 1},
    {t: "prose", text: "**Community pediatrics** is the involvement of the pediatrician in the prevention and solution of child health problems at a community level."},
    {t: "checks", title: "Roles of the pediatrician in the community", items: [
      {t: "An educator"},
      {t: "A consultant"},
      {t: "A coordinator"},
      {t: "A health planner"},
      {t: "A counselor"},
      {t: "A group worker"}
    ], tone: "accent"},
    {t: "checks", title: "The 5-star physician", items: [
      {t: "Care provider"},
      {t: "Decision-maker"},
      {t: "Communicator"},
      {t: "Community leader"},
      {t: "Manager"}
    ], style: "stack", fromFig: "Figure No. 31"},
    {t: "prose", text: "The **5-star physician** (Figure No. 31) is a care provider, decision-maker, communicator, community leader and manager."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is play listed as a right and not as a luxury? 2. Why does access to healthcare fall under survival and not protection?", answer: "1. Play belongs to the developmental rights, because it is one of the things a child needs to reach full potential, next to education. 2. Survival rights cover life and the basic needs that sustain it. Protection rights guard against harm done by others, such as abuse and exploitation."}
  ]},
  {id: "m1-final", title: "XII. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["Neonatal period → birth to 28 days; infancy → birth to 2 years.", "Birth weight triples at 1 year and **quadruples at 2 years**; length rises 50% in the first year.", "Weight at 2 to 12 years → (age x 2) + 8.", "Leading killer → **prematurity in neonates**, **pneumonia after 1 month**.", "True milk flow → Day 3 to Day 5; sucking is the primary stimulus.", "KMC → SGA or premature infants; fathers and relatives may do it too.", "Expanded newborn screening → 28 disorders; basic panel → 6.", "Screens → none at 0 to 2 years, 1 hour at 3 to 5, 2 hours at 6 to 18."]}
  ]}
], summary: ["## I. What Pediatrics Is and the Child's World", "Pediatrics → infants, children and adolescents up to 18 years, 11 months, 29 days", "- Growth, development and full potential as adults", "- The whole of medicine applied to a distinct individual", "Children are not miniature adults", "- History is second hand, from the caregiver", "- Few signs: meningitis may show only fever and seizures", "Rings of influence → child, immediate social environment, local social fabric, national and international environment", "## II. Pediatric Age Groups", "Perinatal → 20th week of gestation to 7 days after birth", "Neonatal → birth to 28 days", "- Very early below 24 hours, early 24 hours to 7 days, late 7 to 28 days", "- 3 kg and 50 cm on average", "Infancy → birth to 2 years", "- Triples at 12 months, quadruples at 24 months", "- 50 to 100 words in the second year", "Preschool → 2 to 5 years", "- 2 kg and 7 to 8 cm a year", "- Bladder and bowel control", "Middle childhood → 6 to 10 years", "- 3 to 3.5 kg and 6 to 7 cm a year", "- Tonsils and adenoids normally large", "Adolescence → 10 to below 19 years", "- Early 10 to 13, middle 14 to 16, late 17 to below 19", "## III. Pediatrics in the Philippines", "Philippine Pediatric Society → 1947, start of modern Philippine pediatrics", "Early giants → Jose Albert, Joaquin Quintos, Luis Guerrero", "Dr. Fe del Mundo → National Scientist, died August 6, 2011 at 99", "American Academy of Pediatrics → 1930", "Canadian Pediatric Society → 1922, the earliest on the list", "## IV. Child Mortality in the Philippines", "Neonatal mortality rate → deaths before 28 days per 1,000 live births", "- 13.3 in 2019", "Infant mortality rate → deaths before 1 year", "- 20.9 in 2020, 17.968 in 2022", "Under-five mortality rate → death before age five", "- 26.22 in 2020", "Top two killers under 5 → pneumonia and diarrhea", "Fetal deaths peak in mothers aged 40 to 44", "- Diabetes and hypertension", "Not usually in health centers → Japanese encephalitis and rotavirus vaccines", "## V. Current Nutrition Situation and Infant Feeding", "Underweight 26.2%, short for age 27.9% at 0 to 5 years", "Vitamin A deficiency fell from 40.1% to 15.2%", "Anemia highest at 6 months to less than 1 year → 55.7%", "Severe acute malnutrition → weight for length, arm circumference, edema", "WHO feeding order → own breast, own expressed milk, donor milk, formula", "Mastication muscles are also speech muscles", "## VI. Breastfeeding", "Top reasons for stopping → inadequate milk flow 34.5%, work 25.5%", "No true flow in the first 48 hours", "- Newborn uses glycogen", "First postpartum check → around Day 3, not 2 weeks", "Supplement by cup, avoid pacifiers", "- Nipple confusion", "Cracked nipple → latch on nipple instead of areola", "## VII. Early Child Health Programs", "Unang Yakap → cord clamped after pulsation stops, skin to skin, early breastfeeding", "EPI → BCG and hepatitis B at birth", "- Pentavalent, OPV and PCV at 1½, 2½, 3½ months", "- IPV at 3½ months", "- MMR at 9 months and 1 year", "ORESOL → 1 liter water, 4 to 5 teaspoons sugar, 1/2 teaspoon salt", "Folic acid → prevents neural tube defects", "Basic newborn screening → CH, CAH, GAL, G6PDD, PKU, MSUD", "SALVACION → registry of COVID-19 in children", "## VIII. Under-Five Clinic and IMCI", "UFC → low-cost comprehensive care, urban and rural", "IMCI → simple clinical signs, no laboratory tests", "- Pneumonia, diarrhea, measles, malaria, DHF, malnutrition, anemia, ear problems", "## IX. Digital Media and Exercise", "PPS → no social media at 16 years and below", "More than 3 hours of games a day → more emotional, behavioral and social problems", "Exercise → white matter and hippocampus", "## X. Suicide and Primary Care", "Suicide → 3rd leading cause of death in adolescents", "- 5 per 100,000 in the Philippines, 7 Filipinos a day", "HEADS → every 6 months", "ADEPT → DOH program that teaches adolescent counselling", "## XI. Rights and Community Pediatrics", "Rights → survival, developmental, protection, participation", "5-star physician → care provider, decision-maker, communicator, community leader, manager", "## Commonly confused", "Neonatal vs infant mortality rate → before 28 days vs before 1 year", "Skin-to-skin contact vs KMC → any newborn vs SGA or premature infant", "Survival vs protection rights → basic needs vs freedom from abuse", "Tripled vs quadrupled weight → 12 months vs 24 months", "Pure measles vaccine vs MMR schedule → as early as 6 months vs 9 months and 1 year"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "Up to what age does a pediatric patient range, as stated in the lecture?", lvl: 1, opts: ["18 years, 11 months, 29 days", "12 years, 11 months, 29 days", "21 years, 11 months, 29 days", "15 years, 11 months, 29 days"], a: 0, r: "Pediatrics covers neonates up to 18 years, 11 months and 29 days old. The developmental stage matters more than the exact cutoff. (Sec. I)", w: ["", "This stops in early adolescence, which pediatrics still covers.", "WHO late adolescence may extend to 21 years, but it is not the usual pediatric limit.", "Middle adolescence is still within pediatrics."]},
    {q: "Why is the history in an infant considered second hand?", lvl: 2, opts: ["The previous chart usually supplies the details", "The infant reports it only through written forms", "The nurse repeats it to the attending physician", "The caregiver, not the patient, reports it"], a: 3, r: "Presenting features come from the **caregiver**, so the clinician must choose whom to ask and what to ask. (Sec. I)", w: ["Old records help but are not the source meant by second hand history.", "An infant cannot report symptoms in any form.", "Relay between staff is not the reason; the informant is the caregiver.", ""]},
    {q: "Which factor belongs to the immediate social environment in the child's world diagram?", lvl: 1, opts: ["Gross national product", "Health service delivery", "Family structure", "National legal framework"], a: 2, r: "**Family structure**, siblings, pets, housing and religion sit in the immediate social environment. (Sec. I)", w: ["This belongs to the national and international environment.", "This belongs to the local social fabric.", "", "This belongs to the outermost ring."]},
    {q: "The perinatal period extends from the 20th week of gestation up to when?", lvl: 1, opts: ["28 days after birth", "24 hours after birth", "7 days after birth", "The moment of delivery"], a: 2, r: "The **perinatal period** ends at the first seven days after birth. (Sec. II)", w: ["This is the end of the neonatal period.", "This is the end of the very early neonatal period.", "", "The period continues past delivery."]},
    {q: "A 10-day-old baby falls in which neonatal subdivision?", lvl: 1, opts: ["Late neonatal", "Early neonatal", "Very early neonatal", "Perinatal only"], a: 0, r: "**Late neonatal** covers 7 to 28 days. (Sec. II)", w: ["", "This is 24 hours to 7 days.", "This is below 24 hours.", "The perinatal period ended at day 7."]},
    {q: "By how much does body length increase in the first year?", lvl: 1, opts: ["100% of birth length", "25% of birth length", "10% of birth length", "50% of birth length"], a: 3, r: "Length rises from 50 cm to about 75 cm, an increase of 50%. (Sec. II)", w: ["Doubling would give 100 cm, which is not reached in the first year.", "This would give only 62.5 cm.", "This would give only 55 cm.", ""]},
    {q: "Why does a toddler's appetite decrease in the second year?", lvl: 2, opts: ["Lymphoid tissue enlarges and blocks swallowing", "Deciduous teeth start to fall off by then", "Growth reaches its fastest rate at that age", "Interest shifts to play as growth slows"], a: 3, r: "**Growth slows down** and there is more interest in play, so appetite decreases. (Sec. II)", w: ["Tonsillar enlargement is usual at 4 to 7 years and is not the cause here.", "Shedding starts in middle childhood.", "Growth is fastest in the first year, not the second.", ""]},
    {q: "Which event is expected in the preschool years?", lvl: 1, opts: ["Shedding of deciduous teeth", "Tripling of the birth weight", "Bladder and bowel control", "Onset of delayed sleep latency"], a: 2, r: "**Bladder and bowel control** are achieved at 2 to 5 years, later in males for bladder control. (Sec. II)", w: ["This starts in middle childhood.", "This is reached at 12 months.", "", "This is described in adolescence."]},
    {q: "Why are large tonsils in a well 7-year-old usually not alarming?", lvl: 2, opts: ["Lymphoid tissue is normally hypertrophied", "Tonsils have not yet appeared at that age", "Enlarged tonsils protect against rheumatic heart disease", "Tonsillitis is rare between 6 and 10 years"], a: 0, r: "**Lymphoid tissues are normally hypertrophied** in middle childhood. (Sec. II)", w: ["", "Tonsils are absent only below 2 years.", "No such protection is stated; rheumatic heart disease may be seen at this age.", "Tonsillitis is common in this age group."]},
    {q: "In what year was the Philippine Pediatric Society founded?", lvl: 1, opts: ["1947", "1922", "1930", "1963"], a: 0, r: "The **PPS** was born in 1947, the start of modern Philippine pediatrics. (Sec. III)", w: ["", "This is the Canadian Pediatric Society.", "This is the American Academy of Pediatrics.", "This is the Indian Academy of Pediatrics."]},
    {q: "Pediatrics in the Philippines began as a section of which department?", lvl: 1, opts: ["Obstetrics and Gynecology", "Preventive and Family Medicine", "Internal Medicine", "General Surgery"], a: 2, r: "It started as a section of **Internal Medicine** in the 1930s and 1940s. (Sec. III)", w: ["The OB works with pediatrics in Unang Yakap, but pediatrics did not start there.", "Not the parent department named in the trans.", "", "Pediatric surgery is a later subspecialty."]},
    {q: "Which name is NOT listed among the giants of early Philippine pediatrics?", lvl: 1, opts: ["Jose Albert", "Salvacion Gatchalian", "Joaquin Quintos", "Luis Guerrero"], a: 1, r: "**Dr. Salvacion Rodriguez Gatchalian** is the namesake of the COVID registry, not an early giant. (Sec. III)", w: ["He is one of the three giants.", "", "He is one of the three giants.", "He is one of the three giants."]},
    {q: "Neonatal mortality rate counts deaths before what age?", lvl: 1, opts: ["7 days", "28 days", "1 year", "5 years"], a: 1, r: "**Neonatal mortality rate** is deaths before 28 days per 1,000 live births. (Sec. IV)", w: ["This is the end of the perinatal window.", "", "This defines infant mortality rate.", "This defines the under-five mortality rate."]},
    {q: "What is the leading cause of death among neonates?", lvl: 1, opts: ["Pneumonia", "Diarrhea", "Neonatal tetanus", "Prematurity"], a: 3, r: "**Prematurity** leads in neonates, with 15% of all under-five deaths in the 2016 chart. (Sec. IV)", w: ["This leads after the first month.", "This is second among older under-fives.", "Only 1% in the 2016 chart.", ""]},
    {q: "Why did the lecturer link the falling mortality rates to the Small Baby Advocacy?", lvl: 2, opts: ["It provides formula milk to low-income families", "It replaces midwives with physicians at birth", "It captures and educates high-risk mothers", "It funds pneumococcal vaccines for schoolchildren"], a: 2, r: "The **Small Baby Advocacy** reaches high-risk groups, the mothers, and so lowers neonatal deaths. (Sec. IV)", w: ["Formula is discouraged, not provided.", "Attendance data are separate from this advocacy.", "", "PCV is a WHO recommendation for the pneumonia burden."]},
    {q: "Mothers of which age have the highest fetal death ratio in the chart?", lvl: 1, opts: ["15 to 19 years", "40 to 44 years", "45 to 49 years", "Under 15 years"], a: 1, r: "The ratio peaks at 8.2 in mothers aged **40 to 44 years**, linked to diabetes and hypertension. (Sec. IV)", w: ["This is the lowest bar at 3.1.", "", "This group has 6.3.", "This group has 4.3."]},
    {q: "Which vaccine is considered a necessity but usually not available in health centers?", lvl: 1, opts: ["BCG for tuberculosis", "Japanese encephalitis", "Pentavalent (DPT-HepB-Hib)", "Oral polio vaccine"], a: 1, r: "**Japanese encephalitis** and rotavirus vaccines are usually not available in health centers. (Sec. IV)", w: ["Given at birth in the DOH schedule.", "", "Given at 1½, 2½ and 3½ months.", "Given at 1½, 2½ and 3½ months."]},
    {q: "In which age group is anemia most prevalent?", lvl: 1, opts: ["6 months to below 1 year", "Birth to below 28 days", "24 months to 5 years", "6 to 10 years"], a: 0, r: "Prevalence is highest, 55.7%, at 6 months to less than 1 year. (Sec. V)", w: ["", "Not the peak group in the trans.", "Not the peak group in the trans.", "Not the peak group in the trans."]},
    {q: "Which is a diagnostic criterion for severe acute malnutrition?", lvl: 1, opts: ["Night blindness", "Serum ferritin", "Presence of edema", "Height for age"], a: 2, r: "Criteria are weight for length, arm circumference and edema. (Sec. V)", w: ["This is a sign of vitamin A deficiency.", "Not among the three criteria.", "", "This detects short stature for age, not acute malnutrition."]},
    {q: "How are feeding and language development connected?", lvl: 2, opts: ["They both depend on night vision", "They train the same muscles", "They both start on day three of life", "They share one hormonal trigger"], a: 1, r: "The muscles of mastication are also used for phonation and speech. (Sec. V)", w: ["Vision is not the link described.", "", "Milk flow starts then, language does not.", "No hormone is described as the link."]},
    {q: "Per the WHO order, what is the next best option when direct breastfeeding is not possible?", lvl: 1, opts: ["Expressed breast milk from a donor", "Expressed milk from the mother", "Artificial infant milk by cup feeding", "Homemade ORESOL between feedings"], a: 1, r: "The order is own breast, expressed milk from the mother, donor milk, then formula. (Sec. V)", w: ["This is third in the order.", "", "Formula is last in the order.", "ORESOL treats dehydration and is not infant milk."]},
    {q: "When does noticeable milk flow typically begin?", lvl: 1, opts: ["Within the first hour", "Day 1 to Day 2", "Day 10 to Day 14", "Day 3 to Day 5"], a: 3, r: "Actual production and flow begin on **Day 3 to Day 5** postpartum. (Sec. VI)", w: ["Suckling starts here, but true flow does not.", "There is usually no true flow in the first 48 hours.", "This is far later than expected.", ""]},
    {q: "Which event is the primary stimulus for milk production?", lvl: 2, opts: ["Early breast pumping", "A high-calorie diet", "Delivery of the placenta", "The act of sucking"], a: 3, r: "**Sucking** triggers milk production and the let-down reflex, even before milk flows. (Sec. VI)", w: ["Pumping is avoided in the first days.", "Not named as the trigger.", "Breastfeeding is started before this in Unang Yakap.", ""]},
    {q: "What is the most common reason Filipino mothers stop breastfeeding?", lvl: 1, opts: ["Working outside the home", "Inadequate milk flow", "Another pregnancy", "Cracked nipple or infection"], a: 1, r: "**Inadequate milk flow** leads at 34.5%. (Sec. VI)", w: ["Second at 25.5%.", "", "Third at 9.1%.", "Only 5.4%."]},
    {q: "Why are pacifiers discouraged in the early stages?", lvl: 2, opts: ["They exhaust glycogen stores", "They cause nipple confusion", "They compress the lactiferous ducts", "They transmit iron deficiency"], a: 1, r: "Pacifiers lead to **nipple confusion** and structural issues. (Sec. VI)", w: ["Glycogen use does not depend on pacifiers.", "", "That is the concern with early pumping.", "A deficiency is not transmitted."]},
    {q: "Kangaroo Mother Care was designed for which infants?", lvl: 1, opts: ["Term infants above 3 kg", "Infants on formula feeding", "Toddlers with malnutrition", "SGA or premature infants"], a: 3, r: "**KMC** is for small for gestational age (2.5 kg or less) or premature infants. (Sec. VI)", w: ["They receive standard skin-to-skin contact.", "Feeding type does not define KMC.", "KMC is a newborn intervention.", ""]},
    {q: "Which hospital is known as the National Maternity Hospital?", lvl: 1, opts: ["Philippine Children's Medical Center in Quezon City", "Dr. Fe del Mundo Medical Center", "Philippine General Hospital", "Dr. Jose Fabella Memorial Hospital"], a: 3, r: "**Dr. Jose Fabella Memorial Hospital** also runs a Lactation Clinic and a Milk Bank. (Sec. VI)", w: ["Not the hospital named in the trans.", "Named after the National Scientist, not the maternity hospital.", "Not the hospital named in the trans.", ""]},
    {q: "How many disorders are in the Expanded Newborn Screening?", lvl: 1, opts: ["6", "10", "28", "42"], a: 2, r: "The expanded program covers **28 disorders**; the basic panel has 6. (Sec. VII)", w: ["This is the basic panel.", "This is the number of Kumainments.", "", "This is the number of countries with 90% of under-five deaths."]},
    {q: "Which vaccines are given at birth in the DOH schedule?", lvl: 1, opts: ["OPV and IPV", "BCG and hepatitis B", "PCV and pentavalent", "MMR and rotavirus"], a: 1, r: "**BCG** and **hepatitis B** are the two birth vaccines. (Sec. VII)", w: ["OPV starts at 1½ months and IPV is at 3½ months.", "", "Both start at 1½ months.", "MMR is at 9 months; rotavirus at 6 and 10 weeks."]},
    {q: "What is the homemade ORESOL recipe for 1 liter of water?", lvl: 1, opts: ["1/2 tsp sugar, 4 to 5 tsp salt", "8 to 10 tsp sugar, 1 tsp salt", "4 to 5 tsp sugar without any salt", "4 to 5 tsp sugar, 1/2 tsp salt"], a: 3, r: "**ORESOL** at home is 4 to 5 teaspoons of sugar and 1/2 teaspoon of salt per liter. (Sec. VII)", w: ["The amounts are reversed, which would be dangerously salty.", "This doubles both amounts for 1 liter.", "Salt is an essential part of the solution.", ""]},
    {q: "Folic acid supplementation prevents which condition?", lvl: 1, opts: ["Night blindness", "Goiter", "Pallor from anemia", "Neural tube defects"], a: 3, r: "**Folic acid** prevents neural tube defects. (Sec. VII)", w: ["This is due to lack of vitamin A.", "This is due to lack of iodine.", "In the trans this points to iron.", ""]},
    {q: "In Unang Yakap, when should the cord be clamped?", lvl: 2, opts: ["Once the head is delivered", "After it stops pulsating", "After the placenta is out", "Right after the first cry"], a: 1, r: "The cord is not clamped prematurely; wait until it **stops pulsating**. (Sec. VII)", w: ["This is premature.", "", "Breastfeeding is begun before placental delivery; clamping waits only for pulsation.", "Crying does not mark the end of pulsation."]},
    {q: "As early as what age can the pure measles vaccine be given?", lvl: 1, opts: ["6 months", "1½ months", "3½ months", "12 months"], a: 0, r: "Health centers give it at 9 months, but pure measles vaccine may be given at **6 months**. (Sec. VII)", w: ["", "The pentavalent, OPV and PCV series starts here.", "IPV is given here.", "The second MMR of the DOH schedule."]},
    {q: "What allows IMCI to be used without laboratory tests?", lvl: 2, opts: ["Referral of all children to a hospital", "Imaging available in each health center", "Screening results taken at birth", "Sensitive and specific clinical signs"], a: 3, r: "IMCI relies on **simple clinical signs** chosen for sensitivity and specificity. (Sec. VIII)", w: ["IMCI aims at management in the clinic.", "No imaging is required.", "Newborn screening is a separate program.", ""]},
    {q: "Which is an objective of IMCI?", lvl: 1, opts: ["Accredit specialty pediatricians", "Register COVID-19 cases", "Reduce the severity of illness", "Fund infant formula"], a: 2, r: "IMCI aims to reduce deaths, frequency and severity of illness and disability and to improve growth. (Sec. VIII)", w: ["This is a function of the Philippine Pediatric Society.", "This is SALVACION.", "", "Formula is not promoted."]},
    {q: "Which activity is primary prevention in the Under-Five Clinic?", lvl: 1, opts: ["Treatment of diarrhea", "Treatment of ARI", "Growth surveillance", "Management of complications"], a: 2, r: "**Growth surveillance**, immunization and breastfeeding promotion are primary prevention. (Sec. VIII)", w: ["This is treatment of a common illness.", "This is treatment of a common illness.", "", "This belongs to the care of identified at-risk children."]},
    {q: "What is the screen limit for a 4-year-old?", lvl: 1, opts: ["1 hour per day", "No screen at all", "2 hours per day", "3 hours per day"], a: 0, r: "Ages 3 to 5 years are limited to **1 hour per day**. (Sec. IX)", w: ["", "This applies to 0 to 2 years.", "This applies to 6 to 18 years.", "Above 3 hours of games is linked to behavioral problems."]},
    {q: "According to the Illinois study, lack of exercise affects which brain component?", lvl: 2, opts: ["Cerebrospinal fluid", "Meningeal layers", "Brainstem nuclei", "White matter"], a: 3, r: "Children who do not exercise do not have the same amount of ~~white matter~~, needed for memory, attention and critical thinking. (Sec. IX)", w: ["Not part of the study described.", "Not part of the study described.", "Not part of the study described.", ""]},
    {q: "The PPS does not recommend social media for children of what age?", lvl: 1, opts: ["10 years and below", "12 years and below", "18 years and below", "16 years and below"], a: 3, r: "The PPS position is no social media at **16 years and below**. (Sec. IX)", w: ["The cutoff is higher.", "The cutoff is higher.", "The statement stops at 16.", ""]},
    {q: "Suicide ranks as which leading cause of death among adolescents?", lvl: 1, opts: ["First", "Second", "Third", "Fifth"], a: 2, r: "It is the **3rd leading cause** of death among adolescents. (Sec. X)", w: ["Not the rank given.", "Not the rank given.", "", "5 is the rate per 100,000 in the Philippines, not the rank."]},
    {q: "What does the letter E in HEADS stand for?", lvl: 1, opts: ["Education", "Environment", "Emotion", "Exercise"], a: 0, r: "**HEADS**: home, education, abuse and alcohol, depression and drugs, suicide, substance and sexuality. (Sec. X)", w: ["", "Not a HEADS domain.", "Mood is covered under depression.", "Activity is not the E in this version."]},
    {q: "Freedom from exploitation belongs to which group of rights?", lvl: 1, opts: ["Protection", "Survival", "Developmental", "Participation"], a: 0, r: "**Protection rights** guard against abuse, neglect, exploitation and discrimination. (Sec. XI)", w: ["", "Covers life, food, shelter and healthcare.", "Covers education, play and freedom of thought.", "Covers an active role in the community."]},
    {q: "Which is part of the 5-star physician?", lvl: 1, opts: ["Clinical researcher", "Group worker", "Health insurer", "Community leader"], a: 3, r: "The five are care provider, decision-maker, communicator, **community leader** and manager. (Sec. XI)", w: ["Not one of the five.", "This is one of the pediatrician's community roles, not a 5-star item.", "Not one of the five.", ""]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A term baby weighed 3.2 kg at birth. What weight is expected at 12 months?", lvl: 3, opts: ["6.4 kg", "12.8 kg", "9.6 kg", "16.0 kg"], a: 2, r: "Birth weight **triples** at 1 year, so multiply by 3: 3.2 x 3 = 9.6 kg. (Sec. II)", w: ["This is only double the birth weight.", "This is quadruple, expected at 24 months.", "", "This is five times the birth weight."]},
    {q: "A 7-year-old boy is brought for a check-up. Using the formula for 2 to 12 years, what is the expected weight?", lvl: 3, opts: ["14 kg", "22 kg", "15 kg", "30 kg"], a: 1, r: "(7 x 2) + 8 = 22 kg. (Sec. II)", w: ["This omits the constant 8.", "", "This is age plus 8, without doubling.", "This is (7 + 8) x 2, the wrong order."]},
    {q: "A 3-year-old last measured 88 cm a year ago and now measures 89 cm. What should you conclude?", lvl: 4, opts: ["The growth gap explains the finding fully", "Height is not useful until school age", "Height gain is normal for middle childhood", "Height gain is below the expected 7 cm"], a: 3, r: "Preschool height gain is 7 to 8 cm a year, so expected height is at least 95 cm. A 1 cm gain needs work-up. (Sec. II)", w: ["There is still an expected gain that should be measured despite the \"growth gap\".", "Height is tracked at every visit.", "The child is a preschooler, and middle childhood gain is 6 to 7 cm.", ""]},
    {q: "Parents of a 15-year-old complain that the teen cannot fall asleep before 10 PM and seems otherwise well. What is the best counsel?", lvl: 3, opts: ["Order imaging of the brain at once", "Start medication for a sleep disorder", "Later sleep is a normal adolescent change", "Treat it as deliberate defiance"], a: 2, r: "**Sleep latency** shifts later in adolescence; explaining this helps educate parents. (Sec. II)", w: ["Nothing suggests a structural lesion.", "A normal change does not need drugs.", "", "The change is physiologic."]},
    {q: "An infant weighed 2.8 kg at birth and now weighs 11.2 kg. If growth followed the usual rule, what is the most likely age?", lvl: 3, opts: ["6 months", "12 months", "24 months", "36 months"], a: 2, r: "11.2 is 4 x 2.8, and weight **quadruples** at 24 months. (Sec. II)", w: ["Quadrupling at 6 months would be excessive.", "Weight only triples by 12 months, 8.4 kg here.", "", "By then weight should exceed four times the birth weight."]},
    {q: "In a town there were 2,000 live births in a year and 30 babies died before reaching 28 days. What is the neonatal mortality rate?", lvl: 3, opts: ["30 per 1,000 live births", "15 per 1,000 live births", "1.5 per 1,000 live births", "60 per 1,000 live births"], a: 1, r: "30 / 2,000 x 1,000 = 15 per 1,000 live births. (Sec. IV)", w: ["This forgets to divide by 2,000.", "", "This is a decimal slip.", "This multiplies instead of dividing by 2."]},
    {q: "A district with 4,000 live births reports 40 neonatal deaths and 24 deaths from 28 days to below 1 year. What is the infant mortality rate?", lvl: 4, opts: ["16 per 1,000 live births", "10 per 1,000 live births", "6 per 1,000 live births", "64 per 1,000 live births"], a: 0, r: "Infant deaths include neonatal deaths: (40 + 24) / 4,000 x 1,000 = 16. (Sec. IV)", w: ["", "This counts only the neonatal deaths.", "This counts only the postneonatal deaths.", "This is the raw count of deaths, not a rate."]},
    {q: "A 14-month-old from a crowded home dies in the emergency room. Without other data, which cause is statistically most likely?", lvl: 3, opts: ["Prematurity", "Birth asphyxia", "Congenital anomaly", "Pneumonia"], a: 3, r: "**Pneumonia** leads after the neonatal period and at 1 to 4 years. (Sec. IV)", w: ["This leads in neonates.", "This is an intrapartum complication of newborns.", "A smaller share at this age.", ""]},
    {q: "An 8-month-old is pale, irritable, lethargic and feeds poorly. Which deficiency best fits?", lvl: 3, opts: ["Vitamin A", "Iron", "Iodine", "Folate"], a: 1, r: "Pallor, lethargy, irritability and poor feeding suggest **iron deficiency anemia**, most prevalent at 6 months to less than 1 year. (Sec. V)", w: ["This gives dry eyes and night blindness.", "", "This gives goiter.", "In the trans this is linked to neural tube defects."]},
    {q: "A 4-year-old bumps into furniture at dusk and has dry eyes and repeated chest infections. What is the most likely deficiency?", lvl: 3, opts: ["Zinc", "Vitamin A", "Iron", "Iodine"], a: 1, r: "Night blindness, dry eyes and chest infections fit **vitamin A deficiency**. (Sec. V)", w: ["Zinc is described as an immune booster; it does not explain night blindness.", "", "This would give pallor and lethargy.", "This would give goiter."]},
    {q: "On Day 2 after a normal delivery, a mother cries that she has no milk and has begun formula. The baby is well. What is the best response?", lvl: 4, opts: ["Continue formula, as milk will not come in", "Advise pumping every hour until flow begins", "Tell her to return for follow-up in two weeks", "Reassure, support latch, resume breastfeeding"], a: 3, r: "True flow starts on Day 3 to Day 5; she can still **transition back**, and sucking stimulates supply. (Sec. VI)", w: ["Milk is still expected, so this ends breastfeeding needlessly.", "Early pumping may put pressure on the lactiferous ducts.", "Two weeks is too long; see her around Day 3.", ""]},
    {q: "A mother has painful cracked nipples. On observation the baby's mouth covers only the nipple. What should be corrected?", lvl: 3, opts: ["The diet, to include more calcium", "The schedule, to one feed each 8 hours", "The milk, by shifting to formula feeds", "The latch, to include the areola"], a: 3, r: "Cracked nipples usually mean a **poor latch** on the nipple instead of the areola. (Sec. VI)", w: ["Diet does not explain the trauma.", "Spacing feeds lowers supply and does not fix the latch.", "Formula avoids but does not fix the cause.", ""]},
    {q: "A 1.9 kg premature infant is stable. The mother is in surgery and the father asks if he can help. What is the best advice?", lvl: 3, opts: ["Only the mother may hold the baby skin to skin", "Wait until the baby reaches 2.5 kg", "He can do Kangaroo Care himself", "Give a pacifier until the mother returns"], a: 2, r: "Fathers and relatives can perform **KMC** with the same benefits. (Sec. VI)", w: ["KMC is not strictly for mothers.", "KMC is designed for babies 2.5 kg or less.", "", "Pacifiers are not allowed in early stages."]},
    {q: "A hospitalized mother cannot nurse, and the grandmother is afraid to feed the newborn by cup. Which alternative did the lecturer accept?", lvl: 4, opts: ["A bottle with a peristaltic nipple", "An ordinary bottle with a pacifier in between", "Withholding all feeds until Day 5", "Homemade ORESOL by dropper"], a: 0, r: "Cup feeding is preferred, but a **peristaltic bottle** mimics natural sucking if a bottle must be used. (Sec. VI)", w: ["", "This invites nipple confusion.", "A newborn should not be left unfed for days.", "ORESOL is for dehydration from diarrhea."]},
    {q: "A 3½-month-old at the health center has completed all doses so far. Which set is due today?", lvl: 3, opts: ["Pentavalent 3, OPV 3, PCV 3 and IPV", "BCG, hepatitis B and OPV 1", "Pentavalent 2, OPV 2 and PCV 2", "MMR 1 with pentavalent 3 and PCV 3"], a: 0, r: "At **3½ months** the third doses are given plus IPV. (Sec. VII)", w: ["", "BCG and hepatitis B are birth vaccines.", "These are given at 2½ months.", "MMR is at 9 months."]},
    {q: "A newborn screen is positive for galactosemia, yet the baby looks well on Day 5. What does this case best show?", lvl: 4, opts: ["The test is false because the baby looks well", "Galactosemia is only in the expanded panel", "Screening detects disease before signs", "Screening is needed only when symptoms start"], a: 2, r: "Newborn screening exists because the affected baby can **look normal** early on. (Sec. VII)", w: ["A well appearance does not exclude the disorder.", "It is one of the 6 disorders of the basic panel.", "", "This defeats the purpose of screening."]},
    {q: "During a measles outbreak, a mother asks if her 7-month-old can be protected now. What is the best reply?", lvl: 3, opts: ["No measles vaccine works before 9 months", "Pure measles vaccine can be given now", "OPV drops will protect against measles", "Wait for the MMR given at 1 year"], a: 1, r: "The pure measles vaccine may be given as early as **6 months**. (Sec. VII)", w: ["Nine months is the routine age, not the earliest.", "", "OPV protects against polio.", "Waiting leaves the infant exposed in an outbreak."]},
    {q: "A 20-month-old watches videos 2 hours daily to help him eat. What is the best advice?", lvl: 3, opts: ["Limit screens to 1 hour daily", "Stop screens at this age", "Allow 2 hours as this is the average", "Allow screens only during meals"], a: 1, r: "At **0 to 2 years** there should be no exposure to technology. (Sec. IX)", w: ["This is the limit for 3 to 5 years.", "", "The 2-hour average applies to 6 to 18 years.", "The rule does not make an exception for meals."]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "A 5-month-old has fever and one seizure. There is no neck stiffness, rash or ear discharge. Why should meningitis still be considered?", lvl: 3, opts: ["Classic signs are often absent in infants", "Neck stiffness appears only after 19 years", "Seizures occur only with meningeal infection", "Fever in infants is always from meningitis"], a: 0, r: "Pattern: pertinent negatives. **Paucity of signs** in infants means fever and seizures alone may be meningitis. (Sec. I)", w: ["", "It can appear in older children.", "Seizures have many causes.", "Fever is nonspecific."]},
    {q: "A child keeps losing weight. Labs are normal. The family has one income, lives far from school and he sleeps 5 hours a night. Which ring of the child's world does the distance to school belong to?", lvl: 4, opts: ["Immediate social environment", "National and international environment", "The child", "Local social fabric"], a: 3, r: "Pattern: classification to scenario. School, transport and neighbourhood are in the **local social fabric**. (Sec. I)", w: ["This holds family, siblings and housing.", "This holds policy, war and national spending.", "This holds age, gender, genes and health.", ""]},
    {q: "A child was 3 kg and 50 cm at birth. Today he weighs 12 kg, says about 60 words and prefers play over food. His mother fears illness. What is the most accurate statement?", lvl: 4, opts: ["He matches a normal 1-year-old", "He is underweight for his stage", "He matches a normal 2-year-old", "He has expressive language delay"], a: 2, r: "Pattern: serial patient across ages. 12 kg is four times birth weight, with 50 to 100 words and lower appetite, all normal at 24 months. (Sec. II)", w: ["At 1 year the weight would be 9 kg.", "12 kg is exactly as expected.", "", "60 words is within 50 to 100."]},
    {q: "The same child returns at 5 years. By formula, what weight is expected, and by how much did he gain since 2 years?", lvl: 4, opts: ["16 kg, a gain of 4 kg", "18 kg, a gain of 6 kg", "20 kg, a gain of 8 kg", "13 kg, a gain of 1 kg"], a: 1, r: "Pattern: calculation chain. (5 x 2) + 8 = 18 kg; 18 minus 12 = 6 kg, or 2 kg a year. (Sec. II)", w: ["This is the expected weight at 4 years.", "", "This is the expected weight at 6 years.", "This adds 8 to the age without doubling."]},
    {q: "All of the following are expected in middle childhood EXCEPT:", lvl: 3, opts: ["Quadrupling of birth weight", "Shedding of milk teeth", "Prominent tonsils and adenoids", "Annual gain of 3 to 3.5 kg"], a: 0, r: "Pattern: NOT item. Quadrupling happens at 24 months, not at 6 to 10 years. (Sec. II)", w: ["", "Expected at 6 to 10 years.", "Lymphoid tissue is normally hypertrophied.", "This is the average weight gain."]},
    {q: "A barangay reports fewer deaths in the first 28 days, while deaths from 1 month to 5 years are unchanged. Live births are the same. What happens to the three rates?", lvl: 4, opts: ["Only the neonatal rate falls", "The infant rate rises to compensate", "The under-five rate is unaffected", "All three rates fall"], a: 3, r: "Pattern: predicted consequence. The infant and under-five windows contain the neonatal window, so all fall. (Sec. IV)", w: ["The wider windows also count neonatal deaths.", "Rates do not compensate for each other.", "It includes deaths before 28 days.", ""]},
    {q: "Which intervention most directly targets the leading killer of Filipino children aged 1 to 4 years?", lvl: 3, opts: ["Folic acid for pregnant women", "Kangaroo Mother Care", "Pneumococcal conjugate vaccine", "Iodized salt at home"], a: 2, r: "Pattern: cause-directed step. Pneumonia leads, so the **PCV** is the matched prevention. (Sec. IV)", w: ["Targets neural tube defects.", "Targets small and premature newborns.", "", "Targets goiter."]},
    {q: "A term newborn is 30 hours old, active, with normal glucose. The mother has no visible milk and asks what is feeding the baby. What is the best explanation?", lvl: 4, opts: ["The placenta still sends nutrients to him", "Stored glycogen supplies energy for now", "He makes glucose from swallowed air", "Iron stores are burned for calories"], a: 1, r: "Pattern: counseling question. The newborn lives on ~~glycogen~~ until milk flows on Day 3 to Day 5. (Sec. VI)", w: ["The placental supply ended at birth.", "", "Air is not a substrate.", "Iron is not an energy source."]},
    {q: "Which statement on Kangaroo Mother Care is NOT correct?", lvl: 3, opts: ["Only the mother can perform it", "It suits premature infants", "Hospitals are mandated to have a center", "It is a form of skin-to-skin contact"], a: 0, r: "Pattern: NOT item. Fathers and relatives can do it with the same benefits. (Sec. VI)", w: ["", "This is its target group.", "KMC centers are a mandated room.", "It is its specialized medical counterpart."]},
    {q: "A working mother wants to pump from Day 2 to build a stock before returning to work. No infection, good latch. What is the best advice?", lvl: 4, opts: ["Pump early to prevent ducts from closing", "Shift to formula once she is employed", "Use a pacifier to keep the baby sucking", "Let the baby suckle and delay pumping"], a: 3, r: "Pattern: next best step. Avoid pumping in the first days because of **pressure on the lactiferous ducts**. (Sec. VI)", w: ["Early pumping is the thing to avoid.", "Milk can be expressed later.", "This causes nipple confusion.", ""]},
    {q: "A rural midwife sees a coughing 2-year-old and has no laboratory. Which tool lets her classify and manage the illness?", lvl: 3, opts: ["Expanded newborn screen", "HEADS questionnaire", "IMCI chart booklet", "SALVACION registry"], a: 2, r: "Pattern: scenario to program. **IMCI** uses clinical signs on wall charts and booklets. (Sec. VIII)", w: ["Detects metabolic disorders at birth.", "Screens adolescents.", "", "Collects COVID-19 data."]},
    {q: "A 15-year-old with falling grades sleeps poorly and avoids friends. She has no fever, weight loss or drug use. What should the pediatrician do first?", lvl: 4, opts: ["Refer her for brain imaging", "Interview using HEADS", "Give sleep medicine and discharge", "Advise strict grounding at home"], a: 1, r: "Pattern: next best step. **HEADS** detects red flags, and the pediatrician is the gateway for mental health concerns. (Sec. X)", w: ["Nothing suggests a structural lesion.", "", "This misses depression and suicide risk.", "This may worsen isolation."]},
    {q: "A child with cerebral palsy is refused entry to a school that has no special services. Which right is most directly denied?", lvl: 3, opts: ["Developmental", "Survival", "Participation", "Property"], a: 0, r: "Pattern: principle to scenario. **Developmental rights** cover education and special services for those with disabilities. (Sec. XI)", w: ["", "Food, shelter and healthcare are not the issue.", "Active role in the community is a different group.", "Not one of the four groups."]},
    {q: "A newly graduated pediatrician asks which body sets the examinations and membership that accredit pediatric practice locally. Which is it?", lvl: 3, opts: ["American Academy of Pediatrics", "National Nutrition Council", "Philippine Pediatric Society", "UNICEF Philippines"], a: 2, r: "Pattern: scenario to organization. The **Philippine Pediatric Society** standardizes practice through examinations and membership. (Sec. III)", w: ["A foreign society founded in 1930.", "Author of the 10 Kumainments.", "", "A child welfare agency, not an accrediting body."]},
    {q: "A 6-year-old with a heavy congenital syndrome is plotted against his healthy classmate and labelled a failure. Which principle was violated?", lvl: 3, opts: ["Gender decides all growth differences", "Growth is irrelevant beyond five years", "Compare only children of like condition", "School type determines body size"], a: 2, r: "Pattern: principle to scenario. A child with a **congenital abnormality** differs in growth and development and cannot be compared with one without. (Sec. I)", w: ["Gender matters for some diseases but is not the issue.", "Growth is followed throughout childhood.", "", "School is part of the social fabric, not of body size."]},
    {q: "An overweight 9-year-old returns with no change after advice was given to him alone. Appetite and thyroid tests are normal. What step was most likely missed?", lvl: 4, opts: ["Requesting a genetic panel", "Engaging the caregivers at home", "Prescribing an adult weight drug", "Repeating the thyroid tests"], a: 1, r: "Pattern: barrier to response. Relatives and caregivers are part of the child's environment and influence poor weight gain or obesity. (Sec. I)", w: ["Nothing points to a syndrome.", "", "Not all adult medicines can be given to children.", "They are already normal."]},
    {q: "A baby dies 5 days after birth at term. In which TWO periods does the death fall?", lvl: 3, opts: ["Perinatal and late neonatal", "Very early neonatal and infancy", "Late neonatal and postneonatal", "Perinatal and early neonatal"], a: 3, r: "Pattern: overlapping classification. Day 5 is within the first 7 days (perinatal) and within 24 hours to 7 days (**early neonatal**). (Sec. II)", w: ["Late neonatal begins at day 7.", "Very early is below 24 hours.", "Both are later than day 5.", ""]},
    {q: "A 9-year-old has had repeated sore throats and now has a new heart murmur with joint pain. Which condition named for this age group should be suspected?", lvl: 4, opts: ["Physiologic tonsil enlargement", "Congenital heart disease of the newborn", "Iron deficiency anemia", "Rheumatic heart disease"], a: 3, r: "Pattern: integration with MED20. Tonsillitis is common at 6 to 10 years and **rheumatic heart disease** may be seen. (Sec. II)", w: ["Large tonsils alone do not cause a murmur.", "A new murmur after sore throats points elsewhere.", "Pallor would be expected, not joint pain.", ""]},
    {q: "A 5-year-old boy still wets the bed, while his sister was dry at 4. Examination and urinalysis are normal. What is the most accurate counsel?", lvl: 3, opts: ["Bladder control ends at 12 months", "He needs surgery at this age", "Boys gain control later, near 5 to 6", "Girls gain control later than boys"], a: 2, r: "Pattern: counseling question. **Bladder control** for males comes later than females, at around 5 to 6 years. (Sec. II)", w: ["No child is expected to be dry then.", "Normal findings make this unnecessary.", "", "The reverse is true."]},
    {q: "In one year a city has 5,000 live births, 65 neonatal deaths and 90 total deaths below 1 year. What share of infant deaths is neonatal, and does it fit the lecture?", lvl: 4, opts: ["28%, which contradicts the lecture", "72%, which fits \"more than half\"", "13%, which fits the 2019 rate", "50%, exactly as in the lecture"], a: 1, r: "Pattern: calculation. 65 / 90 = 72%; neonatal deaths account for **more than half** of first-year deaths. (Sec. IV)", w: ["This is the postneonatal share.", "", "13 is the neonatal rate per 1,000 here, not a share.", "65 of 90 is above half."]},
    {q: "A mother asks why the clinic urges PCV when her health center child has \"complete\" vaccines except rotavirus. Which disease burden explains the push for PCV?", lvl: 3, opts: ["Diarrhea", "Tuberculosis", "Japanese encephalitis", "Pneumonia"], a: 3, r: "Pattern: drug to indication. **Pneumonia** and diarrhea are the top two killers under 5, and PCV targets pneumonia. (Sec. IV)", w: ["This is the target of rotavirus vaccine.", "This is the target of BCG.", "This has its own vaccine.", ""]},
    {q: "A 10-month-old exclusively breastfed until now is pale and irritable. There is no jaundice, bleeding or family history of anemia. Which supplement is best?", lvl: 4, opts: ["Folic acid for one week", "Vitamin A single dose", "Iron for 2 to 3 months", "Zinc for 2 to 3 months"], a: 2, r: "Pattern: cause-directed treatment. Exclusions leave iron deficiency; the PPS guideline gives **iron supplementation** for 2 to 3 months. (Sec. V)", w: ["Its named use is preventing neural tube defects.", "This treats night blindness and dry eyes.", "", "Zinc is given to boost immunity."]},
    {q: "Which finding would NOT count toward severe acute malnutrition in a 3-year-old?", lvl: 3, opts: ["Bilateral pitting edema", "Very low weight for length", "Low height for age", "Small arm circumference"], a: 2, r: "Pattern: NOT item. Criteria are weight for length, arm circumference and edema. **Short for age** reflects chronic malnutrition. (Sec. V)", w: ["Edema is a criterion.", "This is a criterion.", "", "This is a criterion."]},
    {q: "A 2-year-old fed only blended food by bottle says 5 words. Hearing is normal and he plays well with others. Which link from the lecture best explains the delay?", lvl: 4, opts: ["Underused oral muscles delay speech", "Low vitamin A blunts hearing", "Excess glycogen slows learning", "Large tonsils block the voice"], a: 0, r: "Pattern: mechanism to finding. Mastication muscles also serve phonation and speech. (Sec. V)", w: ["", "Hearing is normal.", "Glycogen is a newborn reserve.", "Tonsil enlargement is later and does not explain words."]},
    {q: "A 2-week-old regained birth weight poorly. The mother feeds formula \"because my milk is not enough\", and the baby rarely goes to the breast. What is the main reason supply stayed low?", lvl: 4, opts: ["Lack of glycogen in the baby", "A blocked let-down due to rooming-in", "Milk production ends after Day 5", "Too little suckling to drive supply"], a: 3, r: "Pattern: barrier to response. **Sucking** is the primary stimulus of milk production; replacing it with formula removes the signal. (Sec. VI)", w: ["This concerns the baby's energy, not maternal supply.", "Rooming-in helps breastfeeding.", "It begins around Day 3 to Day 5.", ""]},
    {q: "A 1½-month-old received BCG and hepatitis B at birth. Which disease remains fully uncovered even after today's scheduled vaccines?", lvl: 4, opts: ["Pertussis", "Polio", "Measles", "Pneumococcal pneumonia"], a: 2, r: "Pattern: schedule reasoning. Today covers pentavalent, OPV and PCV; **MMR** comes at 9 months. (Sec. VII)", w: ["Pentavalent includes DPT.", "OPV starts today.", "", "PCV starts today."]},
    {q: "Which of these is NOT in the basic six-disorder newborn screening panel?", lvl: 3, opts: ["Phenylketonuria", "G6PD deficiency", "Cystic fibrosis", "Maple syrup urine disease"], a: 2, r: "Pattern: NOT item. **Cystic fibrosis** was added by the expanded panel. (Sec. VII)", w: ["Part of the basic six.", "Part of the basic six.", "", "Part of the basic six."]},
    {q: "A child with diarrhea is given home fluid: 1 liter water, 1/2 teaspoon sugar and 5 teaspoons salt. He becomes more thirsty and drowsy. What was the error?", lvl: 4, opts: ["Boiled water was used for mixing", "Sugar and salt were interchanged", "The volume of water was too large", "Zinc was not dissolved in it"], a: 1, r: "Pattern: safety. **ORESOL** needs 4 to 5 teaspoons of sugar and only 1/2 teaspoon of salt per liter. (Sec. VII)", w: ["Boiled water is recommended.", "", "One liter is correct.", "Zinc is not part of the recipe."]},
    {q: "Which newborn gets hearing screening through the PhilHealth Newborn Package?", lvl: 3, opts: ["One whose mother is a member", "One born in any private clinic", "One who failed metabolic screening", "One weighing below 2.5 kg"], a: 0, r: "Pattern: local policy. The package applies if the **mother is a member**. (Sec. VII)", w: ["", "Membership, not the clinic type, is the condition.", "The two screens are independent.", "Weight is not the condition."]},
    {q: "A clinic weighs well children monthly, immunizes, teaches family planning and treats cough. What is this service?", lvl: 3, opts: ["Kangaroo Mother Care center", "Lactation clinic", "Under-Five Clinic", "Newborn screening center"], a: 2, r: "Pattern: scenario to program. Growth surveillance, prevention and care of common illness make up the **UFC**. (Sec. VIII)", w: ["For premature infants and their mothers.", "Limited to breastfeeding problems.", "", "Limited to screening tests."]},
    {q: "A 13-year-old uses social media alone until 2 AM. She is anxious and her grades drop. The parents ask what the PPS advises if they still allow access. What is the best answer?", lvl: 4, opts: ["Full access once she turns 13", "Unlimited use on weekends only", "Co-managed account with supervision", "No change if grades recover"], a: 2, r: "Pattern: guideline to scenario. PPS does not recommend use at 16 and below; if allowed it is never independent. (Sec. IX)", w: ["The cutoff is 16, not 13.", "Supervision and limits are still required.", "", "Risk persists regardless of grades."]},
    {q: "A pediatrician meets barangay officials to plan drainage and vaccination days. Which community role is this?", lvl: 3, opts: ["Health planner", "Counselor", "Care provider", "Educator"], a: 0, r: "Pattern: scenario to role. Planning programs is the health planner role in community pediatrics. (Sec. XI)", w: ["", "Advises individuals and families.", "Treats patients; a 5-star physician item.", "Teaches; the act here is planning."]}
  ]}
], match: [
  {id: "m1-match1", title: "Age group and its range", left: "Age group", right: "Range", pairs: [
    ["Neonatal period", "Birth to 28 days"],
    ["Infancy", "Birth to 2 years"],
    ["Preschool", "2 to 5 years"],
    ["Middle childhood", "6 to 10 years"],
    ["Early adolescence", "10 to 13 years"],
    ["Middle adolescence", "14 to 16 years"]
  ], extra: ["17 to below 19 years"]},
  {id: "m1-match2", title: "Program and purpose", left: "Program", right: "Purpose", pairs: [
    ["Unang Yakap", "Essential newborn care right after birth"],
    ["IMCI", "Sign-based management of the sick child"],
    ["CARI", "Control of acute respiratory infections"],
    ["SALVACION", "Registry of COVID-19 in children"],
    ["ADEPT", "Teaches how to counsel adolescents"],
    ["Under-Five Clinic", "Low-cost comprehensive care for young children"]
  ]},
  {id: "m1-match3", title: "Right and example", left: "Right", right: "Example", pairs: [
    ["Survival", "Access to healthcare"],
    ["Developmental", "Education and play"],
    ["Protection", "Freedom from exploitation"],
    ["Participation", "Active role in the community"]
  ], extra: ["Payment of taxes"]},
  {id: "m1-match4", title: "Micronutrient and its clue", left: "Micronutrient", right: "Clue", pairs: [
    ["Vitamin A", "Night blindness"],
    ["Iron", "Pallor and lethargy"],
    ["Folate", "Neural tube defects"],
    ["Iodine", "Goiter"],
    ["Zinc", "Immune system booster"]
  ]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m1", value: {title: "M1 · Introduction to Pediatrics", tables: [
  {title: "Age groups and growth", head: ["Group", "Age", "Expected growth"], rows: [
    ["Perinatal", "20th week of gestation to 7 days", "Not applicable"],
    ["Neonatal", "Birth to 28 days", "3 kg, 50 cm at birth"],
    ["Infant proper", "0 to 12 months", "Weight x 3, length + 50%"],
    ["Late infant or toddler", "12 to 24 months", "Weight x 4"],
    ["Preschool", "2 to 5 years", "2 kg and 7 to 8 cm a year"],
    ["Middle childhood", "6 to 10 years", "3 to 3.5 kg and 6 to 7 cm a year"],
    ["Adolescence", "10 to below 19 years", "Rapid growth"]
  ]},
  {title: "Mortality rates", head: ["Rate", "Window", "Figure"], rows: [
    ["Neonatal", "Before 28 days", "13.3 (2019)"],
    ["Infant", "Before 1 year", "17.968 (2022)"],
    ["Under-five", "Before 5 years", "26.22 (2020)"]
  ]},
  {title: "Child health programs", head: ["Program", "One-line identity"], rows: [
    ["**Unang Yakap**", "Essential newborn care at birth"],
    ["**EPI**", "Routine vaccines in health centers"],
    ["**CARI**", "Control of acute respiratory infections"],
    ["**IMCI**", "Sign-based integrated management of the sick child"],
    ["**UFC**", "Low-cost comprehensive under-five care"],
    ["**SALVACION**", "COVID-19 in children registry"],
    ["**ADEPT**", "Training in counselling adolescents"]
  ]},
  {title: "Rights of the child", head: ["Group", "Example"], rows: [
    ["Survival", "Food, shelter, healthcare"],
    ["Developmental", "Education, play, religion, special services"],
    ["Protection", "Against abuse, neglect, exploitation, discrimination"],
    ["Participation", "Active role in community and nation"]
  ]},
  {title: "Screen time and social media", head: ["Age", "Rule"], rows: [
    ["0 to 2 years", "No screens"],
    ["3 to 5 years", "1 hour a day"],
    ["6 to 18 years", "2 hours a day"],
    ["16 years and below", "No social media (PPS)"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
