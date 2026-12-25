// PED20 M5 · Adolescent Medicine
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m5", short: "M5 · Adolescent Medicine", meta: "Module 5 · Dr. Liza M. Orseno-Ferrer · July 16, 2026", look: "vivid", sections: [
  {id: "m5-s1", title: "I. Why Adolescents Need Their Own Care", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Liza Orseno-Ferrer. The trans cites Nelson Textbook of Pediatrics, 22nd ed. Its poster figures and table pictures were typed out. Three pictures without lecture content (the photo for the Benz case and Figures No. 9 and 10, cover pictures on teen screening) were left out."},
    {t: "prose", text: "**Adolescence** is the age from **10 to 19 years** in the WHO count. Adolescent morbidity and mortality do **not** primarily stem from organic, biological diseases. They are driven by **behavioral, environmental and psychosocial factors**."},
    {t: "prose", text: "**Unintentional injuries, suicide and homicide** are the leading causes of death in this age group (Contemporary Pediatrics)."},
    {t: "figtext", fig: {slot: "m5-f1", label: "Figure No. 1", caption: "WHO: healthy behaviours that start in adolescence make healthy adults.", describes: "Healthy diet, physical activity, and no tobacco and alcohol use."}, head: "Invest in adolescents", paras: ["Healthy diet, physical activity, and no tobacco or alcohol use begun in adolescence prevent noncommunicable diseases in adults.", "Young people might become our leaders someday. If we keep them healthy, we can expect a healthy adult population."]},
    {t: "figure", slot: "m5-f8", label: "Figure No. 8", caption: "WHO: adolescents are the greatest resource for a society to thrive.", describes: "Investment brings a triple benefit: healthy adolescents now, healthy adults in the future, healthy future generations."},
    {t: "flow", title: "Triple benefit of investing in adolescents", nodes: [
      {t: "Now", sub: "Healthy adolescents"},
      {t: "Later", sub: "Healthy adults in the future"},
      {t: "Next", sub: "Healthy future generations"}
    ], style: "pills"},
    {t: "head", text: "What adolescents say", lvl: 1},
    {t: "list", items: ["\"I want to have a say in decisions about my health.\"", "\"Please respect my privacy.\"", "\"I don't want my parents to know.\"", "\"Don't treat me like a child.\""]},
    {t: "prose", text: "**Adolescents are unique**, and they need quality health services that recognize these needs. **WHO and UNAIDS** set global standards to improve the quality of health services for all adolescents."},
    {t: "table", title: "Making health services adolescent-friendly", head: ["Who", "What they can do"], rows: [
      ["**Health workers**: make adolescents feel welcome and safe", "Be **adolescent competent**, which means trained in adolescent health. Communicate clearly and encourage adolescents to talk openly. Respect their privacy and confidentiality. Empower young people to make decisions about their care"],
      ["**Governments**: make services free or affordable", "Count adolescents (10 to 19 years) as a distinct group in health statistics. Involve them in the design of health policies and programmes that affect them. Support training of health professionals. Ensure that laws and policies protect their health, rights and dignity"],
      ["**Adolescents**: do not hesitate to talk about sensitive topics", "Find out how to access local health services. Ask health workers for more information to help make decisions. Be aware of the rights to privacy and confidentiality. Speak to a trusted adult if they experience discrimination or disrespect. Give feedback to the health centre on how to improve services"]
    ], noFolders: true, widths: [32, 68], pad: "roomy", fromFig: "Figures No. 3, 4 and 5"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does a normal physical examination miss most adolescent risk? 2. Why does adolescent care pay off three times?", answer: "1. The threats are behaviors, places and feelings. They show only in the history, so an interview does more than a stethoscope at this age. 2. Habits formed now protect the teenager today, reduce adult noncommunicable disease later, and shape the health of the children they will raise."}
  ]},
  {id: "m5-s2", title: "II. Action Bundles and Preventive Care, 11 to 21 Years", blocks: [
    {t: "prose", text: "An **action bundle** is a set of interventions at several levels for one health problem. Actions in **bold** have an evidence base in adolescents and young adults. Those marked (promising) do not yet have a strong evidence base."},
    {t: "table", title: "Action bundles by problem", head: ["Problem", "Structural", "Community and family", "Schools", "Health service"], rows: [
      ["Sexual and reproductive health, HIV", "**Legislation**. 18 years as minimum age of marriage, contraception for legal minors, legal abortion (promising)", "**Cash transfers** linked to staying in school. Positive youth development, peer education (promising)", "**Quality secondary education**, **comprehensive sexuality education**, safe schools with clean toilets, school health services with contraceptives", "**Condoms and modern contraception**, including long-acting reversible contraception, early HIV and STI diagnosis and treatment, male circumcision, antenatal to postnatal care. Transition to adult HIV care (promising)"],
      ["Undernutrition", "**Fortification of foods** (iron, folate)", "**Micronutrient supplements**, particularly in pregnancy, protein-energy supplementation, deworming. Cash transfer, nutrition education (promising)", "**Micronutrient supplements**, healthy school meals", "**Screening and micronutrient supplementation**"],
      ["Infectious diseases", "None listed", "Deworming, bed nets (promising)", "**HPV vaccination**. Deworming (promising)", "**Early identification and treatment**, **adolescent vaccination** (HPV, catch-up). Deworming, bed nets, seasonal malaria chemoprevention (promising)"],
      ["Violence", "**Gun control**. Protecting women and homosexual youth, justice reforms, 16 years as minimum age of criminal responsibility (promising)", "Parent skills, positive youth development, gender equality, economic empowerment, group training (promising)", "**Multicomponent interventions** on violent behavior and substance use", "**Trauma care**"],
      ["Unintentional injury", "**Graduated licensing**, **mandatory helmets**, multicomponent traffic control", "Police enforcement of traffic injury control (promising)", "None listed", "**Trauma care**, including first responders such as ambulances"],
      ["Alcohol and illicit drugs", "**Limits on sales** to underage adolescents, taxation, drunk-driving laws, diversion from youth justice. Graduated drinking (promising)", "Parent-child communication, needle-syringe access, mentoring (promising)", "Alcohol-free policies (promising)", "Risk screening and motivational interviewing (promising)"],
      ["Tobacco", "**Taxation, pricing and advertising control**, youth access restriction, smoke-free air laws", "Parent skills and communication (promising)", "Smoke-free policies (promising)", "Routine screening and motivational interviewing (promising)"],
      ["Mental disorders and suicide", "**Restriction of access to means**", "Gatekeeper training (promising)", "Educational interventions, gatekeeper training, school mental health services (promising)", "**Practitioner training in depression**. Routine assessment of mental health, self-harm and suicide risk (promising)"],
      ["Chronic physical disorders", "None listed", "Peer support (promising)", "School-based health services (promising)", "Self-management, transition to adult healthcare (promising)"],
      ["Overweight and obesity", "Taxation of high-sugar, high-salt and high-fat foods. Food labels, limits on fast-food advertising (promising)", "Opportunities for daily physical activity (promising)", "Multicomponent education on diet and physical activity (promising)", "**Manage comorbidities** of obesity"]
    ], noFolders: true, widths: [13, 22, 22, 21, 22], pad: "tight", minW: 900, fromFig: "Table No. 1", caption: "Typed from the pasted Nelson Table 150.4."},
    {t: "prose", text: "The source table has two more columns. **Social marketing**: advertising restrictions and anti-tobacco campaigns have evidence, while campaigns that build knowledge, awareness and mental health literacy are promising. **Electronic and mobile health**: targeting knowledge, attitudes and risk behaviors, text messages for quitting tobacco, electronic mental health interventions, and personalized feedback on weight, all promising."},
    {t: "prose", text: "**HIV** is human immunodeficiency virus, **HPV** is human papillomavirus, and **STI** is sexually transmitted infection."},
    {t: "table", title: "Preventive healthcare for 11 to 21-year-olds", head: ["Item", "Periodicity and indication"], rows: [
      ["History, body mass index, blood pressure", "**Annual**"],
      ["Vision", "At 12 and 15 years, or if risk assessment is positive"],
      ["Hearing", "Audiometry, including 6,000 and 8,000 Hz, once at 11 to 14, once at 15 to 17 and once at 18 to 21 years"],
      ["Developmental surveillance, psychosocial and behavioral assessment", "**Annual**"],
      ["Depression screening", "Annual for **12 years and older**"],
      ["Tobacco, alcohol and drug use", "If risk assessment is positive"],
      ["Physical examination, immunization", "**Annual**"],
      ["Hematocrit or hemoglobin, tuberculin test", "If risk assessment is positive"],
      ["Dyslipidemia", "Once at 9 to 11 and once at **17 to 21** years"],
      ["STI screening", "If sexually active"],
      ["HIV screening", "Once between **15 and 18** years. Earlier and annually if risk is positive"],
      ["Cervical dysplasia", "Beginning at 21 years"],
      ["Oral health", "Annual, refer to a dental home"],
      ["Anticipatory guidance", "**Annual**"]
    ], noFolders: true, widths: [42, 58], pad: "snug", fromFig: "Table No. 2", caption: "Bright Futures/American Academy of Pediatrics, typed from the pasted Nelson Table 151.1."},
    {t: "figure", slot: "m5-f6", label: "Figure No. 6", caption: "Childhood Immunization Schedule 2023, as pasted in the trans.", describes: "Bars for adolescents: Td or Tdap once in adolescence, yearly influenza, HPV series from 9 years, and catch-up of MMR, varicella and hepatitis A."},
    {t: "note", label: "AI suggests", text: "The labels of this 2023 figure do not line up with their bars (MMR bars sit on the JEV row), and it holds the odd phrase two anecdotes for the live hepatitis A vaccine. Use the 2026 chart in Module 4 for dates."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is hearing tested at 6,000 and 8,000 Hz in teenagers? 2. Why does restricting access to means reduce suicide?", answer: "1. Loud music damages the high-frequency hair cells first. A standard test at speech frequencies would miss early loss. 2. Many attempts are impulsive and brief. If the lethal means is not at hand during the crisis, the urge often passes."}
  ]},
  {id: "m5-s3", title: "III. The HEADSS Interview: Setting the Stage", blocks: [
    {t: "prose", text: "The **HEADSS assessment**, originally formulated by **Cohen et al.**, is a standardized, progressive interviewing framework. It is the **review of systems for adolescents**: a specialized review that evaluates how an adolescent navigates daily life."},
    {t: "prose", text: "The conversation moves from **non-threatening subjects to highly sensitive areas**, so that the clinician gathers useful data while preserving rapport."},
    {t: "head", text: "Who conducts it", lvl: 1},
    {t: "prose", text: "Health professionals who work with adolescents: pediatricians, family physicians, school nurses, social workers, psychologists and psychiatrists."},
    {t: "head", text: "Logistics", lvl: 1},
    {t: "prose", text: "The success of the interview depends entirely on the **physical and psychological setup** of the room."},
    {t: "flow", title: "The split visit", nodes: [
      {t: "Joint interview", sub: "Parent and teen"},
      {t: "Split interview", sub: "Parent steps out"},
      {t: "Private HEADSS", sub: "Teenager alone"}
    ]},
    {t: "list", items: ["**Split the visit**: always begin with the parent or guardian present for the initial medical history.", "**The hand-off**: move to a private segment midway. Frame it to parents as a **routine clinical practice** that fosters independent healthcare skills.", "If the teenager is comfortable with the parent present, you do not need to ask the parent to step out."]},
    {t: "head", text: "The confidentiality monologue", lvl: 1},
    {t: "prose", text: "You must outline the boundaries of privacy before asking sensitive questions (AMA Journal of Ethics). Establish clear boundaries from the beginning."},
    {t: "case", label: "Script", prompt: "How do you say it to the patient?", answer: "\"Everything we discuss here is completely confidential between you and me. I will not share this information with your parents or teacher. However, if you tell me that someone is hurting you, that you plan to hurt yourself, or that you plan to hurt someone else, I must break confidentiality to ensure everyone's safety. Do you have any questions about how that works?\"", rationale: "The promise comes first, then the limits, then a chance to ask."},
    {t: "checks", title: "When confidentiality must be broken", items: [
      {t: "Someone is hurting the patient", sub: "Abuse"},
      {t: "The patient plans to hurt self", sub: "Self-harm or suicide"},
      {t: "The patient plans to hurt someone else", sub: "Homicidal intent"}
    ], tone: "warn"},
    {t: "prose", text: "The three exceptions are abuse, self-harm and homicidal intent."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why state the limits before and not after a disclosure? 2. Why tell the parent that the private talk is routine?", answer: "1. If the patient learns only afterwards that a secret will be shared, trust is lost. Knowing the rules first makes the disclosure a choice. 2. A parent asked to leave without reason may feel accused or alarmed. A routine applies to all, so nobody is singled out."}
  ]},
  {id: "m5-s4", title: "IV. HEEADSSS: What to Ask", blocks: [
    {t: "prose", text: "The classic framework runs from **low stigma** (home, education, activities) to **high stigma** (drugs, sexuality, suicidality). Contemporary practice expanded the acronym to **HEEADSSS**, adding **safety and social media**, to capture modern adolescent health risks."},
    {t: "flow", title: "From low to high stigma", nodes: [
      {t: "Home", sub: "Low stigma"},
      {t: "Education", sub: ""},
      {t: "Activities", sub: ""},
      {t: "Drugs", sub: "High stigma"},
      {t: "Sexuality", sub: ""},
      {t: "Suicidality", sub: ""}
    ], style: "pills"},
    {t: "table", title: "Questions by domain", head: ["Domain", "What to ask"], rows: [
      ["**Home**", "Where do you live, and who lives with you? What are relationships like? Divorce? Do you have your own room, or whom do you share with? Is your privacy respected? How do you get along with your parents and siblings? Over what issues do arguments occur? Are there rules to follow? How does parental discipline take place? To whom do you tell your problems and secrets?"],
      ["**Education and employment**", "Do you go to school, which one, what grade? How are you doing? What subjects do you like the least and most? What are your grades? How do you get along with teachers and classmates? Is there bullying, and did you encounter any? If out of school, do you work, full time or part time?"],
      ["**Activities**", "What do you do with your free time, after school and for fun? With whom? Do you hang out with friends from in and outside of school? How much time do you spend on social media, and do you practice safety measures? Any hobbies or interests? What books, music or dance do you like?"],
      ["**Drugs, alcohol, tobacco**", "A lot of young people smoke or experiment with party drugs. Do you have friends or family members who do these? If yes, did you ever try to quit?"],
      ["**Sexuality**", "Are you, or have you been, in a relationship, with a boy or a girl? A lot of young people now have sex early. How do you feel about it? Do you have experience with it? Any vaginal or penile discharge, or itchiness? Has anybody touched your private parts without your consent?"],
      ["**Suicidality and depression**", "Do you have sleep or eating problems? Problems with self-image? Do you ever feel sad and bored for a long time? Empty, hopeless, helpless? Do you have someone to confide in? How do you feel about young people ending their own lives, and do you have friends who did? Have you ever thought about hurting yourself or others? Have you tried, and how many times?"],
      ["**Safety**", "Hazardous activities like fraternity or gang fights? Helmet, seatbelt, sports gear? Do you drive intoxicated? Text or call while driving, walking or crossing? Do you obey traffic rules and use foot bridges or pedestrian lanes?"]
    ], noFolders: true, widths: [20, 80], pad: "roomy"},
    {t: "note", label: "AI explains", text: "The drug and sexuality questions open with what many young people do. This is called **normalizing**. It moves the topic from accusation to common experience, so the patient can answer without losing face."},
    {t: "head", text: "Doc's story: ask before you assume", lvl: 1},
    {t: "list", items: ["A mother kept buying pants for a daughter who preferred them to skirts, and came for confused sexuality. Doc: whatever you cultivate will grow. The mother returned and said that her child rebelled more after the talk. Doc: at least you did your part.", "The patient had **rheumatic heart disease** and later came back **pregnant at 13 years old**. She could not tell her mother.", "Doc asked whether she really gave consent, whether the boyfriend forced her, where it happened, and if it was repeated, in order to **rule out rape**. She was referred to the **OB**.", "Lesson: active listening, empathic communication and a youth-centered approach. Go to the level that the patient can reach, and avoid yes-or-no questions."]},
    {t: "note", label: "AI suggests", text: "Consent as stated by the patient is not the legal test at this age. RA 11648 (2022) set the age of sexual consent in the Philippines at 16 years, with a narrow exemption for close-in-age peers that never applies below 13. A pregnant 13-year-old also needs referral to a child protection unit and reporting under the law."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why ask about friends' drug use before the patient's own? 2. Why are yes-or-no questions poor in this interview?", answer: "1. It is less threatening and reveals the environment. Many teenagers will speak about friends first and then about themselves. 2. They invite a single word and suggest the wanted answer. Open questions let the patient give the story that reveals coercion, sadness or risk."}
  ]},
  {id: "m5-s5", title: "V. Case Study: Benz", blocks: [
    {t: "prose", text: "**Benz** is an **11-year-old boy** referred for social isolation. He had behavioral difficulties at home and did not adhere to the boundaries set by his parents. His mother labeled him a troublemaker."},
    {t: "table", title: "What the case gives", head: ["Area", "Findings"], rows: [
      ["**School**", "Oppositional, with inappropriate behavior. Frequently interferes with teaching. Teachers and other parents complain. Behavior described as aggressive and violent"],
      ["**Social**", "Wants to socialize, but is **clumsy and aggressive** in his attempts to initiate contact. No friends. On occasion, a **victim of bullying**"],
      ["**Play**", "Inappropriate and fear-provoking: **animal amputations**, made and collected **poisons**, destroyed objects, and **set fires**"],
      ["**Infancy**", "Full term, a quiet baby. In the first 3 months he was **unresponsive to cuddles and hugs**, and never cried"],
      ["**Father**", "44 years old, had a difficult childhood. Indifferent to the children's problems, verbally violent toward his wife and son, less so to his daughters"],
      ["**Mother**", "41 years old, describes a close relationship with her children. Usually **covers up** for Benz's difficulties and makes excuses for his violent outbursts"]
    ], noFolders: true, widths: [18, 82], pad: "snug"},
    {t: "case", label: "Question", prompt: "What is your diagnosis?", answer: "The trans gives no final label. Doc's point: the family and its dynamics are very important, and a child raised in a particular family dynamic will react in this way.", rationale: "Read the child together with the family."},
    {t: "note", label: "AI suggests", text: "The pattern of animal cruelty, fire-setting, destruction of property and violation of rules fits **conduct disorder**, childhood-onset type (before age 10). The early lack of response to cuddling and the clumsy social approach call for an evaluation for autism spectrum disorder as well."},
    {t: "table", title: "Applying HEEADSSS to Benz", head: ["Domain", "Finding"], rows: [
      ["Home", "Verbal violence, indifferent father, mother who excuses"],
      ["Education", "Disruptive, oppositional, bullied"],
      ["Activities", "Harmful, solitary play"],
      ["Safety", "Fire, poisons, violence to animals"],
      ["Not in the history", "Drugs, sexuality, depression and suicidality: still to be asked"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is the mother's covering up harmful even if loving? 2. Why is cruelty to animals more serious than disobedience?", answer: "1. It removes consequences, so the boundary is never learned. It also delays the referral. 2. Disobedience resists rules. Cruelty violates the welfare of another living thing, a marker of conduct disorder and later violence."}
  ]},
  {id: "m5-s6", title: "VI. Managing Adolescents and Clinical Roles", blocks: [
    {t: "prose", text: "Based on guidelines of the **American Academy of Pediatrics (AAP)** and the Journal of Pediatric Health Care, adolescent care needs a distinct shift from traditional pediatric care."},
    {t: "table", title: "Two frameworks of care", head: ["Feature", "Traditional pediatric care", "Adolescent care, 12 to 21 years"], rows: [
      ["Center (key)", "**Parent-centered**", "**Youth-centered**, developmentally appropriate"],
      ["Who answers", "The parent", "The patient"],
      ["Tone", "Speaks to the parent about the child", "Formal, but not very distant"]
    ]},
    {t: "table", title: "Clinical roles of the primary care provider", head: ["Role", "What it means"], rows: [
      ["**The common thread**", "Provides **continuous, accessible care** as the patient undergoes rapid physical, emotional and social transitions"],
      ["**The whole patient evaluator**", "Assesses comprehensive health, blending physical wellness with deep **psychosocial evaluation**"],
      ["**The empowerment advocate**", "Gradually **coaches** the adolescent to take personal responsibility for medical choices and appointments"],
      ["**The family partner**", "Navigates the delicate shift from **parental management to patient autonomy**, while keeping families constructively involved"],
      ["**The care quarterback**", "**Coordinates** specialized, multidisciplinary care for complex conditions like eating disorders, chronic illnesses or severe mental health issues"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "note", label: "Doc said", text: "Parents should not be passive. As physicians, we should include the parents when it comes to providing care for the children."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is autonomy given gradually? 2. Why call the doctor a quarterback?", answer: "1. Planning and impulse control mature into the twenties. The teenager can decide with coaching, but may not yet manage a chronic illness alone. 2. In football the quarterback directs the play. The primary doctor does not do each specialist's job but makes sure that all move toward one plan."}
  ]},
  {id: "m5-s7", title: "VII. Essential Clinical Screening Tools", blocks: [
    {t: "table", title: "Screening tools for adolescents", head: ["Tool", "What and when"], rows: [
      ["**HEEADSSS interview**", "Psychosocial review, every visit"],
      ["**Mental health screens**", "Annual, routine screening for **depression and anxiety**, 12 to 18 years"],
      ["**Sexual history (5 Ps)**", "Standardized dialogue from the Centers for Disease Control and Prevention (CDC)"],
      ["**Body mass index (BMI)**", "Annual monitoring"],
      ["**Chlamydia and gonorrhea**", "Non-invasive, **urine-based DNA** screening in sexually active individuals"],
      ["**Hypertension**", "Blood pressure read by age, gender and height-specific **percentiles**"],
      ["**Scoliosis**", "**Adams forward bend test** during the peak growth spurt, to detect spinal rotation"],
      ["**Anemia**", "Routine hematocrit or hemoglobin for **females after menarche**, due to menstrual blood loss"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "checks", title: "The 5 Ps of the sexual history", items: [
      {ic: "P", t: "Partners", sub: ""},
      {ic: "P", t: "Practices", sub: ""},
      {ic: "P", t: "Protection from STIs", sub: ""},
      {ic: "P", t: "Past history of STIs", sub: ""},
      {ic: "P", t: "Pregnancy intention", sub: ""}
    ], tone: "accent"},
    {t: "prose", text: "The 5 Ps are partners, practices, protection from STIs, past history of STIs, and pregnancy intention."},
    {t: "prose", text: "In the **Adams forward bend test**, the patient bends forward at the waist with the knees straight. A **rib hump** on one side shows spinal rotation, the sign of structural **scoliosis**, which is sideways curvature of the spine."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is scoliosis checked at the peak of the growth spurt? 2. Why does a curve show better when bending? 3. Why use urine for Chlamydia screening?", answer: "1. The curve worsens fastest while the spine is growing quickly. Bracing helps only before growth ends. 2. Rotation turns the ribs backward on the convex side. Bending removes the muscle bulk and posture that hide it when standing. 3. Most infections are silent, and a urine test avoids a pelvic examination, so more teenagers accept it."}
  ]},
  {id: "m5-s8", title: "VIII. Direct Overview of Care Delivery", blocks: [
    {t: "table", title: "Care delivery by clinical domain", head: ["Domain", "Evidence-based approach", "Practice and guidelines"], rows: [
      ["**Confidentiality**", "**Mandatory private interviews** during every visit", "Offer a confidential space for sensitive topics, overriding parental presence unless **abuse, self-harm or homicidal intent** is disclosed"],
      ["**Medication adherence**", "Address cognitive development stages directly", "Use clear, **non-jargon** verbal and written instructions. Confirm the understanding and expectations of the **patient**, not just the parents"],
      ["**Reproductive health**", "Direct counseling on sexual well-being", "Open access to family planning information, prioritizing **long-acting reversible contraceptives (LARCs)**"],
      ["**Substance and risk use**", "Direct, **non-punitive** risk counseling", "Use tools like the **RAAPS questionnaire** to evaluate alcohol or drug abuse, focusing on how substance use alters judgement"]
    ], noFolders: true, widths: [20, 32, 48], pad: "snug", minW: 560},
    {t: "prose", text: "**LARCs** are the implant and the intrauterine device, which work for years without daily effort. **RAAPS** stands for Rapid Assessment for Adolescent Preventive Services."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are LARCs preferred over daily pills in teenagers? 2. Why confirm the understanding of the patient and not only of the parent? 3. Why does punitive talk about drugs backfire?", answer: "1. Their effect does not depend on remembering a dose. Typical-use failure is therefore far lower. 2. The adolescent is the one who will take or skip the drug at school. If only the parent understands, adherence fails out of sight. 3. It ends honesty. A teenager who feels judged hides the use and loses the chance for help."}
  ]},
  {id: "m5-s9", title: "IX. Persistent Barriers to Care", blocks: [
    {t: "table", title: "System barriers", head: ["Barrier", "Why it matters"], rows: [
      ["**Time constraints**", "Traditional pediatric practice gives limited time per patient, while a thorough psychosocial assessment needs extended, unhurried communication"],
      ["**Inadequate residency training**", "Many general practitioners feel underprepared or lack specific training, which limits their comfort with eating disorders or gender identity exploration"],
      ["**Transition failures**", "Poor structured communication when youth with complex chronic conditions move from pediatric specialists to adult-focused primary care"]
    ], noFolders: true, widths: [32, 68], pad: "snug"},
    {t: "columns", head: ["Barriers felt by the adolescent", "Barriers from outside"], cols: [
      ["Confidentiality and privacy concerns", "Lack of awareness and knowledge", "Stigma and embarrassment"],
      ["Financial barriers", "Negative attitudes of healthcare providers"]
    ], caption: "Typed from Figure No. 11, barriers to healthcare for adolescents."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do teenagers with chronic illness get worse at 18 to 21? 2. Why is fear about confidentiality the first barrier to remove?", answer: "1. They leave a pediatric team that managed everything and enter an adult clinic that expects independence. Without a handover, follow-up and drugs lapse. 2. A patient who expects parents to be told will not come at all, so no other service can help."}
  ]},
  {id: "m5-s10", title: "X. Parental Empowerment and Support", blocks: [
    {t: "note", label: "Doc said", text: "Family is very important. We need to empower the parents."},
    {t: "prose", text: "**Parental support** is the key to unlocking students' emotional well-being and mental health."},
    {t: "list", items: ["Koneksyon Magulang-Anak: Susi sa Emosyonal na Kalusugan (the parent-child connection is the key to emotional health)", "Kalingang Magulang, Isipang Tama (parental care, a sound mind)"]},
    {t: "columns", head: ["What to do about gadgets", "Tell-tale signs", "Medical risks"], cols: [
      ["Restrict screen time", "No gadgets to kids less than 2 years", "No devices in the bedroom", "Encourage physical activity", "No buying gadgets for kids"],
      ["No interest in other activities", "Poor interpersonal skills", "Delayed speech development", "Irritability, aggression"],
      ["Back and spine", "Mind", "Sleep", "Eyesight", "Obesity"]
    ], caption: "Typed from Figure No. 12, gadget addiction in kids. The devices trigger aches in children as young as 3."},
    {t: "prose", text: "**Gadget addiction** is the obsessive use of devices that crowds out other activities."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why support the parents when the patient is the teenager? 2. Why keep devices out of the bedroom?", answer: "1. The teenager goes home to them each day. A connected parent notices change early and carries out the plan. 2. Light and alerts delay sleep, and use there is unsupervised. Poor sleep then worsens mood and school work."}
  ]},
  {id: "m5-final", title: "XI. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["Leading causes of death: unintentional injuries, suicide, homicide.", "HEADSS: low stigma first, high stigma last; HEEADSSS adds safety and social media.", "Joint interview → parent steps out → private interview.", "Break confidentiality for abuse, self-harm, homicidal intent.", "5 Ps: partners, practices, protection, past STIs, pregnancy intention.", "Adams forward bend test → scoliosis at peak growth spurt.", "Hemoglobin after menarche; depression screening yearly from 12 years.", "Three barriers: time, training, transition."]}
  ]}
], summary: ["## I. Why Adolescents", "Deaths → injuries, suicide, homicide", "Drivers → behavior, environment, psychosocial", "WHO age → 10 to 19 years", "Triple benefit → now, future adults, next generation", "## II. Bundles and Preventive Care", "Annual → history, BMI, blood pressure, examination", "Vision 12 and 15 years", "Depression yearly from 12 years", "HIV once at 15 to 18 years", "Dyslipidemia 9 to 11 and 17 to 21 years", "Cervical dysplasia from 21 years", "## III. Setting the Stage", "HEADSS → Cohen, review of systems for adolescents", "Joint → split → private", "Say the limits before sensitive questions", "## IV. HEEADSSS", "Low stigma → home, education, activities", "High stigma → drugs, sexuality, suicidality", "Added → safety, social media", "Open questions, active listening", "## V. Benz", "11 years, animal cruelty, fire-setting, poisons", "Violent father, mother who covers up", "Family dynamics shape behavior", "## VI. Roles", "Parent-centered → youth-centered from 12 to 21 years", "Common thread → continuity", "Quarterback → coordination", "Family partner → shift to autonomy", "## VII. Screening", "5 Ps → sexual history", "Urine DNA → Chlamydia and gonorrhea", "Adams test → spinal rotation", "Hemoglobin → females after menarche", "## VIII. Care Delivery", "Private interview every visit", "Non-jargon instructions, check the patient", "LARCs prioritized", "RAAPS → non-punitive risk counseling", "## IX. Barriers", "Time, training, transition", "Privacy, awareness, stigma, money, provider attitudes", "## X. Parents", "Empower and involve the parents", "No gadgets below 2 years", "## Commonly confused", "Whole patient evaluator assesses, care quarterback coordinates", "Empowerment advocate coaches the teen, family partner works with parents", "HEADSS is classic, HEEADSSS adds eating or employment and safety", "5 Ps are for sexual history, RAAPS for risk behavior"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "What mainly drives adolescent morbidity and mortality?", lvl: 1, opts: ["Behavioral and psychosocial factors", "Congenital malformations", "Chronic degenerative diseases", "Bacterial infections of the lungs"], a: 0, r: "They are **not** primarily due to organic disease. (Sec. I)", w: ["", "A problem of early life.", "A problem of older adults.", "Not the main driver at this age."]},
    {q: "Which is among the leading causes of death in adolescents?", lvl: 1, opts: ["Pneumonia", "Leukemia", "Tuberculosis", "Suicide"], a: 3, r: "**Unintentional injuries, suicide and homicide** lead. (Sec. I)", w: ["Leads in young children.", "Not in the top three given.", "Not in the top three given.", ""]},
    {q: "What does adolescent competent mean?", lvl: 2, opts: ["Licensed as a psychiatrist", "Younger than 30 years old", "Able to speak local slang words", "Trained in adolescent health"], a: 3, r: "WHO asks **health workers** to get this training. (Sec. I)", w: ["No such requirement.", "Age of the worker is irrelevant.", "Clear communication is asked, not slang.", ""]},
    {q: "From what age is annual depression screening advised?", lvl: 1, opts: ["9 years", "15 years", "12 years", "21 years"], a: 2, r: "Annual for **12 years and older**. (Sec. II)", w: ["Start of dyslipidemia screening.", "Start of the HIV screening window.", "", "Start of cervical screening."]},
    {q: "Which intervention on suicide has an evidence base in adolescents?", lvl: 2, opts: ["Restricting access to means", "Gatekeeper training", "Peer support groups", "Electronic mental interventions"], a: 0, r: "It is the **structural** action in bold. (Sec. II)", w: ["", "Promising only.", "Listed for chronic disorders.", "Promising only."]},
    {q: "Who originally formulated the HEADSS assessment?", lvl: 1, opts: ["Cohen et al.", "Freud et al.", "Erikson et al.", "Dr. Fe del Mundo"], a: 0, r: "**Cohen et al.** formulated it as a progressive framework. (Sec. III)", w: ["", "Psychosexual theory.", "Psychosocial stages.", "Community pediatrics."]},
    {q: "When are the limits of confidentiality explained?", lvl: 1, opts: ["After a disclosure", "Only if the parent asks", "Before sensitive questions", "At the end of the visit"], a: 2, r: "The **monologue** comes before the sensitive part. (Sec. III)", w: ["Trust would be broken.", "It is owed to the patient.", "", "Too late."]},
    {q: "Which disclosure allows you to keep confidentiality?", lvl: 2, opts: ["A plan to take pills tonight", "A first cigarette with friends", "A stepfather who hits him", "A plan to stab a classmate"], a: 1, r: "Only **abuse, self-harm and homicidal intent** break it. (Sec. III)", w: ["Self-harm.", "", "Abuse.", "Homicidal intent."]},
    {q: "Which domain is asked first in HEADSS?", lvl: 1, opts: ["Home", "Drugs", "Sexuality", "Suicidality"], a: 0, r: "**Home** is a low-stigma opener. (Sec. IV)", w: ["", "High stigma.", "High stigma.", "High stigma, asked late."]},
    {q: "What did contemporary practice add to HEADSS?", lvl: 2, opts: ["Safety and social media", "Sleep and spirituality", "Surgery and siblings", "Sports and scholarships"], a: 0, r: "**HEEADSSS** captures modern risks. (Sec. IV)", w: ["", "Not the stated addition.", "Not the stated addition.", "Not the stated addition."]},
    {q: "Which role coordinates multidisciplinary care for an eating disorder?", lvl: 1, opts: ["Common thread", "Family partner", "Empowerment advocate", "Care quarterback"], a: 3, r: "The **quarterback** directs the specialists. (Sec. VI)", w: ["Gives continuity.", "Works on the parent-patient shift.", "Coaches the patient.", ""]},
    {q: "What is the main shift from childhood to adolescent care?", lvl: 2, opts: ["Outpatient to inpatient", "Parent-centered to youth-centered", "Preventive to curative", "Family to school-centered"], a: 1, r: "The framework becomes **youth-centered** at 12 to 21 years. (Sec. VI)", w: ["Not the point.", "", "Prevention stays.", "School is only one domain."]},
    {q: "Which is NOT one of the 5 Ps?", lvl: 1, opts: ["Parents", "Partners", "Practices", "Protection from STIs"], a: 0, r: "Partners, practices, protection, past STIs, pregnancy intention. (Sec. VII)", w: ["", "Included.", "Included.", "Included."]},
    {q: "What does the Adams forward bend test detect?", lvl: 1, opts: ["Spinal rotation", "Hip dislocation", "Leg length gap", "Lumbar disc disease"], a: 0, r: "It screens for **scoliosis**. (Sec. VII)", w: ["", "Tested by Ortolani and Barlow.", "Not its purpose.", "Tested by leg raising."]},
    {q: "Which screening is preferred for Chlamydia in a sexually active boy?", lvl: 2, opts: ["Blood culture", "Stool examination", "Chest X-ray", "Urine-based DNA test"], a: 3, r: "It is **non-invasive**. (Sec. VII)", w: ["Not used.", "Not used.", "Not used.", ""]},
    {q: "What does the RAAPS questionnaire evaluate?", lvl: 1, opts: ["Bone age", "Autism features", "Substance and risk use", "Drug allergies"], a: 2, r: "Used with **non-punitive** counseling. (Sec. VIII)", w: ["A radiograph does this.", "M-CHAT does this.", "", "History does this."]},
    {q: "Which contraceptives are explicitly prioritized for adolescents?", lvl: 2, opts: ["LARCs", "Daily pills", "Tubal ligation", "Calendar method"], a: 0, r: "**Long-acting reversible contraceptives** do not depend on daily adherence. (Sec. VIII)", w: ["", "Depend on memory.", "Permanent.", "High failure rate."]},
    {q: "Which is a transition failure?", lvl: 1, opts: ["No handover to adult care", "A visit that is too short", "A doctor untrained in eating disorders", "A teenager ashamed to consult"], a: 0, r: "Poor **structured communication** when leaving pediatrics. (Sec. IX)", w: ["", "Time constraint.", "Training gap.", "Stigma."]},
    {q: "Below what age should no gadgets be given?", lvl: 1, opts: ["5 years", "10 years", "2 years", "6 months"], a: 2, r: "The chart advises **no gadgets** to kids less than 2 years. (Sec. X)", w: ["Not the stated limit.", "Not the stated limit.", "", "Too early a limit."]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A mother refuses to leave when you ask to speak with her 14-year-old alone. What is the best reply?", lvl: 3, opts: ["Your son must be hiding something", "The law forbids you from staying", "It is routine at this age", "We can skip that part of the visit today"], a: 2, r: "Framing it as routine practice that builds independence lowers alarm. (Sec. III)", w: ["This accuses the patient.", "Not true and confrontational.", "", "The sensitive history is lost."]},
    {q: "During a private interview, a 15-year-old says her uncle touches her at night and begs you to keep it secret. What do you do?", lvl: 3, opts: ["Explain that you must protect her", "Keep the secret to preserve trust", "Tell her mother in the waiting area aloud", "Advise her to stay away from her uncle"], a: 0, r: "**Abuse** is a stated limit of confidentiality. (Sec. III)", w: ["", "Leaves her in danger.", "Breaks privacy and may be unsafe.", "Leaves the burden on the victim."]},
    {q: "You ask a 16-year-old, \"You don't use drugs, do you?\" He says no and stops talking. What was wrong with the question?", lvl: 3, opts: ["Asked in private", "Asked after home and school", "Too open-ended", "It was closed and judgmental"], a: 3, r: "Open with what many young people do, and let the patient tell the story. (Sec. IV)", w: ["Privacy is correct.", "The order is correct.", "It is a leading yes-or-no question.", ""]},
    {q: "A 13-year-old is 10 weeks pregnant and says that her 19-year-old boyfriend is kind. What is the most complete plan?", lvl: 4, opts: ["OB referral alone", "Counseling on contraception only", "Reassure her, since she had agreed", "OB and child protection referral"], a: 3, r: "At 13, rape must be ruled out, and below 16 the law does not accept consent with a 19-year-old. (Sec. IV)", w: ["Misses the protection issue.", "Does not address the pregnancy.", "Consent is not valid at this age.", ""]},
    {q: "In the Benz case, which finding is most worrying for conduct disorder?", lvl: 3, opts: ["Being quiet and still as a baby", "Animal cruelty and fire-setting", "Having few friends", "Being the only son"], a: 1, r: "They violate the welfare of others and property. (Sec. V)", w: ["A clue to other disorders.", "", "Nonspecific.", "Not a symptom."]},
    {q: "A 17-year-old with asthma lets his mother answer every question and carry his inhaler. Which role do you take first?", lvl: 3, opts: ["Care quarterback", "Empowerment advocate", "Common thread", "Whole patient evaluator"], a: 1, r: "**Coach** him to handle his own medicines and visits. (Sec. VI)", w: ["No other specialists are needed.", "", "Continuity is not the gap.", "The problem is already known."]},
    {q: "A 13-year-old girl in her growth spurt has uneven shoulders and a right rib hump on bending. What does it show?", lvl: 3, opts: ["Structural scoliosis", "Poor sitting posture", "Kyphosis with normal alignment", "Unequal leg length"], a: 0, r: "The hump is **spinal rotation**. (Sec. VII)", w: ["", "Disappears on bending.", "Rounded, without a one-sided hump.", "Would not give rotation."]},
    {q: "A 14-year-old girl, menarche at 12, has heavy periods and tires easily. Which routine test applies?", lvl: 3, opts: ["Urine DNA test", "Audiometry", "Hemoglobin or hematocrit", "Lipid profile"], a: 2, r: "Advised **after menarche** due to menstrual loss. (Sec. VII)", w: ["For the sexually active.", "For hearing.", "", "At 9 to 11 and 17 to 21."]},
    {q: "A 16-year-old with epilepsy has seizures again. The mother recites the regimen perfectly. The patient says he skips doses at school. What was missed?", lvl: 4, opts: ["Checking the memory of the mother", "Checking what the patient knows", "Raising the dose at once", "Changing the school"], a: 1, r: "Address the **patient**, not just the parent, in plain language. (Sec. VIII)", w: ["She knows it well.", "", "Adherence is the cause.", "Does not address the reason."]},
    {q: "A 20-year-old with type 1 diabetes was discharged from the pediatric clinic at 18 with no letter and has not seen a doctor since. Which barrier is this?", lvl: 3, opts: ["Transition failure", "Time constraint", "Residency training gap", "Financial barrier"], a: 0, r: "No structured handover to adult care. (Sec. IX)", w: ["", "The visit length is not the issue.", "Not described.", "Not described."]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "All are WHO suggestions for governments EXCEPT:", lvl: 3, opts: ["Speak to a trusted adult if disrespected", "Make health services free or affordable", "Count ages 10 to 19 as a distinct group", "Protect rights and dignity by law"], a: 0, r: "Pattern: NOT item borrowed from a neighbor. This one is for **adolescents**. (Sec. I)", w: ["", "For governments.", "For governments.", "For governments."]},
    {q: "A 16-year-old has a normal visit. No risk factor is found. Which test is still due once at this age?", lvl: 3, opts: ["Tuberculin skin testing", "Cervical dysplasia screening", "HIV screening", "Hemoglobin in a boy"], a: 2, r: "Pattern: guideline number. **HIV** is screened once between 15 and 18 years. (Sec. II)", w: ["Only if risk is positive.", "From 21 years.", "", "Only if risk is positive."]},
    {q: "A town wants one structural action with evidence to cut teen road deaths. Which one?", lvl: 4, opts: ["Police checkpoints", "Ambulance crews", "Mandatory helmet wearing", "Poster campaigns"], a: 2, r: "Pattern: classify the level. **Structural** actions are laws and policies. (Sec. II)", w: ["Community level and promising.", "Health service level.", "", "Social marketing and promising."]},
    {q: "Put in order: (1) teen alone, (2) confidentiality limits, (3) joint history, (4) question on suicide.", lvl: 3, opts: ["1, 3, 4, 2", "3, 1, 2, 4", "3, 4, 1, 2", "2, 4, 1, 3"], a: 1, r: "Pattern: sequence item. Joint history, then private, then limits, then sensitive topics. (Sec. III)", w: ["Limits come before sensitive topics.", "", "Suicide is not asked with the parent.", "The joint interview comes first."]},
    {q: "Statement 1: Confidentiality is absolute once promised. Statement 2: A plan to hurt a classmate must be reported. Which is true?", lvl: 4, opts: ["Only statement 1", "Both statements", "Neither statement", "Only statement 2"], a: 3, r: "Pattern: two-statement item. Confidentiality has three limits. (Sec. III)", w: ["It is never absolute.", "Statement 1 is false.", "Statement 2 is true.", ""]},
    {q: "Serial patient: Marco, 15, talks easily about home and basketball. What domain comes next in the classic order?", lvl: 3, opts: ["Suicidality", "Education", "Drugs", "Sexuality"], a: 2, r: "Pattern: sequence recall. After **activities** come drugs, sexuality and suicidality. (Sec. IV)", w: ["The last and most sensitive.", "Asked before activities.", "", "Asked after drugs."]},
    {q: "Marco then says that he feels empty, sleeps poorly, and gave away his guitar. What must you ask now?", lvl: 4, opts: ["Whether his grades are falling", "Whether he likes other sports", "Any thought of hurting himself", "Whether his mother may answer for him"], a: 2, r: "Pattern: next best step. Direct questions on **suicide** do not cause it and reveal the plan. (Sec. IV)", w: ["Less urgent.", "Avoids the danger sign.", "", "Ends the private talk."]},
    {q: "Benz's father is violent and his mother makes excuses. Which plan follows the lecturer's teaching?", lvl: 4, opts: ["Treat Benz alone in private", "Treat the child with the family", "Expel Benz from his present school", "Blame the mother for the case"], a: 1, r: "Pattern: principle to scenario. Family dynamics produced and maintain the behavior. (Sec. V)", w: ["Ignores the cause at home.", "", "Punitive and isolating.", "Parents need empowerment."]},
    {q: "Which pair is mismatched?", lvl: 3, opts: ["Common thread: continuous and accessible care", "Empowerment advocate: coaches responsibility", "Whole patient evaluator: psychosocial and physical", "Family partner: treats eating disorders alone"], a: 3, r: "Pattern: incorrect pair. The family partner manages the shift to autonomy. Complex care goes to the quarterback. (Sec. VI)", w: ["Correct.", "Correct.", "Correct.", ""]},
    {q: "In a sexual history you have asked about partners, practices, condoms and pregnancy plans. Which P is missing?", lvl: 3, opts: ["Parental consent", "Physical examination", "Past history of STIs", "Personal hygiene habits"], a: 2, r: "Pattern: complete the set. **5 Ps** with protection already covered by condoms. (Sec. VII)", w: ["Not a P.", "Not a P.", "", "Not a P."]},
    {q: "Serial patient: Marco is 172 cm and 74 kg. What is his BMI?", lvl: 3, opts: ["43.0", "25.0", "23.0", "27.5"], a: 1, r: "Pattern: calculation. 74 / (1.72 x 1.72) = 25.0. **BMI** is monitored yearly. (Sec. VII)", w: ["Divides by height, not height squared.", "", "Arithmetic error.", "Arithmetic error."]},
    {q: "A 17-year-old asks for contraception that she can hide and need not remember. She is healthy. Which option fits the guideline?", lvl: 4, opts: ["Combined daily pill", "Subdermal implant", "Rhythm method", "Emergency pill weekly"], a: 1, r: "Pattern: patient-fit choice. A **LARC** needs no daily action. (Sec. VIII)", w: ["Needs daily memory and is visible.", "", "Unreliable with irregular cycles.", "Not for regular use."]},
    {q: "A clinic trains all its doctors in adolescent care and lengthens visits, but teenagers still do not come, fearing gossip. Which barrier remains?", lvl: 3, opts: ["Confidentiality and stigma", "Time constraint", "Residency training", "Transition failure"], a: 0, r: "Pattern: exclusion. Time and training were fixed. (Sec. IX)", w: ["", "Visits were lengthened.", "Doctors were trained.", "Concerns those leaving pediatrics."]},
    {q: "Which reply to a worried parent matches the lecture?", lvl: 3, opts: ["Leave all decisions to your teenager now", "Search your teenager's phone in secret daily", "Let the clinic handle everything from here on", "Stay involved, and keep the connection open"], a: 3, r: "Pattern: counseling item. **Parent-child connection** is the key to emotional health. (Sec. X)", w: ["Autonomy is gradual.", "Breaks trust.", "Parents should not be passive.", ""]}
  ]}
], match: [
  {id: "m5-match1", title: "Role and description", left: "Role", right: "Description", pairs: [
    ["Common thread", "Continuous, accessible care"],
    ["Whole patient evaluator", "Blends physical and psychosocial assessment"],
    ["Empowerment advocate", "Coaches personal responsibility"],
    ["Family partner", "Shift from parental management to autonomy"],
    ["Care quarterback", "Coordinates multidisciplinary care"]
  ]},
  {id: "m5-match2", title: "Question and HEEADSSS domain", left: "Question", right: "Domain", pairs: [
    ["Who do you share a room with?", "Home"],
    ["Is there bullying?", "Education"],
    ["How much time do you spend on social media?", "Activities"],
    ["Have you ever felt hopeless?", "Suicidality"],
    ["Do you use a helmet?", "Safety"],
    ["Has anybody touched you without consent?", "Sexuality"]
  ], extra: ["Drugs"]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m5", value: {title: "M5 · Adolescent Medicine", tables: [
  {title: "Order of the interview", head: ["Step", "Who is in the room"], rows: [
    ["Joint interview", "Parent and teen"],
    ["Split interview", "Parent steps out"],
    ["Private HEADSS", "Teenager alone"]
  ]},
  {title: "Screening ages", head: ["Test", "Age"], rows: [
    ["Vision", "12 and 15 years"],
    ["Depression", "Yearly from 12"],
    ["HIV", "Once at 15 to 18"],
    ["Dyslipidemia", "9 to 11 and 17 to 21"],
    ["Cervical dysplasia", "From 21"]
  ]},
  {title: "Clinical roles", head: ["Role", "Key word"], rows: [
    ["Common thread", "Continuity"],
    ["Whole patient evaluator", "Physical and psychosocial"],
    ["Empowerment advocate", "Coaching"],
    ["Family partner", "Parent to patient shift"],
    ["Care quarterback", "Coordination"]
  ]},
  {title: "Limits of confidentiality", head: ["Disclosure", "Action"], rows: [
    ["Abuse", "Break"],
    ["Plan of self-harm", "Break"],
    ["Plan to hurt others", "Break"],
    ["Smoking, relationship", "Keep"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
