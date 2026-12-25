// PED20 M4 · Preventive Pediatrics
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PED20", module:
{id: "m4", short: "M4 · Preventive Pediatrics", meta: "Module 4 · Dr. Lea Marie Yap-Angeles · July 14, 2026", look: "vivid", sections: [
  {id: "m4-s1", title: "I. Tasks of Well Child Care", blocks: [
    {t: "note", label: "Source note", text: "Built from the notes of the discussion by Dr. Lea Marie Yap-Angeles, July 14, 2026, with Batch 2028 notes marked OLD TRANS. The outline of the trans ends with Coronavirus, but no text was given under it. Schedules follow the trans. Check the latest PPS, PIDSP and PFV immunization calendar before clinical use."},
    {t: "prose", text: "**Preventive pediatrics** is the keystone to the care of the infant, child and adolescent. It is the health supervision encounter with the well child, with emphasis on periodic and regular preventive healthcare."},
    {t: "prose", text: "It is mainly about **scheduled regular visits** to the pediatrician, to detect diseases, to immunize, and to monitor and assess the overall development of the child. {OT}"},
    {t: "flow", title: "Three tasks of well child care", nodes: [
      {t: "Disease detection", sub: "Surveillance and screening"},
      {t: "Disease prevention", sub: "Primary, secondary, tertiary"},
      {t: "Health promotion", sub: "Anticipatory guidance"}
    ], style: "pills"},
    {t: "head", text: "Disease detection", lvl: 1},
    {t: "table", title: "Surveillance against screening", head: ["Feature", "Surveillance", "Screening"], rows: [
      ["How it is done (key)", "By the **experience and skill** of the pediatrician", "By **validated tools** with known specificity and sensitivity"],
      ["When", "Every well child visit", "At set times, or when there is concern"],
      ["Anemia as the example", "Dietary and nutritional history, then look for signs and symptoms on physical examination", "Hemoglobin and hematocrit"]
    ]},
    {t: "head", text: "Disease prevention", lvl: 1},
    {t: "table", title: "Three levels of prevention", head: ["Level", "Who and when", "Goal", "Examples"], rows: [
      ["**Primary**", "Whole population, before disease", "Protect people from developing a disease or experiencing an injury", "Advice on good nutrition or healthy diet, **immunization**"],
      ["**Secondary**", "Patients with specific risk factors, after an illness or serious risk factor is identified. Strategies are individualized", "Halt or slow the progress of disease in its **earliest stages**", "Pap smear and mammogram in women, blood sugar monitoring in diabetes, periodic blood pressure monitoring in hypertension"],
      ["**Tertiary**", "Patients with complicated, long-term health problems", "Prevent further physical deterioration and maximize **quality of life**", "Stroke or physical rehabilitation, chronic pain management"]
    ], noFolders: true, widths: [14, 28, 28, 30], pad: "snug", minW: 680},
    {t: "head", text: "Health promotion and anticipatory guidance", lvl: 1},
    {t: "prose", text: "**Anticipatory guidance** is advice given before a problem or a stage arrives. The focus is on the wellness and strengths of the family: help the family address relationship issues, broach important safety topics and access community services."},
    {t: "figure", slot: "m4-f1", label: "Figure No. 1", caption: "PPS revised recommendations for preventive pediatric health care, 2024.", describes: "A photographed grid. Rows list visits, screening, immunization, supplementation, guidance and procedures for patients at risk. Columns run from prenatal to 19 years. Dots mean done at every visit, stars mean only for those at high risk."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is a Pap smear not primary prevention? 2. Why do you need both surveillance and screening for anemia?", answer: "1. It does not stop the disease from starting. It looks for early change in a person at risk, so treatment starts at the earliest stage. 2. Surveillance is done at every visit and depends on skill, so mild cases slip by. A validated laboratory test finds them at set ages."}
  ]},
  {id: "m4-s2", title: "II. Prenatal Visit and Breastfeeding", blocks: [
    {t: "head", text: "Prenatal visit", lvl: 1},
    {t: "list", items: ["**Orient the mother** about newborn care and procedures at birth.", "**Elicit information** about the parents and family: What are the jobs of the parents? Is the child wanted? Are there chromosomal or genetic diseases in the family?", "Give anticipatory guidance to decrease the risk of injury and identify risk factors for **child maltreatment**.", "Prevent smoking, alcohol intake and exposure to **teratogens**.", "**Tetanus toxoid** immunization for the mother, given at **27 to 36 weeks** age of gestation (AOG), and for each pregnancy, not just the first.", "Advice on maternal nutrition, to include **folic acid** supplementation to prevent **neural tube defects**."]},
    {t: "head", text: "Breastfeeding", lvl: 1},
    {t: "prose", text: "The mother should **exclusively breastfeed up to 6 months** of age, if possible. Give cow's milk only if the mother cannot breastfeed. {OT}"},
    {t: "columns", head: ["Benefits of breast milk", "Advantages of breastfeeding"], cols: [
      ["Safe, sterile and always available", "Perfect nutrients to sustain growth and development from birth to 6 months", "Easily digested and absorbed, so breastfed babies may have fewer stools than formula-fed babies", "Contains antibodies and substances that protect against infection", "Contains fats (DHA) that enhance brain development and intelligence"],
      ["Promotes emotional bonding between baby and mother", "Protects the mother against cancer (breast, uterus, ovaries), obesity and postpartum hemorrhage", "Promotes early return to pre-pregnancy weight", "Gives the family big financial savings"]
    ]},
    {t: "prose", text: "**DHA** is docosahexaenoic acid, an omega-3 fatty acid built into the brain and retina. After 6 months, milk (breast or formula) is no longer enough to sustain growth and development, so **complementary feeding** starts at 6 months."},
    {t: "table", title: "Recommended breast milk storage period", head: ["Place", "Duration"], rows: [
      ["Room temperature below 25°C", "4 hours"],
      ["Room temperature above 25°C", "**1 hour**"],
      ["Refrigerator (4°C)", "8 days"],
      ["Freezer compartment, 1-door refrigerator", "2 weeks"],
      ["Freezer compartment, 2-door refrigerator", "3 months"],
      ["Deep freezer with constant temperature (-20°C)", "6 months"]
    ], noFolders: true, widths: [64, 36], pad: "snug"},
    {t: "prose", text: "In the Philippines, store it at room temperature for only 1 hour, because it is always above 25°C. {OT}"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why give tetanus toxoid in every pregnancy at 27 to 36 weeks? 2. Why must folic acid start early? 3. Why does breast milk spoil faster here than the usual 4-hour rule?", answer: "1. Maternal antibodies cross the placenta mostly in the third trimester, and they wane between pregnancies. Each baby needs a fresh supply timed before birth. 2. The neural tube closes in week 4, often before the mother knows that she is pregnant. Folate must already be adequate by then. 3. Bacteria multiply faster with heat. Our rooms are above 25°C, so the 1-hour limit applies."}
  ]},
  {id: "m4-s3", title: "III. At Birth: Discharge and Follow-Up", blocks: [
    {t: "list", items: ["Every infant must be **totally appraised and monitored daily** until discharge.", "**Colostrum** is the perfect first food for the newborn. It is the first, thick, antibody-rich milk.", "The optimal time of discharge of a healthy newborn is decided by the physician caring for the baby."]},
    {t: "head", text: "Minimum criteria for discharge before 48 hours", lvl: 1},
    {t: "prose", text: "From the **Philippine Society of Newborn Medicine**, for healthy term newborns."},
    {t: "table", title: "Discharge checklist", head: ["Criterion", "What is required"], rows: [
      ["**Physiologic stability**", "Normal and stable vital signs in the preceding **12 hours**: cardiac rate 100 to 160 bpm, respiratory rate 30 to 40 cpm, temperature 36.5 to 37.5°C. No abnormality that requires monitoring. No significant jaundice in the first 24 hours of life. Regular urination and at least one spontaneous stool"],
      ["**Feeding**", "Documented proper latch, milk transfer, swallowing, infant satiety and absence of nipple discomfort, for at least **two feedings** {OT}"],
      ["**Vaccines**", "Birth doses of **BCG** and **hepatitis B**"],
      ["**Neonatal screening**", "Expanded newborn screening, hearing screening, and **pulse oximeter** screening for critical congenital heart disease"],
      ["**Parents**", "Able to care for the child: recognize signs of illness, care of cord, skin and genitalia, maternal confidence in feeding, and understanding of the importance of follow-up or emergency consultation"],
      ["**Home**", "Breastfeeding and social support, home suitability, ability to adhere to home isolation recommendation"],
      ["**Documents**", "Completed documents, checklist and discharge instructions"]
    ], noFolders: true, widths: [24, 76], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The printed respiratory rate of 30 to 40 is narrow. Standard newborn references use up to 60 breaths per minute as the upper limit of normal, so 50 in a comfortable newborn is not a reason to hold discharge."},
    {t: "head", text: "Follow-up", lvl: 1},
    {t: "list", items: ["Complete written follow-up recommendations based on the results of **newborn screening (NBS)**.", "Give the schedule and place of follow-up, with the attending physician or a caregiver nearest the locality.", "If discharged **before 24 hours** after delivery, the infant must be examined within **24 to 72 hours** of discharge, or any time if danger signs are observed."]},
    {t: "head", text: "Purpose of the follow-up visit", lvl: 1},
    {t: "list", items: ["Assess general health, hydration and degree of **jaundice**. Weigh the patient, identify new problems, and obtain evidence of adequate feeding, nutrition and defecation. Is the infant thriving?", "Reinforce maternal or family education in infant care, particularly feeding.", "Review the feeding pattern and technique, including position, latch-on and swallowing.", "Assess the quality of mother-infant interaction and details of infant behavior.", "Review the laboratory results done before discharge.", "Perform screening tests not yet done, and others clinically indicated, such as **serum bilirubin** when jaundice looks too intense to be physiologic.", "Encourage compliance with periodic follow-up and preventive care."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is jaundice in the first 24 hours a reason not to discharge? 2. Why must a stool be passed before going home? 3. Why use a pulse oximeter on a pink baby?", answer: "1. Physiologic jaundice appears after the first day. Earlier jaundice suggests hemolysis or infection, which can reach dangerous levels at home. 2. It shows that the bowel is open. No stool may mean imperforate anus, Hirschsprung disease or other obstruction. 3. Critical heart disease may depend on an open ductus. Mild desaturation is invisible to the eye, and the baby collapses when the ductus closes at home."}
  ]},
  {id: "m4-s4", title: "IV. Developmental Surveillance, Red Flags and Reading Aloud", blocks: [
    {t: "prose", text: "**Developmental surveillance** should be done at **every well-child visit**. History taking, a complete physical examination and observation of the child are the most powerful tools to assess growth and development."},
    {t: "list", items: ["**Elicit and attend to** the parents' concerns about their child's development", "**Maintain** a developmental history", "**Make accurate** and informed observations of the child", "**Identify** the presence of risk and protective factors", "**Document** the process and findings"], ord: true},
    {t: "prose", text: "**Developmental screening** should be done at **9, 18 and 30 months** and every year thereafter. These are not the only times: it can be done whenever there is concern or abnormality."},
    {t: "prose", text: "Each child grows at his or her own pace. A **red flag** means that the child has not achieved a particular milestone, which raises a concern. Monitor and observe, since it might lead to referral to a developmental physician."},
    {t: "table", title: "Language and cognitive red flags", head: ["Age", "Red flag"], rows: [
      ["Neonatal period", "Does not respond to loud sounds"],
      ["2 months", "Does not alert to voice"],
      ["4 months", "No cooing or gurgling sounds"],
      ["6 months", "Lack of turning toward voices"],
      ["9 months", "Lack of babbling with consonants"],
      ["12 months", "Does not respond to name, does not understand \"no\""],
      ["15 months", "Does not use words such as mama and papa or dada"],
      ["18 months", "Not using at least 6 words"],
      ["24 months", "Lack of words and two-word meaningful sentences, inability to follow simple commands"],
      ["36 months", "Inability to use three-word sentences"],
      ["4 years", "Unclear speech, does not answer simple questions, inability to use pronouns"],
      ["5 years", "Inability to rhyme, to recognize shapes, letters and colors. Resists dressing, sleeping and using the toilet"],
      ["6 to 12 years", "Cannot retell or summarize a story with beginning, middle and end"]
    ], noFolders: true, widths: [24, 76], pad: "snug"},
    {t: "table", title: "Motor red flags", head: ["Age", "Red flag"], rows: [
      ["Neonatal period", "Muscle tone too low to feed"],
      ["2 months", "Cannot raise head when prone"],
      ["4 months", "Unable to bring hands to midline"],
      ["6 months", "Does not pass an object from one hand to another"],
      ["9 months", "**Inability to sit**, lack of rolling"],
      ["12 months", "Does not stand or bear weight on legs when supported"],
      ["15 months", "**No pincer grasp**"],
      ["18 months", "**Inability to walk independently**"],
      ["24 months", "Inability to walk well"],
      ["36 months", "Frequent falling or difficulty with stairs"],
      ["4 years", "Does not jump in place"],
      ["5 years", "Does not draw pictures, squares or a cross, poor balance"],
      ["6 to 12 years", "Does not skip or hop on one foot, does not write name"]
    ], noFolders: true, widths: [24, 76], pad: "snug"},
    {t: "table", title: "Socio-emotional red flags", head: ["Age", "Red flag"], rows: [
      ["Neonatal period", "Caregiver shows indifference or disinterest in the infant"],
      ["2 months", "Lack of looking at faces, lack of fixation"],
      ["4 months", "Lack of smiling"],
      ["6 months", "No smiling, laughing or expression"],
      ["9 months", "Absence of back-and-forth smiles and vocalizations in conversation"],
      ["12 months", "Indifferent or resistant attachment to caregiver, does not look where caregiver points"],
      ["15 months", "No **proto-imperative pointing** (points to a desired object)"],
      ["18 months", "No **proto-declarative pointing** (points to show interest) or showing gestures"],
      ["24 months", "Does not imitate actions or words of caregivers, poor eye contact"],
      ["36 months", "Lack of pretend play"],
      ["4 years", "Ignores other children"],
      ["5 years", "Unusually fearful, sad, shy or angry. Does not distinguish between real and make-believe"],
      ["6 to 12 years", "Does not make friends, cannot recognize feelings in others"]
    ], noFolders: true, widths: [24, 76], pad: "snug"},
    {t: "head", text: "Reading aloud", lvl: 1},
    {t: "prose", text: "The **Philippine Ambulatory Pediatric Association** advises reading aloud to children, as it was shown to improve literacy and language skills. It can start at 6 months."},
    {t: "table", title: "Reading aloud by age", head: ["Age", "What the parent does"], rows: [
      ["6 to 12 months", "Hold the baby on the lap with a picture book, point at and name pictures"],
      ["12 to 18 months", "The child can hold a book. Ask the child to point at things (\"Where's the apple?\")"],
      ["18 to 24 months", "Point and ask \"What's this?\" and let the child answer"],
      ["24 to 36 months", "Keep on reading stories as a routine"]
    ], noFolders: true, widths: [26, 74], pad: "snug"},
    {t: "table", title: "Milestones of early literacy development", head: ["Area", "6 to 12 mo", "12 to 24 mo", "2 to 3 yr", "3 to 4 yr", "4 to 5 yr"], rows: [
      ["Motor: what the child does", "Holds head steady, sits in lap without support, grasps book and puts it in mouth, drops and throws book", "Holds and walks with book, no longer puts it in mouth right away, turns board book pages", "Learns to turn paper pages, 2 to 3 at a time, starts to scribble", "Turns pages one at a time from left to right, sits still for longer stories, scribbles and draws", "Starts to copy letters and numbers, sits still for even longer stories"],
      ["Communication and cognition", "Smiles, babbles, coos, likes your voice and pictures of baby faces, begins ma, ba, da, responds to own name, pats picture", "Says single words, then 2 to 4-word phrases, gives book to adult to read, points at pictures, turns book right-side up, names pictures", "Adds 2 to 4 new words per day, names familiar objects, likes the same book again, completes sentences and rhymes", "Recites whole phrases, moves toward letter recognition, begins to detect rhyme, pretends to read to dolls", "Listens longer, recognizes numbers and letters, retells familiar stories, makes rhymes"],
      ["What parents can do", "Talk back and forth, cuddle, point at and name things, follow cues for more or stop, play peek-a-boo", "Smile and answer, let the child turn pages, use books in family routines, use books to calm", "Ask Where is the dog, read the same book again, talk about pictures, keep books in daily routines", "Ask What happens next, point out letters, numbers and same first sounds, make up stories", "Relate the story to own experiences, let the child see you read, ask the child to tell the story, encourage writing"],
      ["What to read", "Board and cloth books, baby faces, nursery rhymes", "Board books, rhyming books, books that name things", "Rhyming books, picture books that tell stories, search and find", "Longer picture stories, counting and alphabet books", "Fairy tales and legends, longer stories with fewer pictures"]
    ], noFolders: true, widths: [14, 18, 18, 16, 17, 17], pad: "tight", minW: 900, fromFig: "Figure No. 2", caption: "Typed out from the Reach Out and Read chart. From birth to 6 months: talk, sing, read and play."},
    {t: "note", label: "Source note", text: "The trans captions this chart with the PPS recommendations title, the caption of Figure No. 1. The picture itself is the Reach Out and Read chart."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is proto-declarative pointing the more social of the two? 2. Why does a neonate have a red flag about the caregiver and not the baby?", answer: "1. Pointing to get an object only uses the adult as a tool. Pointing to share interest shows joint attention, which is missing early in autism. 2. A newborn's emotional development depends on the caregiver. Indifference predicts poor bonding and a risk of maltreatment."}
  ]},
  {id: "m4-s5", title: "V. Screening the Adolescent", blocks: [
    {t: "prose", text: "**HEEADSSS** is the interview used to probe the history of an adolescent. Ask the parent to step out of the room, so that the patient is more open. You act as an investigative reporter who asks personal questions."},
    {t: "checks", title: "HEEADSSS", items: [
      {ic: "H", t: "Home", sub: "Who lives with you? Do you have a good relationship with them? How many are you in the house?"},
      {ic: "E", t: "Education or employment", sub: "Where do you go to school? How are you doing? Do you ever cut classes?"},
      {ic: "E", t: "Eating", sub: "Diet and eating disorders: vomiting after eating, use of laxatives, starving oneself"},
      {ic: "A", t: "Activities", sub: "Do you have friends? What do you do with them? What activities do you like?"},
      {ic: "D", t: "Drugs", sub: "Do friends use drugs or drink alcohol? Have you ever tried?"},
      {ic: "S", t: "Sexual activity and identity", sub: "Attraction to boys or girls, relationships, sex, knowing how to say no, protection against STD"},
      {ic: "S", t: "Suicide and depression", sub: "Ever felt so sad or depressed? Ever thought about hurting yourself? What were the circumstances?"},
      {ic: "S", t: "Safety", sub: "Ever felt unsafe, and what were the circumstances?"}
    ], tone: "accent"},
    {t: "prose", text: "The eight letters stand for home, education or employment, eating, activities, drugs, sexuality, suicide or depression, and safety."},
    {t: "head", text: "Physical examination", lvl: 1},
    {t: "list", items: ["**Tanner staging** or sexual maturity rating", "**Breast** examination", "Examination of the **spine and shoulders** (scoliosis and kyphosis)", "Inspection of the **genitals and anus**"]},
    {t: "head", text: "Laboratory tests", lvl: 1},
    {t: "list", items: ["**CBC**, or at least hemoglobin and hematocrit, at **every stage of adolescence**", "**Urinalysis** on first visit", "Vaginal wet mount and **Pap smear** for sexually active females", "Serologic test for **syphilis** for sexually active males", "Tests for ~~gonorrhea~~ and ~~Chlamydia~~ for sexually active males and females", "Immunization update"]},
    {t: "head", text: "Anticipatory guidelines", lvl: 1},
    {t: "list", items: ["**Self-breast examination** for females", "Healthy lifestyle: physical activity, diet, avoidance of alcohol, smoking and drug use", "Sexual behavior and the risk of acquiring STDs, including HIV", "Injury and accident prevention: sports protective gear, seat belts, no driving under the influence of alcohol, no smoking in bed, no handgun use"]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does the interview begin with home and end with suicide and safety? 2. Why repeat a CBC at each stage of adolescence?", answer: "1. It moves from neutral to sensitive topics. Trust built on easy questions makes honest answers more likely later. 2. Growth raises iron needs in both sexes, and menstruation adds losses in girls, so a normal early result does not cover later years."}
  ]},
  {id: "m4-s6", title: "VI. Atopy Screening and Dietary Prevention of Allergy", blocks: [
    {t: "prose", text: "**Atopy** is the inherited tendency to make IgE against common allergens. The Philippine Society of Allergy, Asthma and Immunology advises that **all children** be screened for atopy, especially those with a family history of asthma, allergic rhinitis, atopic dermatitis, and food or drug allergy."},
    {t: "prose", text: "If one or more symptoms are **persistent**, the child needs closer observation, and referral to an allergologist if uncontrollable."},
    {t: "table", title: "Red flag signs of atopy", head: ["System", "Symptoms"], rows: [
      ["**Respiratory**", "Chronic cough with or without wheezing, shortness of breath, chest tightness, trouble sleeping due to coughing, fatigue, problems with feeding or grunting during infancy"],
      ["**Nasal**", "Frequent sneezing, rhinorrhea, itchiness, nasal congestion"],
      ["**Ocular**", "Bluish or brownish discoloration around both eyes, puffiness under the eyes, redness and tearing, itchiness"],
      ["**Skin**", "Dryness and itchiness"],
      ["**Gastrointestinal**", "Itchiness of the roof of the mouth and throat, colic, vomiting, stomach cramps, diarrhea, bloody stools"]
    ], noFolders: true, widths: [24, 76], pad: "snug"},
    {t: "head", text: "Dietary primary prevention of allergic diseases", lvl: 1},
    {t: "table", title: "What is recommended and what is not, by period", head: ["Period", "Recommended", "Not recommended"], rows: [
      ["**Pregnancy, diet**", "None listed", "Increased intake of certain foods, or avoidance of allergenic foods, to prevent allergy in the child"],
      ["**Pregnancy, supplements**", "Atopic mother: ~~Lactobacillus rhamnosus GG~~ from 36 weeks AOG, continued while breastfeeding or given directly to the infant until 6 months, to prevent atopic dermatitis", "Vitamins, minerals, antioxidants and long-chain polyunsaturated fatty acids. Probiotics in a non-atopic mother"],
      ["**Lactation**", "None listed", "Any specific maternal diet"],
      ["**Postnatal, milk**", "**Exclusive breastfeeding** for at least 3 to 6 months to prevent asthma. High-risk infant who cannot be breastfed: **partially hydrolyzed whey** or **extensively hydrolyzed casein** formula for at least 6 months", "Soy milk, amino acid-based, organic cow's milk and non-bovine formulas"],
      ["**Postnatal, food**", "Fish rich in long-chain polyunsaturated fatty acid (**LCPUFA**), to prevent asthma", "Delaying complementary feeding beyond 6 months, organic food"],
      ["**Postnatal, supplements**", "None listed", "Fish oil, probiotics, prebiotics, vitamin D, virgin coconut oil, bovine colostrum, beta-glucan, spirulina, mangosteen and other dietary supplements"],
      ["**Childhood**", "Lifestyle modification, with exercise and diet change, in children with **obesity**", "None listed"]
    ], noFolders: true, widths: [20, 42, 38], pad: "snug", minW: 640},
    {t: "table", title: "Timing of highly allergenic foods", head: ["Food", "Introduce at"], rows: [
      ["**Cooked egg**", "4 to 6 months"],
      ["**Wheat**", "Less than 6 months"],
      ["**Peanut**", "4 to 11 months"],
      ["**Fish**", "6 to 9 months"]
    ], noFolders: true, widths: [50, 50], pad: "snug"},
    {t: "prose", text: "Feed the infant at the scheduled age of 6 months, as delaying the feeding can cause more allergies."},
    {t: "ai", title: "How early food prevents allergy", items: [
      {t: "p", text: "The trans says that delay causes more allergies but gives no mechanism. This explanation is added."},
      {t: "h", text: "Two routes, two outcomes"},
      {t: "why", items: [
        {icon: "check", tone: "good", title: "Food met by the gut first", text: "Tolerance", why: "Dendritic cells of the intestine drive regulatory T cells, which quiet the response to that food."},
        {icon: "alert", tone: "bad", title: "Food met by broken skin first", text: "Sensitization", why: "In a child with eczema, food protein in house dust enters through the skin and drives Th2 cells and IgE."}
      ]}
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is soy formula not a safe substitute in a high-risk infant? 2. Why does eating fish help while fish oil capsules are not advised?", answer: "1. Soy is itself a complete foreign protein that can sensitize the infant. Hydrolyzed formula works because its proteins are cut small. 2. The recommendation follows trials: dietary fish was linked with less asthma, while supplementation did not show the same prevention."}
  ]},
  {id: "m4-s7", title: "VII. Physical Examination and Growth Measurement", blocks: [
    {t: "prose", text: "The approach to a thorough physical examination, and the interpretation of findings, must be **age-appropriate**. A globular abdomen is normal in an infant but abnormal in a 5-year-old who is not overweight. Respect an older child's privacy, and examine more thoroughly in symptomatic patients."},
    {t: "prose", text: "The **WHO child growth standards** are the reference for weight, height and head circumference. Growth points are read by **z-scores** (standard deviation scores) and not by percentiles."},
    {t: "figure", slot: "m4-f3", label: "Figure No. 3", caption: "Weight-for-age, girls, 2 to 5 years (z-scores), WHO.", describes: "Lines at 3, 2, 0, -2 and -3."},
    {t: "table", title: "Growth indicators and z-score interpretation", head: ["Z-score", "Length or height-for-age", "Weight-for-age", "Weight-for-length or height", "BMI-for-age"], rows: [
      ["Above 3", "Very tall", "Check weight-for-height", "**Obese**", "**Obese**"],
      ["Above 2", "Normal", "Check weight-for-height", "**Overweight**", "**Overweight**"],
      ["Above 1", "Normal", "Check weight-for-height", "Possible risk of overweight", "Possible risk of overweight"],
      ["0 (median)", "Normal", "Normal", "Normal", "Normal"],
      ["Below -1", "Normal", "Normal", "Normal", "Normal"],
      ["Below -2", "**Stunted**", "**Underweight**", "**Wasted**", "**Wasted**"],
      ["Below -3", "Severely stunted", "Severely underweight", "Severely wasted", "Severely wasted"]
    ], noFolders: true, widths: [14, 22, 22, 21, 21], pad: "snug", minW: 640},
    {t: "list", items: ["If weight-for-age is above 1 or 2, the better indicator is **weight-for-height**, since a taller child is expected to be heavier.", "If height-for-age is above 3, the child is very tall. It is usually not a problem, but make sure that there are no endocrine symptoms of a ~~growth hormone~~-secreting tumor."]},
    {t: "head", text: "Measurements", lvl: 1},
    {t: "list", items: ["Below 2 years: **recumbent length**.", "2 years or more and able to stand: **standing height**. If too weak to stand, take the recumbent length and **subtract 0.7 cm**.", "**Head circumference** is measured until 3 years old.", "**Weight-for-length or height** is reliable even when the age is not known.", "**BMI** standards enable early detection and prevention of overweight and obesity.", "Indicate on the growth chart if the patient has **edema**, since edema adds weight."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why can edema hide severe malnutrition? 2. Why is weight-for-height useful in an abandoned child?", answer: "1. Fluid adds weight. A child with kwashiorkor may plot as normal while the true tissue mass is very low. 2. It compares two measurements taken now. No birth date is needed."}
  ]},
  {id: "m4-s8", title: "VIII. Blood Pressure in Children", blocks: [
    {t: "list", items: ["The **Pediatric Nephrology Society of the Philippines** recommends routine measurement starting at 3 years of age. It can be measured anytime.", "It must be done, **regardless of age**, on all ill patients, all patients at risk, and those with findings suggestive of renal or vascular involvement.", "**Patients at risk**: obese, taking medications that may raise the blood pressure, history of aortic obstruction or coarctation of the aorta, and diabetes.", "Adults have only one set of values. Children need a **percentile chart** using age, sex and height."]},
    {t: "table", title: "Blood pressure categories", head: ["Category", "1 to 13 years", "Above 13 years", "What to do"], rows: [
      ["**Normotension**", "Below the 90th percentile", "Below 120/80", "Encourage healthy diet, sleep and physical activity"],
      ["**Elevated**", "Not defined in the trans", "Not defined in the trans", "Physical activity and diet management if obese. Investigate for factors that might need drug therapy"],
      ["**Stage 1**", "95th to below 95th percentile + 12 mmHg, or 130/80 to 139/89", "130/80 to 139/89", "Listed without action"],
      ["**Stage 2**", "95th percentile + 12 mmHg or higher, or 140/90 or higher", "140/90 or higher", "Listed without action"]
    ], noFolders: true, widths: [16, 32, 22, 30], pad: "snug", minW: 640},
    {t: "prose", text: "**Elevated blood pressure** was previously called prehypertension. The name was changed to emphasize lifestyle measures that prevent a further rise."},
    {t: "note", label: "AI suggests", text: "The trans repeats the stage 1 range (95th to below 95th + 12 mmHg) under stage 2. In the 2017 AAP guideline that its chart comes from, stage 2 starts at the 95th percentile + 12 mmHg. The same guideline defines elevated as 90th to below the 95th percentile, or 120/80 to below the 95th (1 to 12 years), and 120 to 129 over below 80 from 13 years."},
    {t: "table", title: "Blood pressure of boys by age and height", head: ["BP percentile", "Height at 5th percentile", "Height at 50th percentile", "Height at 95th percentile"], rows: [
      ["## 1 year (77.2, 82.4, 87.9 cm)"],
      ["50th", "85/40", "86/41", "88/42"],
      ["90th", "98/52", "100/53", "101/54"],
      ["95th", "102/54", "103/55", "105/57"],
      ["95th + 12", "114/66", "115/67", "117/69"],
      ["## 3 years (92.5, 99, 105.8 cm)"],
      ["50th", "88/45", "90/47", "92/49"],
      ["90th", "101/58", "103/59", "105/61"],
      ["95th", "106/60", "107/62", "109/64"],
      ["95th + 12", "118/72", "119/74", "121/76"],
      ["## 5 years (104.4, 112.4, 120.3 cm)"],
      ["50th", "91/51", "94/53", "96/55"],
      ["90th", "103/63", "106/65", "108/67"],
      ["95th", "107/66", "109/69", "112/71"],
      ["95th + 12", "119/78", "121/81", "124/83"],
      ["## 7 years (116.1, 125.1, 134.5 cm)"],
      ["50th", "94/56", "97/58", "99/59"],
      ["90th", "106/68", "109/70", "111/71"],
      ["95th", "110/71", "112/73", "116/74"],
      ["95th + 12", "122/83", "124/85", "128/86"]
    ], noFolders: true, widths: [25, 25, 25, 25], pad: "tight", align: ["left", "center", "center", "center"], fromFig: "Figure No. 4", caption: "Selected ages and height columns typed from Figure No. 4 (mmHg, systolic/diastolic). The full chart has ages 1 to 17 and seven height columns."},
    {t: "case", label: "Question", prompt: "A 5-year-old boy of average height has a repeated BP of 115/72. How is it classified?", answer: "Stage 1 hypertension", rationale: "At the 50th height percentile, the 95th is 109/69 and the 95th + 12 is 121/81. The reading falls between them."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does a taller child have a higher normal BP? 2. Why check the BP of a 1-year-old with coarctation history?", answer: "1. A longer body needs more pressure to perfuse it. The same reading can be normal in a tall child and high in a short one. 2. Repair can fail or narrow again. The age limit of 3 years is only for healthy children."}
  ]},
  {id: "m4-s9", title: "IX. Newborn Screening and Hearing Screening", blocks: [
    {t: "head", text: "Inborn errors of metabolism", lvl: 1},
    {t: "prose", text: "**Inborn errors of metabolism** are genetic defects of an enzyme or transporter that make a substance build up or run short. The baby looks well at birth because the placenta cleared the toxin."},
    {t: "prose", text: "**Republic Act No. 9288**, the Newborn Screening Act of 2004, requires screening **after 24 hours of life**, regardless of gestational age or clinical status."},
    {t: "list", items: ["Preterm (below 37 weeks), low birth weight and sick neonates: a sample may be taken before 24 hours if a **blood transfusion** will be done.", "Otherwise the sample is taken immediately after 24 hours, and a **repeat** is collected at the **28th day** of life."]},
    {t: "columns", head: ["Basic panel of six", "Expanded newborn screening"], cols: [
      ["Congenital hypothyroidism", "Phenylketonuria", "Galactosemia", "G6PD deficiency", "Congenital adrenal hyperplasia", "Maple syrup urine disease"],
      ["22 or more disorders", "Hemoglobinopathies", "Organic acid disorders", "Fatty acid oxidation disorders", "Amino acid disorders", "Available since December 2014"]
    ]},
    {t: "note", label: "Source note", text: "The trans prints the low birth weight limit as below 200 g. No newborn weighs that. The usual cutoff in the newborn screening protocol is below 2,000 g."},
    {t: "head", text: "Hearing impairment", lvl: 1},
    {t: "prose", text: "**Republic Act No. 9709** is the Universal Newborn Hearing Screening and Intervention Act of 2009."},
    {t: "flow", title: "Hearing screening timeline", nodes: [
      {t: "Born in hospital", sub: "Screen before discharge, unless parents object"},
      {t: "Born outside", sub: "Screen within 3 months"},
      {t: "Failed first screen", sub: "Repeat at about 1 month"},
      {t: "Failed again", sub: "Brainstem auditory evoked response"},
      {t: "Intervention", sub: "Before 6 months"}
    ]},
    {t: "list", items: ["All infants born in hospitals shall undergo newborn **hearing loss screening before discharge**, unless parents or legal guardians object.", "Infants not born in hospitals should be screened within the **first 3 months**.", "A positive screen needs audiologic examination, follow-up, recall and **intervention before 6 months**.", "Most babies who failed the first screen pass the second at 1 month. Those who still fail usually go to a **brainstem auditory evoked response**, done before the 6th month."]},
    {t: "table", title: "The two laws side by side", head: ["Feature", "RA 9288", "RA 9709"], rows: [
      ["Screens for (key)", "**Metabolic** disorders", "**Hearing** loss"],
      ["Year", "2004", "2009"],
      ["Timing", "After 24 hours of life", "Before discharge, or within 3 months if not born in a hospital"],
      ["Repeat", "28th day for preterm, low birth weight and sick", "About 1 month after a failed screen"]
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why wait 24 hours before the heel prick? 2. Why take the sample before a transfusion even if it is too early? 3. Why must hearing loss be treated before 6 months?", answer: "1. The baby must first be fed. Phenylalanine and similar substances rise only after milk protein intake, so an early sample gives a false negative. 2. Donor red cells carry normal enzymes and hemoglobin, which would hide G6PD deficiency, galactosemia or a hemoglobinopathy. 3. The critical period for language starts in the first year. Without sound input the auditory pathway does not wire normally."}
  ]},
  {id: "m4-s10", title: "X. Eye Screening", blocks: [
    {t: "prose", text: "The single most effective way of determining the child's eye health is a simple **non-invasive eye and vision screening test**. The Philippine Society of Pediatric Ophthalmology and Strabismus (**PSPOS**) and the Philippine Academy of Ophthalmology (**PAO**) recommend regular screening from infancy until maturity of the visual system. {OT}"},
    {t: "head", text: "Who needs a comprehensive ophthalmologic examination", lvl: 1},
    {t: "list", items: ["Premature infants at risk for retinopathy of prematurity (ROP): born below 32 weeks AOG, birth weight below 1,500 g, or above these limits with a stormy medical course", "Infants and children with **metabolic disorders**, or signs like somnolence, developmental delay, failure to thrive, jaundice, lethargy, poor appetite and seizures", "Medical conditions known to have **associated eye problems**: cerebral palsy, Down syndrome, mental retardation, hearing impairment, idiopathic arthritis, neurofibromatosis", "History of **squinting, head tilt or head turn**", "History of visual difficulties and learning problems", "**Family history** of strabismus, amblyopia, congenital cataract, congenital glaucoma, retinoblastoma, or ocular and other systemic genetic diseases"]},
    {t: "prose", text: "**ROP** is abnormal growth of vessels in a retina that was not fully vascularized at birth. **Strabismus** is misalignment of the eyes. **Amblyopia** is poor vision from lack of use of an eye during development."},
    {t: "head", text: "Population for ROP screening", lvl: 1},
    {t: "list", items: ["All newborns with gestational age of **32 weeks or less**", "All newborns with birth weight of **1,500 g or less**", "Newborns of **32 to 36 weeks** with a risk factor in **STOP**"]},
    {t: "checks", title: "STOP: risk factors at 32 to 36 weeks", items: [
      {ic: "S", t: "Severe sepsis", sub: ""},
      {ic: "T", t: "Transfusion", sub: "Packed red cells within the first 10 days of life, due to anemia"},
      {ic: "O", t: "Oxygen", sub: "Especially without an oxygen blender"},
      {ic: "P", t: "Prematurity with unstable course", sub: "High risk as assessed by the attending physician"}
    ], tone: "warn"},
    {t: "prose", text: "STOP stands for severe sepsis, packed red cell transfusion within the first 10 days of life, oxygen use without a blender, and prematurity with an unstable clinical course."},
    {t: "table", title: "When to do the first ROP examination", head: ["Gestational age", "First examination"], rows: [
      ["Below 28 weeks", "At 31 weeks of age, or prior to discharge, whichever is earlier"],
      ["28 weeks and above", "At about 20 days of life, or prior to discharge, whichever is earlier"]
    ], noFolders: true, widths: [34, 66], pad: "snug"},
    {t: "head", text: "Visual acuity", lvl: 1},
    {t: "table", title: "Tests of visual acuity", head: ["Test", "For whom", "How"], rows: [
      ["**Fixes and follows**", "Infants to preverbal children", "Use a toy as a target for one eye while the other is occluded"],
      ["**LEA picture chart**", "Preschoolers, or children not familiar with letters", "Names or matches pictures"],
      ["**Sloan letter or HOTV chart**", "Literate children", "Reads letters"]
    ], noFolders: true, widths: [28, 36, 36], pad: "snug"},
    {t: "figrow", figs: [
      {slot: "m4-f5", label: "Figure No. 5", caption: "LEA chart.", describes: "Rows of house, square, circle and apple symbols that get smaller."},
      {slot: "m4-f6", label: "Figure No. 6", caption: "Sloan letter chart.", describes: "Rows of letters for reading at 10 feet."}
    ]},
    {t: "table", title: "Expected acuity by age", head: ["Age", "Should read at least"], rows: [
      ["Up to 3 years 11 months", "20/50 (10/25)"],
      ["4 years to 4 years 11 months", "20/40 (10/20)"],
      ["5 years and older", "20/30 (10/15)"]
    ], noFolders: true, widths: [54, 46], pad: "snug"},
    {t: "head", text: "Inspection and ocular motility", lvl: 1},
    {t: "list", items: ["**External inspection**: look for eyelid deformities, ptosis and hemangioma. Pupils should be round, centered and constrict to light.", "**Corneal light reflex**: with a penlight as target, the reflex should be seen simultaneously at the center of the pupil of each eye.", "**Versions and ductions**: the eyes should cover all fields of gaze as they follow a moving object.", "**Crossover cover test** (alternate cover test): while the patient fixes on a target, cover the eyes alternately. Any movement means refer."]},
    {t: "table", title: "Eye screening by age", head: ["Check", "Normal", "Refer"], rows: [
      ["## Birth"],
      ["Visual response", "Response to light, fixes and follows by 3 months", "Poor or asymmetric response"],
      ["Inspection", "Clean, non-droopy lid, white conjunctiva, clear cornea", "Droopy lid or discharge, red eye, opacities"],
      ["Ocular motility", "Steady and aligned eyes, pupils reactive to light", "Jiggly and misaligned eyes, non-reactive pupil"],
      ["Ophthalmoscopy", "Red-orange reflex", "Absent, dull or asymmetric red-orange reflex (ROR), **leukocoria**"],
      ["## 6 to 12 months"],
      ["Visual response", "Fixes and follows", "Blank stare"],
      ["Inspection", "White, lustrous conjunctiva, clear cornea", "Dry or sudsy conjunctiva, opacities"],
      ["Ocular motility", "Equal and central corneal reflexes, steady and aligned eyes", "Unequal corneal reflex, jiggly and misaligned eyes"],
      ["Ophthalmoscopy", "Red-orange reflex", "Absent, dull or asymmetric ROR, leukocoria"],
      ["## 3 years"],
      ["Vision test", "LEA symbols at least 20/50", "LEA below 20/50, or 1 line difference between eyes"],
      ["Inspection", "White, shiny conjunctiva, clear cornea", "Dry or frothy conjunctiva, opacities"],
      ["Ocular motility", "Alternate cover test, symmetrical central reflex, steady and aligned", "Any movement, unequal or non-central reflex, jiggly and misaligned"],
      ["Ophthalmoscopy", "Red-orange reflex", "Absent, dull or asymmetric ROR, leukocoria"],
      ["## 5 years"],
      ["Vision test", "LEA at least 20/30 (0.63) or Snellen 20/40", "LEA below 20/30 or Snellen below 20/40, or more than 1 line difference between eyes"],
      ["Others", "Same as at 3 years", "Same as at 3 years"]
    ], noFolders: true, widths: [20, 40, 40], pad: "snug", minW: 560},
    {t: "prose", text: "**Leukocoria** is a white pupil in place of the red-orange reflex, seen in cataract and retinoblastoma."},
    {t: "head", text: "Prevention of blindness", lvl: 1},
    {t: "list", items: ["Proper **dietary supplementation**", "**Measles immunization**", "Routine pediatric eye evaluation for all patients", "Subsequent referral of children at high risk for blindness"]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why does oxygen without a blender injure the retina? 2. Why does measles immunization prevent blindness? 3. Why is a frothy conjunctiva a nutrition sign?", answer: "1. High oxygen shuts down retinal vessel growth. When it is removed, the starved retina calls for new vessels, which grow abnormally and can pull the retina off. 2. Measles uses up vitamin A and attacks the cornea. Together these cause dry eye, ulcers and scarring. 3. Foamy Bitot spots come from vitamin A deficiency, the same cause of dry eye and night blindness."}
  ]},
  {id: "m4-s11", title: "XI. Immunization: The Schedule and the EPI Vaccines", blocks: [
    {t: "figure", slot: "m4-f7", label: "Figure No. 7", caption: "Childhood Immunization Schedule 2026 (PPS, PIDSP, PFV).", describes: "Pink is routine, peach is catch-up, blue is for special groups, green is the National Immunization Program, and checkered cells are recommended by both."},
    {t: "note", label: "Source note", text: "The trans captions this figure as the 2025 catch-up immunization. The title printed on the chart is Childhood Immunization Schedule 2026."},
    {t: "prose", text: "**Live-attenuated** vaccines hold a weakened living organism. **Inactivated** vaccines hold killed organisms or parts. **Conjugate** vaccines join a polysaccharide to a protein so that infants below 2 years can respond."},
    {t: "table", title: "Antigens of the National Immunization Program", head: ["Antigen", "Schedule"], rows: [
      ["**BCG**", "At birth"],
      ["**Hepatitis B**", "At birth"],
      ["**DPT-Hib-Hep B**", "3 doses at 6, 10 and 14 weeks"],
      ["**OPV**", "3 doses at 6, 10 and 14 weeks"],
      ["**IPV**", "2 doses, at 14 weeks and 9 months"],
      ["**PCV**", "3 doses at 6, 10 and 14 weeks"],
      ["**Measles-containing vaccine** (monovalent or MMR)", "At 9 months"],
      ["**MMR**", "At 12 months"],
      ["**Td and MR**", "Grade 1 and grade 7 students in public schools"],
      ["**HPV**", "Females 9 to 10 years old, at health facilities in priority provinces"]
    ], noFolders: true, widths: [48, 52], pad: "snug"},
    {t: "prose", text: "A **school-based immunization program** gives catch-up doses for school children and adolescents."},
    {t: "head", text: "BCG (Bacillus Calmette-Guerin)", lvl: 1},
    {t: "list", items: ["**BCG** is a **live-attenuated** vaccine against tuberculosis, given at birth by the **intradermal (ID)** route.", "Dose: 0.05 mL below 12 months, and 0.10 mL from 12 months."]},
    {t: "head", text: "DTP (diphtheria, tetanus, pertussis)", lvl: 1},
    {t: "list", items: ["Given **intramuscularly**, at a minimum age of 6 weeks and a minimum interval of 4 weeks.", "**3 primary doses**, then **2 boosters**: at 12 to 18 months and at 4 to 6 years. The full course is **5 doses**.", "The 2nd booster may be omitted if the 1st booster was given at 4 years old or older.", "Ideally the interval between boosters is at least 4 years, but a minimum of 6 months is also valid."]},
    {t: "head", text: "Hepatitis B vaccine (HBV)", lvl: 1},
    {t: "list", items: ["Inactivated vaccine, given intramuscularly. The 1st dose is within the first **24 hours** of life for those **2 kg or more**. Subsequent doses are at least 4 weeks apart, for a series of 3 doses.", "A **4th dose** is needed if the 3rd dose was given before 24 weeks of age, and for infants below 2 kg whose first dose was at birth, since that dose is **not counted**.", "In the EPI: at birth, then at 6, 10 and 14 weeks as the combination with DTP and Hib."]},
    {t: "note", label: "Source note", text: "Under hepatitis B the trans writes that 3 doses of BCG should be given. It means 3 doses of hepatitis B vaccine. BCG is a single dose."},
    {t: "table", title: "Hepatitis B at birth, by mother and by weight", head: ["Mother's HBsAg", "2 kg or more", "Below 2 kg"], rows: [
      ["**Negative**", "Vaccine within 24 hours, counted in the series", "If medically stable, the 1st dose may be given at 30 days of age regardless of weight, even if only 1.8 kg, and it counts. A dose given at birth does not count, so another is needed"],
      ["**Positive**", "Vaccine and **hepatitis B immunoglobulin (HBIG)** within **12 hours**. HBIG may be given up to 7 days if not immediately available", "Vaccine and HBIG within 12 hours. The birth dose is not counted, so 3 more doses are needed"],
      ["**Unknown**", "Vaccine within 12 hours, then test the mother. If positive, give HBIG within 7 days", "Vaccine **and HBIG** within 12 hours"]
    ], noFolders: true, widths: [20, 38, 42], pad: "snug", minW: 600},
    {t: "table", title: "Hepatitis B vaccine, chart of the immunization calendar", head: ["Item", "Recommendation"], rows: [
      ["Routine series", "1st dose at birth. 2nd dose 1 to 2 months after the birth dose. 3rd dose not earlier than 24 weeks. 4th dose needed if the last dose was given before 24 weeks old"],
      ["As part of the NIP", "Birth dose plus 3 doses at 6, 10 and 14 weeks. A full series of 4 doses is adequate"],
      ["Unimmunized children", "3-dose series at 0, 1 and 6 months"],
      ["Minimum intervals", "Dose 1 to 2: 4 weeks. Dose 2 to 3: 8 weeks. Dose 1 to 3: 16 weeks"],
      ["Catch-up birth dose", "The NIP provides it up to 14 days old"],
      ["HBIG dose", "0.5 mL"],
      ["Non-responders", "A second series of 0, 1 and 6 months"],
      ["Serology", "Not routine in immunocompetent persons. Post-vaccination testing, with revaccination if anti-HBs is below 10 mIU/mL, for infants of HBsAg-positive mothers, dialysis patients, and other immunocompromised persons (HIV, transplant, chemotherapy)"]
    ], noFolders: true, widths: [26, 74], pad: "snug", fromFig: "Figure No. 8"},
    {t: "head", text: "Haemophilus influenzae type B (Hib) conjugate vaccine", lvl: 1},
    {t: "list", items: ["Given **intramuscularly**, minimum age 6 weeks, minimum interval 4 weeks.", "**Booster** at 12 to 15 months, at least 6 months after the last primary dose."]},
    {t: "table", title: "Hib catch-up", head: ["Age at first dose", "Doses needed"], rows: [
      ["7 to 11 months", "2 primary doses, then a booster after 12 months of age"],
      ["12 to 14 months", "2 primary doses, at least 8 weeks apart"],
      ["15 months or older", "1 dose, no booster"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "head", text: "Measles, and measles-mumps-rubella (MMR)", lvl: 1},
    {t: "table", title: "Measles vaccine against MMR", head: ["Feature", "Measles vaccine", "MMR"], rows: [
      ["Type and route", "Live attenuated, subcutaneous", "Live attenuated, subcutaneous"],
      ["Age (key)", "**9 months**, as early as 6 months in an outbreak", "Minimum **12 months**"],
      ["Doses", "1", "2: at 12 to 15 months, and at 4 to 6 years"],
      ["Interval", "Not applicable", "2nd dose may be earlier if at least **1 month** apart"]
    ]},
    {t: "list", items: ["After **IVIG**, postpone measles vaccination for at least **11 months**. After **rabies immune globulin**, postpone for at least **4 months**. The antibodies interfere with the live vaccine.", "If monovalent measles vaccine is not available, give MR (measles-rubella) or MMR.", "MMR given **before 12 months** is not counted. The child still needs 2 more doses from 12 months."]},
    {t: "head", text: "Poliovirus vaccine", lvl: 1},
    {t: "table", title: "OPV against IPV", head: ["Feature", "OPV", "IPV"], rows: [
      ["Type (key)", "**Live**", "**Inactivated**"],
      ["Route", "Oral", "Injected"],
      ["In the health center", "3 doses at 6, 10 and 14 weeks", "2 doses, with the 3rd OPV and with the measles vaccine"],
      ["Boosters", "12 to 18 months and 4 to 6 years", "None listed"]
    ]},
    {t: "prose", text: "If the 4th dose is given at 4 years of age, there is no need for a 2nd booster."},
    {t: "head", text: "Rotavirus vaccine", lvl: 1},
    {t: "prose", text: "**Live-attenuated**, given **per orem**, starting at 6 weeks, with 4 weeks between doses. It is sometimes available in the health center, but most of the time it is not. The timing of the last dose depends on the brand."},
    {t: "table", title: "Three rotavirus brands in the Philippines", head: ["Brand", "Doses", "Last dose not beyond"], rows: [
      ["**Rotarix** (human monovalent)", "2", "24 weeks"],
      ["**RotaTeq**", "3", "32 weeks"],
      ["**Rotasiil**", "3", "**12 months**"]
    ], noFolders: true, widths: [46, 20, 34], pad: "snug"},
    {t: "head", text: "Pneumococcal conjugate vaccine (PCV)", lvl: 1},
    {t: "list", items: ["Against ~~Streptococcus pneumoniae~~, a common cause of community-acquired pneumonia.", "Given intramuscularly, minimum age 6 weeks. The health center gives 3 doses (PCV10). The complete course is **4 doses**, with the 4th as the booster."]},
    {t: "table", title: "PCV catch-up", head: ["Age", "What to give"], rows: [
      ["7 to 11 months", "2 primary doses, then a booster at 12 to 15 months, 6 months after the last dose"],
      ["12 to 23 months", "2 doses at least 8 weeks apart. PCV10 (GSK) up to 5 years, PCV10 (Serum Institute of India) up to 2 years, PCV13, 15 and 20 at any age, including adults"],
      ["Above 2 years", "1 dose only. **PCV10 cannot be used** as a single dose above 2 years"]
    ], noFolders: true, widths: [26, 74], pad: "snug"},
    {t: "note", label: "AI suggests", text: "The trans also says that PCV13, 15 and 20 can be given as early as 11 months with 2 weeks between the 2nd and 3rd dose. This does not fit the 6-week minimum age on the same page, and catch-up intervals are counted as 4 or 8 weeks. Verify with the calendar annotations."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is MMR repeated if given at 9 months? 2. Why delay measles vaccine 11 months after IVIG? 3. Why does rotavirus vaccine have an upper age limit? 4. Why is the birth dose not counted below 2 kg?", answer: "1. Maternal antibodies can still neutralize the live virus before 12 months, so protection may not last. 2. IVIG is pooled donor antibody that includes anti-measles. It would kill the vaccine virus before it could stimulate the child. 3. The risk of intussusception, a telescoping of the bowel, rises with age in infancy, so the series must start and finish early. 4. The immune system of a very small infant responds poorly to hepatitis B antigen at birth. By 30 days it responds whatever the weight."}
  ]},
  {id: "m4-s12", title: "XII. Other Recommended Vaccines", blocks: [
    {t: "head", text: "Td and Tdap", lvl: 1},
    {t: "list", items: ["**Td**: tetanus and diphtheria toxoid. **Tdap** adds acellular pertussis. Minimum age 7 years, given intramuscularly.", "A **fully immunized child** has 5 doses of DTP, or 4 doses if the 4th was given at 4 years of life.", "Fully immunized children need a **Td booster every 10 years**.", "**Pregnant adolescents**: Td or Tdap at 27 to 36 weeks in each pregnancy. If unimmunized, Td at 0, 1, 6, 18 and 30 months, with at least one dose as Tdap at 27 to 36 weeks."]},
    {t: "table", title: "Summary of other recommended vaccines", head: ["Vaccine", "Type and route", "Minimum age", "Doses"], rows: [
      ["**Hepatitis A, inactivated**", "Inactivated, IM", "12 months", "2 doses, 6 months apart"],
      ["**Hepatitis A, live**", "Live attenuated, SC", "18 months", "Single dose"],
      ["**Varicella**", "Live, SC", "12 months", "2 doses. 2nd at 4 to 6 years, or earlier if at least 3 months apart. Above 13 years, interval of 4 weeks"],
      ["**MMRV**", "Live, SC", "12 months, maximum 12 years", "At least 3 months between doses"],
      ["**HPV, 9 to 14 years**", "IM", "9 years", "2 doses at 0 and 6 to 12 months"],
      ["**HPV, 15 years and older**", "IM", "15 years", "3 doses. Bivalent: 0, 1, 6 months. Quadrivalent or nonavalent: 0, 2, 6 months"],
      ["**Influenza**", "Trivalent IM or SC, quadrivalent IM", "6 months", "Yearly, up to 18 years"],
      ["**Japanese encephalitis**", "Live, SC", "9 months", "9 months to 17 years: 2 doses, 12 months apart. 18 and above: 1 dose"]
    ], noFolders: true, widths: [24, 22, 18, 36], pad: "snug", minW: 700},
    {t: "prose", text: "**IM** is intramuscular and **SC** is subcutaneous."},
    {t: "head", text: "HPV details", lvl: 1},
    {t: "list", items: ["If the second dose is given less than **5 months** after the first, repeat it, at least 4 months from the last dose.", "**Males 9 to 18 years**: quadrivalent or nonavalent HPV can be given to prevent anogenital warts and anal cancer."]},
    {t: "head", text: "Influenza: one dose or two?", lvl: 1},
    {t: "table", title: "First influenza vaccination", head: ["Child", "Doses this year"], rows: [
      ["6 months to 8 years, first time ever", "**2 doses**, at least 4 weeks apart, then yearly"],
      ["6 months to 8 years, got only one dose last season", "**2 doses** this year, then yearly"],
      ["9 years and older, even if first time", "**1 dose**, then yearly"]
    ], noFolders: true, widths: [58, 42], pad: "snug"},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do teenagers of 15 need three HPV doses when a 10-year-old needs two? 2. Why does a child of 5 need two flu shots the first time?", answer: "1. The younger immune system makes a stronger response, so two doses reach the same antibody level. 2. The child has never met the influenza antigens. The first dose primes and the second raises protective antibody."}
  ]},
  {id: "m4-s13", title: "XIII. Vaccines for Special Groups", blocks: [
    {t: "head", text: "Meningococcal vaccine", lvl: 1},
    {t: "prose", text: "**Tetravalent meningococcal conjugate vaccine (MCV4)** is given intramuscularly. It can be used for routine vaccination, and is indicated for those at high risk for invasive disease."},
    {t: "list", items: ["Persistent **complement deficiencies**: inherited or chronic deficiencies in C3, C5 to C9, properdin, factor D, factor H", "Anatomic or functional **asplenia**, including sickle cell disease", "**HIV**", "Travelers to or residents of areas where the disease is hyperendemic or epidemic, including the African meningitis belt or the Hajj", "A defined risk group during a community or institutional outbreak"]},
    {t: "table", title: "Two MCV4-TT brands", head: ["Brand", "Minimum age", "Schedule"], rows: [
      ["**Nimenrix** (5 mcg/0.5 mL)", "6 weeks", "6 weeks to below 6 months: 2 doses at least 2 months apart, booster at 12 months. 6 to below 12 months: 1 dose, then booster at 12 months at least 2 months after. 12 months or older: 1 dose"],
      ["**MenQuadfi** (10 mcg)", "1 year", "12 months or older: 1 dose"]
    ], noFolders: true, widths: [26, 18, 56], pad: "snug", minW: 560},
    {t: "note", label: "Source note", text: "The trans prints MenQuadfi as 12 months or younger, and its volume as 5 mL. With a minimum age of 1 year, it must be 12 months or older, and the dose volume is 0.5 mL."},
    {t: "head", text: "Typhoid, rabies and cholera", lvl: 1},
    {t: "table", title: "Travel and exposure vaccines", head: ["Vaccine", "Route and age", "Schedule"], rows: [
      ["**Typhoid**", "IM, 2 years and older (**polysaccharide**)", "For travel to areas with exposure to ~~Salmonella typhi~~ and for declared outbreaks. At least 2 weeks before exposure. Every 3 years for continued risk"],
      ["**Rabies, pre-exposure**", "IM or ID, 2 years and older. For post-exposure there is **no minimum age**", "Immunocompetent, WHO-prequalified vaccine (Verorab, Rabipur): days **0 and 7**. Immunocompromised or non-prequalified vaccine: days 0, 7, and 21 or 28"],
      ["**Cholera, whole cell bivalent** (O1, O139)", "Oral, 12 months", "For outbreaks and disasters. 2 doses, 2 weeks apart. Every 3 years with continued risk"],
      ["**Cholera, whole cell recombinant B-subunit (WC-rBS)**", "Oral, 2 to 6 years", "3 doses, 1 to 6 weeks apart. Booster: 1 dose if 6 months or less from the last vaccination, repeat the 3-dose series if more than 6 months"]
    ], noFolders: true, widths: [26, 28, 46], pad: "snug", minW: 640},
    {t: "list", items: ["**Rabies doses**, IM: purified Vero cell rabies vaccine (PVRV) 0.5 mL, or purified chick embryo cell vaccine (PCECV) 1 mL. ID: PVRV or PCECV 0.1 mL.", "If pre-exposure prophylaxis was completed and there is a new exposure, give boosters on **days 0 and 3**, and **no rabies immunoglobulin**."]},
    {t: "head", text: "Pneumococcal vaccines in high-risk children", lvl: 1},
    {t: "prose", text: "**PPSV23** is the 23-valent pneumococcal polysaccharide vaccine. Its advantage is more serotypes, but immunity does not last long because it is a polysaccharide vaccine. PCV and PPSV should **not be coadministered**: PCV first, then PPSV at least 8 weeks after, only if needed."},
    {t: "table", title: "Doses in high-risk children", head: ["Age or status", "What to give"], rows: [
      ["2 to 5 years, incomplete schedule of 3 PCV doses", "1 dose of PCV"],
      ["2 to 5 years, unvaccinated or fewer than 3 PCV doses", "2 doses of PCV, at least 8 weeks apart"],
      ["6 to 18 years, never had this PCV", "1 dose of PCV, whether or not PCV7 or PPSV23 was given before"],
      ["No history of PPSV23", "1 or 2 doses of PPSV23, at least 8 weeks after the most recent PCV"]
    ], noFolders: true, widths: [48, 52], pad: "snug"},
    {t: "table", title: "How many PPSV23 doses?", head: ["Number", "Indications (2 to 64 years old)"], rows: [
      ["**1 dose**", "Chronic heart disease (congestive heart failure, cardiomyopathies), chronic lung disease (COPD, emphysema, asthma), diabetes mellitus, CSF leaks, cochlear implants, alcoholism, chronic liver disease"],
      ["**2 doses, 5 years apart**", "B- or T-lymphocyte deficiency, complement deficiency, phagocytic disorders except chronic granulomatous disease, HIV, chronic renal failure or nephrotic syndrome, leukemia, lymphoma, Hodgkin disease, generalized malignancy, iatrogenic immunosuppression, solid organ transplant, multiple myeloma, sickle cell disease and other hemoglobinopathies, congenital or acquired asplenia"]
    ], noFolders: true, widths: [24, 76], pad: "snug"},
    {t: "head", text: "Hib in high-risk children", lvl: 1},
    {t: "prose", text: "For chemotherapy recipients, anatomic or functional asplenia including sickle cell disease, HIV infection, and immunoglobulin or early complement deficiency."},
    {t: "table", title: "Hib doses in high-risk children", head: ["Situation", "What to give"], rows: [
      ["12 to 59 months, unimmunized or 1 dose before 12 months", "2 additional doses, 8 weeks apart"],
      ["12 to 59 months, 2 or more doses before 12 months", "1 additional dose, at least 8 weeks after the last"],
      ["5 years or younger, booster given during or within 14 days of starting chemotherapy or radiation", "Repeat dose at least 3 months after therapy"],
      ["Hematopoietic stem cell transplant", "3 doses, 4 weeks apart, from 6 to 12 months after transplant, regardless of history"],
      ["15 months or older, unimmunized, for elective splenectomy", "1 dose at least **14 days before** surgery"],
      ["5 to 18 years, unimmunized, asplenia or HIV", "1 dose"]
    ], noFolders: true, widths: [56, 44], pad: "snug"},
    {t: "ai", title: "Why these patients: one mechanism behind the lists", items: [
      {t: "p", text: "The trans lists the risk groups. The mechanism below is added to make them easier to remember."},
      {t: "why", items: [
        {icon: "alert", tone: "bad", title: "Encapsulated bacteria hide", text: "Pneumococcus, meningococcus and Hib resist phagocytosis", why: "A polysaccharide capsule blocks attachment of phagocytes. Clearance needs antibody and complement coating (opsonization)."},
        {icon: "alert", tone: "bad", title: "No spleen", text: "Overwhelming sepsis", why: "The spleen removes opsonized bacteria from blood and makes antibody to polysaccharides."},
        {icon: "alert", tone: "bad", title: "No terminal complement", text: "Recurrent Neisseria infection", why: "C5 to C9 form the membrane attack complex, the main way to lyse Neisseria."}
      ]}
    ]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are asplenic children in all three lists? 2. Why is a polysaccharide vaccine not given below 2 years? 3. Why vaccinate two weeks before splenectomy?", answer: "1. The spleen clears encapsulated bacteria. Without it, pneumococcus, meningococcus and Hib can cause fatal sepsis. 2. Pure polysaccharide triggers B cells without T-cell help, which infants cannot do well. Conjugation to a protein solves this. 3. The spleen itself makes much of the antibody response, and the response needs about two weeks."}
  ]},
  {id: "m4-s14", title: "XIV. DOH Supplementation and Deworming", blocks: [
    {t: "table", title: "Iron supplementation as recommended by the DOH", head: ["Target", "Preparation", "Dose and duration"], rows: [
      ["**Low birth weight infants**", "Drops: 15 mg elemental iron/0.6 mL", "0.3 mL once a day, from **2 months** until 6 months, when complementary foods are given"],
      ["**Infants 6 to 11 months**", "Drops: 15 mg elemental iron/0.6 mL", "0.6 mL once a day for 3 months"],
      ["**Children 1 to 5 years**", "Syrup: 30 mg elemental iron/5 mL", "5 mL once a day for 3 months, or 30 mg once a week for 6 months with supervised administration"],
      ["**Adolescent girls 10 to 19 years**", "Tablet: 60 mg elemental iron with 400 mcg folic acid (coated)", "One tablet once a day"]
    ], noFolders: true, widths: [28, 34, 38], pad: "snug", minW: 560},
    {t: "table", title: "Vitamin A supplementation", head: ["Target", "Preparation", "Dose"], rows: [
      ["Infants 6 to 11 months", "100,000 IU", "**1 dose only**, usually given at 9 months with the measles immunization"],
      ["Children 12 to 59 months", "200,000 IU", "1 capsule every **6 months**"]
    ], noFolders: true, widths: [34, 26, 40], pad: "snug"},
    {t: "prose", text: "An overdose of vitamin A can cause **bulging of the fontanelle** (pseudotumor cerebri), so emphasize a single dose only."},
    {t: "prose", text: "**Folic acid** supplementation is not recommended for the general population. It is used for children with **chronic hemolytic disorders**, at 1 mg/kg/day as printed."},
    {t: "note", label: "AI suggests", text: "The common pediatric dose of folic acid in chronic hemolysis is about 1 mg per day in total, not per kilogram. Verify the unit before prescribing."},
    {t: "head", text: "Deworming", lvl: 1},
    {t: "prose", text: "The DOH recommends deworming for all children aged **12 months to 12 years**, as a single dose **every 6 months**."},
    {t: "table", title: "Anthelmintic doses", head: ["Drug", "Age", "Single dose"], rows: [
      ["**Albendazole**", "12 to 23 months", "200 mg"],
      ["**Albendazole**", "24 months and above", "400 mg"],
      ["**Mebendazole**", "12 months and above", "500 mg"]
    ], noFolders: true, widths: [36, 36, 28], pad: "snug"},
    {t: "key", label: "Do not deworm if", items: ["Severe malnutrition", "High-grade fever", "Profuse diarrhea", "Abdominal pain", "Serious illness", "Previous hypersensitivity to an anthelminthic drug"]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why do low birth weight infants start iron at 2 months while others start at 6? 2. Why does hemolysis need folic acid? 3. Why link vitamin A to the 9-month measles visit?", answer: "1. Iron is stored in the last trimester. A small or preterm baby is born with low stores that run out early. 2. The marrow makes red cells faster than normal, which uses up folate for DNA synthesis. 3. Measles depletes vitamin A, and the visit is already scheduled, so one trip delivers both."}
  ]},
  {id: "m4-s15", title: "XV. Dental Care, Nutrition and Physical Activity", blocks: [
    {t: "head", text: "Dental visit and fluoride", lvl: 1},
    {t: "list", items: ["**First dental visit** at the eruption of the first tooth and no later than 12 months.", "**Fluoride toothpaste twice daily** is recommended as a primary preventive measure.", "Supervise young children while brushing. Teach them to spit out the toothpaste and to avoid rinsing after.", "Even babies can use fluoridated toothpaste, but only a minimal amount."]},
    {t: "table", title: "Recommended use of fluoride toothpaste", head: ["Age", "Concentration", "Daily use", "Amount", "Fluoride per day"], rows: [
      ["6 months to 2 years", "1,000 ppm", "2x", "**Smear**, 2.5 mm (0.125 g)", "0.25 mg"],
      ["2 to 6 years", "1,000 ppm", "2x", "**Pea size**, 5 mm (0.25 g)", "0.50 mg"],
      ["Above 6 years", "1,500 ppm", "2x", "**Full length of bristle**, 10 to 20 mm (0.5 to 1.0 g)", "1 mg (as printed)"]
    ], noFolders: true, widths: [20, 17, 13, 30, 20], pad: "snug", minW: 600},
    {t: "list", items: ["**Professionally applied topical fluoride** prevents or reverses enamel demineralization: at least every **6 months** for moderate caries risk, more often for high risk.", "Cleanse the infant's teeth as soon as they erupt, with a washcloth or soft brush, to reduce bacterial colonization.", "Use **dental floss** to reduce interproximal caries.", "Teach parents about cavity-causing foods and beverages, and the link of dental caries with **prolonged bottle feeding** or bottle feeding while asleep, even in older children."]},
    {t: "note", label: "Source note", text: "The trans prints carcinogenicity of foods, meaning cariogenicity (caries-causing). It also prints 0.5 to 10 grams for the last toothpaste row, corrected here to 1.0 g."},
    {t: "head", text: "Nutrition counseling", lvl: 1},
    {t: "list", items: ["Continue the breastfeeding counseling started in the prenatal period: exclusive up to **6 months**, continued up to 2 years.", "Introduce one new food at a time for 3 days, to find out if the child reacts to it and what the baby wants.", "Start with lugaw or cereals, fruits or vegetables in any order, one to two teaspoons a day.", "Offer a variety, with a minimum diversity of 5 or more of the 8 food groups: grains, roots and tubers, dairy products, legumes and nuts, flesh meat, eggs, vitamin A-rich fruits and vegetables, and other fruits and vegetables.", "Avoid drinks with low nutrient value (sweet beverages). No added salt before 1 year.", "Give iron, zinc, calcium and vitamin B12 supplements if the diet is primarily **plant-based**.", "Practice **responsive feeding**: feed infants directly, assist older children, slowly and patiently, without force."]},
    {t: "checks", title: "Texture by age", items: [
      {t: "6 months", sub: "Pureed food"},
      {t: "8 months", sub: "Finger foods"},
      {t: "10 months", sub: "Lumpy or chopped foods"},
      {t: "12 months", sub: "Table food, the same solid food as the parents"}
    ], tone: "accent"},
    {t: "prose", text: "**Meal frequency**: 6 to 8 months, 2 to 3 times a day. 9 to 24 months, 3 to 4 times a day. Add nutritious snacks 1 to 2 times a day."},
    {t: "figure", slot: "m4-f9", label: "Figure No. 9", caption: "Food Guide Pyramid.", describes: "Philippine Society of Pediatric Gastroenterology and Nutrition. Water at the base and margarine, butter and sugar at the tip, with daily amounts by age at both sides."},
    {t: "figtext", fig: {slot: "m4-f10", label: "Figure No. 10", caption: "Pinggang Pinoy.", describes: "A plate divided into Grow, Go and Glow, with a glass of water."}, head: "Pinggang Pinoy, easier to explain to parents", paras: ["Right side, **Glow** (body-regulating): 20% fruits and 30% vegetables.", "Left side, **Grow** (body-building): 20% proteins.", "Left side, **Go** (energy-giving): 30% carbohydrates."]},
    {t: "head", text: "Physical activity", lvl: 1},
    {t: "list", items: ["Sports and games, dance, recreational activities and household chores. Encourage **at least 1 hour a day**.", "Entertainment screen time of not more than **1 hour a day** for 2 to 5 years old.", "Sedentary screen time is **not recommended below 1 year**.", "Create an electronic media-free environment in children's rooms."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why introduce one food for three days? 2. Why should a child spit but not rinse? 3. Why is sleeping with a bottle so harmful to teeth?", answer: "1. If a rash or diarrhea appears, only one new food can be blamed. Several at once would hide the cause. 2. Rinsing washes the fluoride away. A thin film left on the enamel keeps on repairing it. 3. Saliva flow falls during sleep, so milk sugar stays on the teeth, and bacteria turn it to acid for hours."}
  ]},
  {id: "m4-s16", title: "XVI. Injury Prevention", blocks: [
    {t: "head", text: "Child passenger safety", lvl: 1},
    {t: "flow", title: "Which seat for the child?", nodes: [
      {t: "Rear-facing car safety seat", sub: "As long as possible, to the seat's limit"},
      {t: "Forward-facing with harness", sub: "After outgrowing rear-facing"},
      {t: "Belt-positioning booster", sub: "Until the vehicle belt fits"},
      {t: "Lap and shoulder belt", sub: "4 ft 9 in, or 8 to 12 years"}
    ]},
    {t: "list", items: ["All infants and toddlers ride **rear-facing** until the highest weight or height allowed by the car safety seat (CSS) manufacturer.", "The vehicle belt usually fits at **4 feet 9 inches** or between 8 and 12 years old.", "All children younger than 13 years should be restrained in the **rear seats**."]},
    {t: "head", text: "Child pedestrian safety", lvl: 1},
    {t: "prose", text: "**Street crossing habits** that must be taught to children:"},
    {t: "list", items: ["Cross only at corners, so drivers can see you.", "Always use a crosswalk when available, but painted lines cannot stop cars.", "Cross only on the new green light and with the walk sign.", "Look all ways for cars, pedestrians and bicyclists, and watch for turning cars.", "Never cross between parked cars, because drivers cannot see you.", "Without a sidewalk, walk on the left side of the road, facing traffic.", "At night, use a flashlight or wear something **retroreflective**."]},
    {t: "prose", text: "**Recommendations** for doctors and communities:"},
    {t: "list", items: ["Give individual guidance to families. Recommend **adult accompaniment** for most child pedestrians **younger than 10 years**.", "Encourage parents of children with limited mobility or disabilities to invest extra time in pedestrian skills.", "Counsel patients of all ages about **distracted walking**.", "Support **Complete Streets** policies and the **Vision Zero** strategy, lower urban speed limits, and photo speed enforcement in critical areas such as school zones.", "Encourage or require safety technology, and advocate for child pedestrians as autonomous vehicles are developed.", "Support better surveillance systems to collect exposure data and find high-risk locations."]},
    {t: "head", text: "Helmet use", lvl: 1},
    {t: "list", items: ["All should wear an appropriate and correctly fitting **sport helmet** in recreational sports.", "Let children choose and decorate their own helmet.", "**Replace** it if involved in a crash, damaged or outgrown. Discourage previously owned helmets, since their integrity and age are unknown.", "The Centers for Disease Control and Prevention has helmet information sheets for different sports.", "Parents and caregivers should also wear helmets to model safe behavior."]},
    {t: "head", text: "Drowning prevention", lvl: 1},
    {t: "list", items: ["Supervision must be **close, constant and attentive**, for normal children and those with special needs, from adults, lifeguards or water watchers.", "Know the drowning hazards in the home.", "Parents, pool owners and lifeguards should learn **CPR** and keep a telephone and rescue equipment poolside. Older children and adolescents should learn CPR too.", "Use a **multilayered protection plan**: pool barriers, supervision, life jackets, training in CPR and automated external defibrillators, and lifeguards.", "Children must never swim alone or without adult supervision. Teach basic swim skills until water competence is achieved.", "Avoid jumping or diving into water, which can cause a devastating **spinal injury**."]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is rear-facing safer for a toddler? 2. Why walk facing the traffic?", answer: "1. The head is large and the neck weak. In a frontal crash, the shell spreads the force over the back instead of whipping the neck forward. 2. You can see an oncoming car and step away. With your back to it, you depend on the driver alone."}
  ]},
  {id: "m4-s17", title: "XVII. Child Maltreatment and Lead Poisoning", blocks: [
    {t: "prose", text: "**Child maltreatment** (WHO): all forms of physical and/or emotional ill-treatment, sexual abuse, neglect or negligent treatment, or commercial or other exploitation, resulting in actual or potential harm to the child's health, survival, development or dignity, in the context of a relationship of **responsibility, trust and power**."},
    {t: "table", title: "Risk factors by level", head: ["Level", "Risk factors"], rows: [
      ["**Parent and caregiver**", "Difficulty bonding with a newborn, for example after a difficult pregnancy. Was a maltreated child. Lacks awareness of child development or has unrealistic expectations. Lack of self-control when upset or angry. Criminal activity. Depressed. Financial difficulty"],
      ["**Child**", "Unwanted baby. High needs: mentally or physically disabled, or chronically ill. Traits such as hyperactivity or impulsivity. One child of a multiple birth that taxed the parents. Exhibits or is exposed to dangerous behavior: intimate partner violence, criminal behavior, abuse of animals"],
      ["**Relationship**", "Lack of parent-child attachment. Family breakdown with unhappiness, tension or mental ill health. Violence in the family. Disrespectful gender roles. No support network. Discrimination because of ethnicity, nationality or religion. Involvement in criminal or violent activities"],
      ["**Community**", "Tolerance to violence, inadequate housing, poverty, unemployment, lack of services, transient neighborhoods, easy availability of alcohol, local drug trade, harmful effects of lead and other toxins"],
      ["**Societal**", "Socioeconomic inequality or instability. Norms that glorify violence in media, music and video games. Child pornography, prostitution and labor. Norms that diminish the status of the child or demand rigid gender roles"]
    ], noFolders: true, widths: [22, 78], pad: "snug"},
    {t: "key", label: "Protective factors", items: ["Secure attachment of the infant to the adult family member", "High levels of parental care during childhood", "Non-association with delinquent or substance-abusing peers", "A warm and supportive relationship with a non-offending parent", "Lack of abuse-related stress"]},
    {t: "head", text: "INSPIRE", lvl: 1},
    {t: "prose", text: "The **WHO** launched **INSPIRE**, seven evidence-based strategies to raise awareness about child abuse and give policymakers tools to protect children."},
    {t: "checks", title: "INSPIRE", items: [
      {ic: "I", t: "Implementation and enforcement of laws", sub: ""},
      {ic: "N", t: "Norms and values", sub: ""},
      {ic: "S", t: "Safe environments", sub: ""},
      {ic: "P", t: "Parents and caregiver support", sub: ""},
      {ic: "I", t: "Income and economic strengthening", sub: ""},
      {ic: "R", t: "Response and support services", sub: ""},
      {ic: "E", t: "Education and life skills", sub: ""}
    ], tone: "accent"},
    {t: "prose", text: "In words: implementation and enforcement of laws, norms and values, safe environments, parent and caregiver support, income and economic strengthening, response and support services, education and life skills."},
    {t: "head", text: "Five steps to protect children", lvl: 1},
    {t: "list", items: ["**Learn the facts.** About 80% of child abuse is by an adult known to and trusted by the child and family. Boys are as abused as girls: girls usually do not report, and boys never do.", "**Minimize the opportunity** by eliminating or reducing one-adult, one-child situations. Most abuse happens when the child is left alone.", "**Talk about it.** Discuss which body parts other people should not touch.", "**Recognize the signs.** There are usually no physical signs, but emotional and behavioral ones: a happy child becomes sad, a good student suddenly fails, a child will not be left with a certain relative.", "**React responsibly.** Bring the child to a **child protection unit**. Assure a safe space, thank the child for coming forward, say that you believe the child, and get professional counseling."], ord: true},
    {t: "head", text: "Lead poisoning prevention", lvl: 1},
    {t: "list", items: ["No access to **peeling paint** or chewable surfaces with lead-based paint", "Regularly wash children's hands and toys", "Regularly wet-mop floors and wet-wipe window components", "Take off shoes when entering the house, to keep out lead-contaminated soil", "No playing in bare soil. If possible, provide sandboxes"]},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why are bodily injuries a poor screen for sexual abuse? 2. Why wet-mop and not sweep? 3. Why is a multiple birth a risk factor?", answer: "1. Most abuse leaves no physical mark. A change in mood, school performance or attitude to one person is the usual clue. 2. Lead settles as fine dust. Dry sweeping lifts it into the air and onto hands, while wet cleaning removes it. 3. It exhausts the parents' time, money and sleep, which strains bonding and self-control."}
  ]},
  {id: "m4-s18", title: "XVIII. Procedures for Patients at Risk", blocks: [
    {t: "table", title: "When to request each test", head: ["Test", "Who and when"], rows: [
      ["**Complete blood count (CBC)**", "At risk for **iron deficiency anemia (IDA)**, at least once in each interval: 6 to 24 months, 2 to 6 years, 10 to 19 years"],
      ["**Urinalysis**", "First encounter with an adolescent, and all patients of any age with signs of possible renal disease"],
      ["**Sexually active females**", "Vaginal wet mount and Pap smear"],
      ["**Sexually active males**", "Serologic test for syphilis"],
      ["**Sexually active males and females**", "Annual non-culture test for ~~gonorrhea~~ and ~~Chlamydia~~"]
    ], noFolders: true, widths: [36, 64], pad: "snug"},
    {t: "prose", text: "IDA has been associated with **cognitive and psychomotor abnormalities**, which is why it is searched for in the years of fast growth."},
    {t: "test", kind: "Test", name: "Mantoux test", subtitle: "Tuberculin skin test for TB infection", rows: [
      ["Material", "5 TU PPD or 2 TU RT23 (the trans prints TTU)", "plain"],
      ["Purpose", "Done to determine **TB infection**, not disease", "plain"],
      ["Positive at 5 mm or more", "With **any** of: close contact with a known or suspected TB case, clinical findings suggestive of TB, chest X-ray suggestive of TB, immunosuppressed condition", "plain"],
      ["Positive at 10 mm or more", "In the **absence** of the above factors", "plain"]
    ]},
    {t: "prose", text: "**PPD** is purified protein derivative and **TU** is tuberculin unit. Measure the **induration** (raised, hard area), not the redness."},
    {t: "case", label: "Question", prompt: "A 4-year-old has a 7 mm induration and lives with an uncle on TB treatment. Is the test positive?", answer: "Positive", rationale: "Close contact lowers the cutoff to 5 mm. Without a risk factor, 7 mm would be negative."},
    {t: "case", label: "Why?", kind: "question", prompt: "1. Why is the cutoff lower in an immunosuppressed child? 2. Why look for IDA in these three age bands?", answer: "1. The skin reaction depends on T cells. A weak immune system makes a small induration even when infected. 2. They are the periods of fast growth and low intake: weaning, the picky toddler years, and puberty with menstruation."}
  ]},
  {id: "m4-final", title: "XIX. Final Review", blocks: [
    {t: "key", label: "Must remember", items: ["Primary: whole population; secondary: early disease; tertiary: rehabilitation.", "Tetanus toxoid 27 to 36 weeks, every pregnancy.", "Developmental screening: 9, 18, 30 months, then yearly.", "Newborn screen after 24 hours (RA 9288); hearing before discharge (RA 9709), intervention by 6 months.", "ROP: 32 weeks or less, or 1,500 g or less, or STOP risk factors.", "BP routine from 3 years; stage 1 starts at the 95th percentile.", "Below 2 kg at birth: hepatitis B dose is not counted.", "Rotavirus last dose: Rotarix 24 weeks, RotaTeq 32 weeks, Rotasiil 12 months.", "Mantoux: 5 mm with a risk factor, 10 mm without."]}
  ]}
], summary: ["## I. Tasks", "Surveillance → every visit, skill of the doctor", "Screening → validated tools", "Primary → population, immunization", "Secondary → early stage, Pap smear", "Tertiary → rehabilitation, quality of life", "## II. Prenatal", "Tetanus toxoid → 27 to 36 weeks, each pregnancy", "Folic acid → prevents neural tube defects", "Breast milk → 4 hours below 25°C, 1 hour above, 8 days in the refrigerator", "Freezer → 2 weeks one-door, 3 months two-door, 6 months deep freezer", "## III. At Birth", "Discharge before 48 hours → stable 12 hours, 2 feedings, 1 stool", "Birth vaccines → BCG and hepatitis B", "Discharged before 24 hours → see within 24 to 72 hours", "## IV. Development", "Surveillance every visit, screening at 9, 18, 30 months", "Motor flags → no sitting 9 months, no pincer 15, no walking 18", "Proto-imperative 15 months, proto-declarative 18 months", "Read aloud from 6 months", "## V. Adolescent", "HEEADSSS → home, education, eating, activities, drugs, sexuality, suicide, safety", "CBC at every stage, urinalysis at first visit", "## VI. Atopy", "Screen all children, especially with family history", "High risk and no breast milk → hydrolyzed formula", "Egg 4 to 6, wheat before 6, peanut 4 to 11, fish 6 to 9 months", "## VII. Growth", "Head circumference until 3 years", "Z-scores, not percentiles", "Edema adds weight", "## VIII. Blood Pressure", "Routine from 3 years", "Normal → below 90th percentile, or below 120/80 above 13 years", "Stage 1 → 95th, or 130/80", "Stage 2 → 95th + 12, or 140/90", "## IX. Newborn and Hearing", "RA 9288 → after 24 hours, repeat on day 28 if preterm, small or sick", "RA 9709 → before discharge, repeat 1 month, intervene by 6 months", "## X. Eyes", "ROP → 32 weeks or less, 1,500 g or less, STOP", "First ROP exam → 31 weeks of age, or 20 days of life", "Acuity → 20/50 at 3, 20/40 at 4, 20/30 at 5 years", "## XI. EPI Vaccines", "BCG → intradermal, 0.05 mL below 12 months", "DTP → 3 plus 2 boosters", "Hepatitis B → HBIG within 12 hours if mother positive", "Measles 9 months, MMR 12 months", "IVIG → wait 11 months for measles vaccine", "Rotavirus → oral, 6 weeks", "## XII. Other Vaccines", "HPV → 2 doses at 9 to 14, 3 doses from 15 years", "Influenza → 2 doses first time below 9 years", "Varicella → 12 months, 2nd dose 4 to 6 years", "JE → 9 months, 12 months apart", "## XIII. Special Groups", "PCV first, PPSV23 8 weeks after", "Asplenia → pneumococcal, meningococcal, Hib", "Rabies pre-exposure → days 0 and 7", "Rabies re-exposure → days 0 and 3, no immunoglobulin", "Typhoid → from 2 years, every 3 years", "## XIV. DOH", "Vitamin A → 100,000 IU at 6 to 11 months, 200,000 IU every 6 months after", "Albendazole → 200 mg below 2 years, 400 mg after", "Mebendazole → 500 mg", "Iron → low birth weight from 2 months", "## XV. Dental, Food, Activity", "First dental visit by 12 months", "Smear, pea, full bristle", "Puree 6, finger 8, lumpy 10, table 12 months", "Screen → none below 1, 1 hour at 2 to 5 years", "## XVI. Injury", "Rear-facing → forward-facing → booster → belt", "Belt fits at 4 feet 9 inches", "Rear seat below 13 years, escort below 10 years", "## XVII. Maltreatment and Lead", "80% of abusers are known to the child", "INSPIRE → seven WHO strategies", "Lead → peeling paint, soil, dust", "## XVIII. At Risk", "CBC → 6 to 24 months, 2 to 6 years, 10 to 19 years", "Mantoux → 5 mm with risk, 10 mm without", "## Commonly confused", "Developmental screening is 9, 18, 30 months, red flags are checked at every visit", "Measles dose at 9 months is not one of the two MMR doses", "HBIG window is 12 hours, up to 7 days", "Rotarix has 2 doses, RotaTeq and Rotasiil have 3", "Rabies pre-exposure is days 0 and 7, booster after exposure is days 0 and 3"], quiz: [
  {key: "exam", label: "Recall and Understanding", items: [
    {q: "Which level of prevention does immunization belong to?", lvl: 1, opts: ["Secondary", "Primary", "Tertiary", "Quaternary"], a: 1, r: "**Primary** prevention protects the whole population before disease. (Sec. I)", w: ["Targets early disease or risk factors.", "", "Manages long-term problems.", "Not part of this lecture."]},
    {q: "Which describes surveillance rather than screening?", lvl: 2, opts: ["Looking for pallor on examination", "Ordering hemoglobin and hematocrit", "Using a tool with known sensitivity", "Reporting the specificity of a kit"], a: 0, r: "Surveillance rests on the **experience and skill** of the doctor at each visit. (Sec. I)", w: ["", "A validated test is screening.", "This defines screening.", "Belongs to a screening tool."]},
    {q: "When is tetanus toxoid given in pregnancy?", lvl: 1, opts: ["At the first visit only", "6 to 12 weeks", "Only in the first pregnancy", "27 to 36 weeks"], a: 3, r: "Given at 27 to 36 weeks in **each pregnancy**. (Sec. II)", w: ["It is timed for antibody transfer.", "Too early.", "It is repeated every pregnancy.", ""]},
    {q: "How long may breast milk stay in a 4°C refrigerator?", lvl: 1, opts: ["4 hours", "2 weeks", "8 days", "6 months"], a: 2, r: "Refrigerated milk keeps for 8 days. (Sec. II)", w: ["Room temperature below 25°C.", "Freezer of a 1-door refrigerator.", "", "Deep freezer."]},
    {q: "For early discharge, vital signs must be normal for how long before?", lvl: 2, opts: ["12 hours", "2 hours", "24 hours", "72 hours"], a: 0, r: "Stability in the preceding 12 hours is the first criterion. (Sec. III)", w: ["", "Too short.", "This is the period with no significant jaundice.", "This is the end of the follow-up window."]},
    {q: "A newborn discharged before 24 hours is examined again when?", lvl: 1, opts: ["After 2 weeks", "At 6 weeks", "At 1 month", "Within 24 to 72 hours"], a: 3, r: "The visit checks **jaundice**, hydration and feeding. (Sec. III)", w: ["Too late for jaundice.", "This is the first DTP visit.", "This is the repeat hearing screen.", ""]},
    {q: "At what ages is developmental screening done?", lvl: 1, opts: ["6, 10 and 14 weeks", "6, 12 and 24 months", "9, 18 and 30 months", "12, 24 and 36 months"], a: 2, r: "Then **every year** thereafter. (Sec. IV)", w: ["The pentavalent schedule.", "Not the stated ages.", "", "Not the stated ages."]},
    {q: "Which is a motor red flag at 18 months?", lvl: 2, opts: ["Does not hop on one foot", "Cannot walk independently", "Does not jump in place", "Cannot sit up, even with support"], a: 1, r: "**Inability to walk** alone at 18 months is a red flag. (Sec. IV)", w: ["For 6 to 12 years.", "", "For 4 years.", "Already a red flag at 9 months."]},
    {q: "Pointing only to share interest is called what?", lvl: 2, opts: ["Proto-declarative pointing", "Proto-imperative hand pointing", "Responsive feeding", "Parallel play"], a: 0, r: "**Proto-declarative** pointing should be present by 18 months. (Sec. IV)", w: ["", "This is to get an object.", "A feeding practice.", "A play stage."]},
    {q: "What does the A in HEEADSSS stand for?", lvl: 1, opts: ["Alcohol", "Anxiety disorders", "Attraction", "Activities"], a: 3, r: "Friends and hobbies are asked under **activities**. (Sec. V)", w: ["Asked under drugs.", "Asked under suicide and depression.", "Asked under sexuality.", ""]},
    {q: "Which test is done on the first visit of every adolescent?", lvl: 1, opts: ["Pap smear", "Syphilis serology", "Urinalysis", "Mantoux test"], a: 2, r: "**Urinalysis** is done on the first visit. (Sec. V)", w: ["Only for sexually active females.", "Only for sexually active males.", "", "For those at risk of TB."]},
    {q: "A high-risk infant cannot be breastfed. Which formula is recommended?", lvl: 2, opts: ["Soy milk formula", "Partially hydrolyzed whey", "Organic cow's milk formula", "Amino acid-based formula"], a: 1, r: "**Hydrolyzed** formula for at least 6 months is advised. (Sec. VI)", w: ["Not recommended for prevention.", "", "Not recommended for prevention.", "Not recommended for prevention."]},
    {q: "When is cooked egg introduced to prevent allergy?", lvl: 1, opts: ["4 to 6 months", "6 to 9 months", "After 12 months", "At birth to 2 months"], a: 0, r: "**Cooked egg** is given at 4 to 6 months. (Sec. VI)", w: ["", "This is fish.", "Delay raises allergy.", "Too early for solids."]},
    {q: "Until what age is head circumference routinely measured?", lvl: 1, opts: ["1 year", "5 years", "12 years", "3 years"], a: 3, r: "It is measured until 3 years old. (Sec. VII)", w: ["Too early to stop.", "Not the stated limit.", "Not the stated limit.", ""]},
    {q: "At what age does routine BP measurement start?", lvl: 1, opts: ["At birth", "6 years", "3 years", "13 years"], a: 2, r: "Per the **Pediatric Nephrology Society of the Philippines**. (Sec. VIII)", w: ["Only if ill or at risk.", "Later than advised.", "", "The age when adult cutoffs apply."]},
    {q: "Which BP is stage 1 hypertension in a 15-year-old?", lvl: 2, opts: ["118/76", "142/92", "134/84", "112/70"], a: 2, r: "Above 13 years, stage 1 is 130/80 to 139/89. (Sec. VIII)", w: ["Normal.", "Stage 2.", "", "Normal."]},
    {q: "Which law covers newborn screening for metabolic disorders?", lvl: 1, opts: ["RA 9288", "RA 9709", "RA 11210", "RA 10152"], a: 0, r: "**RA 9288** is the Newborn Screening Act of 2004. (Sec. IX)", w: ["", "Hearing screening.", "Expanded maternity leave.", "Mandatory infants immunization."]},
    {q: "When is the repeat newborn screen done for a sick preterm?", lvl: 2, opts: ["28th day of life", "7th day of life", "3rd month", "6th month of life of the baby"], a: 0, r: "Repeat on day 28 after the first sample. (Sec. IX)", w: ["", "Too early.", "The limit for hearing screening outside hospitals.", "The limit for hearing intervention."]},
    {q: "Which newborn needs ROP screening by weight alone?", lvl: 1, opts: ["1,800 grams", "2,100 g", "2,500 g", "1,400 g"], a: 3, r: "The limit is **1,500 g or less**. (Sec. X)", w: ["Needs a STOP risk factor.", "Above the limit.", "Above the limit.", ""]},
    {q: "What is the minimum acuity expected of a 4-year-old?", lvl: 2, opts: ["20/50", "20/40", "20/30", "20/100"], a: 1, r: "Series: 20/50 at 3, 20/40 at 4 and 20/30 at 5 years. (Sec. X)", w: ["At 3 years.", "", "At 5 years.", "Never acceptable."]},
    {q: "What is the route of BCG?", lvl: 1, opts: ["Intramuscular", "Intradermal", "Subcutaneous", "Oral"], a: 1, r: "**BCG** is given intradermally at birth. (Sec. XI)", w: ["For DTP, hepatitis B and PCV.", "", "For measles and MMR.", "For OPV and rotavirus."]},
    {q: "How many doses complete the DTP course?", lvl: 1, opts: ["3", "4", "2", "5"], a: 3, r: "3 primary doses and 2 **boosters**. (Sec. XI)", w: ["Only the primary series.", "Complete only if the 4th was at 4 years.", "Only the boosters.", ""]},
    {q: "How long is measles vaccine postponed after IVIG?", lvl: 2, opts: ["4 months only", "1 month", "3 months", "11 months"], a: 3, r: "Antibody in IVIG interferes with the **live vaccine**. (Sec. XI)", w: ["After rabies immune globulin.", "Interval between MMR doses.", "Interval between varicella doses.", ""]},
    {q: "Which rotavirus vaccine needs only two doses?", lvl: 2, opts: ["RotaTeq", "Rotasiil", "Rotarix", "None of the brands"], a: 2, r: "**Rotarix** is a 2-dose human monovalent vaccine. (Sec. XI)", w: ["3 doses.", "3 doses.", "", "Rotarix has 2."]},
    {q: "How many HPV doses does a 10-year-old need?", lvl: 1, opts: ["2", "1", "3", "4"], a: 0, r: "Ages 9 to 14 get 2 doses, at 0 and 6 to 12 months. (Sec. XII)", w: ["", "Not in this schedule.", "From 15 years.", "Not in any schedule."]},
    {q: "A 10-year-old gets the influenza vaccine for the first time. How many doses this year?", lvl: 2, opts: ["1", "2", "3", "None"], a: 0, r: "From 9 years, only one dose even if first time. (Sec. XII)", w: ["", "For 6 months to 8 years.", "No such schedule.", "It is advised yearly to 18 years."]},
    {q: "On which days is rabies pre-exposure prophylaxis given to a healthy child?", lvl: 2, opts: ["0 and 3", "0, 7 and 28", "0 and 14", "0 and 7"], a: 3, r: "Two doses, one week apart, with a WHO-prequalified vaccine. (Sec. XIII)", w: ["Booster after a new exposure.", "For the immunocompromised.", "Not a listed schedule.", ""]},
    {q: "Why is typhoid polysaccharide vaccine not given below 2 years?", lvl: 1, opts: ["It is a live vaccine", "Poor response to polysaccharide", "It can only be given by the oral route", "Typhoid never occurs in infants"], a: 1, r: "Infants respond poorly to **polysaccharide** antigens without a protein carrier. (Sec. XIII)", w: ["It is not live.", "", "It is given IM.", "It can occur."]},
    {q: "What is the vitamin A dose at 9 months?", lvl: 1, opts: ["200,000 IU", "100,000 IU", "50,000 IU", "400,000 IU"], a: 1, r: "One capsule only, with the **measles** visit. (Sec. XIV)", w: ["For 12 to 59 months.", "", "Not a listed dose.", "An overdose."]},
    {q: "What is the single dose of albendazole at 18 months?", lvl: 1, opts: ["400 mg", "500 mg", "100 mg", "200 mg"], a: 3, r: "Below 24 months the dose is 200 mg. (Sec. XIV)", w: ["From 24 months.", "Mebendazole.", "Not listed.", ""]},
    {q: "The first dental visit should be no later than when?", lvl: 1, opts: ["6 months", "24 months", "36 months", "12 months"], a: 3, r: "At the **first tooth**, and no later than 12 months. (Sec. XV)", w: ["The first tooth may not be out.", "Too late for the first visit.", "Too late.", ""]},
    {q: "Which toothpaste amount fits a 4-year-old?", lvl: 2, opts: ["Smear", "Pea size", "Full bristle length", "None until 6 years"], a: 1, r: "2 to 6 years: **pea size**, 1,000 ppm, twice daily. (Sec. XV)", w: ["6 months to 2 years.", "", "Above 6 years.", "Fluoride is advised early."]},
    {q: "The vehicle seat belt usually fits at what height?", lvl: 1, opts: ["3 feet 6 inches", "4 feet 9 inches", "4 feet 11 inches", "5 feet 6 inches"], a: 1, r: "Usually reached at 8 to 12 years. (Sec. XVI)", w: ["Still needs a harness or booster.", "", "Taller than needed.", "Taller than needed."]},
    {q: "What does the P in INSPIRE stand for?", lvl: 2, opts: ["Police and court response", "Physical examination", "Poverty mapping", "Parents and caregiver support"], a: 3, r: "**INSPIRE** lists seven WHO strategies. (Sec. XVII)", w: ["Laws are under I.", "Not a strategy.", "Income strengthening is under the second I.", ""]},
    {q: "What Mantoux induration is positive in a child with no risk factor?", lvl: 1, opts: ["5 mm", "3 mm", "15 mm", "10 mm"], a: 3, r: "Without risk factors the cutoff is 10 mm or more. (Sec. XVIII)", w: ["With a risk factor.", "Negative.", "Not the cutoff in this lecture.", ""]}
  ]},
  {key: "cases", label: "Application and Cases", items: [
    {q: "A mother expresses milk at 8 AM in a 31°C room without a refrigerator. When should it be discarded?", lvl: 3, opts: ["12 noon", "9 AM", "8 PM", "8 AM of the next day"], a: 1, r: "Above 25°C, breast milk keeps only **1 hour**. (Sec. II)", w: ["The 4-hour rule is for below 25°C.", "", "Too long at this temperature.", "Too long at this temperature."]},
    {q: "A term baby is 30 hours old, fed well twice, voided, passed stool, but was visibly jaundiced at 18 hours. The mother asks to go home. What is the best decision?", lvl: 3, opts: ["Keep and work up the jaundice", "Discharge with sunning advice", "Discharge, since feeding is good", "Discharge and recheck at 6 weeks"], a: 0, r: "Jaundice in the first 24 hours fails the discharge criteria. (Sec. III)", w: ["", "This delays diagnosis of hemolysis.", "One failed criterion is enough.", "Dangerous bilirubin levels come in days."]},
    {q: "A 15-month-old picks food only with the whole hand, but walks alone and says mama. Which finding is the red flag?", lvl: 3, opts: ["No pincer grasp", "Says mama only", "Walks alone too early", "No red flag is present"], a: 0, r: "**Pincer grasp** should be present by 15 months. (Sec. IV)", w: ["", "Expected words at this age are mama and papa.", "Walking at 12 months is normal.", "The grasp is delayed."]},
    {q: "A 14-year-old gives one-word answers while her mother sits beside her. What should you do first?", lvl: 3, opts: ["Proceed to the Pap smear", "Ask about suicide at once", "Ask the mother to step out", "Refer her to a psychiatrist"], a: 2, r: "Privacy makes the **HEEADSSS** interview honest. (Sec. V)", w: ["Not indicated and not first.", "Begin with neutral topics.", "", "The history is not yet taken."]},
    {q: "A 3-year-old boy at the 50th height percentile has repeated readings of 121/76. How is this classified?", lvl: 4, opts: ["Stage 1 hypertension", "Stage 2 hypertension", "Elevated blood pressure only", "Normal BP"], a: 1, r: "His 95th + 12 is 119/74, so 121/76 is **stage 2**. (Sec. VIII)", w: ["Stage 1 ends below 119/74.", "", "This is below the 95th, 107/62.", "Normal is below the 90th, 103/59."]},
    {q: "A 33-week, 1.6 kg neonate needs packed red cells at 10 hours of life. When is the newborn screen taken?", lvl: 4, opts: ["Exactly 24 hours after birth", "Before the transfusion", "28 days after the transfusion only", "It is no longer needed"], a: 1, r: "Donor cells hide the baby's own enzymes. A repeat is done on day 28. (Sec. IX)", w: ["The transfusion would have been given.", "", "This is the repeat sample.", "All newborns are screened."]},
    {q: "A baby failed the hearing screen at birth and again at 1 month. What is the next step?", lvl: 3, opts: ["Repeat screen at 1 year", "Reassure, most pass later", "Fit both ears with a hearing aid now", "Brainstem auditory evoked response"], a: 3, r: "A second failure needs diagnostic testing before 6 months. (Sec. IX)", w: ["Beyond the deadline for intervention.", "This applies to the first failure.", "Diagnosis comes first.", ""]},
    {q: "A 6-month-old has a white reflex in the right eye on ophthalmoscopy. What is the correct action?", lvl: 3, opts: ["Recheck at 3 years", "Give vitamin A and observe her", "Test with the LEA chart", "Refer to ophthalmology now"], a: 3, r: "**Leukocoria** may be retinoblastoma or cataract. (Sec. X)", w: ["Delay can cost vision or life.", "Does not treat the cause.", "For preschoolers.", ""]},
    {q: "A 34-week, 1.9 kg infant had severe sepsis and oxygen without a blender. Is ROP screening needed?", lvl: 4, opts: ["No, weight is above 1,500 g", "No, since the age is above 32 weeks", "Yes, STOP factors are present", "Only if leukocoria appears"], a: 2, r: "At 32 to 36 weeks, a **STOP** factor is enough. (Sec. X)", w: ["Risk factors override the weight.", "Risk factors override the age.", "", "That is late disease."]},
    {q: "A 1.7 kg baby of an HBsAg-negative mother got hepatitis B vaccine at birth. How many more doses are needed?", lvl: 4, opts: ["2", "3", "1", "None"], a: 1, r: "The **birth dose is not counted** below 2 kg, so the full 3-dose series follows. (Sec. XI)", w: ["This would count the birth dose.", "", "Too few.", "The series has barely begun."]},
    {q: "A 3.1 kg newborn has a mother of unknown HBsAg status. What is given within 12 hours?", lvl: 3, opts: ["Vaccine alone, then test the mother", "Vaccine and HBIG at once", "HBIG alone", "Nothing until the result"], a: 0, r: "At 2 kg or more, **HBIG** waits for the result, within 7 days. (Sec. XI)", w: ["", "For below 2 kg, or a positive mother.", "The vaccine is always given.", "The vaccine is not delayed."]},
    {q: "A 7-month-old in a measles outbreak is given MMR. How many further MMR doses are needed?", lvl: 3, opts: ["1", "None", "3", "2"], a: 3, r: "Doses **before 12 months** are not counted. (Sec. XI)", w: ["This would count the outbreak dose.", "The series has not started.", "One more than required.", ""]},
    {q: "A 13-month-old has never had Hib vaccine and is healthy. What is the catch-up?", lvl: 3, opts: ["1 dose, no booster", "3 primary doses plus a booster", "2 doses, 8 weeks apart", "2 doses plus a booster"], a: 2, r: "At 12 to 14 months, **2 doses** at least 8 weeks apart. (Sec. XI)", w: ["For 15 months or older.", "The routine infant series.", "", "For a start at 7 to 11 months."]},
    {q: "A boy who finished rabies pre-exposure doses last year is bitten by a stray dog. What is given?", lvl: 4, opts: ["Vaccine on days 0 and 3 only", "Vaccine on days 0 and 7 plus RIG", "RIG only", "Nothing, he is immune"], a: 0, r: "Primed memory makes **immunoglobulin** unnecessary. (Sec. XIII)", w: ["", "This is not the re-exposure plan.", "The booster is needed.", "Boosters are still required."]},
    {q: "An unimmunized 6-year-old is scheduled for splenectomy. When is the Hib dose given?", lvl: 4, opts: ["On the day of surgery", "3 months after surgery", "Not needed after age 5", "At least 14 days before surgery"], a: 3, r: "The response takes about **two weeks**. (Sec. XIII)", w: ["Too late for a response.", "For after chemotherapy.", "Asplenia is an indication at 5 to 18 years.", ""]},
    {q: "During a school deworming, which child should be skipped?", lvl: 3, opts: ["A child with visible worms", "A child last dewormed 7 months ago", "A child with profuse diarrhea", "A child with mild pallor"], a: 2, r: "**Profuse diarrhea** is on the exclusion list. (Sec. XIV)", w: ["This child needs treatment.", "The interval is 6 months.", "", "Not on the list."]},
    {q: "An 8-month-old got a vitamin A capsule at two health centers in one week. He is irritable with a bulging fontanelle and no fever. What explains it?", lvl: 4, opts: ["Bacterial meningitis", "Pseudotumor cerebri", "Hydrocephalus from birth", "Normal closing fontanelle"], a: 1, r: "Vitamin A overdose raises intracranial pressure. (Sec. XIV)", w: ["Usually with fever, though it must be excluded.", "", "The onset is acute after the doses.", "It does not bulge."]},
    {q: "A mother gave egg, fish and squash on the same day, and a rash appeared. What was the feeding error?", lvl: 3, opts: ["More than one new food at a time", "Starting at 6 months of age", "Giving egg before 1 year", "Not adding salt to the food"], a: 0, r: "Give one new food for 3 days to identify a reaction. (Sec. XV)", w: ["", "This is the correct age.", "Egg is advised at 4 to 6 months.", "Salt is avoided before 1 year."]},
    {q: "A cheerful Grade 4 pupil begins to fail and refuses to stay with an uncle. Examination is normal. What is the best first response?", lvl: 4, opts: ["Believe the child, refer to a CPU", "Wait until physical signs appear", "Ask the uncle to explain in front of the child", "Scold the child for poor grades"], a: 0, r: "A child protection unit (CPU) gives a safe assessment. Behavioral change is the usual sign, and most cases have no physical finding. (Sec. XVII)", w: ["", "They are usually absent.", "This puts the child at risk.", "This silences the child."]},
    {q: "A child with nephrotic syndrome on steroids has a 6 mm induration. How is the Mantoux read?", lvl: 3, opts: ["Negative", "Doubtful, repeat in a year", "Positive", "Invalid because of steroids"], a: 2, r: "**Immunosuppression** lowers the cutoff to 5 mm. (Sec. XVIII)", w: ["The 10 mm cutoff needs no risk factors.", "The rule is clear.", "", "It is read at a lower cutoff."]}
  ]},
  {key: "prof", label: "Professor-style (Unit Test pattern)", items: [
    {q: "Three activities: (a) stroke rehabilitation, (b) blood sugar monitoring in a diabetic, (c) teaching a healthy diet to a class. What is the correct order of prevention levels?", lvl: 3, opts: ["Secondary, tertiary, primary", "Primary, secondary, tertiary", "Tertiary, secondary, primary", "Tertiary, primary, secondary"], a: 2, r: "Pattern: series classification. Rehabilitation is **tertiary**, monitoring is secondary, and diet advice is primary. (Sec. I)", w: ["The first two are switched.", "Fully reversed.", "", "The last two are switched."]},
    {q: "All are advantages of breastfeeding to the mother EXCEPT:", lvl: 3, opts: ["Protection from cervical infection", "Lower risk of ovarian cancer", "Less postpartum hemorrhage", "Early return to prior weight"], a: 0, r: "Pattern: NOT item. The list gives **cancer** of the breast, uterus and ovaries, obesity and postpartum hemorrhage. (Sec. II)", w: ["", "Listed.", "Listed.", "Listed."]},
    {q: "Serial patient: Baby Ana, 3.2 kg, term. On day 1, which pair of vaccines and which screens are required before going home?", lvl: 3, opts: ["BCG, OPV; metabolic, hearing, ROP", "Hepatitis B, DTP; metabolic, hearing, Mantoux", "BCG, measles; metabolic, bone age", "BCG, hepatitis B; metabolic, hearing, oximeter"], a: 3, r: "Pattern: checklist recall. These are the **birth doses** and the three neonatal screens. (Sec. III)", w: ["OPV starts at 6 weeks and ROP is for preterms.", "DTP starts at 6 weeks.", "Measles is at 9 months.", ""]},
    {q: "Serial patient: Ana, now 9 months, sits alone, transfers objects, babbles, and does not wave. What is done today?", lvl: 4, opts: ["Referral for autism assessment", "Surveillance only, without any tool", "Formal developmental screening", "Defer until 18 months"], a: 2, r: "Pattern: right step for age. **Screening** is due at 9, 18 and 30 months even if she looks normal. (Sec. IV)", w: ["No red flag is present.", "A validated tool is due at 9 months.", "", "The 9-month screen would be missed."]},
    {q: "Which toddler has a socio-emotional red flag?", lvl: 3, opts: ["A 15-month-old who points to ask for milk", "A 2-year-old who plays beside other children", "An 18-month-old who never points to show things", "A 9-month-old who fears strangers"], a: 2, r: "Pattern: normal against red flag. Absent **proto-declarative** pointing at 18 months. (Sec. IV)", w: ["Proto-imperative pointing is present.", "Parallel play is normal.", "", "Expected at this age."]},
    {q: "Which laboratory pairing is incorrect for adolescents?", lvl: 3, opts: ["Syphilis serology for all girls", "CBC at every stage", "Urinalysis on the first visit", "Chlamydia test for the sexually active"], a: 0, r: "Pattern: incorrect pair. The lecture gives syphilis serology for **sexually active males**. (Sec. V)", w: ["", "Correct.", "Correct.", "Correct."]},
    {q: "An atopic mother at 36 weeks asks what she can take to prevent eczema in her baby. What is recommended?", lvl: 4, opts: ["Lactobacillus rhamnosus GG", "Fish oil capsules daily", "Strict avoidance of egg and nuts", "Virgin coconut oil"], a: 0, r: "Pattern: comorbidity-fit choice. **Atopic** mothers may take it from 36 weeks. (Sec. VI)", w: ["", "Supplements are not recommended.", "Avoidance does not prevent allergy.", "Not recommended."]},
    {q: "Which statement about allergy prevention is true?", lvl: 3, opts: ["Soy formula prevents allergic disease", "Vitamin D prevents allergic disease", "Organic food prevents allergic disease", "Delaying food past 6 months is not advised"], a: 3, r: "Pattern: true statement among borrowed ones. **Delay** can cause more allergy. (Sec. VI)", w: ["Not recommended.", "Not recommended.", "Not recommended.", ""]},
    {q: "An abandoned child has no known birth date. Which index can still be read reliably?", lvl: 3, opts: ["Weight-for-age", "Height-for-age", "Weight-for-height", "Head circumference-for-age"], a: 2, r: "Pattern: constraint item. It needs no age. (Sec. VII)", w: ["Needs age.", "Needs age.", "", "Needs age."]},
    {q: "A 3-year-old with bilateral leg edema plots at the median weight-for-age, but his arms are thin. What is the best interpretation?", lvl: 4, opts: ["Nutrition is confirmed normal", "Weight is falsely raised by edema", "He is at risk of overweight", "The chart is for the wrong sex"], a: 1, r: "Pattern: confounder. **Edema** must be marked on the chart. (Sec. VII)", w: ["Thin arms contradict this.", "", "The median is not above 1.", "No evidence."]},
    {q: "A 7-year-old boy at the 50th height percentile has three readings averaging 112/73. What is his category?", lvl: 4, opts: ["Stage 1 hypertension", "Normal", "Elevated", "Stage 2"], a: 0, r: "Pattern: table reading. His 95th is 112/73, and stage 1 starts at the 95th. (Sec. VIII)", w: ["", "Must be below 109/70.", "From the 90th to below the 95th.", "Starts at 124/85."]},
    {q: "Which child may skip BP measurement at a clinic visit?", lvl: 3, opts: ["A 1-year-old with repaired coarctation", "An obese 6-year-old", "A 2-year-old with edema and dark urine", "A healthy 2-year-old for vaccination"], a: 3, r: "Pattern: NOT-indicated item. Routine starts at 3 years in well children. (Sec. VIII)", w: ["At risk, any age.", "At risk.", "Possible renal disease.", ""]},
    {q: "A screening sample taken at 8 hours of life in a well term baby is normal. At 3 months he has a musty odor, fair hair and delay. What went wrong?", lvl: 4, opts: ["The disease is not in the panel", "Sample was taken before enough feeding", "The hearing screen was missed", "The transfusion masked the test"], a: 1, r: "Pattern: barrier to detection. Metabolites like **phenylalanine** rise only after milk intake, so sample after 24 hours. (Sec. IX)", w: ["Phenylketonuria is in the basic six.", "", "Unrelated to the odor.", "No transfusion was given."]},
    {q: "Which is NOT in the basic panel of six?", lvl: 3, opts: ["Galactosemia", "Beta thalassemia", "G6PD deficiency", "Maple syrup urine disease"], a: 1, r: "Pattern: NOT item. Hemoglobinopathies belong to the **expanded** screen. (Sec. IX)", w: ["Basic panel.", "", "Basic panel.", "Basic panel."]},
    {q: "A 26-week infant is expected to stay 4 months in the hospital. When is the first ROP examination?", lvl: 3, opts: ["31 weeks of age", "20 days of life", "At discharge, at 4 months", "At 6 months with the eye check"], a: 0, r: "Pattern: guideline number. Below 28 weeks, the first exam is at 31 weeks, or before discharge if earlier. (Sec. X)", w: ["", "For 28 weeks and above.", "Whichever is earlier applies.", "Too late."]},
    {q: "A 5-year-old reads 20/30 with the right eye and 20/60 with the left. What is the concern?", lvl: 3, opts: ["Normal vision for age", "Retinopathy of prematurity", "Amblyopia of the left eye", "Failure to know letters"], a: 2, r: "Pattern: finding to next step. More than **1 line difference** between eyes must be referred. (Sec. X)", w: ["The left is below 20/30.", "No history of prematurity.", "", "The right eye read well."]},
    {q: "Serial patient: Ana got pentavalent doses at 6, 10 and 14 weeks and hepatitis B at birth (3.2 kg). Does she still need hepatitis B vaccine?", lvl: 4, opts: ["Yes, since the birth dose does not count", "No, 4 doses are adequate", "Yes, one more at 12 months", "No, one dose is enough for life"], a: 1, r: "Pattern: integration of tables. The NIP series gives birth plus 3 doses. The last dose before 24 weeks is covered by having 4. (Sec. XI)", w: ["It counts at 2 kg or more.", "", "Not needed after 4 doses.", "A series is required."]},
    {q: "Serial patient: Ana's cousin, 20 weeks old, has never had rotavirus vaccine. Which brand can still be completed?", lvl: 4, opts: ["RotaTeq or Rotasiil", "None, the first dose is at 6 weeks only", "Rotarix only", "Any of the three, up to 5 years"], a: 0, r: "Pattern: age-limit logic. Rotarix must finish by 24 weeks, so a 2nd dose at 24 weeks leaves no margin, while **RotaTeq** ends at 32 weeks and Rotasiil at 12 months. (Sec. XI)", w: ["", "Six weeks is the minimum, not the only age.", "It has the earliest limit.", "All limits are within 12 months."]},
    {q: "A 4-year-old gets his 4th DTP dose today. When is the next booster?", lvl: 3, opts: ["None in the childhood series", "After 4 weeks", "At 5 years", "After 6 months"], a: 0, r: "Pattern: exception rule. If the 1st booster is at 4 years or older, the 2nd may be omitted. (Sec. XI)", w: ["", "Primary series interval.", "Not needed.", "Minimum interval, but not needed."]},
    {q: "Which vaccine and route pair is wrong?", lvl: 3, opts: ["BCG, intradermal", "Rotavirus, oral", "PCV, intramuscular", "Measles, intramuscular"], a: 3, r: "Pattern: incorrect pair. **Measles** vaccine is subcutaneous. (Sec. XI)", w: ["Correct.", "Correct.", "Correct.", ""]},
    {q: "A 9-year-old got HPV doses in January and April of the same year. What is needed?", lvl: 4, opts: ["Nothing, two doses are complete", "Repeat dose 4 months or more after April", "Restart the series with three new doses", "A repeat dose this month"], a: 1, r: "Pattern: interval check. Under **5 months** apart, the second dose is repeated. (Sec. XII)", w: ["The interval was only 3 months.", "", "Only the second is repeated.", "At least 4 months from the last."]},
    {q: "A 5-year-old got one influenza dose last year, his first ever. How many doses this season?", lvl: 3, opts: ["1", "2", "None", "3"], a: 1, r: "Pattern: guideline exception. **Only one dose** in the first season means 2 this year. (Sec. XII)", w: ["For those with a complete first season.", "", "Given yearly.", "No such schedule."]},
    {q: "A 10-year-old with sickle cell disease has complete PCV but no PPSV23. What is the plan?", lvl: 4, opts: ["2 PPSV23 doses, 5 years apart", "1 PPSV23 dose only", "PCV and PPSV23 today, together", "No more pneumococcal vaccine"], a: 0, r: "Pattern: list to number. **Sickle cell disease** is in the 2-dose group, given at least 8 weeks after PCV. (Sec. XIII)", w: ["", "For heart, lung or liver disease.", "They are not coadministered.", "Asplenia needs PPSV23."]},
    {q: "A girl with recurrent meningococcal infection most likely needs which vaccine for which defect?", lvl: 3, opts: ["BCG for T-cell deficiency", "Hib for factor VIII deficiency", "PPSV23 for selective IgA deficiency", "MCV4 for C5 to C9 deficiency"], a: 3, r: "Pattern: mechanism to prevention. Terminal complement defects predispose to Neisseria. (Sec. XIII)", w: ["BCG is live and prevents TB.", "Not an immune defect.", "Not the organism.", ""]},
    {q: "A 1.9 kg baby is now 2 months old and breastfeeding. How much iron per day does the DOH dose give?", lvl: 3, opts: ["15 mg", "7.5 mg", "30 mg", "4.5 mg"], a: 1, r: "Pattern: calculation. 0.3 mL x 15 mg/0.6 mL = 7.5 mg. (Sec. XIV)", w: ["This is 0.6 mL, for 6 to 11 months.", "", "The syrup dose at 1 to 5 years.", "Multiplies 0.3 by 15 without dividing."]},
    {q: "A 26-month-old is dewormed with albendazole. What is the correct dose and interval?", lvl: 3, opts: ["400 mg every 6 months", "200 mg every 6 months", "500 mg every 6 months", "400 mg once every month"], a: 0, r: "Pattern: number recall. From **24 months**, 400 mg. (Sec. XIV)", w: ["", "For 12 to 23 months.", "Mebendazole.", "Wrong interval."]},
    {q: "Serial patient: Ana, 10 months, eats puree twice a day. What two changes are advised?", lvl: 3, opts: ["Lumpy foods, 3 to 4 meals a day", "Table food, 2 to 3 meals a day", "Finger foods only, given once or twice a day", "Added salt and fruit juice"], a: 0, r: "Pattern: right step for age. At 10 months **lumpy or chopped** foods, with 3 to 4 meals from 9 months. (Sec. XV)", w: ["", "Table food is at 12 months.", "Too little.", "Both are discouraged."]},
    {q: "On the Pinggang Pinoy, which share of the plate is Glow?", lvl: 3, opts: ["30%", "20%", "50%", "70%"], a: 2, r: "Pattern: calculation. 20% fruits plus 30% **vegetables**. (Sec. XV)", w: ["Carbohydrates (Go).", "Proteins (Grow).", "", "Not a listed sum."]},
    {q: "Which piece of advice is incorrect?", lvl: 3, opts: ["Replace a helmet after a crash", "Keep children below 13 in the rear seat", "Walk on the right side, with the traffic", "Accompany children below 10 on the street"], a: 2, r: "Pattern: NOT item. Walk on the left, facing traffic. (Sec. XVI)", w: ["Correct.", "Correct.", "", "Correct."]},
    {q: "Which set is entirely relationship-level risk for maltreatment?", lvl: 4, opts: ["Poor attachment, family violence, no support", "Poverty, unemployment, drug trade", "Unwanted baby, disability, impulsivity", "Child labor, violent media, social inequality"], a: 0, r: "Pattern: level sorting. All three concern family ties. (Sec. XVII)", w: ["", "Community level.", "Child level.", "Societal level."]},
    {q: "Serial patient: Ana, 5 years, coughs for 3 weeks. Her grandmother has active TB. Her induration is 5 mm. What does the test establish?", lvl: 4, opts: ["TB infection", "Active TB disease", "No TB infection", "Successful BCG vaccination"], a: 0, r: "Pattern: wording trap. Contact makes 5 mm positive, and the test shows **infection**, not disease. (Sec. XVIII)", w: ["", "Needs clinical and X-ray findings.", "5 mm is positive with a contact.", "Not how it is read here."]}
  ]}
], match: [
  {id: "m4-match1", title: "Level of prevention", left: "Activity", right: "Level", pairs: [
    ["Measles immunization of all infants", "Primary"],
    ["Mammogram in a woman at risk", "Secondary"],
    ["Physical therapy after a stroke", "Tertiary"]
  ], extra: ["Surveillance"]},
  {id: "m4-match2", title: "Rotavirus and other age limits", left: "Vaccine", right: "Limit or minimum", pairs: [
    ["Rotarix", "Not beyond 24 weeks"],
    ["RotaTeq", "Not beyond 32 weeks"],
    ["Rotasiil", "Not beyond 12 months"],
    ["MMR", "Minimum 12 months"],
    ["Typhoid", "Minimum 2 years"],
    ["Td or Tdap", "Minimum 7 years"]
  ], extra: ["Minimum 18 years"]},
  {id: "m4-match3", title: "Postponing or excluding", left: "Situation", right: "Rule", pairs: [
    ["IVIG given last month", "Delay measles vaccine 11 months"],
    ["Rabies immune globulin given", "Delay measles vaccine 4 months"],
    ["Rabies re-exposure after complete pre-exposure doses", "Days 0 and 3, no immunoglobulin"],
    ["Hepatitis B dose at birth, 1.7 kg", "Dose not counted"],
    ["Severe malnutrition", "No deworming"]
  ]}
]}
});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key: "PED20|m4", value: {title: "M4 · Preventive Pediatrics", tables: [
  {title: "Ages to remember", head: ["Item", "Age"], rows: [
    ["Tetanus toxoid in pregnancy", "27 to 36 weeks"],
    ["Newborn screening", "After 24 hours"],
    ["Hearing intervention", "Before 6 months"],
    ["Complementary food", "6 months"],
    ["First dental visit", "By 12 months"],
    ["Head circumference until", "3 years"],
    ["Routine BP from", "3 years"],
    ["Rear seat until", "13 years"]
  ]},
  {title: "Vaccine routes", head: ["Route", "Vaccines"], rows: [
    ["Intradermal", "BCG"],
    ["Oral", "OPV, rotavirus, cholera"],
    ["Subcutaneous", "Measles, MMR, varicella, MMRV, JE, live hepatitis A"],
    ["Intramuscular", "DTP, hepatitis B, Hib, PCV, HPV, Td, typhoid"]
  ]},
  {title: "Live vaccines in this module", head: ["Vaccine", "Minimum age"], rows: [
    ["BCG", "Birth"],
    ["OPV, rotavirus", "6 weeks"],
    ["Measles, JE", "9 months"],
    ["MMR, varicella, MMRV", "12 months"],
    ["Hepatitis A, live", "18 months"]
  ]},
  {title: "Rotavirus brands", head: ["Brand", "Doses", "Limit"], rows: [
    ["Rotarix", "2", "24 weeks"],
    ["RotaTeq", "3", "32 weeks"],
    ["Rotasiil", "3", "12 months"]
  ]},
  {title: "Blood pressure above 13 years", head: ["Category", "mmHg"], rows: [
    ["Normal", "Below 120/80"],
    ["Stage 1", "130/80 to 139/89"],
    ["Stage 2", "140/90 or higher"]
  ]},
  {title: "Laws", head: ["Law", "Subject"], rows: [
    ["RA 9288 (2004)", "Newborn screening"],
    ["RA 9709 (2009)", "Hearing screening"]
  ]},
  {title: "Supplement doses", head: ["Item", "Dose"], rows: [
    ["Vitamin A, 6 to 11 months", "100,000 IU once"],
    ["Vitamin A, 12 to 59 months", "200,000 IU every 6 months"],
    ["Albendazole, 12 to 23 months", "200 mg"],
    ["Albendazole, 24 months up", "400 mg"],
    ["Mebendazole", "500 mg"]
  ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
