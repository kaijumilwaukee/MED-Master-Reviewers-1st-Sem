// PHARM20 Midterms M15 Cancer Chemotherapy
(window.MODULE_PATCHES = window.MODULE_PATCHES || []).push({code: "PHARM20", module:
{ id: "m15", short: "M15 · Cancer Chemotherapy",
  meta: "Module 15 · Dr. Alan Christopher Canlapan · August 25, 2026",
  look: "vivid",
  sections: [
  { id:"m15-s1", n:"I", title:"The Burden of Cancer and What Cancer Is", blocks:[
    {t:"note", label:"Source note", text:"Built from the notes of the discussion by Dr. Alan Christopher Canlapan, with the Batch 2028 trans as the second source. Legend pills: brain for Must Know, notepad for Old Transes, book for Book, star for Highlighted. This is the longest trans in the Midterms set at 16 pages, and its last section is a drug-by-drug clinical pharmacology list that the lecturer flagged as not discussed but related to Table No. 1."},
    {t:"table", title:"Global impact, annual estimates {MK}", caption:"The worldwide picture.", head:["Measure","Figure"], rows:[
      ["**New cases**","Approximately `20 million` people are diagnosed with cancer worldwide each year"],
      ["**Mortality**","**Nearly `9.7 to 10 million` deaths annually**"],
      ["**Future outlook**","Global cases are projected to rise by `77%` by 2050, **driven by aging populations and lifestyle factors**"]
    ]},
    {t:"table", title:"The Philippine context, current estimates {MK}", caption:"The local picture.", head:["Measure","Figure"], rows:[
      ["**Incidence**","Over `150,000` new cases are detected in the Philippines annually"],
      ["**Mortality**","Approximately `90,000` Filipinos die from cancer each year"],
      ["**National ranking**","Cancer is the 2nd leading cause of death in the Philippines, **trailing only heart disease**"],
      ["**Top four cancers**","**Breast**, the **most common overall**, then **lung**, the leading cause of cancer death, then **colorectal**, then **liver**"]
    ]},
    {t:"key", label:"Why the Philippine and global pictures differ {MK}", items:[
      "In the Philippines the top leading cancer is breast cancer. Meanwhile the top leading cancer in the world is lung cancer.",
      "In terms of mortality, lung cancer is the top leading both in the global and in the local setting.",
      "Lung cancer is poorly detected in our country because of tuberculosis, and most of the diagnosed lung cancers are already at stage 4, whereas breast cancer has good prognosis because of early detection."
    ]},
    {t:"key", label:"What cancer is {MK}", items:[
      "Defective regulation: a failure in the control mechanisms for cell survival, proliferation and differentiation. It means **cells become immortal and evade apoptosis**.",
      "**Cellular transformation**: cells display signs of immaturity and show expression of fetal-type surface antigens, for example **CA19-9 and CA125**, **also known as tumor markers**.",
      "Tumor markers are not used to diagnose patients because they are not sensitive, but are used to monitor treatment response. Germ cell tumors can be diagnosed using tumor markers, namely AFP, LDH and beta-hCG.",
      "Biopsy remains the gold standard for cancer diagnosis, although some tumors are difficult to biopsy, such as brain stem tumors.",
      "Genetic abnormalities: the presence of translocations, fusions and amplified gene sequences, plus **missense and nonsense mutations and insertions**."
    ]},
    {t:"figure", slot:"m15-f1", caption:"Figure No. 1 Normal versus cancer cell development, two columns showing a normal cell dividing into two orderly daughter cells that form a regular tissue sheet, against a normal cell transforming into a cancer cell that forms a disordered piled-up mass."},
    {t:"key", label:"Three criteria in detecting liver cancer {MK}", items:[
      "**Alpha-fetoprotein at or above `400 ng/mL`.**",
      "**Arterial phase enhancement**, **seen on a triphasic scan**.",
      "**Venous washout.**"
    ]}
  ]},
  { id:"m15-s2", n:"II", title:"Tumor Stem Cells, Genetic Instability and Clinical Progression", blocks:[
    {t:"key", label:"Tumor stem cells and metastasis {MK}", items:[
      "The drivers: a small subpopulation of tumor stem cells resides within the mass. There is a stem cell tumor inside that would innervate the proliferation of the cancer cells.",
      "Clonogenic capability: these cells have the unique ability to undergo repeated cycles of proliferation.",
      "Metastasis is the process where cells migrate to and colonize distant organs. It is **considered one of the hallmarks**, and if you see this on a patient's scan, it pertains to stage 4."
    ]},
    {t:"key", label:"Genetic instability and treatment resistance {MK}", items:[
      "Subclone selection: genetic instability leads to the selection of stronger subclones that survive better in the host environment.",
      "That instability allows cancer to become resistant to radiotherapy, cytotoxic chemotherapy, and targeted and immunotherapies."
    ]},
    {t:"key", label:"Clinical progression {MK}", items:[
      "Invasive nature: progressive growth and metabolic abnormalities lead to severe tumor-related symptoms.",
      "Goal of treatment: eradication of the neoplasm is necessary to prevent patient mortality.",
      "The challenge is overcoming the inherent genetic flexibility of the tumor mass.",
      "Personalized medicine recognizes that no two cancers are exactly the same, even when patients have the same diagnosis and stage, because of differences in their molecular and genetic profiles.",
      "Genetic testing such as next-generation sequencing helps identify these variations to guide individualized cancer treatment."
    ]}
  ]},
  { id:"m15-s3", n:"III", title:"Major Factors Influencing Cancer", blocks:[
    {t:"key", label:"Demographics and genetics {MK}", items:[
      "Cancer incidence and behaviour are multifactorial, influenced by **demographics of age, sex and race**, by **genetics** and by **environment**.",
      "Genetic means an inborn gene. Somatic means acquired, which is easier to correct.",
      "Australians have a high incidence of melanoma and other skin cancers, largely due to high ultraviolet exposure.",
      "Asians have a higher incidence of certain cancers such as gastric cancer, nasopharyngeal cancer and some virus-related cancers.",
      "Inherited predispositions: BRCA1 and BRCA2 mutations raise the risk of breast and ovarian cancers. Angelina Jolie underwent prophylactic mastectomy and oophorectomy due to inherited breast cancer risk.",
      "Environment is often considered the most significant factor in cancer development."
    ]},
    {t:"table", title:"Environmental and chemical carcinogens {MK}", caption:"Each exposure with the cancers it is linked to.", head:["Exposure","Linked cancers"], rows:[
      ["**Ionizing radiation**","**Acute leukemias** and **thyroid cancer**, plus breast, lung and skin cancers, meaning **basal and squamous cell**, **all in the mediastinal area**. Ionizing radiation here pertains to radiotherapy, which is strong radiation"],
      ["**Tobacco smoke**","The leading chemical contributor to multiple cancer types: **lung cancer**, **mesothelioma** and **bladder cancer**"],
      ["**Asbestos and benzene**","**Lung and blood related cancers**"],
      ["**Aflatoxins and azo dyes**","**Liver and bladder cancers**"],
      ["**Radon gas**","A **significant cause of lung cancer in non-smokers**"]
    ]},
    {t:"table", title:"Viral oncogenesis, the infection-linked cancers {MK}", caption:"Flagged with both the star and the brain in the trans.", head:["Virus","Cancer"], rows:[
      ["**Hepatitis B virus and hepatitis C virus**","**Hepatocellular, that is liver, cancer**"],
      ["**Human papillomavirus**","**Cervical, anal and oropharyngeal cancer**"],
      ["**Epstein-Barr virus**","**Burkitt lymphoma** and **nasopharyngeal cancer**"],
      ["**Human immunodeficiency virus**","Hodgkin and non-Hodgkin lymphomas, **Kaposi sarcoma through HHV-8**, and nasopharyngeal, oropharyngeal and anal cancers"],
      ["**Merkel cell polyomavirus**","An **aggressive skin cancer**"]
    ]},
    {t:"key", label:"Oncogenes and pro-survival genes {MK}", items:[
      "Oncogenes are mutated versions of normal cellular genes that **code for growth factors and receptors**.",
      "Mechanism: mutation or amplification leads to constant overexpression, forcing cells to divide uncontrollably.",
      "The BCL-2 family is a group of pro-survival genes. They prevent apoptosis, which is programmed cell death, allowing damaged or malignant cells to stay alive indefinitely, and they are **correlated with telomerase**."
    ]},
    {t:"key", label:"Tumor suppressor genes, the brakes {MK}", items:[
      "**These are genes that normally prevent cancer.** When deleted or mutated the brakes fail, leading to tumor growth. The tumor will not stop or go to the G0 phase and will continue to synthesize and enter the mitosis phase.",
      "The p53 gene is the guardian of the genome and the **most critical tumor suppressor identified**.",
      "Mutations in p53 are found in up to `50%` of all human solid tumors, including breast, lung and colon cancers. **These are the checkpoints.**"
    ]}
  ]},
  { id:"m15-s4", n:"IV", title:"Overview of Cancer Treatment Success and the Chemotherapy Settings", blocks:[
    {t:"figure", slot:"m15-f2", caption:"Figure No. 2 Cancer treatment options arranged in a ring around a patient figure: hormone therapy, surgery, bone marrow transplantation, chemotherapy, targeted therapy, radiation therapy and immunotherapy."},
    {t:"key", label:"How far treatment gets {MK}", items:[
      "Localized disease: one third of patients are cured using local treatments alone, meaning **surgery or radiotherapy**.",
      "Systemic necessity: in many cases early micrometastasis, which is unseen spread, requires chemotherapy.",
      "Combined modality: combining chemotherapy with radiation or surgery has raised the overall cure rate to about `50%` of all diagnosed patients.",
      "The challenge: chemotherapy alone cures less than `10%` of patients if the cancer is already at an advanced stage."
    ]},
    {t:"table", title:"The three chemotherapy settings {MK}", caption:"Timing relative to the local treatment is what names each one.", head:["Setting","Timing","Goals"], rows:[
      ["**Primary induction chemotherapy**","The main treatment for patients with advanced or metastatic cancer where no other options exist","**Relieve tumor-related symptoms**, improve quality of life, and prolong time to tumor progression"],
      ["**Neoadjuvant chemotherapy**","**Administered before the main local treatment**, that is **surgery or radiation**","Shrink the tumor to make surgical removal easier and more effective, and achieve **organ sparing**"],
      ["**Adjuvant chemotherapy**","Administered after the primary tumor has been surgically removed","**Eliminate microscopic remaining cells**, reduce incidence of local and systemic recurrence, and improve overall survival and disease-free survival"]
    ]},
    {t:"key", label:"Curable with primary induction chemotherapy {MK}", items:[
      "Adults: Hodgkin and non-Hodgkin lymphoma, leukemia, and germ cell cancer, which is **curable even at stage 4**.",
      "Children: Wilms tumor, Burkitt lymphoma and acute lymphoblastic leukemia."
    ]},
    {t:"key", label:"Neoadjuvant chemotherapy in detail {MK}", items:[
      "**Organ sparing** means to preserve the structure and function of an organ rather than proceeding immediately to extensive surgical removal. In rectal or laryngeal cancer it can save the organ from total removal.",
      "Certain primary cancers are initially managed with chemotherapy or radiation therapy.",
      "In rectal cancer the pelvic region contains critical nerves that control urinary and sexual function, which are essential to a patient's quality of life. Extensive surgery in this area risks damaging these nerves, so in selected patients neoadjuvant therapy is used to shrink the tumor and enable less extensive, organ-preserving resection.",
      "Common targets: bladder, breast, anal, gastroesophageal and non-small cell lung cancer.",
      "Duration: often followed by `3 to 4 months` of additional chemotherapy after surgery."
    ]},
    {t:"key", label:"Adjuvant chemotherapy and its proven settings {MK}", items:[
      "Proven success in colon, breast, gastric and lung cancers."
    ]},
    {t:"key", label:"Specialized adjuvant chemotherapy {MK}", items:[
      "Biologic agents: interferon alfa is used for 1 year in high-risk melanoma. In reality the mainstream treatment for melanoma is immunotherapy, and **treatment of cancer usually changes weekly**.",
      "Cancer cells can evade the immune system, so these treatments, usually monoclonal antibodies targeting PD-1 or PD-L1, help the immune system recognize and attack tumor cells more effectively.",
      "Hormonal therapy in breast cancer: tamoxifen, anastrozole and letrozole, targeting **postmenopausal women with estrogen receptor positive tumors**.",
      "In postmenopausal women estrone is the main estrogen, produced in adipose tissue via aromatase. Aromatase inhibitors such as anastrozole and letrozole block this enzyme, reducing estrogen levels, so they are used in postmenopausal patients.",
      "Tamoxifen is safe in premenopausal women, but in postmenopausal women it can increase the risk of uterine cancer.",
      "Duration is typically 5 years, as these are cytostatic, meaning slow growth, rather than cytocidal, meaning they kill cells."
    ]},
    {t:"key", label:"Trastuzumab, from Batch 2028 {OT}", items:[
      "It targets the HER2 receptor and is used in HER2-positive cancers. If the HER2 receptor is not present you cannot use trastuzumab.",
      "**Side effect: cardiotoxicity**, and **cardiotoxicity associated with trastuzumab is reversible**.",
      "Cancer cells can develop resistance by using alternative pathways to keep growing even when one receptor is blocked, so additional drugs targeting different pathways are used, for example pertuzumab in resistant HER2-positive cases. Combinations are studied in trials like the CLEOPATRA trial."
    ]}
  ]},
  { id:"m15-s5", n:"V", title:"The Log-Kill Hypothesis and Gompertzian Growth", blocks:[
    {t:"key", label:"The log-kill hypothesis {MK}", items:[
      "Principle: cytotoxic drugs kill a constant fraction of cells rather than a constant number.",
      "Cardinal rule: there is an invariable inverse relationship between the number of cancer cells and the probability of a cure.",
      "Application: this model works best for rapidly dividing liquid cancers like leukemias and lymphomas."
    ]},
    {t:"figure", slot:"m15-f3", caption:"Figure No. 3 The log-kill hypothesis, a log-scale plot of the number of tumor cells against time, with a broken red line marking the rate of tumor growth and the thresholds for death, symptoms, diagnosis, no symptoms and cure, and four labelled courses: infrequent doses rising to resistance, frequent doses, surgery, and surgery plus chemotherapy driving the count to zero."},
    {t:"key", label:"Reading that figure {MK}", items:[
      "The broken red line is the rate of tumor growth.",
      "At `10` to the 9th, cancer symptoms may occur.",
      "Given surgery, labelled 4, tumor cells will decrease. Apply chemotherapy and there is a further decrease in tumor cells until zero is reached for cure.",
      "Given frequent doses, labelled 3, the count falls until zero is reached for cure.",
      "Above the broken red line and given infrequent doses, labelled 2, tumor cells will reach resistance and `10` to the 12th in number, and the patient dies."
    ]},
    {t:"key", label:"Human solid tumors follow Gompertzian growth {MK}", items:[
      "Unlike leukemia, most solid tumors do not grow at a constant rate. **Gompertzian growth is not exponential.**",
      "Growth fraction is the percentage of cells actively dividing, and it decreases as the tumor gets larger, because of limited blood supply and space.",
      "Growth peaks when the tumor is about one third of its maximum size.",
      "When maximum size is reached they will decrease their growth rate. If chemotherapy is given at that stage it would only kill about `25%` of tumor growth, so chemotherapy sometimes fails and the patient dies.",
      "Chemotherapy attacks actively dividing cells. Surgery is important to remove the totality of the tumor and kill the remaining tumor cells.",
      "If tumor size is brought down to less than one third, the tumor would be at `100%` growth rate, so chemotherapy given here can kill almost all cancer cells.",
      "Clinical impact: in advanced solid tumors the growth fraction is low, making the fractional kill from chemotherapy much smaller and less effective. In tumors such as breast and colon cancer the primary mass requires removal before administering chemotherapy."
    ]},
    {t:"table", title:"Treatment strategies compared {MK}", caption:"What each approach achieves.", head:["Strategy","Outcome"], rows:[
      ["**Infrequent dosing**","Temporary symptom relief, but the tumor regrows between cycles, leading to eventual death"],
      ["**Early and intense combination chemotherapy**","**Multiple cycles given at consistent intervals.** The goal is that the kill rate must exceed the regrowth rate to achieve a cure"],
      ["**Surgical debulking plus adjuvant chemotherapy**","Surgery removes the primary mass, shifting the remaining cells into a higher growth fraction, and **adjuvant chemotherapy then eradicates occult micrometastases**. Hence the encouragement of patients who have undergone surgical tumor excision to undergo chemotherapy"]
    ]}
  ]},
  { id:"m15-s6", n:"VI", title:"The Cell Cycle, Combination Chemotherapy and Dose Intensity", blocks:[
    {t:"key", label:"The cell cycle and drug classification {MK}", items:[
      "G0 phase is the resting phase where cells are not dividing.",
      "Active phases: G1 or Gap 1, S or DNA synthesis, G2 or Gap 2, and M or mitosis.",
      "Cell cycle-specific drugs, abbreviated CCS, are effective only against cells moving through the cycle, for example **in S-phase or M-phase**.",
      "Cell cycle-nonspecific drugs, abbreviated CCNS, can kill cells in the resting G0 phase and in cycling phases, **though cycling cells remain more sensitive**."
    ]},
    {t:"key", label:"Why combinations work {MK}", items:[
      "With few exceptions, single agents rarely cure advanced cancer, except in Burkitt lymphoma, where **busulfan and bendamustine** are used.",
      "Maximal cell kill: it targets more cells within the limits of patient toxicity.",
      "Targeting heterogeneity: it hits different genetic clones within the same tumor.",
      "Preventing resistance: it slows or stops the tumor from learning how to bypass a single drug, similar to human immunodeficiency virus or tuberculosis triple-therapy."
    ]},
    {t:"table", title:"Four pillars of drug selection {MK}", caption:"Effective drug combinations are built on these core principles.", head:["Pillar","What it means"], rows:[
      ["**Proven efficacy**","Only use drugs that work on that specific tumor when used alone"],
      ["**Non-overlapping toxicity**","Choose drugs that damage different organ systems, for example one that affects bone marrow plus one that affects nerves, **to allow for higher total doses**"],
      ["**Optimal scheduling**","**Give drugs at consistent intervals.** The treatment-free gap should be the shortest time needed for bone marrow recovery"],
      ["**Molecular interaction**","**Understand how drugs interact**"]
    ]},
    {t:"key", label:"The Hodgkin lymphoma example of non-overlapping toxicity {OT}", items:[
      "A treatment option for Hodgkin lymphoma is ABVD, that is doxorubicin, dacarbazine, bleomycin and vinblastine.",
      "Alternatively brentuximab vedotin is administered as anti-CD30, present in Hodgkin lymphoma, but has a side effect of peripheral neuropathy.",
      "**Some studies replace vinblastine with anti-CD30.**"
    ]},
    {t:"key", label:"The critical role of dose intensity {MK}", items:[
      "The sigmoid curve: chemotherapy follows a dose-response curve, and a small drop in dose can lead to a massive drop in the ability to cure.",
      "The danger of arbitrary reductions: reducing a dose by just `20%` to avoid side effects may still shrink a tumor, but it often leaves behind resistant cells that cause a relapse.",
      "Clinical failure: empiric dose reductions or increasing the time between cycles are major causes of treatment failure in otherwise drug-sensitive cancers."
    ]},
    {t:"table", title:"Strategies for dose-intense delivery {MK}", caption:"Three main delivery strategies oncologists use to maximize survival.", head:["Strategy","What it is","Example"], rows:[
      ["**Dose escalation**","Increasing the actual amount of the drug given per cycle","**Treatment in primary mediastinal lymphoma with DA-EPOCH-R**, meaning dose-adjusted etoposide, prednisone, vincristine, cyclophosphamide, doxorubicin and rituximab"],
      ["**Dose-dense scheduling**","**Reducing the time between cycles**, for example giving treatment every 2 weeks instead of every 3","Typically employed against aggressive cancers such as triple-negative breast cancer"],
      ["**Sequential scheduling**","Giving full doses of one drug regimen followed immediately by full doses of a different one, in a strict timeline rather than all at the same time","**Used among patients with rhabdomyosarcoma**, for example **etoposide then high-dose bleomycin**"]
    ]},
    {t:"note", label:"How doses are escalated in practice", text:"If the patient had chemotherapy today we give 20 mg, then we check the parameters, the blood hemoglobin and white cell count, and if the patient has a normal white cell count it means you can dose escalate to 25 mg even though you are exceeding the total body surface area. Remember that cancer drugs are computed not by milligrams alone but by the body surface area."}
  ]},
  { id:"m15-s7", n:"VII", title:"Understanding Drug Resistance", blocks:[
    {t:"key", label:"The core challenge {MK}", items:[
      "Drug resistance is the primary reason chemotherapy fails to cure advanced cancers.",
      "Primary or inherent resistance exists before any treatment is given.",
      "Acquired resistance develops in response to exposure to specific anticancer drugs. For example, if chemotherapy is given to a patient at only half dose, the patient may develop acquired resistance."
    ]},
    {t:"key", label:"The Goldie-Coldman hypothesis {MK}", items:[
      "Genetic instability in tumors leads to spontaneous mutations, meaning some cells are born resistant even before the first dose of chemotherapy.",
      "The worked example: chemotherapy is given to a breast cancer patient for 6 cycles, after which there is no obvious tumor left, but after 6 months the tumor relapses. Can we use the same drug we used 6 months ago? No. The next cancer developed is probably resistant to the first dose of chemotherapy.",
      "This is the rationale behind the Human Genome Project and next-generation sequencing, that is **precision medicine or personalized medicine**.",
      "It is the reason performing next-generation sequencing is encouraged in patients with triple negative breast cancer, a diagnostic test that is rarely performed due to its price."
    ]},
    {t:"key", label:"Primary resistance, the genetic safety nets {MK}", items:[
      "p53 mutations are found in `50%` of all human tumors. Loss of p53 function makes cells resistant to both radiation and a wide range of chemotherapy drugs.",
      "Mismatch repair defects, abbreviated MMR defects, are common in colorectal cancers. They prevent the cell from recognizing DNA damage caused by drugs like cisplatin or the fluoropyrimidines, allowing the cancer to keep dividing despite treatment."
    ]},
    {t:"note", label:"The NICHE-2 trial, Switzerland", text:"Stage III colorectal cancer patients were enrolled, and the mismatch repair trial cure rate was 95 percent. If 100 patients were enrolled, 95 of them will have complete eradication of tumor, 4 would have a partial response meaning more than 50 percent reduction in tumor size, and only 1 fails the immunotherapy."},
    {t:"key", label:"Acquired resistance, the efflux problem {MK}", items:[
      "Highly specific resistance: a tumor cell may amplify a specific gene to bypass a single drug's mechanism.",
      "Multidrug resistance, abbreviated MDR, is a more dangerous form where the cell becomes resistant to many unrelated drugs simultaneously.",
      "The MDR1 gene encodes P-glycoprotein, a cell surface pump. This protein acts like a bouncer, physically pumping chemotherapy drugs out of the cell before they can work.",
      "Reduced accumulation: because drugs are pumped out by efflux, they never reach a high enough concentration inside the cell to be lethal.",
      "Broad spectrum resistance: this single mechanism can cause resistance to the anthracyclines, the taxanes, the vinca alkaloids, and small molecule inhibitors such as imatinib."
    ]},
    {t:"key", label:"Overcoming resistance, future directions {OT}", items:[
      "Combination therapy: using drugs with different mechanisms to ensure that if a cell is resistant to Drug A, it is still killed by Drug B.",
      "Early intervention: treating tumors while they are small reduces the chance that a resistant subclone has already developed.",
      "Targeting the pump: research into P-glycoprotein inhibitors to keep the chemotherapy inside the cancer cells where it belongs."
    ]}
  ]},
  { id:"m15-s8", n:"VIII", title:"Alkylating Agents", blocks:[
    {t:"key", label:"Definition and chemical groups {MK}", items:[
      "A diverse group of compounds that damage DNA by attaching an alkyl group to cellular molecules.",
      "**Nitrogen mustards: cyclophosphamide, ifosfamide, melphalan, chlorambucil.**",
      "Nitrosoureas: carmustine, abbreviated BCNU, and lomustine, abbreviated CCNU, noted for treating brain tumors.",
      "Others: busulfan for leukemia and thiotepa for breast and ovarian cancer.",
      "Key characteristic: most are bifunctional, meaning they have two reactive groups that can link two different points in the DNA."
    ]},
    {t:"key", label:"Mechanism of action {MK}", items:[
      "The target: the N7 position of guanine in the DNA molecule is the primary site of attack. This is a possible question in the exam.",
      "DNA cross-linking: bifunctional agents create bridges between DNA strands, which prevents the strands from separating, which is essential for DNA replication.",
      "Consequences of alkylation: miscoding, meaning abnormal base pairing such as guanine pairing with thymine; depurination, where the guanine base is cut out of the DNA; and strand breakage of the sugar-phosphate backbone.",
      "Cell cycle: while they are cell cycle-nonspecific, cells are most vulnerable during the late G1 and S phases when they are trying to replicate DNA."
    ]},
    {t:"key", label:"Mechanism of drug resistance {MK}", items:[
      "Enhanced repair: increased expression of DNA repair enzymes that fix the cross-links before the cell dies.",
      "Detoxification: increased production of glutathione and glutathione S-transferase, which neutralize the drug before it reaches the DNA.",
      "This is the reason glutathione is not recommended among cancer patients undergoing chemotherapy, because it also protects the cancer cells from the damage.",
      "Reduced uptake: the cell changes its transport mechanisms to prevent the drug from entering."
    ]},
    {t:"note", label:"The glutathione question", text:"Is glutathione used for cancer patients, contraindicated or not? It is not yet proven and there is no definitive answer on whether it is beneficial, but Doc will discourage its use because of the mechanism of resistance."},
    {t:"key", label:"Common adverse effects of the alkylating agents {MK}", items:[
      "Dose-limiting toxicity: most affect rapidly dividing normal tissues.",
      "**Bone marrow: myelosuppression, meaning low blood counts.**",
      "Gastrointestinal tract epithelium: diarrhea and mucositis, meaning mouth sores.",
      "Skin epithelium, nails and hair: this leads to hair loss.",
      "Reproductive system: infertility, sterility and loss of menses.",
      "Vesicant action: they can cause severe tissue damage or burns at the injection site.",
      "Secondary malignancies: ironically, because they damage DNA they are carcinogenic, and long-term use increases the risk of acute myelogenous leukemia."
    ]}
  ]},
  { id:"m15-s9", n:"IX", title:"Cyclophosphamide, the Nitrosoureas, Procarbazine, Dacarbazine and Bendamustine", blocks:[
    {t:"key", label:"Cyclophosphamide {MK}", items:[
      "Focus on cyclophosphamide since it is widely used for breast, Hodgkin and non-Hodgkin lymphoma.",
      "Versatility: high oral bioavailability, so it can be taken as a pill or intravenously with equal effect. Oral cyclophosphamide is not available here in the Philippines.",
      "Prodrug activation: it is inactive when it enters the body and must be activated by liver cytochrome P450 enzymes. Anything that stimulates or inhibits cytochrome P450 can increase or decrease the effect of cyclophosphamide.",
      "Active metabolites: phosphoramide mustard is the actual killer that alkylates DNA, and acrolein is a toxic by-product that can cause bladder irritation, that is hemorrhagic cystitis.",
      "The chemotherapeutic drug most commonly associated with acrolein is cyclophosphamide, but it is especially common with ifosfamide.",
      "To prevent bladder irritation the most important measure is adequate hydration to flush out acrolein. Mesna, that is 2-mercaptoethane sulfonate sodium, can also be used to bind acrolein in the urine and prevent bladder toxicity. For exam purposes, if the question asks for the drug used for prevention the answer is mesna, but clinically hydration is more important.",
      "Liver protection: the liver protects itself by converting the drug into inactive metabolites, namely 4-ketocyclophosphamide, which is why it does not cause severe liver toxicity despite being the site of activation."
    ]},
    {t:"key", label:"Nitrosoureas, BCNU and CCNU {MK}", items:[
      "Key feature: highly lipid-soluble, allowing them to readily cross the blood brain barrier.",
      "Clinical use: primary drugs for treating brain tumors.",
      "**Mechanism: they undergo nonenzymatic decomposition into metabolites.**",
      "Alkylating activity: specifically targets the O6 position of guanine, leading to G-C cross-links. Remember that other alkylating agents target the N7 position of guanine.",
      "**Carbamoylating activity: modifies cellular proteins.**",
      "Streptozocin is a unique sugar-containing nitrosourea used for pancreatic islet cell carcinoma, and notably has minimal bone marrow toxicity.",
      "Temozolomide is the drug of choice for glioblastoma multiforme and brain tumor."
    ]},
    {t:"key", label:"Procarbazine, a methylhydrazine derivative {MK}", items:[
      "Administration: orally active, used for Hodgkin and non-Hodgkin lymphoma and brain tumors.",
      "Complex mechanism: it inhibits DNA, RNA and protein synthesis, and produces chromosome breaks via oxidative metabolism.",
      "The monoamine oxidase interaction: it acts as a weak monoamine oxidase inhibitor.",
      "Danger: patients must avoid tyramine-containing foods such as aged cheese and wine, and certain drugs such as antidepressants and antihistamines, to prevent severe reactions.",
      "High risk: it carries a higher risk of causing secondary leukemia, that is acute myelogenous leukemia, compared to other agents."
    ]},
    {t:"key", label:"Dacarbazine {MK}", items:[
      "Activation: requires liver metabolism by oxidative N-demethylation to become active.",
      "Active species: it generates a methyl carbonium ion that attacks DNA.",
      "Clinical applications: malignant melanoma, though that is not applicable in this time period since malignant melanoma uses immunotherapy; Hodgkin lymphoma; and soft tissue sarcomas and neuroblastoma.",
      "**Key toxicity: severe nausea and vomiting.** It can cause nausea and vomiting because there is irritation of the gastric mucosa, producing serotonin and triggering the chemoreceptor zone.",
      "It is a potent vesicant and can cause severe tissue damage if it leaks outside the vein, that is extravasation.",
      "It is widely used in sarcoma and breast cancer."
    ]},
    {t:"key", label:"Bendamustine {MK}", items:[
      "Structure: a unique hybrid molecule combining a nitrogen mustard with a benzimidazole ring, which is purine-like.",
      "Advanced mechanism: it forms DNA cross-links with single and double-strand breaks, and inhibits mitotic checkpoints and induces mitotic catastrophe.",
      "The non-cross-resistance advantage: it is only partially cross-resistant with other alkylating agents, so it often works even after other treatments have failed.",
      "Uses: chronic lymphocytic leukemia, multiple myeloma and the lymphomas. It is one of the second-line treatments of lymphomas and is **not commonly used in the clinical setting**."
    ]}
  ]},
  { id:"m15-s10", n:"X", title:"The Platinums", blocks:[
    {t:"key", label:"Platinum analogs as a class {MK}", items:[
      "The heavy metals of chemotherapy: inorganic metal complexes that inhibit cell division.",
      "Mechanism: they function similarly to alkylating agents and are cell cycle-nonspecific.",
      "Target: they bind to DNA, primarily the N7 position of guanine, the **same as the alkylating agents**.",
      "Effect: they form intrastrand and interstrand cross-links, snapping the gears of DNA synthesis and function.",
      "Synergy: these agents work exceptionally well when combined with other drugs like the taxanes and the fluoropyrimidines."
    ]},
    {t:"table", title:"The three platinum generations {MK}", caption:"What distinguishes each one clinically.", head:["Drug","Generation","Key points"], rows:[
      ["**Cisplatin**","**1st generation**","The **gold standard**. Dose-limiting toxicity is nephrotoxicity, managed with aggressive hydration and mannitol"],
      ["**Carboplatin**","**2nd generation**","**Cisplatin-light**: identical mechanism but a much better safety profile. Significantly less damage to the kidneys and less severe nausea, which is **one of the key differences with cisplatin**. Does not require the intense intravenous hydration protocols of cisplatin. **Its dose-limiting toxicity is myelosuppression**, so it **targets bone marrow rather than kidneys**. It frequently replaces cisplatin in outpatient regimens for various solid tumors"],
      ["**Oxaliplatin**","**3rd generation**","The **gastrointestinal specialist**, a **diaminocyclohexane analog specifically effective against gastrointestinal cancers**. Effective in tumors with mismatch repair defects, which often make cancers resistant to cisplatin. The backbone of the FOLFOX regimen, that is oxaliplatin plus 5-FU plus leucovorin"]
    ]},
    {t:"note", label:"Doc on carboplatin", text:"The gold standard is still cisplatin. Doc uses carboplatin among advanced stages, like in the elderly and those who have renal diseases. The therapeutic effect of carboplatin is much less than cisplatin."},
    {t:"key", label:"Oxaliplatin in clinical use {MK}", items:[
      "Used for metastatic and adjuvant treatment of colorectal cancer.",
      "**Also active in pancreatic and hepatocellular cancers**, though right now hepatocellular carcinomas usually respond to immunotherapy rather than oxaliplatin.",
      "The reason it is used among gastrointestinal patients is because mismatch repair defect is common among gastrointestinal malignancy."
    ]},
    {t:"key", label:"Oxaliplatin-induced neurotoxicity {MK}", items:[
      "**Dose-limiting toxicity: peripheral sensory neuropathy.**",
      "Acute form: occurs shortly after infusion, and is uniquely triggered or worsened by exposure to cold, for example **drinking cold water or touching cold surfaces**. That is why patients on oxaliplatin therapy are advised not to take a bath."
    ]}
  ]},
  { id:"m15-s11", n:"XI", title:"Antimetabolites: the Antifolates", blocks:[
    {t:"key", label:"Methotrexate {MK}", items:[
      "Mechanism: it binds to dihydrofolate reductase, blocking the production of tetrahydrofolate.",
      "Effect: it starves the cell of one-carbon carriers needed to make DNA, RNA and proteins.",
      "The polyglutamate advantage: inside cancer cells methotrexate is converted to polyglutamates, which are trapped inside the cell, increasing its killing power.",
      "Leucovorin rescue: a reduced folate given to rescue normal cells from high-dose methotrexate toxicity or accidental overdose. Usually methotrexate is given along with 5-FU and pemetrexed with recovery.",
      "Precautions: methotrexate is cleared by the kidneys. Avoid aspirin, non-steroidal anti-inflammatory drugs and penicillin during treatment, as they block methotrexate excretion and increase toxicity."
    ]},
    {t:"key", label:"Next-generation antifolates {MK}", items:[
      "Both pemetrexed and pralatrexate can cause hand-foot syndrome, that is painful swelling and redness, often treated with dexamethasone.",
      "**Pemetrexed: its primary target is thymidylate synthase.** It is first-line for non-small cell lung cancer and mesothelioma.",
      "Safety tip: patients on pemetrexed must take folic acid and vitamin B12 supplements to reduce severe side effects, namely mucositis, diarrhea and megaloblastic anemia. If the patient has megaloblastic anemia with lung cancer, maybe the patient is given pemetrexed. It is **not in the market**.",
      "Pralatrexate: designed for better transport into cells, and used specifically for T-cell lymphoma."
    ]}
  ]},
  { id:"m15-s12", n:"XII", title:"Fluoropyrimidines and Deoxycytidine Analogs", blocks:[
    {t:"key", label:"5-Fluorouracil {MK}", items:[
      "The thymineless death: 5-FU inhibits thymidylate synthase, preventing the cell from making thymine, an essential DNA letter.",
      "RNA and DNA damage: it also gets wrongly incorporated into RNA and DNA, breaking their function.",
      "Administration: it must be given intravenously, usually as an infusion, because it is destroyed in the gut. Continuous infusion for `2 to 5 days` because of its short duration of action and metabolism.",
      "DPD deficiency warning: about `5%` of patients lack the enzyme dihydropyrimidine dehydrogenase that breaks down 5-FU. In these patients a normal dose can be lethal, causing extreme diarrhea, neurotoxicity and bone marrow failure. It is **common among women** and **cannot be readily checked in the Philippines**."
    ]},
    {t:"key", label:"Capecitabine, the oral alternative {MK}", items:[
      "An oral prodrug that is converted into 5-FU in a three-step process.",
      "Tumor targeting: the final step happens mostly inside the tumor, where the enzyme thymidine phosphorylase is more abundant. Thymidine phosphorylase is more abundant in the cancer cells, targeting them more than normal cells.",
      "Clinical use: colon cancer, adjuvant and metastatic, and breast cancer.",
      "Advantage: less hair loss and nausea than intravenous 5-FU.",
      "**Main toxicities: diarrhea and significant hand-foot syndrome.**"
    ]},
    {t:"key", label:"TAS-102, trifluridine and tipiracil {MK}", items:[
      "A newer oral drug combination originally developed in Japan. In the Philippine market they are called Lonsurf.",
      "For refractory cancer: used specifically when colorectal cancer has become resistant to standard 5-FU, as a **third line drug**.",
      "Trifluridine is the killer that gets into DNA and interferes with DNA function.",
      "Tipiracil is the bodyguard that prevents the body from breaking down the trifluridine.",
      "Key benefit: it works equally well in patients with RAS mutations, a common genetic mutation in colon cancer.",
      "Main toxicity: neutropenia, meaning low white blood cell count."
    ]},
    {t:"key", label:"Cytarabine, also called ARA-C {MK}", items:[
      "Mechanism: an S-phase specific antimetabolite, converted into ara-CTP, which competitively inhibits DNA polymerase alpha and beta. It **blocks both DNA synthesis and DNA repair**.",
      "**Clinical limitation: zero activity in solid tumors.** It is used exclusively for hematologic malignancies, namely acute myeloid leukemia and non-Hodgkin lymphoma.",
      "Administration: rapidly degraded by the body, so it usually requires a `5 to 7 day` continuous infusion. Usually seen in pre-malignant leukemia that would need vitamin A.",
      "Key toxicity: myelosuppression and, at high doses, neurotoxicity."
    ]},
    {t:"key", label:"Gemcitabine {MK}", items:[
      "The versatile analog: unlike cytarabine, gemcitabine has broad-spectrum activity against solid tumors.",
      "Triple mechanism: it inhibits ribonucleotide reductase, depleting DNA building blocks; it inhibits DNA polymerase alpha and beta; and it incorporates directly into DNA to cause strand termination.",
      "Major indications: advanced pancreatic cancer as first-line, non-small cell lung cancer, bladder and ovarian cancer. Usually also given in nasopharyngeal cancer, which is common in Asians.",
      "Side effects: neutropenia, flu-like syndrome, and rare but serious renal microangiopathy, that is hemolytic uremic syndrome or thrombotic thrombocytopenic purpura."
    ]}
  ]},
  { id:"m15-s13", n:"XIII", title:"Thiopurines and Purine Nucleosides", blocks:[
    {t:"key", label:"The 6-thiopurines {MK}", items:[
      "Activation: both 6-MP and 6-TG are prodrugs that must be activated by the enzyme HGPRT.",
      "6-mercaptopurine is used primarily in childhood acute leukemia.",
      "6-thioguanine is often used synergistically with cytarabine for adult leukemias.",
      "Pharmacogenetics: patients with a deficiency in the enzyme TPMT cannot break down these drugs, leading to life-threatening bone marrow toxicity. Testing is often recommended before starting therapy.",
      "In the clinics, even in fellowship training in oncology or in adult or pediatric oncology, you cannot mostly see the oncologists using this kind of medication."
    ]},
    {t:"key", label:"The allopurinol interaction {MK}", items:[
      "The problem: 6-MP is inactivated by xanthine oxidase.",
      "The conflict: leukemia patients often take allopurinol to prevent gout or tumor lysis syndrome. Allopurinol is a xanthine oxidase inhibitor, and it will prevent renal damage caused by accumulation of gout stones.",
      "The rapid accumulation of stones in the kidney leads to kidney failure. Along with electrolyte imbalance, one of the detrimental effects of tumor lysis syndrome is acute renal injury.",
      "The result: if a patient takes both, 6-MP levels skyrocket to toxic levels.",
      "Clinical rule: if using 6-MP with allopurinol, reduce the 6-MP dose by `50 to 75%`.",
      "6-TG does not have this interaction and can be used at full dose."
    ]},
    {t:"key", label:"Fludarabine {MK}", items:[
      "Primary use: low-grade non-Hodgkin lymphoma and chronic lymphocytic leukemia.",
      "Mechanism: it inhibits DNA polymerase and ribonucleotide reductase, and also induces apoptosis.",
      "Potent immunosuppression: it significantly depletes CD4 and CD8 T cells.",
      "Infection risk: patients are highly vulnerable to opportunistic infections, namely fungus, herpes and Pneumocystis pneumonia.",
      "Clinical mandate: patients must receive Pneumocystis prophylaxis, for example Bactrim, during treatment and for up to 1 year afterward."
    ]},
    {t:"key", label:"Cladribine {MK}", items:[
      "**Specific targeting: highly specific for lymphoid cells.**",
      "Clinical gold standard: the primary treatment for hairy cell leukemia.",
      "Administration: usually given as a single 7-day continuous infusion.",
      "Safety profile: generally manageable; the main side effect is transient myelosuppression.",
      "Long-term effect: like fludarabine, it causes a drop in T cells that can last over a year."
    ]}
  ]},
  { id:"m15-s14", n:"XIV", title:"Antimicrotubule Agents", blocks:[
    {t:"key", label:"Vinca alkaloids, the microtubule disrupters {MK}", items:[
      "Source: derived from the periwinkle plant, Vinca rosea.",
      "Mechanism: they inhibit tubulin polymerization, preventing the assembly of microtubules.",
      "Cell cycle: M-phase specific; they cause mitotic arrest in metaphase.",
      "Metabolism: the liver cytochrome P450 system; excreted via bile and feces, so they require dose modification for liver dysfunction. Bilirubin is requested before the drug is given."
    ]},
    {t:"table", title:"The three vinca alkaloids {MK}", caption:"Each one's use and its own toxicity.", head:["Drug","Used for","Toxicity"], rows:[
      ["**Vinblastine**","**Lymphomas and breast cancer**","**Bone marrow toxicity**"],
      ["**Vincristine**","**Leukemias and pediatric tumors**","**Peripheral nerve toxicity**"],
      ["**Vinorelbine**","**Lung and breast cancer**","**Bone marrow toxicity**"]
    ]},
    {t:"key", label:"The vinca paradox, vinblastine against vincristine {MK}", items:[
      "Vinblastine, where B stands for bone marrow: its main toxicity is myelosuppression, that is bone marrow suppression. It is a **potent vesicant that causes severe skin burns**.",
      "Vincristine, where N stands for nerve: its main toxicity is neurotoxicity, that is peripheral neuropathy. It has minimal marrow effect and is often called marrow-sparing.",
      "Vincristine side effects also include the syndrome of inappropriate antidiuretic hormone secretion, causing fluid retention, and paralytic ileus, causing constipation."
    ]},
    {t:"key", label:"Taxanes, the microtubule stabilizers {MK}", items:[
      "Source: derived from the yew tree, Taxus species.",
      "Mechanism: high-affinity binding to microtubules to enhance polymerization.",
      "Effect: they freeze the microtubules in place, preventing them from breaking down during cell division, and are M-phase specific.",
      "Metabolism: hepatic, so dose reduction is required for liver impairment."
    ]},
    {t:"table", title:"The taxanes {MK}", caption:"Activity and side effect for each agent.", head:["Drug","Activity","Side effects"], rows:[
      ["**Paclitaxel**","**Broad activity: ovarian, breast, lung**","**Peripheral neuropathy**"],
      ["**Docetaxel**","**More potent**; used for **breast, lung and prostate cancer**","**Allergy**"],
      ["**Cabazitaxel**","Unique because it is not a substrate for the P-glycoprotein pump, useful in **drug-resistant prostate cancer**; it is the second-line treatment used when a patient fails docetaxel","**Peripheral neuropathy**"]
    ]},
    {t:"note", label:"Taxane cross-resistance", text:"Unlike antibiotics such as the cephalosporins, you can use the drugs taxanes; for example, if a patient is resistant to docetaxel, cabazitaxel and paclitaxel can be used."},
    {t:"key", label:"Clinical pearl, paclitaxel against nab-paclitaxel {MK}", items:[
      "Standard paclitaxel requires premedication with dexamethasone and antihistamines due to a `5%` risk of hypersensitivity reactions.",
      "Nab-paclitaxel, also called Abraxane, is an albumin-bound nanoparticle version.",
      "No hypersensitivity reaction: it does not require premedication.",
      "Lower toxicity: reduced marrow suppression and more reversible neurotoxicity.",
      "Nab-paclitaxel has more advantages and is used in the clinic, but the challenge in using it is the price, usually `100,000`."
    ]},
    {t:"key", label:"Non-taxane microtubule inhibitors {MK}", items:[
      "Ixabepilone is an epothilone B analog, active in M-phase, whose advantage is effectiveness against tumors resistant to taxanes through P-glycoprotein overexpression.",
      "Eribulin is a synthetic analog of halichondrin B that **blocks the G2-M phase**, **used for metastatic breast cancer and liposarcoma**. It is used as first-line treatment for liposarcoma, while for breast cancer only fifth line."
    ]}
  ]},
  { id:"m15-s15", n:"XV", title:"Topoisomerase Inhibitors", blocks:[
    {t:"key", label:"Etoposide {MK}", items:[
      "**Source: the mayapple root, Podophyllum peltatum.**",
      "Mechanism: it forms a complex with topoisomerase II and DNA.",
      "Effect: it inhibits the enzyme's ability to re-seal DNA strands, leading to DNA breaks and cell death.",
      "Administration: intravenous and oral, and the oral dose is twice the intravenous dose.",
      "Elimination: renal, so it requires dose reduction for renal dysfunction.",
      "Uses: small cell lung cancer, germ cell tumors and the lymphomas. These three malignancies are rapidly dividing cells, but etoposide is more curative in germ cell tumors and lymphomas, not in small cell lung cancer."
    ]},
    {t:"table", title:"Topoisomerase I inhibitors {MK}", caption:"Both inhibit the enzyme that cuts and religates single DNA strands.", head:["Drug","Use","Elimination"], rows:[
      ["**Topotecan**","Second-line for ovarian and small cell lung cancer","**Renal**"],
      ["**Irinotecan**","A **prodrug converted by the liver to SN-38**, which is **`1,000` times more potent**. It is the I in the FOLFIRI regimen for colorectal cancer","**Hepatic**"]
    ]},
    {t:"note", label:"Where FOLFIRI sits", text:"Irinotecan is usually used as a second-line agent. First line is FOLFOX and second line is FOLFIRI."},
    {t:"key", label:"Special focus, irinotecan toxicity {MK}", items:[
      "**The double diarrhea is the signature toxicity.**",
      "Early form: occurs within 24 hours, a cholinergic reaction with sweating and cramping. Treatment is atropine.",
      "Late form: occurs `2 to 10 days` later, and can be severe and life-threatening due to dehydration. Treatment is loperamide.",
      "Liposomal irinotecan is a newer formulation used for pancreatic cancer after gemcitabine failure. When we say liposomal it is a much more protective drug that targets only cancer cells, but there is still a systemic effect of liposomal irinotecan."
    ]}
  ]},
  { id:"m15-s16", n:"XVI", title:"Antitumor Antibiotics", blocks:[
    {t:"key", label:"Anthracyclines, the four-way mechanism {MK}", items:[
      "**Source: derived from Streptomyces peucetius.**",
      "Topoisomerase II inhibition: it prevents DNA from resealing during replication, that is it **prevents the DNA gyrase zip lock mechanism**.",
      "Free radical generation: it creates oxygen free radicals that damage cells and the heart.",
      "DNA intercalation: it slips between DNA bases to block synthesis.",
      "Membrane binding: it alters cell membrane fluidity and ion transport.",
      "**Metabolism: extensively metabolized by the liver.** Elimination: `50%` via bile and feces, requiring dose reduction for liver dysfunction."
    ]},
    {t:"table", title:"Clinical use of the anthracyclines {MK}", caption:"Each agent and where it belongs.", head:["Drug","Use","Note"], rows:[
      ["**Doxorubicin**, the **Red Devil**","**Breast, ovarian, bladder, thyroid and lung cancers**, plus **sarcomas and lymphomas**","**One of the most versatile drugs**"],
      ["**Daunorubicin** and **idarubicin**","**Primarily acute myeloid leukemia**","**Limited activity in solid tumors**"],
      ["**Epirubicin**","Key component in adjuvant therapy for node-positive breast cancer","**More cardio-friendly than doxorubicin**"],
      ["**Mitoxantrone**","Prostate cancer and acute myeloid leukemia, plus use in human immunodeficiency virus patients and **in anal carcinoma**","An **anthracene derivative, blue in colour**, that causes blue discoloration of fingernails, sclera and urine"]
    ]},
    {t:"note", label:"Doxorubicin against epirubicin, from Doc", text:"Once you encounter this in your exam, epirubicin is more cardio-friendly because doxorubicin has dose-cumulative cardiotoxicity. If the cumulative dose is less than 400 milligrams per metre squared, the cardiotoxicity percentage effect is only 0.18 percent. If we exceed 600 milligrams per metre squared, it becomes 18 percent. Imagine the difference. That is why you cannot give doxorubicin for a longer period of time."},
    {t:"key", label:"Anthracycline cardiotoxicity {MK}", items:[
      "The clinical toxicity of the anthracyclines is irreversible cardiotoxicity, and **all of them can cause it**.",
      "Acute form: occurs within `2 to 3 days` and involves arrhythmias. It is **usually transient and asymptomatic**.",
      "Chronic form: dose-dependent dilated cardiomyopathy leading to heart failure. The cause is oxygen free radical damage to the heart muscle.",
      "Threshold: risk increases significantly above a cumulative dose of `450 mg/m2`, which is **around 9 cycles of chemotherapy**, and the **dose will increase at `1%`**.",
      "Prevention: dexrazoxane, an iron chelating agent used to protect the heart, and continuous infusion, since slower administration reduces heart damage compared to bolus or fast injections.",
      "Radiation recall: it can cause severe skin inflammation at sites of previous radiation therapy. In neoadjuvant therapy of breast cancer, chemotherapy is administered before radiation, especially when using an anthracycline, because of radiation recall. Skin inflammation is characterized as reddish and painful."
    ]},
    {t:"key", label:"Mitomycin, the hypoxia specialist {MK}", items:[
      "Mechanism: activated by enzymes to become an alkylating agent that cross-links DNA.",
      "The hypoxic advantage: it is uniquely effective against hypoxic, that is low oxygen, tumor cells found in the center of solid masses.",
      "Clinical use: anal cancer, combined with 5-FU and radiation; and bladder cancer, administered intravesically, meaning directly into the bladder.",
      "There are only two drugs that can be administered directly to the bladder: mitomycin and gemcitabine.",
      "Safety: little to no systemic toxicity when used only in the bladder.",
      "Rare risk: it can cause hemolytic uremic syndrome and lung inflammation."
    ]},
    {t:"key", label:"Bleomycin, the marrow-sparing agent {MK}", items:[
      "Mechanism: it binds to DNA and uses iron to create free radicals, causing single and double-strand breaks.",
      "**Cell cycle: G2-phase specific.**",
      "Unique clinical advantage: unlike almost all other chemotherapy it has minimal bone marrow toxicity, which makes it easy to combine with other heavy drugs. It **cannot be used alone**.",
      "Primary uses: Hodgkin lymphoma, testicular and germ cell tumors, and squamous cell cancers. In combination with cisplatin it is used for testicular or germ cell tumors. It is currently not used for squamous cell carcinoma due to the development of targeted therapies or immunotherapy.",
      "Elimination: renal, requiring dose reduction for renal dysfunction."
    ]},
    {t:"key", label:"Bleomycin pulmonary fibrosis {MK}", items:[
      "Dose-limiting toxicity: pulmonary toxicity, meaning lung scarring or pneumonitis, causing pulmonary fibrosis.",
      "Symptoms: dry cough, shortness of breath, and crackles during breathing.",
      "Risk factors: a cumulative dose over `400` units, age over `70`, and prior lung disease or chest radiation. Usually in the clinics only 15 units are administered.",
      "Monitoring: patients often require periodic lung function tests to ensure the lungs are not being permanently damaged."
    ]}
  ]},
  { id:"m15-s17", n:"XVII", title:"Targeted Therapies: Antibodies and Kinase Inhibitors", blocks:[
    {t:"key", label:"Trastuzumab and the antibody-drug conjugates, from Batch 2028 {OT}", items:[
      "The development of trastuzumab in breast cancer is the addition of payloads, which are a prodrug or chemotherapy drug attached to the trastuzumab, for example **trastuzumab plus deruxtecan**.",
      "HER2-positive breast cancers are typically treated with trastuzumab in combination with chemotherapy, where trastuzumab is a targeted therapy that binds to the HER2 receptors expressed on tumor cells.",
      "However, breast cancer is heterogeneous, meaning a single tumor may contain a mixture of different molecular subtypes, such as luminal A, luminal B, HER2-enriched and even triple-negative components, so not all tumor cells within the same mass will express HER2 receptors.",
      "If treatment relies solely on targeted therapy without any cytotoxic payload it will primarily affect only the HER2-positive cells, and tumor cells that do not express HER2 will not be effectively targeted, leading to potential treatment failure.",
      "This is where antibody-drug conjugates become important: once the drug binds to HER2-positive cells and is internalized, it releases the chemotherapy intracellularly, causing cell death. This can also produce a bystander effect, where neighbouring tumor cells, regardless of their receptor status, are affected by the released cytotoxic agent.",
      "Thus antibody-drug conjugates are particularly useful in heterogeneous tumors, because they can target HER2-positive cells while also exerting effects on adjacent HER2-negative tumor cells within the tumor microenvironment."
    ]},
    {t:"key", label:"Rituximab {MK}", items:[
      "**Anti-CD20, used in non-Hodgkin lymphoma.**",
      "Hepatitis is screened before using rituximab, because patients with chronic hepatitis can undergo fatal liver failure.",
      "Pulmonary tuberculosis, Pneumocystis jirovecii and cytomegalovirus are also screened."
    ]},
    {t:"key", label:"BCR-ABL tyrosine kinase inhibitors {MK}", items:[
      "The target: the BCR-ABL fusion protein, caused by the Philadelphia chromosome translocation between chromosomes 9 and 22, which can be seen in chronic myelogenous leukemia. **Tyrosine kinases are receptors.**",
      "Mechanism: they block the ATP-binding site of the tyrosine kinase, stopping the growth signal.",
      "Imatinib, also called Gleevec, is the first line gold standard for chronic myelogenous leukemia and for gastrointestinal stromal tumor that is c-KIT positive.",
      "Dasatinib and nilotinib are second generation drugs, `20 to 50` times more potent than imatinib.",
      "Ponatinib is the only tyrosine kinase inhibitor that overcomes the notorious T315I gatekeeper mutation, where threonine at position 315 is replaced by isoleucine.",
      "Clinical caution: avoid grapefruit and starfruit, which inhibit CYP3A4, and check for drug interactions with warfarin and phenytoin."
    ]},
    {t:"figure", slot:"m15-f4", caption:"Figure No. 4 Tyrosine kinase receptors drawn in a membrane, with FGF receptors, PDGF receptors, VEGF receptors, SCF receptors and HGF receptors each paired to their kinase domains, feeding into a downstream activation hub of KRAS, RAF, MEK, ERK, mTOR, PAK, PI3K and TSC1/2 that drives survival, cellular proliferation, migration, angiogenesis and metastasis."},
    {t:"key", label:"Downstream activation {MK}", items:[
      "If you activate these tyrosine kinases it will go to downstream activation through KRAS, RAF, MEK, mTOR, TSC1 and TSC2, PI3K, PAK and ERK.",
      "Endless cycles: survival, cellular proliferation, migration, angiogenesis and metastasis.",
      "Tyrosine kinase inhibitors will block one of these receptors. In cancer cells you need to test if receptors are present in the cancer for you to start these targeted treatments, since they target specific receptors in the body."
    ]},
    {t:"figure", slot:"m15-f5", caption:"Figure No. 5 Development of tyrosine kinase inhibitors, a timeline from 2009 to 2022 with landmark trials in boxes above and below the years, running from the IPASS and NEJ002 gefitinib trials through the LUX-Lung, EURTAC, ARCHER 1050, FLAURA and AURA osimertinib trials to the ORIENT-31 and CHRYSALIS-2 combination trials."},
    {t:"key", label:"EGFR inhibitors, the monoclonal antibodies {MK}", items:[
      "The target: the extracellular domain of the epidermal growth factor receptor, which is part of the HER1 family.",
      "Cetuximab is chimeric, a G1 isotype, used in colorectal cancer and head and neck cancer.",
      "Panitumumab is fully human, a G2 isotype, used in colorectal cancer.",
      "The RAS rule: these drugs only work if the tumor has wild-type RAS. If KRAS or NRAS is mutated, the pathway is on downstream and these drugs will fail. It is one of the molecular tests requested in stage IV colorectal cancer.",
      "Side effects: acneiform skin rash, which correlates with response, and hypomagnesemia, meaning low magnesium.",
      "Black box warning: risk of sudden death when cetuximab is combined with radiation for head and neck cancer."
    ]},
    {t:"key", label:"EGFR inhibitors, the small molecules {MK}", items:[
      "**Target: the intracellular kinase domain of EGFR.**",
      "Erlotinib and afatinib are first line for non-small cell lung cancer with exon 19 deletions or exon 21 mutations. Doc says that is not true any more as first line, but it is still considered first line according to the book.",
      "Osimertinib specifically targets the T790M mutation, which causes resistance to earlier tyrosine kinase inhibitors. Doc says it has replaced erlotinib and afatinib as the first line drug for non-small cell lung cancer.",
      "Patient profile: nonsmokers and those with bronchoalveolar histology often respond better.",
      "Toxicity: acneiform rash, diarrhea, and unique to osimertinib, QTc prolongation and cardiomyopathy. **Requirement: secure cardiology clearance before starting osimertinib.**"
    ]},
    {t:"key", label:"The ERBB family {MK}", items:[
      "One of the most studied receptor families. HER2 receptors are used in breast cancer diagnosis, with **monoclonal antibodies trastuzumab, pertuzumab and trastuzumab deruxtecan**.",
      "Only EGFR and HER2 are targetable with existing drugs.",
      "One of the mechanisms of breast cancer is that once you block HER2, the cancer tries to activate HER3, creating a linkage of HER2 and HER3 that activates HER2.",
      "Pertuzumab is often considered a HER3 inhibitor but it is actually not. Its mechanism is that it prevents cross linkage of HER2 to HER3.",
      "Trastuzumab prevents activation of HER2, as an anti-HER2 receptor agent.",
      "Homodimerization and heterodimerization of ERBB receptors generates a JAK mutation or activates the JAK, PI3K, PLC-gamma and RAS-GTP pathway, which drives cell proliferation and tumor growth.",
      "Anti-HER2 agents are part of the ERBB family, used to treat breast cancer, and cause reversible cardiotoxicity, against the irreversible toxicity of the anthracyclines."
    ]},
    {t:"figure", slot:"m15-f6", caption:"Figure No. 6 ERBB receptor-dependent signaling, the four receptors EGFR, HER2, HER3 and HER4 drawn in the membrane with their ligands listed above, EGF, TGF-alpha, EPF, EPR, BTC and HB-EGF for EGFR and the neuregulins for HER3 and HER4, and the downstream cascades RAS-GTP to Raf to MEK, PI3K to PDK1 to AKT, JAK to STAT, and PLC-gamma to PKC."}
  ]},
  { id:"m15-s18", n:"XVIII", title:"VEGF Inhibitors, Multi-Kinase Inhibitors and Immunotherapy", blocks:[
    {t:"key", label:"VEGF inhibitors, starving the tumor {MK}", items:[
      "The concept is angiogenesis inhibition: tumors need new blood vessels to grow, and VEGF is the signal that builds them.",
      "Bevacizumab, also called Avastin, binds the VEGF-A ligand, and is **used in colorectal, lung and ovarian cancer**.",
      "**Ramucirumab directly targets the VEGF-R2 receptor.**",
      "Ziv-aflibercept is a decoy receptor, a VEGF trap, that sucks up VEGF-A and VEGF-B."
    ]},
    {t:"key", label:"Specific toxicities of the VEGF inhibitors {MK}", items:[
      "**Hypertension.**",
      "**Proteinuria.**",
      "**Bleeding.**",
      "Impaired wound healing, so the drug must be stopped before surgery.",
      "**Gastrointestinal perforation.**",
      "**Arterial clots, meaning stroke or myocardial infarction.**",
      "If a patient has bleeding, for example hematochezia or hematuria, this agent cannot be used because it would lead to uncontrollable bleeding."
    ]},
    {t:"key", label:"Multi-kinase inhibitors {MK}", items:[
      "**Agents: sorafenib, sunitinib and pazopanib.**",
      "Mechanism: oral drugs that hit multiple targets, namely VEGFR, PDGFR, c-kit and Raf.",
      "Primary uses: advanced renal cell carcinoma, and hepatocellular or liver cancer.",
      "Sorafenib has a high incidence of hand-foot skin reaction, at `30 to 50%`.",
      "Sunitinib carries a potential for congestive heart failure.",
      "In general they cause hypertension and significant fatigue."
    ]},
    {t:"key", label:"Immunotherapy {MK}", items:[
      "One of the hallmarks or gold standards for treating cancer, which might propose a cure even at stage 4.",
      "Mechanism: it makes cancer cells sensitive to the immune system, so the immune system attacks cancer cells.",
      "Side effects are the -itis group, for example carditis, pneumonitis, ileitis and thyroiditis. Since it activates the immune system, which becomes overactive, it can attack other normal cells, creating inflammation. These are rare and do not normally show in treatment, but are life-threatening.",
      "**Contraindication: active autoimmune disease.**"
    ]},
    {t:"note", label:"Why cancer develops despite an intact immune system", text:"As the body fights against cancer there is damage in the cells. The immune system attacks and detects the cancer cells, which is why most people do not develop cancer. If the cancer cell learns how to stop the immune system it can create an environment where it shuts down and attacks the immune system, giving an immunocompromised patient. Unlike human immunodeficiency virus, which depletes T cells, cancer cells mask themselves from the circulating white cells and memory T cells."},
    {t:"figure", slot:"m15-f7", caption:"Figure No. 7 CTLA-4 and PD-1 or PD-L1 checkpoint blockade for cancer treatment, the priming phase in the lymph node where anti-CTLA-4 ipilimumab blocks the inhibitory signal between the dendritic cell and the T cell, and the effector phase in peripheral tissue where anti-PD-1 agents cemiplimab, nivolumab and pembrolizumab and anti-PD-L1 agents atezolizumab, avelumab and durvalumab block the negative regulation between the tumor cell and the activated T cell."},
    {t:"table", title:"Table No. 1 Summary of anticancer drugs {MK}", caption:"The critical toxicity of each agent and how it is prevented.", head:["Drug or class","Critical toxicity","Prevention or note"], rows:[
      ["**Anthracyclines**","**Cardiotoxicity**","**Monitor cumulative dose** and **use dexrazoxane**"],
      ["**Bleomycin**","**Pulmonary fibrosis**","**Monitor lung function** and **limit lifetime dose**"],
      ["**Vincristine**","**Peripheral neuropathy**","**Dose-limiting**; **avoid in severe liver disease**"],
      ["**Irinotecan**","**Severe diarrhea**","**Atropine for the early form**, **loperamide for the late form**"],
      ["**Cyclophosphamide**","**Hemorrhagic cystitis**","**Aggressive hydration** and **mesna**"],
      ["**Cisplatin**","**Nephrotoxicity**","**Aggressive hydration** and **mannitol**"]
    ]}
  ]},
  { id:"m15-s19", n:"XIX", title:"Clinical Pharmacology by Cancer: Leukemias, Lymphomas and Myeloma", blocks:[
    {t:"note", label:"Status of this section", text:"The trans flags this whole clinical pharmacology list as not discussed by the lecturer but related to Table No. 1."},
    {t:"key", label:"Childhood acute lymphoblastic leukemia {OT}", items:[
      "Induction: vincristine plus prednisone, with a `90%` remission rate.",
      "Sanctuary sites: leukemic cells hide in the brain and testes.",
      "Central nervous system prophylaxis: intrathecal methotrexate is the standard of care.",
      "Refractory option: CAR T-cell therapy, tisagenlecleucel, targets CD19."
    ]},
    {t:"key", label:"Adult acute myeloid leukemia and chronic myelogenous leukemia {OT}", items:[
      "Adult acute myeloid leukemia mainstay: cytarabine plus an anthracycline, usually idarubicin.",
      "Chronic myelogenous leukemia target: the Philadelphia chromosome translocation of chromosomes 9 and 22, and the BCR-ABL oncoprotein.",
      "**Treatment: tyrosine kinase inhibitors.** Lineup: imatinib first line, then dasatinib or nilotinib, then ponatinib for the T315I mutation."
    ]},
    {t:"key", label:"Hodgkin lymphoma {OT}", items:[
      "Biology: characterized by malignant Reed-Sternberg cells of B-cell origin. **`80%` are Epstein-Barr virus positive.**",
      "Early stage I and IIA: brief chemotherapy plus involved-field radiation.",
      "Advanced stage III and IV: the ABVD regimen of doxorubicin, bleomycin, vinblastine and dacarbazine.",
      "ABVD is preferred over the older MOPP regimen due to less infertility and fewer secondary cancers.",
      "Refractory disease: immune checkpoint inhibitors nivolumab and pembrolizumab, targeting PD-1."
    ]},
    {t:"key", label:"Non-Hodgkin lymphoma {OT}", items:[
      "Follicular or nodular lymphoma is low-grade and slow-growing but generally incurable, and is often managed with watchful waiting until symptoms appear.",
      "Diffuse large B-cell lymphoma is aggressive but potentially curable.",
      "Standard regimen: R-CHOP, that is rituximab plus cyclophosphamide, doxorubicin, vincristine and prednisone.",
      "Advanced therapy: CAR T-cell therapy, tisagenlecleucel, for relapsed cases."
    ]},
    {t:"key", label:"Multiple myeloma {OT}", items:[
      "Clinical signs: bone pain, lytic lesions, fractures and anemia.",
      "Modern triplet therapy: a proteasome inhibitor plus an immunomodulatory drug plus dexamethasone.",
      "Proteasome inhibitors: bortezomib, which inhibits NF-kappa-B and is given intravenously or subcutaneously, and ixazomib, the first oral proteasome inhibitor.",
      "Immunomodulatory drugs: thalidomide, effective but causing neurotoxicity; lenalidomide, widely used first line with lower neurotoxicity; and pomalidomide, used to overcome resistance to the first two.",
      "Calcium elevation, renal insufficiency, anemia and bone lesions, abbreviated CRAB, are usually seen in patients with multiple myeloma."
    ]}
  ]},
  { id:"m15-s20", n:"XX", title:"Clinical Pharmacology by Cancer: Solid Tumors", blocks:[
    {t:"key", label:"Breast cancer {OT}", items:[
      "Adjuvant in early stage: CMF, that is cyclophosphamide, methotrexate and 5-FU, or FAC and FEC, which are anthracycline-based. **If HER2 positive, add trastuzumab.**",
      "Hormonal therapy in estrogen or progesterone receptor positive disease: tamoxifen for 5 years pre- or postmenopausally, and aromatase inhibitors anastrozole or letrozole postmenopausally.",
      "Advanced or triple-negative disease often requires systemic chemotherapy with the anthracyclines and taxanes. Triple-negative patients may benefit from atezolizumab, a PD-L1 inhibitor.",
      "HER2 targeted: lapatinib, a tyrosine kinase inhibitor, or ado-trastuzumab emtansine, an antibody-drug conjugate."
    ]},
    {t:"key", label:"Prostate cancer {OT}", items:[
      "First-line in hormone sensitive disease: androgen deprivation therapy via LHRH agonists leuprolide and goserelin.",
      "Abiraterone inhibits steroid synthesis and is used in high-risk or metastatic cases.",
      "Castration-resistant disease: docetaxel plus prednisone is the standard of care for survival advantage. Sipuleucel-T is a personalized dendritic cell vaccine for asymptomatic patients.",
      "Palliation: mitoxantrone plus prednisone for bone pain relief."
    ]},
    {t:"key", label:"Colorectal and hepatocellular cancer {OT}", items:[
      "Adjuvant in stage III colorectal cancer: FOLFOX or CAPOX for `3 to 6 months`.",
      "Metastatic colorectal cancer: a continuum of care using 5-FU, oxaliplatin and irinotecan.",
      "Biologics: bevacizumab as anti-VEGF, or cetuximab and panitumumab as anti-EGFR. Restriction: anti-EGFR drugs only work if the tumor is RAS wild-type.",
      "Hepatocellular first-line: sorafenib or lenvatinib, which are multikinase inhibitors. Second-line: regorafenib, a tyrosine kinase inhibitor, or nivolumab and pembrolizumab as immune checkpoint inhibitors."
    ]},
    {t:"key", label:"Lung cancer {OT}", items:[
      "Non-small cell lung cancer subtypes: adenocarcinoma, squamous cell and large cell.",
      "Standard of care: platinum-based doublets, that is cisplatin or carboplatin plus another agent.",
      "Non-squamous: pemetrexed plus platinum plus pembrolizumab. Squamous: gemcitabine plus platinum plus necitumumab.",
      "Maintenance: pemetrexed is used if the disease is stable after 4 cycles of initial chemotherapy.",
      "Targeted therapy based on molecular testing: EGFR mutations take erlotinib, afatinib or osimertinib, with osimertinib preferred for T790M resistance. ALK-positive disease takes crizotinib in the first generation or alectinib and lorlatinib in the next generation.",
      "Small cell lung cancer is the most aggressive form, highly sensitive to chemotherapy initially but recurring quickly.",
      "Small cell first-line in extensive stage: platinum, cisplatin or carboplatin, plus etoposide plus atezolizumab, an anti-PD-L1 agent. **Second-line: topotecan or nivolumab.** Early stage is potentially curable with combined chemotherapy and radiation."
    ]},
    {t:"key", label:"Ovarian, testicular and brain cancer {OT}", items:[
      "Ovarian cancer often remains hidden until it metastasizes and usually presents with malignant ascites.",
      "Standard treatment: surgery followed by carboplatin plus paclitaxel. Recurrent disease: topotecan, altretamine or liposomal doxorubicin.",
      "PARP inhibitors olaparib, niraparib and rucaparib are specifically for patients with BRCA mutations, used as maintenance therapy following a platinum-based response.",
      "Testicular cancer is the success story, with high cure rates over `90%` response, using the PEB protocol of cisplatin plus etoposide plus bleomycin.",
      "Brain gliomas are difficult because most drugs cannot cross the blood brain barrier. Nitrosoureas carmustine and lomustine are traditionally used, temozolomide is the standard alkylating agent for glioblastoma multiforme, and bevacizumab is approved for progressive glioblastoma as a single agent."
    ]},
    {t:"key", label:"Malignant melanoma {OT}", items:[
      "Targeted therapy for BRAF V600E and V600K mutations: vemurafenib, dabrafenib or encorafenib.",
      "MEK inhibitors trametinib or binimetinib, usually used in combination with BRAF inhibitors.",
      "Immunotherapy is the new standard: the CTLA-4 inhibitor ipilimumab, and the PD-1 inhibitors nivolumab or pembrolizumab, often used in combination with ipilimumab.",
      "Adjuvant therapy: nivolumab or pembrolizumab are now used after surgery for high-risk patients."
    ]},
    {t:"key", label:"Late complications, the secondary malignancies {OT}", items:[
      "The risk: effective chemotherapy can sometimes cause a second cancer years later.",
      "Acute myelogenous leukemia is the most common secondary cancer, linked to alkylating agents melphalan and cyclophosphamide and to etoposide, and peaking at `5 to 9 years` after treatment.",
      "**Bladder cancer is specifically associated with cyclophosphamide.**",
      "Secondary squamous cell skin cancers can occur with BRAF inhibitors such as vemurafenib.",
      "Myelodysplastic syndrome and acute myeloid leukemia are also reported with PARP inhibitors, especially in BRCA mutation carriers."
    ]},
    {t:"note", label:"Source note", text:"The reference list reads: notes from the discussion by Dr. Alan Christopher Canlapan, and the Trans Batch 2028."}
  ]},
  {id:"m15-s21", num:"XXI", title:"Additional Detail and Abbreviations from the Trans", look:"plain", blocks:[
    {t:"prose", text:"This section gathers the details the trans carries in its margins, its toxicity columns and its abbreviation shorthand, so that nothing in the handout is left unexplained."},
    {t:"key", label:"Cisplatin's triad of organ toxicity", items:[
      "Cisplatin is **nephrotoxic**, meaning it damages the renal tubules, **ototoxic**, meaning it damages the hair cells of the inner ear and causes high-frequency hearing loss and tinnitus, and **gastrointestinal toxic**, meaning it causes severe nausea and vomiting.",
      "The requirement that follows: cisplatin often necessitates vigorous intravenous hydration to protect the kidney, usually with mannitol alongside it.",
      "Carboplatin was designed to avoid this triad, which is why its dose-limiting toxicity is myelosuppression instead."
    ]},
    {t:"key", label:"Checkpoint inhibitors and marrow disease", items:[
      "**Nivolumab**, a PD-1 blocking antibody, is listed in the trans with **myelodysplastic syndrome and acute myeloid leukemia** among its reported associations, alongside the immune-related organ inflammations.",
      "The immune-related toxicities of this class are remembered by the suffix **-itis**: carditis, pneumonitis, ileitis and thyroiditis, that is inflammation of the heart, lung, bowel and thyroid.",
      "These agents work by freeing **white blood cells and memory T cells** to recognize the tumor again, which is also why they inflame normal organs."
    ]},
    {t:"key", label:"Potency and dose figures named in the trans", items:[
      "**SN-38**, the active metabolite of irinotecan, is about `1,000` times more potent than the parent drug.",
      "On the log-kill plot, cancer symptoms may appear at about `10` to the 9th cells, and the patient dies at about `10` to the 12th cells.",
      "**Paclitaxel** has broad activity across ovarian, breast and lung cancer."
    ]},
    {t:"table", title:"Abbreviations Used in the Trans", head:["Abbreviation","What it stands for"], rows:[
      ["MTX","Methotrexate"],
      ["NSCLC","Non small cell lung cancer"],
      ["HCC","Hepatocellular carcinoma"],
      ["HPV","Human papillomavirus"],
      ["HBV and HCV","Hepatitis B virus and hepatitis C virus"],
      ["EBV","Epstein-Barr virus"],
      ["HL","Hodgkin lymphoma"],
      ["CML","Chronic myelogenous leukemia"],
      ["GIST","Gastrointestinal stromal tumor"],
      ["ADC","Antibody-drug conjugate, as in ado-trastuzumab emtansine"],
      ["ADT","Androgen deprivation therapy"],
      ["MDS and AML","Myelodysplastic syndrome and acute myeloid leukemia"],
      ["WBC","White blood cell"],
      ["TTP","Thrombotic thrombocytopenic purpura"],
      ["DPD","Dihydropyrimidine dehydrogenase"],
      ["TPMT","Thiopurine methyltransferase"],
      ["HGPRT","Hypoxanthine-guanine phosphoribosyltransferase"]
    ]},
    {t:"key", label:"Other points carried in the margins", items:[
      "**Industrial and environmental toxins** sit alongside tobacco and ultraviolet light among the major external causes of cancer.",
      "A **curable subset exists in children**, which is why pediatric leukemias and lymphomas are treated with curative intent even when advanced.",
      "Cytarabine and fludarabine inhibit DNA polymerase alpha and beta, which is how they terminate the growing DNA chain.",
      "**Capecitabine**, written **Capecitabine** in the trans outline as the oral alternative, replaces infusional 5-FU where oral therapy is preferred.",
      "**Pralatrexate**, written **Pralatexate** in the trans outline, is the next-generation antifolate for T-cell lymphoma.",
      "**Cyclophosphamide** is listed in the toxicity table against **hemorrhagic** cystitis, with **aggressive** hydration as the response.",
      "For oxaliplatin the clinical tip is that patients are often advised to avoid cold drinks and to use gloves when handling frozen items during the period of cold-triggered neuropathy.",
      "Downstream signaling partners named in the trans include KRAS, RAF, MEK, mTOR, TSC1 and TSC2, PI3K, PAK and ERK, so neighboring tumor cells are affected regardless of their own receptor status.",
      "**Aromatase inhibitors**, for example **anastrozole and letrozole**, are the hormonal agents named for postmenopausal breast cancer.",
      "**Specific viruses are directly implicated** in the development of several human cancers, as the viral oncogenesis section sets out.",
      "**EBV-positive** disease and **androgen deprivation therapy**, abbreviated ADT, are both named in the clinical pharmacology sections."
    ]}
  ]}
  ],
  summary: [
    "About 20 million people are diagnosed with cancer worldwide each year, with nearly 9.7 to 10 million deaths annually.",
    "Global cancer cases are projected to rise by 77 percent by 2050, driven by aging populations and lifestyle factors.",
    "Over 150,000 new cancer cases are detected in the Philippines annually, and about 90,000 Filipinos die of cancer each year.",
    "Cancer is the 2nd leading cause of death in the Philippines, trailing only heart disease.",
    "The top four Philippine cancers are breast, then lung, then colorectal, then liver.",
    "Breast cancer leads in the Philippines while lung cancer leads globally, but lung cancer is the top killer in both.",
    "Lung cancer is poorly detected locally because of tuberculosis, and most diagnosed cases are already stage 4.",
    "Cancer is a failure in the control mechanisms for cell survival, proliferation and differentiation, so cells become immortal and evade apoptosis.",
    "Tumor markers such as CA19-9 and CA125 are not sensitive enough to diagnose, and are used to monitor treatment response.",
    "Germ cell tumors can be diagnosed using tumor markers, namely AFP, LDH and beta-hCG.",
    "Biopsy remains the gold standard for cancer diagnosis, though brain stem tumors are difficult to biopsy.",
    "The three criteria for detecting liver cancer are AFP at or above 400 ng per mL, arterial phase enhancement, and venous washout.",
    "A small subpopulation of tumor stem cells drives proliferation and has clonogenic capability.",
    "Metastasis is a hallmark, and seeing it on a scan means stage 4.",
    "Genetic instability selects stronger subclones, giving resistance to radiotherapy, cytotoxic chemotherapy, targeted therapy and immunotherapy.",
    "Next-generation sequencing identifies molecular variations and guides individualized treatment.",
    "Genetic means inborn. Somatic means acquired, and acquired changes are easier to correct.",
    "Ionizing radiation is a risk factor for acute leukemias, thyroid cancer, and breast, lung and skin cancers.",
    "Tobacco smoke is the leading chemical contributor, causing lung cancer, mesothelioma and bladder cancer.",
    "Asbestos and benzene cause lung and blood cancers. Aflatoxins and azo dyes cause liver and bladder cancers.",
    "Radon gas is a significant cause of lung cancer in non-smokers.",
    "Hepatitis B and C cause hepatocellular cancer. Human papillomavirus causes cervical, anal and oropharyngeal cancer.",
    "Epstein-Barr virus causes Burkitt lymphoma and nasopharyngeal cancer. Merkel cell polyomavirus causes an aggressive skin cancer.",
    "Human immunodeficiency virus is linked to Hodgkin and non-Hodgkin lymphoma, Kaposi sarcoma through HHV-8, and nasopharyngeal, oropharyngeal and anal cancers.",
    "Oncogenes are mutated normal genes coding for growth factors and receptors, driving constant overexpression.",
    "The BCL-2 family are pro-survival genes that prevent apoptosis and correlate with telomerase.",
    "p53 is the guardian of the genome and the most critical tumor suppressor, mutated in up to 50 percent of all human solid tumors.",
    "One third of patients with localized disease are cured by surgery or radiotherapy alone.",
    "Combining chemotherapy with radiation or surgery raises the overall cure rate to about 50 percent of all diagnosed patients.",
    "Chemotherapy alone cures under 10 percent of patients if the cancer is already advanced.",
    "Primary induction chemotherapy is the main treatment for advanced or metastatic cancer where no other option exists.",
    "Adults curable with primary induction include Hodgkin and non-Hodgkin lymphoma, leukemia and germ cell cancer, even at stage 4.",
    "Children curable with primary induction include Wilms tumor, Burkitt lymphoma and acute lymphoblastic leukemia.",
    "Neoadjuvant chemotherapy is given before surgery or radiation to shrink the tumor and spare the organ.",
    "Neoadjuvant targets include bladder, breast, anal, gastroesophageal and non-small cell lung cancer.",
    "Adjuvant chemotherapy is given after surgery to eliminate microscopic cells and improve overall and disease-free survival.",
    "Adjuvant chemotherapy has proven success in colon, breast, gastric and lung cancers.",
    "Interferon alfa is used for 1 year in high-risk melanoma, though immunotherapy is now the mainstream treatment.",
    "Tamoxifen, anastrozole and letrozole target postmenopausal women with estrogen receptor positive tumors.",
    "In postmenopausal women estrone is the main estrogen, made in adipose tissue by aromatase, which the aromatase inhibitors block.",
    "Tamoxifen is safe in premenopausal women but raises uterine cancer risk in postmenopausal women.",
    "Hormonal therapy runs typically 5 years because these agents are cytostatic rather than cytocidal.",
    "Trastuzumab targets HER2 and cannot be used if the HER2 receptor is absent. Its cardiotoxicity is reversible.",
    "Cytotoxic drugs kill a constant fraction of cells, not a constant number, which is the log-kill hypothesis.",
    "There is an invariable inverse relationship between the number of cancer cells and the probability of a cure.",
    "The log-kill model works best for rapidly dividing liquid cancers like leukemias and lymphomas.",
    "Gompertzian growth is not exponential, and the growth fraction falls as the tumor enlarges.",
    "Tumor growth peaks at about one third of maximum size, which is why debulking surgery makes chemotherapy work better.",
    "G0 is the resting phase. The active phases are G1, S, G2 and M.",
    "Cell cycle-specific drugs only hit cycling cells. Cell cycle-nonspecific drugs can kill resting cells too.",
    "Single agents rarely cure advanced cancer, with Burkitt lymphoma the exception, treated with busulfan and bendamustine.",
    "Combinations give maximal cell kill, target heterogeneity, and prevent resistance.",
    "The four pillars of drug selection are proven efficacy, non-overlapping toxicity, optimal scheduling and molecular interaction.",
    "ABVD for Hodgkin lymphoma is doxorubicin, dacarbazine, bleomycin and vinblastine.",
    "Brentuximab vedotin is anti-CD30 and causes peripheral neuropathy.",
    "Chemotherapy follows a sigmoid dose-response curve, so a small drop in dose can massively cut the chance of cure.",
    "Cutting a dose by 20 percent may still shrink a tumor but leaves behind resistant cells that cause relapse.",
    "The three dose-intense strategies are dose escalation, dose-dense scheduling and sequential scheduling.",
    "Cancer drug doses are computed by body surface area, not by milligrams alone.",
    "Drug resistance is the primary reason chemotherapy fails to cure advanced cancers.",
    "Primary resistance exists before treatment. Acquired resistance develops after exposure to specific drugs.",
    "The Goldie-Coldman hypothesis says some cells are born resistant through spontaneous mutation before the first dose.",
    "A tumor that relapses after six cycles is probably resistant to the first drug, so the same drug cannot be reused.",
    "Mismatch repair defects are common in colorectal cancers and prevent recognition of damage from cisplatin or fluoropyrimidines.",
    "The MDR1 gene encodes P-glycoprotein, a surface pump that physically ejects chemotherapy from the cell.",
    "P-glycoprotein gives resistance to anthracyclines, taxanes, vinca alkaloids and small molecule inhibitors like imatinib.",
    "Alkylating agents damage DNA by attaching an alkyl group, and most are bifunctional with two reactive groups.",
    "The primary target of the alkylating agents is the N7 position of guanine.",
    "Alkylation gives miscoding, depurination and strand breakage, and the cell is most vulnerable in late G1 and S.",
    "Alkylating agent resistance comes from enhanced DNA repair, detoxification by glutathione, and reduced uptake.",
    "Glutathione is discouraged in patients on chemotherapy because it also protects the cancer cells.",
    "Alkylating agents hit bone marrow, gut epithelium, skin and hair, and the reproductive system, and are vesicants.",
    "Long-term alkylating agent use raises the risk of acute myelogenous leukemia, because they damage DNA.",
    "Cyclophosphamide is a prodrug activated by liver cytochrome P450 enzymes.",
    "Phosphoramide mustard is the active killer of cyclophosphamide. Acrolein is the by-product causing hemorrhagic cystitis.",
    "Adequate hydration is clinically most important against acrolein, but for exams the answer is mesna.",
    "Nitrosoureas BCNU and CCNU are highly lipid-soluble, cross the blood brain barrier, and treat brain tumors.",
    "Nitrosoureas target the O6 position of guanine, unlike other alkylating agents which target N7.",
    "Streptozocin is a sugar-containing nitrosourea for pancreatic islet cell carcinoma with minimal marrow toxicity.",
    "Temozolomide is the drug of choice for glioblastoma multiforme.",
    "Procarbazine is a weak monoamine oxidase inhibitor, so tyramine-containing foods and certain drugs must be avoided.",
    "Dacarbazine generates a methyl carbonium ion, is used in Hodgkin lymphoma and sarcoma, and causes severe nausea and vomiting.",
    "Bendamustine is a nitrogen mustard fused to a benzimidazole ring, only partially cross-resistant with other alkylators.",
    "Platinums bind the N7 position of guanine and form intrastrand and interstrand cross-links.",
    "Cisplatin is first generation and the gold standard, with nephrotoxicity as its dose-limiting toxicity.",
    "Carboplatin is cisplatin-light, with myelosuppression rather than nephrotoxicity as its dose-limiting toxicity.",
    "Oxaliplatin is the gastrointestinal specialist, works in mismatch repair defective tumors, and is the backbone of FOLFOX.",
    "Oxaliplatin causes peripheral sensory neuropathy, whose acute form is triggered by exposure to cold.",
    "Methotrexate binds dihydrofolate reductase, blocking tetrahydrofolate production.",
    "Methotrexate is trapped in cancer cells as polyglutamates, and leucovorin rescues normal cells from high-dose toxicity.",
    "Avoid aspirin, non-steroidal anti-inflammatory drugs and penicillin with methotrexate, since they block its renal excretion.",
    "Pemetrexed targets thymidylate synthase and is first-line for non-small cell lung cancer and mesothelioma.",
    "Patients on pemetrexed need folic acid and vitamin B12 to reduce mucositis, diarrhea and megaloblastic anemia.",
    "Pralatrexate is designed for better cell transport and is used for T-cell lymphoma.",
    "5-FU inhibits thymidylate synthase, causing thymineless death, and must be given intravenously.",
    "About 5 percent of patients lack dihydropyrimidine dehydrogenase, so a normal 5-FU dose can be lethal.",
    "Capecitabine is an oral prodrug converted to 5-FU, with the last step inside the tumor by thymidine phosphorylase.",
    "Capecitabine causes diarrhea and significant hand-foot syndrome but less hair loss and nausea than intravenous 5-FU.",
    "TAS-102 pairs trifluridine, the killer, with tipiracil, the bodyguard, for 5-FU refractory colorectal cancer.",
    "Cytarabine has zero activity in solid tumors and is used only for acute myeloid leukemia and non-Hodgkin lymphoma.",
    "Gemcitabine inhibits ribonucleotide reductase and DNA polymerase and causes strand termination, and is first-line for pancreatic cancer.",
    "6-MP and 6-TG are prodrugs activated by HGPRT. TPMT deficiency causes life-threatening marrow toxicity.",
    "Allopurinol inhibits xanthine oxidase, so 6-MP must be reduced by 50 to 75 percent. 6-TG has no such interaction.",
    "Fludarabine depletes CD4 and CD8 T cells, so Pneumocystis prophylaxis is mandated during and up to a year after therapy.",
    "Cladribine is the gold standard for hairy cell leukemia, given as a single 7-day continuous infusion.",
    "Vinca alkaloids come from the periwinkle, inhibit tubulin polymerization, and arrest mitosis in metaphase.",
    "Vinblastine, B for bone marrow, causes myelosuppression. Vincristine, N for nerve, causes peripheral neuropathy.",
    "Vincristine is marrow-sparing but can cause the syndrome of inappropriate antidiuretic hormone secretion and paralytic ileus.",
    "Taxanes come from the yew tree and stabilize microtubules by enhancing polymerization, acting in M-phase.",
    "Cabazitaxel is not a P-glycoprotein substrate, so it works in drug-resistant prostate cancer after docetaxel failure.",
    "Nab-paclitaxel needs no premedication, has lower marrow suppression and more reversible neurotoxicity, but costs far more.",
    "Ixabepilone works in taxane-resistant tumors. Eribulin blocks G2-M and is first-line for liposarcoma.",
    "Etoposide comes from the mayapple root and blocks topoisomerase II from resealing DNA strands.",
    "The oral etoposide dose is twice the intravenous dose, and elimination is renal.",
    "Topotecan is second-line for ovarian and small cell lung cancer, with renal elimination.",
    "Irinotecan is a prodrug converted by the liver to SN-38, 1,000 times more potent, with hepatic elimination.",
    "Early irinotecan diarrhea within 24 hours is cholinergic and treated with atropine. Late diarrhea is treated with loperamide.",
    "Anthracyclines come from Streptomyces peucetius and act four ways: topoisomerase II inhibition, free radicals, intercalation and membrane binding.",
    "Doxorubicin is the Red Devil. Daunorubicin and idarubicin are for acute myeloid leukemia. Epirubicin is more cardio-friendly.",
    "Mitoxantrone is a blue anthracene derivative that discolors fingernails, sclera and urine blue.",
    "Anthracycline cardiotoxicity is irreversible, with risk rising sharply above a cumulative dose of 450 mg per metre squared.",
    "Dexrazoxane is an iron chelator that protects the heart, and continuous infusion reduces cardiac damage.",
    "Anthracyclines cause radiation recall, severe skin inflammation at sites of previous radiation.",
    "Mitomycin is uniquely effective against hypoxic tumor cells at the centre of solid masses.",
    "Only mitomycin and gemcitabine can be administered intravesically, directly into the bladder.",
    "Bleomycin uses iron to create free radicals, is G2-phase specific, and uniquely has minimal bone marrow toxicity.",
    "Bleomycin pulmonary fibrosis is dose-limiting, with risk above 400 units, over age 70, or with prior lung disease or chest radiation.",
    "Rituximab is anti-CD20 for non-Hodgkin lymphoma, and hepatitis must be screened before use.",
    "Imatinib blocks the BCR-ABL ATP-binding site and is first line for chronic myelogenous leukemia and c-KIT positive GIST.",
    "Ponatinib is the only tyrosine kinase inhibitor that overcomes the T315I gatekeeper mutation.",
    "Avoid grapefruit and starfruit with tyrosine kinase inhibitors, since they inhibit CYP3A4.",
    "Cetuximab and panitumumab only work in RAS wild-type tumors, and cause acneiform rash and hypomagnesemia.",
    "Cetuximab combined with radiation for head and neck cancer carries a black box warning for sudden death.",
    "Osimertinib targets the T790M resistance mutation and needs cardiology clearance for QTc prolongation and cardiomyopathy.",
    "Pertuzumab prevents cross linkage of HER2 to HER3. Trastuzumab prevents activation of HER2 itself.",
    "Bevacizumab binds VEGF-A. Ramucirumab targets VEGF-R2. Ziv-aflibercept is a decoy receptor trapping VEGF-A and B.",
    "VEGF inhibitors cause hypertension, proteinuria, bleeding, impaired wound healing, gastrointestinal perforation and arterial clots.",
    "Sorafenib, sunitinib and pazopanib hit VEGFR, PDGFR, c-kit and Raf, and are used in renal cell and hepatocellular carcinoma.",
    "Immunotherapy side effects are the -itis group, from an overactive immune system, and active autoimmune disease is a contraindication.",
    "ABVD is preferred over MOPP in Hodgkin lymphoma because it causes less infertility and fewer secondary cancers.",
    "R-CHOP is the standard regimen for diffuse large B-cell lymphoma.",
    "CRAB in multiple myeloma stands for calcium elevation, renal insufficiency, anemia and bone lesions.",
    "The PEB protocol for testicular cancer is cisplatin, etoposide and bleomycin, with over 90 percent response.",
    "Secondary acute myelogenous leukemia peaks 5 to 9 years after treatment and is linked to alkylating agents and etoposide.",
    "Bladder cancer as a secondary malignancy is specifically associated with cyclophosphamide."
  ],
  quiz: [
  { key:"exam", label:"Recall and Understanding", items:[
  {q:"How many people are diagnosed with cancer worldwide each year?", lvl:1, opts:["Approximately 2 million people across all countries", "Approximately 200 million people worldwide", "Approximately 20 million", "Approximately 500,000 in a typical year"], a:2, r:"Approximately `20 million` people are diagnosed with cancer worldwide each year (Sec. I)."},
  {q:"By how much are global cancer cases projected to rise by 2050?", lvl:1, opts:["By 17 percent over current figures", "By 177 percent over current figures", "By 77 percent", "They are projected to fall slightly"], a:2, r:"Global cases are projected to rise by `77%` by 2050 (Sec. I)."},
  {q:"How many new cancer cases are detected in the Philippines annually?", lvl:1, opts:["Over 1.5 million cases each year", "About 15,000 cases each year", "Over 150,000", "About 90,000 cases each year"], a:2, r:"Over `150,000` new cases are detected in the Philippines annually (Sec. I)."},
  {q:"Where does cancer rank among causes of death in the Philippines?", lvl:1, opts:["1st, ahead of all other causes", "2nd, trailing only heart disease", "4th, after infection and injury", "5th, well behind the leading causes"], a:1, r:"Cancer is the 2nd leading cause of death in the Philippines, trailing only heart disease (Sec. I)."},
  {q:"Which cancer is the most common overall in the Philippines?", lvl:1, opts:["Breast", "Lung, as it is worldwide", "Colorectal, from a westernizing diet", "Liver, from hepatitis B infection"], a:0, r:"The top four Philippine cancers are breast, the most common overall, then lung, then colorectal, then liver (Sec. I)."},
  {q:"Which cancer is the leading cause of cancer death both globally and locally?", lvl:1, opts:["Lung", "Breast, the most common in the Philippines", "Colorectal, because it presents late", "Liver, through chronic viral hepatitis"], a:0, r:"In terms of mortality, lung cancer is the top leading both in the global and in the local setting (Sec. I)."},
  {q:"Why is lung cancer poorly detected in the Philippines?", lvl:1, opts:["Because the population smokes far less than elsewhere", "Because of tuberculosis, so most cases are already stage 4", "Because diagnostic imaging is largely unavailable outside the capital region", "Because the disease is genuinely rarer in Filipinos"], a:1, r:"Lung cancer is poorly detected in our country because of tuberculosis, and most of the diagnosed lung cancers are already at stage 4 (Sec. I)."},
  {q:"What does the trans mean by defective regulation in cancer?", lvl:1, opts:["A failure in the control mechanisms for cell survival, proliferation and differentiation", "A failure of the immune system to make antibodies against the tumor cells", "A failure of the liver to detoxify environmental carcinogens", "A failure of the blood supply to reach the growing tumor mass"], a:0, r:"Defective regulation: a failure in the control mechanisms for cell survival, proliferation and differentiation, so **cells become immortal and evade apoptosis** (Sec. I)."},
  {q:"Why are tumor markers such as CA19-9 and CA125 not used to diagnose cancer?", lvl:1, opts:["Because they are too expensive for routine clinical use", "Because they are not sensitive; they are used to monitor treatment response", "Because they take several weeks for the laboratory to report", "Because they are only raised in benign rather than malignant disease"], a:1, r:"Tumor markers are not used to diagnose patients because they are not sensitive, but are used to monitor treatment response (Sec. I)."},
  {q:"Which tumors can be diagnosed using tumor markers?", lvl:1, opts:["Germ cell tumors, using AFP, LDH and beta-hCG", "Breast cancers, using CA19-9 and CA125 together", "Colorectal cancers, using carcinoembryonic antigen alone", "Brain stem tumors, which cannot otherwise be biopsied"], a:0, r:"Germ cell tumors can be diagnosed using tumor markers, namely AFP, LDH and beta-hCG (Sec. I)."},
  {q:"What remains the gold standard for cancer diagnosis?", lvl:1, opts:["Biopsy", "Serum tumor marker measurement", "Triphasic computed tomography scanning", "Next-generation sequencing of circulating DNA"], a:0, r:"Biopsy remains the gold standard for cancer diagnosis (Sec. I)."},
  {q:"Which alpha-fetoprotein level is one of the three criteria for detecting liver cancer?", lvl:1, opts:["At or above 40 ng per mL", "At or above 4000 ng per mL", "Any detectable level at all", "At or above 400 ng per mL"], a:3, r:"**Alpha-fetoprotein at or above `400 ng/mL`** (Sec. I)."},
  {q:"Which two imaging features complete the three criteria for liver cancer?", lvl:1, opts:["Arterial phase enhancement and venous washout", "Portal vein thrombosis and ascites on ultrasound", "Calcification and a fatty liver background", "Cystic change and a thickened capsule"], a:0, r:"Arterial phase enhancement, seen on a triphasic scan, and **venous washout** (Sec. I)."},
  {q:"What does clonogenic capability mean for tumor stem cells?", lvl:1, opts:["They can undergo repeated cycles of proliferation", "They can migrate through the basement membrane", "They can evade recognition by circulating cytotoxic T lymphocytes", "They can survive without any oxygen supply at all"], a:0, r:"Clonogenic capability: these cells have the unique ability to undergo repeated cycles of proliferation (Sec. II)."},
  {q:"What stage does metastasis on a patient's scan indicate?", lvl:1, opts:["Stage 2 in most solid tumors", "Stage 3 regardless of the organ involved", "Stage 4", "The stage cannot be inferred from metastasis"], a:2, r:"If you see this in a patient's scan, it pertains to stage 4 (Sec. II)."},
  {q:"What does genetic instability select for?", lvl:1, opts:["Weaker subclones that respond better to chemotherapy", "Cells that remain permanently in the G0 resting phase", "Cells that lose the ability to divide at all", "Stronger subclones that survive better in the host environment"], a:3, r:"Subclone selection: genetic instability leads to the selection of stronger subclones that survive better in the host environment (Sec. II)."},
  {q:"What is the difference between a genetic and a somatic change?", lvl:1, opts:["Genetic means acquired some time after birth, while somatic means present from conception", "Genetic refers to germ cells only; somatic refers to the blood only", "Genetic means an inborn gene; somatic means acquired and is easier to correct", "There is no meaningful difference between the two terms"], a:2, r:"Genetic means an inborn gene. Somatic means acquired, which is easier to correct (Sec. III)."},
  {q:"Why do Australians have a high incidence of melanoma?", lvl:1, opts:["Because of a shared inherited BRCA mutation", "Largely due to high ultraviolet exposure", "Because of widespread radon gas in housing", "Because of dietary aflatoxin exposure"], a:1, r:"Australians have a high incidence of melanoma and other skin cancers, largely due to high ultraviolet exposure (Sec. III)."},
  {q:"Which cancers are more common in Asians according to the trans?", lvl:1, opts:["Melanoma and the other skin cancers from ultraviolet exposure", "Mesothelioma and bladder cancer from occupational exposure", "Gastric cancer, nasopharyngeal cancer and some virus-related cancers", "Prostate cancer and testicular germ cell tumors"], a:2, r:"Asians have a higher incidence of certain cancers such as gastric cancer, nasopharyngeal cancer and some virus-related cancers (Sec. III)."},
  {q:"Which inherited mutations increase the risk of breast and ovarian cancers?", lvl:1, opts:["BRCA1 and BRCA2", "p53 and ahpC in combination", "KRAS and NRAS together", "MDR1 and TPMT"], a:0, r:"BRCA1 and BRCA2 mutations raise the risk of breast and ovarian cancers (Sec. III)."},
  {q:"Which factor is often considered the most significant in cancer development?", lvl:1, opts:["Age alone among the demographic factors", "Inherited single-gene predisposition", "Sex, through hormonal differences", "Environment"], a:3, r:"Environment is often considered the most significant factor in cancer development (Sec. III)."},
  {q:"Which cancers are linked to ionizing radiation?", lvl:1, opts:["Acute leukemias and thyroid cancer, plus breast, lung and skin cancers", "Mesothelioma and bladder cancer from occupational dusts", "Liver and bladder cancers from aflatoxins and azo dyes", "Cervical and anal cancers from viral infection"], a:0, r:"Ionizing radiation is a known risk factor for acute leukemias and thyroid cancer, plus breast, lung and skin cancers (Sec. III)."},
  {q:"Which cancers does tobacco smoke cause?", lvl:1, opts:["Lung cancer, mesothelioma and bladder cancer", "Thyroid cancer and the acute leukemias", "Liver cancer and cervical carcinoma", "Gastric adenocarcinoma and nasopharyngeal carcinoma of the head and neck"], a:0, r:"Tobacco smoke is the leading chemical contributor to multiple cancer types: lung cancer, mesothelioma and bladder cancer (Sec. III)."},
  {q:"Which cancers are linked to aflatoxins and azo dyes?", lvl:1, opts:["Lung and blood related cancers", "Liver and bladder cancers", "Thyroid and breast cancers", "Cervical and oropharyngeal cancers"], a:1, r:"Aflatoxins and azo dyes are associated with liver and bladder cancers (Sec. III)."},
  {q:"Radon gas is a significant cause of lung cancer in which group?", lvl:1, opts:["Non-smokers", "Heavy smokers over the age of fifty", "Patients already treated with chest radiation", "Industrial workers exposed to asbestos"], a:0, r:"Radon gas is a significant cause of lung cancer in non-smokers (Sec. III)."},
  {q:"Which cancer does human papillomavirus cause?", lvl:1, opts:["Hepatocellular, that is liver, cancer", "Burkitt lymphoma and nasopharyngeal cancer", "Cervical, anal and oropharyngeal cancer", "Kaposi sarcoma and the aggressive skin cancers"], a:2, r:"Human papillomavirus causes cervical, anal and oropharyngeal cancer (Sec. III)."},
  {q:"Which cancers does Epstein-Barr virus cause?", lvl:1, opts:["Burkitt lymphoma and nasopharyngeal cancer", "Cervical and anal carcinoma", "Hepatocellular carcinoma arising in the liver parenchyma", "Merkel cell carcinoma of the skin"], a:0, r:"Epstein-Barr virus causes Burkitt lymphoma and nasopharyngeal cancer (Sec. III)."},
  {q:"Which virus causes an aggressive skin cancer?", lvl:1, opts:["Merkel cell polyomavirus", "Human papillomavirus of the high-risk types", "Hepatitis C virus in chronic infection", "Epstein-Barr virus in its latent form"], a:0, r:"Merkel cell polyomavirus causes an aggressive skin cancer (Sec. III)."},
  {q:"What are oncogenes?", lvl:1, opts:["Genes that normally prevent cancer by halting the cell cycle at checkpoints", "Genes that encode the enzymes repairing DNA cross-links", "Mutated versions of normal cellular genes coding for growth factors and receptors", "Genes that encode the P-glycoprotein efflux pump"], a:2, r:"Oncogenes are mutated versions of normal cellular genes that code for growth factors and receptors (Sec. III)."},
  {q:"What does the BCL-2 family of genes do?", lvl:1, opts:["Prevents apoptosis, keeping damaged or malignant cells alive indefinitely", "Triggers apoptosis in any cell with irreparable DNA damage detected", "Encodes the receptors that growth factors bind to", "Repairs cross-links created by the alkylating agents"], a:0, r:"The BCL-2 family is a group of pro-survival genes that prevent apoptosis, allowing damaged or malignant cells to stay alive indefinitely (Sec. III)."},
  {q:"What is p53 known as?", lvl:1, opts:["The guardian of the genome", "The master oncogene of solid tumors", "The gatekeeper of the cell membrane", "The bouncer that pumps drugs out of the cell"], a:0, r:"The p53 gene is the guardian of the genome and the **most critical tumor suppressor identified** (Sec. III)."},
  {q:"In what proportion of human solid tumors are p53 mutations found?", lvl:1, opts:["Up to 5 percent of cases", "Nearly every solid tumor without exception", "Up to 50 percent", "Only in hereditary cancer syndromes"], a:2, r:"Mutations in p53 are found in up to `50%` of all human solid tumors (Sec. III)."},
  {q:"What happens when tumor suppressor genes are deleted or mutated?", lvl:1, opts:["The tumor becomes permanently arrested in the G0 resting phase", "The tumor loses its blood supply and becomes necrotic", "The tumor will not go to G0 and continues to synthesize and enter mitosis", "The tumor becomes uniformly sensitive to chemotherapy"], a:2, r:"When deleted or mutated the brakes fail, leading to tumor growth. The tumor will not stop or go to the G0 phase and will continue to synthesize and enter the mitosis phase (Sec. III)."},
  {q:"What proportion of patients with localized disease are cured by local treatment alone?", lvl:1, opts:["One half of all patients treated", "Nine in ten patients treated", "Under one in twenty patients", "One third"], a:3, r:"Localized disease: one third of patients are cured using local treatments alone, meaning **surgery or radiotherapy** (Sec. IV)."},
  {q:"To what level has combined modality treatment raised the overall cure rate?", lvl:1, opts:["About 50 percent of all diagnosed patients", "About 30 percent of all patients diagnosed each year", "Over 90 percent of all diagnosed patients", "Under 10 percent of all diagnosed patients"], a:0, r:"Combining chemotherapy with radiation or surgery has raised the overall cure rate to about `50%` of all diagnosed patients (Sec. IV)."},
  {q:"What proportion of advanced-stage patients does chemotherapy alone cure?", lvl:1, opts:["Less than 10 percent", "About half of all such patients", "About one third of such patients", "Over 80 percent of such patients"], a:0, r:"Chemotherapy alone cures less than `10%` of patients if the cancer is already at an advanced stage (Sec. IV)."},
  {q:"What is primary induction chemotherapy?", lvl:1, opts:["Chemotherapy given before surgery in order to shrink the primary tumor", "Chemotherapy given after surgery to clear microscopic disease", "The main treatment for advanced or metastatic cancer where no other options exist", "Hormonal therapy given for five years after local treatment"], a:2, r:"Primary induction chemotherapy is the main treatment for patients with advanced or metastatic cancer where no other options exist (Sec. IV)."},
  {q:"Which adult cancers are curable with primary induction chemotherapy?", lvl:1, opts:["Colon, breast, gastric and lung cancers at every stage", "Advanced pancreatic cancer and hepatocellular carcinoma", "Hodgkin and non-Hodgkin lymphoma, leukemia and germ cell cancer", "Malignant melanoma and renal cell carcinoma"], a:2, r:"Curable subset in adults: Hodgkin and non-Hodgkin lymphoma, leukemia and germ cell cancer, which is **curable even at stage 4** (Sec. IV)."},
  {q:"Which childhood cancers are curable with primary induction chemotherapy?", lvl:1, opts:["Neuroblastoma, retinoblastoma and medulloblastoma", "Osteosarcoma, Ewing sarcoma and rhabdomyosarcoma", "Wilms tumor, Burkitt lymphoma and acute lymphoblastic leukemia", "Hepatoblastoma and germ cell tumors of the ovary"], a:2, r:"Curable subset in children: Wilms tumor, Burkitt lymphoma and acute lymphoblastic leukemia (Sec. IV)."},
  {q:"When is neoadjuvant chemotherapy given?", lvl:1, opts:["After the primary tumor has been surgically removed", "Only when the cancer has already metastasized widely", "Before the main local treatment, that is surgery or radiation", "Only as hormonal therapy in receptor positive disease"], a:2, r:"Timing: administered before the main local treatment, that is surgery or radiation (Sec. IV)."},
  {q:"What does organ sparing mean in the neoadjuvant setting?", lvl:1, opts:["Preserving the structure and function of an organ rather than extensive removal", "Removing the whole organ to prevent any chance of recurrence", "Giving radiation only to the organ and sparing the rest of the body", "Delaying surgery until the patient has fully recovered"], a:0, r:"**Organ sparing** means to preserve the structure and function of an organ rather than proceeding immediately to extensive surgical removal (Sec. IV)."},
  {q:"Which cancers are common neoadjuvant targets?", lvl:1, opts:["Leukemia, lymphoma and the germ cell tumors", "Prostate, thyroid and renal cell carcinoma", "Glioblastoma multiforme and the other primary brain tumors", "Bladder, breast, anal, gastroesophageal and non-small cell lung cancer"], a:3, r:"Common targets: bladder, breast, anal, gastroesophageal and non-small cell lung cancer (Sec. IV)."},
  {q:"When is adjuvant chemotherapy given?", lvl:1, opts:["After the primary tumor has been surgically removed", "Before surgery to shrink the primary tumor", "Instead of surgery in operable disease", "Only when the patient relapses after a cure"], a:0, r:"Timing: administered after the primary tumor has been surgically removed (Sec. IV)."},
  {q:"In which cancers has adjuvant chemotherapy proven success?", lvl:1, opts:["Hodgkin lymphoma and the acute leukemias", "Glioblastoma and the other gliomas", "Hairy cell leukemia and chronic lymphocytic leukemia", "Colon, breast, gastric and lung cancers"], a:3, r:"Proven success in colon, breast, gastric and lung cancers (Sec. IV)."},
  {q:"For how long is interferon alfa used in high-risk melanoma?", lvl:1, opts:["3 months after surgery", "1 year", "5 years, like hormonal therapy", "Indefinitely until the disease progresses"], a:1, r:"Interferon alfa is used for 1 year in high-risk melanoma (Sec. IV)."},
  {q:"Which receptors do the monoclonal antibodies used in melanoma immunotherapy target?", lvl:1, opts:["PD-1 or PD-L1", "HER2 on the tumor cell surface", "VEGF-A in the circulation", "The epidermal growth factor receptor"], a:0, r:"These treatments, usually monoclonal antibodies targeting PD-1 or PD-L1, help the immune system recognize and attack tumor cells more effectively (Sec. IV)."},
  {q:"Which patients are targeted by hormonal therapy in breast cancer?", lvl:1, opts:["Premenopausal women with triple-negative tumors", "Postmenopausal women with estrogen receptor positive tumors", "All women with HER2-positive disease regardless of receptors", "Men with metastatic prostate cancer"], a:1, r:"Target: postmenopausal women with estrogen receptor positive tumors (Sec. IV)."},
  {q:"Which estrogen is the main one in postmenopausal women, and where is it made?", lvl:1, opts:["Estradiol, produced in the ovaries as before", "Estriol, produced by the placenta in small amounts", "Estrone, produced in adipose tissue via aromatase", "Estrone, produced entirely in the adrenal cortex"], a:2, r:"In postmenopausal women estrone is the main estrogen, produced in adipose tissue via aromatase (Sec. IV)."},
  {q:"What risk does tamoxifen carry in postmenopausal women?", lvl:1, opts:["Increased risk of uterine cancer", "Increased risk of ovarian cancer", "Increased risk of osteoporotic fracture", "Increased risk of hepatocellular carcinoma"], a:0, r:"Tamoxifen is safe in premenopausal women, but in postmenopausal women it can increase the risk of uterine cancer (Sec. IV)."},
  {q:"Why is hormonal therapy typically given for 5 years?", lvl:1, opts:["Because the drugs take five years to reach steady state", "Because resistance always develops within the sixth year", "Because five years is the longest the drugs are licensed for", "Because these agents are cytostatic rather than cytocidal"], a:3, r:"Duration is typically 5 years, as these are cytostatic, meaning slow growth, rather than cytocidal, meaning they kill cells (Sec. IV)."}
  ]},
  { key:"exam2", label:"Application and Analysis", items:[
  {q:"What is the principle of the log-kill hypothesis?", lvl:3, opts:["Cytotoxic drugs kill a constant number of cells regardless of tumor size", "Cytotoxic drugs kill only cells in the resting G0 phase of the cycle", "Cytotoxic drugs kill cells in direct proportion to the dose given", "Cytotoxic drugs kill a constant fraction of cells rather than a constant number"], a:3, r:"Principle: cytotoxic drugs kill a constant fraction of cells rather than a constant number (Sec. V)."},
  {q:"What is the cardinal rule of the log-kill hypothesis?", lvl:3, opts:["A direct relationship between tumor size and response to chemotherapy", "An invariable inverse relationship between cell number and the probability of cure", "A fixed cure rate regardless of how early treatment is started", "An equal response in liquid and solid tumors alike"], a:1, r:"Cardinal rule: there is an invariable inverse relationship between the number of cancer cells and the probability of a cure (Sec. V)."},
  {q:"For which cancers does the log-kill model work best?", lvl:3, opts:["Rapidly dividing liquid cancers like leukemias and lymphomas", "Slowly growing solid tumors such as prostate carcinoma", "Tumors that have already reached their maximum size", "Tumors that have a low growth fraction and a poor blood supply"], a:0, r:"Application: this model works best for rapidly dividing liquid cancers like leukemias and lymphomas (Sec. V)."},
  {q:"At what cell count may cancer symptoms first occur on the log-kill plot?", lvl:3, opts:["10 to the 3rd power of cells", "10 to the 12th power of cells", "10 to the 9th", "10 to the 6th power of cells"], a:2, r:"At `10` to the 9th, cancer symptoms may occur (Sec. V)."},
  {q:"At what cell count does the patient die on the log-kill plot?", lvl:3, opts:["10 to the 9th power of cells", "10 to the 12th", "10 to the 6th power of cells", "10 to the 2nd power of cells"], a:1, r:"Given infrequent doses, tumor cells will reach resistance and `10` to the 12th in number, and the patient dies (Sec. V)."},
  {q:"How does Gompertzian growth differ from exponential growth?", lvl:3, opts:["It is faster than exponential at every tumor size", "It is identical except for the units on the axis", "It applies only to the leukemias, and never to solid tumors", "It is not exponential; the growth fraction falls as the tumor enlarges"], a:3, r:"Unlike leukemia, most solid tumors do not grow at a constant rate. Gompertzian growth is not exponential (Sec. V)."},
  {q:"Why does the growth fraction fall as a tumor gets larger?", lvl:3, opts:["Because the cells lose their oncogene mutations", "Because of limited blood supply and space", "Because the immune system starts to control the tumor", "Because the cells exhaust their telomerase reserve"], a:1, r:"The growth fraction decreases as the tumor gets larger, because of limited blood supply and space (Sec. V)."},
  {q:"At what tumor size does growth peak?", lvl:3, opts:["About nine tenths of its maximum size", "About one third of its maximum size", "At the very smallest detectable size", "Exactly at its maximum achievable size"], a:1, r:"Growth peaks when the tumor is about one third of its maximum size (Sec. V)."},
  {q:"How much of tumor growth does chemotherapy kill once the tumor has reached maximum size?", lvl:3, opts:["About 25 percent", "About 90 percent in most solid tumors", "Almost all of the tumor, as in small tumors", "None at all, since no cells are dividing"], a:0, r:"If given chemotherapy at that stage, it would only kill about `25%` of tumor growth (Sec. V)."},
  {q:"What happens if tumor size is brought down to under one third of maximum?", lvl:3, opts:["The tumor stops dividing altogether and chemotherapy becomes useless", "The tumor is at 100 percent growth rate, so chemotherapy can kill almost all cells", "The tumor becomes resistant to every cytotoxic drug", "The tumor enters G0 and only radiotherapy will work"], a:1, r:"If tumor size is brought down to less than one third, the tumor would be at `100%` growth rate, so chemotherapy given here can kill almost all cancer cells (Sec. V)."},
  {q:"What is the outcome of infrequent dosing?", lvl:3, opts:["Cure, provided that the total dose given is high enough overall", "No effect at all on the tumor cell population", "Permanent remission in liquid tumors only", "Temporary symptom relief, with regrowth between cycles and eventual death"], a:3, r:"Infrequent dosing results in temporary symptom relief, but the tumor regrows between cycles, leading to eventual death (Sec. V)."},
  {q:"What must the kill rate exceed for a cure in early intense combination chemotherapy?", lvl:3, opts:["The regrowth rate", "The rate of normal marrow recovery", "The rate of resistant subclone emergence", "The patient's own metabolic rate"], a:0, r:"The kill rate must exceed the regrowth rate to achieve a cure (Sec. V)."},
  {q:"What does surgical debulking do to the remaining tumor cells?", lvl:3, opts:["Pushes them permanently into the G0 resting phase", "Makes them resistant to all subsequent chemotherapy", "Has no effect on their proliferative behaviour", "Shifts them into a higher growth fraction"], a:3, r:"Surgery removes the primary mass, shifting the remaining cells into a higher growth fraction (Sec. V)."},
  {q:"What are cell cycle-nonspecific drugs able to do?", lvl:3, opts:["Kill cells in the resting G0 phase as well as in cycling phases", "Kill only cells that are actively moving through S phase", "Kill only cells arrested in metaphase of mitosis", "Kill cells without causing any damage to the DNA"], a:0, r:"Cell cycle-nonspecific drugs can kill cells in the resting G0 phase and in cycling phases, though cycling cells remain more sensitive (Sec. VI)."},
  {q:"Which cancer is the exception where a single agent can cure advanced disease?", lvl:3, opts:["Burkitt lymphoma, treated with busulfan and bendamustine", "Advanced pancreatic cancer treated with gemcitabine as first line", "Metastatic colorectal cancer treated with 5-FU", "Hepatocellular carcinoma treated with sorafenib"], a:0, r:"Single agents rarely cure advanced cancer, except in Burkitt lymphoma, where **busulfan and bendamustine** are used (Sec. VI)."},
  {q:"What does the non-overlapping toxicity pillar require?", lvl:3, opts:["Choosing drugs with identical toxicity so monitoring is simpler", "Choosing drugs that are all cleared by the same organ", "Choosing drugs that act at the same point in the cell cycle", "Choosing drugs that damage different organ systems, allowing higher total doses"], a:3, r:"Non-overlapping toxicity: choose drugs that damage different organ systems to allow for higher total doses (Sec. VI)."},
  {q:"How long should the treatment-free gap be under optimal scheduling?", lvl:3, opts:["The longest interval the patient can comfortably tolerate between cycles", "Exactly three weeks between every cycle", "The shortest time needed for bone marrow recovery", "It makes no difference to the outcome"], a:2, r:"The treatment-free gap should be the shortest time needed for bone marrow recovery (Sec. VI)."},
  {q:"What does ABVD stand for in Hodgkin lymphoma?", lvl:3, opts:["Doxorubicin, bortezomib, vincristine and dexamethasone", "Azacitidine, bleomycin, vinorelbine and docetaxel", "Actinomycin, busulfan, vincristine and daunorubicin", "Doxorubicin, bleomycin, vinblastine and dacarbazine"], a:3, r:"A treatment option for Hodgkin lymphoma is ABVD, that is doxorubicin, dacarbazine, bleomycin and vinblastine (Sec. VI)."},
  {q:"What is brentuximab vedotin directed against, and what does it cause?", lvl:3, opts:["Anti-CD20, with fatal liver failure in hepatitis carriers", "Anti-HER2, with reversible cardiotoxicity", "Anti-CD30, with peripheral neuropathy as a side effect", "Anti-VEGF, with hypertension and proteinuria"], a:2, r:"Brentuximab vedotin is administered as anti-CD30, present in Hodgkin lymphoma, but has a side effect of peripheral neuropathy (Sec. VI)."},
  {q:"What does the sigmoid dose-response curve mean for chemotherapy?", lvl:3, opts:["A small drop in dose has almost no effect on the cure rate", "Doubling the dose always doubles the cure rate achieved", "A small drop in dose can lead to a massive drop in the ability to cure", "The response is entirely independent of the dose given"], a:2, r:"The sigmoid curve: chemotherapy follows a dose-response curve, and a small drop in dose can lead to a massive drop in the ability to cure (Sec. VI)."},
  {q:"What does a 20 percent dose reduction often leave behind?", lvl:3, opts:["A completely eradicated tumor with no residual cells", "Only normal cells, with the tumor fully cleared", "No change at all in the tumor cell population", "Resistant cells that cause a relapse"], a:3, r:"Reducing a dose by just `20%` to avoid side effects may still shrink a tumor, but it often leaves behind resistant cells that cause a relapse (Sec. VI)."},
  {q:"What does DA-EPOCH-R stand for?", lvl:3, opts:["Dose-adjusted etoposide, paclitaxel, oxaliplatin, cisplatin, hydroxyurea and rituximab", "Docetaxel, erlotinib, prednisone, osimertinib, capecitabine, hydralazine and rituximab", "Daunorubicin, etoposide, prednisone, oxaliplatin, cytarabine, hydroxyurea and rituximab", "Dose-adjusted etoposide, prednisone, vincristine, cyclophosphamide, doxorubicin and rituximab"], a:3, r:"DA-EPOCH-R means dose-adjusted etoposide, prednisone, vincristine, cyclophosphamide, doxorubicin and rituximab (Sec. VI)."},
  {q:"What is dose-dense scheduling?", lvl:3, opts:["Increasing the amount of drug given in each individual cycle", "Giving full doses of one regimen then immediately another", "Reducing the time between cycles, for example every 2 weeks instead of every 3", "Giving several drugs together rather than one after the other"], a:2, r:"Dose-dense scheduling: reducing the time between cycles, for example giving treatment every 2 weeks instead of every 3 (Sec. VI)."},
  {q:"In which cancer is sequential scheduling named as the example?", lvl:3, opts:["Triple-negative breast cancer treated every two weeks", "Primary mediastinal lymphoma treated with DA-EPOCH-R", "Metastatic colorectal cancer treated with FOLFOX", "Rhabdomyosarcoma, for example etoposide then high-dose bleomycin"], a:3, r:"Sequential scheduling is used among patients with rhabdomyosarcoma, for example etoposide then high-dose bleomycin (Sec. VI)."},
  {q:"How are cancer drug doses computed?", lvl:3, opts:["By the patient's weight in kilograms alone", "By a fixed dose identical for every adult patient", "By body surface area, not by milligrams alone", "By the measured tumor volume on imaging"], a:2, r:"Cancer drugs are computed not by milligrams alone but by the body surface area (Sec. VI)."},
  {q:"What does the Goldie-Coldman hypothesis state?", lvl:3, opts:["Resistance only ever develops after prolonged exposure to the drug", "Resistance is impossible in genetically stable tumors", "Some cells are born resistant through spontaneous mutation before the first dose", "All tumor cells are equally sensitive at diagnosis"], a:2, r:"Genetic instability in tumors leads to spontaneous mutations, meaning some cells are born resistant even before the first dose of chemotherapy (Sec. VII)."},
  {q:"A breast cancer relapses six months after six cycles. Can the same drug be used again?", lvl:3, opts:["Yes, since resistance never carries over between relapses", "Yes, but only at double the original dose", "No, since the new cancer is probably resistant to the first drug", "Only if the original regimen was given at reduced dose"], a:2, r:"Can we use the same drug we used 6 months ago? No. The next cancer developed is probably resistant to the first dose of chemotherapy (Sec. VII)."},
  {q:"In which cancers are mismatch repair defects common?", lvl:3, opts:["Colorectal cancers", "Breast cancers of the luminal A subtype", "Small cell lung cancers", "Hodgkin lymphoma and related diseases"], a:0, r:"Mismatch repair defects are common in colorectal cancers (Sec. VII)."},
  {q:"What do mismatch repair defects prevent?", lvl:3, opts:["Recognition of DNA damage caused by cisplatin or the fluoropyrimidines", "Entry of the drug across the cell membrane", "Activation of the prodrug by liver enzymes", "Binding of the drug to its target enzyme inside the cell nucleus"], a:0, r:"They prevent the cell from recognizing DNA damage caused by drugs like cisplatin or the fluoropyrimidines, allowing the cancer to keep dividing despite treatment (Sec. VII)."},
  {q:"What does the MDR1 gene encode?", lvl:3, opts:["Dihydrofolate reductase, the methotrexate target", "P-glycoprotein, a cell surface pump", "Thymidylate synthase, the 5-FU target", "Topoisomerase II, the etoposide target"], a:1, r:"The MDR1 gene encodes P-glycoprotein, a cell surface pump (Sec. VII)."},
  {q:"To which drug classes does P-glycoprotein confer resistance?", lvl:3, opts:["Alkylating agents and the platinums only", "The antimetabolites of the fluoropyrimidine family and no others", "Anthracyclines, taxanes, vinca alkaloids and small molecule inhibitors", "Monoclonal antibodies against surface receptors"], a:2, r:"This single mechanism can cause resistance to the anthracyclines, the taxanes, the vinca alkaloids, and small molecule inhibitors such as imatinib (Sec. VII)."},
  {q:"Which position of guanine do the ordinary alkylating agents attack?", lvl:3, opts:["The O6 position, as the nitrosoureas do", "The C5 position of the pyrimidine ring", "The phosphate backbone rather than any base", "The N7 position"], a:3, r:"The target: the N7 position of guanine in the DNA molecule is the primary site of attack (Sec. VIII)."},
  {q:"What does bifunctional mean for an alkylating agent?", lvl:3, opts:["It acts on both DNA and RNA within the same cell", "It works in both the resting and the dividing phases of the cycle", "It has two reactive groups that can link two different points in the DNA", "It requires activation by two separate liver enzymes"], a:2, r:"Most are bifunctional, meaning they have two reactive groups that can link two different points in the DNA (Sec. VIII)."},
  {q:"Which consequence of alkylation involves guanine being cut out of the DNA?", lvl:3, opts:["Miscoding, where guanine pairs with thymine", "Strand breakage of the sugar-phosphate backbone", "Depurination", "Interstrand cross-linking between the two strands"], a:2, r:"Depurination: the guanine base is cut out of the DNA (Sec. VIII)."},
  {q:"During which phases are cells most vulnerable to the alkylating agents?", lvl:3, opts:["G0, when they are resting and not dividing", "M phase alone, during the assembly of the mitotic spindle apparatus", "Late G1 and S, when they are trying to replicate DNA", "G2 alone, just before mitosis begins"], a:2, r:"While they are cell cycle-nonspecific, cells are most vulnerable during the late G1 and S phases when they are trying to replicate DNA (Sec. VIII)."},
  {q:"Which molecules neutralize the alkylating agents before they reach the DNA?", lvl:3, opts:["Dihydrofolate reductase and thymidylate synthase", "Topoisomerase I and topoisomerase II", "Xanthine oxidase and the TPMT enzyme", "Glutathione and glutathione S-transferase"], a:3, r:"Detoxification: increased production of glutathione and glutathione S-transferase, which neutralize the drug before it reaches the DNA (Sec. VIII)."},
  {q:"Why is glutathione discouraged in patients on chemotherapy?", lvl:3, opts:["Because it causes severe hepatotoxicity in these patients", "Because it also protects the cancer cells from the damage", "Because it blocks the renal excretion of every cytotoxic drug", "Because it is itself a known carcinogen"], a:1, r:"This is the reason glutathione is not recommended among cancer patients undergoing chemotherapy, because it also protects the cancer cells from the damage (Sec. VIII)."},
  {q:"Which secondary malignancy follows long-term alkylating agent use?", lvl:3, opts:["Hepatocellular carcinoma arising in the liver parenchyma", "Acute myelogenous leukemia", "Papillary carcinoma of the thyroid", "Malignant melanoma of the skin"], a:1, r:"Long-term use increases the risk of acute myelogenous leukemia (Sec. VIII)."},
  {q:"Which enzyme system activates cyclophosphamide?", lvl:3, opts:["HGPRT inside the tumor cell", "Thymidine phosphorylase in the tumor", "Liver cytochrome P450 enzymes", "Mycobacterial pyrazinamidase"], a:2, r:"Prodrug activation: it is inactive when it enters the body and must be activated by liver cytochrome P450 enzymes (Sec. IX)."},
  {q:"Which cyclophosphamide metabolite actually alkylates the DNA?", lvl:3, opts:["Acrolein, the toxic by-product", "4-ketocyclophosphamide, the inactive metabolite", "Phosphoramide mustard", "SN-38, the potent active species"], a:2, r:"Phosphoramide mustard is the actual killer that alkylates DNA (Sec. IX)."},
  {q:"Which cyclophosphamide metabolite causes hemorrhagic cystitis?", lvl:3, opts:["Acrolein", "Phosphoramide mustard, the alkylating species", "4-ketocyclophosphamide, the inactive metabolite", "Pyrazinoic acid from the parent drug"], a:0, r:"Acrolein is a toxic by-product that can cause bladder irritation, that is hemorrhagic cystitis (Sec. IX)."},
  {q:"Which drug is most commonly associated with acrolein, and in which is it especially common?", lvl:3, opts:["Cyclophosphamide, but especially common with ifosfamide", "Ifosfamide, but especially common with melphalan", "Melphalan, but especially common with oral chlorambucil therapy", "Busulfan, but especially common with thiotepa"], a:0, r:"The chemotherapeutic drug most commonly associated with acrolein is cyclophosphamide, but it is especially common with ifosfamide (Sec. IX)."},
  {q:"Which measure is clinically most important against acrolein toxicity?", lvl:3, opts:["Mesna given at every dose of the drug", "Dexrazoxane given before the infusion", "Leucovorin rescue given twenty-four hours after each dose", "Adequate hydration to flush out the acrolein"], a:3, r:"To prevent bladder irritation the most important measure is adequate hydration to flush out acrolein. For exam purposes the answer is mesna, but clinically hydration is more important (Sec. IX)."},
  {q:"Which inactive metabolite protects the liver from cyclophosphamide?", lvl:3, opts:["Phosphoramide mustard in its bound form", "4-ketocyclophosphamide", "Acrolein once conjugated with mesna", "Aldophosphamide in the circulation"], a:1, r:"The liver protects itself by converting the drug into inactive metabolites, namely 4-ketocyclophosphamide (Sec. IX)."},
  {q:"Why can the nitrosoureas treat brain tumors?", lvl:3, opts:["They are highly lipid-soluble and readily cross the blood brain barrier", "They are actively transported across the choroid plexus", "They are injected directly into the cerebrospinal fluid", "They have a uniquely long half-life in brain tissue"], a:0, r:"Key feature: highly lipid-soluble, allowing them to readily cross the blood brain barrier (Sec. IX)."},
  {q:"Which position of guanine do the nitrosoureas target?", lvl:3, opts:["The N7 position, as other alkylating agents do", "The C8 position of the purine ring", "The ribose sugar rather than the base", "The O6 position, giving G-C cross-links"], a:3, r:"Alkylating activity: specifically targets the O6 position of guanine, leading to G-C cross-links. Remember that other alkylating agents target the N7 position (Sec. IX)."},
  {q:"Which nitrosourea is used for pancreatic islet cell carcinoma?", lvl:3, opts:["Streptozocin, a sugar-containing agent with minimal marrow toxicity", "Carmustine, which readily crosses the blood brain barrier", "Lomustine, the oral nitrosourea for brain tumors", "Temozolomide, the glioblastoma standard"], a:0, r:"Streptozocin is a unique sugar-containing nitrosourea used for pancreatic islet cell carcinoma, and notably has minimal bone marrow toxicity (Sec. IX)."},
  {q:"Which drug is the drug of choice for glioblastoma multiforme?", lvl:3, opts:["Temozolomide", "Carmustine given by the intravenous route", "Procarbazine taken orally for several weeks", "Bendamustine given in two-day cycles"], a:0, r:"Temozolomide is the drug of choice for glioblastoma multiforme and brain tumor (Sec. IX)."},
  {q:"What class of enzyme inhibitor is procarbazine?", lvl:3, opts:["A strong cytochrome P450 3A4 inducer", "A dihydrofolate reductase inhibitor", "A weak monoamine oxidase inhibitor", "A xanthine oxidase inhibitor"], a:2, r:"The monoamine oxidase interaction: it acts as a weak monoamine oxidase inhibitor (Sec. IX)."},
  {q:"What must patients on procarbazine avoid?", lvl:3, opts:["Grapefruit and starfruit, which inhibit CYP3A4", "Folic acid and vitamin B12 supplements", "Tyramine-containing foods such as aged cheese and wine, and antidepressants", "Aspirin, non-steroidal anti-inflammatory drugs and penicillin"], a:2, r:"Patients must avoid tyramine-containing foods such as aged cheese and wine, and certain drugs such as antidepressants and antihistamines, to prevent severe reactions (Sec. IX)."},
  {q:"What is the key toxicity of dacarbazine?", lvl:3, opts:["Severe nausea and vomiting", "Irreversible dilated cardiomyopathy", "Pulmonary fibrosis from free radical damage", "Peripheral sensory neuropathy triggered by cold"], a:0, r:"**Key toxicity: severe nausea and vomiting** (Sec. IX)."},
  {q:"Why does dacarbazine cause such severe vomiting?", lvl:3, opts:["Direct stimulation of the vestibular apparatus in the inner ear labyrinth", "Blockade of dopamine receptors in the gut wall", "Irritation of the gastric mucosa produces serotonin, triggering the chemoreceptor zone", "Accumulation of the drug within the vomiting centre"], a:2, r:"It can cause nausea and vomiting because there is irritation of the gastric mucosa, producing serotonin and triggering the chemoreceptor zone (Sec. IX)."},
  {q:"What is the structural novelty of bendamustine?", lvl:3, opts:["A platinum atom carried on a diaminocyclohexane ring", "A sugar group attached to a nitrosourea backbone", "A nitrogen mustard combined with a purine-like benzimidazole ring", "A fluorine atom substituted onto a pyrimidine ring"], a:2, r:"Structure: a unique hybrid molecule combining a nitrogen mustard with a benzimidazole ring, which is purine-like (Sec. IX)."},
  {q:"What is bendamustine's non-cross-resistance advantage?", lvl:3, opts:["It is entirely free of cross-resistance with every known cytotoxic agent", "It is only partially cross-resistant with other alkylating agents, so it works after failure", "It is not a substrate for the P-glycoprotein efflux pump at all", "It is unaffected by mismatch repair defects in the tumor"], a:1, r:"It is only partially cross-resistant with other alkylating agents, so it often works even after other treatments have failed (Sec. IX)."}
  ]},
  { key:"exam3", label:"Drugs and Mechanisms", items:[
  {q:"At which DNA position do the platinums primarily bind?", lvl:3, opts:["The O6 position of guanine, exactly as the nitrosoureas do", "The phosphate backbone rather than any base", "The N7 position of guanine, like the alkylating agents", "The thymine residues on the opposite strand"], a:2, r:"Target: they bind to DNA, primarily the N7 position of guanine, the **same as the alkylating agents** (Sec. X)."},
  {q:"What is the dose-limiting toxicity of cisplatin?", lvl:3, opts:["Myelosuppression of the bone marrow", "Nephrotoxicity", "Peripheral sensory neuropathy", "Irreversible cardiomyopathy"], a:1, r:"Cisplatin dose-limiting toxicity is nephrotoxicity, managed with aggressive hydration and mannitol (Sec. X and XVIII)."},
  {q:"What is the dose-limiting toxicity of carboplatin?", lvl:3, opts:["Nephrotoxicity, as with cisplatin", "Myelosuppression", "Peripheral neuropathy triggered by cold", "Pulmonary fibrosis from free radicals"], a:1, r:"**Its dose-limiting toxicity is myelosuppression**, so it targets bone marrow rather than kidneys (Sec. X)."},
  {q:"Which generation of platinum is oxaliplatin?", lvl:3, opts:["1st generation, the original agent", "3rd generation", "2nd generation, the safer version", "4th generation, the newest of all"], a:1, r:"Oxaliplatin is 3rd generation, the **gastrointestinal specialist** (Sec. X)."},
  {q:"Why is oxaliplatin used in gastrointestinal malignancy?", lvl:3, opts:["Because it alone crosses the blood brain barrier and reaches brain metastases", "Because it is the only platinum given by mouth", "Because it has no nephrotoxicity at all, whatever the cumulative dose given", "Because it is effective in tumors with mismatch repair defects, common in these cancers"], a:3, r:"Oxaliplatin is effective in tumors with mismatch repair defects, which often make cancers resistant to cisplatin, and mismatch repair defect is common among gastrointestinal malignancy (Sec. X)."},
  {q:"What is the FOLFOX regimen?", lvl:3, opts:["Irinotecan plus 5-FU plus leucovorin", "Cisplatin plus etoposide plus bleomycin", "Oxaliplatin plus 5-FU plus leucovorin", "Carboplatin plus paclitaxel"], a:2, r:"The backbone of the FOLFOX regimen, that is oxaliplatin plus 5-FU plus leucovorin (Sec. X)."},
  {q:"What uniquely triggers the acute form of oxaliplatin neurotoxicity?", lvl:3, opts:["Exposure to cold, such as drinking cold water or touching cold surfaces", "Exposure to sunlight, through a photosensitization reaction", "A high-fat meal taken alongside the infusion", "Concurrent administration of 5-FU"], a:0, r:"Acute form: occurs shortly after infusion, and is uniquely triggered or worsened by exposure to cold (Sec. X)."},
  {q:"Which enzyme does methotrexate bind?", lvl:3, opts:["Thymidylate synthase, as 5-FU does", "Dihydrofolate reductase", "Ribonucleotide reductase, as gemcitabine does", "Topoisomerase II, as etoposide does"], a:1, r:"Mechanism: it binds to dihydrofolate reductase, blocking the production of tetrahydrofolate (Sec. XI)."},
  {q:"What is the polyglutamate advantage of methotrexate?", lvl:3, opts:["Polyglutamates are trapped inside the cancer cell, increasing its killing power", "Polyglutamates are pumped out faster, sparing normal tissue", "Polyglutamates allow the drug to cross the blood brain barrier", "Polyglutamates make the drug active against solid tumors only"], a:0, r:"Inside cancer cells methotrexate is converted to polyglutamates, which are trapped inside the cell, increasing its killing power (Sec. XI)."},
  {q:"What is leucovorin rescue?", lvl:3, opts:["An iron chelator that protects the heart from free radical damage", "A sulfhydryl compound that binds acrolein in the urine", "A reduced folate that rescues normal cells from high-dose methotrexate toxicity", "An antibody that mops up circulating methotrexate"], a:2, r:"Leucovorin rescue: a reduced folate given to rescue normal cells from high-dose methotrexate toxicity or accidental overdose (Sec. XI)."},
  {q:"Which drugs must be avoided with methotrexate?", lvl:3, opts:["Grapefruit, starfruit and the azole antifungals", "Folic acid and vitamin B12 supplements", "Allopurinol and the other xanthine oxidase inhibitors", "Aspirin, non-steroidal anti-inflammatory drugs and penicillin"], a:3, r:"Avoid aspirin, non-steroidal anti-inflammatory drugs and penicillin during treatment, as they block methotrexate excretion and increase toxicity (Sec. XI)."},
  {q:"What is the primary target of pemetrexed?", lvl:3, opts:["Dihydrofolate reductase, like methotrexate", "DNA polymerase alpha and beta", "Thymidylate synthase", "Microtubule assembly in metaphase"], a:2, r:"**Pemetrexed: its primary target is thymidylate synthase** (Sec. XI)."},
  {q:"Which supplements must patients on pemetrexed take?", lvl:3, opts:["Folic acid and vitamin B12", "Vitamin A and vitamin D together", "Iron and folate in combination", "Pyridoxine, that is vitamin B6"], a:0, r:"Patients on pemetrexed must take folic acid and vitamin B12 supplements to reduce severe side effects, namely mucositis, diarrhea and megaloblastic anemia (Sec. XI)."},
  {q:"For which cancer is pralatrexate used?", lvl:3, opts:["Non-small cell lung cancer and mesothelioma", "Metastatic colorectal cancer", "Advanced pancreatic cancer", "T-cell lymphoma"], a:3, r:"Pralatrexate: designed for better transport into cells, and used specifically for T-cell lymphoma (Sec. XI)."},
  {q:"Which side effect do both pemetrexed and pralatrexate cause?", lvl:3, opts:["Hand-foot syndrome, often treated with dexamethasone", "Irreversible cardiotoxicity requiring dexrazoxane", "Pulmonary fibrosis requiring serial lung function testing during treatment", "Severe diarrhea requiring loperamide"], a:0, r:"Both can cause hand-foot syndrome, that is painful swelling and redness, often treated with dexamethasone (Sec. XI)."},
  {q:"What is the thymineless death caused by 5-FU?", lvl:3, opts:["Inhibition of dihydrofolate reductase, so folate cannot be reduced to its active form", "Inhibition of thymidylate synthase, so the cell cannot make thymine", "Incorporation into microtubules, so mitosis cannot complete", "Inhibition of topoisomerase II, so DNA cannot reseal"], a:1, r:"The thymineless death: 5-FU inhibits thymidylate synthase, preventing the cell from making thymine, an essential DNA letter (Sec. XII)."},
  {q:"Why must 5-FU be given intravenously?", lvl:3, opts:["Because it is not absorbed through any membrane at all", "Because the oral form would cause severe hand-foot syndrome", "Because it must be given with leucovorin by the same route", "Because it is destroyed in the gut"], a:3, r:"It must be given intravenously, usually as an infusion, because it is destroyed in the gut (Sec. XII)."},
  {q:"What proportion of patients lack the enzyme that breaks down 5-FU?", lvl:3, opts:["About 50 percent of all patients", "About 25 percent, mostly men", "About 5 percent", "Under one in a thousand patients"], a:2, r:"About `5%` of patients lack the enzyme dihydropyrimidine dehydrogenase that breaks down 5-FU (Sec. XII)."},
  {q:"What happens to a DPD-deficient patient given a normal dose of 5-FU?", lvl:3, opts:["Nothing unusual happens, since another enzyme compensates for it fully", "The drug has no effect at all and the tumor progresses", "Only mild nausea occurs, requiring no dose change", "A normal dose can be lethal, with extreme diarrhea, neurotoxicity and marrow failure"], a:3, r:"In these patients a normal dose can be lethal, causing extreme diarrhea, neurotoxicity and bone marrow failure (Sec. XII)."},
  {q:"Which enzyme makes capecitabine tumor-targeted?", lvl:3, opts:["Thymidine phosphorylase, which is more abundant in cancer cells", "Dihydropyrimidine dehydrogenase, which is absent in cancer cells", "Cytochrome P450 3A4, which is induced inside the tumor", "Topoisomerase I, which cuts the single DNA strand"], a:0, r:"The final step happens mostly inside the tumor, where the enzyme thymidine phosphorylase is more abundant (Sec. XII)."},
  {q:"What are the main toxicities of capecitabine?", lvl:3, opts:["Hair loss and severe nausea, worse than intravenous 5-FU", "Irreversible cardiomyopathy and arrhythmia", "Pulmonary fibrosis and a persistent dry cough", "Diarrhea and significant hand-foot syndrome"], a:3, r:"**Main toxicities: diarrhea and significant hand-foot syndrome** (Sec. XII)."},
  {q:"What does tipiracil do in TAS-102?", lvl:3, opts:["It is the cytotoxic component that enters the DNA", "It inhibits thymidylate synthase directly", "It prevents the body from breaking down the trifluridine", "It chelates iron to protect the heart"], a:2, r:"Tipiracil is the bodyguard that prevents the body from breaking down the trifluridine (Sec. XII)."},
  {q:"In which patients does TAS-102 work equally well?", lvl:3, opts:["Those with RAS mutations, common in colon cancer", "Only those with RAS wild-type tumors", "Only those with mismatch repair defects", "Only those who have never had 5-FU"], a:0, r:"Key benefit: it works equally well in patients with RAS mutations, a common genetic mutation in colon cancer (Sec. XII)."},
  {q:"What is the main toxicity of TAS-102?", lvl:3, opts:["Hand-foot syndrome of the palms and soles", "Neutropenia", "Severe cholinergic diarrhea within 24 hours", "Hemorrhagic cystitis of the bladder"], a:1, r:"Main toxicity: neutropenia, meaning low white blood cell count (Sec. XII)."},
  {q:"What is the clinical limitation of cytarabine?", lvl:3, opts:["Complete inactivation by the liver before it reaches the tumor", "Zero activity in solid tumors", "Inability to cross any cell membrane without a transporter", "Severe irreversible cardiotoxicity at any dose"], a:1, r:"Clinical limitation: zero activity in solid tumors. It is **used exclusively for hematologic malignancies** (Sec. XII)."},
  {q:"How is cytarabine administered?", lvl:3, opts:["As a single intravenous bolus once every three weeks, like the platinums", "Orally at twice the intravenous dose", "Intravesically, that is instilled directly into the bladder cavity", "As a 5 to 7 day continuous infusion, since it is rapidly degraded"], a:3, r:"Rapidly degraded by the body, so it usually requires a `5 to 7 day` continuous infusion (Sec. XII)."},
  {q:"Which enzyme does gemcitabine inhibit to deplete DNA building blocks?", lvl:3, opts:["Thymidylate synthase in the folate pathway", "Dihydrofolate reductase", "Topoisomerase I in the nucleus", "Ribonucleotide reductase"], a:3, r:"It inhibits ribonucleotide reductase, depleting DNA building blocks (Sec. XII)."},
  {q:"For which cancer is gemcitabine first-line?", lvl:3, opts:["Metastatic colorectal cancer", "Acute myeloid leukemia", "Hairy cell leukemia", "Advanced pancreatic cancer"], a:3, r:"Major indications: advanced pancreatic cancer as first-line, non-small cell lung cancer, bladder and ovarian cancer (Sec. XII)."},
  {q:"Which rare but serious adverse effect does gemcitabine carry?", lvl:3, opts:["Hemorrhagic cystitis caused by an acrolein metabolite", "Irreversible dilated cardiomyopathy", "Retrobulbar neuritis with colour blindness", "Renal microangiopathy, that is hemolytic uremic syndrome or TTP"], a:3, r:"Side effects: neutropenia, flu-like syndrome, and rare but serious renal microangiopathy (Sec. XII)."},
  {q:"Which enzyme activates the 6-thiopurines?", lvl:3, opts:["Xanthine oxidase in the liver", "TPMT in the red blood cells", "Cytosine permease on the cell surface", "HGPRT"], a:3, r:"Activation: both 6-MP and 6-TG are prodrugs that must be activated by the enzyme HGPRT (Sec. XIII)."},
  {q:"What does TPMT deficiency cause in a patient on 6-MP?", lvl:3, opts:["Complete loss of drug efficacy against the leukemia", "Severe hemorrhagic cystitis of the bladder", "Life-threatening bone marrow toxicity", "Acute irreversible cardiotoxicity"], a:2, r:"Patients with a deficiency in the enzyme TPMT cannot break down these drugs, leading to life-threatening bone marrow toxicity (Sec. XIII)."},
  {q:"Which enzyme inactivates 6-MP?", lvl:3, opts:["TPMT in the erythrocytes", "Xanthine oxidase", "HGPRT in the tumor cell", "Dihydropyrimidine dehydrogenase"], a:1, r:"The problem: 6-MP is inactivated by xanthine oxidase (Sec. XIII)."},
  {q:"By how much must 6-MP be reduced when given with allopurinol?", lvl:3, opts:["By 50 to 75 percent", "By 10 to 20 percent of the usual dose", "It should be doubled instead", "No adjustment is needed at all"], a:0, r:"Clinical rule: if using 6-MP with allopurinol, reduce the 6-MP dose by `50 to 75%` (Sec. XIII)."},
  {q:"Which thiopurine has no allopurinol interaction?", lvl:3, opts:["6-thioguanine, which can be used at full dose", "6-mercaptopurine, which bypasses xanthine oxidase", "Both have the same interaction to the same degree", "Neither interacts with allopurinol at all"], a:0, r:"6-TG does not have this interaction and can be used at full dose (Sec. XIII)."},
  {q:"Which cells does fludarabine deplete?", lvl:3, opts:["CD4 and CD8 T cells", "B cells bearing the CD20 antigen", "Platelets and megakaryocyte precursors", "Neutrophils alone among the white cells"], a:0, r:"Potent immunosuppression: it significantly depletes CD4 and CD8 T cells (Sec. XIII)."},
  {q:"What prophylaxis must fludarabine patients receive, and for how long?", lvl:3, opts:["Antifungal prophylaxis for the duration of the infusion only", "Antiviral prophylaxis for three months after the last dose", "No prophylaxis is required at any point", "Pneumocystis prophylaxis during treatment and up to 1 year afterward"], a:3, r:"Patients must receive Pneumocystis prophylaxis, for example Bactrim, during treatment and for up to 1 year afterward (Sec. XIII)."},
  {q:"For which disease is cladribine the gold standard?", lvl:3, opts:["Chronic myelogenous leukemia", "Hairy cell leukemia", "Diffuse large B-cell lymphoma", "Multiple myeloma"], a:1, r:"Clinical gold standard: the primary treatment for hairy cell leukemia (Sec. XIII)."},
  {q:"From which plant are the vinca alkaloids derived?", lvl:3, opts:["The yew tree, Taxus species", "The mayapple root, Podophyllum peltatum", "The periwinkle plant, Vinca rosea", "The Pacific sponge, Halichondria"], a:2, r:"Source: derived from the periwinkle plant, Vinca rosea (Sec. XIV)."},
  {q:"What do the vinca alkaloids do to microtubules?", lvl:3, opts:["They enhance polymerization, freezing microtubules in place", "They cleave assembled microtubules into fragments", "They have no effect on microtubules at all", "They inhibit tubulin polymerization, preventing microtubule assembly"], a:3, r:"Mechanism: they inhibit tubulin polymerization, preventing the assembly of microtubules (Sec. XIV)."},
  {q:"Which laboratory value is requested before a vinca alkaloid is given?", lvl:3, opts:["Serum creatinine", "Serum uric acid", "Bilirubin", "The platelet count alone"], a:2, r:"Bilirubin is requested before the drug is given, since the vinca alkaloids are **excreted via bile and feces** (Sec. XIV)."},
  {q:"Which vinca alkaloid is marrow-sparing?", lvl:3, opts:["Vinblastine, whose main toxicity is myelosuppression", "Vinorelbine, used for lung and breast cancer", "Vincristine, whose main toxicity is neurotoxicity", "All three spare the bone marrow equally"], a:2, r:"Vincristine has minimal marrow effect and is often called marrow-sparing (Sec. XIV)."},
  {q:"Which two syndromes can vincristine cause besides neuropathy?", lvl:3, opts:["Hemolytic uremic syndrome and lung inflammation together", "Hand-foot syndrome and radiation recall", "Tumor lysis syndrome and acute renal injury", "Inappropriate antidiuretic hormone secretion and paralytic ileus"], a:3, r:"Vincristine side effects also include the syndrome of inappropriate antidiuretic hormone secretion, causing fluid retention, and paralytic ileus, causing constipation (Sec. XIV)."},
  {q:"From which tree are the taxanes derived?", lvl:3, opts:["The yew tree, Taxus species", "The periwinkle plant, Vinca rosea", "The mayapple, Podophyllum peltatum", "The Pacific yew sponge, Halichondrin"], a:0, r:"Source: derived from the yew tree, Taxus species (Sec. XIV)."},
  {q:"What do the taxanes do to microtubules?", lvl:3, opts:["They prevent their assembly by inhibiting polymerization", "They cut them into short non-functional fragments", "They prevent their attachment to the kinetochore only", "They freeze them in place by enhancing polymerization"], a:3, r:"Mechanism: high-affinity binding to microtubules to enhance polymerization, so they **freeze the microtubules in place** (Sec. XIV)."},
  {q:"Why is cabazitaxel useful in drug-resistant prostate cancer?", lvl:3, opts:["It is not a substrate for the P-glycoprotein pump", "It is the only taxane given by mouth", "It crosses the blood brain barrier readily", "It causes no peripheral neuropathy at any dose given"], a:0, r:"Cabazitaxel is unique because it is not a substrate for the P-glycoprotein pump, useful in **drug-resistant prostate cancer** (Sec. XIV)."},
  {q:"What is the risk of hypersensitivity reaction with standard paclitaxel?", lvl:3, opts:["About 50 percent, requiring hospitalization", "About 5 percent, requiring premedication", "Under one in a thousand infusions", "There is no risk, so no premedication is given"], a:1, r:"Standard paclitaxel requires premedication with dexamethasone and antihistamines due to a `5%` risk of hypersensitivity reactions (Sec. XIV)."},
  {q:"What is the main practical challenge of using nab-paclitaxel?", lvl:3, opts:["The need for a five-day continuous infusion", "The price, usually 100,000", "The requirement for cardiology clearance first", "Its complete lack of activity in breast cancer"], a:1, r:"Nab-paclitaxel has more advantages and is used in the clinic, but the challenge in using it is the price, usually `100,000` (Sec. XIV)."},
  {q:"What is the advantage of ixabepilone?", lvl:3, opts:["It is the only antimicrotubule agent that can be given by mouth rather than infused", "It has no neurotoxicity at any dose given", "It is effective against tumors resistant to taxanes through P-glycoprotein overexpression", "It is active in the G0 resting phase"], a:2, r:"Ixabepilone is an epothilone B analog whose advantage is effectiveness against tumors resistant to taxanes through P-glycoprotein overexpression (Sec. XIV)."},
  {q:"For which cancer is eribulin first-line?", lvl:3, opts:["Metastatic breast cancer; for liposarcoma it is fifth line", "Advanced ovarian cancer at any line", "Liposarcoma; for breast cancer it is only fifth line", "Small cell lung cancer in the second line"], a:2, r:"Eribulin is used as first-line treatment for liposarcoma, while for breast cancer only fifth line (Sec. XIV)."}
  ]},
  { key:"cases", label:"Clinical Integration", items:[
  {q:"A 9-year-old with acute lymphoblastic leukemia is started on 6-mercaptopurine. The team also plans allopurinol for tumor lysis prophylaxis. What must be done to the 6-MP dose?", lvl:4, opts:["Reduce it by 50 to 75 percent, since allopurinol blocks xanthine oxidase", "Double it, since allopurinol accelerates the clearance of 6-MP", "Leave it unchanged, since the two drugs act on separate pathways", "Stop the 6-MP entirely and give 6-thioguanine at half dose"], a:0, r:"6-MP is inactivated by xanthine oxidase, and allopurinol blocks this enzyme, causing 6-MP levels to rise dangerously. Clinical rule: if using 6-MP with allopurinol, reduce the 6-MP dose by `50 to 75%` (Sec. XIII)."},
  {q:"A woman on an infusion for colorectal cancer develops extreme diarrhea, confusion and profound neutropenia after her first dose of 5-FU. What should be suspected?", lvl:4, opts:["Dihydropyrimidine dehydrogenase deficiency", "A TPMT deficiency affecting thiopurine clearance", "A UGT1A1 polymorphism affecting irinotecan", "P-glycoprotein overexpression in the tumor"], a:0, r:"About `5%` of patients lack the enzyme dihydropyrimidine dehydrogenase that breaks down 5-FU. In these patients a normal dose can be lethal, causing extreme diarrhea, neurotoxicity and bone marrow failure (Sec. XII)."},
  {q:"A man receiving oxaliplatin-based FOLFOX reports tingling in his hands when he picks up a cold drink shortly after the infusion. What is the explanation?", lvl:4, opts:["Acute oxaliplatin neurotoxicity, uniquely triggered by exposure to cold", "Chronic cumulative neuropathy, which takes several months of treatment to develop", "Hand-foot syndrome from the 5-FU component of the regimen", "A hypersensitivity reaction to the platinum compound"], a:0, r:"Acute form: occurs shortly after infusion, and is uniquely triggered or worsened by exposure to cold, for example drinking cold water or touching cold objects (Sec. X)."},
  {q:"A patient receiving high-dose cyclophosphamide develops painful hematuria. Which metabolite is responsible, and what is the single most important measure?", lvl:4, opts:["Phosphoramide mustard, and immediate dexrazoxane", "4-ketocyclophosphamide, and urinary alkalinization", "Aldophosphamide, and leucovorin rescue", "Acrolein, and adequate hydration to flush it out of the bladder"], a:3, r:"Acrolein is a toxic by-product that can cause bladder irritation, that is hemorrhagic cystitis. To prevent bladder irritation the most important measure is adequate hydration to flush out acrolein (Sec. IX)."},
  {q:"A patient on procarbazine for Hodgkin lymphoma eats aged cheese and drinks red wine, then develops a hypertensive reaction. Why?", lvl:4, opts:["Procarbazine induces cytochrome P450, raising tyramine metabolism", "Procarbazine is a weak monoamine oxidase inhibitor, so tyramine accumulates", "Procarbazine blocks renal excretion of dietary amines", "Procarbazine causes direct vasoconstriction independent of diet"], a:1, r:"The monoamine oxidase interaction: procarbazine acts as a weak monoamine oxidase inhibitor. Patients must avoid tyramine-containing foods such as aged cheese and wine (Sec. IX)."},
  {q:"A breast cancer patient relapses six months after completing six cycles of a regimen. The team asks whether the same drug can simply be repeated. What is the reasoning against it?", lvl:4, opts:["The drug is cumulatively too toxic to repeat within one year", "Resistance is impossible here, so repeating the drug is in fact appropriate", "The relapsed cancer is probably resistant, since resistant clones survived the first course", "The relapse is unrelated to the original tumor biology"], a:2, r:"Can we use the same drug we used 6 months ago? No. The next cancer developed is probably resistant to the first dose of chemotherapy (Sec. VII)."},
  {q:"A patient with chronic lymphocytic leukemia on fludarabine develops a dry cough and hypoxia four months after treatment ended. What is the key risk this reflects?", lvl:4, opts:["Pulmonary fibrosis from cumulative free radical damage to the lung", "Profound CD4 and CD8 depletion with opportunistic infection such as Pneumocystis", "Cardiotoxicity presenting as pulmonary congestion", "Tumor lysis syndrome with uric acid nephropathy"], a:1, r:"Potent immunosuppression: fludarabine significantly depletes CD4 and CD8 T cells. Patients must receive Pneumocystis prophylaxis during treatment and for up to 1 year afterward (Sec. XIII)."},
  {q:"A child with a large osteosarcoma receives high-dose methotrexate. Which drug must be scheduled afterward, and why?", lvl:4, opts:["Leucovorin, a reduced folate that rescues normal cells from the toxicity", "Allopurinol, to prevent the hyperuricemia of tumor lysis", "Mesna, to bind the toxic metabolite in the urine", "Dexrazoxane, to chelate iron in the myocardium"], a:0, r:"Leucovorin rescue: a reduced folate given to rescue normal cells from high-dose methotrexate toxicity or accidental overdose (Sec. XI)."},
  {q:"A patient on methotrexate for lymphoma takes ibuprofen for a headache and develops severe mucositis and pancytopenia. What is the mechanism?", lvl:4, opts:["Non-steroidal anti-inflammatory drugs activate methotrexate into polyglutamates", "Non-steroidal anti-inflammatory drugs inhibit dihydrofolate reductase as well", "Non-steroidal anti-inflammatory drugs block methotrexate excretion, raising its levels", "Non-steroidal anti-inflammatory drugs displace leucovorin from its carrier"], a:2, r:"Avoid aspirin, non-steroidal anti-inflammatory drugs and penicillin during treatment, as they block methotrexate excretion and increase toxicity (Sec. XI)."},
  {q:"A patient with glioblastoma multiforme needs systemic therapy. Which property makes the nitrosoureas and temozolomide suitable?", lvl:4, opts:["Rapid renal clearance, which limits systemic toxicity", "High lipid solubility, which lets them cross the blood brain barrier", "Activation only within glial tissue by a local enzyme", "Resistance to the P-glycoprotein efflux pump"], a:1, r:"Key feature: highly lipid-soluble, allowing them to readily cross the blood brain barrier, and temozolomide is the drug of choice for glioblastoma multiforme (Sec. IX)."},
  {q:"A patient's tumor is found to overexpress the MDR1 gene product. Which outcome follows?", lvl:4, opts:["Resistance to anthracyclines, taxanes, vinca alkaloids and imatinib at once", "Resistance only to the platinum compounds", "Resistance only to the antifolate class of drugs", "Increased sensitivity to every cytotoxic drug that is given"], a:0, r:"The MDR1 gene encodes P-glycoprotein, a cell surface pump. This single mechanism can cause resistance to the anthracyclines, the taxanes, the vinca alkaloids, and small molecule inhibitors such as imatinib (Sec. VII)."},
  {q:"A man with castration-resistant prostate cancer has progressed on docetaxel. Which taxane is chosen next, and on what grounds?", lvl:4, opts:["Cabazitaxel, because it is not a substrate for the P-glycoprotein pump", "Paclitaxel, because it is the parent compound of the class", "Nab-paclitaxel, because it avoids premedication entirely", "Ixabepilone, because it is a taxane with oral bioavailability"], a:0, r:"Cabazitaxel is unique because it is not a substrate for the P-glycoprotein pump, making it useful in drug-resistant prostate cancer (Sec. XIV)."},
  {q:"A patient on standard paclitaxel is given dexamethasone and an antihistamine before the infusion. What is being prevented?", lvl:4, opts:["Cumulative peripheral neuropathy of the stocking and glove type", "A hypersensitivity reaction, which occurs in about 5 percent of patients", "Nausea and vomiting from gastric mucosal irritation", "Hemorrhagic cystitis from a reactive metabolite"], a:1, r:"Standard paclitaxel requires premedication with dexamethasone and antihistamines due to a `5%` risk of hypersensitivity reactions (Sec. XIV)."},
  {q:"A patient's melanoma is treated with dacarbazine and she vomits severely. What is the step-by-step mechanism?", lvl:4, opts:["Direct stimulation of the inner ear vestibular apparatus by the drug", "Accumulation of the drug inside the medullary vomiting centre", "Gastric mucosal irritation produces serotonin, which triggers the chemoreceptor zone", "Blockade of peripheral dopamine receptors in the gut wall"], a:2, r:"It can cause nausea and vomiting because there is irritation of the gastric mucosa, producing serotonin and triggering the chemoreceptor zone (Sec. IX)."},
  {q:"A solid tumor has reached its maximum size before treatment. What does Gompertzian kinetics predict about the response to chemotherapy at this point?", lvl:4, opts:["Almost all cells will be killed, because the tumor burden is at its peak", "The response will be identical to that of a small tumor", "The tumor will respond better than at one third of maximum size", "Only about 25 percent of tumor growth will be killed, because the growth fraction is low"], a:3, r:"If given chemotherapy at that stage, it would only kill about `25%` of tumor growth (Sec. V)."},
  {q:"A surgeon debulks a large ovarian mass before chemotherapy begins. What is the pharmacologic rationale?", lvl:4, opts:["Surgery shifts the remaining cells into a higher growth fraction, making them more drug-sensitive", "Surgery removes the cells that carry the resistance mutations", "Surgery allows a lower total chemotherapy dose to be used safely, sparing the marrow", "Surgery eliminates the need for any systemic therapy at all"], a:0, r:"Surgery removes the primary mass, shifting the remaining cells into a higher growth fraction (Sec. V)."},
  {q:"A patient asks to have her dose reduced by 20 percent to lessen side effects. What does the sigmoid dose-response relationship predict?", lvl:4, opts:["The tumor may still shrink, but resistant cells will be left behind and cause relapse", "The cure rate will be essentially unchanged by so small a reduction", "The tumor will fail to shrink at all at the reduced dose", "Side effects will worsen rather than improve at the lower dose"], a:0, r:"Reducing a dose by just `20%` to avoid side effects may still shrink a tumor, but it often leaves behind resistant cells that cause a relapse (Sec. VI)."},
  {q:"A patient with Hodgkin lymphoma receives ABVD and later brentuximab vedotin. What adverse effect should be watched for with the antibody-drug conjugate?", lvl:4, opts:["Hemorrhagic cystitis of the bladder", "Renal microangiopathy and hemolysis", "Peripheral neuropathy", "Severe cholinergic diarrhea"], a:2, r:"Brentuximab vedotin is administered as anti-CD30, present in Hodgkin lymphoma, but has a side effect of peripheral neuropathy (Sec. VI)."},
  {q:"A patient receiving a nitrogen mustard develops acute myelogenous leukemia eight years later. What explains this?", lvl:4, opts:["The original disease transformed on its own, independently of any treatment given", "The marrow never recovered from the initial myelosuppression", "The alkylating agents are themselves mutagenic and carcinogenic", "The leukemia arose from the P-glycoprotein pump mutation"], a:2, r:"Carcinogenic: long-term use of alkylating agents increases the risk of acute myelogenous leukemia (Sec. VIII)."},
  {q:"A patient on chemotherapy asks whether to take a glutathione supplement sold as an antioxidant. What should be advised?", lvl:4, opts:["Take it freely, since glutathione is believed to protect only normal tissue and not the tumor", "Take it only on the days chemotherapy is given", "Avoid it, since glutathione also protects the cancer cells from the drug damage", "Replace it with a higher dose of vitamin C instead"], a:2, r:"This is the reason glutathione is not recommended among cancer patients undergoing chemotherapy, because it also protects the cancer cells from the damage (Sec. VIII)."},
  {q:"A patient with colorectal cancer has already progressed on several lines and carries a RAS mutation. Which agent still works equally well?", lvl:4, opts:["Cetuximab, the anti-EGFR antibody", "Panitumumab, a fully human anti-EGFR antibody", "Capecitabine at a higher dose", "TAS-102, that is trifluridine and tipiracil"], a:3, r:"Key benefit: TAS-102 works equally well in patients with RAS mutations, a common genetic mutation in colon cancer (Sec. XII)."},
  {q:"A patient on gemcitabine develops anemia, thrombocytopenia and rising creatinine. What rare adverse effect does this suggest?", lvl:4, opts:["Cisplatin-type acute tubular necrosis", "Renal microangiopathy, that is hemolytic uremic syndrome or TTP", "Tumor lysis syndrome with urate nephropathy", "Hemorrhagic cystitis caused by an acrolein metabolite"], a:1, r:"Side effects: neutropenia, flu-like syndrome, and rare but serious renal microangiopathy, that is hemolytic uremic syndrome or thrombotic thrombocytopenic purpura (Sec. XII)."},
  {q:"A patient on pemetrexed for mesothelioma develops severe mucositis and megaloblastic anemia. What was most likely omitted?", lvl:4, opts:["Folic acid and vitamin B12 supplementation", "Leucovorin rescue after each dose", "Mesna given with each infusion", "Dexrazoxane before the infusion"], a:0, r:"Patients on pemetrexed must take folic acid and vitamin B12 supplements to reduce severe side effects, namely mucositis, diarrhea and megaloblastic anemia (Sec. XI)."},
  {q:"A patient with hairy cell leukemia is to be treated. Which purine nucleoside analog is the primary treatment?", lvl:4, opts:["Fludarabine, which is used for chronic lymphocytic leukemia", "Clofarabine, used in pediatric relapsed disease", "Nelarabine, used in T-cell disease", "Cladribine"], a:3, r:"Clinical gold standard: cladribine is the primary treatment for hairy cell leukemia (Sec. XIII)."},
  {q:"A patient on vincristine develops severe constipation and later hyponatremia. Which two effects of the drug are these?", lvl:4, opts:["Mucositis and renal tubular wasting of sodium", "Paralytic ileus and the syndrome of inappropriate antidiuretic hormone secretion", "Autonomic failure with postural hypotension, plus primary adrenal insufficiency of the cortex", "Pseudomembranous colitis and diabetes insipidus"], a:1, r:"Vincristine side effects also include the syndrome of inappropriate antidiuretic hormone secretion, causing fluid retention, and paralytic ileus, causing constipation (Sec. XIV)."},
  {q:"A patient is about to receive vinblastine. Which pretreatment laboratory value does the trans specifically require, and why?", lvl:4, opts:["Bilirubin, because the vinca alkaloids are excreted via bile and feces", "Creatinine, because the vinca alkaloids are cleared mainly by the kidney", "Uric acid, because of the risk of tumor lysis syndrome", "Troponin, because of the risk of acute cardiotoxicity"], a:0, r:"Bilirubin is requested before the drug is given, since the vinca alkaloids are **excreted via bile and feces** (Sec. XIV)."},
  {q:"A patient with advanced pancreatic cancer is to start first-line systemic therapy. Which antimetabolite is named for this role?", lvl:4, opts:["Cytarabine, which has zero solid tumor activity", "Cladribine, the hairy cell leukemia drug", "Gemcitabine", "Pralatrexate, the T-cell lymphoma drug"], a:2, r:"Major indications: advanced pancreatic cancer as first-line, non-small cell lung cancer, bladder and ovarian cancer (Sec. XII)."},
  {q:"A patient with acute myeloid leukemia is to receive cytarabine. Why is a 5 to 7 day continuous infusion used rather than a bolus?", lvl:4, opts:["Because a bolus causes fatal hypersensitivity reactions", "Because the drug must accumulate in the cerebrospinal fluid", "Because the drug is only active during the G0 phase", "Because the drug is rapidly degraded by the body"], a:3, r:"Rapidly degraded by the body, so it usually requires a `5 to 7 day` continuous infusion (Sec. XII)."},
  {q:"A patient with chronic lymphocytic leukemia has failed other alkylating agents. Why may bendamustine still work?", lvl:4, opts:["It is not an alkylating agent at all, but a pure antimetabolite", "It bypasses the N7 position of guanine entirely", "It is given orally rather than intravenously", "It is only partially cross-resistant with other alkylating agents"], a:3, r:"It is only partially cross-resistant with other alkylating agents, so it often works even after other treatments have failed (Sec. IX)."},
  {q:"A patient with a pancreatic islet cell carcinoma needs an alkylating agent that spares the marrow. Which is named?", lvl:4, opts:["Carmustine, given intravenously for brain tumors", "Lomustine, the oral nitrosourea", "Temozolomide, the glioblastoma standard", "Streptozocin, a sugar-containing nitrosourea"], a:3, r:"Streptozocin is a unique sugar-containing nitrosourea used for pancreatic islet cell carcinoma, and notably has minimal bone marrow toxicity (Sec. IX)."},
  {q:"A patient with metastatic colorectal cancer is to receive capecitabine. Why is this preferred over infusional 5-FU for some patients?", lvl:4, opts:["It has no hand-foot syndrome at any dose given", "It is an oral prodrug activated preferentially inside the tumor", "It is cleared entirely independently of the dihydropyrimidine dehydrogenase pathway", "It works in patients with complete DPD deficiency"], a:1, r:"Capecitabine is an oral prodrug, and the final step happens mostly inside the tumor, where the enzyme thymidine phosphorylase is more abundant (Sec. XII)."},
  {q:"A woman with liposarcoma is to be treated. At which line is eribulin used, and how does this differ from its role in breast cancer?", lvl:4, opts:["Fifth line in liposarcoma, but first line in metastatic breast cancer", "First line in both diseases equally", "First line in liposarcoma, but only fifth line in breast cancer", "Second line in liposarcoma and third line in breast cancer"], a:2, r:"Eribulin is used as first-line treatment for liposarcoma, while for breast cancer only fifth line (Sec. XIV)."}
  ]}
  ],
  match: [
  { key:"m1", label:"Cancer Biology and Hallmarks", pairs:[
    ["Uncontrolled growth and spread of abnormal cells","Cancer"],
    ["Small population that can self-renew and reconstitute the tumor","Tumor stem cells"],
    ["Repeated mutations accumulating over a lifetime","Genetic instability"],
    ["Gene that drives cell growth when mutated or overexpressed","Oncogene"],
    ["Gene that normally restrains growth and is lost in cancer","Tumor suppressor gene"],
    ["Cell death program that cancer cells evade","Apoptosis"],
    ["Formation of new blood vessels to feed the tumor","Angiogenesis"],
    ["Spread of tumor cells to distant organs","Metastasis"]
  ]},
  { key:"m2", label:"Viral and Environmental Causes", pairs:[
    ["Cervical cancer and oropharyngeal cancer","Human papillomavirus"],
    ["Burkitt lymphoma and nasopharyngeal carcinoma","Epstein-Barr virus"],
    ["Hepatocellular carcinoma from chronic infection","Hepatitis B and C virus"],
    ["Adult T-cell leukemia and lymphoma","HTLV-1"],
    ["Kaposi sarcoma in immunosuppressed patients","Human herpesvirus 8"],
    ["Gastric adenocarcinoma and MALT lymphoma","Helicobacter pylori"],
    ["Lung cancer, bladder cancer and head and neck cancer","Tobacco smoking"],
    ["Melanoma and non-melanoma skin cancers","Ultraviolet radiation"]
  ]},
  { key:"m3", label:"Kinetics and Scheduling", pairs:[
    ["Cytotoxic drugs kill a constant fraction of cells","Log-kill hypothesis"],
    ["Growth fraction falls as the tumor enlarges","Gompertzian growth"],
    ["Some cells are resistant before the first dose","Goldie-Coldman hypothesis"],
    ["Shortening the interval between cycles","Dose-dense scheduling"],
    ["Full doses of one regimen, then another regimen","Sequential scheduling"],
    ["Chemotherapy before surgery to shrink the tumor","Neoadjuvant setting"],
    ["Chemotherapy after surgery to kill residual cells","Adjuvant setting"],
    ["Chemotherapy as the main treatment for advanced disease","Primary or palliative setting"]
  ]},
  { key:"m4", label:"Resistance Mechanisms", pairs:[
    ["Cell surface pump encoded by the MDR1 gene","P-glycoprotein"],
    ["Failure to recognize damage, common in colorectal cancer","Mismatch repair defect"],
    ["Molecule that neutralizes alkylating agents before they reach DNA","Glutathione"],
    ["Loss of the enzyme that activates the thiopurines","HGPRT deficiency"],
    ["Overproduction of the methotrexate target enzyme","Dihydrofolate reductase amplification"],
    ["Spontaneous mutation before any drug exposure","Intrinsic resistance"],
    ["Resistance to several unrelated drug classes at once","Multidrug resistance"],
    ["Loss of the apoptotic machinery downstream of damage","Defective apoptosis"]
  ]},
  { key:"m5", label:"Alkylating Agents and Platinums", pairs:[
    ["Prodrug activated by liver cytochrome P450","Cyclophosphamide"],
    ["Metabolite causing hemorrhagic cystitis","Acrolein"],
    ["Alkylates the O6 position of guanine and crosses the blood brain barrier","Nitrosoureas"],
    ["Drug of choice for glioblastoma multiforme","Temozolomide"],
    ["Weak monoamine oxidase inhibitor needing a tyramine-free diet","Procarbazine"],
    ["Nitrogen mustard fused to a purine-like benzimidazole ring","Bendamustine"],
    ["Platinum whose dose-limiting toxicity is nephrotoxicity","Cisplatin"],
    ["Platinum whose neurotoxicity is triggered by cold","Oxaliplatin"]
  ]},
  { key:"m6", label:"Antimetabolites", pairs:[
    ["Binds dihydrofolate reductase and is rescued by leucovorin","Methotrexate"],
    ["Antifolate requiring folic acid and vitamin B12 supplementation","Pemetrexed"],
    ["Antifolate used specifically for T-cell lymphoma","Pralatrexate"],
    ["Inhibits thymidylate synthase, causing thymineless death","5-fluorouracil"],
    ["Oral prodrug activated by thymidine phosphorylase in the tumor","Capecitabine"],
    ["Inhibits ribonucleotide reductase; first line in pancreatic cancer","Gemcitabine"],
    ["Zero activity in solid tumors; given as a continuous infusion","Cytarabine"],
    ["Inactivated by xanthine oxidase, so allopurinol raises its level","6-mercaptopurine"]
  ]},
  { key:"m7", label:"Antimicrotubules and Topoisomerase Inhibitors", pairs:[
    ["Inhibits tubulin polymerization and is marrow-sparing","Vincristine"],
    ["Inhibits tubulin polymerization with myelosuppression as the main toxicity","Vinblastine"],
    ["Enhances polymerization, freezing microtubules in place","Paclitaxel"],
    ["Taxane that escapes the P-glycoprotein pump","Cabazitaxel"],
    ["Epothilone B analog active in taxane-resistant tumors","Ixabepilone"],
    ["First line in liposarcoma, fifth line in breast cancer","Eribulin"],
    ["Topoisomerase I inhibitor causing cholinergic diarrhea","Irinotecan"],
    ["Topoisomerase II inhibitor derived from the mayapple","Etoposide"]
  ]},
  { key:"m8", label:"Targeted Therapy and Immunotherapy", pairs:[
    ["BCR-ABL inhibitor for chronic myelogenous leukemia","Imatinib"],
    ["Anti-HER2 antibody causing reversible cardiotoxicity","Trastuzumab"],
    ["Anti-CD20 antibody for B-cell lymphoma","Rituximab"],
    ["Anti-CD30 antibody-drug conjugate causing peripheral neuropathy","Brentuximab vedotin"],
    ["Anti-VEGF antibody causing hypertension and impaired wound healing","Bevacizumab"],
    ["Anti-EGFR antibody needing RAS wild-type tumors","Cetuximab"],
    ["CTLA-4 blocking checkpoint inhibitor","Ipilimumab"],
    ["PD-1 blocking checkpoint inhibitor","Pembrolizumab"]
  ]}
  ]
}});
(window.SUMMARY_TABLE_PATCHES = window.SUMMARY_TABLE_PATCHES || []).push({key:"PHARM20|m15", value:{title:"M15 Summary Tables", tables:[
 {title:"Hallmarks and Drivers of Cancer", head:["Feature","What it means","Why it matters"], rows:[
  ["Tumor stem cells","A small population that can self-renew and reconstitute the whole tumor","They survive treatment and cause relapse"],
  ["Genetic instability","Repeated mutations accumulating over a lifetime","Resistant clones appear before any drug is given"],
  ["Oncogenes","Genes that drive growth when mutated or overexpressed","They are the targets of the small molecule inhibitors"],
  ["Tumor suppressor genes","Genes that normally restrain growth, lost in cancer","Their loss removes the brake on proliferation"],
  ["Evasion of apoptosis","Loss of the programmed cell death pathway","Damage from chemotherapy no longer kills the cell"],
  ["Angiogenesis","Formation of new vessels to feed the tumor","The basis for bevacizumab and the multi-kinase inhibitors"],
  ["Metastasis","Spread of tumor cells to distant organs","It converts a curable local disease into advanced disease"]
 ]},
 {title:"Viral and Infectious Causes of Cancer", head:["Agent","Cancer"], rows:[
  ["Human papillomavirus","Cervical and oropharyngeal cancer"],
  ["Epstein-Barr virus","Burkitt lymphoma and nasopharyngeal carcinoma"],
  ["Hepatitis B and C virus","Hepatocellular carcinoma"],
  ["HTLV-1","Adult T-cell leukemia and lymphoma"],
  ["Human herpesvirus 8","Kaposi sarcoma"],
  ["Helicobacter pylori","Gastric adenocarcinoma and MALT lymphoma"]
 ]},
 {title:"The Three Chemotherapy Settings", head:["Setting","When it is given","Goal"], rows:[
  ["Primary or palliative","As the main treatment for advanced or disseminated disease","Control symptoms and prolong life; cure in a few diseases"],
  ["Neoadjuvant","Before surgery or radiotherapy","Shrink the tumor so local treatment is feasible or less mutilating"],
  ["Adjuvant","After surgery or radiotherapy","Kill residual micrometastatic disease and raise the cure rate"]
 ]},
 {title:"Log-Kill versus Gompertzian Growth", head:["Feature","Log-kill model","Gompertzian model"], rows:[
  ["Growth pattern","Exponential, at a constant rate","Not exponential; growth fraction falls with size"],
  ["Best fit","Rapidly dividing liquid cancers","Most solid tumors"],
  ["Kill per dose","A constant fraction of cells","Depends on where the tumor sits on its curve"],
  ["Peak growth","At every size equally","At about one third of maximum size"],
  ["Response at maximum size","Not modelled","Only about `25%` of growth is killed"],
  ["Clinical lesson","Treat early, when cell number is low","Debulk first, then treat the high growth fraction left"]
 ]},
 {title:"The Four Pillars of Combination Chemotherapy", head:["Pillar","Requirement"], rows:[
  ["Individual activity","Each drug must have proven single-agent activity in that cancer"],
  ["Different mechanisms","Drugs must attack the cell by different routes to prevent resistance"],
  ["Non-overlapping toxicity","Drugs must damage different organ systems, allowing higher total doses"],
  ["Optimal scheduling","Give at maximum tolerated dose, with the shortest gap the marrow allows"]
 ]},
 {title:"Dose Intensity and Scheduling", head:["Concept","Definition","Example"], rows:[
  ["Sigmoid dose-response","A small drop in dose causes a large drop in curability","A `20%` reduction leaves resistant cells behind"],
  ["Dose-dense","Shortening the interval between cycles","Every 2 weeks instead of every 3"],
  ["Continuous infusion","Keeping drug levels steady rather than peaked","DA-EPOCH-R in primary mediastinal lymphoma"],
  ["Sequential","Full doses of one regimen, then another","Etoposide then high-dose bleomycin in rhabdomyosarcoma"],
  ["Dosing basis","Computed by body surface area, not milligrams alone","Every cytotoxic regimen"]
 ]},
 {title:"Mechanisms of Drug Resistance", head:["Mechanism","How it works","Drugs affected"], rows:[
  ["P-glycoprotein efflux","MDR1 gene product pumps the drug out of the cell","Anthracyclines, taxanes, vinca alkaloids, imatinib"],
  ["Mismatch repair defect","The cell cannot recognize the DNA damage done","Cisplatin and the fluoropyrimidines"],
  ["Detoxification","Glutathione and glutathione S-transferase neutralize the drug","The alkylating agents"],
  ["Decreased activation","Loss of HGPRT, the activating enzyme","6-mercaptopurine and 6-thioguanine"],
  ["Target amplification","Overproduction of dihydrofolate reductase","Methotrexate"],
  ["Spontaneous mutation","Resistant clones exist before the first dose","All classes, per Goldie-Coldman"]
 ]},
 {title:"Alkylating Agents at a Glance", head:["Drug","Key feature","Signature toxicity"], rows:[
  ["Cyclophosphamide","Prodrug activated by liver cytochrome P450","Hemorrhagic cystitis from acrolein"],
  ["Ifosfamide","Same class; acrolein especially common","Hemorrhagic cystitis and neurotoxicity"],
  ["Carmustine and lomustine","Lipid-soluble, cross the blood brain barrier, alkylate O6","Delayed myelosuppression and pulmonary fibrosis"],
  ["Streptozocin","Sugar-containing nitrosourea for islet cell carcinoma","Nephrotoxicity, with minimal marrow toxicity"],
  ["Temozolomide","Drug of choice for glioblastoma multiforme","Myelosuppression"],
  ["Procarbazine","Weak monoamine oxidase inhibitor","Hypertensive reaction with tyramine foods"],
  ["Dacarbazine","Used in melanoma and Hodgkin lymphoma","Severe nausea and vomiting"],
  ["Bendamustine","Nitrogen mustard plus benzimidazole; partially cross-resistant","Myelosuppression"]
 ]},
 {title:"The Platinum Compounds", head:["Drug","Generation","Dose-limiting toxicity","Chief use"], rows:[
  ["Cisplatin","1st","Nephrotoxicity, managed with hydration and mannitol","Testicular, ovarian, bladder, lung and head and neck cancer"],
  ["Carboplatin","2nd","Myelosuppression","Ovarian and lung cancer, where renal function is a concern"],
  ["Oxaliplatin","3rd","Peripheral neuropathy, acute form triggered by cold","Colorectal cancer, as the FOLFOX backbone"]
 ]},
 {title:"Antimetabolites by Target", head:["Drug","Target enzyme or step","Clinical key point"], rows:[
  ["Methotrexate","Dihydrofolate reductase","Leucovorin rescue; avoid NSAIDs, aspirin and penicillin"],
  ["Pemetrexed","Thymidylate synthase","Needs folic acid and vitamin B12 supplements"],
  ["Pralatrexate","Dihydrofolate reductase, better cell transport","Used for T-cell lymphoma"],
  ["5-fluorouracil","Thymidylate synthase","DPD deficiency in `5%` makes a normal dose lethal"],
  ["Capecitabine","Converted to 5-FU by thymidine phosphorylase","Oral; diarrhea and hand-foot syndrome"],
  ["TAS-102","Incorporation of trifluridine into DNA","Works despite RAS mutation; neutropenia"],
  ["Cytarabine","DNA polymerase, as a false nucleotide","Zero solid tumor activity; `5 to 7 day` infusion"],
  ["Gemcitabine","Ribonucleotide reductase and DNA chain termination","First line in pancreatic cancer; rare renal microangiopathy"],
  ["6-mercaptopurine","Activated by HGPRT; inactivated by xanthine oxidase","Reduce dose `50 to 75%` with allopurinol; check TPMT"],
  ["Fludarabine","DNA polymerase and ribonucleotide reductase","Depletes CD4 and CD8; needs Pneumocystis prophylaxis"],
  ["Cladribine","Accumulates as a toxic nucleotide","Primary treatment for hairy cell leukemia"]
 ]},
 {title:"Antimicrotubule Agents Compared", head:["Class","Effect on microtubules","Members","Signature toxicity"], rows:[
  ["Vinca alkaloids","Inhibit polymerization, so microtubules cannot assemble","Vincristine, vinblastine, vinorelbine","Neurotoxicity for vincristine; myelosuppression for vinblastine"],
  ["Taxanes","Enhance polymerization, freezing microtubules in place","Paclitaxel, docetaxel, cabazitaxel","Hypersensitivity, neuropathy, myelosuppression"],
  ["Epothilones","Enhance polymerization, as the taxanes do","Ixabepilone","Neuropathy; active in P-glycoprotein resistant tumors"],
  ["Halichondrin analogs","Inhibit polymerization at a distinct site","Eribulin","Neutropenia and neuropathy"]
 ]},
 {title:"Targeted Therapy and Immunotherapy", head:["Agent","Target","Indication","Key adverse effect"], rows:[
  ["Imatinib","BCR-ABL tyrosine kinase","Chronic myelogenous leukemia and GIST","Edema, myelosuppression"],
  ["Trastuzumab","HER2 receptor","HER2-positive breast and gastric cancer","Reversible cardiotoxicity"],
  ["Rituximab","CD20 on B cells","B-cell lymphoma and leukemia","Infusion reactions, hepatitis B reactivation"],
  ["Brentuximab vedotin","CD30, as an antibody-drug conjugate","Hodgkin lymphoma","Peripheral neuropathy"],
  ["Cetuximab","EGFR","RAS wild-type colorectal cancer","Acneiform rash, hypomagnesemia"],
  ["Bevacizumab","VEGF ligand","Colorectal, lung and renal cancer","Hypertension, bleeding, impaired wound healing"],
  ["Ipilimumab","CTLA-4 checkpoint","Melanoma","Immune-related colitis and hypophysitis"],
  ["Pembrolizumab","PD-1 checkpoint","Many solid tumors","Immune-related pneumonitis and thyroiditis"]
 ]}
]}});
if (window.__dcApplyPatches) window.__dcApplyPatches();
