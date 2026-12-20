/* M7.3 part a: header, sections I-IV */
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PATHO20", after: "m7.2", module:
{
  id: "m7.3",
  short: "M7.3 · Neoplasia: Clinical Aspects",
  meta: "Module 7.3 · Dr. Lea Dizon · August 24, 2026",
  look: "vivid",
  sections: [
    {
      id: "m7.3-s1",
      title: "I. Clinical Manifestations: How a Tumour Announces Itself",
      blocks: [
        {t:"note", label:"Source note", text:"This module is built from the Module 7.3 trans of Dr. Lea Dizon, August 24, 2026. Its references are the notes from the discussion by Dr. Lea Dizon, Notes from Batch 2028, and Kumar, V., Abbas, A. K., and Aster, J. C. (`2021`), Robbins and Cotran Pathologic Basis of Disease, 10th edition, Elsevier, Chapter 7. The trans legend is mapped to pills throughout: the brain icon becomes {MK}, the notepad icon becomes {OT}, the book icon becomes {BK} and the star becomes {HL}."},
        {t:"prose", text:"A tumour hurts the patient in three broad ways: by **where it sits** (local effects), by **what it secretes** (hormonal effects), and by the **systemic wasting and remote syndromes** it sets off. This section opens the first two; cachexia and the paraneoplastic syndromes follow."},
        {t:"key", label:"The three routes to symptoms", items:[
          "**Local effects**, from the tumour pressing on, invading or obstructing the tissue next to it",
          "**Hormonal effects**, from a tumour of an endocrine organ secreting that organ's hormone in excess",
          "**Systemic effects**, meaning **cancer cachexia** and the **paraneoplastic syndromes**, which are not explained by the tumour's anatomic location at all"
        ]},
        {t:"note", label:"Terms defined", text:"An occult neoplasm is a cancer that has not yet been found, so its first clue may be a remote syndrome rather than a lump. Ectopic production means a hormone is made by a tissue that does not normally make it, in this case the tumour cells themselves."}
      ]
    },
    {
      id: "m7.3-s2",
      title: "II. Local and Hormonal Effects",
      blocks: [
        {t:"prose", text:"Location is a critical determinant of the clinical effects of tumors. A tiny tumour in a vital place can kill, while a large tumour in a roomy place can stay silent for months."},
        {t:"flow", title:"The local-effect cascade", nodes:[
          {t:"Impinge on vital tissues", sub:"The mass presses on the structure beside it"},
          {t:"Impair function", sub:"That structure stops working normally"},
          {t:"Death (necrosis) of tissues", sub:"Pressure and ischaemia kill the compressed tissue"},
          {t:"Infection", sub:"Dead tissue is a culture medium for bacteria"}
        ]},
        {t:"figure", slot:"m7.3-f1", label:"Figure No. 1", caption:"Pituitary adenoma, and the endocrine system whose hormones such a tumour can disturb.", describes:"A coronal view of the brain with a pituitary microadenoma on the undersurface, beside a whole-body diagram of the endocrine glands."},
        {t:"table", title:"Table · Location decides the clinical picture", head:["Example","Why location matters","Clinical consequence"], rows:[
          ["**Pituitary adenoma**","Even a **microadenoma**, measuring **≤ 1 cm**, sits inside the sella and impinges on the normal pituitary gland","It may **destroy the tissue, causing hypopituitarism**, so normal pituitary function is not fully expressed. **Regardless of the size**, the location alone produces clinical effects"],
          ["**Thyroid tumour**","The thyroid is an endocrine gland, so its effects are exerted **distant to its location**","Not only the gland is affected: **metabolism, weight and thermal regulation** change too"],
          ["**Colon cancer**","The normal bowel has a clear lumen; a new growth narrows it so stool will not pass easily","**Obstruction**, with abdominal pain. The tumour may also act as a **lead point for intussusception**, because peristalsis telescopes one segment into the distal portion, which again obstructs the colon"],
          ["**Cancer of the head of the pancreas**","The head lies in the **C-shaped curve of the duodenum**, beside the common bile duct","Even a small tumour impinges on the **common bile duct**, giving **jaundice with yellowish sclera or skin**, so it is usually diagnosed early. Location here is **life-saving**"],
          ["**Cancer of the tail of the pancreas**","No vital structure lies against the tail","It can **grow very fast with no manifestations**, and is far harder to diagnose"]
        ]},
        {t:"figure", slot:"m7.3-f2", label:"Figure No. 2", caption:"Colon cancer narrowing the lumen, and pancreatic cancer at the head of the pancreas with the jaundiced eye it causes.", describes:"A diagram of normal colon beside a cancerous polyp and an obstructing colonic mass, and a diagram of the pancreas, duodenum and biliary tree with a tumour at the pancreatic head."},
        {t:"note", label:"Terms defined", text:"A microadenoma is a pituitary adenoma 1 cm or less in diameter. Hypopituitarism is underproduction of the anterior pituitary hormones. Intussusception is the telescoping of one bowel segment into the next, which obstructs it and can strangle its blood supply."},
        {t:"key", label:"The paradox to remember {MK}", items:[
          "A **small tumour in a critical location** (pituitary, head of pancreas) declares itself early and can be caught early",
          "A **large tumour in a silent location** (tail of pancreas, ovary) grows unnoticed and presents late",
          "So the size of a tumour does not predict how sick the patient is; the location does"
        ]}
      ]
    },
    {
      id: "m7.3-s3",
      title: "III. Cancer Cachexia",
      blocks: [
        {t:"prose", text:"**Cancer cachexia** is a **highly debilitating disorder** of progressive wasting in a cancer patient. Its hallmark is that it is **unexplained by a decrease in food intake**: even if the patient eats normally, muscle mass and weight still fall."},
        {t:"figure", slot:"m7.3-f3", label:"Figure No. 3", caption:"Cancer cachexia: generalised loss of muscle bulk with prominent ribs, clavicles and temporal wasting.", describes:"Photograph of the chest and shoulders of a severely wasted patient, with visible rib contours and loss of pectoral and shoulder muscle."},
        {t:"key", label:"Defining features", items:[
          "Characterized by a **hypermetabolic state**, meaning resting energy expenditure is raised",
          "Loss of muscle mass, with or without loss of fat, which is the **cardinal symptom**",
          "**Unexplained by a decrease in food intake**"
        ]},
        {t:"table", title:"Table · Cancer cachexia at a glance", head:["Item","Detail"], rows:[
          ["Clinical manifestations","Extreme weight loss, fatigue, muscle atrophy, anemia, anorexia and edema"],
          ["How common","**50% of cancer patients** may manifest it, specifically those with advanced GI, pancreatic and lung cancers"],
          ["Contribution to death","**30% of cases** would lead to cancer death"],
          ["Why it kills","Mortality is due to atrophy of the diaphragm or the respiratory muscles, so the patient cannot ventilate"],
          ["Exact mechanism","**Unknown**, but associated with cytokines, specifically **TNF-alpha, IL-1 and IL-6**"]
        ]},
        {t:"figure", slot:"m7.3-f4", label:"Figure No. 4", caption:"Tumour-derived cytokines acting on brain, liver, muscle and fat to produce cachexia.", describes:"A flow diagram from a tumour releasing TNF, IL-6 and IL-1 to anorexia in the brain, acute phase protein production in the liver, muscle wasting, and fat depletion with lipolysis in white and brown adipose tissue."},
        {t:"flow", title:"How the cytokines waste the muscle", nodes:[
          {t:"Tumour releases TNF-alpha, IL-1, IL-6", sub:"Systemic inflammation"},
          {t:"Imbalance of anabolic and catabolic processes", sub:"The balance tips towards breakdown"},
          {t:"Catabolism favoured", sub:"Muscle and protein breakdown, that is proteolysis"},
          {t:"Decrease in muscle strength", sub:"The patient experiences fatigue"}
        ]},
        {t:"table", title:"Table · Targets of cachexia beyond muscle", head:["Target","What happens"], rows:[
          ["**Muscle**","The **main target organ** and the **cardinal feature**, giving muscle wasting"],
          ["**Fat (adipocytes)**","**Increased lipolysis** and increased lipid mobilization, driven by a **lipid mobilizing factor** present in the **serum and urine** of patients with cancer"],
          ["**Brown adipose tissue (BAT)**","**Increased lipolysis** and an **increase in thermogenesis**, which burns energy as heat"]
        ]},
        {t:"note", label:"Why treatment disappoints", text:"Because the exact cause is still unknown, therapies that target these cytokines have been found **not effective in reversing cachexia** in a cancer patient. Nutritional support alone does not reverse it either, since the problem is catabolic drive rather than intake."},
        {t:"note", label:"Terms defined", text:"Cachexia is involuntary weight loss with muscle wasting. Proteolysis is the breakdown of protein. Lipolysis is the breakdown of stored triglyceride. Thermogenesis is heat production, and brown adipose tissue is specialised fat whose job is to burn fuel for heat rather than store it."}
      ]
    },
    {
      id: "m7.3-s4",
      title: "IV. Paraneoplastic Syndromes: The Overview",
      blocks: [
        {t:"prose", text:"A **paraneoplastic syndrome** is a set of signs and symptoms NOT readily explained by the anatomic distribution of the tumor, nor by the hormones the tissue of origin normally makes. They occur in **around 10% of cancer patients**."},
        {t:"key", label:"Why they matter {MK}", items:[
          "They may be the earliest manifestation of an occult neoplasm, so recognising one can find a hidden cancer",
          "They may cause significant problems and be lethal, contributing to the mortality of cancer patients",
          "They **may mimic metastatic disease and confound treatment**, so a patient can be wrongly judged incurable"
        ]},
        {t:"prose", text:"Most are **endocrinopathies**: regardless of where the tumour sits, it manifests through **hormone production**. The hormones involved are indigenous to the tissue from which the tumour arises, or are produced **ectopically** by tumour cells that would never normally make them."},
        {t:"figure", slot:"m7.3-f5", label:"Figure No. 5", caption:"Paraneoplastic endocrine syndromes: hypercalcaemia of malignancy, SIADH, ectopic Cushing syndrome, ectopic acromegaly and hypoglycaemia.", describes:"A multi-panel diagram showing tumour cells secreting PTH or PTHrP with bone resorption, ADH with free water reabsorption, POMC and CRH with cortisol, GHRH and GH with IGF-1, and insulin or IGF-2 causing hypoglycaemia."},
        {t:"figure", slot:"m7.3-t1", label:"Table No. 1", caption:"Robbins classification of the paraneoplastic syndromes, with the major underlying cancer and causal mechanism for each.", describes:"A long reference table grouped into endocrinopathies, nerve and muscle syndromes, dermatologic disorders, osseous and articular changes, vascular and haematologic changes, and others."},
        {t:"table", title:"Table · The six groups of paraneoplastic syndromes {BK}", fromFig:"m7.3-t1", head:["Group","Representative syndromes"], rows:[
          ["**Endocrinopathies**","**Cushing syndrome**, syndrome of inappropriate antidiuretic hormone (SIADH) secretion, **hypercalcemia**, **hypoglycemia**, **polycythemia**"],
          ["**Nerve and muscle syndromes**","**Myasthenia**, and disorders of the central and peripheral nervous systems"],
          ["**Dermatologic disorders**","**Acanthosis nigricans**, **dermatomyositis**"],
          ["**Osseous, articular and soft tissue changes**","**Hypertrophic osteoarthropathy** and **clubbing of the fingers**"],
          ["**Vascular and hematologic changes**","Venous thrombosis (Trousseau phenomenon), disseminated intravascular coagulation, nonbacterial thrombotic endocarditis, **red cell aplasia**"],
          ["**Others**","**Nephrotic syndrome**, from tumour antigens and immune complexes"]
        ]}
      ]
    },
    {
      id: "m7.3-s5",
      title: "V. Endocrinopathies",
      blocks: [
        {t:"prose", text:"In endocrinopathies the tumour **elaborates hormones ectopically**. These hormones do **not** come from the endocrine glands but from the **tumour cells themselves**, and they **mimic an endocrine problem**. {OT}"},
        {t:"key", label:"Cushing syndrome {MK}", items:[
          "The **most common** of the paraneoplastic endocrinopathies",
          "The **major form of underlying cancer** is small cell carcinoma of the lungs",
          "The tumour increases secretion of **pro-opiomelanocortin (POMC)** and **corticotropin**",
          "In ordinary pituitary Cushing disease the culprit is the pituitary gland, and **corticotropin is the only one increased**",
          "If the labs show that both POMC and corticotropin are increased, think of a **paraneoplastic syndrome**",
          "So the question to answer is whether the problem is truly in the pituitary, or comes from an underlying tumour {OT}"
        ]},
        {t:"table", title:"Table · Pituitary Cushing against paraneoplastic Cushing", head:["Feature","Pituitary (Cushing disease)","Paraneoplastic (ectopic ACTH)"], rows:[
          ["Source","The **pituitary gland** itself","**Tumour cells**, classically **small cell carcinoma of the lung**"],
          ["POMC","Not raised","**Raised**"],
          ["Corticotropin","**Raised**, and it is the only one","**Raised**"],
          ["The clue","Corticotropin alone is up","**Both POMC and corticotropin are up**"]
        ]},
        {t:"prose", text:"**Hypercalcemia** {HL} is the other endocrinopathy worth knowing in detail. It is more common to have elevated calcium levels in cancer patients than in patients with hyperparathyroidism."},
        {t:"flow", title:"How a tumour raises the serum calcium", nodes:[
          {t:"Tumour secretes PTHRP", sub:"Parathyroid hormone-related protein"},
          {t:"Partial structural homology to PTH", sub:"It is shaped enough like PTH to fit the receptor"},
          {t:"PTHRP mimics the effects of PTH on cells", sub:"Increased bone resorption, increased uptake in the kidneys"},
          {t:"Calcium levels rise", sub:"Hypercalcaemia of malignancy"}
        ]},
        {t:"key", label:"Squamous cell carcinoma of the lungs", items:[
          "One of the most notorious lung cancers associated with hypercalcemia",
          "Even normal keratinocytes can secrete minute amounts of PTHRP",
          "**Keratinocytes** are squamous epithelial cells that normally produce small amounts of PTHRP",
          "In squamous cell carcinoma the malignant squamous cells produce excessive amounts of PTHRP, leading to hypercalcemia"
        ]},
        {t:"note", label:"Terms defined", text:"Pro-opiomelanocortin (POMC) is the precursor protein from which ACTH is cleaved. Corticotropin is ACTH, the pituitary hormone that drives cortisol release. PTHRP is parathyroid hormone-related protein, a tumour product that acts on the PTH receptor. Bone resorption is the dissolution of bone by osteoclasts, which releases calcium into the blood."},
        {t:"ai", title:"See AI explanation: why ectopic hormones happen at all", items:[
          {t:"p", text:"The trans tells you that tumour cells make hormones they should not. The step-by-step reason below is added by Claude to explain the mechanism; the facts about which tumour makes which hormone are from the trans."},
          {t:"h", text:"Derepression of a silenced gene"},
          {t:"p", text:"Every cell carries the gene for POMC or for PTHRP, but in most tissues those genes are kept switched off by chromatin packaging and transcriptional repressors. Malignant transformation scrambles that control: widespread hypomethylation and loss of repressor function let genes that belong to other lineages be transcribed. The cell has not learned a new trick, it has simply lost the lock on an old one."},
          {t:"h", text:"Why small cell carcinoma above all"},
          {t:"p", text:"Small cell carcinoma arises from neuroendocrine precursors, cells whose normal programme already includes peptide hormone synthesis and secretory granules. The machinery for processing POMC into ACTH is therefore already present, so derepression of the gene produces finished, active hormone rather than an inert fragment."},
          {t:"h", text:"Why the syndrome is unregulated"},
          {t:"p", text:"Normal ACTH release is held in check by cortisol feeding back on the pituitary. Tumour cells have no such feedback receptor circuit in place, so cortisol rises without ever switching the source off. That is why ectopic Cushing syndrome tends to be severe and fast, and why dexamethasone fails to suppress it."}
        ]}
      ]
    },
    {
      id: "m7.3-s6",
      title: "VI. Nerve and Muscle (Neuromuscular) Syndromes",
      blocks: [
        {t:"prose", text:"The neuromuscular paraneoplastic syndromes share their mechanism with the dermatologic disorders: both are **immunologic in nature**."},
        {t:"key", label:"The immune mechanism", items:[
          "The **tumour cells elaborate antigens** that resemble antigens on normal nerve or muscle",
          "Those antigens may be attacked by normal cells through an immunologic process",
          "Normally it is **T-cell induced**, and sometimes due to the presence of antibodies",
          "The nerve or muscle is therefore damaged as a bystander, not by tumour cells growing in it"
        ]},
        {t:"table", title:"Table · Nerve and muscle syndromes {BK}", fromFig:"m7.3-t1", head:["Syndrome","Underlying cancer"], rows:[
          ["**Myasthenia**","**Bronchogenic carcinoma** and **thymic neoplasms**"],
          ["Disorders of the central and peripheral nervous systems","**Breast carcinoma**"]
        ]},
        {t:"note", label:"Terms defined", text:"Myasthenia means muscle weakness that worsens with use, here caused by antibodies interfering with neuromuscular transmission. A bronchogenic carcinoma is a cancer arising from the bronchial epithelium, that is a primary lung carcinoma."}
      ]
    },
    {
      id: "m7.3-s7",
      title: "VII. Dermatologic Disorders",
      blocks: [
        {t:"prose", text:"These skin changes are also **immunologic in nature**. Two matter for the exam: **acanthosis nigricans** and the sudden appearance of seborrhoeic keratoses."},
        {t:"figure", slot:"m7.3-f6", label:"Figure No. 6", caption:"Acanthosis nigricans in the axilla: dark, brown, velvety, thickened skin.", describes:"Photograph of an axilla with hyperpigmented, thickened, velvety skin folds."},
        {t:"key", label:"Acanthosis nigricans", items:[
          "**Main cause: immunologic in nature**",
          "The patient has **pigmented skin due to hyperkeratosis**, described as dark, brown, velvety and thickened skin",
          "Seeing it in a patient suspected of cancer means you **work up the GI tract**, because it may indicate an **underlying malignancy of the GI tract**",
          "This applies **specifically in patients over 40 years old**",
          "**Gastric carcinoma** can present with acanthosis nigricans"
        ]},
        {t:"figure", slot:"m7.3-f7", label:"Figure No. 7", caption:"The Leser-Trelat sign: the sudden eruption of multiple seborrhoeic keratoses over the back.", describes:"Photograph of a back covered by dozens of brown, stuck-on pigmented lesions of varying size."},
        {t:"key", label:"Seborrhoeic keratosis and the Leser-Trelat sign {HL}", items:[
          "The **brown pigmented lesions are called seborrhoeic keratosis**",
          "They are commonly seen in normal elderly individuals, but **do not usually appear suddenly**",
          "If there is a sudden or rapid appearance of multiple seborrheic keratoses {HL}, think of a **GI malignancy**",
          "This is called the **Leser-Trelat sign**, which **may accompany acanthosis nigricans**"
        ]},
        {t:"table", title:"Table · Dermatologic disorders {BK}", fromFig:"m7.3-t1", head:["Syndrome","Underlying cancer","Mechanism"], rows:[
          ["**Acanthosis nigricans**","**Gastric carcinoma**, lung carcinoma, uterine carcinoma","**Immunologic**, with secretion of epidermal growth factor"],
          ["**Dermatomyositis**","**Bronchogenic carcinoma** and **breast carcinoma**","**Immunologic**"]
        ]},
        {t:"note", label:"Terms defined", text:"Hyperkeratosis is thickening of the keratin layer of the epidermis. A seborrhoeic keratosis is a benign, sharply demarcated, stuck-on looking brown plaque common in old age. Dermatomyositis is inflammation of skin and muscle together, giving a heliotrope rash and proximal weakness."}
      ]
    },
    {
      id: "m7.3-s8",
      title: "VIII. Osseous, Articular and Soft Tissue Changes",
      blocks: [
        {t:"prose", text:"The entry to know here is **hypertrophic osteoarthropathy with clubbing of the fingers**, seen most often with lung cancer, **specifically bronchogenic carcinoma**. It is seen in 1 to 10% of patients with lung cancer, or more. {OT}"},
        {t:"key", label:"Characterized by the following", items:[
          "**Periosteal new bone formation** of the distal ends of long bones, metatarsals, metacarpals and proximal phalanges",
          "**Arthritis of the adjacent joints**",
          "**Clubbing of the digits**, whose cause is **unknown**"
        ]},
        {t:"note", label:"Terms defined", text:"The periosteum is the fibrous membrane covering bone; periosteal new bone formation lays down a new layer of bone under it, which is painful. Clubbing is the bulbous swelling of the fingertips with loss of the normal nail-fold angle."}
      ]
    },
    {
      id: "m7.3-s9",
      title: "IX. Vascular and Hematologic Changes",
      blocks: [
        {t:"prose", text:"Cancer makes the blood clot. Three named entities follow from that, and all three are favourites in exams."},
        {t:"table", title:"Table · The three vascular and haematologic syndromes {MK}", head:["Entity","Also known as","Classic cancer","Mechanism"], rows:[
          ["**Venous thrombosis**","**Trousseau phenomenon**, or **migratory thrombophlebitis**","Deep-seated malignancies such as **pancreatic carcinoma**","Tumour products such as **mucins** activate the clotting or coagulation system"],
          ["**Disseminated intravascular coagulation (DIC)**","None","**Acute promyelocytic leukemia** and **prostatic adenocarcinoma**","Tumour products that activate clotting; it may complicate a diversity of clinical disorders"],
          ["**Nonbacterial thrombotic endocarditis (NBTE)**","Marantic endocarditis","**Advanced-stage cancers, particularly mucin-secreting adenocarcinomas**","**Hypercoagulability**, with sterile vegetations forming on the valves"]
        ]},
        {t:"key", label:"Nonbacterial thrombotic endocarditis in detail", items:[
          "These are regions or growths located on the heart valves",
          "The difference from infective endocarditis is that they are **nonbacterial, so they are sterile**",
          "They form in patients with **advanced-stage cancers**, particularly **mucin-secreting adenocarcinomas**",
          "**Bland, small, nonbacterial fibrinous vegetations** sometimes form on the cardiac valve leaflets, more often on the left-sided valves {OT}",
          "The vegetations are potential sources of emboli that can further complicate the disease course {OT}"
        ]},
        {t:"note", label:"Terms defined", text:"Migratory thrombophlebitis means clots that appear in one superficial vein, settle, then appear in another. A vegetation is a mass of fibrin and platelets sitting on a valve leaflet. Bland means free of inflammatory cells and organisms. An embolus is detached material carried by the blood to lodge in a distant vessel."}
      ]
    },
    {
      id: "m7.3-s10",
      title: "X. Grading and Staging: The Two Questions",
      blocks: [
        {t:"prose", text:"Once a cancer is diagnosed, two separate questions are asked of it. **Grading** asks how abnormal the cells look. **Staging** asks how far the cancer has travelled."},
        {t:"checks", label:"Mnemonic", title:"Doc Lea's tip for telling them apart {HL}", tone:"accent", style:"letters", items:[
          {t:"G · GRADING = DIFFERENTIATION", sub:"How closely the tumour cells resemble their normal parent cells, judged down the microscope"},
          {t:"S · STAGING = SPREAD OF TUMOR", sub:"How far the tumour has extended, judged by surgery and imaging"}
        ]},
        {t:"table", title:"Table · Grading against staging", head:["Feature","Grading","Staging"], rows:[
          ["What it measures","**Degree of differentiation** of a tumour","**Extent of cancer spread**"],
          ["How it is determined","**Microscopically**","**Determined by surgery or imaging**"],
          ["What it depends on","**Cytologic appearance**, **number of mitoses** and **architectural features**","**Tumor size**, **nodal status** and **metastases**"],
          ["Clinical usefulness","Useful, but less so","**More useful clinically** {HL}"],
          ["The system used","Grade I to IV, or well, moderately and poorly differentiated","The American Joint Committee on Cancer (AJCC) Staging, which classifies on the **TNM system** {HL}"]
        ]},
        {t:"note", label:"Terms defined", text:"Differentiation is how far a tumour cell has gone towards resembling the mature cell it came from. A mitosis is a cell caught in division; counting them estimates how fast the tumour grows. Architectural features means the pattern the cells form, such as glands, nests or solid sheets."}
      ]
    },
    {
      id: "m7.3-s11",
      title: "XI. Tumor Grading",
      blocks: [
        {t:"prose", text:"Grading is read off the slide. The specimen used in the lecture is a **uterine mass** whose cancer **originates from the glands**, so well-differentiated tumour still forms recognisable glands."},
        {t:"figure", slot:"m7.3-f8", label:"Figure No. 8", caption:"Differentiated endometrioid adenocarcinoma, FIGO Grade I, II and III from left to right.", describes:"Three histology panels: the first with distinct back-to-back glands, the second with glands partly replaced by solid areas, the third almost entirely solid sheets of cells."},
        {t:"table", title:"Table · Reading the three panels", head:["Panel","Grade","Why"], rows:[
          ["**Picture A**","**Well differentiated**","Due to the **visible presence of individual glands**, so the tumour still builds the structure its parent tissue builds"],
          ["**Picture B**","**Moderately differentiated**","An intermediate picture, with glands still present but the solid component increasing"],
          ["**Picture C**","**Poorly differentiated**","**Composed of solid sheets**, with the glandular architecture lost"]
        ]},
        {t:"key", label:"The rule {HL}", items:[
          "The higher the grade, the more poorly differentiated the tumour is",
          "A high-grade tumour therefore looks less like its parent tissue and generally behaves more aggressively",
          "Grade is assigned from **cytologic appearance**, the number of mitoses and the **architectural features**"
        ]},
        {t:"note", label:"Terms defined", text:"Endometrioid adenocarcinoma is a cancer of the endometrial glands. FIGO is the International Federation of Gynecology and Obstetrics, whose grading system is used for these tumours. A solid sheet is a mass of cells with no gland or duct formation at all."}
      ]
    },
    {
      id: "m7.3-s12",
      title: "XII. Tumor Staging: T, N and M",
      blocks: [
        {t:"prose", text:"The major staging system currently in use is the AJCC Staging, composed of TNM. Each letter is scored separately, then the three scores are combined into one overall stage."},
        {t:"table", title:"Table · What each letter means", head:["Letter","Stands for","What it measures"], rows:[
          ["**T**","**Tumor size**","The **primary lesion**"],
          ["**N**","**Nodal status**","The **regional lymph nodes**"],
          ["**M**","**Metastases**","Spread to distant organs"]
        ]},
        {t:"figure", slot:"m7.3-f9", label:"Figure No. 9", caption:"AJCC T categories for renal tumours, from a small confined tumour at T1 to extensive local extension at T4.", describes:"A grid of kidney diagrams, each showing a tumour of increasing size and local extension with its T category labelled."},
        {t:"key", label:"Tumor size (T)", items:[
          "T refers to the size of the tumor",
          "In the renal tumour staging shown, T1 is a tumour of 4 cm or less, while **T4 is larger**",
          "As T increases, the size increases, except in colon cancer {HL}",
          "Unlike most cancers where T refers to size, in colon cancer T only increases if the invasion is deeper, that is the depth of tumour invasion through the layers of the bowel wall"
        ]},
        {t:"figure", slot:"m7.3-f10", label:"Figure No. 10", caption:"Nodal status and the AJCC prognostic stage groups for renal carcinoma. {OT}", describes:"Diagrams of regional lymph node involvement beside a table defining the N and M criteria and combining T, N and M into stage groups I to IV."},
        {t:"key", label:"Nodal status (N)", items:[
          "**N refers to the lymph node involvement**",
          "It **assesses the presence of regional metastasis**",
          "Metastasis in this case indicates the presence of tumors in the lymph nodes",
          "The more lymph nodes affected, the higher the stage {HL}"
        ]},
        {t:"key", label:"Metastases (M)", items:[
          "**M refers to the metastases**",
          "**M0 if there is no distant metastasis**",
          "Example: if you have lung cancer and you see that tumour in the **liver**, then there is **distant metastasis** already",
          "The AJCC staging system tallies the individual scores of the T, N and M categories to assign an overall stage group, **Stages I to IV**",
          "Once distant metastasis is present, the patient is automatically classified as having Stage IV cancer, which carries a **poorer prognosis**"
        ]},
        {t:"note", label:"The single most testable line {HL}", text:"Between grade and stage, STAGE is more clinically relevant, because it predicts survival and dictates treatment better than how the cells look."},
        {t:"note", label:"Terms defined", text:"Regional lymph nodes are the first nodes draining the organ in question. A distant metastasis is a deposit in an organ beyond that regional drainage. A stage group is the single Roman numeral, I to IV, that summarises the T, N and M scores together."}
      ]
    },
    {
      id: "m7.3-s13",
      title: "XIII. Laboratory Diagnosis: The Menu and the Specimen",
      blocks: [
        {t:"prose", text:"Six approaches are used to reach a cancer diagnosis in the laboratory. The rest of this module walks through each."},
        {t:"key", label:"The six approaches", items:[
          "**Histologic and cytologic methods**",
          "**Immunohistochemistry**",
          "**Flow cytometry**",
          "**Tumor markers**",
          "**Digital pathology**",
          "**Molecular genetics and cytogenetics**"
        ]},
        {t:"prose", text:"Before any of them, two preconditions must be met: the pathologist must know the **clinical data**, and the **specimen must be good enough to judge**."},
        {t:"table", title:"Table · Why clinical data is invaluable for accurate pathologic diagnosis", head:["Situation","What the slide looks like","What happens without the clinical history"], rows:[
          ["**Radiation changes**","Post-radiated tissue varies in size and has hyperchromatic nuclei, so cells look **anaplastic and darkly staining**","It would be called malignant automatically. Knowing the patient is post-radiation shows it is a **normal reaction to the treatment**"],
          ["**Healing fracture**","A biopsy of a healed fracture **looks like osteosarcoma**, a malignant bone cancer, although a healing fracture is **benign**","The pathologist will mistakenly report this tissue as cancerous"]
        ]},
        {t:"note", label:"The rule", text:"It is important to note pertinent clinical data in the histopathology request. The pathologist reads the slide, but the diagnosis is made from the slide plus the story."},
        {t:"key", label:"The specimen itself {HL}", items:[
          "Lab evaluation of a lesion is only as good as the specimen made available for examination",
          "The specimen **must be adequate, representative and properly preserved** {HL}",
          "**Adequate and representative**: if you have a **10 cm tumour** and you take only **0.5 cm**, that piece will not represent the tumour",
          "**Properly preserved**: 10% Neutral Buffered Formalin (NBF) is the commonly used preservative in the laboratory",
          "The appropriate ratio of tissue to preservative is usually 1:10 or 1:20"
        ]},
        {t:"note", label:"Terms defined", text:"Hyperchromatic means the nucleus stains unusually dark, from excess DNA. Anaplastic means a complete lack of differentiation, the hallmark of malignancy. Neutral buffered formalin is formaldehyde solution buffered to a neutral pH so it fixes tissue without distorting it."}
      ]
    },
    {
      id: "m7.3-s14",
      title: "XIV. Biopsy",
      blocks: [
        {t:"prose", text:"**Select the appropriate site for biopsy.** A biopsy taken from the necrotic centre of a tumour, or from the normal rim beside it, can be non-diagnostic however skilled the pathologist."},
        {t:"figure", slot:"m7.3-f11", label:"Figure No. 11", caption:"Examples of biopsy: bone marrow biopsy, excisional biopsy, needle biopsy and sentinel node biopsy.", describes:"Four illustrated panels showing a needle entering the iliac crest, a skin lesion being excised whole, a core needle passing through a lesion, and a dye-guided sentinel node being removed."},
        {t:"table", title:"Table · The kinds of biopsy", head:["Type","What is taken","Typical use"], rows:[
          ["**Bone marrow biopsy**","A core of marrow from the iliac crest","Used when **suspecting leukemia**"],
          ["**Excisional biopsy**","**They remove the mass as a whole**","A lesion small enough to take out entirely"],
          ["**Incisional biopsy**","They take only a part of the mass","A large or fixed mass that cannot be removed whole"],
          ["**Core needle biopsy**","A needle passes through the area and only the tissue along the path of the needle is obtained","**Breast lesions**. It is **less invasive** and usually done as an outpatient procedure"],
          ["**Sentinel node biopsy**","The first node draining the tumour","**Commonly done in breast cancer**"]
        ]},
        {t:"checks", label:"Mnemonic", title:"Excision against incision, in Doc Lea's words", tone:"accent", style:"letters", items:[
          {t:"E · Excision", sub:"If buong tumor, excision. The whole mass comes out"},
          {t:"I · Incision", sub:"If kumurot lang, incision. Only a pinch of the mass comes out"}
        ]},
        {t:"prose", text:"**Frozen section permits histologic evaluation within minutes.** It is the one histology technique that gives an answer while the patient is still on the table."},
        {t:"flow", title:"Routine processing against frozen section", nodes:[
          {t:"Routine: specimen submitted", sub:"Processed, grossed, fixed in formalin, preserved in paraffin"},
          {t:"Routine: result in days", sub:"The patient has long left the operating room"},
          {t:"Frozen: tissue submitted", sub:"Processed within minutes while the patient is still in the OR"},
          {t:"Frozen: surgeon acts now", sub:"The operation changes according to the answer"}
        ]},
        {t:"table", title:"Table · What frozen section is for", head:["Use","How the surgeon acts on it"], rows:[
          ["**Diagnosing benign or malignant breast tumours**, the main utility","If the frozen section shows malignancy, the surgeon may proceed with Modified Radical Mastectomy (MRM)"],
          ["**Sentinel lymph node biopsy**","If the sentinel node is positive, they may proceed with harvesting the axillary nodes"],
          ["**Evaluating surgical margins**","As in skin lesions where margins are important, particularly in plastic surgery. If there is still tumour at the margin, the surgeon can remove an additional margin"]
        ]},
        {t:"figure", slot:"m7.3-f12", label:"Figure No. 12", caption:"Squamous cell carcinoma, with a keratin pearl circled.", describes:"An H and E section of skin showing nests of malignant squamous cells invading the dermis, with a whorled concentric mass of keratin circled in yellow."},
        {t:"key", label:"Reading Figure 12 {OT}", items:[
          "**Malignant tumour**",
          "**Epithelial in origin**",
          "**Presence of keratin pearls**, which is the main indicator, marked by the yellow circle",
          "What is the differentiation of this tumour? Well-differentiated, because the tumour still makes keratin as normal squamous epithelium does",
          "Doc: what you would see in histopath is the **totality of tissue**, usually stained with **H&E**, as in this case"
        ]},
        {t:"note", label:"Terms defined", text:"Grossing is the naked-eye examination and cutting up of a specimen before processing. Paraffin embedding sets fixed tissue in wax so thin sections can be cut. A keratin pearl is a concentric whorl of keratin made by well-differentiated squamous carcinoma cells. A modified radical mastectomy removes the breast and the axillary nodes while sparing the pectoralis major."}
      ]
    },
    {
      id: "m7.3-s15",
      title: "XV. Needle Aspiration",
      blocks: [
        {t:"prose", text:"**Needle aspiration** takes cells and fluid with a small-bore needle for cytologic evaluation. It is a cytology technique, not a histology technique, and that difference sets both its advantages and its limits."},
        {t:"figure", slot:"m7.3-f13", label:"Figure No. 13", caption:"Ultrasound-guided fine needle aspiration of a thyroid nodule.", describes:"A diagram of the neck with an ultrasound probe over the thyroid and a fine needle entering a nodule to withdraw a small sample of cells and fluid."},
        {t:"key", label:"Where it is used", items:[
          "Commonly used in the breast, thyroid, salivary glands and lymph nodes",
          "All four are superficial organs a needle can reach without an operation"
        ]},
        {t:"table", title:"Table · Advantages of needle aspiration {OT}", head:["Advantage","Why it follows"], rows:[
          ["Less invasive and more rapidly performed than needle biopsies","A fine needle takes cells rather than a core of tissue, so **it obviates surgery**"],
          ["**Usually performed in an outpatient setting**","No theatre and no anaesthetic are needed"],
          ["**Fast and relatively simple procedure**","The sample is smeared onto a slide at once"],
          ["**Minimally invasive**","Only a needle puncture, so there is no wound to close"],
          ["**Faster healing or recovery**","There is no incision to heal"],
          ["**Provides rapid results**","The cytology slide can be stained and read immediately"]
        ]},
        {t:"figure", slot:"m7.3-f14", label:"Figure No. 14", caption:"Needle aspiration smear of thyroid, showing nuclear grooving, vacuolar pseudo-inclusions and nuclear clearing.", describes:"A cytology smear of a cluster of thyroid follicular cells with annotations pointing to grooved nuclei, intranuclear pseudo-inclusions, clear nuclei and the architectural border."},
        {t:"key", label:"The limitation that matters {MK}", items:[
          "In needle aspiration you usually see individual cells, and sometimes clusters of cells",
          "Because it is a **cytologic examination, it also has limitations**",
          "You cannot determine whether the tumour is invasive from a needle aspiration specimen",
          "In a biopsy specimen you can see the entirety of the tumour, including whether it has broken through the basement membrane"
        ]},
        {t:"note", label:"Terms defined", text:"Cytology is the study of individual cells; histology is the study of tissue with its architecture preserved. Invasion means tumour cells have crossed the basement membrane into the underlying stroma, which is what separates carcinoma in situ from invasive carcinoma and is why architecture must be visible to judge it."}
      ]
    },
    {
      id: "m7.3-s16",
      title: "XVI. Cytologic Smears",
      blocks: [
        {t:"prose", text:"A **cytologic smear** collects tumour cells shed into fluids or easily accessible areas. It relies on exfoliation: malignant cells adhere poorly to one another and fall off into whatever fluid bathes them."},
        {t:"key", label:"Where smears are taken", items:[
          "**Cervix**, where the **Pap smear** is used for **cervical cancer screening**",
          "**Urine**",
          "**Cerebrospinal fluid (CSF)**",
          "**Pleural effusion**",
          "**Bronchial wash**"
        ]},
        {t:"figure", slot:"m7.3-f15", label:"Figure No. 15", caption:"Cytology of cervical smears: A, normal cells; B, malignant cells.", describes:"Two cytology panels, the upper with large pale polygonal squamous cells with small regular nuclei, the lower with crowded cells of varying size having large dark nuclei."},
        {t:"key", label:"Reading Figure 15", items:[
          "**A: normal cells; B: malignant cells**",
          "In the malignant panel you see pleomorphic cells, with hyperchromatic nuclei of varying sizes and shapes",
          "Pleomorphism and hyperchromasia are the two cytologic features that make the call, since architecture cannot be judged on a smear"
        ]},
        {t:"note", label:"Terms defined", text:"Exfoliate means to shed from a surface. Pleomorphism is variation in the size and shape of cells and their nuclei. A bronchial wash is saline instilled into an airway at bronchoscopy and then aspirated back with the cells it has loosened."}
      ]
    },
    {
      id: "m7.3-s17",
      title: "XVII. Immunohistochemistry (IHC)",
      blocks: [
        {t:"prose", text:"Immunohistochemistry utilizes Ab (antibody) to facilitate the identification of cell products or markers. In ordinary histopathology the most commonly used stain is **H&E**; in IHC the reagent is an **antibody** instead."},
        {t:"figure", slot:"m7.3-f16", label:"Figure No. 16", caption:"The principle of immunohistochemistry: primary antibody, secondary antibody, enzyme and coloured product.", describes:"A schematic of fixed cell tissue bearing an antigen, a primary antibody binding it, a secondary antibody carrying peroxidase or alkaline phosphatase, and substrate being converted into a coloured product."},
        {t:"flow", title:"How the brown colour is produced {OT}", nodes:[
          {t:"Fixed cell tissue", sub:"Paraffin-embedded, formalin-fixed tissue carrying the antigen"},
          {t:"Primary antibody binds", sub:"It recognises the specific cell product or marker"},
          {t:"Secondary antibody coupled to an enzyme", sub:"Enzymes such as peroxidase or alkaline phosphatase"},
          {t:"Substrate converted to coloured product", sub:"A coloured reaction, usually brown, means immunohistochemistry is positive"}
        ]},
        {t:"table", title:"Table · The three uses of IHC", head:["Use","What the problem is","Antibodies used"], rows:[
          ["**Categorization of undifferentiated malignant tumors**","Impossible to distinguish using H&E due to limited differentiation. Undifferentiated tumours **appear as solid sheets**, so the **cell of origin cannot be identified** on H&E alone","Antibody to **intermediate filaments** for solid tumours, **cytokeratin (CK)** for epithelial, **desmin** for muscle"],
          ["Determination of site of origin of metastatic tumors","The tumour of origin is unknown despite clinical and radiologic features","**PSA** for prostate, **thyroglobulin** for thyroid"],
          ["Detection of molecules with prognostic or therapeutic significance","Treatment depends on which receptors the tumour carries","**Estrogen and progesterone** and **HER2** for breast cancer, **ALK** for lung cancer"]
        ]},
        {t:"figure", slot:"m7.3-f17", label:"Figure No. 17", caption:"A positive immunohistochemistry result: tumour cell membranes stained brown against a blue counterstained background.", describes:"A microscopic field in which clusters of tumour cells show crisp brown membrane staining while the surrounding small lymphocytes remain blue."},
        {t:"key", label:"Interpreting the colour {HL}", items:[
          "Unlike the pink and blue hues you see in H&E, in immunohistochemistry it is usually brown",
          "If it is BROWN, it is usually positive. If it is BLUE, it is usually negative {HL}",
          "Example: you have a carcinoma; it is epithelial in origin, and IHC is positive if there is brown color",
          "Utilizing different IHCs will be helpful in differentiating the origin of the tumor",
          "**Cytokeratin (CK)**, which is epithelial in origin, will yield a negative result on tumors of muscle origin or lymphoid origin"
        ]},
        {t:"note", label:"The caveat {OT}", text:"You must interpret it with caution because immunohistochemistry may also stain the other cells in the tissue. It may stain normal lymphocytes, so you **always compare it to your H&E slide** and **compare it with the cells of interest**, which are the neoplastic or tumour cells. Ask whether those tumour cells are lighting up with the stain you used; if yes, you may interpret it accordingly."},
        {t:"figure", slot:"m7.3-f18", label:"Figure No. 18", caption:"Three undifferentiated malignant tumours that look alike on H&E but are separated by IHC.", describes:"Three microscopic panels of solid sheets of cells, pink, pale pink and purple from left to right, indistinguishable by architecture."},
        {t:"table", title:"Table · Categorising the three undifferentiated tumours in Figure 18", head:["Panel","Cytokeratin","CD markers","What it means"], rows:[
          ["**Leftmost**","**CK+**","**CD-**","The only one **brown in colour** with CK, so it is **epithelial** in origin"],
          ["**Middle**","**CK-**","**CD-**","Not epithelial and not lymphoid on these two stains"],
          ["**Rightmost**","**CK-**","**CD+**","Positive for **clusters of differentiation**, so it is **lymphoid**"]
        ]},
        {t:"key", label:"Determining the site of origin of a metastasis", items:[
          "Sometimes you cannot tell the tumour's cell of origin despite doing a workup on the patient, such as **CT scan, MRI and thorough history taking**",
          "Example: a **metastatic thyroid tumour in the brain** whose origin is unclear. Request IHC, and if it appears brown for thyroglobulin, then it is from the thyroid",
          "Even if a tumour is small, it can still metastasize",
          "Example: a tumour found **in the bone** that does not look like a usual bone tumour. If it is positive for PSA, the tumour is actually from the prostate"
        ]},
        {t:"key", label:"Detecting molecules with prognostic or therapeutic importance", items:[
          "Commonly used for **breast cancer**, where the breast cancer panel is requested: **estrogen, progesterone, HER2**",
          "If results are positive or negative, it would dictate the treatment for the patient",
          "Example: if the patient is positive for estrogen and progesterone, oral medications can be given"
        ]},
        {t:"note", label:"Terms defined", text:"An antibody is a protein that binds one specific antigen. Peroxidase is the enzyme most often linked to the secondary antibody, converting a colourless substrate into brown pigment. Cytokeratin is the intermediate filament of epithelial cells; desmin is that of muscle. A cluster of differentiation (CD) number names a surface molecule used to identify a leucocyte subset."}
      ]
    },
    {
      id: "m7.3-s18",
      title: "XVIII. Flow Cytometry",
      blocks: [
        {t:"prose", text:"Flow cytometry enables rapid and quantitative measurement of cell characteristics. Cells in suspension are pushed single file past a laser, and what they scatter and emit is recorded one cell at a time."},
        {t:"figure", slot:"m7.3-f19", label:"Figure No. 19", caption:"The flow cytometer: sheath fluid, hydrodynamic focusing, laser light source and the two detectors.", describes:"A schematic of a nozzle where sheath fluid focuses a stained cell suspension into single file past a laser, with forward and side scattered light detected in line and fluorescence detected at right angles."},
        {t:"key", label:"What it measures", items:[
          "Multiple Ag (antigen) assessed simultaneously on individual cells using combinations of specific Ab linked to fluorescent dyes",
          "The light source also gives the characteristics of the cells, the cell size and the cell complexity {OT}",
          "**Cellular Ag by liquid tumors** is its home ground"
        ]},
        {t:"table", title:"Table · Flow cytometry against immunohistochemistry {OT}", head:["Feature","Immunohistochemistry","Flow cytometry"], rows:[
          ["Antigens per run","**Only one specific antigen**, which is your stain","**Multiple antigens at the same time**"],
          ["What the antibody carries","**Coupled to an enzyme such as peroxidase**","**Coupled to fluorescent dyes**"],
          ["The specimen","A tissue section on a slide","A **cell suspension**"],
          ["Architecture","Preserved, so invasion can be judged","Lost, since the cells are in suspension"]
        ]},
        {t:"key", label:"Which tumours, and which tube {HL}", items:[
          "**B-cell and T-cell lymphomas and leukemias** {HL}",
          "**Myeloid neoplasms** {HL}",
          "For flow cytometry, think of blood-forming tumors: lymphomas and leukemias, or myeloid neoplasms {HL}",
          "Samples for flow cytometry are collected in the purple top (EDTA) tubes, or bone marrow specimens"
        ]},
        {t:"figure", slot:"m7.3-f20", label:"Figure No. 20", caption:"Simplified flow cytometry output comparing a normal marrow with AML, where the blast population expands from 1.5% to 28%.", describes:"Two dot plots of side scatter against CD45, with coloured clusters for lymphocytes, lymphoid blasts, myeloid cells, myeloid blasts and monocytes, the blast gate enlarging in the AML plot."},
        {t:"note", label:"Reading the output {OT}", text:"In your haemanalyzer you may be able to see or interpret which of these cells may be present with your blast. This is just a simplified example; usually it is complicated, and you have **different gating methods** for flow cytometry. **No need to interpret, just familiarize yourself.**"},
        {t:"note", label:"Terms defined", text:"An antigen is any molecule an antibody can bind. A fluorescent dye absorbs light at one wavelength and emits it at another, which is what the detector reads. Gating is the act of drawing a boundary around one cluster on the plot so that only those cells are analysed. A blast is an immature precursor cell, whose excess defines acute leukaemia."}
      ]
    },
    {
      id: "m7.3-s19",
      title: "XIX. Tumor Markers",
      blocks: [
        {t:"prose", text:"Tumor markers are proteins (CHONs) released by tumors into the serum. They are blood tests, and their great weakness is that normal cells make them too."},
        {t:"table", title:"Table · What tumour markers are and are not for {MK}", head:["Role","Verdict"], rows:[
          ["**Contributing to cancer diagnosis**","Yes, they **may contribute**, but with limited sensitivity and specificity as screening tests"],
          ["**Monitoring tumor response to therapy**","**Yes**, this is a main use"],
          ["**Detecting tumor recurrence**","**Yes**, this is the other main use"],
          ["**Screening the general population**","**No.** This is the classic exam trap: markers are **not** primarily screening tests"]
        ]},
        {t:"prose", text:"Example: the patient presents with **colon carcinoma** and you have already **resected the involved intestine**. You may request tumour markers **before and after the procedure**. After surgery you would expect a **decrease in tumour markers**. But what if it is still high? Then maybe there is still cancer or a tumour, and you may do other imaging studies. {OT}"},
        {t:"figure", slot:"m7.3-t2", label:"Table No. 2", caption:"Robbins Table 7.12, selected tumour markers grouped into hormones, oncofetal antigens, lineage-specific proteins, mucins and glycoproteins, and cell-free DNA markers.", describes:"A reference table pairing each marker with the tumour types it is associated with."},
        {t:"table", title:"Table · Selected tumour markers {BK}", fromFig:"m7.3-t2", head:["Group","Marker","Tumor types"], rows:[
          ["## Hormones"],
          ["Hormones","**Human chorionic gonadotropin**","**Trophoblastic tumors** and **nonseminomatous testicular tumors**"],
          ["Hormones","**Calcitonin**","**Medullary carcinoma of thyroid**"],
          ["Hormones","**Catecholamine and metabolites**","**Pheochromocytoma** and related tumors"],
          ["Hormones","**Ectopic hormones**","See the paraneoplastic syndromes table"],
          ["## Oncofetal antigens"],
          ["Oncofetal","**Alpha-fetoprotein**","**Liver cell cancer** and **nonseminomatous germ cell tumors of testis**"],
          ["Oncofetal","**Carcinoembryonic antigen**","Carcinomas of the **colon, pancreas, lung, stomach and heart**"],
          ["## Lineage-specific proteins"],
          ["Lineage","**Immunoglobulins**","**Multiple myeloma** and other gammopathies"],
          ["Lineage","**Prostate-specific antigen** and prostate-specific membrane antigen","**Prostate cancer**"],
          ["## Mucins and other glycoproteins"],
          ["Mucins","**CA-125**","**Ovarian cancer**"],
          ["Mucins","**CA-19-9**","**Colon cancer** and **pancreatic cancer**"],
          ["Mucins","**CA-15-3**","**Breast cancer**"],
          ["## Cell-free DNA markers"],
          ["Cell-free DNA","EGFR mutants in serum","**Lung cancer**"],
          ["Cell-free DNA","TP53, APC and RAS mutants in stool and serum","**Colon cancer**"],
          ["Cell-free DNA","TP53 and RAS mutants in stool and serum","**Pancreatic cancer**"],
          ["Cell-free DNA","TP53 mutants in urine","**Bladder cancer**"]
        ]},
        {t:"table", title:"Table · The four markers Doc Lea starred {HL}", head:["Marker","Cancer","The teaching point"], rows:[
          ["**Prostate Specific Antigen (PSA)** {HL}","**Prostate cancer**","Limited sensitivity and specificity, so it is not a good screening tool. When increased, with a **usual cut-off above 4 mg/ml**, you may work up the patient. It is **not specific**, because PSA also rises in **benign conditions like BPH and prostatitis**"],
          ["**Alpha-fetoprotein (AFP)** and **Carcinoembryonic antigen (CA)** {HL}","Liver and germ cell tumours, and GI carcinomas","They can be seen on tumours but are also secreted by normal cells, which may be confusing when used as screening tools. They can be utilized when there is tumour recurrence. In **colon carcinoma**, CA is high before surgery and should be low after tumour removal if removal was successful"],
          ["**Human Chorionic Gonadotropin (hCG)** {HL}","Molar pregnancy and trophoblastic tumours","In molar pregnancy the pregnancy test is positive but the patient is not pregnant; they only have a **hydatidiform mole**. The hCG level is monitored once they evacuate the molar pregnancy. If hCG is persistently high despite removal, something is wrong, which may indicate remaining molar tissues or potential malignancy"],
          ["**CA-125** {HL}","**Ovarian carcinoma**","The marker to name for ovarian cancer"]
        ]},
        {t:"note", label:"Terms defined", text:"Sensitivity is the proportion of people with the disease the test calls positive; specificity is the proportion without it the test calls negative. An oncofetal antigen is a protein normally made by the fetus, re-expressed by a tumour. BPH is benign prostatic hyperplasia. A hydatidiform mole is an abnormal placental proliferation with no viable fetus."}
      ]
    },
    {
      id: "m7.3-s20",
      title: "XX. Digital Pathology",
      blocks: [
        {t:"prose", text:"Digital pathology is a shift from diagnosis at the microscope to diagnosis based on computer analysis of digital images."},
        {t:"figure", slot:"m7.3-f21", label:"Figure No. 21", caption:"Digital pathology: digitization of glass slides, storage, and clinical use by remote pathologists.", describes:"Three linked panels showing a glass slide being scanned, the image file stored and converted to DICOM, and a pathologist viewing it on a monitor for remote clinical use."},
        {t:"key", label:"How it works", items:[
          "**Scanned slides become electronic archives**",
          "There is an actual slide from histopathology, and **a machine scans the whole slide**",
          "Scanned slides can be accessed on a website or wherever they are stored",
          "It allows zooming in on whatever part of the slide you would like to evaluate"
        ]},
        {t:"key", label:"AI image analysis algorithm", items:[
          "**Predicting the site of PD neoplasms**, meaning poorly differentiated tumours whose origin is unclear",
          "**Grading of prostate cancer**",
          "Assessing **transplant rejection**",
          "Assessing **fibrosis in liver biopsy**"
        ]},
        {t:"table", title:"Table · Benefit and problem {OT}", head:["Side","Detail"], rows:[
          ["Benefit","**Helps unload the pathologist from the workload**, since slides are scanned by a microscope and a program and converted electronically"],
          ["Problem encountered","Needs a lot of memory or a great storage system, because whole-slide images are very large files"]
        ]},
        {t:"note", label:"Terms defined", text:"A whole-slide image is a single very large digital file covering an entire glass slide at high magnification. DICOM is the standard file format used for medical images. PD neoplasm means poorly differentiated neoplasm."}
      ]
    },
    {
      id: "m7.3-s21",
      title: "XXI. Molecular Genetics and Cytogenetics: Diagnosis",
      blocks: [
        {t:"prose", text:"Molecular diagnostics are used across six jobs: diagnosis, prognosis, minimal residual disease, hereditary predisposition, therapy and drug resistance. This section covers the first, which has four techniques."},
        {t:"key", label:"The four diagnostic techniques", items:[
          "**PCR-based evaluation**, which distinguishes **monoclonal from polyclonal**",
          "**Cytogenetic analysis or FISH**, which detects **translocations**",
          "**DNA microarrays**, also called **tilling arrays**",
          "**SNP arrays or chips**"
        ]},
        {t:"figure", slot:"m7.3-f22", label:"Figure No. 22", caption:"PCR: the components and the three steps of one cycle, denaturing, annealing and extension.", describes:"A diagram of PCR components, DNA sample, primers, nucleotides, Taq polymerase and buffer, beside the three temperature steps of a cycle and a thermal cycler."},
        {t:"prose", text:"PCR involves the use of a thermal cycler, wherein the sample is subjected to various temperatures that may denature, anneal and extend the DNA. Because every lymphocyte clone rearranges its antigen receptor gene differently, PCR can tell a **monoclonal** proliferation, which is neoplastic, from a **polyclonal** one, which is reactive."},
        {t:"figure", slot:"m7.3-f23", label:"Figure No. 23", caption:"Fluorescence in situ hybridization: fluorescent DNA segments bind to a known DNA sequence to localise genes and detect abnormalities.", describes:"An illustrated explanation of FISH showing labelled probes binding target sequences on chromosomes to localise sequences and detect mutations."},
        {t:"key", label:"Cytogenetic analysis or FISH", items:[
          "**Cytogenetic analysis of FISH detects translocations**",
          "In FISH we use different probes, and these probes may fluoresce",
          "It **can check for translocation or gene fusion**"
        ]},
        {t:"figure", slot:"m7.3-f24", label:"Figure No. 24", caption:"Outcomes of FISH, including trisomy, a deletion, an abnormal signal pattern and the ETV6-RUNX1 fusion.", describes:"Four fluorescence panels of interphase nuclei and metaphase chromosomes with red and green probe signals in normal, extra-copy, deleted and fused arrangements."},
        {t:"figure", slot:"m7.3-f25", label:"Figure No. 25", caption:"DNA microarray workflow: RNA isolated from normal and cancer cells, reverse transcribed to labelled cDNA, hybridised to the array and scanned.", describes:"A flow diagram comparing normal and cancer cell samples through RNA isolation, reverse transcription with green and red fluorescent probes, hybridisation to oligonucleotide spots, and a scanned array of coloured spots."},
        {t:"key", label:"DNA microarrays or tilling arrays", items:[
          "In DNA microarrays, you map the entire genome into the following microarrays",
          "Normal and cancer samples are labelled with **green and red fluorescent probes** and hybridised together, so each spot's colour shows which sample expressed that gene",
          "**Not common in the Philippines** {OT}"
        ]},
        {t:"figure", slot:"m7.3-f26", label:"Figure No. 26", caption:"SNP array workflow: genomic DNA extraction, library preparation, labelling, hybridisation to a microarray chip and interpretation.", describes:"A flow diagram from DNA extraction through library preparation and labelling to hybridisation on a microarray chip, ending in a results panel and an interpretation plot."},
        {t:"key", label:"SNP arrays or chips", items:[
          "In SNP, you only map the copy number variations {OT}",
          "It has gene chips that you can use for genome-wide studies",
          "It **can assess multiple genes at once**"
        ]},
        {t:"table", title:"Table · Microarray against SNP array", head:["Feature","DNA microarray","SNP array"], rows:[
          ["What is mapped","The **entire genome**","Only the **copy number variations**"],
          ["Typical question","Which genes are expressed, and how much","How many copies of each region are present"],
          ["Availability","**Not common in the Philippines**","Used for genome-wide studies, assessing multiple genes at once"]
        ]},
        {t:"note", label:"Terms defined", text:"Monoclonal means all the cells descend from one parent cell, which is the signature of neoplasia; polyclonal means many independent clones, which is the signature of a reactive process. A probe is a labelled piece of DNA that binds its complementary sequence. A translocation is the exchange of material between two chromosomes. A single nucleotide polymorphism (SNP) is a one-base variant common in the population. Copy number variation is a gain or loss of whole stretches of DNA."}
      ]
    },
    {
      id: "m7.3-s22",
      title: "XXII. Prognosis and Minimal Residual Disease",
      blocks: [
        {t:"prose", text:"Molecular diagnostics and cytogenetics can be used in assessing the prognosis of a patient. {OT} **Genetic alterations allow stratification of patients** into risk groups that are treated differently."},
        {t:"table", title:"Table · Prognostic genetic alterations", head:["Alteration","Tumour"], rows:[
          ["**NMYC amplification** and **chromosome 1p deletion**","**Neuroblastoma**"],
          ["**Loss of 1p and 19q**","**Oligodendroglioma**"]
        ]},
        {t:"key", label:"Minimal residual disease (MRD)", items:[
          "Detected by **PCR-based amplification of nucleic acid sequences**",
          "Example: **BCR-ABL for residual leukemia cells in AML**",
          "The point is that a patient can look in remission by morphology while PCR still finds the clone"
        ]},
        {t:"note", label:"Terms defined", text:"Amplification means a gene is present in many extra copies. Stratification is sorting patients into risk groups. Minimal residual disease is the small number of cancer cells left after treatment, below the limit of detection by microscopy."}
      ]
    },
    {
      id: "m7.3-s23",
      title: "XXIII. Hereditary Predisposition",
      blocks: [
        {t:"prose", text:"Molecular diagnostics and cytogenetics can also be used in assessing the hereditary predisposition of a patient. Germline mutations in tumor suppressor genes = increased risk of developing cancer."},
        {t:"key", label:"The examples given", items:[
          "**BRCA1 and 2**",
          "**RET proto-oncogene**"
        ]},
        {t:"table", title:"Table · What you do when you find a germline mutation", head:["Action","Example"], rows:[
          ["**Aggressive screening**","Earlier and more frequent imaging than the general population receives"],
          ["**Prophylactic surgery**","**Angelina Jolie**, who **found out she has a BRCA1 mutation** and underwent a prophylactic mastectomy to decrease the risk of developing cancer. Patients with FAP mutation undergo prophylactic colectomy to prevent colon cancer {OT}"],
          ["**Genetic counseling**","Advising the patient and the family about the risk, the options and the implications for relatives"]
        ]},
        {t:"note", label:"Terms defined", text:"A germline mutation is carried in every cell including the gametes, so it is heritable. Prophylactic surgery removes a healthy organ to prevent a cancer that is very likely to arise in it. FAP is familial adenomatous polyposis, in which hundreds of colonic adenomas appear and colon cancer is near-certain without colectomy."}
      ]
    },
    {
      id: "m7.3-s24",
      title: "XXIV. Therapy and Drug Resistance",
      blocks: [
        {t:"prose", text:"Molecular diagnostics and cytogenetics can also be used in assessing therapy. **Nowadays therapy is often personalized**, so you assess for a specific cell target depending on the patient. If the patient has that target, you may give oncoprotein-directed drugs."},
        {t:"table", title:"Table · Targetable lesions and their cancers {MK}", head:["Genetic lesion","Cancer"], rows:[
          ["**PML-RARA fusion gene**","**Acute promyelocytic leukemia (APML)**"],
          ["**BCR-ABL fusion gene**","**Chronic myeloid leukemia (CML)** and **acute myeloid leukemia (AML)**"],
          ["**ALK rearrangements**","**Lung** cancer"],
          ["**BRAF mutation**","**Melanoma**"]
        ]},
        {t:"prose", text:"**Drug resistance is followed with liquid biopsies**, which assess circulating tumor cells or cell-free DNA shed from dying tumor cells into the blood (ctDNA). A blood draw therefore samples the tumour without touching it."},
        {t:"key", label:"What a liquid biopsy gives you", items:[
          "**Driver mutations become targetable oncoproteins**: when you detect driver mutations, those are your targets",
          "It **allows personalized medicine for the patient**, because there are specific drugs that can target those specific driver mutations {OT}",
          "It catches the **early emergence of new genetic variants**",
          "So you can be more proactive in catching this new genetic variant, and then decide the management and treatment based on the results {OT}"
        ]},
        {t:"note", label:"Terms defined", text:"A fusion gene is formed when a translocation joins parts of two genes into one, producing a hybrid protein. An oncoprotein is the abnormal protein a cancer gene makes. A driver mutation is one that actually causes and sustains the cancer, as opposed to a passenger mutation that is merely carried along. Cell-free DNA (ctDNA) is tumour DNA floating free in plasma after tumour cells die."}
      ]
    },
    {
      id: "m7.3-s25",
      title: "XXV. Molecular Profiling",
      blocks: [
        {t:"prose", text:"Molecular profiling asks what the whole tumour is doing at once, rather than testing one gene at a time. **In molecular profiling, you may** do any of the following."},
        {t:"table", title:"Table · The six -omes of molecular profiling", head:["What you do","The layer it reads"], rows:[
          ["**Sequence the entire genome**","The DNA itself"],
          ["**Assess epigenetic modifications genome-wide**","The **epigenome**"],
          ["Quantify all RNAs expressed in a cell population","The **transcriptome**"],
          ["**Measure CHONs**, that is proteins","The **proteome**"],
          ["Take a snapshot of all the cell's metabolites","The **metabolome**"],
          ["Provide a snapshot of all the genetic alterations in a particular tumour","The **Circos plot**"]
        ]},
        {t:"key", label:"DNA over RNA sequencing", items:[
          "**DNA > RNA sequencing**: we do DNA sequencing more than RNA sequencing",
          "**Because DNA is more stable than RNA**",
          "**RNA sequencing is done for research purposes**"
        ]},
        {t:"figure", slot:"m7.3-f27", label:"Figure No. 27", caption:"A Circos plot showing the genetic alterations in a single lung cancer in a male patient.", describes:"A circular ideogram of all chromosomes with point mutations plotted as an outer scatter ring and structural rearrangements drawn as arcs across the centre."},
        {t:"note", label:"Doc's instruction", text:"We won't be delving into the Circos plot; just take note of its use, which is to give a snapshot of all the genetic alterations in a particular tumour."},
        {t:"key", label:"Where profiling is taking oncology", items:[
          "Targeted sequencing is used routinely to detect any mutation that might be present in as few as 5% of tumour cells",
          "Therapeutically actionable genetic lesions lead to personalized treatment",
          "There is a **paradigm shift**: **molecular targets > histopathologic diagnosis**",
          "It is more important to identify molecular targets than the actual histopathologic diagnosis of the patient"
        ]},
        {t:"figure", slot:"m7.3-f28", label:"Figure No. 28", caption:"The paradigm shift: classifying cancer by therapeutic target rather than by cell of origin and morphology.", describes:"A diagram with anatomy down one axis, lung, breast, prostate, colon and brain, feeding into genetic analysis that sorts tumours into those with mutations in individual genes such as EGFR, PI3K, HER2, BRAF and RAS, leading to targeted therapies, or a hypermutated phenotype leading to checkpoint blockade."},
        {t:"note", label:"Terms defined", text:"Epigenetic modification is a chemical change to DNA or histones that alters gene expression without changing the sequence. Actionable means there is a drug that acts on that lesion. Checkpoint blockade releases the brakes on T cells, and is used where a hypermutated tumour presents many abnormal proteins to the immune system."}
      ]
    },
    {
      id: "m7.3-s26",
      title: "XXVI. BRAF Mutations, and Why Morphology Still Matters",
      blocks: [
        {t:"prose", text:"BRAF mutations can be identified in various tumors. The lesson of this section is the counterweight to the paradigm shift: the same mutation does not mean the same disease."},
        {t:"key", label:"Tumours carrying BRAF mutations", items:[
          "**Melanoma**",
          "**Papillary thyroid carcinoma (PTC)**",
          "**Colon adenocarcinoma**",
          "**Langerhans cell histiocytosis**",
          "**Hairy cell leukemia**"
        ]},
        {t:"figure", slot:"m7.3-f29", label:"Figure No. 29", caption:"Diverse tumour types sharing an activating mutation in the serine/threonine kinase BRAF.", describes:"Five histology panels, melanoma, papillary thyroid carcinoma, hairy cell leukaemia, colon adenocarcinoma and Langerhans cell histiocytosis, arranged around a central box showing BRAF V600E mutation and a BRAF inhibitor acting on it."},
        {t:"key", label:"The caveat {MK}", items:[
          "Despite having this mutation, histologic appearance is still important",
          "If you give a BRAF inhibitor, it will not be effective among all of these cancers",
          "The example given is **colon adenocarcinoma as compared to melanoma**: the same inhibitor that works in melanoma disappoints in colon cancer",
          "The endpoint is that even if we progress to molecular nowadays, it is still important to assess and consider the histologic or morphologic characteristics of your tumours"
        ]},
        {t:"note", label:"Terms defined", text:"BRAF is a serine/threonine kinase in the RAS-MAPK pathway; V600E is its commonest activating mutation. A BRAF inhibitor is a drug that blocks the mutant kinase. Langerhans cell histiocytosis is a clonal proliferation of Langerhans cells. Hairy cell leukaemia is a B-cell leukaemia named for the fine cytoplasmic projections of its cells."}
      ]
    },
    {
      id: "m7.3-s27",
      title: "XXVII. The Post-Lecture Quiz, Worked Through",
      blocks: [
        {t:"prose", text:"These are the ten questions Doc Lea put at the end of the lecture, with her own answers and the reasoning behind each."},
        {t:"case", label:"Question", prompt:"1. What is the most common paraneoplastic syndrome? (a) Acanthosis nigricans (b) Hypercalcemia (c) Disseminated intravascular coagulation (d) Trousseau phenomenon", text:"**Answer: (b) Hypercalcemia.** Acanthosis nigricans is **seen in gastric carcinoma** and the Trousseau phenomenon is **usually seen in pancreatic carcinoma**, but hypercalcaemia, driven by PTHRP, is the commonest of the paraneoplastic syndromes."},
        {t:"figure", slot:"m7.3-q2", label:"Question 2 image", caption:"Identify the laboratory diagnostic method used.", describes:"A microscopic field of tumour cells with crisp brown membrane staining on a blue counterstained background."},
        {t:"case", label:"Question", prompt:"2. Identify the lab diagnostic method used, from the image above.", text:"**Answer: Immunohistochemistry.** The giveaway is the **brown** reaction product on the cells of interest against a blue background, rather than the pink and blue of H&E."},
        {t:"case", label:"Question", prompt:"3. This pertains to the extent of cancer spread. (a) Staging (b) Grading", text:"**Answer: (a) Staging**, which is usually related to the prognosis of the patient. **Grading** is **related to differentiation**."},
        {t:"case", label:"Question", prompt:"4. Tumor markers are primarily used for screening of cancers. TRUE or FALSE?", text:"**Answer: False.** They are not usually used for screening, but to **monitor treatment response and recurrence**."},
        {t:"figure", slot:"m7.3-q5", label:"Question 5 image", caption:"Give an advantage of this procedure.", describes:"A diagram of ultrasound-guided fine needle aspiration of a thyroid nodule."},
        {t:"case", label:"Question", prompt:"5. Give an advantage of the procedure shown above.", text:"Answer: less invasive, outpatient basis, rapid procedure. The procedure is **fine needle aspiration biopsy (FNAB)**."},
        {t:"case", label:"Question", prompt:"6. Which has greater clinical value? (a) Staging (b) Grading", text:"**Answer: (a) Staging.** If the patient already has metastasis (M1), it would automatically be Stage 4, which changes both prognosis and treatment at a stroke."},
        {t:"case", label:"Question", prompt:"7. Which method utilizes the shedding of tumor cells into fluids? (a) Fine needle aspiration (b) Cytologic smears (c) Biopsy", text:"**Answer: (b) Cytologic smears.** The most prominent example is screening for cervical cancer with the Pap smear."},
        {t:"figure", slot:"m7.3-q8", label:"Question 8 image", caption:"Identify the lab diagnostic method used. (Probes with green and red dots.)", describes:"Two fluorescence panels of interphase nuclei with separate red and green probe signals in one and apposed signals in the other."},
        {t:"case", label:"Question", prompt:"8. Identify the lab diagnostic method used, from the image above.", text:"**Answer: FISH**, fluorescence in situ hybridization. The probes with green and red dots are the clue, and their apposition indicates a **translocation or gene fusion**."},
        {t:"case", label:"Question", prompt:"9. Which tumor marker is monitored in ovarian cancer? (a) Alpha-fetoprotein (b) CA-15-3 (c) Carcinoembryonic antigen (d) CA-125", text:"**Answer: (d) CA-125.** CA-15-3 belongs to **breast cancer**, carcinoembryonic antigen to **colon** and other GI carcinomas, and alpha-fetoprotein to liver cell cancer and germ cell tumours."},
        {t:"case", label:"Question", prompt:"10. Elevated Prostate-Specific Antigen is highly SPECIFIC for detecting prostatic cancer. TRUE or FALSE?", text:"**Answer: False.** It can be elevated in other conditions such as BPH and prostatitis, which is exactly why PSA is a poor screening test."}
      ]
    },
    {
      id: "m7.3-s28",
      title: "XXVIII. Final Review",
      blocks: [
        {t:"table", title:"Grid 1 · Every named syndrome and its classic cancer", head:["Syndrome","Classic cancer"], rows:[
          ["**Cushing syndrome**","**Small cell carcinoma of the lung**"],
          ["**Hypercalcemia**","**Squamous cell carcinoma of the lung**, through **PTHRP**"],
          ["**Acanthosis nigricans**","**Gastric carcinoma**, so work up the GI tract in a patient over 40"],
          ["**Leser-Trelat sign**","**GI malignancy**, from the sudden eruption of seborrhoeic keratoses"],
          ["**Hypertrophic osteoarthropathy and clubbing**","**Bronchogenic carcinoma**"],
          ["**Myasthenia**","**Bronchogenic carcinoma** and **thymic neoplasms**"],
          ["**Trousseau phenomenon**","**Pancreatic carcinoma**, through **mucins**"],
          ["**Disseminated intravascular coagulation**","**Acute promyelocytic leukemia** and **prostatic adenocarcinoma**"],
          ["**Nonbacterial thrombotic endocarditis**","**Mucin-secreting adenocarcinomas**, on the **left-sided valves**"]
        ]},
        {t:"table", title:"Grid 2 · Which laboratory method answers which question", head:["Question asked","Method"], rows:[
          ["Is this tissue benign or malignant, and what is its architecture?","**Biopsy** with H&E"],
          ["Is it malignant, and can the surgeon act now, while the patient is still in the OR?","**Frozen section**"],
          ["Is this superficial lump malignant, without an operation?","**Needle aspiration**"],
          ["Are malignant cells being shed into this fluid?","**Cytologic smear**"],
          ["What is this undifferentiated tumour, or where did this metastasis come from?","**Immunohistochemistry**"],
          ["What lineage is this leukaemia or lymphoma?","**Flow cytometry** on an **EDTA (purple top)** tube or marrow"],
          ["Has the tumour recurred after resection?","**Tumor markers**"],
          ["Is there a translocation or gene fusion?","**FISH**"],
          ["Is this lymphoid proliferation clonal?","**PCR**, monoclonal against polyclonal"],
          ["Is there residual leukaemia below the microscope's limit?","**PCR for minimal residual disease**"],
          ["Has a resistant clone emerged during treatment?","**Liquid biopsy** for **ctDNA**"]
        ]},
        {t:"table", title:"Grid 3 · Tumour markers to name on sight", head:["Marker","Cancer"], rows:[
          ["**PSA**","**Prostate**, though it also rises in **BPH and prostatitis**"],
          ["**CA-125**","**Ovarian**"],
          ["**CA-19-9**","**Colon and pancreatic**"],
          ["**CA-15-3**","**Breast**"],
          ["**Alpha-fetoprotein**","**Liver cell cancer** and **nonseminomatous germ cell tumours of the testis**"],
          ["**Carcinoembryonic antigen**","**Colon**, pancreas, lung and stomach"],
          ["**hCG**","**Trophoblastic tumours** and **nonseminomatous testicular tumours**"],
          ["**Calcitonin**","**Medullary carcinoma of the thyroid**"]
        ]},
        {t:"table", title:"Grid 4 · The lines most likely to be asked verbatim", head:["Statement","Why it is tested"], rows:[
          ["**Grading is differentiation; staging is spread**","Doc Lea gave this as her own tip"],
          ["**Stage is more clinically relevant than grade**","Starred in the trans and asked twice in the post-lecture quiz"],
          ["As T increases the size increases, except in colon cancer, where T reflects **depth of invasion**","The single exception to the T rule"],
          ["M1 means automatic Stage IV","Decides prognosis at a stroke"],
          ["Tumour markers are for monitoring and recurrence, not screening","Asked as a true or false item"],
          ["**Brown is positive, blue is negative** in IHC","The reading rule for every IHC image"],
          ["Flow cytometry is for liquid tumours, in an **EDTA purple top tube**","Starred three times in the trans"],
          ["Specimens must be adequate, representative and properly preserved, in **10% NBF at 1:10 or 1:20**","The only numbers in the laboratory section"],
          ["You cannot tell invasion from a needle aspiration","The cytology-against-histology distinction"]
        ]}
      ]
    }
  ],
  summary: [
    "A tumour hurts the patient by where it sits (local effects), by what it secretes (hormonal effects), and by systemic wasting and remote syndromes.",
    "Location is a critical determinant of the clinical effects of tumors, so size alone does not predict how sick the patient is.",
    "The local-effect cascade is impinge on vital tissues, impair function, death or necrosis of tissues, then infection.",
    "A pituitary microadenoma is 1 cm or less, yet it impinges on the normal gland and may destroy it, causing hypopituitarism.",
    "Regardless of the size, the location of a pituitary tumour alone produces clinical effects.",
    "A thyroid tumour affects metabolism, weight and thermal regulation, not just the gland, because hormones act distant to their source.",
    "Colon cancer narrows the lumen so stool will not pass, giving obstruction and abdominal pain.",
    "A colonic tumour may act as a lead point for intussusception, because peristalsis telescopes one segment into the distal portion.",
    "Cancer of the head of the pancreas impinges on the common bile duct and gives jaundice early, so location is life-saving.",
    "Cancer of the tail of the pancreas grows fast with no manifestations and is far harder to diagnose.",
    "Cancer cachexia is a highly debilitating disorder with a hypermetabolic state and loss of muscle mass with or without loss of fat.",
    "Loss of muscle mass is the cardinal symptom of cachexia, and it is unexplained by a decrease in food intake.",
    "Cachexia manifests as extreme weight loss, fatigue, muscle atrophy, anemia, anorexia and edema.",
    "Half of cancer patients may develop cachexia, specifically those with advanced GI, pancreatic and lung cancers.",
    "Thirty percent of cachexia cases lead to cancer death, from atrophy of the diaphragm or the respiratory muscles.",
    "The exact mechanism of cachexia is unknown but is associated with TNF-alpha, IL-1 and IL-6.",
    "Therapies targeting those cytokines are not effective in reversing cachexia.",
    "In cachexia the cytokines favour catabolism, giving proteolysis, decreased muscle strength and fatigue.",
    "Cachexia also causes increased lipolysis and lipid mobilization, driven by a lipid mobilizing factor in the serum and urine.",
    "Brown adipose tissue in cachexia shows increased lipolysis and increased thermogenesis.",
    "Paraneoplastic syndromes occur in around 10% of cancer patients.",
    "Paraneoplastic signs and symptoms are not readily explained by the anatomic distribution of the tumor.",
    "A paraneoplastic syndrome may be the earliest manifestation of an occult neoplasm.",
    "A paraneoplastic syndrome may be lethal, and may mimic metastatic disease and confound treatment.",
    "In endocrinopathies the tumour elaborates hormones ectopically, from the tumour cells rather than from endocrine glands.",
    "Cushing syndrome is the most common paraneoplastic endocrinopathy.",
    "The major underlying cancer in paraneoplastic Cushing syndrome is small cell carcinoma of the lung.",
    "In paraneoplastic Cushing syndrome both POMC and corticotropin are increased, whereas in pituitary Cushing only corticotropin is increased.",
    "Hypercalcemia is more common in cancer patients than in patients with hyperparathyroidism.",
    "Hypercalcaemia of malignancy is caused by parathyroid hormone-related protein, which has partial structural homology to PTH.",
    "PTHRP mimics PTH, giving increased bone resorption and increased uptake in the kidneys, so calcium rises.",
    "Squamous cell carcinoma of the lungs is one of the most notorious lung cancers associated with hypercalcemia.",
    "Normal keratinocytes secrete minute amounts of PTHRP, while malignant squamous cells produce excessive amounts.",
    "Nerve, muscle and dermatologic paraneoplastic syndromes are immunologic in nature, usually T-cell induced or sometimes antibody mediated.",
    "Myasthenia is associated with bronchogenic carcinoma and thymic neoplasms.",
    "Acanthosis nigricans is dark, brown, velvety, thickened skin due to hyperkeratosis.",
    "Acanthosis nigricans in a patient over 40 means working up the GI tract, because gastric carcinoma can present with it.",
    "Seborrhoeic keratoses are common in normal elderly individuals but do not usually appear suddenly.",
    "The sudden appearance of multiple seborrhoeic keratoses is the Leser-Trelat sign and suggests GI malignancy.",
    "Hypertrophic osteoarthropathy with clubbing is seen in 1 to 10% of lung cancer patients, specifically bronchogenic carcinoma.",
    "Hypertrophic osteoarthropathy means periosteal new bone formation at the distal long bones, metatarsals, metacarpals and proximal phalanges, with arthritis of adjacent joints.",
    "The cause of clubbing of the digits is unknown.",
    "Venous thrombosis in cancer is the Trousseau phenomenon, also called migratory thrombophlebitis.",
    "The Trousseau phenomenon is seen in deep-seated malignancies such as pancreatic carcinoma, where mucins activate the clotting system.",
    "Disseminated intravascular coagulation is most often seen in acute promyelocytic leukemia and prostatic adenocarcinoma.",
    "Nonbacterial thrombotic endocarditis is sterile growths on the heart valves in advanced-stage cancers, particularly mucin-secreting adenocarcinomas.",
    "Nonbacterial thrombotic vegetations are bland and fibrinous, more often on the left-sided valves, and are potential sources of emboli.",
    "Grading is the degree of differentiation of a tumour, and staging is the extent of cancer spread.",
    "Grading is judged microscopically on cytologic appearance, number of mitoses and architectural features.",
    "Staging is determined by surgery or imaging and is more useful clinically.",
    "The major staging system for solid cancers is the AJCC system, which classifies on the TNM system.",
    "In the endometrioid adenocarcinoma panels, visible individual glands mean well differentiated and solid sheets mean poorly differentiated.",
    "The higher the grade, the more poorly differentiated the tumour is.",
    "T is the size of the primary tumour, and in renal staging T1 is 4 cm or less.",
    "As T increases the size increases, except in colon cancer, where T increases only with the depth of invasion through the bowel wall.",
    "N is lymph node involvement, assessing regional metastasis, and the more nodes affected the higher the stage.",
    "M is metastases, and M0 means no distant metastasis.",
    "The AJCC system tallies T, N and M into an overall stage group, Stage I to IV.",
    "Once distant metastasis is present the patient is automatically Stage IV, with a poorer prognosis.",
    "Between grade and stage, stage is more clinically relevant.",
    "Clinical data is invaluable for accurate pathologic diagnosis, because radiation changes and healing fractures mimic malignancy.",
    "Post-radiation tissue varies in size and has hyperchromatic nuclei, so it would be called malignant automatically without the history.",
    "A biopsy of a healed fracture looks like osteosarcoma, so the pathologist may mistakenly report it as cancerous.",
    "Lab evaluation of a lesion is only as good as the specimen made available for examination.",
    "A specimen must be adequate, representative and properly preserved.",
    "The usual preservative is 10% Neutral Buffered Formalin, at a tissue-to-preservative ratio of 1:10 or 1:20.",
    "Excisional biopsy removes the mass as a whole, while incisional biopsy takes only a part of it.",
    "Core needle biopsy obtains only the tissue along the path of the needle and is used for breast lesions as an outpatient procedure.",
    "Bone marrow biopsy is used when suspecting leukemia, and sentinel node biopsy is commonly done in breast cancer.",
    "Frozen section permits histologic evaluation within minutes, while the patient is still in the OR.",
    "The main utility of frozen section is diagnosing benign or malignant breast tumours, after which the surgeon may proceed with modified radical mastectomy.",
    "If the sentinel node on frozen section is positive, the surgeon may proceed with harvesting the axillary nodes.",
    "Frozen section is also used to evaluate surgical margins, so the surgeon can remove an additional margin if tumour remains.",
    "Keratin pearls indicate a well-differentiated squamous cell carcinoma of epithelial origin.",
    "Needle aspiration takes cells and fluid with a small-bore needle for cytologic evaluation.",
    "Needle aspiration is commonly used in the breast, thyroid, salivary glands and lymph nodes.",
    "Needle aspiration is less invasive and more rapidly performed than needle biopsies, and it obviates surgery.",
    "You cannot determine whether a tumour is invasive from a needle aspiration specimen, unlike a biopsy specimen.",
    "Cytologic smears collect tumour cells shed into fluids, as in the Pap smear, urine, CSF, pleural effusion and bronchial wash.",
    "Malignant cells on a cervical smear are pleomorphic with hyperchromatic nuclei of varying sizes and shapes.",
    "Immunohistochemistry utilizes antibody to facilitate the identification of cell products or markers.",
    "IHC categorises undifferentiated malignant tumors, determines the site of origin of metastatic tumors, and detects molecules of prognostic or therapeutic significance.",
    "IHC antibodies include intermediate filaments for solid tumours, cytokeratin for epithelial and desmin for muscle.",
    "PSA identifies prostate origin and thyroglobulin identifies thyroid origin on IHC.",
    "The breast cancer panel is estrogen, progesterone and HER2, and ALK is used in lung cancer.",
    "In IHC brown is usually positive and blue is usually negative.",
    "IHC may also stain other cells such as normal lymphocytes, so always compare with the H&E slide and the cells of interest.",
    "Cytokeratin is epithelial, so it yields a negative result on tumours of muscle origin or lymphoid origin.",
    "Flow cytometry enables rapid and quantitative measurement of cell characteristics.",
    "Flow cytometry assesses multiple antigens simultaneously on individual cells using antibodies linked to fluorescent dyes, while IHC assesses one antigen coupled to an enzyme such as peroxidase.",
    "Flow cytometry is for liquid tumours: B-cell and T-cell lymphomas and leukemias, and myeloid neoplasms.",
    "Flow cytometry samples are collected in purple top EDTA tubes, or as bone marrow specimens.",
    "Tumour markers are proteins released by tumors into the serum, with limited sensitivity and specificity as screening tests.",
    "Tumour markers are used to monitor tumour response to therapy and to detect tumour recurrence.",
    "PSA has a usual cut-off above 4 mg/ml but also rises in BPH and prostatitis.",
    "Alpha-fetoprotein and carcinoembryonic antigen are also secreted by normal cells, which confuses their use as screening tools.",
    "hCG is monitored after evacuation of a hydatidiform mole, and persistent elevation suggests remaining molar tissue or malignancy.",
    "CA-125 is used for ovarian carcinoma, CA-19-9 for colon and pancreatic, and CA-15-3 for breast.",
    "Digital pathology shifts diagnosis from the microscope to computer analysis of scanned slides stored as electronic archives.",
    "AI image analysis predicts the site of poorly differentiated neoplasms, grades prostate cancer, and assesses transplant rejection and liver fibrosis.",
    "Digital pathology unloads the pathologist's workload but needs a lot of memory or a great storage system.",
    "PCR-based evaluation distinguishes monoclonal from polyclonal, using a thermal cycler to denature, anneal and extend the DNA.",
    "FISH uses fluorescent probes to check for translocation or gene fusion.",
    "DNA microarrays map the entire genome and are not common in the Philippines, while SNP arrays map only the copy number variations.",
    "NMYC amplification with chromosome 1p deletion is prognostic in neuroblastoma, and loss of 1p and 19q in oligodendroglioma.",
    "Minimal residual disease is detected by PCR-based amplification, as with BCR-ABL for residual leukemia cells.",
    "Germline mutations in tumor suppressor genes increase the risk of developing cancer, as with BRCA1 and 2 and the RET proto-oncogene.",
    "A germline mutation leads to aggressive screening, prophylactic surgery and genetic counseling.",
    "Targetable lesions include PML-RARA in APML, BCR-ABL in CML and AML, ALK rearrangements in lung cancer and BRAF mutation in melanoma.",
    "Liquid biopsies assess circulating tumor cells or cell-free DNA shed from dying tumor cells into the blood.",
    "Liquid biopsies detect driver mutations as targetable oncoproteins and catch the early emergence of new genetic variants.",
    "Molecular profiling reads the genome, epigenome, transcriptome, proteome and metabolome, and the Circos plot shows all genetic alterations in one tumour.",
    "DNA sequencing is done more than RNA sequencing because DNA is more stable, and RNA sequencing is for research purposes.",
    "Targeted sequencing detects mutations present in as few as 5% of tumour cells.",
    "The paradigm shift places molecular targets above histopathologic diagnosis.",
    "BRAF mutations occur in melanoma, papillary thyroid carcinoma, colon adenocarcinoma, Langerhans cell histiocytosis and hairy cell leukemia.",
    "A BRAF inhibitor is not effective in all BRAF-mutated cancers, as colon adenocarcinoma compared with melanoma shows, so morphology still matters."
  ],
  quiz: [
    {key:"exam", label:"Recall and Understanding", items:[
      {q:"The three broad ways a tumour harms a patient are:", lvl:1, opts:["Only the mechanical pressure the growing mass exerts on nearby structures", "Local effects, hormonal effects and systemic effects", "Only the hormones secreted by the tumour cells into the circulation", "Only the direct cytotoxic damage inflicted on neighbouring parenchymal cells"], a:1, r:"A tumour harms by **where it sits**, by **what it secretes**, and by systemic wasting and remote syndromes. (Sec. I)"},
      {q:"According to the trans, what is a critical determinant of the clinical effects of tumors?", lvl:1, opts:["The absolute diameter of the mass measured on cross-sectional imaging", "The total number of mitotic figures counted per high power field", "The duration of time since the patient first noticed any symptom", "Location"], a:3, r:"Location is a critical determinant of the clinical effects of tumors. (Sec. II)"},
      {q:"The local-effect cascade described in the trans runs:", lvl:2, opts:["Impinge, impair function, necrosis, infection", "Infection first, then impaired function and eventual tissue necrosis", "Necrosis first, then impingement upon the surrounding vital tissues", "Impaired function first, followed immediately by widespread distant metastasis"], a:0, r:"The cascade is impinge upon vital tissues, impair function, death (necrosis) of tissues, then infection. (Sec. II)"},
      {q:"A pituitary microadenoma measures:", lvl:1, opts:["More than 5 cm in its greatest overall dimension", "Between 2 and 4 cm in greatest overall dimension", "1 cm or less", "Exactly 1.5 cm in its greatest overall dimension"], a:2, r:"A **microadenoma** measures 1 cm or less. (Sec. II)"},
      {q:"Destruction of normal pituitary tissue by an adenoma causes:", lvl:2, opts:["Excessive secretion of every anterior pituitary hormone at once", "Complete and permanent loss of posterior pituitary blood supply", "Hypopituitarism", "An immediate rise in circulating parathyroid hormone concentration"], a:2, r:"It may **destroy the tissue, causing hypopituitarism**, so normal pituitary function is not fully expressed. (Sec. II)"},
      {q:"Why does a pituitary tumour cause clinical effects regardless of its size?", lvl:2, opts:["Because it always secretes very large quantities of growth hormone", "Because pituitary tumours are almost always malignant from the outset", "Because the pituitary gland has no capacity for functional reserve", "Because of its location"], a:3, r:"Regardless of the size, because of the location of this tumor, it causes clinical effects. (Sec. II)"},
      {q:"A thyroid tumour affects which of the following beyond the gland itself?", lvl:2, opts:["Only the regional cervical lymph node architecture and drainage", "Metabolism, weight and thermal regulation", "Only the mechanical movement of the trachea during swallowing", "Only the pitch and quality of the patient's speaking voice"], a:1, r:"Hormonal effects are exerted distant to their location: **metabolism, weight and thermal regulation** are affected. (Sec. II)"},
      {q:"Why does colon cancer cause abdominal pain and obstruction?", lvl:2, opts:["The tumour secretes a hormone that paralyses intestinal smooth muscle", "The tumour consumes all the nutrients contained within the bowel lumen", "The growth narrows the lumen so stool will not pass easily", "The tumour prevents absorption of water across the colonic mucosa"], a:2, r:"The normal bowel has a clear lumen; a new growth means the stool won't pass easily, so obstruction may ensue. (Sec. II)"},
      {q:"A colonic tumour may act as a lead point for:", lvl:2, opts:["Volvulus of the entire sigmoid colon around its mesentery", "Spontaneous perforation of the terminal ileum near the valve", "Intussusception", "Formation of a fistula between the colon and the urinary bladder"], a:2, r:"The tumour may serve as a lead point for intussusception, because peristalsis telescopes one segment into the distal portion. (Sec. II)"},
      {q:"Cancer of the head of the pancreas is usually diagnosed early because it:", lvl:2, opts:["Impinges on the common bile duct and causes jaundice", "Grows considerably faster than tumours arising in the pancreatic tail", "Produces a very large palpable mass in the left upper abdomen", "Causes severe and unrelenting pain from the earliest possible stage"], a:0, r:"The head lies on the C-shaped curve of the duodenum, so the tumour impinges on the **common bile duct**, leading to **jaundice**. (Sec. II)"},
      {q:"Cancer of the tail of the pancreas is harder to diagnose because:", lvl:2, opts:["It is always considerably smaller than tumours of the pancreatic head", "It never produces any detectable circulating tumour marker at all", "No vital structures lie around it, so it grows without manifestations", "It arises exclusively in patients under the age of thirty-five years"], a:2, r:"On the tail it can grow really fast without any manifestations, as there are no vital structures around it. (Sec. II)"},
      {q:"Cancer cachexia is characterized by:", lvl:1, opts:["A profoundly reduced resting basal metabolic rate throughout", "Normal muscle bulk with isolated loss of subcutaneous fat only", "Weight gain caused by retention of extracellular salt and water", "A hypermetabolic state"], a:3, r:"It is characterized by having a hypermetabolic state. (Sec. III)"},
      {q:"The cardinal symptom of cancer cachexia is:", lvl:1, opts:["Severe and persistent nausea occurring throughout the entire day", "Loss of muscle mass", "Progressive loss of hair from the scalp and the body surface", "Painful swelling of the small joints of both hands and feet"], a:1, r:"Loss of muscle mass, with or without loss of fat, is the **cardinal symptom**. (Sec. III)"},
      {q:"Cancer cachexia is unexplained by:", lvl:2, opts:["The presence of any detectable circulating inflammatory cytokine", "A decrease in food intake", "The anatomic location of the primary tumour within the abdomen", "The histologic grade assigned to the tumour by the pathologist"], a:1, r:"It is **unexplained by a decrease in food intake**: even with normal intake the patient still loses muscle mass. (Sec. III)"},
      {q:"Which combination lists the clinical manifestations of cachexia given in the trans?", lvl:1, opts:["Weight loss, fatigue, muscle atrophy, anemia, anorexia, edema", "Fever, night sweats, pruritus, splenomegaly and painless lymphadenopathy", "Polyuria, polydipsia, polyphagia, blurred vision and recurrent infection", "Jaundice, pale stools, dark urine, pruritus and right upper quadrant pain"], a:0, r:"The manifestations are extreme weight loss, fatigue, muscle atrophy, anemia, anorexia and edema. (Sec. III)"},
      {q:"What proportion of cancer patients may manifest cachexia?", lvl:1, opts:["Approximately five percent of all patients diagnosed with cancer", "Approximately ninety percent of all patients diagnosed with cancer", "50%", "Approximately fifteen percent of all patients diagnosed with cancer"], a:2, r:"**50% of cancer patients** may manifest it, specifically those with advanced GI, pancreatic and lung cancers. (Sec. III)"},
      {q:"Cachexia leads to cancer death in what proportion of cases?", lvl:1, opts:["30%", "Approximately seventy percent of all the cases that develop it", "Approximately five percent of all the cases that develop it", "Approximately ninety percent of all the cases that develop it"], a:0, r:"30% of cases would lead to cancer death. (Sec. III)"},
      {q:"Mortality in cancer cachexia is due to:", lvl:2, opts:["Sudden fatal haemorrhage from an eroded major arterial vessel", "Progressive failure of the renal tubular concentrating mechanism", "Atrophy of the diaphragm or respiratory muscles", "Irreversible destruction of the entire anterior pituitary gland"], a:2, r:"Mortality is due to atrophy of diaphragm or respiratory muscles. (Sec. III)"},
      {q:"Which cytokines are associated with cancer cachexia?", lvl:1, opts:["Interleukin 4, interleukin 5 and interleukin 13 acting together", "Transforming growth factor beta acting alone on skeletal muscle", "TNF-alpha, IL-1 and IL-6", "Interferon gamma together with granulocyte colony stimulating factor"], a:2, r:"It is associated with cytokines, specifically TNF-alpha, IL-1 and IL-6. (Sec. III)"},
      {q:"The main target organ of the cachexia cytokines is:", lvl:1, opts:["The hepatic parenchyma and its associated biliary drainage system", "The renal cortex together with the juxtaglomerular apparatus", "The bone marrow and its erythroid progenitor cell population", "The muscles"], a:3, r:"Their main target organ is the muscles, which is the cardinal feature of cachexia. (Sec. III)"},
      {q:"Therapies that target the cachexia cytokines are:", lvl:2, opts:["Not effective in reversing cachexia", "Curative in the great majority of patients who receive them", "Effective only when they are combined with total parenteral feeding", "The current standard of care for every patient with advanced cancer"], a:0, r:"Therapies that target these cytokines are not effective in reversing the cachexia in a cancer patient. (Sec. III)"},
      {q:"In cachexia, the balance between anabolic and catabolic processes:", lvl:2, opts:["Favours anabolism, giving net accumulation of new muscle protein", "Favours catabolism, giving proteolysis", "Remains perfectly balanced throughout the entire course of illness", "Shifts towards anabolism only during the terminal phase of illness"], a:1, r:"The imbalance favors the catabolic processes, giving muscle and protein breakdown (proteolysis). (Sec. III)"},
      {q:"The lipid mobilizing factor in cachexia is found in the:", lvl:1, opts:["Cerebrospinal fluid and the aqueous humour of the eye", "Bile and the pancreatic exocrine secretions of the duodenum", "Synovial fluid of the large weight-bearing joints of the body", "Serum and urine"], a:3, r:"Lipid mobilization is due to lipid mobilizing factor that is present in the serum and urine of patients with cancer. (Sec. III)"},
      {q:"Brown adipose tissue in cachexia shows:", lvl:2, opts:["Complete metabolic quiescence with no measurable substrate turnover", "Conversion into white adipose tissue with net triglyceride storage", "Replacement by dense fibrous connective tissue and scar formation", "Increased lipolysis and increased thermogenesis"], a:3, r:"In BAT there is **increased lipolysis** and an **increase in thermogenesis**. (Sec. III)"},
      {q:"Paraneoplastic syndromes occur in approximately what proportion of cancer patients?", lvl:1, opts:["10%", "Approximately half of all the patients who are diagnosed with cancer", "Approximately eighty percent of all patients diagnosed with cancer", "Fewer than one in every thousand patients diagnosed with cancer"], a:0, r:"They are syndromes that occur in around 10% of cancer patients. (Sec. IV)"},
      {q:"A paraneoplastic syndrome is defined as signs and symptoms:", lvl:1, opts:["Caused directly by mechanical compression of an adjacent structure", "Arising only after the patient has received cytotoxic chemotherapy", "Not readily explained by the anatomic distribution of the tumor", "Occurring exclusively in patients who already have distant metastases"], a:2, r:"They are signs and symptoms NOT readily explained by the anatomic distribution of the tumor. (Sec. IV)"},
      {q:"A paraneoplastic syndrome may be important because it:", lvl:2, opts:["Always indicates that the underlying tumour is entirely benign", "Reliably excludes the possibility of any distant metastatic spread", "Means that the patient no longer requires any oncological treatment", "May be the earliest manifestation of an occult neoplasm"], a:3, r:"It may be the earliest manifestation of an occult neoplasm. (Sec. IV)"},
      {q:"Paraneoplastic syndromes can be dangerous because they:", lvl:2, opts:["Always respond immediately to simple symptomatic treatment alone", "May mimic metastatic disease and confound treatment", "Prevent the tumour from growing any further at its primary site", "Make the primary tumour considerably easier to see on imaging"], a:1, r:"They may mimic metastatic disease and confound treatment, and may be lethal. (Sec. IV)"},
      {q:"In paraneoplastic endocrinopathies, the hormones come from:", lvl:2, opts:["The tumour cells themselves, by ectopic production", "The normal endocrine glands responding to a circulating stimulus", "The liver, which synthesises them from circulating precursor proteins", "The bone marrow stromal cells adjacent to developing blood cells"], a:0, r:"The hormones are not actually coming from the endocrine glands, but from the tumour cells themselves. {OT} (Sec. V)"},
      {q:"The most common paraneoplastic endocrinopathy is:", lvl:1, opts:["Primary hypothyroidism caused by autoimmune thyroid destruction", "Diabetes insipidus caused by failure of antidiuretic hormone release", "Addison disease caused by bilateral adrenal cortical destruction", "Cushing syndrome"], a:3, r:"The most common among these endocrinopathies would be cancer patients presenting with Cushing's syndrome. {OT} (Sec. V)"},
      {q:"The major underlying cancer in paraneoplastic Cushing syndrome is:", lvl:1, opts:["Squamous cell carcinoma arising within the oral cavity mucosa", "Clear cell renal carcinoma arising in the upper pole of a kidney", "Papillary carcinoma arising in the thyroid gland of a young woman", "Small cell carcinoma of the lungs"], a:3, r:"The major form of underlying cancer is small cell carcinoma of the lungs. (Sec. V)"},
      {q:"In paraneoplastic Cushing syndrome the tumour increases secretion of:", lvl:2, opts:["Pro-opiomelanocortin and corticotropin", "Thyroid stimulating hormone together with circulating free thyroxine", "Follicle stimulating hormone together with luteinising hormone", "Antidiuretic hormone together with atrial natriuretic peptide"], a:0, r:"The tumour increases secretion of **pro-opiomelanocortin (POMC)** and **corticotropin**. (Sec. V)"},
      {q:"Which laboratory pattern points to paraneoplastic rather than pituitary Cushing syndrome?", lvl:3, opts:["Corticotropin alone is increased while POMC remains entirely normal", "Both POMC and corticotropin are increased", "Both POMC and corticotropin are suppressed below the normal range", "Cortisol is low while corticotropin is markedly raised above normal"], a:1, r:"Normally only corticotropin is increased; if both POMC and corticotropin are increased, you think of a paraneoplastic syndrome. (Sec. V)"},
      {q:"Compared with patients who have hyperparathyroidism, cancer patients have:", lvl:2, opts:["More commonly elevated calcium levels", "Considerably lower circulating ionised calcium concentrations", "Exactly the same frequency of elevated serum calcium concentrations", "No measurable disturbance of calcium homeostasis at any stage"], a:0, r:"It is more common to have elevated calcium levels in cancer patients compared to those with hyperparathyroidism. (Sec. V)"},
      {q:"Hypercalcaemia of malignancy is associated with secretion of:", lvl:1, opts:["Calcitonin released from the parafollicular cells of the thyroid", "Active vitamin D produced by the proximal renal tubular cells", "Fibroblast growth factor 23 produced by mesenchymal tumour cells", "Parathyroid hormone-related protein"], a:3, r:"It is associated with the secretion of the parathyroid hormone-related protein (PTHRP). (Sec. V)"},
      {q:"PTHRP raises calcium because it:", lvl:2, opts:["Destroys bone directly by secreting proteolytic digestive enzymes", "Blocks all calcium excretion by occluding the renal collecting ducts", "Stimulates the parathyroid glands to release still more hormone", "Has partial structural homology to parathyroid hormone"], a:3, r:"PTHRP has partial structural homology to parathyroid hormone (PTH) and mimics the effects of PTH on the cells. (Sec. V)"},
      {q:"The effects of PTHRP on cells include:", lvl:2, opts:["Increased bone resorption and increased uptake in the kidneys", "Increased bone formation together with increased renal calcium loss", "Decreased bone turnover together with increased intestinal secretion", "Decreased renal calcium reabsorption together with bone formation"], a:0, r:"PTHRP mimics PTH, including increased bone resorption or increased uptake in the kidneys, raising calcium. (Sec. V)"},
      {q:"Which lung cancer is most notorious for hypercalcaemia?", lvl:1, opts:["Small cell carcinoma arising centrally within a main bronchus", "Adenocarcinoma arising peripherally in the upper lobe of a lung", "Squamous cell carcinoma", "Large cell neuroendocrine carcinoma arising in a heavy smoker"], a:2, r:"**Squamous cell carcinoma of the lungs** is one of the most notorious lung cancers associated with hypercalcemia. (Sec. V)"},
      {q:"Normal keratinocytes are relevant to hypercalcaemia because they:", lvl:3, opts:["Secrete minute amounts of PTHRP", "Store large reserves of calcium within their cytoplasmic granules", "Produce the active form of vitamin D from its circulating precursor", "Express the calcium sensing receptor on their apical cell surface"], a:0, r:"Even normal keratinocytes can secrete minute amounts of PTHRP; malignant squamous cells produce excessive amounts. (Sec. V)"},
      {q:"The main cause of the nerve and muscle paraneoplastic syndromes is:", lvl:1, opts:["Immunologic", "Direct infiltration of the peripheral nerves by the tumour cells", "Compression of the spinal cord by vertebral metastatic deposits", "Deficiency of thiamine caused by poor nutritional intake in cancer"], a:0, r:"**Main cause: immunologic in nature**, the same as the dermatologic disorders. (Sec. VI)"},
      {q:"The immunologic attack in these syndromes is usually:", lvl:2, opts:["T-cell induced, and sometimes antibody mediated", "Mediated entirely by activated complement in the absence of cells", "Caused by neutrophils releasing their granule contents onto nerves", "Driven by eosinophils recruited by tumour-derived chemokines"], a:0, r:"Normally it is T-cell induced, or sometimes due to the presence of antibodies. (Sec. VI)"},
      {q:"Myasthenia as a paraneoplastic syndrome is associated with:", lvl:1, opts:["Gastric carcinoma together with carcinoma of the distal oesophagus", "Renal cell carcinoma together with transitional cell bladder cancer", "Hepatocellular carcinoma together with cholangiocarcinoma", "Bronchogenic carcinoma and thymic neoplasms"], a:3, r:"**Myasthenia** is associated with **bronchogenic carcinoma** and **thymic neoplasms**. {BK} (Sec. VI)"},
      {q:"Acanthosis nigricans is described as:", lvl:1, opts:["Pale, atrophic, shiny skin with loss of all the normal appendages", "Tense fluid-filled blisters arising on previously normal looking skin", "Scaling silvery plaques located over the extensor surfaces of limbs", "Dark, brown, velvety, thickened skin"], a:3, r:"It is pigmented skin due to hyperkeratosis, described as dark, brown, velvety, and thickened skin. (Sec. VII)"},
      {q:"Acanthosis nigricans in a patient over 40 should prompt a work-up of the:", lvl:2, opts:["Central nervous system including the brain and the spinal cord", "Urinary tract from the renal pelvis down to the urinary bladder", "Respiratory tract from the larynx down to the terminal bronchioles", "GI tract"], a:3, r:"You need to work up the GI tract because it may indicate an underlying malignancy of the GI tract. (Sec. VII)"},
      {q:"Which cancer classically presents with acanthosis nigricans?", lvl:1, opts:["Osteosarcoma arising in the metaphysis of the distal femoral bone", "Seminoma arising within the testis of a man in his early thirties", "Basal cell carcinoma arising on the sun-exposed skin of the face", "Gastric carcinoma"], a:3, r:"**Gastric carcinoma can present with acanthosis nigricans.** (Sec. VII)"},
      {q:"Seborrhoeic keratoses in normal elderly individuals:", lvl:2, opts:["Always appear suddenly and in very large numbers within one week", "Are considered premalignant and must always be excised completely", "Do not usually appear suddenly", "Occur only on skin that has never been exposed to any sunlight"], a:2, r:"They are commonly seen in normal elderly individuals but do not usually appear suddenly. (Sec. VII)"},
      {q:"The sudden appearance of multiple seborrhoeic keratoses is called:", lvl:1, opts:["The Trousseau phenomenon of migratory superficial thrombophlebitis", "The Leser-Trelat sign", "The Virchow node of supraclavicular metastatic lymphadenopathy", "The Sister Mary Joseph nodule of periumbilical metastatic deposit"], a:1, r:"This is the **Leser-Trelat sign**, which may accompany acanthosis nigricans and suggests GI malignancy. (Sec. VII)"},
      {q:"Hypertrophic osteoarthropathy is seen most often with:", lvl:1, opts:["Carcinoma arising in the body or the tail of the pancreatic gland", "Carcinoma arising within the endometrial lining of the uterus", "Carcinoma arising within the transitional epithelium of the bladder", "Bronchogenic carcinoma"], a:3, r:"It is seen in lung cancer, **specifically bronchogenic carcinoma**, in 1 to 10% of patients, or more. {OT} (Sec. VIII)"},
      {q:"Which bones show periosteal new bone formation in hypertrophic osteoarthropathy?", lvl:2, opts:["Distal long bones, metatarsals, metacarpals and proximal phalanges", "The vertebral bodies of the thoracic and the lumbar spinal column", "The flat bones of the cranial vault and the base of the skull", "The ribs anteriorly at their junction with the costal cartilages"], a:0, r:"There is periosteal new bone formation of the distal ends of long bones, metatarsal, metacarpals, and proximal phalanges. (Sec. VIII)"},
      {q:"The cause of clubbing of the digits is:", lvl:1, opts:["Unknown", "Direct metastatic deposition of tumour cells within the nail bed", "Chronic venous obstruction of the subclavian vein on that side", "Deficiency of iron within the circulating red blood cell population"], a:0, r:"Clubbing of the digits (unknown cause) is listed as a feature of hypertrophic osteoarthropathy. (Sec. VIII)"},
      {q:"The Trousseau phenomenon is also known as:", lvl:1, opts:["Disseminated intravascular coagulation of the consumptive variety", "Nonbacterial thrombotic endocarditis of the left sided heart valves", "Migratory thrombophlebitis", "Thrombotic thrombocytopenic purpura with microangiopathic anaemia"], a:2, r:"**Venous thrombosis (Trousseau phenomenon)** is also known as migratory thrombophlebitis. (Sec. IX)"},
      {q:"The Trousseau phenomenon is classically seen with:", lvl:1, opts:["Papillary carcinoma arising within the thyroid gland of a woman", "Basal cell carcinoma arising on the skin of the upper eyelid", "Meningioma arising from the arachnoid cap cells of the dura", "Pancreatic carcinoma"], a:3, r:"It is often seen in patients with deep-seated malignancies such as pancreatic carcinoma. (Sec. IX)"},
      {q:"How do tumour products cause the Trousseau phenomenon?", lvl:2, opts:["They mechanically obstruct the lumina of the superficial leg veins", "They destroy the endothelial lining by releasing proteolytic enzymes", "They deplete circulating platelets by consuming them in the spleen", "Mucins activate the clotting or coagulation system"], a:3, r:"Tumor products, such as mucins, would activate the clotting or coagulation system in the patient. (Sec. IX)"},
      {q:"Disseminated intravascular coagulation is most often seen with:", lvl:1, opts:["Acute promyelocytic leukemia and prostatic adenocarcinoma", "Chronic lymphocytic leukaemia together with follicular lymphoma", "Hodgkin lymphoma together with multiple myeloma of the marrow", "Chronic myeloid leukaemia together with polycythaemia vera"], a:0, r:"DIC is most often seen in patients with acute promyelocytic leukemia and prostatic adenocarcinoma. (Sec. IX)"},
      {q:"Nonbacterial thrombotic endocarditis differs from infective endocarditis because the vegetations are:", lvl:2, opts:["Composed entirely of neutrophils and their granular contents", "Found exclusively upon the valves of the right side of the heart", "Sterile", "Firmly calcified and therefore never capable of embolising away"], a:2, r:"The difference is that they are **nonbacterial, so they are sterile**. (Sec. IX)"},
      {q:"Nonbacterial thrombotic endocarditis forms particularly with:", lvl:2, opts:["Mucin-secreting adenocarcinomas", "Squamous cell carcinomas arising in the skin of elderly patients", "Benign adenomas arising within the anterior pituitary of adults", "Germ cell tumours arising within the testis of young adult men"], a:0, r:"They form in **advanced-stage cancers, particularly mucin-secreting adenocarcinomas**. (Sec. IX)"},
      {q:"Nonbacterial thrombotic vegetations are found more often on:", lvl:2, opts:["The valves of the right side of the heart, especially the tricuspid", "The chordae tendineae rather than on the valve leaflets themselves", "The endocardial surface of the interventricular septum of the heart", "The left-sided valves"], a:3, r:"**Bland, small, nonbacterial fibrinous vegetations** form on the cardiac valve leaflets, more often on the left-sided valves. {OT} (Sec. IX)"},
      {q:"Why do nonbacterial thrombotic vegetations matter clinically?", lvl:3, opts:["They always cause severe and rapidly progressive valvular stenosis", "They are potential sources of emboli", "They invariably become secondarily infected by circulating bacteria", "They provoke an intense systemic inflammatory response with fever"], a:1, r:"The vegetations are potential sources of emboli that can further complicate the disease course. {OT} (Sec. IX)"},
      {q:"Grading of a tumour refers to its:", lvl:1, opts:["Extent of spread beyond the organ in which it originally arose", "Total volume measured on cross-sectional radiological imaging", "Degree of differentiation", "Response to the first cycle of systemically administered therapy"], a:2, r:"Grading is the degree of differentiation of a tumor. (Sec. X)"},
      {q:"Staging of a tumour refers to its:", lvl:1, opts:["Microscopic resemblance to the normal parent tissue of origin", "Extent of cancer spread", "Number of mitotic figures counted per ten high power fields", "Degree of nuclear pleomorphism seen within the tumour cells"], a:1, r:"Staging is the extent of cancer spread. (Sec. X)"},
      {q:"Grading is determined:", lvl:1, opts:["By surgical exploration of the abdominal and thoracic cavities", "Microscopically", "By cross-sectional imaging with computed tomography of the body", "By measuring the concentration of tumour markers within the serum"], a:1, r:"Grading is judged **microscopically**, on cytologic appearance, number of mitoses and architectural features. (Sec. X)"},
      {q:"Staging is determined by:", lvl:1, opts:["Examination of a haematoxylin and eosin stained histological section", "Counting the mitotic figures present in the most cellular area", "Surgery or imaging", "Immunohistochemical staining for cytokeratin and for desmin"], a:2, r:"Staging is **determined by surgery or imaging**. (Sec. X)"},
      {q:"Which three features determine grading?", lvl:2, opts:["Cytologic appearance, number of mitoses, architectural features", "Tumour size, nodal status and the presence of distant metastases", "Patient age, tumour location and the duration of the symptoms", "Serum tumour marker level, imaging appearance and surgical findings"], a:0, r:"Grading depends microscopically on cytologic appearance, number of mitoses and architectural features. (Sec. X)"},
      {q:"The major staging system for solid cancers is the:", lvl:1, opts:["Gleason system based on the glandular architecture of the tumour", "Bloom and Richardson system based on tubules, nuclei and mitoses", "AJCC system, based on TNM", "Ann Arbor system based on the nodal regions involved by disease"], a:2, r:"The major staging system of solid cancers is by the American Joint Committee on Cancer Staging (AJCC), which classifies based on the TNM system. (Sec. X)"},
      {q:"In Doc Lea's tip, grading equals:", lvl:1, opts:["The extent to which the tumour has spread beyond its organ", "Differentiation", "The total number of regional lymph nodes containing tumour cells", "The probability that the patient will survive for five more years"], a:1, r:"GRADING = DIFFERENTIATION and STAGING = SPREAD OF TUMOR. {HL} (Sec. X)"},
      {q:"In the endometrioid adenocarcinoma panels, picture A is called well differentiated because of:", lvl:2, opts:["The complete absence of any recognisable glandular architecture", "The very large number of mitotic figures seen in each field", "The visible presence of individual glands", "The presence of extensive geographic necrosis within the tumour"], a:2, r:"Picture A due to the visible presence of individual glands. (Sec. XI)"},
      {q:"In the same panels, picture C is poorly differentiated because it is:", lvl:2, opts:["Composed of widely separated single cells in a myxoid stroma", "Composed of well formed glands lined by a single layer of cells", "Composed of mature adipose tissue with scattered lipoblasts", "Composed of solid sheets"], a:3, r:"Picture C since it is composed of solid sheets. (Sec. XI)"},
      {q:"The relationship between grade and differentiation is:", lvl:2, opts:["The higher the grade, the more poorly differentiated", "The higher the grade, the better differentiated the tumour becomes", "Grade and differentiation are entirely independent of one another", "Grade reflects spread rather than differentiation of the tumour"], a:0, r:"The higher the grade, the more poorly differentiated the tumor is. {HL} (Sec. XI)"},
      {q:"In the TNM system, T refers to:", lvl:1, opts:["The number of regional lymph nodes containing metastatic deposits", "The size of the primary tumour", "The total number of distant organs involved by metastatic disease", "The histological type assigned to the tumour by the pathologist"], a:1, r:"T in the TNM classification refers to the size of the tumor, the primary lesion. (Sec. XII)"},
      {q:"In the renal tumour staging shown, T1 corresponds to a tumour of:", lvl:1, opts:["4 cm or less", "More than ten centimetres in its greatest overall dimension", "Between six and eight centimetres in greatest overall dimension", "Any size, provided it has not invaded the perinephric fat"], a:0, r:"T1 with a tumour of 4 cm or less, while T4 is larger. (Sec. XII)"},
      {q:"The exception to the rule that increasing T means increasing size is:", lvl:2, opts:["Renal cell carcinoma arising within the cortex of either kidney", "Carcinoma arising within the ductal epithelium of the breast", "Squamous carcinoma arising within the mucosa of the oral cavity", "Colon cancer"], a:3, r:"As T increases, the size increases, except colon cancer. {HL} (Sec. XII)"},
      {q:"In colon cancer, T increases with:", lvl:2, opts:["The circumference of the bowel occupied by the growing tumour", "The length of bowel segment that the tumour occupies overall", "The depth of tumour invasion through the bowel wall", "The number of synchronous polyps found elsewhere in the colon"], a:2, r:"The T only increases in colon cancer if the invasion is deeper, that is the depth of tumour invasion through the layers of the bowel wall. (Sec. XII)"},
      {q:"In the TNM system, N refers to:", lvl:1, opts:["Lymph node involvement", "The nuclear grade assigned to the tumour cells by the pathologist", "The number of separate tumour nodules found within the organ", "The presence of necrosis within the centre of the primary tumour"], a:0, r:"N in the TNM classification refers to the lymph node involvement, assessing regional metastasis. (Sec. XII)"},
      {q:"The relationship between nodes and stage is:", lvl:2, opts:["The more lymph nodes affected, the lower the stage assigned", "Nodal involvement has no influence at all upon the stage group", "The more lymph nodes affected, the higher the stage", "Only a single involved node affects the overall stage grouping"], a:2, r:"The more lymph nodes affected, the higher the stage. {HL} (Sec. XII)"},
      {q:"M0 in the TNM system means:", lvl:1, opts:["No measurable primary tumour can be found at the expected site", "No distant metastasis", "No regional lymph nodes contain any identifiable tumour deposit", "No mitotic figures were seen in any of the examined sections"], a:1, r:"**M0 if there is no distant metastasis.** (Sec. XII)"},
      {q:"Once distant metastasis is present, the patient is classified as:", lvl:2, opts:["Stage IV", "Stage one, because the primary tumour may still be very small", "Stage two, provided that the regional lymph nodes remain clear", "Stage three, unless more than one distant organ is involved"], a:0, r:"Once distant metastasis is present, the patient is automatically classified as having Stage IV cancer, with a poorer prognosis. (Sec. XII)"},
      {q:"Between grade and stage, which is more clinically relevant?", lvl:2, opts:["Grade, because it reflects how abnormal the tumour cells appear", "Both are precisely equal in their clinical and prognostic value", "Neither has any demonstrated influence on treatment decisions", "Stage"], a:3, r:"Between grade and stage, STAGE is more clinically relevant. {HL} (Sec. XII)"}
    ]},
    {key:"exam2", label:"Recall and Understanding (continued)", items:[
      {q:"Why is clinical data invaluable for accurate pathologic diagnosis?", lvl:2, opts:["Pathologists are not permitted to examine slides without a history", "Clinical data replaces the need to examine the specimen at all", "Benign reactive changes can look malignant without the history", "The laboratory cannot process a specimen without the patient's age"], a:2, r:"Clinical data is invaluable for accurate pathologic diagnosis, as radiation changes and healing fractures show. (Sec. XIII)"},
      {q:"Post-radiated tissue under the microscope shows:", lvl:2, opts:["Uniformly small cells with very pale and almost invisible nuclei", "Complete absence of all nuclei within the irradiated tissue field", "Dense infiltration by neutrophils with formation of microabscesses", "Varied cell size with hyperchromatic nuclei"], a:3, r:"Post-radiated tissue **varies in size and has hyperchromatic nuclei**, so it looks anaplastic and darkly staining. (Sec. XIII)"},
      {q:"Without the history, post-radiation change would be reported as:", lvl:3, opts:["Entirely normal tissue requiring no further comment whatsoever", "A specific infectious process requiring antimicrobial treatment", "Insufficient material for any diagnostic interpretation at all", "Malignant"], a:3, r:"Usually, it would be malignant automatically, which is why the radiation history must be known. (Sec. XIII)"},
      {q:"A biopsy of a healing fracture can be mistaken for:", lvl:2, opts:["Multiple myeloma involving the marrow cavity of a long bone", "Metastatic carcinoma deposited within the medullary cavity", "Osteosarcoma", "Chronic osteomyelitis with sequestrum and involucrum formation"], a:2, r:"A biopsy of a healed fracture will look like osteosarcoma, so the pathologist may mistakenly report it as cancerous. (Sec. XIII)"},
      {q:"Laboratory evaluation of a lesion is only as good as:", lvl:1, opts:["The number of stains the laboratory is able to perform on it", "The seniority of the pathologist who signs out the final report", "The speed with which the result is returned to the requesting team", "The specimen made available for examination"], a:3, r:"Lab evaluation of a lesion is only as good as the specimen made available for examination. (Sec. XIII)"},
      {q:"A specimen must be adequate, representative and:", lvl:1, opts:["Obtained only by a consultant surgeon in the operating theatre", "Sent to the laboratory within exactly thirty minutes of removal", "Accompanied by a complete set of cross-sectional imaging studies", "Properly preserved"], a:3, r:"The specimen must be adequate, representative, and properly preserved. {HL} (Sec. XIII)"},
      {q:"The preservative commonly used in the laboratory is:", lvl:1, opts:["Absolute ethanol at a concentration of ninety five percent by volume", "10% Neutral Buffered Formalin", "Glutaraldehyde buffered with sodium cacodylate to a neutral pH", "Normal saline at body temperature with added sodium bicarbonate"], a:1, r:"10% Neutral Buffered Formalin (NBF) is the commonly used preservative in the laboratory. (Sec. XIII)"},
      {q:"The appropriate ratio of tissue to preservative is:", lvl:1, opts:["One part of tissue to exactly one part of the fixative solution", "Five parts of tissue to one single part of the fixative solution", "One part of tissue to one hundred parts of the fixative solution", "1:10 or 1:20"], a:3, r:"The appropriate ratio of tissue to preservative is usually 1:10 or 1:20. (Sec. XIII)"},
      {q:"Taking 0.5 cm from a 10 cm tumour fails which requirement?", lvl:3, opts:["It is not representative", "It has not been placed into the correct preservative solution", "It was taken from an inappropriate anatomical site altogether", "It was not accompanied by the necessary clinical information"], a:0, r:"If you have a 10 cm tumour and you only get 0.5 cm, it won't be representative of the tumour. (Sec. XIII)"},
      {q:"An excisional biopsy means the surgeon:", lvl:1, opts:["Removes the mass as a whole", "Takes only a small representative portion from the edge of it", "Aspirates cells from it using a fine bore needle and syringe", "Scrapes cells from its surface with a wooden or plastic spatula"], a:0, r:"Excision: they remove the mass as a whole. (Sec. XIV)"},
      {q:"An incisional biopsy means the surgeon:", lvl:1, opts:["Takes only a part of the mass", "Removes the entire mass together with a wide margin of tissue", "Removes the whole organ in which the mass has been growing", "Takes a sample of the fluid surrounding the mass for cytology"], a:0, r:"Incision: they take only a part of the mass. (Sec. XIV)"},
      {q:"Core needle biopsy obtains:", lvl:2, opts:["The entire lesion together with a rim of surrounding normal tissue", "Only individual cells suspended in the aspirated tissue fluid", "Only the tissue along the path of the needle", "A full thickness sample of the overlying skin and subcutis"], a:2, r:"They use a needle to pass through the area, and only the tissue along the path of the needle is obtained. (Sec. XIV)"},
      {q:"Core needle biopsy is commonly used for:", lvl:1, opts:["Lesions located deep within the substance of the brain parenchyma", "Breast lesions", "Lesions involving the mucosa of the stomach and duodenal cap", "Lesions arising within the posterior mediastinal compartment"], a:1, r:"For example, used in breast lesions, and it is less invasive, usually an outpatient procedure. (Sec. XIV)"},
      {q:"Bone marrow biopsy is used when suspecting:", lvl:1, opts:["Carcinoma arising within the epithelium of the urinary bladder", "Leukemia", "Melanoma arising within the choroidal layer of the eyeball", "Glioblastoma arising within the white matter of a cerebral lobe"], a:1, r:"Bone marrow biopsy, for example used when suspecting leukemia. (Sec. XIV)"},
      {q:"Sentinel node biopsy is commonly done in:", lvl:1, opts:["Primary carcinoma arising within the parenchyma of the liver", "Primary tumours arising within the substance of the brain itself", "Breast cancer", "Leukaemias arising within the haematopoietic bone marrow"], a:2, r:"Sentinel node biopsy, for example commonly done in breast cancer. (Sec. XIV)"},
      {q:"Frozen section permits histologic evaluation within:", lvl:1, opts:["Several days, once the tissue has been embedded within paraffin", "Minutes", "Approximately twenty four hours after the specimen has arrived", "One full week, allowing time for decalcification of the tissue"], a:1, r:"**Frozen Section permits histologic evaluation within minutes**, while the patient is still in the OR. (Sec. XIV)"},
      {q:"The main utility of frozen section is:", lvl:2, opts:["Determining the precise molecular subtype of a lymphoid tumour", "Performing immunohistochemistry on tissue before it is fixed", "Measuring the concentration of tumour markers within the tissue", "Diagnosing benign or malignant breast tumours"], a:3, r:"Main utility is for diagnosing benign or malignant breast tumours. (Sec. XIV)"},
      {q:"If frozen section of a breast tumour shows malignancy, the surgeon may proceed with:", lvl:2, opts:["Simple observation with a planned repeat biopsy after six months", "Modified radical mastectomy", "Immediate administration of a full cycle of cytotoxic chemotherapy", "Radiotherapy delivered to the breast while still in the operating room"], a:1, r:"If the frozen section shows malignancy, the surgeon may proceed with Modified Radical Mastectomy (MRM). (Sec. XIV)"},
      {q:"If the sentinel node on frozen section is positive, the surgeon may:", lvl:2, opts:["Abandon the operation completely and close without doing anything", "Harvest the axillary nodes", "Remove the contralateral breast as well as the affected one", "Take a further biopsy from the opposite axilla for comparison"], a:1, r:"If the sentinel node is positive, they may proceed with harvesting the axillary nodes. (Sec. XIV)"},
      {q:"Frozen section is used to evaluate surgical margins particularly in:", lvl:2, opts:["Cardiac surgery involving replacement of the aortic valve leaflets", "Plastic surgery for skin lesions", "Orthopaedic surgery involving fixation of a fractured long bone", "Neurosurgery involving the drainage of a chronic subdural collection"], a:1, r:"Frozen sections evaluate surgical margins, like in skin lesions where margins are important, particularly in plastic surgery. (Sec. XIV)"},
      {q:"If frozen section shows tumour at the margin, the surgeon can:", lvl:2, opts:["Close the wound and plan a second operation some months later", "Give a single fraction of radiotherapy directly into the wound bed", "Inject chemotherapy into the residual tumour bed before closing", "Remove an additional margin"], a:3, r:"If there is still tumour at the margin, the surgeon can remove an additional margin. (Sec. XIV)"},
      {q:"Keratin pearls in a tumour indicate that it is:", lvl:2, opts:["Poorly differentiated and most probably mesenchymal in its origin", "Benign and therefore requiring no further surgical intervention", "Well differentiated and epithelial in origin", "Of lymphoid origin and best characterised using flow cytometry"], a:2, r:"**Presence of keratin pearls** is the main indicator; the tumour is **epithelial in origin** and **well-differentiated**. {OT} (Sec. XIV)"},
      {q:"Needle aspiration obtains:", lvl:1, opts:["A full thickness core of tissue with its architecture kept intact", "The entire lesion together with its surrounding capsule of tissue", "Cells and fluid for cytologic evaluation", "A frozen block of tissue ready for immediate sectioning on a cryostat"], a:2, r:"It aspirates cells and fluid with a small-bore needle for cytologic evaluation. (Sec. XV)"},
      {q:"Needle aspiration is commonly used in all of these except:", lvl:2, opts:["The breast, where a palpable lump can be sampled in the clinic", "The thyroid, where a nodule can be sampled under ultrasound", "The brain", "The lymph nodes, where an enlarged node can be sampled directly"], a:2, r:"It is commonly used in the breast, thyroid, salivary glands and lymph nodes, all superficial organs. (Sec. XV)"},
      {q:"Compared with needle biopsy, needle aspiration is:", lvl:2, opts:["Considerably more invasive but gives much more diagnostic tissue", "Equally invasive but takes substantially longer to perform safely", "Less invasive and more rapidly performed", "Only performed under general anaesthesia in an operating theatre"], a:2, r:"It is less invasive and more rapidly performed than needle biopsies, and it obviates surgery. (Sec. XV)"},
      {q:"The key limitation of needle aspiration is that you cannot determine:", lvl:3, opts:["Whether the tumour is invasive", "Whether the aspirated cells are of human or animal origin", "Whether the patient has any circulating tumour marker elevation", "Whether the lesion is palpable on clinical examination of the patient"], a:0, r:"You cannot really determine whether the tumor is invasive from a needle aspiration specimen, unlike a biopsy. (Sec. XV)"},
      {q:"In a needle aspiration specimen you usually see:", lvl:2, opts:["Intact tissue architecture with glands, stroma and basement membrane", "Only acellular proteinaceous fluid with no identifiable cells at all", "Whole lobules of tissue with their surrounding capsule preserved", "Individual cells and sometimes clusters of cells"], a:3, r:"In needle aspiration you usually see individual cells, and sometimes clusters of cells. (Sec. XV)"},
      {q:"Cytologic smears rely on tumour cells that are:", lvl:1, opts:["Surgically removed together with the whole of the primary tumour", "Grown in tissue culture for several weeks before being examined", "Separated from blood using a density gradient centrifugation step", "Shed into fluids or easily accessible areas"], a:3, r:"Cytologic smears use tumour cells shed into fluids or easily accessible areas. (Sec. XVI)"},
      {q:"The Pap smear is used for screening of:", lvl:1, opts:["Carcinoma arising within the endometrial lining of the uterine body", "Carcinoma arising within the epithelium of the urinary bladder", "Carcinoma arising within the ducts of the breast of young women", "Cervical cancer"], a:3, r:"Cervix (Pap smear for cervical cancer screening). (Sec. XVI)"},
      {q:"Which of these is not listed as a source for cytologic smears?", lvl:2, opts:["Urine collected from a patient with suspected urothelial disease", "Cerebrospinal fluid obtained by means of a diagnostic lumbar puncture", "Bone marrow aspirate", "Pleural effusion drained from the chest of a breathless patient"], a:2, r:"The listed sources are cervix, urine, CSF, pleural effusion and bronchial wash. (Sec. XVI)"},
      {q:"Malignant cells on a cervical smear show:", lvl:2, opts:["Uniform small nuclei with abundant and clear pale cytoplasm", "Pleomorphism with hyperchromatic nuclei of varying size", "Complete absence of nuclei with only cytoplasmic ghosts remaining", "Dense keratinisation with formation of concentric keratin pearls"], a:1, r:"You will see pleomorphic cells, with hyperchromatic nuclei of varying sizes and shapes. (Sec. XVI)"},
      {q:"Immunohistochemistry utilizes:", lvl:1, opts:["Antibody", "Haematoxylin and eosin applied in two sequential staining steps", "Fluorescent nucleic acid probes complementary to a target sequence", "A laser beam passed across cells suspended in a stream of fluid"], a:0, r:"IHC utilizes Ab (antibody) to facilitate the identification of cell products or markers. (Sec. XVII)"},
      {q:"Undifferentiated malignant tumours are impossible to distinguish on H&E because they:", lvl:2, opts:["Stain far too darkly for the microscope to resolve any detail", "Contain no cytoplasm at all within any of their constituent cells", "Appear as solid sheets with no identifiable cell of origin", "Are always destroyed during the routine tissue processing steps"], a:2, r:"Undifferentiated tumours **appear as solid sheets**, so the cell of origin cannot be identified on H&E. (Sec. XVII)"},
      {q:"Which antibody identifies a tumour of epithelial origin?", lvl:1, opts:["Desmin, which is the intermediate filament found in muscle cells", "Thyroglobulin, which is produced within the follicles of the thyroid", "Cytokeratin", "Prostate specific antigen, which is produced by prostatic epithelium"], a:2, r:"Antibody to **cytokeratin (CK)** identifies **epithelial** tumours; desmin identifies muscle. (Sec. XVII)"},
      {q:"Which antibody identifies a tumour of muscle origin?", lvl:1, opts:["Cytokeratin, which is the intermediate filament of epithelial cells", "Thyroglobulin, which is the storage protein of the thyroid follicle", "Prostate specific antigen, a serine protease of prostatic origin", "Desmin"], a:3, r:"Desmin (muscle) is the antibody listed for muscle origin. (Sec. XVII)"},
      {q:"Which marker identifies a metastasis of thyroid origin?", lvl:1, opts:["Prostate specific antigen, which is specific for prostatic epithelium", "Carcinoembryonic antigen, which is raised in colonic carcinoma", "Thyroglobulin", "Alpha fetoprotein, which is raised in hepatocellular carcinoma"], a:2, r:"PSA (prostate), thyroglobulin (thyroid) are given for determining the site of origin. (Sec. XVII)"},
      {q:"The breast cancer panel requested on immunohistochemistry is:", lvl:1, opts:["Cytokeratin, desmin and the common leucocyte antigen CD45", "Alpha fetoprotein, carcinoembryonic antigen and CA nineteen nine", "Prostate specific antigen, thyroglobulin and calcitonin together", "Estrogen, progesterone and HER2"], a:3, r:"The **breast cancer panel** is **estrogen, progesterone, HER2**, and **ALK** is used for lung cancer. (Sec. XVII)"},
      {q:"In immunohistochemistry, a brown colour usually means:", lvl:1, opts:["Negative, because the chromogen has failed to bind the antigen", "That the tissue was inadequately fixed before being processed", "That the section has been counterstained too heavily with eosin", "Positive"], a:3, r:"If it is BROWN, it is usually positive. If it is BLUE, it is usually negative. {HL} (Sec. XVII)"},
      {q:"The caveat when interpreting immunohistochemistry is that it:", lvl:3, opts:["May also stain other cells such as normal lymphocytes", "Can only ever be performed on tissue that has not been fixed", "Gives a result that is completely independent of the H&E findings", "Is quantitative, so the exact intensity can be measured precisely"], a:0, r:"You must interpret it with caution because immunohistochemistry may also stain the other cells in the tissue, such as normal lymphocytes. {OT} (Sec. XVII)"},
      {q:"Cytokeratin yields a negative result on tumours of:", lvl:2, opts:["Epithelial origin arising within any of the glandular organs", "Epithelial origin arising within the squamous mucosa of the mouth", "Epithelial origin arising within the transitional cell urinary tract", "Muscle or lymphoid origin"], a:3, r:"Cytokeratin, which is epithelial in origin, will yield a negative result on tumors of muscle origin or lymphoid origin. (Sec. XVII)"},
      {q:"In Figure 18, the leftmost undifferentiated tumour is:", lvl:3, opts:["CK positive and CD negative", "Negative for cytokeratin but positive for clusters of differentiation", "Negative for both cytokeratin and for clusters of differentiation", "Positive for both cytokeratin and for clusters of differentiation"], a:0, r:"The specimens from left to right are CK+, CK-, CK-, and CD-, CD-, CD+ respectively. (Sec. XVII)"},
      {q:"A bone tumour that stains positive for PSA actually arises from the:", lvl:3, opts:["Bone itself, as a primary osteosarcoma of the medullary cavity", "Thyroid gland, having spread through the paravertebral plexus", "Breast, which is the commonest source of skeletal metastasis", "Prostate"], a:3, r:"If it is positive for PSA, then the tumour is actually from the prostate. (Sec. XVII)"},
      {q:"Flow cytometry enables measurement that is:", lvl:1, opts:["Slow but extremely detailed at the ultrastructural level of detail", "Qualitative only, with no numerical output produced at any stage", "Possible only on tissue that has been embedded within paraffin wax", "Rapid and quantitative"], a:3, r:"It enables rapid and quantitative measurement of cell characteristics. (Sec. XVIII)"},
      {q:"In flow cytometry, antibodies are linked to:", lvl:1, opts:["Enzymes such as peroxidase or alkaline phosphatase as in IHC", "Radioactive isotopes that emit gamma radiation during the assay", "Colloidal gold particles visible by transmission electron microscopy", "Fluorescent dyes"], a:3, r:"Multiple antigens are assessed using combinations of specific Ab linked to fluorescent dyes. (Sec. XVIII)"},
      {q:"The key difference between flow cytometry and immunohistochemistry is that flow cytometry:", lvl:3, opts:["Assesses multiple antigens at the same time", "Assesses only a single antigen in each separate run of the assay", "Preserves the tissue architecture so invasion can still be judged", "Requires formalin fixed paraffin embedded tissue as its specimen"], a:0, r:"In IHC you only assess for one specific antigen; in flow cytometry you can do multiple antigens at the same time. {OT} (Sec. XVIII)"},
      {q:"Flow cytometry is used mainly for:", lvl:1, opts:["Solid epithelial tumours arising within the gastrointestinal tract", "Mesenchymal tumours arising within the soft tissue of the limbs", "Tumours of the central nervous system arising within the brain", "Liquid tumours such as lymphomas and leukaemias"], a:3, r:"For flow cytometry, think of blood-forming tumors: lymphomas and leukemias, or myeloid neoplasms. {HL} (Sec. XVIII)"},
      {q:"Samples for flow cytometry are collected in:", lvl:1, opts:["Red top tubes containing no anticoagulant of any kind at all", "Light blue top tubes containing buffered sodium citrate solution", "Purple top EDTA tubes", "Grey top tubes containing sodium fluoride and potassium oxalate"], a:2, r:"Samples for flow cytometry are collected in the purple top (EDTA) tubes, or bone marrow specimens. (Sec. XVIII)"},
      {q:"Tumour markers are:", lvl:1, opts:["Fragments of tumour DNA deposited within the urinary sediment", "Proteins released by tumours into the serum", "Antibodies produced by the patient against the tumour antigens", "Imaging findings characteristic of a particular tumour histology"], a:1, r:"Tumor markers are proteins (CHONs) released by tumors into the serum. (Sec. XIX)"},
      {q:"As screening tests, tumour markers have:", lvl:2, opts:["Excellent sensitivity and excellent specificity in every population", "Perfect specificity although their sensitivity remains rather poor", "Limited sensitivity and specificity", "Perfect sensitivity although their specificity remains rather poor"], a:2, r:"They have **limited sensitivity and specificity as screening tests**. (Sec. XIX)"},
      {q:"The two main uses of tumour markers are:", lvl:2, opts:["Monitoring response to therapy and detecting recurrence", "Screening the general population and establishing the initial diagnosis", "Determining the histological grade and the depth of local invasion", "Selecting the surgical approach and planning the radiotherapy field"], a:0, r:"They are for monitoring tumour response to therapy and detecting tumour recurrence. (Sec. XIX)"},
      {q:"After resection of a colon carcinoma, you would expect tumour markers to:", lvl:3, opts:["Rise sharply for several weeks before falling back to normal", "Decrease", "Remain at exactly the same level as before the operation", "Become permanently undetectable within one hour of surgery"], a:1, r:"After the surgery you expect a **decrease in tumour markers**; if it is still high, maybe there is still cancer or a tumour. {OT} (Sec. XIX)"},
      {q:"The usual cut-off for PSA given in the trans is:", lvl:1, opts:["Above forty milligrams per millilitre of the patient's serum", "Above zero point four milligrams per millilitre of serum", "Above 4 mg/ml", "Above four hundred milligrams per millilitre of the serum"], a:2, r:"When increased, usual cut-off is >4mg/ml, you may work up the patient for prostate cancer. (Sec. XIX)"},
      {q:"PSA is not specific for prostate cancer because it also rises in:", lvl:2, opts:["Carcinoma of the urinary bladder and of the renal collecting system", "Acute pyelonephritis and chronic interstitial nephritis of any cause", "Testicular torsion and epididymo-orchitis of bacterial origin", "BPH and prostatitis"], a:3, r:"PSA may also increase in benign conditions like BPH and prostatitis. (Sec. XIX)"},
      {q:"Why are AFP and carcinoembryonic antigen confusing as screening tools?", lvl:3, opts:["They are detectable only after the tumour has already metastasised", "They cannot be measured reliably in any routine clinical laboratory", "They are destroyed within the circulation before they can be assayed", "They are also secreted by normal cells"], a:3, r:"They can be seen on tumours but are also secreted by normal cells, which may be confusing when used as screening tools. (Sec. XIX)"},
      {q:"In molar pregnancy, the pregnancy test is positive because of:", lvl:2, opts:["Oestrogen produced by the corpus luteum of the maternal ovary", "Alpha fetoprotein produced by the yolk sac of a growing fetus", "Progesterone produced by the decidualised endometrial lining", "hCG produced by the molar tissue"], a:3, r:"In molar pregnancy, the pregnancy test is positive, but the patient is not pregnant; they only have a hydatidiform mole. (Sec. XIX)"},
      {q:"Persistently high hCG after evacuation of a mole suggests:", lvl:3, opts:["That the original diagnosis of molar pregnancy was certainly wrong", "Remaining molar tissue or potential malignancy", "That the patient has developed an unrelated ovarian cyst", "That the assay used by the laboratory is no longer reliable"], a:1, r:"If hCG is persistently high despite removal, something is wrong, which may indicate **remaining molar tissues or potential malignancy**. (Sec. XIX)"},
      {q:"CA-125 is used for:", lvl:1, opts:["Carcinoma arising within the ductal epithelium of the breast", "Carcinoma arising within the exocrine tissue of the pancreas", "Ovarian carcinoma", "Carcinoma arising within the squamous mucosa of the cervix"], a:2, r:"CA-125 is used for ovarian carcinoma. {HL} (Sec. XIX)"},
      {q:"CA-19-9 is associated with:", lvl:1, opts:["Ovarian cancer arising from the surface epithelium of the ovary", "Colon and pancreatic cancer", "Breast cancer arising within the terminal duct lobular unit", "Prostate cancer arising within the peripheral zone of the gland"], a:1, r:"CA-19-9: colon cancer, pancreatic cancer. {BK} (Sec. XIX)"},
      {q:"CA-15-3 is associated with:", lvl:1, opts:["Ovarian cancer arising from the surface epithelium of the ovary", "Colonic cancer arising from a pre-existing adenomatous polyp", "Gastric cancer arising within the antrum of the stomach wall", "Breast cancer"], a:3, r:"**CA-15-3: breast cancer.** {BK} (Sec. XIX)"},
      {q:"Calcitonin as a tumour marker points to:", lvl:1, opts:["Papillary carcinoma arising within the thyroid gland of a woman", "Follicular carcinoma arising within the thyroid gland of an adult", "Medullary carcinoma of thyroid", "Anaplastic carcinoma arising within the thyroid of an elderly patient"], a:2, r:"**Calcitonin: medullary carcinoma of thyroid.** {BK} (Sec. XIX)"},
      {q:"Alpha-fetoprotein is associated with:", lvl:2, opts:["Liver cell cancer and nonseminomatous germ cell tumours", "Medullary carcinoma of the thyroid and phaeochromocytoma", "Multiple myeloma and the other monoclonal gammopathies", "Ovarian carcinoma and carcinoma of the uterine endometrium"], a:0, r:"Alpha-Fetoprotein: liver cell cancer, nonseminomatous germ cell tumors of testis. {BK} (Sec. XIX)"},
      {q:"Human chorionic gonadotropin as a marker points to:", lvl:2, opts:["Medullary carcinoma of the thyroid and related neuroendocrine tumours", "Carcinomas of the colon, pancreas, lung, stomach and heart", "Multiple myeloma together with the other plasma cell dyscrasias", "Trophoblastic and nonseminomatous testicular tumours"], a:3, r:"Human chorionic gonadotropin: trophoblastic tumors, nonseminomatous testicular tumors. {BK} (Sec. XIX)"},
      {q:"Digital pathology is a shift from the microscope to:", lvl:1, opts:["Analysis of circulating tumour DNA extracted from the patient's blood", "Computer analysis of digital images", "Direct naked eye examination of the resected surgical specimen", "Automated measurement of serum tumour markers by immunoassay"], a:1, r:"It is a shift from diagnosis at the microscope to diagnosis based on computer analysis of digital images. (Sec. XX)"},
      {q:"Which is not listed as a use of AI image analysis in digital pathology?", lvl:2, opts:["Grading of prostate cancer from the scanned histological sections", "Assessing transplant rejection in a biopsy of the grafted organ", "Predicting the patient's response to cytotoxic chemotherapy", "Assessing the degree of fibrosis present in a liver biopsy specimen"], a:2, r:"The listed uses are predicting the site of PD neoplasms, grading of prostate cancer, transplant rejection and fibrosis in liver biopsy. (Sec. XX)"},
      {q:"The problem encountered with digital pathology is that it:", lvl:2, opts:["Needs a lot of memory or a great storage system", "Cannot produce images of sufficient resolution for any diagnosis", "Destroys the original glass slide during the scanning process", "Requires the patient to attend the laboratory in person each time"], a:0, r:"Problem encountered: needs a lot of memory or a great storage system. {OT} (Sec. XX)"},
      {q:"PCR-based evaluation in cancer diagnosis distinguishes:", lvl:2, opts:["Benign from malignant on the basis of the cellular morphology", "Epithelial from mesenchymal on the basis of the intermediate filament", "Primary from metastatic on the basis of the anatomical location", "Monoclonal from polyclonal"], a:3, r:"PCR-based evaluation (monoclonal vs polyclonal). (Sec. XXI)"},
      {q:"The thermal cycler in PCR subjects the sample to temperatures that:", lvl:2, opts:["Denature, anneal and extend the DNA", "Fix, dehydrate and then embed the tissue within paraffin wax", "Lyse the cells, precipitate the protein and discard the nucleic acid", "Fragment the chromosomes into evenly sized pieces for sequencing"], a:0, r:"The sample is subjected to various temperatures that may denature, anneal, and extend the DNA. (Sec. XXI)"},
      {q:"FISH is used to detect:", lvl:1, opts:["The total quantity of protein expressed by the tumour cells", "Translocations and gene fusions", "The metabolic activity of the tumour measured as glucose uptake", "The depth to which the tumour has invaded the underlying wall"], a:1, r:"Cytogenetic analysis of FISH detects translocations, and can check for **translocation or gene fusion**. (Sec. XXI)"},
      {q:"In FISH the probes:", lvl:1, opts:["Fluoresce", "Are visualised by a brown enzymatic reaction product on the slide", "Are detected by the emission of beta particles from an isotope", "Change the colour of the surrounding cytoplasm to a deep blue"], a:0, r:"In FISH, we use different probes; these probes may fluoresce. (Sec. XXI)"},
      {q:"DNA microarrays map:", lvl:2, opts:["The entire genome", "Only the single nucleotide polymorphisms scattered across the genome", "Only the copy number variations present within the tumour genome", "Only the protein products expressed by the cells being studied"], a:0, r:"In DNA microarrays, you map the entire genome into the following microarrays. (Sec. XXI)"},
      {q:"SNP arrays map:", lvl:2, opts:["The entire genome including every coding and non-coding region", "Copy number variations", "The complete set of proteins expressed within the tumour cells", "The metabolites present within the cytoplasm of the tumour cells"], a:1, r:"In SNP, you only map the copy number variations. {OT} (Sec. XXI)"},
      {q:"Which technique is described as not common in the Philippines?", lvl:1, opts:["Polymerase chain reaction performed on a standard thermal cycler", "DNA microarrays", "Immunohistochemistry performed on paraffin embedded tissue", "Fine needle aspiration performed under ultrasound guidance"], a:1, r:"DNA microarrays are **not common in the Philippines**. {OT} (Sec. XXI)"},
      {q:"NMYC amplification with chromosome 1p deletion is prognostic in:", lvl:1, opts:["Neuroblastoma", "Oligodendroglioma arising within the frontal lobe of the brain", "Chronic myeloid leukaemia arising in a middle aged adult patient", "Acute promyelocytic leukaemia presenting with a bleeding diathesis"], a:0, r:"**NMYC amplification and chromosome 1p deletion (neuroblastoma).** (Sec. XXII)"},
      {q:"Loss of 1p and 19q is prognostic in:", lvl:1, opts:["Oligodendroglioma", "Neuroblastoma arising within the adrenal medulla of a young child", "Follicular lymphoma arising within the lymph nodes of an adult", "Hepatocellular carcinoma arising in a cirrhotic liver of an adult"], a:0, r:"Loss of 1p & 19q (oligodendroglioma). (Sec. XXII)"},
      {q:"Minimal residual disease is detected by:", lvl:1, opts:["PCR-based amplification of nucleic acid sequences", "Routine microscopic examination of a stained bone marrow smear", "Measurement of the serum concentration of a protein tumour marker", "Positron emission tomography performed after an injection of tracer"], a:0, r:"**PCR-based amplification of nucleic acid sequences**, for example BCR-ABL for residual leukemia cells in AML. (Sec. XXII)"},
      {q:"Germline mutations in tumour suppressor genes:", lvl:2, opts:["Protect the patient against the later development of any cancer", "Increase the risk of developing cancer", "Have no measurable effect upon the lifetime risk of malignancy", "Cause cancer only when the patient is also exposed to radiation"], a:1, r:"Germline mutations in tumor suppressor genes = increased risk of developing cancer. (Sec. XXIII)"},
      {q:"Which two examples of germline predisposition are given in the trans?", lvl:1, opts:["The BCR-ABL fusion gene and the PML-RARA fusion gene together", "Rearrangements of ALK together with activating mutations of BRAF", "BRCA1 and 2, and the RET proto-oncogene", "Amplification of NMYC together with deletion of chromosome 1p"], a:2, r:"The examples are BRCA1 & 2 and the **RET proto-oncogene**. (Sec. XXIII)"},
      {q:"Patients found to carry a germline mutation may undergo:", lvl:2, opts:["Immediate cytotoxic chemotherapy even in the absence of a tumour", "Aggressive screening, prophylactic surgery and genetic counseling", "Lifelong radiotherapy delivered to the organ that is most at risk", "No intervention at all, since the mutation cannot be acted upon"], a:1, r:"When you see these germline mutations you may do **aggressive screening, prophylactic surgery and genetic counseling**. (Sec. XXIII)"},
      {q:"Patients with a FAP mutation undergo prophylactic:", lvl:2, opts:["Colectomy", "Bilateral mastectomy to prevent the development of breast cancer", "Total thyroidectomy to prevent medullary carcinoma of the thyroid", "Bilateral oophorectomy to prevent the development of ovarian cancer"], a:0, r:"Patients with FAP mutation undergo prophylactic colectomy to prevent colon cancer. {OT} (Sec. XXIII)"},
      {q:"The PML-RARA fusion gene is found in:", lvl:1, opts:["Chronic myeloid leukaemia presenting with a very high white count", "Lung adenocarcinoma arising in a patient who has never smoked", "Melanoma arising within the skin of a chronically sun exposed site", "Acute promyelocytic leukemia"], a:3, r:"PML-RARA fusion gene (APML). (Sec. XXIV)"},
      {q:"The BCR-ABL fusion gene is found in:", lvl:1, opts:["Acute promyelocytic leukaemia presenting with a coagulopathy", "Melanoma arising within the choroid of the eye of an adult", "CML and AML", "Colon adenocarcinoma arising from a pre-existing tubular adenoma"], a:2, r:"BCR-ABL fusion gene (CML, AML). (Sec. XXIV)"},
      {q:"ALK rearrangements are targeted in:", lvl:1, opts:["Lung cancer", "Melanoma arising on the trunk of a middle aged adult patient", "Colon adenocarcinoma arising in the sigmoid portion of the bowel", "Hairy cell leukaemia presenting with splenomegaly and pancytopenia"], a:0, r:"**ALK rearrangements (Lung).** (Sec. XXIV)"},
      {q:"Liquid biopsies assess:", lvl:2, opts:["A core of solid tumour tissue obtained with a wide bore needle", "The fluid aspirated from a cyst found within the tumour itself", "Circulating tumour cells or cell-free DNA shed into the blood", "The lymphatic fluid draining from the region of the primary tumour"], a:2, r:"They assess circulating tumor cells or cell-free DNA shed from dying tumor cells into the blood (ctDNA). (Sec. XXIV)"},
      {q:"Detecting driver mutations on liquid biopsy is useful because they are:", lvl:3, opts:["Always completely resistant to every available targeted agent", "Targetable oncoproteins", "Present only in cells that have already undergone apoptotic death", "Found exclusively within the germline rather than within the tumour"], a:1, r:"Driver mutations lead to targetable oncoproteins, allowing personalized medicine. (Sec. XXIV)"},
      {q:"Liquid biopsies also allow detection of:", lvl:2, opts:["The exact histological grade of the primary tumour in the body", "The early emergence of new genetic variants", "The precise anatomical location of every metastatic deposit", "The total volume of tumour tissue present within the patient"], a:1, r:"They catch the **early emergence of new genetic variants**, so you can be more proactive. (Sec. XXIV)"},
      {q:"Quantifying all RNAs expressed in a cell population gives the:", lvl:1, opts:["Proteome, which is the complete set of proteins within the cell", "Metabolome, which is the complete set of metabolites in the cell", "Epigenome, which is the set of chemical marks upon the DNA", "Transcriptome"], a:3, r:"Quantify all RNAs expressed in a cell population (transcriptome). (Sec. XXV)"},
      {q:"Taking a snapshot of all the cell's metabolites gives the:", lvl:1, opts:["Metabolome", "Transcriptome, which is the complete set of RNAs in the cell", "Proteome, which is the complete set of proteins within the cell", "Genome, which is the complete DNA sequence within the cell"], a:0, r:"Take a snapshot of all the cell's metabolites (Metabolome). (Sec. XXV)"},
      {q:"The Circos plot provides:", lvl:2, opts:["A measure of the metabolic activity of the tumour over time", "A snapshot of all genetic alterations in a particular tumour", "A map of the anatomical distribution of all metastatic deposits", "A ranking of the available treatment options by expected benefit"], a:1, r:"It provides a snapshot of all the genetic alterations in a particular tumor (Circos plot). (Sec. XXV)"},
      {q:"DNA sequencing is preferred over RNA sequencing because:", lvl:2, opts:["DNA is more stable than RNA", "RNA sequencing is considerably more expensive to perform routinely", "RNA cannot be extracted from formalin fixed paraffin embedded tissue", "DNA sequencing gives information about protein expression levels"], a:0, r:"We do DNA sequencing more than RNA sequencing because DNA is more stable than RNA; RNA sequencing is for research. (Sec. XXV)"},
      {q:"Targeted sequencing can detect a mutation present in as few as:", lvl:1, opts:["Fifty percent of the tumour cells within the sampled specimen", "5% of tumour cells", "Ninety percent of the tumour cells within the sampled specimen", "Twenty five percent of the tumour cells within the specimen"], a:1, r:"Targeted sequencing is used routinely to detect any mutation that might be present in as few as 5% of tumor cells. (Sec. XXV)"},
      {q:"The paradigm shift described in the trans places:", lvl:3, opts:["Histopathologic diagnosis above every molecular consideration", "Imaging findings above both molecular and histological assessment", "Clinical staging above both molecular and histological assessment", "Molecular targets above histopathologic diagnosis"], a:3, r:"**Paradigm shift: molecular targets > histopathologic diagnosis.** (Sec. XXV)"},
      {q:"BRAF mutations are found in all of the following except:", lvl:2, opts:["Melanoma arising within the skin of a chronically sun exposed site", "Papillary thyroid carcinoma arising in the gland of a young woman", "Langerhans cell histiocytosis and also in hairy cell leukaemia", "Chronic myeloid leukaemia"], a:3, r:"BRAF mutations occur in melanoma, PTC, colon adenocarcinoma, Langerhans cell histiocytosis and hairy cell leukemia. (Sec. XXVI)"},
      {q:"Despite a shared BRAF mutation, a BRAF inhibitor:", lvl:3, opts:["Will not be effective among all of these cancers", "Will be equally effective in every tumour that carries the mutation", "Is contraindicated in melanoma although it works in colon cancer", "Works only when the tumour also carries a RAS mutation as well"], a:0, r:"If you give a BRAF inhibitor, it will not be effective among all of these cancers, as colon adenocarcinoma compared with melanoma shows. (Sec. XXVI)"},
      {q:"The endpoint of the BRAF discussion is that:", lvl:3, opts:["Morphology has been made entirely obsolete by molecular testing", "Every BRAF mutated tumour should be treated in the same way", "Histologic and morphologic characteristics still matter", "Molecular testing should be abandoned in favour of morphology"], a:2, r:"Even if we progress to molecular nowadays, it is still important to assess and consider histologic or morphologic characteristics of your tumours. (Sec. XXVI)"}
    ]},
    {key:"cases", label:"Clinical Application", items:[
      {q:"A 58-year-old smoker has a central lung mass, a serum calcium of `13.2` mg/dL and a suppressed PTH. Which tumour product explains the calcium?", lvl:3, opts:["PTHRP from a squamous cell carcinoma", "Calcitonin released from a medullary carcinoma of the thyroid gland", "Ectopic corticotropin released from a small cell lung carcinoma", "Vitamin D produced by macrophages within a granulomatous reaction"], a:0, r:"**Squamous cell carcinoma of the lungs** is notorious for hypercalcaemia through **PTHRP**, which has partial homology to PTH. (Sec. V)"},
      {q:"A 62-year-old with a small central lung mass has raised cortisol, raised corticotropin and raised POMC. The diagnosis is:", lvl:3, opts:["Pituitary Cushing disease arising from a corticotroph microadenoma", "Adrenal Cushing syndrome arising from an adrenocortical adenoma", "Exogenous Cushing syndrome caused by prescribed corticosteroids", "Paraneoplastic Cushing syndrome from small cell carcinoma"], a:3, r:"Both POMC and corticotropin raised points to a **paraneoplastic syndrome**, and the major underlying cancer is **small cell carcinoma of the lungs**. (Sec. V)"},
      {q:"A 55-year-old has dark, velvety thickening of the axillae appearing over three months. The next step is to:", lvl:3, opts:["Reassure the patient that this is a benign age related change", "Work up the GI tract", "Start a potent topical corticosteroid and review in three months", "Perform a skin biopsy of the lesion and take no further action"], a:1, r:"Acanthosis nigricans in a patient over 40 means you **work up the GI tract**, since **gastric carcinoma** can present with it. (Sec. VII)"},
      {q:"A 60-year-old develops dozens of brown, stuck-on lesions on the back within weeks. This is:", lvl:3, opts:["The Leser-Trelat sign, suggesting GI malignancy", "An entirely normal ageing change requiring no investigation at all", "Multiple melanomas arising simultaneously across the trunk", "A drug eruption caused by a recently prescribed medication"], a:0, r:"The sudden or rapid appearance of multiple seborrheic keratoses is the **Leser-Trelat sign**, which suggests a **GI malignancy**. (Sec. VII)"},
      {q:"A 65-year-old with pancreatic carcinoma develops a tender cord in one calf vein, which resolves, then another in the opposite arm. This is:", lvl:3, opts:["The Trousseau phenomenon", "Nonbacterial thrombotic endocarditis affecting the mitral valve", "Disseminated intravascular coagulation with consumption of factors", "Hypertrophic osteoarthropathy affecting the distal long bones"], a:0, r:"**Migratory thrombophlebitis** in a deep-seated malignancy such as **pancreatic carcinoma**, where mucins activate the clotting system. (Sec. IX)"},
      {q:"A patient with advanced mucin-secreting adenocarcinoma has a new stroke and a mitral vegetation with sterile blood cultures. The diagnosis is:", lvl:3, opts:["Infective endocarditis caused by a fastidious organism not yet grown", "Rheumatic valvular disease with superimposed thrombus formation", "Nonbacterial thrombotic endocarditis", "Libman-Sacks endocarditis caused by systemic lupus erythematosus"], a:2, r:"Bland, sterile fibrinous vegetations form on the **left-sided valves** in **mucin-secreting adenocarcinomas**, and are **potential sources of emboli**. (Sec. IX)"},
      {q:"A patient with acute promyelocytic leukaemia bleeds from venepuncture sites with a prolonged PT and low fibrinogen. This is:", lvl:3, opts:["Immune thrombocytopenic purpura caused by antiplatelet antibodies", "Disseminated intravascular coagulation", "Vitamin K deficiency caused by prolonged broad spectrum antibiotics", "Haemophilia A unmasked by the stress of the acute illness"], a:1, r:"DIC is most often seen in patients with acute promyelocytic leukemia and prostatic adenocarcinoma. (Sec. IX)"},
      {q:"A lung cancer patient has painful swollen ankles and clubbed fingers, with periosteal new bone on X-ray. This is:", lvl:3, opts:["Metastatic bone disease involving the distal ends of the long bones", "Hypertrophic osteoarthropathy", "Gouty arthritis precipitated by the rapid turnover of tumour cells", "Septic arthritis complicating neutropenia after chemotherapy"], a:1, r:"**Hypertrophic osteoarthropathy and clubbing** is seen with **bronchogenic carcinoma**, with periosteal new bone formation of the distal ends of long bones. (Sec. VIII)"},
      {q:"An advanced gastric cancer patient has lost 18 kg despite eating normally, with wasted temples and shoulders. This is:", lvl:3, opts:["Cancer cachexia", "Simple starvation caused by inadequate oral intake of calories", "Hyperthyroidism caused by an unrecognised autonomous thyroid nodule", "Malabsorption caused by bacterial overgrowth in the small bowel"], a:0, r:"Cachexia is unexplained by a decrease in food intake, with a **hypermetabolic state** and **loss of muscle mass** as the cardinal symptom. (Sec. III)"},
      {q:"That same patient dies of respiratory failure. The mechanism linked to cachexia is:", lvl:4, opts:["Massive pulmonary embolism arising from a deep venous thrombosis", "Obstruction of the main bronchus by direct tumour extension", "Pleural effusion compressing the lung and reducing its volume", "Atrophy of the diaphragm and respiratory muscles"], a:3, r:"Mortality is due to atrophy of diaphragm or respiratory muscles. (Sec. III)"},
      {q:"A renal tumour is 3.5 cm, confined to the kidney, with no nodal or distant disease. Its T category is:", lvl:3, opts:["T4, because any renal tumour invading the capsule is advanced", "T2, because the tumour measures more than two centimetres across", "T1", "T3, because renal tumours are staged differently from other organs"], a:2, r:"In the renal staging shown, T1 is a tumour of 4 cm or less. (Sec. XII)"},
      {q:"A colon cancer is 2 cm across but has invaded through the muscularis propria into the pericolic fat. Compared with a 6 cm mucosal tumour, its T category is:", lvl:4, opts:["Lower, because the tumour itself is considerably smaller in diameter", "Identical, because T is determined by diameter in every organ", "Impossible to assign without knowing the nodal status as well", "Higher, because colon T reflects depth rather than size"], a:3, r:"The T only increases in colon cancer if the invasion is deeper, that is the depth of tumour invasion through the layers of the bowel wall. {HL} (Sec. XII)"},
      {q:"A lung cancer patient is found to have a liver deposit. The stage is:", lvl:3, opts:["Stage one, provided that the primary lung lesion is still small", "Stage two, provided that the regional lymph nodes are not involved", "Stage three, because liver deposits are counted as regional spread", "Stage IV"], a:3, r:"Once distant metastasis is present, the patient is automatically classified as having Stage IV cancer. (Sec. XII)"},
      {q:"A pathologist receives a 0.4 cm fragment from a 9 cm breast mass and reports benign tissue. The problem is that the specimen was not:", lvl:4, opts:["Properly preserved in ten percent neutral buffered formalin solution", "Representative", "Accompanied by any of the relevant clinical history of the patient", "Sectioned thinly enough for the features to be seen down the microscope"], a:1, r:"If you have a 10 cm tumour and you only get 0.5 cm, it won't be a representative of the tumour. (Sec. XIII)"},
      {q:"A bone biopsy from a site of recent trauma is reported as osteosarcoma. What was most likely missing?", lvl:4, opts:["The clinical history of a healing fracture", "The second opinion of a specialist musculoskeletal pathologist", "An immunohistochemical panel to confirm the osteoblastic lineage", "A radiograph of the contralateral limb taken for direct comparison"], a:0, r:"A biopsy of a healed fracture will look like osteosarcoma, and the pathologist **will mistakenly report this tissue as cancerous**. (Sec. XIII)"},
      {q:"A post-radiotherapy biopsy shows enlarged cells with dark nuclei. Without the history this would be called:", lvl:4, opts:["Entirely normal tissue with no abnormality worth reporting at all", "An acute inflammatory process requiring antimicrobial treatment", "An artefact of processing requiring the specimen to be recut", "Malignant"], a:3, r:"Post-radiation cells look **anaplastic and darkly staining**, so usually, it would be malignant automatically. (Sec. XIII)"},
      {q:"During a breast lumpectomy the surgeon wants to know within minutes whether the lesion is malignant. The method is:", lvl:3, opts:["Routine paraffin processing with sections read on the following day", "Frozen section", "Fine needle aspiration cytology performed in the outpatient clinic", "Immunohistochemistry for oestrogen and progesterone receptors"], a:1, r:"**Frozen Section permits histologic evaluation within minutes**, while the patient is still in the OR. (Sec. XIV)"},
      {q:"A skin cancer excision in plastic surgery needs margin assessment before closure. The method is:", lvl:3, opts:["Fine needle aspiration of the wound bed with cytological assessment", "Frozen section of the margins", "Measurement of serum tumour markers immediately after excision", "Flow cytometry performed on a suspension made from the specimen"], a:1, r:"Frozen sections evaluate **surgical margins**, particularly in **plastic surgery**, so the surgeon can **remove an additional margin**. (Sec. XIV)"},
      {q:"A thyroid nodule needs sampling in the clinic without an operation. The procedure is:", lvl:3, opts:["Excisional biopsy performed under general anaesthesia in theatre", "Fine needle aspiration", "Core needle biopsy of the entire gland including both of its lobes", "Total thyroidectomy with subsequent histological examination"], a:1, r:"Needle aspiration is commonly used in the breast, thyroid, salivary glands and lymph nodes, and is **minimally invasive** with **rapid results**. (Sec. XV)"},
      {q:"That aspirate shows malignant cells, but the report cannot say whether the tumour is invasive. Why?", lvl:4, opts:["The aspirate was not placed into the correct preservative solution", "The needle used was of too small a bore to obtain enough cells", "Cytology shows cells without the surrounding tissue architecture", "Cytology specimens cannot be stained with haematoxylin and eosin"], a:2, r:"You cannot really determine whether the tumor is invasive from a needle aspiration specimen, unlike in a biopsy specimen. (Sec. XV)"},
      {q:"A pleural effusion in a patient with known carcinoma is sent for cytology. This works because:", lvl:3, opts:["Tumour cells actively migrate into the pleural space to escape", "The effusion fluid dissolves the tumour and releases its antigens", "Tumour cells shed into fluids", "Pleural fluid always contains circulating tumour DNA fragments"], a:2, r:"Cytologic smears use tumour cells shed into fluids or easily accessible areas, including **pleural effusion**. (Sec. XVI)"},
      {q:"A metastasis in the brain of unknown origin stains brown for thyroglobulin. The primary is in the:", lvl:3, opts:["Prostate, which is the commonest source of occult metastatic disease", "Thyroid", "Lung, which is the commonest primary site for brain metastases", "Breast, which commonly spreads to the central nervous system"], a:1, r:"If it appears brown for thyroglobulin, then it is from the thyroid. (Sec. XVII)"},
      {q:"An undifferentiated tumour is CK negative and CD positive. Its lineage is:", lvl:3, opts:["Epithelial, since undifferentiated tumours are usually carcinomas", "Lymphoid", "Muscle, which would be expected to express desmin on staining", "Neural, which would be expected to express glial fibrillary protein"], a:1, r:"The specimens are **CK-** and **CD+**, so clusters of differentiation identify it as **lymphoid**. (Sec. XVII)"},
      {q:"An IHC slide shows brown staining of both the tumour cells and the surrounding lymphocytes. You should:", lvl:4, opts:["Compare with the H&E and judge only the cells of interest", "Report the stain as positive without any further qualification at all", "Discard the slide and request a completely fresh specimen", "Report the stain as negative because of the background staining"], a:0, r:"You always have to compare it to your H&E slide and compare it with cells of interest, which are the neoplastic or tumour cells. {OT} (Sec. XVII)"},
      {q:"A breast carcinoma is strongly positive for oestrogen and progesterone receptors. The implication is:", lvl:3, opts:["Oral medications can be given", "That only cytotoxic chemotherapy will be of any benefit at all", "That the tumour is by definition of a very high histological grade", "That immunohistochemistry has no bearing on the treatment chosen"], a:0, r:"If the patient is positive for estrogen and progesterone, oral medications can be given. (Sec. XVII)"},
      {q:"A marrow aspirate is sent to characterise a suspected leukaemia. The right tube and technique are:", lvl:3, opts:["A plain red top tube for immunohistochemistry on the clot", "An EDTA purple top tube for flow cytometry", "A citrate blue top tube for polymerase chain reaction analysis", "A formalin pot for routine paraffin embedding and sectioning"], a:1, r:"Samples for flow cytometry are collected in the purple top (EDTA) tubes, or bone marrow specimens, and flow cytometry is for liquid tumours. (Sec. XVIII)"},
      {q:"You need to assess five surface antigens on the same leukaemic cells simultaneously. The method is:", lvl:4, opts:["Immunohistochemistry performed on five separate serial sections", "Fluorescence in situ hybridization using five differently coloured probes", "Flow cytometry", "Polymerase chain reaction using five different primer pairs at once"], a:2, r:"In flow cytometry multiple antigens can be assessed simultaneously on individual cells, while IHC assesses one specific antigen. {OT} (Sec. XVIII)"},
      {q:"Carcinoembryonic antigen is high before colectomy and remains high two months after. This suggests:", lvl:3, opts:["Residual tumour, so imaging studies should follow", "That the operation was curative and no further action is needed", "That the assay result must be a laboratory error of some kind", "That the marker is simply unreliable and should not be repeated"], a:0, r:"After surgery you expect a decrease; but what if it is still high? Then maybe there is still cancer or a tumour. You may do other imaging studies. {OT} (Sec. XIX)"},
      {q:"A 68-year-old man has a PSA of `6` ng/mL. The correct interpretation is:", lvl:3, opts:["Work up for prostate cancer, but BPH and prostatitis also raise it", "Prostate cancer is confirmed and treatment should begin at once", "Prostate cancer is excluded because the value is only mildly raised", "The result is meaningless because PSA cannot be measured reliably"], a:0, r:"PSA has **limited sensitivity and specificity**, and it may also increase in benign conditions like BPH and prostatitis. (Sec. XIX)"},
      {q:"A woman has a pelvic mass and a raised CA-125. The likely origin is:", lvl:3, opts:["The breast, which commonly metastasises to the pelvic organs", "Ovarian", "The colon, which commonly presents as a palpable pelvic mass", "The endometrium, which is the commonest gynaecological cancer"], a:1, r:"CA-125 is used for ovarian carcinoma. {HL} (Sec. XIX)"},
      {q:"A woman has a positive pregnancy test, no fetus on ultrasound and grape-like vesicles. After evacuation hCG stays high. This means:", lvl:4, opts:["That the pregnancy test used was faulty and should be repeated", "That a normal intrauterine pregnancy is still present and viable", "Remaining molar tissue or potential malignancy", "That the patient has developed an unrelated ovarian germ cell tumour"], a:2, r:"If hCG is persistently high despite removal, something is wrong, indicating **remaining molar tissues or potential malignancy**. (Sec. XIX)"},
      {q:"A lymph node shows a dense lymphoid proliferation. PCR shows a polyclonal pattern. This favours:", lvl:4, opts:["A reactive process rather than a lymphoma", "A high grade lymphoma arising from a germinal centre B cell", "A metastatic carcinoma that has effaced the nodal architecture", "An acute leukaemia that has infiltrated the lymph node tissue"], a:0, r:"PCR-based evaluation distinguishes **monoclonal from polyclonal**; monoclonality is the signature of neoplasia. (Sec. XXI)"},
      {q:"A leukaemia is in morphological remission but PCR still detects BCR-ABL transcripts. This is:", lvl:3, opts:["Complete molecular remission requiring no further treatment", "A false positive result that should simply be ignored entirely", "Evidence that the original diagnosis must have been incorrect", "Minimal residual disease"], a:3, r:"**Minimal residual disease (MRD)** is detected by **PCR-based amplification**, as with BCR-ABL for residual leukemia cells. (Sec. XXII)"},
      {q:"A child has a neuroblastoma with NMYC amplification and 1p deletion. These findings are used for:", lvl:3, opts:["Diagnosis alone, with no bearing upon the expected outcome", "Deciding the surgical approach to removing the primary tumour", "Prognosis, allowing stratification of patients", "Determining whether the tumour is benign or frankly malignant"], a:2, r:"**Genetic alterations allow stratification of patients**, and NMYC amplification with 1p deletion is the neuroblastoma example. (Sec. XXII)"},
      {q:"A woman learns she carries a BRCA1 mutation. Reasonable options include:", lvl:3, opts:["Immediate cytotoxic chemotherapy despite the absence of a tumour", "Nothing at all, because germline findings cannot be acted upon", "Lifelong radiotherapy delivered to both breasts as a preventive", "Aggressive screening, prophylactic surgery and genetic counseling"], a:3, r:"When you see these germline mutations you may do **aggressive screening, prophylactic surgery and genetic counseling**, as in the Angelina Jolie example. (Sec. XXIII)"},
      {q:"A patient with CML is treated with an agent directed against the fusion protein. The target is:", lvl:3, opts:["PML-RARA, which is the fusion found in acute promyelocytic leukaemia", "ALK, which is rearranged in a subset of lung adenocarcinomas", "BRAF, which is mutated in melanoma and in several other tumours", "BCR-ABL"], a:3, r:"BCR-ABL fusion gene (CML, AML) is the targetable lesion listed. (Sec. XXIV)"},
      {q:"A lung cancer progresses on targeted therapy and a repeat tissue biopsy is risky. The alternative is:", lvl:4, opts:["A liquid biopsy for circulating tumour DNA", "A repeat positron emission tomography scan of the whole body", "Measurement of the serum carcinoembryonic antigen concentration", "Flow cytometry performed on a sample of the peripheral blood"], a:0, r:"Liquid biopsies assess circulating tumor cells or cell-free DNA shed from dying tumor cells into the blood (ctDNA), and catch the **early emergence of new genetic variants**. (Sec. XXIV)"},
      {q:"A colon adenocarcinoma carries BRAF V600E. Should a BRAF inhibitor be expected to work as it does in melanoma?", lvl:4, opts:["Yes, because the same mutation always predicts the same response", "No, because the inhibitor is not effective across all BRAF tumours", "Yes, provided the dose is increased to compensate for the tissue", "No, because colon adenocarcinoma never carries a BRAF mutation"], a:1, r:"If you give a BRAF inhibitor, it will not be effective among all of these cancers, for example **colon adenocarcinoma as compared to melanoma**. (Sec. XXVI)"},
      {q:"A pathologist is asked whether molecular testing has made morphology obsolete. The correct answer is:", lvl:4, opts:["No, histologic and morphologic characteristics still matter", "Yes, because molecular targets now outrank every other consideration", "Yes, because immunohistochemistry has replaced all morphology", "No, because molecular testing is unavailable in the Philippines"], a:0, r:"Even if we progress to molecular nowadays, it is still important to assess and consider the histologic or morphologic characteristics of your tumours. (Sec. XXVI)"},
      {q:"A tumour is well differentiated but has already seeded the liver. Which carries the greater weight for prognosis?", lvl:4, opts:["The stage, because distant metastasis means Stage IV", "The grade, because differentiation reflects the tumour biology", "Both are weighted exactly equally in the prognostic assessment", "Neither, because prognosis depends only on the patient's age"], a:0, r:"Between grade and stage, STAGE is more clinically relevant, and M1 means automatic Stage IV. {HL} (Sec. XII)"},
      {q:"A patient asks why a tiny pituitary tumour made them so unwell while a large ovarian mass caused nothing. The explanation is:", lvl:4, opts:["The pituitary tumour must have been malignant while the other was benign", "Size is irrelevant because all tumours produce identical symptoms", "The ovarian mass must have been smaller than it appeared on imaging", "Location rather than size determines the clinical effects"], a:3, r:"Location is a critical determinant of the clinical effects of tumors, and a pituitary tumour causes effects **regardless of the size**. (Sec. II)"},
      {q:"A patient with a jaundiced sclera and a small pancreatic mass is diagnosed early. Why?", lvl:4, opts:["Pancreatic head tumours grow considerably faster than tail tumours", "The head of the pancreas lies against the common bile duct", "Pancreatic head tumours always produce a palpable abdominal mass", "Pancreatic head tumours release a highly specific circulating marker"], a:1, r:"The head lies on the C-shaped curve of the duodenum, so the tumour impinges on the common bile duct, leading to jaundice, and location is **life-saving**. (Sec. II)"},
      {q:"An endometrial tumour shows glands in some areas and solid sheets in others, roughly equally. This is:", lvl:3, opts:["Well differentiated, because recognisable glands are still present", "Poorly differentiated, because solid sheets are present anywhere", "Moderately differentiated", "Undifferentiated, because the pattern is not entirely uniform"], a:2, r:"Picture B is moderately differentiated, between the gland-forming and the solid-sheet extremes. (Sec. XI)"},
      {q:"Three regional nodes contain tumour instead of one. The effect on staging is:", lvl:3, opts:["A lower stage, because the primary tumour may be smaller", "No effect at all, because only distant spread alters the stage", "No effect, because nodal counts are recorded only for research", "A higher stage"], a:3, r:"The more lymph nodes affected, the higher the stage. {HL} (Sec. XII)"},
      {q:"A specimen arrives in a jar containing barely enough formalin to cover it. The problem is:", lvl:3, opts:["The specimen was taken from the wrong anatomical site altogether", "The 1:10 to 1:20 tissue-to-preservative ratio was not met", "The preservative used was the wrong chemical for this tissue type", "The specimen should have been sent fresh rather than in fixative"], a:1, r:"The appropriate ratio of tissue to preservative is usually 1:10 or 1:20, with **10% Neutral Buffered Formalin**. (Sec. XIII)"}
    ]}
  ],
  match: [
    {title:"Paraneoplastic syndrome to its classic cancer", pairs:[
      ["Cushing syndrome","Small cell carcinoma of the lung"],
      ["Hypercalcemia through PTHRP","Squamous cell carcinoma of the lung"],
      ["Acanthosis nigricans","Gastric carcinoma"],
      ["Leser-Trelat sign","GI malignancy"],
      ["Hypertrophic osteoarthropathy and clubbing","Bronchogenic carcinoma"],
      ["Myasthenia","Thymic neoplasms"],
      ["Trousseau phenomenon","Pancreatic carcinoma"],
      ["Disseminated intravascular coagulation","Acute promyelocytic leukemia"],
      ["Nonbacterial thrombotic endocarditis","Mucin-secreting adenocarcinoma"]
    ]},
    {title:"Tumour marker to its cancer", pairs:[
      ["PSA","Prostate cancer"],
      ["CA-125","Ovarian cancer"],
      ["CA-19-9","Colon and pancreatic cancer"],
      ["CA-15-3","Breast cancer"],
      ["Alpha-fetoprotein","Liver cell cancer"],
      ["Carcinoembryonic antigen","Colon carcinoma"],
      ["Human chorionic gonadotropin","Trophoblastic tumors"],
      ["Calcitonin","Medullary carcinoma of thyroid"],
      ["Catecholamine and metabolites","Pheochromocytoma"]
    ]},
    {title:"Laboratory method to the question it answers", pairs:[
      ["Frozen section","Benign or malignant, while the patient is still in the OR"],
      ["Needle aspiration","A superficial lump sampled without surgery"],
      ["Cytologic smear","Cells shed into a fluid"],
      ["Immunohistochemistry","The origin of an undifferentiated tumour"],
      ["Flow cytometry","The lineage of a leukaemia or lymphoma"],
      ["FISH","A translocation or gene fusion"],
      ["PCR","Monoclonal against polyclonal"],
      ["Liquid biopsy","A resistant clone emerging during treatment"]
    ]},
    {title:"Immunohistochemical antibody to what it identifies", pairs:[
      ["Cytokeratin","Epithelial origin"],
      ["Desmin","Muscle origin"],
      ["Intermediate filaments","Solid tumours"],
      ["PSA","Prostate origin"],
      ["Thyroglobulin","Thyroid origin"],
      ["Estrogen and progesterone","Breast cancer treatment choice"],
      ["HER2","Breast cancer treatment choice"],
      ["ALK","Lung cancer treatment choice"]
    ]},
    {title:"Genetic lesion to its cancer", pairs:[
      ["PML-RARA fusion gene","Acute promyelocytic leukemia"],
      ["BCR-ABL fusion gene","Chronic myeloid leukemia"],
      ["ALK rearrangement","Lung cancer"],
      ["BRAF mutation","Melanoma"],
      ["NMYC amplification with 1p deletion","Neuroblastoma"],
      ["Loss of 1p and 19q","Oligodendroglioma"],
      ["BRCA1 and 2 germline mutation","Breast cancer predisposition"],
      ["RET proto-oncogene germline mutation","Hereditary cancer predisposition"]
    ]},
    {title:"Term to its definition", pairs:[
      ["Grading","Degree of differentiation"],
      ["Staging","Extent of cancer spread"],
      ["T","Size of the primary lesion"],
      ["N","Regional lymph node involvement"],
      ["M","Distant metastasis"],
      ["Microadenoma","A pituitary adenoma of 1 cm or less"],
      ["Excisional biopsy","Removal of the mass as a whole"],
      ["Incisional biopsy","Removal of only a part of the mass"]
    ]}
  ]
}});

