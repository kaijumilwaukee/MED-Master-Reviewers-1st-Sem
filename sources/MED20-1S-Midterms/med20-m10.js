// MED20 1st Sem M10 Approach to a Patient With Jaundice
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "MED20", module:
{ id: "m10", short: "M10 · Approach to a Patient With Jaundice",
  meta: "Module 10 · Dr. Jocelyn Cordero · August 11, 2026",
  look: "vivid",
  sections: [
  { id:"m10-s1", title:"I. Liver Function and Definition of Jaundice", blocks:[
    {t:"note", label:"Source note", text:"Built from the notes of the discussion by Dr. Cordero (August 11, 2026) with additions from Batch 2027. Reference cited by the trans: Harrison's Principles of Internal Medicine, 22nd edition. The page header of the trans says Module 2, but this is Module 10. Trans legend mapped to pills: brain to Must Know, notepad to Old Trans, book to Book, star to High Yield."},
    {t:"table", title:"Functions of the liver", head:["Function", "Examples"], rows:[["**Metabolism**", "Carbohydrate, fat, protein"], ["**Secretory**", "Bile, bile acids, salts, pigments"], ["**Excretory**", "**Bilirubin**"], ["**Synthesis**", "**Albumin, coagulation factors**"], ["**Storage**", "Vitamins, carbohydrates"], ["**Detoxification**", "Toxins, **ammonia**"]], noFolders:true, widths:[34, 66], pad:"snug"},
    {t:"prose", text:"**Jaundice (icterus)** is yellowing of the **skin, sclera and mucous membranes** from deposition of **bilirubin**. It points to an underlying liver or blood disorder, but it **does not necessarily mean liver disease**. **Hyperbilirubinemia** is high bilirubin in the blood."},
    {t:"prose", text:"It reflects an **imbalance between bilirubin production and clearance**. {BK}"},
    {t:"case", label:"Question", prompt:"A man with cirrhosis is confused and has easy bruising. Which two liver functions have failed?", answer:"Detoxification and synthesis", rationale:"Ammonia is not cleared and coagulation factors are not made."},
    {t:"case", label:"Why?", prompt:"1. Why can jaundice occur with a normal liver? 2. Why does liver failure cause edema?", answer:"1. Massive hemolysis makes more bilirubin than a healthy liver can process. 2. Albumin is made in the liver. When it falls, fluid leaves the vessels."}
  ]},
  { id:"m10-s2", title:"II. Detecting Jaundice on Examination", blocks:[
    {t:"list", items:["**Scleral icterus** is the **most sensitive early marker**. The sclera binds bilirubin strongly because of its high **elastin** content.", "It becomes visible at about **51 µmol/L (3 mg/dL)** or more. It is harder to see under **fluorescent light**.", "If uncertain, look **under the tongue**.", "**Darkening of urine** is a sensitive indicator, due to renal excretion of conjugated bilirubin. {BK}", "Yellow skin is easier to see in light-skinned patients.", "**Greenish skin** means **long-standing cholestasis**, from oxidation of bilirubin to **biliverdin**. {BK}"]},
    {t:"case", label:"Question", prompt:"You suspect jaundice in a clinic with fluorescent lamps. What else can you check?", answer:"Under the tongue, and the urine color", rationale:"Repeat the inspection of the sclera in daylight."},
    {t:"case", label:"Why?", prompt:"1. Why does the sclera turn yellow before the skin? 2. Why is urine dark only in some types of jaundice?", answer:"1. Elastin has a high affinity for bilirubin, and the white background shows a small change. 2. Only conjugated bilirubin is water soluble, so only it passes the kidney."}
  ]},
  { id:"m10-s3", title:"III. Differential Diagnosis of Yellow Skin", blocks:[
    {t:"prose", text:"The differential is limited: jaundice, carotenoderma, quinacrine, sunitinib or sorafenib, and phenol exposure. {HL}"},
    {t:"prose", text:"**Carotenoderma** is yellow skin from carotene. It is caused by too much carrots, leafy vegetables, squash, peaches and oranges, and is associated with **diabetes, hypothyroidism and anorexia nervosa**."},
    {t:"table", title:"Carotenoderma vs jaundice", head:["Feature", "Carotenoderma", "Jaundice"], rows:[["Sclera (key)", "**Spared**", "**Yellow**"], ["Distribution", "**Patchy**: palms, soles, forehead, nasolabial folds", "**Uniform**"], ["Serum bilirubin", "Normal", "**High**"], ["Urine", "Normal", "May be dark"]], caption:"Clear sclera, not jaundice."},
    {t:"list", items:["**Quinacrine** causes yellow skin in **4 to 37%** of treated patients.", "**Tyrosine kinase inhibitors (sunitinib, sorafenib)** cause similar pigmentation.", "Always review **diet, drugs and chemical exposure**."]},
    {t:"note", label:"Source note", text:"The trans writes anetoderma in one remark about a clear sclera. The condition meant is carotenoderma."},
    {t:"case", label:"Question", prompt:"A woman on a juice diet of carrots and squash has yellow palms and a clear sclera. What is the diagnosis?", answer:"Carotenoderma", rationale:"No bilirubin test is abnormal. It fades when the diet changes."},
    {t:"case", label:"Why?", prompt:"1. Why does hypothyroidism cause yellow palms? 2. Why are palms and soles affected?", answer:"1. Conversion of carotene to vitamin A is slower, so carotene builds up. 2. Carotene dissolves in fat and is concentrated where the outer skin layer is thick."}
  ]},
  { id:"m10-s4", title:"IV. Bilirubin Metabolism", blocks:[
    {t:"prose", text:"**Bilirubin** is a **tetrapyrrole pigment** {BK} from the breakdown of **heme**, mostly from old red cells, in reticuloendothelial cells of the spleen and liver. {BK}"},
    {t:"flow", label:"Diagram 1", title:"From red cell to stool", nodes:[{t:"Old red cell is broken down in the spleen", sub:"Into heme and globin"}, {t:"Heme becomes biliverdin", sub:"Heme oxygenase"}, {t:"Biliverdin becomes unconjugated bilirubin", sub:"Biliverdin reductase"}, {t:"Bound to albumin in plasma"}, {t:"Taken up by the hepatocyte"}, {t:"Conjugated with glucuronic acid", sub:"About 80% forms bilirubin glucuronide"}, {t:"Excreted into bile"}, {t:"Gut bacteria form urobilinogen"}, {t:"Stool: stercobilin. Urine: a small part"}]},
    {t:"list", items:["**80 to 90%** of urobilinogen is excreted in **feces**, unchanged or oxidized to urobilins (**stercobilin**). {BK}", "**10 to 20%** undergoes **enterohepatic cycling**. {BK} It is absorbed and re-excreted by the liver.", "About 5% leaves in the **urine** as urobilinogen. {OT}"]},
    {t:"note", label:"Corrected · Book", text:"The trans links biliverdin in greenish skin to heme oxygenase. Heme oxygenase makes biliverdin from heme. The green color of long cholestasis comes from oxidation of bilirubin back to biliverdin."},
    {t:"table", title:"Unconjugated vs conjugated bilirubin", head:["Feature", "Unconjugated", "Conjugated"], rows:[["In water (key)", "**Insoluble**", "**Soluble**"], ["In blood", "Bound to **albumin**", "Mostly free"], ["In urine", "**Never**", "**Yes**, dark urine"], ["Other name", "**Indirect**", "**Direct**"]], caption:"Conjugation makes it soluble, so it can be excreted."},
    {t:"case", label:"Question", prompt:"Stool is pale and urine is dark. At which step is the block?", answer:"Excretion into the bile or bowel", rationale:"Conjugation is intact because bilirubin reached the urine. No pigment reaches the stool."},
    {t:"case", label:"Why?", prompt:"1. Why is stool brown? 2. Why does urine urobilinogen disappear in complete obstruction?", answer:"1. Bacteria change bilirubin to urobilinogen, which is oxidized to brown stercobilin. 2. No bilirubin reaches the bowel, so bacteria cannot make it."}
  ]},
  { id:"m10-s5", title:"V. Bilirubin Values and Classification", blocks:[
    {t:"table", title:"Normal bilirubin", head:["Measure", "Value"], rows:[["**Total**, 95% of the population", "3.4–15.4 µmol/L (**0.2–0.9 mg/dL**)"], ["Total, upper range by the older method", "17–26 µmol/L (1–1.5 mg/dL)"], ["**Direct fraction**", "Normally **<15%** of total"], ["**Visible jaundice**", "≥51 µmol/L (**≥3 mg/dL**)"]], noFolders:true, widths:[54, 46], pad:"snug"},
    {t:"prose", text:"Jaundice is classified as **conjugated or unconjugated**, **obstructive or non-obstructive**, and pre-hepatic, hepatic or post-hepatic."},
    {t:"prose", text:"The **Van den Bergh reaction** separates the two forms. **Total** bilirubin is what reacts after **alcohol** is added, which frees unconjugated bilirubin from albumin. The **direct** fraction approximates conjugated bilirubin. **Indirect = total − direct.** {BK}"},
    {t:"table", title:"Table No. 1 Unconjugated vs conjugated hyperbilirubinemia", head:["Feature", "Unconjugated (indirect)", "Conjugated (direct)"], rows:[["Direct fraction (key)", "**<15%** of total", "**>15%** of total"], ["Mechanism", "Overproduction, impaired **uptake** or **conjugation**", "Impaired **excretion**, hepatobiliary disease"], ["Urine and stool", "**Normal color** {OT}", "**Dark urine, pale stool** {OT}"], ["Bilirubin in urine", "Absent", "**Always present**"]], caption:"Exception: delta bilirubin in prolonged cholestasis is bound to albumin and does not pass into urine."},
    {t:"prose", text:"A **urine dipstick for bilirubin** confirms conjugated hyperbilirubinemia, especially when direct bilirubin is only mildly raised."},
    {t:"case", label:"Question", prompt:"Total bilirubin is 6 mg/dL and direct is 0.6 mg/dL. What is the percent direct and the type?", answer:"10%, unconjugated", rationale:"0.6 ÷ 6 = 10%, below 15%. Indirect is 5.4 mg/dL."},
    {t:"case", label:"Why?", prompt:"1. Why does a patient recovering from obstruction stay yellow with clear urine? 2. Why does dipstick bilirubin always mean disease?", answer:"1. Delta bilirubin is attached to albumin. It leaves only as albumin is broken down, over 2 to 3 weeks. 2. Conjugated bilirubin should go into bile. Its presence in blood and urine means hepatocyte or bile duct trouble."}
  ]},
  { id:"m10-s6", title:"VI. Pre-hepatic, Hepatic and Post-hepatic Jaundice", blocks:[
    {t:"table", title:"Three types of jaundice", head:["Feature", "Pre-hepatic", "Hepatic", "Post-hepatic"], rows:[["**Problem**", "**Hemolysis**, too much bilirubin", "**Liver cell damage**", "**Bile duct obstruction**"], ["**Bilirubin**", "**Unconjugated**", "Mixed", "**Conjugated**"], ["**Causes**", "**Hemolytic anemia, sickle cell disease**, transfusion reaction, malaria, large hematoma", "Viral hepatitis, alcoholic liver disease, autoimmune hepatitis, drug toxicity", "**Gallstones, tumors, strictures**"], ["**Urine**", "Normal color", "Often dark", "**Dark**"], ["**Stool**", "Normal or darker", "Normal or lighter", "**Pale**"], ["**Clue**", "Anemia", "High ALT and AST", "**Pruritus**, high ALP"]], noFolders:true, widths:[16, 28, 28, 28], pad:"snug", minW:640, caption:"Before, in and after the liver."},
    {t:"prose", text:"**Cholestasis** is failure of bile to flow. Bile accumulates and injures the liver."},
    {t:"head", text:"Causes by step", lvl:1},
    {t:"table", title:"Causes by the step that fails", head:["Step", "Causes"], rows:[["**Overproduction**", "Hemolysis, ineffective erythropoiesis, **large hematoma** from vehicular accidents or hazing"], ["**Impaired uptake**", "**Rifampin (rifampicin), probenecid**, sepsis"], ["**Impaired conjugation**", "**Gilbert syndrome, Crigler-Najjar syndrome** (uncommon)"], ["**Isolated direct elevation**", "**Dubin-Johnson, Rotor syndrome**"], ["**Hepatocellular injury**", "Viral, alcoholic or drug-induced hepatitis"], ["**Obstruction**", "**Choledocholithiasis** (stone in the bile duct), **cancer of the pancreas, cholangiocarcinoma**"]], noFolders:true, widths:[36, 64], pad:"snug"},
    {t:"case", label:"Question", prompt:"A victim of hazing has massive thigh hematomas and is yellow on day 4. Urine is clear. What is the mechanism?", answer:"Overproduction of unconjugated bilirubin", rationale:"Blood in the tissues is broken down to heme. The liver is normal."},
    {t:"case", label:"Why?", prompt:"1. Why does hemolysis alone rarely raise bilirubin above 5 mg/dL? 2. Why is pruritus common in obstruction?", answer:"1. A normal liver can process several times its usual load. A higher level suggests added liver disease. 2. Bile acids and other substances that cause itching are retained in the skin."}
  ]},
  { id:"m10-s7", title:"VII. History and Physical Examination", blocks:[
    {t:"checks", label:"Diagram 1", title:"Essential parts of the history", items:[{t:"**Onset and duration**"}, {t:"**Associated symptoms**", sub:"Pruritus in obstruction, abdominal discomfort in viral hepatitis"}, {t:"**Drugs**"}, {t:"**Alcohol**"}, {t:"**Travel**", sub:"Malaria may cause hemolysis"}, {t:"**Previous liver disease**"}, {t:"**Exposure to viral hepatitis**"}, {t:"**Gallstones**"}, {t:"**Family history**", sub:"Include hemolytic disorders"}]},
    {t:"prose", text:"**Fatigue, weight loss and fever** are important clues."},
    {t:"table", title:"Acute vs chronic jaundice", head:["Feature", "Acute", "Chronic"], rows:[["Onset (key)", "**Rapid**", "**Gradual**"], ["Symptoms", "Fever, fatigue", "Few at first"], ["Suggests", "Acute hepatitis, stone", "Chronic liver disease or bile duct obstruction"]], caption:"Ask when it was first noticed, and by whom."},
    {t:"head", text:"Physical examination", lvl:1},
    {t:"table", title:"Findings in a patient with jaundice", head:["Finding", "Meaning"], rows:[["**Yellow sclera and skin**", "High bilirubin"], ["**Spider angiomata**", "**Chronic liver disease**"], ["**Hepatosplenomegaly**", "Liver disease, hemolysis or portal hypertension"], ["**Abdominal tenderness or mass**", "Gallbladder or pancreatic disease"]], noFolders:true, widths:[42, 58], pad:"snug"},
    {t:"case", label:"Question", prompt:"A 68-year-old has painless jaundice, 10 kg weight loss and itching. What must be excluded?", answer:"Cancer of the pancreas or bile duct", rationale:"Weight loss with painless obstruction suggests malignancy. Refer immediately."},
    {t:"case", label:"Why?", prompt:"1. Why do spider angiomata appear in cirrhosis? 2. Why ask about travel?", answer:"1. The liver does not clear estrogen, which dilates small arteries in the skin. 2. Malaria destroys red cells, and hepatitis A and E are spread by contaminated food and water."}
  ]},
  { id:"m10-s8", title:"VIII. Laboratory Evaluation", blocks:[
    {t:"table", title:"Liver tests and what they show", head:["Test", "Shows", "Notes"], rows:[["**ALT**", "**Hepatocyte injury**", "**More specific** for the liver {BK}"], ["**AST**", "Hepatocyte injury", "Also in **skeletal muscle, kidney, brain** {BK}"], ["**ALP** (alkaline phosphatase)", "**Cholestasis**", "High in obstructive jaundice"], ["**5'-nucleotidase**", "Cholestasis", "Supports a liver source of ALP {BK}"], ["**GGT**", "Cholestasis", "**Less specific** {BK}"], ["**Albumin**, globulins", "**Synthetic function**", "Falls slowly {BK}"], ["**Prothrombin time**", "**Acute** synthetic function", "Factors **II, V, VII, X**. Gives **prognosis** in acute disease {BK}"], ["**Complete blood count**", "Anemia, low platelets", "Low platelets in cirrhosis"]], noFolders:true, widths:[28, 32, 40], pad:"snug", minW:560, caption:"ALT is alanine aminotransferase, AST is aspartate aminotransferase, GGT is gamma-glutamyl transferase."},
    {t:"note", label:"Corrected · Book", text:"The trans calls factors II, V, VII and X vitamin K dependent. Factor V is made in the liver but does not need vitamin K. The vitamin K-dependent factors are II, VII, IX and X."},
    {t:"table", title:"Hepatocellular vs cholestatic pattern", head:["Feature", "Hepatocellular", "Cholestatic"], rows:[["Main enzymes (key)", "**ALT and AST** out of proportion", "**ALP** out of proportion"], ["Damage", "Hepatocytes", "Bile flow"], ["Next test", "**Viral serology**, drugs, autoimmune markers", "**Ultrasound**"]], caption:"Which enzyme rises more? That is the pattern."},
    {t:"case", label:"Question", prompt:"ALT is 1,450, AST is 1,100 and ALP is 140 U/L (normal up to 120). Which pattern is this?", answer:"Hepatocellular", rationale:"ALT and AST are more than 20 times normal while ALP is almost normal."},
    {t:"case", label:"Why?", prompt:"1. Why is prothrombin time better than albumin in acute hepatitis? 2. Why does ALP rise in obstruction?", answer:"1. Factor VII lasts only hours, so its loss shows at once. Albumin lasts about 3 weeks. 2. Retained bile acids make the bile duct lining produce more ALP."}
  ]},
  { id:"m10-s9", title:"IX. Imaging and Diagnostic Algorithm", blocks:[
    {t:"list", items:["**Ultrasound** is the **primary imaging test**. It is quick, noninvasive and shows dilated ducts, stones and liver abnormalities.", "**CT, MRI and MRCP** (magnetic resonance cholangiopancreatography) give details in complex cases after ultrasound."]},
    {t:"flow", label:"Diagram 1", title:"Step by step in the clinic", nodes:[{t:"Inspect the sclera", sub:"Clear sclera means it is not jaundice"}, {t:"Check the skin", sub:"Uniform yellowing"}, {t:"Assess urine color", sub:"Tea or cola color means conjugated"}, {t:"Fractionate bilirubin and test ALT, AST, ALP, PT, albumin"}, {t:"Find the cause"}]},
    {t:"prose", text:"In the book, blood tests answer two questions: is the bilirubin **mostly conjugated or unconjugated**, and are **other liver tests abnormal**? {BK}"},
    {t:"figure", slot:"m10-f1", label:"Figure No. 1", caption:"Evaluation of the patient with jaundice", describes:"Isolated bilirubin elevation is split by the direct fraction of 15%. If other liver tests are high, the hepatocellular or cholestatic pattern decides between serology and ultrasound."},
    {t:"table", title:"Reading the algorithm", head:["Pattern", "Next"], rows:[["**Isolated, direct <15%**", "Drugs (rifampicin, probenecid), Gilbert's, Crigler-Najjar, hemolysis, ineffective erythropoiesis"], ["**Isolated, direct >15%**", "Dubin-Johnson, Rotor"], ["**Hepatocellular**", "Hepatitis A IgM, hepatitis B surface antigen and core IgM, hepatitis C RNA. **Acetaminophen level**. **Ceruloplasmin if under 40 years**. ANA, SMA, SPEP"], ["Hepatocellular, all negative", "CMV DNA, EBV capsid antigen, hepatitis D antibody, hepatitis E IgM. Then **liver biopsy**"], ["**Cholestatic, dilated ducts**", "Extrahepatic: **CT, MRCP or ERCP**"], ["**Cholestatic, ducts not dilated**", "Intrahepatic: **AMA**, hepatitis serology, drug review. Then **MRCP or liver biopsy**"]], noFolders:true, widths:[36, 64], pad:"snug", caption:"ANA is antinuclear antibody, SMA smooth muscle antibody, AMA antimitochondrial antibody, SPEP serum protein electrophoresis, ERCP endoscopic retrograde cholangiopancreatography."},
    {t:"case", label:"Question", prompt:"A woman with itching has ALP of 620 and normal ducts on ultrasound. Which antibody is tested?", answer:"Antimitochondrial antibody (AMA)", rationale:"A positive test suggests primary biliary cholangitis."},
    {t:"case", label:"Why?", prompt:"1. Why test ceruloplasmin only under 40 years? 2. Why does ultrasound come before MRCP?", answer:"1. Wilson's disease, a disorder of copper, usually appears in the young. 2. It answers the first question, whether ducts are dilated, at low cost and without risk."}
  ]},
  { id:"m10-s10", title:"X. Management, Referral and Education", blocks:[
    {t:"checks", label:"Diagram 1", title:"Initial management", items:[{t:"**Treat the underlying cause**"}, {t:"**Ensure hemodynamic stability**", sub:"Blood pressure and circulation"}, {t:"**Correct coagulopathy**"}, {t:"**Manage complications**", sub:"Encephalopathy, infection"}]},
    {t:"prose", text:"**Jaundice, fever, sepsis and abdominal pain** suggest bacterial infection of the biliary tract. **Cholecystitis** may lead to abscess or hydrops of the gallbladder, more so in diabetics and the elderly. Give **antibiotics**, support the blood pressure, then refer for **cholecystectomy** once stable."},
    {t:"note", label:"AI suggests", text:"For septic shock, intravenous fluids and then norepinephrine, a vasopressor, are used first. If the bile duct is obstructed (acute cholangitis), it must be drained urgently, usually by ERCP."},
    {t:"checks", label:"Diagram 1", title:"When to refer", items:[{t:"**Unclear diagnosis**"}, {t:"**Severe liver dysfunction**"}, {t:"**Suspected malignancy**", sub:"Immediate"}, {t:"**Need for invasive procedure**", sub:"Biopsy, endoscopy"}]},
    {t:"checks", label:"Diagram 1", title:"Education and follow-up", items:[{t:"Explain the causes and symptoms"}, {t:"Adherence to treatment"}, {t:"Lifestyle: diet, rest and, in drinkers, stop alcohol"}, {t:"Regular check-ups"}]},
    {t:"prose", text:"In conclusion: understand the mechanism, take a careful history and examination, choose targeted tests, and refer early."},
    {t:"case", label:"Question", prompt:"A 72-year-old diabetic has fever of 39.5 °C, jaundice, RUQ pain and BP 80/50. What comes first, surgery or stabilization?", answer:"Stabilization", rationale:"Give fluids, support the pressure and start antibiotics. Biliary drainage or surgery follows."},
    {t:"case", label:"Why?", prompt:"1. Why give vitamin K in obstructive jaundice? 2. Why does infection cause encephalopathy in cirrhosis?", answer:"1. Without bile in the gut, vitamin K is not absorbed. Injected vitamin K corrects the prothrombin time if the liver is healthy. 2. It raises protein breakdown and ammonia, which the liver cannot clear."}
  ]},
  { id:"m10-s11", title:"XI. Final Review", blocks:[
    {t:"key", label:"Must remember", items:["Scleral icterus → earliest sign, visible at 3 mg/dL. Clear sclera → not jaundice.", "Direct below 15% → unconjugated: hemolysis, drugs, Gilbert, Crigler-Najjar.", "Bilirubin in urine → conjugated: liver or bile duct disease.", "Pre-hepatic → hemolysis. Hepatic → hepatitis. Post-hepatic → obstruction.", "ALT and AST → hepatocellular. ALP → cholestatic, do an ultrasound.", "Dilated ducts → extrahepatic, go to CT, MRCP or ERCP.", "PT → acute synthetic function. ALT → more liver specific than AST.", "Painless jaundice with weight loss → malignancy, refer at once."]}
  ]}
  ],
  summary: [
    "## I. Definition",
    "Jaundice → bilirubin in skin, sclera, mucosa",
    "Synthesis → albumin, coagulation factors",
    "## II. Detection",
    "Earliest site → sclera, elastin",
    "Visible → 3 mg/dL",
    "Second site → under the tongue",
    "Greenish skin → long cholestasis",
    "## III. Yellow Skin",
    "Carotenoderma → clear sclera, palms and soles",
    "Quinacrine → 4 to 37% of patients",
    "Sunitinib, sorafenib → yellow skin",
    "## IV. Metabolism",
    "Source → heme from old red cells",
    "Plasma → unconjugated bound to albumin",
    "Liver → conjugated with glucuronic acid",
    "Stool → stercobilin",
    "## V. Values",
    "Direct fraction → normally below 15%",
    "Indirect → total minus direct",
    "Delta bilirubin → bound to albumin, not in urine",
    "## VI. Types",
    "Pre-hepatic → hemolysis, unconjugated",
    "Hepatic → hepatitis, mixed",
    "Post-hepatic → stones, tumors, conjugated",
    "Rifampicin → impaired uptake",
    "Dubin-Johnson, Rotor → isolated direct",
    "## VII. History and Examination",
    "Pruritus → obstruction",
    "Spider angiomata → chronic liver disease",
    "Gradual onset → chronic disease or obstruction",
    "## VIII. Laboratory",
    "ALT → most liver specific",
    "GGT → less specific",
    "PT → factors II, V, VII, X",
    "Albumin → chronic synthetic function",
    "## IX. Algorithm",
    "First imaging → ultrasound",
    "Under 40 years → ceruloplasmin",
    "Ducts not dilated → AMA",
    "## X. Management",
    "Sepsis → antibiotics, stabilize, then surgery",
    "Refer → unclear, severe, malignant, invasive",
    "## Commonly confused",
    "Carotenoderma vs jaundice → clear vs yellow sclera",
    "Unconjugated vs conjugated → clear vs dark urine",
    "Gilbert vs Dubin-Johnson → indirect vs direct",
    "Hepatocellular vs cholestatic → ALT vs ALP"
  ],
  quiz: [
  {key:"exam", label:"Recall and Understanding", items:[
    {q:"What is the most sensitive early sign of jaundice?", lvl:1, opts:["Yellow palms", "Pale stools", "Spider angioma", "Scleral icterus"], a:3, r:"Elastin in the sclera binds bilirubin. (Sec. II)", w:["This suggests carotenoderma.", "This shows obstruction.", "This shows chronic disease.", ""]},
    {q:"Scleral icterus is visible at a bilirubin of about:", lvl:1, opts:["0.9 mg/dL", "3 mg/dL", "1.5 mg/dL", "10 mg/dL"], a:1, r:"This equals 51 µmol/L. (Sec. II)", w:["This is normal.", "", "This is not visible yet.", "It is visible long before."]},
    {q:"Greenish skin in jaundice comes from:", lvl:2, opts:["Stercobilin", "Carotene", "Biliverdin", "Hemosiderin"], a:2, r:"It is seen in long-standing cholestasis. (Sec. II)", w:["This colors stool.", "This is yellow-orange.", "", "This is brown."]},
    {q:"Which finding favors carotenoderma?", lvl:1, opts:["Clear sclera", "Dark urine", "Pruritus", "Uniform yellow skin"], a:0, r:"The palms, soles and nasolabial folds are yellow. (Sec. III)", w:["", "This is conjugated bilirubin.", "This is cholestasis.", "This is jaundice."]},
    {q:"Which drug may cause yellow skin without jaundice?", lvl:2, opts:["Rifampin", "Metformin", "Sunitinib", "Aspirin"], a:2, r:"Quinacrine and sorafenib also do. (Sec. III)", w:["It raises indirect bilirubin.", "It does not.", "", "It does not."]},
    {q:"Bilirubin comes from the breakdown of:", lvl:1, opts:["Albumin", "Globin", "Cholesterol", "Heme"], a:3, r:"Most comes from old red cells. (Sec. IV)", w:["It carries bilirubin.", "It becomes amino acids.", "It forms bile acids.", ""]},
    {q:"Unconjugated bilirubin travels in plasma bound to:", lvl:2, opts:["Albumin", "Transferrin", "Haptoglobin", "Glucuronide"], a:0, r:"It is insoluble in water. (Sec. IV)", w:["", "It carries iron.", "It carries free hemoglobin.", "It is added in the liver."]},
    {q:"What gives stool its brown color?", lvl:1, opts:["Biliverdin", "Stercobilin", "Bile salts", "Carotene"], a:1, r:"It is oxidized urobilinogen. (Sec. IV)", w:["It is green.", "", "They do not give color.", "It is orange."]},
    {q:"Unconjugated hyperbilirubinemia is defined by a direct fraction:", lvl:1, opts:["Above 15%", "Above 50%", "Below 15%", "Of exactly 0%"], a:2, r:"Indirect bilirubin makes up the rest. (Sec. V)", w:["This is conjugated.", "This is conjugated.", "", "A small fraction is normal."]},
    {q:"Total bilirubin 8, direct 6. What is indirect?", lvl:2, opts:["14 mg/dL", "2 mg/dL", "6 mg/dL", "48 mg/dL"], a:1, r:"Indirect = total − direct. (Sec. V)", w:["The values were added.", "", "This is direct.", "The values were multiplied."]},
    {q:"Bilirubin in the urine means:", lvl:2, opts:["Normal finding", "Unconjugated type", "Carotene excess", "Conjugated type"], a:3, r:"Only conjugated bilirubin is filtered. (Sec. V)", w:["It should be absent.", "It is bound to albumin.", "This is not bilirubin.", ""]},
    {q:"Which form stays in blood without appearing in urine?", lvl:2, opts:["Delta bilirubin", "Direct free bilirubin", "Urobilinogen", "Bilirubin glucuronide"], a:0, r:"It is attached to albumin. (Sec. V)", w:["", "It is filtered.", "It is filtered.", "It is filtered."]},
    {q:"Pre-hepatic jaundice is caused by:", lvl:1, opts:["Gallstones", "Viral hepatitis", "Hemolysis", "Bile duct stricture"], a:2, r:"Too much bilirubin reaches the liver. (Sec. VI)", w:["This is post-hepatic.", "This is hepatic.", "", "This is post-hepatic."]},
    {q:"Which syndrome gives isolated DIRECT elevation?", lvl:2, opts:["Gilbert", "Crigler-Najjar", "Sickle cell disease", "Rotor"], a:3, r:"Dubin-Johnson is the other one. (Sec. VI)", w:["It is indirect.", "It is indirect.", "It is indirect.", ""]},
    {q:"Rifampin causes jaundice by impaired:", lvl:2, opts:["Uptake", "Hemolysis", "Bile duct flow", "Albumin synthesis"], a:0, r:"Probenecid acts in the same way. (Sec. VI)", w:["", "This is overproduction.", "This is obstruction.", "This is not the mechanism."]},
    {q:"Which symptom is common in obstructive jaundice?", lvl:1, opts:["Hematuria", "Pruritus", "Polyuria", "Tremor"], a:1, r:"Bile substances are retained. (Sec. VII)", w:["It is not typical.", "", "It is not typical.", "It is not typical."]},
    {q:"Spider angiomata indicate:", lvl:2, opts:["Acute hemolysis", "Carotene excess", "Acute gallstone attack", "Chronic liver disease"], a:3, r:"Poor clearance of estrogen dilates skin vessels. (Sec. VII)", w:["They take time to form.", "They are vascular.", "They take time to form.", ""]},
    {q:"Which enzyme is more specific for liver injury?", lvl:1, opts:["AST", "ALT", "Amylase", "Creatine kinase"], a:1, r:"AST has many sources. (Sec. VIII)", w:["It is also in muscle, kidney, brain.", "", "It is pancreatic.", "It is in muscle."]},
    {q:"Which test best reflects ACUTE synthetic function?", lvl:2, opts:["Serum albumin", "ALP", "Prothrombin time", "GGT"], a:2, r:"Clotting factors have short half-lives. (Sec. VIII)", w:["It falls slowly.", "It shows cholestasis.", "", "It shows cholestasis."]},
    {q:"A high ALP with near-normal ALT is a pattern of:", lvl:1, opts:["Cholestasis", "Hepatocellular injury", "Hemolysis", "Carotenoderma"], a:0, r:"Do an ultrasound next. (Sec. VIII)", w:["", "ALT would be high.", "Liver enzymes are near normal.", "All tests are normal."]},
    {q:"What is the first imaging test in jaundice?", lvl:1, opts:["MRCP", "ERCP", "Ultrasound", "PET scan"], a:2, r:"It shows if the ducts are dilated. (Sec. IX)", w:["It follows ultrasound.", "It is invasive.", "", "It is not first."]},
    {q:"Ceruloplasmin is requested in hepatocellular jaundice when age is:", lvl:2, opts:["Over 40", "Under 40", "Over 60", "Any age"], a:1, r:"It screens for Wilson's disease. (Sec. IX)", w:["Wilson's disease is rare here.", "", "Wilson's disease is rare here.", "The algorithm sets a limit."]},
    {q:"Dilated bile ducts on ultrasound call for:", lvl:2, opts:["CT, MRCP or ERCP", "Hepatitis serology", "Ceruloplasmin", "AMA test"], a:0, r:"This is extrahepatic cholestasis. (Sec. IX)", w:["", "This is for hepatocellular injury.", "This is for hepatocellular injury.", "This is for ducts not dilated."]},
    {q:"Which finding needs IMMEDIATE referral?", lvl:1, opts:["Mild carotenoderma", "Known Gilbert syndrome", "Resolved hepatitis A", "Suspected malignancy"], a:3, r:"Early treatment changes the outcome. (Sec. X)", w:["Change the diet.", "It is benign.", "It needs follow-up only.", ""]}
  ]},
  {key:"cases", label:"Application and Analysis", items:[
    {q:"A 21-year-old male student is slightly yellow whenever he skips meals. Bilirubin is 2.8, direct 0.3, with normal hemoglobin and enzymes. What is the diagnosis?", lvl:3, opts:["Rotor syndrome", "Hemolytic anemia", "Viral hepatitis", "Gilbert syndrome"], a:3, r:"Mildly reduced conjugation shows with fasting. (Sec. VI)", w:["Direct would be high.", "Hemoglobin is normal.", "Enzymes would be high.", ""]},
    {q:"A child with sickle cell disease has Hb 6.5, bilirubin 4.2 and direct 0.4. What urine finding is expected?", lvl:3, opts:["Strong bilirubin", "Cola color from bilirubin", "No bilirubin", "Biliverdin crystals"], a:2, r:"Unconjugated bilirubin is bound to albumin. (Sec. VI)", w:["This is conjugated.", "This is conjugated.", "", "This is not a finding."]},
    {q:"A 30-year-old ate street food in a flooded area. He has fever, nausea, dark urine, ALT 2,100 and ALP 160. Which test comes next?", lvl:3, opts:["Hepatitis A IgM", "ERCP", "AMA test", "Reticulocyte count"], a:0, r:"The hepatocellular pattern calls for viral serology. (Sec. VIII)", w:["", "This is for dilated ducts.", "This is for cholestasis.", "This is for hemolysis."]},
    {q:"A 63-year-old has painless jaundice, pale stools and a palpable nontender gallbladder. Ultrasound shows dilated ducts and no stones. What is most likely?", lvl:4, opts:["Hepatitis B", "Pancreatic cancer", "Gallstone in the duct", "Gilbert syndrome"], a:1, r:"A tumor at the pancreatic head blocks the bile duct slowly. (Sec. IX)", w:["Ducts would be normal.", "", "This is painful.", "This is indirect."]},
    {q:"A woman has colicky RUQ pain, dark urine, bilirubin 7 (direct 5.5) and ALP 480. What is the likely cause?", lvl:3, opts:["Hemolysis", "Rifampin use", "Stone in the bile duct", "Acetaminophen toxicity"], a:2, r:"This is choledocholithiasis. (Sec. VI)", w:["Direct would be low.", "Direct would be low.", "", "ALT would be very high."]},
    {q:"A patient with acute hepatitis has ALT falling from 3,000 to 400, but PT rises from 14 to 38 seconds and the patient is drowsy. What does this mean?", lvl:4, opts:["Liver failure", "Recovery", "Bile duct stone", "Laboratory error"], a:0, r:"Few hepatocytes remain to release ALT. PT gives the prognosis. (Sec. VIII)", w:["", "PT would improve.", "PT would not rise so fast.", "The signs agree."]},
    {q:"Three weeks after a stone was removed, bilirubin is still 4 with a high direct fraction, but the dipstick shows none and ALP is normal. Why?", lvl:4, opts:["New stone", "Delta bilirubin", "Hemolysis", "Carotene"], a:1, r:"It is bound to albumin and clears slowly. (Sec. V)", w:["ALP and urine would be positive.", "", "Direct would be low.", "Bilirubin would be normal."]},
    {q:"A thin 17-year-old with anorexia nervosa has yellow palms and nasolabial folds. Sclerae are white. What is the best plan?", lvl:3, opts:["Liver biopsy", "Urgent ERCP", "Antiviral drugs", "Review diet"], a:3, r:"This is carotenoderma. (Sec. III)", w:["There is no liver disease.", "There is no obstruction.", "There is no hepatitis.", ""]},
    {q:"A 70-year-old diabetic with cholecystitis has fever, jaundice and BP 85/50. Which step is first?", lvl:3, opts:["Elective cholecystectomy", "Liver biopsy", "Fluids and antibiotics", "Discharge with advice"], a:2, r:"Surgery follows once the patient is stable. (Sec. X)", w:["Stabilize first.", "This is not indicated.", "", "This is septic shock."]},
    {q:"A 49-year-old woman has 6 months of itching and fatigue. ALP is 700, ALT 60, ducts are normal and AMA is positive. What follows in the algorithm?", lvl:4, opts:["Repeat ultrasound monthly", "Liver biopsy", "Cholecystectomy", "Blood transfusion"], a:1, r:"Primary biliary cholangitis is suspected. (Sec. IX)", w:["This delays diagnosis.", "", "The gallbladder is not the cause.", "There is no anemia."]},
    {q:"A returning worker from Palawan has chills every 2 days, Hb 8, bilirubin 4 with direct 0.5. What test gives the diagnosis?", lvl:4, opts:["Malaria blood smear", "Hepatitis B antigen", "MRCP", "Ceruloplasmin"], a:0, r:"Parasites destroy red cells and cause pre-hepatic jaundice. (Sec. VII)", w:["", "The pattern is hemolysis.", "There is no obstruction.", "Enzymes are not mentioned as high."]},
    {q:"A runner has AST of 320 and ALT of 45 after a marathon, with normal bilirubin. What is the likely source?", lvl:3, opts:["Hepatocytes", "Bile ducts", "Red marrow", "Skeletal muscle"], a:3, r:"AST is found in many organs. (Sec. VIII)", w:["ALT would also be high.", "ALP would be high.", "This does not fit.", ""]}
  ]},
  {key:"prof", label:"Professor-style (Unit Test pattern)", items:[
    {q:"Which set describes pre-hepatic jaundice?", lvl:3, opts:["Clear urine, brown stool", "Dark urine, pale stool", "Dark urine, green skin", "Clear urine, pale stool"], a:0, r:"Pattern: read urine and stool together. (Sec. V)", w:["", "This is obstruction.", "This is long cholestasis.", "Stool pigment is present in hemolysis."]},
    {q:"Total bilirubin is 5 and direct is 4. The direct percent is:", lvl:2, opts:["20%", "15%", "1%", "80%"], a:3, r:"Pattern: calculation. 4 ÷ 5 = 80%, so it is conjugated. (Sec. V)", w:["This is the indirect part.", "This is the cut-off.", "This is the difference.", ""]},
    {q:"All cause unconjugated hyperbilirubinemia EXCEPT:", lvl:3, opts:["Crigler-Najjar", "Cholangiocarcinoma", "Large hematoma", "Probenecid"], a:1, r:"Pattern: negative stem. A blocked duct gives the conjugated type. (Sec. VI)", w:["It is unconjugated.", "", "It is unconjugated.", "It is unconjugated."]},
    {q:"Gilbert is to indirect as Dubin-Johnson is to:", lvl:3, opts:["Indirect", "Hemolysis", "Direct", "Carotene"], a:2, r:"Pattern: inherited disorders in two groups. (Sec. VI)", w:["This is Crigler-Najjar.", "Red cells are normal.", "", "It is not bilirubin."]},
    {q:"Arrange: (1) conjugation (2) heme oxygenase (3) gut bacteria (4) uptake.", lvl:2, opts:["1, 2, 3, 4", "2, 4, 1, 3", "2, 1, 4, 3", "4, 2, 1, 3"], a:1, r:"Pattern: order of a pathway. (Sec. IV)", w:["Heme must be broken first.", "", "Uptake comes before conjugation.", "Heme must be broken first."]},
    {q:"Which factor measured by PT does NOT need vitamin K?", lvl:3, opts:["Factor II", "Factor VII", "Factor V", "Factor X"], a:2, r:"Pattern: one outsider. This is useful to separate liver failure from vitamin K lack. (Sec. VIII)", w:["It needs vitamin K.", "It needs vitamin K.", "", "It needs vitamin K."]},
    {q:"After vitamin K injection the PT becomes normal in one day. The cause was:", lvl:3, opts:["Bile obstruction", "Severe cirrhosis", "Acute liver failure", "Hemophilia A"], a:0, r:"Pattern: response test. The liver works but lacked vitamin K. (Sec. VIII)", w:["", "PT would stay long.", "PT would stay long.", "PT is normal."]},
    {q:"Which statement is FALSE?", lvl:2, opts:["Quinacrine may color the skin", "Jaundice colors the skin uniformly", "Phenol may color the skin", "Carotenoderma stains the sclera"], a:3, r:"Pattern: find the false statement. The sclera is spared. (Sec. III)", w:["This is true.", "This is true.", "This is true.", ""]},
    {q:"A patient has ALP 5 times normal. Ultrasound shows normal ducts. This is:", lvl:3, opts:["Extrahepatic cholestasis", "Intrahepatic cholestasis", "Pre-hepatic jaundice", "Pure hepatocellular injury"], a:1, r:"Pattern: enzyme first, then duct size. (Sec. IX)", w:["Ducts would be dilated.", "", "ALP is normal.", "ALT would be higher."]},
    {q:"Which marker of cholestasis is LEAST specific?", lvl:2, opts:["GGT", "ALP", "5'-nucleotidase", "ALP with 5'-nucleotidase"], a:0, r:"Pattern: rank within a group. (Sec. VIII)", w:["", "It is more specific.", "It is more specific.", "Together they are more specific."]},
    {q:"Jaundice always means liver disease.", lvl:3, opts:["True, bilirubin is made only by the liver", "True, sclera color comes from ALT", "False, jaundice is never from the liver", "False, blood disease may cause it"], a:3, r:"Pattern: true or false with an absolute word. (Sec. I)", w:["It is made in the spleen too.", "It comes from bilirubin.", "It often is.", ""]}
  ]}
  ],
  match: [
    {id:"m10-mt1", title:"Cause to type of jaundice", left:"Cause", right:"Mechanism", pairs:[["Sickle cell disease", "Overproduction", "Pre-hepatic"], ["Rifampicin", "Impaired uptake", "Unconjugated"], ["Gilbert syndrome", "Impaired conjugation", "Unconjugated"], ["Rotor syndrome", "Isolated direct elevation", "Inherited"], ["Alcoholic hepatitis", "Hepatocellular injury", "Hepatic"], ["Choledocholithiasis", "Duct obstruction", "Post-hepatic"]]},
    {id:"m10-mt2", title:"Test to meaning", left:"Test", right:"Meaning", pairs:[["ALT", "Hepatocyte injury", "Liver specific"], ["ALP", "Cholestasis", "Do ultrasound"], ["PT", "Acute synthetic function", "Prognosis"], ["Albumin", "Chronic synthetic function", "Falls slowly"], ["Urine bilirubin", "Conjugated type", "Dipstick"], ["Ceruloplasmin", "Wilson's disease", "Under 40 years"], ["AMA", "Primary biliary cholangitis", "Ducts normal"]]},
    {id:"m10-mt3", title:"Finding to disease", left:"Finding", right:"Points to", pairs:[["Clear sclera, yellow palms", "Carotenoderma", "Diet"], ["Greenish skin", "Long cholestasis", "Biliverdin"], ["Pale stool", "Obstruction", "No stercobilin"], ["Spider angiomata", "Chronic liver disease", "Estrogen"], ["Weight loss, painless", "Malignancy", "Refer"]]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"MED20|m10", value:{title:"M10 · Approach to a Patient With Jaundice", tables:[
  {title:"Three types of jaundice", head:["Type", "Bilirubin", "Urine", "Stool", "Enzyme"], rows:[["**Pre-hepatic**", "Unconjugated", "Normal", "Normal", "Normal"], ["**Hepatic**", "Mixed", "Dark", "Variable", "ALT, AST"], ["**Post-hepatic**", "Conjugated", "Dark", "Pale", "ALP"]]},
  {title:"Direct fraction", head:["Direct", "Type", "Examples"], rows:[["**<15%**", "Unconjugated", "Hemolysis, Gilbert, rifampicin"], [">15%, isolated", "Conjugated", "Dubin-Johnson, Rotor"], [">15%, other tests high", "Conjugated", "Hepatitis, obstruction"]]},
  {title:"Yellow skin", head:["Cause", "Sclera"], rows:[["**Jaundice**", "Yellow"], ["**Carotenoderma**", "Clear"], ["Quinacrine, sunitinib, sorafenib", "Clear"]]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
