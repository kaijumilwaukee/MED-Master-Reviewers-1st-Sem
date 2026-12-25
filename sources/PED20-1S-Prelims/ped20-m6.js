// PED20 M6 · Mental Health
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m6", short: "M6 · Mental Health", meta: "Module 6 · Dr. Liza M. Orseno-Ferrer · July 21, 2026", look: "vivid", sections: [
  {id: "m6-s1", title: "I. The New Morbidities and Key Diagnoses", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Liza Orseno-Ferrer. Poster figures were typed out. Three pictures without added content (Figures No. 9, 11 and 19) and the guideline cover (Figure No. 20) are described in words. The trans says commit suicide; the current preferred wording, die by suicide, is used here."},
    {t: "prose", text: "Pediatric practice has shifted from managing purely infectious and metabolic diseases to addressing **biopsychosocial and structural influences**. Much of what happens in a child's life is brought by the environment and the people caring for the child, and not by what the child did."},
    {t: "prose", text: "Mental health conditions are the **\"New\" New Morbidities**. They are heavily accelerated by **toxic stress**, environmental factors and **adverse childhood experiences (ACEs)**, which are abuse, neglect and household dysfunction before 18 years."},
    {t: "columns", head: ["Mental illnesses in children (Figure No. 1)", "Most commonly diagnosed"], cols: [
      ["Attention-deficit/hyperactivity disorder (ADHD)", "Anxiety disorders", "Mood disorders", "Autism spectrum disorder (ASD)", "Eating disorders"],
      ["ADHD", "Anxiety", "Depression, with suicide as the severe form", "Behavior problems"]
    ]},
    {t: "table", title: "Global prevalence of common mental health disorders in children", head: ["Problem", "Share of children"], rows: [
      ["Disordered eating (children and adolescents)", "22%"],
      ["Anxiety disorder", "13%"],
      ["Disruptive behavioral disorders", "10.3%"],
      ["Mood disorders", "6.2%"],
      ["ADHD (children and adolescents)", "5%"],
      ["Exposed to some form of trauma, below 18 years", "4%"],
      ["Substance use disorder", "2.0%"]
    ], noFolders: true, widths: [68, 32], pad: "snug", fromFig: "Figure No. 2"},
    {t: "head", text: "Key diagnostic categories", lvl: 1},
    {t: "table", title: "Presentation, tools and first-line management", head: ["Category", "Common presentation", "Diagnostic and screening tools", "First-line management"], rows: [
      ["**Anxiety disorders**", "Separation anxiety, **selective mutism**, somatic complaints (headache, stomachache)", "**GAD-7**, **SCARED** (Screen for Child Anxiety Related Disorders)", "**Cognitive behavioral therapy (CBT)**, SSRI (fluoxetine)"],
      ["**Mood disorders**", "**Irritability** (often replaces depressed mood in children), anhedonia, school failure", "**PHQ-A** (Patient Health Questionnaire for Adolescents)", "CBT or interpersonal therapy, SSRI"],
      ["**ADHD**", "Inattention, hyperactivity and impulsivity in **2 or more settings** (home and school)", "**Vanderbilt** Assessment Scales, **Conners** Rating Scales", "Behavioral therapy in preschool. Stimulant (**methylphenidate**) plus therapy after"],
      ["**Disruptive and conduct disorders**", "Defiance of authority (**oppositional defiant disorder, ODD**), physical aggression, violation of basic rights (**conduct disorder**)", "Clinical interview, tracking of parent-child interaction", "**Parent management training (PMT)**, family therapy"]
    ], noFolders: true, widths: [18, 30, 26, 26], pad: "snug", minW: 680},
    {t: "prose", text: "**SSRI** is selective serotonin reuptake inhibitor. **Anhedonia** is loss of interest or pleasure. **Selective mutism** is failure to speak in some settings despite speaking normally in others."},
    {t: "note", label: "Doc said", text: "One patient with selective mutism does not talk at school but is very talkative at home. Another has oppositional defiant disorder: such children have brains wired to go against the goal, and are not being difficult or naughty. If not addressed, the child gets suspended, may not finish school, and may become a juvenile delinquent."},
    {t: "figtext", fig: {slot: "m6-f3", label: "Figure No. 3", caption: "Role of primary care physicians.", describes: "Text on the slide: screen every pediatric patient for behavioral health anomalies during health maintenance visits."}, head: "Role of primary care physicians", paras: ["You must screen every pediatric patient for behavioral health anomalies during **health maintenance visits**.", "This applies to all future primary care physicians, even if not pediatricians. How we look at patients has also shifted, beyond a visit of a few minutes."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is irritability easy to misread in a depressed child? 2. Why must ADHD be seen in two settings? 3. Why does parent training treat a defiant child?", answer: "1. Children cannot always name sadness, so it shows as anger. Adults then see misbehavior and punish instead of asking about mood. 2. A disorder of the child follows the child. Symptoms in one place only point to a problem of that place. 3. Defiance is maintained by how adults respond. Consistent rewards and consequences change the loop at home."}
  ]},
  {id: "m6-s2", title: "II. Brain Fog, Mental Challenges and the Current Situation", blocks: [
    {t: "head", text: "Brain fog", lvl: 1},
    {t: "prose", text: "**Brain fog** is mental cloudiness. It is also known as fibro fog, mental fog or fogginess."},
    {t: "columns", head: ["Attention", "Memory and language", "Function"], cols: [
      ["Confused, distracted", "Difficulty focusing and concentrating", "Brain seems to stop for a moment"],
      ["Difficulty remembering words", "Forgetting things easily", "Difficulty learning new things"],
      ["Difficulty multitasking", "Getting lost easily", "Problems with math", "Difficulties following directions"]
    ], caption: "Symptoms listed in Figure No. 4."},
    {t: "list", items: ["Babies are meant to be **exposed to faces** as part of normal brain development. During COVID-19, face masks may have reduced their exposure to facial expressions.", "Today, many children prefer brief, fast-paced **short-form videos**. These may contribute to shorter attention spans and difficulty with longer tasks."]},
    {t: "head", text: "Mental challenges in children", lvl: 1},
    {t: "table", title: "Common mental challenges", head: ["Challenge", "How it looks"], rows: [
      ["Anxiety", "Excessive worry, fear or stress"],
      ["ADHD", "Difficulty focusing, hyperactivity or impulsiveness"],
      ["Depression", "Persistent sadness, loss of interest in activities"],
      ["Learning difficulties", "Trouble understanding or retaining information"],
      ["Behavioral challenges", "Difficulty managing emotions or behavior"],
      ["Sensory processing disorder", "Over- or under-response to sensory input"]
    ], noFolders: true, widths: [34, 66], pad: "snug", fromFig: "Figure No. 5"},
    {t: "columns", head: ["Possible causes", "Signs to look for", "How you can support"], cols: [
      ["Genetic and biological factors", "Family stress or mental health history", "Academic pressure", "Trauma, bullying or negative experiences", "Lack of emotional support or understanding"],
      ["Difficulty concentrating", "Mood swings or irritability", "Withdrawal from friends or activities", "Changes in eating or sleeping", "Excessive fear or worry", "Trouble following instructions"],
      ["Show love and acceptance", "Maintain routines", "Encourage open communication", "Promote healthy habits and screen limits", "Seek professional help if concerns persist"]
    ]},
    {t: "head", text: "What is happening now", lvl: 1},
    {t: "list", items: ["Seven Filipinos die by suicide every day, per the lecture.", "**Half of the world's population** will experience a mental health disorder: one of every two people in a lifetime. The study used more than 150,000 face-to-face surveys in 29 countries of varying wealth.", "Its insights help public health workers, clinicians and researchers respond to unmet needs.", "**Gadget addiction**, and an alarming rise of school violence in the Philippines."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do short videos make homework feel harder? 2. Why do faces matter to a baby's brain?", answer: "1. They reward attention every few seconds. A page of text gives no such reward, so the child disengages before the task pays off. 2. Expressions teach emotion and language. The baby matches the mouth and eyes with sound and feeling during a critical period."}
  ]},
  {id: "m6-s3", title: "III. What Is Mental Health? Myths and Facts", blocks: [
    {t: "prose", text: "**Mental health** includes our **emotional, psychological and social well-being**. It affects how we think, feel and act. It helps determine how we handle stress, relate to others and make choices. It is important at every stage of life, from childhood and adolescence through adulthood."},
    {t: "table", title: "Six myths and the facts", head: ["Myth", "Fact"], rows: [
      ["1. Mental health problems do not affect me", "They are **very common**. The DOH estimated at least **3.6 million Filipinos** with mental health issues during the pandemic, including depression, substance use disorders such as alcohol use disorder, and mood disorders like bipolar disorder. Among children 5 to 15 years, about 10 to 15% have mental health problems"],
      ["2. Children do not experience them", "Even very young children may show early warning signs. These are often **clinically diagnosable** and result from biological, psychological and social factors. **Half** of all disorders show first signs **before 14 years**, and **three-quarters** begin **before 24 years**"],
      ["3. People with them are violent and unpredictable", "Most are not violent. Only **3 to 5%** of violent acts can be attributed to serious mental illness. Many are highly active and productive members of the community"],
      ["4. There is no hope", "Studies show that people get better and many **recover completely**. **Recovery** is the process in which people are able to live, work, learn and participate fully in their communities. There are more treatments, services and support systems than ever, and they work"],
      ["5. I cannot do anything for a person with one", "Friends and loved ones make a **big difference**. Only 44% of adults and **less than 20%** of children and adolescents with diagnosable problems get treatment. Friends and family can help someone get services"],
      ["6. Prevention does not work", "Prevention addresses **known risk factors**, such as exposure to trauma, that affect the chance of developing mental, emotional and behavioral disorders"]
    ], noFolders: true, widths: [28, 72], pad: "roomy"},
    {t: "flow", title: "How distress develops over time, as told by Doc", nodes: [
      {t: "Something happens", sub: "Sadness"},
      {t: "No bouncing back", sub: "Anxiety"},
      {t: "No intervention", sub: "Depression"},
      {t: "No help", sub: "Suicide"}
    ]},
    {t: "table", title: "Mental health services in the Philippines", head: ["Resource", "Number"], rows: [
      ["Government hospitals with psychiatric facilities for children", "5"],
      ["General hospitals with psychiatric units", "84"],
      ["Outpatient facilities", "46, only 11 for children and adolescents"],
      ["Child psychiatrists", "60, the majority in the National Capital Region (NCR)"]
    ], noFolders: true, widths: [64, 36], pad: "snug"},
    {t: "prose", text: "Children with mental health problems living in **rural areas** have less access to services."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is the age of 14 a public health argument? 2. Why does the belief that patients are violent do harm?", answer: "1. If half of disorders begin by then, screening in school and pediatric clinics reaches people before the illness is established. 2. It causes shame and avoidance, so people hide symptoms and delay care. In truth they rarely cause violent acts."}
  ]},
  {id: "m6-s4", title: "IV. Generation Z and Mental Health", blocks: [
    {t: "table", title: "The generations", head: ["Generation", "Born"], rows: [
      ["Silent", "1928 to 1945"],
      ["Baby Boomers", "1946 to 1964"],
      ["Generation X", "1965 to 1980"],
      ["Millennials (Gen Y)", "1981 to 1996"],
      ["**Generation Z**", "**1997 to 2012**"],
      ["Alpha", "2013 to 2025"]
    ], noFolders: true, widths: [56, 44], pad: "snug", fromFig: "Figure No. 6"},
    {t: "prose", text: "**Generation Z** is also called Digital Natives, Zoomers, Generation Me and iGen. It is said to be hard to understand, but it is now changing the landscape of politics. It is the generation **most prone to depression and suicide**."},
    {t: "head", text: "Signs of anxiety in kids", lvl: 1},
    {t: "figure", slot: "m6-f7", label: "Figure No. 7", caption: "Signs of anxiety in kids.", describes: "Clinginess, excessive worrying (overthinking), difficulty sleeping, panic attacks, physical symptoms, irritability and outbursts, poor focus, avoidance behavior."},
    {t: "prose", text: "The signs are clinginess, excessive worrying, difficulty sleeping, panic attacks, physical symptoms, irritability and outbursts, poor focus, and avoidance behavior. If these are not addressed, they lead to **adolescent mental health disorders**."},
    {t: "head", text: "Adolescent mental health cycle", lvl: 1},
    {t: "list", items: ["Onset and persistence of mental health conditions", "Developmental problems", "Behavioral problems", "Risk-taking behaviors", "Alcohol and substance use", "Poor educational attainment", "Reduced employment opportunities"]},
    {t: "prose", text: "If not addressed, these may lead to suicide, which is the **second leading cause of death** for middle and high schoolers aged 12 to 18 years (Figure No. 9)."},
    {t: "prose", text: "The adolescent faces exciting and challenging periods: exploring the world, gaining independence, finding identity and establishing relationships."},
    {t: "head", text: "What the world's young people think and feel", lvl: 1},
    {t: "prose", text: "A 2016 study by the **Varkey Foundation and Populus** examined the attitudes of over **20,000 people aged 15 to 21** in twenty countries: Argentina, Australia, Brazil, Canada, China, France, Germany, India, Indonesia, United Kingdom, Israel, Italy, Japan, New Zealand, Nigeria, Russia, South Africa, South Korea, Turkey and the USA."},
    {t: "columns", head: ["Top 4 sources of happiness", "Top 3 reasons for anxiety and stress"], cols: [
      ["Being physically and mentally healthy, 94%", "Good relationship with family, 92%", "Good relationship with friends, 91%", "Religious faith, 44%"],
      ["Money, 51%", "School, 46%", "Social media, 19%"]
    ]},
    {t: "list", items: ["Overall, 59% were happy with the state of their personal lives. The sources of happiness are not only material things.", "Unhappiest: South Korea (29%) and Japan (28%). Happiest: Indonesia (90%) and Nigeria (78%)."]},
    {t: "table", title: "Feeling more emotionally distressed these days", head: ["Generation", "Percent"], rows: [
      ["**Gen Z**", "25%"],
      ["Millennials", "13%"],
      ["Gen X", "13%"],
      ["Baby Boomers", "8%"]
    ], noFolders: true, widths: [60, 40], pad: "snug"},
    {t: "prose", text: "Gen Z has the highest level of mental illness of any generation. About 91% experience one or more symptoms of stress a month."},
    {t: "figure", slot: "m6-f10", label: "Figure No. 10", caption: "Symptoms of stress in Gen Z.", describes: "Loss of sleep 68%, overeating or eating junk food 58%, sadness or depression 58%, lack of motivation or energy 55%, anxiety or nervousness 54%."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does family rank above money as a source of happiness? 2. Why does loss of sleep head the stress symptoms?", answer: "1. Relationships give security that lasts, and money mainly removes a stress. In the survey money leads the reasons for stress, not for happiness. 2. Worry keeps the arousal system active at night, and devices extend the day. Poor sleep then lowers mood and focus, closing the loop."}
  ]},
  {id: "m6-s5", title: "V. Epidemiology: Global and Filipino Youth", blocks: [
    {t: "prose", text: "A **meta-analysis** pools the results of a collection of studies."},
    {t: "table", title: "Global data", head: ["Source", "Finding"], rows: [
      ["2021 meta-analysis", "Onset of **depressive disorder** at 19.5 years, and of **generalized anxiety disorder** at 15.5 years"],
      ["2020 meta-analysis", "Most common psychiatric disorders among adolescents: ADHD, anxiety disorders, behavioral disorders, depression"],
      ["2021 UNICEF report", "13% of 10 to 19-year-olds had a diagnosed mental health disorder. Suicide was the **4th** most common cause of death at 15 to 19 years"]
    ], noFolders: true, widths: [28, 72], pad: "snug"},
    {t: "head", text: "Pinoy youth in worse mental shape: YAFS5", lvl: 1},
    {t: "prose", text: "The 2021 Young Adult Fertility and Sexuality Study (YAFS5) is the fifth national survey on Filipino youth, led by the University of the Philippines Population Institute (UPPI) and funded by the DOH. It covered 10,949 randomly selected youth aged **15 to 24**, and tracks depressive symptoms and suicidal experiences since 2002."},
    {t: "prose", text: "Close to **one in five** Filipino youth aged 15 to 24 have ever considered ending their life."},
    {t: "table", title: "Often felt depressive symptoms in the past week (%)", head: ["Symptom", "2013", "2021"], rows: [
      ["Poor appetite", "5", "8"],
      ["Felt depressed", "7", "11"],
      ["Everything was an effort", "13", "16"],
      ["Restless sleep", "9", "14"],
      ["Felt happy (inverted)", "6", "5"],
      ["Felt lonely", "7", "12"],
      ["Felt people were unfriendly", "7", "9"],
      ["Enjoyed life (inverted)", "7", "7"],
      ["Felt sad", "6", "12"],
      ["Felt that people disliked you", "5", "9"],
      ["Could not get going", "5", "5"]
    ], noFolders: true, widths: [60, 20, 20], pad: "snug", align: ["left", "center", "center"], fromFig: "Figure No. 12", caption: "Center for Epidemiological Studies Depression (CES-D) Scale. Inverted items are reversed, so the number shows those who did not often feel happy or enjoy life."},
    {t: "table", title: "Suicidal experiences of Filipino youth (%)", head: ["Group", "Thought of it, 2002", "2013", "2021", "Tried it, 2002", "2013", "2021"], rows: [
      ["Female", "19", "12", "24", "5", "5", "11"],
      ["Male", "8", "4", "10", "2", "1", "4"],
      ["Both sexes", "13", "8", "17", "3", "3", "7"]
    ], noFolders: true, widths: [22, 17, 11, 12, 15, 11, 12], pad: "snug", minW: 560, align: ["left", "center", "center", "center", "center", "center", "center"], fromFig: "Figures No. 13 and 14"},
    {t: "list", items: ["**Six in 10** of those who ever thought of suicide did **not reach out** to anyone.", "Those who did mostly turned to close friends or peers (25%), then parents or guardians (7%) and other relatives (5%).", "Even among those who acted on the thought, seeking professional help was highly unpopular (4%).", "Only **one in 10** young adults is aware of any suicide prevention program or service.", "Doc: spread the word, or at least channel them to the right people so that they get treatment."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the data make friends part of the treatment plan? 2. Why do more females report attempts while more males die?", answer: "1. Friends are the first to be told. Teaching peers what to do with a disclosure reaches more youth than waiting for clinic visits. 2. Females more often attempt with less lethal means and more often tell someone. Males more often use lethal means and seek help less."}
  ]},
  {id: "m6-s6", title: "VI. Journal Articles and Help-Seeking", blocks: [
    {t: "table", title: "What the journal articles found", head: ["Topic", "Findings"], rows: [
      ["**Typhoons and Filipino children**", "The Philippines was hit by 22 tropical typhoons during the COVID-19 pandemic, leaving thousands homeless. Children had to relive the fear with each new typhoon. Crowded evacuation centers raise the risk of disease and gender-based violence. Similar typhoons caused **lasting adverse mental health effects**. Schooling and livelihood were further disrupted"],
      ["**Diet and mental health** (systematic review of 12 studies)", "A significant **cross-sectional** link between unhealthy dietary patterns and poorer mental health, and a consistent trend between good-quality diet and better mental health, with some evidence for the reverse"],
      ["**Physical activity** (review of reviews: 4 on depression, 4 on anxiety, 3 on self-esteem, 7 on cognition)", "Potentially beneficial for **reducing depression**. Routine activity is associated with better cognitive performance and academic achievement. Across 9 primary studies, **sedentary screen time** has a small but consistent link with poorer mental health"]
    ], noFolders: true, widths: [30, 70], pad: "snug"},
    {t: "head", text: "Help-seeking", lvl: 1},
    {t: "prose", text: "73% of Filipino Gen Zs find it hard to talk about mental health issues to friends, family or partner. It is not that they do not want to talk; they just find it hard. Despite the high prevalence, young people tend **not** to seek professional help."},
    {t: "columns", head: ["More likely to seek help if", "Less likely to seek help if"], cols: [
      ["Have knowledge about mental health issues and sources of help", "Feel emotionally competent to express feelings", "Have established, trusted relationships with potential helpers"],
      ["Already have suicidal thoughts and depressive symptoms", "Hold negative attitudes or had bad past experiences with help", "Believe that they should sort it out on their own"]
    ]},
    {t: "list", items: ["**Family** is more important for younger adolescents. **Friends and partners** become more influential later on.", "**Gatekeepers** to mental health services: school counsellors, general practitioners and youth workers.", "Internet-based information and interventions are increasingly used."]},
    {t: "head", text: "What can I do to help?", lvl: 1},
    {t: "checks", title: "What you can do {OT}", items: [
      {t: "Reach out", sub: "Let them know that you are available"},
      {t: "Help", sub: "Access to mental health services"},
      {t: "Learn and share", sub: "The facts, especially if you hear something untrue"},
      {t: "Treat with respect", sub: "Just as you would anyone else"},
      {t: "Refuse labels", sub: "Do not define them by their diagnosis or call them crazy"}
    ], tone: "good"},
    {t: "prose", text: "In words: reaching out, helping them access mental health services, learning and sharing the facts, treating them with respect, and refusing to define them by their diagnosis."},
    {t: "prose", text: "**Promoting social emotional well-being** leads to higher overall productivity, better educational outcomes, lower crime rates, stronger economies, lower health care cost, improved quality of life, increased lifespan and improved family life."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the person who most needs help ask least? 2. Why does cross-sectional evidence not prove that poor diet causes depression?", answer: "1. Depression brings hopelessness, so help seems useless. That is why others must reach out first. 2. Diet and mood were measured at the same time. Depression may cause poor eating as well as the reverse."}
  ]},
  {id: "m6-s7", title: "VII. Depression and Suicide: Facts", blocks: [
    {t: "head", text: "Facts on depression", lvl: 1},
    {t: "list", items: ["Common worldwide, with an estimated **300 million** people affected.", "A serious health condition that affects work, school and relationships. At its worst, it can lead to suicide.", "**Fewer than half** of the affected seek help, and few are trained to detect and help them."]},
    {t: "head", text: "Facts on suicide", lvl: 1},
    {t: "list", items: ["WHO: rates are rising among the young. It is a **public health issue** and not a mere event.", "Philippines: 5 deaths per 100,000 (WHO Western Pacific Regional data).", "Per Dr. Chiles and Dr. Strosahl's Clinical Manual for Assessment and Treatment of Suicidal Patients: the thought most often occurs when a person has **run out of solutions** to problems that seem inescapable, intolerably painful and never-ending. {OT}", "**Rare before puberty**. Rates increase dramatically in early adolescence and young adulthood, together with the rise in mood disorders. Risk changes at each developmental stage.", "Suicide attempts are increased among gay, lesbian, bisexual and transgender youths."]},
    {t: "table", title: "Rank of suicide as a cause of death", head: ["Age group", "Rank"], rows: [
      ["15 to 19 years, males, global (7.4 per 100,000)", "4th"],
      ["15 to 19 years, females, global", "3rd"],
      ["12 to 18 years, middle and high school", "2nd"],
      ["10 to 29 years, global, recent", "**2nd**"]
    ], noFolders: true, widths: [70, 30], pad: "snug"},
    {t: "head", text: "Attempts and completion", lvl: 1},
    {t: "list", items: ["For every completed youth suicide, as many as **200 attempts** are made.", "Attempts most often involve **ingestion of medication** or drug overdose. The agents named are paracetamol, organophosphate and isoniazid, which every emergency doctor must recognize.", "At 15 to 24 years, rates have quadrupled in males and doubled in females over the past 60 years."]},
    {t: "table", title: "Male to female ratio of completed suicide", head: ["Age", "Male : female"], rows: [
      ["Below 15 years", "3 : 1"],
      ["15 to 24 years (as printed)", "4 : 1"],
      ["20 to 24 years", "6 : 1"]
    ], noFolders: true, widths: [60, 40], pad: "snug"},
    {t: "note", label: "Source note", text: "The middle row overlaps with the last. It most likely means 15 to 19 years."},
    {t: "table", title: "Methods and why access to means matters", head: ["Method", "Males", "Females", "Lethality"], rows: [
      ["Firearms", "56%", "30%", "**Highest**, 80 to 90%"],
      ["Poisonous ingestion", "12%", "37%", "Low, 1.5 to 4%"],
      ["Hanging", "25%", "25%", "Not given"]
    ], noFolders: true, widths: [32, 18, 18, 32], pad: "snug"},
    {t: "prose", text: "Newer CDC data (2018 to 2022) in Figure No. 15 show suffocation 45.9%, firearms 41.1%, poisoning 6.3% and other 6.6% among pediatric deaths. The clinical use of this table is **means restriction**: removing or locking up lethal means at home saves lives, because lethality of the method decides survival."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is an attempt always an emergency even if the drug dose was small? 2. Why does paracetamol overdose need treatment in a patient who feels well? 3. Why does suicide rise after puberty?", answer: "1. A prior attempt is one of the strongest predictors of a later death. The next one may use a more lethal means. 2. Toxic liver injury appears only after a day or more. Levels and the antidote must come before symptoms. 3. Mood disorders begin then, impulsivity is high, and the control centers of the brain are still immature."}
  ]},
  {id: "m6-s8", title: "VIII. Screening for Suicide and Depression", blocks: [
    {t: "prose", text: "Screening is an important first step. All suicidal ideation and attempts must be taken seriously, as an emergency, with a thorough assessment by a child-trained mental health clinician."},
    {t: "table", title: "Who recommends what", head: ["Body", "Recommendation"], rows: [
      ["**AAP Bright Futures**", "Annual screening of children and adolescents for emotional and behavioral problems"],
      ["**USPSTF**", "Screen all adolescents **12 to 18 years**, can be used in the primary care setting"],
      ["American Academy of Child and Adolescent Psychiatry", "Screen for harm to self and to others. Suicidal behavior is a **continuum**: thoughts of death, intent to die, then a clear plan to die. Provide counseling and implement management and safety plans"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "prose", text: "**USPSTF** is the United States Preventive Services Task Force."},
    {t: "table", title: "Suicide screening tools for children and adolescents", head: ["Tool", "Description"], rows: [
      ["**Ask Suicide-Screening Questions (ASQ)**", "A **four-question** screener for pediatric and adult patients"],
      ["**Columbia Suicide Severity Rating Scale (C-SSRS)**", "Assesses suicidal ideation or behavior"],
      ["Computerized Adaptive Screen for Suicidal Youth (CASSY)", "A new digital tool for emergency departments, individualized with follow-up questions"],
      ["**PHQ-9 Adolescent Version**", "Assesses mental health disorders in adolescents"],
      ["**Suicide Behaviors Questionnaire-Revised (SBQ-R)**", "Identifies risk factors for suicide in children and adolescents"]
    ], noFolders: true, widths: [46, 54], pad: "snug", fromFig: "Figure No. 17"},
    {t: "note", label: "AI explains", text: "ASQ has two meanings in PED20. Here it is Ask Suicide-Screening Questions. In Module 3 it is the Ages and Stages Questionnaires for development. Read the context."},
    {t: "head", text: "Benefits of screening", lvl: 1},
    {t: "list", items: ["Screening for depression can prevent deeper mental health problems and suicide. We need to be active in the process.", "It connects the patient with resources for accurate diagnosis, effective treatment and appropriate follow-up."]},
    {t: "head", text: "Pediatricians and primary care physicians", lvl: 1},
    {t: "list", items: ["The **gateway** in the assessment and treatment of mental health concerns", "The first contact of patients", "Need awareness and preparedness to detect subtle signs of anxiety, depression and mood changes"]},
    {t: "figure", slot: "m6-f16", label: "Figure No. 16", caption: "The hierarchy of suicide prevention.", describes: "Base (early prevention): early education on mental health, removing barriers to therapy, being kind. Middle: community ties, valuing mental health, accepting depression as a real illness, not dismissing, shaming or stigmatizing, adding hope and purpose. Top (late prevention): checking in, encouraging people to reach out, posting crisis lines."},
    {t: "head", text: "Hopelessness", lvl: 1},
    {t: "prose", text: "People who are depressed have lost their **hope**. The lecture figure is that someone dies by suicide **every 60 seconds** worldwide. The slide in Figure No. 19 says that suicide is 100% preventable: **speak up, reach out**."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does asking about suicide not plant the idea? 2. Why is a clear plan worse than a passing wish to be dead? 3. Why is posting a crisis line at the top of the pyramid?", answer: "1. The idea is already there or it is not. Asking gives relief and opens the way to a safety plan. Studies show no increase in risk. 2. It marks movement along the continuum from thought to intent to action. The time available to intervene is short. 3. It helps only at the last moment. Education and kindness at the base act earlier and reach everyone."}
  ]},
  {id: "m6-s9", title: "IX. Warning Signs", blocks: [
    {t: "columns", head: ["Early warning signs", "Late warning signs"], cols: [
      ["Feeling sad or angry", "Eating and sleeping disturbances", "Restlessness, agitation and anxiety", "Feeling like a failure, self-criticism", "Pessimism", "Difficulty concentrating", "Difficulties in school", "Preoccupation with death"],
      ["Actual talk of suicide or death", "Dropping out of usual activities", "Isolating from family and peers", "Refusing help, feeling beyond help", "Making a last will and testament", "Giving away favorite possessions", "Verbal clues about a wish to die", "**Sudden improvement** after being withdrawn and very sad"]
    ]},
    {t: "prose", text: "A **sudden improvement** after a period of being withdrawn and very sad is a late warning sign, and not proof of recovery."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is sudden calm dangerous in a very sad teenager? 2. Why is giving away a favorite item a warning?", answer: "1. The decision to die can end the inner conflict, and the relief looks like recovery. Ask directly and do not leave the patient alone. 2. It is a way of saying goodbye. A person who plans a future keeps what they value."}
  ]},
  {id: "m6-s10", title: "X. Risk Factors", blocks: [
    {t: "prose", text: "**Risk factors** are characteristics that make it more likely for an individual to consider, attempt or die by suicide. They indicate a child's or adolescent's potential for self-harm."},
    {t: "list", items: ["One or more **prior suicide attempts**", "Suicidal threats", "Homicidal ideation", "Exposure to suicidal behavior or actual suicide of a family member or close friend", "**Detailed plan** for an attempt", "Mood disorder such as depression, anxiety or psychosis", "Substance use"]},
    {t: "table", title: "Risk factors for self-harm and suicide in adolescents", head: ["Group", "Shown for both self-harm and suicide", "Shown for self-harm"], rows: [
      ["**Sociodemographic and educational**", "Sex (female for self-harm, male for suicide), low socioeconomic status, restricted educational achievement", "Lesbian, gay, bisexual or transgender orientation"],
      ["**Life events and family adversity**", "Parental separation or divorce, parental death, adverse childhood experiences, parental mental disorder, family history of suicidal behavior, interpersonal difficulties", "Physical or sexual abuse, marital or family discord, bullying"],
      ["**Psychiatric and psychological**", "Mental disorder (especially depression, anxiety, ADHD), drug and alcohol misuse, **hopelessness**", "Impulsivity, low self-esteem, poor social problem-solving, perfectionism"]
    ], noFolders: true, widths: [24, 44, 32], pad: "snug", minW: 560, fromFig: "Figure No. 18", caption: "From Hawton and others, Lancet 2012."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does a friend's suicide raise a teenager's risk? 2. Why is a prior attempt the first item on the list?", answer: "1. Grief adds to imitation. The act becomes a visible option for a peer with similar problems, called contagion. 2. It proves that the barrier against self-harm has been crossed once, so crossing it again is easier."}
  ]},
  {id: "m6-s11", title: "XI. Protective Factors and Summary", blocks: [
    {t: "prose", text: "**Protective or resilience factors** make it less likely for an individual to consider, attempt or die by suicide. Knowing them may help prevent it."},
    {t: "columns", head: ["Inside the person", "Around the person"], cols: [
      ["Strong sense of self-worth", "Sense of personal control", "Good impulse control", "Responsibilities and duties to others"],
      ["Close family bonds (92% of Gen Z name family as a source of happiness)", "Best friends", "Reasonably stable environment", "Opportunities to participate in projects or activities", "Lack of access to lethal means", "Pets"]
    ]},
    {t: "note", label: "Source note", text: "The trans writes 94% for family under protective factors. In its own survey list, 94% is health and 92% is family."},
    {t: "prose", text: "**Access to lethal means**: the example is a 14-year-old suspect in a school shooting, who had access to firearms of an aunt who is a policewoman."},
    {t: "head", text: "Most effective protective factor, per the lecturer", lvl: 1},
    {t: "list", items: ["Having a **personal relationship with Jesus**. Faith is taught as the source of hope for the hopeless, citing 1 Timothy 1:1, 1 Peter 1:3 and Revelation 3:20.", "On Edukasyon sa Pagpapakatao (ESP) and Good Manners and Right Conduct (GMRC): the lecturer holds that the standard must be anchored on the word of God, or alarming issues in school will continue.", "Although peers are now more influential for adolescents, make the Bible the supreme standard in conversations and behaviors.", "We cannot give what we do not have: a helper must also be connected to the source of hope."]},
    {t: "note", label: "AI explains", text: "Research on **religiosity** also finds fewer suicide attempts among those with active religious participation, probably through social support, meaning and moral objection. If asked in this course for the most effective protective factor, give the lecturer's answer."},
    {t: "head", text: "Summary of the lecture", lvl: 1},
    {t: "list", items: ["Suicide among youth is a major public health concern globally, and the 2nd leading cause of death at 10 to 29 years (WHO).", "Young people are more likely to die by suicide than by any other single medical illness, so medical education must emphasize **identification and effective care**.", "Suicidal ideation and behavior first appear in adolescence. This is an important **window of opportunity** for prevention.", "The suggested reference is the 2026 evidence-based guideline on suicide and non-suicidal self-injury (NSSI) in children and adolescents, accepted by the Royal Australian College of General Practitioners (RACGP)."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does having duties to others protect? 2. Why is locking up a firearm a medical intervention?", answer: "1. Responsibility gives a reason to stay alive and a sense of being needed, which opposes hopelessness. 2. Suicidal crises are often short. Distance from a lethal means lets the crisis pass or shifts it to a survivable method."}
  ]},
  {id: "m6-final", title: "XII. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["New New Morbidities → mental health, driven by toxic stress and ACEs.", "Irritability may replace depressed mood in children.", "Half of disorders start before 14, three-quarters before 24.", "Suicide is the 2nd leading cause of death at 10 to 29 years.", "YAFS5: one in five considered it, six in 10 told nobody.", "ASQ is four questions; USPSTF screens 12 to 18 years.", "Sudden improvement is a late warning sign.", "Prior attempt and detailed plan are major risks; remove lethal means."]}
  ]}
], summary: ["## I. New Morbidities", "Drivers → toxic stress, environment, ACEs", "Anxiety → GAD-7, SCARED, CBT, fluoxetine", "Mood → PHQ-A, CBT or interpersonal therapy, SSRI", "ADHD → Vanderbilt, Conners, methylphenidate, two settings", "ODD and conduct → parent management training", "## II. Brain Fog and Now", "Brain fog → mental cloudiness", "One in two people get a mental disorder in a lifetime", "Seven Filipinos a day die by suicide", "## III. Myths", "Half before 14 years, three-quarters before 24", "Violent acts from serious mental illness → 3 to 5%", "Treated → 44% of adults, less than 20% of youth", "60 child psychiatrists, mostly NCR", "## IV. Gen Z", "Born 1997 to 2012", "Happiness → health 94, family 92, friends 91, faith 44%", "Stress → money 51, school 46, social media 19%", "## V. Epidemiology", "Depression onset 19.5, generalized anxiety 15.5 years", "YAFS5 → 10,949 youth aged 15 to 24", "Six in 10 told nobody, 25% told friends, 4% sought professionals", "## VI. Help-Seeking", "73% find it hard to talk", "Gatekeepers → counsellors, general practitioners, youth workers", "Reach, help, learn, respect, refuse labels", "## VII. Suicide Facts", "Rare before puberty", "200 attempts per death", "Males die more, females attempt more", "Firearms → highest lethality", "## VIII. Screening", "AAP yearly, USPSTF 12 to 18 years", "ASQ four questions, C-SSRS severity", "Continuum → thoughts, intent, plan", "## IX. Warning Signs", "Early → sad, sleep, school, pessimism", "Late → will, giving away items, sudden improvement", "## X. Risk", "Prior attempt, detailed plan, exposure, mood disorder, substance use", "## XI. Protective", "Family bonds, self-worth, impulse control, friends, pets", "Lecturer's most effective → relationship with Jesus", "## Commonly confused", "PHQ-A is for mood, SCARED is for anxiety", "Generalized anxiety starts earlier than depression", "Preoccupation with death is early, actual talk of suicide is late", "Health is 94%, family is 92%"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "What are the New New Morbidities in pediatrics?", lvl: 1, opts: ["Mental health conditions", "Emerging viral infections", "Inborn errors of metabolism", "Vaccine-preventable diseases"], a: 0, r: "They are accelerated by **toxic stress** and ACEs. (Sec. I)", w: ["", "The older infectious focus.", "The older metabolic focus.", "The older focus."]},
    {q: "Which tool screens for childhood anxiety disorders?", lvl: 1, opts: ["SCARED", "PHQ-A", "Vanderbilt", "ASQ"], a: 0, r: "**SCARED** and GAD-7 are for anxiety. (Sec. I)", w: ["", "For mood disorders.", "For ADHD.", "For suicide risk."]},
    {q: "What is the first-line management of a preschooler with ADHD?", lvl: 2, opts: ["Methylphenidate alone", "Fluoxetine daily", "Behavioral therapy", "Interpersonal therapy"], a: 2, r: "In **preschool** age, therapy comes before stimulants. (Sec. I)", w: ["Added at an older age.", "For anxiety and mood.", "", "For mood disorders."]},
    {q: "Which finding often replaces depressed mood in children?", lvl: 2, opts: ["Euphoria", "Irritability", "Selective mutism", "Clumsiness"], a: 1, r: "**Irritability** is the usual mood sign of childhood depression. (Sec. I)", w: ["Suggests mania.", "", "An anxiety disorder.", "A motor sign."]},
    {q: "Which describes brain fog?", lvl: 1, opts: ["Mental cloudiness", "Loss of consciousness", "A seizure disorder", "Raised intracranial pressure"], a: 0, r: "With trouble in focus, memory and words. (Sec. II)", w: ["", "Not part of it.", "Not part of it.", "Not part of it."]},
    {q: "By what age do half of all mental disorders show first signs?", lvl: 1, opts: ["14 years", "24 years", "19.5 years", "7 years"], a: 0, r: "Half **before 14**, three-quarters before 24. (Sec. III)", w: ["", "Three-quarters by this age.", "Mean onset of depression.", "Not the stated figure."]},
    {q: "What share of violent acts is due to serious mental illness?", lvl: 2, opts: ["10 to 15%", "44%", "3 to 5%", "20%"], a: 2, r: "Most people with mental illness are **not violent**. (Sec. III)", w: ["Share of children 5 to 15 with problems.", "Adults who get treatment.", "", "Upper limit of youth who get treatment."]},
    {q: "What is the top source of happiness of Gen Z in the survey?", lvl: 1, opts: ["Religious faith", "Good relationship with friends", "Physical and mental health", "Money and material things"], a: 2, r: "Health at 94%, then **family** at 92%. (Sec. IV)", w: ["Fourth, at 44%.", "Third, at 91%.", "", "Money leads the stressors."]},
    {q: "What is the top reason for stress of Gen Z?", lvl: 1, opts: ["School", "Money", "Social media", "Family"], a: 1, r: "**Money** 51%, school 46%, social media 19%. (Sec. IV)", w: ["Second.", "", "Third.", "A source of happiness."]},
    {q: "What is the mean onset of generalized anxiety disorder in the 2021 meta-analysis?", lvl: 2, opts: ["19.5 years", "14 years", "24 years", "15.5 years"], a: 3, r: "It precedes **depressive disorder**, at 19.5 years. (Sec. V)", w: ["Depressive disorder.", "Half of all disorders start before this.", "Three-quarters start before this.", ""]},
    {q: "In YAFS5, to whom did suicidal youth most often turn?", lvl: 1, opts: ["Parents or guardians", "Mental health professionals", "Teachers in school", "Close friends or peers"], a: 3, r: "**Friends** 25%, parents 7%, relatives 5%. (Sec. V)", w: ["Second.", "Only 4%.", "Not in the list.", ""]},
    {q: "Who are named as gatekeepers to mental health services?", lvl: 2, opts: ["Police officers and lawyers", "Barangay captains and priests", "School counsellors, general practitioners", "Neurologists and radiologists"], a: 2, r: "Together with **youth workers**. (Sec. VI)", w: ["Not named.", "Not named.", "", "Not named."]},
    {q: "What rank is suicide as a cause of death at 10 to 29 years?", lvl: 1, opts: ["First", "Second", "Fourth", "Tenth"], a: 1, r: "WHO: **second** leading cause. (Sec. VII)", w: ["Not for this group.", "", "15 to 19-year-old males.", "Too low."]},
    {q: "About how many attempts occur per completed youth suicide?", lvl: 2, opts: ["2", "20", "2,000", "200"], a: 3, r: "So each attempt is a chance to intervene. (Sec. VII)", w: ["Far too few.", "Too few.", "Too many.", ""]},
    {q: "How many questions make up the Ask Suicide-Screening Questions?", lvl: 1, opts: ["9", "7", "4", "12"], a: 2, r: "**ASQ** is a four-question screener. (Sec. VIII)", w: ["The PHQ-9.", "The GAD-7.", "", "Not a listed tool."]},
    {q: "Which sequence shows the suicidal continuum?", lvl: 2, opts: ["Clear plan, thoughts of death, intent", "Thoughts of death, intent, clear plan", "Intent, clear plan, thoughts of death", "Clear plan, intent, thoughts of death"], a: 1, r: "Per the American Academy of Child and Adolescent Psychiatry. (Sec. VIII)", w: ["A plan comes last.", "", "Thoughts come first.", "Reversed."]},
    {q: "Which is a late warning sign?", lvl: 1, opts: ["Giving away favorite possessions", "Difficulty concentrating on lessons", "Eating and sleeping disturbances", "Pessimism about the future"], a: 0, r: "Goodbye behavior is a **late** sign. (Sec. IX)", w: ["", "Early.", "Early.", "Early."]},
    {q: "Which sex is a risk factor for completed suicide in most countries?", lvl: 2, opts: ["Male", "Female", "Neither", "Both equally"], a: 0, r: "**Male** for suicide, female for self-harm. (Sec. X)", w: ["", "For self-harm.", "Sex is on the list.", "The ratio is 3 to 6 males per female."]},
    {q: "Which is a protective factor against suicide?", lvl: 1, opts: ["Access to a firearm", "Perfectionism", "Easy access to pills", "Close family bonds"], a: 3, r: "**Family bonds** are first on the list. (Sec. XI)", w: ["A risk.", "A risk for self-harm.", "A risk.", ""]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A 6-year-old never speaks at school for 5 months, but talks nonstop at home. Hearing and language are normal. What is the diagnosis?", lvl: 3, opts: ["Autism spectrum disorder", "Selective mutism", "Expressive language disorder", "Oppositional defiant disorder"], a: 1, r: "An **anxiety disorder** with silence in one setting only. (Sec. I)", w: ["Would affect all settings.", "", "Speech is normal at home.", "This is not defiance."]},
    {q: "A 10-year-old is irritable, stopped playing basketball, and is failing. He denies being sad. Which tool fits best?", lvl: 3, opts: ["SCARED", "PHQ-A", "Vanderbilt", "M-CHAT"], a: 1, r: "Irritability, **anhedonia** and school failure suggest a mood disorder. (Sec. I)", w: ["For anxiety.", "", "For ADHD, a lifelong pattern.", "For autism in toddlers."]},
    {q: "A girl of 17 tells her best friend that she thinks of ending her life. What should the friend do?", lvl: 3, opts: ["Keep the secret out of loyalty", "Tell her that it will pass", "Post about it online for support", "Stay with her and tell a trusted adult"], a: 3, r: "Peers are told first, so they must **channel** her to help at once. (Sec. V)", w: ["Leaves her in danger.", "Dismisses the danger.", "Exposes and shames her.", ""]},
    {q: "A 13-year-old with anxiety refuses to see a counselor, saying he should fix it himself. Which barrier is this?", lvl: 3, opts: ["Lack of local services", "Bad past experience", "Belief in handling it alone", "Inability to name feelings"], a: 2, r: "Self-reliance lowers help-seeking. (Sec. VI)", w: ["A counselor is available.", "None is described.", "", "He says that he has a problem."]},
    {q: "A 16-year-old took a handful of paracetamol 3 hours ago after an argument. She feels well and wants to go home. What is the best plan?", lvl: 4, opts: ["Send home, since she has no symptoms", "Treat as an emergency, level and psychiatric evaluation", "Observe one hour and then discharge", "Scold her and call it attention-seeking"], a: 1, r: "All attempts are taken seriously, and liver injury is delayed. (Sec. VII)", w: ["Toxicity appears after a day or more.", "", "Too short, and misses the risk of a repeat attempt.", "Harmful and unsafe."]},
    {q: "An ER wants a very brief suicide screen for all patients of 12 years and above. Which one fits?", lvl: 3, opts: ["ASQ", "Conners Rating Scale", "Denver II", "GAD-7"], a: 0, r: "The four questions are quick enough for universal screening. (Sec. VIII)", w: ["", "For ADHD.", "For development.", "For anxiety only."]},
    {q: "A 15-year-old was withdrawn for two months. Today he is cheerful and gave his guitar to a cousin. The mother asks to stop follow-up. What do you do?", lvl: 4, opts: ["Agree, since he has recovered", "Schedule a visit after 3 months", "Praise him and stop the drugs", "Ask directly about suicide today"], a: 3, r: "**Sudden improvement** plus giving away items are late signs. (Sec. IX)", w: ["A dangerous misreading.", "Too late.", "Raises the risk.", ""]},
    {q: "Which teenager has the highest immediate risk?", lvl: 3, opts: ["Perfectionist with exam stress", "Recently broke up, sad for two days", "Prior attempt with a detailed plan", "Has a cousin with ADHD"], a: 2, r: "The two strongest items: prior attempt and plan. (Sec. X)", w: ["A lower-grade risk for self-harm.", "An expected reaction.", "", "Not a listed risk."]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "A 9-year-old defies teachers and parents daily, but has never hurt anyone, stolen or destroyed things. What is the diagnosis and first-line treatment?", lvl: 4, opts: ["Conduct disorder; methylphenidate", "ODD; parent management training", "ADHD; methylphenidate", "Depression; fluoxetine"], a: 1, r: "Pattern: look-alike split. Defiance without **violation of basic rights** is ODD. (Sec. I)", w: ["Needs aggression or violation of rights.", "", "No inattention is described.", "No mood symptom is described."]},
    {q: "Which pair of disorder and first-line management is incorrect?", lvl: 3, opts: ["Anxiety: cognitive behavioral therapy", "Conduct disorder: stimulant alone", "Mood disorder: CBT with an SSRI", "Preschool ADHD: behavioral therapy"], a: 1, r: "Pattern: incorrect pair. Conduct problems need **parent management training** and family therapy. (Sec. I)", w: ["Correct.", "", "Correct.", "Correct."]},
    {q: "All were given as current concerns by the lecturer EXCEPT:", lvl: 3, opts: ["Decline of childhood vaccination", "Addiction to gadgets", "Rise of school violence", "Daily deaths from suicide"], a: 0, r: "Pattern: NOT item. **Gadget addiction**, school violence and suicides were named. (Sec. II)", w: ["", "Named.", "Named.", "Named."]},
    {q: "Statement 1: Prevention of mental illness is impossible. Statement 2: Many patients recover completely. Which is correct?", lvl: 3, opts: ["Only statement 1", "Both statements", "Only statement 2", "Neither statement"], a: 2, r: "Pattern: two-statement item. Myth 6 against the fact of myth 4. **Recovery** is real. (Sec. III)", w: ["This is a myth.", "Statement 1 is a myth.", "", "Statement 2 is a fact."]},
    {q: "A province has no child psychiatrist. Which plan best fits the local data?", lvl: 4, opts: ["Refer all cases to Manila at first visit", "Wait until a specialist is assigned", "Train primary care doctors to screen", "Limit care to those above 18 years"], a: 2, r: "Pattern: resource-limited step. With only 60 **child psychiatrists**, mostly in NCR, primary care is the gateway. (Sec. III)", w: ["Not feasible for most families.", "Delays care.", "", "Half of disorders start before 14."]},
    {q: "A patient born in 2010 belongs to which generation, and what is the share feeling more distressed?", lvl: 3, opts: ["Alpha, 25%", "Gen Z, 25%", "Millennial, 13%", "Gen Z, 13%"], a: 1, r: "Pattern: table reading. **Gen Z** is 1997 to 2012. (Sec. IV)", w: ["Alpha starts in 2013.", "", "1981 to 1996.", "This is the share of Millennials and Gen X."]},
    {q: "From 2013 to 2021, the share of females who ever tried suicide went from 5% to 11%. What is the absolute increase per 1,000 females?", lvl: 3, opts: ["6", "120", "22", "60"], a: 3, r: "Pattern: calculation. 11% - 5% = 6%, or 60 per 1,000. The rate about **doubled**. (Sec. V)", w: ["This is per 100.", "This counts twice.", "A misread of the relative change.", ""]},
    {q: "In YAFS5, 1,000 youth thought of suicide. About how many told nobody?", lvl: 4, opts: ["250", "70", "600", "40"], a: 2, r: "Pattern: calculation. **Six in 10** did not reach out. (Sec. V)", w: ["Told close friends.", "Told parents.", "", "The 4% who sought professionals, among those who acted."]},
    {q: "A study measures diet and mood of 1,000 pupils on the same day and finds that poor diet goes with low mood. What can be concluded?", lvl: 4, opts: ["Poor diet causes low mood", "Low mood causes poor diet", "There is an association only", "Diet has no role in mood"], a: 2, r: "Pattern: integration with epidemiology. **Cross-sectional** data cannot give direction. (Sec. VI)", w: ["No time order is shown.", "No time order is shown.", "", "A link was found."]},
    {q: "Which statement on youth suicide is false?", lvl: 3, opts: ["Males die more often than females", "It is common before puberty", "It rises with mood disorders", "It is a public health issue"], a: 1, r: "Pattern: false statement. It is **rare before puberty** and rises after. (Sec. VII)", w: ["True.", "", "True.", "True."]},
    {q: "Serial patient: Lea, 14, screens positive on ASQ. She says that she wishes to be dead but has no plan. Where is she on the continuum and what follows?", lvl: 4, opts: ["Early; full assessment and safety plan now", "Early; reassure and rescreen next year", "Late; send home with a hotline number", "Normal; no action is needed"], a: 0, r: "Pattern: next step. Any positive screen needs thorough assessment, whatever the stage. (Sec. VIII)", w: ["", "No positive screen is ignored.", "Neither the stage nor the plan is right.", "A wish to be dead is not normal."]},
    {q: "During Lea's assessment, you learn that her father keeps a gun in a drawer. What advice saves the most lives?", lvl: 4, opts: ["Teach Lea to respect the gun", "Ask Lea to promise not to use it", "Remove or lock away the gun", "Hide only the bullets under the bed"], a: 2, r: "Pattern: principle to scenario. **Means restriction** works because firearms are the most lethal. (Sec. VIII)", w: ["Access remains.", "Promises do not protect.", "", "Easily found."]},
    {q: "Arrange from early to late: (1) making a will, (2) pessimism, (3) isolating from peers.", lvl: 3, opts: ["1, 2, 3", "3, 1, 2", "2, 3, 1", "2, 1, 3"], a: 2, r: "Pattern: sequence item. **Pessimism** is early. Isolation and a will are late, and a will is a preparatory act. (Sec. IX)", w: ["A will is late.", "Pessimism is early.", "", "A will comes after withdrawal."]},
    {q: "Which factor has been shown for self-harm but not marked for suicide in the Lancet table?", lvl: 3, opts: ["Hopelessness", "Bullying", "Parental death", "Drug and alcohol misuse"], a: 1, r: "Pattern: table detail. **Bullying** has no suicide mark. (Sec. X)", w: ["Marked for suicide.", "", "Marked for suicide.", "Marked for suicide."]},
    {q: "In this lecture, which is called the most effective protective factor?", lvl: 3, opts: ["A personal relationship with Jesus", "Owning a pet that needs daily care", "Joining many school organizations", "Having many followers on social media"], a: 0, r: "Pattern: lecturer's point. It is taught as the source of **hope**. (Sec. XI)", w: ["", "Listed, but not the most effective.", "Activities are listed, not the most effective.", "Not a protective factor."]}
  ]}
], match: [
  {id: "m6-match1", title: "Disorder and tool", left: "Disorder", right: "Tool", pairs: [
    ["Anxiety", "SCARED"],
    ["Depression", "PHQ-A"],
    ["ADHD", "Vanderbilt scales"],
    ["Suicidality", "Columbia scale"]
  ], extra: ["Denver II"]},
  {id: "m6-match2", title: "Myth and answering fact", left: "Myth", right: "Fact", pairs: [
    ["Children do not get mental illness", "Half begin before 14 years"],
    ["Patients are violent", "Only 3 to 5% of violent acts"],
    ["There is no hope", "Many recover completely"],
    ["I cannot help", "Friends and family make a big difference"]
  ]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m6", value: {title: "M6 · Mental Health", tables: [
  {title: "Disorder, tool, treatment", head: ["Disorder", "Tool", "First line"], rows: [
    ["Anxiety", "GAD-7, SCARED", "CBT, fluoxetine"],
    ["Mood", "PHQ-A", "CBT or interpersonal therapy, SSRI"],
    ["ADHD", "Vanderbilt, Conners", "Behavioral therapy, methylphenidate"],
    ["ODD, conduct", "Clinical interview", "Parent management training"]
  ]},
  {title: "Numbers", head: ["Item", "Value"], rows: [
    ["Disorders before 14", "Half"],
    ["Disorders before 24", "Three-quarters"],
    ["Depression onset", "19.5 years"],
    ["Generalized anxiety onset", "15.5 years"],
    ["10 to 19-year-olds with a disorder", "13%"],
    ["Attempts per completed suicide", "Up to 200"]
  ]},
  {title: "YAFS5 (15 to 24 years)", head: ["Finding", "Value"], rows: [
    ["Ever considered suicide", "Close to one in five"],
    ["Told nobody", "Six in 10"],
    ["Told friends", "25%"],
    ["Told parents", "7%"],
    ["Sought professional help", "4%"]
  ]},
  {title: "Early or late sign", head: ["Sign", "Timing"], rows: [
    ["Pessimism", "Early"],
    ["Difficulty in school", "Early"],
    ["Preoccupation with death", "Early"],
    ["Giving away possessions", "Late"],
    ["Last will", "Late"],
    ["Sudden improvement", "Late"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