(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PATHO20|m7.3", value:{title:"M7.3 Summary Tables", tables:[
    {title: "Location decides the clinical picture", head: ["Tumour", "Why location matters", "Consequence"], rows: [
      ["Pituitary adenoma", "A microadenoma of 1 cm or less still impinges on the gland", "Hypopituitarism, regardless of size"],
      ["Thyroid tumour", "Hormones act distant to the gland", "Metabolism, weight and thermal regulation are affected"],
      ["Colon cancer", "The lumen is narrowed", "Obstruction, pain, and intussusception with the tumour as lead point"],
      ["Head of pancreas", "It lies against the common bile duct", "Jaundice early, so diagnosis is early"],
      ["Tail of pancreas", "No vital structure lies against it", "Grows fast with no manifestations, and is hard to diagnose"]
    ]},
    {title: "Cancer cachexia", head: ["Item", "Detail"], rows: [
      ["Definition", "A hypermetabolic state with loss of muscle mass, unexplained by decreased intake"],
      ["Cardinal symptom", "Loss of muscle mass, with or without loss of fat"],
      ["Manifestations", "Weight loss, fatigue, muscle atrophy, anemia, anorexia, edema"],
      ["Frequency", "50% of cancer patients, in advanced GI, pancreatic and lung cancers"],
      ["Death", "30% of cases, from atrophy of the diaphragm or respiratory muscles"],
      ["Cytokines", "TNF-alpha, IL-1 and IL-6; targeting them does not reverse cachexia"],
      ["Fat", "Increased lipolysis from a lipid mobilizing factor in serum and urine"],
      ["Brown fat", "Increased lipolysis and increased thermogenesis"]
    ]},
    {title: "Paraneoplastic syndromes by group", head: ["Group", "Syndromes"], rows: [
      ["Endocrinopathies", "Cushing syndrome, SIADH, hypercalcemia, hypoglycemia, polycythemia"],
      ["Nerve and muscle", "Myasthenia, disorders of the central and peripheral nervous systems"],
      ["Dermatologic", "Acanthosis nigricans, dermatomyositis"],
      ["Osseous and articular", "Hypertrophic osteoarthropathy and clubbing of the fingers"],
      ["Vascular and haematologic", "Trousseau phenomenon, DIC, nonbacterial thrombotic endocarditis"],
      ["Others", "Nephrotic syndrome from tumour antigens and immune complexes"]
    ]},
    {title: "Syndrome to classic cancer", head: ["Syndrome", "Cancer"], rows: [
      ["Cushing syndrome", "Small cell carcinoma of the lung, with POMC and corticotropin both raised"],
      ["Hypercalcemia", "Squamous cell carcinoma of the lung, through PTHRP"],
      ["Acanthosis nigricans", "Gastric carcinoma, so work up the GI tract over age 40"],
      ["Leser-Trelat sign", "GI malignancy, from sudden seborrhoeic keratoses"],
      ["Hypertrophic osteoarthropathy", "Bronchogenic carcinoma, in 1 to 10% of lung cancer"],
      ["Trousseau phenomenon", "Pancreatic carcinoma, through mucins"],
      ["DIC", "Acute promyelocytic leukemia and prostatic adenocarcinoma"],
      ["Nonbacterial thrombotic endocarditis", "Mucin-secreting adenocarcinoma, left-sided valves"]
    ]},
    {title: "Grading against staging", head: ["Feature", "Grading", "Staging"], rows: [
      ["Measures", "Degree of differentiation", "Extent of cancer spread"],
      ["Determined by", "Microscopy", "Surgery or imaging"],
      ["Depends on", "Cytologic appearance, mitoses, architecture", "Tumor size, nodal status, metastases"],
      ["Clinical value", "Less useful", "More useful clinically"],
      ["System", "Well, moderately or poorly differentiated", "AJCC, on the TNM system"]
    ]},
    {title: "The TNM system", head: ["Letter", "Meaning", "Key point"], rows: [
      ["T", "Size of the primary lesion", "As T increases size increases, except colon cancer where T is depth of invasion"],
      ["N", "Regional lymph nodes", "The more nodes affected, the higher the stage"],
      ["M", "Distant metastasis", "M0 is none; M1 means automatic Stage IV"],
      ["Overall", "Stage groups I to IV", "The AJCC tallies T, N and M into one stage"]
    ]},
    {title: "The specimen", head: ["Requirement", "Detail"], rows: [
      ["Adequate and representative", "0.5 cm from a 10 cm tumour does not represent it"],
      ["Properly preserved", "10% Neutral Buffered Formalin"],
      ["Ratio", "Tissue to preservative 1:10 or 1:20"],
      ["Clinical data", "Radiation change and healing fracture both mimic malignancy"]
    ]},
    {title: "Kinds of biopsy", head: ["Type", "What is taken", "Use"], rows: [
      ["Bone marrow", "A core of marrow", "Suspected leukemia"],
      ["Excisional", "The mass as a whole", "A small lesion"],
      ["Incisional", "Only a part of the mass", "A large or fixed mass"],
      ["Core needle", "Tissue along the needle path", "Breast lesions, outpatient"],
      ["Sentinel node", "The first draining node", "Breast cancer"],
      ["Frozen section", "Tissue read within minutes", "Breast tumours, sentinel nodes and surgical margins"]
    ]},
    {title: "Immunohistochemistry against flow cytometry", head: ["Feature", "IHC", "Flow cytometry"], rows: [
      ["Antigens per run", "One", "Multiple at the same time"],
      ["Antibody carries", "An enzyme such as peroxidase", "A fluorescent dye"],
      ["Specimen", "A tissue section", "A cell suspension, EDTA purple top tube or marrow"],
      ["Best for", "Solid tumours and metastases of unknown origin", "Liquid tumours, lymphomas, leukaemias, myeloid neoplasms"],
      ["Reading", "Brown is positive, blue is negative", "Gating on a dot plot"]
    ]},
    {title: "Tumour markers", head: ["Marker", "Cancer", "Caveat"], rows: [
      ["PSA", "Prostate", "Also raised in BPH and prostatitis; cut-off above 4 mg/ml"],
      ["CA-125", "Ovarian", "Starred in the trans"],
      ["CA-19-9", "Colon and pancreatic", "From Robbins Table 7.12"],
      ["CA-15-3", "Breast", "From Robbins Table 7.12"],
      ["Alpha-fetoprotein", "Liver cell cancer and nonseminomatous germ cell tumours", "Also made by normal cells"],
      ["Carcinoembryonic antigen", "Colon, pancreas, lung, stomach", "Used to detect recurrence after resection"],
      ["hCG", "Trophoblastic and nonseminomatous testicular tumours", "Persistent elevation after evacuation means residual mole or malignancy"],
      ["Calcitonin", "Medullary carcinoma of thyroid", "From Robbins Table 7.12"]
    ]},
    {title: "Molecular methods", head: ["Method", "What it answers"], rows: [
      ["PCR", "Monoclonal against polyclonal, and minimal residual disease"],
      ["FISH", "Translocations and gene fusions, using fluorescent probes"],
      ["DNA microarray", "Maps the entire genome; not common in the Philippines"],
      ["SNP array", "Maps copy number variations, genome-wide, many genes at once"],
      ["Liquid biopsy", "Circulating tumour cells and ctDNA, driver mutations, new variants"],
      ["Targeted sequencing", "Mutations present in as few as 5% of tumour cells"]
    ]},
    {title: "Targetable lesions", head: ["Lesion", "Cancer"], rows: [
      ["PML-RARA fusion gene", "Acute promyelocytic leukemia"],
      ["BCR-ABL fusion gene", "Chronic myeloid leukemia and acute myeloid leukemia"],
      ["ALK rearrangements", "Lung"],
      ["BRAF mutation", "Melanoma, and also PTC, colon adenocarcinoma, Langerhans cell histiocytosis and hairy cell leukemia"]
    ]}
  ]
}});

if (window.__dcApplyPatches) window.__dcApplyPatches();
