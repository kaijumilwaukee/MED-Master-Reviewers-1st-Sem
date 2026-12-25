// PED20 M2 · Community Pediatrics
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m2", short: "M2 · Community Pediatrics", meta: "Module 2 · Dr. Liza M. Orseno-Ferrer · July 7, 2026", look: "vivid", sections: [
  {id: "m2-s1", title: "I. Definition, Emphasis and Scope", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Liza Orseno-Ferrer and the Batch 2028 notes. Points marked OLD TRANS come from Batch 2028."},
    {t: "prose", text: "**Community pediatrics** is a field of medicine that focuses on promoting the health and well-being of **all children within a community**, not just those seen in a clinical setting. It expands the pediatrician's perspective from an individual child to the broader community, recognizing the significant impact of social, economic, cultural (practices) and environmental factors on children's health."},
    {t: "prose", text: "It emphasizes **prevention, early intervention and collaboration** with various community resources to address health challenges and promote optimal development."},
    {t: "head", text: "Broadening the focus", lvl: 1},
    {t: "list", items: ["Shifts the focus from treating individual illnesses to promoting the health of all children in a community.", "Prioritizes children in **underserved areas**, those with limited access to healthcare, and those facing social or economic disadvantages.", "Recognizes that family, school, social, cultural, economic and political factors significantly impact child health and development."]},
    {t: "table", title: "Clinic pediatrics against community pediatrics", head: ["Feature", "Clinic-centered care", "Community pediatrics"], rows: [
      ["Who is the patient (key)", "The individual child who comes in", "All children in the community"],
      ["Main aim", "Treat the illness", "Prevent, intervene early, promote optimal development"],
      ["Factors weighed", "Biological", "Social, economic, cultural, environmental and political as well"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does treating every sick child in a clinic still leave a community unhealthy? 2. Why is collaboration part of the definition and not an extra?", answer: "1. The clinic sees only those who come. Children in underserved areas stay unseen, and the social and environmental causes keep producing new cases. 2. Family, school, economic and political factors shape child health, and no single doctor controls them. Other community resources must act on them."}
  ]},
  {id: "m2-s2", title: "II. Dr. Fe del Mundo and the Roots of Community Pediatrics", blocks: [
    {t: "figtext", fig: {slot: "m2-f1", label: "Figure No. 1", caption: "Dr. Fe del Mundo, pioneer of Philippine community pediatrics.", describes: "Portrait in academic regalia."}, head: "Dr. Fe del Mundo", paras: ["Born on November 27, 1911 in Manila, one of eight children, three of whom died, among them one who had wished to become a doctor.", "First **Filipina to study in Harvard**. She sold her house in order to establish the **first children's hospital** in the Philippines.", "Known for inventing an **incubator made from bamboo**, used in rural areas without electricity."]},
    {t: "case", label: "Quiz", prompt: "Who invented an incubator made from local bamboo baskets and hot water bottles to keep babies warm?", answer: "Dr. Fe del Mundo", rationale: "She adapted neonatal care to villages without electricity."},
    {t: "head", text: "The paradigm shift", lvl: 1},
    {t: "prose", text: "The **paradigm shift** moves medicine from individual bedside care to population-level child health management. In Dr. Fe del Mundo's vision, true pediatric care does not stop at the hospital doors; it extends into rural communities, homes and everyday environments."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why was a bamboo incubator more useful in a village than a standard one? 2. Why does the shift to population care start from the home?", answer: "1. A standard incubator needs electricity, which the village lacked. Heated water bottles give the same thermal regulation with materials at hand. 2. Children live, play and grow outside the hospital, so most of what makes them sick or well happens there."}
  ]},
  {id: "m2-s3", title: "III. Social Determinants of Child Health", blocks: [
    {t: "prose", text: "**Social determinants of health** are the conditions in which children live, play and grow. Medical interventions fail if social vulnerabilities are ignored, so the community approach requires a thorough **situational analysis** of these conditions."},
    {t: "note", label: "Doc said", text: "A good doctor knows how to prescribe medicine that is within the socio-economic capabilities of the patient. Knowing the right drug is of no value if the patient does not have the means to purchase it."},
    {t: "table", title: "Three groups of determinants", head: ["Group", "What it does to child health"], rows: [
      ["**Environmental and resource barriers**", "Lack of rural electricity limits traditional clinical equipment, such as standard neonate incubators. Poor sanitation drives waterborne diseases and childhood mortality"],
      ["**Economic factors**", "Financial barriers prevent families from accessing urban tertiary care. Low socioeconomic status directly correlates with chronic malnutrition and cognitive delays"],
      ["**Integration of traditional care**", "Del Mundo championed training and integrating traditional midwives (**hilots**) into primary maternal and child health infrastructure, recognizing them as trusted, highly visible community figures (the hilot and midwife network)"]
    ], noFolders: true, widths: [32, 68], pad: "roomy"},
    {t: "flow", title: "How it works: from determinant to outcome", nodes: [
      {t: "Social determinants", sub: "Poverty, rurality"},
      {t: "Community interventions", sub: "Midwives, low-cost technology"},
      {t: "Clinical outcome", sub: "Reduced infant mortality"}
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why integrate the hilot instead of forbidding the practice? 2. Why can a correct prescription still fail?", answer: "1. Hilots are trusted and visible in the village, so mothers go to them anyway. Training them brings safe care to the place where mothers already are. 2. If the family cannot buy the drug, the child is not treated. The economic factor decides the outcome, not the choice of drug."}
  ]},
  {id: "m2-s4", title: "IV. Low-Cost, Community-Based Innovations", blocks: [
    {t: "prose", text: "Medical ingenuity means **adapting standard protocols** to match a community's realistic resource capacity."},
    {t: "table", title: "Two innovations to know", head: ["Feature", "Bamboo incubator", "BRAT diet"], rows: [
      ["What it is", "Two layered native laundry baskets lined with heated water bottles", "**B**anana, **R**ice, **A**pple and **T**ea, easily sourced home foods"],
      ["Problem addressed (key)", "**Heat loss** in premature newborns", "**Lethal dehydration** from pediatric diarrhea"],
      ["Where it fits", "Remote villages lacking power grids", "Immediate, community-level home management"],
      ["Type", "Resource-limited technology", "Low-cost therapeutics"]
    ]},
    {t: "note", label: "AI suggests", text: "The trans gives the T of the **BRAT diet** as tea; many references write toast. Current pediatric guidance treats dehydration with oral rehydration solution and early return to a normal diet, so BRAT alone does not replace ORS. Not book-verified here."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is a premature newborn in special need of an incubator? 2. Why does home management of diarrhea save lives?", answer: "1. A small, premature baby cannot keep body heat well, so it needs outside thermal regulation. 2. Death comes from dehydration. Starting at home, before a distant facility is reached, prevents fluid loss from becoming lethal."}
  ]},
  {id: "m2-s5", title: "V. Primary Preventive Pediatrics and Public Health", blocks: [
    {t: "note", label: "Doc said", text: "The core pillars of community pediatrics are preventive rather than curative."},
    {t: "table", title: "The three pillars", head: ["Pillar", "What is done"], rows: [
      ["**Immunization and infectious disease control**", "Hospital-to-community links: immersion of pediatric residents and physicians into rural sectors to host massive vaccine drives. Targeting endemics: active field monitoring and epidemiological tracing of endemic pediatric killers, including dengue, polio and measles"],
      ["**Nutrition and growth monitoring**", "Routine community weigh-ins and monitoring charts to identify and manage protein-energy malnutrition (**marasmus** and **kwashiorkor**) before acute hospitalization is required"],
      ["**Family planning and maternal health**", "Advocacy for family planning and maternal spacing as direct interventions to lower low-birth-weight incidence and neonate abandonment"]
    ], noFolders: true, widths: [32, 68], pad: "roomy"},
    {t: "prose", text: "When addressing family planning and **teenage pregnancy**, the focus extends beyond condom distribution. Relying solely on contraceptives does not empower youth; the **root causes** must be addressed to create meaningful, long-term solutions."},
    {t: "head", text: "Organizations and initiatives", lvl: 1},
    {t: "table", title: "Who does what", head: ["Body or program", "Role"], rows: [
      ["Community Pediatrics Society of the Philippines (CPSP)", "National organization dedicated to promoting community pediatrics in the Philippines"],
      ["Philippine Medical Association (PMA) Section of Community Pediatrics", "Dedicated PMA section that contributes to the field's development"],
      ["Council on Community Services and Child Advocacy", "Council within the Philippine Pediatric Society that focuses on community-based child health programs"],
      ["**National Immunization Program**", "Key component of community pediatrics; protects children from vaccine-preventable diseases"],
      ["**Other health programs**", "Women, men and children's health, HIV/AIDS, infectious diseases and other public health concerns, for example \"Goodbye Bulate\" (deworming)"]
    ], noFolders: true, widths: [42, 58], pad: "snug"},
    {t: "head", text: "Expanded Program on Immunization", lvl: 1},
    {t: "case", label: "Quiz", prompt: "Which DOH program, established in 1976, ensures that Filipino infants and children have free access to life-saving vaccines against diseases like polio, measles and tuberculosis?", answer: "Expanded Program on Immunization (EPI)", rationale: "It is now carried by the National Immunization Program."},
    {t: "prose", text: "The **Expanded Program on Immunization (EPI)** was established by the DOH in 1976 and gives free vaccines."},
    {t: "table", title: "Vaccines in the EPI", head: ["Vaccine", "Schedule given in the trans"], rows: [
      ["**OPV** (polio)", "3 doses"],
      ["**Measles**", "At 9 months"],
      ["**MMR** (measles, mumps, rubella)", "At 1 year"],
      ["**DPT** (diphtheria, pertussis, tetanus)", "3 doses"],
      ["**PCV** (pneumonia) and **Hib** (~~Haemophilus influenzae type b~~)", "Added when the list was expanded"]
    ], widths: [56, 44], pad: "snug"},
    {t: "checks", title: "Pentavalent vaccine: five diseases, beginning at 6 weeks", items: [
      {t: "Diphtheria"},
      {t: "Pertussis"},
      {t: "Tetanus"},
      {t: "Hepatitis B"},
      {t: "Haemophilus influenzae type b"}
    ], tone: "accent"},
    {t: "flow", title: "Pentavalent vaccine: three doses, 4 weeks apart", nodes: [
      {t: "Dose 1", sub: "6 weeks of age"},
      {t: "Dose 2", sub: "10 weeks of age"},
      {t: "Dose 3", sub: "14 weeks of age"}
    ], style: "pills"},
    {t: "prose", text: "The pentavalent vaccine covers diphtheria, pertussis, tetanus, hepatitis B and ~~Haemophilus influenzae type b~~."},
    {t: "head", text: "Eight key activities and services", lvl: 1},
    {t: "table", title: "Key activities", head: ["Activity", "What it involves"], rows: [
      ["1. Addressing specific needs", "Understanding the unique health challenges of children in different communities and tailoring interventions accordingly"],
      ["2. Preventive care", "Vaccination, proper nutrition and hygiene practices"],
      ["3. Early intervention", "Identifying and addressing developmental delays, disabilities and other health concerns early in life"],
      ["4. Advocacy", "Policies and resources that support children, especially those with special needs or facing socioeconomic disadvantages"],
      ["5. Collaboration", "Working with other professionals, agencies and community organizations to create a comprehensive system of care"],
      ["6. Community assessment", "Assessing the health needs of the community and identifying areas where interventions are needed"],
      ["7. Health promotion", "Programs that promote healthy lifestyles, prevent disease and improve overall child health"],
      ["8. Training and education", "Training healthcare professionals to work effectively in community settings, and educating families on child health issues"]
    ], widths: [30, 70], pad: "snug"},
    {t: "head", text: "Challenges and future directions", lvl: 1},
    {t: "table", title: "Challenges", head: ["Challenge", "Detail"], rows: [
      ["**Limited resources**", "Personnel, infrastructure and funding, particularly in remote areas"],
      ["**Geographic distribution**", "Specialized pediatricians are concentrated in the National Capital Region, so access must expand to other regions"],
      ["**Need for increased awareness**", "Communities must know the importance of child health and the available services"],
      ["**Additional challenges**", "School violence and gadget addiction"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "figrow", figs: [
      {slot: "m2-f2", label: "Slide figure A", caption: "School violence in the Philippines, June 2026 incidents.", describes: "Three incidents within one week: a shooting in Tacloban City (3 students dead, 13 injured), a stabbing in Cavite City, and a stabbing in General Trias City with 7 elementary students injured."},
      {slot: "m2-f3", label: "Slide figure B", caption: "Gadget addiction in kids.", describes: "Left column is what to do, middle is tell-tale signs, right side is medical risks."}
    ]},
    {t: "columns", head: ["Tell-tale signs of gadget addiction", "What to do", "Medical risks"], cols: [
      ["No interest in other activities", "Poor interpersonal skills", "Delayed speech development", "Irritability, aggression"],
      ["Restrict screen time", "No gadgets to kids less than 2 years", "No devices in the bedroom", "Encourage physical activity", "No buying gadgets for kids"],
      ["Back and spine", "Mind", "Sleep", "Eyesight", "Obesity"]
    ], caption: "Typed out from slide figure B; the slide says devices trigger aches in kids as young as 3."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does birth spacing belong to child health? 2. Why weigh all children and not only the thin ones? 3. Why is condom distribution alone an incomplete answer to teenage pregnancy?", answer: "1. Short spacing raises the incidence of low birth weight and neonate abandonment. Spacing therefore protects the baby before birth. 2. Routine weigh-ins catch marasmus and kwashiorkor early, before the child needs hospitalization. 3. It leaves the root causes untouched and does not empower youth, so the problem recurs."}
  ]},
  {id: "m2-s6", title: "VI. Community-Based Pediatrician Against Community Pediatrician", blocks: [
    {t: "prose", text: "A doctor is not a community pediatrician unless he or she affects a larger population. A clinic located in the community does not by itself make the doctor one."},
    {t: "table", title: "What is in a name?", head: ["Feature", "Community-based pediatrician", "Community pediatrician"], rows: [
      ["Who is the patient (key)", "Those who **visit the clinic** only", "The **community** itself, all children and youth"],
      ["Setting", "Clinic in the community, usually outside a tertiary center", "Steps out of the clinic; programs, schools, partnerships"],
      ["Services", "Clinic care, including support for patients accessing needed services in the community", "Partnerships with other professions, cultural sensitivity and advocacy"],
      ["View of disease", "The illness of the child seen", "Those who come to the clinic reflect the health of the community"]
    ]},
    {t: "note", label: "Doc said", text: "What we want for you is to become community doctors and not just community-based doctors: think, do programs and affect the whole population, for example by serving the Aeta or the children in your own community. \"I didn't want to be just a community-based pediatrician, so I built an inclusive school helping children with disabilities.\""},
    {t: "list", items: ["The community pediatrician recognizes that the **social determinants of health** go beyond medical care.", "Partnerships with other professions serving children and youth, **cultural sensitivity** and **advocacy** are the ingredients for optimum health.", "Different beliefs and superstitions are common in the community, so practice cultural sensitivity. {OT}", "Both the **immediate and remote causes** of a problem need to be considered, and the community pediatrician has the skills to address them.", "This is the beauty of **universal health care**: general doctors who are able to treat patients in the community. {OT}"]},
    {t: "head", text: "The clinic child as a symptom of the community", lvl: 1},
    {t: "list", items: ["Malnourished babies in the Aeta community visited by Doc reflect the health of their community. {OT}", "Students in Batangas had **primary tuberculosis**. Doc's team found that a couple who owned a store near the school had tuberculosis. {OT}"]},
    {t: "note", label: "Doc said", text: "Children with TB are not infectious. If you see a child with TB, you can be sure that there is an adult with TB. If you want to stop child TB, **stop adult TB**. {OT}"},
    {t: "flow", title: "Reading a child with TB as a community sign", nodes: [
      {t: "Child with primary TB", sub: "Usually not infectious"},
      {t: "Look for the adult source", sub: "Household, school, nearby store"},
      {t: "Treat the adult", sub: "Stops the transmission"},
      {t: "Fewer children infected", sub: "The community is the patient"}
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is a child with tuberculosis called a marker of adult disease? 2. Why does a clinic inside a barangay not make a community pediatrician?", answer: "1. Children are generally not infectious, so the child caught it from an adult. The child's illness points to an untreated adult nearby. 2. If only those who walk in are served, the population is not affected. The defining act is working on the whole community."}
  ]},
  {id: "m2-s7", title: "VII. New Disease Patterns, Equipped Communities and New Strategies", blocks: [
    {t: "head", text: "Disease patterns demand a new approach", lvl: 1},
    {t: "table", title: "What is changing, and why", head: ["Pattern", "Explanation in the lecture"], rows: [
      ["**Asthma** incidence is increasing despite good control in individual patients", "Breastfeeding is less promoted, and it protects against asthma. Breastfeeding until 6 months gives protection against diabetes and asthma. Formula milk is still not at par with breast milk {OT}"],
      ["More children have **type 2 diabetes**, and more are prescribed **statins**", "Part of the shift to diseases once seen in adults"],
      ["The current generation may have a **life expectancy shorter than their parents**, for the first time", "The kind of food children eat and the environment they are exposed to"],
      ["**Extremely premature neonates** survive more often", "More cognitive and behavioral difficulties by school age"]
    ], noFolders: true, widths: [42, 58], pad: "snug"},
    {t: "head", text: "Batch 2028 additions", lvl: 2},
    {t: "list", items: ["Children have more **visual problems** due to excessive use of gadgets. {OT}", "What cannot be put into formula that breast milk has? **Live antibodies**. {OT}", "400 g of the cheapest milk costs 300 to 400 pesos and lasts 3 to 4 days, so families shift from expensive to economical brands. {OT}", "Finland has the best educational system: 0 illiteracy rate, first exposure to school at 7 years old. The Philippines has a high illiteracy rate although first exposure is at 2 and 3 years (nursery, toddler, preschool). {OT}", "The reason given: mothers in Finland breastfeed until 2 years of age, and the government supports a working mother until the child is 2. {OT}", "Maternity leave in the Philippines is 100 days or 3 months, already a milestone law. {OT}"]},
    {t: "note", label: "AI suggests", text: "The trans states **maternity leave** as 100 days. The Expanded Maternity Leave Law (RA 11210) grants 105 days with full pay for live childbirth, so 105 days is the figure to use outside this trans."},
    {t: "head", text: "Communities must be equipped to support children", lvl: 1},
    {t: "list", items: ["Long-standing problems still need to be contained: injuries, chemical dependency, sexually transmitted diseases, unplanned pregnancies and school failures.", "The **social, economic and political environments** in which children live and develop are recognized as the most important contemporary determinants of child and youth health.", "The short and long-term economic impact on society of not dealing well with these diseases will be severe."]},
    {t: "note", label: "Doc said", text: "In the communities where we work, even when we are not working there anymore, the projects must be **sustainable**. Think of programs that will really empower communities."},
    {t: "head", text: "New strategies", lvl: 1},
    {t: "prose", text: "The increase in disease burden, in spite of success in treating the individual patient, requires new strategies. Dealing with one patient at a time is no success."},
    {t: "checks", title: "Opportunities for transforming pediatric care", items: [
      {t: "Adopt anti-racist practices and policies to advance health quality"},
      {t: "Co-create equitable partnerships with patients, families and providers"},
      {t: "Identify family strengths and address social needs to promote resilience"}
    ], tone: "accent"},
    {t: "table", title: "Doc on Gen Z learners", head: ["Strengths", "Weaknesses"], rows: [
      ["Good in collaboration", "Lack resilience; quitting after getting scolded"],
      ["Efficient in technology use, for example Canva and animations", "Short attention span; cannot handle longer lectures, so lessons are broken down"],
      ["", "Do not like being told \"Noong time namin\" (in our time) or \"Noong kami\" (when it was us)"]
    ], widths: [44, 56], pad: "snug"},
    {t: "prose", text: "Instructors study these Gen Z patterns so that teaching fits the learner, the same way a program must fit its community."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why can asthma incidence rise while asthma treatment improves? 2. Why must a community project be sustainable? 3. Why does better survival of premature babies create a new workload?", answer: "1. Treatment controls attacks in the individual, but it does not remove the community causes of new cases, such as less breastfeeding and a poor environment. 2. The doctor eventually leaves. If the community cannot run it, the gains stop with the visit. 3. More survivors reach school age with cognitive and behavioral difficulties, which need long-term community support."}
  ]},
  {id: "m2-s8", title: "VIII. Where Community Pediatrics Comes In and What to Remember", blocks: [
    {t: "prose", text: "A **community pediatrician** has the skills to deal with the individual patient as well as **think globally about diseases**, and is able to evaluate, design and implement interventions that are sensitive to the unique characteristics of the community."},
    {t: "case", label: "Case", prompt: "In Mindanao, many rotavirus vaccines expired although they were included in the EPI. The vaccine came in a glass, syringe-like applicator. Why were the vaccines wasted?", answer: "Some midwives were not trained to give them and assumed they were injectable, when rotavirus vaccine is for oral administration.", rationale: "The lesson is that training, monitoring and evaluation are part of the program. A community pediatrician makes sure that programs are implemented and resources are used appropriately."},
    {t: "prose", text: "The **rotavirus vaccine** is oral. Pediatricians of the future continue to deal with individual patients but also need increased expertise in **population-based interventions**."},
    {t: "case", label: "Question", prompt: "How many children are there in the Philippines?", answer: "38,662,648 are under 18 years old, as of 2025.", rationale: "The number shows why one-patient-at-a-time care cannot be enough."},
    {t: "head", text: "Important", lvl: 1},
    {t: "table", title: "Three reminders", head: ["Reminder", "Meaning"], rows: [
      ["The child is part of a unit", "A patient's health is inseparable from the family structure and community ecosystem"],
      ["**Be resource-aware**", "The clinical toolkit must adapt to the community's realities, for example midwives, local diets and creative mechanics"],
      ["**Prevention over cure**", "The ultimate goal is to render hospital beds unnecessary through robust vaccination, nutrition and education programs"]
    ], noFolders: true, widths: [32, 68], pad: "roomy"},
    {t: "note", label: "Doc said", text: "\"Our goal is for our patients to not visit the hospitals.\" A good doctor always chooses **prevention** and empowers patients, who must know when to seek consultation. \"Kapag natataranta na sila, ibig sabihin, you have not done your part as doctor\" (if they are panicking, you have not done your part). Do not make them afraid to come when they are sick; be open to heal them."},
    {t: "prose", text: "Two closing quotes: \"You can learn so much from children, and you can give them so much\" (Nastassja Kinski) and \"What its children become, that will the community become\" (Suzanne La Follette)."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why did a free vaccine still fail in Mindanao? 2. Why is a panicking parent described as the doctor's failure?", answer: "1. Supply was solved but training was not. The route was mistaken, so doses expired. Implementation, not the vaccine, was the weak link. 2. Prevention includes teaching the family what to do and when to consult. Panic shows that this teaching was missing."}
  ]},
  {id: "m2-final", title: "IX. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["Community pediatrics → all children in the community, not only those in the clinic.", "Community-based pediatrician → clinic patients only; community pediatrician → the community is the patient.", "Dr. Fe del Mundo → bamboo incubator, first children's hospital, first Filipina in Harvard.", "Path → social determinants, community interventions, clinical outcomes.", "EPI → DOH, 1976; pentavalent at 6, 10 and 14 weeks.", "Child with TB → look for the adult with TB.", "Rotavirus vaccine → oral, never injected.", "Prevention over cure, resource awareness, sustainability."]}
  ]}
], summary: ["## I. Definition, Emphasis and Scope", "Community pediatrics → health of all children within a community", "- Prevention, early intervention, collaboration", "- Priority to underserved and disadvantaged children", "## II. Dr. Fe del Mundo", "Born November 27, 1911, Manila", "- First Filipina to study in Harvard", "- Sold her house for the first children's hospital", "Paradigm shift → bedside care to population-level management", "## III. Social Determinants", "Environmental → no electricity, poor sanitation", "Economic → no access to tertiary care, chronic malnutrition, cognitive delays", "Hilots → trained and integrated into maternal and child care", "Poverty and rurality → midwives and low-cost technology → reduced infant mortality", "## IV. Low-Cost Innovations", "Bamboo incubator → two layered laundry baskets with heated water bottles", "- Thermal regulation of premature newborns", "BRAT → banana, rice, apple, tea", "- Home management of diarrhea", "## V. Preventive Pediatrics", "Three pillars → immunization, nutrition monitoring, family planning", "- Endemic killers: dengue, polio, measles", "- Weigh-ins find marasmus and kwashiorkor early", "CPSP → national organization for community pediatrics", "Council on Community Services and Child Advocacy → inside the Philippine Pediatric Society", "EPI → 1976, free vaccines", "- Measles at 9 months, MMR at 1 year", "Pentavalent → diphtheria, pertussis, tetanus, hepatitis B, Hib", "Challenges → limited resources, specialists concentrated in NCR, low awareness, school violence, gadget addiction", "## VI. Two Kinds of Pediatrician", "Community-based → clinic located in the community", "Community → affects a larger population", "- Cultural sensitivity, partnerships, advocacy", "- Immediate and remote causes", "Stop child TB → stop adult TB", "## VII. New Patterns and Strategies", "Rising asthma, type 2 diabetes and statin use in children", "Breastfeeding until 6 months → protection against asthma and diabetes", "Live antibodies → in breast milk, not in formula", "Projects must be sustainable", "Dealing with one patient at a time is no success", "## VIII. Reminders", "Children under 18 in the Philippines → 38,662,648 in 2025", "The child is part of a unit", "Rotavirus wastage in Mindanao → midwives not trained on the oral route", "## Commonly confused", "Community-based vs community pediatrician → location of clinic vs population served", "CPSP vs PMA section vs PPS council → national society vs section of the PMA vs council of the PPS", "Measles vs MMR → 9 months vs 1 year", "Rotavirus vs pentavalent vaccine → oral vs injected"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "Community pediatrics is concerned with the health of which children?", lvl: 1, opts: ["Children admitted to tertiary hospitals", "All children within a community", "Children who attend a private clinic", "Children enrolled in public schools only"], a: 1, r: "The field covers **all children within a community**, not just those in a clinical setting. (Sec. I)", w: ["This is hospital-based care.", "", "This describes the community-based pediatrician.", "Schooling does not limit the field."]},
    {q: "What change in focus defines the broadened scope of community pediatrics?", lvl: 2, opts: ["From illness to health of all children", "From prevention to hospital-based cure", "From rural areas to urban tertiary centers", "From social factors to purely genetic ones"], a: 0, r: "It shifts from treating **individual illnesses** to promoting the health of all children. (Sec. I)", w: ["", "The direction is the reverse.", "Underserved areas are the priority.", "Social factors are given more weight."]},
    {q: "Who sold her house to establish the first children's hospital in the Philippines?", lvl: 1, opts: ["Dr. Liza Orseno-Ferrer", "Dr. Salvacion Gatchalian", "Suzanne La Follette", "Dr. Fe del Mundo"], a: 3, r: "**Dr. Fe del Mundo** founded the first children's hospital. (Sec. II)", w: ["The lecturer, who built an inclusive school.", "Namesake of the COVID-19 registry.", "Author of a closing quote.", ""]},
    {q: "The paradigm shift moves care from the bedside to which level?", lvl: 1, opts: ["Molecular", "Tertiary hospital", "Population", "Specialist clinic"], a: 2, r: "The **paradigm shift** is toward population-level child health management. (Sec. II)", w: ["Not part of this lecture.", "Care extends beyond the hospital.", "", "A clinic is still individual care."]},
    {q: "Who are the hilots?", lvl: 1, opts: ["Traditional midwives", "Barangay officials", "Pediatric residents", "School nurses"], a: 0, r: "**Hilots** are traditional midwives, trusted community figures. (Sec. III)", w: ["", "They lead the village but do not attend births.", "They are immersed in rural sectors for vaccine drives.", "Not the meaning of the term."]},
    {q: "Which sequence shows how community pediatrics works?", lvl: 2, opts: ["Determinants, interventions, outcomes", "Outcomes, determinants, interventions", "Interventions, outcomes, determinants", "Hospital beds, drugs, discharge of patients"], a: 0, r: "**Social determinants** are met by community interventions that produce clinical outcomes. (Sec. III)", w: ["", "Outcomes come last.", "Interventions respond to determinants.", "This is hospital care."]},
    {q: "Poor sanitation raises childhood mortality mainly through what?", lvl: 2, opts: ["Lack of incubators", "Birth defects", "Waterborne diseases", "Gadget addiction"], a: 2, r: "**Poor sanitation** drives waterborne diseases. (Sec. III)", w: ["This follows from lack of electricity.", "Not the link stated.", "", "A separate challenge."]},
    {q: "What does the T in BRAT stand for in this lecture?", lvl: 1, opts: ["Taro", "Tea", "Tofu", "Tomato"], a: 1, r: "**BRAT** is banana, rice, apple and tea. (Sec. IV)", w: ["Not in the mnemonic.", "", "Not in the mnemonic.", "Not in the mnemonic."]},
    {q: "What supplies heat in the bamboo incubator?", lvl: 1, opts: ["Solar panels", "Heated water bottles", "Charcoal embers", "A small generator"], a: 1, r: "Two layered laundry baskets are lined with **heated water bottles**. (Sec. IV)", w: ["Not part of the design.", "", "Not part of the design.", "It was made for places without power."]},
    {q: "In what year was the EPI established?", lvl: 1, opts: ["1947", "1986", "2019", "1976"], a: 3, r: "The DOH established the **EPI** in 1976. (Sec. V)", w: ["This is the year the PPS was founded.", "Not the year given.", "This is the year of the measles outbreak in M1.", ""]},
    {q: "At what ages is the pentavalent vaccine given?", lvl: 1, opts: ["2, 4 and 6 weeks", "6, 9 and 12 months", "Birth, 6 and 10 weeks", "6, 10 and 14 weeks"], a: 3, r: "Three doses, at 6, 10 and 14 weeks. (Sec. V)", w: ["Too early and too close.", "Measles and MMR fall in this range.", "No pentavalent dose is given at birth.", ""]},
    {q: "Which disease is NOT covered by the pentavalent vaccine?", lvl: 1, opts: ["Pertussis", "Tetanus", "Polio", "Hepatitis B"], a: 2, r: "**Polio** is covered by OPV. (Sec. V)", w: ["Included.", "Included.", "", "Included."]},
    {q: "Where are specialized pediatricians concentrated?", lvl: 1, opts: ["Mindanao provinces", "National Capital Region", "Central Luzon towns", "Rural Visayas"], a: 1, r: "The concentration in the **National Capital Region** is a distribution problem. (Sec. V)", w: ["The rotavirus example came from here.", "", "Not stated.", "Not stated."]},
    {q: "Why does the lecturer say condom distribution alone is not enough?", lvl: 2, opts: ["Root causes stay unaddressed", "Supply is limited to big hospitals", "Condoms are unsafe for adolescents", "Family planning is outside pediatrics"], a: 0, r: "Contraceptives alone do not empower youth; the **root causes** must be addressed. (Sec. V)", w: ["", "Supply is not the argument.", "This was not claimed.", "It is one of the three pillars."]},
    {q: "Who is the patient of a community pediatrician?", lvl: 1, opts: ["The mother", "The clinic visitor", "The hospital", "The community"], a: 3, r: "The **community** is the patient. (Sec. VI)", w: ["She is a partner in care.", "This is the community-based pediatrician.", "A place, not the patient.", ""]},
    {q: "Why does child TB point to adult TB nearby?", lvl: 2, opts: ["Adults are infected only by children", "Child TB is always inherited from parents", "Children are usually not the source", "BCG vaccine spreads TB to the adults"], a: 2, r: "Doc: children with TB are not infectious, so an **adult** infected them. (Sec. VI)", w: ["The reverse direction applies.", "TB is transmitted, not inherited.", "", "Not true and not stated."]},
    {q: "Which component of breast milk cannot be placed in formula, per the old trans?", lvl: 1, opts: ["Live antibodies", "Calcium salts", "Lactose sugar", "Iron compounds"], a: 0, r: "**Live antibodies** are present only in breast milk. (Sec. VII)", w: ["", "Can be added.", "Can be added.", "Can be added."]},
    {q: "Why may better neonatal survival raise school-age problems?", lvl: 2, opts: ["Survivors are more often exposed to asthma", "Schools refuse children born premature", "Survivors cannot be vaccinated at all", "Survivors have more cognitive difficulty"], a: 3, r: "**Extremely premature** survivors show more cognitive and behavioral difficulties. (Sec. VII)", w: ["Not the link given.", "Not stated.", "Not stated.", ""]},
    {q: "By which route is the rotavirus vaccine given?", lvl: 1, opts: ["Intramuscular", "Intradermal", "Oral", "Subcutaneous"], a: 2, r: "The **rotavirus vaccine** is oral, despite its syringe-like applicator. (Sec. VIII)", w: ["This was the mistaken assumption.", "Not the route of rotavirus vaccine.", "", "Not the route of rotavirus vaccine."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A doctor prescribes the ideal antibiotic, but the family skips it because it costs two days of wages. What did the doctor fail to consider?", lvl: 3, opts: ["Antibiotic sensitivity", "Socioeconomic capability", "Weight-based dosing", "Cultural superstition"], a: 1, r: "A good doctor prescribes within the patient's socio-economic capabilities. (Sec. III)", w: ["The drug was ideal.", "", "Nothing suggests a wrong dose.", "Cost, not belief, was the barrier."]},
    {q: "A 10-week-old received the first pentavalent dose at 6 weeks. When is the third dose due?", lvl: 3, opts: ["12 weeks", "14 weeks", "6 months", "9 months"], a: 1, r: "Dose 2 is today and dose 3 is at 14 weeks. (Sec. V)", w: ["Interval is 4 weeks, not 2.", "", "Too late for the stated schedule.", "This is the measles schedule."]},
    {q: "A town has many wasted toddlers admitted each year. Beds and drugs are adequate. Which intervention best fits the lecture?", lvl: 4, opts: ["More hospital beds for wasting", "Statins for all of the toddlers", "A larger emergency department", "Routine community weigh-ins"], a: 3, r: "Weigh-ins with **monitoring charts** detect malnutrition before hospitalization. (Sec. V)", w: ["This treats late disease.", "Unrelated to malnutrition.", "Curative, not preventive.", ""]},
    {q: "Dr. A runs a busy clinic in a barangay and sees only those who come. How is Dr. A classified?", lvl: 3, opts: ["Community pediatrician", "Tertiary care pediatrician", "Developmental pediatrician", "Community-based pediatrician"], a: 3, r: "Serving clinic visitors only is community-based practice. (Sec. VI)", w: ["This requires affecting a larger population.", "The clinic is outside a tertiary center.", "A subspecialty, not described here.", ""]},
    {q: "Four pupils of one school have primary TB. Families are screened and are all negative. What is the best next step?", lvl: 4, opts: ["Isolate the four pupils for six months", "Repeat screening of the families only", "Search for an adult source near school", "Close the case as a coincidence"], a: 2, r: "As in Batangas, look for the infectious adult around the school, such as a store owner. (Sec. VI)", w: ["Children with TB are generally not infectious.", "They are negative; widen the search.", "", "Four cases in one school need a source."]},
    {q: "A program ships oral vaccines, but coverage stays low and vials expire. Staff say they \"had no needles\". Which program step failed?", lvl: 4, opts: ["Procurement of the vaccine stock", "Training of the health workers", "Acceptance by the mothers", "Efficacy of the vaccine itself"], a: 1, r: "The staff mistook an oral vaccine for an injectable; training and monitoring were missing. (Sec. VIII)", w: ["The vaccines arrived.", "", "No refusal is described.", "It was never given."]},
    {q: "A mother panics and rushes to the ER for each mild cold. According to the lecturer, what is the remedy?", lvl: 3, opts: ["Tell her to stop visiting the hospital", "Give antibiotics for each cold", "Refer her to a psychiatrist", "Teach when to seek consultation"], a: 3, r: "Empowered parents know when to consult; panic shows missing education. (Sec. VIII)", w: ["This makes her afraid to come.", "Not indicated and not empowering.", "Education comes first.", ""]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "All describe community pediatrics EXCEPT:", lvl: 3, opts: ["Priority to underserved children", "Attention to political factors", "Focus on curative inpatient care", "Partnership with local resources"], a: 2, r: "Pattern: NOT item. The field stresses **prevention, early intervention and collaboration**. (Sec. I)", w: ["Part of the scope.", "Part of the scope.", "", "Part of the emphasis."]},
    {q: "A premature baby is born in a village with no power. The hospital is 6 hours away. Which local innovation meets the immediate need?", lvl: 3, opts: ["BRAT diet", "Bamboo incubator", "Community weigh-in", "Pentavalent vaccine"], a: 1, r: "Pattern: barrier to response. The need is **thermal regulation** without electricity. (Sec. II)", w: ["For diarrhea in older children.", "", "For malnutrition.", "Begins at 6 weeks."]},
    {q: "Two villages have the same clinic and staff. Infant deaths are double in the one with no safe water and far from the city. What best explains the gap?", lvl: 4, opts: ["Quality of the physicians", "Social determinants of health", "Genetic susceptibility", "Vaccine potency"], a: 1, r: "Pattern: exclusion. Equal medical care leaves environmental and economic factors. (Sec. III)", w: ["Staffing is the same.", "", "No evidence is offered.", "The clinic is the same."]},
    {q: "Mothers in a village deliver only with a hilot. What action follows Del Mundo's approach?", lvl: 3, opts: ["File a case against the hilot", "Ban home visits by midwives", "Move all mothers to Manila", "Train and integrate the hilot"], a: 3, r: "Pattern: next best step. **Hilots** are trusted and should be integrated into primary care. (Sec. III)", w: ["This loses community trust.", "Midwives are part of the solution.", "Not realistic for the resources.", ""]},
    {q: "A 15-month-old has no records. The mother recalls \"three injections in the first four months and one at 9 months\". Which vaccine of the EPI list is he most likely missing?", lvl: 4, opts: ["Pentavalent series", "Measles at 9 months", "DPT series", "MMR at 1 year"], a: 3, r: "Pattern: schedule reasoning. The 9-month dose is measles; **MMR** is at 1 year. (Sec. V)", w: ["The three early injections fit this series.", "He had one at 9 months.", "DPT is within the pentavalent doses.", ""]},
    {q: "A 2-year-old has delayed speech, irritability and no interest in toys, but watches a phone all day. Hearing is normal. What is the best first advice?", lvl: 3, opts: ["Give him his own tablet for learning", "Keep the phone only in the bedroom", "Remove gadgets and encourage play", "Start a statin for obesity risk"], a: 2, r: "Pattern: cause-directed step. The signs match **gadget addiction**; no gadgets below 2 years and restricted time after. (Sec. V)", w: ["Buying gadgets for kids is discouraged.", "No devices in the bedroom.", "", "No indication is described."]},
    {q: "A group visits an Aeta community, surveys water sources, weighs children and lists the gaps. Which key activity is this?", lvl: 3, opts: ["Early intervention", "Community assessment", "Advocacy", "Collaboration"], a: 1, r: "Pattern: classification to scenario. Finding needs and areas for action is **community assessment**. (Sec. V)", w: ["This addresses a found delay or disability.", "", "This pushes for policy and resources.", "This is work with other agencies."]},
    {q: "A 5-year-old survivor of dengue lives in an area with yearly outbreaks. Treating each child has not reduced cases. Which pillar activity is directed at the outbreak?", lvl: 4, opts: ["Routine weigh-ins of toddlers", "Advocacy for birth spacing", "Bedside fluid therapy alone", "Field monitoring and tracing"], a: 3, r: "Pattern: integration with PFCM. **Epidemiological tracing** of dengue, polio and measles targets the endemic. (Sec. V)", w: ["For malnutrition.", "For low birth weight.", "Treats the individual only.", ""]},
    {q: "A pediatrician notices that five clinic patients have scabies from one evacuation center. She treats them and then plans a program there. Which statement is most accurate?", lvl: 4, opts: ["She remains only community-based", "She neglected the individual patients", "She now acts as a community pediatrician", "She should wait for more cases to come"], a: 2, r: "Pattern: principle to scenario. The clinic children reflect the community, and she acts on the whole population. (Sec. VI)", w: ["Her action goes beyond clinic visitors.", "She treated them first.", "", "Waiting leaves the source."]},
    {q: "A 6-year-old with primary TB improves on treatment, but his younger cousin becomes positive three months later. The boy never coughed. What was missed?", lvl: 4, opts: ["Isolation of the 6-year-old", "An untreated adult contact", "A longer course for the boy", "Rotavirus vaccination"], a: 1, r: "Pattern: barrier to response. Stop adult TB to stop child TB. (Sec. VI)", w: ["Children are generally not infectious.", "", "He is improving.", "Unrelated to TB."]},
    {q: "A mother asks which practice in the first 6 months lowers the chance of asthma and diabetes. The baby is well and has no feeding problem. What do you advise?", lvl: 4, opts: ["Early shift to economical formula", "Breastfeeding until 6 months", "Daily statin for the infant", "Limiting feeds to three a day"], a: 1, r: "Pattern: counseling question. The old trans says **breastfeeding** until 6 months protects against both. (Sec. VII)", w: ["Formula is not at par with breast milk.", "", "Statins are not preventive here.", "This harms growth."]},
    {q: "After a medical mission ends, the feeding program collapses within a month. Which principle was ignored?", lvl: 3, opts: ["Sustainability", "Specialization", "Confidentiality", "Randomization"], a: 0, r: "Pattern: principle to scenario. Projects must continue even when the team leaves. (Sec. VII)", w: ["", "More specialists would not keep it running.", "Not the issue.", "A research concept."]},
    {q: "Which statement does NOT fit the lecturer's reminders?", lvl: 3, opts: ["The child is part of a unit", "The toolkit adapts to local realities", "Patients should be empowered", "A full ward shows a good program"], a: 3, r: "Pattern: NOT item. The goal is to make **hospital beds unnecessary**. (Sec. VIII)", w: ["This is the first reminder.", "This is being resource-aware.", "This is prevention in practice.", ""]},
    {q: "A baby gets the rotavirus vaccine as an intramuscular injection. No reaction is seen. What is the correct interpretation?", lvl: 4, opts: ["Correct route, since it comes in a syringe", "Wrong route, an administration error", "Correct route, but the wrong age", "Harmless and equal to the oral dose"], a: 1, r: "Pattern: safety. **Rotavirus vaccine** is oral, and staff training is needed. (Sec. VIII)", w: ["The applicator misleads but is oral.", "", "The route itself is wrong.", "An injected oral vaccine is not a valid dose."]}
  ]}
], match: [
  {id: "m2-match1", title: "Body and role", left: "Body", right: "Role", pairs: [
    ["CPSP", "National organization promoting community pediatrics"],
    ["PMA section", "Community pediatrics arm of the medical association"],
    ["Council on Community Services and Child Advocacy", "Child health programs council within the PPS"],
    ["National Immunization Program", "Protection from vaccine-preventable diseases"]
  ], extra: ["Screening for metabolic disorders"]},
  {id: "m2-match2", title: "Activity and example", left: "Activity", right: "Example", pairs: [
    ["Early intervention", "Finding a developmental delay early"],
    ["Advocacy", "Asking for policies for children with special needs"],
    ["Community assessment", "Surveying where interventions are needed"],
    ["Health promotion", "Healthy lifestyle programs"],
    ["Training and education", "Teaching midwives and families"]
  ]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m2", value: {title: "M2 · Community Pediatrics", tables: [
  {title: "Community-based against community pediatrician", head: ["Point", "Community-based", "Community"], rows: [
    ["Patient", "Clinic visitors", "Whole community"],
    ["Focus", "Those who come", "All children and youth"],
    ["Tools", "Clinic care", "Programs, partnerships, advocacy"]
  ]},
  {title: "Preventive pillars", head: ["Pillar", "Key action"], rows: [
    ["Immunization", "Vaccine drives, tracing dengue, polio, measles"],
    ["Nutrition", "Community weigh-ins and charts"],
    ["Family planning", "Birth spacing, root causes of teenage pregnancy"]
  ]},
  {title: "EPI facts", head: ["Item", "Fact"], rows: [
    ["Started", "1976 by the DOH"],
    ["OPV", "3 doses"],
    ["DPT", "3 doses"],
    ["Measles", "9 months"],
    ["MMR", "1 year"],
    ["Pentavalent", "6, 10, 14 weeks"]
  ]},
  {title: "Determinants", head: ["Group", "Example"], rows: [
    ["Environmental", "No rural electricity, poor sanitation"],
    ["Economic", "No access to urban tertiary care"],
    ["Traditional care", "Trained hilots"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
